// Barry Law Interactive Student Handbook: offline support.
// When you change index.html, bump VERSION so students get the update.
const VERSION = 'handbook-2026-27-v12';
// Only this app's own old caches are cleared, so other apps on the same web address
// (the faculty handbook, the push-notification worker) keep theirs.
const PREFIX = 'handbook-';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-64.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Announcements: always ask the network for the newest copy; use the saved one offline.
  if (url.origin === location.origin && url.pathname.endsWith('/announcements.json')) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open(VERSION).then(c => c.put('announcements.json', copy));
      return res;
    }).catch(() => caches.match('announcements.json')));
    return;
  }
  // The push-notification worker's files are left to the browser.
  if (url.origin === location.origin && url.pathname.includes('/push/onesignal/')) return;
  // Pages: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put('index.html', copy));
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Fonts and icons: serve the saved copy, and save new ones as they load.
  if (url.origin === location.origin || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    })));
  }
});
