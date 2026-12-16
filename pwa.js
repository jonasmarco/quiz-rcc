/* ==========================================================================
   Quiz RCC — Suporte a PWA (service worker, instalação e aviso offline)
   ========================================================================== */

(function () {
  "use strict";

  function baseDoSite() {
    var atual = document.currentScript;
    if (!atual) {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (scripts[i].src && /\/pwa\.js(\?.*)?$/.test(scripts[i].src)) {
          atual = scripts[i];
          break;
        }
      }
    }
    if (atual && atual.src) {
      return new URL(".", atual.src).href;
    }
    return new URL("./", window.location.href).href;
  }

  function registrarServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    var http = window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!http) return; // file:// não suporta service worker

    var base = baseDoSite();
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(base + "service-worker.js", { scope: base }).catch(function () {
        /* registro indisponível neste contexto */
      });
    });
  }

  function configurarInstalacao() {
    var btn = document.getElementById("btn-instalar");
    var promptAdiado = null;

    function modoAplicativo() {
      var standalone = false;
      try {
        standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
      } catch (err) {
        standalone = false;
      }
      return standalone;
    }

    function atualizarBotao() {
      if (!btn) return;
      btn.hidden = !promptAdiado || modoAplicativo();
    }

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      promptAdiado = e;
      atualizarBotao();
    });

    if (btn) {
      btn.addEventListener("click", function () {
        if (!promptAdiado) return;
        var evento = promptAdiado;
        promptAdiado = null;
        atualizarBotao();
        evento.prompt();
        if (evento.userChoice && typeof evento.userChoice.then === "function") {
          evento.userChoice.then(function () { atualizarBotao(); }).catch(function () {});
        }
      });
    }

    window.addEventListener("appinstalled", function () {
      promptAdiado = null;
      atualizarBotao();
    });

    atualizarBotao();
  }

  function configurarAvisoOffline() {
    var aviso = document.getElementById("aviso-offline");
    if (!aviso) return;
    function atualizar() {
      aviso.hidden = window.navigator.onLine !== false;
    }
    window.addEventListener("online", atualizar);
    window.addEventListener("offline", atualizar);
    atualizar();
  }

  registrarServiceWorker();
  configurarInstalacao();
  configurarAvisoOffline();
})();
