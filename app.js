const STORAGE_KEY = "plan_ingles_6_meses_v5";

const PHASE_META = {
  1: { title: "2. Checklist de la Fase 1 (Meses 1–2 • Días 1–60)", range: "Días 1–60", start: 1, end: 60 },
  2: { title: "2. Checklist de la Fase 2 (Meses 2.5–4.5 • Días 61–135)", range: "Días 61–135", start: 61, end: 135 },
  3: { title: "2. Checklist de la Fase 3 (Meses 4.5–6 • Días 136–180)", range: "Días 136–180", start: 136, end: 180 },
  4: { title: "2. Checklist de la Fase 4 (Mes 6 en adelante • Día 181+)", range: "Día 181+", start: 181, end: Infinity }
};

/* =========================================================
   BANCOS DE EJERCICIOS QUE CAMBIAN CADA DÍA (Días 1, 2, 3, 4, 5, 6...)
   Se rotan automáticamente usando el número de día.
   ========================================================= */

const DAILY_PIMSLEUR_SETS = {
  1: [
    {
      topic: "Saludos y presentaciones",
      dialogue: [
        { en: "Excuse me, do you understand English?", es: "Disculpe, ¿entiende inglés?", pron: "eks-kiús mi, du yu an-der-stánd ín-glish" },
        { en: "No, I don't understand English well.", es: "No, no entiendo bien el inglés.", pron: "nou, ai dont an-der-stánd ín-glish uel" },
        { en: "I understand a little.", es: "Entiendo un poco.", pron: "ai an-der-stánd a lí-tol" },
        { en: "Are you from the United States?", es: "¿Eres de Estados Unidos?", pron: "ar yu from de iu-nái-ted stéits" },
        { en: "No, I am from Colombia.", es: "No, soy de Colombia.", pron: "nou, ai am from ko-lóm-bia" },
        { en: "Nice to meet you!", es: "¡Mucho gusto!", pron: "náis tu mit yu" }
      ]
    },
    {
      topic: "Trabajo y rutina diaria",
      dialogue: [
        { en: "Where are you going today?", es: "¿A dónde vas hoy?", pron: "uér ar yu góu-in tu-déi" },
        { en: "I am going to work.", es: "Voy a trabajar.", pron: "ai am góu-in tu uérk" },
        { en: "What time do you start?", es: "¿A qué hora empiezas?", pron: "uat táim du yu start" },
        { en: "I start at seven in the morning.", es: "Empiezo a las siete de la mañana.", pron: "ai start at sé-ven in de mór-nin" },
        { en: "I finish at five in the afternoon.", es: "Termino a las cinco de la tarde.", pron: "ai fí-nish at fáiv in de af-ter-nún" },
        { en: "Today is a busy day.", es: "Hoy es un día ocupado.", pron: "tu-déi is a bí-zi dei" }
      ]
    },
    {
      topic: "Comida, agua y pedidos",
      dialogue: [
        { en: "I would like to drink some water, please.", es: "Me gustaría tomar un poco de agua, por favor.", pron: "ai uud láik tu drink sam uó-ter, plis" },
        { en: "Are you hungry?", es: "¿Tienes hambre?", pron: "ar yu ján-gri" },
        { en: "Yes, I want to eat something.", es: "Sí, quiero comer algo.", pron: "yes, ai uánt tu it sám-zin" },
        { en: "Do you want coffee or tea?", es: "¿Quieres café o té?", pron: "du yu uánt kó-fi or ti" },
        { en: "Coffee, please. Not too much sugar.", es: "Café, por favor. No mucha azúcar.", pron: "kó-fi, plis. not tu mach shú-gar" },
        { en: "The check, please.", es: "La cuenta, por favor.", pron: "de chek, plis" }
      ]
    },
    {
      topic: "Direcciones y ubicación",
      dialogue: [
        { en: "Excuse me, where is the bank?", es: "Disculpe, ¿dónde está el banco?", pron: "eks-kiús mi, uér is de bank" },
        { en: "It is near the park.", es: "Está cerca del parque.", pron: "it is nir de park" },
        { en: "Go straight and turn right.", es: "Siga derecho y gire a la derecha.", pron: "gou stréit and térn ráit" },
        { en: "Is it far from here?", es: "¿Está lejos de aquí?", pron: "is it far from jir" },
        { en: "No, it's just five minutes away.", es: "No, está a solo cinco minutos.", pron: "nou, its yast fáiv mí-nits a-uéi" },
        { en: "Thank you very much!", es: "¡Muchas gracias!", pron: "zenk yu vé-ri mach" }
      ]
    },
    {
      topic: "Números, precios y compras",
      dialogue: [
        { en: "How much is this?", es: "¿Cuánto cuesta esto?", pron: "jau mach is dis" },
        { en: "It is fifteen dollars.", es: "Son quince dólares.", pron: "it is fif-tín dó-lars" },
        { en: "That is a good price.", es: "Es un buen precio.", pron: "dat is a gud práis" },
        { en: "Do you have something smaller?", es: "¿Tienes algo más pequeño?", pron: "du yu jav sám-zin smó-ler" },
        { en: "I will take it.", es: "Me lo llevo.", pron: "ai uil teik it" },
        { en: "Do you accept cards?", es: "¿Aceptan tarjetas?", pron: "du yu ak-sépt kards" }
      ]
    },
    {
      topic: "Familia y planes de fin de semana",
      dialogue: [
        { en: "Do you have any plans for tomorrow?", es: "¿Tienes planes para mañana?", pron: "du yu jav é-ni plans for tu-mó-rou" },
        { en: "I am going to visit my family.", es: "Voy a visitar a mi familia.", pron: "ai am góu-in tu ví-zit mai fá-mi-li" },
        { en: "My wife likes music a lot.", es: "A mi esposa le gusta mucho la música.", pron: "mai uáif láiks miú-zik a lot" },
        { en: "We want to watch a movie tonight.", es: "Queremos ver una película esta noche.", pron: "ui uánt tu uach a mú-vi tu-náit" },
        { en: "What time should we leave?", es: "¿A qué hora deberíamos salir?", pron: "uat táim shud ui liv" },
        { en: "Let's go at six o'clock.", es: "Vamos a las seis en punto.", pron: "lets gou at siks o-klók" }
      ]
    }
  ],
  2: [
    {
      topic: "Planes y citas",
      dialogue: [
        { en: "What are you doing tonight?", es: "¿Qué vas a hacer esta noche?", pron: "uat ar yu dú-in tu-náit" },
        { en: "I'm going to have dinner with my wife.", es: "Voy a cenar con mi esposa.", pron: "aim góu-in tu jav dí-ner uiz mai uáif" },
        { en: "Can we meet tomorrow at nine?", es: "¿Podemos vernos mañana a las nueve?", pron: "kan ui mit tu-mó-rou at náin" },
        { en: "Sure, that works for me.", es: "Claro, me sirve.", pron: "shur, dat uérks for mi" },
        { en: "Let's leave in ten minutes.", es: "Salgamos en diez minutos.", pron: "lets liv in ten mí-nits" }
      ]
    },
    {
      topic: "Hablar del pasado",
      dialogue: [
        { en: "What did you do yesterday?", es: "¿Qué hiciste ayer?", pron: "uat did yu du yés-ter-dei" },
        { en: "I worked all morning.", es: "Trabajé toda la mañana.", pron: "ai uérkt ol mór-nin" },
        { en: "I'm sorry, I was busy yesterday.", es: "Lo siento, estuve ocupado ayer.", pron: "aim só-ri, ai uas bí-zi yés-ter-dei" },
        { en: "Did you enjoy the trip?", es: "¿Disfrutaste el viaje?", pron: "did yu en-yói de trip" },
        { en: "Yes, it was amazing!", es: "¡Sí, fue increíble!", pron: "yes, it uas a-méi-zin" }
      ]
    },
    {
      topic: "Pedir ayuda y aclaraciones",
      dialogue: [
        { en: "Could you say that again, please?", es: "¿Podrías repetir eso, por favor?", pron: "kud yu sei dat a-guén, plis" },
        { en: "Could you speak a bit slower?", es: "¿Podrías hablar un poco más despacio?", pron: "kud yu spik a bit slóu-er" },
        { en: "How do you say this in English?", es: "¿Cómo se dice esto en inglés?", pron: "jau du yu sei dis in ín-glish" },
        { en: "What does that word mean?", es: "¿Qué significa esa palabra?", pron: "uat das dat uérd min" },
        { en: "Oh, now I get it!", es: "¡Ah, ahora lo entiendo!", pron: "ou, nau ai guet it" }
      ]
    },
    {
      topic: "Viajes y transporte",
      dialogue: [
        { en: "How long does it take to get there?", es: "¿Cuánto tiempo toma llegar allá?", pron: "jau lon das it teik tu guet der" },
        { en: "It takes about two hours by car.", es: "Toma unas dos horas en carro.", pron: "it teiks a-báut tu áu-ers bai kar" },
        { en: "Do you want to go by motorcycle?", es: "¿Quieres ir en moto?", pron: "du yu uánt tu gou bai móu-ter-sai-kol" },
        { en: "The weather looks great today.", es: "El clima se ve genial hoy.", pron: "de ué-der luks gréit tu-déi" },
        { en: "Have a safe trip!", es: "¡Que tengas un buen viaje!", pron: "jav a séif trip" }
      ]
    }
  ],
  3: [
    {
      topic: "Fluidez y ritmo natural",
      dialogue: [
        { en: "Consistency every day matters more than speed.", es: "La constancia diaria importa más que la velocidad.", pron: "kon-sís-ten-si év-ri dei má-ters mor dan spid" },
        { en: "I'm getting used to listening without subtitles.", es: "Me estoy acostumbrando a escuchar sin subtítulos.", pron: "aim gué-tin iúst tu lí-se-nin uiz-áut sáb-tai-tols" },
        { en: "I'll let you know as soon as I arrive.", es: "Te aviso tan pronto como llegue.", pron: "ail let yu nou as sun as ai a-ráiv" },
        { en: "It took me a while to understand it.", es: "Me tomó un rato entenderlo.", pron: "it tuk mi a uáil tu an-der-stánd it" }
      ]
    },
    {
      topic: "Opiniones y explicaciones",
      dialogue: [
        { en: "Could you explain it in a different way?", es: "¿Podrías explicarlo de otra manera?", pron: "kud yu eks-pléin it in a dí-fe-rent uéi" },
        { en: "That makes a lot of sense to me.", es: "Eso tiene mucho sentido para mí.", pron: "dat meiks a lot of sens tu mi" },
        { en: "From my point of view, it's better to start early.", es: "Desde mi punto de vista, es mejor empezar temprano.", pron: "from mai point of viu, its bé-ter tu start ér-li" },
        { en: "I've been practicing English for four months.", es: "He estado practicando inglés por cuatro meses.", pron: "aiv bin prák-ti-sin ín-glish for for manz" }
      ]
    },
    {
      topic: "Expresiones de uso diario",
      dialogue: [
        { en: "Let's take a break and continue later.", es: "Tomemos un descanso y seguimos más tarde.", pron: "lets teik a breik and kon-tí-niu léi-ter" },
        { en: "I'm running a little late today.", es: "Hoy voy un poco tarde.", pron: "aim rá-nin a lí-tol leit tu-déi" },
        { en: "No worries, take your time.", es: "No te preocupes, tómate tu tiempo.", pron: "nou ué-ris, teik yor táim" },
        { en: "Let me double check that for you.", es: "Déjame revisar eso dos veces por ti.", pron: "let mi dá-bol chek dat for yu" }
      ]
    }
  ]
};

