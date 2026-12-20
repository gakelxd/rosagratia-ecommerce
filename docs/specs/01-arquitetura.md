# 01 · Arquitetura

## Stack

Versões são as atuais em 19/12/2026. Fixe no `package.json` o que for instalado na fase 0.

| Parte | Escolha | Observação |
|---|---|---|
| App | Next.js 16 (App Router), React 19 | Na versão 16, o antigo `middleware.ts` chama-se `proxy.ts` |
| 3D | three, React Three Fiber 9, drei | R3F 9.8 aceita React até 19.3; não subir o React sem conferir |
| Estado no cliente | Zustand | Já usado pelo configurador |
| Interface | Tailwind 4 + shadcn/ui | A cena 3D mantém seu CSS, isolado por componente. O shadcn/ui entra com o painel de produtos, na fase 1 |
| Dados, login, arquivos | Supabase (Postgres, Auth, Storage) | Região `sa-east-1` |
| Validação | Zod | Em toda entrada externa |
| Pagamento | SDK oficial `mercadopago` | Só no servidor |
| E-mail | Resend | Confirmar na fase 5 |
| Testes | Vitest e Playwright | |
| Hospedagem | Vercel, funções na região de São Paulo (`gru1`) | Perto do banco |

TypeScript: use a versão que o `create-next-app` instalar; não force a mais nova.

## Estrutura

Mantém a organização por feature do configurador atual.

```
src/
  app/
    (store)/            home, produtos, personalizar, carrinho, checkout, pedido
    admin/              painel
    api/                webhooks e tarefas agendadas
  features/
    catalog/            produtos, variantes e opções do configurador
    configuration/      Config, store, codec da URL
    pricing/            cálculo puro do preço
    jewelry/            peça 3D, por props
    viewer/             palco 3D genérico
    quality/            nível de qualidade do aparelho
    cart/               carrinho local
    shipping/           cotação e etiqueta
    orders/             criação e estados do pedido
    payments/           preferência, webhook e conciliação
    notifications/      e-mails
  server/               clientes Supabase, env e autorização
  shared/               dinheiro, datas e utilitários sem regra de negócio
supabase/migrations/    esquema versionado
```

Regras:
1. Entre features, importe só pelo arquivo público. Cada feature com código de servidor tem **dois**: `index.ts` (seguro no navegador) e `server.ts` (começa com `import 'server-only'`).
2. `pricing` é função pura: recebe configuração e tabela de preços, devolve centavos. Não lê banco, rede nem store.
3. `jewelry` e `viewer` não leem store, preço nem banco.
4. Mercado Pago e Melhor Envio ficam atrás de uma interface própria (`PaymentGateway`, `ShippingProvider`), para testar sem rede e poder trocar.
5. Código em inglês; interface, comentários e commits em português, como nos outros projetos.

## Quem pode fazer o quê

| Ator | Acesso |
|---|---|
| Visitante | Lê o catálogo ativo com a chave pública, limitado por RLS |
| Cliente com link do pedido | Lê **um** pedido, pelo servidor, com token aleatório |
| Administrador | Login do Supabase e linha em `admins`; verificado em cada ação, não só no `proxy.ts` |
| Servidor | Usa a chave secreta do Supabase; única via para criar pedidos |

- Todas as tabelas têm RLS ligada. Tabela sem política fica inacessível à chave pública.
- A chave secreta nunca recebe o prefixo `NEXT_PUBLIC_` e só é lida em `src/server`.
- Cadastro público de usuários desligado; administradores são criados por convite.
- O token do pedido tem ao menos 128 bits e é guardado só como hash. A página usa `noindex` e `Referrer-Policy: no-referrer`.
- Limite de requisições no cálculo de frete e na criação de pedido.
- Logs levam IDs e códigos de erro. Nunca nome, CPF, e-mail, endereço, token ou resposta bruta de parceiro.

**O repositório é público.** Nenhum segredo, dado de cliente ou exportação do banco pode ser versionado. `.env.example` leva só os nomes. Tudo em `public/`, modelos `.glb` inclusive, pode ser baixado por qualquer um.

## Variáveis de ambiente

| Nome | Onde |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Público |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Público |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Público |
| `SUPABASE_SECRET_KEY` | Servidor |
| `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_WEBHOOK_SECRET` | Servidor |
| `MELHOR_ENVIO_BASE_URL`, `MELHOR_ENVIO_CLIENT_ID`, `MELHOR_ENVIO_CLIENT_SECRET`, `MELHOR_ENVIO_USER_AGENT` | Servidor |
| `RESEND_API_KEY`, `CRON_SECRET` | Servidor |

Um módulo valida todas com Zod e falha com o **nome** da variável ausente, nunca com o valor.

## Ambientes

| Ambiente | Banco | Parceiros |
|---|---|---|
| Local e CI | Supabase local (CLI + Docker) | Simulados, ou teste e sandbox |
| Prévias | Projeto Supabase de desenvolvimento | Teste do Mercado Pago, sandbox do Melhor Envio |
| Produção | Projeto Supabase próprio | Contas reais |

Prévia nunca aponta para produção. Mudanças de esquema só por arquivo em `supabase/migrations`.

## Cache

- Páginas de catálogo são geradas e revalidadas quando o painel salva uma mudança.
- Carrinho, checkout, pedido e painel nunca usam cache compartilhado.
- O preço do checkout é lido do banco na hora.

## Testes

| Camada | O que cobre |
|---|---|
| Unidade | Preço, codec da URL, transições, assinatura dos webhooks |
| Integração, com Postgres real | RLS, estoque concorrente, idempotência, criação do pedido |
| Ponta a ponta | Peça pronta e personalizada até o pagamento, com parceiros simulados |
| Manual, em sandbox | Pix, cartão e etiqueta reais de teste, antes de lançar |

O CI roda em paralelo: formato e lint, tipos, unidade, integração, build e ponta a ponta. O CI não usa contas reais.
