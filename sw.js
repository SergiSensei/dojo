var APP = new URL(self.location).searchParams.get('app') || 'gerard';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var h = new Date().getHours(), manana = h < 15;
  var t = manana ? '¡A LA BÁSCULA! ⚖️' : '¡CIERRA EL DÍA! 📝';
  var b = manana ? 'Pésate y apunta tu peso en Kinniku. がんばれ！' : 'Apunta tus pasos y cómo ha ido el día antes de dormir.';
  e.waitUntil(self.registration.showNotification(t, { body: b, icon: 'kinniku.png', badge: 'kinniku.png', tag: 'kinniku-' + (manana ? 'm' : 'n') }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow(APP + '.html');
  }));
});
