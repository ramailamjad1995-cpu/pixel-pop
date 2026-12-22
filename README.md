# Pixel Pop

Pop the pixels, reveal the painting. A portrait casual puzzle game in one HTML file,
installable as a progressive web app (PWA) and playable offline.

**Play:** https://ramailamjad1995-cpu.github.io/pixel-pop/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole game: rendering, levels, music, UI |
| `manifest.webmanifest` | App name, icons, fullscreen portrait mode |
| `sw.js` | Service worker: offline play and font caching |
| `icons/` | App icons (192, 512, maskable, Apple touch) |
| `.github/workflows/pages.yml` | Deploys to GitHub Pages on every push to `main` |
| `_headers` | Cache rules if you host on Netlify or Cloudflare Pages instead |

## Run locally

A service worker needs a web server, not `file://`:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Host it (GitHub Pages)

1. Push this repository to GitHub.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` deploys to `https://<user>.github.io/<repo>/`.

All paths are relative, so the game works in a sub-folder like that.
Any static host (Netlify, Cloudflare Pages, Vercel, your own server) also works: upload the files as they are.
PWAs need HTTPS; every host above provides it.

## Install on a phone

- **Android (Chrome):** open the link, then menu → *Install app* / *Add to Home screen*.
- **iPhone (Safari):** Share → *Add to Home Screen*.

## Releasing an update

1. Bump `CACHE` in `sw.js` (e.g. `pixelpop-v2`) and `VERSION` in `index.html`.
2. Commit and push to `main`.
3. Players get the new version on their next launch (the page is fetched network-first).

## Saved data

Progress is stored in the browser's `localStorage` under `vaporpop_cleared`.
Keep that key name, or players lose their progress.
