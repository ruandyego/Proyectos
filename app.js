// ============================================================
// LinguaFlow - Language Learning App (LingQ-style)
// ============================================================

// ===== LESSON DATA =====
const LESSONS = [
  {
    id: 'en-01',
    lang: 'en',
    title: 'The Coffee Shop',
    level: 'beginner',
    emoji: '☕',
    wordCount: 120,
    text: `Every morning, Sarah goes to the coffee shop near her house. She always orders the same thing: a large coffee with milk and a small chocolate cake. The barista knows her name and starts making her coffee when he sees her coming through the door.

The coffee shop is small but very cozy. There are wooden tables and comfortable chairs. The walls are covered with old photographs of the city. Many people come here to read, work, or just relax. The smell of fresh coffee fills the entire room.

Sarah loves this place because it feels like home. She often sits by the window and watches people walk by on the street. Sometimes she writes in her notebook or reads a book. The coffee is always perfect, and the people are always friendly.

Today, she decides to try something new. Instead of her usual coffee, she orders a green tea. The barista looks surprised but smiles and says it is a good choice. Sarah takes her tea to her favorite table and opens her book. It is a good morning.`,
  },
  {
    id: 'en-02',
    lang: 'en',
    title: 'A Day at the Beach',
    level: 'beginner',
    emoji: '🏖️',
    wordCount: 140,
    text: `The sun was shining and the sky was perfectly blue. Maria and her family drove to the beach early in the morning to find a good spot before it got too crowded. Her children, aged five and eight, were so excited they could barely sit still in the car.

When they arrived, they spread their towels on the sand and set up a big colorful umbrella. The children immediately ran toward the water, laughing and splashing each other. Maria sat back in her chair and watched them with a smile on her face.

The beach was beautiful. The waves were gentle and the water was warm. Maria could see small fish swimming near the shore. Further out, a few sailboats moved slowly across the horizon. Some people were playing volleyball nearby, and the sound of their laughter mixed with the sound of the sea.

After swimming, the family ate sandwiches and fruit in the shade of their umbrella. Maria's son found a beautiful shell and decided to keep it as a souvenir. By the time they drove home that evening, everyone was tired but very happy.`,
  },
  {
    id: 'en-03',
    lang: 'en',
    title: 'The New Neighbor',
    level: 'intermediate',
    emoji: '🏠',
    wordCount: 160,
    text: `James had lived alone in his apartment for three years when the new neighbor moved in next door. He could hear the sound of boxes being dragged across the floor and furniture being assembled throughout the afternoon. Curious but hesitant, he decided to introduce himself.

He knocked on the door and waited. A young woman with short dark hair and paint-stained hands opened it. She introduced herself as Elena, an artist who had recently moved to the city to pursue her career. She seemed friendly and energetic, and her apartment was already filling up with canvases, plants, and colorful fabrics.

Over the following weeks, James and Elena began talking more often. They would sometimes share a cup of coffee in the hallway before work. She told him about her paintings and her dream of exhibiting in a real gallery. He talked about his work as an architect and the buildings he most admired around the city.

One Saturday morning, Elena knocked on James's door holding two tickets. A gallery downtown was hosting an exhibition, and she had an extra. James was surprised and genuinely delighted. He had not been to an art exhibition in years. Walking through the gallery that afternoon, listening to Elena explain each piece with quiet passion, James realized he had found a true friend.`,
  },
  {
    id: 'en-04',
    lang: 'en',
    title: 'The Mountain Trail',
    level: 'intermediate',
    emoji: '⛰️',
    wordCount: 170,
    text: `The trail began at a small wooden sign half-hidden by ferns at the edge of the forest. Lucas checked his map one more time, adjusted the straps of his backpack, and started walking. He had been planning this hike for months, and the morning air was crisp and cool.

For the first hour, the path wound gently through tall pine trees. The ground was soft with fallen needles, and shafts of pale sunlight filtered through the canopy above. Lucas kept a steady pace, enjoying the silence and the occasional call of a bird he could not identify.

The terrain grew steeper as he climbed. The trees thinned out, replaced by rocky outcrops and patches of wild grass. He stopped at a stream to fill his water bottle and eat a handful of trail mix. The view from this point already stretched far across the valley below, a patchwork of green fields and silver rivers.

By midday, he reached the summit. The wind was strong up here, tugging at his jacket. He sat on a boulder and looked out at the vast landscape spread before him: distant peaks still dusted with snow, forests rolling across the hills like green waves, and far away, the faint outline of a town.

He ate his lunch in silence, feeling both very small and strangely complete.`,
  },
  {
    id: 'es-01',
    lang: 'es',
    title: 'El Mercado',
    level: 'beginner',
    emoji: '🥦',
    wordCount: 110,
    text: `Los sabados por la manana, la abuela Rosa va al mercado con su canasta grande. Le gusta comprar frutas y verduras frescas directamente de los agricultores. Siempre llega temprano para encontrar los mejores productos.

En el mercado hay muchos puestos coloridos. Un senor vende tomates rojos y brillantes. Una senora ofrece quesos artesanales y miel. Hay flores por todos lados, y el olor es maravilloso. Los ninos corren entre los puestos mientras sus padres regatean los precios.

La abuela Rosa conoce a casi todos los vendedores. Los saluda con una sonrisa y pregunta por sus familias. Ella cree que comprar en el mercado no es solo una actividad practica, sino tambien una forma de mantener vivas las tradiciones del pueblo.

Cuando llega a casa, prepara una sopa con todas las verduras frescas. La familia se reune a la mesa y todos dicen que es la mejor sopa del mundo.`,
  },
  {
    id: 'es-02',
    lang: 'es',
    title: 'El Viejo Reloj',
    level: 'intermediate',
    emoji: '🕰️',
    wordCount: 150,
    text: `En el salon de la casa familiar habia un reloj antiguo que nadie habia tocado desde hacia decadas. Era grande, de madera oscura, con un pendulo que ya no se movia. Mi abuelo siempre decia que ese reloj habia pertenecido a su propio abuelo, aunque nadie sabia con certeza si eso era verdad.

Cuando yo era nino, me sentaba frente a el y me preguntaba que historias guardaria entre sus engranajes silenciosos. Imaginaba que habia marcado el tiempo de bodas, de partidas, de regresos. Que habia escuchado risas y llantos y el murmullo de conversaciones nocturnas.

Un dia, mi padre decidio llevarlo a un relojero del centro. El anciano lo examino durante largo tiempo, abriendo su espalda con cuidado, mirando las piezas con una lupa pequena. Al final dijo que podia repararlo, pero que tardaria varias semanas.

Cuando lo trajeron de vuelta, el pendulo empezo a moverse y el reloj sono por primera vez en mi vida. Era un sonido grave y suave, como una voz recordando algo muy antiguo. Toda la familia se quedo en silencio, escuchando.`,
  },
  {
    id: 'fr-01',
    lang: 'fr',
    title: 'La Boulangerie',
    level: 'beginner',
    emoji: '🥖',
    wordCount: 115,
    text: `Chaque matin, Thomas passe devant la boulangerie du quartier. L'odeur du pain chaud se repand dans la rue et il ne peut pas resister. Il pousse la porte et entre dans la boutique.

La boulangere, Madame Dupont, est toujours la premiere arrivee. Elle commence a travailler avant le lever du soleil pour que le pain soit pret a l'ouverture. Elle connait les habitudes de tous ses clients.

Thomas choisit une baguette bien doree et deux croissants. Il paie et echange quelques mots avec Madame Dupont sur la meteo et les nouvelles du quartier. Ce petit rituel quotidien lui donne l'impression d'appartenir a quelque chose.

Dans sa cuisine, il boit un cafe et mange un croissant encore tiede. Il pense que certaines choses simples, comme le pain frais du matin, peuvent rendre une journee entiere plus belle.`,
  },
  {
    id: 'de-01',
    lang: 'de',
    title: 'Der Bahnhof',
    level: 'beginner',
    emoji: '🚂',
    wordCount: 120,
    text: `Der Bahnhof der kleinen Stadt war schon sehr alt. Die hohen Fenster liessen viel Licht herein, und auf dem Boden lagen grosse Steinplatten, die von vielen Jahrzehnten glaenzten. An den Waenden hingen alte Plakate mit Bildern von Bergen und Seen.

Anna wartete auf den Zug nach Berlin. Sie hatte einen kleinen Koffer und eine Tasche mit Buecher. Es war ihr erstes Mal in der Hauptstadt, und sie war ein bisschen aufgeregt. Sie schaute auf die grosse Uhr und dann wieder auf die Gleise.

Ein alter Mann setzte sich neben sie und fragte freundlich, wohin sie fahre. Als sie antwortete, laechelte er und erzaehlte ihr von seiner eigenen ersten Reise nach Berlin, vor vielen Jahren. Er beschrieb die breiten Strassen, die Museen, das Licht der Stadt in der Nacht.

Als der Zug endlich ankam, dankte Anna dem alten Mann. Sie stieg ein, fand einen Fensterplatz und schaute hinaus, waehrend der Zug langsam den Bahnhof verliess.`,
  },
];

