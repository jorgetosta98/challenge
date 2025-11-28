import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://imjfgnrsqkhaalgqjtzc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltamZnbnJzcWtoYWFsZ3FqdHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5OTQzNTYsImV4cCI6MjA3OTU3MDM1Nn0.E-qpQA-iUKOzSGcXdOPqzgF09OwSVpqpa6XkVXoi6uo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
