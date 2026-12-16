# Notas de design

[English](design.md) · **Português**

O widget passou por várias versões em dois dias de conversa. Estas notas registram o que mudou e por quê.

## Como evoluiu

| Versão | Ideia | Resultado |
|---|---|---|
| 1 | Um tema de masmorra com dois mascotes originais | Descartada. A história competia com a lista |
| 2 | Frascos de poção que se esvaziam a cada dose | Descartada. A metáfora era melhor, mas ainda havia decoração demais |
| 3 | Uma cartela: uma cápsula por item, em fundo azul escuro | Útil, mas todos os quadros eram iguais e o tom era sério |
| 4 | A grade de pontos de quatro semanas virou um calendário do mês | Mantida. Datas passam mais confiança do que pontos |
| 5 | Blocos de cor em tamanhos diferentes, temas, ícones e comemoração | O design atual |

## Decisões

**O que falta chama a atenção, o que já foi se acalma.** Um item em aberto tem um bloco vivo. Depois de tomado, ele fica em um tom de 14%. No dia completo, todos os blocos acendem de novo, então a comemoração usa as mesmas cores.

**O estado nunca depende só da cor.** O ícone vira um visto e a palavra também muda. O tamanho pequeno não tem palavras, então a tecla marcada ganha uma borda.

**A cor do texto é calculada, não escolhida.** Com 24 temas e 6 blocos em cada um, escolher à mão daria errado mais cedo ou mais tarde. O widget tenta a cor mais escura do tema, depois o branco e depois um quase preto, e usa a primeira que for legível. Os testes verificam todas as combinações.

**Nenhum item fica escondido.** O primeiro layout foi desenhado para seis itens. Com um sétimo, a contagem incluía um item que nenhum tamanho mostrava, e o dia nunca se completava. Agora cada quantidade de 1 a 12 tem a sua grade, e os testes verificam que todo item pode ser alcançado em todos os tamanhos.

**Temas são dados.** Um tema é uma lista de cores e um mapa que liga cada cor a um papel. Criar outro exige uma única linha.

**Temas claros continuam claros à noite.** Isso contraria a recomendação comum para o modo escuro. É uma escolha: as primeiras versões pareciam fechadas por serem escuras. Cinco temas têm fundo escuro, para quem prefere.

**O histórico é só um número por dia.** Cada dia guarda a fração tomada, de 0 a 1, por até 400 dias. O calendário e a sequência saem daí.

## Limites

- O widget não tem tela de ajustes, então o tema muda por botões no próprio widget.
- O WidgetKit mostra imagens paradas. A comemoração é um quadro fixo com uma transição curta.
- O limite é de 12 itens. Acima disso, os blocos ficariam pequenos demais para ler ou tocar, então o widget para com um erro.
- Nomes com mais de nove letras, em média, não cabem nos blocos menores.

## Privacidade

O repositório usa apenas itens de exemplo. Os nomes e as contagens do widget são marcados como privados, para que o iOS possa ocultá-los com o telefone bloqueado. A versão da Tela Bloqueada nunca recebe um nome.
