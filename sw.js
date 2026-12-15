// Service worker : l'app marche hors ligne une fois ouverte une première fois.
// Changer VERSION à chaque mise à jour de l'app pour que les téléphones la rechargent.
const VERSION = 'jardin-v5';
const SHELL = ['./', './index.html', './app.js', './vendor/htm-preact-standalone.umd.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url);
  // fichiers de l'app : réseau d'abord (toujours la dernière version), cache si hors ligne
  if (url.origin === location.origin) {
    e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(r, cp)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('./index.html'))));
    return;
  }
  // polices Google : cache d'abord
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(r, cp)); return res; })));
  }
});
