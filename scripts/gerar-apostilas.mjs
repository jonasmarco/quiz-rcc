#!/usr/bin/env node
/* ==========================================================================
   Gera as páginas HTML da Biblioteca de estudos a partir dos arquivos
   Markdown em apostilas/. Uso:

       node scripts/gerar-apostilas.mjs

   Saída:
     - apostilas/index.html
     - apostilas/<slug>.html (uma página por nota)
   Os arquivos .md continuam sendo a fonte de verdade do conteúdo.
   ========================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR_APOSTILAS = join(RAIZ, "apostilas");

const NOTAS = [
  {
    arquivo: "00-visao-geral.md",
    sigla: "00",
    mod: "geral",
    chip: "Panorama geral",
    titulo: "Visão geral do processo formativo",
    descricao: "Panorama do processo formativo na RCC, do querigma às formações específicas, com os termos-chave da caminhada."
  },
  {
    arquivo: "01-identidade-rcc.md",
    sigla: "MB1",
    mod: "identidade",
    chip: "Módulo Básico · MB1",
    titulo: "Identidade da RCC",
    descricao: "Ofensiva Nacional, espiritualidade, Batismo no Espírito Santo, Pentecostes e critérios de eclesialidade."
  },
  {
    arquivo: "02-jesus-senhor-e-mestre.md",
    sigla: "MB2",
    mod: "jesus",
    chip: "Módulo Básico · MB2",
    titulo: "Jesus, Senhor e Mestre, e Vida no Espírito",
    descricao: "Senhorio de Jesus, Jesus Mestre, intimidade com Deus, o auxílio do Espírito Santo e a vida no Espírito."
  },
  {
    arquivo: "03-grupo-de-oracao.md",
    sigla: "MB3",
    mod: "grupo",
    chip: "Módulo Básico · MB3",
    titulo: "Grupo de Oração",
    descricao: "Identidade do Grupo de Oração, elementos essenciais, estruturas, serviços e Grupos de Perseverança."
  },
  {
    arquivo: "04-vida-de-oracao.md",
    sigla: "MB4",
    mod: "oracao",
    chip: "Módulo Básico · MB4",
    titulo: "Vida de Oração",
    descricao: "A oração como caminho de santidade: formas de oração, vida de oração e dificuldades comuns."
  },
  {
    arquivo: "05-carismas.md",
    sigla: "MB5",
    mod: "carismas",
    chip: "Módulo Básico · MB5",
    titulo: "Carismas, Dons do Espírito",
    descricao: "Carismas, dons infusos e efusos, línguas, profecia, ciência, sabedoria, discernimento e dons-sinais."
  },
  {
    arquivo: "06-igreja.md",
    sigla: "MB6",
    mod: "igreja",
    chip: "Módulo Básico · MB6",
    titulo: "Igreja",
    descricao: "Igreja como mistério e sacramento, história, estrutura, sacramentos e o leigo comprometido."
  },
  {
    arquivo: "07-formacao-humana-1.md",
    sigla: "FH1",
    mod: "fh1",
    chip: "Formação Humana · FH1",
    titulo: "Vida Cristã — Formação Humana 1",
    descricao: "Quem é o homem, vocação à união com Deus, homem novo, mente iluminada e vida cristã."
  },
  {
    arquivo: "08-formacao-humana-2.md",
    sigla: "FH2",
    mod: "fh2",
    chip: "Formação Humana · FH2",
    titulo: "Vida Cristã — Formação Humana 2",
    descricao: "Vida fraterna, afetividade, ética e moral, sociedade, caridade e compromisso cristão."
  },
  {
    arquivo: "09-encontros-formacao-humana.md",
    sigla: "RET",
    mod: "retiros",
    chip: "Encontros de Formação Humana",
    titulo: "Retiros clássicos de Formação Humana",
    descricao: "Encontro com Deus, comigo mesmo e com os outros: necessidades, emoções, motivação e relações."
  },
  {
    arquivo: "10-processo-formativo.md",
    sigla: "PF",
    mod: "processo",
    chip: "Processo Formativo · Cartilha RCC",
    titulo: "Processo Formativo (Cartilha RCC)",
    descricao: "Fundamento, antes do Processo, três fases — querigmática, catequética e serviço —, Grupo de Perseverança e acompanhamento."
  },
  {
    arquivo: "11-sagrado-magisterio.md",
    sigla: "FF3",
    mod: "ff3",
    chip: "Formação de Formadores · FF3",
    titulo: "O Sagrado Magistério da Igreja",
    descricao: "Revelação, Tradição e Magistério, infalibilidade, Concílio Vaticano II e seus documentos, e o ensino dos Papas recentes."
  },
  {
    arquivo: "12-santa-missa.md",
    sigla: "SM",
    mod: "missa",
    chip: "Subsídio de Estudo",
    titulo: "A Santa Missa",
    descricao: "Sentido da Missa, Ritos Iniciais, Liturgia da Palavra, Liturgia Eucarística, Presença Real e milagres eucarísticos."
  },
  {
    arquivo: "13-magnifica-humanitas.md",
    sigla: "MH",
    mod: "magnifica",
    chip: "Subsídio de Estudo",
    titulo: "Magnifica Humanitas (Papa Leão XIV)",
    descricao: "Babel e Jerusalém, método da Igreja, Doutrina Social, inteligência artificial, riscos e dignidade humana."
  }
];

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23b91c1c'/%3E%3Cpath d='M16 5c3 5 8 7 8 13a8 8 0 1 1-16 0c0-3 2-5 4-7 0 3 1 4 2 4 0-4 0-7 2-10z' fill='%23fbbf24'/%3E%3C/svg%3E";

const CHAMA_SVG =
  '<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" focusable="false">' +
  '<path d="M24 5c4 7 13 11 13 22a13 13 0 0 1-26 0c0-4 2-7 5-10 0 4 1 6 3 7 0-7 1-13 5-19z" fill="currentColor"/>' +
  '<path d="M24 22c2 3 6 5 6 10a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 0-3 0-5 2-8z" fill="#fff7e6" opacity=".85"/>' +
  "</svg>";

/* ------------------------------ Markdown ------------------------------ */

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(texto) {
  const codigos = [];
  let s = escaparHtml(texto);

  s = s.replace(/`([^`]+)`/g, (_, codigo) => {
    codigos.push(codigo);
    return "\u0000" + (codigos.length - 1) + "\u0000";
  });

  s = s.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, (_, url) => {
    const limpo = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + limpo + "</a>";
  });

  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, rotulo, url) => {
    return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + rotulo + "</a>";
  });

  s = s.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");

  s = s.replace(/\u0000(\d+)\u0000/g, (_, indice) => "<code>" + codigos[Number(indice)] + "</code>");

  return s;
}

function gerarSlug(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function converterMarkdown(md) {
  const linhas = md.replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  const toc = [];
  const slugsUsados = new Map();
  let titulo = "";
  let pilhaListas = []; // { indent, tag }

  function fecharListas() {
    while (pilhaListas.length) {
      const topo = pilhaListas.pop();
      html.push("</li></" + topo.tag + ">");
    }
  }

  function slugUnico(texto) {
    const base = gerarSlug(texto) || "secao";
    const contagem = slugsUsados.get(base) || 0;
    slugsUsados.set(base, contagem + 1);
    return contagem ? base + "-" + (contagem + 1) : base;
  }

  function linhaDeLista(linha) {
    const m = linha.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if (!m) return null;
    return {
      indent: m[1].replace(/\t/g, "  ").length,
      tag: /\d/.test(m[2]) ? "ol" : "ul",
      texto: m[3]
    };
  }

  function itemDeLista(item) {
    while (pilhaListas.length && pilhaListas[pilhaListas.length - 1].indent > item.indent) {
      const topo = pilhaListas.pop();
      html.push("</li></" + topo.tag + ">");
    }

    if (!pilhaListas.length) {
      html.push("<" + item.tag + ">");
      pilhaListas.push({ indent: item.indent, tag: item.tag });
      html.push("<li>" + inline(item.texto));
      return;
    }

    const topo = pilhaListas[pilhaListas.length - 1];

    if (topo.indent < item.indent) {
      html.push("<" + item.tag + ">");
      pilhaListas.push({ indent: item.indent, tag: item.tag });
      html.push("<li>" + inline(item.texto));
      return;
    }

    // mesmo nível
    if (topo.tag !== item.tag) {
      html.push("</li></" + topo.tag + ">");
      pilhaListas.pop();
      html.push("<" + item.tag + ">");
      pilhaListas.push({ indent: item.indent, tag: item.tag });
      html.push("<li>" + inline(item.texto));
      return;
    }

    html.push("</li><li>" + inline(item.texto));
  }

  function ehInicioDeBloco(linha) {
    return (
      /^\s*$/.test(linha) ||
      /^#{1,6}\s/.test(linha) ||
      /^>\s?/.test(linha) ||
      /^\|/.test(linha) ||
      !!linhaDeLista(linha)
    );
  }

  let i = 0;
  while (i < linhas.length) {
    const linha = linhas[i];

    if (/^\s*$/.test(linha)) {
      fecharListas();
      i += 1;
      continue;
    }

    const h1 = linha.match(/^#\s+(.*)$/);
    if (h1) {
      fecharListas();
      titulo = h1[1].trim();
      i += 1;
      continue;
    }

    const h2 = linha.match(/^##\s+(.*)$/);
    if (h2) {
      fecharListas();
      const texto = h2[1].trim();
      const id = slugUnico(texto);
      toc.push({ id, texto });
      html.push('<h2 id="' + id + '">' + inline(texto) + "</h2>");
      i += 1;
      continue;
    }

    const h3 = linha.match(/^###\s+(.*)$/);
    if (h3) {
      fecharListas();
      const texto = h3[1].trim();
      const id = slugUnico(texto);
      toc.push({ id, texto, nivel3: true });
      html.push('<h3 id="' + id + '">' + inline(texto) + "</h3>");
      i += 1;
      continue;
    }

    if (/^>\s?/.test(linha)) {
      fecharListas();
      const partes = [];
      while (i < linhas.length && /^>\s?/.test(linhas[i])) {
        partes.push(linhas[i].replace(/^>\s?/, "").trim());
        i += 1;
      }
      html.push("<blockquote><p>" + inline(partes.join(" ")) + "</p></blockquote>");
      continue;
    }

    if (/^\|/.test(linha)) {
      fecharListas();
      const bloco = [];
      while (i < linhas.length && /^\|/.test(linhas[i])) {
        bloco.push(linhas[i]);
        i += 1;
      }
      const celulas = (l) =>
        l
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const corpo = bloco.filter((l, idx) => idx !== 1 || !/^\|[\s:|-]+\|?$/.test(l));
      const linhasTabela = corpo.map(celulas);
      if (linhasTabela.length) {
        const thead = "<thead><tr>" + linhasTabela[0].map((c) => "<th>" + inline(c) + "</th>").join("") + "</tr></thead>";
        const tbody =
          "<tbody>" +
          linhasTabela
            .slice(1)
            .map((l) => "<tr>" + l.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>")
            .join("") +
          "</tbody>";
        html.push("<table>" + thead + tbody + "</table>");
      }
      continue;
    }

    const item = linhaDeLista(linha);
    if (item) {
      itemDeLista(item);
      i += 1;
      continue;
    }

    fecharListas();
    const partes = [linha.trim()];
    i += 1;
    while (i < linhas.length && !ehInicioDeBloco(linhas[i])) {
      partes.push(linhas[i].trim());
      i += 1;
    }
    html.push("<p>" + inline(partes.join(" ")) + "</p>");
  }

  fecharListas();

  const textoPlano = md
    .replace(/[#>*`|_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const palavras = textoPlano ? textoPlano.split(" ").length : 0;
  const minutos = Math.max(1, Math.round(palavras / 200));

  return { titulo, html: html.join("\n"), toc, palavras, minutos };
}

