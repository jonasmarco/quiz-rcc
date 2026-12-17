/* ==========================================================================
   Quiz RCC — Service Worker
   Guarda o quiz e a Biblioteca de estudos em cache para uso offline.
   Ao publicar mudanças nos arquivos, troque a VERSAO para atualizar o cache.
   ========================================================================== */

const VERSAO = "quiz-rcc-v7";
const PREFIXO = "quiz-rcc-";

const ARQUIVOS = [
  "./",
  "index.html",
  "styles.css",
  "apresentacao.css",
  "acessibilidade.css",
  "perguntas.js",
  "app.js",
  "acessibilidade.js",
  "apresentacao.js",
  "pwa.js",
  "manifest.webmanifest",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/icone-maskable-512.png",
  "icones/apple-touch-icon.png",
  "apostilas/",
  "apostilas/index.html",
  "apostilas/notas.css",
  "apostilas/00-visao-geral.html",
  "apostilas/01-identidade-rcc.html",
  "apostilas/02-jesus-senhor-e-mestre.html",
  "apostilas/03-grupo-de-oracao.html",
  "apostilas/04-vida-de-oracao.html",
  "apostilas/05-carismas.html",
  "apostilas/06-igreja.html",
  "apostilas/07-formacao-humana-1.html",
  "apostilas/08-formacao-humana-2.html",
  "apostilas/09-encontros-formacao-humana.html",
  "apostilas/10-processo-formativo.html",
  "apostilas/11-sagrado-magisterio.html",
  "apostilas/12-santa-missa.html",
  "apostilas/13-magnifica-humanitas.html",
  "ferramentas/teste-de-temperamento.html",
  "ferramentas/teste-temperamento.css",
  "ferramentas/teste-temperamento.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(VERSAO)
      .then(function (cache) {
        return cache.addAll(ARQUIVOS);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (chaves) {
        return Promise.all(
          chaves
            .filter(function (chave) {
              return chave.indexOf(PREFIXO) === 0 && chave !== VERSAO;
            })
            .map(function (chave) {
              return caches.delete(chave);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navegações: rede primeiro (conteúdo sempre atualizado); offline usa o cache.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(function (resp) {
          if (resp && resp.ok) {
            const copia = resp.clone();
            caches.open(VERSAO).then(function (cache) {
              cache.put(req, copia);
            });
          }
          return resp;
        })
        .catch(function () {
          return caches.match(req, { ignoreSearch: true }).then(function (hit) {
            if (hit) return hit;
            const fallback = /\/apostilas\/?$/.test(url.pathname)
              ? "apostilas/index.html"
              : "index.html";
            return caches.match(fallback);
          });
        })
    );
    return;
  }

  // Demais arquivos: cache primeiro, rede como reforço.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req)
        .then(function (resp) {
          if (resp && resp.ok) {
            const copia = resp.clone();
            caches.open(VERSAO).then(function (cache) {
              cache.put(req, copia);
            });
          }
          return resp;
        })
        .catch(function () {
          return Response.error();
        });
    })
  );
});
