# Fase 5 · Operação

**Resultado:** o administrador leva um pedido de pago a entregue pelo painel.

### 5.1 Pedidos no painel
- Lista por estado e "precisa de revisão"; detalhe com histórico, peça em 3D e ficha de produção para imprimir.
- Ações só com transições válidas, registrando quem fez.
- **Pronto quando:** a ficha traz tudo o que é preciso para montar a peça sem abrir o 3D.

### 5.2 Etiquetas
- Comprar, gerar e imprimir, com confirmação do valor; campo da chave da nota.
- Webhook de rastreio com assinatura e idempotência.
- **Pronto quando:** falha em cada passo pode ser retomada sem comprar outra etiqueta.

### 5.3 E-mails
- Três mensagens da spec, com versão em texto; fila em `notifications` e reenvio pelo painel.
- **Pronto quando:** webhook repetido envia um só e-mail, e falha de envio não muda o pedido.

### 5.4 Alertas
- Painel inicial com pagamentos em revisão, avisos falhos, token perto de vencer e estoque baixo.
- **Pronto quando:** cada alerta foi provocado em teste e apareceu.
