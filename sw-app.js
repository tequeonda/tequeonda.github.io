// Teque Onda · Service worker de la app de clientes (avisos al celular)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Teque Onda', {
    body: d.body || '',
    icon: '/favicon-192.png',
    badge: '/favicon-192.png',
    tag: d.tag || 'teque-onda',
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: d.url || '/app.html' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/app.html';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if (c.url.includes('/app')) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});

// Requisito de instalación en algunos navegadores: deja pasar las solicitudes normalmente
self.addEventListener('fetch', () => {});