const SERIES_FOCUS_BY_DAY = [
  "Atrapa 5 saludos y despedidas reales.",
  "Anota 2 frases que usen para pedir algo o agradecer.",
  "Fíjate en cómo pronuncian 'gonna', 'wanna' o 'gotta'.",
  "Escoge 1 escena corta y repite 2 líneas imitando el tono.",
  "Cuenta cuántas palabras básicas (the, go, want, know) reconoces.",
  "Resume en voz alta de qué trató el episodio en 1 oración."
];

const SONGS_FOCUS_BY_DAY = [
  "Enfócate en canciones lentas y claras para captar cada vocal.",
  "Canta el coro completo 2 veces sin pausar la pista.",
  "Subraya 3 verbos que escuches repetidos en la letra.",
  "Intenta unir las palabras tal como lo hace el cantante (connected speech).",
  "Escucha 1 canción sin ver la letra y luego compruébala.",
  "Elige tu verso favorito y léelo en voz alta como un poema."
];

const VOCAB_FOCUS_BY_DAY = [
  "Repasa pronunciación en voz alta 3 veces por palabra.",
  "Crea 1 oración corta personal usando 3 palabras de la lista.",
  "Tapa la traducción al español y dime el significado rápido.",
  "Tapa la palabra en inglés y recuérdala viendo el español.",
  "Escribe en tu libreta las 2 palabras que más te cuestan hoy.",
  "Haz un repaso rápido mezclando palabras viejas y nuevas."
];

