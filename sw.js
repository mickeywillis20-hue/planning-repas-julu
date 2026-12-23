/* Service worker de l'application « Planning repas de Julu ».
   Il garde une copie des fichiers pour que l'application marche sans réseau.
   Stratégie : le cache d'abord (démarrage immédiat, même sans réseau),
   puis mise à jour de la copie en arrière-plan quand le réseau répond. */

const CACHE_NAME = "julu-repas-v25";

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
  "./images/dishes/d100.webp",
  "./images/dishes/d101.webp",
  "./images/dishes/d102.webp",
  "./images/dishes/d103.webp",
  "./images/dishes/d104.webp",
  "./images/dishes/d105.webp",
  "./images/dishes/d106.webp",
  "./images/dishes/d107.webp",
  "./images/dishes/d108.webp",
  "./images/dishes/d109.webp",
  "./images/dishes/d11.webp",
  "./images/dishes/d110.webp",
  "./images/dishes/d111.webp",
  "./images/dishes/d112.webp",
  "./images/dishes/d113.webp",
  "./images/dishes/d114.webp",
  "./images/dishes/d115.webp",
  "./images/dishes/d116.webp",
  "./images/dishes/d117.webp",
  "./images/dishes/d118.webp",
  "./images/dishes/d119.webp",
  "./images/dishes/d12.webp",
  "./images/dishes/d120.webp",
  "./images/dishes/d121.webp",
  "./images/dishes/d122.webp",
  "./images/dishes/d123.webp",
  "./images/dishes/d124.webp",
  "./images/dishes/d125.webp",
  "./images/dishes/d126.webp",
  "./images/dishes/d127.webp",
  "./images/dishes/d128.webp",
  "./images/dishes/d129.webp",
  "./images/dishes/d13.webp",
  "./images/dishes/d130.webp",
  "./images/dishes/d131.webp",
  "./images/dishes/d132.webp",
  "./images/dishes/d133.webp",
  "./images/dishes/d134.webp",
  "./images/dishes/d135.webp",
  "./images/dishes/d136.webp",
  "./images/dishes/d137.webp",
  "./images/dishes/d138.webp",
  "./images/dishes/d139.webp",
  "./images/dishes/d14.webp",
  "./images/dishes/d140.webp",
  "./images/dishes/d141.webp",
  "./images/dishes/d142.webp",
  "./images/dishes/d143.webp",
  "./images/dishes/d144.webp",
  "./images/dishes/d145.webp",
  "./images/dishes/d146.webp",
  "./images/dishes/d147.webp",
  "./images/dishes/d148.webp",
  "./images/dishes/d149.webp",
  "./images/dishes/d15.webp",
  "./images/dishes/d150.webp",
  "./images/dishes/d151.webp",
  "./images/dishes/d152.webp",
  "./images/dishes/d153.webp",
  "./images/dishes/d154.webp",
  "./images/dishes/d155.webp",
  "./images/dishes/d156.webp",
  "./images/dishes/d157.webp",
  "./images/dishes/d158.webp",
  "./images/dishes/d159.webp",
  "./images/dishes/d16.webp",
  "./images/dishes/d160.webp",
  "./images/dishes/d161.webp",
  "./images/dishes/d162.webp",
  "./images/dishes/d163.webp",
  "./images/dishes/d164.webp",
  "./images/dishes/d165.webp",
  "./images/dishes/d166.webp",
  "./images/dishes/d167.webp",
  "./images/dishes/d168.webp",
  "./images/dishes/d169.webp",
  "./images/dishes/d17.webp",
  "./images/dishes/d170.webp",
  "./images/dishes/d171.webp",
  "./images/dishes/d172.webp",
  "./images/dishes/d173.webp",
  "./images/dishes/d174.webp",
  "./images/dishes/d175.webp",
  "./images/dishes/d176.webp",
  "./images/dishes/d177.webp",
  "./images/dishes/d178.webp",
  "./images/dishes/d179.webp",
  "./images/dishes/d18.webp",
  "./images/dishes/d180.webp",
  "./images/dishes/d181.webp",
  "./images/dishes/d182.webp",
  "./images/dishes/d183.webp",
  "./images/dishes/d184.webp",
  "./images/dishes/d185.webp",
  "./images/dishes/d186.webp",
  "./images/dishes/d187.webp",
  "./images/dishes/d188.webp",
  "./images/dishes/d189.webp",
  "./images/dishes/d19.webp",
  "./images/dishes/d190.webp",
  "./images/dishes/d191.webp",
  "./images/dishes/d192.webp",
  "./images/dishes/d193.webp",
  "./images/dishes/d194.webp",
  "./images/dishes/d195.webp",
  "./images/dishes/d196.webp",
  "./images/dishes/d197.webp",
  "./images/dishes/d198.webp",
  "./images/dishes/d199.webp",
  "./images/dishes/d20.webp",
  "./images/dishes/d200.webp",
  "./images/dishes/d201.webp",
  "./images/dishes/d202.webp",
  "./images/dishes/d203.webp",
  "./images/dishes/d204.webp",
  "./images/dishes/d205.webp",
  "./images/dishes/d206.webp",
  "./images/dishes/d207.webp",
  "./images/dishes/d208.webp",
  "./images/dishes/d209.webp",
  "./images/dishes/d21.webp",
  "./images/dishes/d210.webp",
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
  "./images/dishes/d60.webp",
  "./images/dishes/d61.webp",
  "./images/dishes/d62.webp",
  "./images/dishes/d63.webp",
  "./images/dishes/d64.webp",
  "./images/dishes/d65.webp",
  "./images/dishes/d66.webp",
  "./images/dishes/d67.webp",
  "./images/dishes/d68.webp",
  "./images/dishes/d69.webp",
  "./images/dishes/d70.webp",
  "./images/dishes/d71.webp",
  "./images/dishes/d72.webp",
  "./images/dishes/d73.webp",
  "./images/dishes/d74.webp",
  "./images/dishes/d75.webp",
  "./images/dishes/d76.webp",
  "./images/dishes/d77.webp",
  "./images/dishes/d78.webp",
  "./images/dishes/d79.webp",
  "./images/dishes/d80.webp",
  "./images/dishes/d81.webp",
  "./images/dishes/d82.webp",
  "./images/dishes/d83.webp",
  "./images/dishes/d84.webp",
  "./images/dishes/d85.webp",
  "./images/dishes/d86.webp",
  "./images/dishes/d87.webp",
  "./images/dishes/d88.webp",
  "./images/dishes/d89.webp",
  "./images/dishes/d90.webp",
  "./images/dishes/d91.webp",
  "./images/dishes/d92.webp",
  "./images/dishes/d93.webp",
  "./images/dishes/d94.webp",
  "./images/dishes/d95.webp",
  "./images/dishes/d96.webp",
  "./images/dishes/d97.webp",
  "./images/dishes/d98.webp",
  "./images/dishes/d99.webp",
  "./images/dishes/placeholder.webp",
  "./images/rayons/autres.webp",
  "./images/rayons/boulangerie.webp",
  "./images/rayons/cremerie.webp",
  "./images/rayons/epicerie.webp",
  "./images/rayons/fruits-legumes.webp",
  "./images/rayons/placard.webp",
  "./images/rayons/surgeles.webp",
  "./images/rayons/viande-poisson.webp",
  "./images/ingredients/i00.webp",
  "./images/ingredients/i01.webp",
  "./images/ingredients/i02.webp",
  "./images/ingredients/i03.webp",
  "./images/ingredients/i04.webp",
  "./images/ingredients/i05.webp",
  "./images/ingredients/i06.webp",
  "./images/ingredients/i07.webp",
  "./images/ingredients/i08.webp",
  "./images/ingredients/i09.webp",
  "./images/ingredients/i10.webp",
  "./images/ingredients/i100.webp",
  "./images/ingredients/i101.webp",
  "./images/ingredients/i102.webp",
  "./images/ingredients/i103.webp",
  "./images/ingredients/i104.webp",
  "./images/ingredients/i105.webp",
  "./images/ingredients/i106.webp",
  "./images/ingredients/i107.webp",
  "./images/ingredients/i108.webp",
  "./images/ingredients/i109.webp",
  "./images/ingredients/i11.webp",
  "./images/ingredients/i110.webp",
  "./images/ingredients/i111.webp",
  "./images/ingredients/i112.webp",
  "./images/ingredients/i113.webp",
  "./images/ingredients/i114.webp",
  "./images/ingredients/i115.webp",
  "./images/ingredients/i116.webp",
  "./images/ingredients/i117.webp",
  "./images/ingredients/i118.webp",
  "./images/ingredients/i119.webp",
  "./images/ingredients/i12.webp",
  "./images/ingredients/i120.webp",
  "./images/ingredients/i121.webp",
  "./images/ingredients/i122.webp",
  "./images/ingredients/i123.webp",
  "./images/ingredients/i124.webp",
  "./images/ingredients/i125.webp",
  "./images/ingredients/i126.webp",
  "./images/ingredients/i127.webp",
  "./images/ingredients/i128.webp",
  "./images/ingredients/i129.webp",
  "./images/ingredients/i13.webp",
  "./images/ingredients/i130.webp",
  "./images/ingredients/i131.webp",
  "./images/ingredients/i132.webp",
  "./images/ingredients/i133.webp",
  "./images/ingredients/i134.webp",
  "./images/ingredients/i135.webp",
  "./images/ingredients/i136.webp",
  "./images/ingredients/i14.webp",
  "./images/ingredients/i15.webp",
  "./images/ingredients/i16.webp",
  "./images/ingredients/i17.webp",
  "./images/ingredients/i18.webp",
  "./images/ingredients/i19.webp",
  "./images/ingredients/i20.webp",
  "./images/ingredients/i21.webp",
  "./images/ingredients/i22.webp",
  "./images/ingredients/i23.webp",
  "./images/ingredients/i24.webp",
  "./images/ingredients/i25.webp",
  "./images/ingredients/i26.webp",
  "./images/ingredients/i27.webp",
  "./images/ingredients/i28.webp",
  "./images/ingredients/i29.webp",
  "./images/ingredients/i30.webp",
  "./images/ingredients/i31.webp",
  "./images/ingredients/i32.webp",
  "./images/ingredients/i33.webp",
  "./images/ingredients/i34.webp",
  "./images/ingredients/i35.webp",
  "./images/ingredients/i36.webp",
  "./images/ingredients/i37.webp",
  "./images/ingredients/i38.webp",
  "./images/ingredients/i39.webp",
  "./images/ingredients/i40.webp",
  "./images/ingredients/i41.webp",
  "./images/ingredients/i42.webp",
  "./images/ingredients/i43.webp",
  "./images/ingredients/i44.webp",
  "./images/ingredients/i45.webp",
  "./images/ingredients/i46.webp",
  "./images/ingredients/i47.webp",
  "./images/ingredients/i48.webp",
  "./images/ingredients/i49.webp",
  "./images/ingredients/i50.webp",
  "./images/ingredients/i51.webp",
  "./images/ingredients/i52.webp",
  "./images/ingredients/i53.webp",
  "./images/ingredients/i54.webp",
  "./images/ingredients/i55.webp",
  "./images/ingredients/i56.webp",
  "./images/ingredients/i57.webp",
  "./images/ingredients/i58.webp",
  "./images/ingredients/i59.webp",
  "./images/ingredients/i60.webp",
  "./images/ingredients/i61.webp",
  "./images/ingredients/i62.webp",
  "./images/ingredients/i63.webp",
  "./images/ingredients/i64.webp",
  "./images/ingredients/i65.webp",
  "./images/ingredients/i66.webp",
  "./images/ingredients/i67.webp",
  "./images/ingredients/i68.webp",
  "./images/ingredients/i69.webp",
  "./images/ingredients/i70.webp",
  "./images/ingredients/i71.webp",
  "./images/ingredients/i72.webp",
  "./images/ingredients/i73.webp",
  "./images/ingredients/i74.webp",
  "./images/ingredients/i75.webp",
  "./images/ingredients/i76.webp",
  "./images/ingredients/i77.webp",
  "./images/ingredients/i78.webp",
  "./images/ingredients/i79.webp",
  "./images/ingredients/i80.webp",
  "./images/ingredients/i81.webp",
  "./images/ingredients/i82.webp",
  "./images/ingredients/i83.webp",
  "./images/ingredients/i84.webp",
  "./images/ingredients/i85.webp",
  "./images/ingredients/i86.webp",
  "./images/ingredients/i87.webp",
  "./images/ingredients/i88.webp",
  "./images/ingredients/i89.webp",
  "./images/ingredients/i90.webp",
  "./images/ingredients/i91.webp",
  "./images/ingredients/i92.webp",
  "./images/ingredients/i93.webp",
  "./images/ingredients/i94.webp",
  "./images/ingredients/i95.webp",
  "./images/ingredients/i96.webp",
  "./images/ingredients/i97.webp",
  "./images/ingredients/i98.webp",
  "./images/ingredients/i99.webp"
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
