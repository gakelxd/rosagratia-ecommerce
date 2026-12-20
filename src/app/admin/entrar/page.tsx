import type { Metadata } from 'next';
import { Brand } from '@/components/Brand';
import { LoginForm } from '@/features/admin-auth';

export const metadata: Metadata = { title: 'Entrar no painel' };

export default function LoginPage() {
  return (
    <div className="mx-auto grid max-w-sm gap-8 px-5 py-16">
      <Brand />
      <h1 className="text-4xl">Entrar no painel</h1>
      <LoginForm />
    </div>
  );
}
