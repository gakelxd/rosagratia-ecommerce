# Rosagratia E-commerce

Loja de semijoias católicas da Rosagratia, com peças prontas e peças montadas pelo cliente em 3D.

**Situação:** fase 0 (fundação). Há app base, login do painel e testes; ainda não há produtos à venda.

## Rodar na sua máquina

Precisa de Node 24.15 ou mais novo e do Docker aberto.

```sh
npm ci
npm run db:start   # a primeira vez baixa as imagens e demora
npm run db:env     # cria .env.local com as chaves locais
npm run admin:criar -- voce@exemplo.com
npm run dev        # http://localhost:3000 e /admin
```

Os demais comandos e as regras do código estão no [CLAUDE.md](CLAUDE.md).

## Documentação

| Documento | Conteúdo |
|---|---|
| [Visão geral](docs/specs/00-visao-geral.md) | Objetivo, escopo, decisões e perguntas em aberto |
| [Arquitetura](docs/specs/01-arquitetura.md) | Stack, pastas, segurança, ambientes e testes |
| [Dados](docs/specs/02-dados.md) | Tabelas, regras de acesso, estoque e estados do pedido |
| [Experiência 3D](docs/specs/03-experiencia-3d.md) | Configurador, interações e desempenho |
| [Compra](docs/specs/04-compra.md) | Carrinho, frete, pagamento e falhas |
| [Planos de execução](docs/planos/README.md) | Fases, dependências e critérios de pronto |

As specs dizem **o que** e **por quê**; os planos dizem **em que ordem** e **como saber que acabou**. Se divergirem, vale a spec, e o plano deve ser corrigido.
