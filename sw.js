/* Keeps a copy of the page so it opens offline. The shopping list itself is never stored here.
   The saved copy is shown at once and refreshed in the background, so an update shows the next time the page is opened. */
const CACHE = 'shopping-list-page';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/figtree.woff2', 'fonts/gabarito.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? self.registration.scope : url.origin + url.pathname;
  const fresh = caches.open(CACHE).then(async c => {
    const r = await fetch(key, {cache: 'no-cache'});
    if (r.ok) await c.put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  /* the page asks for ?check to learn whether a newer version is published */
  if (url.search === '?check') return e.respondWith(fresh);
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(r => r || fresh));
});