// ===== APP STATE =====
const STATE = {
  currentPage: 'library',
  currentLesson: null,
  selectedWord: null,
  selectedElement: null,
  vocabulary: {},   // { normalizedWord: { status, definition, notes, count, dateAdded } }
  stats: {
    lessonsCompleted: [],
    totalWordsRead: 0,
  },
  settings: {
    targetLang: 'en',
    nativeLang: 'pt',
  },
};

// Status codes
const STATUS = {
  NEW: 0,
  L1: 1,
  L2: 2,
  L3: 3,
  L4: 4,
  KNOWN: 5,
  IGNORED: -1,
};

// Status color mapping
const STATUS_COLORS = {
  [STATUS.NEW]: '#3b82f6',
  [STATUS.L1]: '#fbbf24',
  [STATUS.L2]: '#f59e0b',
  [STATUS.L3]: '#f97316',
  [STATUS.L4]: '#ef4444',
  [STATUS.KNOWN]: '#22c55e',
  [STATUS.IGNORED]: '#9ca3af',
};

const STATUS_LABELS = {
  [STATUS.NEW]: 'Nova',
  [STATUS.L1]: 'Nivel 1',
  [STATUS.L2]: 'Nivel 2',
  [STATUS.L3]: 'Nivel 3',
  [STATUS.L4]: 'Nivel 4',
  [STATUS.KNOWN]: 'Conhecida',
  [STATUS.IGNORED]: 'Ignorada',
};

