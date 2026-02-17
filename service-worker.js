const CACHE_NAME = 'quiz-pwa-20260217000801';
const ASSETS = ['./','./index.html','./app.js','./styles.css','./data.json','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install', function(e){e.waitUntil(caches.open(CACHE_NAME).then(function(cache){return cache.addAll(ASSETS)}).then(function(){return self.skipWaiting()}));});
self.addEventListener('activate', function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){if(k!==CACHE_NAME){return caches.delete(k)}}))}).then(function(){return self.clients.claim()}));});
self.addEventListener('fetch', function(e){var url=new URL(e.request.url);if(url.origin===location.origin){e.respondWith(caches.match(e.request).then(function(res){return res||fetch(e.request)}));}});
