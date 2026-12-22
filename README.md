# Irish word cards

Flash cards for 100 everyday Irish (Gaeilge) nouns. Tap a card to turn it from English to Irish, with pronunciation, an example sentence and a link to recordings on teanglann.ie. Known words fade from green to amber to red as time passes since you last checked them.

## Run it

There is no build step. Serve the folder and open http://localhost:8000:

```bash
python3 -m http.server 8000
```

## Files

- `index.html`: the app
- `words.js`: the word list, one word per line. The column order is described at the top of the file.
- `sw.js`: makes the app work offline
- `manifest.webmanifest`, `icon-*.png`: home screen name and icon. `icon.svg` is the source for the icons.

## Progress

Progress is saved in the browser on each device. Use **Back up** and **Restore** to move it. It is keyed on each word's Irish spelling, so changing a spelling resets that word.
