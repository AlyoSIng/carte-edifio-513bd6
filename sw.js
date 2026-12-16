const CACHE = 'carte-edifio-v2';
const FICHIERS = ['./index.html','./manifest.webmanifest','./icone-192.png','./icone-512.png','./apple-touch-icon.png','./sebastien-teissier-edifio.vcf'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
