# Contributing

This is a hobby project, so replies may take a while. Issues and small pull requests are welcome, in English or Portuguese.

1. Change `widget/widget.js`. The prompt, the theme table and the images come from it.
2. Run `npm run build:docs`, then `npm test`.
3. If the look changed, run `npm run render` and commit the new images.

## Adding a theme

Add one line to `THEMES` in `widget/widget.js`: a name, the colors, and a map of 8 positions (ground, party ground, then one for each of the 6 blocks). Update the expected count in `tests/widget.test.mjs`. The tests tell you if a block fades into the ground or if text is hard to read. Credit the source of the palette in `CREDITS.md`.

## Keep personal data out

Never put real medication names, prescriptions or screenshots of your own widget in an issue, a commit or a picture. Use the example items.
