import Link from 'next/link';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function NotFound() {
  return (
    <main id="conteudo">
      <ErrorMessage
        title="Página não encontrada"
        action={
          <Link href="/" className="text-wine-600 py-2 font-semibold underline">
            Voltar ao início
          </Link>
        }
      >
        O endereço pode ter mudado ou estar incompleto.
      </ErrorMessage>
    </main>
  );
}
