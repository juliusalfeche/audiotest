# 🎧 Left or Right?

A small web page that plays a short tone in your left ear, right ear, or both, so you can quickly check that your headphones or speakers are working and are not swapped.

**Try it:** https://juliusalfeche.github.io/audiotest/

## How to use

1. Put on your headphones (or face your speakers) and turn the volume to a comfortable level.
2. Press **Left**, **Both**, or **Right**. A short tone plays (about half a second).
3. You should hear it only on the side you chose. If it comes from the wrong side, your headphones are on backwards or the audio output is swapped.

Pressing the active button again stops the tone early.

## Features

- Plays a 440 Hz sine tone at a low, headphone-safe volume (20%), for half a second.
- Left, right, or both channels, using the browser's Web Audio API (`StereoPannerNode`).
- Shows what is happening: a live status line, rings that spread out of the tile that is playing, and a logo whose sound waves light up on the side you are testing.
- Keyboard shortcuts on a computer: <kbd>←</kbd> left, <kbd>↓</kbd> both, <kbd>→</kbd> right.
- A short "not what you expected?" guide (wrong side, both ears, no sound).
- Works offline once loaded, and can be installed as an app (PWA).
- No libraries, no tracking, no external requests. Plain HTML, CSS and JavaScript.
- Keyboard and screen reader friendly, and it respects the "reduce motion" setting.

## Project structure

```
audiotest/
├── index.html          the page
├── sw.js               service worker (offline support); must stay in the root
├── manifest.json       app install info
├── assets/
│   ├── css/style.css   styling and the color palette
│   ├── js/script.js    tone logic, status, keyboard shortcuts
│   ├── icons/          logo (SVG + PNG sizes, maskable version for Android)
│   └── images/         social preview image
├── LICENSE
└── README.md
```

## Colors

| Use | Color |
|---|---|
| Accent (pressed tile) | `#d32f2f` (small marks and focus rings `#f26a66`) |
| Page background | `#121212` |
| Tiles | `#1a1a1a` (hover `#212121`) |
| Text / muted text | `#dddddd` / `#9f9f9f` |

These are the same colors used by QuakesPH and the portfolio.

All colors are defined once at the top of `assets/css/style.css`.

## Run it locally

The offline mode needs a web server (not just double-clicking the file). From this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Updating

When you change any file, also change the version in `sw.js` (`CACHE_NAME = 'audio-test-v7'` → `'audio-test-v8'`), so installed copies refresh.

## Credits

Made by [Julius Alfeche](https://juliusalfeche.com/). Part of a small family of tools with [QuakesPH](https://github.com/juliusalfeche/quakesph) and the [portfolio](https://github.com/juliusalfeche/resume).

## License

MIT. See [LICENSE](LICENSE).
