import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://mdzqwuictohywpoxxupo.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1kenF3dWljdG9oeXdwb3h4dXBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5MTU0MDYsImV4cCI6MjA4NjQ5MTQwNn0.joaXXJhJFavXgsy6fUBSABI0SL8GMkhSI9Hd2iqAGb8";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