function pickByDay(arr, day) {
  return arr[(Math.max(1, day) - 1) % arr.length];
}

/* Cada fase suma exactamente 90 minutos (1 hora y media) */
function getPhaseChecklistForDay(phaseNum, day) {
  const pSetList = DAILY_PIMSLEUR_SETS[phaseNum] || DAILY_PIMSLEUR_SETS[1];
  const pSet = pickByDay(pSetList, day);
  const seriesTip = pickByDay(SERIES_FOCUS_BY_DAY, day);
  const songTip = pickByDay(SONGS_FOCUS_BY_DAY, day);
  const vocabTip = pickByDay(VOCAB_FOCUS_BY_DAY, day);

  if (phaseNum === 1) {
    return [
      {
        label: `Día ${day} • Pimsleur: ${pSet.topic} (25 min en voz alta)`,
        minutes: 25,
        type: "pimsleur",
        missionTitle: `Día ${day} • Pimsleur: ${pSet.topic}`,
        objective: "Escucha cada frase, repite en voz alta imitando el ritmo y responde antes de mirar.",
        steps: [
          "Min 0–5: Escucha todas las líneas del diálogo sin leer.",
          "Min 5–18: Repite en voz alta usando el botón 'Oír'.",
          "Min 18–25: Traduce del español al inglés en voz alta."
        ],
        dialogue: pSet.dialogue
      },
      {
        label: `Día ${day} • Serie con subtítulos en español`,
        minutes: 25,
        type: "guide",
        missionTitle: `Día ${day} • Serie (subtítulos en español)`,
        objective: seriesTip,
        steps: [
          "Pon audio en inglés y subtítulos en español.",
          `Reto de hoy: ${seriesTip}`,
          "Anota 2 expresiones útiles en tu pestaña 'Vocabulario y notas'."
        ]
      },
      {
        label: `Día ${day} • 5 a 8 canciones en inglés con letra`,
        minutes: 20,
        type: "guide",
        missionTitle: `Día ${day} • Canciones con letra`,
        objective: songTip,
        steps: [
          "Abre la letra en inglés de tus canciones.",
          `Reto de hoy: ${songTip}`,
          "Sigue el ritmo en voz alta o susurrando."
        ]
      },
      {
        label: `Día ${day} • Practicar las 100 palabras más comunes`,
        minutes: 12,
        type: "guide",
        missionTitle: `Día ${day} • Top 100 palabras`,
        objective: vocabTip,
        steps: [
          "Ve a la pestaña 'Vocabulario y notas' y filtra por 'Top 100'.",
          `Reto de hoy: ${vocabTip}`,
          "Marca con '+' las que ya domines."
        ]
      },
      {
        label: `Día ${day} • Sesión corta opcional en app (Duolingo / LingoDeer)`,
        minutes: 8,
        type: "guide",
        missionTitle: `Día ${day} • Cierre rápido en app`,
        objective: "Mantén la racha diaria sin exceder 8 minutos.",
        steps: [
          "Haz 1 o 2 lecciones rápidas pronunciando en voz alta.",
          "Cierra al cumplir los 8 minutos."
        ]
      }
    ];
  }

  if (phaseNum === 2) {
    return [
      {
        label: `Día ${day} • Pimsleur: ${pSet.topic} (25 min en voz alta)`,
        minutes: 25,
        type: "pimsleur",
        missionTitle: `Día ${day} • Pimsleur Fase 2: ${pSet.topic}`,
        objective: "Responde cada vez más rápido sin traducir palabra por palabra.",
        steps: [
          "Min 0–5: Escucha y responde en voz alta sin leer.",
          "Min 5–18: Repite el diálogo cuidando la entonación.",
          "Min 18–25: Cambia una palabra en cada frase para crear variaciones."
        ],
        dialogue: pSet.dialogue
      },
      {
        label: `Día ${day} • Lección de Assimil + regla de repaso (desde la 51)`,
        minutes: 25,
        type: "guide",
        missionTitle: `Día ${day} • Assimil (Método intuitivo)`,
        objective: "Escucha y lee la lección actual y aplica el repaso automático si superaste la 50.",
        steps: [
          `Hoy trabajas tu Lección ${state.assimilLesson} de Assimil.`,
          state.assimilLesson > 50
            ? `Repaso activo: traduce al inglés la Lección ${state.assimilLesson - 50}.`
            : "Lee la traducción solo cuando no entiendas una frase.",
          "Repite en voz alta imitando la melodía."
        ]
      },
      {
        label: `Día ${day} • Serie con subtítulos en inglés`,
        minutes: 20,
        type: "guide",
        missionTitle: `Día ${day} • Serie (subtítulos en inglés)`,
        objective: seriesTip,
        steps: [
          "Audio en inglés + subtítulos EN INGLÉS.",
          `Reto de hoy: ${seriesTip}`,
          "Anota 3 expresiones nuevas en tu libreta."
        ]
      },
      {
        label: `Día ${day} • Vocabulario hasta 500 palabras`,
        minutes: 12,
        type: "guide",
        missionTitle: `Día ${day} • Base 500 palabras`,
        objective: vocabTip,
        steps: [
          "Abre 'Vocabulario y notas' → filtro 'Base 500'.",
          `Reto de hoy: ${vocabTip}`
        ]
      },
      {
        label: `Día ${day} • Música o app de apoyo`,
        minutes: 8,
        type: "guide",
        missionTitle: `Día ${day} • Refuerzo ligero`,
        objective: songTip,
        steps: [
          `Opción A: ${songTip}`,
          "Opción B: 1 lección corta de repaso en tu app."
        ]
      }
    ];
  }

  if (phaseNum === 3) {
    return [
      {
        label: `Día ${day} • Glossika / fluidez: ${pSet.topic}`,
        minutes: 25,
        type: "pimsleur",
        missionTitle: `Día ${day} • Glossika: ${pSet.topic}`,
        objective: "Automatizar frases completas de conversación real.",
        steps: [
          "Escucha cada frase con 'Oír', repítela 2 veces en voz alta.",
          "Opcional: ve a la pestaña 'Práctica Glossika' para escribir y verificar."
        ],
        dialogue: pSet.dialogue
      },
      {
        label: `Día ${day} • Serie o video en inglés SIN subtítulos`,
        minutes: 30,
        type: "guide",
        missionTitle: `Día ${day} • Inmersión SIN subtítulos`,
        objective: "Entrenar comprensión real por contexto y entonación.",
        steps: [
          "Apaga todos los subtítulos.",
          `Reto de hoy: ${seriesTip}`,
          "Al minuto 15 resume en voz alta qué está ocurriendo."
        ]
      },
      {
        label: `Día ${day} • Vocabulario hacia las 1,000 palabras`,
        minutes: 20,
        type: "guide",
        missionTitle: `Día ${day} • Meta 1,000 palabras`,
        objective: vocabTip,
        steps: [
          "Abre 'Vocabulario y notas' → filtro 'Meta 1,000'.",
          `Reto de hoy: ${vocabTip}`
        ]
      },
      {
        label: `Día ${day} • Curso de perfeccionamiento / pronunciación`,
        minutes: 15,
        type: "guide",
        missionTitle: `Día ${day} • Perfeccionamiento`,
        objective: "Pulir detalles finos de pronunciación y conectores.",
        steps: [
          "Elige un tema (phrasal verbs, sonido 'th', entonación de preguntas).",
          "Graba 1 minuto de tu voz hablando y escúchalo."
        ]
      }
    ];
  }

  return [
    {
      label: `Día ${day} • Intercambio de idiomas (Discord / Tandem / HelloTalk)`,
      minutes: 40,
      type: "guide",
      missionTitle: `Día ${day} • Conversación real`,
      objective: "Hablar con nativos o compañeros en inglés para soltar la fluidez.",
      steps: [
        "Dedica 20 min a hablar en inglés y 20 min a ayudar en español.",
        "Describe ideas con tus palabras si olvidas un término.",
        "Anota 3 frases naturales que escuchaste."
      ]
    },
    {
      label: `Día ${day} • Podcast o radio en inglés`,
      minutes: 30,
      type: "guide",
      missionTitle: `Día ${day} • Podcast / Radio`,
      objective: "Acostumbrar tu oído a acentos reales y velocidad natural.",
      steps: [
        "Escucha un episodio sobre música, tecnología, noticias o entrevistas.",
        "Repite en voz alta alguna frase llamativa del locutor."
      ]
    },
    {
      label: `Día ${day} • Leer noticia o artículo corto y anotar modismos`,
      minutes: 20,
      type: "guide",
      missionTitle: `Día ${day} • Lectura y modismos`,
      objective: "Ampliar vocabulario real y expresiones idiomáticas.",
      steps: [
        "Lee un artículo corto en inglés.",
        "Guarda los modismos nuevos en tu 'Libreta de expresiones'."
      ]
    }
  ];
}

