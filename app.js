const STORAGE_KEY = "plan_ingles_6_meses_v4";

const PHASE_META = {
  1: { title: "2. Checklist de la Fase 1 (Meses 1–2 • Días 1–60)", range: "Días 1–60" },
  2: { title: "2. Checklist de la Fase 2 (Meses 2.5–4.5 • Días 61–135)", range: "Días 61–135" },
  3: { title: "2. Checklist de la Fase 3 (Meses 4.5–6 • Días 136–180)", range: "Días 136–180" },
  4: { title: "2. Checklist de la Fase 4 (Mes 6 en adelante • Día 181+)", range: "Día 181+" }
};

/* Cada fase suma exactamente 90 minutos (1 hora y media) */
const PHASE_CHECKLISTS = {
  1: [
    {
      label: "Hacer lección diaria de Pimsleur (25 min) repitiendo todo en voz alta",
      minutes: 25,
      type: "pimsleur",
      missionTitle: "Misión 1 • Lección Pimsleur (Nivel 1)",
      objective: "Escucha cada frase, repite en voz alta imitando el ritmo y responde antes de que la voz dé la solución.",
      steps: [
        "Min 0–5: Escucha el diálogo completo sin leer y trata de captar la idea general.",
        "Min 5–18: Repite cada línea en voz alta usando el botón 'Oír'. Haz una pausa de 2 segundos y dilo sin mirar.",
        "Min 18–25: Tapa la columna en inglés mentalmente y traduce desde el español al inglés en voz alta."
      ],
      dialogue: [
        { en: "Excuse me, do you understand English?", es: "Disculpe, ¿entiende inglés?", pron: "eks-kiús mi, du yu an-der-stánd ín-glish" },
        { en: "No, I don't understand English well.", es: "No, no entiendo bien el inglés.", pron: "nou, ai dont an-der-stánd ín-glish uel" },
        { en: "I understand a little.", es: "Entiendo un poco.", pron: "ai an-der-stánd a lí-tol" },
        { en: "Are you American?", es: "¿Eres estadounidense?", pron: "ar yu a-mé-ri-kan" },
        { en: "No, I am from Colombia.", es: "No, soy de Colombia.", pron: "nou, ai am from ko-lóm-bia" },
        { en: "Do you speak Spanish?", es: "¿Hablas español?", pron: "du yu spik spá-nish" },
        { en: "Yes, I speak Spanish very well.", es: "Sí, hablo español muy bien.", pron: "yes, ai spik spá-nish vé-ri uel" },
        { en: "Where are you going today?", es: "¿A dónde vas hoy?", pron: "uér ar yu góu-in tu-déi" },
        { en: "I am going to work.", es: "Voy a trabajar.", pron: "ai am góu-in tu uérk" },
        { en: "I would like to drink some water, please.", es: "Me gustaría tomar un poco de agua, por favor.", pron: "ai uud láik tu drink sam uó-ter, plis" },
        { en: "What time is it?", es: "¿Qué hora es?", pron: "uat táim is it" },
        { en: "It's eight o'clock in the morning.", es: "Son las ocho de la mañana.", pron: "its éit o-klók in de mór-nin" }
      ]
    },
    {
      label: "Ver serie o película en inglés con subtítulos en español",
      minutes: 25,
      type: "guide",
      missionTitle: "Misión 2 • Serie con subtítulos en español",
      objective: "Acostumbrar tu oído al sonido real del inglés apoyándote en el significado en español.",
      steps: [
        "Elige 1 episodio de una serie que ya conozcas o te guste (sitcom de 20–25 min funciona ideal).",
        "Activa audio en inglés y subtítulos en español.",
        "Concéntrate en atrapar palabras sueltas que ya conoces (hello, thank you, let's go, right now).",
        "Al terminar, anota 2 expresiones útiles en tu pestaña 'Vocabulario y notas'."
      ]
    },
    {
      label: "Escuchar y seguir letra de 5 a 8 canciones en inglés",
      minutes: 20,
      type: "guide",
      missionTitle: "Misión 3 • Canciones con letra (Karaoke)",
      objective: "Mejorar pronunciación y fluidez conectando sonidos como en el habla real.",
      steps: [
        "Escoge 5 a 8 canciones que disfrutes (ej. classic rock, pop lento o baladas claras).",
        "Pon la letra en pantalla (inglés) y léela mientras escuchas.",
        "Canta o susurra en voz alta imitando la entonación del cantante.",
        "Repite 1 vez el coro de la canción que más te gustó."
      ]
    },
    {
      label: "Practicar la lista de las 100 palabras más comunes",
      minutes: 12,
      type: "guide",
      missionTitle: "Misión 4 • Top 100 palabras",
      objective: "Memorizar los pilares del idioma (verbos, artículos y conectores básicos).",
      steps: [
        "Ve a la pestaña 'Vocabulario y notas' y filtra por 'Top 100'.",
        "Presiona 'Oír' en cada palabra y repítela 3 veces en voz alta.",
        "Arma 1 frase corta mental con 5 de esas palabras (ej. 'I want to go').",
        "Marca con '+' las palabras que ya reconozcas al instante."
      ]
    },
    {
      label: "Sesión corta opcional en app (Duolingo / LingoDeer)",
      minutes: 8,
      type: "guide",
      missionTitle: "Misión 5 • Cierre rápido en app",
      objective: "Mantener racha y reforzar lectura/escritura básica sin cansarte.",
      steps: [
        "Abre Duolingo o LingoDeer y haz 1 o 2 lecciones rápidas.",
        "Antes de leer cada respuesta, pronúnciala en voz alta.",
        "No te quedes más de 8 minutos aquí: la prioridad son las misiones de audio."
      ]
    }
  ],

  2: [
    {
      label: "Completar lección diaria de Pimsleur en voz alta",
      minutes: 25,
      type: "pimsleur",
      missionTitle: "Misión 1 • Lección Pimsleur (Nivel 2)",
      objective: "Responder más rápido en conversaciones cotidianas de compras, horarios y planes.",
      steps: [
        "Min 0–5: Escucha las preguntas rápidas sin leer y responde en voz alta.",
        "Min 5–18: Repite el diálogo completo cuidando la entonación de pregunta y afirmación.",
        "Min 18–25: Cambia una palabra en cada frase (ej. hoy -> mañana, café -> agua) para pensar en inglés."
      ],
      dialogue: [
        { en: "What are you doing tonight?", es: "¿Qué vas a hacer esta noche?", pron: "uat ar yu dú-in tu-náit" },
        { en: "I'm going to have dinner with my wife.", es: "Voy a cenar con mi esposa.", pron: "aim góu-in tu jav dí-ner uiz mai uáif" },
        { en: "How much does this cost?", es: "¿Cuánto cuesta esto?", pron: "jau mach das dis kost" },
        { en: "It's twenty-five dollars.", es: "Son veinticinco dólares.", pron: "its tuén-ti fáiv dó-lars" },
        { en: "Can we meet tomorrow at nine?", es: "¿Podemos vernos mañana a las nueve?", pron: "kan ui mit tu-mó-rou at náin" },
        { en: "Sure, that works for me.", es: "Claro, me sirve / me funciona.", pron: "shur, dat uérks for mi" },
        { en: "Could you say that again, please?", es: "¿Podrías repetir eso, por favor?", pron: "kud yu sei dat a-guén, plis" },
        { en: "I'm sorry, I was busy yesterday.", es: "Lo siento, estuve ocupado ayer.", pron: "aim só-ri, ai uas bí-zi yés-ter-dei" },
        { en: "Do you want to go by car?", es: "¿Quieres ir en carro?", pron: "du yu uánt tu gou bai kar" },
        { en: "Let's leave in ten minutes.", es: "Salgamos en diez minutos.", pron: "lets liv in ten mí-nits" }
      ]
    },
    {
      label: "Hacer 1–2 lecciones de Assimil (y aplicar regla de repaso desde la 51)",
      minutes: 25,
      type: "guide",
      missionTitle: "Misión 2 • Assimil (Método intuitivo)",
      objective: "Leer y escuchar estructuras naturales del inglés y activar el repaso desde la lección 51.",
      steps: [
        "Lee el diálogo de la lección actual en inglés mientras escuchas el audio.",
        "Mira la traducción solo cuando no entiendas una frase.",
        "Repite el diálogo frase por frase imitando la melodía.",
        "Si vas en la lección 51 o más: dedica 10 min a traducir al inglés la lección (Actual - 50) como indica tu panel superior."
      ]
    },
    {
      label: "Ver serie con subtítulos en inglés y anotar expresiones nuevas",
      minutes: 20,
      type: "guide",
      missionTitle: "Misión 3 • Serie con subtítulos en inglés",
      objective: "Conectar lo que escuchas con cómo se escribe realmente.",
      steps: [
        "Pon audio en inglés y subtítulos EN INGLÉS.",
        "No pauses cada segundo; solo pausa cuando salga una expresión muy útil o repetida.",
        "Anota de 3 a 5 expresiones nuevas en tu libreta de la app."
      ]
    },
    {
      label: "Repasar vocabulario hasta las 500 palabras más comunes con tarjetas",
      minutes: 12,
      type: "guide",
      missionTitle: "Misión 4 • Vocabulario Base 500",
      objective: "Expandir conectores y palabras de uso diario (because, enough, although, toward...).",
      steps: [
        "Ve a 'Vocabulario y notas' y filtra por 'Base 500'.",
        "Repasa en voz alta las que no tengas marcadas.",
        "Intenta decir el significado en español antes de leerlo."
      ]
    },
    {
      label: "Escuchar música o app de apoyo",
      minutes: 8,
      type: "guide",
      missionTitle: "Misión 5 • Refuerzo ligero",
      objective: "Cerrar la sesión de 90 minutos relajando el oído.",
      steps: [
        "Escucha 2 canciones siguiendo la letra en inglés sin traducción.",
        "O haz 1 lección corta de repaso en tu app."
      ]
    }
  ],

  3: [
    {
      label: "Practicar 20–25 frases al estilo Glossika (escuchar, escribir, traducir y revisar)",
      minutes: 25,
      type: "pimsleur",
      missionTitle: "Misión 1 • Entrenamiento rápido Glossika / Pimsleur",
      objective: "Automatizar frases completas de conversación real sin traducir palabra por palabra.",
      steps: [
        "Ve a la pestaña 'Práctica Glossika' si quieres escribir y verificar.",
        "Aquí tienes un set de frases clave: dale 'Oír', repite 2 veces en voz alta y tradúcela sin mirar.",
        "Enfócate en la velocidad y fluidez natural."
      ],
      dialogue: [
        { en: "Consistency every day matters more than speed.", es: "La constancia diaria importa más que la velocidad.", pron: "kon-sís-ten-si év-ri dei má-ters mor dan spid" },
        { en: "I'm getting used to listening without subtitles.", es: "Me estoy acostumbrando a escuchar sin subtítulos.", pron: "aim gué-tin iúst tu lí-se-nin uiz-áut sáb-tai-tols" },
        { en: "What does this expression mean?", es: "¿Qué significa esta expresión?", pron: "uat das dis eks-pré-shon min" },
        { en: "I'll let you know as soon as I arrive.", es: "Te aviso tan pronto como llegue.", pron: "ail let yu nou as sun as ai a-ráiv" },
        { en: "It took me a while to understand it.", es: "Me tomó un rato entenderlo.", pron: "it tuk mi a uáil tu an-der-stánd it" },
        { en: "Could you explain it in a different way?", es: "¿Podrías explicarlo de otra manera?", pron: "kud yu eks-pléin it in a dí-fe-rent uéi" },
        { en: "I've been practicing English for four months.", es: "He estado practicando inglés por cuatro meses.", pron: "aiv bin prák-ti-sin ín-glish for for manz" },
        { en: "Let's take a break and continue later.", es: "Tomemos un descanso y seguimos más tarde.", pron: "lets teik a breik and kon-tí-niu léi-ter" }
      ]
    },
    {
      label: "Ver serie o video en inglés SIN subtítulos para entrenar el oído",
      minutes: 30,
      type: "guide",
      missionTitle: "Misión 2 • Inmersión SIN subtítulos",
      objective: "Entrenar al cerebro a captar ideas reales por contexto y entonación.",
      steps: [
        "Apaga por completo los subtítulos.",
        "Mira un episodio de YouTube, serie o documental sobre un tema que te apasione (música, mecánica, tecnología, viajes).",
        "Al minuto 15, resume en 2 frases en voz alta lo que está pasando."
      ]
    },
    {
      label: "Avanzar en vocabulario hacia las 1,000 palabras más comunes",
      minutes: 20,
      type: "guide",
      missionTitle: "Misión 3 • Meta 1,000 palabras",
      objective: "Dominar vocabulario intermedio (throughout, meanwhile, reluctant, accomplish...).",
      steps: [
        "Abre 'Vocabulario y notas' y selecciona 'Meta 1,000'.",
        "Escucha y repite cada palabra.",
        "Inventa una oración real de tu día usando cada palabra nueva."
      ]
    },
    {
      label: "Si aplica, avanzar en curso de perfeccionamiento",
      minutes: 15,
      type: "guide",
      missionTitle: "Misión 4 • Pulido de pronunciación / gramática",
      objective: "Corregir detalles finos de pronunciación o conectores.",
      steps: [
        "Elige un tema específico (ej. phrasal verbs comunes o sonido de 'th').",
        "Graba 1 minuto de tu voz hablando en inglés y escúchalo para detectar mejoras."
      ]
    }
  ],

  4: [
    {
      label: "Tener sesión de intercambio de idiomas (Discord, Tandem, HelloTalk o InterPals)",
      minutes: 40,
      type: "guide",
      missionTitle: "Misión 1 • Conversación real (Intercambio)",
      objective: "Hablar sin miedo con nativos u otros estudiantes para consolidar la fluidez.",
      steps: [
        "Conéctate a una sala de voz en Discord, Tandem, HelloTalk o InterPals.",
        "Dedica 20 min a hablar en inglés y 20 min a ayudar a tu compañero en español.",
        "Si te falta una palabra, describe la idea en inglés en lugar de cambiar al español.",
        "Al terminar, anota 3 frases nuevas que escuchaste de tu compañero."
      ]
    },
    {
      label: "Escuchar podcast o radio en inglés de tu país/acento preferido",
      minutes: 30,
      type: "guide",
      missionTitle: "Misión 2 • Podcast o radio nativa",
      objective: "Acostumbrar el oído a ritmo natural, chistes y acentos reales.",
      steps: [
        "Pon un podcast en inglés de un tema que te guste (música, noticias, tecnología, entrevistas).",
        "Escucha de corrido durante 30 minutos.",
        "Repite en voz alta alguna frase interesante que diga el locutor."
      ]
    },
    {
      label: "Leer noticia o artículo corto en inglés y anotar modismos",
      minutes: 20,
      type: "guide",
      missionTitle: "Misión 3 • Lectura y modismos",
      objective: "Ampliar vocabulario avanzado y expresiones idiomáticas actuales.",
      steps: [
        "Lee 1 artículo o noticia corta en inglés (ej. BBC News, NPR o blogs de tu interés).",
        "Subraya los modismos o expresiones que no conocías.",
        "Guárdalos en la 'Libreta de expresiones' de la app con su significado."
      ]
    }
  ]
};

