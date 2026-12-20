import { beforeEach, expect, test, vi } from 'vitest';

const getClaims = vi.fn();
const rpc = vi.fn();

vi.mock('server-only', () => ({}));
vi.mock('@/server/supabase/session', () => ({
  createSessionClient: async () => ({ auth: { getClaims }, rpc }),
}));
vi.mock('next/navigation', () => ({
  redirect: (path: string) => {
    throw new Error(`redirect:${path}`);
  },
}));

const { requireAdmin } = await import('@/features/admin-auth/server');

beforeEach(() => {
  getClaims.mockResolvedValue({ data: { claims: { sub: 'id-1', email: 'a@example.com' } } });
  rpc.mockResolvedValue({ data: true, error: null });
});

test('devolve o administrador', async () => {
  await expect(requireAdmin()).resolves.toEqual({ id: 'id-1', email: 'a@example.com' });
});

test('barra quem não tem sessão', async () => {
  getClaims.mockResolvedValue({ data: null });
  await expect(requireAdmin()).rejects.toThrow('redirect:/admin/entrar');
});

test('barra quem tem sessão, mas não é administrador', async () => {
  rpc.mockResolvedValue({ data: false, error: null });
  await expect(requireAdmin()).rejects.toThrow('redirect:/admin/entrar');
});

test('falha do banco não libera o acesso', async () => {
  rpc.mockResolvedValue({ data: null, error: { code: '08006' } });
  await expect(requireAdmin()).rejects.toThrow('08006');
});
