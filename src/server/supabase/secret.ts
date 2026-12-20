import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { publicEnv } from '@/shared/public-env';
import { serverEnv } from '../env';

// Ignora a RLS. Use só depois de autorizar a operação no próprio servidor.
export function createSecretClient() {
  return createClient(publicEnv().NEXT_PUBLIC_SUPABASE_URL, serverEnv().SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
