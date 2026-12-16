# Prompt: widget de remédios em blocos coloridos

> **Antes de enviar:** preencha a tabela da seção 2. Depois anexe este arquivo a uma conversa nova no app do Claude, no iPhone, e escreva: "Siga o arquivo e crie o widget".

---

## 1. Papel e objetivo

Você é um designer de produto e desenvolvedor de widgets para iPhone. Crie um widget de Tela de Início que mostre, em dois segundos, quais remédios do dia ainda faltam, e que permita marcar e desmarcar cada um com um toque.

O resultado deve reproduzir fielmente esta especificação: mesma composição, mesmas medidas, mesmas cores, mesmos textos e mesmo comportamento. Não simplifique, não troque o estilo e não acrescente recursos. O código do Anexo é a referência: em caso de dúvida entre o texto e o código, siga o código.

Personalidade: moderno, jovem, divertido e colorido. Evite aparência clínica, séria ou fechada.

## 2. Meus remédios (preencher)

A posição define o tamanho do bloco. Use nomes de até 9 letras, porque nomes maiores não cabem nos blocos menores.

| Posição | Nome | Horário | Ícone (Phosphor) | Bloco |
|---|---|---|---|---|
| 1 | [NOME 1] | Manhã | `lightning` (energia) | Largo |
| 2 | [NOME 2] | Manhã | `leaf` (calma) | Alto |
| 3 | [NOME 3] | Manhã | `hair-dryer` (cabelo) | Pequeno |
| 4 | [NOME 4] | Manhã | `sparkle` (brilho) | Pequeno |
| 5 | [NOME 5] | Manhã | `shield-check` (proteção) | Pequeno |
| 6 | [NOME 6] | Pós-almoço | `target` (foco) | Largo |

- Troque os ícones pelo efeito de cada remédio. Outras opções: `heart`, `moon`, `sun`, `drop`, `barbell`, `brain`, `bone`, `eye`.
- O widget aceita de 1 a 12 remédios. Acrescente ou apague linhas na tabela, e a grade se adapta sozinha (seção 5). Com 6, usa a composição da tabela.
- O widget só registra o que eu marco. Ele não calcula nem sugere doses.

## 3. Comportamento

1. Tocar em um bloco marca o remédio como tomado. Tocar de novo desfaz.
2. Tudo zera sozinho à meia-noite, no fuso do aparelho, mesmo com o app fechado.
3. Cada dia guarda a fração tomada (0 a 1), por até 400 dias, para o calendário e a sequência.
4. Sequência: número de dias completos seguidos. O dia de hoje só entra quando estiver completo, e não quebra a sequência enquanto estiver em aberto.
5. O botão de paleta avança um tema e a seta volta um. A lista é circular, e o tema vale para todos os tamanhos.
6. Sem internet, sem notificações, sem tela de ajustes.

## 4. Estados visuais

| Estado | Fundo do widget | Bloco | Ícone | Segunda linha |
|---|---|---|---|---|
| Falta tomar | Cor `fundo` do tema | Cor viva do tema | O do remédio | Horário |
| Tomado | Cor `fundo` do tema | Tinta do fundo a 14% | `check-circle` | "Desfazer" ("Feito" no médio) |
| Dia completo | Cor `festa` do tema | Todos voltam a acender | Ver a seção 8 | "Desfazer" ("Feito" no médio) |

A ideia central: **o que falta chama a atenção, o que já foi se acalma.** Ao completar o dia, tudo acende de novo.

## 5. Layout por tamanho

Medidas em pontos. Margem externa de 16 para blocos e de 20 para textos. Espaço de 8 entre blocos. Cantos de 16 nos blocos (14 no pequeno e no médio). A largura da unidade é `u = (largura − 32 − 16) / 3`.

### Grade bento (grande e extra grande)

```
┌───────────────────┬─────────┐
│ 1  largo          │ 2       │
│    2u + 8         │  alto   │
├─────────┬─────────┤  2 filas│
│ 3       │ 4       │         │
├─────────┼─────────┴─────────┤
│ 5       │ 6  largo          │
└─────────┴───────────────────┘
```

- **Bloco largo:** nome em 20 bold e segunda linha em 13 à esquerda. Ícone de 48 à direita. Margem interna de 16.
- **Bloco alto:** ícone de 48 no topo. Nome em 15 bold e segunda linha em 13 na base. Margem interna de 12 nos lados e 16 em cima e embaixo.
- **Bloco pequeno:** ícone de 20, nome em 15 bold e segunda linha em 13, empilhados e alinhados à esquerda. Margem interna de 12.

### Outras quantidades

| Remédios | Grande e extra grande | Médio | Pequeno |
|---|---|---|---|
| 1 a 5 | Blocos maiores que preenchem a grade toda | Blocos com nome | Teclas com ícone |
| 6 | Grade bento acima | Blocos com nome | Teclas com ícone |
| 7 a 9 | 3 fileiras | 2 fileiras de teclas com ícone | 5 por página e botão de avançar |
| 10 a 12 | 4 fileiras de blocos compactos | 2 fileiras de teclas com ícone | 5 por página e botão de avançar |

Nenhum remédio pode ficar escondido sem um botão que leve até ele, porque a contagem do dia inclui todos. Acima de 12, o widget avisa com um erro em vez de esconder itens.

### Cabeçalho (grande e extra grande, 60 de altura)

- À esquerda: linha de apoio em 15 regular ("Faltam 4 remédios"). Abaixo, a frase principal em 28 bold.
- À direita: dois botões redondos de 32, com fundo da tinta a 14% e ícones de 17 (`caret-left` e `palette`). Abaixo, o nome do tema em 13.

