/* ==========================================================================
   Quiz RCC — Formação para Servos
   Lógica da aplicação: trilhas, montagem do baralho de perguntas, correção final.
   ========================================================================== */

(function () {
  "use strict";

  const LETRAS = ["A", "B", "C", "D"];
  const BANCO = Array.isArray(window.BANCO_PERGUNTAS) ? window.BANCO_PERGUNTAS : [];
  const TRILHAS = Array.isArray(window.TRILHAS) ? window.TRILHAS : [];
  const MODULOS = window.MODULOS || {};

  const $ = (id) => document.getElementById(id);

  const el = {
    telas: {
      inicio: $("tela-inicio"),
      quiz: $("tela-quiz"),
      resultado: $("tela-resultado")
    },
    formInicio: $("form-inicio"),
    listaTrilhas: $("lista-trilhas"),
    checkEmbaralhar: $("checkbox-embaralhar"),
    badgeTrilha: $("badge-trilha"),
    statusQuiz: $("status-quiz"),
    btnSair: $("btn-sair"),
    progressoBarra: $("progresso-barra"),
    cartaoPergunta: $("cartao-pergunta"),
    chipModulo: $("chip-modulo"),
    chipTema: $("chip-tema"),
    chipEssencial: $("chip-essencial"),
    numeroPergunta: $("numero-pergunta"),
    enunciado: $("enunciado"),
    opcoes: $("opcoes"),
    btnAnterior: $("btn-anterior"),
    btnProxima: $("btn-proxima"),
    btnFinalizar: $("btn-finalizar"),
    navegador: $("navegador"),
    statusLateral: $("status-lateral"),
    resultadoTrilha: $("resultado-trilha"),
    resultadoFrase: $("resultado-frase"),
    resAcertos: $("res-acertos"),
    resErros: $("res-erros"),
    resBrancos: $("res-brancos"),
    resAproveitamento: $("res-aproveitamento"),
    resTotal: $("res-total"),
    btnRefazer: $("btn-refazer"),
    btnOutra: $("btn-outra"),
    filtros: $("filtros"),
    listaRevisao: $("lista-revisao"),
    revisaoVazia: $("revisao-vazia"),
    modal: $("modal"),
    modalTitulo: $("modal-titulo"),
    modalTexto: $("modal-texto"),
    modalCancelar: $("modal-cancelar"),
    modalConfirmar: $("modal-confirmar")
  };

  const estado = {
    tela: "inicio",
    trilhaSelecionadaId: "essenciais",
    trilha: null,
    pool: [],
    deck: [],
    respostas: [],
    atual: 0,
    maxVisitado: 0,
    embaralhar: true,
    filtro: "todas"
  };

  /* ------------------------------ utilidades ------------------------------ */

  function esc(valor) {
    return String(valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function embaralharArray(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function perguntasDaTrilha(trilha) {
    if (!trilha) return [];
    if (trilha.tipo === "essenciais") return BANCO.filter((q) => q.essencial);
    if (trilha.tipo === "todos") return BANCO.slice();
    return BANCO.filter((q) => q.modulo === trilha.moduloId);
  }

  function perguntaPreparada(original, embaralharAlternativas) {
    const base = {
      id: original.id,
      modulo: original.modulo,
      tema: original.tema,
      essencial: !!original.essencial,
      pergunta: original.pergunta,
      explicacao: original.explicacao,
      referencia: original.referencia,
      opcoes: original.opcoes.slice(),
      resposta: original.resposta
    };
    if (embaralharAlternativas) {
      const ordem = embaralharArray(base.opcoes.map((_, i) => i));
      base.opcoes = ordem.map((i) => original.opcoes[i]);
      base.resposta = ordem.indexOf(original.resposta);
    }
    return base;
  }

  function adicionarCiclo() {
    if (!estado.pool.length) return;
    const sorteadas = embaralharArray(estado.pool);
    const ultima = estado.deck[estado.deck.length - 1];
    if (ultima && sorteadas.length > 1 && sorteadas[0].id === ultima.id) {
      const j = sorteadas.findIndex((q) => q.id !== ultima.id);
      if (j > 0) {
        [sorteadas[0], sorteadas[j]] = [sorteadas[j], sorteadas[0]];
      }
    }
    sorteadas.forEach((q) => {
      estado.deck.push(perguntaPreparada(q, estado.embaralhar));
      estado.respostas.push(null);
    });
  }

  // Total de perguntas efetivamente apresentadas até a pergunta mais distante
  // a que o usuário chegou. Perguntas que ele nunca viu não entram no
  // resultado como "em branco".
  function totalApresentadas() {
    return estado.deck.length ? Math.min(estado.deck.length, estado.maxVisitado + 1) : 0;
  }

  function rotuloModulo(moduloId) {
    const mod = MODULOS[moduloId];
    return mod ? mod.sigla + " · " + mod.nome : moduloId;
  }

  function trocarTela(nome) {
    estado.tela = nome;
    Object.keys(el.telas).forEach((chave) => {
      el.telas[chave].hidden = chave !== nome;
    });
    window.scrollTo(0, 0);
  }

  /*
   * NOTA DE SEGURANÇA DO QUIZ:
   * a correção (acertos, erros e gabarito) é calculada e exibida somente na
   * função mostrarResultado(). Nenhuma informação de acerto é pintada ou
   * anunciada durante a tela de quiz.
   */

  /* ------------------------------ tela inicial ------------------------------ */

  function renderTrilhas() {
    el.listaTrilhas.innerHTML = TRILHAS.map((t) => {
      const perguntas = perguntasDaTrilha(t);
      const total = perguntas.length;
      const essenciais = perguntas.filter((q) => q.essencial).length;
      let detalhe = total + " perguntas no banco";
      if (t.tipo === "modulo" && essenciais > 0 && essenciais < total) {
        detalhe = total + " perguntas no banco · " + essenciais + " essenciais";
      }
      const selecionada = t.id === estado.trilhaSelecionadaId;
      return (
        '<label class="trilha-card' + (selecionada ? " selecionada" : "") + '" data-trilha="' + esc(t.id) + '" data-mod="' + esc(t.id) + '">' +
          '<input type="radio" name="trilha" value="' + esc(t.id) + '"' + (selecionada ? " checked" : "") + '>' +
          '<span class="trilha-sigla" aria-hidden="true">' + esc(t.sigla) + '</span>' +
          '<span class="trilha-conteudo">' +
            '<span class="trilha-nome">' + esc(t.nome) + '</span>' +
            '<span class="trilha-desc">' + esc(t.descricao || "") + '</span>' +
            '<span class="trilha-contagem">' + esc(detalhe) + '</span>' +
          '</span>' +
        '</label>'
      );
    }).join("");

    el.listaTrilhas.querySelectorAll('input[name="trilha"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        estado.trilhaSelecionadaId = radio.value;
        el.listaTrilhas.querySelectorAll(".trilha-card").forEach((card) => {
          const input = card.querySelector("input");
          card.classList.toggle("selecionada", !!input && input.checked);
        });
      });
    });
  }

  function iniciarQuiz(trilha) {
    if (!trilha) return;
    estado.trilha = trilha;
    estado.pool = perguntasDaTrilha(trilha);
    estado.deck = [];
    estado.respostas = [];
    estado.atual = 0;
    estado.maxVisitado = 0;
    estado.filtro = "todas";
    estado.trilhaSelecionadaId = trilha.id;
    estado.embaralhar = el.checkEmbaralhar ? el.checkEmbaralhar.checked : true;
    adicionarCiclo();
    trocarTela("quiz");
    renderPergunta();
  }

  function voltarInicio() {
    estado.deck = [];
    estado.respostas = [];
    estado.atual = 0;
    estado.maxVisitado = 0;
    trocarTela("inicio");
    renderTrilhas();
    const titulo = $("titulo-inicio");
    if (titulo) {
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
    }
  }

  /* ------------------------------ tela do quiz ------------------------------ */

  function renderPergunta() {
    const q = estado.deck[estado.atual];
    if (!q) return;
    if (estado.atual > estado.maxVisitado) estado.maxVisitado = estado.atual;
    const resposta = estado.respostas[estado.atual];
    const mod = MODULOS[q.modulo] || { sigla: q.modulo, nome: q.modulo };

    el.badgeTrilha.textContent = estado.trilha ? estado.trilha.nome : "";
    el.chipModulo.textContent = mod.sigla + " · " + mod.nome;
    el.chipModulo.dataset.mod = q.modulo;
    el.chipTema.textContent = q.tema;
    el.chipEssencial.hidden = !q.essencial;
    el.numeroPergunta.textContent = "Pergunta " + (estado.atual + 1) + " de " + estado.deck.length;
    el.enunciado.textContent = q.pergunta;

    el.opcoes.innerHTML = q.opcoes.map((texto, i) => {
      const selecionada = resposta === i;
      return (
        '<button type="button" class="opcao' + (selecionada ? " selecionada" : "") + '" data-indice="' + i + '" aria-pressed="' + (selecionada ? "true" : "false") + '">' +
          '<span class="opcao-letra" aria-hidden="true">' + LETRAS[i] + '</span>' +
          '<span class="opcao-texto">' + esc(texto) + '</span>' +
        '</button>'
      );
    }).join("");

    el.opcoes.querySelectorAll(".opcao").forEach((btn) => {
      btn.addEventListener("click", () => selecionar(Number(btn.dataset.indice)));
    });

    el.btnAnterior.disabled = estado.atual === 0;
    renderNavegador();
    atualizarStatus();

    if (el.cartaoPergunta) {
      el.cartaoPergunta.classList.remove("entrando");
      void el.cartaoPergunta.offsetWidth;
      el.cartaoPergunta.classList.add("entrando");
    }

    if (el.enunciado && typeof el.enunciado.focus === "function") {
      el.enunciado.focus({ preventScroll: true });
    }
  }

  function selecionar(indice) {
    const q = estado.deck[estado.atual];
    if (!q || indice < 0 || indice >= q.opcoes.length) return;
    const anterior = estado.respostas[estado.atual];
    estado.respostas[estado.atual] = anterior === indice ? null : indice;

    el.opcoes.querySelectorAll(".opcao").forEach((btn) => {
      const i = Number(btn.dataset.indice);
      const selecionada = estado.respostas[estado.atual] === i;
      btn.classList.toggle("selecionada", selecionada);
      btn.setAttribute("aria-pressed", selecionada ? "true" : "false");
    });

    atualizarNavItem(estado.atual);
    atualizarStatus();
  }

  function renderNavegador() {
    el.navegador.innerHTML = estado.deck.map((_, i) => {
      const respondida = estado.respostas[i] !== null;
      const atual = i === estado.atual;
      return (
        '<button type="button" class="nav-item' + (respondida ? " respondida" : "") + (atual ? " atual" : "") + '"' +
          ' data-indice="' + i + '"' +
          ' aria-label="Pergunta ' + (i + 1) + ", " + (respondida ? "respondida" : "em branco") + '"' +
          (atual ? ' aria-current="true"' : "") + '>' +
          (i + 1) +
        '</button>'
      );
    }).join("");

    el.navegador.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => irPara(Number(btn.dataset.indice)));
    });

    const atualBtn = el.navegador.querySelector(".nav-item.atual");
    if (atualBtn) {
      const topo = atualBtn.offsetTop;
      const fundo = topo + atualBtn.offsetHeight;
      if (topo < el.navegador.scrollTop) {
        el.navegador.scrollTop = Math.max(0, topo - 8);
      } else if (fundo > el.navegador.scrollTop + el.navegador.clientHeight) {
        el.navegador.scrollTop = fundo - el.navegador.clientHeight + 8;
      }
    }
  }

  function atualizarNavItem(i) {
    const btn = el.navegador.querySelector('.nav-item[data-indice="' + i + '"]');
    if (!btn) return;
    const respondida = estado.respostas[i] !== null;
    btn.classList.toggle("respondida", respondida);
    btn.setAttribute("aria-label", "Pergunta " + (i + 1) + ", " + (respondida ? "respondida" : "em branco"));
  }

  function atualizarStatus() {
    const total = estado.deck.length;
    const respondidas = estado.respostas.filter((r) => r !== null).length;
    const brancos = total - respondidas;

    el.statusQuiz.textContent =
      "Pergunta " + (estado.atual + 1) + " de " + total + " · " +
      respondidas + (respondidas === 1 ? " respondida" : " respondidas");
    el.statusLateral.textContent =
      respondidas + (respondidas === 1 ? " respondida" : " respondidas") + " · " +
      brancos + " em branco";

    const progresso = total ? Math.round(((estado.atual + 1) / total) * 100) : 0;
    el.progressoBarra.style.width = progresso + "%";
  }

  function irPara(indice) {
    if (!Number.isInteger(indice) || indice < 0) return;
    if (indice >= estado.deck.length) {
      if (indice === estado.deck.length) {
        adicionarCiclo();
      } else {
        return;
      }
    }
    if (indice >= estado.deck.length) return;
    estado.atual = indice;
    renderPergunta();
  }

  function proximaPergunta() {
    if (estado.atual === estado.deck.length - 1) {
      adicionarCiclo();
    }
    estado.atual += 1;
    renderPergunta();
  }

  function perguntaAnterior() {
    if (estado.atual === 0) return;
    estado.atual -= 1;
    renderPergunta();
  }

  /* ------------------------------ resultado final ------------------------------ */

  function contarResultado() {
    const total = estado.deck.length;
    let acertos = 0;
    let erros = 0;
    let brancos = 0;
    estado.deck.forEach((q, i) => {
      const r = estado.respostas[i];
      if (r === null || r === undefined) brancos += 1;
      else if (r === q.resposta) acertos += 1;
      else erros += 1;
    });
    const pct = total ? Math.round((acertos / total) * 100) : 0;
    return { total, acertos, erros, brancos, pct };
  }

  function fraseResultado(r) {
    if (r.total === 0) return "Nenhuma pergunta respondeu. Refaça o quiz quando quiser.";
    if (r.brancos === r.total) return "Você não respondeu nenhuma pergunta desta vez. Refaça o quiz quando quiser.";
    if (r.pct >= 90) return "Excelente! Seu conhecimento está firme para servir com fidelidade.";
    if (r.pct >= 75) return "Muito bom! Revise os pontos errados e você estará ainda mais preparado.";
    if (r.pct >= 50) return "Bom caminho! A revisão abaixo mostra onde aprofundar o estudo.";
    return "Continue estudando: releia as notas de formação e tente novamente.";
  }

  function atualizarFiltros(r) {
    const contagens = {
      todas: r.total,
      erradas: r.erros,
      brancos: r.brancos,
      acertos: r.acertos
    };
    el.filtros.querySelectorAll(".filtro").forEach((btn) => {
      const filtro = btn.dataset.filtro;
      const contagem = btn.querySelector(".contagem");
      if (contagem) contagem.textContent = contagens[filtro] !== undefined ? contagens[filtro] : 0;
      const ativo = filtro === estado.filtro;
      btn.classList.toggle("ativo", ativo);
      btn.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
  }

  function renderRevisao() {
    const itens = [];
    estado.deck.forEach((q, i) => {
      const r = estado.respostas[i];
      const tipo = r === null || r === undefined ? "branco" : r === q.resposta ? "acerto" : "erro";
      if (estado.filtro === "erradas" && tipo !== "erro") return;
      if (estado.filtro === "brancos" && tipo !== "branco") return;
      if (estado.filtro === "acertos" && tipo !== "acerto") return;
      itens.push({ q, i, r, tipo });
    });

    el.revisaoVazia.hidden = itens.length > 0;

    el.listaRevisao.innerHTML = itens.map(({ q, i, r, tipo }) => {
      const rotulo = tipo === "acerto" ? "Você acertou" : tipo === "erro" ? "Você errou" : "Em branco";
      const opcoesHtml = q.opcoes.map((texto, idx) => {
        const correta = idx === q.resposta;
        const escolhida = idx === r;
        let classes = "revisao-opcao";
        if (correta) classes += " correta";
        if (escolhida && !correta) classes += " errada-escolhida";

        let marca = "";
        if (escolhida && correta) {
          marca = '<span class="marca-opcao marca-correta">Sua resposta · correta</span>';
        } else if (correta) {
          marca = '<span class="marca-opcao marca-correta">Resposta correta</span>';
        } else if (escolhida) {
          marca = '<span class="marca-opcao marca-errada">Sua resposta</span>';
        }

        return (
          '<li class="' + classes + '">' +
            '<span class="opcao-letra" aria-hidden="true">' + LETRAS[idx] + '</span>' +
            '<span class="revisao-opcao-conteudo">' +
              '<span class="revisao-opcao-texto">' + esc(texto) + '</span>' +
              marca +
            '</span>' +
          '</li>'
        );
      }).join("");

      const avisoBranco = tipo === "branco"
        ? '<p class="revisao-aviso">Você deixou esta pergunta em branco.</p>'
        : "";

      return (
        '<article class="revisao-item ' + tipo + '" aria-label="Pergunta ' + (i + 1) + ', ' + rotulo + '">' +
          '<header class="revisao-topo">' +
            '<span class="revisao-num">Pergunta ' + (i + 1) + '</span>' +
            '<span class="chip chip-mod" data-mod="' + esc(q.modulo) + '">' + esc(rotuloModulo(q.modulo)) + '</span>' +
            '<span class="chip chip-suave">' + esc(q.tema) + '</span>' +
            (q.essencial ? '<span class="chip chip-essencial">&#9733; Essencial</span>' : "") +
            '<span class="status-badge status-' + tipo + '">' + rotulo + '</span>' +
          '</header>' +
          '<h4 class="revisao-pergunta">' + esc(q.pergunta) + '</h4>' +
          '<ol class="revisao-opcoes">' + opcoesHtml + '</ol>' +
          avisoBranco +
          '<div class="revisao-explicacao">' +
            '<p><strong>Por quê?</strong> ' + esc(q.explicacao) + '</p>' +
            '<p class="revisao-ref"><strong>Refer&ecirc;ncia:</strong> ' + esc(q.referencia) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function mostrarResultado() {
    if (!estado.trilha) return;
    // Considera apenas as perguntas que chegaram a ser apresentadas.
    const apresentadas = totalApresentadas();
    estado.deck.length = apresentadas;
    estado.respostas.length = apresentadas;
    const r = contarResultado();
    estado.filtro = "todas";

    el.resultadoTrilha.textContent = "Trilha: " + estado.trilha.nome;
    el.resultadoFrase.textContent = fraseResultado(r);
    el.resAcertos.textContent = r.acertos;
    el.resErros.textContent = r.erros;
    el.resBrancos.textContent = r.brancos;
    el.resAproveitamento.textContent = r.pct + "%";
    el.resTotal.textContent = r.acertos + " de " + r.total + " perguntas";

    atualizarFiltros(r);
    renderRevisao();
    trocarTela("resultado");

    if (el.listaRevisao) el.listaRevisao.scrollTop = 0;
    const titulo = $("titulo-resultado");
    if (titulo) titulo.focus({ preventScroll: true });
  }

  /* ------------------------------ modal de confirmação ------------------------------ */

  let modalAberto = false;
  let modalAcao = null;
  let focoAntesModal = null;

  function abrirModal(opcoes) {
    focoAntesModal = document.activeElement;
    el.modalTitulo.textContent = opcoes.titulo;
    el.modalTexto.textContent = opcoes.texto;
    el.modalConfirmar.textContent = opcoes.rotuloConfirmar || "Confirmar";
    el.modalCancelar.textContent = opcoes.rotuloCancelar || "Cancelar";
    el.modalConfirmar.classList.toggle("botao-perigo", !!opcoes.perigo);
    modalAcao = typeof opcoes.aoConfirmar === "function" ? opcoes.aoConfirmar : null;
    el.modal.hidden = false;
    modalAberto = true;
    document.body.classList.add("modal-aberto");
    el.modalCancelar.focus();
  }

  function fecharModal() {
    if (!modalAberto) return;
    el.modal.hidden = true;
    modalAberto = false;
    modalAcao = null;
    document.body.classList.remove("modal-aberto");
    if (focoAntesModal && typeof focoAntesModal.focus === "function") {
      focoAntesModal.focus({ preventScroll: true });
    }
  }

  /* ------------------------------ eventos ------------------------------ */

  function pedirFinalizacao() {
    const total = totalApresentadas();
    const brancos = estado.respostas.slice(0, total).filter((r) => r === null).length;
    const respondidas = total - brancos;
    let texto;
    if (total === 0 || respondidas === 0) {
      texto = "Você ainda não respondeu nenhuma das " + total + " perguntas. Deseja finalizar mesmo assim? O resultado e o gabarito serão exibidos.";
    } else if (brancos > 0) {
      texto = "Você respondeu " + respondidas + " de " + total + " perguntas e deixou " + brancos + " em branco. Ao finalizar, o resultado e o gabarito serão exibidos.";
    } else {
      texto = "Você respondeu todas as " + total + " perguntas. Ao finalizar, o resultado e o gabarito serão exibidos.";
    }
    abrirModal({
      titulo: "Finalizar e corrigir o quiz?",
      texto: texto,
      rotuloConfirmar: "Finalizar e ver resultado",
      rotuloCancelar: "Continuar respondendo",
      aoConfirmar: mostrarResultado
    });
  }

  function pedirSaida() {
    abrirModal({
      titulo: "Sair do quiz?",
      texto: "As respostas desta sessão serão descartadas e você voltará à tela inicial.",
      rotuloConfirmar: "Sair do quiz",
      rotuloCancelar: "Continuar respondendo",
      perigo: true,
      aoConfirmar: voltarInicio
    });
  }

  function aoTeclar(e) {
    if (modalAberto) {
      if (e.key === "Escape") {
        e.preventDefault();
        fecharModal();
        return;
      }
      if (e.key === "Tab") {
        const focaveis = [el.modalCancelar, el.modalConfirmar];
        const pos = focaveis.indexOf(document.activeElement);
        if (e.shiftKey) {
          if (pos <= 0) {
            e.preventDefault();
            focaveis[focaveis.length - 1].focus();
          }
        } else if (pos === -1 || pos === focaveis.length - 1) {
          e.preventDefault();
          focaveis[0].focus();
        }
      }
      return;
    }

    if (estado.tela !== "quiz") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const alvo = e.target;
    const tag = alvo && alvo.tagName ? alvo.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (alvo && alvo.isContentEditable)) return;

    const tecla = e.key ? e.key.toLowerCase() : "";
    let indice = -1;
    if (tecla >= "1" && tecla <= "4") {
      indice = Number(tecla) - 1;
    } else if (tecla.length === 1 && "abcd".indexOf(tecla) !== -1) {
      indice = "abcd".indexOf(tecla);
    }

    if (indice >= 0) {
      const q = estado.deck[estado.atual];
      if (q && indice < q.opcoes.length) {
        e.preventDefault();
        selecionar(indice);
      }
      return;
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      proximaPergunta();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      perguntaAnterior();
    }
  }

  function ligarEventos() {
    el.formInicio.addEventListener("submit", (e) => {
      e.preventDefault();
      const marcado = el.formInicio.querySelector('input[name="trilha"]:checked');
      const id = marcado ? marcado.value : estado.trilhaSelecionadaId;
      const trilha = TRILHAS.find((t) => t.id === id) || TRILHAS[0];
      estado.trilhaSelecionadaId = trilha.id;
      iniciarQuiz(trilha);
    });

    el.checkEmbaralhar.addEventListener("change", () => {
      estado.embaralhar = el.checkEmbaralhar.checked;
    });

    el.btnAnterior.addEventListener("click", perguntaAnterior);
    el.btnProxima.addEventListener("click", proximaPergunta);
    el.btnFinalizar.addEventListener("click", pedirFinalizacao);
    el.btnSair.addEventListener("click", pedirSaida);

    el.btnRefazer.addEventListener("click", () => {
      iniciarQuiz(estado.trilha);
    });

    el.btnOutra.addEventListener("click", voltarInicio);

    el.filtros.addEventListener("click", (e) => {
      const btn = e.target.closest(".filtro");
      if (!btn || !estado.trilha) return;
      estado.filtro = btn.dataset.filtro || "todas";
      atualizarFiltros(contarResultado());
      renderRevisao();
    });

    el.modalCancelar.addEventListener("click", fecharModal);
    el.modalConfirmar.addEventListener("click", () => {
      const acao = modalAcao;
      fecharModal();
      if (acao) acao();
    });
    el.modal.addEventListener("click", (e) => {
      if (e.target === el.modal) fecharModal();
    });

    document.addEventListener("keydown", aoTeclar);
  }

  function init() {
    if (!TRILHAS.length || !BANCO.length) {
      const inicio = $("tela-inicio");
      if (inicio) {
        inicio.innerHTML = '<p class="revisao-vazia">Não foi possível carregar o banco de perguntas. Verifique se o arquivo <code>perguntas.js</code> está ao lado de <code>index.html</code>.</p>';
      }
      return;
    }
    estado.embaralhar = el.checkEmbaralhar ? el.checkEmbaralhar.checked : true;
    renderTrilhas();
    ligarEventos();
  }

  init();
})();