const GLOSSIKA_SENTENCES = [
  { en: "I want to learn English step by step.", es: "Quiero aprender inglés paso a paso." },
  { en: "Consistency every day matters more than speed.", es: "La constancia todos los días importa más que la velocidad." },
  { en: "Can you repeat that a little slower please?", es: "¿Puedes repetir eso un poco más despacio, por favor?" },
  { en: "I am watching this show without subtitles today.", es: "Hoy estoy viendo esta serie sin subtítulos." },
  { en: "What does this expression mean in everyday conversation?", es: "¿Qué significa esta expresión en una conversación cotidiana?" },
  { en: "I am going to visit my family this weekend.", es: "Voy a visitar a mi familia este fin de semana." }
];

const INITIAL_VOCAB = [
  { id: "w1", en: "the", es: "el / la / los / las", tier: 100 },
  { id: "w2", en: "to be", es: "ser o estar", tier: 100 },
  { id: "w3", en: "to have", es: "tener / haber", tier: 100 },
  { id: "w4", en: "to do", es: "hacer", tier: 100 },
  { id: "w5", en: "to say", es: "decir", tier: 100 },
  { id: "w6", en: "to go", es: "ir", tier: 100 },
  { id: "w7", en: "to know", es: "saber / conocer", tier: 100 },
  { id: "w8", en: "to want", es: "querer", tier: 100 },
  { id: "w9", en: "because", es: "porque", tier: 500 },
  { id: "w10", en: "enough", es: "suficiente / bastante", tier: 500 },
  { id: "w11", en: "although", es: "aunque", tier: 500 },
  { id: "w12", en: "toward", es: "hacia", tier: 500 },
  { id: "w13", en: "throughout", es: "a lo largo de / durante todo", tier: 1000 },
  { id: "w14", en: "meanwhile", es: "mientras tanto", tier: 1000 },
  { id: "w15", en: "reluctant", es: "reacio / reticente", tier: 1000 },
  { id: "w16", en: "accomplish", es: "lograr / cumplir", tier: 1000 }
];

