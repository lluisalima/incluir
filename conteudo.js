// ── CONTEÚDO DO PORTAL ──
// Cada guia é um objeto. Para editar: mude o texto, salve, suba pro GitHub.
// A mãe da Luisa revisa: cada guia tem o bloco "na_pratica" com a experiência dela.

const CATEGORIAS = [
  { id: "crises", nome: "Crises e comportamento", desc: "O que fazer na hora da crise, como prevenir gatilhos e entender o que a criança está comunicando." },
  { id: "aprendizado", nome: "Aprendizado", desc: "Alfabetização, atenção, adaptação de atividades e como usar os interesses da criança a favor." },
  { id: "descobrindo", nome: "Descobrindo a criança", desc: "Hiperfoco, gostos, potências e como enxergar a criança além do diagnóstico." },
  { id: "jogos", nome: "Jogos e brincadeiras", desc: "Jogos por perfil sensorial, com sugestões de onde comprar no Brasil." },
  { id: "livros", nome: "Livros", desc: "Livros por idade e momento: diagnóstico, irmãos, escola e identidade." },
  { id: "telas", nome: "Telas e celular", desc: "Quando introduzir, limites que funcionam e apps recomendados por idade." },
  { id: "escola", nome: "Na escola", desc: "Direitos, adaptações e o que fazer quando a escola não está preparada." },
];

