# 🎧 Left or Right?

A small web page that plays a test tone in your left ear, right ear, or both, so you can quickly check that your headphones or speakers are working and are not swapped.

**Try it:** https://juliusalfeche.github.io/audiotest/

## How to use

1. Put on your headphones (or face your speakers) and turn the volume to a comfortable level.
2. Optionally move the **Tone**, **Volume** and **Length** sliders.
3. Press **Left**, **Both**, or **Right** to play the tone.
4. You should hear it only on the side you chose. If it comes from the wrong side, your headphones are on backwards or the audio output is swapped.

Pressing the active button again stops the tone early.

## Features

- Plays a sine tone with adjustable pitch, volume and length. Each level has a short description.

| Setting | Levels | Default |
| --- | --- | --- |
| Tone | 220, 330, 440, 550, 660, 880, 1000 Hz | 440 Hz |
| Volume | 20, 40, 60, 80, 100% | 20% |
| Length | 0.5, 1, 1.5, 2, 2.5, 3 s | 0.5 s |

> **Protect your hearing:** lower your device volume before choosing a high level, especially with headphones.

- Settings return to the defaults each time the page is opened. A change applies to the next tone.
- Left, right, or both channels, using the browser's Web Audio API (`StereoPannerNode`).
- Shows what is happening: a live status line, rings that spread out of the tile that is playing, and a logo whose sound waves light up on the side you are testing.
- Keyboard shortcuts on a computer: <kbd>←</kbd> left, <kbd>↓</kbd> both, <kbd>→</kbd> right. When a slider is focused, the arrow keys adjust it instead.
- A short "not what you expected?" guide (wrong side, both ears, no sound).
- Works offline once loaded, and can be installed as an app (PWA).
- No libraries, no tracking, no external requests. Plain HTML, CSS and JavaScript.
- Keyboard and screen reader friendly, and it respects the "reduce motion" setting.

## Project structure

```
audiotest/
├── index.html          the page
├── sw.js               service worker
├── manifest.json       app install info
├── assets/
│   ├── css/style.css   styling and the color palette
│   ├── js/script.js    tone settings and logic, status, keyboard shortcuts
│   ├── icons/          logo (SVG + PNG sizes, maskable version for Android)
│   └── images/         social preview image
├── CHANGELOG.md        version history
├── LICENSE
└── README.md
```

See [CHANGELOG.md](CHANGELOG.md) for version history.

## License

MIT. See [LICENSE](LICENSE).
