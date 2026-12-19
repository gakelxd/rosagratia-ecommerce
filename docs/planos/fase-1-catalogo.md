# Fase 1 · Catálogo

**Resultado:** o administrador publica uma peça com fotos e ela aparece na loja.

### 1.1 Esquema
- Migrações de produtos, imagens, variantes e coleções, com RLS e restrições (`stock >= 0`, preço ≥ 0).
- Bucket de fotos com tipo e tamanho limitados. Dados de exemplo fictícios.
- **Pronto quando:** testes com a chave pública não leem rascunho nem gravam nada.

### 1.2 Painel de produtos
- Listar, criar, editar, publicar e arquivar; variantes, estoque e coleções.
- Fotos: enviar, ordenar e exigir texto alternativo.
- Validação Zod no servidor; preço digitado em reais e guardado em centavos.
- **Pronto quando:** `1.234,56` vira `123456`, e valor inválido é recusado com mensagem clara.

### 1.3 Loja
- Lista com filtro por coleção, página de produto, estados vazio e esgotado.
- Salvar no painel revalida as páginas afetadas.
- Título, descrição, imagem social e dados estruturados de produto.
- **Pronto quando:** teste ponta a ponta cria o produto no painel e o encontra na loja.
