self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("app-PlayVisionLeague-cache").then(cache => {
                return cache.addAll([
                    "index.html",
                    "manifest.json",
                    "Imagens/atletas.jpg",
                    "Imagens/campeonatos.jpg",
                    "Imagens/gravacao.jpg"


                ]);
        })
    );
});
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});