import { createClient } from '@supabase/supabase-js';
import { SSF_DB_SCHEMA } from './schema';

export function createBrowserSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publicKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publicKey) {
    throw new Error('Missing Supabase public environment variables');
  }

  return createClient(url, publicKey, { db: { schema: SSF_DB_SCHEMA } });
}
