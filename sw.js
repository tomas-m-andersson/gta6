// Gör att appen startar utan nät. Höj numret om filer i lib/, icons/ eller tiles/ byts ut.
const CACHE = 'leonida-v1';
const GRUND = ['./', 'pins.json', 'manifest.webmanifest', 'lib/leaflet.js', 'lib/leaflet.css', 'icons/ikon-192.png',
  ...[0, 1].flatMap(x => [0, 1].map(y => `tiles/2_${x}_${y}.webp`)),
  ...[0, 1, 2].flatMap(x => [0, 1, 2, 3].map(y => `tiles/1_${x}_${y}.webp`))];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(GRUND.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(n => Promise.all(n.filter(k => k.startsWith('leonida-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const typsnitt = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  // Egna bilder i repot: spara en kopia så att de syns utan nät.
  if (u.hostname === 'raw.githubusercontent.com' && u.pathname.includes('/gta6/main/bilder/')) {
    e.respondWith(caches.match(u.href).then(s => s || fetch(new Request(u.href, { mode: 'cors', credentials: 'omit' })).then(svar => { if (svar.ok) { const k = svar.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(u.href, k))); } return svar; })));
    return;
  }
  if (u.origin !== location.origin && !typsnitt) return;
  const spara = svar => { if (svar.ok) { const k = svar.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, k))); } return svar; };
  // Sidan och nålarna: hämta alltid det senaste, använd sparad kopia utan nät.
  if (r.mode === 'navigate' || u.pathname.endsWith('/pins.json'))
    e.respondWith(fetch(r).then(spara).catch(async () => (await caches.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
  // Kartrutor, skärmbilder och bibliotek: sparad kopia först.
  else e.respondWith(caches.match(r).then(s => s || fetch(r).then(spara)));
});
