<div align="center">

# Pill Bento

**Um controle diário de remédios, colorido, para a Tela de Início do iPhone.**

[![CI](https://github.com/D-henrique/pill-bento/actions/workflows/ci.yml/badge.svg)](https://github.com/D-henrique/pill-bento/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-FF4F79)](LICENSE)
![Projeto de hobby](https://img.shields.io/badge/status-projeto_de_hobby-FFC23C)

[English](README.md) · **Português**

<img src="docs/images/presentation-tropical.png" alt="O widget na Tela de Início de um celular, ao lado dos tamanhos pequeno, médio e grande e dos 24 temas de cores" width="900">

</div>

> [!NOTE]
> Este é um **projeto de hobby**, feito por diversão e para uso pessoal. Não tem suporte nem cronograma.

## Sobre

A maioria dos apps de remédio tem cara de clínica. O Pill Bento vai pelo caminho oposto: cada remédio é um bloco de cor forte, que se acalma depois que você toma. O que ainda falta é sempre o que mais chama a atenção na tela.

A interface é em português do Brasil.

## Recursos

- **Um toque marca, outro desfaz.** A lista zera à meia-noite local.
- **Layout bento.** Blocos de tamanhos diferentes, cada um com seu ícone e horário.
- **De 1 a 12 itens.** A grade se adapta à quantidade. No tamanho pequeno, mais de 6 itens viram páginas.
- **24 temas de cores**, trocados no próprio widget.
- **Cor de texto automática.** O texto de todos os temas tem contraste mínimo de 4,5:1, verificado por testes.
- **Calendário do mês e sequência de dias.** Dias completos, parciais e em aberto têm marcas diferentes.
- **Uma pequena comemoração** ao completar o dia.
- **Privado por princípio.** Sem acesso à internet, sem conta e sem coleta de dados. A Tela Bloqueada mostra só a contagem, nunca um nome.

## Tamanhos

| Tamanho | O que mostra |
|---|---|
| Pequeno | Contagem e até seis teclas com ícones, depois páginas |
| Médio | Contagem, nomes, horários e botões de tema. Teclas com ícones a partir de 7 itens |
| Grande | Frase principal e a grade bento completa |
| Extra grande | O layout grande e o calendário do mês |
| Tela Bloqueada | Contadores circular, retangular e em linha |

## Como usar

O Pill Bento roda dentro do app do Claude, que desenha o widget com o WidgetKit. Ele não é um app independente, e não há nada para instalar pela App Store.

**Você precisa** de um iPhone com iOS 26.4 ou mais recente, do app do Claude atualizado e de um plano do Claude que crie widgets. O tamanho extra grande precisa do iOS 27. Esses requisitos valiam em dezembro de 2026; veja mudanças no [artigo de ajuda do Claude](https://support.claude.com/en/articles/18999074).

1. Baixe o arquivo [`prompt/pill-bento.pt-BR.md`](prompt/pill-bento.pt-BR.md).
2. Preencha a tabela da seção 2 com os seus itens.
3. Anexe o arquivo a uma conversa nova no app do Claude e escreva: "Siga o arquivo e crie o widget".
4. Toque e segure a Tela de Início, adicione o widget do Claude e escolha o seu.

O prompt é uma especificação completa, com o código de referência no final, então o resultado deve ficar muito próximo das imagens. Ainda pode haver pequenas diferenças.

## Desenvolvimento

Você precisa do [Node.js](https://nodejs.org) 22 ou mais recente.

```sh
git clone https://github.com/D-henrique/pill-bento.git
cd pill-bento
npm ci
npm test
```

| Comando | O que faz |
|---|---|
| `npm test` | Testa temas, contraste, estado e a montagem em todos os tamanhos |
| `npm run build:docs` | Gera de novo o prompt e a tabela de temas a partir do widget |
| `npm run check:docs` | Falha se um arquivo gerado estiver desatualizado |
| `npm run render` | Redesenha as imagens de `docs/images` |

O `npm run render` precisa de um navegador. Rode `npx playwright install chromium` uma vez ou aponte `CHROME_PATH` para um Chrome instalado.

### Estrutura do projeto

```text
widget/     O widget: um arquivo JavaScript e seus metadados
prompt/     O modelo do prompt e o prompt gerado
scripts/    Geradores da documentação e das imagens
tests/      Testes que rodam o widget em um ambiente simulado
docs/       Notas de design, tabela de temas e imagens
```

O `widget/widget.js` é a única fonte da verdade. O prompt, a tabela de temas e as imagens saem dele.

## Documentação

- [Notas de design](docs/design.pt-BR.md): as decisões, o que não deu certo e o que ensinou
- [Temas](docs/themes.md): as 24 paletas e como as cores são distribuídas (em inglês)
- [Histórico de mudanças](CHANGELOG.md) (em inglês)
- [Como contribuir](CONTRIBUTING.md) (em inglês)

## Mais imagens

<p align="center">
  <img src="docs/images/story-cherry-cola.png" alt="Tema Cherry Cola" width="24%">
  <img src="docs/images/story-electric-dream.png" alt="Tema Electric Dream" width="24%">
  <img src="docs/images/story-tropical-punch.png" alt="Tema Tropical Punch" width="24%">
  <img src="docs/images/story-tropical.png" alt="Tema Tropical" width="24%">
</p>

Os itens de todas as imagens são exemplos. O celular é um desenho genérico.

## Aviso de saúde

O Pill Bento só registra o que você toca. Ele não calcula nem sugere doses, não verifica interações e não envia lembretes. Não é um dispositivo médico e não substitui a orientação de um médico ou farmacêutico.

## Créditos

Idealizado por [Douglas Henrique](https://github.com/D-henrique) e construído em conversa com o [Claude](https://claude.ai), que escreveu o código e a documentação. Vinte dos temas usam cores de [Gradient Color Palettes](https://x.com/yahyavision/status/2131026145936097366), de Yahyavision. Os demais créditos estão em [CREDITS](CREDITS.md).

## Licença

O código, a documentação e as cores dos temas estão sob a [licença MIT](LICENSE). Os demais materiais de terceiros mantêm seus próprios termos, listados em [CREDITS](CREDITS.md).

iPhone e iOS são marcas da Apple Inc. Este projeto não tem vínculo com a Apple ou a Anthropic, nem endosso delas.
