# Quiz RCC — Formação para Servos

Quiz interativo, em português do Brasil, baseado no conteúdo do **Módulo Básico**, da **Formação Humana (Vida Cristã 1 e 2)** e dos **Encontros clássicos de Formação Humana** da Renovação Carismática Católica.

O site é estático e autocontido: **não precisa de instalação, build nem servidor**. Também funciona como **PWA instalável** e continua disponível offline depois de aberto uma vez.

## Como abrir

- **Jeito mais simples:** dê dois cliques em `index.html` (abre no navegador).
- Ou rode um servidor local na pasta do projeto:

  ```bash
  python3 -m http.server 8080
  ```

  e acesse <http://localhost:8080>.

## O que o quiz faz

- **Trilhas:** *Temas Essenciais para o Servo* (padrão), *Todos os temas*, cada módulo separadamente e, quando há erros registrados, a trilha dinâmica **Treinar meus erros**.
- **Banco de 264 perguntas:** quando o ciclo chega à última pergunta, um novo ciclo embaralhado é acrescentado automaticamente, sem repetir a pergunta imediatamente anterior. Na correção entram apenas as perguntas que você chegou a ver (até a mais distante alcançada); o restante do ciclo não conta como "em branco".
- **Correção só no final:** durante o quiz nenhum acerto ou erro é revelado. Você só vê:
  - a pergunta atual;
  - quantas perguntas já foram respondidas;
  - quais perguntas do navegador estão respondidas ou em branco.
- **Respostas livres:** pode voltar, pular, deixar perguntas em branco, trocar a alternativa ou desmarcar uma resposta antes de finalizar. A finalização passa por uma confirmação que informa quantas perguntas ficaram em branco.
- **Resultado final:** acertos, erros, em branco e aproveitamento, seguidos da revisão de cada pergunta:
  - a sua resposta errada aparece em **vermelho**;
  - a resposta correta aparece em **verde**;
  - há filtros para ver *Todas*, *Erradas*, *Em branco* ou *Acertos*;
  - cada pergunta mostra a explicação, a referência e um link **"Estudar este tema na biblioteca"** para a nota correspondente;
  - quando a tentativa mistura módulos, aparece o **desempenho por módulo** naquela tentativa;
  - botões **Imprimir / salvar em PDF** (layout de impressão dedicado, só com o resultado) e **Compartilhar resultado** (Web Share API com fallback de cópia para a área de transferência).
- **Alternativas embaralhadas:** por padrão, a ordem das alternativas é sorteada a cada pergunta (o gabarito é ajustado junto). A opção pode ser desativada na tela inicial e a preferência fica salva.
- **Caderno de erros, histórico e retomada:** tudo fica salvo apenas no `localStorage` deste navegador (sem cadastro nem envio de dados):
  - **Meu progresso** (botão no cabeçalho): resumo, desempenho por módulo, caderno de erros e histórico dos últimos 30 quizzes;
  - uma pergunta entra no **caderno de erros** ao ser errada e sai ao ser acertada depois (também é possível removê-la manualmente ou limpar o caderno);
  - o quiz em andamento é salvo a cada resposta: ao voltar à tela inicial aparece o aviso **"Quiz em andamento"** com *Continuar* ou *Descartar*; sair do quiz não apaga as respostas salvas;
  - ações para limpar caderno e apagar histórico/desempenho com confirmação.
- **Modo apresentação (grupo):** botão *Apresentar em grupo* na tela inicial. Usa a trilha selecionada em uma única passada embaralhada, sem pontuação e sem gravar nada no histórico: pergunta em destaque, alternativas em lista, botão **Mostrar resposta** (revela a correta, a explicação e a referência), navegação anterior/próxima e **cronômetro de discussão** (1, 2, 3 ou 5 minutos, com iniciar/pausar/zerar). Atalhos: `←`/`→` navegam e `R` revela.
- **Acessibilidade e teclado:**
  - no quiz: `1`–`4` ou `A`–`D` selecionam a alternativa e `←`/`→` navegam entre perguntas;
  - `Tab`/`Enter` funcionam normalmente; o modal prende o foco e fecha com `Esc`;
  - **ferramentas de acessibilidade** (widget flutuante "Acessibilidade", disponível no quiz e na Biblioteca de estudos): **tamanho do texto** (100% a 150%), **alto contraste**, **leitura facilitada** (fonte sem serifa e mais espaçada) e **reduzir animações**. As preferências ficam salvas no navegador; na primeira visita o alto contraste e a redução de animações respeitam as preferências do sistema (`prefers-contrast` e `prefers-reduced-motion`);
  - foco visível, atributos ARIA e textos de status para leitores de tela.
- **PWA / offline:** `manifest.webmanifest`, ícones em `icones/` e service worker (`service-worker.js`) que guarda em cache o quiz, os estilos, os scripts e todas as páginas da Biblioteca de estudos. Depois da primeira visita, o site funciona offline; quando o navegador oferece instalação, aparece o botão **Instalar app** no cabeçalho. Um aviso é exibido quando o dispositivo fica sem conexão.

## Trilhas e quantidade de perguntas

