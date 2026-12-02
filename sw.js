
const SCOPE = self.registration.scope
const PREFIX = 'gohan-phase1:' + SCOPE + ':'
const CACHE = PREFIX + "171684e357d4323e"
const FILES = ["assets/index-Bivy2Rt2.js","assets/index-BnTjJe_Y.css","food/burger.webp","food/cafe.webp","food/curry.webp","food/grill.webp","food/pasta.webp","food/pizza.webp","food/ramen.webp","food/sushi.webp","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"].map(file => new URL(file, SCOPE).href)
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    const legacy = SCOPE === location.origin + '/' && name.startsWith('gohan-phase1-')
    if ((name.startsWith(PREFIX) && name !== CACHE) || legacy) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  const key = req.mode === 'navigate' ? new URL('index.html', SCOPE).href : req.url
  if (FILES.includes(key)) event.respondWith(caches.open(CACHE).then(async c => (await c.match(key)) || fetch(req)))
})
