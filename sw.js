// Guarda la app en el dispositivo para que abra sin internet.
// La versión cambia en cada publicación; al cambiar, se descarga la app nueva y se descarta la anterior.
const CACHE = 'mi-entrenamiento-20261223-pista-estudio-kglb';
const ARCHIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'archivo.woff2',
  'space-grotesk-500.woff2',
  'space-grotesk-600.woff2',
  'space-grotesk-700.woff2',
  'dm-mono-400.woff2',
  'dm-mono-500.woff2',
  'icono-192.png',
  'icono-512.png',
  'icono-maskable-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k.startsWith('mi-entrenamiento-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  ev.respondWith(
    caches.match(req, { ignoreSearch: true }).then((enCache) => {
      if (enCache) return enCache;
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    })
  );
});
