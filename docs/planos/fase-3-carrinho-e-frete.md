# Fase 3 · Carrinho e frete

**Resultado:** carrinho com peça pronta e personalizada, e frete calculado pelo CEP.
Spec: [compra](../specs/04-compra.md).

### 3.1 Confirmar o Melhor Envio
- Resolver V4 e V5 no sandbox. Guardar respostas de exemplo **sem dados pessoais** para os testes e corrigir a spec.
- **Pronto quando:** uma cotação real do sandbox foi obtida e os campos estão documentados.

### 3.2 Carrinho
- Persistência versionada no aparelho; dados corrompidos ou antigos não quebram a página.
- Peças iguais se somam; configurações diferentes ficam separadas. Miniatura da peça (I7).
- Função no servidor que devolve preços, estoque e avisos de mudança.
- **Pronto quando:** preço adulterado no aparelho não altera o total do servidor.

### 3.3 Configurações da loja
- Migração `store_settings` e tela: CEP de origem, embalagem, peso padrão e prazo de produção.
- **Pronto quando:** faltando dado obrigatório, o painel avisa e o frete não é oferecido.

### 3.4 Cotação
- `ShippingProvider`, implementação Melhor Envio e versão simulada.
- Conexão OAuth pelo painel com `state` verificado; token em `integration_tokens`; renovação diária protegida por `CRON_SECRET`.
- Limite de requisições, espera máxima e cache de 10 minutos.
- **Pronto quando:** testes cobrem CEP inválido, sem serviço, API lenta, token vencido e troca de item após a cotação.
