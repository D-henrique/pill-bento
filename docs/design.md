# Design notes

**English** · [Português](design.pt-BR.md)

The widget took several versions in two days of conversation. These notes record what changed and why.

## How it evolved

| Version | Idea | Outcome |
|---|---|---|
| 1 | A dungeon theme with two original mascots | Dropped. The story competed with the list |
| 2 | Potion flasks that empty with each dose | Dropped. A nicer metaphor, still too much decoration |
| 3 | A blister pack: one capsule per item on deep blue | Useful, but every cell looked the same and the tone was serious |
| 4 | The four-week dot grid became a real month calendar | Kept. Dates are easier to trust than dots |
| 5 | Blocks of color in different sizes, themes, icons and a celebration | The current design |

## Decisions

**What is left is loud, what is done is quiet.** An open item has a vivid block. A taken one fades to a 14% tint. On a complete day every block lights up again, so the celebration reuses the same colors.

**State never depends on color alone.** The icon becomes a check mark and the word changes too. The small size has no words, so a taken key gets a border.

**Text color is computed, not chosen.** With 24 themes and 6 blocks each, picking text colors by hand would break sooner or later. The widget tries the theme's darkest color, then white, then near-black, and takes the first that is readable. The tests check every combination.

**No item is ever hidden.** The first layout was drawn for six items. With a seventh, the count included an item that no size showed, so the day could never be completed. Each count from 1 to 12 now has its own grid, and the tests check that every item can be reached in every size.

**Themes are data.** A theme is a list of colors and a map from color to role. Adding one takes a single line.

**Light themes stay light at night.** This goes against the usual advice for dark mode. It is a choice: the first versions felt closed because they were dark. Five themes have dark grounds for those who prefer them.

**The history is just numbers.** Each day stores the share taken, from 0 to 1, for up to 400 days. The calendar and the streak both come from it.

## Limits

- A widget has no settings screen here, so the theme changes with buttons on the widget.
- WidgetKit shows snapshots. The celebration is a still picture with a short transition.
- The limit is 12 items. Past that, blocks would be too small to read or tap, so the widget stops with an error.
- Names longer than about nine letters do not fit the smaller blocks.

## Privacy

The repository uses example items only. Names and counts in the widget are marked as private, so iOS can hide them on a locked phone. The Lock Screen version never receives a name.
