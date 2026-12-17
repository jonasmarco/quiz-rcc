/* ==========================================================================
   Quiz RCC — Modo apresentação em slides da Biblioteca de estudos
   Gera os slides a partir do conteúdo do artigo e abre uma apresentação
   em tela cheia com navegação por teclado, botões e gesto de deslizar.
   ========================================================================== */

(function () {
  "use strict";

  var botao = document.querySelector("[data-slides-abrir]");
  var artigo = document.querySelector(".artigo-conteudo");
  if (!botao || !artigo) return;

  var tituloNota = (document.querySelector(".artigo-cabecalho h1") || {}).textContent || document.title;
  tituloNota = tituloNota.trim();
  var chipNota = (document.querySelector(".artigo-cabecalho .chip-mod") || {}).textContent || "Biblioteca de estudos";
  chipNota = chipNota.trim();
  var metaNota = (document.querySelector(".artigo-cabecalho .artigo-meta") || {}).textContent || "";
  metaNota = metaNota.trim();

  var TAM_MAX_BLOCO = 560;
  var ITENS_MAX_LISTA = 5;

  var overlay = null;
  var slides = [];
  var indice = 0;
  var focoAnterior = null;
  var wakeLock = null;
  var touchStartX = 0;
  var touchStartY = 0;
  var aberto = false;
  var refs = {};

  function criar(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto !== undefined && texto !== null) el.textContent = texto;
    return el;
  }

  function dividirLista(lista) {
    var itens = Array.prototype.filter.call(lista.children, function (li) {
      return li.tagName === "LI";
    });
    if (itens.length <= ITENS_MAX_LISTA) return [lista.cloneNode(true)];
    var partes = [];
    for (var i = 0; i < itens.length; i += ITENS_MAX_LISTA) {
      var parte = lista.cloneNode(false);
      itens.slice(i, i + ITENS_MAX_LISTA).forEach(function (li) {
        parte.appendChild(li.cloneNode(true));
      });
      partes.push(parte);
    }
    return partes;
  }

  function construirSlides() {
    var lista = [];
    var capa = {
      type: "cover",
      eyebrow: "Quiz RCC · Biblioteca de estudos",
      title: tituloNota,
      sub: chipNota + (metaNota ? " · " + metaNota.replace(/\s*·\s*fonte:.*$/i, "") : "")
    };
    lista.push(capa);

    var blocos = Array.prototype.filter.call(artigo.children, function (el) {
      return (el.textContent && el.textContent.trim()) || el.tagName === "TABLE" || el.tagName === "IMG";
    });

    var secaoNum = 0;
    var secaoTitulo = "";
    var tituloAtual = "";
    var slideAtual = null;

    function abrirSlide(titulo) {
      var eyebrow;
      if (!secaoNum) {
        eyebrow = "Introdução";
      } else {
        eyebrow = "Seção " + secaoNum + " · " + secaoTitulo;
      }
      slideAtual = {
        type: "content",
        eyebrow: eyebrow,
        title: titulo || secaoTitulo || tituloNota,
        nodes: [],
        tamanho: 0
      };
      lista.push(slideAtual);
      return slideAtual;
    }

    function adicionarBloco(node) {
      var texto = (node.textContent || "").replace(/\s+/g, " ").trim();
      var tamanho = texto.length;
      if (!slideAtual) abrirSlide(tituloAtual);
      if (slideAtual.tamanho > 0 && slideAtual.tamanho + tamanho > TAM_MAX_BLOCO) {
        abrirSlide(tituloAtual);
      }
      slideAtual.nodes.push(node);
      slideAtual.tamanho += tamanho;
    }

    blocos.forEach(function (el) {
      var tag = el.tagName.toLowerCase();
      if (tag === "h2") {
        secaoNum += 1;
        secaoTitulo = (el.textContent || "").trim();
        tituloAtual = secaoTitulo;
        slideAtual = null;
        lista.push({ type: "divider", eyebrow: "Seção " + secaoNum, title: secaoTitulo });
        return;
      }
      if (tag === "h3" || tag === "h4") {
        tituloAtual = (el.textContent || "").trim();
        slideAtual = null;
        abrirSlide(tituloAtual);
        return;
      }
      if (tag === "ul" || tag === "ol") {
        dividirLista(el).forEach(adicionarBloco);
        return;
      }
      if (tag === "table") {
        if (slideAtual && slideAtual.tamanho > 0) abrirSlide(tituloAtual);
        adicionarBloco(el.cloneNode(true));
        return;
      }
      adicionarBloco(el.cloneNode(true));
    });

    var limpos = lista.filter(function (s) {
      return s.type !== "content" || s.nodes.length > 0;
    });
    limpos.push({
      type: "end",
      eyebrow: "Fim",
      title: "Fim da apresentação",
      sub: "Pressione Esc ou clique em fechar para voltar à leitura."
    });
    return limpos;
  }

  function montarOverlay() {
    overlay = document.createElement("div");
    overlay.id = "slides-overlay";
    overlay.className = "slides-overlay";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "slides-titulo-visual");
    overlay.innerHTML =
      '<div class="slides-barra">' +
        '<span class="slides-selo" id="slides-eyebrow"></span>' +
        '<span class="slides-contador" id="slides-contador"></span>' +
        '<button type="button" class="slides-fechar" id="slides-fechar" aria-label="Fechar apresentação (Esc)">&#10005;</button>' +
      '</div>' +
      '<div class="slides-progresso" aria-hidden="true"><span id="slides-progresso-barra"></span></div>' +
      '<div class="slides-palco">' +
        '<button type="button" class="slides-seta slides-anterior" id="slides-anterior" aria-label="Slide anterior">&#8249;</button>' +
        '<div class="slides-quadro" id="slides-quadro" tabindex="-1">' +
          '<div class="slides-conteudo" id="slides-conteudo"></div>' +
        '</div>' +
        '<button type="button" class="slides-seta slides-proximo" id="slides-proximo" aria-label="Próximo slide">&#8250;</button>' +
      '</div>' +
      '<div class="slides-rodape">' +
        '<p class="slides-dica">Navegue com <kbd>&larr;</kbd> <kbd>&rarr;</kbd> ou <kbd>Espaço</kbd> &middot; <kbd>Esc</kbd> para fechar</p>' +
      '</div>' +
      '<p class="sr-only" id="slides-status" role="status" aria-live="polite"></p>';

    document.body.appendChild(overlay);

    refs = {
      eyebrow: overlay.querySelector("#slides-eyebrow"),
      contador: overlay.querySelector("#slides-contador"),
      fechar: overlay.querySelector("#slides-fechar"),
      barra: overlay.querySelector("#slides-progresso-barra"),
      anterior: overlay.querySelector("#slides-anterior"),
      proximo: overlay.querySelector("#slides-proximo"),
      quadro: overlay.querySelector("#slides-quadro"),
      conteudo: overlay.querySelector("#slides-conteudo"),
      status: overlay.querySelector("#slides-status")
    };

    refs.fechar.addEventListener("click", fecharSlides);
    refs.anterior.addEventListener("click", slideAnterior);
    refs.proximo.addEventListener("click", proximoSlide);

    overlay.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    overlay.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) proximoSlide();
      else slideAnterior();
    }, { passive: true });
  }

  function renderizarSlide() {
    if (!slides.length) return;
    var s = slides[indice];
    var c = refs.conteudo;
    c.innerHTML = "";
    c.className = "slides-conteudo";
    var tituloAcessivel = "";

    if (s.type === "cover") {
      c.appendChild(criar("p", "slide-eyebrow", s.eyebrow));
      var h = criar("h2", "slide-titulo-grande", s.title);
      h.id = "slides-titulo-visual";
      c.appendChild(h);
      if (s.sub) c.appendChild(criar("p", "slide-sub", s.sub));
      refs.eyebrow.textContent = "Capa";
      tituloAcessivel = s.title;
    } else if (s.type === "divider") {
      c.appendChild(criar("p", "slide-eyebrow", s.eyebrow));
      var hd = criar("h2", "slide-titulo", s.title);
      hd.id = "slides-titulo-visual";
      c.appendChild(hd);
      refs.eyebrow.textContent = s.eyebrow;
      tituloAcessivel = s.title;
    } else if (s.type === "content") {
      c.appendChild(criar("p", "slide-eyebrow", s.eyebrow));
      if (s.title) {
        var ht = criar("h2", "slide-titulo", s.title);
        ht.id = "slides-titulo-visual";
        c.appendChild(ht);
      }
      var corpo = criar("div", "slide-corpo");
      s.nodes.forEach(function (n) {
        corpo.appendChild(n.cloneNode(true));
      });
      c.appendChild(corpo);
      refs.eyebrow.textContent = s.eyebrow;
      tituloAcessivel = s.title || s.eyebrow;
    } else {
      c.appendChild(criar("p", "slide-eyebrow", s.eyebrow));
      var he = criar("h2", "slide-titulo", s.title);
      he.id = "slides-titulo-visual";
      c.appendChild(he);
      if (s.sub) c.appendChild(criar("p", "slide-sub", s.sub));
      refs.eyebrow.textContent = "Fim";
      tituloAcessivel = s.title;
    }

    c.classList.remove("slide-entrar");
    void c.offsetWidth;
    c.classList.add("slide-entrar");
    refs.quadro.scrollTop = 0;

    var total = slides.length;
    refs.contador.textContent = (indice + 1) + " / " + total;
    refs.barra.style.width = Math.round(((indice + 1) / total) * 100) + "%";
    refs.anterior.disabled = indice === 0;
    refs.proximo.disabled = indice === total - 1;
    refs.status.textContent = "Slide " + (indice + 1) + " de " + total + ": " + tituloAcessivel;
  }

  function irPara(novo) {
    if (!slides.length) return;
    var alvo = Math.max(0, Math.min(slides.length - 1, novo));
    if (alvo === indice) return;
    indice = alvo;
    renderizarSlide();
  }

  function proximoSlide() { irPara(indice + 1); }
  function slideAnterior() { irPara(indice - 1); }

  async function pedirWakeLock() {
    try {
      if ("wakeLock" in navigator && navigator.wakeLock && document.visibilityState === "visible") {
        wakeLock = await navigator.wakeLock.request("screen");
      }
    } catch (err) { wakeLock = null; }
  }

  function liberarWakeLock() {
    try {
      if (wakeLock) {
        wakeLock.release();
        wakeLock = null;
      }
    } catch (err) { wakeLock = null; }
  }

  function abrirSlides() {
    if (!overlay) montarOverlay();
    slides = construirSlides();
    if (!slides.length) return;
    indice = 0;
    focoAnterior = document.activeElement;
    overlay.hidden = false;
    aberto = true;
    document.body.classList.add("slides-aberto");
    renderizarSlide();
    refs.quadro.focus({ preventScroll: true });
    pedirWakeLock();
  }

  function fecharSlides() {
    if (!aberto || !overlay) return;
    aberto = false;
    overlay.hidden = true;
    document.body.classList.remove("slides-aberto");
    liberarWakeLock();
    var alvoFoco = focoAnterior && focoAnterior !== document.body && typeof focoAnterior.focus === "function"
      ? focoAnterior
      : botao;
    alvoFoco.focus({ preventScroll: true });
  }

  function aoTeclar(e) {
    if (!aberto) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var alvo = e.target;
    var tag = alvo && alvo.tagName ? alvo.tagName.toLowerCase() : "";
    var emControle = tag === "input" || tag === "textarea" || tag === "select" || tag === "button" || tag === "a";
    var tecla = e.key;

    if (tecla === "Escape") {
      e.preventDefault();
      fecharSlides();
      return;
    }
    if (tecla === "ArrowRight" || tecla === "ArrowDown" || tecla === "PageDown") {
      e.preventDefault();
      proximoSlide();
      return;
    }
    if (tecla === "ArrowLeft" || tecla === "ArrowUp" || tecla === "PageUp") {
      e.preventDefault();
      slideAnterior();
      return;
    }
    if (tecla === "Home") {
      e.preventDefault();
      irPara(0);
      return;
    }
    if (tecla === "End") {
      e.preventDefault();
      irPara(slides.length - 1);
      return;
    }
    if (tecla === " " && !emControle) {
      e.preventDefault();
      proximoSlide();
    }
  }

  document.addEventListener("keydown", aoTeclar);
  document.addEventListener("visibilitychange", function () {
    if (aberto && document.visibilityState === "visible" && !wakeLock) pedirWakeLock();
  });

  botao.addEventListener("click", abrirSlides);
})();
