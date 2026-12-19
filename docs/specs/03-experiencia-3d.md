# 03 · Experiência 3D

O 3D serve para o cliente **entender e desejar a peça**. Ele nunca é a única forma de ver preço, escolher opção ou comprar.

## O que já existe e será aproveitado

Origem: `rosagratia-3d/3d-personalization-jewelry`, que continua intacto.

| Parte | Destino | Mudança |
|---|---|---|
| `jewelry/`, `shared/three/` | Igual | Nenhuma de comportamento |
| `viewer/` | Igual | Ler `?diag` ao montar, não ao importar |
| `quality/` | Igual | Detectar ao montar, uma vez por sessão |
| `configuration/` | Igual | Store criada sem `window`; a URL é lida depois de montar |
| `catalog/` | Dividido | Geometria e cor no código; texto e preço no banco |
| `pricing/` | Reescrito | Centavos, recebendo a tabela de preços |
| `panel/` | Refeito | Componentes da loja e botão "Adicionar ao carrinho" |
| `order/` | Reduzido | WhatsApp vira canal de ajuda |
| `scripts/prepare-model.mjs` | Igual | Nenhuma |

**Por que mexer:** `store.ts`, `quality.ts` e `Stage.tsx` acessam `window` ao serem importados. No Next.js isso falha no servidor. A cena é carregada com `next/dynamic` e `ssr: false`, dentro de um Client Component, mas preço, opções e textos são renderizados no servidor.

Convenções mantidas: 1 unidade = 1 cm; frente em +Z; encaixe do pingente em y = 0; banho é só material; `frameloop="demand"` com `invalidate()` nas animações.

## Interações da v1

| # | Onde | Interação |
|---|---|---|
| I1 | Home | Uma peça em 3D gira suavemente e acompanha a rolagem; o banho muda entre as seções |
| I2 | Home e coleções | Botão "Montar a minha" abre o configurador com aquela peça |
| I3 | Produto | Fotos primeiro; "Ver em 3D" quando o produto tem `config` |
| I4 | Configurador | Trocar opção atualiza peça, preço e link na hora |
| I5 | Configurador | Transição curta de câmera ao trocar comprimento ou pingente |
| I6 | Configurador | "Baixar imagem" e "Copiar link" |
| I7 | Carrinho | Miniatura da peça montada |

I6 e I7 usam a mesma captura do canvas, feita logo após desenhar um quadro. A miniatura fica só no aparelho; no pedido, o servidor guarda a configuração, e o painel remonta a peça em 3D a partir dela.

## Interações seguintes, por ordem de valor

1. **Terço**: escolher contas, entremeio e crucifixo. É o item mais ligado à marca.
2. **Gravação**: nome ou data na medalha, com limite de caracteres e conferência antes de pagar.
3. **Pulseira**.
4. **Realidade aumentada**: ver o pingente em tamanho real.
5. **Código da peça** que abre conteúdo no app Rosagratia.

Cada uma ganha spec própria antes de começar.

## Link compartilhável

Os parâmetros atuais continuam: `tipo`, `corrente`, `espessura`, `comprimento`, `banho`, `pingente`. Links antigos seguem válidos. Opção inexistente cai no padrão; opção inativa aparece como indisponível, **sem trocar em silêncio**.

## Desempenho

Medido na versão de produção, em um celular Android intermediário real:

| Medida | Limite |
|---|---|
| LCP da home e do produto | 2,5 s |
| INP | 200 ms |
| CLS | 0,1 |
| JavaScript de 3D no carregamento inicial de páginas sem 3D aberto | 0 KB |
| Modelo `.glb` de cada pingente | Até 1 MB; acima disso, justificar |
| Giro da peça no nível `media` | 30 quadros/s ou mais |

- Uma imagem estática ocupa o lugar da cena até ela estar pronta, com o mesmo tamanho.
- Na home, a cena carrega depois do conteúdo principal e só quando visível.
- Só um canvas ativo por página. Fora da tela, não desenha.
- Os pingentes `.glb` deixam de ser pré-carregados todos juntos: carrega o escolhido.
- O modelo "Independência" tem 2,6 MB e precisa de redução, se for usado.

## Acessibilidade e falhas

- Todas as escolhas são controles HTML, com rótulo e uso por teclado. A cena tem descrição em texto que reflete a configuração.
- Com "reduzir movimento", não há giro, rolagem animada nem transição de câmera.
- Sem WebGL, com erro de modelo ou com o contexto gráfico perdido: aparece a imagem estática e um aviso curto, e a compra continua possível.
- A cena não captura a rolagem da página no celular. No configurador, o gesto de girar vale só dentro do palco.

## Visual

Paleta do configurador: vinho (`#2a0716` a `#8a1f52`), magenta (`#b8296b`, `#d6488a`) e rosa claro (`#f8e9f0`). Títulos em Cormorant Garamond e textos em Inter, servidos pelo próprio site com `next/font`. Conferir contraste mínimo AA em cada combinação. Textos religiosos exigem fonte; não inventar orações nem citações.
