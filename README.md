<div align="center">

# Pill Bento

**A colorful daily medication checklist for the iPhone Home Screen.**

[![CI](https://github.com/D-henrique/pill-bento/actions/workflows/ci.yml/badge.svg)](https://github.com/D-henrique/pill-bento/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-FF4F79)](LICENSE)
![Hobby project](https://img.shields.io/badge/status-hobby_project-FFC23C)

**English** · [Português](README.pt-BR.md)

<img src="docs/images/presentation-tropical.png" alt="The widget on a phone Home Screen, beside its small, medium and large sizes and the 24 color themes" width="900">

</div>

> [!NOTE]
> This is a **hobby project**, made for fun and for personal use. It comes with no support and no roadmap.

## About

Most medication trackers look clinical. Pill Bento goes the other way: each medicine is a bold block of color that calms down once you take it. What is left to take is always the loudest thing on the screen.

The interface is in Brazilian Portuguese.

## Features

- **One tap to mark, one tap to undo.** The list resets at local midnight.
- **Bento layout.** Blocks of different sizes, each with its own icon and time of day.
- **1 to 12 items.** The grid adapts to the count. In the small size, more than 6 items turn into pages.
- **24 color themes**, switched from the widget itself.
- **Automatic text color.** Text on every theme reaches a contrast of at least 4.5:1, checked by tests.
- **Month calendar and streak.** Full, partial and open days each have their own mark.
- **A small celebration** when the day is complete.
- **Private by design.** No network access, no account, no analytics. The Lock Screen shows a count and never a name.

## Sizes

| Size | What it shows |
|---|---|
| Small | Count and up to six icon keys, then pages |
| Medium | Count, names, times and theme buttons. Icon keys from 7 items on |
| Large | Headline and the full bento grid |
| Extra large | The large layout plus the month calendar |
| Lock Screen | Circular, rectangular and inline counters |

## Getting started

Pill Bento runs inside the Claude app, which draws the widget with WidgetKit. It is not a standalone iOS app, and there is nothing to install from the App Store.

**You need** an iPhone with iOS 26.4 or later, the latest Claude app, and a Claude plan that can create widgets. The extra large size needs iOS 27. These requirements were current in December 2026; see [the Claude help article](https://support.claude.com/en/articles/18999074) for changes.

1. Download [`prompt/pill-bento.pt-BR.md`](prompt/pill-bento.pt-BR.md).
2. Fill in the table in section 2 with your own items.
3. Attach the file to a new chat in the Claude app and write: "Siga o arquivo e crie o widget".
4. Touch and hold the Home Screen, then add the Claude widget and choose yours.

The prompt is a full specification with the reference code at the end, so the result should be very close to the pictures. Small differences can still happen.

## Development

You need [Node.js](https://nodejs.org) 22 or later.

```sh
git clone https://github.com/D-henrique/pill-bento.git
cd pill-bento
npm ci
npm test
```

| Command | What it does |
|---|---|
| `npm test` | Tests themes, contrast, state and rendering in every size |
| `npm run build:docs` | Rebuilds the prompt and the theme table from the widget |
| `npm run check:docs` | Fails if a generated file is out of date |
| `npm run render` | Redraws the images in `docs/images` |

`npm run render` needs a browser. Run `npx playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

### Project structure

```text
widget/     The widget: one JavaScript file and its metadata
prompt/     The prompt template and the generated prompt
scripts/    Generators for the docs and the images
tests/      Tests that run the widget against a stand-in host
docs/       Design notes, theme table and images
```

`widget/widget.js` is the single source of truth. The prompt, the theme table and the images all come from it.

## Documentation

- [Design notes](docs/design.md): the decisions, the dead ends and what they taught
- [Themes](docs/themes.md): all 24 palettes and how colors are assigned
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)

## More pictures

<p align="center">
  <img src="docs/images/story-cherry-cola.png" alt="Cherry Cola theme" width="24%">
  <img src="docs/images/story-electric-dream.png" alt="Electric Dream theme" width="24%">
  <img src="docs/images/story-tropical-punch.png" alt="Tropical Punch theme" width="24%">
  <img src="docs/images/story-tropical.png" alt="Tropical theme" width="24%">
</p>

The items in every picture are examples. The phone is a generic drawing.

## Health notice

Pill Bento only records what you tap. It does not calculate or suggest doses, check interactions or send reminders. It is not a medical device and does not replace advice from a doctor or pharmacist.

## Credits

Designed by [Douglas Henrique](https://github.com/D-henrique) and built in conversation with [Claude](https://claude.ai), which wrote the code and the documentation. Twenty of the themes use colors from [Gradient Color Palettes](https://x.com/yahyavision/status/2131026145936097366) by Yahyavision. See [CREDITS](CREDITS.md) for the rest.

## License

Code, documentation and theme colors are under the [MIT License](LICENSE). Other third-party material keeps its own terms, listed in [CREDITS](CREDITS.md).

iPhone and iOS are trademarks of Apple Inc. This project is not affiliated with or endorsed by Apple or Anthropic.
