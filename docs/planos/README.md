# Planos de execução

| Fase | Entrega | Depende de |
|---|---|---|
| [0 · Fundação](fase-0-fundacao.md) | App vazio no ar, com CI, banco e login do painel | — |
| [1 · Catálogo](fase-1-catalogo.md) | Produtos publicados pelo painel e vistos na loja | 0 |
| [2 · Experiência 3D](fase-2-experiencia-3d.md) | Configurador na loja, com preço do servidor | 0; a tarefa 2.5 pede a 1 |
| [3 · Carrinho e frete](fase-3-carrinho-e-frete.md) | Carrinho misto com frete real | 1 e 2 |
| [4 · Pedido e pagamento](fase-4-pedido-e-pagamento.md) | Compra de ponta a ponta em teste | 3 |
| [5 · Operação](fase-5-operacao.md) | Produzir, enviar e avisar pelo painel | 4 |
| [6 · Lançamento](fase-6-lancamento.md) | Primeira venda real | 5 e perguntas em aberto |

```
0 ─┬─► 1 ─┬─► 3 ─► 4 ─► 5 ─► 6
   └─► 2 ─┘
```

As fases 1 e 2 podem andar ao mesmo tempo, em branches separadas, porque mexem em pastas diferentes. A tarefa 2.5 fica para depois que a fase 1 entrar na `main`.

## Como trabalhar

- Uma branch e um PR por tarefa numerada. Nada direto na `main` depois da fase 0.
- Toda tarefa termina com formato, lint, tipos, testes e build passando.
- Regra de dinheiro, estoque, acesso ou estado começa pelo teste que falha.
- Migração aplicada não é editada; cria-se outra.
- O PR diz o que foi verificado e o que não foi.
- Uma tarefa só muda de escopo se a spec mudar antes.

## Contas que só o dono pode criar

| Conta | Necessária na fase |
|---|---|
| Supabase: projeto de desenvolvimento | 0 |
| Vercel, ligada ao repositório | 0 |
| Melhor Envio: conta **sandbox** e aplicativo | 3 |
| Mercado Pago: aplicação e credenciais de teste | 4 |
| Resend e domínio | 5 |
| Contas e planos de produção | 6 |

As chaves são digitadas pelo dono direto nos painéis ou no `.env.local`, nunca em conversa, issue ou PR.
