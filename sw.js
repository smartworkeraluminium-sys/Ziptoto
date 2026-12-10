/* ZipToto v4.5 Service Worker — Network-First App Shell + Strict Live API Bypass */
"use strict";

const CACHE_NAME = "ziptoto-cache-v4.5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./driver.html",
  "./admin.html",
  "./privacy.html",
  "./style.css?v=45",
  "./app.js?v=45",
  "./manifest.json",
  "./manifest-driver.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-driver-192.png",
  "./icon-driver-512.png"
];

const BYPASS_HOSTS = [
  "firestore.googleapis.com",
  "firebaseio.com",
  "identitytoolkit.googleapis.com",
  "photon.komoot.io",
  "nominatim.openstreetmap.org",
  "router.project-osrm.org",
  "maps.googleapis.com",
  "tile.openstreetmap.org",
  "server.arcgisonline.com"
];

function shouldBypass(urlStr) {
  try {
    const u = new URL(urlStr);
    return BYPASS_HOSTS.some(function (host) {
      return u.hostname === host || u.hostname.endsWith("." + host);
    });
  } catch (_) {
    return true;
  }
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).catch(function () {
        // Ignore partial pre-cache failures in local file/dev previews
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  if (!req.url.startsWith("http")) return;
  if (shouldBypass(req.url)) return;

  // Network-First for HTML/CSS/JS shell so updates load immediately online and still work offline
  event.respondWith(
    fetch(req)
      .then(function (networkRes) {
        if (networkRes && networkRes.status === 200 && networkRes.type === "basic") {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, clone).catch(function () {});
          });
        }
        return networkRes;
      })
      .catch(function () {
        return caches.match(req).then(function (cached) {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        });
      })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url && client.url.indexOf("driver.html") !== -1 && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow("./driver.html");
      }
    })
  );
});
