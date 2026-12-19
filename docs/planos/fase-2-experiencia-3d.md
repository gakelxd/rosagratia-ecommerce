# Fase 2 · Experiência 3D

**Resultado:** o configurador de colar funciona dentro da loja, com preço vindo do banco.
Spec: [experiência 3D](../specs/03-experiencia-3d.md).

### 2.1 Trazer a cena
- Copiar `jewelry`, `viewer`, `quality`, `shared/three`, a geometria do catálogo e `prepare-model.mjs`. Registrar a origem no PR.
- Remover acessos a `window` na importação. Carregar com `ssr: false`.
- Deixar de fora os modelos "Gótico" e "Independência".
- **Pronto quando:** o build passa, não há erro de hidratação, e a cena confere visualmente com o original nos níveis `alta`, `media` e `baixa`.

### 2.2 Preço e opções
- Migração `configurator_options` com os preços provisórios em centavos.
- `priceOf(config, tabela)` puro, com detalhamento.
- **Pronto quando:** os casos da [spec de dados](../specs/02-dados.md) passam, junto com opção inativa, opção inexistente e comparação entre banco e código.

### 2.3 Configurador
- Página `/personalizar` com opções e preço renderizados no servidor.
- Store por página e URL com os parâmetros atuais.
- Copiar link, baixar imagem e pedir ajuda no WhatsApp.
- **Pronto quando:** link antigo abre a mesma peça, e todas as escolhas funcionam por teclado.

### 2.4 Falhas e desempenho
- Imagem de espera, sem WebGL, erro de modelo, contexto perdido e movimento reduzido.
- Carregar só o pingente escolhido; pausar fora da tela.
- **Pronto quando:** os limites da spec foram medidos em celular real, e os números estão no PR. Sem WebGL, um teste conclui a escolha da peça.

### 2.5 Preços no painel
- Depende da fase 1. Editar texto, preço, ordem e disponibilidade, com prévia do efeito em uma peça de exemplo.
- **Pronto quando:** mudar o preço no painel altera o configurador sem deploy.

### 2.6 Home e produto
- Cena da home com rolagem (I1), atalhos para montar (I2) e "Ver em 3D" no produto (I3).
- **Pronto quando:** a home cumpre o LCP com a cena ligada, e nenhuma página sem 3D aberto baixa o código do three.
