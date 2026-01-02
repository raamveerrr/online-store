import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mshrepajkddoofadjykw.supabase.co';
const supabaseAnonKey = 'sb_publishable_iB221VNVYEXajccPVd3xKw_-dZp9mQz';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
