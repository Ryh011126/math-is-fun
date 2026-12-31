/* Math is Fun · Service Worker：HTML 网络优先（慢网 2.5 秒回退缓存，后台更新），静态资源缓存优先并后台更新 */
var VER = 'mf-v4';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== VER) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(new Promise(function (resolve) {
      var done = false, timer = null;
      var cacheP = caches.open(VER);
      function fromCache() {
        return cacheP.then(function (c) { return c.match(req); }).then(function (hit) {
          if (hit && !done) { done = true; clearTimeout(timer); resolve(hit); }
          return hit;
        });
      }
      timer = setTimeout(fromCache, 2500);
      fetch(req).then(function (r) {
        if (r && r.ok) cacheP.then(function (c) { c.put(req, r.clone()); });
        if (!done) { done = true; clearTimeout(timer); resolve(r); }
      }).catch(function () {
        fromCache().then(function (hit) { if (!hit && !done) { done = true; clearTimeout(timer); resolve(new Response('离线状态，请稍后再试', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })); } });
      });
    }));
    return;
  }
  e.respondWith(caches.open(VER).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req).then(function (r) { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
