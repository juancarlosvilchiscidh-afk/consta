/* TRABAJADOR DE SERVICIO DE CONSTA.
   Guarda la app en el telefono para que abra sin internet.
   Solo funciona cuando la app se sirve por https, que es el caso cuando se publica. */

const CACHE = 'consta-v2-1';
const ARCHIVOS = [
  './CONSTA-V2.html',
  './manifest.json',
  './consta-logo-192.png',
  './consta-logo-512.png'
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((llaves) =>
      Promise.all(llaves.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (evento) => {
  if (evento.request.method !== 'GET') return;
  evento.respondWith(
    caches.match(evento.request).then((guardado) => {
      if (guardado) return guardado;
      return fetch(evento.request).then((respuesta) => {
        const copia = respuesta.clone();
        caches.open(CACHE).then((c) => c.put(evento.request, copia)).catch(() => {});
        return respuesta;
      }).catch(() => caches.match('./CONSTA-V2.html'));
    })
  );
});
