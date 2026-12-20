import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Painel', robots: { index: false, follow: false } };

// Não há autorização aqui: o layout não roda de novo a cada navegação.
// Cada página e cada ação chama requireAdmin().
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      {children}
    </main>
  );
}
