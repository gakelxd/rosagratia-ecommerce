# 04 · Compra

## Fluxo

1. O cliente adiciona peças ao carrinho, guardado no aparelho. O carrinho leva IDs, configuração e quantidade; o preço nele é só exibição.
2. Informa o CEP e escolhe o frete.
3. Preenche nome, e-mail, telefone, CPF e endereço.
4. O servidor relê preços e estoque, cota o frete de novo e monta o total.
5. Se algo mudou desde a tela anterior, mostra a diferença e pede confirmação. **Nada é cobrado com valor não visto.**
6. `create_order` reserva o estoque e grava o pedido.
7. O servidor cria a cobrança no Mercado Pago e leva o cliente até ela.
8. Na volta, a página do pedido mostra o estado **lido do nosso banco**. O retorno do navegador não confirma pagamento.

Cada tentativa de checkout tem uma chave de idempotência. Clique duplo ou nova tentativa devolve o mesmo pedido e a mesma cobrança.

## Frete (Melhor Envio)

- Cotação: `POST /api/v2/me/shipment/calculate`. Medidas em cm, peso em kg, valor segurado em reais. Usar `custom_price` e `custom_delivery_time`.
- Cabeçalho `User-Agent` é obrigatório, com nome da aplicação e e-mail técnico. Usar um e-mail da loja, nunca pessoal.
- Só o servidor chama a API.
- Prazo mostrado = produção da peça mais demorada + transporte.
- Cotação guardada por até 10 minutos para o mesmo CEP e carrinho.
- Se a API falhar: avisar, permitir tentar de novo e oferecer o WhatsApp. Não inventar valor.
- O acesso (OAuth) dura 30 dias e a renovação 45. Uma tarefa diária renova quando faltarem 10 dias e avisa se falhar.
- Etiqueta: carrinho → compra → geração → impressão. Cada passo guarda o ID do anterior, e uma falha retoma de onde parou, sem comprar duas vezes. Comprar usa o saldo da loja, então exige confirmação no painel com o valor.
- Webhook: cabeçalho `X-ME-Signature`, HMAC-SHA256 do corpo bruto. Responder em menos de 6 segundos.

## Pagamento (Mercado Pago)

- Checkout Pro com Pix e cartão. Sem boleto na v1.
- A cobrança leva o ID do pedido como referência externa e expira em 30 minutos.
- Toda criação envia `X-Idempotency-Key`, derivada do pedido.

### Webhook

1. Ler o corpo bruto e validar `x-signature` com o utilitário do SDK oficial, que usa também `x-request-id` e o `data.id` da URL. Inválida: 401, sem gravar dados.
2. Registrar em `webhook_events`. Repetido e já processado: responder 200.
3. Buscar o pagamento na API. **O conteúdo do aviso nunca é tratado como verdade.**
4. Conferir referência, moeda e valor. Divergência: gravar o pagamento e marcar `needs_review`.
5. Atualizar `payments` e o pedido na mesma transação.
6. Responder 200. Em falha nossa, responder erro para que haja nova tentativa.

O limite de resposta é 22 segundos, com reenvio a cada 15 minutos. Avisos podem chegar repetidos e fora de ordem; um estado antigo não substitui um mais novo.

### Conciliação

Uma tarefa a cada 5 minutos:
- busca pedidos em `awaiting_payment` com mais de 45 minutos e consulta o Mercado Pago;
- aprovado: segue o mesmo caminho do webhook;
- em análise: mantém a reserva e consulta de novo depois;
- sem pagamento: expira e devolve o estoque;
- API fora do ar: não expira nada.

Também reprocessa avisos que falharam. Assim, um webhook perdido não vira pedido perdido.

### Reembolso

Feito no painel do Mercado Pago na v1. O webhook atualiza `payments`; parcial e total são distinguidos por `refunded_cents`.

## E-mails

| Evento | Conteúdo |
|---|---|
| Pedido pago | Resumo, prazo e link de acompanhamento |
| Enviado | Código e link de rastreio |
| Cancelado | Motivo e situação do valor pago |

Falha de e-mail não desfaz pagamento nem estado. A tabela `notifications` evita repetição e permite reenvio.

## O que precisa ser confirmado em teste

A documentação pública lida em 19/12/2026 não resolveu estes pontos. As fases 3 a 5 começam por eles.

| # | Dúvida | Escolha inicial |
|---|---|---|
| V1 | Checkout Pro por Preferences API ou Orders API | Preferences: a documentação lista para o Checkout Pro o aviso de `payment`. `PaymentGateway` isola a troca |
| V2 | Como definir expiração e retirar o boleto | Confirmar nos campos da API escolhida |
| V3 | Como o SDK valida a assinatura e em que versão | Testar com um aviso real de teste |
| V4 | Melhor Envio: endereço de troca de token, impressão e rastreio | Ler as páginas de referência |
| V5 | Melhor Envio: limite de requisições | Não encontrado; limitar do nosso lado |
