// Service Worker sederhana untuk mendukung instalasi PWA SmakreHub
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Teruskan semua permintaan API & Google Apps Script langsung ke jaringan
  e.respondWith(fetch(e.request));
});