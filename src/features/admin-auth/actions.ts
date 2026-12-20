'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createSessionClient } from '@/server/supabase/session';

export type LoginState = { error: string } | null;

const credentials = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(200),
});

// A mesma mensagem para conta inexistente, senha errada e falta de permissão:
// não revela quais e-mails existem.
const REFUSED: LoginState = { error: 'E-mail ou senha incorretos.' };

export async function signIn(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = credentials.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return REFUSED;

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (error.status === 429) return { error: 'Muitas tentativas. Aguarde alguns minutos.' };
    if (error.code === 'invalid_credentials') return REFUSED;
    console.error('login_falhou', error.code ?? error.status);
    return { error: 'Não foi possível entrar agora. Tente de novo.' };
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin');
  if (adminError || isAdmin !== true) {
    await supabase.auth.signOut({ scope: 'local' });
    if (!adminError) return REFUSED;
    console.error('login_falhou', adminError.code);
    return { error: 'Não foi possível entrar agora. Tente de novo.' };
  }
  redirect('/admin');
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut({ scope: 'local' });
  redirect('/admin/entrar');
}
