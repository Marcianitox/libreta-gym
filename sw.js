/* Modo sin conexión de la Libreta de gimnasio.
   Cambiá VERSION cada vez que publiques cambios en fotos o íconos. */
const VERSION = 'v1';
const CACHE = 'libreta-gym-' + VERSION;
const FONTS = 'fuentes-libreta';
const CORE = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/badge-96.png'];
const FOTOS = [
  'banca-0.jpg',  'banca-1.jpg',  'bulgara-0.jpg',  'bulgara-1.jpg',  'camilla_isquios-0.jpg',  'camilla_isquios-1.jpg',  'crunch_polea-0.jpg',  'crunch_polea-1.jpg',  'curl_barra-0.jpg',  'curl_barra-1.jpg',  'curl_inclinado-0.jpg',  'curl_inclinado-1.jpg',  'dominadas-0.jpg',  'dominadas-1.jpg',  'facepull-0.jpg',  'facepull-1.jpg',  'frances-0.jpg',  'frances-1.jpg',  'inclinado_barra-0.jpg',  'inclinado_barra-1.jpg',  'inclinado_mancuernas-0.jpg',  'inclinado_mancuernas-1.jpg',  'laterales-0.jpg',  'laterales-1.jpg',  'mariposa-0.jpg',  'mariposa-1.jpg',  'prensa-0.jpg',  'prensa-1.jpg',  'press_hombro-0.jpg',  'press_hombro-1.jpg',  'pullover_polea-0.jpg',  'pullover_polea-1.jpg',  'remo_apoyado-0.jpg',  'remo_apoyado-1.jpg',  'rumano-0.jpg',  'rumano-1.jpg',  'triceps_polea-0.jpg',  'triceps_polea-1.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(FOTOS.map(f => c.add('fotos/' + f).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('libreta-gym-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(cacheFirst(req, FONTS)); return; }
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (url.pathname.includes('/fotos/') || url.pathname.includes('/icons/')) { e.respondWith(cacheFirst(req, CACHE)); return; }
  e.respondWith(networkFirst(e, req));
});

/* Fotos, íconos y letras: siempre la copia guardada */
async function cacheFirst(req, name){
  const c = await caches.open(name);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') c.put(req, res.clone());
  return res;
}

/* La app en sí: la versión de internet si llega rápido (así se actualiza sola),
   y si no hay señal o tarda más de 2,5 s, la copia guardada */
async function networkFirst(e, req){
  const c = await caches.open(CACHE);
  const cached = (await c.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' ? await c.match('index.html') : undefined);
  const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
  e.waitUntil(net.then(() => {}, () => {}));
  if (!cached) return net;
  return Promise.race([net.catch(() => cached), new Promise(r => setTimeout(() => r(cached), 2500))]);
}

/* Aviso de fin del descanso.
   La app le manda acá la hora en que termina el descanso. El service worker sigue andando
   aunque la app quede de fondo o el celu se bloquee (hasta 5 minutos por aviso), y al llegar
   la hora muestra la notificación, salvo que tengas la app abierta en pantalla:
   en ese caso la app misma suena y vibra. */
let restTimer = null, restCancel = null;
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type !== 'descanso') return;
  clearTimeout(restTimer); restTimer = null;
  if (restCancel) { restCancel(); restCancel = null; }
  e.waitUntil((async () => {
    for (const n of await self.registration.getNotifications({tag: 'descanso'})) n.close();
    if (!d.end) return;
    const fired = await new Promise(res => {
      restCancel = () => res(false);
      restTimer = setTimeout(() => { restCancel = null; res(true); }, Math.max(0, d.end - Date.now()));
    });
    if (!fired) return;
    const wins = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    if (wins.some(w => w.visibilityState === 'visible')) return;
    await self.registration.showNotification(d.title || 'Terminó el descanso', {
      body: d.body || '', tag: 'descanso', renotify: true,
      icon: 'icons/icon-192.png', badge: 'icons/badge-96.png',
      vibrate: [400, 150, 400, 150, 400], timestamp: d.end
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    for (const w of wins) if ('focus' in w) return w.focus();
    return self.clients.openWindow(self.registration.scope);
  })());
});