// ===== PERSISTENCE =====
function saveState() {
  try {
    localStorage.setItem('linguaflow_vocab', JSON.stringify(STATE.vocabulary));
    localStorage.setItem('linguaflow_stats', JSON.stringify(STATE.stats));
    localStorage.setItem('linguaflow_settings', JSON.stringify(STATE.settings));
  } catch (e) {
    console.warn('Could not save to localStorage:', e);
  }
}

function loadState() {
  try {
    const vocab = localStorage.getItem('linguaflow_vocab');
    const stats = localStorage.getItem('linguaflow_stats');
    const settings = localStorage.getItem('linguaflow_settings');
    if (vocab) STATE.vocabulary = JSON.parse(vocab);
    if (stats) STATE.stats = JSON.parse(stats);
    if (settings) STATE.settings = JSON.parse(settings);
  } catch (e) {
    console.warn('Could not load from localStorage:', e);
  }
}

// ===== NAVIGATION =====
function navigateTo(page) {
  STATE.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  if (page === 'vocabulary') renderVocabularyPage();
  if (page === 'stats') renderStatsPage();
  if (page === 'library') renderLibrary();
}

// ===== LIBRARY =====
function renderLibrary() {
  const grid = document.getElementById('lessons-grid');
  const targetLang = STATE.settings.targetLang;
  const filtered = LESSONS.filter(l => l.lang === targetLang);

  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="padding:32px;color:#6b7280;">Nenhuma licao disponivel para este idioma ainda.</p>';
    return;
  }

  filtered.forEach(lesson => {
    const card = document.createElement('div');
    card.className = 'lesson-card';
    card.dataset.lessonId = lesson.id;

    const completed = STATE.stats.lessonsCompleted.includes(lesson.id);
    const progressPct = completed ? 100 : getLessonProgress(lesson);

    card.innerHTML = `
      <div class="lesson-card-thumb lang-${lesson.lang}">
        <span style="font-size:48px">${lesson.emoji}</span>
      </div>
      <div class="lesson-card-body">
        <div class="lesson-card-title">${lesson.title}</div>
        <div class="lesson-card-meta">
          <span class="level-badge level-${lesson.level}">${levelLabel(lesson.level)}</span>
          <span>${lesson.wordCount} palavras</span>
          ${completed ? '<span style="color:#22c55e;font-weight:600;">&#10003; Completo</span>' : ''}
        </div>
        <div class="lesson-progress-bar">
          <div class="lesson-progress-fill" style="width:${progressPct}%"></div>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openLesson(lesson.id));
    grid.appendChild(card);
  });
}

function getLessonProgress(lesson) {
  const words = tokenizeText(lesson.text)
    .filter(t => t.type === 'word')
    .map(t => normalize(t.text));
  const unique = [...new Set(words)];
  if (unique.length === 0) return 0;
  const known = unique.filter(w => {
    const entry = STATE.vocabulary[w];
    return entry && entry.status === STATUS.KNOWN;
  });
  return Math.round((known.length / unique.length) * 100);
}

function levelLabel(level) {
  const map = { beginner: 'Iniciante', intermediate: 'Intermediario', advanced: 'Avancado' };
  return map[level] || level;
}

// ===== TEXT TOKENIZER =====
function tokenizeText(text) {
  const tokens = [];
  // Split preserving words, punctuation, whitespace
  const regex = /([a-zA-ZÀ-ÿ\u00C0-\u017E'-]+)|([^a-zA-ZÀ-ÿ\u00C0-\u017E'-]+)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match[1]) {
      tokens.push({ type: 'word', text: match[1] });
    } else {
      tokens.push({ type: 'punct', text: match[2] });
    }
  }
  return tokens;
}

function normalize(word) {
  return word.toLowerCase().replace(/['-]/g, '');
}

// ===== OPEN LESSON / RENDER READER =====
function openLesson(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson) return;

  STATE.currentLesson = lesson;
  STATE.selectedWord = null;
  STATE.selectedElement = null;

  // Update header
  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-lang-badge').textContent = langLabel(lesson.lang);

  // Render text
  renderText(lesson);
  updateReaderStats();

  // Reset word panel
  showPanelEmpty();

  navigateTo('reader');
}

function langLabel(lang) {
  const map = { en: 'Ingles', es: 'Espanhol', fr: 'Frances', de: 'Alemao' };
  return map[lang] || lang;
}

function renderText(lesson) {
  const container = document.getElementById('text-display');
  container.innerHTML = '';

  const tokens = tokenizeText(lesson.text);
  const wordsSeen = new Set();

  tokens.forEach((token, idx) => {
    if (token.type === 'punct') {
      // Preserve newlines
      if (token.text.includes('\n\n')) {
        container.appendChild(document.createElement('br'));
        container.appendChild(document.createElement('br'));
        const rest = token.text.replace(/\n\n/g, '').trim();
        if (rest) container.appendChild(document.createTextNode(rest));
      } else {
        container.appendChild(document.createTextNode(token.text));
      }
    } else {
      const span = document.createElement('span');
      span.className = 'word-token';
      span.textContent = token.text;
      span.dataset.word = normalize(token.text);
      span.dataset.original = token.text;

      // Determine status
      const key = normalize(token.text);
      const entry = STATE.vocabulary[key];

      if (entry) {
        applyWordStatus(span, entry.status);
      } else {
        // First time seeing this word - mark as NEW
        applyWordStatus(span, STATUS.NEW);
        // Track in vocab as "new" (status 0 = not yet saved)
        // We don't save it until user interacts
      }

      span.addEventListener('click', () => handleWordClick(span));
      container.appendChild(span);

      // Count words seen in this reading session
      if (!wordsSeen.has(key)) {
        wordsSeen.add(key);
        STATE.stats.totalWordsRead = (STATE.stats.totalWordsRead || 0) + 1;
      }
    }
  });

  saveState();
}

function applyWordStatus(span, status) {
  // Remove all status classes
  span.className = 'word-token';

  if (status === STATUS.NEW || status === undefined || status === null) {
    span.classList.add('status-new');
  } else if (status === STATUS.L1) {
    span.classList.add('status-1');
  } else if (status === STATUS.L2) {
    span.classList.add('status-2');
  } else if (status === STATUS.L3) {
    span.classList.add('status-3');
  } else if (status === STATUS.L4) {
    span.classList.add('status-4');
  } else if (status === STATUS.KNOWN) {
    span.classList.add('status-known');
  } else if (status === STATUS.IGNORED) {
    span.classList.add('status-ignored');
  }
}

function updateReaderStats() {
  const container = document.getElementById('text-display');
  const wordSpans = container.querySelectorAll('.word-token');

  let newCount = 0, learningCount = 0, knownCount = 0;
  const seenWords = new Set();

  wordSpans.forEach(span => {
    const key = span.dataset.word;
    if (seenWords.has(key)) return;
    seenWords.add(key);

    const entry = STATE.vocabulary[key];
    if (!entry || entry.status === STATUS.NEW || entry.status === 0) {
      if (span.classList.contains('status-new')) newCount++;
    } else if (entry.status >= STATUS.L1 && entry.status <= STATUS.L4) {
      learningCount++;
    } else if (entry.status === STATUS.KNOWN) {
      knownCount++;
    }
  });

  document.getElementById('stat-new').textContent = newCount;
  document.getElementById('stat-learning').textContent = learningCount;
  document.getElementById('stat-known').textContent = knownCount;
}

// ===== WORD CLICK HANDLER =====
function handleWordClick(span) {
  const word = span.dataset.word;
  const original = span.dataset.original;

  // Deselect previous
  if (STATE.selectedElement) {
    STATE.selectedElement.classList.remove('selected');
  }

  span.classList.add('selected');
  STATE.selectedWord = word;
  STATE.selectedElement = span;

  showWordPanel(word, original);
}

function showWordPanel(key, original) {
  document.getElementById('panel-empty').style.display = 'none';
  document.getElementById('panel-content').style.display = 'flex';

  document.getElementById('panel-word').textContent = original;

  // Update status buttons
  const entry = STATE.vocabulary[key];
  const currentStatus = entry ? entry.status : STATUS.NEW;

  document.querySelectorAll('.status-btn').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.status) === currentStatus) {
      btn.classList.add('active');
    }
  });

  // Show user notes
  document.getElementById('user-notes-input').value = entry ? (entry.notes || '') : '';

  // Fetch translation
  fetchTranslation(key, original);

  // Show example sentences from current lesson
  showExamples(key, original);
}

function showPanelEmpty() {
  document.getElementById('panel-empty').style.display = 'flex';
  document.getElementById('panel-content').style.display = 'none';
}

// ===== TRANSLATION =====
async function fetchTranslation(key, word) {
  const resultEl = document.getElementById('translation-result');
  const loadingEl = document.getElementById('translation-loading');

  // Check if we have a cached definition
  const entry = STATE.vocabulary[key];
  if (entry && entry.definition) {
    resultEl.innerHTML = `
      <div class="main-translation">${entry.definition}</div>
    `;
    loadingEl.style.display = 'none';
    return;
  }

  loadingEl.style.display = 'flex';
  resultEl.innerHTML = '';

  try {
    const nativeLang = STATE.settings.nativeLang;
    const targetLang = STATE.settings.targetLang;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=${targetLang}|${nativeLang}`;

    const res = await fetch(url);
    const data = await res.json();

    loadingEl.style.display = 'none';

    if (data.responseStatus === 200) {
      const main = data.responseData.translatedText;
      const alts = data.matches
        ? data.matches
            .filter(m => m.quality > 50 && m.translation !== main)
            .slice(0, 3)
            .map(m => m.translation)
        : [];

      resultEl.innerHTML = `
        <div class="main-translation">${escHtml(main)}</div>
        ${alts.length > 0
          ? `<div class="alt-translations">Tambem: ${alts.map(escHtml).join(', ')}</div>`
          : ''}
      `;

      // Cache translation in vocab
      if (!STATE.vocabulary[key]) {
        STATE.vocabulary[key] = {
          status: STATUS.NEW,
          definition: main,
          notes: '',
          count: 1,
          dateAdded: new Date().toISOString(),
        };
      } else {
        STATE.vocabulary[key].definition = main;
      }
      saveState();
    } else {
      resultEl.innerHTML = `<span style="color:#9ca3af;font-size:13px;">Traducao nao encontrada</span>`;
    }
  } catch (err) {
    loadingEl.style.display = 'none';
    resultEl.innerHTML = `<span style="color:#9ca3af;font-size:13px;">Erro ao buscar traducao. Verifique sua conexao.</span>`;
  }
}

