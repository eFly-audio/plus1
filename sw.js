// +1% service worker — cache-first app shell so the app works fully offline.
const CACHE = 'plus1-20261201150350';
const SHELL = ['./', './index.html', './styles.css', './i18n.js', './app.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './img/recipes/kib.jpg', './img/recipes/skyr.jpg', './img/recipes/eggs.jpg', './img/recipes/shake.jpg', './img/recipes/teri.jpg', './img/recipes/breast.jpg', './img/recipes/tuna.jpg', './img/recipes/bolo.jpg', './img/recipes/thighs.jpg', './img/recipes/curry.jpg', './img/recipes/pud.jpg', './img/recipes/vars.jpg', './img/recipes/studio.jpg', './img/recipes/oats.jpg', './img/recipes/varsk.jpg', './img/recipes/kefir.jpg', './img/recipes/frice.jpg', './img/recipes/psalad.jpg', './img/recipes/kotl.jpg', './img/recipes/chili.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
