import { afterAll, beforeAll, expect, test } from 'vitest';
import { createTestUser, publicClient, secretClient } from '../helpers/local-supabase';

type TestUser = Awaited<ReturnType<typeof createTestUser>>;
let admin: TestUser;
let outsider: TestUser;

beforeAll(async () => {
  [admin, outsider] = await Promise.all([
    createTestUser({ admin: true }),
    createTestUser({ admin: false }),
  ]);
});
afterAll(() => Promise.all([admin?.remove(), outsider?.remove()]));

async function signedIn(user: TestUser) {
  const client = publicClient();
  const { error } = await client.auth.signInWithPassword(user);
  if (error) throw error;
  return client;
}

test('visitante não lê admins nem chama is_admin', async () => {
  const visitor = publicClient();
  expect((await visitor.from('admins').select()).error?.code).toBe('42501');
  expect((await visitor.rpc('is_admin')).error?.code).toBe('42501');
});

test('is_admin separa administrador de usuário comum', async () => {
  expect((await (await signedIn(admin)).rpc('is_admin')).data).toBe(true);
  expect((await (await signedIn(outsider)).rpc('is_admin')).data).toBe(false);
});

test('ninguém se torna administrador nem lê a lista pela chave pública', async () => {
  const client = await signedIn(outsider);
  const insert = await client.from('admins').insert({ user_id: outsider.id });
  expect(insert.error?.code).toBe('42501');
  expect((await (await signedIn(admin)).from('admins').select()).error?.code).toBe('42501');
});

test('cadastro público está desligado', async () => {
  const { error } = await publicClient().auth.signUp({
    email: 'visitante@example.com',
    password: 'uma-senha-comprida',
  });
  expect(error?.code).toBe('signup_disabled');
});

test('apagar o usuário remove o acesso', async () => {
  const user = await createTestUser({ admin: true });
  await user.remove();
  const { data } = await secretClient().from('admins').select().eq('user_id', user.id);
  expect(data).toEqual([]);
});
