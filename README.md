# Quiz RCC — Formação para Servos

Quiz interativo, em português do Brasil, baseado no conteúdo do **Módulo Básico**, da **Formação Humana (Vida Cristã 1 e 2)** e dos **Encontros clássicos de Formação Humana** da Renovação Carismática Católica.

O site é estático e autocontido: **não precisa de instalação, build nem servidor**.

## Como abrir

- **Jeito mais simples:** dê dois cliques em `index.html` (abre no navegador).
- Ou rode um servidor local na pasta do projeto:

  ```bash
  python3 -m http.server 8080
  ```

  e acesse <http://localhost:8080>.

## O que o quiz faz

- **Trilhas:** *Temas Essenciais para o Servo* (padrão), *Todos os temas* e cada módulo separadamente.
- **Banco de 238 perguntas:** quando o ciclo chega à última pergunta, um novo ciclo embaralhado é acrescentado automaticamente, sem repetir a pergunta imediatamente anterior. Na correção entram apenas as perguntas que você chegou a ver (até a mais distante alcançada); o restante do ciclo não conta como "em branco".
- **Correção só no final:** durante o quiz nenhum acerto ou erro é revelado. Você só vê:
  - a pergunta atual;
  - quantas perguntas já foram respondidas;
  - quais perguntas do navegador estão respondidas ou em branco.
- **Respostas livres:** pode voltar, pular, deixar perguntas em branco, trocar a alternativa ou desmarcar uma resposta antes de finalizar. A finalização passa por uma confirmação que informa quantas perguntas ficaram em branco.
- **Resultado final:** acertos, erros, em branco e aproveitamento, seguidos da revisão de cada pergunta:
  - a sua resposta errada aparece em **vermelho**;
  - a resposta correta aparece em **verde**;
  - há filtros para ver *Todas*, *Erradas*, *Em branco* ou *Acertos*;
  - cada pergunta mostra a explicação e a referência de estudo.
- **Alternativas embaralhadas:** por padrão, a ordem das alternativas é sorteada a cada pergunta (o gabarito é ajustado junto). A opção pode ser desativada na tela inicial.
- **Acessibilidade e teclado:**
  - `1`–`4` ou `A`–`D` selecionam a alternativa;
  - `←` e `→` navegam entre perguntas;
  - `Tab`/`Enter` funcionam normalmente; o modal prende o foco e fecha com `Esc`;
  - foco visível, atributos ARIA, contraste alto e respeito a `prefers-reduced-motion`.

## Trilhas e quantidade de perguntas

| Trilha | Perguntas | Essenciais |
|---|---:|---:|
| ★ Temas Essenciais para o Servo | 82 | 82 |
| ∞ Todos os temas | 238 | 82 |
| MB1 — Identidade da RCC | 30 | 13 |
| MB2 — Jesus, Senhor e Mestre | 24 | 9 |
| MB3 — Grupo de Oração | 28 | 8 |
| MB4 — Vida de Oração | 26 | 8 |
| MB5 — Carismas, Dons do Espírito | 32 | 11 |
| MB6 — Igreja | 28 | 10 |
| FH1 — Vida Cristã / Formação Humana 1 | 24 | 6 |
| FH2 — Vida Cristã / Formação Humana 2 | 22 | 7 |
| RET — Encontros de Formação Humana | 24 | 10 |

Os temas marcados como **essenciais** (flag `essencial: true`) foram selecionados por serem considerados indispensáveis para quem serve na RCC: identidade e eclesialidade, Senhorio de Jesus, vida no Espírito, oração, carismas, Grupo de Oração, Igreja e vida fraterna.

## Estrutura dos arquivos

```
quiz-rcc/
├── index.html                 # estrutura das telas (início, quiz, resultado, modal)
├── styles.css                 # visual (paleta quente de Pentecostes, responsivo)
├── perguntas.js               # MODULOS, TRILHAS e BANCO_PERGUNTAS (238 questões)
├── app.js                     # lógica: trilhas, ciclos de perguntas, navegação, correção
├── vercel.json                # redireciona /apostilas/README.md para a biblioteca
├── README.md                  # este arquivo
├── scripts/
│   └── gerar-apostilas.mjs    # gera as páginas HTML da biblioteca a partir dos .md
└── apostilas/                 # notas de estudo originais e fontes
    ├── README.md              # apresentação e links das apostilas oficiais
    ├── 00-visao-geral.md … 09-encontros-formacao-humana.md   # fontes em Markdown
    ├── notas.css              # visual das páginas da biblioteca
    ├── index.html             # capa da Biblioteca de estudos
    └── 00-visao-geral.html … 09-encontros-formacao-humana.html  # páginas geradas
```

## Biblioteca de estudos

O link "Biblioteca de estudos e fontes" no rodapé do quiz abre `apostilas/index.html`, uma página no mesmo visual do quiz que apresenta as notas por trilha e leva a uma página formatada para cada nota (com sumário lateral, tempo de leitura e navegação anterior/próxima).

Os arquivos `.md` em `apostilas/` continuam sendo a fonte do conteúdo. Depois de editar qualquer um deles, regenere as páginas HTML com:

```bash
node scripts/gerar-apostilas.mjs
```

## Como adicionar ou editar perguntas

Abra `perguntas.js` e acrescente um objeto no final do array `window.BANCO_PERGUNTAS`, mantendo os campos:

```js
{
  id: "gr-29",                  // único
  modulo: "grupo",              // identidade | jesus | grupo | oracao | carismas | igreja | fh1 | fh2 | retiros
  tema: "Grupo de Perseverança",
  essencial: false,             // true entra na trilha "Temas Essenciais para o Servo"
  pergunta: "Enunciado da pergunta?",
  opcoes: ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D"],
  resposta: 1,                  // índice de 0 a 3 da alternativa correta em "opcoes"
  explicacao: "Comentário exibido somente na correção final.",
  referencia: "MB3 — Grupo de Oração (tema)"
}
```

Depois recarregue a página. Os contadores das trilhas são recalculados automaticamente. Para validar o arquivo:

```bash
node --check perguntas.js
node --check app.js
```

## Fontes e observação sobre as apostilas

As apostilas oficiais do Módulo Básico e da Formação Humana são produtos comerciais da **Editora RCC Brasil** — **não são domínio público e não foram baixadas nem redistribuídas aqui**. O banco de perguntas é **autoral**, elaborado a partir de:

- páginas e materiais públicos da RCC Brasil (<https://rccbrasil.org.br/caminho-formativo/>);
- apresentações e roteiros de ensino divulgados publicamente;
- documentos da Igreja Católica (Escritura, Catecismo, *Lumen Gentium*, *Christifideles Laici*, *Gaudium et Spes*, *Fides et Ratio*, *Fratelli Tutti*, entre outros).

Na pasta [`apostilas/`](apostilas/README.md) estão **resumos de estudo originais** criados para este projeto, o mapa do Caminho Formativo e os links para adquirir as apostilas oficiais:

- Loja RCC Brasil — Apostilas: <https://lojarccbrasil.com.br/categoria-produto/loja-rccbrasil/editora-rccbrasil/apostilas/>

> O quiz é um instrumento de estudo e revisão. Não substitui a leitura das apostilas oficiais, o acompanhamento da equipe de formação da sua diocese nem o discernimento da Igreja.
