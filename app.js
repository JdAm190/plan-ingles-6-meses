const STORAGE_KEY = "plan_ingles_6_meses_v1";

const PHASE_CHECKLISTS = {
  1: [
    "Hacer lección diaria de Pimsleur (20–25 min) repitiendo todo en voz alta",
    "Ver serie o película en inglés con subtítulos en español",
    "Escuchar y seguir letra de 5 a 8 canciones en inglés",
    "Practicar la lista de las 100 palabras más comunes",
    "Sesión corta opcional en app (Duolingo / LingoDeer)"
  ],
  2: [
    "Completar lección diaria de Pimsleur en voz alta",
    "Hacer 1–2 lecciones de Assimil (y aplicar regla de repaso desde la 51)",
    "Ver serie con subtítulos en inglés y anotar expresiones nuevas",
    "Repasar vocabulario hasta las 500 palabras más comunes con tarjetas",
    "Escuchar música o app de apoyo"
  ],
  3: [
    "Practicar 20–25 frases al estilo Glossika (escuchar, escribir, traducir y revisar)",
    "Ver serie o video en inglés SIN subtítulos para entrenar el oído",
    "Avanzar en vocabulario hacia las 1,000 palabras más comunes",
    "Si aplica, avanzar en curso de perfeccionamiento"
  ],
  4: [
    "Tener sesión de intercambio de idiomas (Discord, Tandem, HelloTalk o InterPals)",
    "Escuchar podcast o radio en inglés de tu país/acento preferido",
    "Leer noticia o artículo corto en inglés y anotar modismos"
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

function defaultState() {
  return {
    day: 1,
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getPhaseFromDay(day) {
  if (day <= 60) return { num: 1, label: "Fase 1 (Meses 1–2)", goal: "Meta Fase 1: 100 palabras" };
  if (day <= 135) return { num: 2, label: "Fase 2 (Meses 2.5–4.5)", goal: "Meta Fase 2: 500 palabras" };
  if (day <= 180) return { num: 3, label: "Fase 3 (Meses 4.5–6)", goal: "Meta Fase 3: 1,000 palabras" };
  return { num: 4, label: "Fase 4 (Mes 6+)", goal: "Mantén 1,000+ palabras y charla" };
}

function speakEnglish(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function renderTopStats() {
  const phase = getPhaseFromDay(state.day);
  document.getElementById("dayNumber").textContent = `Día ${state.day}`;
  document.getElementById("phaseBadge").textContent = phase.label;
  document.getElementById("assimilLesson").textContent = `Lección ${state.assimilLesson}`;

  const hintEl = document.getElementById("assimilReviewHint");
  if (state.assimilLesson > 50) {
    const reviewLesson = state.assimilLesson - 50;
    hintEl.textContent = `Repaso activo: hoy también repasa la Lección ${reviewLesson}`;
  } else {
    hintEl.textContent = `Faltan ${51 - state.assimilLesson} lecciones para activar el repaso desde la 1`;
  }

  document.getElementById("masteredCount").textContent = String(state.masteredWords.length);
  document.getElementById("vocabMilestone").textContent = phase.goal;

  document.querySelectorAll(".phase-card").forEach((card) => {
    card.classList.toggle("current", Number(card.dataset.phase) === phase.num);
  });
}

function renderChecklist() {
  const phase = getPhaseFromDay(state.day);
  const items = PHASE_CHECKLISTS[phase.num] || [];
  const container = document.getElementById("checklistContainer");
  container.innerHTML = "";

  let doneCount = 0;

  items.forEach((labelText, idx) => {
    const key = `d${state.day}_i${idx}`;
    const isDone = Boolean(state.completedChecks[key]);
    if (isDone) doneCount += 1;

    const label = document.createElement("label");
    label.className = `check-item ${isDone ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isDone;
    checkbox.addEventListener("change", () => {
      state.completedChecks[key] = checkbox.checked;
      saveState();
      renderChecklist();
    });

    const span = document.createElement("span");
    span.textContent = labelText;

    label.append(checkbox, span);
    container.appendChild(label);
  });

  document.getElementById("checklistProgress").textContent = `${doneCount} / ${items.length} completados`;
}

function renderGlossika() {
  const idx = state.glossikaIndex % GLOSSIKA_SENTENCES.length;
  const item = GLOSSIKA_SENTENCES[idx];
  document.getElementById("glossikaCounter").textContent = `Frase ${idx + 1} de ${GLOSSIKA_SENTENCES.length}`;
  document.getElementById("userEnglishInput").value = "";
  document.getElementById("userSpanishInput").value = "";
  const fb = document.getElementById("sentenceFeedback");
  fb.classList.add("hidden");
  fb.innerHTML = "";
  state.currentSentence = item;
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
  document.getElementById("prevDayBtn").addEventListener("click", () => {
    state.day = Math.max(1, state.day - 1);
    saveState();
    renderTopStats();
    renderChecklist();
  });

  document.getElementById("nextDayBtn").addEventListener("click", () => {
    state.day += 1;
    saveState();
    renderTopStats();
    renderChecklist();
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
    state = defaultState();
    saveState();
    renderAll();
  });
}

function renderAll() {
  renderTopStats();
  renderChecklist();
  renderGlossika();
  renderVocab();
  renderNotes();
}

bindEvents();
renderAll();