| Trilha | Perguntas | Essenciais |
|---|---:|---:|
| ★ Temas Essenciais para o Servo | 95 | 95 |
| ∞ Todos os temas | 264 | 95 |
| MB1 — Identidade da RCC | 30 | 13 |
| MB2 — Jesus, Senhor e Mestre | 24 | 9 |
| MB3 — Grupo de Oração | 28 | 8 |
| MB4 — Vida de Oração | 26 | 8 |
| MB5 — Carismas, Dons do Espírito | 32 | 11 |
| MB6 — Igreja | 28 | 10 |
| FH1 — Vida Cristã / Formação Humana 1 | 32 | 12 |
| FH2 — Vida Cristã / Formação Humana 2 | 32 | 12 |
| RET — Encontros de Formação Humana | 32 | 12 |

Os temas marcados como **essenciais** (flag `essencial: true`) foram selecionados por serem considerados indispensáveis para quem serve na RCC: identidade e eclesialidade, Senhorio de Jesus, vida no Espírito, oração, carismas, Grupo de Oração, Igreja e vida fraterna.

## Estrutura dos arquivos

```
quiz-rcc/
├── index.html                 # telas: início, quiz, grupo, resultado, progresso e modal
├── styles.css                 # visual (paleta quente de Pentecostes, responsivo, impressão)
├── acessibilidade.css         # widget de acessibilidade, alto contraste, leitura facilitada
├── acessibilidade.js          # lógica do widget de acessibilidade (quiz e biblioteca)
├── perguntas.js               # MODULOS, TRILHAS e BANCO_PERGUNTAS (264 questões)
├── app.js                     # lógica: trilhas, ciclos, correção, progresso, grupo, sessão
├── manifest.webmanifest       # manifesto PWA
├── service-worker.js          # cache offline do quiz e da biblioteca
├── pwa.js                     # registro do service worker, instalação e aviso offline
├── icones/                    # ícones do app (SVG de origem + PNGs 192/512/180)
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

O link "Biblioteca de estudos e fontes" no rodapé do quiz abre `apostilas/index.html`, uma página no mesmo visual do quiz que apresenta as notas por trilha e leva a uma página formatada para cada nota (com sumário lateral, tempo de leitura e navegação anterior/próxima). As páginas da biblioteca também carregam o widget de acessibilidade e o suporte a PWA/offline, e cada resultado do quiz linka para a nota do módulo correspondente.

Os arquivos `.md` em `apostilas/` continuam sendo a fonte do conteúdo. Depois de editar qualquer um deles, regenere as páginas HTML com:

```bash
node scripts/gerar-apostilas.mjs
```

## Dados salvos no navegador e PWA

- `quiz-rcc:dados:v1` — histórico (últimos 30 quizzes), estatísticas por pergunta (para o caderno de erros e o desempenho por módulo), sessão em andamento e preferências.
- `quiz-rcc:acessibilidade:v1` — preferências do widget de acessibilidade (fonte, contraste, leitura facilitada, movimento reduzido).

Nada é enviado a servidores; para apagar, use as ações em **Meu progresso** ou limpe os dados do site no navegador.

Ao publicar mudanças nos arquivos estáticos, incremente a constante `VERSAO` em `service-worker.js` (por exemplo, `quiz-rcc-v1` → `quiz-rcc-v2`) para que os navegadores substituam o cache antigo.

## Como adicionar ou editar perguntas

Abra `perguntas.js` e acrescente um objeto no final do array `window.BANCO_PERGUNTAS` (ou junto ao bloco do módulo), mantendo os campos:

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

## Contato

Sugestões, correções ou problemas: **quizrcc@duck.com** — endereço neutro criado com o DuckDuckGo Email Protection, que encaminha as mensagens para a caixa de entrada do mantenedor sem expor o e-mail pessoal no site. O alias é de recebimento/encaminhamento: respostas enviadas diretamente do Gmail saem com o endereço pessoal, salvo configuração de envio próprio no provedor.

## Fontes e observação sobre as apostilas

As apostilas oficiais do Módulo Básico e da Formação Humana são produtos comerciais da **Editora RCC Brasil** — **não são domínio público e não foram baixadas nem redistribuídas aqui**. O banco de perguntas é **autoral**, elaborado a partir de:

- páginas e materiais públicos da RCC Brasil (<https://rccbrasil.org.br/caminho-formativo/>);
- apresentações e roteiros de ensino divulgados publicamente;
- documentos da Igreja Católica (Escritura, Catecismo, *Lumen Gentium*, *Christifideles Laici*, *Gaudium et Spes*, *Fides et Ratio*, *Fratelli Tutti*, entre outros).

Na pasta [`apostilas/`](apostilas/README.md) estão **resumos de estudo originais** criados para este projeto, o mapa do Caminho Formativo e os links para adquirir as apostilas oficiais:

- Loja RCC Brasil — Apostilas: <https://lojarccbrasil.com.br/categoria-produto/loja-rccbrasil/editora-rccbrasil/apostilas/>

> O quiz é um instrumento de estudo e revisão. Não substitui a leitura das apostilas oficiais, o acompanhamento da equipe de formação da sua diocese nem o discernimento da Igreja.
