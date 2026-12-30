// sw.js - Service Worker untuk Notifikasi Lock Screen DANAKITA
self.addEventListener('push', function (event) {
  let data = {
    title: 'DANAKITA',
    body: 'Ada pembaruan transaksi atau berita baru.',
    url: '/'
  };

  if (event.data) {
    try {
      data = Object.assign(data, event.data.json());
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: '/192_.png',
    badge: '/192_.png',
    vibrate: [200, 100, 200, 100, 200],
    tag: 'danakita-notif',
    renotify: true,
    requireInteraction: true,
    data: { url: data.url || '/' }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