function getPhaseFromDay(day) {
  if (day <= 60) return { num: 1, label: "Fase 1 (Meses 1–2)", goal: "Meta Fase 1: 100 palabras" };
  if (day <= 135) return { num: 2, label: "Fase 2 (Meses 2.5–4.5)", goal: "Meta Fase 2: 500 palabras" };
  if (day <= 180) return { num: 3, label: "Fase 3 (Meses 4.5–6)", goal: "Meta Fase 3: 1,000 palabras" };
  return { num: 4, label: "Fase 4 (Mes 6+)", goal: "Mantén 1,000+ palabras y charla" };
}

function defaultState() {
  return {
    day: 1,
    selectedPhase: 1,
    assimilLesson: 1,
    glossikaIndex: 0,
    vocabFilter: "all",
    masteredWords: [],
    completedChecks: {},
    notes: [
      { id: "n1", en: "Take your time", es: "Tómate tu tiempo / sin afán" }
    ]
  };
}

let state = loadState();
let activeMission = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState(), ...parsed };
    const p = Number(merged.selectedPhase);
    merged.selectedPhase = [1, 2, 3, 4].includes(p) ? p : 1;
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function speakEnglish(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function playFinishBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.12;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => {
      osc.stop();
      ctx.close();
    }, 350);
  } catch {
    // Silencioso si el navegador bloquea el audio
  }
}

function formatMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function checkKey(day, phaseNum, idx) {
  return `d${day}_p${phaseNum}_i${idx}`;
}

function getPhaseDoneCountForDay(phaseNum, day) {
  const items = getPhaseChecklistForDay(phaseNum, day);
  let done = 0;
  items.forEach((_, idx) => {
    if (state.completedChecks[checkKey(day, phaseNum, idx)]) done += 1;
  });
  return { done, total: items.length };
}

function getPhaseTotalMinutes(phaseNum, day) {
  return getPhaseChecklistForDay(phaseNum, day).reduce((acc, item) => acc + item.minutes, 0);
}