// ===== EXAMPLE SENTENCES =====
function showExamples(key, word) {
  const container = document.getElementById('word-examples');
  if (!STATE.currentLesson) {
    container.innerHTML = '';
    return;
  }

  const text = STATE.currentLesson.text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  const regex = new RegExp(`\\b${escRegex(word)}\\b`, 'i');

  const matching = sentences.filter(s => regex.test(s)).slice(0, 3);

  if (matching.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <h4>No texto</h4>
    ${matching.map(s => `
      <div class="example-sentence">
        ${s.trim().replace(regex, m => `<em>${m}</em>`)}
      </div>
    `).join('')}
  `;
}

// ===== SET WORD STATUS =====
function setWordStatus(key, status) {
  if (!STATE.vocabulary[key]) {
    STATE.vocabulary[key] = {
      status,
      definition: '',
      notes: '',
      count: 1,
      dateAdded: new Date().toISOString(),
    };
  } else {
    STATE.vocabulary[key].status = status;
  }
  STATE.vocabulary[key].count = (STATE.vocabulary[key].count || 0) + 1;
  saveState();

  // Update all spans with this word in the reader
  const container = document.getElementById('text-display');
  container.querySelectorAll(`.word-token[data-word="${CSS.escape(key)}"]`).forEach(span => {
    applyWordStatus(span, status);
    if (span === STATE.selectedElement) span.classList.add('selected');
  });

  // Update status buttons
  document.querySelectorAll('.status-btn').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.status) === status) btn.classList.add('active');
  });

  updateReaderStats();
  showToast(statusActionLabel(status));
}

function statusActionLabel(status) {
  const map = {
    [STATUS.L1]: 'Salvo como Nivel 1',
    [STATUS.L2]: 'Salvo como Nivel 2',
    [STATUS.L3]: 'Salvo como Nivel 3',
    [STATUS.L4]: 'Salvo como Nivel 4',
    [STATUS.KNOWN]: 'Marcado como Conhecido!',
    [STATUS.IGNORED]: 'Palavra ignorada',
  };
  return map[status] || 'Status atualizado';
}

// ===== MARK ALL KNOWN =====
function markAllKnown() {
  const container = document.getElementById('text-display');
  const spans = container.querySelectorAll('.word-token.status-new');
  const words = new Set();
  spans.forEach(span => words.add(span.dataset.word));

  if (words.size === 0) {
    showToast('Nenhuma palavra nova para marcar!');
    return;
  }

  words.forEach(key => {
    if (!STATE.vocabulary[key]) {
      STATE.vocabulary[key] = {
        status: STATUS.KNOWN,
        definition: '',
        notes: '',
        count: 1,
        dateAdded: new Date().toISOString(),
      };
    } else if (STATE.vocabulary[key].status === STATUS.NEW || STATE.vocabulary[key].status === 0) {
      STATE.vocabulary[key].status = STATUS.KNOWN;
    }
  });

  saveState();
  renderText(STATE.currentLesson);
  updateReaderStats();

  // Track lesson
  if (!STATE.stats.lessonsCompleted.includes(STATE.currentLesson.id)) {
    STATE.stats.lessonsCompleted.push(STATE.currentLesson.id);
    saveState();
  }

  showToast(`${words.size} palavras marcadas como conhecidas!`);
}

// ===== VOCABULARY PAGE =====
function renderVocabularyPage() {
  const filter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  const searchVal = document.getElementById('vocab-search').value.toLowerCase();

  const tbody = document.getElementById('vocab-list');
  const emptyEl = document.getElementById('vocab-empty');
  tbody.innerHTML = '';

  let entries = Object.entries(STATE.vocabulary);

  if (filter !== 'all') {
    const statusNum = parseInt(filter);
    entries = entries.filter(([, v]) => v.status === statusNum);
  }

  if (searchVal) {
    entries = entries.filter(([word]) => word.includes(searchVal));
  }

  if (entries.length === 0) {
    emptyEl.style.display = 'block';
    return;
  }

  emptyEl.style.display = 'none';

  // Sort: most recent first
  entries.sort((a, b) => (b[1].dateAdded || '') > (a[1].dateAdded || '') ? 1 : -1);

  entries.forEach(([word, data]) => {
    const tr = document.createElement('tr');
    const color = STATUS_COLORS[data.status] || '#9ca3af';
    const label = STATUS_LABELS[data.status] || '-';

    tr.innerHTML = `
      <td class="vocab-word-cell">${escHtml(word)}</td>
      <td class="vocab-def-cell">${escHtml(data.definition || data.notes || '-')}</td>
      <td>
        <span class="vocab-status-dot" style="background:${color}"></span>
        ${label}
      </td>
      <td>${data.count || 1}</td>
      <td class="vocab-actions">
        <button class="btn-danger btn-del" data-word="${escAttr(word)}">Remover</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.btn-del').forEach(btn => {
    btn.addEventListener('click', () => {
      delete STATE.vocabulary[btn.dataset.word];
      saveState();
      renderVocabularyPage();
      showToast('Palavra removida');
    });
  });
}

