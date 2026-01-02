import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

if (!process.env.SUPABASE_URL) {
  throw new Error('Missing SUPABASE_URL environment variable');
}

if (!process.env.SUPABASE_ANON_KEY) {
  throw new Error('Missing SUPABASE_ANON_KEY environment variable');
}

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Helper function to handle Supabase errors
const handleSupabaseError = (error: any) => {
  console.error('Supabase Error:', error);
  throw new Error(error.message || 'Database error occurred');
};

export const supabaseService = {
  // Add any additional Supabase utility functions here
  // For example:
  // async uploadFile(bucket: string, path: string, file: File) { ... }
};
