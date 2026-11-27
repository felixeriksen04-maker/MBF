// Service worker: gjør at appen kan installeres og brukes uten nett.
// Øk VERSJON når du har endret filer, så mobilen henter de nye.
const VERSJON = 'mbf-v1';
const FILER = [
  './', 'index.html', 'questions.js', 'questions2.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  ...['anker', 'ex_bru', 'ex_dreie', 'ex_grunt', 'ex_iala', 'ex_kardinal', 'ex_lanterne', 'ex_maane', 'ex_oodano',
    'ex_propell', 'ex_trosser', 'frihet', 'kjerstad', 'ooda', 'pivot', 'sjakkel', 'squat', 'trosser', 'utstyr']
    .map(k => `img/${k}.jpg`),
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSJON).then(c => c.addAll(FILER)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSJON).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Sider og spørsmål: hent nyeste versjon når du er på nett, ellers fra lageret.
// Bilder og ikoner: fra lageret først.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const bilde = /\.(jpg|png)$/.test(url.pathname);
  if (bilde) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  } else {
    e.respondWith(fetch(e.request)
      .then(r => { const kopi = r.clone(); caches.open(VERSJON).then(c => c.put(e.request, kopi)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
