/* ==========================================================================
   Quiz RCC — Ferramentas de acessibilidade
   Widget flutuante compartilhado pelo quiz e pela Biblioteca de estudos.
   Preferências ficam salvas no próprio navegador (localStorage).
   ========================================================================== */

(function () {
  "use strict";

  const CHAVE = "quiz-rcc:acessibilidade:v1";
  const PASSOS_FONTE = [100, 112.5, 125, 137.5, 150];
  const PADRAO = { fonte: 100, contraste: false, leitura: false, movimento: false };

  function carregarPreferencias() {
    let salvas = null;
    try {
      salvas = JSON.parse(window.localStorage.getItem(CHAVE) || "null");
    } catch (err) {
      salvas = null;
    }

    const prefs = Object.assign({}, PADRAO);

    if (salvas && typeof salvas === "object") {
      const fonte = Number(salvas.fonte);
      if (PASSOS_FONTE.indexOf(fonte) !== -1) prefs.fonte = fonte;
      prefs.contraste = !!salvas.contraste;
      prefs.leitura = !!salvas.leitura;
      prefs.movimento = !!salvas.movimento;
      return prefs;
    }

    // Primeira visita: respeita preferências do sistema operacional.
    try {
      if (window.matchMedia && window.matchMedia("(prefers-contrast: more)").matches) {
        prefs.contraste = true;
      }
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        prefs.movimento = true;
      }
    } catch (err) {
      /* matchMedia indisponível */
    }
    return prefs;
  }

  function salvarPreferencias() {
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(prefs));
    } catch (err) {
      /* armazenamento indisponível: preferências valem só nesta aba */
    }
  }

  let prefs = carregarPreferencias();

  function aplicarPreferencias() {
    const raiz = document.documentElement;
    raiz.dataset.a11yFonte = String(prefs.fonte);
    raiz.dataset.a11yContraste = prefs.contraste ? "alto" : "normal";
    raiz.dataset.a11yLeitura = prefs.leitura ? "sim" : "nao";
    raiz.dataset.a11yMovimento = prefs.movimento ? "reduzido" : "normal";

    if (prefs.fonte === 100) {
      raiz.style.removeProperty("font-size");
    } else {
      raiz.style.fontSize = prefs.fonte + "%";
    }
  }

  // Aplica antes do primeiro quadro para evitar "piscar" de tema/contraste.
  aplicarPreferencias();

  function montarWidget() {
    if (document.getElementById("a11y-widget")) return;

    const wrap = document.createElement("div");
    wrap.id = "a11y-widget";
    wrap.className = "a11y";
    wrap.innerHTML =
      '<button type="button" class="a11y-abrir" id="a11y-abrir" aria-label="Acessibilidade" aria-expanded="false" aria-controls="a11y-painel">' +
        '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
          '<circle cx="12" cy="4.6" r="2.2" fill="currentColor"/>' +
          '<path d="M4 8.3c2.5.9 5.1 1.3 8 1.3s5.5-.4 8-1.3M12 9.6v5m0 0-3.1 6M12 14.6l3.1 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<span>Acessibilidade</span>' +
      '</button>' +
      '<div class="a11y-painel" id="a11y-painel" role="region" aria-labelledby="a11y-titulo" tabindex="-1" hidden>' +
        '<div class="a11y-topo">' +
          '<h2 id="a11y-titulo">Acessibilidade</h2>' +
          '<button type="button" class="a11y-fechar" id="a11y-fechar" aria-label="Fechar ferramentas de acessibilidade">&times;</button>' +
        '</div>' +
        '<div class="a11y-grupo">' +
          '<p class="a11y-rotulo" id="a11y-rotulo-fonte">Tamanho do texto</p>' +
          '<div class="a11y-fonte-controles" role="group" aria-labelledby="a11y-rotulo-fonte">' +
            '<button type="button" class="a11y-btn" id="a11y-fonte-menos" aria-label="Diminuir tamanho do texto">A&minus;</button>' +
            '<span class="a11y-valor" id="a11y-fonte-valor" aria-live="polite">100%</span>' +
            '<button type="button" class="a11y-btn" id="a11y-fonte-mais" aria-label="Aumentar tamanho do texto">A+</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="a11y-opcao" id="a11y-contraste" aria-pressed="false">' +
          '<span><strong>Alto contraste</strong><small>Fundo escuro, texto claro e bordas refor&ccedil;adas</small></span>' +
        '</button>' +
        '<button type="button" class="a11y-opcao" id="a11y-leitura" aria-pressed="false">' +
          '<span><strong>Leitura facilitada</strong><small>Fonte sem serifa e mais espa&ccedil;ada</small></span>' +
        '</button>' +
        '<button type="button" class="a11y-opcao" id="a11y-movimento" aria-pressed="false">' +
          '<span><strong>Reduzir anima&ccedil;&otilde;es</strong><small>Pausa transi&ccedil;&otilde;es e movimentos na tela</small></span>' +
        '</button>' +
        '<button type="button" class="a11y-restaurar" id="a11y-restaurar">Restaurar padr&atilde;o</button>' +
      '</div>' +
      '<p class="sr-only" id="a11y-status" role="status" aria-live="polite"></p>';

    document.body.appendChild(wrap);

    const btnAbrir = document.getElementById("a11y-abrir");
    const painel = document.getElementById("a11y-painel");
    const btnFechar = document.getElementById("a11y-fechar");
    const btnMenos = document.getElementById("a11y-fonte-menos");
    const btnMais = document.getElementById("a11y-fonte-mais");
    const valorFonte = document.getElementById("a11y-fonte-valor");
    const btnContraste = document.getElementById("a11y-contraste");
    const btnLeitura = document.getElementById("a11y-leitura");
    const btnMovimento = document.getElementById("a11y-movimento");
    const btnRestaurar = document.getElementById("a11y-restaurar");
    const status = document.getElementById("a11y-status");

    let timerStatus = null;

    function anunciar(texto) {
      if (!status) return;
      window.clearTimeout(timerStatus);
      status.textContent = "";
      timerStatus = window.setTimeout(function () {
        status.textContent = texto;
      }, 40);
    }

    function indiceFonte() {
      const i = PASSOS_FONTE.indexOf(prefs.fonte);
      return i === -1 ? 0 : i;
    }

    function atualizarUI() {
      valorFonte.textContent = String(prefs.fonte).replace(".", ",") + "%";
      btnMenos.disabled = indiceFonte() <= 0;
      btnMais.disabled = indiceFonte() >= PASSOS_FONTE.length - 1;
      btnContraste.setAttribute("aria-pressed", prefs.contraste ? "true" : "false");
      btnLeitura.setAttribute("aria-pressed", prefs.leitura ? "true" : "false");
      btnMovimento.setAttribute("aria-pressed", prefs.movimento ? "true" : "false");
    }

    function aplicarSalvar(texto) {
      aplicarPreferencias();
      salvarPreferencias();
      atualizarUI();
      if (texto) anunciar(texto);
    }

    function abrirPainel() {
      painel.hidden = false;
      btnAbrir.setAttribute("aria-expanded", "true");
      painel.focus({ preventScroll: true });
    }

    function fecharPainel(devolverFoco) {
      if (painel.hidden) return;
      painel.hidden = true;
      btnAbrir.setAttribute("aria-expanded", "false");
      if (devolverFoco) btnAbrir.focus({ preventScroll: true });
    }

    btnAbrir.addEventListener("click", function () {
      if (painel.hidden) abrirPainel();
      else fecharPainel(true);
    });

    btnFechar.addEventListener("click", function () {
      fecharPainel(true);
    });

    btnMenos.addEventListener("click", function () {
      const i = indiceFonte();
      if (i <= 0) return;
      prefs.fonte = PASSOS_FONTE[i - 1];
      aplicarSalvar("Tamanho do texto: " + String(prefs.fonte).replace(".", ",") + "%");
    });

    btnMais.addEventListener("click", function () {
      const i = indiceFonte();
      if (i >= PASSOS_FONTE.length - 1) return;
      prefs.fonte = PASSOS_FONTE[i + 1];
      aplicarSalvar("Tamanho do texto: " + String(prefs.fonte).replace(".", ",") + "%");
    });

    btnContraste.addEventListener("click", function () {
      prefs.contraste = !prefs.contraste;
      aplicarSalvar(prefs.contraste ? "Alto contraste ativado." : "Alto contraste desativado.");
    });

    btnLeitura.addEventListener("click", function () {
      prefs.leitura = !prefs.leitura;
      aplicarSalvar(prefs.leitura ? "Leitura facilitada ativada." : "Leitura facilitada desativada.");
    });

    btnMovimento.addEventListener("click", function () {
      prefs.movimento = !prefs.movimento;
      aplicarSalvar(prefs.movimento ? "Animações reduzidas." : "Animações restauradas.");
    });

    btnRestaurar.addEventListener("click", function () {
      prefs = Object.assign({}, PADRAO);
      aplicarSalvar("Preferências de acessibilidade restauradas.");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !painel.hidden) {
        e.preventDefault();
        fecharPainel(true);
      }
    });

    document.addEventListener("click", function (e) {
      if (painel.hidden) return;
      if (wrap.contains(e.target)) return;
      fecharPainel(false);
    });

    atualizarUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarWidget);
  } else {
    montarWidget();
  }
})();
