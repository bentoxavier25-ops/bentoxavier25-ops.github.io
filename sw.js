JavaScript

const CACHE = "wb-eletricista-v1";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
    alert("O Android bloqueou a cópia automática. Toque no texto abaixo e escolha Copiar.");
  }
}