const GLOSSIKA_SENTENCES = [
  { en: "I want to learn English step by step.", es: "Quiero aprender inglés paso a paso." },
  { en: "Consistency every day matters more than speed.", es: "La constancia todos los días importa más que la velocidad." },
  { en: "Can you repeat that a little slower please?", es: "¿Puedes repetir eso un poco más despacio, por favor?" },
  { en: "I am watching this show without subtitles today.", es: "Hoy estoy viendo esta serie sin subtítulos." },
  { en: "What does this expression mean in everyday conversation?", es: "¿Qué significa esta expresión en una conversación cotidiana?" }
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

/* Estado del temporizador de misión */
let activeMission = null; // { phaseNum, idx, key, totalSeconds, remainingSeconds, intervalId }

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
    // Si el navegador bloquea audio automático, simplemente continúa
  }
}

function formatMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function getPhaseDoneCount(phaseNum) {
  const items = PHASE_CHECKLISTS[phaseNum] || [];
  let done = 0;
  items.forEach((_, idx) => {
    if (state.completedChecks[`p${phaseNum}_i${idx}`]) done += 1;
  });
  return { done, total: items.length };
}

function getPhaseTotalMinutes(phaseNum) {
  const items = PHASE_CHECKLISTS[phaseNum] || [];
  return items.reduce((acc, item) => acc + item.minutes, 0);
}

