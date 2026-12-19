# Fase 6 · Lançamento

**Resultado:** primeira venda real, acompanhada de perto.

### 6.1 Conteúdo e regras
- Respostas a P1, P2, P8 e P9 da [visão geral](../specs/00-visao-geral.md).
- Páginas de troca, entrega, privacidade, contato e identificação do vendedor, com revisão profissional.
- Se houver análise de visitas, só com consentimento quando exigido.

### 6.2 Revisões
- Segurança: RLS, funções, segredos, webhooks, limites de requisição e cabeçalhos (CSP incluída).
- Acessibilidade e desempenho nas páginas principais, em celular real.
- Sitemap, `robots` e prévia de link no WhatsApp.

### 6.3 Produção
- Planos pagos, projeto Supabase próprio, domínio, chaves reais e webhooks de produção.
- Restaurar um backup em ambiente separado e anotar o tempo.
- Roteiro curto para: desligar o checkout, reverter o deploy e tratar pagamento sem pedido.

### 6.4 Venda assistida
- O dono faz uma compra real de baixo valor no Pix e outra no cartão, gera a etiqueta e reembolsa.
- Abrir para poucas pessoas, comparar Mercado Pago e pedidos todo dia por uma semana e só então divulgar.

**Pronto quando:** por uma semana, todo pagamento corresponde a um pedido de mesmo valor, sem correção manual no banco.
