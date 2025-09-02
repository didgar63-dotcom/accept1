'use server';
import { createClient } from '@supabase/supabase-js';
import { config } from '@/lib/config';

export function getSupabase() {
  if (!config.supabaseUrl || !config.supabaseAnonKey) return null;
  const client = createClient(config.supabaseUrl, config.supabaseAnonKey);
  return client;
}