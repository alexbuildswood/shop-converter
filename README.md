# Shop Converter

A one-page shop tool for the phone. Millimeters, inches, tape-measure fractions,
and board feet. No dependencies, no build step, no network once it's loaded.

## Tabs

- **mm → in** — millimeters in, nearest tape fraction out, plus decimal and feet+inches.
- **in → mm** — accepts `3 1/2`, `7/8`, `3.5`, or `5' 3 1/2`.
- **Fractions** — decimal inches → the nearest mark on the tape.
- **Board ft** — T × W × L ÷ 144, times quantity, with optional $/bf.

Precision selector covers 1/8, 1/16, 1/32, 1/64. The "off tick" readout tells you how
far the true measurement falls from the nearest fraction — useful when a metric plan
lands between marks.

## Deploy (GitHub Pages)

1. New repo: `shop-converter`. Public.
2. Upload every file in this folder to the repo root.
3. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `root`. Save.
4. Wait a minute, then open `https://<username>.github.io/shop-converter/` on the phone.
5. Safari → Share → **Add to Home Screen**.

It installs standalone: no browser chrome, own icon, works with the wifi off.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app — markup, styles, logic. |
| `manifest.webmanifest` | Name, icons, standalone display. |
| `sw.js` | Service worker. Caches everything for offline use. |
| `icon-*.png` | Home screen and install icons. |
| `make_icons.py` | Regenerates the icons if the look changes. |

## After you edit index.html

Bump `CACHE` in `sw.js` (e.g. `shop-converter-v2`). Otherwise the installed app keeps
serving the cached old copy and your changes won't show up.
