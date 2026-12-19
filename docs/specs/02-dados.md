# 02 · Dados

Convenções: valores em centavos (`integer`, sufixo `_cents`), fatores em pontos-base (`10000` = 1,00), datas em `timestamptz`, chaves `uuid`.

## Catálogo

| Tabela | Campos principais |
|---|---|
| `products` | `slug` único, `name`, `description`, `status` (`draft`, `active`, `archived`), `config` opcional (abre a peça no 3D), `production_days` |
| `product_images` | `product_id`, `path`, `alt` obrigatório, `position` |
| `product_variants` | `product_id`, `sku` único, `label`, `price_cents`, `stock` (≥ 0), `weight_g`, `active` |
| `collections`, `collection_products` | Agrupamentos e ordem |

## Opções do configurador

`configurator_options`: `kind` + `slug` (únicos juntos), `label`, `hint`, `active`, `position`, `base_price_cents`, `price_per_cm_cents`, `factor_bp`.

| `kind` | Usa | `slug` de hoje |
|---|---|---|
| `piece` | `active` | colar, pulseira, terco |
| `chain` | `base_price_cents`, `price_per_cm_cents` | cadeado, bolinha, veneziana |
| `thickness` | `factor_bp` | fina, media, grossa |
| `length` | rótulo | 40, 45, 50, 60, 70 |
| `metal` | `factor_bp` | ouro, prata, rose |
| `pendant` | `base_price_cents` | nenhum, coracao, cruz, medalha, ponto-de-luz |

O `slug` liga a linha à geometria no código (elo, cor, modelo). Regras:
- O painel edita texto, preço, ordem e disponibilidade. Não cria nem renomeia `slug`.
- A loja oferece uma opção só se ela estiver ativa no banco **e** existir no código.
- Um teste compara os dois lados e acusa diferenças.

### Cálculo

```
total = arredonda(
  ((base + porCm × comprimento) × espessura_bp + pingente × 10000) × banho_bp / 100000000
)
```

O arredondamento acontece uma vez, no fim. Casos de referência com os preços provisórios:

| Configuração | Centavos |
|---|---|
| cadeado, média, 45 cm, ouro, coração | 14380 |
| cadeado, grossa, 45 cm, prata, coração | 20122 |

## Pedido

| Tabela | Campos principais |
|---|---|
| `orders` | `number` legível, `access_token_hash`, `idempotency_key` única, `status`, `needs_review`, cliente (`name`, `email`, `phone`, `cpf`), endereço, `items_cents`, `shipping_cents`, `total_cents`, serviço e prazo de frete, `expires_at` |
| `order_items` | `kind` (`variant`, `custom`), `variant_id` opcional, `title`, `config` e `config_version`, `unit_price_cents`, `quantity`, `price_breakdown` |
| `payments` | `order_id`, `provider`, `provider_payment_id` único, `status`, `method`, `amount_cents`, `refunded_cents` |
| `shipments` | `order_id`, `provider_shipment_id`, `status`, `tracking_code`, `tracking_url`, `invoice_key` |
| `order_events` | Histórico: `type`, `actor`, `data` sem dados pessoais |
| `webhook_events` | `provider` + `event_key` únicos, `status`, `attempts`, `processed_at`, `error_code` |
| `notifications` | `order_id` + `type` únicos, `status`, `attempts` |

`order_items` é uma **fotografia**: guarda nome, configuração e preço do momento. Mudar o catálogo depois não altera pedidos.

Também: `admins` (`user_id`), `store_settings` (CEP de origem, embalagem, prazo, textos) e `integration_tokens` (Melhor Envio; RLS sem política, só o servidor lê).

## Estados do pedido

```
awaiting_payment ─► paid ─► in_production ─► ready ─► shipped ─► delivered
       │             │            │            │
       ├─► expired   └────────────┴────────────┴─► canceled
       └─► canceled
```

- Pedido só com peças prontas pode ir de `paid` direto a `ready`.
- Reembolso é estado do **pagamento**, não do pedido. Cancelar pedido pago exige reembolso, registrado à parte.
- `needs_review` marca o que exige uma pessoa: valor divergente, pagamento aprovado sem estoque, contestação ou reembolso inesperado.
- Pagamento aprovado após `expired`: o sistema tenta reservar de novo. Se conseguir, vai para `paid`; se não, vai para `paid` com `needs_review`. **Nunca ignora dinheiro recebido.**
- Transições passam por uma função única no banco, que valida a origem, muda o estado e grava `order_events` na mesma transação. Repetir a mesma transição não tem efeito.

## Estoque

`create_order` roda em uma transação:
1. Se a `idempotency_key` já existe, devolve o pedido existente.
2. Reduz `stock` com `update … where stock >= quantidade`, sempre em ordem de `variant_id` para evitar travamento mútuo.
3. Se faltar algum item, desfaz tudo e informa qual.
4. Insere pedido, itens e evento.

Expirar ou cancelar antes do envio devolve o estoque, uma única vez. Peças personalizadas não usam estoque.

Somente o servidor executa essas funções: `execute` é revogado de `public`, `anon` e `authenticated`.

## Acesso (RLS)

| Tabelas | Público | Administrador |
|---|---|---|
| Catálogo e opções | Lê somente o que está ativo | Lê e altera |
| Pedidos, itens, pagamentos, envios, eventos | Nada | Lê; altera somente por funções do servidor |
| `store_settings` | Nada | Lê e altera |
| `admins`, `integration_tokens`, `webhook_events`, `notifications` | Nada | Nada direto |

No Storage, as fotos de produto são públicas para leitura e só o administrador envia.

## Dados pessoais

- Coletar apenas o necessário para entregar e emitir a nota. Não guardar nenhum dado de cartão.
- Prazo de retenção a definir com a contabilidade (P4). Depois dele, anonimizar o cliente e manter os valores.
- Pedido nunca pago: anonimizar após 90 dias.