/* ------------------------------ Layout ------------------------------ */

function cabecalhoHtml(linkDiretorio, comSlides) {
  const botaoSlides = comSlides
    ? '      <button type="button" class="botao botao-secundario" data-slides-abrir>Apresentar em slides</button>\n'
    : "";
  return (
    '<header class="cabecalho">\n' +
    '  <div class="container cabecalho-interno">\n' +
    '    <a class="marca" href="' + linkDiretorio + 'index.html">\n' +
    '      <span class="marca-icone">' + CHAMA_SVG + '</span>\n' +
    '      <span>\n' +
    '        <span class="marca-sobretitulo">Renovação Carismática Católica</span>\n' +
    '        <span class="marca-titulo">Quiz de Formação para Servos</span>\n' +
    '      </span>\n' +
    '    </a>\n' +
    '    <div class="cabecalho-acoes">\n' +
    botaoSlides +
    '      <a class="botao botao-fantasma" href="' + linkDiretorio + 'index.html">&larr; Voltar ao quiz</a>\n' +
    '    </div>\n' +
    '  </div>\n' +
    '</header>'
  );
}

function rodapeHtml(linkDiretorio) {
  return (
    '<footer class="rodape">\n' +
    '  <div class="container rodape-interno">\n' +
    '    <div>\n' +
    '      <p>\n' +
    '        <strong>Notas de estudo autorais</strong> baseadas em fontes públicas da RCC Brasil e na doutrina católica.\n' +
    '        As apostilas oficiais são comercializadas pela Editora RCC Brasil e não são redistribuídas aqui.\n' +
    '      </p>\n' +
    '      <p class="rodape-contato">\n' +
    '        Sugestões, correções ou problemas?\n' +
    '        <a href="mailto:quizrcc@duck.com?subject=Biblioteca%20Quiz%20RCC">quizrcc@duck.com</a>\n' +
    '      </p>\n' +
    '    </div>\n' +
    '    <p class="rodape-links"><a href="' + linkDiretorio + 'apostilas/index.html">Biblioteca de estudos</a></p>\n' +
    '  </div>\n' +
    '</footer>'
  );
}

