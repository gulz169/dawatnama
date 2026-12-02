/* Dawatnama service worker — app shell cache + offline fallback.
   Har nayi release par VERSION badha dein (v1 -> v2 ...), warna purani
   files cache mein rehti hain aur update nazar nahi aata. */
const VERSION = 'v11';
const CACHE = 'dawatnama-' + VERSION;

const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './logo.svg',
  './config.js',
  './engine.js',
  './templates.js',
  './app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './hero-cards/mehndi.png',
  './hero-cards/walima.png',
  './hero-cards/complete.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Page khulna (navigation): pehle internet, na mile to cached home page.
  // Isi se app offline bhi khulti hai.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Apni files (JS/CSS/tasveerein): pehle cache, peeche se naya version bhi le aao.
  // Cross-origin (Google Fonts, Unsplash): wahi — cache ho to wohi, warna internet.
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