/* Cambia el día y salta automáticamente a la siguiente fase si completaste los días de la actual */
function setDayAndAutoPhase(newDay) {
  const oldPhase = getPhaseFromDay(state.day).num;
  state.day = Math.max(1, newDay);
  const newPhaseObj = getPhaseFromDay(state.day);

  // Siempre sincroniza la fase seleccionada con el día actual
  state.selectedPhase = newPhaseObj.num;
  saveState();
  renderTopStats();
  renderPhaseSelectionAndChecklist();

  if (newPhaseObj.num > oldPhase) {
    alert(`🎉 ¡Felicidades! Completaste los días de la Fase ${oldPhase}. Ahora avanzaste automáticamente a la Fase ${newPhaseObj.num}.`);
  }
}

function renderTopStats() {
  const dayPhase = getPhaseFromDay(state.day);
  document.getElementById("dayNumber").textContent = `Día ${state.day}`;
  document.getElementById("phaseBadge").textContent = dayPhase.label;
  document.getElementById("assimilLesson").textContent = `Lección ${state.assimilLesson}`;

  const hintEl = document.getElementById("assimilReviewHint");
  if (state.assimilLesson > 50) {
    hintEl.textContent = `Repaso activo: hoy también repasa la Lección ${state.assimilLesson - 50}`;
  } else {
    hintEl.textContent = `Faltan ${51 - state.assimilLesson} lecciones para activar el repaso desde la 1`;
  }

  document.getElementById("masteredCount").textContent = String(state.masteredWords.length);
  document.getElementById("vocabMilestone").textContent = dayPhase.goal;
}

