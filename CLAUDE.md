@AGENTS.md

# Rosagratia E-commerce

Loja de semijoias católicas: peças prontas e peças montadas em 3D. Next.js 16, React 19, Supabase e Tailwind 4.

- `docs/specs/`: o que construir e por quê. Vale sobre os planos.
- `docs/planos/`: fases, tarefas e critérios de pronto.

## Comandos

```sh
npm ci
npm run db:start          # Supabase local (exige Docker)
npm run db:env            # cria .env.local com as chaves locais
npm run dev
npm run admin:criar -- pessoa@exemplo.com

npm run format && npm run lint && npm run typecheck && npm test
npm run test:integration  # exige o banco local
npm run build && npm run test:e2e
```

## Regras

- O repositório é público: nenhum segredo, dado de cliente ou exportação do banco.
- Entre features, importe só de `@/features/<nome>` ou `@/features/<nome>/server`.
- Toda página e toda ação do painel, menos o login, começa com `await requireAdmin()`. O `proxy.ts` não é autorização.
- Toda tabela nova tem RLS e `grant` explícito: nada em `public` é exposto por padrão.
- Migração aplicada não é editada; crie outra.
- Dinheiro em centavos inteiros. Preço, estoque e total são sempre recalculados no servidor.
- Logs levam IDs e códigos, nunca dados pessoais, tokens ou respostas brutas.
- Entrada externa passa por Zod.
- Código em inglês; interface, comentários e commits em português.

## Fluxo

Uma branch e um PR por tarefa. O PR diz o que foi verificado e o que não foi.
