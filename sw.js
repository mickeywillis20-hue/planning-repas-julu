/* Service worker de l'application « Planning repas de Julu ».
   Il garde une copie des fichiers pour que l'application marche sans réseau.
   Stratégie : le cache d'abord (démarrage immédiat, même sans réseau),
   puis mise à jour de la copie en arrière-plan quand le réseau répond. */

const CACHE_NAME = "julu-repas-v8";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./fonts/patrick-hand-latin-ext.woff2",
  "./fonts/patrick-hand-latin.woff2",
  "./images/dishes/d01.webp",
  "./images/dishes/d02.webp",
  "./images/dishes/d03.webp",
  "./images/dishes/d04.webp",
  "./images/dishes/d05.webp",
  "./images/dishes/d06.webp",
  "./images/dishes/d07.webp",
  "./images/dishes/d08.webp",
  "./images/dishes/d09.webp",
  "./images/dishes/d10.webp",
  "./images/dishes/d11.webp",
  "./images/dishes/d12.webp",
  "./images/dishes/d13.webp",
  "./images/dishes/d14.webp",
  "./images/dishes/d15.webp",
  "./images/dishes/d16.webp",
  "./images/dishes/d17.webp",
  "./images/dishes/d18.webp",
  "./images/dishes/d19.webp",
  "./images/dishes/d20.webp",
  "./images/dishes/d21.webp",
  "./images/dishes/d22.webp",
  "./images/dishes/d23.webp",
  "./images/dishes/d24.webp",
  "./images/dishes/d25.webp",
  "./images/dishes/d26.webp",
  "./images/dishes/d27.webp",
  "./images/dishes/d28.webp",
  "./images/dishes/d29.webp",
  "./images/dishes/d30.webp",
  "./images/dishes/d31.webp",
  "./images/dishes/d32.webp",
  "./images/dishes/d33.webp",
  "./images/dishes/d34.webp",
  "./images/dishes/d35.webp",
  "./images/dishes/d36.webp",
  "./images/dishes/d37.webp",
  "./images/dishes/d38.webp",
  "./images/dishes/d39.webp",
  "./images/dishes/d40.webp",
  "./images/dishes/d41.webp",
  "./images/dishes/d42.webp",
  "./images/dishes/d43.webp",
  "./images/dishes/d44.webp",
  "./images/dishes/d45.webp",
  "./images/dishes/d46.webp",
  "./images/dishes/d47.webp",
  "./images/dishes/d48.webp",
  "./images/dishes/d49.webp",
  "./images/dishes/d50.webp",
  "./images/dishes/d51.webp",
  "./images/dishes/d52.webp",
  "./images/dishes/d53.webp",
  "./images/dishes/d54.webp",
  "./images/dishes/d55.webp",
  "./images/dishes/d56.webp",
  "./images/dishes/d57.webp",
  "./images/dishes/d58.webp",
  "./images/dishes/d59.webp",
  "./images/dishes/placeholder.webp",
  "./images/rayons/autres.webp",
  "./images/rayons/boulangerie.webp",
  "./images/rayons/cremerie.webp",
  "./images/rayons/epicerie.webp",
  "./images/rayons/fruits-legumes.webp",
  "./images/rayons/placard.webp",
  "./images/rayons/surgeles.webp",
  "./images/rayons/viande-poisson.webp"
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
