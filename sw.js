// Service worker: gjør at appen kan installeres og brukes uten nett.
// Øk VERSJON når du har endret filer, så mobilen henter de nye.
// Alle filene ligger i samme mappe som index.html (ingen undermapper).
const VERSJON = 'mbf-v11';
const FILER = [
  './', 'index.html', 'questions.js', 'questions2.js', 'regler.js', 'visa.js', 'akronymer.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  ...['anker', 'ex_bru', 'ex_dreie', 'ex_grunt', 'ex_iala', 'ex_kardinal', 'ex_lanterne', 'ex_maane', 'ex_oodano',
    'ex_propell', 'ex_trosser', 'frihet', 'kjerstad', 'ooda', 'pivot', 'sjakkel', 'squat', 'trosser', 'utstyr']
    .map(k => `${k}.jpg`),
];

// Lagrer filene én og én, så én manglende fil ikke stopper resten.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSJON)
    .then(c => Promise.all(FILER.map(f => c.add(f).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSJON).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Lagrer bare svar som er i orden, aldri feilsider (f.eks. 404).
const lagre = (req, res) => {
  if (res && res.ok) { const kopi = res.clone(); caches.open(VERSJON).then(c => c.put(req, kopi)); }
  return res;
};

// Sider og spørsmål: hent nyeste versjon når du er på nett, ellers fra lageret.
// Bilder og ikoner: fra lageret først.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (/\.mp3$/.test(url.pathname)) return; // sangen strømmes rett fra nettet (lagres ikke offline)
  const bilde = /\.(jpg|png)$/.test(url.pathname);
  if (bilde) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => lagre(e.request, res))));
  } else {
    e.respondWith(fetch(e.request)
      .then(res => lagre(e.request, res))
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