// ===== STATS PAGE =====
function renderStatsPage() {
  const entries = Object.values(STATE.vocabulary);

  const known = entries.filter(e => e.status === STATUS.KNOWN).length;
  const lingqs = entries.filter(e => e.status >= STATUS.L1 && e.status <= STATUS.L4).length;
  const newWords = entries.filter(e => e.status === STATUS.NEW).length;

  document.getElementById('total-known').textContent = known.toLocaleString();
  document.getElementById('total-lingqs').textContent = lingqs.toLocaleString();
  document.getElementById('total-lessons').textContent = STATE.stats.lessonsCompleted.length;
  document.getElementById('total-words-read').textContent = (STATE.stats.totalWordsRead || 0).toLocaleString();

  // Distribution
  const dist = document.getElementById('vocab-distribution');
  const counts = {
    new: newWords,
    l1: entries.filter(e => e.status === STATUS.L1).length,
    l2: entries.filter(e => e.status === STATUS.L2).length,
    l3: entries.filter(e => e.status === STATUS.L3).length,
    l4: entries.filter(e => e.status === STATUS.L4).length,
    known,
  };
  const maxVal = Math.max(...Object.values(counts), 1);

  dist.innerHTML = [
    { key: 'new', label: 'Novas', barClass: 'bar-new' },
    { key: 'l1', label: 'Nivel 1', barClass: 'bar-1' },
    { key: 'l2', label: 'Nivel 2', barClass: 'bar-2' },
    { key: 'l3', label: 'Nivel 3', barClass: 'bar-3' },
    { key: 'l4', label: 'Nivel 4', barClass: 'bar-4' },
    { key: 'known', label: 'Conhecidas', barClass: 'bar-known' },
  ].map(({ key, label, barClass }) => {
    const count = counts[key];
    const pct = maxVal > 0 ? Math.max((count / maxVal) * 100, count > 0 ? 4 : 0) : 0;
    return `
      <div class="dist-row">
        <div class="dist-label">${label}</div>
        <div class="dist-bar-wrap">
          <div class="dist-bar ${barClass}" style="width:${pct}%">
            ${count > 0 ? count : ''}
          </div>
        </div>
        <div class="dist-count">${count}</div>
      </div>
    `;
  }).join('');

  // Recent words
  const recentEl = document.getElementById('recent-words-list');
  const recent = Object.entries(STATE.vocabulary)
    .filter(([, v]) => v.dateAdded)
    .sort((a, b) => b[1].dateAdded > a[1].dateAdded ? 1 : -1)
    .slice(0, 30);

  if (recent.length === 0) {
    recentEl.innerHTML = '<p style="color:#9ca3af;font-size:14px;">Sem palavras ainda. Leia um texto para comecar!</p>';
    return;
  }

  recentEl.innerHTML = `<div class="recent-words-grid">${
    recent.map(([word, data]) => {
      const color = STATUS_COLORS[data.status] || '#9ca3af';
      return `
        <div class="recent-word-chip">
          <span class="chip-dot" style="background:${color}"></span>
          ${escHtml(word)}
        </div>
      `;
    }).join('')
  }</div>`;
}

