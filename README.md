# Crosswalk
A free daily crossword PWA. The browser builds each day's puzzle from the date, so there is no server or API.

- New Year theme December 30 to January 7, then themes rotate daily.
- Add clues in `words.js`. Editing the bank or `gen.js` changes past and current puzzles.
- Run locally: `python3 -m http.server`

## Publish
Repo Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Releasing
When changing CSS or JS, bump `?v=` in `index.html` and `sw.js` so phones never mix old and new files.
