import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { io } from 'next/cache';
import { cookies } from 'next/headers';
import { publicEnv } from '@/shared/public-env';

// Cliente com a sessão de quem fez a requisição: as políticas de RLS valem.
export async function createSessionClient() {
  const cookieStore = await cookies();
  // O Supabase lê o relógio ao abrir a sessão. No prefetch, cookies() já está resolvido,
  // e sem isto o Next acusa Date.now() durante a pré-renderização.
  await io();
  const env = publicEnv();
  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Server Components não gravam cookies. Quem renova a sessão é o proxy.ts.
          }
        },
      },
    },
  );
}
