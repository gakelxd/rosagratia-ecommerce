import { Suspense } from 'react';
import { Brand } from '@/components/Brand';
import { Button } from '@/components/Button';
import { signOut } from '@/features/admin-auth';
import { requireAdmin } from '@/features/admin-auth/server';

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="px-5 py-10">Carregando o painel…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const admin = await requireAdmin();
  return (
    <div className="mx-auto max-w-6xl px-5 py-6">
      <header className="border-line flex flex-wrap items-center justify-between gap-4 border-b pb-5">
        <Brand />
        <form action={signOut} className="flex flex-wrap items-center gap-4">
          <span className="text-muted text-sm break-all">{admin.email}</span>
          <Button type="submit" variant="outline">
            Sair
          </Button>
        </form>
      </header>
      <h1 className="mt-10 text-4xl">Painel</h1>
      <p className="text-muted mt-3">Os produtos chegam na próxima etapa.</p>
    </div>
  );
}
