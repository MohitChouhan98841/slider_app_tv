import React, { useEffect, useRef, useState } from "react";
import { supabase } from "./supabaseClient";

const VideoSlider = () => {
  const videoRef = useRef(null);
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      const { data, error } = await supabase.from("slider").select("*").order("sequence", { ascending: true });
      if (error) console.error("Error fetching videos:", error);
      else setVideos(data);
      setLoading(false);
    };
    fetchVideos();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video && videos.length > 0) {
      video.src = videos[currentIndex].url;
      video.play();
    }
  }, [currentIndex, videos]);

  const handleEnded = () => setCurrentIndex((prev) => (prev + 1) % videos.length);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

const toggleFullScreen = async () => {
  const videoContainer = videoRef.current.parentElement;

  if (!document.fullscreenElement) {
    try {
      await videoContainer.requestFullscreen();
      setIsFullScreen(true);
    } catch (err) {
      console.error("Error entering fullscreen:", err);
    }
  } else {
    try {
      await document.exitFullscreen();
      setIsFullScreen(false);
    } catch (err) {
      console.error("Error exiting fullscreen:", err);
    }
  }
};


  if (loading) return <p>Loading videos...</p>;
  if (videos.length === 0) return <p>No videos found.</p>;

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", position: "relative" }}>
      <video
        ref={videoRef}
        onEnded={handleEnded}
        autoPlay
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain", // use "cover" if you want to fill the screen
          backgroundColor: "#000"
        }}
      />

      {/* Controls */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          display: "flex",
          gap: "10px"
        }}
      >
        <button onClick={toggleFullScreen}>
          {isFullScreen ? "Exit Fullscreen" : "Open Fullscreen"}
        </button>
        <div   style={{
          
              width: 15,         
        }}></div>
        <button onClick={togglePlayPause}>{isPlaying ? "Pause" : "Play"}</button>
      </div>

      {/* Progress dots */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px"
        }}
      >
        {videos.map((_, idx) => (
          <div
            key={idx}
            style={{
              marginLeft: 5,
              width: 15,
              height: 15,
              borderRadius: "50%",
              backgroundColor: idx === currentIndex ? "#fff" : "rgba(255,200,255,0.5)"
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoSlider;
