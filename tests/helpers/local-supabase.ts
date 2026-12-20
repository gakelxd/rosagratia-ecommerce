import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
// Os testes criam e apagam usuários: nunca podem tocar em um banco remoto.
if (!/^http:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(url)) {
  throw new Error('Os testes só rodam no Supabase local. Use npm run db:start e npm run db:env.');
}

const options = { auth: { persistSession: false, autoRefreshToken: false } };

export const publicClient = () =>
  createClient(url, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, options);
export const secretClient = () => createClient(url, process.env.SUPABASE_SECRET_KEY!, options);

export async function createTestUser({ admin }: { admin: boolean }) {
  const secret = secretClient();
  const email = `teste-${randomUUID()}@example.com`;
  const password = randomUUID();
  const { data, error } = await secret.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) throw error;
  const id = data.user.id;

  if (admin) {
    const { error: adminError } = await secret.from('admins').insert({ user_id: id });
    if (adminError) throw adminError;
  }
  return {
    id,
    email,
    password,
    revokeAdmin: async () => {
      const { error } = await secret.from('admins').delete().eq('user_id', id);
      if (error) throw error;
    },
    remove: async () => {
      const { error } = await secret.auth.admin.deleteUser(id);
      if (error) throw error;
    },
  };
}
