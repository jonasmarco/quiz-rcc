/* ==========================================================================
   Quiz RCC — Teste de Temperamento
   Ferramenta de autoconhecimento com 10 perguntas e 4 temperamentos.
   ========================================================================== */

(function () {
  "use strict";

  var TEMPERAMENTOS = {
    C: {
      nome: "Colérico",
      dons: "Iniciativa, coragem, determinação e capacidade de liderar.",
      desafios: "Impaciência, rigidez e tendência a querer controlar tudo.",
      descricao: "O colérico é determinado, direto e voltado para a ação. Costuma assumir a frente, decidir com firmeza e persistir diante das dificuldades. Seu caminho de crescimento passa por cultivar a paciência, escutar antes de agir e colocar a força a serviço do bem comum."
    },
    S: {
      nome: "Sanguíneo",
      dons: "Alegria, comunicação, acolhida e facilidade para criar vínculos.",
      desafios: "Impulsividade, dispersão e dificuldade de constância.",
      descricao: "O sanguíneo é alegre, comunicativo e sociável. Vive o momento presente com entusiasmo, contagia as pessoas e faz amizade com facilidade. Seu caminho de crescimento passa por cultivar a constância, a profundidade e a fidelidade aos compromissos assumidos."
    },
    M: {
      nome: "Melancólico",
      dons: "Sensibilidade, profundidade, criatividade e forte senso ético.",
      desafios: "Introspecção excessiva, perfeccionismo e insegurança.",
      descricao: "O melancólico é sensível, profundo e idealista. Percebe detalhes, valoriza a beleza e tem forte senso de justiça e de verdade. Seu caminho de crescimento passa por acolher a própria fragilidade, vencer a autocrítica excessiva e confiar mais na graça de Deus."
    },
    F: {
      nome: "Fleumático",
      dons: "Serenidade, paciência, escuta e capacidade de pacificar conflitos.",
      desafios: "Indecisão, passividade e tendência a evitar desafios.",
      descricao: "O fleumático é calmo, paciente e observador. Busca estabilidade, evita conflitos e acolhe os outros com serenidade. Seu caminho de crescimento passa por sair da passividade, assumir responsabilidades e agir com decisão quando for necessário."
    }
  };

  var PERGUNTAS = [
    {
      pergunta: "Diante de uma urgência, qual é a sua reação mais espontânea?",
      opcoes: [
        { texto: "Parto para a ação e tomo a frente rapidamente.", t: "C" },
        { texto: "Sinto uma emoção forte, mas que logo se renova.", t: "S" },
        { texto: "Paro para refletir com profundidade antes de agir.", t: "M" },
        { texto: "Mantenho a calma e procuro não me precipitar.", t: "F" }
      ]
    },
    {
      pergunta: "Como você costuma reagir quando comete um erro em público?",
      opcoes: [
        { texto: "Assumo, corrijo depressa e sigo adiante.", t: "C" },
        { texto: "Levo com leveza e até brinco com a situação.", t: "S" },
        { texto: "Fico remoendo o episódio por bastante tempo.", t: "M" },
        { texto: "Aceito com tranquilidade e evito dramatizar.", t: "F" }
      ]
    },
    {
      pergunta: "Em uma roda de amigos ou em um grupo novo, você normalmente...",
      opcoes: [
        { texto: "Assume a liderança e organiza o rumo das coisas.", t: "C" },
        { texto: "Conversa com todos, anima o ambiente e faz amizade fácil.", t: "S" },
        { texto: "Observa mais, fica introspectivo e escolhe poucos para se abrir.", t: "M" },
        { texto: "Participa quando é chamado, sem precisar ser o centro.", t: "F" }
      ]
    },
    {
      pergunta: "Ao iniciar um projeto novo, sua tendência é...",
      opcoes: [
        { texto: "Definir metas e começar a agir logo.", t: "C" },
        { texto: "Empolgar-se com a ideia e partir com entusiasmo.", t: "S" },
        { texto: "Estudar com calma, planejar e prever detalhes.", t: "M" },
        { texto: "Avaliar se realmente vale a pena antes de se envolver.", t: "F" }
      ]
    },
    {
      pergunta: "Quando recebe uma crítica, como você lida?",
      opcoes: [
        { texto: "Responde com firmeza e defende seu ponto de vista.", t: "C" },
        { texto: "Encaro com leveza: rio ou sigo em frente sem guardar.", t: "S" },
        { texto: "Fico ferido e demoro a digerir a crítica.", t: "M" },
        { texto: "Evito a discussão e prefiro manter a paz.", t: "F" }
      ]
    },
    {
      pergunta: "Qual frase mais se parece com você?",
      opcoes: [
        { texto: "“Vamos resolver isso agora.”", t: "C" },
        { texto: "“Vai dar tudo certo!”", t: "S" },
        { texto: "“Preciso pensar mais um pouco.”", t: "M" },
        { texto: "“Tudo bem, tanto faz para mim.”", t: "F" }
      ]
    },
    {
      pergunta: "Como você reage a mudanças na rotina?",
      opcoes: [
        { texto: "Encaro como desafio estimulante e me adapto rápido.", t: "C" },
        { texto: "Fico empolgado com as novidades que surgem.", t: "S" },
        { texto: "Preciso de um tempo maior para me ajustar.", t: "M" },
        { texto: "Prefiro evitar mudanças e manter o que já funciona.", t: "F" }
      ]
    },
    {
      pergunta: "Diante do sofrimento de alguém próximo, você...",
      opcoes: [
        { texto: "Age rapidamente para resolver o problema.", t: "C" },
        { texto: "Conforta, conversa e anima a pessoa.", t: "S" },
        { texto: "Compadece-se profundamente e sofre junto.", t: "M" },
        { texto: "Escuta com serenidade, mas evita se envolver demais.", t: "F" }
      ]
    },
    {
      pergunta: "Para tomar decisões difíceis, você...",
      opcoes: [
        { texto: "Decide com clareza e objetividade, olhando para a meta.", t: "C" },
        { texto: "Confia na intuição e no impulso do momento.", t: "S" },
        { texto: "Analisa longamente, ponderando cada detalhe.", t: "M" },
        { texto: "Sente dificuldade e tende a adiar a escolha.", t: "F" }
      ]
    },
    {
      pergunta: "Como você descreveria sua energia no dia a dia?",
      opcoes: [
        { texto: "Intensa e constante, voltada para realizar.", t: "C" },
        { texto: "Oscilante, mas sempre animada e contagiosa.", t: "S" },
        { texto: "Mais baixa e voltada para o mundo interior.", t: "M" },
        { texto: "Estável e tranquila, sem grandes altos e baixos.", t: "F" }
      ]
    }
  ];

  var LETRAS = ["A", "B", "C", "D"];
  var TOTAL = PERGUNTAS.length;
  var ORDEM = ["C", "S", "M", "F"];
  var CHAVE_SALVA = "quiz-rcc:temperamento:v1";

  var elInicio = document.getElementById("tt-inicio");
  var elQuiz = document.getElementById("tt-quiz");
  var elResultado = document.getElementById("tt-resultado");
  var btnComecar = document.getElementById("tt-comecar");
  var btnAnterior = document.getElementById("tt-anterior");
  var btnProxima = document.getElementById("tt-proxima");
  var btnRefazer = document.getElementById("tt-refazer");
  var btnApagar = document.getElementById("tt-apagar");
  var elForm = document.getElementById("tt-form");
  var elPergunta = document.getElementById("tt-pergunta");
  var elOpcoes = document.getElementById("tt-opcoes");
  var elDica = document.getElementById("tt-dica");
  var elContador = document.getElementById("tt-contador");
  var elPorcentagem = document.getElementById("tt-porcentagem");
  var elBarra = document.getElementById("tt-progresso-barra");
  var elResultadoTitulo = document.getElementById("tt-resultado-titulo");
  var elResultadoNota = document.getElementById("tt-resultado-nota");
  var elResultadoData = document.getElementById("tt-resultado-data");
  var elResultadoDesc = document.getElementById("tt-resultado-desc");
  var elPlacar = document.getElementById("tt-placar");
  var elStatus = document.getElementById("tt-status");

  if (!elQuiz || !elInicio || !elResultado) return;

  var estado = {
    atual: 0,
    respostas: new Array(TOTAL).fill(null),
    ordens: []
  };

  function embaralhar(lista) {
    var copia = lista.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function montarOrdens() {
    estado.ordens = PERGUNTAS.map(function (p) {
      // Mantém a ordem original com frequência e varia nas demais para evitar posição fixa.
      return Math.random() < 0.35 ? p.opcoes.slice() : embaralhar(p.opcoes);
    });
  }

  function anunciar(texto) {
    if (!elStatus) return;
    elStatus.textContent = "";
    window.setTimeout(function () { elStatus.textContent = texto; }, 40);
  }

  function mostrarTela(secao) {
    [elInicio, elQuiz, elResultado].forEach(function (el) {
      el.hidden = el !== secao;
    });
    window.scrollTo(0, 0);
  }

  function atualizarProgresso() {
    var n = estado.atual + 1;
    var pct = Math.round((n / TOTAL) * 100);
    elContador.textContent = "Pergunta " + n + " de " + TOTAL;
    elPorcentagem.textContent = pct + "%";
    elBarra.style.width = pct + "%";
  }

  function renderizarPergunta() {
    var q = PERGUNTAS[estado.atual];
    var opcoes = estado.ordens[estado.atual] || q.opcoes;
    var escolhida = estado.respostas[estado.atual];

    elPergunta.textContent = q.pergunta;
    elDica.hidden = true;
    elOpcoes.innerHTML = opcoes.map(function (op, i) {
      var checked = escolhida === op.t;
      return (
        '<label class="tt-opcao">' +
          '<input type="radio" name="tt-opcao" value="' + op.t + '"' + (checked ? " checked" : "") + '>' +
          '<span class="tt-opcao-letra" aria-hidden="true">' + LETRAS[i] + '</span>' +
          '<span class="tt-opcao-texto">' + op.texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + '</span>' +
        '</label>'
      );
    }).join("");

    elOpcoes.querySelectorAll('input[type="radio"]').forEach(function (input) {
      input.addEventListener("change", function () {
        estado.respostas[estado.atual] = input.value;
        elDica.hidden = true;
      });
    });

    btnAnterior.disabled = estado.atual === 0;
    btnProxima.textContent = estado.atual === TOTAL - 1 ? "Ver resultado" : "Próxima →";
    atualizarProgresso();
    if (typeof elPergunta.focus === "function") elPergunta.focus({ preventScroll: true });
    anunciar("Pergunta " + (estado.atual + 1) + " de " + TOTAL + ": " + q.pergunta);
  }

  function avancar() {
    if (estado.respostas[estado.atual] === null) {
      elDica.hidden = false;
      var primeiro = elOpcoes.querySelector('input[type="radio"]');
      if (primeiro) primeiro.focus();
      return;
    }
    if (estado.atual === TOTAL - 1) {
      var pontos = calcularPontos();
      var quando = salvarResultado(pontos);
      mostrarResultado(pontos, quando);
      return;
    }
    estado.atual += 1;
    renderizarPergunta();
  }

  function voltar() {
    if (estado.atual === 0) return;
    estado.atual -= 1;
    renderizarPergunta();
  }

  function calcularPontos() {
    var pontos = { C: 0, S: 0, M: 0, F: 0 };
    estado.respostas.forEach(function (t) {
      if (t && Object.prototype.hasOwnProperty.call(pontos, t)) pontos[t] += 1;
    });
    return pontos;
  }

  function interpretarPontos(pontos) {
    var p = {
      C: Math.max(0, Number(pontos && pontos.C) || 0),
      S: Math.max(0, Number(pontos && pontos.S) || 0),
      M: Math.max(0, Number(pontos && pontos.M) || 0),
      F: Math.max(0, Number(pontos && pontos.F) || 0)
    };
    var max = Math.max(p.C, p.S, p.M, p.F);
    var vencedores = ORDEM.filter(function (k) { return p[k] === max; });
    return { pontos: p, max: max, vencedores: vencedores };
  }

  function formatarData(ms) {
    var d = new Date(Number(ms));
    if (isNaN(d.getTime())) return "";
    try {
      return d.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (err) {
      return d.toLocaleString("pt-BR");
    }
  }

  function salvarResultado(pontos) {
    var agora = Date.now();
    try {
      window.localStorage.setItem(CHAVE_SALVA, JSON.stringify({
        versao: 1,
        data: agora,
        pontos: pontos
      }));
    } catch (err) {
      /* armazenamento indisponível: resultado vale só nesta sessão */
    }
    return agora;
  }

  function carregarResultadoSalvo() {
    var bruto = null;
    try {
      bruto = window.localStorage.getItem(CHAVE_SALVA);
    } catch (err) {
      return null;
    }
    if (!bruto) return null;
    var salvo = null;
    try {
      salvo = JSON.parse(bruto);
    } catch (err) {
      return null;
    }
    if (!salvo || typeof salvo !== "object" || salvo.versao !== 1 || !salvo.pontos) return null;
    var p = salvo.pontos;
    var validos = ["C", "S", "M", "F"].every(function (k) {
      return Number.isInteger(p[k]) && p[k] >= 0 && p[k] <= TOTAL;
    });
    if (!validos) return null;
    var soma = p.C + p.S + p.M + p.F;
    if (soma !== TOTAL) return null;
    return { pontos: { C: p.C, S: p.S, M: p.M, F: p.F }, data: Number(salvo.data) || null };
  }

  function apagarResultadoSalvo() {
    try {
      window.localStorage.removeItem(CHAVE_SALVA);
    } catch (err) {
      /* ignora */
    }
  }

  function mostrarResultado(pontos, data) {
    var r = interpretarPontos(pontos);
    var v = r.vencedores;
    var nomes = v.map(function (k) { return TEMPERAMENTOS[k].nome; });
    var titulo;

    if (v.length === 4) {
      titulo = "Equilíbrio entre os quatro temperamentos";
    } else {
      titulo = nomes.join(" & ");
    }

    elResultadoTitulo.textContent = titulo;
    if (v.length > 1 && v.length < 4) {
      elResultadoNota.textContent = "Seu resultado combina características de " + nomes.join(" e ") + " — todos temos uma mistura de temperamentos, com um ou mais predominantes.";
    } else if (v.length === 4) {
      elResultadoNota.textContent = "Suas respostas ficaram igualmente distribuídas entre os quatro temperamentos.";
    } else {
      elResultadoNota.textContent = "Seu temperamento predominante neste teste foi " + nomes[0] + ".";
    }

    if (elResultadoData) {
      var dataFormatada = data ? formatarData(data) : "";
      elResultadoData.textContent = dataFormatada
        ? "Resultado salvo neste navegador em " + dataFormatada + "."
        : "Resultado salvo neste navegador.";
    }

    elResultadoDesc.innerHTML = v.map(function (k) {
      var t = TEMPERAMENTOS[k];
      return (
        '<div class="tt-resultado-bloco">' +
          '<h3>' + t.nome + '</h3>' +
          '<p>' + t.descricao + '</p>' +
          '<p><strong>Dons a cultivar:</strong> ' + t.dons + '</p>' +
          '<p><strong>Desafios a trabalhar:</strong> ' + t.desafios + '</p>' +
        '</div>'
      );
    }).join("");

    var ordenados = ORDEM.slice().sort(function (a, b) { return r.pontos[b] - r.pontos[a]; });
    elPlacar.innerHTML = ordenados.map(function (k) {
      var t = TEMPERAMENTOS[k];
      var pct = Math.round((r.pontos[k] / TOTAL) * 100);
      var destaque = r.pontos[k] === r.max ? " destaque" : "";
      return (
        '<div class="tt-linha' + destaque + '">' +
          '<span class="tt-linha-nome"><span class="tt-linha-sigla" aria-hidden="true">' + k + '</span>' + t.nome + '</span>' +
          '<span class="tt-linha-barra" role="img" aria-label="' + t.nome + ': ' + pct + '%"><span data-pct="' + pct + '"></span></span>' +
          '<span class="tt-linha-valor">' + r.pontos[k] + '/' + TOTAL + ' · ' + pct + '%</span>' +
        '</div>'
      );
    }).join("");

    mostrarTela(elResultado);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        elPlacar.querySelectorAll("[data-pct]").forEach(function (barra) {
          barra.style.width = barra.dataset.pct + "%";
        });
      });
    });
    if (typeof elResultadoTitulo.focus === "function") elResultadoTitulo.focus({ preventScroll: true });
    anunciar("Resultado do teste: " + titulo + ".");
  }

  function iniciarTeste() {
    estado.atual = 0;
    estado.respostas = new Array(TOTAL).fill(null);
    montarOrdens();
    mostrarTela(elQuiz);
    renderizarPergunta();
  }

  btnComecar.addEventListener("click", iniciarTeste);
  btnRefazer.addEventListener("click", iniciarTeste);
  btnAnterior.addEventListener("click", voltar);
  btnProxima.addEventListener("click", avancar);

  if (btnApagar) {
    btnApagar.addEventListener("click", function () {
      if (typeof window.confirm === "function" && !window.confirm("Apagar o resultado salvo deste teste neste navegador?")) {
        return;
      }
      apagarResultadoSalvo();
      estado.atual = 0;
      estado.respostas = new Array(TOTAL).fill(null);
      mostrarTela(elInicio);
      anunciar("Resultado salvo apagado.");
      if (typeof btnComecar.focus === "function") btnComecar.focus({ preventScroll: true });
    });
  }

  elForm.addEventListener("submit", function (e) {
    e.preventDefault();
    avancar();
  });

  // Resultado salvo anteriormente neste navegador
  var resultadoSalvo = carregarResultadoSalvo();
  if (resultadoSalvo) {
    mostrarResultado(resultadoSalvo.pontos, resultadoSalvo.data);
  } else {
    mostrarTela(elInicio);
  }

  // Atalhos 1–4 para escolher alternativa quando o foco não está em outro controle
  document.addEventListener("keydown", function (e) {
    if (elQuiz.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var alvo = e.target;
    var tag = alvo && alvo.tagName ? alvo.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key >= "1" && e.key <= "4") {
      var idx = Number(e.key) - 1;
      var inputs = elOpcoes.querySelectorAll('input[type="radio"]');
      if (inputs[idx]) {
        inputs[idx].checked = true;
        inputs[idx].dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  });
})();
