import { createClient } from "@supabase/supabase-js";

// Replace with your Supabase URL and anon key
const SUPABASE_URL = "https://pybnjbmztnsuwqrwfjsi.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB5Ym5qYm16dG5zdXdxcndmanNpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MDQ5MDcyNSwiZXhwIjoyMDc2MDY2NzI1fQ.vEN9rVETP4TZC9I0MYeJ0eCsWsZNtG169kghSBCOMKs";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
