/* ==========================================================================
   Quiz RCC — Formação para Servos
   Lógica da aplicação: trilhas, baralho de perguntas, correção final,
   caderno de erros, histórico, retomada de sessão e modo apresentação.
   ========================================================================== */

(function () {
  "use strict";

  const LETRAS = ["A", "B", "C", "D"];
  const BANCO = Array.isArray(window.BANCO_PERGUNTAS) ? window.BANCO_PERGUNTAS : [];
  const TRILHAS = Array.isArray(window.TRILHAS) ? window.TRILHAS : [];
  const MODULOS = window.MODULOS || {};
  const IDS_BANCO = new Set(BANCO.map((q) => q.id));

  const CHAVE_DADOS = "quiz-rcc:dados:v1";
  const MAX_HISTORICO = 30;

  const NOTA_POR_MODULO = {
    identidade: "apostilas/01-identidade-rcc.html",
    jesus: "apostilas/02-jesus-senhor-e-mestre.html",
    grupo: "apostilas/03-grupo-de-oracao.html",
    oracao: "apostilas/04-vida-de-oracao.html",
    carismas: "apostilas/05-carismas.html",
    igreja: "apostilas/06-igreja.html",
    fh1: "apostilas/07-formacao-humana-1.html",
    fh2: "apostilas/08-formacao-humana-2.html",
    retiros: "apostilas/09-encontros-formacao-humana.html",
    processo: "apostilas/10-processo-formativo.html",
    ff3: "apostilas/11-sagrado-magisterio.html",
    missa: "apostilas/12-santa-missa.html",
    magnifica: "apostilas/13-magnifica-humanitas.html"
  };

  const ANCORA_POR_TEMA = {
    "identidade": {
      "Ofensiva Nacional": "1-ofensiva-nacional",
      "Espiritualidade da RCC": "2-espiritualidade-da-rcc",
      "Batismo no Espírito Santo": "3-batismo-no-espirito-santo-efusao-do-espirito",
      "Novo Pentecostes": "4-rcc-como-um-novo-pentecostes",
      "Eclesialidade": "5-contexto-eclesial-criterios-de-eclesialidade-christifideles-laici-30"
    },
    "jesus": {
      "Senhorio de Jesus": "1-o-senhorio-de-jesus",
      "Ressurreição e Julgamento": "1-o-senhorio-de-jesus",
      "Encarnação": "1-o-senhorio-de-jesus",
      "Ressurreição e Ascensão": "1-o-senhorio-de-jesus",
      "Redenção": "1-o-senhorio-de-jesus",
      "Paixão de Jesus": "1-o-senhorio-de-jesus",
      "Jesus, o Mestre": "2-jesus-o-mestre",
      "Intimidade com Jesus": "3-a-intimidade-com-jesus",
      "Pecado e Perdão": "3-a-intimidade-com-jesus",
      "Auxílio do Espírito Santo": "4-o-necessario-auxilio-do-espirito-santo",
      "Ação do Espírito Santo": "4-o-necessario-auxilio-do-espirito-santo",
      "Vida no Espírito": "5-vida-no-espirito"
    },
    "grupo": {
      "Identidade do Grupo de Oração": "o-que-e-o-grupo-de-oracao",
      "Estruturas do Grupo de Oração": "tres-momentos-estruturas-necessarias",
      "Núcleo de Serviço": "tres-momentos-estruturas-necessarias",
      "Reunião de Oração": "a-reuniao-de-oracao",
      "Preparação da Reunião": "a-reuniao-de-oracao",
      "Elementos da Reunião": "a-reuniao-de-oracao",
      "Serviços na Reunião": "a-reuniao-de-oracao",
      "Condução da Reunião": "o-coordenador-o-nucleo-e-o-servo",
      "Grupo de Perseverança": "grupo-de-perseveranca",
      "Igreja em Saída": "igreja-em-saida"
    },
    "oracao": {
      "O que é oração": "1-a-oracao-na-vida-crista",
      "Oração como dom e comunhão": "1-a-oracao-na-vida-crista",
      "Formas de oração": "2-as-formas-de-oracao",
      "Formas diferentes de orar": "2-as-formas-de-oracao",
      "Oração de cura": "2-as-formas-de-oracao",
      "Caminho da oração": "3-o-caminho-da-oracao",
      "Vida de oração": "4-a-vida-de-oracao",
      "Proposta de vida de oração": "5-proposta-de-vida-de-oracao-ser-amigo-de-deus",
      "Práticas espirituais": "5-proposta-de-vida-de-oracao-ser-amigo-de-deus",
      "Rosário": "5-proposta-de-vida-de-oracao-ser-amigo-de-deus",
      "Oração do Senhor": "6-a-oracao-do-senhor"
    },
    "carismas": {
      "Carismas: conceito": "1-carismas-nocoes-gerais",
      "Dons infusos e efusos": "1-carismas-nocoes-gerais",
      "Sete dons do Espírito Santo": "1-carismas-nocoes-gerais",
      "Dons efusos": "1-carismas-nocoes-gerais",
      "Dom das línguas": "2-o-dom-das-linguas",
      "Profecia": "3-carisma-da-profecia",
      "Dom de profecia": "3-carisma-da-profecia",
      "Interpretação das línguas": "4-interpretacao-das-linguas",
      "Palavra de ciência": "5-palavra-de-ciencia",
      "Palavra de sabedoria": "6-palavra-de-sabedoria",
      "Discernimento dos espíritos": "7-discernimento-dos-espiritos",
      "Cura, fé e milagres": "8-cura-fe-e-milagres-dons-sinais",
      "Fé carismática": "8-cura-fe-e-milagres-dons-sinais",
      "Cura e oração de cura": "8-cura-fe-e-milagres-dons-sinais"
    },
    "igreja": {
      "Aspectos gerais da Igreja": "1-aspectos-gerais-da-igreja",
      "Marcas da Igreja": "1-aspectos-gerais-da-igreja",
      "Missão da Igreja": "1-aspectos-gerais-da-igreja",
      "Igreja no século XX": "2-visao-historica-da-igreja",
      "Igreja primitiva": "2-visao-historica-da-igreja",
      "Visão histórica da Igreja": "2-visao-historica-da-igreja",
      "Igreja no século XIX": "2-visao-historica-da-igreja",
      "Estrutura e organização": "3-estrutura-e-organizacao-da-igreja",
      "Economia sacramental": "4-a-economia-sacramental",
      "Leigo comprometido": "5-o-leigo-comprometido"
    },
    "fh1": {
      "Quem é o homem?": "1-vivencia-i-quem-e-o-homem",
      "Vocação à união com Deus": "2-a-vocacao-do-homem-a-uniao-com-deus",
      "O homem novo em Cristo": "3-o-homem-novo-em-cristo",
      "Iluminando a mente": "4-iluminando-a-mente"
    },
    "fh2": {
      "Vida Fraterna": "1-vida-fraterna",
      "Correção Fraterna": "1-vida-fraterna",
      "Afetividade na vida fraterna": "2-afetividade",
      "Afetividade": "2-afetividade",
      "Sexualidade": "3-sexualidade-e-teologia-do-corpo",
      "Teologia do Corpo": "3-sexualidade-e-teologia-do-corpo",
      "Ética e moral na vida fraterna": "4-etica-moral-e-liberdade",
      "Ética e Liberdade": "4-etica-moral-e-liberdade",
      "Ética e Moral": "4-etica-moral-e-liberdade",
      "Vida fraterna em sociedade": "5-atividade-humana-no-mundo",
      "Atividade Humana no Mundo": "5-atividade-humana-no-mundo",
      "Caridade na vida fraterna": "6-caridade-na-vida-fraterna",
      "Caridade na Vida Fraterna": "6-caridade-na-vida-fraterna",
      "Caridade e Missão": "6-caridade-na-vida-fraterna",
      "Oração de Renúncia": "7-oracao-de-renuncia"
    },
    "retiros": {
      "Encontro com Deus": "encontro-i-encontro-com-deus",
      "Encontro comigo mesmo": "encontro-ii-encontro-comigo-mesmo",
      "Autoimagem e autoestima": "encontro-ii-encontro-comigo-mesmo",
      "Encontro com os outros": "encontro-iii-encontro-com-os-outros",
      "Visão geral dos encontros": ""
    },
    "processo": {
      "Fundamento": "1-por-que-o-processo-existe",
      "Antes do Processo": "2-antes-do-processo-a-pesca-e-o-primeiro-convite",
      "Estrutura Geral": "3-as-tres-fases-do-caminho",
      "Fase Querigmática": "fase-querigmatica-anuncio-e-iniciacao",
      "Fase Catequética": "fase-catequetica-aprofundamento-e-perseveranca",
      "Fase Serviço": "fase-servico-missao-e-ministerio",
      "Grupo de Perseverança": "4-o-grupo-de-perseveranca",
      "Acompanhamento": "5-o-coordenador-e-o-acompanhamento"
    },
    "ff3": {
      "Revelação e Tradição": "1-a-revelacao-e-sua-transmissao",
      "Sagrado Magistério": "2-o-que-e-o-sagrado-magisterio",
      "Infalibilidade": "2-o-que-e-o-sagrado-magisterio",
      "Documentos do Magistério": "2-o-que-e-o-sagrado-magisterio",
      "Concílios": "3-concilios-ecumenicos",
      "Concílio Vaticano II": "4-o-concilio-vaticano-ii",
      "Documentos do Vaticano II": "4-o-concilio-vaticano-ii",
      "Paulo VI e João Paulo II": "5-os-papas-e-o-magisterio-recente",
      "João Paulo II": "5-os-papas-e-o-magisterio-recente",
      "Bento XVI e Francisco": "5-os-papas-e-o-magisterio-recente",
      "Leão XIV": "5-os-papas-e-o-magisterio-recente",
      "CELAM": "6-a-igreja-na-america-latina"
    },
    "missa": {
      "Sentido da Missa": "1-o-sentido-da-celebracao",
      "Ritos Iniciais": "3-ritos-iniciais",
      "Liturgia da Palavra": "4-liturgia-da-palavra",
      "Ano Litúrgico e Lecionário": "4-liturgia-da-palavra",
      "Liturgia Eucarística": "5-liturgia-eucaristica-e-oracao-eucaristica",
      "Oração Eucarística": "5-liturgia-eucaristica-e-oracao-eucaristica",
      "Presença Real": "6-presenca-real-e-milagres-eucaristicos",
      "Milagres Eucarísticos": "6-presenca-real-e-milagres-eucaristicos",
      "Ritos Finais": "7-rito-da-comunhao-e-ritos-finais",
      "Espaço Sagrado": "8-espaco-sagrado-e-acao-do-espirito"
    },
    "magnifica": {
      "Babel e Jerusalém": "1-um-tempo-de-coisas-novas",
      "Método da Igreja": "2-o-metodo-da-igreja",
      "Doutrina Social": "3-fundamentos-e-principios-da-doutrina-social",
      "Inteligência Artificial": "4-o-que-e-e-o-que-nao-e-a-inteligencia-artificial",
      "Riscos da IA": "4-o-que-e-e-o-que-nao-e-a-inteligencia-artificial",
      "Dignidade Humana": "5-salvaguardar-a-dignidade-responsabilidades-partilhadas",
      "Esperança Cristã": "6-esperanca-crista-e-civilizacao-do-amor"
    }
  };

  const TRILHA_ERROS = {
    id: "erros",
    tipo: "erros",
    sigla: "✎",
    nome: "Treinar meus erros",
    descricao: "Somente as perguntas que você errou e ainda não acertou depois."
  };

  const $ = (id) => document.getElementById(id);

  const el = {
    telas: {
      inicio: $("tela-inicio"),
      quiz: $("tela-quiz"),
      grupo: $("tela-grupo"),
      resultado: $("tela-resultado"),
      progresso: $("tela-progresso")
    },
    linkInicio: $("link-inicio"),
    btnProgresso: $("btn-progresso"),
    retomar: $("retomar"),
    retomarTexto: $("retomar-texto"),
    btnRetomar: $("btn-retomar"),
    btnDescartar: $("btn-descartar"),
    formInicio: $("form-inicio"),
    listaTrilhas: $("lista-trilhas"),
    checkEmbaralhar: $("checkbox-embaralhar"),
    checkRodadaUnica: $("checkbox-rodada-unica"),
    btnApresentar: $("btn-apresentar"),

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

    grupoBadgeTrilha: $("grupo-badge-trilha"),
    grupoStatus: $("grupo-status"),
    grupoTempoPreset: $("grupo-tempo-preset"),
    grupoTempo: $("grupo-tempo"),
    btnTempo: $("btn-tempo"),
    btnTempoReset: $("btn-tempo-reset"),
    btnGrupoSair: $("btn-grupo-sair"),
    grupoProgresso: $("grupo-progresso"),
    cartaoGrupo: $("cartao-grupo"),
    grupoChipModulo: $("grupo-chip-modulo"),
    grupoChipTema: $("grupo-chip-tema"),
    grupoChipEssencial: $("grupo-chip-essencial"),
    grupoNumero: $("grupo-numero"),
    grupoEnunciado: $("grupo-enunciado"),
    grupoOpcoes: $("grupo-opcoes"),
    grupoRevelacao: $("grupo-revelacao"),
    grupoRespostaTexto: $("grupo-resposta-texto"),
    grupoExplicacao: $("grupo-explicacao"),
    grupoReferencia: $("grupo-referencia"),
    grupoAnuncio: $("grupo-anuncio"),
    btnGrupoAnterior: $("btn-grupo-anterior"),
    btnGrupoRevelar: $("btn-grupo-revelar"),
    btnGrupoProxima: $("btn-grupo-proxima"),

    impressaoInfo: $("impressao-info"),
    resultadoTrilha: $("resultado-trilha"),
    resultadoFrase: $("resultado-frase"),
    resAcertos: $("res-acertos"),
    resErros: $("res-erros"),
    resBrancos: $("res-brancos"),
    resAproveitamento: $("res-aproveitamento"),
    resTotal: $("res-total"),
    btnRefazer: $("btn-refazer"),
    btnOutra: $("btn-outra"),
    btnImprimir: $("btn-imprimir"),
    btnCompartilhar: $("btn-compartilhar"),
    btnResultadoProgresso: $("btn-resultado-progresso"),
    blocoDesempenho: $("bloco-desempenho"),
    desempenhoLista: $("desempenho-lista"),
    filtros: $("filtros"),
    listaRevisao: $("lista-revisao"),
    revisaoVazia: $("revisao-vazia"),

    tituloProgresso: $("titulo-progresso"),
    btnProgressoVoltar: $("btn-progresso-voltar"),
    progressoResumo: $("progresso-resumo"),
    cadernoDesc: $("caderno-desc"),
    btnTreinarErros: $("btn-treinar-erros"),
    btnLimparCaderno: $("btn-limpar-caderno"),
    cadernoLista: $("caderno-lista"),
    cadernoVazio: $("caderno-vazio"),
    progressoModulos: $("progresso-modulos"),
    progressoModulosVazio: $("progresso-modulos-vazio"),
    historicoLista: $("historico-lista"),
    historicoVazio: $("historico-vazio"),
    btnApagarHistorico: $("btn-apagar-historico"),

    modal: $("modal"),
    modalTitulo: $("modal-titulo"),
    modalTexto: $("modal-texto"),
    modalCancelar: $("modal-cancelar"),
    modalConfirmar: $("modal-confirmar"),
    toast: $("toast")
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
    rodadaUnica: false,
    filtro: "todas",
    dados: null
  };

  const grupo = {
    trilha: null,
    deck: [],
    atual: 0,
    revelado: false
  };

  const timerGrupo = {
    total: 120,
    restante: 120,
    rodando: false,
    fimEm: 0,
    intervalo: null
  };

  let ultimoResultado = null;

  /* ------------------------------ utilidades ------------------------------ */

  function esc(valor) {
    return String(valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function num(valor) {
    return typeof valor === "number" && isFinite(valor) ? valor : 0;
  }

  function embaralharArray(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function ordemPadrao(n) {
    const ordem = [];
    for (let i = 0; i < n; i++) ordem.push(i);
    return ordem;
  }

  function ordemValida(ordem, n) {
    if (!Array.isArray(ordem) || ordem.length !== n) return false;
    const vistos = new Set();
    for (const valor of ordem) {
      if (!Number.isInteger(valor) || valor < 0 || valor >= n || vistos.has(valor)) return false;
      vistos.add(valor);
    }
    return true;
  }

  function perguntaPreparada(original, embaralharAlternativas, ordemFixa) {
    let ordem;
    if (ordemValida(ordemFixa, original.opcoes.length)) {
      ordem = ordemFixa.slice();
    } else if (embaralharAlternativas) {
      ordem = embaralharArray(ordemPadrao(original.opcoes.length));
    } else {
      ordem = ordemPadrao(original.opcoes.length);
    }
    return {
      id: original.id,
      modulo: original.modulo,
      tema: original.tema,
      essencial: !!original.essencial,
      pergunta: original.pergunta,
      explicacao: original.explicacao,
      referencia: original.referencia,
      opcoes: ordem.map((i) => original.opcoes[i]),
      resposta: ordem.indexOf(original.resposta),
      ordem: ordem
    };
  }

  function acharTrilha(id) {
    if (id === "erros") return TRILHA_ERROS;
    return TRILHAS.find((t) => t.id === id) || null;
  }

  function trilhasDisponiveis() {
    const lista = TRILHAS.slice();
    if (perguntasDoCaderno().length) {
      const pos = lista.findIndex((t) => t.id === "todos");
      lista.splice(pos === -1 ? 1 : pos + 1, 0, TRILHA_ERROS);
    }
    return lista;
  }

  function perguntasDaTrilha(trilha) {
    if (!trilha) return [];
    if (trilha.tipo === "essenciais") return BANCO.filter((q) => q.essencial);
    if (trilha.tipo === "todos") return BANCO.slice();
    if (trilha.tipo === "erros") return perguntasDoCaderno();
    return BANCO.filter((q) => q.modulo === trilha.moduloId);
  }

  function perguntasDoCaderno() {
    const stats = (estado.dados && estado.dados.estatisticas) || {};
    const lista = BANCO.filter((q) => {
      const s = stats[q.id];
      return s && typeof s === "object" && num(s.ultimaFalha) > num(s.ultimoAcerto);
    });
    lista.sort((a, b) => num(stats[b.id].ultimaFalha) - num(stats[a.id].ultimaFalha));
    return lista;
  }

  function rotuloModulo(moduloId) {
    const mod = MODULOS[moduloId];
    return mod ? mod.sigla + " · " + mod.nome : moduloId;
  }

  function formatarData(ms) {
    const d = new Date(num(ms));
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

  function htmlLinkEstudo(moduloId, tema) {
    const base = NOTA_POR_MODULO[moduloId] || "apostilas/index.html";
    const mapa = ANCORA_POR_TEMA[moduloId] || {};
    const ancora = tema && mapa[tema] ? "#" + mapa[tema] : "";
    const url = base + ancora;
    return (
      '<p class="revisao-estudo">' +
        '<a class="link-estudo" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
          'Estudar este tema na biblioteca &rarr;' +
        '</a>' +
      '</p>'
    );
  }

  /* ------------------------------ armazenamento local ------------------------------ */

  function dadosPadrao() {
    return { historico: [], estatisticas: {}, sessao: null, preferencias: {} };
  }

  function carregarDados() {
    let salvo = null;
    try {
      salvo = JSON.parse(window.localStorage.getItem(CHAVE_DADOS) || "null");
    } catch (err) {
      salvo = null;
    }
    const dados = dadosPadrao();
    if (salvo && typeof salvo === "object") {
      if (Array.isArray(salvo.historico)) dados.historico = salvo.historico.slice(0, MAX_HISTORICO);
      if (salvo.estatisticas && typeof salvo.estatisticas === "object" && !Array.isArray(salvo.estatisticas)) {
        dados.estatisticas = salvo.estatisticas;
      }
      if (salvo.sessao && typeof salvo.sessao === "object") dados.sessao = salvo.sessao;
      if (salvo.preferencias && typeof salvo.preferencias === "object") dados.preferencias = salvo.preferencias;
    }
    return dados;
  }

  function salvarDados() {
    try {
      window.localStorage.setItem(CHAVE_DADOS, JSON.stringify(estado.dados));
    } catch (err) {
      /* armazenamento indisponível (modo privado etc.) */
    }
  }

  function salvarSessao() {
    if (estado.tela !== "quiz" || !estado.trilha || !estado.deck.length) return;
    estado.dados.sessao = {
      trilhaId: estado.trilha.id,
      embaralhar: !!estado.embaralhar,
      rodadaUnica: !!estado.rodadaUnica,
      deck: estado.deck.map((q) => ({ id: q.id, ordem: q.ordem.slice() })),
      respostas: estado.respostas.slice(),
      atual: estado.atual,
      maxVisitado: estado.maxVisitado
    };
    salvarDados();
  }

  /* ------------------------------ toast ------------------------------ */

  let toastTimer = null;

  function mostrarToast(mensagem) {
    if (!el.toast) return;
    el.toast.textContent = mensagem;
    el.toast.hidden = false;
    el.toast.classList.add("visivel");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.classList.remove("visivel");
      el.toast.hidden = true;
    }, 3600);
  }

  /* ------------------------------ navegação entre telas ------------------------------ */

  function trocarTela(nome) {
    estado.tela = nome;
    Object.keys(el.telas).forEach((chave) => {
      el.telas[chave].hidden = chave !== nome;
    });
    window.scrollTo(0, 0);
  }

  /* ------------------------------ tela inicial ------------------------------ */

  function renderTrilhas() {
    const trilhas = trilhasDisponiveis();
    if (!trilhas.some((t) => t.id === estado.trilhaSelecionadaId)) {
      estado.trilhaSelecionadaId = "essenciais";
    }

    el.listaTrilhas.innerHTML = trilhas.map((t) => {
      const perguntas = perguntasDaTrilha(t);
      const total = perguntas.length;
      const essenciais = perguntas.filter((q) => q.essencial).length;
      let detalhe = total + " perguntas no banco";
      if (t.tipo === "erros") {
        detalhe = total + (total === 1 ? " pergunta no caderno" : " perguntas no caderno");
      } else if (t.tipo === "modulo" && essenciais > 0 && essenciais < total) {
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

  function atualizarRetomar() {
    if (!el.retomar) return;
    const sessao = estado.dados ? estado.dados.sessao : null;
    let valida = !!sessao && typeof sessao === "object";
    if (valida) {
      const trilha = acharTrilha(sessao.trilhaId);
      valida = !!trilha &&
        Array.isArray(sessao.deck) &&
        sessao.deck.length > 0 &&
        sessao.deck.every((item) => item && typeof item.id === "string" && IDS_BANCO.has(item.id));
      if (valida) {
        const total = sessao.deck.length;
        const atual = Math.min(Math.max(0, Number.isInteger(sessao.atual) ? sessao.atual : 0), total - 1);
        const respondidas = Array.isArray(sessao.respostas)
          ? sessao.respostas.filter((r) => r !== null && r !== undefined).length
          : 0;
        el.retomarTexto.textContent =
          "Trilha: " + trilha.nome + (sessao.rodadaUnica ? " (rodada única)" : "") +
          " · pergunta " + (atual + 1) + " de " + total + " · " +
          respondidas + (respondidas === 1 ? " respondida" : " respondidas");
        el.retomar.hidden = false;
        return;
      }
    }
    if (sessao) {
      estado.dados.sessao = null;
      salvarDados();
    }
    el.retomar.hidden = true;
  }

  function iniciarQuiz(trilha, rodadaUnicaForcada) {
    if (!trilha) return;
    const pool = perguntasDaTrilha(trilha);
    if (!pool.length) {
      mostrarToast(trilha.tipo === "erros"
        ? "Seu caderno de erros está vazio."
        : "Não há perguntas disponíveis para esta trilha.");
      return;
    }
    const usarRodadaUnica = typeof rodadaUnicaForcada === "boolean"
      ? rodadaUnicaForcada
      : !!(el.checkRodadaUnica && el.checkRodadaUnica.checked);
    estado.trilha = trilha;
    estado.pool = pool;
    estado.deck = [];
    estado.respostas = [];
    estado.atual = 0;
    estado.maxVisitado = 0;
    estado.filtro = "todas";
    estado.trilhaSelecionadaId = trilha.id;
    estado.embaralhar = el.checkEmbaralhar ? el.checkEmbaralhar.checked : true;
    estado.rodadaUnica = usarRodadaUnica;
    if (el.checkRodadaUnica) el.checkRodadaUnica.checked = estado.rodadaUnica;
    adicionarCiclo();
    trocarTela("quiz");
    renderPergunta();
  }

  function restaurarSessao() {
    const sessao = estado.dados ? estado.dados.sessao : null;
    if (!sessao || typeof sessao !== "object") return false;
    const trilha = acharTrilha(sessao.trilhaId);
    if (!trilha || !Array.isArray(sessao.deck) || !sessao.deck.length) return false;

    const deck = [];
    for (const item of sessao.deck) {
      if (!item || typeof item.id !== "string") return false;
      const original = BANCO.find((q) => q.id === item.id);
      if (!original) return false;
      deck.push(perguntaPreparada(original, false, item.ordem));
    }

    const respostas = [];
    for (let i = 0; i < deck.length; i++) {
      const r = Array.isArray(sessao.respostas) ? sessao.respostas[i] : null;
      respostas.push(Number.isInteger(r) && r >= 0 && r < deck[i].opcoes.length ? r : null);
    }

    let atual = Number.isInteger(sessao.atual) ? sessao.atual : 0;
    atual = Math.min(Math.max(0, atual), deck.length - 1);
    let maxVisitado = Number.isInteger(sessao.maxVisitado) ? sessao.maxVisitado : atual;
    maxVisitado = Math.min(Math.max(maxVisitado, atual), deck.length - 1);

    estado.trilha = trilha;
    estado.pool = perguntasDaTrilha(trilha);
    if (!estado.pool.length) {
      const vistos = new Set();
      estado.pool = deck
        .map((q) => q.id)
        .filter((id) => {
          if (vistos.has(id)) return false;
          vistos.add(id);
          return true;
        })
        .map((id) => BANCO.find((q) => q.id === id))
        .filter(Boolean);
    }
    estado.deck = deck;
    estado.respostas = respostas;
    estado.atual = atual;
    estado.maxVisitado = maxVisitado;
    estado.filtro = "todas";
    estado.embaralhar = sessao.embaralhar !== false;
    if (el.checkEmbaralhar) el.checkEmbaralhar.checked = estado.embaralhar;
    estado.rodadaUnica = !!sessao.rodadaUnica;
    if (el.checkRodadaUnica) el.checkRodadaUnica.checked = estado.rodadaUnica;
    estado.trilhaSelecionadaId = trilha.id;
    trocarTela("quiz");
    renderPergunta();
    return true;
  }

  function descartarSessao() {
    estado.dados.sessao = null;
    salvarDados();
    atualizarRetomar();
    renderTrilhas();
    mostrarToast("Quiz em andamento descartado.");
  }

  function irParaInicio() {
    if (estado.tela === "grupo") {
      sairGrupo();
      return;
    }
    if (estado.tela === "quiz") salvarSessao();
    if (estado.tela === "inicio") {
      window.scrollTo(0, 0);
      return;
    }
    voltarInicio();
  }

  function voltarInicio() {
    estado.trilha = null;
    estado.pool = [];
    estado.deck = [];
    estado.respostas = [];
    estado.atual = 0;
    estado.maxVisitado = 0;
    estado.filtro = "todas";
    trocarTela("inicio");
    renderTrilhas();
    atualizarRetomar();
    const titulo = $("titulo-inicio");
    if (titulo) {
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
    }
  }

  /* ------------------------------ tela do quiz ------------------------------ */

  function adicionarCiclo() {
    if (!estado.pool.length) return;
    if (estado.rodadaUnica && estado.deck.length) return;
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
    if (!estado.deck.length) return 0;
    if (estado.rodadaUnica) return estado.deck.length;
    return Math.min(estado.deck.length, estado.maxVisitado + 1);
  }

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
    const ultimaDaRodada = estado.rodadaUnica && estado.atual >= estado.deck.length - 1;
    el.btnProxima.disabled = ultimaDaRodada;
    el.btnProxima.textContent = ultimaDaRodada ? "Fim da rodada" : "Próxima →";
    renderNavegador();
    atualizarStatus();
    salvarSessao();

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
    salvarSessao();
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
      if (!estado.rodadaUnica && indice === estado.deck.length) {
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
    if (estado.rodadaUnica && estado.atual >= estado.deck.length - 1) return;
    if (estado.atual === estado.deck.length - 1) {
      adicionarCiclo();
    }
    if (estado.atual + 1 >= estado.deck.length) return;
    estado.atual += 1;
    renderPergunta();
  }

  function perguntaAnterior() {
    if (estado.atual === 0) return;
    estado.atual -= 1;
    renderPergunta();
  }

  /* ------------------------------ resultado final ------------------------------ */

  /*
   * NOTA DE SEGURANÇA DO QUIZ:
   * a correção (acertos, erros e gabarito) é calculada e exibida somente nas
   * funções de resultado abaixo. Nenhuma informação de acerto é pintada ou
   * anunciada durante a tela de quiz.
   */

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
    if (r.total === 0) return "Nenhuma pergunta respondida. Refaça o quiz quando quiser.";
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
            htmlLinkEstudo(q.modulo, q.tema) +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function htmlDesempenho(itens) {
    return itens.map((it) => (
      '<div class="desempenho-item">' +
        '<div class="desempenho-topo">' +
          '<span class="desempenho-nome">' + esc(it.nome) + '</span>' +
          '<span class="desempenho-pct">' + it.pct + '%</span>' +
        '</div>' +
        '<div class="desempenho-barra" role="progressbar" aria-label="Aproveitamento em ' + esc(it.nome) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + it.pct + '">' +
          '<span style="width:' + it.pct + '%"></span>' +
        '</div>' +
        '<p class="desempenho-detalhe">' + esc(it.detalhe) + '</p>' +
      '</div>'
    )).join("");
  }

  function renderDesempenhoResultado() {
    if (!el.blocoDesempenho || !el.desempenhoLista) return;
    const mods = {};
    estado.deck.forEach((q, i) => {
      const m = mods[q.modulo] || (mods[q.modulo] = { total: 0, acertos: 0, erros: 0, brancos: 0 });
      m.total += 1;
      const r = estado.respostas[i];
      if (r === null || r === undefined) m.brancos += 1;
      else if (r === q.resposta) m.acertos += 1;
      else m.erros += 1;
    });
    const chaves = Object.keys(MODULOS).filter((k) => mods[k]);
    if (chaves.length <= 1) {
      el.blocoDesempenho.hidden = true;
      el.desempenhoLista.innerHTML = "";
      return;
    }
    const itens = chaves.map((k) => {
      const m = mods[k];
      const pct = m.total ? Math.round((m.acertos / m.total) * 100) : 0;
      let detalhe = m.acertos + " de " + m.total + (m.total === 1 ? " pergunta" : " perguntas");
      if (m.brancos) detalhe += " · " + m.brancos + " em branco";
      if (m.erros) detalhe += " · " + m.erros + (m.erros === 1 ? " erro" : " erros");
      return { nome: rotuloModulo(k), pct: pct, detalhe: detalhe };
    });
    el.desempenhoLista.innerHTML = htmlDesempenho(itens);
    el.blocoDesempenho.hidden = false;
  }

  function registrarResultado(r, agora) {
    const stats = estado.dados.estatisticas || (estado.dados.estatisticas = {});
    estado.deck.forEach((q, i) => {
      const resposta = estado.respostas[i];
      if (resposta === null || resposta === undefined) return;
      let s = stats[q.id];
      if (!s || typeof s !== "object") {
        s = { acertos: 0, erros: 0, ultimaFalha: null, ultimoAcerto: null };
        stats[q.id] = s;
      }
      s.acertos = num(s.acertos);
      s.erros = num(s.erros);
      if (resposta === q.resposta) {
        s.acertos += 1;
        s.ultimoAcerto = Math.max(agora, num(s.ultimaFalha) + 1);
      } else {
        s.erros += 1;
        s.ultimaFalha = Math.max(agora, num(s.ultimoAcerto) + 1);
      }
    });
    estado.dados.historico.unshift({
      data: agora,
      trilhaId: estado.trilha.id,
      trilhaNome: estado.trilha.nome,
      total: r.total,
      acertos: r.acertos,
      erros: r.erros,
      brancos: r.brancos,
      pct: r.pct
    });
    if (estado.dados.historico.length > MAX_HISTORICO) {
      estado.dados.historico.length = MAX_HISTORICO;
    }
    estado.dados.sessao = null;
    salvarDados();
  }

  function mostrarResultado() {
    if (!estado.trilha) return;
    // Considera apenas as perguntas que chegaram a ser apresentadas.
    const apresentadas = totalApresentadas();
    estado.deck.length = apresentadas;
    estado.respostas.length = apresentadas;
    const r = contarResultado();
    const agora = Date.now();
    registrarResultado(r, agora);
    estado.filtro = "todas";
    ultimoResultado = {
      trilhaNome: estado.trilha.nome,
      total: r.total,
      acertos: r.acertos,
      erros: r.erros,
      brancos: r.brancos,
      pct: r.pct,
      data: agora
    };

    el.resultadoTrilha.textContent = "Trilha: " + estado.trilha.nome;
    el.resultadoFrase.textContent = fraseResultado(r);
    el.resAcertos.textContent = r.acertos;
    el.resErros.textContent = r.erros;
    el.resBrancos.textContent = r.brancos;
    el.resAproveitamento.textContent = r.pct + "%";
    el.resTotal.textContent = r.acertos + " de " + r.total + " perguntas";
    if (el.impressaoInfo) {
      el.impressaoInfo.textContent =
        "Trilha: " + estado.trilha.nome + " · " + r.acertos + " de " + r.total +
        " acertos (" + r.pct + "%) · " + formatarData(agora);
    }

    renderDesempenhoResultado();
    atualizarFiltros(r);
    renderRevisao();
    trocarTela("resultado");

    if (el.listaRevisao) el.listaRevisao.scrollTop = 0;
    const titulo = $("titulo-resultado");
    if (titulo) titulo.focus({ preventScroll: true });
  }

  function textoResultado(r) {
    const erros = r.erros === 1 ? "1 erro" : r.erros + " erros";
    const brancos = r.brancos === 1 ? "1 em branco" : r.brancos + " em branco";
    return "Quiz RCC — " + r.trilhaNome + ": " + r.acertos + " de " + r.total +
      " acertos (" + r.pct + "%) · " + erros + " · " + brancos +
      ". Teste você também: https://quiz-rcc.vercel.app/";
  }

  function copiarLegado(texto) {
    try {
      const area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function copiarTexto(texto) {
    const finalizar = (ok) => {
      mostrarToast(ok
        ? "Resultado copiado para a área de transferência."
        : "Não foi possível copiar o resultado neste navegador.");
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(texto)
        .then(() => finalizar(true))
        .catch(() => finalizar(copiarLegado(texto)));
    } else {
      finalizar(copiarLegado(texto));
    }
  }

  function compartilharResultado() {
    if (!ultimoResultado) return;
    const texto = textoResultado(ultimoResultado);
    if (typeof navigator.share === "function") {
      navigator.share({ title: "Meu resultado no Quiz RCC", text: texto })
        .then(() => mostrarToast("Resultado compartilhado."))
        .catch((err) => {
          if (err && err.name === "AbortError") return;
          copiarTexto(texto);
        });
    } else {
      copiarTexto(texto);
    }
  }

  /* ------------------------------ tela meu progresso ------------------------------ */

  function renderResumoProgresso(stats) {
    const hist = estado.dados.historico;
    const quizzes = hist.length;
    const media = quizzes
      ? Math.round(hist.reduce((soma, h) => soma + num(h.pct), 0) / quizzes)
      : null;
    const caderno = perguntasDoCaderno().length;
    const praticadas = BANCO.filter((q) => {
      const s = stats[q.id];
      return s && typeof s === "object" && (num(s.acertos) + num(s.erros)) > 0;
    }).length;
    const cards = [
      { valor: String(quizzes), rotulo: quizzes === 1 ? "Quiz finalizado" : "Quizzes finalizados" },
      { valor: media === null ? "—" : media + "%", rotulo: "Aproveitamento médio" },
      { valor: String(caderno), rotulo: caderno === 1 ? "Pergunta no caderno de erros" : "Perguntas no caderno de erros" },
      { valor: String(praticadas), rotulo: praticadas === 1 ? "Pergunta praticada" : "Perguntas praticadas" }
    ];
    el.progressoResumo.innerHTML = cards.map((c) => (
      '<div class="resumo-card">' +
        '<span class="resumo-valor">' + esc(c.valor) + '</span>' +
        '<span class="resumo-rotulo">' + esc(c.rotulo) + '</span>' +
      '</div>'
    )).join("");
  }

  function renderModulosProgresso(stats) {
    const acumulado = {};
    BANCO.forEach((q) => {
      const s = stats[q.id];
      if (!s || typeof s !== "object") return;
      const a = num(s.acertos);
      const e = num(s.erros);
      if (a + e <= 0) return;
      const m = acumulado[q.modulo] || (acumulado[q.modulo] = { acertos: 0, erros: 0, perguntas: 0 });
      m.acertos += a;
      m.erros += e;
      m.perguntas += 1;
    });
    const itens = Object.keys(MODULOS).filter((k) => acumulado[k]).map((k) => {
      const m = acumulado[k];
      const tentativas = m.acertos + m.erros;
      const pct = tentativas ? Math.round((m.acertos / tentativas) * 100) : 0;
      return {
        nome: rotuloModulo(k),
        pct: pct,
        detalhe: m.acertos + (m.acertos === 1 ? " acerto" : " acertos") + " em " +
          tentativas + (tentativas === 1 ? " tentativa" : " tentativas") + " · " +
          m.perguntas + (m.perguntas === 1 ? " pergunta diferente" : " perguntas diferentes")
      };
    });
    el.progressoModulosVazio.hidden = itens.length > 0;
    el.progressoModulos.innerHTML = itens.length ? htmlDesempenho(itens) : "";
  }

  function renderCaderno() {
    const perguntas = perguntasDoCaderno();
    const n = perguntas.length;
    el.cadernoDesc.textContent = n
      ? n + (n === 1
          ? " pergunta que você errou e ainda não acertou depois. Ao acertar em um quiz, ela sai do caderno."
          : " perguntas que você errou e ainda não acertou depois. Ao acertar em um quiz, ela sai do caderno.")
      : "As perguntas que você errar aparecem aqui até você acertá-las depois.";
    el.btnTreinarErros.disabled = n === 0;
    el.btnLimparCaderno.disabled = n === 0;
    el.cadernoVazio.hidden = n > 0;
    el.cadernoLista.innerHTML = perguntas.map((q) => (
      '<article class="caderno-item" data-id="' + esc(q.id) + '">' +
        '<header class="caderno-topo">' +
          '<span class="chip chip-mod" data-mod="' + esc(q.modulo) + '">' + esc(rotuloModulo(q.modulo)) + '</span>' +
          '<span class="chip chip-suave">' + esc(q.tema) + '</span>' +
          (q.essencial ? '<span class="chip chip-essencial">&#9733; Essencial</span>' : "") +
          '<button type="button" class="botao botao-fantasma botao-pequeno caderno-remover" data-remover="' + esc(q.id) + '">Já sei</button>' +
        '</header>' +
        '<h4 class="caderno-pergunta">' + esc(q.pergunta) + '</h4>' +
        '<p class="caderno-resposta"><strong>Resposta correta:</strong> ' +
          LETRAS[q.resposta] + ') ' + esc(q.opcoes[q.resposta]) + '</p>' +
        '<details class="caderno-detalhes">' +
          '<summary>Ver explicação e referência</summary>' +
          '<div class="revisao-explicacao">' +
            '<p><strong>Por quê?</strong> ' + esc(q.explicacao) + '</p>' +
            '<p class="revisao-ref"><strong>Refer&ecirc;ncia:</strong> ' + esc(q.referencia) + '</p>' +
            htmlLinkEstudo(q.modulo, q.tema) +
          '</div>' +
        '</details>' +
      '</article>'
    )).join("");
  }

  function renderHistorico() {
    const hist = estado.dados.historico;
    el.historicoVazio.hidden = hist.length > 0;
    el.historicoLista.innerHTML = hist.map((h) => {
      const trilha = acharTrilha(h.trilhaId);
      const nome = h.trilhaNome || (trilha ? trilha.nome : "Quiz");
      const total = num(h.total);
      const acertos = num(h.acertos);
      const erros = num(h.erros);
      const brancos = num(h.brancos);
      const pct = num(h.pct);
      const detalhe = formatarData(h.data) + " · " + acertos + " de " + total +
        (total === 1 ? " acerto" : " acertos") + " · " + erros + (erros === 1 ? " erro" : " erros") +
        " · " + brancos + " em branco";
      return (
        '<li class="historico-item">' +
          '<div class="historico-principal">' +
            '<strong>' + esc(nome) + '</strong>' +
            '<span class="historico-detalhe">' + esc(detalhe) + '</span>' +
          '</div>' +
          '<span class="historico-pct">' + pct + '%</span>' +
        '</li>'
      );
    }).join("");
  }

  function renderProgresso() {
    const stats = estado.dados.estatisticas || {};
    renderResumoProgresso(stats);
    renderCaderno();
    renderModulosProgresso(stats);
    renderHistorico();
  }

  function abrirProgresso() {
    if (estado.tela === "grupo") pararTimerGrupo();
    if (estado.tela === "quiz") salvarSessao();
    renderProgresso();
    trocarTela("progresso");
    if (el.tituloProgresso) el.tituloProgresso.focus({ preventScroll: true });
  }

  function removerDoCaderno(id) {
    const stats = estado.dados.estatisticas || {};
    const s = stats[id];
    if (!s || typeof s !== "object") return;
    s.ultimaFalha = num(s.ultimoAcerto) || 0;
    salvarDados();
    renderProgresso();
    renderTrilhas();
    mostrarToast("Pergunta removida do caderno de erros.");
  }

  function limparCaderno() {
    const stats = estado.dados.estatisticas || {};
    Object.keys(stats).forEach((id) => {
      const s = stats[id];
      if (!s || typeof s !== "object") return;
      if (num(s.ultimaFalha) > num(s.ultimoAcerto)) {
        s.ultimaFalha = num(s.ultimoAcerto) || 0;
      }
    });
    salvarDados();
    renderProgresso();
    renderTrilhas();
    mostrarToast("Caderno de erros limpo.");
  }

  function apagarHistorico() {
    estado.dados.historico = [];
    estado.dados.estatisticas = {};
    salvarDados();
    renderProgresso();
    renderTrilhas();
    atualizarRetomar();
    mostrarToast("Histórico e desempenho apagados.");
  }

  /* ------------------------------ modo apresentação (grupo) ------------------------------ */

  function formatarTempo(segundos) {
    const s = Math.max(0, Math.floor(segundos));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function atualizarTempoUI() {
    if (!el.grupoTempo) return;
    el.grupoTempo.textContent = formatarTempo(timerGrupo.restante);
    el.grupoTempo.classList.toggle("zerado", timerGrupo.restante <= 0);
    if (el.btnTempo) el.btnTempo.textContent = timerGrupo.rodando ? "Pausar" : "Iniciar";
  }

  function pararTimerGrupo() {
    if (timerGrupo.intervalo !== null) {
      window.clearInterval(timerGrupo.intervalo);
      timerGrupo.intervalo = null;
    }
    timerGrupo.rodando = false;
  }

  function tickTimerGrupo() {
    const restante = Math.max(0, Math.ceil((timerGrupo.fimEm - Date.now()) / 1000));
    timerGrupo.restante = restante;
    if (restante <= 0) {
      pararTimerGrupo();
      timerGrupo.restante = 0;
      if (el.grupoAnuncio) el.grupoAnuncio.textContent = "Tempo de discussão encerrado.";
    }
    atualizarTempoUI();
  }

  function alternarTimerGrupo() {
    if (timerGrupo.rodando) {
      timerGrupo.restante = Math.max(0, Math.ceil((timerGrupo.fimEm - Date.now()) / 1000));
      pararTimerGrupo();
      if (timerGrupo.restante <= 0) timerGrupo.restante = 0;
      atualizarTempoUI();
      return;
    }
    if (timerGrupo.restante <= 0) timerGrupo.restante = timerGrupo.total;
    timerGrupo.fimEm = Date.now() + timerGrupo.restante * 1000;
    timerGrupo.rodando = true;
    timerGrupo.intervalo = window.setInterval(tickTimerGrupo, 250);
    atualizarTempoUI();
  }

  function zerarTimerGrupo() {
    pararTimerGrupo();
    timerGrupo.total = Number(el.grupoTempoPreset ? el.grupoTempoPreset.value : timerGrupo.total) || 120;
    timerGrupo.restante = timerGrupo.total;
    timerGrupo.fimEm = 0;
    atualizarTempoUI();
    if (el.grupoAnuncio) el.grupoAnuncio.textContent = "Cronômetro zerado.";
  }

  function definirTempoPreset() {
    pararTimerGrupo();
    timerGrupo.total = Number(el.grupoTempoPreset.value) || 120;
    timerGrupo.restante = timerGrupo.total;
    timerGrupo.fimEm = 0;
    atualizarTempoUI();
  }

  function iniciarGrupo() {
    const marcado = el.formInicio.querySelector('input[name="trilha"]:checked');
    const id = marcado ? marcado.value : estado.trilhaSelecionadaId;
    const trilha = acharTrilha(id) || TRILHAS[0];
    const pool = perguntasDaTrilha(trilha);
    if (!trilha || !pool.length) {
      mostrarToast(trilha && trilha.tipo === "erros"
        ? "Seu caderno de erros está vazio."
        : "Não há perguntas disponíveis para esta trilha.");
      return;
    }
    pararTimerGrupo();
    estado.trilhaSelecionadaId = trilha.id;
    grupo.trilha = trilha;
    grupo.deck = embaralharArray(pool).map((q) => perguntaPreparada(q, true));
    grupo.atual = 0;
    grupo.revelado = false;
    timerGrupo.total = Number(el.grupoTempoPreset ? el.grupoTempoPreset.value : 120) || 120;
    timerGrupo.restante = timerGrupo.total;
    timerGrupo.fimEm = 0;
    atualizarTempoUI();
    trocarTela("grupo");
    renderGrupo();
  }

  function renderGrupo() {
    const q = grupo.deck[grupo.atual];
    if (!q) return;
    grupo.revelado = false;
    const mod = MODULOS[q.modulo] || { sigla: q.modulo, nome: q.modulo };
    const total = grupo.deck.length;

    el.grupoBadgeTrilha.textContent = grupo.trilha ? grupo.trilha.nome : "";
    el.grupoStatus.textContent = "Pergunta " + (grupo.atual + 1) + " de " + total;
    el.grupoChipModulo.textContent = mod.sigla + " · " + mod.nome;
    el.grupoChipModulo.dataset.mod = q.modulo;
    el.grupoChipTema.textContent = q.tema;
    el.grupoChipEssencial.hidden = !q.essencial;
    el.grupoNumero.textContent = "Pergunta " + (grupo.atual + 1) + " de " + total;
    el.grupoEnunciado.textContent = q.pergunta;

    el.grupoOpcoes.innerHTML = q.opcoes.map((texto, i) => (
      '<li class="grupo-opcao" data-indice="' + i + '">' +
        '<span class="opcao-letra" aria-hidden="true">' + LETRAS[i] + '</span>' +
        '<span class="grupo-opcao-texto">' + esc(texto) + '</span>' +
      '</li>'
    )).join("");

    el.grupoRevelacao.hidden = true;
    el.grupoRespostaTexto.textContent = "";
    el.grupoExplicacao.textContent = "";
    el.grupoReferencia.textContent = "";
    el.grupoAnuncio.textContent = "";
    el.btnGrupoRevelar.disabled = false;
    el.btnGrupoRevelar.textContent = "Mostrar resposta";
    el.btnGrupoAnterior.disabled = grupo.atual === 0;
    el.btnGrupoProxima.disabled = grupo.atual >= total - 1;
    el.grupoProgresso.style.width = Math.round(((grupo.atual + 1) / total) * 100) + "%";

    if (el.cartaoGrupo) {
      el.cartaoGrupo.classList.remove("entrando");
      void el.cartaoGrupo.offsetWidth;
      el.cartaoGrupo.classList.add("entrando");
    }
    if (el.grupoEnunciado && typeof el.grupoEnunciado.focus === "function") {
      el.grupoEnunciado.focus({ preventScroll: true });
    }
  }

  function revelarRespostaGrupo() {
    if (estado.tela !== "grupo" || grupo.revelado) return;
    const q = grupo.deck[grupo.atual];
    if (!q) return;
    grupo.revelado = true;
    const correta = el.grupoOpcoes.querySelector('.grupo-opcao[data-indice="' + q.resposta + '"]');
    if (correta) correta.classList.add("correta");
    el.grupoRespostaTexto.textContent = LETRAS[q.resposta] + ") " + q.opcoes[q.resposta];
    el.grupoExplicacao.textContent = q.explicacao;
    el.grupoReferencia.textContent = q.referencia;
    el.grupoRevelacao.hidden = false;
    el.btnGrupoRevelar.disabled = true;
    el.btnGrupoRevelar.textContent = "Resposta revelada";
    el.grupoAnuncio.textContent = "Resposta revelada: alternativa " + LETRAS[q.resposta] + ".";
    if (el.grupoRevelacao && typeof el.grupoRevelacao.scrollIntoView === "function") {
      el.grupoRevelacao.scrollIntoView({ block: "nearest" });
    }
  }

  function grupoProxima() {
    if (estado.tela !== "grupo") return;
    if (grupo.atual >= grupo.deck.length - 1) return;
    grupo.atual += 1;
    renderGrupo();
  }

  function grupoAnterior() {
    if (estado.tela !== "grupo") return;
    if (grupo.atual <= 0) return;
    grupo.atual -= 1;
    renderGrupo();
  }

  function sairGrupo() {
    pararTimerGrupo();
    grupo.trilha = null;
    grupo.deck = [];
    grupo.atual = 0;
    grupo.revelado = false;
    trocarTela("inicio");
    renderTrilhas();
    atualizarRetomar();
    const titulo = $("titulo-inicio");
    if (titulo) {
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
    }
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
    el.modalConfirmar.classList.toggle("botao-primario", !opcoes.perigo);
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
      texto: "O quiz em andamento fica salvo neste navegador para você continuar depois pela tela inicial. A correção continua oculta até você finalizar.",
      rotuloConfirmar: "Sair e continuar depois",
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

    if (estado.tela === "grupo") {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const alvoG = e.target;
      const tagG = alvoG && alvoG.tagName ? alvoG.tagName.toLowerCase() : "";
      if (tagG === "input" || tagG === "textarea" || tagG === "select" || (alvoG && alvoG.isContentEditable)) return;
      const teclaG = e.key ? e.key.toLowerCase() : "";
      if (e.key === "ArrowRight") {
        e.preventDefault();
        grupoProxima();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        grupoAnterior();
      } else if (teclaG === "r") {
        e.preventDefault();
        revelarRespostaGrupo();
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

  function iniciarQuizComConfirmacao(trilha, rodadaUnica) {
    const sessao = estado.dados ? estado.dados.sessao : null;
    if (sessao && typeof sessao === "object" && Array.isArray(sessao.deck) && sessao.deck.length) {
      const nomeSessao = (acharTrilha(sessao.trilhaId) || {}).nome || "Quiz";
      const total = sessao.deck.length;
      const atual = Math.min(Math.max(0, Number.isInteger(sessao.atual) ? sessao.atual : 0), total - 1);
      abrirModal({
        titulo: "Substituir o quiz em andamento?",
        texto: "Você tem um quiz salvo — " + nomeSessao + ", pergunta " + (atual + 1) + " de " + total +
          ". Começar um novo quiz apaga esse andamento.",
        rotuloConfirmar: "Começar novo quiz",
        rotuloCancelar: "Manter o salvo",
        aoConfirmar: () => iniciarQuiz(trilha, rodadaUnica)
      });
      return;
    }
    iniciarQuiz(trilha, rodadaUnica);
  }

  function ligarEventos() {
    el.formInicio.addEventListener("submit", (e) => {
      e.preventDefault();
      const marcado = el.formInicio.querySelector('input[name="trilha"]:checked');
      const id = marcado ? marcado.value : estado.trilhaSelecionadaId;
      const trilha = acharTrilha(id) || TRILHAS[0];
      estado.trilhaSelecionadaId = trilha.id;
      iniciarQuizComConfirmacao(trilha);
    });

    el.checkEmbaralhar.addEventListener("change", () => {
      estado.embaralhar = el.checkEmbaralhar.checked;
      estado.dados.preferencias = estado.dados.preferencias || {};
      estado.dados.preferencias.embaralhar = estado.embaralhar;
      salvarDados();
    });

    if (el.checkRodadaUnica) {
      el.checkRodadaUnica.addEventListener("change", () => {
        estado.dados.preferencias = estado.dados.preferencias || {};
        estado.dados.preferencias.rodadaUnica = el.checkRodadaUnica.checked;
        salvarDados();
      });
    }

    el.btnAnterior.addEventListener("click", perguntaAnterior);
    el.btnProxima.addEventListener("click", proximaPergunta);
    el.btnFinalizar.addEventListener("click", pedirFinalizacao);
    el.btnSair.addEventListener("click", pedirSaida);

    el.btnRefazer.addEventListener("click", () => {
      if (estado.trilha) iniciarQuizComConfirmacao(estado.trilha, estado.rodadaUnica);
    });
    el.btnOutra.addEventListener("click", voltarInicio);
    el.btnImprimir.addEventListener("click", () => window.print());
    el.btnCompartilhar.addEventListener("click", compartilharResultado);
    el.btnResultadoProgresso.addEventListener("click", abrirProgresso);

    el.filtros.addEventListener("click", (e) => {
      const btn = e.target.closest(".filtro");
      if (!btn || !estado.trilha) return;
      estado.filtro = btn.dataset.filtro || "todas";
      atualizarFiltros(contarResultado());
      renderRevisao();
    });

    if (el.linkInicio) {
      el.linkInicio.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        irParaInicio();
      });
    }

    el.btnProgresso.addEventListener("click", abrirProgresso);
    el.btnProgressoVoltar.addEventListener("click", voltarInicio);

    el.btnRetomar.addEventListener("click", () => {
      if (!restaurarSessao()) {
        estado.dados.sessao = null;
        salvarDados();
        atualizarRetomar();
        renderTrilhas();
        mostrarToast("Não foi possível retomar o quiz salvo. Ele foi descartado.");
      }
    });
    el.btnDescartar.addEventListener("click", () => {
      abrirModal({
        titulo: "Descartar quiz em andamento?",
        texto: "As respostas salvas deste quiz serão apagadas. Você poderá começar outro quiz quando quiser.",
        rotuloConfirmar: "Descartar",
        rotuloCancelar: "Manter quiz",
        perigo: true,
        aoConfirmar: descartarSessao
      });
    });

    el.btnApresentar.addEventListener("click", iniciarGrupo);
    el.btnGrupoAnterior.addEventListener("click", grupoAnterior);
    el.btnGrupoProxima.addEventListener("click", grupoProxima);
    el.btnGrupoRevelar.addEventListener("click", revelarRespostaGrupo);
    el.btnGrupoSair.addEventListener("click", sairGrupo);
    el.btnTempo.addEventListener("click", alternarTimerGrupo);
    el.btnTempoReset.addEventListener("click", zerarTimerGrupo);
    el.grupoTempoPreset.addEventListener("change", definirTempoPreset);

    el.btnTreinarErros.addEventListener("click", () => iniciarQuizComConfirmacao(TRILHA_ERROS));
    el.btnLimparCaderno.addEventListener("click", () => {
      if (!perguntasDoCaderno().length) return;
      abrirModal({
        titulo: "Limpar o caderno de erros?",
        texto: "Todas as perguntas do caderno serão removidas. Seu desempenho e seu histórico continuam salvos.",
        rotuloConfirmar: "Limpar caderno",
        rotuloCancelar: "Cancelar",
        perigo: true,
        aoConfirmar: limparCaderno
      });
    });
    el.btnApagarHistorico.addEventListener("click", () => {
      if (!estado.dados.historico.length && !Object.keys(estado.dados.estatisticas).length) {
        mostrarToast("Não há histórico para apagar.");
        return;
      }
      abrirModal({
        titulo: "Apagar histórico e desempenho?",
        texto: "Todos os quizzes finalizados, o desempenho por módulo e o caderno de erros serão apagados deste navegador. Esta ação não pode ser desfeita.",
        rotuloConfirmar: "Apagar tudo",
        rotuloCancelar: "Cancelar",
        perigo: true,
        aoConfirmar: apagarHistorico
      });
    });
    el.cadernoLista.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remover]");
      if (!btn) return;
      removerDoCaderno(btn.dataset.remover);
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
    estado.dados = carregarDados();
    if (el.checkEmbaralhar) {
      const pref = estado.dados.preferencias && estado.dados.preferencias.embaralhar;
      if (typeof pref === "boolean") el.checkEmbaralhar.checked = pref;
      estado.embaralhar = el.checkEmbaralhar.checked;
    }
    if (el.checkRodadaUnica) {
      const prefRodada = estado.dados.preferencias && estado.dados.preferencias.rodadaUnica;
      if (typeof prefRodada === "boolean") el.checkRodadaUnica.checked = prefRodada;
      estado.rodadaUnica = el.checkRodadaUnica.checked;
    }
    renderTrilhas();
    atualizarRetomar();
    ligarEventos();
  }

  init();
})();
