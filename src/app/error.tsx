'use client';

import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function ErrorPage() {
  return (
    <main id="conteudo">
      <ErrorMessage
        title="Algo não funcionou"
        action={<Button onClick={() => window.location.reload()}>Tentar de novo</Button>}
      >
        Não conseguimos abrir esta página agora.
      </ErrorMessage>
    </main>
  );
}
