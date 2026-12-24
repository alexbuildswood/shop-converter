/* Shop Converter: offline cache.
   Opens instantly from the saved copy, then checks for a newer one in the
   background. After you upload changes, open the app twice to see them. */
const PREFIX = 'shop-converter-';
const CACHE = PREFIX + 'v3';
const CORE = ['./', './index.html'];
const EXTRA = ['./manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    // A missing icon must never break offline mode.
    await Promise.allSettled(EXTRA.map(u => c.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  // Only clear this app's old caches. Every app on alexbuildswood.github.io
  // shares one storage space, so deleting the rest would break the others.
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Save each file under its plain address. Links from other sites add things
  // like ?fbclid=..., and keeping those as separate copies would show old pages.
  const url = new URL(e.request.url);
  const key = url.origin + url.pathname;
  const cached = caches.open(CACHE);
  const fresh = cached.then(async c => {
    const r = await fetch(key, { cache: 'no-cache' });
    if (r.ok) await c.put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const c = await cached;
    const hit = await c.match(key);
    if (hit) return hit;
    try { return await fresh; }
    catch (err) { return (e.request.mode === 'navigate' && await c.match('./index.html')) || Response.error(); }
  })());
});
