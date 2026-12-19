# Fase 0 · Fundação

**Resultado:** endereço de prévia no ar, CI verde e administrador entrando em um painel vazio.

### 0.1 Criar o app
- Next.js 16 com TypeScript estrito, App Router, `src/`, Tailwind e npm, na raiz, preservando `docs/` e `README.md`.
- `.gitignore`, `.gitattributes`, `.env.example` só com nomes, Prettier e lint.
- `CLAUDE.md` curto: comandos, regras de dependência da [arquitetura](../specs/01-arquitetura.md) e fluxo de PR.
- **Pronto quando:** `npm run dev` e `npm run build` funcionam em uma cópia limpa.

### 0.2 CI e testes
- Vitest e Playwright, com um teste real em cada.
- GitHub Actions com tarefas paralelas, permissões mínimas e Node 24.
- **Pronto quando:** um PR com erro de tipo falha no CI.

### 0.3 Ambiente e Supabase
- `src/server/env.ts` com Zod.
- `supabase init`, banco local e projeto de desenvolvimento remoto em `sa-east-1`.
- Clientes: público, sessão do painel (`@supabase/ssr`) e secreto com `server-only`.
- **Pronto quando:** importar o cliente secreto em um Client Component quebra o build.

### 0.4 Login do painel
- Migração `admins` e função `is_admin()`; cadastro público desligado.
- `proxy.ts` renova a sessão; `requireAdmin()` protege cada página e ação.
- **Pronto quando:** testes provam que visitante e usuário fora de `admins` são barrados na página **e** na ação.

### 0.5 Base visual
- Tokens de cor, fontes com `next/font`, cabeçalho, rodapé, botões, campos e página de erro.
- **Pronto quando:** navegável por teclado e legível a 360 px de largura.

### 0.6 Publicação
- Projeto na Vercel, prévia por PR, região `gru1`, `noindex` fora de produção.
- **Pronto quando:** a prévia abre e nenhuma variável secreta aparece no JavaScript do navegador.
