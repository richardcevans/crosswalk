# Crosswalk
A free daily crossword PWA. The browser builds each day's puzzle from the date, so there is no server or API.

- New Year theme December 30 to January 7, then the other themes rotate daily. You can play up to ten days ahead.
- Add clues in `words.js`. Editing the bank or `gen.js` changes past and current puzzles.
- Run locally: `python3 -m http.server`

## Publish
Repo Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Releasing
When changing any file, bump `V` in `sw.js`. For CSS or JS, also bump its `?v=` in `index.html` and `sw.js`.