function paginaHtml({ titulo, descricao, corpo }) {
  return (
    "<!DOCTYPE html>\n" +
    '<html lang="pt-BR">\n' +
    "<head>\n" +
    '  <meta charset="UTF-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '  <meta name="description" content="' + escaparHtml(descricao) + '">\n' +
    '  <meta name="theme-color" content="#b91c1c">\n' +
    '  <meta name="mobile-web-app-capable" content="yes">\n' +
    '  <meta name="apple-mobile-web-app-capable" content="yes">\n' +
    '  <meta name="apple-mobile-web-app-title" content="Quiz RCC">\n' +
    "  <title>" + escaparHtml(titulo) + "</title>\n" +
    '  <link rel="icon" href="' + FAVICON + '">\n' +
    '  <link rel="manifest" href="../manifest.webmanifest">\n' +
    '  <link rel="apple-touch-icon" href="../icones/apple-touch-icon.png">\n' +
    '  <link rel="stylesheet" href="notas.css">\n' +
    '  <link rel="stylesheet" href="../apresentacao.css">\n' +
    '  <link rel="stylesheet" href="../acessibilidade.css">\n' +
    "</head>\n" +
    "<body>\n" +
    '  <a class="pular-link" href="#conteudo">Pular para o conteúdo</a>\n' +
    corpo +
    '  <script src="../apresentacao.js"></script>\n' +
    '  <script src="../acessibilidade.js"></script>\n' +
    '  <script src="../pwa.js"></script>\n' +
    "</body>\n" +
    "</html>\n"
  );
}

