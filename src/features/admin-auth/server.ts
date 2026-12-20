import 'server-only';
import { redirect } from 'next/navigation';
import { createSessionClient } from '@/server/supabase/session';

export type Admin = { id: string; email: string };

// Confere o token e, no banco, se a pessoa ainda é administradora.
export async function getAdmin(): Promise<Admin | null> {
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) return null;

  const { data: isAdmin, error } = await supabase.rpc('is_admin');
  if (error) throw new Error(`Falha ao conferir administrador (${error.code})`);
  if (isAdmin !== true) return null;
  return { id: data.claims.sub, email: data.claims.email ?? '' };
}

// Primeira linha de toda página e de toda ação do painel, exceto o login.
export async function requireAdmin(): Promise<Admin> {
  return (await getAdmin()) ?? redirect('/admin/entrar');
}
