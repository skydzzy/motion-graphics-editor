/* Service worker Editor Motion Graphics (PWA).
   Hanya men-cache app shell statis. Data pengguna (foto unggahan,
   proyek, hasil ekspor) tidak pernah melewati jaringan dan tidak
   pernah masuk cache. */
"use strict";

var VERSION = "emg-pwa-v7-github-1";
var CACHE = VERSION;
var CACHE_PREFIX = "emg-pwa-";

var APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(APP_SHELL.map(function (url) {
        return cache.add(url).catch(function () { /* abaikan */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE) {
          return caches.delete(key);
        }
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isAppShellRequest(url) {
  var path = url.pathname;
  return path.endsWith("/") ||
    path.endsWith("/index.html") ||
    path.endsWith("/manifest.webmanifest") ||
    /\/icons\/[^/]+\.png$/.test(path);
}

/* Network-first untuk HTML/manifest agar versi terbaru selalu tampil
   saat online; cache dipakai saat offline. */
function networkFirst(request) {
  return fetch(request).then(function (response) {
    if (response && response.ok) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(request, copy);
      });
    }
    return response;
  }).catch(function () {
    return caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      if (request.mode === "navigate") {
        return caches.match("./index.html", { ignoreSearch: true });
      }
      throw new Error("offline dan tidak ada di cache");
    });
  });
}

/* Cache-first untuk ikon statis. */
function cacheFirst(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  /* Hanya GET same-origin app shell yang ditangani. Blob/data URL
     (hasil ekspor, foto unggahan, iframe sandbox) dibiarkan apa adanya
     agar MediaRecorder dan unduhan tidak terganggu. */
  if (request.method !== "GET") return;
  var url;
  try { url = new URL(request.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (!isAppShellRequest(url)) return;

  if (/\.png$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirst(request));
  }
});
