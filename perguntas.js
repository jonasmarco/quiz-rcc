/*
 * Quiz RCC — banco de perguntas original
 * ------------------------------------------------------------------
 * Perguntas autorais elaboradas a partir de fontes públicas da RCC Brasil
 * e da doutrina católica (ver README.md). As apostilas oficiais são
 * comercializadas pela Editora RCC Brasil e não são redistribuídas aqui.
 *
 * Estrutura de cada pergunta:
 *   id          -> identificador único
 *   modulo      -> identidade | jesus | grupo | oracao | carismas | igreja | fh1 | fh2 | retiros
 *   tema        -> subtema dentro do módulo
 *   essencial   -> true para a trilha "Temas Essenciais para o Servo"
 *   pergunta    -> enunciado
 *   opcoes      -> exatamente 4 alternativas
 *   resposta    -> índice (0 a 3) da alternativa correta em "opcoes"
 *   explicacao  -> comentário exibido somente na correção final
 *   referencia  -> origem do conteúdo
 *
 * Para adicionar perguntas, basta incluir novos objetos no array
 * BANCO_PERGUNTAS mantendo estes campos.
 */
window.MODULOS = {
  "identidade": {
    "sigla": "MB1",
    "nome": "Identidade da RCC",
    "curto": "Identidade"
  },
  "jesus": {
    "sigla": "MB2",
    "nome": "Jesus, Senhor e Mestre",
    "curto": "Jesus"
  },
  "grupo": {
    "sigla": "MB3",
    "nome": "Grupo de Oração",
    "curto": "Grupo de Oração"
  },
  "oracao": {
    "sigla": "MB4",
    "nome": "Vida de Oração",
    "curto": "Oração"
  },
  "carismas": {
    "sigla": "MB5",
    "nome": "Carismas, Dons do Espírito",
    "curto": "Carismas"
  },
  "igreja": {
    "sigla": "MB6",
    "nome": "Igreja",
    "curto": "Igreja"
  },
  "fh1": {
    "sigla": "FH1",
    "nome": "Vida Cristã — Formação Humana 1",
    "curto": "Formação Humana 1"
  },
  "fh2": {
    "sigla": "FH2",
    "nome": "Vida Cristã — Formação Humana 2",
    "curto": "Formação Humana 2"
  },
  "retiros": {
    "sigla": "RET",
    "nome": "Encontros de Formação Humana",
    "curto": "Encontros (Retiros)"
  },
  "processo": {
    "sigla": "PF",
    "nome": "Processo Formativo (Cartilha RCC)",
    "curto": "Processo Formativo"
  },
  "ff3": {
    "sigla": "FF3",
    "nome": "Formação de Formadores 3 — Sagrado Magistério",
    "curto": "Sagrado Magistério"
  },
  "missa": {
    "sigla": "SM",
    "nome": "A Santa Missa",
    "curto": "Santa Missa"
  },
  "magnifica": {
    "sigla": "MH",
    "nome": "Magnifica Humanitas (Papa Leão XIV)",
    "curto": "Magnifica Humanitas"
  }
};

window.TRILHAS = [
  {
    "id": "essenciais",
    "tipo": "essenciais",
    "sigla": "★",
    "nome": "Temas Essenciais para o Servo",
    "descricao": "Seleção do que é indispensável para quem serve na RCC: identidade, senhorio de Jesus, oração, carismas, grupo de oração, Igreja e vida fraterna."
  },
  {
    "id": "todos",
    "tipo": "todos",
    "sigla": "∞",
    "nome": "Todos os temas",
    "descricao": "Banco completo: Módulo Básico, Formação Humana 1 e 2 e os Encontros clássicos."
  },
  {
    "id": "identidade",
    "tipo": "modulo",
    "moduloId": "identidade",
    "sigla": "MB1",
    "nome": "Identidade da RCC",
    "descricao": "Quem somos, espiritualidade trinitária, Batismo no Espírito Santo, novo Pentecostes e eclesialidade."
  },
  {
    "id": "jesus",
    "tipo": "modulo",
    "moduloId": "jesus",
    "sigla": "MB2",
    "nome": "Jesus, Senhor e Mestre",
    "descricao": "Senhorio de Jesus, discipulado, intimidade com o Mestre, auxílio do Espírito Santo e vida no Espírito."
  },
  {
    "id": "grupo",
    "tipo": "modulo",
    "moduloId": "grupo",
    "sigla": "MB3",
    "nome": "Grupo de Oração",
    "descricao": "A célula fundamental da RCC: núcleo de serviço, reunião de oração e Grupo de Perseverança."
  },
  {
    "id": "oracao",
    "tipo": "modulo",
    "moduloId": "oracao",
    "sigla": "MB4",
    "nome": "Vida de Oração",
    "descricao": "A oração como diálogo de amor, formas de orar, caminho da oração e a proposta de ser amigo de Deus."
  },
  {
    "id": "carismas",
    "tipo": "modulo",
    "moduloId": "carismas",
    "sigla": "MB5",
    "nome": "Carismas, Dons do Espírito",
    "descricao": "Os nove carismas, dons infusos e efusos, e o exercício ordenado dos dons para a edificação da Igreja."
  },
  {
    "id": "igreja",
    "tipo": "modulo",
    "moduloId": "igreja",
    "sigla": "MB6",
    "nome": "Igreja",
    "descricao": "A Igreja como mistério e comunhão, marcas, história, sacramentos e o leigo comprometido."
  },
  {
    "id": "fh1",
    "tipo": "modulo",
    "moduloId": "fh1",
    "sigla": "FH1",
    "nome": "Vida Cristã — Formação Humana 1",
    "descricao": "Quem é o homem, vocação à união com Deus, o homem novo em Cristo e a iluminação da mente."
  },
  {
    "id": "fh2",
    "tipo": "modulo",
    "moduloId": "fh2",
    "sigla": "FH2",
    "nome": "Vida Cristã — Formação Humana 2",
    "descricao": "Vida fraterna, afetividade, ética e moral, vida fraterna em sociedade e caridade."
  },
  {
    "id": "retiros",
    "tipo": "modulo",
    "moduloId": "retiros",
    "sigla": "RET",
    "nome": "Encontros de Formação Humana",
    "descricao": "Encontro com Deus, Encontro comigo mesmo e Encontro com os outros."
  },
  {
    "id": "processo",
    "tipo": "modulo",
    "moduloId": "processo",
    "sigla": "PF",
    "nome": "Processo Formativo (Cartilha RCC)",
    "descricao": "Fundamento, três fases — querigmática, catequética e serviço —, Grupo de Perseverança e acompanhamento."
  },
  {
    "id": "ff3",
    "tipo": "modulo",
    "moduloId": "ff3",
    "sigla": "FF3",
    "nome": "Formação de Formadores 3 — Sagrado Magistério",
    "descricao": "Revelação, Tradição e Magistério, infalibilidade, Concílio Vaticano II, seus documentos e os Papas recentes."
  },
  {
    "id": "missa",
    "tipo": "modulo",
    "moduloId": "missa",
    "sigla": "SM",
    "nome": "A Santa Missa",
    "descricao": "Sentido da Missa, Ritos Iniciais, Liturgia da Palavra, Liturgia Eucarística, Presença Real e milagres eucarísticos."
  },
  {
    "id": "magnifica",
    "tipo": "modulo",
    "moduloId": "magnifica",
    "sigla": "MH",
    "nome": "Magnifica Humanitas (Papa Leão XIV)",
    "descricao": "Babel e Jerusalém, método da Igreja, Doutrina Social, riscos da inteligência artificial e dignidade humana."
  }
];

window.BANCO_PERGUNTAS = [
  {
    id: "id-01", modulo: "identidade", tema: "Ofensiva Nacional", essencial: true,
    pergunta: "Segundo o módulo Identidade da RCC, o que é a Ofensiva Nacional?",
    opcoes: [
      "Um plano de ação inspirado por Deus no qual todas as expressões da RCC agem em conjunto, como um corpo orgânico.",
      "Um conjunto de regras disciplinares aplicadas somente aos coordenadores nacionalmente.",
      "Um método de pregação reservado apenas aos bispos e sacerdotes.",
      "Uma campanha de arrecadação de fundos para manter as dioceses."
    ],
    resposta: 0,
    explicacao: "A Ofensiva Nacional é um plano de ação inspirado por Deus, em que todas as expressões da Renovação agem em conjunto, como um corpo orgânico: cada uma cumpre seu serviço particular em vista da evangelização.",
    referencia: "MB1 — Identidade da RCC (Ofensiva Nacional)"
  },

  {
    id: "id-02", modulo: "identidade", tema: "Ofensiva Nacional", essencial: true,
    pergunta: "Quais são os três princípios da Ofensiva Nacional da RCC?",
    opcoes: [
      "Hierarquia, disciplina e obediência.",
      "Unidade, identidade e missão.",
      "Louvor, profecia e cura.",
      "Oração, jejum e esmola.",
    ],
    resposta: 1,
    explicacao: "São três os princípios da Ofensiva Nacional: unidade, identidade e missão. Deles jamais se pode desistir.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-03", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "No princípio da unidade, qual palavra de Jesus é destacada como razão para buscar a unidade?",
    opcoes: [
      "“Para que todos sejam um, assim como tu, Pai, estás em mim e eu em ti, para que o mundo creia que tu me enviaste.”",
      "“Onde dois ou três estiverem reunidos em meu nome, estarei no meio deles.”",
      "“Deixai crescer o joio e o trigo até a colheita.”",
      "“Quem não está comigo está contra mim.”"
    ],
    resposta: 0,
    explicacao: "A unidade é pedida por Jesus em Jo 17,21 para que o mundo creia. O material lembra que a unidade é dom e mandamento, e exige renúncia a interesses pessoais, orgulho e egoísmo.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-04", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "O princípio da identidade, na Ofensiva Nacional, significa:",
    opcoes: [
      "Conhecer com clareza quem somos, o carisma que Deus deu à RCC e qual é a nossa missão, sem nos confundirmos com outros movimentos.",
      "Adotar as práticas e a espiritualidade de outros movimentos, para ampliar a atuação da RCC.",
      "Preservar o nome e os símbolos da RCC, sem atenção ao carisma e à missão recebidos.",
      "Exigir dos membros uniformes e fórmulas padronizadas nas reuniões de oração."
    ],
    resposta: 0,
    explicacao: "Identidade, na Ofensiva Nacional, é saber quem somos e qual carisma Deus confiou à RCC, cultivando o que é próprio de sua espiritualidade.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-05", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "Qual palavra de Jesus fundamenta o princípio da missão na Ofensiva Nacional?",
    opcoes: [
      "“Permanecei em mim e eu permanecerei em vós” (Jo 15,4).",
      "“Vinde a mim todos vós que estais cansados” (Mt 11,28).",
      "“Amarás o teu próximo como a ti mesmo” (Mc 12,31).",
      "“Ide por todo o mundo e pregai o Evangelho a toda criatura” (Mc 16,15).",
    ],
    resposta: 3,
    explicacao: "A missão nasce do envio de Jesus: anunciar o Evangelho a toda criatura. O objetivo da Ofensiva é colocar a Renovação em marcha, na unidade, para evangelizar e formar.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-06", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "Qual é o objetivo da Ofensiva Nacional, segundo o módulo Identidade?",
    opcoes: [
      "Criar uma nova Igreja paralela à hierarquia católica.",
      "Colocar a Renovação em marcha, na unidade, reunindo todas as suas expressões, revitalizando sua identidade e evangelizando e formando.",
      "Substituir o trabalho das paróquias nas comunidades.",
      "Promover exclusivamente eventos de massa com grandes pregadores."
    ],
    resposta: 1,
    explicacao: "A Ofensiva Nacional visa colocar a Renovação em marcha, na unidade, de modo coeso, revitalizando aquilo que é sua identidade, com o fim de evangelizar e formar discípulos.",
    referencia: "MB1 — Identidade da RCC (Objetivo da Ofensiva Nacional)"
  },

  {
    id: "id-07", modulo: "identidade", tema: "Espiritualidade da RCC", essencial: true,
    pergunta: "No estudo da Identidade, como se define espiritualidade?",
    opcoes: [
      "Uma técnica de meditação que busca o bem-estar emocional.",
      "Um carisma reservado aos sacerdotes e religiosos.",
      "Um conjunto de práticas religiosas opcionais que cada pessoa escolhe livremente.",
      "Um modo específico de responder ao chamado de Deus e de colaborar no seu plano de salvação.",
    ],
    resposta: 3,
    explicacao: "Espiritualidade é uma forma específica de responder ao chamado de Deus e de colaborar no seu plano de salvação — um modo concreto de se relacionar com Deus, com a Igreja e com as pessoas.",
    referencia: "MB1 — Identidade da RCC (Espiritualidade da RCC)"
  },

  {
    id: "id-08", modulo: "identidade", tema: "Espiritualidade da RCC", essencial: true,
    pergunta: "Como é caracterizada a espiritualidade da Renovação Carismática Católica?",
    opcoes: [
      "É uma espiritualidade centrada apenas na pessoa do Espírito Santo, sem relação com o Pai e o Filho.",
      "É uma espiritualidade puramente emocional, sem fundamento doutrinal.",
      "É uma espiritualidade trinitária, nascida de uma experiência pentecostal, que reaviva o Batismo sacramental e nos torna dóceis às moções do Espírito Santo.",
      "É uma espiritualidade exclusivamente mariana, que dispensa a oração a Jesus."
    ],
    resposta: 2,
    explicacao: "A espiritualidade da RCC é trinitária: nasce de uma experiência pentecostal de encontro com o Pai, na pessoa do Filho, pelo Espírito Santo; reaviva o Batismo sacramental e nos torna dóceis às suas moções.",
    referencia: "MB1 — Identidade da RCC (Espiritualidade da RCC)"
  },

  {
    id: "id-09", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "O que é o Batismo no Espírito Santo?",
    opcoes: [
      "Um rito paralelo à Confirmação, criado pela RCC no século XX.",
      "Uma experiência emocional que dispensa a vida sacramental e a oração.",
      "Um oitavo sacramento que substitui o sacramento do Batismo.",
      "Uma efusão do Espírito Santo que renova e atualiza a graça do Batismo sacramental, tornando-nos dóceis ao Espírito e aptos a produzir seus frutos.",
    ],
    resposta: 3,
    explicacao: "O Batismo no Espírito Santo não é um sacramento novo: é a efusão do Espírito prometida por Cristo, ordenada ao Batismo sacramental, que renova a graça recebida e nos plenifica do Espírito.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-10", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Qual é a finalidade do Batismo no Espírito Santo, conforme o módulo Identidade?",
    opcoes: [
      "Plenificar-nos do Espírito Santo; tudo mais na vida cristã decorre dessa plenitude.",
      "Tornar a pessoa imune a tentações e sofrimentos.",
      "Conceder apenas experiências emocionais passageiras.",
      "Garantir prosperidade material e sucesso profissional."
    ],
    resposta: 0,
    explicacao: "A finalidade do Batismo no Espírito Santo é nos plenificar do Espírito Santo. Dessa plenitude decorrem o despertar do dom do Espírito, os carismas, a filiação divina, a vida em comunidade, a conversão e a caridade.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-11", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Para os católicos que já receberam o Batismo sacramental, qual é o primeiro fruto da efusão do Espírito?",
    opcoes: [
      "A dispensa da Confirmação e da Eucaristia.",
      "A capacidade de falar todas as línguas humanas.",
      "O “despertar” ou a renovação do Dom do Espírito já recebido no Batismo.",
      "A recepção de um novo nome cristão.",
    ],
    resposta: 2,
    explicacao: "Quem já é batizado já porta o Dom do Espírito. Na efusão, o primeiro fruto é o despertar desse Dom — sua renovação —, colocando em operação a graça batismal.",
    referencia: "MB1 — Identidade da RCC (Frutos do Batismo no Espírito Santo)"
  },

  {
    id: "id-12", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Quem é, segundo a Escritura, Aquele que batiza no Espírito Santo?",
    opcoes: [
      "O próprio cristão, por meio de suas boas obras.",
      "Jesus Cristo, como atestam Mt 3,11, Mc 1,8, Lc 3,16 e Jo 1,33.",
      "Exclusivamente o Papa, em cerimônias solenes.",
      "A comunidade reunida, que transmite o Espírito por imposição de mãos.",
    ],
    resposta: 1,
    explicacao: "Jesus é o Batizador no Espírito Santo (Mt 3,11; Mc 1,8; Lc 3,16; Jo 1,33). Como o Espírito procede do Pai e do Filho, pode-se pedir a efusão a qualquer das Pessoas da Santíssima Trindade.",
    referencia: "MB1 — Identidade da RCC (Jesus, o Batizador)"
  },

  {
    id: "id-13", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Quem pode ser batizado no Espírito Santo?",
    opcoes: [
      "Todos os que creem e desejam recebê-lo, pois Deus é amor e oferece esse dom gratuitamente.",
      "Apenas sacerdotes, diáconos e religiosos.",
      "Somente quem ainda não foi batizado na Igreja Católica.",
      "Somente pessoas de vida impecável, que já mereceram esse dom.",
    ],
    resposta: 0,
    explicacao: "O Espírito Santo é para todos. Deus nos ama porque Ele é amor (1 Jo 4,16), e não por nosso merecimento. A chamada “cultura do merecimento” é um obstáculo que precisa ser superado.",
    referencia: "MB1 — Identidade da RCC (Quem pode ser batizado)"
  },

  {
    id: "id-14", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Quais são as condições humanas apresentadas para receber a efusão do Espírito Santo (cf. At 2,38)?",
    opcoes: [
      "Jejuar quarenta dias e fazer uma peregrinação à Terra Santa.",
      "Pagar o dízimo em dia e frequentar todas as reuniões.",
      "Crer em Jesus, converter-se, batizar-se e receber Jesus.",
      "Ter formação teológica completa e ser aprovado por um conselho.",
    ],
    resposta: 2,
    explicacao: "As condições são: crer em Jesus, converter-se, batizar-se e receber Jesus. Elas não são “barganha”, mas abertura sincera do coração para acolher a graça de Deus.",
    referencia: "MB1 — Identidade da RCC (Condições para ser batizado)"
  },

  {
    id: "id-15", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: true,
    pergunta: "Qual é a “chave” do Batismo no Espírito Santo, segundo Lc 11,13?",
    opcoes: [
      "A participação em um único encontro de oração.",
      "A imposição de mãos feita exclusivamente pelo bispo.",
      "O pedido perseverante: “o Pai do céu dará o Espírito Santo aos que o pedirem”.",
      "O estudo aprofundado da Sagrada Escritura.",
    ],
    resposta: 2,
    explicacao: "A chave é o pedido confiante e perseverante (Lc 11,9-13). A parábola do amigo que insiste à meia-noite ilustra a perseverança de quem pede o Espírito.",
    referencia: "MB1 — Identidade da RCC (Chave do Batismo no Espírito Santo)"
  },

  {
    id: "id-16", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "Quantas vezes é possível pedir e receber o Batismo no Espírito Santo?",
    opcoes: [
      "Somente depois de completar 18 anos.",
      "Quantas vezes for necessário, assim como alimentamos o corpo várias vezes; os Apóstolos receberam o Espírito mais de uma vez.",
      "Uma única vez na vida, pois o sacramento imprime caráter.",
      "Apenas uma vez por ano, na vigília de Pentecostes.",
    ],
    resposta: 1,
    explicacao: "Pede-se comida até ficar saciado; pede-se o Espírito até ficarmos encharcados d’Ele. A Escritura mostra os Apóstolos recebendo o Espírito Santo mais de uma vez (At 2; At 4,31).",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-17", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "Qual conjunto de sinais é apresentado no módulo como indício de que estamos vazios do Espírito Santo?",
    opcoes: [
      "Aumento da fé, da caridade e da paz interior.",
      "Mornidão, atividades religiosas pesadas, dificuldade de perdoar, perda do entusiasmo e da vontade de orar.",
      "Desejo constante de louvar e de servir aos irmãos.",
      "Alegria, entusiasmo, facilidade para perdoar e desejo de orar."
    ],
    resposta: 1,
    explicacao: "Quando estamos vazios do Espírito, ficamos mornos: as atividades religiosas pesam, trocamos louvores por lamúrias, o perdão se torna esforço sobre-humano e perdemos o entusiasmo e a vontade de orar.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-18", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "Qual lista corresponde aos frutos do Espírito Santo (Gl 5,22-23)?",
    opcoes: [
      "Línguas, profecia, ciência, sabedoria, cura, fé e milagres.",
      "Riqueza, saúde, sucesso, poder e influência.",
      "Amor, alegria, paz, paciência, bondade, benevolência, fidelidade, mansidão e domínio próprio.",
      "Batismo, confirmação, eucaristia, penitência, ordem e matrimônio.",
    ],
    resposta: 2,
    explicacao: "Os frutos do Espírito (Gl 5,22-23) são amor, alegria, paz, paciência, bondade, benevolência, fidelidade, mansidão e domínio próprio. A outra lista corresponde aos carismas.",
    referencia: "MB1 — Identidade da RCC (Frutos do Batismo no Espírito Santo)"
  },

  {
    id: "id-19", modulo: "identidade", tema: "Novo Pentecostes", essencial: false,
    pergunta: "A partir de que ano o módulo Identidade situa o atual Pentecostes da Renovação Carismática Católica?",
    opcoes: [
      "1917",
      "1986",
      "2000",
      "1967"
    ],
    resposta: 3,
    explicacao: "O material afirma que o fenômeno espiritual que ocorre na Igreja desde 1967 é um autêntico Pentecostes, com os mesmos sinais e frutos do Pentecostes de At 2.",
    referencia: "MB1 — Identidade da RCC (Pentecostes atual)"
  },

  {
    id: "id-20", modulo: "identidade", tema: "Novo Pentecostes", essencial: false,
    pergunta: "Dizer que a RCC é um “novo Pentecostes” significa que:",
    opcoes: [
      "Ela atualiza a graça do primeiro Pentecostes, com os mesmos frutos de conversão, comunhão, caridade e missão.",
      "Ela substitui a vinda histórica do Espírito Santo no Cenáculo.",
      "Ela repete literalmente os fenômenos físicos de vento, fogo e línguas de At 2.",
      "Ela é uma festa litúrgica celebrada todos os anos na mesma data."
    ],
    resposta: 0,
    explicacao: "Um fenômeno espiritual é um novo Pentecostes quando repete nos dias de hoje as ocorrências do primeiro, não os fenômenos físicos, mas a graça, as promessas cumpridas e os frutos.",
    referencia: "MB1 — Identidade da RCC (Novo Pentecostes)"
  },

  {
    id: "id-21", modulo: "identidade", tema: "Eclesialidade", essencial: true,
    pergunta: "Em qual documento da Igreja se encontram os critérios de eclesialidade para as agregações laicais, estudados no módulo Identidade?",
    opcoes: [
      "Rerum Novarum, de Leão XIII.",
      "Divini Illius Magistri, de Pio XI.",
      "Christifideles Laici, n. 30, de João Paulo II.",
      "Humanae Vitae, de Paulo VI."
    ],
    resposta: 2,
    explicacao: "A exortação apostólica Christifideles Laici (n. 30) apresenta os critérios de eclesialidade para as agregações de leigos, que a RCC procura viver.",
    referencia: "MB1 — Identidade da RCC (Critérios de eclesialidade)"
  },

  {
    id: "id-22", modulo: "identidade", tema: "Eclesialidade", essencial: false,
    pergunta: "Qual das alternativas NÃO é um dos critérios de eclesialidade da Christifideles Laici?",
    opcoes: [
      "Responsabilidade de professar a fé católica em comunhão com o Magistério.",
      "Empenho de presença na sociedade à luz da doutrina social da Igreja.",
      "Autonomia total em relação ao Papa e ao bispo diocesano.",
      "Primado dado à vocação de cada cristão à santidade.",
    ],
    resposta: 2,
    explicacao: "Entre os critérios estão a santidade, a profissão da fé católica, o testemunho de comunhão filial com o Papa e o Bispo, a estima mútua entre os apostolados, a conformidade com a missão da Igreja e o empenho social. Autonomia em relação aos pastores não é critério, mas o oposto deles.",
    referencia: "MB1 — Identidade da RCC (Critérios de eclesialidade)"
  },

  {
    id: "id-23", modulo: "identidade", tema: "Eclesialidade", essencial: true,
    pergunta: "Qual deve ser a relação da RCC com a Igreja e seus pastores?",
    opcoes: [
      "A RCC existe para substituir as paróquias onde elas forem fracas.",
      "A RCC é um movimento eclesial: está inserida na Igreja, em comunhão com o Papa e os bispos, e sua missão é a missão da Igreja.",
      "A RCC só deve comunhão aos líderes leigos que a coordenam.",
      "A RCC é independente da hierarquia e não precisa prestar contas a nenhum pastor.",
    ],
    resposta: 1,
    explicacao: "A RCC está inserida no contexto eclesial: é um dom de Deus para a Igreja, vive em comunhão filial com o Papa e o Bispo e participa da missão apostólica da Igreja.",
    referencia: "MB1 — Identidade da RCC (Contexto eclesial)"
  },

  {
    id: "id-24", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "O Batismo no Espírito Santo substitui ou repete o sacramento do Batismo?",
    opcoes: [
      "Sim: é um sacramento novo que anula o Batismo recebido na infância.",
      "Não: não é um sacramento novo, mas está ordenado ao Batismo sacramental, renovando e atualizando a graça nele recebida.",
      "Sim: só pode ser recebido por quem nunca foi batizado.",
      "Não: são a mesma coisa, apenas com nomes diferentes."
    ],
    resposta: 1,
    explicacao: "A efusão do Espírito não substitui nem repete o sacramento: ela renova a graça batismal, desperta o dom do Espírito e nos lança na vida cristã em plenitude.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-25", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "O Batismo no Espírito Santo é resultado de uma técnica ou de uma emoção?",
    opcoes: [
      "Sim: há técnicas de oração que garantem a efusão do Espírito.",
      "Sim: a emoção intensa durante a oração comprova que o Espírito foi recebido.",
      "Não: é um dom de Deus que se acolhe na fé, sem depender de técnica ou de emoção.",
      "Não: por isso não se deve pedir o Espírito, apenas esperar passivamente."
    ],
    resposta: 2,
    explicacao: "O Batismo no Espírito Santo não é resultado de técnica nem de emoção: é dom gratuito de Deus, que se acolhe na fé e se pede com perseverança (Lc 11,13).",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-26", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "A quem podemos pedir a efusão do Espírito Santo, e por quê?",
    opcoes: [
      "Somente ao Papa, que autoriza a efusão.",
      "A qualquer das Pessoas da Santíssima Trindade, pois a Trindade é Una e é Ela quem batiza.",
      "Somente ao Espírito Santo, pois as outras Pessoas não podem atendê-lo.",
      "Somente à Virgem Maria, que intercede por nós."
    ],
    resposta: 1,
    explicacao: "Jesus é o Batizador no Espírito, mas a Santíssima Trindade é Una: podemos pedir a efusão ao Pai, ao Filho ou ao Espírito Santo, pois o Espírito procede do Pai e do Filho, e ambos no-lo dão.",
    referencia: "MB1 — Identidade da RCC (Jesus, o Batizador)"
  },

  {
    id: "id-27", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "O que o material chama de “cultura do merecimento”, e por que ela é um obstáculo?",
    opcoes: [
      "A valorização do estudo e do trabalho; ela impede a oração.",
      "A tendência a achar que só recebemos os dons de Deus se os merecermos; ela impede que pecadores e pessoas feridas se abram ao amor e aos dons de Deus.",
      "A prática de cobrar taxa pelos sacramentos.",
      "A busca de experiências emocionais nos grupos de oração."
    ],
    resposta: 1,
    explicacao: "A mentalidade de merecimento nos leva a pensar que Deus só dá seus bens a quem os merece. Mas Deus nos ama porque Ele é amor (1 Jo 4,16), e não porque somos dignos.",
    referencia: "MB1 — Identidade da RCC (Quem pode ser batizado)"
  },

  {
    id: "id-28", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "Qual das alternativas NÃO corresponde ao que o material afirma sobre a unidade?",
    opcoes: [
      "A unidade pode ser alcançada mesmo sem perdão e sem renúncia, desde que todos participem dos mesmos eventos.",
      "A unidade exige renúncia a interesses pessoais, ao orgulho e ao egoísmo.",
      "A unidade é dom e mandamento de Jesus.",
      "Sem unidade, qualquer organismo comete suicídio."
    ],
    resposta: 0,
    explicacao: "A unidade exige viver o perdão e renunciar ao egoísmo, ao orgulho e à vaidade. Não se constrói unidade apenas com encontros ou eventos, se o coração não se converte.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-29", modulo: "identidade", tema: "Espiritualidade da RCC", essencial: false,
    pergunta: "Qual é o traço distintivo da espiritualidade da RCC entre outras espiritualidades eclesiais?",
    opcoes: [
      "A aceitação e a prática dos carismas, acompanhada de docilidade às moções do Espírito Santo.",
      "A exclusividade dos sacramentos na vida cristã, sem espaço para oração pessoal.",
      "A busca de experiências místicas extraordinárias como meta principal.",
      "A recusa de todo estudo teológico e doutrinal.",
    ],
    resposta: 0,
    explicacao: "A espiritualidade da RCC reaviva o Batismo sacramental e tem como forte traço distintivo a aceitação e a prática dos carismas, com docilidade às inspirações do Espírito.",
    referencia: "MB1 — Identidade da RCC (Espiritualidade da RCC)"
  },

  {
    id: "id-30", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "Segundo o módulo Identidade, em que âmbito a Ofensiva Nacional realiza seu objetivo de evangelizar e formar discípulos em todas as culturas e realidades?",
    opcoes: [
      "Fora das estruturas eclesiais, em grupos independentes.",
      "Somente em eventos de massa e grandes concentrações.",
      "Dentro da pastoral orgânica da Igreja.",
      "Apenas em territórios de missão fora do Brasil."
    ],
    resposta: 2,
    explicacao: "O objetivo da Ofensiva Nacional é evangelizar, formando discípulos de Jesus Cristo em todas as culturas e realidades, dentro da pastoral orgânica da Igreja.",
    referencia: "MB1 — Identidade da RCC (Objetivo da Ofensiva Nacional)"
  },

  {
    id: "je-01", modulo: "jesus", tema: "Senhorio de Jesus", essencial: true,
    pergunta: "Complete a afirmação de São Paulo: “Ninguém pode dizer: Jesus é Senhor! a não ser...”",
    opcoes: [
      "“...em um evento de grande emoção.”",
      "“...sob a ação do Espírito Santo” (1 Cor 12,3).",
      "“...pelo estudo da teologia e da doutrina.”",
      "“...pela força da vontade humana.”",
    ],
    resposta: 1,
    explicacao: "Só o Espírito Santo pode fazer alguém reconhecer e confessar de coração que Jesus é Senhor (1 Cor 12,3). O senhorio de Jesus é, antes de tudo, obra da graça.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O Senhorio de Jesus)"
  },

  {
    id: "je-02", modulo: "jesus", tema: "Senhorio de Jesus", essencial: true,
    pergunta: "Qual foi o núcleo do primeiro anúncio cristão em Pentecostes?",
    opcoes: [
      "“Fazei tudo o que Ele vos disser” (Jo 2,5).",
      "“Ide por todo o mundo e pregai o Evangelho” (Mc 16,15).",
      "“Saiba toda a casa de Israel que Deus o fez Senhor e Cristo” (At 2,36).",
      "“Permanecei em mim e eu permanecerei em vós” (Jo 15,4).",
    ],
    resposta: 2,
    explicacao: "O querigma de Pedro em Pentecostes culmina na proclamação de que Deus fez Jesus Senhor e Cristo (At 2,36). Confessar “Jesus é Senhor” é o primeiro credo da fé cristã.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O Senhorio de Jesus)"
  },

  {
    id: "je-03", modulo: "jesus", tema: "Senhorio de Jesus", essencial: true,
    pergunta: "O que significa, na prática, reconhecer Jesus como Senhor?",
    opcoes: [
      "Cumprir apenas os mandamentos que não contrariam a própria vontade.",
      "Submeter a Ele a mente, o coração e a vontade, deixando de ser senhor de si mesmo e vivendo sob o seu senhorio.",
      "Concordar intelectualmente com uma verdade, sem que ela mude a vida.",
      "Reservar a Jesus apenas o domingo e os momentos de oração.",
    ],
    resposta: 1,
    explicacao: "O senhorio de Jesus não é apenas uma ideia: exige entrega da mente, do coração e da vontade. Se Jesus é o Senhor, então eu não sou o senhor da minha vida.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O Senhorio de Jesus)"
  },

  {
    id: "je-04", modulo: "jesus", tema: "Senhorio de Jesus", essencial: false,
    pergunta: "O título “Senhor” (Kyrios), aplicado a Jesus ressuscitado, expressa:",
    opcoes: [
      "Que Jesus foi somente um grande líder humano, elevado por sua sabedoria.",
      "Uma devoção restrita à Igreja primitiva, sem sentido para hoje.",
      "A soberania e a divindade de Jesus, que tem direito sobre toda a criação e sobre toda a nossa vida.",
      "Apenas um título de cortesia, como “professor”."
    ],
    resposta: 2,
    explicacao: "Kyrios é o título de soberania e divindade aplicado a Jesus ressuscitado. Em Fl 2,9-11, todo joelho se dobra diante d’Ele e toda língua confessa que Jesus Cristo é o Senhor, para glória de Deus Pai.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O Senhorio de Jesus)"
  },

  {
    id: "je-05", modulo: "jesus", tema: "Senhorio de Jesus", essencial: false,
    pergunta: "Qual atitude é incompatível com o senhorio de Jesus?",
    opcoes: [
      "Alimentar a autossuficiência e outros “senhores”, como o orgulho, o pecado e a busca de aparecer.",
      "Buscar a vontade de Deus nas decisões concretas.",
      "Confessar Jesus como Senhor em palavras e atitudes.",
      "Reconhecer que a própria vida não nos pertence e entregá-la a Ele.",
    ],
    resposta: 0,
    explicacao: "Reconhecer Jesus como Senhor implica abandonar outros “senhores” que disputam o trono do coração: pecado, orgulho, autossuficiência, idolatrias. A autossuficiência é o oposto da fé que se entrega.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O Senhorio de Jesus)"
  },

  {
    id: "je-06", modulo: "jesus", tema: "Jesus, o Mestre", essencial: true,
    pergunta: "O que é ser discípulo de Jesus, o Mestre?",
    opcoes: [
      "Seguir seus passos, aprender seu modo de viver e praticar sua Palavra (Mt 7,21-27; Tg 1,22).",
      "Memorizar a Bíblia inteira sem viver o que ela ensina.",
      "Frequentar um grupo religioso sem buscar mudança de vida.",
      "Apenas admirar seus ensinamentos de longe, sem se comprometer.",
    ],
    resposta: 0,
    explicacao: "Ser discípulo é mais do que ouvir: é seguir o Mestre, aprender com Ele pela convivência e praticar a Palavra. Quem ouve e pratica é como a casa construída sobre a rocha.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Jesus, o Mestre)"
  },

  {
    id: "je-07", modulo: "jesus", tema: "Jesus, o Mestre", essencial: false,
    pergunta: "Como o Evangelho descreve a autoridade do ensino de Jesus (Mt 7,28-29)?",
    opcoes: [
      "Jesus ensinava como os escribas, repetindo as tradições dos antigos.",
      "Jesus ensinava apenas por parábolas, sem explicar nada.",
      "Jesus evitava ensinar em público e só falava aos discípulos.",
      "Jesus ensinava como quem tem autoridade, e não como os escribas.",
    ],
    resposta: 3,
    explicacao: "As multidões ficavam admiradas porque Jesus ensinava como quem tem autoridade, e não como os escribas (Mt 7,28-29). Sua autoridade vem do Pai e confirma-se por seus sinais.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Jesus, o Mestre)"
  },

  {
    id: "je-08", modulo: "jesus", tema: "Jesus, o Mestre", essencial: false,
    pergunta: "Qual foi o método de formação usado por Jesus com seus discípulos?",
    opcoes: [
      "A convivência: chamá-los, caminhar com eles, ensinar pelo exemplo e pela Palavra, enviá-los em missão.",
      "O isolamento de cada discípulo em uma cela.",
      "Aulas expositivas à distância, sem convivência.",
      "Provas escritas e avaliações rigorosas.",
    ],
    resposta: 0,
    explicacao: "Jesus formava pela convivência: “Vem e vê” (Jo 1,39), “Vem e segue-me” (Mt 9,9). O discípulo aprende a imitar o Mestre no convívio diário, na escuta e na prática.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Jesus, o Mestre)"
  },

  {
    id: "je-09", modulo: "jesus", tema: "Jesus, o Mestre", essencial: false,
    pergunta: "Qual frase de Maria, nas Bodas de Caná, a apresenta como modelo de discípula?",
    opcoes: [
      "“Senhor, não tenho marido” (Jo 4,17).",
      "“A minha alma engrandece o Senhor” (Lc 1,46).",
      "“Fazei tudo o que Ele vos disser” (Jo 2,5).",
      "“Maria escolheu a melhor parte” (Lc 10,42).",
    ],
    resposta: 2,
    explicacao: "Maria é a primeira discípula: escuta, guarda a Palavra no coração e aponta para Jesus: “Fazei tudo o que Ele vos disser” (Jo 2,5).",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Jesus, o Mestre)"
  },

  {
    id: "je-10", modulo: "jesus", tema: "Intimidade com Jesus", essencial: true,
    pergunta: "Como Jesus define a relação que quer ter com os seus discípulos?",
    opcoes: [
      "Como a de um patrão com empregados, baseada apenas em obrigações.",
      "Como a de amigos: “Já não vos chamo servos... a vós chamo amigos” (Jo 15,15).",
      "Como a de um mestre distante, que não se envolve com a vida dos alunos.",
      "Como a de um juiz com réus, baseada no medo.",
    ],
    resposta: 1,
    explicacao: "Jesus nos chama a uma relação pessoal e amorosa: somos seus amigos (Jo 15,15). Ele nos ama primeiro (1 Jo 4,19) e deseja intimidade, não apenas cumprimento de regras.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-11", modulo: "jesus", tema: "Intimidade com Jesus", essencial: true,
    pergunta: "Na imagem da videira (Jo 15,1-5), o que Jesus ensina sobre a intimidade e o fruto?",
    opcoes: [
      "Que o ramo pode dar fruto por si mesmo, desde que se esforce.",
      "Que a intimidade com Jesus é opcional para quem quer ser cristão.",
      "Que os ramos devem ser cortados para que a videira cresça.",
      "Que é preciso permanecer em Jesus: sem Ele, não podemos fazer nada e o ramo seca.",
    ],
    resposta: 3,
    explicacao: "“Permanecei em mim e eu permanecerei em vós” (Jo 15,4). A permanência em Cristo — pela oração, Palavra e sacramentos — é a fonte de todo fruto: “sem mim nada podeis fazer”.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-12", modulo: "jesus", tema: "Intimidade com Jesus", essencial: false,
    pergunta: "Qual expressão de São Paulo descreve a união transformante com Cristo?",
    opcoes: [
      "“Combati o bom combate, terminei a corrida” (2 Tm 4,7).",
      "“Já não sou eu que vivo, é Cristo que vive em mim” (Gl 2,20).",
      "“Alegrai-vos sempre no Senhor” (Fl 4,4).",
      "“Tudo posso naquele que me fortalece” (Fl 4,13).",
    ],
    resposta: 1,
    explicacao: "A intimidade com Jesus cresce até se tornar comunhão de vida: Cristo vive em nós (Gl 2,20). É o fruto maduro da amizade com Deus.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-13", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: true,
    pergunta: "O que significa o nome “Paráclito”, dado ao Espírito Santo por Jesus (Jo 14,16)?",
    opcoes: [
      "Juiz severo que condena os pecadores.",
      "Um anjo especial enviado apenas aos apóstolos.",
      "Consolador, Advogado, Ajudador — Aquele que é enviado para ficar conosco e nos defender.",
      "O nome de uma oração ensinada por Jesus.",
    ],
    resposta: 2,
    explicacao: "Paráclito significa Aquele que é chamado para ficar ao nosso lado: Consolador, Advogado, Defensor, Ajudador. Jesus prometeu que o Pai o enviaria em seu nome (Jo 14,16.26).",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "je-14", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: true,
    pergunta: "Qual das alternativas NÃO corresponde à missão do Espírito Santo?",
    opcoes: [
      "Dar testemunho de Jesus e lembrar-nos as suas palavras (Jo 14,26; 15,26).",
      "Guiar-nos à verdade plena (Jo 16,13).",
      "Falar em nome próprio e buscar a própria glória (cf. Jo 16,13-14).",
      "Dar-nos poder para sermos testemunhas de Jesus (At 1,8).",
    ],
    resposta: 2,
    explicacao: "O Espírito Santo não fala em nome próprio, mas diz o que ouviu e glorifica Jesus (Jo 16,13-14). Ele é o Paráclito que nos recorda, guia, fortalece e envia.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "je-15", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: false,
    pergunta: "Segundo At 1,8, qual é o efeito da vinda do Espírito Santo sobre os discípulos?",
    opcoes: [
      "Ficarão livres de qualquer perseguição.",
      "Poderão governar as nações com poder político.",
      "Receberão poder para serem testemunhas de Jesus em Jerusalém, na Judeia, na Samaria e até os confins da terra.",
      "Saberão automaticamente todas as línguas do mundo.",
    ],
    resposta: 2,
    explicacao: "“Recebereis uma força, a do Espírito Santo, e sereis minhas testemunhas...” (At 1,8). O Espírito nos é dado para a missão e para o testemunho.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "je-16", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: false,
    pergunta: "Em que momentos Jesus prometeu e comunicou o Espírito Santo aos seus discípulos?",
    opcoes: [
      "Somente no Antigo Testamento, pelos profetas.",
      "Por meio de um decreto imperial romano.",
      "Prometeu o Paráclito na Última Ceia, soprou o Espírito sobre os discípulos após a ressurreição (Jo 20,22) e a promessa se cumpriu em Pentecostes (At 2).",
      "Apenas depois da ressurreição, no monte das Oliveiras.",
    ],
    resposta: 2,
    explicacao: "Na Última Ceia Jesus promete o Paráclito (Jo 14-16); após a ressurreição soprou sobre os discípulos dizendo “Recebei o Espírito Santo” (Jo 20,22); em Pentecostes a promessa se cumpriu de forma plena (At 2,1-4).",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "je-17", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: false,
    pergunta: "Como podemos obter o auxílio do Espírito Santo?",
    opcoes: [
      "Esperando passivamente que Ele venha, sem nada pedir.",
      "Merecendo-o por nossas forças e méritos.",
      "Pedindo-o com confiança, pois o Pai o dá aos que lho pedem (Lc 11,13), e acolhendo-o com docilidade.",
      "Comprando-o por meio de ofertas e sacrifícios.",
    ],
    resposta: 2,
    explicacao: "O Espírito é dom: pede-se com fé e perseverança (Lc 11,13) e acolhe-se com coração aberto e obediente às suas moções.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "je-18", modulo: "jesus", tema: "Vida no Espírito", essencial: true,
    pergunta: "O que é viver no Espírito?",
    opcoes: [
      "Viver apenas experiências emocionais intensas nos encontros de oração.",
      "Cumprir uma lista de regras externas sem relação com Deus.",
      "Isolar-se do mundo e das pessoas para não ser contaminado.",
      "Ser guiado pelo Espírito Santo, vivendo como filho de Deus, com liberdade, oração, caridade e luta contra as obras da carne (Rm 8,14; Gl 5,16-23).",
    ],
    resposta: 3,
    explicacao: "Viver no Espírito é ter o Espírito habitando em nós (Rm 8,9) e ser guiado por Ele (Rm 8,14), vivendo como filhos de Deus, produzindo seus frutos e lutando contra as obras da carne.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Vida no Espírito)"
  },

  {
    id: "je-19", modulo: "jesus", tema: "Vida no Espírito", essencial: false,
    pergunta: "Qual é a verdadeira liberdade dos filhos de Deus, dada pelo Espírito?",
    opcoes: [
      "A liberdade de fazer qualquer coisa, inclusive o mal, sem consequências.",
      "A liberdade para amar e servir, libertos do pecado, do medo e da escravidão da lei vivida sem amor (Rm 8,15; 2 Cor 3,17).",
      "A libertação apenas das dificuldades econômicas.",
      "A independência total em relação a Deus e à comunidade.",
    ],
    resposta: 1,
    explicacao: "O Espírito nos liberta do medo e da escravidão, não para o libertinismo, mas para o amor e o serviço: “onde está o Espírito do Senhor, há liberdade” (2 Cor 3,17).",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Vida no Espírito)"
  },

  {
    id: "je-20", modulo: "jesus", tema: "Vida no Espírito", essencial: false,
    pergunta: "Segundo São Paulo (Gl 5,19-21), quais são as “obras da carne” que se opõem ao Espírito?",
    opcoes: [
      "Estudo, trabalho e descanso.",
      "Oração, jejum e esmola.",
      "Amor, alegria, paz e paciência.",
      "Fornicação, impureza, idolatria, inimizades, rixas, ciúmes, ira, egoísmo, divisões, inveja, bebedeiras e coisas semelhantes.",
    ],
    resposta: 3,
    explicacao: "Gl 5,19-21 lista as obras da carne, e conclui que quem as pratica não herdará o Reino de Deus. O cristão é chamado a caminhar no Espírito para não satisfazer os desejos da carne (Gl 5,16).",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Vida no Espírito)"
  },

  {
    id: "je-21", modulo: "jesus", tema: "Vida no Espírito", essencial: false,
    pergunta: "Qual exortação de São Paulo resume a atitude de quem quer viver no Espírito?",
    opcoes: [
      "“Tudo me é permitido” (1 Cor 6,12).",
      "“Se possível, quanto depender de vós, vivei em paz com todos” (Rm 12,18).",
      "“Ninguém vos julgue pelo comer ou pelo beber” (Cl 2,16).",
      "“Não vos embriagueis com vinho... mas enchei-vos do Espírito” (Ef 5,18).",
    ],
    resposta: 3,
    explicacao: "Ef 5,18 contrapõe a embriaguez à plenitude do Espírito: a vida no Espírito é uma plenitude contínua que precisa ser renovada e acolhida a cada dia.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (Vida no Espírito)"
  },

  {
    id: "je-22", modulo: "jesus", tema: "Intimidade com Jesus", essencial: false,
    pergunta: "Quais meios ajudam a cultivar a intimidade com Jesus?",
    opcoes: [
      "Apenas momentos de forte emoção em grandes eventos.",
      "O afastamento da comunidade para não se distrair.",
      "O acúmulo de conhecimentos teológicos sem oração.",
      "A oração pessoal e comunitária, a escuta da Palavra, os sacramentos (sobretudo a Eucaristia) e a vida diária vivida na sua presença.",
    ],
    resposta: 3,
    explicacao: "A amizade com Jesus cresce no relacionamento fiel: oração, Palavra, sacramentos, comunidade e vida cotidiana. É permanecer n’Ele como o ramo na videira.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-23", modulo: "jesus", tema: "Intimidade com Jesus", essencial: false,
    pergunta: "O que revela sobre a intimidade com Jesus a afirmação de que Ele é o Amado que nos amou primeiro (1 Jo 4,19)?",
    opcoes: [
      "Que somos nós que devemos amar a Deus primeiro, para então merecer a sua amizade.",
      "Que Deus nos ama apenas quando correspondemos plenamente ao seu amor.",
      "Que o amor de Deus tem a iniciativa: Ele nos amou primeiro, e a intimidade com Jesus é a nossa resposta a esse amor.",
      "Que o amor de Deus é apenas um sentimento passageiro, sem exigência de conversão."
    ],
    resposta: 2,
    explicacao: "A intimidade com Jesus nasce da iniciativa de Deus: Ele nos amou primeiro (1 Jo 4,19). A amizade com Ele é resposta a esse amor gratuito, que nos chama a permanecer e a amar como Ele nos amou.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-24", modulo: "jesus", tema: "Auxílio do Espírito Santo", essencial: false,
    pergunta: "Qual afirmação está de acordo com a fé cristã sobre Jesus e o Espírito Santo?",
    opcoes: [
      "O Espírito Santo procede do Pai e do Filho, e é enviado por Jesus para nos conduzir à comunhão com a Trindade.",
      "O Espírito Santo é apenas uma força impessoal.",
      "Jesus e o Espírito Santo são a mesma Pessoa.",
      "O Espírito Santo veio ao mundo para substituir Jesus."
    ],
    resposta: 0,
    explicacao: "O Espírito Santo é a terceira Pessoa da Santíssima Trindade, procede do Pai e do Filho e foi enviado por Jesus para permanecer conosco, guiar-nos à verdade e nos unir em comunhão.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (O necessário auxílio do Espírito Santo)"
  },

  {
    id: "gr-01", modulo: "grupo", tema: "Identidade do Grupo de Oração", essencial: true,
    pergunta: "Qual expressão define o Grupo de Oração dentro da RCC?",
    opcoes: [
      "A célula fundamental da RCC e a alma da Renovação, lugar privilegiado de encontro com Deus e com os irmãos.",
      "Uma reunião administrativa para prestação de contas dos ministérios.",
      "Uma celebração litúrgica que substitui a Santa Missa.",
      "Um clube de convivência social sem compromisso de fé.",
    ],
    resposta: 0,
    explicacao: "O Grupo de Oração é a célula fundamental da RCC, formada pelo encontro do homem com Deus e com os irmãos; é chamado “alma da Renovação” porque nele a graça recebida se renova, os carismas se manifestam e a comunidade se edifica.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Oração)"
  },

  {
    id: "gr-02", modulo: "grupo", tema: "Estruturas do Grupo de Oração", essencial: true,
    pergunta: "Quais são os três momentos (estruturas necessárias) do Grupo de Oração?",
    opcoes: [
      "Catequese, Missa e procissão.",
      "Seminário de Vida no Espírito, Aprofundamento de Dons e Formação Específica.",
      "Louvor, pregação e testemunho.",
      "Núcleo de Serviço, Reunião de Oração e Grupo de Perseverança.",
    ],
    resposta: 3,
    explicacao: "O Grupo de Oração se organiza em três momentos: Núcleo de Serviço, Reunião de Oração e Grupo de Perseverança. São estruturas que se complementam e não se substituem.",
    referencia: "MB3 — Grupo de Oração (Estruturas necessárias)"
  },

  {
    id: "gr-03", modulo: "grupo", tema: "Núcleo de Serviço", essencial: false,
    pergunta: "O que é o Núcleo de Serviço de um Grupo de Oração?",
    opcoes: [
      "A equipe de servos que coordena o Grupo de Oração, planeja as atividades, intercede, cuida da formação e avalia o serviço.",
      "Uma comissão financeira responsável apenas pelo patrimônio.",
      "Um grupo fechado de pessoas que só participa da reunião de oração ocasionalmente.",
      "O conjunto de participantes que fazem a xerox dos materiais de estudo.",
    ],
    resposta: 0,
    explicacao: "O Núcleo de Serviço é a equipe de servos que está à frente e a serviço da comunidade: coordena, planeja, intercede, cuida da formação e avalia, em comunhão com os ministérios e a Igreja local.",
    referencia: "MB3 — Grupo de Oração (Núcleo de Serviço)"
  },

  {
    id: "gr-04", modulo: "grupo", tema: "Reunião de Oração", essencial: true,
    pergunta: "Quais são as finalidades da Reunião de Oração?",
    opcoes: [
      "Louvar o Senhor, proporcionar a experiência do Batismo no Espírito Santo, evangelizar querigmaticamente e construir a comunidade cristã.",
      "Entreter os fiéis com música e pregações motivacionais.",
      "Arrecadar fundos, divulgar eventos e eleger delegados.",
      "Estudar textos acadêmicos de teologia e prestar exames."
    ],
    resposta: 0,
    explicacao: "A Reunião de Oração é o momento público em que a comunidade se reúne para louvar, ouvir a Palavra, orar pelos necessitados e experimentar o poder de Deus, crescendo como comunidade cristã.",
    referencia: "MB3 — Grupo de Oração (A Reunião de Oração)"
  },

  {
    id: "gr-05", modulo: "grupo", tema: "Reunião de Oração", essencial: true,
    pergunta: "Qual das características abaixo corresponde à Reunião de Oração da RCC?",
    opcoes: [
      "É uma reunião exclusivamente silenciosa, sem louvor nem manifestação dos carismas.",
      "Deve ser fria e rígida, para não dar espaço ao Espírito.",
      "É centralizada no dirigente, que deve ser o único a falar e cantar.",
      "É centralizada na pessoa de Jesus, carismática, fraterna e alegre, espontânea e expressiva, e ordenada.",
    ],
    resposta: 3,
    explicacao: "A reunião de oração é centralizada em Jesus, carismática (aberta às manifestações do Espírito), fraterna e alegre, espontânea e expressiva, mas ordenada (tudo com decência e ordem — 1 Cor 14,40).",
    referencia: "MB3 — Grupo de Oração (A Reunião de Oração)"
  },

  {
    id: "gr-06", modulo: "grupo", tema: "Reunião de Oração", essencial: false,
    pergunta: "Qual atitude NÃO é própria de uma Reunião de Oração bem conduzida?",
    opcoes: [
      "Transformar a reunião em um show, em que o dirigente ou o pregador buscam destaque para si.",
      "Acolher com alegria os que chegam, especialmente os mais necessitados.",
      "Centralizar a atenção em Jesus e não em personalidades.",
      "Dar espaço ao silêncio e à escuta da Palavra.",
    ],
    resposta: 0,
    explicacao: "A reunião não é um show nem palco para vaidade. O dirigente é um servo: reza, acolhe, ordena e conduz a comunidade a Deus.",
    referencia: "MB3 — Grupo de Oração (A Reunião de Oração)"
  },

  {
    id: "gr-07", modulo: "grupo", tema: "Reunião de Oração", essencial: false,
    pergunta: "Qual destas afirmações sobre a Reunião de Oração está correta?",
    opcoes: [
      "Não deve ser aberta a pessoas afastadas da Igreja.",
      "Não pode ser realizada em paróquias.",
      "Não pode ter louvor nem oração em línguas.",
      "Não é um show de entretenimento, nem deve substituir a Santa Missa ou os sacramentos."
    ],
    resposta: 3,
    explicacao: "A Reunião de Oração é aberta a todos, especialmente aos afastados, e não substitui a Missa nem os sacramentos. Não é espetáculo nem reunião social, mas encontro de fé.",
    referencia: "MB3 — Grupo de Oração (A Reunião de Oração)"
  },

  {
    id: "gr-08", modulo: "grupo", tema: "Preparação da Reunião", essencial: false,
    pergunta: "Quais elementos fazem parte da preparação da Reunião de Oração?",
    opcoes: [
      "A escolha do pregador mais famoso disponível.",
      "Somente a montagem do palco e a passagem do som.",
      "Intercessão, escolha do rhema (palavra que orienta o encontro) e oração antecedente da equipe.",
      "Compra de ingressos e divulgação comercial do evento.",
    ],
    resposta: 2,
    explicacao: "A preparação inclui a intercessão, o rhema — palavra de Deus que orienta aquele encontro — e a oração antecedente da equipe de serviço.",
    referencia: "MB3 — Grupo de Oração (Preparação e condução)"
  },

  {
    id: "gr-09", modulo: "grupo", tema: "Preparação da Reunião", essencial: false,
    pergunta: "O que é o “rhema” na preparação da Reunião de Oração?",
    opcoes: [
      "O roteiro financeiro da reunião.",
      "Uma regra litúrgica obrigatória para todas as reuniões.",
      "Uma palavra de Deus escolhida na oração para orientar e ungir aquele encontro.",
      "O nome do ministério de música responsável pelo louvor.",
    ],
    resposta: 2,
    explicacao: "Rhema, no contexto da RCC, é a palavra que Deus dá para aquele momento, escolhida na oração e na intercessão, para que a reunião seja conduzida sob a unção do Espírito.",
    referencia: "MB3 — Grupo de Oração (Preparação e condução)"
  },

  {
    id: "gr-10", modulo: "grupo", tema: "Elementos da Reunião", essencial: false,
    pergunta: "Qual alternativa apresenta elementos próprios da Reunião de Oração?",
    opcoes: [
      "Louvor, oração em línguas, canto, silêncio, ato penitencial, pregação e oração pelos enfermos.",
      "Leilão de bens, votação de contas e eleição de coordenadores.",
      "Apenas leitura silenciosa do Código de Direito Canônico.",
      "Somente a oração do terço, sem qualquer outro elemento.",
    ],
    resposta: 0,
    explicacao: "São elementos da reunião de oração: louvor, oração em línguas, canto, silêncio, ato penitencial, pregação, testemunhos, partilha e oração pelos enfermos, entre outros.",
    referencia: "MB3 — Grupo de Oração (Elementos da Reunião de Oração)"
  },

  {
    id: "gr-11", modulo: "grupo", tema: "Elementos da Reunião", essencial: false,
    pergunta: "Como costuma ser descrito o “ciclo carismático” em uma reunião de oração?",
    opcoes: [
      "Louvor → silêncio → profecia (ou línguas com interpretação) → louvor e resposta da assembleia.",
      "Pregação → avisos → encerramento.",
      "Louvor → pregação → testemunhos → bênção final.",
      "Silêncio → leitura da Palavra → homilia → canto final."
    ],
    resposta: 0,
    explicacao: "O ciclo carismático típico é: louvor, silêncio, profecia (ou mensagem em línguas com interpretação) e novo louvor como resposta à palavra de Deus.",
    referencia: "MB3 — Grupo de Oração (Elementos da Reunião de Oração)"
  },

  {
    id: "gr-12", modulo: "grupo", tema: "Serviços na Reunião", essencial: false,
    pergunta: "Qual das equipes abaixo NÃO faz parte dos serviços normalmente exercidos na Reunião de Oração da RCC?",
    opcoes: [
      "Equipe de cobrança de dízimos na porta da reunião.",
      "Ministério de música e ministério de intercessão.",
      "Ministério de pregação e ministério de oração por cura e libertação.",
      "Equipe de acolhimento e recepção.",
    ],
    resposta: 0,
    explicacao: "Os serviços da reunião incluem arrumação, acolhimento e recepção, música, ministério para crianças, intercessão, pregação e oração por cura e libertação. Cobrança de dízimos na porta não é serviço da RCC.",
    referencia: "MB3 — Grupo de Oração (Serviços na Reunião de Oração)"
  },

  {
    id: "gr-13", modulo: "grupo", tema: "Condução da Reunião", essencial: true,
    pergunta: "Qual é o papel do dirigente na condução da Reunião de Oração?",
    opcoes: [
      "Rezar, acolher, ordenar, discernir e servir, conduzindo a comunidade a Jesus e deixando espaço para a ação do Espírito.",
      "Assumir o lugar do sacerdote e presidir a Eucaristia.",
      "Dominar o tempo todo, falando e cantando sem dar espaço a ninguém.",
      "Ficar em silêncio absoluto durante toda a reunião.",
    ],
    resposta: 0,
    explicacao: "O dirigente é um servo: conduz com oração, acolhe, ordena e discerne, sem monopolizar. Seu papel é conduzir o povo a Deus, não se colocar no centro.",
    referencia: "MB3 — Grupo de Oração (Condução da Reunião de Oração)"
  },

  {
    id: "gr-14", modulo: "grupo", tema: "Elementos da Reunião", essencial: false,
    pergunta: "Qual é a finalidade do silêncio na Reunião de Oração?",
    opcoes: [
      "Deixar todos constrangidos.",
      "Marcar uma pausa técnica para os músicos afinarem os instrumentos.",
      "Criar espaço para escutar a Deus, acolher a sua Palavra e a sua inspiração.",
      "Encerrar a reunião mais cedo.",
    ],
    resposta: 2,
    explicacao: "O silêncio é um elemento precioso da reunião: ajuda a escutar a Deus, acolher a Palavra e a profecia, e permite que o Espírito fale ao coração.",
    referencia: "MB3 — Grupo de Oração (Elementos da Reunião de Oração)"
  },

  {
    id: "gr-15", modulo: "grupo", tema: "Elementos da Reunião", essencial: false,
    pergunta: "Qual é o sentido do ato penitencial na Reunião de Oração?",
    opcoes: [
      "Fazer uma confissão sacramental completa, com absolvição do sacerdote.",
      "Reconhecer o próprio pecado diante de Deus, pedir perdão e abrir o coração à sua misericórdia.",
      "Cumprir uma penitência pública imposta pela comunidade.",
      "Pedir perdão apenas às pessoas que foram ofendidas."
    ],
    resposta: 1,
    explicacao: "O ato penitencial é um momento de humildade e verdade diante de Deus: reconhecemos nossos pecados, pedimos perdão e nos dispomos a viver a misericórdia.",
    referencia: "MB3 — Grupo de Oração (Elementos da Reunião de Oração)"
  },

  {
    id: "gr-16", modulo: "grupo", tema: "Grupo de Perseverança", essencial: true,
    pergunta: "O que é o Grupo de Perseverança?",
    opcoes: [
      "O terceiro momento do Grupo de Oração, com dia ou horário diferente da reunião de oração, voltado ao aprofundamento da fé, da doutrina, da partilha e do pastoreio em grupos menores.",
      "Uma reunião substituta da missa dominical.",
      "A mesma reunião de oração, realizada no mesmo horário e com as mesmas atividades.",
      "Um grupo de estudo universitário sobre religião, sem oração.",
    ],
    resposta: 0,
    explicacao: "O Grupo de Perseverança é o terceiro momento do Grupo de Oração. Deve ter dia e/ou horário diferente da reunião de oração e se organiza em pequenos grupos para ensino, oração com carismas, partilha e pastoreio.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-17", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Que conteúdo deve ser ensinado e refletido no Grupo de Perseverança?",
    opcoes: [
      "Os subsídios oferecidos pela RCC Brasil e pelas instâncias locais, fundamentados na Sagrada Escritura, na Tradição e no Magistério.",
      "O Módulo Básico, exclusivamente, repetido todos os anos.",
      "Qualquer tema escolhido livremente pelo líder, sem critério eclesial.",
      "As formações específicas de cada ministério, substituindo-as.",
    ],
    resposta: 0,
    explicacao: "O conteúdo do Grupo de Perseverança não é o Módulo Básico nem a formação específica dos ministérios, mas os subsídios da RCC Brasil e das instâncias locais, fundamentados na Escritura, na Tradição e no Magistério.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-18", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Qual é a duração média de um encontro do Grupo de Perseverança?",
    opcoes: [
      "O dia inteiro",
      "6 horas",
      "30 minutos",
      "2 horas",
    ],
    resposta: 3,
    explicacao: "Os encontros do Grupo de Perseverança têm duração média de 2 horas: oração com prática dos carismas, ensino, reflexão/dinâmica e partilha.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-19", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Em grupos de perseverança numerosos, qual é o tamanho máximo sugerido para os pequenos grupos (grupinhos) de partilha?",
    opcoes: [
      "Até 3 participantes",
      "Até 50 participantes",
      "Até 12 participantes",
      "Não há necessidade de dividir",
    ],
    resposta: 2,
    explicacao: "Formam-se pequenos grupos de no máximo 12 participantes, cada um com um líder (pastor), para facilitar a partilha, o acompanhamento e o pastoreio.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-20", modulo: "grupo", tema: "Grupo de Perseverança", essencial: true,
    pergunta: "Qual texto bíblico fundamenta os Grupos de Perseverança?",
    opcoes: [
      "At 2,42: “Eram assíduos ao ensino dos apóstolos, à união fraterna, à fração do pão e às orações”.",
      "Lc 11,13: “O Pai do céu dará o Espírito Santo aos que o pedirem”.",
      "Ap 21,1: “Vi um novo céu e uma nova terra”.",
      "Mt 28,19: “Ide, pois, e ensinai todas as nações...”",
    ],
    resposta: 0,
    explicacao: "At 2,42 é o texto-chave: a comunidade primitiva perseverava na doutrina dos apóstolos, na comunhão fraterna, na fração do pão e nas orações.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-21", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Qual é o papel do líder do pequeno grupo no Grupo de Perseverança?",
    opcoes: [
      "É um membro da equipe de formação ou de serviço que exerce o pastoreio, acompanha a frequência e o crescimento de cada participante.",
      "É apenas um participante escolhido por sorteio, sem responsabilidade de acompanhamento.",
      "É um professor externo que só transmite conteúdo e não se envolve com a vida do grupo.",
      "É um fiscal que pune os participantes ausentes e controla os dízimos."
    ],
    resposta: 0,
    explicacao: "O líder do pequeno grupo é membro da equipe de formação ou de serviço; exerce o pastoreio, acompanha a frequência e o crescimento de cada participante, favorecendo a perseverança e o discipulado.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-22", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Qual das características abaixo NÃO é apontada como sinal de líder em potencial no Grupo de Perseverança?",
    opcoes: [
      "Mediador, que ajuda a trazer harmonia.",
      "Sintetizador e prático, que reúne ideias e as coloca em ação.",
      "Curioso, que investiga novos caminhos.",
      "Autoritário e centralizador, que decide tudo sozinho sem consultar ninguém."
    ],
    resposta: 3,
    explicacao: "O material destaca como características de líderes em potencial: curioso, mediador, sintetizador, prático e proponente. O autoritarismo centralizador não é sinal de liderança cristã, mas seu oposto.",
    referencia: "MB3 — Grupo de Oração (Líderes em potencial)"
  },

  {
    id: "gr-23", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Como o líder do Grupo de Perseverança deve lidar com um assunto controverso levantado pelo grupo?",
    opcoes: [
      "Improvisar uma resposta pessoal, mesmo sem conhecer a doutrina, para não parecer inseguro.",
      "Proibir qualquer pergunta dos participantes.",
      "Responder com ironia para encerrar o assunto.",
      "Apoiar-se na doutrina da Igreja; se não a conhece, sugerir adiar a questão e buscar a resposta correta depois."
    ],
    resposta: 3,
    explicacao: "O líder nunca deve inventar respostas. Assuntos controversos devem ser apoiados na doutrina da Igreja; desconhecendo-a, adia-se a questão para responder corretamente depois.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-24", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Diante do silêncio dos participantes durante a partilha, qual deve ser a atitude do líder?",
    opcoes: [
      "Não temer as pausas: as pessoas precisam de tempo para pensar e o silêncio pode ser fértil.",
      "Pressionar os mais tímidos até que respondam.",
      "Encerrar o grupo imediatamente por falta de participação.",
      "Preencher todo o silêncio falando sem parar."
    ],
    resposta: 0,
    explicacao: "O líder não deve temer os silêncios: as pausas dão tempo para pensar e podem ser mais proveitosas do que uma discussão apressada.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-25", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Qual é a melhor maneira de motivar todos os participantes a contribuir no grupo?",
    opcoes: [
      "O líder falar sozinho durante a maior parte do tempo.",
      "O líder constranger publicamente quem não participa.",
      "O líder ignorar quem costuma ficar calado.",
      "O líder atuar como condutor, e não como professor: acolher as contribuições, fazer perguntas acessíveis e chamar os membros pelo nome."
    ],
    resposta: 3,
    explicacao: "O papel do líder é o de condutor, não de professor. Ele deve estar atento aos que ainda não contribuíram e dirigir-lhes perguntas fáceis, chamando-os pelo nome, sem constrangimento.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-26", modulo: "grupo", tema: "Condução da Reunião", essencial: false,
    pergunta: "Na condução da Reunião de Oração, o que são os “sucedentes”?",
    opcoes: [
      "O louvor e a animação inicial que preparam a assembleia.",
      "Os testemunhos e avisos finais, que vêm depois da oração conduzida pelo dirigente.",
      "A oração conduzida pelo dirigente no momento central.",
      "O conjunto de cânticos executados pelo ministério de música."
    ],
    resposta: 1,
    explicacao: "Na condução da Reunião de Oração, os sucedentes são os testemunhos e avisos que vêm depois da oração conduzida pelo dirigente.",
    referencia: "MB3 — Grupo de Oração (Preparação e condução)"
  },

  {
    id: "gr-27", modulo: "grupo", tema: "Igreja em Saída", essencial: true,
    pergunta: "O que significa dizer que o Grupo de Oração é chamado a ser “Igreja em saída”?",
    opcoes: [
      "Que deve abandonar a reunião de oração e dedicar-se apenas a ações sociais.",
      "Que ele deve sair da paróquia e romper com a Igreja local.",
      "Que deve realizar suas reuniões fora do templo, em praças públicas, exclusivamente.",
      "Que não existe para si mesmo: acolhe os afastados, sai ao encontro dos necessitados e envia os participantes para a missão e o serviço no mundo.",
    ],
    resposta: 3,
    explicacao: "“Igreja em saída” é a atitude missionária vivida pelo Papa Francisco: o Grupo de Oração acolhe, sai ao encontro e envia. Ele não vive fechado em si mesmo, mas a serviço da missão da Igreja no mundo.",
    referencia: "MB3 — Grupo de Oração (Igreja em saída)"
  },

  {
    id: "gr-28", modulo: "grupo", tema: "Serviços na Reunião", essencial: false,
    pergunta: "Qual deve ser a atitude do ministério de oração por cura e libertação?",
    opcoes: [
      "Substituir o acompanhamento médico e os sacramentos.",
      "Fazer barulho e pressão psicológica para que todos caiam no chão.",
      "Prometer a cura a todos como se fosse uma técnica garantida e exigir manifestações espetaculares.",
      "Orar com fé, compaixão, discrição e humildade, pedindo a ação de Deus, respeitando a liberdade e a dignidade das pessoas e em comunhão com a Igreja.",
    ],
    resposta: 3,
    explicacao: "O ministério de cura e libertação serve com fé, compaixão e discrição, sempre em comunhão com a Igreja e o discernimento. Deus é livre para agir; o servo não manipula nem transforma a oração em espetáculo.",
    referencia: "MB3 — Grupo de Oração (Serviços na Reunião de Oração)"
  },

  {
    id: "or-01", modulo: "oracao", tema: "O que é oração", essencial: true,
    pergunta: "Como o módulo de Vida de Oração define a oração?",
    opcoes: [
      "Uma técnica de relaxamento para aliviar o estresse.",
      "Comunicação com Deus: um diálogo de uma relação viva e pessoal, em que o orante fala a Deus e Ele responde.",
      "Um estado de transe em que a pessoa perde a consciência.",
      "A repetição mecânica de fórmulas para cumprir uma obrigação."
    ],
    resposta: 1,
    explicacao: "A oração é comunicação com Deus, diálogo de uma relação viva e pessoal: o orante fala a Deus e Ele responde; Ele fala ao orante e este responde adequadamente.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-02", modulo: "oracao", tema: "O que é oração", essencial: true,
    pergunta: "Qual é o duplo fundamento da oração apresentado no módulo?",
    opcoes: [
      "Na ordem da criação, o fiel é autossuficiente; na ordem da graça, é servo.",
      "A oração depende apenas do esforço psicológico humano.",
      "Na ordem da criação, o fiel é dependente; na ordem da graça, é filho.",
      "Na ordem da natureza, o fiel é senhor; na ordem da graça, é juiz."
    ],
    resposta: 2,
    explicacao: "O fundamento da oração é duplo: na ordem da criação, o fiel é dependente de Deus; na ordem da graça, é filho adotivo, chamado a chamá-Lo de Pai.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-03", modulo: "oracao", tema: "O que é oração", essencial: true,
    pergunta: "Qual é a essência da oração?",
    opcoes: [
      "A busca de experiências extraordinárias.",
      "A atividade do amor.",
      "O cumprimento rigoroso de horários.",
      "O domínio de técnicas de concentração.",
    ],
    resposta: 1,
    explicacao: "A essência da oração é a atividade do amor: o coração voltado ao Senhor, plenificado pelo seu amor, eleva-se a Deus e intercede pelos irmãos.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-04", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Complete o pensamento de Santa Teresinha citado no módulo: “A oração é um impulso do coração, é um simples olhar lançado ao céu...”",
    opcoes: [
      "“...uma prática reservada aos religiosos contemplativos.”",
      "“...uma fórmula que deve ser repetida sem distração.”",
      "“...um esforço intelectual para compreender os mistérios divinos.”",
      "“...um grito de reconhecimento e amor no meio da provação ou no meio da alegria.”"
    ],
    resposta: 3,
    explicacao: "Santa Teresinha do Menino Jesus ensina que a oração é um impulso do coração, um simples olhar lançado ao céu, um grito de reconhecimento e amor no meio da provação ou da alegria.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-05", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Segundo Santa Teresa d’Ávila, citada no módulo, oração é:",
    opcoes: [
      "“tratar de amizade, estando muitas vezes a sós, com quem sabemos que nos ama”.",
      "“um dever que basta cumprir com pontualidade”.",
      "“um combate contra as próprias emoções”.",
      "“a leitura de muitos livros espirituais”."
    ],
    resposta: 0,
    explicacao: "Santa Teresa define a oração como tratar de amizade com Deus: estar a sós com quem sabemos que nos ama. A oração é encontro de amor, não obrigação árida.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-06", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Por que a relação com o Senhor deve ser “paternal e não patronal”?",
    opcoes: [
      "Porque não é preciso obedecer a Deus.",
      "Porque Deus está distante e indiferente às nossas necessidades.",
      "Porque a oração deve ser feita apenas por padres.",
      "Porque Deus é um Pai amoroso e misericordioso, e não um patrão interesseiro que só cobra resultados."
    ],
    resposta: 3,
    explicacao: "A oração é relacionamento filial: Deus é Pai, revelado por Jesus e comunicado pelo Espírito. Ele não é um patrão que exige desempenho, mas um Pai que ama e cuida.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-07", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Qual é o efeito de uma imagem distorcida de Deus (como a de um Deus egoísta ou exigente) na vida de oração?",
    opcoes: [
      "Garante que a oração seja sempre agradável a Deus.",
      "Não tem nenhuma consequência prática.",
      "Torna a oração medrosa, desconfiada, rotineira ou fechada em preocupações mesquinhas, em vez de um encontro filial com o Pai.",
      "Ajuda a rezar com mais confiança.",
    ],
    resposta: 2,
    explicacao: "Muitas pessoas constroem uma imagem negativa de Deus, às vezes por causa de experiências familiares feridas. Isso transforma a oração em rotina, medo ou desconfiança. É preciso absorver a imagem misericordiosa e benevolente de Deus.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-08", modulo: "oracao", tema: "Caminho da oração", essencial: true,
    pergunta: "Segundo o módulo, qual é o único caminho da oração cristã?",
    opcoes: [
      "A natureza, de onde tudo se origina.",
      "Cristo: a oração cristã só tem acesso ao Pai se for feita “em nome de Jesus”, no Espírito Santo.",
      "Apenas a meditação silenciosa, sem qualquer referência a Jesus.",
      "A oração do Antigo Testamento, que dispensa a mediação de Cristo."
    ],
    resposta: 1,
    explicacao: "“Não existe outro caminho da oração cristã senão Cristo.” A santa humanidade de Jesus é o caminho pelo qual o Espírito Santo nos ensina a orar ao Pai (CIC 2664).",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-09", modulo: "oracao", tema: "Formas de oração", essencial: true,
    pergunta: "Qual lista apresenta formas de oração estudadas no módulo?",
    opcoes: [
      "Louvor, ação de graças, adoração, oração em línguas, escuta, súplica, entrega, intercessão e oração de cura.",
      "Somente o terço e a novena.",
      "Apenas a oração em línguas e a profecia.",
      "Apenas a leitura da Bíblia e o jejum."
    ],
    resposta: 0,
    explicacao: "O módulo apresenta nove formas de oração: louvor, ação de graças, adoração, oração em línguas, escuta, súplica, entrega, intercessão e cura. Todas podem ser vividas pessoalmente e na assembleia.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-10", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "O que caracteriza a oração de louvor?",
    opcoes: [
      "Reconhece que Deus é Deus e O glorifica pelo que Ele é, antes mesmo do que Ele faz; integra e conduz as outras formas de oração.",
      "Consiste em pedir a Deus bens materiais.",
      "É o arrependimento pelos pecados cometidos.",
      "É a leitura silenciosa das Escrituras.",
    ],
    resposta: 0,
    explicacao: "O louvor reconhece que Deus é Deus: canta-O pelo que Ele é, dá-Lhe glória, e integra as demais formas de oração, levando-as à fonte que é Deus (CIC 2639).",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-11", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "A oração de ação de graças está especialmente ligada a qual sacramento e atitude?",
    opcoes: [
      "Ao Matrimônio e à vida familiar.",
      "À Ordem e ao serviço dos sacerdotes.",
      "À Unção dos Enfermos e ao pedido de cura.",
      "À Eucaristia — que significa “ação de graças” — e à gratidão que reconhece os dons de Deus em todas as circunstâncias.",
    ],
    resposta: 3,
    explicacao: "A ação de graças caracteriza a oração da Igreja que celebra a Eucaristia (ação de graças). Quem agradece reconhece que tudo é dom de Deus, mesmo nas provações.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-12", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "O que é a oração de adoração?",
    opcoes: [
      "A primeira atitude do homem que se reconhece criatura diante do Criador: silêncio respeitoso diante de Deus “sempre maior”, reconhecendo que só a Ele se adora.",
      "A partilha em voz alta das próprias experiências.",
      "O canto animado que abre a reunião.",
      "O pedido insistente de milagres.",
    ],
    resposta: 0,
    explicacao: "Adorar é reconhecer que Deus é Senhor, Pai, Criador, Salvador; é silêncio respeitoso diante de Deus sempre maior. Adora-se somente a Deus: Pai, Filho e Espírito Santo (CIC 2628).",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-13", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "Sobre a oração em línguas, como forma de oração, é correto afirmar:",
    opcoes: [
      "É uma oração penitencial, reservada aos momentos de arrependimento.",
      "É uma técnica humana que se aprende com treino e repetição.",
      "É um dom reservado à oração privada, sem valor na assembleia.",
      "É um dom de Deus, expressão de louvor que sai do coração e vai além das palavras humanas; pode abrir o coração à escuta da palavra profética e permanece muitas vezes nos momentos de dificuldade."
    ],
    resposta: 3,
    explicacao: "O cântico em línguas é uma expressão de louvor, dom de Deus: sai do coração e supera as palavras humanas; em assembleia, pode abrir os corações à escuta da palavra profética.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-14", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "O que é a oração de escuta?",
    opcoes: [
      "O ato de ouvir música religiosa durante o dia.",
      "O silêncio de quem não tem nada a dizer a Deus.",
      "A leitura rápida da Bíblia para cumprir uma meta.",
      "Uma atitude de fé expectante, de acolhimento da inspiração do Espírito Santo, que esclarece, revela e orienta; quem vive na presença do Senhor distingue a sua voz (Jo 10,27).",
    ],
    resposta: 3,
    explicacao: "A oração de escuta é parte da permanência em Deus: acolhemos a inspiração do Espírito e aprendemos a distinguir a voz do Bom Pastor das outras vozes interiores.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-15", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "Na oração de entrega, qual atitude é central?",
    opcoes: [
      "Oferecer-se ao Senhor de maneira total e plena, como Jesus na cruz (Lc 23,46): entregar e deixar nas mãos de Deus, confiando na sua Palavra.",
      "Entregar apenas os problemas que não conseguimos resolver sozinhos.",
      "Exigir que Deus faça a nossa vontade.",
      "Desistir de agir e de se responsabilizar pela própria vida.",
    ],
    resposta: 0,
    explicacao: "A entrega implica despojamento total e confiança: entregar o caminho ao Senhor e deixá-lo em suas mãos, à semelhança de Jesus na cruz.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-16", modulo: "oracao", tema: "Formas de oração", essencial: true,
    pergunta: "O que é a oração de intercessão?",
    opcoes: [
      "Uma oração que busca apenas o próprio bem-estar.",
      "Uma oração penitencial pelos próprios pecados.",
      "Uma oração de pedido em favor dos outros, que nos conforma à oração de Jesus, único Intercessor junto do Pai (Hb 7,25) e ao Espírito que intercede por nós (Rm 8,26-27).",
      "Uma oração de louvor feita em línguas.",
    ],
    resposta: 2,
    explicacao: "Interceder é rezar em favor de outros — da Igreja, dos pecadores, dos que sofrem, das nações. A intercessão cristã participa da mediação de Cristo e da intercessão do Espírito Santo.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-17", modulo: "oracao", tema: "Formas de oração", essencial: false,
    pergunta: "Qual forma de oração corresponde a pedir a Deus, com confiança e perseverança, aquilo de que necessitamos, unindo nossa vontade à d’Ele?",
    opcoes: [
      "A oração de ação de graças.",
      "A oração de entrega.",
      "A oração de súplica.",
      "A oração de adoração.",
    ],
    resposta: 2,
    explicacao: "Na súplica (petição) apresentamos a Deus os nossos pedidos com confiança, perseverança e humildade, pedindo que se faça a sua vontade.",
    referencia: "MB4 — Vida de Oração (As formas de oração)"
  },

  {
    id: "or-18", modulo: "oracao", tema: "Caminho da oração", essencial: false,
    pergunta: "Por que a oração cristã é filial e tem a marca da confiança?",
    opcoes: [
      "Porque Jesus nos ensina a chamar Deus de Pai e a rezar com confiança filial, como no Pai Nosso (Mt 6,9; Lc 11,2).",
      "Porque a oração ao Pai dispensa o Espírito Santo.",
      "Porque a oração cristã deve ser feita apenas ao Pai, sem referência a Jesus.",
      "Porque o Pai é uma força impessoal."
    ],
    resposta: 0,
    explicacao: "A oração cristã é filial: pelo Espírito recebemos a possibilidade de chamar Deus de “Abba, Pai” (Rm 8,15; Gl 4,6). Jesus ensina-nos o Pai Nosso como oração modelo.",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-19", modulo: "oracao", tema: "Caminho da oração", essencial: false,
    pergunta: "Qual é o exemplo de oração deixado por Jesus nos Evangelhos?",
    opcoes: [
      "Jesus só orava quando estava cercado de multidões.",
      "Jesus orava frequentemente, retirando-se para lugares desertos (Mc 1,35; Lc 5,16) e buscando o Pai antes das decisões importantes.",
      "Jesus não orava, pois era Deus.",
      "Jesus orava apenas uma vez por ano, em Jerusalém."
    ],
    resposta: 1,
    explicacao: "Jesus viveu unido ao Pai durante toda a sua existência terrestre: retirava-se para rezar, passava noites em oração e buscava o Pai antes das decisões importantes, como a escolha dos Doze (Lc 6,12-13).",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-20", modulo: "oracao", tema: "Caminho da oração", essencial: false,
    pergunta: "Qual é a forma tradicional de pedir a vinda do Espírito Santo na oração?",
    opcoes: [
      "Fazer apenas orações de súplica material.",
      "Recitar o Credo em voz alta.",
      "Invocar o Pai por Cristo, nosso Senhor, para que nos dê o Espírito Consolador.",
      "Pedir diretamente aos santos, pois Deus não atende pedidos sobre o Espírito.",
    ],
    resposta: 2,
    explicacao: "A forma tradicional é invocar o Pai por Cristo para que nos dê o Espírito Consolador (CIC 2670-2672). É o Espírito que nos faz dizer “Jesus é Senhor” (1 Cor 12,3) e “Pai” (Rm 8,15).",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-21", modulo: "oracao", tema: "Caminho da oração", essencial: false,
    pergunta: "Qual é o lugar de Maria no caminho da oração?",
    opcoes: [
      "Maria ocupa o lugar do Espírito Santo na oração.",
      "Maria é apenas uma figura histórica, sem relação com a oração.",
      "Maria é modelo de oração, escuta, silêncio e disponibilidade (“Eis aqui a serva do Senhor”, Lc 1,38; guardava tudo no coração, Lc 2,19); com ela aprendemos a acolher o Espírito.",
      "Maria deve ser ignorada na oração cristã.",
    ],
    resposta: 2,
    explicacao: "Em comunhão com a Santa Mãe de Deus aprendemos a acolher o Espírito e a meditar a Palavra. Maria é a orante por excelência, que aponta sempre para Jesus.",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-22", modulo: "oracao", tema: "Vida de oração", essencial: true,
    pergunta: "O que caracteriza a vida de oração?",
    opcoes: [
      "Orar somente quando se sente emoção.",
      "“Orai sem cessar” (1 Ts 5,17): a oração não é apenas um momento, mas uma vida inteira vivida na presença de Deus, alimentada pela Palavra, pelos sacramentos e pela caridade.",
      "Rezar apenas em momentos de crise.",
      "Reservar a oração a um horário isolado do domingo e viver o resto da semana sem Deus."
    ],
    resposta: 1,
    explicacao: "A vida de oração é uma atitude permanente: viver na presença de Deus, transformando trabalho, relações e decisões em diálogo com Ele, sustentados pela Palavra e pelos sacramentos.",
    referencia: "MB4 — Vida de Oração (A vida de oração)"
  },

  {
    id: "or-23", modulo: "oracao", tema: "Vida de oração", essencial: false,
    pergunta: "Diante de dificuldades como distração, secura, rotina ou desânimo na oração, qual é a atitude recomendada?",
    opcoes: [
      "Aumentar apenas as práticas externas e abandonar a oração pessoal.",
      "Abandonar a oração até que volte a emoção.",
      "Trocar de religião ou de prática espiritual.",
      "Perseverar com humildade e fidelidade, retomando sempre que necessário, porque a oração vale pela fidelidade e não apenas pela emoção.",
    ],
    resposta: 3,
    explicacao: "As dificuldades fazem parte do caminho de todo orante. O remédio é a perseverança, a humildade e a fidelidade: mesmo seco, o orante continua se apresentando diante de Deus.",
    referencia: "MB4 — Vida de Oração (A vida de oração)"
  },

  {
    id: "or-24", modulo: "oracao", tema: "Vida de oração", essencial: false,
    pergunta: "Segundo o módulo, o que a oração vivida com fidelidade produz na vida do fiel?",
    opcoes: [
      "Apenas emoções passageiras, sem efeitos duradouros nas atitudes.",
      "O isolamento do fiel em relação à comunidade e à missão.",
      "Transforma a vida: gera caridade, discernimento, paz e coragem para a missão.",
      "Garantia de prosperidade material e de ausência de provações."
    ],
    resposta: 2,
    explicacao: "A oração feita com fidelidade não se reduz a um momento isolado: transforma a vida, gerando caridade, discernimento, paz e coragem para a missão.",
    referencia: "MB4 — Vida de Oração (A vida de oração)"
  },

  {
    id: "or-25", modulo: "oracao", tema: "Proposta de vida de oração", essencial: true,
    pergunta: "Qual é a meta da proposta de vida de oração apresentada pelo módulo?",
    opcoes: [
      "Ser amigo de Deus: viver em intimidade e confiança com Ele, como Jesus nos revelou (Jo 15,15).",
      "Ter experiências místicas extraordinárias todos os dias.",
      "Cumprir um número fixo de orações para obter recompensas.",
      "Separar-se da comunidade para rezar sozinho."
    ],
    resposta: 0,
    explicacao: "A proposta de vida de oração é “ser amigo de Deus”: construir uma relação de intimidade e amizade com Ele, organizando a vida com meios concretos de oração, fidelidade e vida comunitária.",
    referencia: "MB4 — Vida de Oração (Proposta de vida de oração: ser amigo de Deus)"
  },

  {
    id: "or-26", modulo: "oracao", tema: "Oração do Senhor", essencial: false,
    pergunta: "Na oração do Pai Nosso, qual é a ordem das petições?",
    opcoes: [
      "Primeiro pedimos o perdão dos pecados; depois o pão de cada dia e, por último, a glória do Pai.",
      "Pedimos apenas o necessário para a vida presente, pois o Pai Nosso não contém petições voltadas à glória de Deus.",
      "Primeiro as petições voltadas para a glória do Pai (o nome santificado, o Reino, a sua vontade); depois pedimos o necessário para a vida: o pão, o perdão e a proteção na tentação.",
      "Primeiro pedimos o pão, o perdão e a proteção; depois a glória de Deus."
    ],
    resposta: 2,
    explicacao: "No Pai Nosso, as primeiras petições dizem respeito ao Pai (nome, Reino, vontade) e só depois pedimos o pão de cada dia, o perdão e a libertação da tentação e do mal (Mt 6,9-13).",
    referencia: "MB4 — Vida de Oração (A oração do Senhor)"
  },

  {
    id: "ca-01", modulo: "carismas", tema: "Carismas: conceito", essencial: true,
    pergunta: "Qual é o significado da palavra “carisma” e o que ela designa?",
    opcoes: [
      "Palavra que designa cargos hierárquicos da Igreja.",
      "Palavra de origem grega que significa dom, graça, presente gratuito dado pelo Espírito Santo para o bem comum.",
      "Palavra de origem latina que significa obrigação imposta pela lei.",
      "Palavra que designa apenas os dons naturais adquiridos por estudo.",
    ],
    resposta: 1,
    explicacao: "Carisma (chárisma, em grego) significa dom, graça, presente. São dons gratuitos do Espírito Santo, distribuídos como Ele quer (1 Cor 12,11), não conquistas ou méritos humanos.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-02", modulo: "carismas", tema: "Carismas: conceito", essencial: false,
    pergunta: "Os carismas são uma novidade trazida pela Renovação Carismática Católica?",
    opcoes: [
      "Sim, surgiram apenas depois do Concílio Vaticano II.",
      "Sim, foram inventados pela RCC no século XX.",
      "Não: eram comuns no início da Igreja (Atos e cartas de São Paulo) e se mantiveram ao longo da história, especialmente entre os santos; a RCC redescobriu sua atualidade para todos os que creem.",
      "Não, mas existiram apenas no Antigo Testamento.",
    ],
    resposta: 2,
    explicacao: "Os carismas não são novidades trazidas pela RCC, a não ser no aspecto de seu exercício nos tempos atuais. Basta ler os Atos dos Apóstolos e as cartas de São Paulo; depois se mantiveram restritos a alguns santos, e hoje são redescobertos como dons para todos os que creem.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-03", modulo: "carismas", tema: "Carismas: conceito", essencial: true,
    pergunta: "Para que servem os carismas?",
    opcoes: [
      "Para substituir a oração, os sacramentos e a caridade.",
      "Para adivinhar o futuro e resolver problemas financeiros.",
      "Para o proveito pessoal, a vaidade e o destaque de quem os recebe.",
      "Para o bem comum e a edificação da Igreja (1 Cor 12,7; 14,12).",
    ],
    resposta: 3,
    explicacao: "Cada um recebe a manifestação do Espírito para o bem comum (1 Cor 12,7). Os carismas são para servir, edificar a Igreja e levar as pessoas a Deus, nunca para autopromoção.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-04", modulo: "carismas", tema: "Dons infusos e efusos", essencial: true,
    pergunta: "Qual a diferença entre dons infusos e dons efusos?",
    opcoes: [
      "Os infusos são dons naturais; os efusos são os mandamentos da Igreja.",
      "Não existe diferença entre eles.",
      "Os infusos são os sete dons do Espírito Santo (Is 11,1-3), concedidos para o crescimento pessoal e o fortalecimento das virtudes; os efusos são os carismas (1 Cor 12,8-10), dados para o serviço e o bem comum.",
      "Os infusos são para o serviço público; os efusos são para a santificação individual.",
    ],
    resposta: 2,
    explicacao: "Os dons infusos (temor de Deus, fortaleza, piedade, conselho, ciência, sabedoria e entendimento) aperfeiçoam o cristão para a santidade pessoal. Os dons efusos (carismas) são manifestações atuais para o serviço e a edificação da comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (Dons infusos e efusos)"
  },

  {
    id: "ca-05", modulo: "carismas", tema: "Dons infusos e efusos", essencial: true,
    pergunta: "Quantos são os carismas efusos estudados no módulo e quais são eles?",
    opcoes: [
      "São sete: sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus.",
      "São três: profecia, cura e línguas.",
      "São nove: línguas, profecia, interpretação, palavra de ciência, palavra de sabedoria, discernimento dos espíritos, cura, fé e milagres (cf. 1 Cor 12,8-10).",
      "São dez: os nove carismas mais o dízimo."
    ],
    resposta: 2,
    explicacao: "São nove os carismas efusos estudados: línguas, profecia e interpretação; palavra de ciência e palavra de sabedoria; discernimento dos espíritos; cura; fé; milagres. Os sete dons listados na outra opção são os dons infusos do Espírito Santo.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-06", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Quais são os três tipos de interpretação das línguas apresentados no módulo?",
    opcoes: [
      "Interpretação literal, alegórica e moral, conforme o sentido da Escritura.",
      "Interpretação verdadeira (vem do Espírito Santo), não interpretação (origem humana) e falsa interpretação (influenciada pelo demônio).",
      "Interpretação privada, comunitária e litúrgica, conforme o momento da oração.",
      "Interpretação traduzida, simultânea e resumida, conforme o tamanho da mensagem."
    ],
    resposta: 1,
    explicacao: "Conforme o dom de profecia, a interpretação é verdadeira quando vem do Espírito Santo; há também a não interpretação, quando as palavras têm origem na mente humana, e a falsa interpretação, influenciada pelo demônio.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-07", modulo: "carismas", tema: "Dom das línguas", essencial: true,
    pergunta: "Quais são as três modalidades do dom das línguas?",
    opcoes: [
      "Ler, escrever e traduzir em línguas.",
      "Louvar, pregar e ensinar em línguas.",
      "Profetizar, curar e interpretar.",
      "Orar, falar e cantar em línguas."
    ],
    resposta: 3,
    explicacao: "O módulo estuda as três modalidades do carisma da variedade das línguas: o orar, o falar e o cantar em línguas.",
    referencia: "MB5 — Carismas, Dons do Espírito (O dom das línguas)"
  },

  {
    id: "ca-08", modulo: "carismas", tema: "Dom das línguas", essencial: false,
    pergunta: "Qual é a finalidade principal do dom das línguas em seu uso privado?",
    opcoes: [
      "Provar que a pessoa é mais santa que as outras.",
      "Anunciar mensagens públicas sem necessidade de interpretação.",
      "Impressionar as pessoas ao redor com sinais extraordinários.",
      "Edificar a própria pessoa, pois quem fala em línguas fala a Deus, de coisas misteriosas, e o Espírito intercede com gemidos inefáveis (1 Cor 14,2-4; Rm 8,26-27).",
    ],
    resposta: 3,
    explicacao: "No uso privado, o dom das línguas é um dom para a santificação pessoal: o Espírito ora em nós e intercede por nós segundo Deus (Rm 8,26-27), trazendo alegria, paz e intimidade com Deus.",
    referencia: "MB5 — Carismas, Dons do Espírito (O dom das línguas)"
  },

  {
    id: "ca-09", modulo: "carismas", tema: "Dom das línguas", essencial: false,
    pergunta: "Quando alguém fala em línguas em voz alta diante da assembleia, o que se requer?",
    opcoes: [
      "Que a assembleia se retire imediatamente.",
      "Que se ore pedindo o dom de interpretar, para que a assembleia receba edificação (1 Cor 14,5.13).",
      "Que todos falem ao mesmo tempo, em sinal de fervor.",
      "Que a mensagem seja traduzida por um tradutor profissional.",
    ],
    resposta: 1,
    explicacao: "Quem fala em línguas diante da assembleia deve pedir o dom de interpretar, para que a igreja receba edificação (1 Cor 14,5.13). Sem interpretação, a mensagem pública não edifica a comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (O dom das línguas)"
  },

  {
    id: "ca-10", modulo: "carismas", tema: "Dom das línguas", essencial: false,
    pergunta: "Ao orar em línguas, qual é o estado da pessoa?",
    opcoes: [
      "Permanece no pleno domínio de suas faculdades, consciente, livre para começar e terminar quando quiser, podendo controlar o tom da voz para estar em harmonia com os demais.",
      "Entra em transe e perde o controle de si mesma.",
      "Fica impossibilitada de entender qualquer coisa e deve ser controlada por outra pessoa.",
      "É tomada por uma força estranha que ela não pode interromper.",
    ],
    resposta: 0,
    explicacao: "A oração em línguas não suprime a consciência: quem ora permanece livre e no controle de suas faculdades, podendo começar e terminar quando quer. Não é transe.",
    referencia: "MB5 — Carismas, Dons do Espírito (O dom das línguas)"
  },

  {
    id: "ca-11", modulo: "carismas", tema: "Profecia", essencial: true,
    pergunta: "O que é o carisma da profecia?",
    opcoes: [
      "Um dom de adivinhação do futuro, sem relação com a fé.",
      "Uma palavra inspirada pelo Espírito, falada em nome de Deus à assembleia, para exortar, encorajar, consolar e corrigir (1 Cor 14,3).",
      "Uma pregação preparada com antecedência pelo pregador.",
      "A capacidade de interpretar sonhos.",
    ],
    resposta: 1,
    explicacao: "A profecia é uma palavra inspirada pelo Espírito que manifesta a vontade de Deus nas circunstâncias presentes, para edificação, exortação e consolação (1 Cor 14,3).",
    referencia: "MB5 — Carismas, Dons do Espírito (Carisma da profecia)"
  },

  {
    id: "ca-12", modulo: "carismas", tema: "Profecia", essencial: false,
    pergunta: "Qual é o efeito habitual da palavra profética em quem a acolhe?",
    opcoes: [
      "Indiferença total.",
      "Medo paralisante e confusão.",
      "Sentimento de superioridade sobre os demais.",
      "Um movimento de conversão, gratidão ao Senhor e sentimento de paz; pode revelar os segredos do coração e levar à adoração (1 Cor 14,24-25).",
    ],
    resposta: 3,
    explicacao: "A profecia geralmente suscita conversão, agradecimento e paz. Pode confirmar o que já se sabia ou trazer luz sobre uma situação; ocasionalmente pode indicar algo futuro, mas não comunica revelações sensacionais.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carisma da profecia)"
  },

  {
    id: "ca-13", modulo: "carismas", tema: "Profecia", essencial: false,
    pergunta: "Como deve ser acolhida toda palavra profética?",
    opcoes: [
      "Com discernimento: examinar se está de acordo com a fé e a doutrina da Igreja e com os frutos; o profeta fala com humildade e não em nome próprio.",
      "Como garantia de que tudo o que a pessoa disser acontecerá.",
      "Com desconfiança total, rejeitando-a sempre.",
      "Como palavra absoluta de Deus, sem necessidade de discernimento.",
    ],
    resposta: 0,
    explicacao: "Toda profecia deve ser discernida (1 Ts 5,19-21; 1 Jo 4,1). O profeta não fala em nome próprio nem substitui a autoridade da Igreja; a palavra deve conduzir a Cristo e à edificação da comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carisma da profecia)"
  },

  {
    id: "ca-14", modulo: "carismas", tema: "Interpretação das línguas", essencial: true,
    pergunta: "O que é o carisma da interpretação das línguas?",
    opcoes: [
      "A capacidade de falar várias línguas ao mesmo tempo.",
      "A faculdade de perceber o sentido da oração ou da profecia em línguas e comunicá-lo à comunidade, tornando a mensagem compreensível.",
      "O dom de aprender qualquer idioma humano em poucos dias.",
      "A capacidade de traduzir a Bíblia do grego e do hebraico.",
    ],
    resposta: 1,
    explicacao: "A interpretação das línguas é o impulso do Espírito pelo qual a pessoa capta o sentido da mensagem em línguas e a comunica à assembleia. É uma profecia antecedida e motivada pelo dom das línguas.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-15", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Por que o dom da interpretação das línguas NÃO se confunde com tradução?",
    opcoes: [
      "Porque a interpretação é sempre uma mensagem longa e detalhada.",
      "Porque a tradução substitui palavras de uma língua pelas de outra, enquanto a interpretação capta o sentido da mensagem sob a unção do Espírito.",
      "Porque a interpretação não tem nenhuma relação com a mensagem em línguas.",
      "Porque a tradução só pode ser feita por sacerdotes."
    ],
    resposta: 1,
    explicacao: "A tradução substitui palavras de uma língua pelas de outra. A interpretação das línguas é um impulso espiritual que capta o sentido da mensagem e o comunica de forma clara e condizente, para edificação da comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-16", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Como pode ocorrer a interpretação das línguas na comunidade?",
    opcoes: [
      "Somente por meio de um tradutor oficial da diocese.",
      "Apenas por escrito e com aprovação do bispo no momento.",
      "Pode vir pela mesma pessoa ou por outra, de forma direta (como uma palavra profética) ou indireta (visualização, recordação de versículos ou fatos).",
      "Nunca ocorre em assembleia."
    ],
    resposta: 2,
    explicacao: "A interpretação pode vir pela mesma pessoa que falou em línguas ou por outra, de modo direto ou indireto, após a mensagem em línguas e o silêncio de escuta. Deve ser clara e condizente.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-17", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Na interpretação das línguas, quando várias pessoas recebem a mesma interpretação da mensagem ouvida, o que se deve fazer?",
    opcoes: [
      "Dizer “Eu confirmo”, como também se faz na profecia.",
      "Pedir que a mensagem em línguas seja repetida antes da interpretação.",
      "Guardar silêncio até que apenas uma pessoa confirme a interpretação.",
      "Procurar um tradutor oficial para conferir a mensagem."
    ],
    resposta: 0,
    explicacao: "Como na profecia, por vezes várias pessoas recebem a mesma interpretação da mensagem ouvida; nesse caso, deve-se dizer “Eu confirmo”.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-18", modulo: "carismas", tema: "Palavra de ciência", essencial: true,
    pergunta: "O que é a palavra de ciência?",
    opcoes: [
      "Uma revelação sobrenatural de algo que Deus conhece: fatos, situações, feridas ou problemas que não são do conhecimento de quem ora, mas que é necessário saber naquele momento.",
      "A capacidade de prever o futuro com exatidão.",
      "Um dom de sabedoria para administrar os bens da Igreja.",
      "O conhecimento adquirido pelo estudo de teologia e filosofia.",
    ],
    resposta: 0,
    explicacao: "A palavra de ciência é uma revelação sobrenatural de algo que Deus conhece — o “diagnóstico de Deus”. Não depende de informação, cultura ou raciocínio; é dom gratuito do Espírito.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de ciência)"
  },

  {
    id: "ca-19", modulo: "carismas", tema: "Palavra de ciência", essencial: false,
    pergunta: "Como a palavra de ciência costuma se manifestar?",
    opcoes: [
      "Como uma voz audível que todos ao redor escutam.",
      "Como uma certeza interior que chega à mente, algumas vezes uma palavra, um quadro ou uma cena, muitas vezes após a oração em línguas.",
      "Como um cálculo matemático elaborado.",
      "Como um sonho interpretado por um especialista.",
    ],
    resposta: 1,
    explicacao: "A palavra de ciência é percebida como uma certeza interior que chega à mente, frequentemente após a oração em línguas. Pode ser uma palavra, um quadro, uma cena; o Senhor mostra o que está curando, transformando ou chamando à conversão.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de ciência)"
  },

  {
    id: "ca-20", modulo: "carismas", tema: "Palavra de ciência", essencial: false,
    pergunta: "Quais virtudes são necessárias para exercer bem a palavra de ciência?",
    opcoes: [
      "Sigilo, prudência, sabedoria e discernimento.",
      "Espontaneidade sem qualquer filtro.",
      "Gosto por revelações públicas e chamar a atenção.",
      "Coragem temerária e desejo de confronto.",
    ],
    resposta: 0,
    explicacao: "Por lidar com realidades íntimas e feridas das pessoas, a palavra de ciência exige sigilo, prudência, sabedoria e discernimento, para não expor ninguém nem causar confusão.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de ciência)"
  },

  {
    id: "ca-21", modulo: "carismas", tema: "Palavra de sabedoria", essencial: true,
    pergunta: "O que é a palavra de sabedoria?",
    opcoes: [
      "Uma palavra, atitude ou ação inspirada pelo Espírito que ilumina uma situação concreta, inspirando a pessoa a agir, falar ou decidir conforme a vontade de Deus.",
      "A revelação de um fato oculto do passado.",
      "Um ensinamento filosófico aprendido nos livros.",
      "A capacidade de resolver problemas matemáticos.",
    ],
    resposta: 0,
    explicacao: "Pelo dom da palavra de sabedoria, a pessoa sente que o Senhor a guia para fazer ou dizer algo em determinado momento, para que as pessoas percebam a verdade e decidam de acordo com a vontade de Deus.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de sabedoria)"
  },

  {
    id: "ca-22", modulo: "carismas", tema: "Palavra de sabedoria", essencial: false,
    pergunta: "Qual é a diferença entre palavra de ciência e palavra de sabedoria?",
    opcoes: [
      "A sabedoria é apenas humana; a ciência é divina.",
      "A ciência é para o estudo; a sabedoria é para a oração em línguas.",
      "São exatamente a mesma coisa, com nomes diferentes.",
      "A palavra de ciência revela um fato ou situação (“o que está acontecendo”); a palavra de sabedoria indica a direção, a atitude ou a solução (“o que Deus quer que se faça”).",
    ],
    resposta: 3,
    explicacao: "A ciência é como o diagnóstico de Deus, pois revela a situação; a palavra de sabedoria é a luz que mostra o caminho e a decisão a tomar. Os dois dons se complementam.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de sabedoria)"
  },

  {
    id: "ca-23", modulo: "carismas", tema: "Palavra de sabedoria", essencial: false,
    pergunta: "Segundo o módulo, quais são os três tipos de sabedoria?",
    opcoes: [
      "Sabedoria científica, filosófica e artística.",
      "Sabedoria antiga, medieval e moderna.",
      "Sabedoria infantil, adulta e madura.",
      "Sabedoria humana (adquirida pelo esforço), diabólica (terrena, egoísta — Tg 3,14-15) e divina (dom do Espírito)."
    ],
    resposta: 3,
    explicacao: "O módulo distingue: sabedoria humana, adquirida pelo esforço e pela ciência; sabedoria diabólica, terrena e egoísta (Tg 3,14-15); e sabedoria divina, dom do Espírito Santo.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de sabedoria)"
  },

  {
    id: "ca-24", modulo: "carismas", tema: "Discernimento dos espíritos", essencial: true,
    pergunta: "O que é o carisma do discernimento dos espíritos?",
    opcoes: [
      "O dom de conhecer o futuro de cada pessoa.",
      "A capacidade de perceber, intuitiva e instantaneamente, qual espírito está presente e operante em uma palavra, ação, situação ou pessoa: o Espírito de Deus, o espírito humano ou o espírito do mal.",
      "A habilidade de convencer os outros nas discussões.",
      "A capacidade de julgar e condenar as pessoas pelos seus pecados.",
    ],
    resposta: 1,
    explicacao: "O discernimento dos espíritos é o dom que nos abre os olhos para o mundo invisível e nos mostra qual espírito está impulsionando uma ação, palavra, desejo, decisão ou situação, distinguindo o santo, o humano e o diabólico.",
    referencia: "MB5 — Carismas, Dons do Espírito (Discernimento dos espíritos)"
  },

  {
    id: "ca-25", modulo: "carismas", tema: "Discernimento dos espíritos", essencial: false,
    pergunta: "O discernimento dos espíritos NÃO é:",
    opcoes: [
      "Um juízo temerário sobre as pessoas e sua conduta.",
      "Um dom necessário a quem coordena ou preside uma reunião.",
      "Um dom que deve caminhar junto com o discernimento doutrinal e reflexivo.",
      "Uma luz para reconhecer a origem de certos fenômenos.",
    ],
    resposta: 0,
    explicacao: "O discernimento dos espíritos trata dos espíritos, não de um juízo temerário sobre as pessoas. Ele deve ser exercido com caridade, prudência e em comunhão com a doutrina da Igreja.",
    referencia: "MB5 — Carismas, Dons do Espírito (Discernimento dos espíritos)"
  },

  {
    id: "ca-26", modulo: "carismas", tema: "Discernimento dos espíritos", essencial: false,
    pergunta: "Quais são os três tipos de discernimento apresentados no módulo?",
    opcoes: [
      "Natural, sobrenatural e diabólico.",
      "Reflexivo (bom senso), doutrinal (Escritura, Tradição e doutrina) e carismático (1 Cor 12,10).",
      "Físico, emocional e espiritual.",
      "Pessoal, comunitário e litúrgico."
    ],
    resposta: 1,
    explicacao: "O discernimento reflexivo usa a inteligência, a experiência e o estudo; o doutrinal se apoia na Escritura, na Tradição e no Magistério; o carismático é a capacidade dada pelo Espírito de distinguir interiormente qual espírito está agindo. Os três se completam.",
    referencia: "MB5 — Carismas, Dons do Espírito (Discernimento dos espíritos)"
  },

  {
    id: "ca-27", modulo: "carismas", tema: "Discernimento dos espíritos", essencial: false,
    pergunta: "Qual palavra de Jesus é indicada como critério do discernimento doutrinal?",
    opcoes: [
      "“Não julgueis e não sereis julgados” (Mt 7,1).",
      "“Ai dos que riem agora” (Lc 6,25).",
      "“A letra mata, mas o Espírito vivifica” (2 Cor 3,6).",
      "“Pelos seus frutos os conhecereis” (Mt 7,16-20).",
    ],
    resposta: 3,
    explicacao: "Pelo discernimento doutrinal, à luz da Palavra e da doutrina da Igreja, reconhecemos os falsos profetas pelos seus frutos (Mt 7,16-20).",
    referencia: "MB5 — Carismas, Dons do Espírito (Discernimento dos espíritos)"
  },

  {
    id: "ca-28", modulo: "carismas", tema: "Cura, fé e milagres", essencial: true,
    pergunta: "Por que os carismas de cura, fé e milagres são chamados “dons-sinais”?",
    opcoes: [
      "Porque são sinais de que a pessoa que ora é mais santa que as outras.",
      "Porque indicam quem será salvo e quem será condenado.",
      "Porque substituem os sacramentos da Igreja.",
      "Porque sinalizam algo de extraordinário realizado pelo poder de Deus, manifestam sua presença e confirmam a verdade da mensagem cristã.",
    ],
    resposta: 3,
    explicacao: "Cura, fé e milagres são “dons-sinais”: manifestam o poder de Deus no mundo e confirmam a palavra do Senhor (Mc 16,20), levando à conversão e à glorificação de Deus.",
    referencia: "MB5 — Carismas, Dons do Espírito (Cura, fé e milagres)"
  },

  {
    id: "ca-29", modulo: "carismas", tema: "Cura, fé e milagres", essencial: false,
    pergunta: "Qual é a atitude correta em relação ao carisma da cura?",
    opcoes: [
      "Orar com fé e compaixão, cooperando com a ação de Deus, sem transformar a oração em técnica ou espetáculo, respeitando o plano de Deus e sem substituir os meios humanos e médicos.",
      "Culpabilizar quem não é curado por falta de fé.",
      "Abandonar os tratamentos médicos.",
      "Garantir que todos serão curados se tiverem fé suficiente.",
    ],
    resposta: 0,
    explicacao: "A cura é sinal do Reino e dom da graça. O servo coopera com Deus pela oração e imposição das mãos (Mc 16,18; Tg 5,14-15), com fé, humildade e respeito ao plano de Deus, sem culpabilizar ninguém nem abandonar os meios humanos.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carisma da cura)"
  },

  {
    id: "ca-30", modulo: "carismas", tema: "Cura, fé e milagres", essencial: false,
    pergunta: "Qual é a diferença entre a fé teologal e o dom carismático da fé?",
    opcoes: [
      "Não há diferença entre elas.",
      "A fé teologal é a adesão às verdades reveladas por Deus; o dom carismático da fé é uma certeza dada pelo Espírito para crer que Deus age em determinada situação concreta.",
      "A fé teologal é para os leigos; o dom carismático é para os sacerdotes.",
      "A fé teologal é um sentimento; o dom carismático é uma virtude natural.",
    ],
    resposta: 1,
    explicacao: "A fé teologal crê nas verdades reveladas e é necessária para a salvação. O dom carismático da fé é uma graça especial que dá ousadia e certeza para crer na ação de Deus em uma situação específica (Mc 11,24).",
    referencia: "MB5 — Carismas, Dons do Espírito (Carisma da fé)"
  },

  {
    id: "ca-31", modulo: "carismas", tema: "Cura, fé e milagres", essencial: false,
    pergunta: "O que é o dom de milagres?",
    opcoes: [
      "A capacidade humana de quebrar as leis da natureza por conta própria.",
      "Um fenômeno de ilusionismo religioso.",
      "A ação extraordinária do poder de Deus que intervém em determinada situação, confirmando a fé e apontando para a cruz e a ressurreição.",
      "Um dom reservado ao Antigo Testamento.",
    ],
    resposta: 2,
    explicacao: "O dom de milagres é a ação poderosa de Deus intervindo extraordinariamente em situações concretas; ele confirma a mensagem cristã (Mc 16,20) e aponta sempre para a cruz e a ressurreição de Cristo.",
    referencia: "MB5 — Carismas, Dons do Espírito (Dom de milagres)"
  },

  {
    id: "ca-32", modulo: "carismas", tema: "Carismas: conceito", essencial: true,
    pergunta: "Como devem ser exercidos os carismas na comunidade?",
    opcoes: [
      "Somente em grandes eventos, para causar impacto.",
      "Sem qualquer participação da comunidade ou dos pastores.",
      "Com amor, ordem e submissão ao discernimento: sem caridade, os carismas nada são (1 Cor 13); tudo deve ser feito com decência e ordem (1 Cor 14,40).",
      "De qualquer maneira, pois os dons justificam qualquer atitude.",
    ],
    resposta: 2,
    explicacao: "Os carismas são dons de amor e servem à edificação. Sem amor, nada somos (1 Cor 13,1-3); por isso devem ser exercidos com ordem, humildade, discernimento e em comunhão com a Igreja (1 Cor 14,40).",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ig-01", modulo: "igreja", tema: "Aspectos gerais da Igreja", essencial: true,
    pergunta: "Qual é o sentido original da palavra “Igreja” (do grego ekklesía)?",
    opcoes: [
      "Assembleia convocada: o povo que Deus convoca e reúne para si, na comunhão do Pai, do Filho e do Espírito Santo.",
      "Uma organização exclusivamente humana, sem origem divina.",
      "Um grupo de pessoas que se reúnem para fins sociais.",
      "Um edifício construído para abrigar os fiéis.",
    ],
    resposta: 0,
    explicacao: "Ekklesía significa assembleia convocada. A Igreja é o povo que Deus convoca e reúne em comunhão com a Santíssima Trindade, para louvá-Lo, servi-Lo e testemunhar seu Reino.",
    referencia: "MB6 — Igreja (Aspectos gerais da Igreja)"
  },

  {
    id: "ig-02", modulo: "igreja", tema: "Aspectos gerais da Igreja", essencial: true,
    pergunta: "Na imagem do Corpo de Cristo, qual é o lugar de Cristo e dos cristãos?",
    opcoes: [
      "Cristo é um membro como os outros, sem distinção.",
      "A imagem do Corpo de Cristo é estranha à Escritura.",
      "Os cristãos são a cabeça e Cristo é apenas um modelo distante.",
      "Cristo é a Cabeça e nós somos os membros do seu Corpo, que é a Igreja (Cl 1,18; 1 Cor 12,27).",
    ],
    resposta: 3,
    explicacao: "A Igreja é o Corpo de Cristo (Cl 1,18.24; Ef 1,22-23; 1 Cor 12,27): Cristo é a Cabeça, e todos os batizados são membros, unidos pelo Espírito e chamados a colaborar na missão.",
    referencia: "MB6 — Igreja (Aspectos gerais da Igreja)"
  },

  {
    id: "ig-03", modulo: "igreja", tema: "Aspectos gerais da Igreja", essencial: false,
    pergunta: "Qual alternativa NÃO é uma imagem bíblica da Igreja?",
    opcoes: [
      "Templo do Espírito Santo.",
      "Povo de Deus.",
      "Esposa de Cristo.",
      "Multidão de consumidores.",
    ],
    resposta: 3,
    explicacao: "A Escritura apresenta a Igreja como Povo de Deus, Corpo de Cristo, Templo do Espírito, Esposa de Cristo, Rebanho, Vinha e Sacramento de salvação. “Multidão de consumidores” não é imagem bíblica.",
    referencia: "MB6 — Igreja (Aspectos gerais da Igreja)"
  },

  {
    id: "ig-04", modulo: "igreja", tema: "Aspectos gerais da Igreja", essencial: false,
    pergunta: "Sobre a origem da Igreja, é correto afirmar:",
    opcoes: [
      "Foi inventada pelos reformadores do século XVI.",
      "Foi criada pelo imperador Constantino no século IV.",
      "Foi fundada por Jesus Cristo, que a edificou sobre Pedro e os Apóstolos (Mt 16,18); nasceu do seu lado aberto na cruz e manifestou-se ao mundo em Pentecostes.",
      "Surgiu da iniciativa de um grupo de leigos em 1967.",
    ],
    resposta: 2,
    explicacao: "A Igreja foi fundada por Cristo sobre Pedro e os Apóstolos (Mt 16,18; Ef 2,20); nasceu do seu lado aberto na cruz e foi manifestada ao mundo no dia de Pentecostes (At 2).",
    referencia: "MB6 — Igreja (Aspectos gerais da Igreja)"
  },

  {
    id: "ig-05", modulo: "igreja", tema: "Marcas da Igreja", essencial: true,
    pergunta: "Quais são as quatro notas (marcas) da Igreja professadas no Credo?",
    opcoes: [
      "Romana, milanesa, oriental e ocidental.",
      "Una, santa, católica e apostólica.",
      "Universal, popular, carismática e missionária.",
      "Visível, invisível, institucional e carismática.",
    ],
    resposta: 1,
    explicacao: "O Credo niceno-constantinopolitano professa a Igreja como una, santa, católica e apostólica. Essas quatro notas são inseparáveis e expressam o mistério da Igreja.",
    referencia: "MB6 — Igreja (Marcas da Igreja)"
  },

  {
    id: "ig-06", modulo: "igreja", tema: "Marcas da Igreja", essencial: false,
    pergunta: "O que significa dizer que a Igreja é “católica”?",
    opcoes: [
      "Que todos os seus membros precisam ser perfeitos.",
      "Que ela é universal, enviada a todos os povos, tempos e lugares, e guarda a plenitude da fé.",
      "Que ela está restrita à cidade de Roma e à Itália.",
      "Que ela é apenas uma entre várias igrejas independentes.",
    ],
    resposta: 1,
    explicacao: "“Católica” significa universal: a Igreja é enviada a toda a humanidade e guarda a plenitude dos meios de salvação (CIC 830-831).",
    referencia: "MB6 — Igreja (Marcas da Igreja)"
  },

  {
    id: "ig-07", modulo: "igreja", tema: "Marcas da Igreja", essencial: false,
    pergunta: "O que significa a nota “apostólica” da Igreja?",
    opcoes: [
      "Que a Igreja surgiu depois da morte dos Apóstolos.",
      "Que a Igreja foi fundada sobre os Apóstolos, guarda a sua doutrina e permanece em comunhão com seus sucessores, os bispos, unidos ao Papa.",
      "Que os Apóstolos ainda vivem entre nós.",
      "Que cada cristão é um apóstolo independente, sem comunhão com os bispos.",
    ],
    resposta: 1,
    explicacao: "A Igreja é apostólica porque foi edificada sobre os Apóstolos, transmite fielmente seu ensinamento e é guiada pelos seus sucessores (CIC 857-862).",
    referencia: "MB6 — Igreja (Marcas da Igreja)"
  },

  {
    id: "ig-08", modulo: "igreja", tema: "Missão da Igreja", essencial: false,
    pergunta: "Qual é a missão da Igreja?",
    opcoes: [
      "Substituir a consciência das pessoas pelas decisões dos líderes.",
      "Acumular riquezas e influência política.",
      "Anunciar o Evangelho, batizar e ensinar (Mt 28,19-20), celebrar e viver os sacramentos, testemunhar a caridade e ser sal da terra e luz do mundo.",
      "Manter-se fechada em si mesma, sem contato com o mundo.",
    ],
    resposta: 2,
    explicacao: "A Igreja participa da missão de Cristo: anunciar o Reino (querigma), santificar pelos sacramentos e servir ao próximo na caridade. “Ide, pois, e ensinai todas as nações” (Mt 28,19).",
    referencia: "MB6 — Igreja (Missão da Igreja)"
  },

  {
    id: "ig-09", modulo: "igreja", tema: "Missão da Igreja", essencial: true,
    pergunta: "A Igreja participa do tríplice múnus (função) de Cristo. Quais são as três funções?",
    opcoes: [
      "Legislativa, executiva e judiciária, como um estado moderno.",
      "Econômica, política e cultural.",
      "Sacerdotal (santificar/celebrar), profética (anunciar/ensinar) e real (servir/governar).",
      "Militar, diplomática e administrativa.",
    ],
    resposta: 2,
    explicacao: "Cristo é Sacerdote, Profeta e Rei, e a Igreja participa de seu tríplice múnus: santificar (liturgia), ensinar (Palavra) e servir/governar (caridade e cuidado pastoral).",
    referencia: "MB6 — Igreja (Missão da Igreja)"
  },

  {
    id: "ig-10", modulo: "igreja", tema: "Igreja no século XX", essencial: true,
    pergunta: "Qual foi a grande contribuição do Concílio Vaticano II (1962-1965) para a compreensão da Igreja?",
    opcoes: [
      "Apresentou a Igreja como mistério, comunhão e Povo de Deus missionário, em diálogo com o mundo contemporâneo.",
      "Abriu a Igreja para a Reforma Protestante, negando os sacramentos.",
      "Condenou formalmente os leigos à passividade.",
      "Definiu o dogma da infalibilidade papal."
    ],
    resposta: 0,
    explicacao: "O Vaticano II (Lumen Gentium, Gaudium et Spes, Ad Gentes, entre outros) renovou a eclesiologia, a liturgia, o ecumenismo e a missão, apresentando a Igreja como mistério, comunhão e Povo de Deus a caminho.",
    referencia: "MB6 — Igreja (Igreja no século XX)"
  },

  {
    id: "ig-11", modulo: "igreja", tema: "Igreja no século XX", essencial: false,
    pergunta: "Quem convocou o Concílio Vaticano II e quem o concluiu?",
    opcoes: [
      "Foi convocado pelo Papa Francisco e concluído por Bento XVI.",
      "Foi convocado pelo Papa Pio IX e concluído por Leão XIII.",
      "Foi convocado pelo imperador Constantino.",
      "Foi convocado pelo Papa João XXIII e concluído pelo Papa Paulo VI.",
    ],
    resposta: 3,
    explicacao: "O Papa João XXIII convocou o Concílio Vaticano II em 1962; após sua morte em 1963, o Papa Paulo VI conduziu o Concílio até sua conclusão em 1965.",
    referencia: "MB6 — Igreja (Igreja no século XX)"
  },

  {
    id: "ig-12", modulo: "igreja", tema: "Igreja primitiva", essencial: false,
    pergunta: "Segundo At 2,42-47, como os primeiros cristãos viviam a partilha dos bens e a vida comum?",
    opcoes: [
      "Vendiam propriedades e bens e os repartiam conforme a necessidade de cada um; partiam o pão em casa com alegria e simplicidade de coração, louvando a Deus.",
      "Guardavam todos os bens em segredo, para que ninguém soubesse de sua generosidade.",
      "Viviam isolados do povo e evitavam qualquer refeição em comum.",
      "Aceitavam somente pessoas ricas, capazes de sustentar a comunidade."
    ],
    resposta: 0,
    explicacao: "At 2,44-47 mostra que os primeiros cristãos colocavam os bens em comum, repartindo-os conforme as necessidades, e viviam com alegria, simplicidade de coração e louvor a Deus, com a simpatia de todo o povo.",
    referencia: "MB6 — Igreja (Visão histórica da Igreja)"
  },

  {
    id: "ig-13", modulo: "igreja", tema: "Visão histórica da Igreja", essencial: false,
    pergunta: "O Concílio de Niceia (325) ficou conhecido principalmente por:",
    opcoes: [
      "Definir que o Filho é consubstancial ao Pai, condenando a heresia ariana.",
      "Criar a Inquisição.",
      "Proclamar o dogma da Assunção de Maria.",
      "Reformar a liturgia em língua vernácula.",
    ],
    resposta: 0,
    explicacao: "O Concílio de Niceia (325), primeiro concílio ecumênico, definiu a fé trinitária contra o arianismo, proclamando que o Filho é “consubstancial” ao Pai, e formulou o Símbolo da fé.",
    referencia: "MB6 — Igreja (Visão histórica da Igreja)"
  },

  {
    id: "ig-14", modulo: "igreja", tema: "Visão histórica da Igreja", essencial: false,
    pergunta: "O grande cisma que separou a Igreja do Oriente e a Igreja do Ocidente (Igreja Católica) é tradicionalmente datado em:",
    opcoes: [
      "1962",
      "325",
      "1517",
      "1054",
    ],
    resposta: 3,
    explicacao: "O cisma de 1054 marcou a separação entre a Igreja do Oriente e a Igreja do Ocidente, resultado de séculos de tensões culturais, políticas e eclesiológicas.",
    referencia: "MB6 — Igreja (Visão histórica da Igreja)"
  },

  {
    id: "ig-15", modulo: "igreja", tema: "Visão histórica da Igreja", essencial: false,
    pergunta: "Qual Concílio foi a resposta católica à Reforma Protestante iniciada em 1517?",
    opcoes: [
      "Concílio de Niceia (325).",
      "Concílio Vaticano I (1869-1870).",
      "Concílio Vaticano II (1962-1965).",
      "Concílio de Trento (1545-1563).",
    ],
    resposta: 3,
    explicacao: "O Concílio de Trento (1545-1563) respondeu à Reforma Protestante, reafirmando a doutrina católica sobre a Escritura e a Tradição, os sacramentos, a justificação e a disciplina eclesial.",
    referencia: "MB6 — Igreja (Visão histórica da Igreja)"
  },

  {
    id: "ig-16", modulo: "igreja", tema: "Igreja no século XIX", essencial: false,
    pergunta: "O que foi definido no Concílio Vaticano I (1869-1870)?",
    opcoes: [
      "A abolição do celibato sacerdotal.",
      "A criação dos grupos de oração carismáticos.",
      "A tradução da Bíblia para o latim.",
      "A infalibilidade do Papa quando fala “ex cathedra” em matéria de fé e moral."
    ],
    resposta: 3,
    explicacao: "O Vaticano I definiu o primado de jurisdição do Papa e sua infalibilidade quando ensina solenemente (ex cathedra) em matéria de fé e moral.",
    referencia: "MB6 — Igreja (Visão histórica da Igreja)"
  },

  {
    id: "ig-17", modulo: "igreja", tema: "Estrutura e organização", essencial: true,
    pergunta: "O que é uma diocese (Igreja particular)?",
    opcoes: [
      "Um conjunto de paróquias administradas apenas por leigos.",
      "Uma associação privada de fiéis sem vínculo com a hierarquia.",
      "Uma província civil sem relação com a Igreja.",
      "Uma porção do Povo de Deus confiada a um bispo, que a preside com o presbitério e os diáconos, em comunhão com o Papa.",
    ],
    resposta: 3,
    explicacao: "A diocese é a Igreja particular: a porção do povo de Deus confiada ao bispo, sucessor dos Apóstolos, que a governa, ensina e santifica em comunhão com o Papa.",
    referencia: "MB6 — Igreja (Estrutura e organização da Igreja)"
  },

  {
    id: "ig-18", modulo: "igreja", tema: "Estrutura e organização", essencial: false,
    pergunta: "O que é uma paróquia?",
    opcoes: [
      "Um grupo de oração da RCC.",
      "Uma organização financeira da Santa Sé.",
      "Uma comunidade de fiéis confiada a um pároco (presbítero), inserida em uma diocese, lugar ordinário da vida cristã.",
      "O conjunto de todos os bispos do mundo.",
    ],
    resposta: 2,
    explicacao: "A paróquia é a comunidade estável de fiéis confiada a um pároco, que a serve sob a autoridade do bispo diocesano. É o lugar ordinário onde os cristãos vivem a fé, os sacramentos e a caridade.",
    referencia: "MB6 — Igreja (Estrutura e organização da Igreja)"
  },

  {
    id: "ig-19", modulo: "igreja", tema: "Estrutura e organização", essencial: false,
    pergunta: "Qual é o lugar do Papa na Igreja?",
    opcoes: [
      "É um chefe político escolhido pelos bispos a cada eleição.",
      "É um representante honorífico sem autoridade de ensino.",
      "É apenas o bispo da diocese de Roma, sem relação com as demais dioceses.",
      "É o Bispo de Roma, sucessor de Pedro, princípio de unidade e sinal visível da comunhão da Igreja, com primado de jurisdição sobre toda a Igreja."
    ],
    resposta: 3,
    explicacao: "O Papa é o Bispo de Roma, sucessor de Pedro, princípio e fundamento visível da unidade da Igreja. Recebeu o primado de jurisdição e, quando fala ex cathedra em matéria de fé e moral, goza da infalibilidade.",
    referencia: "MB6 — Igreja (Estrutura e organização da Igreja)"
  },

  {
    id: "ig-20", modulo: "igreja", tema: "Estrutura e organização", essencial: false,
    pergunta: "Quais são os estados de vida dos fiéis na Igreja?",
    opcoes: [
      "Fiéis ativos, fiéis inativos e simpatizantes.",
      "Patrões, empregados e desempregados.",
      "Leigos, ministros ordenados (diáconos, presbíteros e bispos) e consagrados (religiosos e religiosas).",
      "Só os sacerdotes e os bispos são verdadeiramente Igreja.",
    ],
    resposta: 2,
    explicacao: "Todos os fiéis participam da única vocação à santidade e da missão da Igreja, segundo o estado de vida de cada um: leigos, ministros ordenados e consagrados.",
    referencia: "MB6 — Igreja (Estrutura e organização da Igreja)"
  },

  {
    id: "ig-21", modulo: "igreja", tema: "Economia sacramental", essencial: true,
    pergunta: "Quais são os sete sacramentos, agrupados em três categorias?",
    opcoes: [
      "Iniciação: Batismo, Confirmação e Eucaristia; Cura: Penitência e Unção dos Enfermos; Serviço: Ordem e Matrimônio.",
      "Sacrifício: Missa, Confissão e Bênção; Testemunho: Profecia, Cura e Línguas.",
      "Naturais: Batismo, Matrimônio e Ordem; Espirituais: Eucaristia, Profecia e Louvor.",
      "Iniciação: Batismo e Eucaristia; Cura: Unção; Serviço: Ordem e Profecia.",
    ],
    resposta: 0,
    explicacao: "Os sete sacramentos se organizam em três grupos: iniciação cristã (Batismo, Confirmação e Eucaristia), cura (Penitência e Unção dos Enfermos) e serviço da comunhão (Ordem e Matrimônio).",
    referencia: "MB6 — Igreja (A economia sacramental)"
  },

  {
    id: "ig-22", modulo: "igreja", tema: "Economia sacramental", essencial: true,
    pergunta: "Por que a Eucaristia é chamada “fonte e cume de toda a vida cristã”?",
    opcoes: [
      "Porque é o único sacramento que pode ser recebido pelos leigos.",
      "Porque é apenas uma recordação simbólica, sem presença real de Cristo.",
      "Porque nela está realmente presente Cristo, é o memorial da sua Paixão, Morte e Ressurreição, e todos os sacramentos e ministérios se ordenam a ela.",
      "Porque substitui a oração, a Palavra e todos os outros sacramentos.",
    ],
    resposta: 2,
    explicacao: "A Eucaristia é a fonte e o cume da vida cristã (Lumen Gentium 11): nela Cristo se oferece e se dá como alimento, e a vida da Igreja flui e se ordena para ela.",
    referencia: "MB6 — Igreja (A economia sacramental)"
  },

  {
    id: "ig-23", modulo: "igreja", tema: "Economia sacramental", essencial: true,
    pergunta: "O que significa dizer que os sacramentos agem “ex opere operato”?",
    opcoes: [
      "Que agem pela ação de Cristo que neles opera, independentemente da santidade do ministro, produzindo fruto conforme a disposição de quem os recebe.",
      "Que funcionam automaticamente, sem qualquer disposição humana.",
      "Que dependem exclusivamente da virtude e da santidade do sacerdote que os celebra.",
      "Que só produzem efeito se emocionarem quem os recebe.",
    ],
    resposta: 0,
    explicacao: "Ex opere operato significa que o sacramento age em virtude da obra de Cristo, e não pelo mérito do ministro. Contudo, o fruto depende das disposições de quem o recebe (CIC 1127-1131).",
    referencia: "MB6 — Igreja (A economia sacramental)"
  },

  {
    id: "ig-24", modulo: "igreja", tema: "Economia sacramental", essencial: false,
    pergunta: "Qual sacramento é a “porta de entrada” da vida cristã, que incorpora a Cristo e à Igreja e imprime caráter indelével?",
    opcoes: [
      "A Eucaristia.",
      "O Batismo.",
      "A Confirmação.",
      "A Penitência.",
    ],
    resposta: 1,
    explicacao: "O Batismo é a porta de entrada da vida cristã: remite o pecado original e os pecados pessoais, incorpora a Cristo e à Igreja e imprime caráter espiritual indelével (CIC 1213; 1272).",
    referencia: "MB6 — Igreja (A economia sacramental)"
  },

  {
    id: "ig-25", modulo: "igreja", tema: "Economia sacramental", essencial: false,
    pergunta: "Qual é a finalidade do sacramento da Confirmação?",
    opcoes: [
      "Completar a graça do Batismo e confirmar o cristão com a força do Espírito Santo para o testemunho e a missão.",
      "Substituir o Batismo recebido na infância.",
      "Preparar exclusivamente para o sacramento do Matrimônio.",
      "Perdoar os pecados cometidos depois do Batismo."
    ],
    resposta: 0,
    explicacao: "A Confirmação (Crisma) completa a graça batismal e fortalece o cristão com o Espírito Santo para viver o testemunho da fé e assumir a missão (CIC 1285).",
    referencia: "MB6 — Igreja (A economia sacramental)"
  },

  {
    id: "ig-26", modulo: "igreja", tema: "Leigo comprometido", essencial: true,
    pergunta: "O que caracteriza o “leigo comprometido” na Igreja?",
    opcoes: [
      "Um leigo que frequenta a Igreja, mas não se envolve com a transformação da sociedade.",
      "Um cristão batizado que vive a fé no mundo — família, trabalho, política, cultura, economia — sendo sal da terra e luz do mundo (Mt 5,13-16), em comunhão com a Igreja.",
      "Um cristão que abandona sua profissão para viver apenas dentro do templo.",
      "Um leigo que substitui o bispo e os sacerdotes nas decisões doutrinais.",
    ],
    resposta: 1,
    explicacao: "O leigo comprometido assume a missão de Cristo no mundo: pela coerência de vida, pelo serviço à comunidade e pela atuação nas realidades temporais à luz do Evangelho e da doutrina social da Igreja.",
    referencia: "MB6 — Igreja (O leigo comprometido)"
  },

  {
    id: "ig-27", modulo: "igreja", tema: "Leigo comprometido", essencial: false,
    pergunta: "Qual é a mensagem central da exortação Christifideles Laici (1988) sobre os leigos?",
    opcoes: [
      "Os leigos devem limitar-se a tarefas internas da paróquia, sem presença no mundo.",
      "Os leigos são chamados à santidade e a uma missão no mundo, atuando como protagonistas da evangelização e da transformação das realidades temporais.",
      "A vida cristã dos leigos depende apenas dos sacerdotes e religiosos.",
      "Os leigos só podem evangelizar depois de abandonar a vida profissional."
    ],
    resposta: 1,
    explicacao: "Christifideles Laici (1988) apresenta a vocação dos leigos à santidade e sua missão no mundo, como protagonistas da evangelização e da transformação das realidades temporais.",
    referencia: "MB6 — Igreja (O leigo comprometido)"
  },

  {
    id: "ig-28", modulo: "igreja", tema: "Leigo comprometido", essencial: false,
    pergunta: "Qual deve ser a atitude do leigo carismático da RCC?</",
    opcoes: [
      "Ser homem/mulher de oração, fiel à doutrina e aos pastores, servidor na comunidade e testemunha de Cristo no mundo, agente de transformação da sociedade à luz do Evangelho.",
      "Buscar cargos de poder na hierarquia eclesial.",
      "Viver apenas nos encontros da RCC, isolando-se da paróquia e do mundo.",
      "Deixar a vida profissional em segundo plano, sem compromisso com a justiça e a caridade.",
    ],
    resposta: 0,
    explicacao: "A RCC é uma expressão do laicato eclesial. O leigo carismático é chamado a viver a plenitude do Batismo no Espírito na Igreja e no mundo, unindo oração, doutrina, serviço e testemunho.",
    referencia: "MB6 — Igreja (O leigo comprometido)"
  },

  {
    id: "fh1-01", modulo: "fh1", tema: "Quem é o homem?", essencial: true,
    pergunta: "Segundo a Sagrada Escritura, qual é a dignidade fundamental do ser humano?",
    opcoes: [
      "É apenas um ser material, sem dimensão espiritual.",
      "É um produto do acaso, sem finalidade nem sentido.",
      "Foi criado por amor, à imagem e semelhança de Deus (Gn 1,26-27), e por isso tem dignidade inviolável.",
      "Vale apenas pelo que produz e pelo que consome.",
    ],
    resposta: 2,
    explicacao: "O homem e a mulher são criados à imagem e semelhança de Deus (Gn 1,26-27). Essa é a raiz da dignidade de toda pessoa humana, desde a concepção até a morte natural.",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-02", modulo: "fh1", tema: "Quem é o homem?", essencial: true,
    pergunta: "Como a fé católica compreende a relação entre corpo e alma no ser humano?",
    opcoes: [
      "O corpo é uma prisão da qual a alma precisa se libertar.",
      "O homem é apenas corpo; a alma é uma invenção poética.",
      "O homem é uma unidade de corpo e alma; a alma é a realidade espiritual que dá vida ao corpo, e não um espírito “preso” num corpo desprezível.",
      "Corpo e alma são duas pessoas diferentes dentro do mesmo indivíduo.",
    ],
    resposta: 2,
    explicacao: "O ser humano é criado como unidade de corpo e alma (Gn 2,7). A corporeidade é parte da dignidade da pessoa, e o próprio Verbo se fez carne (Jo 1,14).",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-03", modulo: "fh1", tema: "Quem é o homem?", essencial: false,
    pergunta: "Na tradição bíblica, expressa em 1 Ts 5,23, que dimensões da pessoa são lembradas?",
    opcoes: [
      "Apenas o corpo e a mente.",
      "Corpo, alma e espírito: dimensões física, psíquica e espiritual, integradas na única pessoa humana.",
      "Corpo, mente, emoções, dinheiro e poder.",
      "Apenas o espírito, pois o corpo não tem valor.",
    ],
    resposta: 1,
    explicacao: "A Escritura fala de corpo, alma e espírito (1 Ts 5,23; Hb 4,12) como dimensões da pessoa: o corpo (físico, sensível, relacional), a alma (psíquica, intelectiva, afetiva) e o espírito (abertura a Deus).",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-04", modulo: "fh1", tema: "Quem é o homem?", essencial: false,
    pergunta: "O que a criação de Eva como companheira de Adão (Gn 2,18-22) revela sobre o ser humano?",
    opcoes: [
      "Que o homem foi feito para viver isolado.",
      "Que a mulher é inferior ao homem.",
      "Que o homem é um ser relacional: “Não é bom que o homem esteja só”; foi feito para a comunhão com Deus, consigo mesmo, com os outros e com a criação.",
      "Que as relações humanas são apenas uma necessidade social, sem valor espiritual."
    ],
    resposta: 2,
    explicacao: "O ser humano é feito para a relação: com Deus, consigo mesmo, com o próximo e com a criação. A solidão não corresponde ao projeto de Deus para o homem.",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-05", modulo: "fh1", tema: "Quem é o homem?", essencial: false,
    pergunta: "Qual das perguntas abaixo NÃO é uma das perguntas existenciais que todo homem carrega sobre si mesmo?",
    opcoes: [
      "Qual é o código secreto do sucesso financeiro?",
      "De onde venho e para onde vou?",
      "O que existirá depois desta vida?",
      "Quem sou eu?",
    ],
    resposta: 0,
    explicacao: "Todo homem se pergunta quem é, de onde vem e para onde vai, por que existe o mal e o que haverá depois desta vida. A resposta plena a essas perguntas está em Deus.",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-06", modulo: "fh1", tema: "Vocação à união com Deus", essencial: true,
    pergunta: "Qual é a vocação última do ser humano, segundo a Formação Humana 1?",
    opcoes: [
      "A união com Deus, vivida já nesta terra pela graça e plena na vida eterna.",
      "Apenas o bem-estar psicológico, sem dimensão espiritual.",
      "A busca exclusiva de riqueza e sucesso material.",
      "A autossuficiência, vivendo sem depender de ninguém."
    ],
    resposta: 0,
    explicacao: "Deus criou o homem para a comunhão com Ele, para a felicidade e a vida eterna; a união com Deus é vivida já nesta terra pela graça e se torna plena na vida eterna.",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },

  {
    id: "fh1-07", modulo: "fh1", tema: "Vocação à união com Deus", essencial: false,
    pergunta: "O que é a graça santificante?",
    opcoes: [
      "Uma energia impessoal que podemos controlar.",
      "A vida de Deus em nós, que nos torna filhos adotivos (Rm 8,15; Gl 4,5) e herdeiros da vida eterna.",
      "Um prêmio por frequentar a igreja.",
      "Um conjunto de boas obras que nos faz merecer o céu.",
    ],
    resposta: 1,
    explicacao: "Pela graça santificante somos inseridos na vida da Santíssima Trindade, tornando-nos filhos adotivos de Deus e coerdeiros de Cristo (Rm 8,15-17).",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },

  {
    id: "fh1-08", modulo: "fh1", tema: "Vocação à união com Deus", essencial: false,
    pergunta: "Além da oração, da Palavra e dos sacramentos, qual atitude concreta alimenta a união com Deus na vida cotidiana?",
    opcoes: [
      "O afastamento da comunidade e do serviço ao próximo.",
      "O acúmulo de bens materiais.",
      "Apenas experiências emocionais isoladas.",
      "A caridade — o amor a Deus e aos irmãos, vivido também no serviço aos pobres."
    ],
    resposta: 3,
    explicacao: "A união com Deus é alimentada pela oração, pela Palavra, pelos sacramentos e pela caridade. É uma relação viva que se expressa em todos os âmbitos da vida, sobretudo no amor concreto aos irmãos.",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },

  {
    id: "fh1-09", modulo: "fh1", tema: "Vocação à união com Deus", essencial: false,
    pergunta: "Qual caminho Jesus traçou para a felicidade e a união com Deus?",
    opcoes: [
      "O cumprimento externo de regras sem amor.",
      "A busca de riqueza, poder e fama.",
      "As bem-aventuranças (Mt 5,1-12): pobres em espírito, mansos, famintos de justiça, misericordiosos, puros de coração, promotores da paz e perseguidos por causa da justiça.",
      "A indiferença diante do sofrimento dos outros.",
    ],
    resposta: 2,
    explicacao: "As bem-aventuranças (Mt 5,1-12) traçam o caminho da feliz união com Deus, que se realiza na caridade e na entrega confiante ao Pai.",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },

  {
    id: "fh1-10", modulo: "fh1", tema: "Vocação à união com Deus", essencial: false,
    pergunta: "A vocação à união com Deus significa fugir do mundo?",
    opcoes: [
      "Não tem relação com a vida prática.",
      "Sim: só se realiza em mosteiros.",
      "Não: é vivida no cotidiano — no trabalho, na família, nas relações e no serviço aos pobres, santificando as realidades temporais.",
      "Sim: o cristão deve isolar-se da sociedade.",
    ],
    resposta: 2,
    explicacao: "A união com Deus não é fuga do mundo: Deus age no cotidiano. O cristão é chamado a santificar o trabalho, a família, a cultura e as relações, tornando-se sal e luz.",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },

  {
    id: "fh1-11", modulo: "fh1", tema: "O homem novo em Cristo", essencial: true,
    pergunta: "O que significa a expressão “homem novo em Cristo”?",
    opcoes: [
      "Aquele que busca apenas a novidade das modas do mundo.",
      "Aquele que rejeita a comunidade e a Igreja.",
      "Aquele que, em Cristo, se torna nova criatura: “o que era antigo passou; eis que tudo se fez novo” (2 Cor 5,17).",
      "Aquele que se torna perfeito por suas próprias forças, sem graça.",
    ],
    resposta: 2,
    explicacao: "Em Cristo somos nova criatura (2 Cor 5,17): nascemos de novo pela água e pelo Espírito (Jo 3,5), despojamo-nos do homem velho e nos revestimos de Cristo.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-12", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "Segundo Jesus, o que é necessário para nascer “de novo” e entrar no Reino de Deus (Jo 3,5)?",
    opcoes: [
      "Nascer em uma família rica.",
      "Nascer da água e do Espírito.",
      "Fazer uma viagem à Terra Santa.",
      "Estudar muitas obras de filosofia.",
    ],
    resposta: 1,
    explicacao: "Jesus responde a Nicodemos: “Quem não nascer da água e do Espírito não pode entrar no Reino de Deus” (Jo 3,5). O Batismo e a vida no Espírito nos fazem novas criaturas.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-13", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "Segundo São Paulo (Ef 4,22-24; Cl 3,9-10), qual é o processo de se tornar homem novo?",
    opcoes: [
      "Manter os mesmos comportamentos, apenas frequentando outro grupo.",
      "Aceitar tudo o que se sente como vontade de Deus.",
      "Tapar os defeitos com boas aparências.",
      "Despojar-se do homem velho, com suas paixões enganosas, e revestir-se do homem novo, renovado à imagem de Deus em justiça e santidade.",
    ],
    resposta: 3,
    explicacao: "O homem novo exige uma decisão contínua: rejeitar o comportamento do homem velho e revestir-se de Cristo, renovando-se em justiça e santidade.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-14", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "Quais características marcam a vida do homem novo em Cristo?",
    opcoes: [
      "Vive pela fé em Cristo (Gl 2,20), tem a mente renovada (Rm 12,2), deixa-se conduzir pelo Espírito e pratica o amor, o perdão e a caridade.",
      "Confia apenas em si mesmo e nas próprias forças.",
      "Vive segundo os desejos da carne, buscando apenas o próprio prazer.",
      "Pratica a justiça apenas de aparência, para ser visto pelos outros.",
    ],
    resposta: 0,
    explicacao: "O homem novo vive pela fé em Cristo, deixa-se guiar pelo Espírito, renova a mente e produz os frutos do Espírito na caridade, no perdão e no serviço.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-15", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "Por que a conversão, segundo a Formação Humana, dura a vida inteira?",
    opcoes: [
      "Porque a maturidade cristã é um caminho diário de cura interior, crescimento na graça e nas virtudes, que só termina na união plena com Deus.",
      "Porque Deus demora a perdoar os pecados cometidos.",
      "Porque a graça só é dada aos que se esforçam sozinhos, sem oração.",
      "Porque depois do Batismo o cristão não precisa mais se converter."
    ],
    resposta: 0,
    explicacao: "A conversão não é um fato isolado, mas um caminho que dura a vida inteira: todos os dias somos chamados a renunciar ao homem velho, curar as feridas e crescer na graça e nas virtudes.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-16", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "O que o homem novo é chamado a ser para os outros e para o mundo?",
    opcoes: [
      "Alguém que se esconde para não ser questionado.",
      "Um juiz implacável que condena a todos.",
      "Testemunha de Cristo no mundo, transformando o ambiente em que vive pelo amor e pelo serviço.",
      "Uma pessoa indiferente às necessidades dos outros."
    ],
    resposta: 2,
    explicacao: "O homem novo não guarda a graça para si: torna-se sal da terra e luz do mundo (Mt 5,13-16), levando a presença de Cristo ao trabalho, à família, à sociedade e à cultura.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-17", modulo: "fh1", tema: "Iluminando a mente", essencial: true,
    pergunta: "O que significa “iluminando a mente”, segundo Rm 12,2?",
    opcoes: [
      "Acumular conhecimentos acadêmicos sem relação com a fé.",
      "Deixar-se transformar pela renovação da mente, para discernir qual é a vontade de Deus: o que é bom, agradável e perfeito.",
      "Repetir frases prontas sem refletir.",
      "Confiar apenas no sentimento e abandonar a razão.",
    ],
    resposta: 1,
    explicacao: "Rm 12,2 nos chama a não nos conformarmos com este mundo, mas a nos transformarmos pela renovação da mente, para vivermos a verdade e a vontade de Deus.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-18", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "Qual imagem bíblica expressa a ação da Palavra de Deus na iluminação da mente?",
    opcoes: [
      "“Alegrai-vos com os que se alegram” (Rm 12,15).",
      "“Onde dois ou três estiverem reunidos em meu nome...” (Mt 18,20).",
      "“Tudo o que nasce da carne é carne” (Jo 3,6).",
      "“Lâmpada para os meus pés é a tua palavra e luz para o meu caminho” (Sl 119,105).",
    ],
    resposta: 3,
    explicacao: "A Palavra de Deus é lâmpada para os passos e luz para o caminho (Sl 119,105): meditada e vivida, ela ilumina a mente e o coração.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-19", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "Qual palavra de Jesus une verdade e liberdade?",
    opcoes: [
      "“Conhecereis a verdade, e a verdade vos libertará” (Jo 8,32), pois Ele é a Verdade (Jo 14,6).",
      "“Quem não é contra nós é por nós” (Mc 9,40).",
      "“A letra mata, o Espírito vivifica” (2 Cor 3,6).",
      "“Ai de vós que rides agora” (Lc 6,25).",
    ],
    resposta: 0,
    explicacao: "A verdade liberta das mentiras, dos preconceitos e do pecado. Cristo é a Verdade (Jo 14,6), e a mente iluminada pela verdade torna-se livre para amar e servir.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-20", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "O que “iluminar a mente” implica em relação aos pensamentos?",
    opcoes: [
      "Pensar apenas em coisas materiais.",
      "Reprimir tudo com esforço e nunca buscar ajuda.",
      "Aceitar todos os pensamentos sem jamais examiná-los.",
      "Libertar-se de mentiras, preconceitos, pensamentos negativos e do espírito do mundo, cultivando a verdade e renovando a mente em Cristo.",
    ],
    resposta: 3,
    explicacao: "A renovação da mente envolve discernir e purificar os pensamentos: rejeitar as mentiras sobre Deus, sobre si e sobre os outros, e acolher a verdade que vem da Palavra.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-21", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "Qual expressão de São Paulo indica a meta da mente iluminada?",
    opcoes: [
      "Buscar primeiro o que os outros pensam de nós (Gl 1,10).",
      "Ter a “mente de Cristo” (1 Cor 2,16), buscando os mesmos sentimentos de Cristo Jesus (Fl 2,5).",
      "Ter a mente do mundo (1 Cor 2,12).",
      "Confiar apenas na sabedoria humana (1 Cor 2,5).",
    ],
    resposta: 1,
    explicacao: "A mente iluminada é aquela que pensa como Cristo (1 Cor 2,16) e acolhe os sentimentos de Cristo (Fl 2,5), discernindo a vontade de Deus em cada situação.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-22", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "Qual é a relação entre fé e razão na iluminação da mente?",
    opcoes: [
      "A fé é apenas um sentimento irracional.",
      "Fé e razão não se opõem: a razão iluminada pela fé busca a verdade, e o estudo e a formação doutrinal cooperam para uma fé madura (Fides et Ratio).",
      "A razão torna a fé desnecessária.",
      "A fé exige que se abandone toda razão.",
    ],
    resposta: 1,
    explicacao: "João Paulo II, na encíclica Fides et Ratio, mostra que fé e razão são como “duas asas” que elevam a verdade. A formação, o estudo e a reflexão ajudam a dar razão à nossa esperança (1 Pd 3,15).",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-23", modulo: "fh1", tema: "Quem é o homem?", essencial: true,
    pergunta: "Segundo o Concílio Vaticano II (Gaudium et Spes 22), quem revela plenamente o homem ao próprio homem?",
    opcoes: [
      "O acúmulo de riquezas.",
      "A opinião pública.",
      "A ciência natural, por si só.",
      "Jesus Cristo, o Homem novo, no mistério da sua Encarnação, morte e ressurreição.",
    ],
    resposta: 3,
    explicacao: "Gaudium et Spes 22 afirma que Cristo, o novo Adão, revela plenamente o homem ao próprio homem e manifesta o seu sublime destino. A antropologia cristã é cristocêntrica.",
    referencia: "FH1 — Quem é o homem?"
  },

  {
    id: "fh1-24", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "Diante das feridas do pecado que desfiguram a imagem de Deus no homem, qual é a esperança cristã?",
    opcoes: [
      "O pecado não tem consequências na vida humana.",
      "A graça de Cristo restaura e cura a imagem de Deus em nós, tornando-nos homens novos capazes de amar e de viver na santidade.",
      "Só alguns privilegiados podem ser restaurados pela graça.",
      "O homem está irremediavelmente perdido, sem possibilidade de restauração.",
    ],
    resposta: 1,
    explicacao: "O pecado fere, mas não destrói definitivamente a imagem de Deus. Em Cristo, o homem é recriado, curado e chamado a uma vida nova (2 Cor 5,17; Ef 4,22-24).",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh2-01", modulo: "fh2", tema: "Vida Fraterna", essencial: true,
    pergunta: "Qual é o mandamento novo de Jesus que fundamenta a vida fraterna?",
    opcoes: [
      "“Não julgueis, para não serdes julgados” (Mt 7,1).",
      "“O sábado foi feito para o homem, e não o homem para o sábado” (Mc 2,27).",
      "“Amai os vossos inimigos e rezai pelos que vos perseguem” (Mt 5,44), como único mandamento.",
      "“Dou-vos um mandamento novo: que vos ameis uns aos outros; assim como eu vos amei, que também vos ameis uns aos outros” (Jo 13,34-35)."
    ],
    resposta: 3,
    explicacao: "O mandamento novo de Jesus é o amor mútuo segundo o seu próprio modo de amar. É pelo amor que os discípulos serão reconhecidos (Jo 13,34-35).",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "fh2-02", modulo: "fh2", tema: "Vida Fraterna", essencial: true,
    pergunta: "Como Lucas descreve a unidade e a partilha de bens da comunidade de Jerusalém em At 4,32-35?",
    opcoes: [
      "A multidão dos fiéis era um só coração e uma só alma, e ninguém considerava exclusiva sua nenhuma das coisas que possuía; tudo era posto em comum.",
      "Os fiéis viviam separados em grupos rivais, cada um cuidando apenas dos próprios bens.",
      "A comunidade se reunia apenas uma vez por ano e não partilhava os bens.",
      "Os apóstolos proibiram qualquer forma de ajuda material entre os irmãos."
    ],
    resposta: 0,
    explicacao: "Em At 4,32-35, a comunidade de Jerusalém aparece como modelo de vida fraterna: um só coração e uma só alma, partilha dos bens conforme as necessidades de cada um e testemunho da ressurreição de Jesus.",
    referencia: "FH2 — Vida Fraterna (At 4,32-35)"
  },

  {
    id: "fh2-03", modulo: "fh2", tema: "Vida Fraterna", essencial: false,
    pergunta: "Qual atitude é um obstáculo à vida fraterna?",
    opcoes: [
      "O individualismo, a fofoca, o julgamento, o ressentimento, o orgulho e a inveja.",
      "Partilhar os bens e servir aos irmãos.",
      "Acolher as diferenças e os limites do outro.",
      "Saber perdoar e pedir perdão.",
    ],
    resposta: 0,
    explicacao: "A vida fraterna é ferida pelo individualismo, fofoca, julgamento, ressentimento, orgulho, inveja, competitividade e medo de amar e ser amado.",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "fh2-04", modulo: "fh2", tema: "Vida Fraterna", essencial: false,
    pergunta: "A fraternidade cristã significa que todos os membros devem ser uniformes e iguais em tudo?",
    opcoes: [
      "Não: cada pessoa é única e dom para os outros, com dons e carismas diferentes, num só Corpo (1 Cor 12,4-27).",
      "Sim: ninguém pode ter opinião própria.",
      "Sim: as diferenças são um mal a ser eliminado.",
      "Não, mas cada um deve viver a fé isoladamente.",
    ],
    resposta: 0,
    explicacao: "A fraternidade não é uniformidade: a diversidade dos dons e carismas enriquece a comunidade, como os membros do corpo têm funções diferentes (1 Cor 12,4-27).",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "fh2-05", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: true,
    pergunta: "O que se entende por afetividade na vida fraterna?",
    opcoes: [
      "Um conjunto de emoções a serem reprimidas.",
      "A capacidade de sentir, acolher, expressar e regular emoções e vínculos; todos os seres humanos são afetivos e precisam amar e ser amados.",
      "Um dom reservado a algumas poucas pessoas.",
      "Apenas o desejo sexual humano.",
    ],
    resposta: 1,
    explicacao: "A afetividade é a capacidade de sentir, acolher, expressar e regular emoções e vínculos. Todo ser humano é afetivo e foi criado para amar e ser amado.",
    referencia: "FH2 — Afetividade na vida fraterna"
  },

  {
    id: "fh2-06", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: false,
    pergunta: "Qual afirmação sobre a sexualidade humana está de acordo com a Formação Humana 2?",
    opcoes: [
      "É apenas um instinto animal a ser ignorado.",
      "Diz respeito apenas ao modo de se vestir das pessoas.",
      "É uma dimensão da pessoa (não apenas genitalidade): abrange o corpo, o psiquismo e as relações consigo, com o outro e com Deus.",
      "É algo pecaminoso em si mesmo.",
    ],
    resposta: 2,
    explicacao: "A sexualidade é dimensão da pessoa, integrada no conjunto do ser, do corpo e das relações. Por isso é chamada a ser acolhida, integrada e vivida segundo a vocação de cada um.",
    referencia: "FH2 — Afetividade na vida fraterna"
  },

  {
    id: "fh2-07", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: false,
    pergunta: "O que é a castidade?",
    opcoes: [
      "Uma prática necessária apenas aos religiosos.",
      "A virtude que integra e ordena a sexualidade segundo o estado de vida de cada um; não é repressão, mas dom de si (cf. CIC 2337-2350).",
      "A proibição de toda forma de afeto humano.",
      "A rejeição do corpo como algo mau.",
    ],
    resposta: 1,
    explicacao: "A castidade é a virtude que ordena a sexualidade segundo o estado de vida — matrimônio, celibato ou vida consagrada. É integração e dom de si, não repressão.",
    referencia: "FH2 — Afetividade na vida fraterna"
  },

  {
    id: "fh2-08", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: false,
    pergunta: "Como tratar as feridas afetivas, como rejeição, abandono e carências?",
    opcoes: [
      "Só se curam com dinheiro e sucesso.",
      "Pedem cura interior, oração, acompanhamento e, quando necessário, apoio psicológico; Deus cura pelas feridas de Cristo.",
      "Tornam a pessoa incapaz de amar para sempre.",
      "Devem ser escondidas e ignoradas.",
    ],
    resposta: 1,
    explicacao: "As feridas afetivas são reais e precisam de cuidado integral: oração, cura interior, acompanhamento pastoral e, quando necessário, acompanhamento psicológico. A graça de Deus atua também na história e nas feridas.",
    referencia: "FH2 — Afetividade na vida fraterna"
  },

  {
    id: "fh2-09", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: true,
    pergunta: "Qual é a diferença entre ética e moral?",
    opcoes: [
      "São exatamente a mesma coisa.",
      "A ética reflete sobre o agir humano e o bem; a moral é o conjunto de princípios e normas que orientam a conduta para o bem.",
      "A ética refere-se apenas ao direito civil e a moral ao esporte.",
      "A ética é apenas para filósofos e a moral apenas para sacerdotes.",
    ],
    resposta: 1,
    explicacao: "A ética é a ciência que reflete sobre o agir humano e o bem; a moral é o conjunto de princípios e normas que orientam a conduta humana para o bem e para a santidade.",
    referencia: "FH2 — Ética e moral na vida fraterna"
  },

  {
    id: "fh2-10", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: true,
    pergunta: "Em que Jesus resume toda a Lei e os Profetas (Mt 22,37-40)?",
    opcoes: [
      "Na busca da própria felicidade sem se importar com os outros.",
      "No cumprimento rigoroso do sábado apenas.",
      "Na observância exterior de ritos, sem relação com a vida.",
      "No amor a Deus sobre todas as coisas e ao próximo como a si mesmo.",
    ],
    resposta: 3,
    explicacao: "Jesus resume a Lei no mandamento duplo do amor: amar a Deus sobre todas as coisas e ao próximo como a si mesmo (Mt 22,37-40). A moral cristã é, portanto, uma moral do amor e da liberdade responsável.",
    referencia: "FH2 — Ética e moral na vida fraterna"
  },

  {
    id: "fh2-11", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: false,
    pergunta: "O que é a consciência moral e como deve ser vivida?",
    opcoes: [
      "É o juízo da razão que aplica a lei moral aos casos concretos; deve ser formada, educada e iluminada pela verdade (CIC 1778-1782).",
      "É um sentimento passageiro que não precisa de formação.",
      "É o conjunto de opiniões da maioria das pessoas.",
      "É um tribunal que condena sem apelo; por isso deve ser ignorada."
    ],
    resposta: 0,
    explicacao: "A consciência moral é o juízo da razão que aplica a lei moral aos casos concretos. Precisa ser formada pela educação, pela Palavra, pela doutrina da Igreja e pela oração, para agir com reta intenção.",
    referencia: "FH2 — Ética e moral na vida fraterna"
  },

  {
    id: "fh2-12", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: false,
    pergunta: "Quais são as quatro virtudes humanas (cardeais) e as três virtudes teologais?",
    opcoes: [
      "Humanas: fé, esperança e caridade; teologais: prudência, justiça, fortaleza e temperança.",
      "Humanas: oração, jejum e esmola; teologais: coragem, paciência e mansidão.",
      "Humanas: amor, alegria e paz; teologais: conhecimento, ciência e sabedoria.",
      "Humanas: prudência, justiça, fortaleza e temperança; teologais: fé, esperança e caridade.",
    ],
    resposta: 3,
    explicacao: "As virtudes humanas (cardeais) são prudência, justiça, fortaleza e temperança; as virtudes teologais são fé, esperança e caridade. Todas cooperam para uma vida moral madura e fraterna.",
    referencia: "FH2 — Ética e moral na vida fraterna"
  },

  {
    id: "fh2-13", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: false,
    pergunta: "Na vida fraterna, a ética se traduz concretamente em quais atitudes?",
    opcoes: [
      "Ser uma pessoa discreta com os outros e permissiva consigo mesma.",
      "Dizer sempre o que pensa, mesmo que machuque os outros.",
      "Verdade nas palavras, respeito à fama e à intimidade do outro (não fofocar, não julgar), pureza de intenção, coerência entre fé e vida e promoção da justiça.",
      "Falar da vida dos outros para ajudar os amigos.",
    ],
    resposta: 2,
    explicacao: "A ética fraterna se traduz em respeito, verdade, discrição, coerência e justiça. Fofoca e julgamento temerário ferem o outro na sua fama e dignidade.",
    referencia: "FH2 — Ética e moral na vida fraterna"
  },

  {
    id: "fh2-14", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: true,
    pergunta: "Segundo a doutrina social da Igreja, o que é o “bem comum”?",
    opcoes: [
      "O que é melhor para quem tem mais poder econômico.",
      "A simples felicidade individual, sem consideração pelos outros.",
      "O conjunto de condições sociais que permitem a cada pessoa e aos grupos a realização plena da sua dignidade e vocação.",
      "O lucro das grandes empresas nacionais.",
    ],
    resposta: 2,
    explicacao: "O bem comum é o conjunto de condições da vida social que permitem a cada pessoa e aos grupos realizarem-se plenamente. É orientado pela dignidade da pessoa, pela justiça e pela paz.",
    referencia: "FH2 — Vida fraterna em sociedade"
  },

  {
    id: "fh2-15", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "Qual das alternativas NÃO é um princípio da doutrina social da Igreja?",
    opcoes: [
      "Solidariedade e subsidiariedade.",
      "Dignidade inalienável da pessoa humana.",
      "Exclusão dos vulneráveis em favor do lucro.",
      "Opção preferencial pelos pobres.",
    ],
    resposta: 2,
    explicacao: "A doutrina social da Igreja se funda na dignidade da pessoa, no bem comum, na solidariedade, na subsidiariedade, na destinação universal dos bens, na opção preferencial pelos pobres e na paz.",
    referencia: "FH2 — Vida fraterna em sociedade"
  },

  {
    id: "fh2-16", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "O que a ideia de “amizade social” (Papa Francisco, Fratelli Tutti) propõe?",
    opcoes: [
      "Cuidar apenas dos interesses do próprio grupo.",
      "Construir pontes entre pessoas e povos, superando a cultura do descarte, do individualismo e da indiferença.",
      "Trocar a fé pela política partidária.",
      "Construir muros para separar os povos.",
    ],
    resposta: 1,
    explicacao: "A amizade social é um caminho para superar muros e construir pontes, reconhecendo o valor de cada pessoa e cuidando da casa comum, especialmente dos mais pobres.",
    referencia: "FH2 — Vida fraterna em sociedade"
  },

  {
    id: "fh2-17", modulo: "fh2", tema: "Caridade na vida fraterna", essencial: true,
    pergunta: "Segundo o hino da caridade (1 Cor 13), qual é a afirmação verdadeira?",
    opcoes: [
      "Ainda que eu fale as línguas dos homens e dos anjos, se não tiver caridade, nada sou; a caridade é maior que a fé e a esperança (1 Cor 13,1-13).",
      "A caridade é apenas um sentimento bonito, sem consequências práticas.",
      "Quem tem carismas extraordinários não precisa de caridade.",
      "A fé é maior que a caridade.",
    ],
    resposta: 0,
    explicacao: "O hino da caridade mostra que tudo sem amor nada vale. A caridade é o vínculo da perfeição e permanece para sempre: é maior que a fé e a esperança (1 Cor 13,13).",
    referencia: "FH2 — Caridade na vida fraterna"
  },

  {
    id: "fh2-18", modulo: "fh2", tema: "Caridade na vida fraterna", essencial: false,
    pergunta: "Qual lista corresponde às obras de misericórdia corporais?",
    opcoes: [
      "Ensinar, aconselhar, corrigir com amor, perdoar, consolar, suportar com paciência, rezar pelos vivos e pelos falecidos.",
      "Apenas rezar e jejuar.",
      "Dar de comer a quem tem fome, dar de beber a quem tem sede, vestir os nus, visitar os enfermos, visitar os presos, acolher os peregrinos, sepultar os mortos.",
      "Apenas contribuir financeiramente com instituições de caridade.",
    ],
    resposta: 2,
    explicacao: "As obras de misericórdia corporais atendem às necessidades materiais do próximo; as espirituais cuidam das necessidades da alma. Ambas são expressões concretas da caridade.",
    referencia: "FH2 — Caridade na vida fraterna"
  },

  {
    id: "fh2-19", modulo: "fh2", tema: "Caridade na vida fraterna", essencial: false,
    pergunta: "Qual lista corresponde às obras de misericórdia espirituais?",
    opcoes: [
      "Apenas cantar no ministério de música.",
      "Dar de comer, dar de beber, vestir os nus, visitar os enfermos e os presos.",
      "Ensinar, aconselhar, corrigir com amor, perdoar, consolar, suportar com paciência, rezar pelos vivos e pelos falecidos.",
      "Apenas estudar a Bíblia.",
    ],
    resposta: 2,
    explicacao: "As obras de misericórdia espirituais cuidam da vida da alma: ensinar, aconselhar, corrigir com amor, perdoar, consolar, suportar com paciência e rezar pelos vivos e pelos falecidos.",
    referencia: "FH2 — Caridade na vida fraterna"
  },

  {
    id: "fh2-20", modulo: "fh2", tema: "Caridade na vida fraterna", essencial: false,
    pergunta: "A caridade cristã se reduz a um sentimento ou se traduz em obras concretas?",
    opcoes: [
      "Reduz-se a um sentimento, pois basta desejar o bem sem agir.",
      "Traduz-se em obras concretas: “a fé sem obras é morta” (Tg 2,14-17); começa em casa, na comunidade e no Grupo de Oração, e se abre aos necessitados.",
      "É apenas um dever exterior, sem amor interior.",
      "Depende apenas do temperamento de cada pessoa."
    ],
    resposta: 1,
    explicacao: "A caridade não é apenas sentimento: ela se traduz em ação concreta e fidelidade no amor a Deus e aos irmãos. “A fé sem obras é morta” (Tg 2,14-17).",
    referencia: "FH2 — Caridade na vida fraterna"
  },

  {
    id: "fh2-21", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "Qual palavra de Jesus recorda a presença d’Ele no serviço aos pobres e pequeninos?",
    opcoes: [
      "“Permanecei em mim” (Jo 15,4).",
      "“Onde dois ou três estiverem reunidos em meu nome...” (Mt 18,20).",
      "“Tudo o que fizestes a um destes meus irmãos mais pequeninos, foi a mim que o fizestes” (Mt 25,40).",
      "“Ide e ensinai todas as nações” (Mt 28,19).",
    ],
    resposta: 2,
    explicacao: "Em Mt 25,31-46, Jesus identifica-se com os famintos, sedentos, nus, enfermos e presos. O serviço aos pobres é serviço ao próprio Cristo.",
    referencia: "FH2 — Vida fraterna em sociedade"
  },

  {
    id: "fh2-22", modulo: "fh2", tema: "Vida Fraterna", essencial: false,
    pergunta: "Segundo a Formação Humana 2, o que é essencial à vida fraterna?",
    opcoes: [
      "Manter todos os relacionamentos superficiais para evitar conflitos.",
      "Falar dos defeitos dos outros para que melhorem.",
      "Cultivar apenas os relacionamentos que trazem benefícios.",
      "Conhecer e deixar-se conhecer, perdoar de coração, servir, partilhar os bens, corrigir com amor e deixar-se corrigir, acolhendo as diferenças.",
    ],
    resposta: 3,
    explicacao: "A vida fraterna exige transparência, perdão, serviço, partilha, correção fraterna e acolhida das diferenças, num caminho permanente de conversão.",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "re-01", modulo: "retiros", tema: "Encontro com Deus", essencial: true,
    pergunta: "Quais são os três encontros clássicos de Formação Humana da RCC?",
    opcoes: [
      "Retiro de Carnaval, Retiro de Pentecostes e Retiro de Advento.",
      "Encontro com Deus, Encontro comigo mesmo e Encontro com os outros.",
      "Seminário de Vida no Espírito, Batismo no Espírito e Aprofundamento de Dons.",
      "Encontro com Maria, Encontro com os santos e Encontro com os anjos.",
    ],
    resposta: 1,
    explicacao: "Os três encontros clássicos de Formação Humana são: Encontro com Deus, Encontro comigo mesmo e Encontro com os outros, que restauram a relação com Deus, consigo e com os irmãos.",
    referencia: "Retiros de Formação Humana — Encontro com Deus / comigo mesmo / com os outros"
  },

  {
    id: "re-02", modulo: "retiros", tema: "Encontro com Deus", essencial: true,
    pergunta: "Qual é o tema-chave do Encontro com Deus?",
    opcoes: [
      "“Vinde a mim todos vós que estais cansados” (Mt 11,28).",
      "“Ele nos amou primeiro” (1 Jo 4,19).",
      "“Todas as minhas fontes estão em ti” (Sl 87,7).",
      "“Ninguém tem maior amor do que aquele que dá a sua vida pelos seus amigos” (Jo 15,13).",
    ],
    resposta: 1,
    explicacao: "O Encontro com Deus parte da verdade de que “Ele nos amou primeiro” (1 Jo 4,19). Deus toma a iniciativa de nos amar e nos chama a responder a esse amor.",
    referencia: "Encontro com Deus — Tema"
  },

  {
    id: "re-03", modulo: "retiros", tema: "Encontro com Deus", essencial: false,
    pergunta: "O que significa reconhecer o Senhorio de Jesus, tema da primeira palestra do Encontro com Deus?",
    opcoes: [
      "Reservar a Jesus apenas os momentos de dificuldade.",
      "Fazer de Jesus o Senhor de todas as áreas da vida — família, trabalho, afetos, projetos — entregando-Lhe o controle.",
      "Dizer que Jesus é Senhor apenas com os lábios, sem mudança de vida.",
      "Cumprir alguns rituais de domingo e manter a própria vida sob controle.",
    ],
    resposta: 1,
    explicacao: "Reconhecer o Senhorio de Jesus é convidá-Lo a reinar em todas as áreas da existência, deixando de ser o senhor absoluto de si mesmo.",
    referencia: "Encontro com Deus — Senhorio de Jesus"
  },

  {
    id: "re-04", modulo: "retiros", tema: "Encontro com Deus", essencial: false,
    pergunta: "Qual palavra de Jesus ilustra as renúncias necessárias no seguimento de Cristo?",
    opcoes: [
      "“Vinde a mim todos vós que estais cansados” (Mt 11,28).",
      "“Quem quiser salvar a sua vida, perdê-la-á; mas quem perder a sua vida por minha causa, salvá-la-á” (Mt 16,25; Mc 8,35).",
      "“O sábado foi feito para o homem” (Mc 2,27).",
      "“Ai dos que riem agora” (Lc 6,25)."
    ],
    resposta: 1,
    explicacao: "Seguir Cristo exige renúncias: deixar tudo o que impede o Reino (Mc 8,35). O paradoxo evangélico é que somente quem perde a própria vida por Cristo a encontra em plenitude.",
    referencia: "Encontro com Deus — Renúncias necessárias"
  },

  {
    id: "re-05", modulo: "retiros", tema: "Encontro com Deus", essencial: false,
    pergunta: "Segundo o Encontro com Deus, o que cura a imagem distorcida de Deus?",
    opcoes: [
      "O cumprimento rigoroso de regras e penitências que tornam a pessoa digna do amor de Deus.",
      "A imagem de Deus como juiz indiferente, que pune todos os erros.",
      "A aceitação de que Deus só ama quem é perfeito e nunca erra.",
      "A experiência de que Deus é amor (1 Jo 4,8) e nos ama sem condições, gratuitamente; aceitar esse amor cura a imagem distorcida de Deus."
    ],
    resposta: 3,
    explicacao: "Deus é amor (1 Jo 4,8): ama sem condições e gratuitamente. A experiência desse amor é a base de toda a vida cristã e o remédio para imagens feridas de Deus.",
    referencia: "Encontro com Deus — O amor de Deus"
  },

  {
    id: "re-06", modulo: "retiros", tema: "Encontro com Deus", essencial: false,
    pergunta: "Como o Encontro com Deus apresenta o sentido do sofrimento?",
    opcoes: [
      "À luz da cruz e da ressurreição: Deus não abandona quem sofre e pode fazer do sofrimento um caminho de fecundidade e salvação.",
      "Como um castigo de Deus por causa do pecado de cada pessoa.",
      "Como algo sem sentido, que deve ser apenas escondido.",
      "Como prova de que Deus é indiferente ao homem.",
    ],
    resposta: 0,
    explicacao: "O sofrimento é um mistério, mas à luz da cruz de Cristo descobre-se que Deus não abandona, transforma o sofrimento em dom e abre caminho para a ressurreição (cf. João Paulo II, Salvifici Doloris).",
    referencia: "Encontro com Deus — Sentido do sofrimento"
  },

  {
    id: "re-07", modulo: "retiros", tema: "Encontro com Deus", essencial: true,
    pergunta: "Segundo o Encontro com Deus, quais são as três dimensões do amor humano (Mt 22,37-39)?",
    opcoes: [
      "Amar a Deus e ao próximo, desprezando o cuidado consigo mesmo.",
      "Amar a Deus, amar a si mesmo de modo saudável e amar ao próximo (Mt 22,37-39).",
      "Amar apenas quando há emoção e reciprocidade.",
      "Amar somente os pobres e afastar-se dos próprios familiares."
    ],
    resposta: 1,
    explicacao: "O Encontro com Deus apresenta as dimensões do amor humano à luz de Mt 22,37-39: amar a Deus, amar a si mesmo de modo saudável e amar ao próximo.",
    referencia: "Encontro com Deus — Dimensões do amor humano (Mt 22,37-39)"
  },

  {
    id: "re-08", modulo: "retiros", tema: "Encontro com Deus", essencial: true,
    pergunta: "Qual atitude fundamental o Encontro com Deus propõe em relação ao perdão?",
    opcoes: [
      "Perdoar como Deus nos perdoa em Cristo (Ef 4,32; Mt 18,21-35), libertando-nos do ressentimento e reconciliando-nos com Deus e com os irmãos.",
      "Guardar rancor, desde que não se manifeste em palavras.",
      "Esquecer o perdão e viver a justiça por conta própria.",
      "Perdoar somente quando a pessoa merecer.",
    ],
    resposta: 0,
    explicacao: "O perdão é uma decisão que liberta quem perdoa e restaura os vínculos. Recebemos o perdão de Deus sem merecê-lo, e somos chamados a perdoar sem medida (Mt 18,22).",
    referencia: "Encontro com Deus — Perdão"
  },

  {
    id: "re-09", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: true,
    pergunta: "Qual é o tema do Encontro comigo mesmo?",
    opcoes: [
      "“Dou-vos um mandamento novo” (Jo 13,34).",
      "“Todas as minhas fontes estão em ti” (Sl 87,7).",
      "“Alegrai-vos sempre” (1 Ts 5,16).",
      "“Ele nos amou primeiro” (1 Jo 4,19).",
    ],
    resposta: 1,
    explicacao: "O Encontro comigo mesmo se inspira no Sl 87,7: “Todas as minhas fontes estão em ti”. Convida a pessoa a olhar para si com honestidade e a descobrir em Deus a fonte da própria vida.",
    referencia: "Encontro comigo mesmo — Tema"
  },

  {
    id: "re-10", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: true,
    pergunta: "Qual é a diferença entre necessidade e carência, conforme o Encontro comigo mesmo?",
    opcoes: [
      "Necessidade é o que se deseja; carência é o que se compra.",
      "São sinônimos perfeitos.",
      "Necessidade é um sentimento passageiro; carência é uma virtude.",
      "Necessidade é aquilo de que o ser humano precisa para a manutenção adequada da vida nos níveis espiritual, psíquico e físico; carência é necessidade não preenchida.",
    ],
    resposta: 3,
    explicacao: "A necessidade é aquilo de que precisamos para viver de modo adequado nos níveis espiritual, psíquico e físico. Quando não é preenchida, torna-se carência, que pode ser inconsciente e se manifestar no corpo, na mente ou no comportamento.",
    referencia: "Encontro comigo mesmo — Necessidades e carências"
  },

  {
    id: "re-11", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Qual psicólogo é citado no Encontro comigo mesmo com a hierarquia das necessidades?",
    opcoes: [
      "Abraham Maslow.",
      "Carl Jung.",
      "Sigmund Freud.",
      "Jean Piaget."
    ],
    resposta: 0,
    explicacao: "Maslow apresentou a hierarquia das necessidades: fisiológicas, segurança, afeto/pertença e estima, autorrealização. O Encontro lembra que Deus é quem plenifica as carências mais profundas do coração.",
    referencia: "Encontro comigo mesmo — Necessidades e carências (Maslow)"
  },

  {
    id: "re-12", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Segundo o Encontro comigo mesmo, emoções como a raiva são pecado?",
    opcoes: [
      "Sim: toda emoção forte é pecado e deve ser reprimida.",
      "Não: as emoções devem dirigir a vida sem nenhum controle.",
      "Não: as emoções são reações espontâneas e não são pecado em si; quando acolhidas, guardadas e alimentadas podem transformar-se em ódio e ira. É preciso reconhecê-las e conduzi-las com a razão e a graça.",
      "Sim: o cristão não deve sentir emoções.",
    ],
    resposta: 2,
    explicacao: "As emoções são reações psíquicas e fisiológicas a estímulos, com componente somático. Não são pecado em si, mas podem se tornar ira ou ódio se alimentadas. É preciso acolhê-las e conduzi-las com a graça.",
    referencia: "Encontro comigo mesmo — Emoção"
  },

  {
    id: "re-13", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Qual é o ciclo da motivação apresentado no Encontro comigo mesmo?",
    opcoes: [
      "Emoção → repressão → indiferença.",
      "Necessidade percebida → tensão/motivo → comportamento → satisfação → equilíbrio.",
      "Castigo → arrependimento → premiação.",
      "Comportamento → culpa → castigo → alívio.",
    ],
    resposta: 1,
    explicacao: "O ciclo da motivação começa com a percepção de uma necessidade, gera tensão e um motivo, leva a um comportamento e alcança satisfação e equilíbrio. O amor é o motivo mais elevado e transformador.",
    referencia: "Encontro comigo mesmo — Motivação"
  },

  {
    id: "re-14", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "O que são os “condicionantes de vida” estudados no Encontro comigo mesmo?",
    opcoes: [
      "As previsões astrológicas do nascimento.",
      "Condições, limitações ou imposições internas ou externas, temporárias ou permanentes, que direcionam a vida: família, educação, cultura, papéis sociais, traumas, ambiente, relações.",
      "Apenas as condições econômicas ruins.",
      "Apenas os pecados cometidos.",
    ],
    resposta: 1,
    explicacao: "Os condicionantes são condições, limitações ou imposições que direcionam a vida. É preciso identificá-los, acolher os que não podem ser mudados e libertar-se dos que impedem o crescimento pela graça de Deus.",
    referencia: "Encontro comigo mesmo — Condicionantes de vida"
  },

  {
    id: "re-15", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Qual versículo expressa o poder das palavras, estudado no Encontro comigo mesmo?",
    opcoes: [
      "“A morte e a vida estão em poder da língua” (Pr 18,21).",
      "“Alegrai-vos sempre no Senhor” (Fl 4,4).",
      "“O que nasce da carne é carne” (Jo 3,6).",
      "“Quem não nascer de novo não pode ver o Reino” (Jo 3,3).",
    ],
    resposta: 0,
    explicacao: "“A morte e a vida estão em poder da língua” (Pr 18,21). Palavras de bênção, amor e verdade curam; palavras de maldição, crítica e mentira ferem. Precisamos abençoar e edificar com a palavra (Ef 4,29).",
    referencia: "Encontro comigo mesmo — O poder das palavras"
  },

  {
    id: "re-16", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: true,
    pergunta: "Quais são as dimensões da autoimagem estudadas no Encontro comigo mesmo?",
    opcoes: [
      "Apenas a dimensão física.",
      "Apenas a opinião dos outros a nosso respeito.",
      "Dimensão física, psíquica e espiritual.",
      "Apenas a dimensão econômica e social.",
    ],
    resposta: 2,
    explicacao: "A autoimagem — o conceito que a pessoa faz de si mesma — tem dimensões física, psíquica e espiritual, formadas ao longo da vida. A autoestima está ligada ao valor que a pessoa se atribui.",
    referencia: "Encontro comigo mesmo — Autoimagem e autoestima"
  },

  {
    id: "re-17", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: true,
    pergunta: "De onde nasce a verdadeira autoestima cristã?",
    opcoes: [
      "Da capacidade de nunca sentir fraqueza ou limite.",
      "De comparações vantajosas com os outros.",
      "De saber-se amado por Deus, que criou cada pessoa à sua imagem; traduz-se em amar a si mesmo de modo saudável, sem egoísmo, para poder amar o próximo.",
      "Do sucesso financeiro e da aprovação pública.",
    ],
    resposta: 2,
    explicacao: "A verdadeira autoestima cristã não depende de desempenho nem de comparação: nasce de se saber amado por Deus e leva a acolher a si mesmo com verdade, para amar o próximo (Mt 22,39).",
    referencia: "Encontro comigo mesmo — Autoimagem e autoestima"
  },

  {
    id: "re-18", modulo: "retiros", tema: "Encontro com os outros", essencial: true,
    pergunta: "Qual é o tema do Encontro com os outros?",
    opcoes: [
      "Isolar-se para evitar conflitos.",
      "Frequentar apenas as pessoas que pensam igual.",
      "Amedrontar e confrontar os outros.",
      "A reconciliação com os irmãos: receber o outro como Cristo nos recebe, curar os relacionamentos e viver o amor fraterno (Rm 15,7).",
    ],
    resposta: 3,
    explicacao: "O Encontro com os outros visa restaurar a relação com os irmãos, ferida pelo pecado, pelo egoísmo e pelas mágoas. Propõe acolhimento, perdão e reconciliação.",
    referencia: "Encontro com os outros — Tema"
  },

  {
    id: "re-19", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "O que é o acolhimento cristão, primeira palestra do Encontro com os outros?",
    opcoes: [
      "Ignorar quem é diferente.",
      "Receber o outro como Cristo o recebe (Rm 15,7), com escuta, hospitalidade, olhar de valor e respeito à sua dignidade.",
      "Receber apenas as pessoas de quem gostamos.",
      "Fazer todos os convidados se sentirem obrigados a gostar do grupo.",
    ],
    resposta: 1,
    explicacao: "O acolhimento cristão é a atitude de receber o irmão com o mesmo amor com que Cristo nos acolhe (Rm 15,7), sem julgamentos e com abertura sincera.",
    referencia: "Encontro com os outros — Acolhimento cristão"
  },

  {
    id: "re-20", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "Qual é uma solução cristã para a frustração e o conflito nas relações?",
    opcoes: [
      "Cortar relações definitivamente a qualquer primeiro conflito.",
      "Falar mal da pessoa com todos os outros.",
      "Ignorar o conflito até que desapareça.",
      "O diálogo honesto, o perdão, a mediação e a correção fraterna (Mt 18,15-17), não a mágoa guardada nem a vingança.",
    ],
    resposta: 3,
    explicacao: "O conflito é inevitável nas relações, mas pode ser ocasião de crescimento. A solução cristã passa pelo diálogo, pelo perdão e pela mediação fraterna (Mt 18,15-17; Ef 4,26-27).",
    referencia: "Encontro com os outros — Frustração e conflito"
  },

  {
    id: "re-21", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "O que é a “linguagem dos sentimentos” no Encontro com os outros?",
    opcoes: [
      "Dizer exatamente tudo o que vem à cabeça, sem cuidado.",
      "Ocultar os sentimentos por trás de críticas ao outro.",
      "Nunca expressar emoções para não parecer fraco.",
      "Nomear o que se sente e comunicá-lo de modo respeitoso, sem agredir nem esconder, falando a verdade no amor (Ef 4,15).",
    ],
    resposta: 3,
    explicacao: "A linguagem dos sentimentos ensina a identificar e expressar emoções e necessidades de forma verdadeira e respeitosa, sem acusações, buscando a comunhão (Ef 4,15).",
    referencia: "Encontro com os outros — A linguagem dos sentimentos"
  },

  {
    id: "re-22", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "Quais atitudes ajudam a ter relacionamentos próximos e sadios?",
    opcoes: [
      "Controlar a vida do outro para garantir amor.",
      "Depender totalmente do outro para tudo.",
      "Limites saudáveis, confiança, reciprocidade, responsabilidade e respeito à liberdade do outro, evitando dependências afetivas e possessividade.",
      "Fugir de toda relação para não sofrer.",
    ],
    resposta: 2,
    explicacao: "Relacionamentos sadios se constroem com confiança, limites, reciprocidade e responsabilidade. É preciso evitar dependências afetivas, possessividade e manipulação.",
    referencia: "Encontro com os outros — Relacionamentos próximos"
  },

  {
    id: "re-23", modulo: "retiros", tema: "Encontro com os outros", essencial: true,
    pergunta: "O que o Encontro com os outros propõe sobre a cura nos relacionamentos?",
    opcoes: [
      "Reconhecer as feridas causadas por outras pessoas, pedir perdão, perdoar, reconciliar-se e orar, deixando que a graça de Deus cure a história de cada um.",
      "Cobrar primeiro o outro para só depois perdoar.",
      "Afastar-se de todas as pessoas que um dia magoaram.",
      "Esquecer tudo sem nunca tratar das feridas.",
    ],
    resposta: 0,
    explicacao: "A cura nos relacionamentos é obra da graça: envolve verdade, arrependimento, perdão, reconciliação e oração. Deus pode curar as feridas da história e restaurar os vínculos.",
    referencia: "Encontro com os outros — Cura nos relacionamentos"
  },

  {
    id: "re-24", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "O que caracteriza os “relacionamentos renovados” pela ação de Deus?",
    opcoes: [
      "Servem apenas para o benefício de quem está por cima.",
      "Passam a ser perfeitos, sem nenhum conflito.",
      "Ficam iguais ao que eram antes, sem nenhuma mudança.",
      "Tornam-se testemunho de que Jesus vive e transforma; a pessoa reconciliada torna-se instrumento de reconciliação e de paz entre os outros.",
    ],
    resposta: 3,
    explicacao: "Quando Jesus restaura os relacionamentos, eles se tornam sinal do seu amor e instrumento de reconciliação: o reconciliado torna-se reconciliador e artesão de comunhão.",
    referencia: "Encontro com os outros — Relacionamentos renovados"
  },

  /* ------------------- Ampliação: Formação Humana 1 ------------------- */

  {
    id: "fh1-25", modulo: "fh1", tema: "Vocação à união com Deus", essencial: true,
    pergunta: "Qual frase de Santo Agostinho resume o anseio do coração humano por Deus, citada na Formação Humana 1?",
    opcoes: [
      "“Fizeste-nos para ti, Senhor, e o nosso coração está inquieto enquanto não repousa em ti.”",
      "“O homem é a medida de todas as coisas.”",
      "“O coração só descansa quando se afasta das preocupações da fé.”",
      "“A felicidade depende apenas de bens materiais.”"
    ],
    resposta: 0,
    explicacao: "Nas Confissões (I,1), Santo Agostinho expressa a vocação do homem à comunhão com Deus: fomos criados para Ele, e o coração permanece inquieto até repousar n'Ele.",
    referencia: "FH1 — A vocação do homem à união com Deus (Santo Agostinho, Confissões I,1)"
  },

  {
    id: "fh1-26", modulo: "fh1", tema: "Quem é o homem?", essencial: false,
    pergunta: "O que a afirmação de que “o Verbo se fez carne” (Jo 1,14) revela sobre a corporeidade humana?",
    opcoes: [
      "Que o corpo é uma prisão da alma e deve ser desprezado.",
      "Que a matéria é má e não pode ser assumida por Deus.",
      "Que o corpo humano é digno: a corporeidade faz parte da dignidade da pessoa, pois o Filho de Deus assumiu a natureza humana.",
      "Que o ser humano é apenas corpo, sem dimensão espiritual."
    ],
    resposta: 2,
    explicacao: "A Formação Humana 1 ensina que o homem é unidade de corpo e alma. Em Jesus, o Verbo se fez carne: Deus assumiu a humanidade, confirmando a dignidade do corpo.",
    referencia: "FH1 — Quem é o homem? (Jo 1,14)"
  },


  {
    id: "fh1-28", modulo: "fh1", tema: "O homem novo em Cristo", essencial: true,
    pergunta: "Segundo a Formação Humana 1, o que significa “revestir-se de Cristo” (Gl 3,27)?",
    opcoes: [
      "Apenas usar símbolos religiosos e participar de procissões.",
      "Ser incorporado a Cristo pelo Batismo e deixar que Ele se torne o centro da vida, vivendo como nova criatura.",
      "Cumprir regras exteriores sem mudança interior.",
      "Imitar Cristo apenas nas ocasiões fáceis."
    ],
    resposta: 1,
    explicacao: "Pelo Batismo, o cristão se reveste de Cristo (Gl 3,27): a graça o transforma em nova criatura e o chama a deixar que Cristo viva e reine em sua vida (Gl 2,20).",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-29", modulo: "fh1", tema: "Iluminando a mente", essencial: true,
    pergunta: "Segundo a Formação Humana 1, o que coopera para a iluminação da mente?",
    opcoes: [
      "Apenas a experiência pessoal, sem estudo nem doutrina.",
      "O estudo, a leitura, a formação doutrinal e a vida de oração.",
      "Somente o sentimento religioso, evitando perguntas e reflexão.",
      "O afastamento de todo conhecimento humano para evitar dúvidas."
    ],
    resposta: 1,
    explicacao: "A mente é iluminada quando se alimenta da verdade: o estudo, a leitura, a formação doutrinal e a oração cooperam para uma fé madura e para discernir a vontade de Deus.",
    referencia: "FH1 — Iluminando a mente"
  },

  {
    id: "fh1-30", modulo: "fh1", tema: "Vocação à união com Deus", essencial: true,
    pergunta: "Segundo a Formação Humana 1, qual é o vínculo que une o homem a Deus e aos irmãos?",
    opcoes: [
      "O medo do castigo.",
      "O amor: ele é o vínculo que une o homem a Deus e aos irmãos.",
      "O cumprimento exterior de regras sem caridade.",
      "A busca de bens materiais e de reconhecimento."
    ],
    resposta: 1,
    explicacao: "A vocação à união com Deus se realiza pelo amor, que une o homem a Deus e aos irmãos; o homem novo vive essa caridade e manifesta os frutos do Espírito (Gl 5,22-23).",
    referencia: "FH1 — A vocação do homem à união com Deus"
  },


  {
    id: "fh1-32", modulo: "fh1", tema: "Iluminando a mente", essencial: false,
    pergunta: "O que significa, segundo 2 Cor 10,5, levar “todo pensamento cativo à obediência de Cristo”?",
    opcoes: [
      "Reprimir qualquer pensamento e nunca refletir sobre nada.",
      "Aceitar sem exame tudo o que se ouve e se lê.",
      "Considerar a fé contrária ao uso da inteligência.",
      "Aprender a discernir os pensamentos e as inspirações, examinando-os à luz da fé e da verdade."
    ],
    resposta: 3,
    explicacao: "Iluminar a mente inclui discernir os pensamentos e as inspirações, confrontando-os com a verdade de Cristo (2 Cor 10,5; Rm 12,2).",
    referencia: "FH1 — Iluminando a mente (2 Cor 10,5)"
  },

  /* ------------------- Ampliação: Formação Humana 2 ------------------- */

  {
    id: "fh2-23", modulo: "fh2", tema: "Vida Fraterna", essencial: true,
    pergunta: "Segundo a Vivência 1, quais são os cinco eixos da vida comunitária a partir de At 2,42?",
    opcoes: [
      "Oração, jejum, esmola, peregrinação e martírio.",
      "Perseverança, doutrina dos apóstolos, reuniões em comum, fração do pão e oração.",
      "Perseverança, doutrina dos apóstolos, partilha dos carismas, canto em línguas e missão.",
      "Koinonia, martyrion, diaconia, caridade e profecia."
    ],
    resposta: 1,
    explicacao: "A Vivência 1 apresenta cinco eixos da vida comunitária a partir de At 2,42: perseverança (fidelidade), doutrina dos apóstolos (formação), reuniões em comum (comunhão de bens), fração do pão (Eucaristia) e oração. A comunidade primitiva é modelo de vida fraterna.",
    referencia: "FH2 — Vida Fraterna (At 2,42 — eixos da vida comunitária)"
  },

  {
    id: "fh2-24", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: true,
    pergunta: "O que o amor cristão (ágape) faz com o amor humano, segundo a Formação Humana 2?",
    opcoes: [
      "Elimina toda afeição e todo vínculo humano.",
      "Permite amar apenas quem corresponde aos nossos gostos.",
      "Assume e purifica o amor humano, amando com paciência, benignidade e perdão (1 Cor 13,4-7).",
      "Substitui o amor pelos outros por regras e obrigações."
    ],
    resposta: 2,
    explicacao: "O ágape não destrói o amor humano: assume-o e purifica-o, à imagem do amor de Deus descrito no hino da caridade (1 Cor 13,4-7).",
    referencia: "FH2 — Afetividade na vida fraterna (1 Cor 13,4-7)"
  },

  {
    id: "fh2-25", modulo: "fh2", tema: "Afetividade na vida fraterna", essencial: false,
    pergunta: "O que caracteriza a maturidade afetiva na vida fraterna, segundo a Vivência 2A?",
    opcoes: [
      "Anular a própria vontade para agradar sempre ao outro.",
      "Depender totalmente da aprovação alheia para ser feliz.",
      "A liberdade afetiva de amar segundo a própria vocação, sem possessividade nem compensações afetivas: a pessoa segura de sua identidade quer o bem do outro, ama sem possuir e respeita a liberdade do próximo.",
      "Controlar a vida e as escolhas do outro por ciúme, para garantir o amor."
    ],
    resposta: 2,
    explicacao: "A maturidade afetiva é a liberdade de amar de acordo com a própria vocação, sem precisar de compensações afetivas: a pessoa deseja ser sinal límpido do amor de Deus, não usurpa nem possui, mas quer o bem do outro.",
    referencia: "FH2 — Afetividade na vida fraterna (maturidade afetiva)"
  },

  {
    id: "fh2-26", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: false,
    pergunta: "O que é a lei moral natural, segundo a Formação Humana 2?",
    opcoes: [
      "A lei inscrita por Deus no coração do homem, reconhecível pela razão.",
      "Um conjunto de regras criadas apenas pela sociedade civil.",
      "Uma lista de costumes que muda conforme a conveniência de cada um.",
      "O instinto animal que dispensa a liberdade e a consciência."
    ],
    resposta: 0,
    explicacao: "A lei moral natural é inscrita por Deus no coração humano e pode ser conhecida pela razão; ela fundamenta a dignidade e a responsabilidade da pessoa.",
    referencia: "FH2 — Ética e moral na vida fraterna (lei moral natural)"
  },

  {
    id: "fh2-27", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: true,
    pergunta: "O que é o pecado e como é restaurada a comunhão com Deus, segundo a Formação Humana 2?",
    opcoes: [
      "É apenas um erro pequeno e irrelevante; a comunhão nunca se perde.",
      "É a recusa consciente e livre do amor de Deus; a conversão e o sacramento da Reconciliação restauram a comunhão.",
      "É uma fatalidade da qual a pessoa não pode se arrepender.",
      "É uma falta que só diz respeito à sociedade, não a Deus."
    ],
    resposta: 1,
    explicacao: "O pecado é recusa consciente e livre do amor de Deus. A conversão e o sacramento da Reconciliação restauram a comunhão com Deus e com a comunidade.",
    referencia: "FH2 — Ética e moral na vida fraterna (pecado e conversão)"
  },

  {
    id: "fh2-28", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: true,
    pergunta: "O que é o princípio da solidariedade na doutrina social da Igreja?",
    opcoes: [
      "Cada um cuida apenas dos próprios interesses.",
      "O Estado deve decidir tudo pela pessoa.",
      "A responsabilidade de todos pelo destino de todos, especialmente dos pobres e vulneráveis.",
      "A competição entre pessoas como único motor da sociedade."
    ],
    resposta: 2,
    explicacao: "A solidariedade é a responsabilidade de todos pelo destino de todos, com atenção especial aos pobres e vulneráveis.",
    referencia: "FH2 — Vida fraterna em sociedade (solidariedade)"
  },

  {
    id: "fh2-29", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "O que defende o princípio da subsidiariedade?",
    opcoes: [
      "Que todas as decisões devem ser centralizadas no governo federal.",
      "Que as decisões sejam tomadas na instância mais próxima possível das pessoas.",
      "Que cada família resolva sozinha todos os problemas, sem apoio da sociedade.",
      "Que a sociedade não precise de instituições nem de leis."
    ],
    resposta: 1,
    explicacao: "Pela subsidiariedade, a sociedade e o Estado apoiam as instâncias mais próximas das pessoas (família, comunidades, associações), sem substituí-las indevidamente.",
    referencia: "FH2 — Vida fraterna em sociedade (subsidiariedade)"
  },

  {
    id: "fh2-30", modulo: "fh2", tema: "Caridade na vida fraterna", essencial: true,
    pergunta: "Segundo Rm 5,5, de onde vem a caridade derramada em nossos corações?",
    opcoes: [
      "Do esforço humano isolado, sem a graça de Deus.",
      "De um sentimento passageiro que depende apenas do temperamento.",
      "Do cumprimento exterior de regras, sem amor interior.",
      "É o amor de Deus derramado em nossos corações pelo Espírito Santo que nos foi dado."
    ],
    resposta: 3,
    explicacao: "A caridade é dom de Deus: o amor d'Ele derramado em nossos corações pelo Espírito Santo (Rm 5,5), que se traduz em ação concreta e fidelidade no amor.",
    referencia: "FH2 — Caridade na vida fraterna (Rm 5,5)"
  },

  {
    id: "fh2-31", modulo: "fh2", tema: "Ética e moral na vida fraterna", essencial: false,
    pergunta: "Segundo a Formação Humana 2 (Gl 5,13), como o cristão é chamado a viver a liberdade?",
    opcoes: [
      "Como pretexto para fazer tudo o que se quer, sem consequências nem responsabilidade.",
      "Afastando-se dos irmãos para não ter obrigações.",
      "Pela caridade, colocando-se a serviço uns dos outros, pois a liberdade não deve servir de pretexto para a carne.",
      "Cumprindo regras exteriores por medo, sem amor nem responsabilidade."
    ],
    resposta: 2,
    explicacao: "Chamados à liberdade, não devemos usá-la como pretexto para a carne, mas, pela caridade, colocar-nos a serviço uns dos outros (Gl 5,13). A liberdade cristã cresce no amor e na verdade e se vive com responsabilidade.",
    referencia: "FH2 — Ética e moral na vida fraterna (Gl 5,13)"
  },

  {
    id: "fh2-32", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "Como o cristão leigo é chamado a viver sua fé na sociedade, segundo a Formação Humana 2?",
    opcoes: [
      "Afastando-se do mundo e das realidades temporais.",
      "Deixando a transformação da sociedade apenas aos governantes.",
      "Vivendo a fé nos ambientes cotidianos — família, trabalho, escola, política, meios de comunicação e redes sociais — santificando as realidades temporais e testemunhando o Evangelho.",
      "Vivendo a fé apenas no interior da igreja, sem relação com a vida pública."
    ],
    resposta: 2,
    explicacao: "O leigo é chamado a atuar como sal e luz no mundo, santificando as realidades temporais e testemunhando o Evangelho em todos os ambientes (cf. Mt 5,13-16).",
    referencia: "FH2 — Vida fraterna em sociedade (sal e luz no mundo)"
  },

  /* ------------------- Ampliação: Encontros de Formação Humana ------------------- */

  {
    id: "re-25", modulo: "retiros", tema: "Encontro com Deus", essencial: true,
    pergunta: "Quais são as seis palestras do Encontro com Deus, na ordem apresentada?",
    opcoes: [
      "Acolhimento cristão; frustração e conflito; linguagem dos sentimentos; relacionamentos próximos; cura nos relacionamentos; relacionamentos renovados.",
      "Senhorio de Jesus; renúncias necessárias no seguimento de Cristo; o amor de Deus; sentido do sofrimento; dimensões do amor humano; perdão.",
      "Necessidades e carências; emoção; motivação; condicionantes de vida; o poder das palavras; autoimagem e autoestima.",
      "Quem é o homem; vocação à união com Deus; homem novo; iluminando a mente; vida fraterna; caridade."
    ],
    resposta: 1,
    explicacao: "O Encontro com Deus conduz o participante a reconhecer o Senhorio de Jesus, renunciar ao que impede segui-lo, acolher o amor de Deus, compreender o sofrimento, viver o amor humano e perdoar.",
    referencia: "Encontro com Deus — roteiro das seis palestras"
  },

  {
    id: "re-26", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Quais são as seis palestras do Encontro comigo mesmo?",
    opcoes: [
      "Senhorio de Jesus; renúncias necessárias; o amor de Deus; sentido do sofrimento; dimensões do amor humano; perdão.",
      "Acolhimento cristão; frustração e conflito; linguagem dos sentimentos; relacionamentos próximos; cura nos relacionamentos; relacionamentos renovados.",
      "Quem é o homem; vocação à união com Deus; homem novo; iluminando a mente; ética e moral; caridade.",
      "Necessidades e carências; emoção; motivação; condicionantes de vida; o poder das palavras; autoimagem e autoestima."
    ],
    resposta: 3,
    explicacao: "O Encontro comigo mesmo percorre necessidades e carências, emoção, motivação, condicionantes de vida, o poder das palavras e autoimagem e autoestima.",
    referencia: "Encontro comigo mesmo — roteiro das seis palestras"
  },

  {
    id: "re-27", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Segundo o Encontro comigo mesmo, o que é emoção?",
    opcoes: [
      "Um pecado que deve ser sempre reprimido e negado.",
      "Uma decisão puramente racional, sem reação do corpo.",
      "Uma reação psíquica e fisiológica a um estímulo, com componente somático e preparação para lutar ou fugir.",
      "Um estado permanente de tristeza ou alegria sem causa."
    ],
    resposta: 2,
    explicacao: "A emoção é uma reação psíquica e fisiológica a um estímulo (componente somático como adrenalina, batimentos e respiração). Em si não é pecado; precisa ser reconhecida, acolhida e conduzida pela razão e pela graça.",
    referencia: "Encontro comigo mesmo — Emoção"
  },

  {
    id: "re-28", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "O que é motivação, conforme o Encontro comigo mesmo?",
    opcoes: [
      "A ausência de qualquer motivo para agir.",
      "A causa de determinado tipo de conduta; não existe comportamento sem motivo.",
      "Apenas um impulso inconsciente que não pode ser conhecido.",
      "Um sentimento passageiro sem relação com o comportamento."
    ],
    resposta: 1,
    explicacao: "Motivação é a causa de determinado tipo de conduta: não existe comportamento sem motivo. Existem motivações conscientes e inconscientes, saudáveis e doentias, e a qualidade dos motivos importa muito.",
    referencia: "Encontro comigo mesmo — Motivação"
  },

  {
    id: "re-29", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "Segundo o Encontro comigo mesmo, qual é o motivo mais elevado e transformador?",
    opcoes: [
      "O amor.",
      "O medo do castigo.",
      "A busca de reconhecimento e aplausos.",
      "O desejo de poder sobre os outros."
    ],
    resposta: 0,
    explicacao: "A qualidade dos motivos importa: o amor é o motivo mais elevado e transformador, capaz de dar novo sentido ao comportamento humano.",
    referencia: "Encontro comigo mesmo — Motivação"
  },

  {
    id: "re-30", modulo: "retiros", tema: "Encontro comigo mesmo", essencial: false,
    pergunta: "O que significa a expressão “viver no tribunal de si mesmo”, usada no Encontro comigo mesmo?",
    opcoes: [
      "Viver em paz com a própria consciência, sem culpa.",
      "Julgar os outros com severidade o tempo todo.",
      "Buscar a justiça dos tribunais humanos como meta de vida.",
      "Condenar-se e punir-se constantemente, esquecendo que Deus nos criou à sua imagem e não produz lixo."
    ],
    resposta: 3,
    explicacao: "Muitas pessoas vivem “no tribunal de si mesmas”, condenando-se e punindo-se. A verdadeira autoestima cristã nasce de saber-se amado por Deus e criado à sua imagem.",
    referencia: "Encontro comigo mesmo — Autoimagem e autoestima"
  },

  {
    id: "re-31", modulo: "retiros", tema: "Autoimagem e autoestima", essencial: false,
    pergunta: "Qual é a diferença entre autoimagem e autoestima no Encontro comigo mesmo?",
    opcoes: [
      "A autoimagem é o conceito que a pessoa faz de si mesma; a autoestima está ligada ao valor que ela se atribui e à avaliação que faz de si.",
      "A autoimagem é o valor que os outros nos dão; a autoestima é a imagem que os outros fazem de nós.",
      "Autoimagem e autoestima são sinônimos e não se influenciam mutuamente.",
      "A autoimagem depende apenas do corpo; a autoestima depende apenas do dinheiro."
    ],
    resposta: 0,
    explicacao: "A autoimagem é o conceito que a pessoa faz de si mesma, formado ao longo da vida; a autoestima se liga ao valor que a pessoa se atribui e nasce em boa parte da autoimagem.",
    referencia: "Encontro comigo mesmo — Autoimagem e autoestima"
  },

  {
    id: "re-32", modulo: "retiros", tema: "Visão geral dos encontros", essencial: true,
    pergunta: "Qual era o objetivo dos três encontros clássicos de Formação Humana?",
    opcoes: [
      "Preparar os participantes para cargos de liderança na sociedade.",
      "Restaurar o ser humano em sua relação com Deus, consigo mesmo e com os irmãos.",
      "Substituir a vida sacramental por técnicas de autoconhecimento.",
      "Ensinar apenas conteúdo doutrinal, sem cuidar das emoções e relações."
    ],
    resposta: 1,
    explicacao: "Os três retiros — Encontro com Deus, Encontro comigo mesmo e Encontro com os outros — buscam restaurar o ser humano em sua relação com Deus, consigo mesmo e com os irmãos.",
    referencia: "Encontros de Formação Humana — objetivo dos três retiros"
  },

  /* ------------------- Ampliação: Jesus, Senhor e Mestre (MB2) ------------------- */

  {
    id: "je-25", modulo: "jesus", tema: "Senhorio de Jesus", essencial: true,
    pergunta: "Como o Módulo Básico 2 professa a identidade de Jesus Cristo?",
    opcoes: [
      "Um profeta enviado por Deus, adotado como Filho na ressurreição e inferior ao Pai em natureza.",
      "Uma criatura excelsa, gerada pelo Pai antes de todos os séculos, mas não igual a Ele em divindade.",
      "Verdadeiro Deus e verdadeiro homem, gerado pelo Pai e não criado, participando da mesma natureza divina do Pai.",
      "Um homem justo elevado à dignidade divina por seus méritos, sem existência eterna junto ao Pai."
    ],
    resposta: 2,
    explicacao: "Jesus é confessado verdadeiro Deus e verdadeiro homem; o Concílio de Niceia (325) o proclama gerado, não criado, consubstancial ao Pai. Crer n'Ele implica reconhecer sua divindade (Jo 12,46).",
    referencia: "MB2 — Natureza de Jesus"
  },

  {
    id: "je-26", modulo: "jesus", tema: "Ressurreição e Julgamento", essencial: false,
    pergunta: "O que o Módulo Básico 2 professa sobre Jesus como juiz dos vivos e dos mortos?",
    opcoes: [
      "Que Jesus julgará apenas os que não foram batizados, enquanto os cristãos não passam por julgamento.",
      "Que o Pai entregou todo julgamento ao Filho, que é o Senhor da vida eterna (Jo 5,22).",
      "Que o julgamento pertence exclusivamente aos apóstolos e à hierarquia da Igreja.",
      "Que Jesus não julgará ninguém, pois o juízo é apenas uma metáfora literária."
    ],
    resposta: 1,
    explicacao: "A fé cristã professa que Cristo morreu e reviveu para ser o Senhor dos vivos e dos mortos; o Pai entregou todo julgamento ao Filho (Jo 5,22).",
    referencia: "MB2 — Jesus, juiz dos vivos e dos mortos"
  },

  {
    id: "je-27", modulo: "jesus", tema: "Senhorio de Jesus", essencial: false,
    pergunta: "O que o Módulo Básico 2 ensina sobre a relação de Jesus com a criação?",
    opcoes: [
      "Jesus iniciou a criação apenas depois da encarnação, ao instituir a Igreja.",
      "A criação é obra exclusiva do Pai, sem qualquer participação do Filho.",
      "O Filho apenas organizou uma matéria pré-existente que não dependia d'Ele.",
      "O Verbo eterno participou da criação de todas as coisas: nele tudo foi criado (Jo 1,1-3; Cl 1,16)."
    ],
    resposta: 3,
    explicacao: "O prólogo de João e a carta aos Colossenses afirmam que tudo foi feito por meio do Verbo, que estava junto de Deus. A criação é obra da Trindade, e o Filho nela coopera.",
    referencia: "MB2 — Participação na criação"
  },

  {
    id: "je-28", modulo: "jesus", tema: "Encarnação", essencial: true,
    pergunta: "Segundo o Módulo Básico 2, por que o Verbo se fez carne?",
    opcoes: [
      "Somente para manifestar seu poder e receber a adoração dos homens na terra.",
      "Para salvar-nos e reconciliar-nos com Deus, revelar o amor do Pai, ser modelo de santidade e tornar-nos participantes da natureza divina.",
      "Para substituir a Antiga Aliança por um conjunto de normas apenas exteriores.",
      "Para provar que a carne humana é má e que a salvação se dá apenas no plano espiritual."
    ],
    resposta: 1,
    explicacao: "A encarnação tem como fins a salvação e a reconciliação com Deus, a revelação do amor divino, o exemplo de santidade e a participação na natureza divina.",
    referencia: "MB2 — Encarnação"
  },

  {
    id: "je-29", modulo: "jesus", tema: "Ressurreição e Ascensão", essencial: false,
    pergunta: "Qual afirmação está de acordo com o que o módulo ensina sobre a ressurreição e a ascensão de Jesus?",
    opcoes: [
      "Cristo morreu e reviveu para ser Senhor dos mortos e dos vivos; subiu ao Pai e abriu ao homem o acesso à morada de Deus, que por forças naturais não se alcança.",
      "Após ressuscitar, Jesus permaneceu apenas espiritualmente presente, sem ascender corporalmente ao Pai.",
      "A ascensão ocorreu no mesmo dia da ressurreição, como simples volta à vida anterior.",
      "A subida ao céu foi conquistada pelo esforço humano, que assim abriu por si mesmo a casa do Pai."
    ],
    resposta: 0,
    explicacao: "Rm 14,9 confessa Cristo morto e ressuscitado como Senhor dos vivos e dos mortos; após quarenta dias ele subiu ao Pai, abrindo o caminho que somente Ele podia abrir (CIC 661).",
    referencia: "MB2 — Ressurreição e Ascensão"
  },

  {
    id: "je-30", modulo: "jesus", tema: "Redenção", essencial: false,
    pergunta: "Segundo o material, qual é o fundamento da redenção que Jesus nos traz?",
    opcoes: [
      "O cumprimento rigoroso das tradições dos anciãos, que garante o perdão pelos próprios méritos.",
      "A intercessão dos profetas antigos, que é suficiente para apagar o pecado do mundo.",
      "O sangue de Jesus: n'Ele temos a redenção, e nenhum outro nome nos foi dado pelo qual devamos ser salvos (At 4,12).",
      "O esforço pessoal de cada um para se manter distante do mal, sem necessidade de um salvador."
    ],
    resposta: 2,
    explicacao: "A redenção vem pelo sangue de Jesus; a Escritura afirma que só em seu nome há salvação. Ele é também Senhor da Igreja e permanece nela (CIC 669).",
    referencia: "MB2 — Jesus Redentor"
  },

  {
    id: "je-31", modulo: "jesus", tema: "Paixão de Jesus", essencial: true,
    pergunta: "Como São Paulo descreve, em Fl 2,6-11, a atitude de Jesus na Paixão?",
    opcoes: [
      "Sendo de condição divina, não se prevaleceu da igualdade com Deus, mas se esvaziou assumindo a condição de servo e foi obediente até a morte de cruz.",
      "Manteve-se distante do sofrimento humano para preservar sua dignidade divina.",
      "Buscou a honra e o reconhecimento dos homens como prova de sua missão.",
      "Abandonou temporariamente sua humanidade para não sentir dor."
    ],
    resposta: 0,
    explicacao: "O hino de Fl 2,6-11 apresenta o abaixamento de Cristo: sendo de condição divina, assumiu a condição de servo e obedeceu até a morte de cruz; por isso Deus o exaltou e lhe deu o nome acima de todo nome.",
    referencia: "MB2 — A Paixão de Jesus"
  },

  {
    id: "je-32", modulo: "jesus", tema: "Pecado e Perdão", essencial: true,
    pergunta: "Qual atitude o Módulo Básico 2 propõe diante da concupiscência, isto é, da propensão ao pecado?",
    opcoes: [
      "Ceder a ela, pois seria impossível resistir e a graça não ajuda nesse combate.",
      "Não consentir nela e resistir corajosamente pela graça de Cristo, pois quem combate segundo as regras será coroado (2Tm 2,5).",
      "Ignorar a existência do pecado, já que o cristão não pode mais pecar.",
      "Confiar apenas nas próprias forças, sem necessidade da graça de Deus."
    ],
    resposta: 1,
    explicacao: "A concupiscência continua presente como combate, mas não faz mal aos que não consentem nela e resistem pela graça de Cristo; a Penitência nos restitui à graça e à amizade com Deus (CIC 1468).",
    referencia: "MB2 — Resistir ao pecado"
  },

  {
    id: "je-33", modulo: "jesus", tema: "Ação do Espírito Santo", essencial: false,
    pergunta: "Como o Espírito Santo restaura e edifica o cristão para a vida nova em Cristo?",
    opcoes: [
      "Cura as feridas do pecado, renova pela transformação espiritual da mente e ilumina e fortalece para viver na bondade, justiça e verdade (CIC 1695).",
      "Age somente no momento do Batismo, deixando depois o fiel entregue às próprias forças.",
      "Substitui a cooperação humana, levando a pessoa a permanecer passiva e dispensada da conversão.",
      "Concede apenas dons extraordinários, sem qualquer efeito sobre a santidade ou as virtudes cotidianas."
    ],
    resposta: 0,
    explicacao: "O Espírito enviado por Cristo restaura, capacita para a missão e faz participar da paixão de Jesus (CIC 739); a alegria é marca visível de quem está cheio d'Ele (Gl 5,22).",
    referencia: "MB2 — Ação restauradora do Espírito"
  },

  {
    id: "je-34", modulo: "jesus", tema: "Vida no Espírito", essencial: false,
    pergunta: "O que o módulo ensina sobre a relação entre o agir do homem e o auxílio do Espírito Santo na vida cristã?",
    opcoes: [
      "O esforço humano é dispensável, pois basta esperar passivamente que Deus faça tudo.",
      "O Espírito Santo só ajuda em momentos extraordinários, cabendo ao cristão cumprir sozinho o restante da caminhada.",
      "Há um movimento recíproco de harmonia entre o esforço do homem e a graça do Espírito — entre a “embriaguez do Espírito” e a sobriedade —, e conhecer a doutrina não basta: é preciso praticá-la (Jo 13,17).",
      "A vida no Espírito consiste apenas em compreender corretamente os ensinamentos, sem necessidade de obediência prática."
    ],
    resposta: 2,
    explicacao: "A vida no Espírito cresce na cooperação entre a ação humana — oração diária, atenção à consciência, renúncia aos desejos da carne, pedido da efusão e sacramentos — e o auxílio de Deus; conhecer exige praticar.",
    referencia: "MB2 — Vida no Espírito"
  },

  /* ------------------- Ampliação: Vida de Oração (MB4) ------------------- */

  {
    id: "or-27", modulo: "oracao", tema: "Oração como dom e comunhão", essencial: true,
    pergunta: "O que significa dizer que a oração é um dom gratuito de Deus?",
    opcoes: [
      "Que a oração é um encontro entre a sede de Deus e a nossa: Deus toma a iniciativa de vir ao nosso encontro (Jo 4,10), e nós respondemos.",
      "Que a oração depende apenas do nosso esforço e de uma técnica para convencer Deus.",
      "Que Deus só atende às orações de quem merece.",
      "Que a oração é um sentimento passageiro sem relação com a vida."
    ],
    resposta: 0,
    explicacao: "A oração é dom gratuito: Deus toma a iniciativa de vir ao nosso encontro, como Jesus mostrou à samaritana (Jo 4,10). Por isso a oração é um encontro entre a sede de Deus e a nossa e um hábito de comunhão que cultiva a amizade com Ele.",
    referencia: "MB4 — Oração como dom e comunhão"
  },

  {
    id: "or-28", modulo: "oracao", tema: "Oração de cura", essencial: true,
    pergunta: "Segundo o módulo, qual é a chave da oração de cura e o que ela requer de quem ora?",
    opcoes: [
      "O perdão: Deus quer a saúde do corpo, da mente e do espírito e, para rezar por alguém, é preciso primeiro perdoar a todos, buscando o perdão de Deus na Confissão.",
      "O uso de fórmulas fixas e repetidas, de comprovada eficácia, que garantem o resultado independentemente da disposição do orante.",
      "O diagnóstico preciso da doença por meios médicos, que o orante deve comunicar na oração a Deus.",
      "A cobrança de uma vida sem pecado como condição para que Deus atenda, sem necessidade de perdão nem de reconciliação."
    ],
    resposta: 0,
    explicacao: "O módulo afirma que Deus quer todos curados e que o perdão é chave da cura, pois atinge a raiz de muitas enfermidades; a Confissão obtém o perdão divino, e quem intercede precisa perdoar a todos.",
    referencia: "MB4 — Oração de cura"
  },

  {
    id: "or-29", modulo: "oracao", tema: "Caminho da oração", essencial: false,
    pergunta: "O que o módulo apresenta como o caminho mais simples da oração contínua dirigida a Jesus?",
    opcoes: [
      "A repetição de longos discursos preparados com antecedência e palavras eruditas.",
      "A espera passiva de uma emoção extraordinária antes de começar a rezar.",
      "A oração apenas nos momentos de crise, quando não há outra saída.",
      "A invocação do santo nome de Jesus, diante do qual todo joelho se dobra no céu, na terra e sob a terra (Fl 2,10)."
    ],
    resposta: 3,
    explicacao: "A invocação do nome de Jesus é simples e pode manter o coração em oração ao longo do dia; o módulo recorda ainda que é Jesus quem nos ensina a orar.",
    referencia: "MB4 — Oração ao Filho"
  },

  {
    id: "or-30", modulo: "oracao", tema: "Formas diferentes de orar", essencial: false,
    pergunta: "Por que a oração vocal é valorizada na vida cristã, segundo o módulo?",
    opcoes: [
      "Porque somente com palavras audíveis Deus escuta o orante, desprezando o silêncio do coração.",
      "Porque o ser humano é corpo e espírito e precisa expressar exteriormente seus sentimentos; a oração com palavras corresponde também a uma exigência humana (CIC 2702).",
      "Porque a oração vocal substitui a oração mental e dispensa qualquer atenção interior.",
      "Porque ela é a única forma de oração agradável a Deus, sendo as demais meras invenções humanas."
    ],
    resposta: 1,
    explicacao: "A oração vocal responde à exigência humana de exteriorizar o que se vive interiormente, pois somos corpo e espírito; não exclui, antes se une à oração mental.",
    referencia: "MB4 — Oração vocal"
  },

  {
    id: "or-31", modulo: "oracao", tema: "Formas diferentes de orar", essencial: false,
    pergunta: "Qual afirmação distingue corretamente a meditação da contemplação no módulo?",
    opcoes: [
      "A meditação é oração exclusivamente do coração, enquanto a contemplação usa apenas o raciocínio lógico.",
      "A contemplação depende de boas condições de saúde, tempo livre e estabilidade afetiva para acontecer.",
      "A meditação envolve pensamento, imaginação, sentimentos e emoções, exigindo cuidado com distração e divagação; a contemplação é oração mais do coração que da mente, para a qual se reserva um tempo, independente das condições de saúde, trabalho ou afetividade.",
      "Meditação e contemplação são nomes da mesma oração vocal, que se realiza apenas com palavras."
    ],
    resposta: 2,
    explicacao: "A oração mental inclui meditação e contemplação; a primeira mobiliza faculdades mentais e afetivas, a segunda é simplicidade de coração e não se faz por sobra de tempo, mas quando se reserva tempo para Deus.",
    referencia: "MB4 — Meditação e contemplação"
  },

  {
    id: "or-32", modulo: "oracao", tema: "Vida de oração", essencial: false,
    pergunta: "Além da distração e da aridez, quais causas de dificuldade na oração são apontadas pelo módulo?",
    opcoes: [
      "Pecado, falta de perdão, necessidade de reconciliação, incredulidade, apegos desordenados e incoerência.",
      "Excesso de estudo da Bíblia e de participação nos sacramentos.",
      "Oração em línguas e silêncio prolongado na oração.",
      "Apenas cansaço físico e falta de tempo."
    ],
    resposta: 0,
    explicacao: "O módulo aponta entre as dificuldades e suas causas o pecado, a falta de perdão, a necessidade de reconciliação, a incredulidade, as distrações, os apegos desordenados, a aridez e a incoerência; por isso a oração pede humildade, perseverança e conversão.",
    referencia: "MB4 — Dificuldades na oração"
  },

  {
    id: "or-33", modulo: "oracao", tema: "Práticas espirituais", essencial: true,
    pergunta: "Quais são os momentos da Lectio Divina apresentados no módulo?",
    opcoes: [
      "Canto, dança, pregação, intercessão e testemunho.",
      "Leitura, estudo acadêmico, debate, conclusão e publicação.",
      "Exame de consciência, confissão, penitência, comunhão e missão.",
      "Leitura, meditação, oração e contemplação, acrescidas da ação que as complementa."
    ],
    resposta: 3,
    explicacao: "A Lectio Divina é a leitura orante da Bíblia: parte da leitura, passa pela meditação, pela oração e pela contemplação, desembocando na ação, isto é, na vida transformada pela Palavra.",
    referencia: "MB4 — Lectio Divina"
  },

  {
    id: "or-34", modulo: "oracao", tema: "Práticas espirituais", essencial: false,
    pergunta: "Por que o jejum é apresentado como necessário ao apostolado e quais frutos traz?",
    opcoes: [
      "Porque torna a pessoa superior aos demais e garante a resposta automática de Deus aos pedidos.",
      "Porque aprofunda a intimidade com Deus e potencializa a oração, ajudando no domínio dos vícios, no auxílio para alcançar as virtudes, na disciplina das emoções e na abertura à inspiração do Espírito.",
      "Porque substitui os sacramentos e a caridade, consistindo apenas na abstenção de alimentos.",
      "Porque é uma regra puramente dietética, sem relação com a vida espiritual ou moral."
    ],
    resposta: 1,
    explicacao: "O jejum é necessário para o apostolado porque aumenta a intimidade com Deus e potencializa a oração; seus benefícios alcançam as áreas física, psicológica, moral e a vida de fé, sendo arma contra as tentações.",
    referencia: "MB4 — Jejum"
  },

  {
    id: "or-35", modulo: "oracao", tema: "Rosário", essencial: false,
    pergunta: "Qual conjunto corresponde aos Mistérios Luminosos do Rosário?",
    opcoes: [
      "Anunciação, Visitação, Nascimento, Apresentação no Templo e Perda e Encontro no Templo.",
      "Agonia no Horto, Flagelação, Coroação de Espinhos, Jesus carrega a Cruz, Crucificação e Morte.",
      "Batismo no Jordão, Bodas de Caná, Anúncio do Reino, Transfiguração e Instituição da Eucaristia.",
      "Ressurreição, Ascensão, Pentecostes, Assunção de Nossa Senhora e Coroação de Nossa Senhora."
    ],
    resposta: 2,
    explicacao: "Os Mistérios Luminosos contemplam a vida pública de Jesus: Batismo no Jordão, Bodas de Caná, anúncio do Reino, Transfiguração e instituição da Eucaristia.",
    referencia: "MB4 — Mistérios do Rosário"
  },

  {
    id: "or-36", modulo: "oracao", tema: "Rosário", essencial: false,
    pergunta: "Qual afirmação sobre o Rosário está de acordo com o módulo?",
    opcoes: [
      "É uma oração exclusivamente mariana, sem relação com a vida de Cristo.",
      "Ainda que tenha fisionomia mariana, no seu âmago é oração cristológica e quase um compêndio de toda a mensagem evangélica (RVM 1).",
      "Substitui a participação na Eucaristia e nos sacramentos.",
      "É apenas uma técnica de relaxamento sem conteúdo bíblico."
    ],
    resposta: 1,
    explicacao: "O Rosário, embora mariano em sua fisionomia, é oração cristológica: percorre os mistérios da vida de Cristo e concentra a profundidade da mensagem evangélica (Rosarium Virginis Mariae, 1).",
    referencia: "MB4 — Rosário"
  },

  /* ------------------- Ampliação: Carismas (MB5) ------------------- */

  {
    id: "ca-33", modulo: "carismas", tema: "Carismas: conceito", essencial: false,
    pergunta: "Como os carismas são distribuídos entre os fiéis, segundo o módulo?",
    opcoes: [
      "São distribuídos pelo Espírito Santo a cada um conforme a sua livre vontade (1 Cor 12,11), como graças gratuitas e não como recompensa por méritos pessoais.",
      "São conquistados pelo estudo, pela cultura e pelo esforço pessoal de cada cristão.",
      "São privilégios restritos à hierarquia da Igreja e destinados apenas ao culto público.",
      "São dados em troca de méritos e do fervor de quem os recebe."
    ],
    resposta: 0,
    explicacao: "Os carismas são graças do Espírito Santo que Ele distribui a cada um como quer (1 Cor 12,11), para utilidade e edificação da Igreja, e não recompensas por méritos pessoais (cf. CIC 799-801).",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-34", modulo: "carismas", tema: "Dons infusos e efusos", essencial: true,
    pergunta: "Como os dons infusos e os dons efusos são recebidos e se manifestam na vida cristã?",
    opcoes: [
      "Os infusos só aparecem em ocasiões extraordinárias; os efusos permanecem sempre ativos na alma.",
      "Os infusos são recebidos apenas na Confirmação; os efusos, somente no sacramento da Ordem.",
      "Os infusos são conquistados pelo esforço humano; os efusos, herdados pela família.",
      "Os infusos são recebidos na iniciação cristã — Batismo e Crisma — e permanecem em ato constante na alma; os efusos manifestam-se pela ação livre do Espírito, para a edificação da comunidade."
    ],
    resposta: 3,
    explicacao: "Os sete dons infusos são recebidos na iniciação cristã e confirmados na Crisma; os carismas efusos são manifestações gratuitas e livres do Espírito Santo voltadas ao serviço e à edificação da comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (Dons infusos e efusos)"
  },

  {
    id: "ca-35", modulo: "carismas", tema: "Sete dons do Espírito Santo", essencial: false,
    pergunta: "Qual dom infuso desperta em nós uma afeição sobrenatural para com Deus e é também chamado dom da oração ou espiritualidade cristã?",
    opcoes: [
      "Conselho.",
      "Ciência.",
      "Piedade.",
      "Fortaleza."
    ],
    resposta: 2,
    explicacao: "A piedade produz em nós uma afeição para com Deus, adorando-O com amor sobrenatural, e uma terna afeição para com as pessoas e as coisas divinas; por isso é também chamada dom da oração ou espiritualidade cristã.",
    referencia: "MB5 — Carismas, Dons do Espírito (Sete dons do Espírito Santo)"
  },

  {
    id: "ca-36", modulo: "carismas", tema: "Sete dons do Espírito Santo", essencial: false,
    pergunta: "Qual dom infuso é descrito como a luz que o Espírito dá para distinguir o certo do errado e orientar sabiamente a própria vida e a de quem pede conselho?",
    opcoes: [
      "Conselho.",
      "Fortaleza.",
      "Entendimento.",
      "Temor de Deus."
    ],
    resposta: 0,
    explicacao: "O dom do conselho ilumina as decisões práticas, ajudando a discernir o verdadeiro do falso e a saber o que convém dizer e fazer nas diversas circunstâncias.",
    referencia: "MB5 — Carismas, Dons do Espírito (Sete dons do Espírito Santo)"
  },

  {
    id: "ca-37", modulo: "carismas", tema: "Dons efusos", essencial: true,
    pergunta: "Como se distribuem os dons efusos nos três grupos apresentados no módulo?",
    opcoes: [
      "Inspiração: fé, cura e milagres; Revelação: línguas, profecia e interpretação; Poder: ciência, sabedoria e discernimento.",
      "Inspiração (elocução): línguas, profecia e interpretação; Revelação: ciência, sabedoria e discernimento dos espíritos; Poder: fé, cura e milagres.",
      "Inspiração: ciência, fé e profecia; Revelação: cura, línguas e sabedoria; Poder: interpretação, discernimento e milagres.",
      "Inspiração: sabedoria, milagres e línguas; Revelação: profecia, cura e ciência; Poder: fé, interpretação e discernimento."
    ],
    resposta: 1,
    explicacao: "Os carismas de inspiração ou elocução dizem respeito à palavra (línguas, profecia, interpretação); os de revelação comunicam luz de Deus (ciência, sabedoria, discernimento); os de poder manifestam sua ação transformadora (fé, cura, milagres).",
    referencia: "MB5 — Carismas, Dons do Espírito (Dons efusos)"
  },

  {
    id: "ca-38", modulo: "carismas", tema: "Profecia", essencial: false,
    pergunta: "Alguns sinais físicos podem acompanhar a palavra de profecia, como calor, formigamento ou batimentos acelerados. O que o módulo ensina sobre eles?",
    opcoes: [
      "São provas infalíveis de que a profecia vem de Deus.",
      "Devem ser buscados com insistência antes de qualquer palavra profética.",
      "Nenhum deles, por si só, prova a autenticidade da profecia; não se deve esperar apenas por sensações físicas para pronunciar uma palavra.",
      "Indicam que toda profecia deve ser rejeitada como pura emoção."
    ],
    resposta: 2,
    explicacao: "A unção da profecia costuma vir de modo insistente, mas nenhuma sensação física prova por si mesma a autenticidade da profecia; é preciso discernimento, docilidade ao Espírito e atenção à Palavra de Deus.",
    referencia: "MB5 — Carismas, Dons do Espírito (Profecia)"
  },

  {
    id: "ca-39", modulo: "carismas", tema: "Dom das línguas", essencial: true,
    pergunta: "Qual é a diferença entre glossolalia e xenoglossia?",
    opcoes: [
      "A glossolalia é a fala em uma língua estrangeira real nunca aprendida; a xenoglossia é o louvor sem palavras humanas.",
      "A glossolalia é a oração em línguas por meio de palavras ou sons que não pertencem a um idioma conhecido; a xenoglossia é falar, pelo poder do Espírito, uma língua real que a pessoa nunca aprendeu.",
      "Ambas são sinônimos exatos e sempre produzem a mesma edificação pública na assembleia.",
      "A glossolalia é um fenômeno estudado pela psicologia que dispensa a ação do Espírito; a xenoglossia é fruto de aprendizado escolar."
    ],
    resposta: 1,
    explicacao: "A glossolalia edifica espiritualmente quem ora, embora não seja compreendida racionalmente; a xenoglossia é mais rara e tem finalidade missionária, como quando os apóstolos foram entendidos por pessoas de diversas nações em Pentecostes (At 2,6-8).",
    referencia: "MB5 — Carismas, Dons do Espírito (Dom das línguas)"
  },

  {
    id: "ca-40", modulo: "carismas", tema: "Dom de profecia", essencial: false,
    pergunta: "Quantos e quais tipos de mensagens proféticas são mencionados, além da profecia verdadeira?",
    opcoes: [
      "Quatro tipos: não profecia (origem humana e emocional), falsa profecia (influência do mal), profecias longas/confusas/repetitivas e profecias influenciadas por devoções pessoais.",
      "Apenas dois: profecias bíblicas e profecias modernas.",
      "Somente a falsa profecia, influenciada pelo demônio, e as demais são sempre autênticas.",
      "Três tipos: profecias cantadas, profecias escritas e profecias silenciosas."
    ],
    resposta: 0,
    explicacao: "O módulo alerta que nem toda manifestação é profecia verdadeira: há mensagens nascidas do sentimento humano, influências demoníacas, acréscimos repetitivos e motivações devocionais pessoais; por isso é necessário discernir.",
    referencia: "MB5 — Carismas, Dons do Espírito (Tipos de profecia)"
  },

  {
    id: "ca-41", modulo: "carismas", tema: "Fé carismática", essencial: false,
    pergunta: "Além da fé teologal e da fé carismática, qual é a terceira forma de fé apresentada no módulo?",
    opcoes: [
      "A fé natural, que depende apenas da razão humana.",
      "A fé virtude ou fruto do Espírito, que confia na providência de Deus no dia a dia.",
      "A fé mágica, que tenta obrigar Deus a realizar o que pedimos.",
      "A fé política, que busca apenas transformar a sociedade."
    ],
    resposta: 1,
    explicacao: "O módulo distingue três formas de fé: a teologal ou doutrinal (acredita nas verdades reveladas), a fé virtude ou fruto do Espírito (confia na providência) e a carismática ou expectante (certeza íntima de que Deus age aqui e agora).",
    referencia: "MB5 — Carismas, Dons do Espírito (Cura, fé e milagres)"
  },

  {
    id: "ca-42", modulo: "carismas", tema: "Discernimento dos espíritos", essencial: false,
    pergunta: "Por que o discernimento dos espíritos é chamado de “Pai dos Dons”?",
    opcoes: [
      "Porque é o único carisma que produz frutos de santidade e os demais são dispensáveis.",
      "Porque se identifica com o bom senso natural e dispensa a luz da Escritura e da doutrina da Igreja.",
      "Porque permite julgar rapidamente as pessoas e condenar suas intenções ocultas.",
      "Porque guarda e protege os outros dons, ajudando a distinguir o que vem de Deus do que é humano ou maligno, e aumenta a margem de acerto no serviço."
    ],
    resposta: 3,
    explicacao: "O discernimento dos espíritos é precioso para quem exerce um ministério: protege os outros carismas, ajuda a descobrir a vontade de Deus manifesta por meio deles e ilumina o que é de Deus, da natureza humana ou do maligno.",
    referencia: "MB5 — Carismas, Dons do Espírito (Discernimento dos espíritos)"
  },

  {
    id: "ca-43", modulo: "carismas", tema: "Palavra de ciência", essencial: false,
    pergunta: "Em quais contextos a palavra de ciência pode se manifestar e qual é a sua finalidade primeira?",
    opcoes: [
      "Apenas durante a homilia dominical, para explicar as leituras bíblicas.",
      "Somente em estudos teológicos, para decidir questões doutrinais.",
      "Na oração pessoal, na imposição de mãos e na reunião de oração; sua finalidade primeira é a cura de lembranças dolorosas.",
      "Somente em profecias públicas, para prever acontecimentos futuros com exatidão matemática."
    ],
    resposta: 2,
    explicacao: "A palavra de ciência é uma revelação particular e momentânea — uma espécie de diagnóstico de Deus — que pode manifestar-se na oração pessoal, na imposição de mãos e na reunião de oração, tendo por finalidade primeira a cura de lembranças dolorosas.",
    referencia: "MB5 — Carismas, Dons do Espírito (Palavra de ciência)"
  },

  {
    id: "ca-44", modulo: "carismas", tema: "Cura e oração de cura", essencial: true,
    pergunta: "Quais dimensões abrange o exercício do dom da cura, segundo o módulo?",
    opcoes: [
      "Corpo (cura física), alma (cura interior), mente (cura psíquica) e espírito (libertação).",
      "Apenas o corpo físico, pois a oração de cura não se ocupa das feridas emocionais ou espirituais.",
      "Somente a mente, com técnicas de aconselhamento psicológico, sem relação com a ação do Espírito.",
      "Apenas o espírito, uma vez que as doenças do corpo são sempre consequência direta do pecado pessoal."
    ],
    resposta: 0,
    explicacao: "A cura é a restauração do equilíbrio e da harmonia do plano de Deus para o ser humano integral; por isso a oração de cura pode abranger o corpo, a alma, a mente e o espírito. Cabe ao Senhor curar segundo a sua vontade (2 Cor 12,9).",
    referencia: "MB5 — Carismas, Dons do Espírito (Oração de cura)"
  },

  /* ------------------- Ampliação: Formação Humana 2 ------------------- */

  {
    id: "fh2-33", modulo: "fh2", tema: "Vida Fraterna", essencial: true,
    pergunta: "Na Vivência 1 de FH2, o Cardeal Suenens apresenta três dimensões que sustentam a vida fraterna. Quais são elas?",
    opcoes: [
      "Kerygma (anúncio), didaché (ensino) e profecia (carismas extraordinários).",
      "Oração (louvor), jejum (penitência) e esmola (partilha apenas material).",
      "Koinonia (comunhão), martyrion (testemunho) e diaconia (serviço aos irmãos, sobretudo aos mais necessitados).",
      "Ensino (doutrina), governo (autoridade) e santificação (sacramentos)."
    ],
    resposta: 2,
    explicacao: "A vida fraterna se apoia em três dimensões: a comunhão entre irmãos que confessam o mesmo Senhor, o testemunho de vida que pode chegar até o martírio e o serviço concreto aos necessitados.",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "fh2-34", modulo: "fh2", tema: "Correção Fraterna", essencial: false,
    pergunta: "Qual alternativa reúne corretamente o espírito, os princípios e os frutos da correção fraterna ensinada na Vivência 1?",
    opcoes: [
      "Repreensão pública para dar exemplo à comunidade, com severidade e sem necessidade de oração, cujo fruto é o temor.",
      "Caridade e humildade, correção em particular e na oração, buscando o bem do irmão; frutos de paz, conversão e crescimento na unidade.",
      "Silêncio diante das faltas para não ferir ninguém e, quando inevitável, correção em tom de brincadeira.",
      "Correção apenas quando a falta é contra mim, para que eu seja ressarcido e a verdade prevaleça sobre o perdão."
    ],
    resposta: 1,
    explicacao: "A correção fraterna nasce da caridade, ama o pecador e rejeita o pecado, e costuma ser feita em particular; se a falta foi contra mim, o primeiro passo é perdoar. Ela produz alegria, paz e misericórdia e fortalece a unidade.",
    referencia: "FH2 — Correção Fraterna"
  },

  {
    id: "fh2-35", modulo: "fh2", tema: "Afetividade", essencial: true,
    pergunta: "Na Vivência 2A, como se distinguem eros, philia e ágape?",
    opcoes: [
      "Eros é o amor de paixão e desejo dirigido a uma única pessoa; philia é a amizade que elege alguns por afinidade; ágape é o amor gratuito e universal, que se estende até aos inimigos.",
      "Eros é o amor gratuito para com todos; philia é o amor conjugal exclusivo; ágape é o amor de amizade restrito ao grupo.",
      "Eros, philia e ágape são apenas graus diferentes do mesmo sentimento romântico, sem distinção de finalidade.",
      "Eros é a amizade leal; philia é a paixão passageira; ágape é o apego afetivo que busca retribuição."
    ],
    resposta: 0,
    explicacao: "A tradição apresenta três rostos do amor: eros para um, philia para alguns e ágape para todos. O ágape é o amor gratuito que Jesus nos convida a viver e que assume e purifica os demais amores.",
    referencia: "FH2 — Afetividade"
  },

  {
    id: "fh2-36", modulo: "fh2", tema: "Afetividade", essencial: false,
    pergunta: "Qual afirmação sobre emoção, sentimento, temperamento e caráter está de acordo com a Vivência 2A?",
    opcoes: [
      "O temperamento é construído por hábitos e escolhas, enquanto o caráter é recebido como base biológica imutável.",
      "A emoção passa pelo pensamento e pode ser controlada, enquanto o sentimento é uma reação química involuntária.",
      "Sentimento e emoção são sinônimos perfeitos, e ambos dependem apenas da vontade pessoal.",
      "A emoção é uma reação involuntária do organismo; o sentimento é a interpretação que fazemos dela; o temperamento é recebido com base biológica, e o caráter se constrói por escolhas repetidas."
    ],
    resposta: 3,
    explicacao: "A emoção é química e escapa ao controle, mas o sentimento nasce quando nomeamos e interpretamos o que sentimos. O temperamento recebemos; o caráter construímos, por isso sempre é possível fazer diferente com a graça de Deus.",
    referencia: "FH2 — Afetividade"
  },

  {
    id: "fh2-37", modulo: "fh2", tema: "Afetividade", essencial: false,
    pergunta: "Como a Vivência 2A caracteriza a carência afetiva e qual é a resposta de uma comunidade madura diante dela?",
    opcoes: [
      "É a busca saudável de proximidade para cultivar amizades; a comunidade deve incentivar o apego aos líderes.",
      "É apenas falta de recursos materiais; a comunidade resolve o problema com ajuda financeira e distribuição de tarefas.",
      "É uma necessidade excessiva de proximidade e demonstrações de carinho, que pode gerar controle e dependência; a comunidade madura acolhe, partilha e ama sem possuir.",
      "É uma fraqueza espiritual que deve ser escondida na comunidade, para que ninguém seja motivo de escândalo."
    ],
    resposta: 2,
    explicacao: "A carência afetiva pode levar a cobranças, ciúmes e controle, e só Deus preenche o vazio do coração. A comunidade fraterna é o primeiro remédio quando ama com gratuidade, acolhe e partilha temores, alegrias e esperanças.",
    referencia: "FH2 — Afetividade"
  },

  {
    id: "fh2-38", modulo: "fh2", tema: "Sexualidade", essencial: true,
    pergunta: "Viktor Frankl descreve três atitudes progressivas perante a sexualidade. Qual é a sequência correta?",
    opcoes: [
      "Atitude do amor (instinto), atitude sexual (paixão) e atitude erótica (encontro espiritual).",
      "Atitude sexual (instinto e atração corporal), atitude erótica (enamoramento e paixão) e atitude do amor (encontro com a pessoa espiritual do amado).",
      "Atitude erótica (instinto), atitude sexual (paixão) e atitude do amor (amizade).",
      "Atitude espiritual (contemplação), atitude psíquica (sentimento) e atitude biológica (instinto)."
    ],
    resposta: 1,
    explicacao: "Para Frankl, a sexualidade amadurece do plano instintivo e corporal para o enamoramento e, por fim, para o amor, que se dirige à pessoa espiritual do outro, captada como única e insubstituível.",
    referencia: "FH2 — Sexualidade"
  },

  {
    id: "fh2-39", modulo: "fh2", tema: "Sexualidade", essencial: false,
    pergunta: "Segundo a Vivência 2B, o que ofende a castidade e qual é a atitude da Igreja diante das pessoas com atração homossexual?",
    opcoes: [
      "Ofendem a castidade, entre outros, a luxúria, a masturbação, a fornicação, a pornografia, a prostituição e o estupro; a Igreja pede acolher com respeito, compaixão e delicadeza, sem discriminação, e viver a castidade pelo autodomínio, a oração e a graça sacramental.",
      "Ofende a castidade apenas o estupro; os demais comportamentos são indiferentes, e a Igreja não tem orientação sobre a acolhida.",
      "Ofende a castidade qualquer manifestação de afeto, inclusive o abraço, e a Igreja recomenda o afastamento das pessoas.",
      "Ofende a castidade somente o que é feito por pessoas casadas; aos solteiros tudo é permitido, sem necessidade de acolhida."
    ],
    resposta: 0,
    explicacao: "A castidade integra a sexualidade e liberta para o dom de si; ofendem-na, entre outros, luxúria, masturbação, fornicação, pornografia, prostituição e estupro. A Igreja reconhece a dignidade de todas as pessoas e pede acolhida respeitosa, sem discriminação, para as pessoas com atração homossexual, vivendo a castidade com autodomínio, oração e graça sacramental.",
    referencia: "FH2 — Sexualidade"
  },

  {
    id: "fh2-40", modulo: "fh2", tema: "Teologia do Corpo", essencial: true,
    pergunta: "Segundo a Teologia do Corpo de São João Paulo II apresentada na Vivência 2B, qual afirmação é correta?",
    opcoes: [
      "O corpo é apenas um invólucro passageiro, sem relação com o mistério de Deus.",
      "O sentido esponsal do corpo diz respeito apenas aos casados, nada tendo a dizer aos celibatários e consagrados.",
      "A sexualidade humana é um mal a ser tolerado e corrigido pela graça.",
      "O corpo, criado à imagem de Deus, torna visível o invisível e tem sentido esponsal: o ser humano é feito para o dom de si, não para si mesmo."
    ],
    resposta: 3,
    explicacao: "Pela encarnação, o corpo entrou pela porta principal na teologia: é imagem de Deus e revela o mistério do amor. O sentido esponsal — dom de si — realiza-se em todos os estados de vida, tendo Cristo como modelo.",
    referencia: "FH2 — Teologia do Corpo"
  },

  {
    id: "fh2-41", modulo: "fh2", tema: "Ética e Liberdade", essencial: true,
    pergunta: "Qual é a diferença entre liberdade e livre-arbítrio apresentada na Vivência 3?",
    opcoes: [
      "Liberdade e livre-arbítrio são sinônimos: ambos significam fazer tudo o que se deseja, sem limites.",
      "O livre-arbítrio é a força que vem da graça, e a liberdade é a simples capacidade de escolher sem ajuda de Deus.",
      "O livre-arbítrio é a capacidade de escolher entre o bem e o mal; a liberdade é o domínio de si que permite doar-se ao bem, e o pecado a escraviza.",
      "A liberdade é a capacidade de escolher entre o bem e o mal; o livre-arbítrio é a autonomia plena para amar a Deus sem graça."
    ],
    resposta: 2,
    explicacao: "O livre-arbítrio é o poder de escolher; a liberdade é o domínio de si para o dom, que cresce na graça e na verdade. Ao pecar, o homem se torna escravo do pecado e precisa da lei como guia e da graça como força.",
    referencia: "FH2 — Ética e Liberdade"
  },

  {
    id: "fh2-42", modulo: "fh2", tema: "Ética e Moral", essencial: false,
    pergunta: "Segundo o Catecismo citado na Vivência 3, o que torna um ato moral bom?",
    opcoes: [
      "Apenas a intenção sincera da pessoa, independentemente do que faz ou das circunstâncias.",
      "Que sejam bons ao mesmo tempo o objeto do ato, a intenção e as circunstâncias.",
      "Apenas o resultado prático e a aprovação da sociedade diante da ação realizada.",
      "Que o ato seja legalmente permitido e bem visto pelas pessoas de bem."
    ],
    resposta: 1,
    explicacao: "Uma ação é boa quando objeto, intenção e circunstâncias são bons ao mesmo tempo; se um deles se corrompe, o ato fica corrompido. Por isso é preciso uma liberdade plena para realizar um ato que verdadeiramente louve a Deus.",
    referencia: "FH2 — Ética e Moral"
  },

  {
    id: "fh2-43", modulo: "fh2", tema: "Ética e Moral", essencial: false,
    pergunta: "Como a Vivência 3 caracteriza os dois tipos de hipócrita?",
    opcoes: [
      "O rigorista idolatra a lei e despreza a graça, julgando-se dono da verdade; o laxista cria a própria lei e procura justificar seus desvios.",
      "O rigorista vive sem limites e justifica seus desvios; o laxista é escrupuloso e vê pecado em tudo.",
      "O rigorista é humilde e acolhedor; o laxista é exigente e zeloso da doutrina.",
      "O rigorista nega a existência do pecado; o laxista só reconhece o pecado dos outros."
    ],
    resposta: 0,
    explicacao: "O hipócrita é o ator que passa a crer na própria encenação. O rigorista faz da lei um ídolo e não vê o cisco no próprio olho; o laxista escolhe na Escritura apenas o que lhe convém. O antídoto é o mandamento novo: amar como Jesus amou.",
    referencia: "FH2 — Ética e Moral"
  },

  {
    id: "fh2-44", modulo: "fh2", tema: "Atividade Humana no Mundo", essencial: false,
    pergunta: "Segundo a Vivência 4 e a Fratelli Tutti, qual afirmação sobre a política está correta?",
    opcoes: [
      "A política é assunto exclusivo dos que detêm poder, e o cristão deve limitar-se à vida privada e à oração.",
      "A caridade política se reduz à assistência individual a pessoas necessitadas, sem buscar transformações sociais.",
      "A política é uma sublime vocação e uma das formas mais preciosas da caridade, pois busca o bem comum; o leigo é chamado a participar da vida pública, não apenas a votar.",
      "Estado e Igreja devem confundir-se, de modo que a autoridade civil imponha a fé a todos os cidadãos."
    ],
    resposta: 2,
    explicacao: "O bem comum move a caridade política. O leigo é chamado a animar cristãmente as realidades temporais, cultivar o diálogo respeitoso e valorizar as instituições, respeitando a distinção entre o que é de César e o que é de Deus.",
    referencia: "FH2 — Atividade Humana no Mundo"
  },

  {
    id: "fh2-45", modulo: "fh2", tema: "Atividade Humana no Mundo", essencial: false,
    pergunta: "Qual afirmação sobre trabalho e educação está de acordo com a Vivência 4 e a Doutrina Social da Igreja?",
    opcoes: [
      "O homem existe para o trabalho, de modo que o lucro e a produtividade podem sobrepor-se à dignidade do trabalhador.",
      "A educação deve visar apenas a formação técnica para o mercado, deixando as virtudes para a vida privada.",
      "O salário justo é uma concessão do empregador, e o Estado não deve intervir nas relações de trabalho.",
      "O trabalho é para o homem, e não o homem para o trabalho, e exige salário justo; a educação, que começa na família, deve formar virtudes e conduzir a pessoa a sair de si para o bem comum."
    ],
    resposta: 3,
    explicacao: "A Doutrina Social, iniciada com a Rerum Novarum, ensina que o trabalho serve ao homem e à colaboração com a criação, em busca do bem comum. Educar (ex-ducere) é conduzir a pessoa a sair de si e desenvolver virtudes, não apenas técnica.",
    referencia: "FH2 — Atividade Humana no Mundo"
  },

  {
    id: "fh2-46", modulo: "fh2", tema: "Caridade na Vida Fraterna", essencial: false,
    pergunta: "Segundo a Vivência 5 e a Amoris Laetitia, como se entendem a caridade conjugal e a ternura?",
    opcoes: [
      "A caridade conjugal é apenas amizade sem paixão, e a ternura deve ser reservada aos momentos de romantismo.",
      "A caridade conjugal é o amor santificado pelo sacramento, que reúne a ternura da amizade e a paixão erótica, subsistindo mesmo quando a paixão enfraquece; a ternura busca o bem do outro sem possessividade.",
      "A caridade conjugal depende do sentimento do momento e se desfaz quando a paixão se esfria; a ternura é apenas uma técnica de relacionamento.",
      "A ternura é o desejo de possuir o outro para si, e a caridade conjugal se limita ao cumprimento de deveres exteriores."
    ],
    resposta: 1,
    explicacao: "A caridade conjugal é iluminada pela graça do matrimônio e reflete a aliança de Cristo com a humanidade. A ternura liberta-se da posse egoísta e procura o bem do outro, mesmo diante dos “calos” relacionais, sem deixar que o sol se ponha sobre o ressentimento.",
    referencia: "FH2 — Caridade na Vida Fraterna"
  },

  {
    id: "fh2-47", modulo: "fh2", tema: "Caridade e Missão", essencial: true,
    pergunta: "Na Vivência 5, qual é a relação entre caridade e missão?",
    opcoes: [
      "Antes do “ide”, o discípulo é chamado a estar com Jesus, que o ama, ensina, cura e envia; a missão nasce desse encontro e o testemunho se dá na caridade, deixando a vida evangelizar mais que as palavras.",
      "A missão antecede a caridade: primeiro se anunciam verdades e depois, se houver tempo, se ama o próximo.",
      "Sem caridade, a pregação e os dons continuam plenamente fecundos, pois o que importa é a eficácia das ações.",
      "A missão é tarefa exclusiva dos ministros ordenados; o leigo apenas colabora com recursos materiais."
    ],
    resposta: 0,
    explicacao: "Sem caridade, pregamos a nós mesmos e somos como címbalo que retine. Jesus chama primeiro para o relacionamento com Ele e só depois envia; o Grupo de Oração é chamado a ser sinal do amor de Deus, com ousadia que vem do Batismo no Espírito Santo.",
    referencia: "FH2 — Caridade e Missão"
  },

  {
    id: "fh2-48", modulo: "fh2", tema: "Oração de Renúncia", essencial: false,
    pergunta: "Qual sequência corresponde aos passos da Oração de Renúncia da Afetividade e Sexualidade apresentada em FH2?",
    opcoes: [
      "Abertura, leitura do Evangelho, exame de consciência, Confissão sacramental e despedida, sem sinais ou gestos.",
      "Renúncia, ação de graças, libertação, autoridade, espada do Espírito e abertura, nesta ordem invertida.",
      "Renúncia aos pecados da própria comunidade, acusação dos culpados, jejum severo e promessa de nunca mais falar do assunto.",
      "Abertura e renúncia, espada do Espírito que corta os laços de alma, autoridade sobre si e selo pelo sangue de Jesus, libertação, ação de graças, Credo e pedido de plenitude do Espírito."
    ],
    resposta: 3,
    explicacao: "A oração é rezada no momento individual da Vivência 2, com fé e sem escrúpulo, e inclui a renúncia aos laços e acordos que afastaram de Deus, a entrega das áreas da vida ao senhorio de Jesus e o pedido de plenitude do Espírito. Depois dela, a comunidade reza a cura interior, e recomenda-se acompanhamento espiritual, Confissão e Eucaristia.",
    referencia: "FH2 — Oração de Renúncia"
  },

  /* ------------------- Processo Formativo (Cartilha RCC) ------------------- */

  {
    id: "pf-01", modulo: "processo", tema: "Fundamento", essencial: true,
    pergunta: "Segundo a Cartilha do Processo Formativo, qual é o propósito da formação na RCC?",
    opcoes: [
      "Preparar exclusivamente os fiéis para assumir cargos de coordenação paroquial.",
      "Substituir a participação nos sacramentos por um percurso de estudos doutrinais.",
      "Ajudar cada pessoa a viver guiada pelo Espírito Santo, amadurecer como discípula de Jesus e realizar sua missão na Igreja e no mundo com estilo carismático.",
      "Garantir que todos os membros concluam cursos acadêmicos de teologia."
    ],
    resposta: 2,
    explicacao: "A formação existe para conduzir cada pessoa ao encontro com Cristo e ao discipulado maduro, de modo que viva no Espírito e exerça sua missão de forma carismática.",
    referencia: "Processo Formativo — Fundamento"
  },

  {
    id: "pf-02", modulo: "processo", tema: "Fundamento", essencial: false,
    pergunta: "Qual destas finalidades NÃO faz parte dos objetivos da formação apresentados pela Cartilha?",
    opcoes: [
      "Assegurar que cada participante ocupe um ministério específico logo no início do caminho.",
      "Apresentar a Pessoa de Cristo e conduzir ao seu encontro pessoal.",
      "Alicerçar e aprofundar a prática dos carismas.",
      "Inserir solidamente os participantes na comunidade eclesial."
    ],
    resposta: 0,
    explicacao: "Entre os objetivos estão o encontro com Cristo, o discipulado perseverante, a conversão, a prática dos carismas, a formação de líderes-missionários e a inserção eclesial; a pressa em ocupar um ministério não é objetivo do processo.",
    referencia: "Processo Formativo — Fundamento"
  },

  {
    id: "pf-03", modulo: "processo", tema: "Antes do Processo", essencial: true,
    pergunta: "Qual é o papel dos eventos de evangelização como Rebanhão, Pesca e Encontro de Cura e Libertação no caminho de entrada na RCC?",
    opcoes: [
      "Eles constituem a etapa inicial obrigatória do Módulo Básico.",
      "São porta de entrada e primeiro passo para despertar o interesse e convidar as pessoas a frequentar o Grupo de Oração, mas não substituem o Processo Formativo.",
      "Eles substituem o Seminário de Vida no Espírito Santo quando o participante já é batizado.",
      "São encontros fechados para membros antigos que já concluíram a Fase Serviço."
    ],
    resposta: 1,
    explicacao: "Esses encontros são abertos a quem ainda está fora do Grupo de Oração; ajudam a despertar a fé, mas são apenas o começo, não o próprio caminho formativo.",
    referencia: "Processo Formativo — Antes do Processo"
  },

  {
    id: "pf-04", modulo: "processo", tema: "Antes do Processo", essencial: true,
    pergunta: "Qual sequência corresponde à ordem correta indicada pela Cartilha para quem chega à Renovação?",
    opcoes: [
      "Início no Módulo Básico, participação no Grupo de Oração e, por fim, convite a um evento de evangelização.",
      "Participação semanal no Grupo de Oração, retiro de Introdução aos Dons e, depois, evento de Pesca.",
      "Inscrição direta na Formação Específica, seguida do Seminário de Vida no Espírito Santo.",
      "Participação em um evento de evangelização, convite para frequentar o Grupo de Oração e, só então, ingresso no Processo Formativo."
    ],
    resposta: 3,
    explicacao: "A Cartilha alerta que não basta despertar a fé ou proporcionar a experiência de Pentecostes: é preciso conduzir a pessoa ao crescimento, introduzindo-a no processo somente após o convite e a frequência ao Grupo de Oração.",
    referencia: "Processo Formativo — Antes do Processo"
  },

  {
    id: "pf-05", modulo: "processo", tema: "Estrutura Geral", essencial: true,
    pergunta: "Quais são as três fases do Processo Formativo, na ordem apresentada pela Cartilha?",
    opcoes: [
      "Querigmática, Catequética e Serviço.",
      "Catequética, Querigmática e Serviço.",
      "Serviço, Catequética e Querigmática.",
      "Querigmática, Serviço e Catequética."
    ],
    resposta: 0,
    explicacao: "O processo inicia com o anúncio querigmático e a iniciação no Espírito, aprofunda-se na catequese e culmina na formação para o serviço e o ministério.",
    referencia: "Processo Formativo — Estrutura Geral"
  },

  {
    id: "pf-06", modulo: "processo", tema: "Estrutura Geral", essencial: false,
    pergunta: "Por que a Cartilha insiste em não pular etapas do Processo Formativo?",
    opcoes: [
      "Porque as fases são independentes e cada uma pode ser escolhida conforme a preferência do participante.",
      "Porque somente a fase Catequética é obrigatória para quem deseja permanecer no Grupo de Oração.",
      "Porque o caminho é progressivo e integrado, e cada etapa prepara a seguinte; a pressa pode comprometer os frutos.",
      "Porque a fase Querigmática precisa ser repetida antes de cada nova apostila do Módulo Básico."
    ],
    resposta: 2,
    explicacao: "Cada fase foi pensada como preparação para a próxima; por isso o coordenador deve respeitar o ritmo, aplicar cada etapa sem adaptações indevidas e evitar grandes intervalos.",
    referencia: "Processo Formativo — Estrutura Geral"
  },

  {
    id: "pf-07", modulo: "processo", tema: "Fase Querigmática", essencial: true,
    pergunta: "O que caracteriza a Fase Querigmática do Processo Formativo?",
    opcoes: [
      "Um estudo sistemático da doutrina da Igreja, com avaliações e aprofundamento teológico.",
      "O anúncio básico e poderoso do Evangelho, no poder do Espírito, que leva a uma decisão e adesão pessoal a Jesus como Senhor e Salvador.",
      "A capacitação técnica para atuar em um ministério específico do Grupo de Oração.",
      "Um período de acompanhamento individual reservado aos coordenadores já formados."
    ],
    resposta: 1,
    explicacao: "A primeira fase não é formação sistemática, mas evangelização querigmática: anunciar Cristo de modo que cada pessoa responda livremente ao chamado da conversão e se ligue a Ele.",
    referencia: "Processo Formativo — Fase Querigmática"
  },

  {
    id: "pf-08", modulo: "processo", tema: "Fase Querigmática", essencial: false,
    pergunta: "Como está organizado o Seminário de Vida no Espírito Santo (SVE)?",
    opcoes: [
      "Um único retiro de fim de semana, realizado após a Experiência de Oração.",
      "Seis encontros mensais em formato online, sem grupos de partilha.",
      "Um curso de doze semanas dedicado exclusivamente aos dons carismáticos.",
      "Nove semanas consecutivas, com meditações bíblicas diárias, partilha em grupo e pregação querigmática."
    ],
    resposta: 3,
    explicacao: "O SVE se estende por nove semanas seguidas e trabalha temas como o Semeador, o amor de Deus, pecado e salvação, senhorio de Jesus, batismo no Espírito e testemunho do poder de Deus.",
    referencia: "Processo Formativo — Fase Querigmática"
  },

  {
    id: "pf-09", modulo: "processo", tema: "Fase Querigmática", essencial: false,
    pergunta: "Qual é o objetivo da Experiência de Oração?",
    opcoes: [
      "Proporcionar um encontro pessoal com Jesus por meio do Batismo no Espírito Santo, em um retiro de fim de semana preferencialmente fechado.",
      "Estudar o Catecismo da Igreja Católica em profundidade.",
      "Introduzir os participantes na estrutura do Núcleo de Serviço.",
      "Substituir o Seminário de Vida no Espírito Santo para os que já foram batizados."
    ],
    resposta: 0,
    explicacao: "A Experiência de Oração é um retiro de fim de semana, preferencialmente fechado, com oração, adoração, cenáculos, cura interior e momento mariano, visando à renovação da vida no Espírito.",
    referencia: "Processo Formativo — Fase Querigmática"
  },

  {
    id: "pf-10", modulo: "processo", tema: "Fase Querigmática", essencial: false,
    pergunta: "Qual é o pré-requisito para participar do retiro de Introdução aos Dons?",
    opcoes: [
      "Ter concluído a Formação Específica de Ministérios.",
      "Ter participado apenas do encontro de Pesca.",
      "Ter participado do Seminário de Vida no Espírito Santo e da Experiência de Oração.",
      "Ter concluído o Módulo Básico completo."
    ],
    resposta: 2,
    explicacao: "A Introdução aos Dons vem depois do SVE e da Experiência de Oração; é um retiro de fim de semana cujo elemento central são as oficinas práticas sobre os dons infusos e carismáticos.",
    referencia: "Processo Formativo — Fase Querigmática"
  },

  {
    id: "pf-11", modulo: "processo", tema: "Fase Catequética", essencial: true,
    pergunta: "Qual é o objetivo da Formação Humana 1, primeira etapa da Fase Catequética?",
    opcoes: [
      "Preparar os participantes para coordenar o Núcleo de Serviço.",
      "Apresentar os documentos do Concílio Vaticano II.",
      "Ensinar a estrutura e o funcionamento dos ministérios da RCC.",
      "Levar os participantes a redescobrir sua identidade de filhos amados de Deus, criados à sua imagem e semelhança."
    ],
    resposta: 3,
    explicacao: "A FH1 é um retiro de fim de semana que aprofunda quem é o homem, a dignidade da imagem divina, a liberdade e a vocação à união com Deus; é apresentada como base para toda a formação seguinte.",
    referencia: "Processo Formativo — Fase Catequética"
  },

  {
    id: "pf-12", modulo: "processo", tema: "Fase Catequética", essencial: false,
    pergunta: "Que orientação a Cartilha dá sobre o ritmo de aplicação das seis apostilas do Módulo Básico?",
    opcoes: [
      "Devem ser aplicadas em uma única noite, para não dispersar o grupo.",
      "O formato é flexível — fins de semana, sábados/domingos ou encontros semanais noturnos —, mas é preciso manter a continuidade e evitar intervalos longos.",
      "Cada apostila deve ser estudada individualmente, sem encontros presenciais.",
      "Só podem ser usadas após a conclusão da Fase Serviço."
    ],
    resposta: 1,
    explicacao: "O Módulo Básico pode ser desenvolvido em diferentes formatos, conforme a realidade do grupo; o essencial é garantir continuidade e pastoreio ao longo do caminho.",
    referencia: "Processo Formativo — Fase Catequética"
  },

  {
    id: "pf-13", modulo: "processo", tema: "Fase Catequética", essencial: false,
    pergunta: "Qual é a ênfase da Formação Humana 2?",
    opcoes: [
      "Compreender que em Cristo somos um só corpo e viver as relações com os outros a partir da relação com Deus.",
      "Aprender técnicas de pregação e de música para a Reunião de Oração.",
      "Estudar a história da Igreja desde os primeiros séculos até hoje.",
      "Aprofundar exclusivamente o dom das línguas e da profecia."
    ],
    resposta: 0,
    explicacao: "A FH2 é um retiro de fim de semana sobre a vida fraterna, a afetividade, a ética e a moral, a caridade e a presença cristã na sociedade, partindo da filiação divina que nos torna irmãos.",
    referencia: "Processo Formativo — Fase Catequética"
  },

  {
    id: "pf-14", modulo: "processo", tema: "Fase Serviço", essencial: true,
    pergunta: "O que é o conteúdo “Orientações para o Serviço na RCC”?",
    opcoes: [
      "Um módulo opcional voltado apenas aos bispos e sacerdotes da diocese.",
      "A primeira apostila do Módulo Básico, aplicada antes do SVE.",
      "Uma formação específica de música e artes oferecida pela coordenação nacional.",
      "O primeiro conteúdo trabalhado com quem ingressa na equipe de serviço, alinhando espiritualidade e prática ministerial."
    ],
    resposta: 3,
    explicacao: "As Orientações preparam a pessoa para servir na célula principal do Movimento, que é o Grupo de Oração; exigem a conclusão do Módulo Básico e abordam as atitudes do servo e o funcionamento do Núcleo de Serviço.",
    referencia: "Processo Formativo — Fase Serviço"
  },

  {
    id: "pf-15", modulo: "processo", tema: "Fase Serviço", essencial: false,
    pergunta: "Sobre a Formação Específica de Ministérios, qual afirmação está de acordo com a Cartilha?",
    opcoes: [
      "É ministrada pela Coordenação Nacional sem participação do ministério local.",
      "Dispensa a passagem pela Formação de Formadores para os que ensinam em ministérios.",
      "Cada ministério promove sua própria formação, em comunhão com as orientações nacional e arquidiocesana, e seus formadores devem ter passado pela Formação de Formadores.",
      "Substitui as Orientações para o Serviço e pode ser cursada antes do Módulo Básico."
    ],
    resposta: 2,
    explicacao: "A Formação Específica é responsabilidade de cada ministério, sempre alinhada às coordenações e precedida das Orientações para o Serviço; quem forma formadores precisa da devida capacitação.",
    referencia: "Processo Formativo — Fase Serviço"
  },

  {
    id: "pf-16", modulo: "processo", tema: "Acompanhamento", essencial: true,
    pergunta: "Segundo os lembretes ao coordenador, o Processo Formativo pode ser substituído por encontros apenas à distância?",
    opcoes: [
      "Sim: o formato online substitui integralmente os encontros presenciais.",
      "Não: o Processo acontece de forma presencial, pois o encontro pessoal é insubstituível.",
      "Sim, desde que os conteúdos sejam enviados por escrito.",
      "Não, mas os encontros presenciais podem ser pulados se o grupo tiver pressa."
    ],
    resposta: 1,
    explicacao: "A Cartilha lembra que o Processo acontece de forma presencial: o encontro pessoal é insubstituível; por isso também não se deve pular etapas nem deixar grandes intervalos entre elas.",
    referencia: "Processo Formativo — Lembretes para o Coordenador"
  },

  {
    id: "pf-17", modulo: "processo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "O que se oferece aos novatos que aguardam o início das etapas de retiro?",
    opcoes: [
      "Nada é oferecido até o início do Seminário de Vida no Espírito Santo.",
      "A Formação Específica do Ministério escolhido.",
      "A Formação de Formadores, em caráter antecipado.",
      "O Grupo de Perseverança — Crescimento, com conteúdos de introdução espiritual."
    ],
    resposta: 3,
    explicacao: "Enquanto esperam o começo dos retiros, os novatos são acompanhados com um itinerário próprio do Grupo de Perseverança, voltado à introdução espiritual e ao crescimento na fé.",
    referencia: "Processo Formativo — Grupo de Perseverança"
  },

  {
    id: "pf-18", modulo: "processo", tema: "Acompanhamento", essencial: false,
    pergunta: "Qual atitude está alinhada às orientações da Cartilha para o coordenador do Processo Formativo?",
    opcoes: [
      "Mapear os participantes para saber em que etapa cada um está e cuidar do pastoreio efetivo ao longo do caminho.",
      "Realizar o processo inteiramente à distância, substituindo os retiros presenciais por vídeos.",
      "Adaptar livremente cada etapa conforme a preferência do grupo e apressar os encontros.",
      "Deixar longos intervalos entre as etapas para que o grupo descanse."
    ],
    resposta: 0,
    explicacao: "O coordenador deve acompanhar individualmente cada participante, conhecer a etapa de cada um, valorizar os encontros presenciais e não encurtar nem pular as etapas.",
    referencia: "Processo Formativo — Acompanhamento"
  },

  /* ------------------- Formação de Formadores 3 — Sagrado Magistério ------------------- */

  {
    id: "ff3-01", modulo: "ff3", tema: "Revelação e Tradição", essencial: true,
    pergunta: "O que significa dizer que, em Jesus, a Revelação está completa, mas ainda não plenamente explicitada?",
    opcoes: [
      "Que a Igreja ainda pode acrescentar novas verdades essenciais ao depósito da fé.",
      "Que Deus já disse tudo em seu Filho, mas a compreensão da fé se amplia ao longo dos séculos sob a ação do Espírito Santo.",
      "Que a Sagrada Escritura foi encerrada no século XX, quando a doutrina foi toda sistematizada.",
      "Que as aparições particulares substituem a Revelação pública até a volta do Senhor."
    ],
    resposta: 1,
    explicacao: "A Revelação pública está completa em Cristo e não haverá outra antes de sua vinda gloriosa; contudo, o Espírito Santo ajuda a Igreja a absorver cada vez mais o seu alcance (cf. CIC 65-66).",
    referencia: "Sagrado Magistério — Revelação e Tradição"
  },

  {
    id: "ff3-02", modulo: "ff3", tema: "Revelação e Tradição", essencial: false,
    pergunta: "Qual é o valor das revelações privadas reconhecidas pela Igreja, como as ligadas a Santa Margarida Maria e Santa Faustina?",
    opcoes: [
      "Elas completam o depósito da fé, acrescentando doutrinas novas.",
      "Elas substituem a Sagrada Escritura na vida de oração dos fiéis.",
      "Elas são obrigatórias para todos os católicos e devem constar no Credo.",
      "Elas não completam a Revelação, mas ajudam os fiéis a vivenciá-la melhor."
    ],
    resposta: 3,
    explicacao: "A Revelação pública, transmitida pelos Apóstolos e seus sucessores, é o depósito da fé; as revelações privadas, quando reconhecidas, são auxílios para a vida cristã, não novas fontes de doutrina.",
    referencia: "Sagrado Magistério — Revelação e Tradição"
  },

  {
    id: "ff3-03", modulo: "ff3", tema: "Revelação e Tradição", essencial: true,
    pergunta: "Como a Dei Verbum descreve a relação entre Sagrada Escritura, Sagrada Tradição e Sagrado Magistério?",
    opcoes: [
      "Estão tão unidos que nenhum subsiste sem os outros, e juntos cooperam para a salvação.",
      "A Escritura é a única fonte, e a Tradição e o Magistério têm valor apenas histórico.",
      "O Magistério está acima da Palavra de Deus e pode definir novos conteúdos de fé.",
      "Cada pilar atua de modo independente, sem necessidade de comunhão entre eles."
    ],
    resposta: 0,
    explicacao: "A Tradição, a Escritura e o Magistério brotam da mesma fonte divina e formam um só depósito da Palavra de Deus; por isso são inseparáveis na vida da Igreja (DV 9-10).",
    referencia: "Sagrado Magistério — Revelação e Tradição"
  },

  {
    id: "ff3-04", modulo: "ff3", tema: "Sagrado Magistério", essencial: true,
    pergunta: "O que é o Sagrado Magistério?",
    opcoes: [
      "O conjunto de teólogos aprovados que elaboram pareceres para o Papa.",
      "A função de governar a Igreja, exercida exclusivamente pelos cardeais.",
      "A função de ensinar própria da autoridade da Igreja, exercida pelo Papa e pelos bispos em comunhão com ele.",
      "O tribunal eclesiástico responsável por julgar questões disciplinares."
    ],
    resposta: 2,
    explicacao: "O Magistério é confiado ao sucessor de Pedro e aos sucessores dos Apóstolos unidos a ele, que recebem a missão de interpretar autenticamente a Palavra de Deus (cf. Lc 10,16).",
    referencia: "Sagrado Magistério — Sagrado Magistério"
  },

  {
    id: "ff3-05", modulo: "ff3", tema: "Infalibilidade", essencial: true,
    pergunta: "Quando os bispos reunidos em Concílio Ecumênico definem uma doutrina de fé e moral, como a Igreja entende esse pronunciamento?",
    opcoes: [
      "É uma opinião teológica que pode ser alterada conforme a época.",
      "É Magistério ordinário, que não exige assentimento dos fiéis.",
      "É Magistério extraordinário e infalível, assistido pelo Espírito Santo.",
      "Vale apenas para os bispos presentes, não para toda a Igreja."
    ],
    resposta: 2,
    explicacao: "O Magistério extraordinário e infalível é exercido em Concílio Ecumênico ou quando o Papa define ex cathedra uma doutrina de fé e moral; nesses casos, a assistência do Espírito Santo preserva a Igreja do erro.",
    referencia: "Sagrado Magistério — Infalibilidade"
  },

  {
    id: "ff3-06", modulo: "ff3", tema: "Sagrado Magistério", essencial: false,
    pergunta: "O que significa afirmar que o Magistério está a serviço da Palavra de Deus?",
    opcoes: [
      "Que ele pode alterar a Escritura quando necessário para atualizá-la.",
      "Que ele cria a Tradição a partir de suas próprias decisões.",
      "Que ele não precisa ouvir o que o Espírito Santo transmite à Igreja.",
      "Que ele não está acima da Palavra, mas a escuta, guarda e expõe fielmente com a assistência do Espírito."
    ],
    resposta: 3,
    explicacao: "O Magistério ensina apenas o que foi transmitido; não governa a Palavra, mas se coloca sob ela, ouvindo-a piedosamente, guardando-a santamente e explicando-a fielmente (cf. CIC 86).",
    referencia: "Sagrado Magistério — Sagrado Magistério"
  },

  {
    id: "ff3-07", modulo: "ff3", tema: "Documentos do Magistério", essencial: false,
    pergunta: "Qual tipo de documento do Magistério é definido como ato de iniciativa própria do Papa, como a carta Porta fidei?",
    opcoes: [
      "Motu Proprio.",
      "Encíclica.",
      "Exortação Apostólica.",
      "Bula."
    ],
    resposta: 0,
    explicacao: "O Motu Proprio nasce de iniciativa do próprio Pontífice; a encíclica é carta circular a toda a Igreja, a exortação apostólica costuma seguir um sínodo, e a bula é um documento solene que toma nome do selo de chumbo (bulla).",
    referencia: "Sagrado Magistério — Documentos do Magistério"
  },

  {
    id: "ff3-08", modulo: "ff3", tema: "Concílios", essencial: false,
    pergunta: "Qual Concílio Ecumênico proclamou Maria como Theotókos, Mãe de Deus, contra a heresia de Nestório?",
    opcoes: [
      "Concílio de Niceia I (325).",
      "Concílio de Constantinopla I (381).",
      "Concílio de Éfeso (431).",
      "Concílio de Calcedônia (451)."
    ],
    resposta: 2,
    explicacao: "Éfeso (431) defendeu a unidade da pessoa de Cristo ao chamar Maria de Mãe de Deus; Calcedônia, em 451, precisou que em Cristo há duas naturezas, humana e divina, em uma única pessoa.",
    referencia: "Sagrado Magistério — Concílios"
  },

  {
    id: "ff3-09", modulo: "ff3", tema: "Concílio Vaticano II", essencial: true,
    pergunta: "O que o Vaticano II entende por aggiornamento?",
    opcoes: [
      "A adoção da mentalidade do mundo contemporâneo como critério de fé.",
      "A renovação da Igreja para escutar e ir ao encontro do mundo, atenta aos sinais dos tempos, sem se conformar a ele.",
      "O fim das estruturas eclesiais e de toda autoridade na Igreja.",
      "A tradução dos documentos conciliares para as línguas modernas."
    ],
    resposta: 1,
    explicacao: "Aggiornamento significa atualizar, rejuvenescer e renovar: a Igreja se abre ao diálogo com o mundo para anunciar melhor o Evangelho, sem se amoldar ao espírito do mundo (cf. Rm 12,2).",
    referencia: "Sagrado Magistério — Concílio Vaticano II"
  },

  {
    id: "ff3-10", modulo: "ff3", tema: "Documentos do Vaticano II", essencial: true,
    pergunta: "Como se compõem os 16 documentos do Concílio Vaticano II?",
    opcoes: [
      "12 constituições, 2 decretos e 2 declarações.",
      "6 constituições, 6 decretos e 4 declarações.",
      "4 constituições, 4 decretos e 8 declarações.",
      "4 constituições, 9 decretos e 3 declarações."
    ],
    resposta: 3,
    explicacao: "São quatro constituições (Dei Verbum, Lumen Gentium, Sacrosanctum Concilium e Gaudium et Spes), nove decretos e três declarações (Gravissimum educationis, Nostra aetate e Dignitatis humanae).",
    referencia: "Sagrado Magistério — Documentos do Vaticano II"
  },

  {
    id: "ff3-11", modulo: "ff3", tema: "Documentos do Vaticano II", essencial: true,
    pergunta: "Qual das associações entre constituição conciliar e seu tema está correta?",
    opcoes: [
      "Gaudium et Spes — a Igreja no mundo contemporâneo.",
      "Dei Verbum — a Sagrada Liturgia.",
      "Lumen Gentium — a Revelação Divina.",
      "Sacrosanctum Concilium — a Igreja e os leigos."
    ],
    resposta: 0,
    explicacao: "As quatro constituições tratam da Revelação (Dei Verbum), da Igreja (Lumen Gentium), da Liturgia (Sacrosanctum Concilium) e da Igreja no mundo (Gaudium et Spes, de caráter pastoral).",
    referencia: "Sagrado Magistério — Documentos do Vaticano II"
  },

  {
    id: "ff3-12", modulo: "ff3", tema: "Documentos do Vaticano II", essencial: false,
    pergunta: "Qual decreto do Vaticano II é dedicado especificamente ao apostolado dos leigos?",
    opcoes: [
      "Ad gentes.",
      "Unitatis redintegratio.",
      "Apostolicam actuositatem.",
      "Christus Dominus."
    ],
    resposta: 2,
    explicacao: "Apostolicam actuositatem trata do apostolado dos leigos; Ad gentes aborda a missão, Unitatis redintegratio o ecumenismo e Christus Dominus os bispos.",
    referencia: "Sagrado Magistério — Documentos do Vaticano II"
  },

  {
    id: "ff3-13", modulo: "ff3", tema: "Paulo VI e João Paulo II", essencial: true,
    pergunta: "Quais são as três vias de evangelização destacadas por São Paulo VI na Evangelii Nuntiandi?",
    opcoes: [
      "Campanhas publicitárias, redes sociais e grandes shows.",
      "Testemunho de vida, pregação e contato pessoal.",
      "Estudo acadêmico da teologia, debate público e caridade institucional.",
      "Somente a oração litúrgica e a administração dos sacramentos."
    ],
    resposta: 1,
    explicacao: "A Evangelii Nuntiandi recorda que o primeiro meio é o testemunho de vida, unido à pregação da Palavra e ao contato pessoal, pois a fé nasce também do encontro entre pessoas.",
    referencia: "Sagrado Magistério — Paulo VI e João Paulo II"
  },

  {
    id: "ff3-14", modulo: "ff3", tema: "João Paulo II", essencial: false,
    pergunta: "Quais são as três situações de missão descritas por São João Paulo II na Redemptoris Missio (RM 33)?",
    opcoes: [
      "Apenas países comunistas, universidades e meios de comunicação.",
      "Povos e grupos onde Cristo não é conhecido (missão ad gentes); comunidades sólidas (cuidado pastoral); e batizados que perderam o sentido vivo da fé (nova evangelização).",
      "Somente a celebração da liturgia, a administração dos sacramentos e a catequese infantil.",
      "Apenas a ajuda humanitária, a política e a luta por justiça social."
    ],
    resposta: 1,
    explicacao: "João Paulo II recorda a validade permanente do mandato missionário e distingue três situações: missão ad gentes, cuidado pastoral das comunidades cristãs e nova evangelização dos batizados que se afastaram da fé (RM 33).",
    referencia: "Sagrado Magistério — João Paulo II"
  },

  {
    id: "ff3-15", modulo: "ff3", tema: "Bento XVI e Francisco", essencial: false,
    pergunta: "Qual encíclica de Bento XVI trata de Deus como amor, apresentando eros e ágape e a caridade como essencial à Igreja?",
    opcoes: [
      "Deus caritas est (2005).",
      "Spe salvi (2007).",
      "Caritas in veritate (2009).",
      "Lumen fidei (2013)."
    ],
    resposta: 0,
    explicacao: "Deus caritas est reflete sobre o amor humano e divino e recorda que a caridade é constitutiva da Igreja; Spe salvi trata da esperança e Caritas in veritate do desenvolvimento humano integral.",
    referencia: "Sagrado Magistério — Bento XVI e Francisco"
  },

  {
    id: "ff3-16", modulo: "ff3", tema: "Bento XVI e Francisco", essencial: false,
    pergunta: "Na exortação Gaudete et exsultate, qual é o ensinamento central do Papa Francisco sobre a santidade?",
    opcoes: [
      "A santidade é reservada aos sacerdotes, religiosos e religiosas.",
      "A santidade exige abandonar as tarefas cotidianas e retirar-se do mundo.",
      "Todos são chamados à santidade, vivida com amor nas ocupações de cada dia — a santidade “ao pé da porta”.",
      "A santidade depende de grandes obras extraordinárias e de reconhecimento público."
    ],
    resposta: 2,
    explicacao: "Gaudete et exsultate sublinha que pais, trabalhadores, doentes e consagrados podem ser santos no cotidiano, por meio de pequenos gestos de amor e do discernimento no combate espiritual.",
    referencia: "Sagrado Magistério — Bento XVI e Francisco"
  },

  {
    id: "ff3-17", modulo: "ff3", tema: "CELAM", essencial: false,
    pergunta: "Qual foi o tema da V Conferência Geral do Episcopado Latino-Americano e do Caribe, realizada em Aparecida em 2007?",
    opcoes: [
      "A Igreja na atual transformação da América Latina à luz do Concílio.",
      "Discípulos e missionários de Jesus Cristo, para que nele nossos povos tenham vida.",
      "Nova evangelização, promoção humana e cultura cristã.",
      "A evangelização no presente e no futuro da América Latina."
    ],
    resposta: 1,
    explicacao: "Em Aparecida (2007), aberta por Bento XVI e com o Cardeal Bergoglio na comissão de redação, o tema foi “Discípulos e missionários de Jesus Cristo, para que nele nossos povos tenham vida”. As demais opções correspondem a Medellín, Santo Domingo e Puebla.",
    referencia: "Sagrado Magistério — CELAM"
  },

  {
    id: "ff3-18", modulo: "ff3", tema: "Leão XIV", essencial: false,
    pergunta: "Qual documento do Papa Leão XIV, em forma de exortação apostólica, é dedicado ao amor aos pobres?",
    opcoes: [
      "In unitate fidei.",
      "Magnifica humanitas.",
      "Dilexi te.",
      "Spes non confundit."
    ],
    resposta: 2,
    explicacao: "Dilexi te, exortação apostólica de Leão XIV (4/10/2025), trata do amor aos pobres, retomando um projeto de Francisco; In unitate fidei recorda os 1700 anos de Niceia, Magnifica humanitas é a encíclica sobre a IA e Spes non confundit é a bula de Francisco que convocou o Jubileu da Esperança.",
    referencia: "Sagrado Magistério — Leão XIV"
  },

  /* ------------------- A Santa Missa ------------------- */

  {
    id: "sm-01", modulo: "missa", tema: "Sentido da Missa", essencial: true,
    pergunta: "De onde vem a palavra “Missa” e o que ela diz sobre o sentido da celebração?",
    opcoes: [
      "Do grego eucharistia, que significa apenas “sacrifício cruento”.",
      "Do latim missa, ligada à despedida e ao envio; recorda que a celebração desemboca na missão.",
      "Do hebraico aleluia, que designa exclusivamente o canto de entrada.",
      "Do latim calix, que indica apenas o cálice consagrado."
    ],
    resposta: 1,
    explicacao: "O nome vem do latim missa, relacionado a dimissio (despedida) e missio (envio): a celebração termina e a missão começa.",
    referencia: "Santa Missa — Sentido da Missa"
  },

  {
    id: "sm-02", modulo: "missa", tema: "Sentido da Missa", essencial: true,
    pergunta: "Como a Igreja entende a Santa Missa em relação ao sacrifício da cruz?",
    opcoes: [
      "A Missa repete o Calvário novamente, oferecendo um novo sacrifício além do de Cristo.",
      "A Missa é apenas uma lembrança subjetiva da Paixão, sem presença do sacrifício redentor.",
      "A Missa torna presente de modo sacramental o único sacrifício da cruz, sem repeti-lo, e comunica seus frutos.",
      "A Missa substitui a necessidade de os fiéis unirem suas vidas ao sacrifício de Cristo."
    ],
    resposta: 2,
    explicacao: "É memorial no sentido sacramental: não acrescenta nem repete o Calvário (Hb 7,27; 9,26-28), mas torna presente o sacrifício redentor e aplica seus frutos — adoração, ação de graças, reparação e súplica.",
    referencia: "Santa Missa — Sentido da Missa"
  },

  {
    id: "sm-03", modulo: "missa", tema: "Ritos Iniciais", essencial: true,
    pergunta: "Qual é a finalidade principal dos Ritos Iniciais da Missa?",
    opcoes: [
      "Reunir a comunidade e dispô-la para escutar a Palavra e celebrar dignamente a Eucaristia.",
      "Conceder a absolvição sacramental dos pecados graves antes da comunhão.",
      "Substituir a procissão de entrada e a Liturgia da Palavra nas celebrações dominicais.",
      "Apresentar os avisos paroquiais e recolher as oferendas dos fiéis."
    ],
    resposta: 0,
    explicacao: "Os Ritos Iniciais constituem a assembleia e a preparam interiormente para ouvir Deus e celebrar o memorial da salvação (IGMR 46).",
    referencia: "Santa Missa — Ritos Iniciais"
  },

  {
    id: "sm-04", modulo: "missa", tema: "Ritos Iniciais", essencial: false,
    pergunta: "Qual afirmação sobre a monição ambiental e a acolhida nos Ritos Iniciais está correta?",
    opcoes: [
      "O comentarista deve dizer que a assembleia vai acolher o celebrante e a procissão de entrada.",
      "A monição deve ser longa e improvisada para prender a atenção antes da liturgia.",
      "Quem é acolhida é a comunidade, e quem a recebe é o próprio Cristo; a monição deve ser breve e preparada.",
      "A monição substitui o silêncio inicial e deve ser seguida imediatamente pelo canto do Glória."
    ],
    resposta: 2,
    explicacao: "A monição serve à celebração, ajuda o povo a entrar no mistério, deve ser breve e preparada, sendo seguida de silêncio; quem acolhe é Cristo.",
    referencia: "Santa Missa — Ritos Iniciais"
  },

  {
    id: "sm-05", modulo: "missa", tema: "Ritos Iniciais", essencial: true,
    pergunta: "Sobre o ato penitencial da Missa, qual afirmação é correta?",
    opcoes: [
      "Tem a mesma eficácia do sacramento da Penitência e absolve qualquer pecado, inclusive os graves.",
      "É apenas um gesto simbólico sem relação com o perdão dos pecados veniais.",
      "Pode ser sempre omitido, em qualquer circunstância, durante todo o ano litúrgico.",
      "Não é sacramento e não substitui a Confissão; com contrição, ajuda a obter perdão dos pecados veniais, e o pecado grave exige confissão antes da comunhão."
    ],
    resposta: 3,
    explicacao: "O ato penitencial não tem eficácia sacramental; com contrição alcança o perdão dos pecados veniais, mas quem tem consciência de pecado grave deve recorrer à Penitência antes de comungar (CIC 1385, 1415).",
    referencia: "Santa Missa — Ritos Iniciais"
  },

  {
    id: "sm-06", modulo: "missa", tema: "Ritos Iniciais", essencial: false,
    pergunta: "Qual conjunto de informações sobre o Glória na Missa está correto?",
    opcoes: [
      "É um hino de louvor ao Pai e a Cristo, Cordeiro de Deus, inspirado no canto dos anjos em Belém; é omitido no Advento e na Quaresma.",
      "É uma oração penitencial que pede perdão pelos pecados e só se reza na Quaresma.",
      "Pode ser substituído por qualquer canto escolhido pela equipe de liturgia.",
      "É cantado apenas nas Missas feriais, sem valor especial nos domingos e solenidades."
    ],
    resposta: 0,
    explicacao: "O Glória é hino de louvor cristológico (cf. Lc 2,14), entoado em domingos, festas e solenidades, exceto no Advento e na Quaresma; seu texto não pode ser trocado por outro.",
    referencia: "Santa Missa — Ritos Iniciais"
  },

  {
    id: "sm-07", modulo: "missa", tema: "Liturgia da Palavra", essencial: true,
    pergunta: "Na Liturgia da Palavra, o que a Igreja professa sobre a leitura das Escrituras?",
    opcoes: [
      "Que a leitura é apenas um momento informativo, sem relação direta com a voz de Deus.",
      "Que é o próprio Deus quem fala ao seu povo, e Cristo está presente na sua Palavra.",
      "Que a Palavra só se torna viva quando o sacerdote a explica na homilia.",
      "Que os leitores leigos tornam a Palavra presente por mérito próprio, independentemente de Cristo."
    ],
    resposta: 1,
    explicacao: "Quando a Escritura é lida na assembleia, Deus fala ao seu povo e Cristo, presente na Palavra, anuncia o Evangelho (SC 7; IGMR 29).",
    referencia: "Santa Missa — Liturgia da Palavra"
  },

  {
    id: "sm-08", modulo: "missa", tema: "Liturgia da Palavra", essencial: false,
    pergunta: "Sobre a homilia, qual afirmação está conforme a liturgia da Igreja?",
    opcoes: [
      "É um comentário opcional fora da liturgia, que qualquer pessoa pode fazer sem preparação.",
      "Serve para dar avisos da comunidade e substituir a profissão de fé.",
      "Faz parte da liturgia, atualiza a Palavra proclamada e conduz à Eucaristia; é feita pelo sacerdote ou pelo diácono.",
      "É reservada exclusivamente ao bispo diocesano, mesmo quando ausente."
    ],
    resposta: 2,
    explicacao: "A homilia integra a Liturgia da Palavra e é como que sua continuação (SC 52), conduzindo os fiéis ao mistério eucarístico.",
    referencia: "Santa Missa — Liturgia da Palavra"
  },

  {
    id: "sm-09", modulo: "missa", tema: "Liturgia da Palavra", essencial: false,
    pergunta: "O que se deve observar a respeito do salmo responsorial?",
    opcoes: [
      "É a resposta de louvor à primeira leitura e não pode ser substituído por outro canto; de preferência, deve ser cantado nos domingos e solenidades.",
      "É facultativo durante todo o ano, podendo ser trocado por um canto de meditação escolhido pela equipe.",
      "Só é proclamado nas Missas feriais, quando não há segunda leitura.",
      "É lido pelo sacerdote do ambão depois do Evangelho."
    ],
    resposta: 0,
    explicacao: "O salmo é resposta orante à Palavra e parte do Lecionário do dia; a substituição por outro canto não é permitida.",
    referencia: "Santa Missa — Liturgia da Palavra"
  },

  {
    id: "sm-10", modulo: "missa", tema: "Ano Litúrgico e Lecionário", essencial: true,
    pergunta: "No ciclo dominical do Lecionário, como se distribuem os Evangelhos nos anos A, B e C?",
    opcoes: [
      "Ano A: Marcos; Ano B: Lucas; Ano C: Mateus, com João em todos os domingos.",
      "Ano A: Mateus; Ano B: Marcos; Ano C: Lucas, com João proclamado em tempos fortes, como a Páscoa.",
      "Ano A: Lucas; Ano B: Mateus; Ano C: Marcos, sem leitura de João.",
      "Os três anos usam apenas o Evangelho de João, variando somente as leituras do Antigo Testamento."
    ],
    resposta: 1,
    explicacao: "No domingo, o Lecionário propõe três anos: A (Mateus), B (Marcos) e C (Lucas); João aparece em tempos fortes, como o Tempo Pascal e o discurso do Pão da Vida.",
    referencia: "Santa Missa — Ano Litúrgico e Lecionário"
  },

  {
    id: "sm-11", modulo: "missa", tema: "Ano Litúrgico e Lecionário", essencial: false,
    pergunta: "Qual é o significado litúrgico da cor vermelha e em que ocasiões ela é usada?",
    opcoes: [
      "Simboliza esperança e fé; é usada nas Missas do Tempo Comum.",
      "Simboliza contrição e penitência; é usada apenas no Advento e na Quaresma.",
      "Simboliza luz, alegria e glória; é usada no Natal e no Tempo Pascal.",
      "Simboliza o fogo do Espírito, o martírio e o Sangue de Cristo; é usada em Pentecostes, nos Ramos, na Sexta-feira Santa e nas festas de apóstolos e mártires."
    ],
    resposta: 3,
    explicacao: "O vermelho recorda o Espírito Santo, o sangue dos mártires e a Paixão do Senhor; as demais cores correspondem a outros tempos e mistérios.",
    referencia: "Santa Missa — Ano Litúrgico e Lecionário"
  },

  {
    id: "sm-12", modulo: "missa", tema: "Liturgia Eucarística", essencial: true,
    pergunta: "Quais quatro ações de Jesus na Última Ceia estruturam a Liturgia Eucarística?",
    opcoes: [
      "Tomou o pão e o cálice, deu graças, partiu o pão e o deu aos discípulos.",
      "Leu a Escritura, cantou um salmo, pronunciou a bênção e despediu os discípulos.",
      "Lavou os pés, instituiu a caridade, anunciou a Paixão e prometeu o Espírito.",
      "Rezou o Pai-Nosso, partiu o pão, derramou o vinho e enviou os apóstolos às nações."
    ],
    resposta: 0,
    explicacao: "A Igreja organiza a Liturgia Eucarística conforme o gesto de Cristo: preparação das oferendas, ação de graças, fração do pão e comunhão (Lc 22,19-20; IGMR 72).",
    referencia: "Santa Missa — Liturgia Eucarística"
  },

  {
    id: "sm-13", modulo: "missa", tema: "Liturgia Eucarística", essencial: false,
    pergunta: "Na preparação das oferendas, o que significa a gota de água colocada no vinho?",
    opcoes: [
      "Indica a quantidade de água necessária para diluir o vinho antes da consagração.",
      "Representa os pecados da assembleia que serão apagados no cálice.",
      "Expressa a união da humanidade com a divindade de Cristo.",
      "Simboliza apenas o batismo das crianças durante a Missa."
    ],
    resposta: 2,
    explicacao: "Ao misturar água e vinho, a Igreja recorda a união entre a humanidade e a divindade de Jesus, que se fez homem por nós.",
    referencia: "Santa Missa — Liturgia Eucarística"
  },

  {
    id: "sm-14", modulo: "missa", tema: "Oração Eucarística", essencial: true,
    pergunta: "O que é a epíclese dentro da Oração Eucarística?",
    opcoes: [
      "O relato da instituição da Eucaristia com as palavras de Jesus sobre o pão e o cálice.",
      "A oração que o sacerdote faz em silêncio durante o rito da paz.",
      "O hino dos anjos que proclama a santidade de Deus no início da anáfora.",
      "A invocação do Espírito Santo sobre o pão, o vinho e a assembleia, para que se tornem Corpo e Sangue de Cristo e um só corpo nele."
    ],
    resposta: 3,
    explicacao: "Na epíclese pede-se ao Pai que envie o Espírito sobre as oferendas e sobre os comungantes; é o momento em que a Missa se mostra como um Pentecostes cotidiano (CIC 1105-1106).",
    referencia: "Santa Missa — Oração Eucarística"
  },

  {
    id: "sm-15", modulo: "missa", tema: "Oração Eucarística", essencial: false,
    pergunta: "O que significa a anamnese na Oração Eucarística?",
    opcoes: [
      "É uma recordação apenas mental e afetiva da Paixão, sem eficácia sacramental.",
      "É o memorial bíblico, que torna presente o evento salvador de Cristo, sua Paixão, Morte, Ressurreição e vinda gloriosa.",
      "É a lista das intenções pelos vivos e pelos falecidos apresentada ao Pai.",
      "É a assinatura da assembleia que confirma a consagração já realizada."
    ],
    resposta: 1,
    explicacao: "A anamnese não é simples lembrança: no sentido bíblico do memorial, proclama e atualiza o mistério pascal que nos reconcilia com o Pai (CIC 1362-1367).",
    referencia: "Santa Missa — Oração Eucarística"
  },

  {
    id: "sm-16", modulo: "missa", tema: "Presença Real", essencial: true,
    pergunta: "O que afirma a doutrina da transubstanciação?",
    opcoes: [
      "Que as aparências sensíveis do pão e do vinho deixam de existir ao serem consagrados.",
      "Que Cristo se faz presente apenas espiritualmente na comunidade reunida, sem mudança das oferendas.",
      "Que, pela consagração, a substância do pão e do vinho se torna o Corpo e o Sangue de Cristo, permanecendo as espécies sensíveis.",
      "Que o pão e o vinho continuam sendo substancialmente pão e vinho, mas recebem um novo significado simbólico."
    ],
    resposta: 2,
    explicacao: "O termo, afirmado pelo Concílio de Trento (CIC 1376), designa a mudança da realidade profunda das oferendas, enquanto cor, sabor e textura permanecem.",
    referencia: "Santa Missa — Presença Real"
  },

  {
    id: "sm-17", modulo: "missa", tema: "Presença Real", essencial: false,
    pergunta: "Sobre a Presença Real de Cristo na Eucaristia, qual afirmação é correta?",
    opcoes: [
      "Cristo está presente verdadeira, real e substancialmente nas espécies eucarísticas, com Corpo, Sangue, Alma e Divindade, e essa presença permanece enquanto subsistem as espécies.",
      "A presença de Cristo termina abruptamente no fim do rito da comunhão, mesmo que as hóstias consagradas permaneçam no sacrário.",
      "A Eucaristia é apenas um sinal memorial da presença espiritual de Jesus no meio dos fiéis.",
      "A presença real é fruto da fé de quem comunga, e não das palavras da consagração."
    ],
    resposta: 0,
    explicacao: "A Igreja professa a presença real e substancial (CIC 1374) e sua permanência nas espécies guardadas, base da adoração eucarística e da visita ao Santíssimo (CIC 1377).",
    referencia: "Santa Missa — Presença Real"
  },

  {
    id: "sm-18", modulo: "missa", tema: "Milagres Eucarísticos", essencial: false,
    pergunta: "Qual afirmação sobre os milagres eucarísticos está de acordo com a prudência da Igreja?",
    opcoes: [
      "Todo católico é obrigado a crer em cada milagre eucarístico particular como artigo de fé.",
      "Os milagres eucarísticos substituem o dogma da presença real quando os relatos são bem documentados.",
      "Os milagres eucarísticos são invenções devocionais sem qualquer relação com a fé da Igreja.",
      "Os milagres reconhecidos pela autoridade eclesiástica fortalecem a fé, mas ninguém é obrigado a crer em um fato particular; o dogma da presença real é que vincula a fé."
    ],
    resposta: 3,
    explicacao: "A fé na Eucaristia não depende de milagres: eles são sinais que confirmam a fé quando a Igreja os reconhece, nunca substituem o dogma (ex.: Lanciano, Bolsena-Orvieto, Buenos Aires).",
    referencia: "Santa Missa — Milagres Eucarísticos"
  },

  {
    id: "sm-19", modulo: "missa", tema: "Espaço Sagrado", essencial: false,
    pergunta: "No presbitério, qual é a função do ambão?",
    opcoes: [
      "É o lugar reservado ao sacerdote presidente para presidir a celebração.",
      "É a mesa de apoio para as alfaias e os vasos sagrados.",
      "É o lugar da reserva eucarística e da adoração silenciosa dos fiéis.",
      "É a mesa da Palavra, reservada à proclamação das leituras, do salmo e do Evangelho, e digna de honra como a mesa do Pão."
    ],
    resposta: 3,
    explicacao: "O ambão é a mesa da Palavra e deve ser reservado a ela; a sede da presidência, a credência e o sacrário têm outras funções no presbitério (SC 51; DV 21).",
    referencia: "Santa Missa — Espaço Sagrado"
  },

  {
    id: "sm-20", modulo: "missa", tema: "Ritos Finais", essencial: false,
    pergunta: "Quais são os três elementos fundamentais dos Ritos Finais da Missa, segundo a IGMR 90?",
    opcoes: [
      "Saudação do sacerdote, bênção e despedida que envia a assembleia.",
      "Leitura do Evangelho, homilia e profissão de fé.",
      "Lavabo, ofertório e oração eucarística.",
      "Ato penitencial, Glória e oração do dia."
    ],
    resposta: 0,
    explicacao: "A IGMR 90 descreve o rito de encerramento em três elementos: a saudação do sacerdote, a bênção (simples ou solene, às vezes com oração sobre o povo) e a despedida, pela qual a assembleia é enviada a viver o que celebrou.",
    referencia: "Santa Missa — Ritos Finais"
  },

  /* ------------------- Magnifica Humanitas (Papa Leão XIV) ------------------- */

  {
    id: "mh-01", modulo: "magnifica", tema: "Babel e Jerusalém", essencial: true,
    pergunta: "Quais duas imagens bíblicas o Papa Leão XIV usa como chaves para ler a inteligência artificial e a técnica?",
    opcoes: [
      "Sodoma e Gomorra (Gn 19) e o Egito do êxodo (Ex 14).",
      "O Templo de Salomão (1Rs 6) e a Babilônia do exílio (Dn 1).",
      "Babel (Gn 11) e Jerusalém reconstruída por Neemias (Ne 2-6).",
      "Nínive (Jn 3) e Roma imperial (At 28)."
    ],
    resposta: 2,
    explicacao: "Babel representa a construção orgulhosa que tenta chegar ao céu sem Deus; Jerusalém, a cidade reconstruída com oração, discernimento comunitário e cuidado com os pequenos.",
    referencia: "Magnifica Humanitas — Babel e Jerusalém"
  },

  {
    id: "mh-02", modulo: "magnifica", tema: "Babel e Jerusalém", essencial: false,
    pergunta: "Qual característica corresponde à reconstrução de Jerusalém por Neemias, em contraste com Babel?",
    opcoes: [
      "Uniformidade imposta por um líder que concentra as decisões e busca glória para si.",
      "Confiança ilusória de que a técnica sozinha dispensa Deus e protege a cidade.",
      "Confusão das línguas e dispersão dos povos como consequência do orgulho de construir a cidade sem Deus.",
      "Obra precedida e acompanhada pela oração, com decisões comunitárias e proteção dos pobres."
    ],
    resposta: 3,
    explicacao: "Neemias ora antes e durante a reconstrução, partilha a responsabilidade e defende os vulneráveis (Ne 2,4-5; 4,9; 5).",
    referencia: "Magnifica Humanitas — Babel e Jerusalém"
  },

  {
    id: "mh-03", modulo: "magnifica", tema: "Babel e Jerusalém", essencial: false,
    pergunta: "Qual afirmação expressa a avaliação da tecnologia feita em Magnifica Humanitas?",
    opcoes: [
      "A tecnologia é em si mesma má e deve ser rejeitada como obra do mal.",
      "A tecnologia é sempre boa, pois o progresso técnico coincide com o Reino de Deus.",
      "A mesma tecnologia pode servir à comunhão ou à opressão; a escolha é ética, política e espiritual, feita também no cotidiano.",
      "A tecnologia não tem implicações morais, pois apenas executa aquilo que já estava nos dados."
    ],
    resposta: 2,
    explicacao: "Não se demoniza nem se idolatra a IA: a mesma ferramenta pode conectar e curar ou vigiar e discriminar; a opção entre Babel e Jerusalém se renova cada dia.",
    referencia: "Magnifica Humanitas — Babel e Jerusalém"
  },

  {
    id: "mh-04", modulo: "magnifica", tema: "Método da Igreja", essencial: true,
    pergunta: "Como Magnifica Humanitas apresenta a Doutrina Social da Igreja?",
    opcoes: [
      "Como um conjunto fixo de regras técnicas que já responde a todas as questões futuras.",
      "Como um método e uma escola de discernimento que, fiéis aos princípios, os aplica às “coisas novas” de cada época.",
      "Como uma ideologia política que a Igreja impõe aos Estados e aos trabalhadores.",
      "Como um saber reservado aos especialistas em economia, sem relação com a vida dos leigos."
    ],
    resposta: 1,
    explicacao: "A Doutrina Social nasceu com a Rerum Novarum (Leão XIII, 1891) e se desenvolve como discernimento comunitário da Igreja diante das res novae de cada tempo.",
    referencia: "Magnifica Humanitas — Método da Igreja"
  },

  {
    id: "mh-05", modulo: "magnifica", tema: "Método da Igreja", essencial: false,
    pergunta: "Segundo o primeiro capítulo, qual é o método com que a Igreja se aproxima da inteligência artificial?",
    opcoes: [
      "Um método puramente técnico, que ignora a Sagrada Escritura e a Tradição.",
      "Um método que rejeita a razão e as ciências humanas para não se contaminar com o mundo.",
      "Um método eclesial e orante, que ouve a Palavra de Deus, dialoga com as ciências humanas e discerne os sinais dos tempos à luz da fé.",
      "Um método que aceita sem exame tudo o que se apresenta como novidade tecnológica."
    ],
    resposta: 2,
    explicacao: "A Igreja caminha na história como povo de Deus (Gaudium et Spes 1): estuda as “coisas novas” com a Escritura, a Tradição e um diálogo respeitoso com a psicologia, a sociologia e a antropologia.",
    referencia: "Magnifica Humanitas — Método da Igreja"
  },

  {
    id: "mh-06", modulo: "magnifica", tema: "Doutrina Social", essencial: true,
    pergunta: "Qual princípio da Doutrina Social ilumina a questão de quem possui os dados e os algoritmos?",
    opcoes: [
      "A destinação universal dos bens: os bens foram criados por Deus para toda a humanidade, o que interpela a concentração de dados e recursos computacionais nas mãos de pouquíssimas empresas.",
      "O princípio da uniformidade técnica, que concentra as decisões nas grandes plataformas.",
      "O princípio da autonomia absoluta do mercado, que dispensa qualquer regulação.",
      "O princípio da propriedade privada sem limites nem responsabilidade social."
    ],
    resposta: 0,
    explicacao: "A destinação universal dos bens (cf. At 2,44-45; 1Jo 3,17) pergunta para quem servem os dados e a capacidade computacional, responsabilizando seus detentores diante da humanidade.",
    referencia: "Magnifica Humanitas — Doutrina Social"
  },

  {
    id: "mh-07", modulo: "magnifica", tema: "Doutrina Social", essencial: false,
    pergunta: "O que afirma o princípio da subsidiariedade aplicado à inteligência artificial?",
    opcoes: [
      "Que o Estado deve substituir as famílias e as comunidades em todas as decisões sobre tecnologia.",
      "Que cada instância deve assumir o que lhe é próprio e intervir somente quando os níveis inferiores não conseguem; o Estado regula a tecnologia e as famílias educam os filhos.",
      "Que as decisões sobre tecnologia devem ser sempre tomadas por uma autoridade internacional central, sem participação local.",
      "Que a comunidade local nada tem a oferecer e deve apenas cumprir diretrizes distantes."
    ],
    resposta: 1,
    explicacao: "A subsidiariedade valoriza a iniciativa local e a responsabilidade dos níveis próximos, sem eximir o Estado do dever de regular a IA em vista do bem comum.",
    referencia: "Magnifica Humanitas — Doutrina Social"
  },

  {
    id: "mh-08", modulo: "magnifica", tema: "Doutrina Social", essencial: false,
    pergunta: "O que caracteriza o verdadeiro desenvolvimento humano integral?",
    opcoes: [
      "O crescimento apenas econômico, medido pelo aumento do produto e do consumo.",
      "A concentração de renda que permite aos mais capazes investirem em tecnologia.",
      "O progresso técnico que dispensa a dimensão espiritual e moral da pessoa.",
      "O crescimento de cada pessoa e de todas as pessoas nas dimensões material, intelectual, espiritual e moral."
    ],
    resposta: 3,
    explicacao: "O desenvolvimento integral não se reduz ao econômico: a IA pode servi-lo quando conecta, cura, educa e serve os pobres, ou traí-lo quando isola, vicia e explora.",
    referencia: "Magnifica Humanitas — Doutrina Social"
  },

  {
    id: "mh-09", modulo: "magnifica", tema: "Inteligência Artificial", essencial: true,
    pergunta: "Qual afirmação sobre a inteligência artificial está correta?",
    opcoes: [
      "A IA é uma ferramenta que processa dados, reconhece padrões e aprende com exemplos, mas não é consciente nem possui sentimentos, intenções ou valores.",
      "A IA é uma forma de consciência artificial capaz de amar e de decidir moralmente como uma pessoa.",
      "A IA percebe o mundo exatamente como os seres humanos, incluindo o sentido de amizade e de lealdade.",
      "A IA é um ser espiritual dotado de vontade própria, que age independentemente dos programadores."
    ],
    resposta: 0,
    explicacao: "A IA é uma técnica poderosa de tratamento de dados e reconhecimento de padrões; não é inteligência humana, não tem consciência e continua sendo instrumento.",
    referencia: "Magnifica Humanitas — Inteligência Artificial"
  },

  {
    id: "mh-10", modulo: "magnifica", tema: "Inteligência Artificial", essencial: false,
    pergunta: "Por que a Igreja afirma que a IA não é imparcial nem neutra?",
    opcoes: [
      "Porque os programas têm sempre a mesma tendência política definida por seus usuários.",
      "Porque ela reproduz os padrões e preconceitos presentes nos dados com que foi treinada, podendo discriminar se os dados discriminam.",
      "Porque toda máquina é incapaz de processar quantidade grande de dados.",
      "Porque a IA escolhe sozinha o bem ou o mal, sem relação com quem a desenvolve."
    ],
    resposta: 1,
    explicacao: "O algoritmo aprende a partir dos dados: dados marcados por discriminação podem gerar decisões discriminatórias, o que exige transparência e responsabilidade.",
    referencia: "Magnifica Humanitas — Inteligência Artificial"
  },

  {
    id: "mh-11", modulo: "magnifica", tema: "Riscos da IA", essencial: true,
    pergunta: "Qual das situações abaixo NÃO corresponde a um risco da IA apontado em Magnifica Humanitas?",
    opcoes: [
      "Coleta maciça de dados e vigilância sem precedentes sobre a vida das pessoas.",
      "Produção de deepfakes e manipulação da opinião pública por impulsos emocionais.",
      "Substituição do trabalho humano sem projetos para acolher os trabalhadores dispensados.",
      "Distribuição espontânea da capacidade computacional e dos dados entre pequenas comunidades locais."
    ],
    resposta: 3,
    explicacao: "A IA tende a concentrar poder em poucas empresas, e não a distribuí-lo espontaneamente; os demais itens são riscos reais apontados (privacidade, manipulação, trabalho, agência, superinteligência).",
    referencia: "Magnifica Humanitas — Riscos da IA"
  },

  {
    id: "mh-12", modulo: "magnifica", tema: "Riscos da IA", essencial: false,
    pergunta: "Como a Encíclica descreve a coleta maciça de dados pelas corporações privadas?",
    opcoes: [
      "Uma vigilância sem precedentes sobre a vida das pessoas, tornada rotina por empresas e sistemas que coletam dados em massa.",
      "Uma política pública que impede as empresas de tratar dados pessoais.",
      "Um risco menor, pois os dados coletados são sempre anônimos e nunca usados para influenciar comportamentos.",
      "Uma simples consequência técnica do armazenamento em nuvem, sem impacto moral ou político."
    ],
    resposta: 0,
    explicacao: "A coleta maciça de dados ameaça a privacidade e alimenta manipulação, direcionamento de consumo e controle; por isso exige regras e transparência.",
    referencia: "Magnifica Humanitas — Riscos da IA"
  },

  {
    id: "mh-13", modulo: "magnifica", tema: "Riscos da IA", essencial: false,
    pergunta: "O que o Papa entende por “perda de agência”?",
    opcoes: [
      "A perda da capacidade técnica das máquinas de executar tarefas simples.",
      "A diminuição do número de empresas que desenvolvem algoritmos.",
      "O risco de que, ao delegar escolhas aos algoritmos, a pessoa perca sua liberdade e se torne um autômato.",
      "A redução da velocidade de processamento dos computadores em redes sociais."
    ],
    resposta: 2,
    explicacao: "Quando algoritmos escolhem em lugar da pessoa em âmbito moral ou pessoal, ela deixa de exercer sua liberdade e responsabilidade; isso também alimenta a ilusão de transferir a culpa à máquina.",
    referencia: "Magnifica Humanitas — Riscos da IA"
  },

  {
    id: "mh-14", modulo: "magnifica", tema: "Dignidade Humana", essencial: true,
    pergunta: "Por que, segundo a Magnifica Humanitas, a dignidade humana não pode depender da produtividade ou da utilidade no mundo da inteligência artificial?",
    opcoes: [
      "Porque cada pessoa é imagem de Deus simplesmente por existir, não por produzir ou ser útil; sua dignidade é anterior ao Estado, que deve protegê-la e promovê-la.",
      "Porque o Estado concede dignidade apenas aos cidadãos que contribuem para a economia.",
      "Porque o mercado de trabalho distribui a dignidade conforme o desempenho de cada um.",
      "Porque apenas quem domina as ferramentas de inteligência artificial possui direitos."
    ],
    resposta: 0,
    explicacao: "A dignidade é igual para todos porque nasce da criação à imagem e semelhança de Deus (Gn 1,27); os direitos humanos são reconhecimento de algo anterior ao Estado, não privilégio concedido por ele nem recompensa pela produtividade.",
    referencia: "Magnifica Humanitas — Dignidade Humana"
  },

  {
    id: "mh-15", modulo: "magnifica", tema: "Dignidade Humana", essencial: false,
    pergunta: "Diante dos riscos da IA, como a Encíclica distribui a responsabilidade pela salvaguarda da dignidade?",
    opcoes: [
      "Apenas os cientistas e engenheiros são responsáveis, pois só eles entendem a tecnologia.",
      "A responsabilidade é compartilhada entre Estado, empresas, educadores, famílias, organismos internacionais e cada cristão em seu próprio papel.",
      "Somente os consumidores são responsáveis, porque a ética depende apenas do uso individual.",
      "Somente os organismos internacionais, porque a tecnologia não respeita fronteiras."
    ],
    resposta: 1,
    explicacao: "O Estado regula e redistribui, as empresas devem transparência e justiça, famílias e escolas educam para o humano, e as comunidades cristãs são chamadas ao discernimento e à ação profética.",
    referencia: "Magnifica Humanitas — Dignidade Humana"
  },

  {
    id: "mh-16", modulo: "magnifica", tema: "Esperança Cristã", essencial: true,
    pergunta: "Qual afirmação exprime a esperança cristã proposta ao final de Magnifica Humanitas?",
    opcoes: [
      "Deus não abandonou o mundo: o Espírito Santo continua agindo na história, e a fé sustenta a construção de uma civilização do amor, na qual o amor vale mais que qualquer algoritmo.",
      "A técnica será capaz de resolver por si mesma todos os problemas humanos, desde que não seja regulada.",
      "O cristão deve se retirar da vida social, pois o mundo digital está irremediavelmente perdido.",
      "A esperança cristã é apenas uma consolação interior, sem consequências para a justiça e a política."
    ],
    resposta: 0,
    explicacao: "A esperança não é fuga: a Encíclica termina propondo uma utopia realista, a civilização do amor, feita de estruturas que servem à dignidade de todos.",
    referencia: "Magnifica Humanitas — Esperança Cristã"
  }
];