const GUIAS = [
  {
    slug: "crise-agora",
    categoria: "crises",
    trilha: ["pais", "professores"],
    titulo: "A criança está em crise agora: o que fazer nos próximos 10 minutos",
    resumo: "Meltdown não é birra. Guia passo a passo para o momento da crise — o que fazer, o que não fazer e como ajudar a criança a voltar ao equilíbrio.",
    tempo_leitura: "6 min",
    conteudo: [
      {
        tipo: "alerta",
        texto: "Primeiro, o mais importante: uma crise (meltdown) não é birra, manha ou desafio. É uma sobrecarga do sistema nervoso — a criança não está no controle e não consegue \"parar se quiser\". Nada do que você disser nesse momento vai ser processado como lição. O objetivo agora não é educar: é reduzir a sobrecarga."
      },
      {
        tipo: "h2",
        texto: "Passo a passo no momento da crise"
      },
      {
        tipo: "passos",
        itens: [
          "Baixe a sua própria energia. Fale baixo, devagar e pouco. A criança em crise capta o seu estado — se você se desespera, ela afunda mais.",
          "Reduza os estímulos. Abaixe luzes se puder, afaste barulho, peça para outras pessoas saírem de perto. Menos gente olhando, menos entrada sensorial.",
          "Afaste perigos. Sem puxar ou segurar com força, guie a criança para longe de objetos que possam machucar — dela ou dos outros.",
          "Use pouquíssimas palavras. Frases de 2 a 4 palavras, no máximo: \"Estou aqui\", \"Você está segura\". Nada de perguntas, explicações ou ameaças.",
          "Não tente abraçar ou conter, a menos que haja risco real de lesão. Para muitas crianças autistas, toque durante a crise aumenta a sobrecarga.",
          "Espere. A crise tem começo, pico e fim. Sua presença calma é a âncora — não há atalho."
        ]
      },
      {
        tipo: "h2",
        texto: "O que NÃO fazer"
      },
      {
        tipo: "lista_erros",
        itens: [
          "Gritar ou exigir que pare — aumenta a sobrecarga",
          "Fazer perguntas (\"o que foi?\", \"por que você fez isso?\") — ela não consegue responder agora",
          "Ameaçar consequências (\"se não parar, vai ficar sem...\") — não é processado e corrói a confiança",
          "Discutir com outros adultos na frente dela",
          "Tratar como vergonha pública — sua prioridade é a criança, não a plateia"
        ]
      },
      {
        tipo: "h2",
        texto: "Depois da tempestade"
      },
      {
        tipo: "paragrafo",
        texto: "Quando a crise passa, a criança costuma ficar exausta — não é hora de sermão nem de \"conversar sobre o que aconteceu\". Ofereça água, um cantinho quieto, e retome a rotina com calma. A conversa sobre gatilhos e estratégias acontece depois, em momento de calma, nunca no rastro da crise."
      },
      {
        tipo: "h2",
        texto: "Prevenção: a crise começa antes da crise"
      },
      {
        tipo: "paragrafo",
        texto: "Com o tempo, você vai perceber sinais precursores: balançar mais, tapar os ouvidos, ficar rígida, respostas curtas. Esse é o momento de agir — oferecer pausa, reduzir demanda, antecipar a saída do ambiente. Registrar (mesmo mentalmente) o que aconteceu antes de cada crise revela padrões: horário, barulho, fome, transição brusca. Prevenir vale mais do que qualquer técnica de contenção."
      }
    ],
    na_pratica: "Na escola, o que mais funciona é ter um cantinho combinado antes: um lugar com pouca luz e pouco barulho para onde a criança pode ir quando sente que vai explodir. Quando ela aprende que existe esse refúgio, muitas crises nem acontecem. — Coordenação, rede municipal"
  },
  {
    slug: "hiperfoco",
    categoria: "descobrindo",
    trilha: ["pais", "professores"],
    titulo: "Como descobrir o hiperfoco da criança — e usar a favor do aprendizado",
    resumo: "O interesse intenso não é obsessão a ser combatida: é a porta de entrada para comunicação, alfabetização e autoestima.",
    tempo_leitura: "5 min",
    conteudo: [
      {
        tipo: "paragrafo",
        texto: "Quase toda criança autista tem um ou mais interesses intensos: trens, dinossauros, mapas, números, um desenho específico, lâmpadas, bandeiras de países. Isso é chamado de hiperfoco ou interesse restrito — e durante décadas foi tratado como problema a eliminar. Hoje sabemos o oposto: o hiperfoco é o motor mais poderoso que a criança tem."
      },
      {
        tipo: "h2",
        texto: "Como identificar o hiperfoco"
      },
      {
        tipo: "passos",
        itens: [
          "Observe o que ela escolhe quando ninguém manda. O hiperfoco aparece no tempo livre: o tema para onde ela sempre volta.",
          "Note o que a acalma. Muitas crianças se regulam voltando ao interesse — folhear o mesmo livro de trens, alinhar os mesmos carrinhos.",
          "Repare no vocabulário. Crianças que \"não falam\" de repente dizem frases completas sobre o tema de interesse.",
          "Pergunte à família. O que os pais acham que é mania costuma ser exatamente o hiperfoco.",
          "Dê tempo: às vezes o interesse muda a cada poucos meses. Isso é normal — siga a criança, não o tema."
        ]
      },
      {
        tipo: "h2",
        texto: "Como usar o hiperfoco para ensinar"
      },
      {
        tipo: "paragrafo",
        texto: "O princípio é simples: em vez de tirar a criança do interesse para levá-la ao conteúdo, leve o conteúdo para dentro do interesse."
      },
      {
        tipo: "lista",
        itens: [
          "Alfabetização: se o interesse é dinossauros, as primeiras palavras podem ser nomes de dinossauros — não a cartilha genérica.",
          "Matemática: conte, some e compare usando o tema (quantos vagões, quantas bandeiras, quantos minutos de vídeo).",
          "Escrita: bilhetes, listas e rótulos sobre o interesse têm propósito real para a criança — e propósito é o que sustenta o esforço.",
          "Social: o interesse é a ponte com colegas. Uma criança que sabe tudo de tubarões tem algo valioso para compartilhar.",
          "Rotina: usar o tema como recompensa de transição (\"depois da atividade, 5 minutos do seu tema\") reduz resistência."
        ]
      },
      {
        tipo: "alerta",
        texto: "Cuidado com o erro oposto: transformar o interesse em moeda de chantagem (\"se não fizer, fica sem\"). O hiperfoco é regulador emocional da criança — tirá-lo como punição é como tirar o ar. Use como ponte, nunca como refém."
      }
    ],
    na_pratica: "Tive um aluno que só falava de aviões. A professora começou a montar toda a alfabetização dele em cima de aeroportos, modelos, companhias. Em seis meses ele lia placas e escrevia bilhetes. A família achava que o avião era o problema — era a solução. — Coordenação, rede municipal"
  },
  {
    slug: "telas-sem-culpa",
    categoria: "telas",
    trilha: ["pais"],
    titulo: "Celular e telas: um guia sem culpa, com limites que funcionam",
    resumo: "Telas são, ao mesmo tempo, ferramenta de regulação, janela de interesse e risco de dependência. Como encontrar o equilíbrio para o seu filho.",
    tempo_leitura: "7 min",
    conteudo: [
      {
        tipo: "paragrafo",
        texto: "Poucos temas geram tanta culpa nos pais de crianças autistas quanto telas. A verdade honesta: para muitas dessas crianças, a tela é previsível, silenciosa e controlável — tudo o que o mundo real não é. Demonizar a tela ignora por que ela funciona; liberar sem limite ignora o que ela desloca (sono, movimento, interação). O caminho é estrutura, não proibição."
      },
      {
        tipo: "h2",
        texto: "Regras que funcionam (porque são visíveis e previsíveis)"
      },
      {
        tipo: "passos",
        itens: [
          "Defina horários fixos, não durações vagas. \"Depois do lanche até as 17h\" é processável; \"só um pouquinho\" não é.",
          "Use um timer visual ou relógio que a criança possa ver. O fim da tela não pode ser uma surpresa — surpresa gera crise.",
          "Avise antes de terminar: 10 minutos, 5 minutos, 1 minuto. Transições preparadas doem menos.",
          "Combine o que vem depois. O fim da tela precisa desaguar em algo concreto: \"quando o timer tocar, vamos montar o quebra-cabeça\".",
          "Tela não entra no quarto na hora de dormir. O brilho e a excitação sabotam o sono — e sono ruim piora tudo no dia seguinte."
        ]
      },
      {
        tipo: "h2",
        texto: "Escolhendo o conteúdo"
      },
      {
        tipo: "lista",
        itens: [
          "Prefira apps e jogos com começo, meio e fim sobre feeds infinitos (o rolar sem fim não dá ponto de saída natural).",
          "Siga o hiperfoco: apps de mapas, trens, dinossauros, desenho — a tela pode alimentar o interesse produtivo.",
          "Teste junto antes de entregar: veja se há anúncios, compras internas e estímulo excessivo (cores piscando, sons altos).",
          "YouTube Kids com perfil configurado e autoplay desligado é infinitamente melhor que YouTube aberto."
        ]
      },
      {
        tipo: "h2",
        texto: "Sinais de que passou do ponto"
      },
      {
        tipo: "lista_erros",
        itens: [
          "Crises intensas e crescentes toda vez que a tela acaba",
          "Perda de interesse por tudo que não é tela",
          "Sono piorando progressivamente",
          "Tela sendo usada como único regulador — a criança não desenvolveu nenhuma outra estratégia"
        ]
      },
      {
        tipo: "paragrafo",
        texto: "Se esses sinais aparecerem, não é caso de culpa: é caso de reajuste gradual. Reduza 15 minutos por semana, introduza alternativas sensoriais (piscina, massinha, balanço, música) e, se possível, converse com a equipe que acompanha a criança."
      }
    ],
    na_pratica: "O que vejo dar certo nas famílias é a tela ter lugar marcado no dia, como o almoço. Quando vira moeda de negociação o dia inteiro, a criança vive em função de conquistar tela. Quando é rotina, ela relaxa — e os pais também. — Coordenação, rede municipal"
  },
  {
    slug: "jogos-por-perfil",
    categoria: "jogos",
    trilha: ["pais", "professores"],
    titulo: "Primeiros jogos: o que comprar para cada perfil de criança",
    resumo: "Não existe jogo certo para \"criança autista\" — existe jogo certo para o jeito da sua criança. Guia por perfil sensorial e cognitivo.",
    tempo_leitura: "8 min",
    conteudo: [
      {
        tipo: "paragrafo",
        texto: "Lojas e listas genéricas vendem \"brinquedos para autistas\" como se fosse uma categoria. Mas crianças autistas são radicalmente diferentes entre si: uma busca estímulo intenso, outra foge dele; uma adora encaixe preciso, outra precisa de movimento. Comprar sem observar o perfil é dinheiro jogado fora. Antes de comprar, observe."
      },
      {
        tipo: "h2",
        texto: "Perfil 1: a criança sensorial (busca ou evita sensações)"
      },
      {
        tipo: "lista",
        itens: [
          "Para quem busca textura: massinhas de diferentes densidades, slime, painéis sensoriais de texturas variadas.",
          "Para quem busca pressão: cobertor com peso (regra prática: cerca de 10% do peso da criança), almofadas de apertar, roupas compressivas.",
          "Para quem busca movimento: balanço de porta ou de teto, cama elástica pequena, bola de sentar com alça.",
          "Para quem evita estímulo: o oposto — fones abafadores infantis, óculos escuros, um \"cantinho\" com tenda ou cabana."
        ]
      },
      {
        tipo: "h2",
        texto: "Perfil 2: a criança de sistema e lógica (encaixe, ordem, padrão)"
      },
      {
        tipo: "lista",
        itens: [
          "Blocos de montar com encaixe firme (LEGO clássico ou similares — comece com conjuntos pequenos de 30 a 60 peças).",
          "Quebra-cabeças progressivos: comece com 4 a 6 peças de encaixe de madeira e suba devagar.",
          "Jogos de sequência e padrão: contas para enfiar em fio, torres de encaixe por tamanho, dominós de cores.",
          "Brinquedos de causa e efeito previsível: pistas de bolinha (marble run), engrenagens visíveis."
        ]
      },
      {
        tipo: "h2",
        texto: "Perfil 3: a criança de faz de conta emergente (ou não)"
      },
      {
        tipo: "paragrafo",
        texto: "Muitas crianças autistas não desenvolvem o faz de conta espontâneo na idade esperada — e tudo bem. Não force cozinha de brinquedo se o interesse dela é outro. Se houver interesse emergente por imitação, comece pelo concreto: miniaturas do hiperfoco dela (os trens, os bichos) em cenários simples."
      },
      {
        tipo: "h2",
        texto: "Onde comprar no Brasil"
      },
      {
        tipo: "lista",
        itens: [
          "Shopee e Mercado Livre: os melhores preços para itens sensoriais (massinhas, fidget toys, painéis) — verifique avaliações e fotos de compradores.",
          "Amazon Brasil: boa seleção de quebra-cabeças, marble runs e blocos de montar com entrega rápida.",
          "Lojas de materiais pedagógicos (físicas e online): quebra-cabeças de madeira, jogos de sequência e material Montessori costumam ser mais baratos que em lojas de brinquedo.",
          "Bazares e grupos de pais: brinquedos de qualidade circulam barato em grupos de compra e venda de pais de crianças atípicas.",
          "Faça você mesmo: garrafa sensorial (água + glitter), caixa de texturas com retalhos, túnel de cadeiras com cobertor — custo quase zero e alto valor regulatório."
        ]
      },
      {
        tipo: "alerta",
        texto: "Regra de ouro: apresente um jogo de cada vez, no momento calmo, e deixe a criança explorar do jeito dela — mesmo que \"errado\" aos seus olhos. Alinhar os blocos em vez de empilhar também é brincar. Interesse próprio vale mais que regra de jogo."
      }
    ],
    na_pratica: "Na sala de recursos, os itens mais usados não são os caros: são o cobertor pesado, a garrafa de glitter e os blocos de encaixe. Antes de comprar qualquer coisa, observe o que a criança faz com as mãos quando está tranquila. — Coordenação, rede municipal"
  },
  {
    slug: "professor-sem-treinamento",
    categoria: "escola",
    trilha: ["professores"],
    titulo: "Recebi um aluno autista e não tive treinamento: por onde começar",
    resumo: "Guia de primeiros socorros pedagógicos para professores da rede pública: as cinco atitudes que mudam tudo na primeira semana — e os erros que pioram tudo.",
    tempo_leitura: "7 min",
    conteudo: [
      {
        tipo: "paragrafo",
        texto: "Você não precisa virar especialista em autismo para ser um bom professor para uma criança autista. Precisa de algumas atitudes concretas que cabem na sua realidade: sala cheia, pouco recurso, nenhum curso. Este guia foi escrito para o professor que vai receber o aluno na segunda-feira."
      },
      {
        tipo: "h2",
        texto: "As cinco atitudes que mudam tudo"
      },
      {
        tipo: "passos",
        itens: [
          "Converse com a família antes de qualquer julgamento. Pergunte: o que acalma? O que dispara? Como ela comunica dor, fome, medo? A família é o manual do aluno — e ninguém te entregou esse manual.",
          "Dê previsibilidade visual. Uma rotina do dia em imagens ou palavras no quadro (ou na carteira da criança) reduz a ansiedade mais do que qualquer discurso. Saber o que vem depois é metade da batalha.",
          "Avise antes de mudar. Transições bruscas (trocar de atividade, sair para o pátio) são o momento de maior risco de crise. Um aviso de 5 minutos muda o dia.",
          "Tenha um plano de crise combinado. Para onde ela pode ir? Quem você chama? O que a turma faz enquanto isso? Decida hoje, com calma — não no meio do furacão.",
          "Olhe o que ela faz bem. Registre um ponto forte por semana. Isso muda o seu olhar, muda o olhar da turma e abre a porta do aprendizado."
        ]
      },
      {
        tipo: "h2",
        texto: "Os erros que pioram tudo"
      },
      {
        tipo: "lista_erros",
        itens: [
          "Tratar a criança como \"o problema da sala\" na frente dos colegas — a turma copia o seu olhar",
          "Exigir contato visual (\"olha pra mim quando eu falo\") — para muitas crianças autistas, olhar atrapalha ouvir",
          "Interpretar comportamento como desrespeito: a fuga, o giro, a mão no ouvido são comunicação ou regulação",
          "Isolar como punição — tirar do pátio, mandar para o canto: você remove exatamente as oportunidades de prática social",
          "Esperar que ela se adapte 100% ao ambiente sem que o ambiente se adapte nada a ela"
        ]
      },
      {
        tipo: "h2",
        texto: "Adaptações que custam zero reais"
      },
      {
        tipo: "lista",
        itens: [
          "Carteira perto de você e longe da porta/janela (menos estímulo e distração)",
          "Instruções em etapas curtas: uma ordem de cada vez, por escrito quando possível",
          "Tempo extra em atividades e avaliações — não é privilégio, é acesso",
          "Permitir fone abafador em momentos barulhentos (aula vaga, festa, recreio)",
          "Um colega \"parceiro\" voluntário para transições e trabalhos em grupo"
        ]
      },
      {
        tipo: "paragrafo",
        texto: "E um lembrete honesto: você vai errar. Todo professor erra com todo aluno. O que a criança autista precisa não é de um professor perfeito — é de um professor que observa, ajusta e não desiste dela."
      }
    ],
    na_pratica: "Quando um professor me diz \"não sei lidar com esse aluno\", minha primeira pergunta é sempre: você já conversou meia hora com a mãe dele? Em dez anos, essa meia hora resolveu mais casos do que qualquer curso. — Coordenação, rede municipal"
  }
];

// ── Para referência futura (não renderizado): estrutura de guia
// tipo: "paragrafo" | "h2" | "lista" | "lista_erros" | "passos" | "alerta"
// trilha: ["pais"] | ["professores"] | ["pais","professores"]
