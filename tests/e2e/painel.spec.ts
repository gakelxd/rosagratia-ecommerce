import { test as base, expect, type Page } from '@playwright/test';
import { createTestUser } from '../helpers/local-supabase';

type TestUser = Awaited<ReturnType<typeof createTestUser>>;

const test = base.extend<{ admin: TestUser; outsider: TestUser }>({
  admin: async ({}, provide) => {
    const user = await createTestUser({ admin: true });
    await provide(user);
    await user.remove();
  },
  outsider: async ({}, provide) => {
    const user = await createTestUser({ admin: false });
    await provide(user);
    await user.remove();
  },
});

async function signIn(page: Page, email: string, password: string) {
  await page.goto('/admin/entrar');
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill(password);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

const heading = (page: Page) => page.getByRole('heading', { name: 'Painel', exact: true });
const refused = (page: Page) => page.getByText('E-mail ou senha incorretos.');

test('visitante é levado ao login', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/entrar');
});

test('administrador entra e sai', async ({ page, admin }) => {
  await signIn(page, admin.email, admin.password);
  await expect(heading(page)).toBeVisible();
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page).toHaveURL('/admin/entrar');
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/entrar');
});

test('senha errada e conta sem permissão recebem a mesma recusa', async ({
  page,
  admin,
  outsider,
}) => {
  await signIn(page, admin.email, 'senha-errada-123');
  await expect(refused(page)).toBeVisible();
  await signIn(page, outsider.email, outsider.password);
  await expect(refused(page)).toBeVisible();
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/entrar');
});

test('perder a permissão barra uma sessão já aberta', async ({ page, admin }) => {
  await signIn(page, admin.email, admin.password);
  await expect(heading(page)).toBeVisible();
  await admin.revokeAdmin();
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/entrar');
  await expect(page.getByText(admin.email)).toHaveCount(0);
});