/* ------------------------------ Páginas ------------------------------ */

const notasGeradas = [];

for (const meta of NOTAS) {
  const md = readFileSync(join(DIR_APOSTILAS, meta.arquivo), "utf8");
  const convertido = converterMarkdown(md);
  notasGeradas.push({
    ...meta,
    html: convertido.html,
    toc: convertido.toc,
    palavras: convertido.palavras,
    minutos: convertido.minutos,
    slug: meta.arquivo.replace(/\.md$/, "")
  });
}

let paginasEscritas = 0;

notasGeradas.forEach((nota, indice) => {
  const anterior = notasGeradas[indice - 1];
  const proxima = notasGeradas[indice + 1];

  const sumarioHtml = nota.toc.length
    ? '<aside class="sumario" aria-label="Nesta página">\n' +
      "  <h2>Nesta página</h2>\n" +
      "  <ol>\n" +
      nota.toc
        .map(
          (t) =>
            '    <li' + (t.nivel3 ? ' class="nivel-3"' : "") + '><a href="#' + t.id + '">' + escaparHtml(t.texto) + "</a></li>"
        )
        .join("\n") +
      "\n  </ol>\n" +
      '  <a class="sumario-voltar" href="index.html">&larr; Todas as notas</a>\n' +
      "</aside>"
    : "";

  const vizinhoHtml =
    '<nav class="nota-rodape" aria-label="Outras notas de estudo">\n' +
    (anterior
      ? '  <a class="nota-vizinho anterior" href="' + anterior.slug + '.html">\n' +
        "    <small>&larr; Anterior · " + escaparHtml(anterior.sigla) + "</small>\n" +
        "    <strong>" + escaparHtml(anterior.titulo) + "</strong>\n" +
        "  </a>\n"
      : '  <span class="nota-vizinho anterior vazio" aria-hidden="true"></span>\n') +
    (proxima
      ? '  <a class="nota-vizinho proximo" href="' + proxima.slug + '.html">\n' +
        "    <small>Próxima · " + escaparHtml(proxima.sigla) + " &rarr;</small>\n" +
        "    <strong>" + escaparHtml(proxima.titulo) + "</strong>\n" +
        "  </a>\n"
      : '  <span class="nota-vizinho proximo vazio" aria-hidden="true"></span>\n') +
    "</nav>";

  const corpo =
    cabecalhoHtml("../", true) +
    '\n\n  <main id="conteudo" class="container">\n' +
    '    <nav class="trilha-topo" aria-label="Você está em">\n' +
    '      <a href="../index.html">Quiz</a>\n' +
    '      <span aria-hidden="true">/</span>\n' +
    '      <a href="index.html">Biblioteca de estudos</a>\n' +
    '      <span aria-hidden="true">/</span>\n' +
    "      <span>" + escaparHtml(nota.sigla) + "</span>\n" +
    "    </nav>\n\n" +
    '    <div class="layout-nota">\n' +
    '      <article class="artigo">\n' +
    '        <header class="artigo-cabecalho">\n' +
    '          <span class="chip-mod" data-mod="' + nota.mod + '">' + escaparHtml(nota.chip) + "</span>\n" +
    "          <h1>" + escaparHtml(nota.titulo) + "</h1>\n" +
    '          <p class="artigo-meta">' +
    nota.toc.length +
    " tópicos · leitura de " +
    nota.minutos +
    " min · fonte: <code>" +
    escaparHtml(nota.arquivo) +
    "</code></p>\n" +
    "        </header>\n" +
    '        <div class="artigo-conteudo">\n' +
    nota.html +
    "\n        </div>\n" +
    "      </article>\n\n" +
    "      " + sumarioHtml + "\n" +
    "    </div>\n\n" +
    "    " + vizinhoHtml + "\n" +
    "  </main>\n\n" +
    rodapeHtml("../") +
    "\n";

  const arquivoSaida = join(DIR_APOSTILAS, nota.slug + ".html");
  writeFileSync(
    arquivoSaida,
    paginaHtml({
      titulo: nota.titulo + " — Quiz RCC",
      descricao: nota.descricao,
      corpo
    }),
    "utf8"
  );
  paginasEscritas += 1;
});

