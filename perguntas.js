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
  }
];

window.BANCO_PERGUNTAS = [
  {
    id: "id-01", modulo: "identidade", tema: "Ofensiva Nacional", essencial: true,
    pergunta: "Segundo a apostila de Identidade da RCC, o que é a Ofensiva Nacional?",
    opcoes: [
      "Um plano de ação inspirado por Deus no qual todas as expressões da RCC agem em conjunto, como um corpo orgânico.",
      "Um conjunto de regras disciplinares aplicadas somente aos coordenadores nacionalmente.",
      "Um método de pregação reservado apenas aos bispos e sacerdotes.",
      "Uma campanha de arrecadação de fundos para manter as dioceses.",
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
      "“Quem não está comigo está contra mim.”",
    ],
    resposta: 0,
    explicacao: "A unidade é pedida por Jesus em Jo 17,21 para que o mundo creia. A apostila lembra que a unidade é dom e mandamento, e exige renúncia a interesses pessoais, orgulho e egoísmo.",
    referencia: "MB1 — Identidade da RCC (Princípios da Ofensiva Nacional)"
  },

  {
    id: "id-04", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "O princípio da identidade, na Ofensiva Nacional, significa:",
    opcoes: [
      "conhecer com clareza quem somos, o carisma que Deus deu à RCC e qual é a nossa missão, sem nos confundirmos com outros movimentos.",
      "manter em sigilo os documentos oficiais da Renovação.",
      "trocar o nome do movimento a cada nova gestão.",
      "exigir que todos os membros usem os mesmos uniformes nas reuniões.",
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
    pergunta: "Qual é o objetivo da Ofensiva Nacional, segundo a apostila?",
    opcoes: [
      "Criar uma nova Igreja paralela à hierarquia católica.",
      "Colocar a Renovação em marcha, na unidade, reunindo todas as suas expressões, revitalizando sua identidade e evangelizando e formando.",
      "Substituir o trabalho das paróquias nas comunidades.",
      "Promover exclusivamente eventos de massa com grandes pregadores.",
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
      "É uma espiritualidade trinitária, nascida de uma experiência pentecostal, que reaviva o Batismo sacramental e tem como traço distintivo a aceitação e a prática dos carismas.",
      "É uma espiritualidade exclusivamente mariana, que dispensa a oração a Jesus.",
    ],
    resposta: 2,
    explicacao: "A espiritualidade da RCC é trinitária: nasce de uma experiência pentecostal de encontro com o Pai, na pessoa do Filho, pelo Espírito Santo; reaviva o Batismo sacramental e se distingue pela aceitação e prática dos carismas.",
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
    pergunta: "Qual é a finalidade do Batismo no Espírito Santo, conforme a apostila de Identidade?",
    opcoes: [
      "Plenificar-nos do Espírito Santo; tudo mais na vida cristã decorre dessa plenitude.",
      "Tornar a pessoa imune a tentações e sofrimentos.",
      "Conceder apenas experiências emocionais passageiras.",
      "Garantir prosperidade material e sucesso profissional.",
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
    pergunta: "Qual conjunto de sinais é apresentado na apostila como indício de que estamos vazios do Espírito Santo?",
    opcoes: [
      "Aumento da fé, da caridade e da paz interior.",
      "Mornidão, atividades religiosas pesadas, dificuldade de perdoar, perda do entusiasmo e da vontade de orar.",
      "Desejo constante de louvar e de servir aos irmãos.",
      "Alegria, entusiasmo, facilidade para perdoar e desejo de orar.",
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
    pergunta: "A partir de que ano a apostila de Identidade situa o atual Pentecostes da Renovação Carismática Católica?",
    opcoes: [
      "1917",
      "1986",
      "2000",
      "1967",
    ],
    resposta: 3,
    explicacao: "A apostila afirma que o fenômeno espiritual que ocorre na Igreja desde 1967 é um autêntico Pentecostes, com os mesmos sinais e frutos do Pentecostes de At 2.",
    referencia: "MB1 — Identidade da RCC (Pentecostes atual)"
  },

  {
    id: "id-20", modulo: "identidade", tema: "Novo Pentecostes", essencial: false,
    pergunta: "Dizer que a RCC é um “novo Pentecostes” significa que:",
    opcoes: [
      "ela atualiza a graça do primeiro Pentecostes, com os mesmos frutos de conversão, comunhão, caridade e missão.",
      "ela substitui a vinda histórica do Espírito Santo no Cenáculo.",
      "ela repete literalmente os fenômenos físicos de vento, fogo e línguas de At 2.",
      "ela é uma festa litúrgica celebrada todos os anos na mesma data.",
    ],
    resposta: 0,
    explicacao: "Um fenômeno espiritual é um novo Pentecostes quando repete nos dias de hoje as ocorrências do primeiro, não os fenômenos físicos, mas a graça, as promessas cumpridas e os frutos.",
    referencia: "MB1 — Identidade da RCC (Novo Pentecostes)"
  },

  {
    id: "id-21", modulo: "identidade", tema: "Eclesialidade", essencial: true,
    pergunta: "Em qual documento da Igreja se encontram os critérios de eclesialidade para as agregações laicais, estudados na apostila de Identidade?",
    opcoes: [
      "Rerum Novarum, de Leão XIII.",
      "Divini Illius Magistri, de Pio XI.",
      "Christifideles Laici, n. 30, de João Paulo II.",
      "Humanae Vitae, de Paulo VI.",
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
    pergunta: "Sobre a relação entre o Batismo no Espírito Santo e o sacramento do Batismo, é correto afirmar:",
    opcoes: [
      "O Batismo no Espírito Santo é um sacramento novo que anula o Batismo recebido na infância.",
      "O Batismo no Espírito Santo só pode ser recebido por quem nunca foi batizado.",
      "São a mesma coisa, apenas com nomes diferentes.",
      "Não é um sacramento novo, mas está ordenado ao Batismo sacramental, renovando e atualizando a graça nele recebida.",
    ],
    resposta: 3,
    explicacao: "A efusão do Espírito não substitui nem repete o sacramento: ela renova a graça batismal, desperta o dom do Espírito e nos lança na vida cristã em plenitude.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-25", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "Por que a apostila afirma que se pode receber o Espírito Santo mais de uma vez?",
    opcoes: [
      "Porque, embora o Espírito seja um só, somos chamados a ser continuamente cheios d’Ele, e os Apóstolos experimentaram novas efusões (At 4,31).",
      "Porque cada efusão apaga um pecado diferente.",
      "Porque o sacramento do Batismo pode ser repetido várias vezes.",
      "Porque a Igreja manda repetir o rito todos os anos.",
    ],
    resposta: 0,
    explicacao: "O Espírito é um só, mas a Escritura mostra os Apóstolos sendo novamente cheios do Espírito (At 4,31). Pedimos o Espírito até ficarmos encharcados d’Ele.",
    referencia: "MB1 — Identidade da RCC (Batismo no Espírito Santo)"
  },

  {
    id: "id-26", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "A quem se pode pedir o Batismo no Espírito Santo?",
    opcoes: [
      "Somente ao Papa, que autoriza a efusão.",
      "A qualquer das Pessoas da Santíssima Trindade, pois a Trindade é Una e é Ela quem batiza.",
      "Somente ao Espírito Santo, pois as outras Pessoas não podem atendê-lo.",
      "Somente à Virgem Maria, que intercede por nós.",
    ],
    resposta: 1,
    explicacao: "Jesus é o Batizador, mas a Santíssima Trindade é Una: podemos pedir a efusão ao Pai, ao Filho ou ao Espírito Santo. O Espírito procede do Pai e do Filho, e ambos podem no-lo dar.",
    referencia: "MB1 — Identidade da RCC (Jesus, o Batizador)"
  },

  {
    id: "id-27", modulo: "identidade", tema: "Batismo no Espírito Santo", essencial: false,
    pergunta: "O que a apostila chama de “cultura do merecimento”, e por que ela atrapalha?",
    opcoes: [
      "A valorização do estudo e do trabalho; ela impede a oração.",
      "A tendência a achar que só recebemos os dons de Deus se os merecermos; ela impede que pecadores e pessoas feridas se abram ao amor e aos dons de Deus.",
      "A prática de cobrar taxa pelos sacramentos.",
      "A busca de experiências emocionais nos grupos de oração.",
    ],
    resposta: 1,
    explicacao: "A mentalidade de merecimento nos leva a pensar que Deus só dá seus bens a quem os merece. Mas Deus nos ama porque Ele é amor (1 Jo 4,16), e não porque somos dignos.",
    referencia: "MB1 — Identidade da RCC (Quem pode ser batizado)"
  },

  {
    id: "id-28", modulo: "identidade", tema: "Ofensiva Nacional", essencial: false,
    pergunta: "Qual das alternativas abaixo NÃO corresponde ao que a apostila afirma sobre a unidade?",
    opcoes: [
      "A unidade pode ser alcançada mesmo sem perdão e sem renúncia, desde que todos participem dos mesmos eventos.",
      "A unidade exige renúncia a interesses pessoais, ao orgulho e ao egoísmo.",
      "A unidade é dom e mandamento de Jesus.",
      "Sem unidade, qualquer organismo comete suicídio.",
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
    pergunta: "Quais são as duas dimensões que a Ofensiva Nacional procura unir em vista da salvação de todos os homens e do homem todo?",
    opcoes: [
      "Arrecadar e distribuir.",
      "Cantar e profetizar.",
      "Evangelizar e formar.",
      "Orar e jejuar.",
    ],
    resposta: 2,
    explicacao: "A Ofensiva Nacional visa colocar a Renovação em marcha para evangelizar e formar: anunciar Cristo a todos e cuidar da formação integral dos discípulos.",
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
      "que Jesus foi somente um grande líder humano, elevado por sua sabedoria.",
      "uma devoção restrita à Igreja primitiva, sem sentido para hoje.",
      "a soberania e a divindade de Jesus, que tem direito sobre toda a criação e sobre toda a nossa vida.",
      "apenas um título de cortesia, como “professor”.",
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
    pergunta: "Por que Jesus é chamado de único e perfeito Intercessor junto ao Pai?",
    opcoes: [
      "Porque intercede apenas pelos que já são santos.",
      "Porque vive sempre para interceder por nós (Hb 7,25) e nos apresenta ao Pai com a sua própria humanidade.",
      "Porque a intercessão dos irmãos é proibida pela Escritura.",
      "Porque apenas Ele pode ser invocado pelos fiéis.",
    ],
    resposta: 1,
    explicacao: "Jesus é o único Intercessor que vive sempre para interceder por nós (Hb 7,25). Nossa intercessão e a dos santos participam da sua única mediação.",
    referencia: "MB2 — Jesus, Senhor e Mestre, e Vida no Espírito (A intimidade com Jesus)"
  },

  {
    id: "je-24", modulo: "jesus", tema: "Vida no Espírito", essencial: false,
    pergunta: "Qual afirmação está de acordo com a fé cristã sobre Jesus e o Espírito Santo?",
    opcoes: [
      "O Espírito Santo procede do Pai e do Filho, e é enviado por Jesus para nos conduzir à comunhão com a Trindade.",
      "O Espírito Santo é apenas uma força impessoal.",
      "Jesus e o Espírito Santo são a mesma Pessoa.",
      "O Espírito Santo veio ao mundo para substituir Jesus.",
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
      "Estudar textos acadêmicos de teologia e prestar exames.",
    ],
    resposta: 0,
    explicacao: "A Reunião de Oração existe para louvar o Senhor, proporcionar a experiência do Batismo no Espírito Santo, evangelizar querigmaticamente e construir a comunidade cristã.",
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
    pergunta: "Qual afirmação sobre o que a Reunião de Oração NÃO é está correta?",
    opcoes: [
      "Não deve ser aberta a pessoas afastadas da Igreja.",
      "Não pode ser realizada em paróquias.",
      "Não pode ter louvor nem oração em línguas.",
      "Não é um show de entretenimento, nem deve substituir a Santa Missa ou os sacramentos.",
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
      "Jantar → dansa → despedida.",
      "Leitura → prova escrita → correção.",
      "Pregação → avisos → encerramento.",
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
      "Fazer uma lista pública dos pecados dos outros.",
      "Reconhecer o próprio pecado diante de Deus, pedir perdão e abrir o coração à sua misericórdia.",
      "Cumprir uma formalidade jurídica para evitar processos.",
      "Pagar uma indenização financeira pela própria falta.",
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
    pergunta: "Quais são os quatro princípios da fundamentação bíblica do Grupo de Perseverança, a partir de At 2,42?",
    opcoes: [
      "Jejum, vigília, esmola e peregrinação.",
      "Louvor, dança, pregação e dízimo.",
      "Estudo, trabalho, descanso e lazer.",
      "Doutrina dos Apóstolos, comunhão fraterna, fração do Pão e oração.",
    ],
    resposta: 3,
    explicacao: "O Grupo de Perseverança se fundamenta em quatro princípios: doutrina dos Apóstolos, comunhão fraterna, fração do Pão (Eucaristia e partilha da Palavra) e oração.",
    referencia: "MB3 — Grupo de Oração (O Grupo de Perseverança)"
  },

  {
    id: "gr-22", modulo: "grupo", tema: "Grupo de Perseverança", essencial: false,
    pergunta: "Qual das características abaixo NÃO é apontada como sinal de líder em potencial no Grupo de Perseverança?",
    opcoes: [
      "Mediador, que ajuda a trazer harmonia.",
      "Sintetizador e prático, que reúne ideias e as coloca em ação.",
      "Curioso, que investiga novos caminhos.",
      "Autoritário e centralizador, que decide tudo sozinho sem consultar ninguém.",
    ],
    resposta: 3,
    explicacao: "A apostila destaca como características de líderes em potencial: curioso, mediador, sintetizador, prático e proponente. O autoritarismo centralizador não é sinal de liderança cristã, mas seu oposto.",
    referencia: "MB3 — Grupo de Oração (Líderes em potencial)"
  },

  {
    id: "gr-23", modulo: "grupo", tema: "Condução da Reunião", essencial: false,
    pergunta: "Como o líder do Grupo de Perseverança deve lidar com um assunto controverso levantado pelo grupo?",
    opcoes: [
      "Improvisar uma resposta pessoal, mesmo sem conhecer a doutrina, para não parecer inseguro.",
      "Proibir qualquer pergunta dos participantes.",
      "Responder com ironia para encerrar o assunto.",
      "Apoiar-se na doutrina da Igreja; se não a conhece, sugerir adiar a questão e buscar a resposta correta depois.",
    ],
    resposta: 3,
    explicacao: "O líder nunca deve inventar respostas. Assuntos controversos devem ser apoiados na doutrina da Igreja; desconhecendo-a, adia-se a questão para responder corretamente depois.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-24", modulo: "grupo", tema: "Condução da Reunião", essencial: false,
    pergunta: "Diante do silêncio dos participantes durante a partilha, qual deve ser a atitude do líder?",
    opcoes: [
      "Não temer as pausas: as pessoas precisam de tempo para pensar e o silêncio pode ser fértil.",
      "Pressionar os mais tímidos até que respondam.",
      "Encerrar o grupo imediatamente por falta de participação.",
      "Preencher todo o silêncio falando sem parar.",
    ],
    resposta: 0,
    explicacao: "O líder não deve temer os silêncios: as pausas dão tempo para pensar e podem ser mais proveitosas do que uma discussão apressada.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-25", modulo: "grupo", tema: "Condução da Reunião", essencial: false,
    pergunta: "Qual é a melhor maneira de motivar todos os participantes a contribuir no grupo?",
    opcoes: [
      "O líder falar sozinho durante a maior parte do tempo.",
      "O líder constranger publicamente quem não participa.",
      "O líder ignorar quem costuma ficar calado.",
      "O líder atuar como condutor, e não como professor: acolher as contribuições, fazer perguntas acessíveis e chamar os membros pelo nome.",
    ],
    resposta: 3,
    explicacao: "O papel do líder é o de condutor, não de professor. Ele deve estar atento aos que ainda não contribuíram e dirigir-lhes perguntas fáceis, chamando-os pelo nome, sem constrangimento.",
    referencia: "MB3 — Grupo de Oração (Como lidar com problemas no Grupo de Perseverança)"
  },

  {
    id: "gr-26", modulo: "grupo", tema: "Elementos da Reunião", essencial: false,
    pergunta: "Sobre a oração em línguas na Reunião de Oração, é correto afirmar:",
    opcoes: [
      "É sempre sinal de falta de maturidade espiritual.",
      "Só pode ser feita por sacerdotes.",
      "Edifica quem ora e, quando houver mensagem pública em línguas, precisa ser interpretada para a edificação de todos (1 Cor 14,5.13).",
      "Deve ser proibida, pois não é um dom para os dias de hoje.",
    ],
    resposta: 2,
    explicacao: "A oração em línguas edifica pessoalmente o orante e pode ser derramada sobre a assembleia. Se houver mensagem pública em línguas, deve ser interpretada, para que a comunidade receba edificação (1 Cor 14,5.13).",
    referencia: "MB3 — Grupo de Oração (Elementos da Reunião de Oração)"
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
    pergunta: "Como a apostila de Vida de Oração define a oração?",
    opcoes: [
      "Uma técnica de relaxamento para aliviar o estresse.",
      "Comunicação com Deus: um diálogo de uma relação viva e pessoal, em que o orante fala a Deus e Ele responde.",
      "Um estado de transe em que a pessoa perde a consciência.",
      "A repetição mecânica de fórmulas para cumprir uma obrigação.",
    ],
    resposta: 1,
    explicacao: "A oração é comunicação com Deus, diálogo de uma relação viva e pessoal: o orante fala a Deus e Ele responde; Ele fala ao orante e este responde adequadamente.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-02", modulo: "oracao", tema: "O que é oração", essencial: true,
    pergunta: "Qual é o duplo fundamento da oração apresentado na apostila?",
    opcoes: [
      "Na ordem da criação, o fiel é autossuficiente; na ordem da graça, é servo.",
      "A oração depende apenas do esforço psicológico humano.",
      "Na ordem da criação, o fiel é dependente; na ordem da graça, é filho.",
      "Na ordem da natureza, o fiel é senhor; na ordem da graça, é juiz.",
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
    pergunta: "Complete o pensamento de Santa Teresinha citado na apostila: “A oração é um impulso do coração, é um simples olhar lançado ao céu...”",
    opcoes: [
      "“...uma prática reservada aos religiosos contemplativos.”",
      "“...uma fórmula que deve ser repetida sem distração.”",
      "“...um esforço intelectual para compreender os mistérios divinos.”",
      "“...um grito de reconhecimento e amor no meio da provação ou no meio da alegria.”",
    ],
    resposta: 3,
    explicacao: "Santa Teresinha do Menino Jesus ensina que a oração é um impulso do coração, um simples olhar lançado ao céu, um grito de reconhecimento e amor no meio da provação ou da alegria.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-05", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Segundo Santa Teresa d'Ávila, citada na apostila, oração é:",
    opcoes: [
      "“tratar de amizade, estando muitas vezes a sós, com quem sabemos que nos ama”.",
      "“um dever que basta cumprir com pontualidade”.",
      "“um combate contra as próprias emoções”.",
      "“a leitura de muitos livros espirituais”.",
    ],
    resposta: 0,
    explicacao: "Santa Teresa define a oração como tratar de amizade com Deus: estar a sós com quem sabemos que nos ama. A oração é encontro de amor, não obrigação árida.",
    referencia: "MB4 — Vida de Oração (A oração na vida cristã)"
  },

  {
    id: "or-06", modulo: "oracao", tema: "O que é oração", essencial: false,
    pergunta: "Por que a apostila diz que a relação com o Senhor deve ser “paternal e não patronal”?",
    opcoes: [
      "Porque não é preciso obedecer a Deus.",
      "Porque Deus está distante e indiferente às nossas necessidades.",
      "Porque a oração deve ser feita apenas por padres.",
      "Porque Deus é um Pai amoroso e misericordioso, e não um patrão interesseiro que só cobra resultados.",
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
    pergunta: "Segundo a apostila, qual é o único caminho da oração cristã?",
    opcoes: [
      "A natureza, de onde tudo se origina.",
      "Cristo: a oração cristã só tem acesso ao Pai se for feita “em nome de Jesus”, no Espírito Santo.",
      "Apenas a meditação silenciosa, sem qualquer referência a Jesus.",
      "A oração do Antigo Testamento, que dispensa a mediação de Cristo.",
    ],
    resposta: 1,
    explicacao: "“Não existe outro caminho da oração cristã senão Cristo.” A santa humanidade de Jesus é o caminho pelo qual o Espírito Santo nos ensina a orar ao Pai (CIC 2664).",
    referencia: "MB4 — Vida de Oração (O caminho da oração)"
  },

  {
    id: "or-09", modulo: "oracao", tema: "Formas de oração", essencial: true,
    pergunta: "Qual lista apresenta formas/tipos de oração estudados na apostila?",
    opcoes: [
      "Louvor, ação de graças, adoração, oração em línguas, escuta, súplica, entrega, intercessão e oração de cura.",
      "Somente o terço e a novena.",
      "Apenas a oração em línguas e a profecia.",
      "Apenas a leitura da Bíblia e o jejum.",
    ],
    resposta: 0,
    explicacao: "A apostila apresenta nove tipos de oração: louvor, ação de graças, adoração, oração em línguas, escuta, súplica, entrega, intercessão e cura. Todos podem ser vividos pessoalmente e na assembleia.",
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
      "É uma oração inútil, que deve ser evitada.",
      "É uma técnica aprendida em cursos de dicção.",
      "Só pode ser usada em momentos de tristeza.",
      "É um dom de Deus, expressão de louvor que sai do coração e vai além das palavras humanas; pode abrir o coração à escuta da palavra profética e permanece muitas vezes nos momentos de dificuldade.",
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
    pergunta: "Por que a oração ao Pai é o modelo da oração cristã?",
    opcoes: [
      "Porque Jesus nos ensina a chamar Deus de Pai e a rezar com confiança filial, como no Pai Nosso (Mt 6,9; Lc 11,2).",
      "Porque a oração ao Pai dispensa o Espírito Santo.",
      "Porque a oração cristã deve ser feita apenas ao Pai, sem referência a Jesus.",
      "Porque o Pai é uma força impessoal.",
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
      "Jesus orava apenas uma vez por ano, em Jerusalém.",
    ],
    resposta: 1,
    explicacao: "Jesus viveu unido ao Pai durante toda a sua existência terrestre: retirava-se para rezar, passava noites em oração e buscava o Pai antes de decisões decisivas, como a escolha dos Doze (Lc 6,12-13).",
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
      "Depositar a oração em um horário isolado do domingo e viver o resto da semana sem Deus.",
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
    pergunta: "Qual prática abaixo ajuda a alimentar a vida de oração?",
    opcoes: [
      "Rezar somente em línguas, sem nunca escutar a Palavra.",
      "A leitura orante da Palavra (lectio divina), a Eucaristia, a oração pessoal diária e a oração comunitária.",
      "Ocupar a mente com muitas atividades para não pensar em Deus.",
      "Apenas assistir a vídeos religiosos.",
    ],
    resposta: 1,
    explicacao: "A vida de oração é alimentada pela Palavra de Deus (leitura orante), pela Eucaristia e demais sacramentos, pela oração pessoal fiel e pela oração comunitária, além do silêncio e do serviço.",
    referencia: "MB4 — Vida de Oração (A vida de oração)"
  },

  {
    id: "or-25", modulo: "oracao", tema: "Proposta de vida de oração", essencial: true,
    pergunta: "Qual é a meta da proposta de vida de oração apresentada pela apostila?",
    opcoes: [
      "Ser amigo de Deus: viver em intimidade e confiança com Ele, como Jesus nos revelou (Jo 15,15).",
      "Ter experiências místicas extraordinárias todos os dias.",
      "Cumprir um número fixo de orações para obter recompensas.",
      "Separar-se da comunidade para rezar sozinho.",
    ],
    resposta: 0,
    explicacao: "A proposta de vida de oração é “ser amigo de Deus”: construir uma relação de intimidade e amizade com Ele, organizando a vida com meios concretos de oração, fidelidade e vida comunitária.",
    referencia: "MB4 — Vida de Oração (Proposta de vida de oração: ser amigo de Deus)"
  },

  {
    id: "or-26", modulo: "oracao", tema: "Oração do Senhor", essencial: false,
    pergunta: "Na oração do Pai Nosso, qual é a ordem das petições?",
    opcoes: [
      "Pedimos apenas bens materiais.",
      "Pedimos exclusivamente a condenação dos inimigos.",
      "Primeiro as petições voltadas para a glória do Pai (o nome santificado, o Reino, a sua vontade); depois pedimos o necessário para a vida: o pão, o perdão e a proteção na tentação.",
      "Primeiro pedimos o pão, o perdão e a proteção; depois a glória de Deus.",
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
    id: "ca-04", modulo: "carismas", tema: "Dons infusos e efusos", essencial: false,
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
    pergunta: "Quantos são os carismas efusos estudados na apostila e quais são eles?",
    opcoes: [
      "São sete: sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus.",
      "São três: profecia, cura e línguas.",
      "São nove: línguas, profecia, interpretação, palavra de ciência, palavra de sabedoria, discernimento dos espíritos, cura, fé e milagres (cf. 1 Cor 12,8-10).",
      "São dez: os nove carismas mais o dízimo.",
    ],
    resposta: 2,
    explicacao: "São nove os carismas efusos estudados: línguas, profecia e interpretação; palavra de ciência e palavra de sabedoria; discernimento dos espíritos; cura; fé; milagres. Os sete dons listados na outra opção são os dons infusos do Espírito Santo.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-06", modulo: "carismas", tema: "Dons infusos e efusos", essencial: false,
    pergunta: "Qual das listas abaixo corresponde aos carismas mencionados em 1 Cor 12,8-10?",
    opcoes: [
      "Batismo, confirmação, eucaristia, penitência, unção, ordem e matrimônio.",
      "Palavra de sabedoria, palavra de ciência, fé, cura, milagres, profecia, discernimento dos espíritos, línguas e interpretação.",
      "Sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus.",
      "Amor, alegria, paz, paciência, bondade, fidelidade, mansidão, domínio próprio.",
    ],
    resposta: 1,
    explicacao: "1 Cor 12,8-10 lista os nove carismas: palavra de sabedoria, palavra de ciência, fé, cura, milagres, profecia, discernimento dos espíritos, línguas e interpretação.",
    referencia: "MB5 — Carismas, Dons do Espírito (Carismas)"
  },

  {
    id: "ca-07", modulo: "carismas", tema: "Dom das línguas", essencial: true,
    pergunta: "Quais são as três modalidades do dom das línguas?",
    opcoes: [
      "Ler, escrever e traduzir em línguas.",
      "Louvar, pregar e ensinar em línguas.",
      "Profetizar, curar e interpretar.",
      "Orar, falar e cantar em línguas.",
    ],
    resposta: 3,
    explicacao: "A apostila estuda as três modalidades do carisma da variedade das línguas: o orar, o falar e o cantar em línguas.",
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
      "Porque a tradução só pode ser feita por sacerdotes.",
    ],
    resposta: 1,
    explicacao: "A tradução entende cada palavra e a reescreve em outro idioma. A interpretação das línguas é um impulso espiritual que capta o sentido da mensagem e o comunica de forma concisa, para edificação da comunidade.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-16", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Como pode ocorrer a interpretação das línguas na comunidade?",
    opcoes: [
      "Somente por meio de um tradutor oficial da diocese.",
      "Apenas por escrito e com aprovação do bispo no momento.",
      "Pode vir pela mesma pessoa ou por outra, de forma direta (como uma palavra profética) ou indireta (visualização, recordação de versículos ou fatos).",
      "Nunca ocorre em assembleia.",
    ],
    resposta: 2,
    explicacao: "A interpretação pode vir pela mesma pessoa que falou em línguas ou por outra, de modo direto ou indireto, após a mensagem em línguas e o silêncio de escuta. Deve ser concisa e clara.",
    referencia: "MB5 — Carismas, Dons do Espírito (Interpretação das línguas)"
  },

  {
    id: "ca-17", modulo: "carismas", tema: "Interpretação das línguas", essencial: false,
    pergunta: "Segundo 1 Cor 14, o falar, o orar ou o cantar em línguas só se tornam mensagem profética para a assembleia quando:",
    opcoes: [
      "são repetidos três vezes.",
      "o dirigente autoriza previamente.",
      "há interpretação.",
      "a assembleia grita muito.",
    ],
    resposta: 2,
    explicacao: "“Tanto o falar como o orar e o cantar em línguas só se tornam mensagem profética quando houver interpretação” (1 Cor 14,5.13).",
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
    pergunta: "Segundo a apostila, quais são os três tipos de sabedoria?",
    opcoes: [
      "Sabedoria científica, filosófica e artística.",
      "Sabedoria antiga, medieval e moderna.",
      "Sabedoria infantil, adulta e madura.",
      "Sabedoria humana (adquirida pelo esforço), diabólica (terrena, egoísta — Tg 3,14-15) e divina (dom do Espírito).",
    ],
    resposta: 3,
    explicacao: "A apostila distingue: sabedoria humana, adquirida pelo esforço e pela ciência; sabedoria diabólica, terrena e egoísta (Tg 3,14-15); e sabedoria divina, dom do Espírito Santo.",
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
    pergunta: "Quais são os três tipos de discernimento apresentados na apostila?",
    opcoes: [
      "Natural, sobrenatural e diabólico.",
      "Reflexivo (bom senso), doutrinal (Escritura, Tradição e doutrina) e carismático (1 Cor 12,10).",
      "Físico, emocional e espiritual.",
      "Pessoal, comunitário e litúrgico.",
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
      "Definiu o dogma da infabilidade papal.",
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
    pergunta: "Quais eram as marcas da primeira comunidade cristã descritas em At 2,42-47?",
    opcoes: [
      "Perseverança na doutrina dos apóstolos, na comunhão fraterna, na fração do pão e nas orações, com tudo em comum e alegria.",
      "Isolamento total do mundo e rejeição de qualquer convivência.",
      "Riqueza, poder político e privilégios sociais.",
      "Culto apenas individual, sem vida comunitária.",
    ],
    resposta: 0,
    explicacao: "A primeira comunidade perseverava no ensino dos apóstolos, na comunhão, na fração do pão e nas orações; partilhava os bens e vivia com alegria e simplicidade de coração.",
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
      "A infabilidade do Papa quando fala “ex cathedra” em matéria de fé e moral.",
    ],
    resposta: 3,
    explicacao: "O Vaticano I definiu o primado de jurisdição do Papa e sua infabilidade quando ensina solenemente (ex cathedra) em matéria de fé e costumes.",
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
      "É o Bispo de Roma, sucessor de Pedro, princípio de unidade e sinal visível da comunhão da Igreja, com primado de jurisdição sobre toda a Igreja.",
    ],
    resposta: 3,
    explicacao: "O Papa é o Bispo de Roma, sucessor de Pedro, princípio e fundamento visível da unidade da Igreja. Recebeu o primado de jurisdição e, quando fala ex cathedra em fé e costumes, goza da infabilidade.",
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
      "Preparar para o sacramento do Matrimônio exclusivamente.",
      "Perdoar os pecados cometidos depois do Batismo.",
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
    pergunta: "Qual documento de João Paulo II trata da vocação e missão dos leigos na Igreja e no mundo, destacada na apostila de Igreja?",
    opcoes: [
      "Fides et Ratio (1998).",
      "Christifideles Laici (1988).",
      "Rerum Novarum (1891).",
      "Humanae Vitae (1968).",
    ],
    resposta: 1,
    explicacao: "A exortação apostólica Christifideles Laici (1988) apresenta a vocação dos leigos à santidade e sua missão no mundo, como protagonistas da evangelização e da transformação das realidades temporais.",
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
    pergunta: "O que a criação de Eva como companheira de Adão (Gn 2,18) revela sobre o ser humano?",
    opcoes: [
      "Que o homem foi feito para viver isolado.",
      "Que a mulher é inferior ao homem.",
      "Que o homem é um ser relacional: “Não é bom que o homem esteja só”; foi feito para a comunhão com Deus, consigo mesmo, com os outros e com a criação.",
      "Que as relações humanas são apenas uma necessidade social, sem valor espiritual.",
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
      "A autossuficiência, vivendo sem depender de ninguém.",
    ],
    resposta: 0,
    explicacao: "Deus criou o homem para a comunhão com Ele. Santo Agostinho resume: “Fizeste-nos para ti, Senhor, e o nosso coração está inquieto enquanto não repousa em ti” (Confissões I,1).",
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
    pergunta: "Quais meios alimentam a união com Deus na vida cotidiana?",
    opcoes: [
      "O afastamento da comunidade e do serviço ao próximo.",
      "O acúmulo de bens materiais.",
      "Apenas experiências emocionais isoladas.",
      "A oração, a Palavra, os sacramentos (sobretudo a Eucaristia) e a caridade.",
    ],
    resposta: 3,
    explicacao: "A união com Deus é alimentada pela oração, pela Palavra, pelos sacramentos e pela caridade. É uma relação viva que se expressa em todos os âmbitos da vida.",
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
    pergunta: "A conversão, segundo a Formação Humana, é:",
    opcoes: [
      "Um processo contínuo de despojar-se do homem velho e revestir-se do homem novo, que dura a vida inteira.",
      "Uma emoção passageira de um encontro.",
      "Um esforço exclusivamente humano, sem graça de Deus.",
      "Um evento único, que dispensa o crescimento posterior.",
    ],
    resposta: 0,
    explicacao: "A conversão não é um fato isolado, mas um caminho: todos os dias somos chamados a renunciar ao homem velho, curar as feridas e crescer na graça e nas virtudes.",
    referencia: "FH1 — O homem novo em Cristo"
  },

  {
    id: "fh1-16", modulo: "fh1", tema: "O homem novo em Cristo", essencial: false,
    pergunta: "O que o homem novo é chamado a ser para os outros e para o mundo?",
    opcoes: [
      "Alguém que se esconde para não ser questionado.",
      "Um juiz implacável que condena a todos.",
      "Sal da terra e luz do mundo, transformando o ambiente em que vive pelo testemunho e pelo amor.",
      "Uma pessoa indiferente às necessidades dos outros.",
    ],
    resposta: 2,
    explicacao: "O homem novo não guarda a graça para si: torna-se sal e luz (Mt 5,13-16), levando a presença de Cristo ao trabalho, à família, à sociedade e à cultura.",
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
      "“Cumpri todas as tradições dos antigos” (cf. Mc 7,8).",
      "“Amai os vossos inimigos e rezai pelos que vos perseguem” (Mt 5,44), como único mandamento.",
      "“Dou-vos um mandamento novo: que vos ameis uns aos outros; assim como eu vos amei, que também vos ameis uns aos outros” (Jo 13,34-35).",
    ],
    resposta: 3,
    explicacao: "O mandamento novo de Jesus é o amor mútuo segundo o seu próprio modo de amar. É pelo amor que os discípulos serão reconhecidos (Jo 13,34-35).",
    referencia: "FH2 — Vida Fraterna"
  },

  {
    id: "fh2-02", modulo: "fh2", tema: "Vida Fraterna", essencial: true,
    pergunta: "Como era descrita a comunidade primitiva de Jerusalém?",
    opcoes: [
      "“A multidão dos fiéis era um só coração e uma só alma” (At 4,32), perseverando na doutrina dos apóstolos, na comunhão, na fração do pão e nas orações.",
      "Uma comunidade dividida por grupos rivais.",
      "Um grupo que se reunia apenas uma vez por ano.",
      "Um grupo isolado, sem partilha de bens.",
    ],
    resposta: 0,
    explicacao: "A comunidade de Jerusalém (At 2,42-47; 4,32-35) é o modelo da vida fraterna: um só coração e uma só alma, partilha dos bens, oração e ensino dos apóstolos.",
    referencia: "FH2 — Vida Fraterna"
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
      "É a voz interior que aplica a lei moral aos casos concretos; deve ser formada, educada e iluminada pela verdade (CIC 1778-1782).",
      "É um sentimento passageiro que não precisa de formação.",
      "É o conjunto de opiniões da maioria das pessoas.",
      "É um tribunal que condena sem apelo; por isso deve ser ignorada.",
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
    pergunta: "A caridade cristã é apenas um sentimento?",
    opcoes: [
      "Não, mas se limita a palavras bonitas.",
      "Sim: basta sentir algo bom pelas pessoas.",
      "Sim: é uma emoção que não pode ser vivida no cotidiano.",
      "Não: é o amor de Deus derramado em nossos corações pelo Espírito (Rm 5,5), que se traduz em ação concreta e fidelidade no amor a Deus e aos irmãos.",
    ],
    resposta: 3,
    explicacao: "A caridade é ação concreta: “A fé sem obras é morta” (Tg 2,14-17). Ela começa em casa, na comunidade e no Grupo de Oração, e se abre aos necessitados.",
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
      "“Tudo me é permitido” (1 Cor 6,12).",
      "“Quem quiser salvar a sua vida, perdê-la-á; mas quem perder a sua vida por minha causa, salvá-la-á” (Mt 16,25; Mc 8,35).",
      "“O sábado foi feito para o homem” (Mc 2,27).",
      "“Ai dos que riem agora” (Lc 6,25).",
    ],
    resposta: 1,
    explicacao: "Seguir Cristo exige renúncias: deixar tudo o que impede o Reino (Mc 8,35). O paradoxo evangélico é que somente quem perde a própria vida por Cristo a encontra em plenitude.",
    referencia: "Encontro com Deus — Renúncias necessárias"
  },

  {
    id: "re-05", modulo: "retiros", tema: "Encontro com Deus", essencial: false,
    pergunta: "Qual afirmativa sobre o amor de Deus é verdadeira?",
    opcoes: [
      "Deus é um juiz indiferente, preocupado apenas em punir.",
      "Deus é amor (1 Jo 4,8), ama-nos sem condições e nos amou primeiro; aceitar esse amor cura a imagem distorcida de Deus.",
      "O amor de Deus depende dos nossos méritos e do nosso desempenho religioso.",
      "Deus só ama quem é perfeito e nunca erra.",
    ],
    resposta: 1,
    explicacao: "“Deus é amor” (1 Jo 4,8) e nos amou primeiro (1 Jo 4,19). A experiência desse amor é a base de toda a vida cristã e o remédio para imagens feridas de Deus.",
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
    pergunta: "Quais são as dimensões do amor humano apresentadas no Encontro com Deus?",
    opcoes: [
      "Amar a Deus, amar a si mesmo de modo saudável e amar ao próximo (Mt 22,37-39), nas dimensões de eros, philia e ágape.",
      "Amar apenas quando há emoção e reciprocidade.",
      "Amar somente os pobres e afastar-se dos familiares.",
      "Amar apenas os que nos amam.",
    ],
    resposta: 0,
    explicacao: "O Encontro com Deus apresenta as dimensões do amor: a Deus, a si mesmo e ao próximo (Mt 22,37-39). O amor humano — eros, philia e ágape — é assumido e purificado pela caridade.",
    referencia: "Encontro com Deus — Dimensões do amor humano"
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
    pergunta: "Qual psicólogo é citado na apostila de Formação Humana com a hierarquia das necessidades?",
    opcoes: [
      "Abraham Maslow.",
      "Carl Jung.",
      "Sigmund Freud.",
      "Jean Piaget.",
    ],
    resposta: 0,
    explicacao: "Maslow apresentou a hierarquia das necessidades: fisiológicas, segurança, afeto/pertença e estima, autorrealização. A apostila lembra que Deus é quem plenifica as carências mais profundas do coração.",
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
    id: "fh1-27", modulo: "fh1", tema: "Iluminando a mente", essencial: true,
    pergunta: "Qual exortação de São Paulo, em Rm 12,2, orienta a renovação da mente?",
    opcoes: [
      "“Conformai-vos às mentalidades do mundo presente.”",
      "“Não vos conformeis com este mundo, mas transformai-vos pela renovação da mente, para discernirdes qual é a vontade de Deus.”",
      "“Guardai a mente fechada a qualquer novo aprendizado.”",
      "“Basta seguir a opinião da maioria para acertar.”"
    ],
    resposta: 1,
    explicacao: "Rm 12,2 mostra que a mente iluminada não se deixa moldar pelo “espírito do mundo”, mas é transformada para discernir a vontade de Deus: o que é bom, agradável e perfeito.",
    referencia: "FH1 — Iluminando a mente (Rm 12,2)"
  },

  {
    id: "fh1-28", modulo: "fh1", tema: "O homem novo em Cristo", essencial: true,
    pergunta: "O que expressa a afirmação de São Paulo: “Já não sou eu que vivo, é Cristo que vive em mim” (Gl 2,20)?",
    opcoes: [
      "Que o cristão deixa de ter identidade própria e vontade.",
      "Que a vida cristã dispensa a graça e o esforço pessoal.",
      "Que Cristo substitui o homem, que não precisa mais decidir nada.",
      "Que o homem novo vive pela fé em Cristo e deixa que Ele viva e reine em sua vida."
    ],
    resposta: 3,
    explicacao: "O homem novo não perde a própria personalidade: é transformado pela graça e vive pela fé em Cristo, deixando que Ele seja o centro de sua vida (Gl 2,20).",
    referencia: "FH1 — O homem novo em Cristo (Gl 2,20)"
  },

  {
    id: "fh1-29", modulo: "fh1", tema: "Iluminando a mente", essencial: true,
    pergunta: "Segundo a Formação Humana 1, o que coopera para a iluminação da mente?",
    opcoes: [
      "Apenas a experiência pessoal, sem estudo nem doutrina.",
      "O estudo, a leitura, a formação doutrinal e a vida de oração, pois a fé e a razão não se opõem.",
      "Somente o sentimento religioso, evitando perguntas e reflexão.",
      "O afastamento de todo conhecimento humano para evitar dúvidas."
    ],
    resposta: 1,
    explicacao: "A fé e a razão caminham juntas (Fides et Ratio): o estudo, a leitura, a formação doutrinal e a oração cooperam para uma mente iluminada pela verdade.",
    referencia: "FH1 — Iluminando a mente (Fides et Ratio)"
  },

  {
    id: "fh1-30", modulo: "fh1", tema: "O homem novo em Cristo", essencial: true,
    pergunta: "Quais frutos do Espírito (Gl 5,22-23) o homem novo é chamado a assumir?",
    opcoes: [
      "Riqueza, prestígio, poder e influência.",
      "Medo, tristeza, isolamento e desconfiança.",
      "Amor, alegria, paz, paciência, benignidade, bondade, fidelidade, mansidão e domínio próprio.",
      "Orgulho, competitividade, impaciência e inveja."
    ],
    resposta: 2,
    explicacao: "O homem novo deixa-se conduzir pelo Espírito e produz seus frutos (Gl 5,22-23), que se tornam sinais concretos da vida nova em Cristo.",
    referencia: "FH1 — O homem novo em Cristo (Gl 5,22-23)"
  },

  {
    id: "fh1-31", modulo: "fh1", tema: "Vocação à união com Deus", essencial: true,
    pergunta: "Para que Deus criou o ser humano, segundo a Formação Humana 1?",
    opcoes: [
      "Para a comunhão com Ele, a felicidade e a vida eterna — não para a frustração.",
      "Para viver isolado dos outros e de Deus.",
      "Para acumular bens e buscar apenas realizações materiais.",
      "Para uma vida sem sentido, entregue ao acaso."
    ],
    resposta: 0,
    explicacao: "Deus não criou o homem para a frustração, mas para a comunhão com Ele, para a felicidade e a vida eterna; essa vocação se vive já nesta terra pela graça.",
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
    pergunta: "Segundo At 2,42, em que a comunidade primitiva perseverava?",
    opcoes: [
      "Apenas em reuniões sociais e refeições.",
      "No ensino dos apóstolos, na comunhão fraterna, na fração do pão e nas orações.",
      "Na busca de privilégios e cargos dentro da comunidade.",
      "Em práticas individuais, sem vida comunitária."
    ],
    resposta: 1,
    explicacao: "A comunidade primitiva é modelo de vida fraterna: perseverava no ensino dos apóstolos, na comunhão, na fração do pão e nas orações (At 2,42), tendo “um só coração e uma só alma”.",
    referencia: "FH2 — Vida Fraterna (At 2,42)"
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
    pergunta: "Qual atitude demonstra limites e relacionamentos sadios na vida afetiva?",
    opcoes: [
      "Anular a própria vontade para agradar sempre ao outro.",
      "Controlar a vida e as escolhas do outro por ciúme.",
      "Depender totalmente da aprovação alheia para ser feliz.",
      "Saber dizer “não”, estabelecer vínculos livres e responsáveis, respeitar a liberdade do outro e evitar dependências afetivas e possessividade."
    ],
    resposta: 3,
    explicacao: "Relações sadias exigem liberdade e responsabilidade. Saber dizer “não” e respeitar a liberdade do outro evita dependências afetivas e possessividade.",
    referencia: "FH2 — Afetividade na vida fraterna (limites e relacionamentos sadios)"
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
    pergunta: "Qual afirmação sobre a liberdade cristã está de acordo com a Formação Humana 2?",
    opcoes: [
      "A liberdade cresce no amor e na verdade; é a capacidade de escolher o bem com responsabilidade, e não um pretexto para o mal.",
      "Liberdade é fazer tudo o que se quer, sem consequências nem responsabilidade.",
      "O cristão não tem liberdade, pois deve obedecer a regras.",
      "A liberdade depende apenas das circunstâncias externas."
    ],
    resposta: 0,
    explicacao: "A moral cristã é uma moral da liberdade responsável: a liberdade é a capacidade de escolher entre o bem e o mal, com responsabilidade, e cresce no amor e na verdade.",
    referencia: "FH2 — Ética e moral na vida fraterna (liberdade)"
  },

  {
    id: "fh2-32", modulo: "fh2", tema: "Vida fraterna em sociedade", essencial: false,
    pergunta: "Como o cristão leigo é chamado a viver sua fé na sociedade, segundo a Formação Humana 2?",
    opcoes: [
      "Afastando-se do mundo e das realidades temporais.",
      "Deixando a transformação da sociedade apenas aos governantes.",
      "Como sal e luz no mundo: família, trabalho, escola, política, meios de comunicação e redes sociais.",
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
    explicacao: "Motivação é a causa de determinado tipo de conduta: não existe comportamento sem motivo. Existem motivações conscientes e inconscientes, saudáveis e doentias; o amor é o motivo mais elevado e transformador.",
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
    id: "re-31", modulo: "retiros", tema: "Encontro com os outros", essencial: false,
    pergunta: "Qual atitude NÃO corresponde à “linguagem dos sentimentos” ensinada no Encontro com os outros?",
    opcoes: [
      "Nomear os próprios sentimentos e necessidades.",
      "Comunicar o que se sente sem agredir o outro.",
      "Explodir de raiva e acusar o outro para impor o que sente.",
      "Falar a verdade no amor (Ef 4,15)."
    ],
    resposta: 2,
    explicacao: "A linguagem dos sentimentos ensina a nomear o que se sente e comunicá-lo sem agredir, falando a verdade no amor. Explodir e acusar não é comunicação cristã.",
    referencia: "Encontro com os outros — A linguagem dos sentimentos"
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
  }
];
