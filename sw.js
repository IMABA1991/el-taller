// Service worker de El Taller (v0.45): permite instalar el juego en el celular y que abra rápido.
// - Código y pantallas (html, js, css): primero la red, así siempre llega la última versión; sin conexión, la copia guardada.
// - Imágenes: primero la copia guardada (no cambian seguido) y se actualiza por detrás.
// - Firebase y todo lo que no es de este sitio: no se toca.
const VERSION = 'el-taller-v0.48';
const BASE = [
  './', 'index.html', 'manifest.webmanifest', 'css/tema.css', 'css/style.css', 'css/pixel.css', 'assets/fuentes/Jersey10.ttf',
  'js/arte.js', 'js/compartir.js', 'js/data.js', 'js/efectos.js', 'js/engine.js', 'js/escena.js', 'js/main.js', 'js/mapa-datos.js', 'js/mapa-mundo-datos.js', 'js/mapa.js', 'js/mundo.js', 'js/musica.js', 'js/nube.js', 'js/storage.js', 'js/vivo.js', 'js/pixel.js', 'js/semana-pixel.js', 'js/actividades.js',
  'assets/app/icono-192.png', 'assets/img/logo.webp',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSION).then((c) => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const esImagen = (url) => /\.(webp|png|jpe?g|ico|svg)$/i.test(url.pathname);

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (esImagen(url)) {
    ev.respondWith(caches.open(VERSION).then(async (c) => {
      const guardada = await c.match(req);
      const red = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => guardada);
      return guardada || red;
    }));
    return;
  }
  ev.respondWith(fetch(req).then((r) => {
    if (r.ok) { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(req, copia)); }
    return r;
  }).catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
});
