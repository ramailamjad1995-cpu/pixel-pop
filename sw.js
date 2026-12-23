// Pixel Pop service worker: offline app shell (everything is self-hosted).
// Bump CACHE when you ship a new version so players get the update.
const CACHE = 'pixelpop-v12';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './fonts/lilita-one-latin.woff2', './fonts/lilita-one-latin-ext.woff2',
  ...['banner', 'buddy-3d', 'buddy-3d-shoot', 'buddy-sad', 'card-frame', 'check-badge', 'close', 'coin-burst', 'combo-awesome', 'combo-good', 'combo-great', 'icon-album', 'icon-daily', 'icon-endless', 'logo', 'mystery', 'padlock', 'pellet', 'pixel-cube-3d', 'play-badge', 'question', 'sparkle', 'splash-bg', 'star-empty', 'star-full', 'sunburst', 'theme-ribbon', 'tile-current', 'tile-done', 'tile-locked', 'win-ribbon'].map(n => `./ui/${n}.webp`),
  ...['animal-friends-bunny.webp', 'animal-friends-fox.webp', 'animal-friends-kitten.webp', 'animal-friends-owl.webp', 'animal-friends-panda.webp', 'animal-friends-puppy.webp', 'sweet-treats-cake.webp', 'sweet-treats-cupcake.webp', 'sweet-treats-donut.webp', 'sweet-treats-ice-cream.webp', 'sweet-treats-lollipop.webp', 'sweet-treats-strawberry.webp', 'under-the-sea-crab.webp', 'under-the-sea-fish.webp', 'under-the-sea-jellyfish.webp', 'under-the-sea-octopus.webp', 'under-the-sea-turtle.webp', 'under-the-sea-whale.webp'].map(n => `./art/levels/${n}`)];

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