// ===== TEXT-TO-SPEECH =====
function speakWord(word) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = langToLocale(STATE.settings.targetLang);
    utter.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  } else {
    showToast('Sintese de voz nao suportada neste navegador');
  }
}

function langToLocale(lang) {
  const map = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE' };
  return map[lang] || 'en-US';
}

// ===== TOAST =====
let toastTimeout;
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== UTILS =====
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escAttr(str) {
  return escHtml(str);
}

function escRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ===== EVENT LISTENERS =====
function initEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Back to library
  document.getElementById('btn-back-to-library').addEventListener('click', () => {
    navigateTo('library');
  });

  // Language selectors
  document.getElementById('target-lang').addEventListener('change', e => {
    STATE.settings.targetLang = e.target.value;
    saveState();
    renderLibrary();
  });

  document.getElementById('native-lang').addEventListener('change', e => {
    STATE.settings.nativeLang = e.target.value;
    saveState();
  });

  // Status buttons
  document.querySelectorAll('.status-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!STATE.selectedWord) return;
      const status = parseInt(btn.dataset.status);
      setWordStatus(STATE.selectedWord, status);
    });
  });

  // Mark all known
  document.getElementById('btn-mark-all-known').addEventListener('click', markAllKnown);

  // Save notes
  document.getElementById('btn-save-notes').addEventListener('click', () => {
    if (!STATE.selectedWord) return;
    const notes = document.getElementById('user-notes-input').value.trim();
    if (!STATE.vocabulary[STATE.selectedWord]) {
      STATE.vocabulary[STATE.selectedWord] = {
        status: STATUS.NEW,
        definition: '',
        notes,
        count: 1,
        dateAdded: new Date().toISOString(),
      };
    } else {
      STATE.vocabulary[STATE.selectedWord].notes = notes;
    }
    saveState();
    showToast('Notas salvas!');
  });

  // Speak
  document.getElementById('btn-speak').addEventListener('click', () => {
    if (STATE.selectedWord) {
      const original = STATE.selectedElement?.dataset.original || STATE.selectedWord;
      speakWord(original);
    }
  });

  // Vocabulary filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderVocabularyPage();
    });
  });

  // Vocabulary search
  document.getElementById('vocab-search').addEventListener('input', () => {
    renderVocabularyPage();
  });

  // Sync language selector with saved settings
  document.getElementById('target-lang').value = STATE.settings.targetLang;
  document.getElementById('native-lang').value = STATE.settings.nativeLang;

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (!STATE.selectedWord || STATE.currentPage !== 'reader') return;
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;

    const keyMap = {
      '1': STATUS.L1,
      '2': STATUS.L2,
      '3': STATUS.L3,
      '4': STATUS.L4,
      'k': STATUS.KNOWN,
      'K': STATUS.KNOWN,
      'i': STATUS.IGNORED,
      'I': STATUS.IGNORED,
    };

    if (keyMap[e.key] !== undefined) {
      setWordStatus(STATE.selectedWord, keyMap[e.key]);
    }
  });
}

// ===== INIT =====
function init() {
  loadState();
  initEventListeners();
  renderLibrary();
}

document.addEventListener('DOMContentLoaded', init);