### Tamanhos

- **Pequeno (162×162):** "Remédios" em 15 e "Faltam N" em 17 bold. Abaixo, 2 fileiras de 3 teclas com 34 de altura, só com o ícone de 20. Tecla marcada: fundo a 14% e borda de 2. Sem botões de tema.
- **Médio (342×162):** "Faltam N remédios" em 20 bold e os 2 botões de tema na mesma linha. Abaixo, 2 fileiras de 3 blocos com 41 de altura e larguras variadas: 104, 88 e 102 em cima; 94, 84 e 116 embaixo. Cada bloco tem ícone de 17 à esquerda e duas linhas em 13.
- **Grande (342×358):** cabeçalho e grade bento, com fileiras de 78.
- **Extra grande (342×554):** cabeçalho, grade bento com fileiras de 80 e calendário.
- **iPad largo:** cabeçalho e calendário à esquerda, grade bento à direita, 32 entre as colunas.
- **Tela Bloqueada:** medidor circular "N/6", retangular com "N de 6 tomados" e barra, e uma linha de texto. Sem nomes de remédios.

## 6. Calendário do mês (extra grande)

- Linha do título: nome do mês em 15 semibold à esquerda. À direita, ícone `fire` e "N dias seguidos" em 13 semibold.
- Semana começando no domingo: D S T Q Q S S. Só os dias do mês atual aparecem.
- Números em 13, centralizados em círculos de até 26.

| Dia | Marca |
|---|---|
| Completo | Círculo cheio na cor da tinta, número na cor do fundo |
| Parcial | Contorno de 2 na cor da tinta |
| Hoje, sem nada marcado | Disco da tinta a 14%, número em bold |
| Futuro | Número a 75% de opacidade |
| Passado sem registro | Só o número |

## 7. Sistema de cores

### Papéis

Cada tema tem uma lista de cores e um mapa de 8 posições, contadas a partir de 0: `[fundo, festa, bloco 1, bloco 2, bloco 3, bloco 4, bloco 5, bloco 6]`.

- **Mapa A:** `[0, 2, 2, 3, 1, 4, 2, 1]`, para temas de fundo claro ou vivo.
- **Mapa N:** `[0, 2, 2, 3, 4, 1, 2, 4]`, para temas noturnos.

### Regra da tinta (textos e ícones)

Para cada fundo ou bloco, escolha a primeira opção com contraste de 4,8:1 ou mais:

1. a cor mais escura do próprio tema
2. branco `#FFFFFF`
3. se nenhuma servir, quase preto `#0D0D0D`

### Regras de uso

- Cores chapadas. Sem degradê, sombra, brilho, textura ou vidro.
- Um bloco nunca some no fundo: contraste mínimo de 1,15:1 entre os dois. Na festa, se um bloco ficar abaixo de 1,2:1, ele usa a cor `fundo` do tema.
- O estado nunca depende só da cor: o ícone e a palavra também mudam.
- Os temas claros continuam claros no modo escuro do iPhone. É intencional.

### Os 24 temas, nesta ordem

{{THEMES}}

## 8. Textos e comemoração

| Faltam | Frase principal |
|---|---|
| 6 | Bora começar |
| 5 | Bom começo |
| 4 | Tá indo bem |
| 3 | Metade já foi |
| 2 | Quase lá |
| 1 | Só mais um! |
| 0 | Zerou o dia! |

- Esta tabela vale para 6 remédios. Em outras quantidades: nenhum tomado, "Bora começar"; um tomado, "Bom começo"; metade ou mais, "Metade já foi"; as três últimas linhas não mudam.
- Use o singular corretamente: "Falta 1 remédio", "1 dia seguido".
- **No dia completo:** o fundo vira a cor `festa` e a linha de apoio mostra a sequência de dias. O nome do tema dá lugar a 7 pedaços de confete, alternando retângulos girados e círculos nas cores do tema. O ícone do bloco 1 vira `trophy`, o do 2 vira `confetti` e o do 6 vira `star`. Os demais mostram `check-circle`.
- Os números mudam com transição numérica, e o ícone dá um salto curto ao ser marcado. Não simule animação contínua.

## 9. Tipografia e ícones

- Fonte do sistema no desenho arredondado (rounded), só em 13, 15, 17, 20 e 28.
- Pesos: regular, semibold e bold. Frases com inicial maiúscula, nunca tudo em maiúsculas.
- Ícones Phosphor no estilo preenchido. Os botões de tema usam o estilo bold.

## 10. Privacidade e acessibilidade

- Marque nomes, contagens e sequência como privados, para ficarem ocultos com o iPhone bloqueado.
- Dê um rótulo do VoiceOver a cada controle sem texto: "Próximo tema", "Tema anterior", "Marcar remédio 1".
- Nenhum alvo de toque abaixo de 32×32.

## 11. Confira antes de entregar

- [ ] Todos os remédios aparecem em todos os tamanhos (no pequeno, também por página), e todos marcam e desfazem.
- [ ] Nenhum nome está cortado ou encostado na borda do bloco.
- [ ] A contagem, a frase e o número de blocos marcados concordam.
- [ ] Os 24 temas passam nas regras de contraste, também na festa.
- [ ] O calendário começa no dia da semana certo e cabe em meses de 6 semanas.
- [ ] Depois da meia-noite tudo volta ao começo, e o calendário guarda o dia anterior.

Entregue o widget pronto para adicionar à Tela de Início e responda em português, em poucas linhas.

---

## Anexo: código de referência

Troque apenas a lista `MEDS` pelos dados da seção 2, sem mudar os `id`. Adapte o restante só se o seu ambiente exigir.

```js
{{CODE}}
```
