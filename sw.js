/* Service worker de l'application « Planning repas de Julu ».
   Il garde une copie des fichiers pour que l'application marche sans réseau.
   Stratégie : le cache d'abord (démarrage immédiat, même sans réseau),
   puis mise à jour de la copie en arrière-plan quand le réseau répond. */

const CACHE_NAME = "julu-repas-v7";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        // cache: "reload" force le téléchargement des fichiers frais, sans copie HTTP en cache.
        return Promise.all(ASSETS.map(function (url) {
          return fetch(new Request(url, { cache: "reload" })).then(function (response) {
            if (!response || !response.ok) throw new Error("Fichier indisponible : " + url);
            return cache.put(url, response);
          });
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== CACHE_NAME; }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Téléchargement réseau (sert à mettre la copie à jour) ; ne rejette jamais.
  const fromNetwork = fetch(request, { cache: "no-cache" }).then(function (response) {
    if (response && response.ok && response.type === "basic") {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
    }
    return response;
  }).catch(function () {
    return null;
  });

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) {
        // On sert la copie tout de suite et on la rafraîchit en arrière-plan.
        event.waitUntil(fromNetwork.then(function () { return undefined; }, function () { return undefined; }));
        return cached;
      }
      return fromNetwork.then(function (response) {
        if (response) return response;
        if (request.mode === "navigate") {
          return caches.match("./index.html").then(function (fallback) {
            return fallback || offlineResponse();
          });
        }
        return offlineResponse();
      });
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ("focus" in list[i]) return list[i].focus();
      }
      return self.clients.openWindow("./");
    })
  );
});

function offlineResponse() {
  return new Response("Hors ligne", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
