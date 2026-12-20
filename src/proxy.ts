import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { publicEnv } from '@/shared/public-env';

const LOGIN_PATH = '/admin/entrar';

// Renova a sessão do painel e desvia quem não tem nenhuma. É só um atalho:
// a autorização de verdade é o requireAdmin() de cada página e ação.
export async function proxy(request: NextRequest) {
  const env = publicEnv();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
          for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  if (data || request.nextUrl.pathname === LOGIN_PATH) return response;

  const redirect = NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  // Leva junto a limpeza de cookies de uma sessão inválida.
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  return redirect;
}

export const config = { matcher: ['/admin', '/admin/:path*'] };