function renderTopStats() {
  const dayPhase = getPhaseFromDay(state.day);
  document.getElementById("dayNumber").textContent = `Día ${state.day}`;
  document.getElementById("phaseBadge").textContent = dayPhase.label;
  document.getElementById("assimilLesson").textContent = `Lección ${state.assimilLesson}`;

  const hintEl = document.getElementById("assimilReviewHint");
  if (state.assimilLesson > 50) {
    const reviewLesson = state.assimilLesson - 50;
    hintEl.textContent = `Repaso activo: hoy también repasa la Lección ${reviewLesson}`;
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
    const { done, total } = getPhaseDoneCount(pNum);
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
  const items = PHASE_CHECKLISTS[activePhaseNum];
  document.getElementById("selectedPhaseTitle").textContent = meta.title;
  document.getElementById("phaseTotalTime").textContent = `Total: ${getPhaseTotalMinutes(activePhaseNum)} min (1h 30m)`;

  const container = document.getElementById("checklistContainer");
  container.innerHTML = "";

  let doneCount = 0;

  items.forEach((item, idx) => {
    const key = `p${activePhaseNum}_i${idx}`;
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
    checkbox.addEventListener("click", (e) => {
      e.stopPropagation();
    });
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

    mainArea.addEventListener("click", () => {
      openMissionModal(activePhaseNum, idx);
    });

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-small btn-primary";
    openBtn.textContent = isDone ? "Repetir" : `Iniciar ${item.minutes}m`;
    openBtn.addEventListener("click", () => {
      openMissionModal(activePhaseNum, idx);
    });

    row.append(mainArea, openBtn);
    container.appendChild(row);
  });

  document.getElementById("checklistProgress").textContent = `${doneCount} / ${items.length} completados`;
}

/* ====== Funciones del Modal / Temporizador ====== */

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
  const item = PHASE_CHECKLISTS[phaseNum][idx];
  const key = `p${phaseNum}_i${idx}`;
  const totalSeconds = item.minutes * 60;

  activeMission = {
    phaseNum,
    idx,
    key,
    totalSeconds,
    remainingSeconds: totalSeconds,
    intervalId: null
  };

  document.getElementById("missionBadge").textContent = `Fase ${phaseNum} • ${item.minutes} min`;
  document.getElementById("missionTitle").textContent = item.missionTitle || item.label;
  document.getElementById("timerStatus").textContent = "Presiona Iniciar cuando estés listo. Al llegar a 00:00 se marcará automáticamente.";

  const contentEl = document.getElementById("missionContent");
  contentEl.innerHTML = "";

  // Caja de objetivo y pasos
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

  // Si es lección Pimsleur / con diálogo interactivo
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

    if (activeMission.remainingSeconds <= 0) {
      finishMissionAndCheck();
    }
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
    state.day = Math.max(1, state.day - 1);
    saveState();
    renderTopStats();
  });

  document.getElementById("nextDayBtn").addEventListener("click", () => {
    state.day += 1;
    saveState();
    renderTopStats();
  });

  document.getElementById("prevAssimilBtn").addEventListener("click", () => {
    state.assimilLesson = Math.max(1, state.assimilLesson - 1);
    saveState();
    renderTopStats();
  });

  document.getElementById("nextAssimilBtn").addEventListener("click", () => {
    state.assimilLesson += 1;
    saveState();
    renderTopStats();
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  /* Controles del modal de misión */
  document.getElementById("closeMissionBtn").addEventListener("click", closeMissionModal);
  document.getElementById("startTimerBtn").addEventListener("click", startMissionTimer);
  document.getElementById("pauseTimerBtn").addEventListener("click", pauseMissionTimer);
  document.getElementById("resetTimerBtn").addEventListener("click", resetMissionTimer);
  document.getElementById("completeNowBtn").addEventListener("click", finishMissionAndCheck);

  document.getElementById("missionModal").addEventListener("click", (e) => {
    if (e.target.id === "missionModal") {
      closeMissionModal();
    }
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
