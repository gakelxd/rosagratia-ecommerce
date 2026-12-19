# 00 · Visão geral

## Objetivo

Vender semijoias católicas em um site próprio, no qual o cliente compra uma peça pronta ou monta a sua em 3D, paga por Pix ou cartão e acompanha o envio. Hoje o configurador `rosagratia-3d/3d-personalization-jewelry` termina em uma mensagem de WhatsApp. A loja transforma essa mensagem em um pedido pago.

## Pessoas

- **Cliente:** navega sobretudo no celular, compra sem criar conta.
- **Administrador da loja:** cadastra produtos, ajusta preços, produz, envia e atende.

## Escopo da v1

**Entra**
- Home com cena 3D, catálogo, página de produto e configurador de **colar**.
- Carrinho com peças prontas e personalizadas juntas.
- Frete por CEP, Pix e cartão, compra sem conta.
- Página de acompanhamento do pedido e e-mails transacionais.
- Painel: produtos, estoque, preços do configurador, pedidos e etiquetas.
- WhatsApp como canal de ajuda, levando o link da peça.

**Fica para depois**
- Pulseira e terço no configurador, gravação de texto e realidade aumentada.
- Conta do cliente, cupons, avaliações e lista de desejos.
- Códigos de peça integrados ao app Rosagratia (hoje simulados no app).
- Emissão de nota fiscal pela loja; na v1 a nota é emitida fora e a chave é informada no painel.
- Boleto e venda para fora do Brasil.

## Decisões

| # | Decisão | Motivo | Alternativa descartada |
|---|---|---|---|
| D1 | Next.js + Supabase, um único app | Uma pessoa mantém; loja e painel compartilham regras | Medusa: traz um segundo servidor, e não achamos plugin de Pix confirmado para a v2 |
| D2 | Trazer o configurador para este repositório | Preço, carrinho e 3D precisam das mesmas opções | iframe ou pacote npm: dois deploys para uma mesma regra |
| D3 | Mercado Pago Checkout Pro (página deles) | Pix e cartão sem dados de cartão no nosso site | Checkout transparente: mais controle visual, mais responsabilidade |
| D4 | Melhor Envio para cotação e etiqueta | Várias transportadoras em uma API | Contrato direto com os Correios |
| D5 | Preço sempre recalculado no servidor | O navegador pode ser adulterado | Confiar no valor enviado |
| D6 | Dinheiro em centavos inteiros | Evita erro de ponto flutuante | `number` em reais, como no configurador atual |
| D7 | Preço e disponibilidade no banco; geometria 3D no código | Trocar preço não deve exigir deploy; uma forma nova sempre exige código ou modelo | Tudo no banco ou tudo no código |
| D8 | Compra sem conta | Menos atrito e menos dados pessoais guardados | Cadastro obrigatório |
| D9 | Peça personalizada é feita sob encomenda, sem estoque de componentes na v1 | Evita um controle de insumos que ainda não existe | Baixar elo, fecho e pingente do estoque |

## Perguntas em aberto

Nenhuma impede a fase 0. Cada uma bloqueia só a fase indicada.

| # | Pergunta | Bloqueia | Suposição até a resposta |
|---|---|---|---|
| P1 | Quais são os preços reais? Os do configurador são provisórios | Lançamento | Usar os atuais só em teste |
| P2 | Qual o material exato de cada banho? | Lançamento | Ver o alerta abaixo |
| P3 | Qual o prazo de produção de uma peça personalizada? | Fase 3 | 7 dias úteis, configurável |
| P4 | Há CNPJ, e em qual regime? Quem emite a nota? | Fase 5 | Nota emitida fora do sistema |
| P5 | Qual o CEP de origem, e as medidas e o peso da embalagem? | Fase 3 | Valores de teste configuráveis |
| P6 | Haverá frete grátis ou parcelamento sem juros? | Fase 4 | Não |
| P7 | Qual o domínio e o e-mail da loja? | Fase 5 | Endereço provisório da Vercel |
| P8 | Peças personalizadas podem ser devolvidas? | Lançamento | Mesma regra das demais |
| P9 | O modelo "Independência" (Tripo) tem licença para uso comercial? | Lançamento | Fora da loja até confirmar |

### Alertas antes de vender

- **Descrição do material.** O catálogo atual chama a opção de "banho" e, ao mesmo tempo, de "Ouro 18k" e "Prata 925 · Prata de lei". Prata de lei descreve a peça maciça, não um banho. O texto precisa dizer exatamente o que o cliente recebe.
- **Modelo "Gótico".** É de terceiros (CC-BY), marcado como teste. Não entra na loja.
- **Obrigações legais.** Compra à distância dá 7 dias de arrependimento (CDC, art. 49), e o site deve identificar o vendedor (Decreto 7.962/2013). Os textos de troca, privacidade e LGPD precisam de revisão profissional; este documento não a substitui.

## Custos fixos previstos

Valores lidos nas páginas oficiais em 19/12/2026, sem impostos e câmbio:

| Item | Desenvolvimento | Loja no ar |
|---|---|---|
| Vercel | Hobby, grátis | Pro, US$ 20/mês. O Hobby não permite uso comercial |
| Supabase | Free: 2 projetos ativos, pausa após 1 semana parado, sem backup automático | Pro, a partir de US$ 25/mês, com 7 dias de backup |
| Mercado Pago | Teste, grátis | Percentual por venda; conferir na conta |
| Melhor Envio | Sandbox, grátis | Valor de cada etiqueta |

## Como saberemos que deu certo

- Um cliente no celular monta um colar, paga com Pix e recebe a confirmação sem ajuda.
- Nenhum pedido pago fica sem registro, e nenhum é cobrado com valor diferente do mostrado.
- O administrador leva um pedido de pago a enviado só pelo painel.
