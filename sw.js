/* Offline-Speicher: App-Dateien, Schriften und schon geöffnete Suren */
const APP = 'koran-app-v7';
const DATA = 'koran-daten-v1';
const SHELL = ['./', './index.html', './data.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== APP && k !== DATA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Audio nicht speichern, das wäre zu groß
  if (/\.mp3$/i.test(url.pathname) || req.headers.get('range')) return;

  // Schriften: einmal laden, dann aus dem Speicher
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || /\.woff2?$/.test(url.pathname)) {
    e.respondWith(caches.open(DATA).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // App-Dateien und Korantext: zuerst Netz, ohne Netz aus dem Speicher
  const same = url.origin === self.location.origin;
  if (same || url.hostname === 'api.quran.com') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(same ? APP : DATA).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: false }).then(hit => hit || (same ? caches.match('./index.html') : Response.error()))));
  }
});
