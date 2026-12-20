import Link from 'next/link';
import { Brand } from '@/components/Brand';

export default function StoreLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <header className="on-dark bg-wine-900 text-rose-100">
        <div className="mx-auto flex max-w-6xl items-center px-5 py-4">
          <Link href="/" aria-label="Rosagratia, página inicial" className="py-2">
            <Brand />
          </Link>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <footer className="border-line text-muted border-t">
        <p className="mx-auto max-w-6xl px-5 py-8 text-sm">Rosagratia · Semijoias católicas</p>
      </footer>
    </>
  );
}
