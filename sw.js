// Pixel Pop service worker: offline app shell (everything is self-hosted).
// Bump CACHE when you ship a new version so players get the update.
const CACHE = 'pixelpop-v14';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './fonts/lilita-one-latin.woff2', './fonts/lilita-one-latin-ext.woff2',
  ...['banner', 'buddy-3d', 'buddy-3d-shoot', 'buddy-sad', 'card-frame', 'check-badge', 'close', 'coin-burst', 'combo-awesome', 'combo-good', 'combo-great', 'icon-album', 'icon-daily', 'icon-endless', 'logo', 'mystery', 'padlock', 'pellet', 'pixel-cube-3d', 'play-badge', 'question', 'sparkle', 'splash-bg', 'star-empty', 'star-full', 'sunburst', 'theme-ribbon', 'tile-current', 'tile-done', 'tile-locked', 'win-ribbon'].map(n => `./ui/${n}.webp`),
  ...['animals-bunny.webp', 'animals-fox.webp', 'animals-kitten.webp', 'animals-owl.webp', 'animals-panda.webp', 'animals-puppy.webp', 'cars-fire-truck.webp', 'cars-ice-cream-van.webp', 'cars-police-car.webp', 'cars-race-car.webp', 'cars-school-bus.webp', 'cars-taxi.webp', 'fruits-apple.webp', 'fruits-banana.webp', 'fruits-grapes.webp', 'fruits-orange.webp', 'fruits-strawberry.webp', 'fruits-watermelon.webp', 'people-india.webp', 'people-japan.webp', 'people-korea.webp', 'people-mexico.webp', 'people-nigeria.webp', 'people-scotland.webp', 'sports-basketball.webp', 'sports-medal.webp', 'sports-skateboard.webp', 'sports-soccer-ball.webp', 'sports-tennis.webp', 'sports-trophy.webp'].map(n => `./art/levels/${n}`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    // page: network first so updates arrive, cached copy when offline
    if (e.request.mode === 'navigate') {
      e.respondWith(fetch(e.request)
        .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
        .catch(() => caches.match('./index.html')));
      return;
    }
    // assets (art, icons, fonts): cache-first, and keep anything fetched for offline play
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
});