/* ------------------------------ Capa ------------------------------ */

function cardsHtml() {
  return notasGeradas
    .map(
      (nota) =>
        '        <a class="nota-card" href="' + nota.slug + '.html" data-mod="' + nota.mod + '">\n' +
        '          <span class="nota-card-topo">\n' +
        '            <span class="nota-sigla" aria-hidden="true">' + escaparHtml(nota.sigla) + "</span>\n" +
        '            <h3 class="nota-card-titulo">' + escaparHtml(nota.titulo) + "</h3>\n" +
        "          </span>\n" +
        '          <p class="nota-card-desc">' + escaparHtml(nota.descricao) + "</p>\n" +
        '          <span class="nota-card-meta">' +
        "<span>" + nota.toc.length + " tópicos · " + nota.minutos + " min</span>" +
        '<span class="ler">Ler nota &rarr;</span>' +
        "</span>\n" +
        "        </a>"
    )
    .join("\n\n");
}

const corpoCapa =
  cabecalhoHtml("../") +
  '\n\n  <main id="conteudo" class="container">\n' +
  '    <section class="capa">\n' +
  '      <p class="selo">Biblioteca de estudos</p>\n' +
  "      <h1>Notas de estudo e fontes</h1>\n" +
  "      <p>\n" +
  "        Resumos autorais organizados segundo o Caminho Formativo da Renovação Carismática Católica,\n" +
  "        escritos para servir de base ao banco de perguntas do quiz e para revisão antes ou depois de responder.\n" +
  "      </p>\n" +
  "    </section>\n\n" +
  '    <section class="aviso" aria-labelledby="aviso-titulo">\n' +
  '      <h2 id="aviso-titulo">Por que aqui não há os PDFs oficiais das apostilas?</h2>\n' +
  "      <p>\n" +
  "        As apostilas oficiais do Módulo Básico e da Formação Humana são publicações comerciais da\n" +
  "        <strong>Editora RCC Brasil</strong> e não são distribuídas gratuitamente. Nenhum livro oficial foi\n" +
  "        baixado ou reproduzido aqui: estas notas são <strong>sínteses originais</strong>, feitas a partir de\n" +
  "        fontes públicas (página oficial do Caminho Formativo, slides e roteiros divulgados publicamente,\n" +
  "        documentos da Igreja e referências públicas sobre os módulos). Para estudar pelas apostilas\n" +
  "        oficiais, adquira-as nos canais oficiais:\n" +
  "      </p>\n" +
  '      <div class="aviso-acoes">\n' +
  '        <a class="botao botao-primario" href="https://lojarccbrasil.com.br/categoria-produto/loja-rccbrasil/editora-rccbrasil/apostilas/" target="_blank" rel="noopener noreferrer">Loja RCC Brasil — Apostilas &#8599;</a>\n' +
  '        <a class="botao botao-secundario" href="https://rccbrasil.org.br/caminho-formativo/" target="_blank" rel="noopener noreferrer">Caminho Formativo oficial &#8599;</a>\n' +
  "      </div>\n" +
  "    </section>\n\n" +
  '    <div class="secao-titulo">\n' +
  "      <h2>Trilhas de estudo</h2>\n" +
  "      <span>" + notasGeradas.length + " notas · Módulo Básico, Formação Humana, Encontros e Subsídios</span>\n" +
  "    </div>\n" +
  '    <div class="grade-notas">\n' +
  cardsHtml() +
  "\n    </div>\n\n" +
  '    <section class="estrutura" aria-labelledby="estrutura-titulo">\n' +
  '      <h2 id="estrutura-titulo">Estrutura do Caminho Formativo</h2>\n' +
  '      <div class="estrutura-grade">\n' +
  "        <div>\n" +
  "          <h3>Módulo Básico (MB)</h3>\n" +
  "          <ol>\n" +
  "            <li>Identidade da RCC — <em>Um dom de Deus para a Igreja</em></li>\n" +
  "            <li>Jesus, Senhor e Mestre, e Vida no Espírito</li>\n" +
  "            <li>Grupo de Oração</li>\n" +
  "            <li>Vida de Oração</li>\n" +
  "            <li>Carismas, Dons do Espírito</li>\n" +
  "            <li>Igreja</li>\n" +
  "          </ol>\n" +
  "        </div>\n" +
  "        <div>\n" +
  "          <h3>Formação Humana (Vida Cristã)</h3>\n" +
  "          <ul>\n" +
  "            <li>Vida Cristã — Formação Humana 1</li>\n" +
  "            <li>Vida Cristã — Formação Humana 2</li>\n" +
  "            <li>Encontros clássicos: Encontro com Deus, comigo mesmo e com os outros</li>\n" +
  "          </ul>\n" +
  "          <p class=\"estrutura-nota\">\n" +
  "            Além desses, a RCC Brasil trabalha formações específicas por ministério (música, pregação,\n" +
  "            intercessão, cura e libertação, formação) e a formação de líderes e servos.\n" +
  "          </p>\n" +
  "        </div>\n" +
  "      </div>\n" +
  "    </section>\n\n" +
  '    <section class="estrutura" aria-labelledby="ferramenta-titulo">\n' +
  '      <h2 id="ferramenta-titulo">Ferramenta de autoconhecimento</h2>\n' +
  '      <p class="estrutura-nota" style="margin-top:0">\n' +
  "        Quer se conhecer melhor? Faça o <strong>Teste de Temperamento</strong>: são 10 perguntas rápidas para\n" +
  "        reconhecer o temperamento predominante (colérico, sanguíneo, melancólico ou fleumático) e refletir\n" +
  "        sobre dons e desafios — um instrumento de autoconhecimento, não um diagnóstico.\n" +
  "      </p>\n" +
  '      <p style="margin:14px 0 0"><a class="botao botao-primario" href="../ferramentas/teste-de-temperamento.html">Fazer o Teste de Temperamento &rarr;</a></p>\n' +
  "    </section>\n\n" +
  '    <p class="estrutura-nota">\n' +
  "      Parte das notas de Formação Humana 2, Processo Formativo, Sagrado Magistério, Santa Missa e\n" +
  "      Magnifica Humanitas tem como referência complementar os subsídios de\n" +
  '      <a href="https://agendaparoquial.com.br/alexandrecosta/" target="_blank" rel="noopener noreferrer">Alexandre Costa — Formação Continuada</a>,\n' +
  "      sempre em síntese autoral e sem reprodução integral do material.\n" +
  "    </p>\n\n" +
  '    <p class="estrutura-nota">\n' +
  "      Observação: o quiz é um instrumento de estudo e revisão. Não substitui a leitura das apostilas\n" +
  "      oficiais, o acompanhamento da equipe de formação da sua diocese nem o discernimento da Igreja.\n" +
  "    </p>\n" +
  "  </main>\n\n" +
  rodapeHtml("../") +
  "\n";

writeFileSync(
  join(DIR_APOSTILAS, "index.html"),
  paginaHtml({
    titulo: "Biblioteca de estudos — Quiz RCC",
    descricao:
      "Notas de estudo autorais sobre o Módulo Básico, a Formação Humana e os Encontros da RCC, com links para as apostilas oficiais.",
    corpo: corpoCapa
  }),
  "utf8"
);

console.log(
  "Geradas " + paginasEscritas + " notas + apostilas/index.html a partir de " + NOTAS.length + " arquivos Markdown."
);
