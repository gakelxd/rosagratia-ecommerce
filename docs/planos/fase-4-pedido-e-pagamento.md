# Fase 4 · Pedido e pagamento

**Resultado:** compra completa em ambiente de teste, com Pix e cartão. É a fase de maior risco: revisar com calma.

### 4.1 Confirmar o Mercado Pago
- Resolver V1, V2 e V3 com credenciais de teste e atualizar a spec.
- **Pronto quando:** uma cobrança de teste foi paga, e um aviso real teve a assinatura validada.

### 4.2 Pedido no banco
- Migrações de pedido, itens, pagamentos, eventos e avisos; `create_order` e função de transição.
- **Pronto quando:** testes em Postgres real provam que:
  - duas compras simultâneas da última peça geram um só pedido;
  - a mesma chave de idempotência devolve o mesmo pedido;
  - falha no meio não deixa estoque reduzido;
  - expirar duas vezes devolve o estoque uma vez;
  - a chave pública não executa as funções.

### 4.3 Checkout
- Formulário com validação de CPF, telefone e endereço; busca de CEP com preenchimento manual sempre possível.
- Releitura de preço, estoque e frete, com tela de "isto mudou".
- **Pronto quando:** clique duplo não duplica pedido nem cobrança.

### 4.4 Cobrança e webhook
- `PaymentGateway`, criação da cobrança, rota do webhook e atualização em transação.
- **Pronto quando:** testes cobrem assinatura inválida, aviso repetido, fora de ordem, valor divergente, pagamento após expirar com e sem estoque, e reembolso parcial e total.

### 4.5 Conciliação
- Tarefa a cada 5 minutos, protegida e segura para rodar duas vezes ao mesmo tempo.
- **Pronto quando:** com o webhook desligado, um pagamento aprovado ainda vira pedido pago; com a API fora, nada expira.

### 4.6 Página do pedido
- Acesso por token, estados em linguagem simples e botão para retomar o pagamento dentro do prazo.
- **Pronto quando:** token errado dá 404 e o retorno do Mercado Pago, sozinho, não mostra "pago".
