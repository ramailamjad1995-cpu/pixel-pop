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
| `fonts/` | Self-hosted Lilita One font (no request to Google) |
| `art/` | Level pictures; see `art/README.md` to add levels from ChatGPT images |
| `tools/generate-art.mjs` | Generates level art with the OpenAI Images API |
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

## Themes

Five themes of 6 picture levels: Animals, Fruits, Cars, Sports, People. A level whose picture is not in `art/levels/` yet shows as COMING SOON. Spare pictures from earlier themes are in `art/extra/`.

## Progression and economy (Phase 1)

| System | Rules |
|---|---|
| Coins | First clear: 20 + 10 per star (hard levels ×2). Replays 10, Endless 30, Daily challenge 150 (once a day). |
| Boosters | +1 Slot (dock up to 7), Shuffle (playable buddies to the front), Hammer (smashes a 3×3 patch). Start with 1 each; buy with coins or a rewarded ad. |
| Lives | 5 max, one refills every 20 minutes, one is lost per fail. Continuing after a fail gives it back. |
| Daily reward | 7-day streak calendar; missing a day restarts it. Rewarded ad doubles it. |
| Album | Collections of paintings; finishing one pays 500 coins. |
| Rewarded ads | `showRewarded(placement, onReward)` shows a 3-second test screen. The Android build replaces it with AdMob. Placements: `revive`, `extra_life`, `double_coins`, `daily_double`, `booster_<name>`. |

Saved in localStorage under `pixelpop_eco`.

## Analytics

`track()` in `index.html` records level start, complete, fail and quit, booster use, settings changes,
first-time-user steps and sessions. Events stay on the device (last 300, `localStorage` key
`pixelpop_events`) until you set `ANALYTICS_URL` to a collector endpoint; then they are sent in batches.
No personal data is collected: only a random install id, a session id, screen size and language.

## Saved data

Progress is stored in the browser's `localStorage` under `vaporpop_cleared`; settings under `pixelpop_opts`.
Keep that key name, or players lose their progress.
