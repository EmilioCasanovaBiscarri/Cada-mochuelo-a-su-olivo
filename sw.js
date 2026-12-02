/* Service worker de Cada mochuelo a su olivo.
   Cambie VERSION en cada cambio para que todos los dispositivos reciban la versión nueva.
   Los dibujos de data.js se añaden solos a la lista: no hace falta apuntarlos aquí. */
const VERSION = 'v2';
const CACHE = 'mochuelo-' + VERSION;

importScripts('data.js');

const FIJOS = [
  './',
  'index.html',
  'styles.css',
  'data.js',
  'partida.js',
  'app.js',
  'manifest.webmanifest',
  'fonts/atkinson-400.woff2',
  'fonts/atkinson-700.woff2',
  'icons/logo-redondeado.svg',
  'icons/favicon.svg',
  'icons/favicon.ico',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-192.png',
  'icons/icon-maskable-512.png'
];

const DIBUJOS = Object.values(self.MochueloDatos.LUGARES)
  .concat(self.MochueloDatos.OBJETOS)
  .map((e) => e.img)
  .filter(Boolean);

const RECURSOS = FIJOS.concat(DIBUJOS);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(RECURSOS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((c) => c.startsWith('mochuelo-') && c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

// Primero la copia guardada (funciona sin conexión); en segundo plano se renueva desde la red.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const guardada = await cache.match(req, { ignoreSearch: true });
      const deRed = fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(() => undefined);

      if (guardada) {
        event.waitUntil(deRed);
        return guardada;
      }
      const res = await deRed;
      if (res) return res;
      if (req.mode === 'navigate') {
        const portada = await cache.match('index.html');
        if (portada) return portada;
      }
      return Response.error();
    })
  );
});