function renderPhaseSelectionAndChecklist() {
  const activePhaseNum = [1, 2, 3, 4].includes(Number(state.selectedPhase))
    ? Number(state.selectedPhase)
    : 1;

  [1, 2, 3, 4].forEach((pNum) => {
    const { done, total } = getPhaseDoneCountForDay(pNum, state.day);
    const summaryEl = document.getElementById(`phaseSummary${pNum}`);
    if (summaryEl) {
      summaryEl.textContent = `${PHASE_META[pNum].range} • ${done}/${total}`;
    }
  });

  document.querySelectorAll("#phaseSelector .phase-card.selectable").forEach((btn) => {
    const isSelected = Number(btn.dataset.phase) === activePhaseNum;
    btn.classList.toggle("selected", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const meta = PHASE_META[activePhaseNum];
  const items = getPhaseChecklistForDay(activePhaseNum, state.day);
  document.getElementById("selectedPhaseTitle").textContent = `${meta.title} — Día ${state.day}`;
  document.getElementById("phaseTotalTime").textContent = `Total: ${getPhaseTotalMinutes(activePhaseNum, state.day)} min (1h 30m)`;

  const container = document.getElementById("checklistContainer");
  container.innerHTML = "";

  let doneCount = 0;

  items.forEach((item, idx) => {
    const key = checkKey(state.day, activePhaseNum, idx);
    const isDone = Boolean(state.completedChecks[key]);
    if (isDone) doneCount += 1;

    const row = document.createElement("div");
    row.className = `check-item ${isDone ? "done" : ""}`;

    const mainArea = document.createElement("div");
    mainArea.className = "check-item-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isDone;
    checkbox.title = "Marcar / desmarcar manualmente";
    checkbox.addEventListener("click", (e) => e.stopPropagation());
    checkbox.addEventListener("change", () => {
      state.completedChecks[key] = checkbox.checked;
      saveState();
      renderPhaseSelectionAndChecklist();
    });

    const textWrap = document.createElement("div");
    textWrap.className = "check-item-text";

    const titleSpan = document.createElement("span");
    titleSpan.className = "check-item-title";
    titleSpan.textContent = item.label;

    const metaSpan = document.createElement("small");
    metaSpan.className = "check-item-meta";
    metaSpan.textContent = `⏱ ${item.minutes} min • Toca para abrir misión`;

    textWrap.append(titleSpan, metaSpan);
    mainArea.append(checkbox, textWrap);
    mainArea.addEventListener("click", () => openMissionModal(activePhaseNum, idx));

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-small btn-primary";
    openBtn.textContent = isDone ? "Repetir" : `Iniciar ${item.minutes}m`;
    openBtn.addEventListener("click", () => openMissionModal(activePhaseNum, idx));

    row.append(mainArea, openBtn);
    container.appendChild(row);
  });

  document.getElementById("checklistProgress").textContent = `${doneCount} / ${items.length} completados`;
}

/* ====== Modal / Temporizador ====== */

function updateTimerUI() {
  if (!activeMission) return;
  document.getElementById("missionTimer").textContent = formatMMSS(activeMission.remainingSeconds);
  const doneSec = activeMission.totalSeconds - activeMission.remainingSeconds;
  const pct = activeMission.totalSeconds > 0 ? (doneSec / activeMission.totalSeconds) * 100 : 0;
  document.getElementById("missionProgressBar").style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function stopTimerInterval() {
  if (activeMission && activeMission.intervalId) {
    clearInterval(activeMission.intervalId);
    activeMission.intervalId = null;
  }
}

function finishMissionAndCheck() {
  if (!activeMission) return;
  stopTimerInterval();
  const keyToMark = activeMission.key;
  state.completedChecks[keyToMark] = true;
  saveState();
  playFinishBeep();
  closeMissionModal();
  renderPhaseSelectionAndChecklist();
}

function openMissionModal(phaseNum, idx) {
  stopTimerInterval();
  const items = getPhaseChecklistForDay(phaseNum, state.day);
  const item = items[idx];
  const key = checkKey(state.day, phaseNum, idx);
  const totalSeconds = item.minutes * 60;

  activeMission = {
    phaseNum,
    idx,
    key,
    totalSeconds,
    remainingSeconds: totalSeconds,
    intervalId: null
  };

  document.getElementById("missionBadge").textContent = `Fase ${phaseNum} • Día ${state.day} • ${item.minutes} min`;
  document.getElementById("missionTitle").textContent = item.missionTitle || item.label;
  document.getElementById("timerStatus").textContent = "Presiona Iniciar cuando estés listo. Al llegar a 00:00 se marcará automáticamente.";

  const contentEl = document.getElementById("missionContent");
  contentEl.innerHTML = "";

  const guideBox = document.createElement("div");
  guideBox.className = "mission-box";

  const guideTitle = document.createElement("h3");
  guideTitle.textContent = "Objetivo y guía paso a paso";
  guideBox.appendChild(guideTitle);

  if (item.objective) {
    const objP = document.createElement("p");
    objP.textContent = item.objective;
    guideBox.appendChild(objP);
  }

  const ul = document.createElement("ul");
  ul.className = "mission-list";
  (item.steps || []).forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.appendChild(li);
  });
  guideBox.appendChild(ul);
  contentEl.appendChild(guideBox);

  if (item.dialogue && item.dialogue.length > 0) {
    const pBox = document.createElement("div");
    pBox.className = "mission-box";

    const pTitle = document.createElement("h3");
    pTitle.textContent = "Lección guiada en voz alta (pulsa 'Oír' y repite)";
    pBox.appendChild(pTitle);

    const linesWrap = document.createElement("div");
    linesWrap.className = "pimsleur-lines";

    item.dialogue.forEach((line) => {
      const card = document.createElement("div");
      card.className = "pimsleur-line";

      const txt = document.createElement("div");
      txt.innerHTML = `
        <strong>${line.en}</strong>
        <small>${line.es}</small>
        <small class="pron">Pronunciación: ${line.pron}</small>
      `;

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "btn btn-small btn-primary";
      speakBtn.textContent = "Oír";
      speakBtn.addEventListener("click", () => speakEnglish(line.en));

      card.append(txt, speakBtn);
      linesWrap.appendChild(card);
    });

    pBox.appendChild(linesWrap);
    contentEl.appendChild(pBox);
  }

  updateTimerUI();
  document.getElementById("missionModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeMissionModal() {
  stopTimerInterval();
  activeMission = null;
  document.getElementById("missionModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function startMissionTimer() {
  if (!activeMission || activeMission.intervalId) return;
  document.getElementById("timerStatus").textContent = "Misión en curso... ¡Sigue practicando!";
  activeMission.intervalId = setInterval(() => {
    if (!activeMission) return;
    activeMission.remainingSeconds -= 1;
    updateTimerUI();
    if (activeMission.remainingSeconds <= 0) finishMissionAndCheck();
  }, 1000);
}

function pauseMissionTimer() {
  if (!activeMission) return;
  stopTimerInterval();
  document.getElementById("timerStatus").textContent = "Temporizador en pausa.";
}

function resetMissionTimer() {
  if (!activeMission) return;
  stopTimerInterval();
  activeMission.remainingSeconds = activeMission.totalSeconds;
  updateTimerUI();
  document.getElementById("timerStatus").textContent = "Temporizador reiniciado.";
}

/* ====== Glossika, Vocabulario y Notas ====== */

function renderGlossika() {
  const idx = state.glossikaIndex % GLOSSIKA_SENTENCES.length;
  document.getElementById("glossikaCounter").textContent = `Frase ${idx + 1} de ${GLOSSIKA_SENTENCES.length}`;
  document.getElementById("userEnglishInput").value = "";
  document.getElementById("userSpanishInput").value = "";
  const fb = document.getElementById("sentenceFeedback");
  fb.classList.add("hidden");
  fb.innerHTML = "";
}

function renderVocab() {
  const listEl = document.getElementById("vocabList");
  listEl.innerHTML = "";

  const filtered = INITIAL_VOCAB.filter((w) => {
    if (state.vocabFilter === "all") return true;
    return w.tier <= Number(state.vocabFilter);
  });

  filtered.forEach((word) => {
    const isMastered = state.masteredWords.includes(word.id);
    const card = document.createElement("div");
    card.className = `word-card ${isMastered ? "mastered" : ""}`;

    const info = document.createElement("div");
    info.innerHTML = `<strong>${word.en}</strong><small>${word.es} • Top ${word.tier}</small>`;

    const actions = document.createElement("div");
    actions.className = "word-actions";

    const audioBtn = document.createElement("button");
    audioBtn.type = "button";
    audioBtn.className = "btn btn-small";
    audioBtn.textContent = "Oír";
    audioBtn.addEventListener("click", () => speakEnglish(word.en));

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn-small";
    doneBtn.textContent = isMastered ? "✓" : "+";
    doneBtn.title = "Marcar como dominada";
    doneBtn.addEventListener("click", () => {
      if (isMastered) {
        state.masteredWords = state.masteredWords.filter((id) => id !== word.id);
      } else {
        state.masteredWords.push(word.id);
      }
      saveState();
      renderTopStats();
      renderVocab();
    });

    actions.append(audioBtn, doneBtn);
    card.append(info, actions);
    listEl.appendChild(card);
  });
}

function renderNotes() {
  const ul = document.getElementById("notesList");
  ul.innerHTML = "";

  state.notes.forEach((note) => {
    const li = document.createElement("li");
    li.className = "note-item";

    const textDiv = document.createElement("div");
    textDiv.innerHTML = `<strong>${note.en}</strong><small>${note.es}</small>`;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-small btn-ghost";
    delBtn.textContent = "Borrar";
    delBtn.addEventListener("click", () => {
      state.notes = state.notes.filter((n) => n.id !== note.id);
      saveState();
      renderNotes();
    });

    li.append(textDiv, delBtn);
    ul.appendChild(li);
  });
}

function bindEvents() {
  const phaseSelector = document.getElementById("phaseSelector");
  phaseSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".phase-card.selectable");
    if (!btn) return;
    const pNum = Number(btn.dataset.phase);
    if (![1, 2, 3, 4].includes(pNum)) return;
    state.selectedPhase = pNum;
    saveState();
    renderPhaseSelectionAndChecklist();
  });

  document.getElementById("syncDayToPhaseBtn").addEventListener("click", () => {
    state.selectedPhase = getPhaseFromDay(state.day).num;
    saveState();
    renderPhaseSelectionAndChecklist();
  });

  document.getElementById("prevDayBtn").addEventListener("click", () => {
    setDayAndAutoPhase(state.day - 1);
  });

  document.getElementById("nextDayBtn").addEventListener("click", () => {
    setDayAndAutoPhase(state.day + 1);
  });

  document.getElementById("prevAssimilBtn").addEventListener("click", () => {
    state.assimilLesson = Math.max(1, state.assimilLesson - 1);
    saveState();
    renderTopStats();
    renderPhaseSelectionAndChecklist();
  });

  document.getElementById("nextAssimilBtn").addEventListener("click", () => {
    state.assimilLesson += 1;
    saveState();
    renderTopStats();
    renderPhaseSelectionAndChecklist();
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.getElementById("closeMissionBtn").addEventListener("click", closeMissionModal);
  document.getElementById("startTimerBtn").addEventListener("click", startMissionTimer);
  document.getElementById("pauseTimerBtn").addEventListener("click", pauseMissionTimer);
  document.getElementById("resetTimerBtn").addEventListener("click", resetMissionTimer);
  document.getElementById("completeNowBtn").addEventListener("click", finishMissionAndCheck);
  document.getElementById("missionModal").addEventListener("click", (e) => {
    if (e.target.id === "missionModal") closeMissionModal();
  });

  document.getElementById("speakSentenceBtn").addEventListener("click", () => {
    const current = GLOSSIKA_SENTENCES[state.glossikaIndex % GLOSSIKA_SENTENCES.length];
    speakEnglish(current.en);
  });

  document.getElementById("prevSentenceBtn").addEventListener("click", () => {
    state.glossikaIndex = (state.glossikaIndex - 1 + GLOSSIKA_SENTENCES.length) % GLOSSIKA_SENTENCES.length;
    saveState();
    renderGlossika();
  });

  document.getElementById("nextSentenceBtn").addEventListener("click", () => {
    state.glossikaIndex = (state.glossikaIndex + 1) % GLOSSIKA_SENTENCES.length;
    saveState();
    renderGlossika();
  });

  document.getElementById("checkSentenceBtn").addEventListener("click", () => {
    const current = GLOSSIKA_SENTENCES[state.glossikaIndex % GLOSSIKA_SENTENCES.length];
    const typedEn = document.getElementById("userEnglishInput").value.trim();
    const typedEs = document.getElementById("userSpanishInput").value.trim();
    const fb = document.getElementById("sentenceFeedback");

    const cleanTyped = typedEn.toLowerCase().replace(/[^a-z0-9\s']/g, "");
    const cleanTarget = current.en.toLowerCase().replace(/[^a-z0-9\s']/g, "");
    const exactMatch = cleanTyped === cleanTarget;

    fb.classList.remove("hidden");
    fb.innerHTML = `
      <div><strong>${exactMatch ? "¡Exacto! Buena escucha." : "Revisa los detalles de la frase:"}</strong></div>
      <div>Inglés original: <strong>${current.en}</strong></div>
      <div>Traducción de referencia: <strong>${current.es}</strong></div>
      <div>Tu traducción anotada: ${typedEs || "(sin escribir)"}</div>
    `;
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.vocabFilter = btn.dataset.tier;
      saveState();
      renderVocab();
    });
  });

  document.getElementById("noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const enInput = document.getElementById("noteEnglish");
    const esInput = document.getElementById("noteSpanish");
    const en = enInput.value.trim();
    const es = esInput.value.trim();
    if (!en || !es) return;

    state.notes.unshift({ id: String(Date.now()), en, es });
    saveState();
    enInput.value = "";
    esInput.value = "";
    renderNotes();
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("¿Seguro que deseas reiniciar todo tu progreso guardado?")) return;
    closeMissionModal();
    state = defaultState();
    saveState();
    renderAll();
  });
}

function renderAll() {
  renderTopStats();
  renderPhaseSelectionAndChecklist();
  renderGlossika();
  renderVocab();
  renderNotes();
}

bindEvents();
renderAll();
