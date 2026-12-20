(() => {
  'use strict';

  const STORAGE_KEY = 'german_vocab_custom_words_v1';
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const state = {
    baseWords: [],
    customWords: [],
    allWords: [],
    mode: 'cards', // 'cards' | 'quiz'
    genderFilter: 'all', // 'all' | 'der' | 'die' | 'das'
    azLang: 'de', // 'de' | 'vi' | 'en'
    azLetter: 'ALL', // 'ALL' | 'A'..'Z'
    searchQuery: '',
    quiz: {
      deck: [],
      index: 0,
      currentWord: null,
      answered: false,
      correct: 0,
      total: 0,
      streak: 0,
    },
  };

  // DOM References
  const els = {
    btnModeCards: document.getElementById('btn-mode-cards'),
    btnModeQuiz: document.getElementById('btn-mode-quiz'),
    cardsView: document.getElementById('cards-view'),
    quizView: document.getElementById('quiz-view'),

    btnToggleTheory: document.getElementById('btn-toggle-theory'),
    theoryBody: document.getElementById('theory-body'),

    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    genderPills: document.querySelectorAll('.gender-pill'),
    countAll: document.getElementById('count-all'),
    countDer: document.getElementById('count-der'),
    countDie: document.getElementById('count-die'),
    countDas: document.getElementById('count-das'),

    azLangBtns: document.querySelectorAll('.az-lang-btn'),
    azBar: document.getElementById('az-bar'),

    resultsSummary: document.getElementById('results-summary'),
    btnResetFilters: document.getElementById('btn-reset-filters'),
    wordGrid: document.getElementById('word-grid'),
    emptyState: document.getElementById('empty-state'),
    btnEmptyReset: document.getElementById('btn-empty-reset'),

    // Quiz
    quizScore: document.getElementById('quiz-score'),
    quizStreak: document.getElementById('quiz-streak'),
    quizAccuracy: document.getElementById('quiz-accuracy'),
    btnQuizReset: document.getElementById('btn-quiz-reset'),
    quizCard: document.getElementById('quiz-card'),
    quizBadge: document.getElementById('quiz-badge'),
    quizWord: document.getElementById('quiz-word'),
    btnQuizSpeak: document.getElementById('btn-quiz-speak'),
    quizIpa: document.getElementById('quiz-ipa'),
    quizMeaning: document.getElementById('quiz-meaning'),
    quizChoiceBtns: document.querySelectorAll('.quiz-choice-btn'),
    quizFeedback: document.getElementById('quiz-feedback'),
    btnQuizNext: document.getElementById('btn-quiz-next'),

    // Add Word Modal & Export/Import
    btnOpenAddModal: document.getElementById('btn-open-add-modal'),
    btnExportJson: document.getElementById('btn-export-json'),
    btnImportJson: document.getElementById('btn-import-json'),
    inputImportJson: document.getElementById('input-import-json'),

    modal: document.getElementById('add-word-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    addWordForm: document.getElementById('add-word-form'),
    modalIconPreview: document.getElementById('modal-icon-preview'),
    modalPreviewGerman: document.getElementById('modal-preview-german'),
    modalPreviewMeaning: document.getElementById('modal-preview-meaning'),
    inputGerman: document.getElementById('input-german'),
    inputIpa: document.getElementById('input-ipa'),
    inputVietnamese: document.getElementById('input-vietnamese'),
    inputEnglish: document.getElementById('input-english'),

    toast: document.getElementById('toast'),
  };

  // Safe SVG helper against contract window.GERMAN_ICONS
  function resolveGetWordSvg(iconKey, english, vietnamese) {
    const fn =
      (window.GERMAN_ICONS && typeof window.GERMAN_ICONS.getWordSvg === 'function'
        ? window.GERMAN_ICONS.getWordSvg
        : null) ||
      (typeof window.getWordSvg === 'function' ? window.getWordSvg : null);

    if (fn) {
      try {
        const svg = fn(iconKey, english, vietnamese);
        if (svg && typeof svg === 'string') return svg;
      } catch (err) {
        console.warn('getWordSvg error:', err);
      }
    }

    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>' +
      '</svg>'
    );
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str ?? '')
      .trim()
      .replace(/[Ää]/g, 'a')
      .replace(/[Öö]/g, 'o')
      .replace(/[Üü]/g, 'u')
      .replace(/ß/g, 's')
      .replace(/[Đđ]/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function extractArticleAndNoun(germanText, fallbackArticle) {
    const trimmed = String(germanText ?? '').trim();
    const match = trimmed.match(/^(der|die|das)\s+(.+)$/i);
    if (match) {
      return {
        article: match[1].toLowerCase(),
        noun: match[2].trim(),
      };
    }
    return {
      article: fallbackArticle || 'der',
      noun: trimmed,
    };
  }

  function normalizeWordRecord(raw, idx) {
    if (!raw || typeof raw !== 'object') return null;
    const rawArticle = String(raw.article || '').toLowerCase().trim();
    const validArticle = ['der', 'die', 'das'].includes(rawArticle) ? rawArticle : null;
    const parsed = extractArticleAndNoun(raw.german || raw.noun || '', validArticle || 'der');
    const article = validArticle || parsed.article;
    const noun = String(raw.noun || parsed.noun || '').trim();
    if (!noun) return null;

    const german = `${article} ${noun}`;
    const english = String(raw.english || '').trim();
    const vietnamese = String(raw.vietnamese || '').trim();
    const ipa = String(raw.ipa || '').trim();
    const iconKey = String(raw.iconKey || english || noun).trim().toLowerCase().replace(/\s+/g, '-');
    const id = raw.id || `word-${idx}-${noun.toLowerCase()}`;
    const audio = raw.audio ? String(raw.audio).trim() : '';

    return {
      id,
      german,
      article,
      noun,
      ipa,
      english,
      vietnamese,
      iconKey,
      audio,
    };
  }

  function getStartingLetter(word, lang) {
    let source = '';
    if (lang === 'de') {
      source = word.noun || extractArticleAndNoun(word.german, word.article).noun;
    } else if (lang === 'vi') {
      source = word.vietnamese || '';
    } else {
      source = word.english || '';
    }

    const trimmed = source.trim();
    if (!trimmed) return '';

    const normalized = normalizeText(trimmed).toUpperCase();
    const match = normalized.match(/[A-Z]/);
    return match ? match[0] : '';
  }

  // Toast
  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  // Audio Playback (Bundled German MP3s -> local de-DE SpeechSynthesis -> Google TTS fallback)
  let activeAudio = null;
  let activeSpeakingEl = null;

  function stopCurrentSpeech() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (_) {
        // ignore
      }
      activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {
        // ignore
      }
    }
    if (activeSpeakingEl) {
      activeSpeakingEl.classList.remove('is-speaking');
      activeSpeakingEl = null;
    }
  }

  function playAudioSrc(src, el, onFallback) {
    const audio = new Audio(src);
    activeAudio = audio;
    const clear = () => {
      if (activeAudio === audio) activeAudio = null;
      if (el) el.classList.remove('is-speaking');
      if (activeSpeakingEl === el) activeSpeakingEl = null;
    };
    audio.addEventListener('ended', clear, { once: true });
    audio.addEventListener(
      'error',
      () => {
        clear();
        if (typeof onFallback === 'function') onFallback();
      },
      { once: true }
    );
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        console.warn('Audio play failed:', err);
        clear();
        if (typeof onFallback === 'function') onFallback();
      });
    }
  }

  function speakWithGermanVoiceOrTts(text, el) {
    if ('speechSynthesis' in window) {
      try {
        const voices = window.speechSynthesis.getVoices();
        const deVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
        if (deVoice) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'de-DE';
          utterance.voice = deVoice;
          utterance.rate = 0.92;
          const clear = () => {
            if (el) el.classList.remove('is-speaking');
            if (activeSpeakingEl === el) activeSpeakingEl = null;
          };
          utterance.onend = clear;
          utterance.onerror = clear;
          window.speechSynthesis.speak(utterance);
          return;
        }
      } catch (err) {
        console.warn('SpeechSynthesis error:', err);
      }
    }

    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=de&q=${encodeURIComponent(
      text
    )}`;
    playAudioSrc(ttsUrl, el, () => {
      showToast('Không thể phát âm tiếng Đức khi ngoại tuyến.');
    });
  }

  function speakGerman(wordOrText, buttonEl) {
    stopCurrentSpeech();

    let wordObj = null;
    let text = '';
    if (wordOrText && typeof wordOrText === 'object') {
      wordObj = wordOrText;
      text = wordObj.german || wordObj.noun || '';
    } else {
      text = String(wordOrText || '').trim();
      wordObj = state.allWords.find((w) => w.german === text || w.id === text) || null;
    }

    if (!text) return;

    if (buttonEl) {
      buttonEl.classList.add('is-speaking');
      activeSpeakingEl = buttonEl;
    }

    const bundledSrc = wordObj && wordObj.audio ? wordObj.audio : null;
    if (bundledSrc) {
      playAudioSrc(bundledSrc, buttonEl, () => {
        if (buttonEl) {
          buttonEl.classList.add('is-speaking');
          activeSpeakingEl = buttonEl;
        }
        speakWithGermanVoiceOrTts(text, buttonEl);
      });
      return;
    }

    speakWithGermanVoiceOrTts(text, buttonEl);
  }

  // Storage
  function loadCustomWords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item, i) => normalizeWordRecord(item, `custom-${i}`)).filter(Boolean);
    } catch (err) {
      console.warn('Failed to load custom words from localStorage:', err);
      return [];
    }
  }

  function saveCustomWords(words) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
    } catch (err) {
      console.warn('Failed to save custom words to localStorage:', err);
      showToast('Không thể lưu vào localStorage.');
    }
  }

  function rebuildWordList() {
    const map = new Map();
    for (const w of state.baseWords) {
      map.set(`${w.article}:${w.noun.toLowerCase()}`, w);
    }
    for (const w of state.customWords) {
      map.set(`${w.article}:${w.noun.toLowerCase()}`, w);
    }
    state.allWords = Array.from(map.values());
  }

  // Filtering
  function matchesSearchAndLetter(word) {
    if (state.azLetter !== 'ALL') {
      const startLetter = getStartingLetter(word, state.azLang);
      if (startLetter !== state.azLetter) return false;
    }

    const q = state.searchQuery.trim();
    if (!q) return true;

    const qLower = q.toLowerCase();
    const qNorm = normalizeText(q);

    const fields = [word.german, word.noun, word.vietnamese, word.english, word.ipa];
    return fields.some((f) => {
      const val = String(f || '');
      return val.toLowerCase().includes(qLower) || normalizeText(val).includes(qNorm);
    });
  }

  function getFilteredWords() {
    return state.allWords.filter((word) => {
      if (!matchesSearchAndLetter(word)) return false;
      if (state.genderFilter !== 'all' && word.article !== state.genderFilter) return false;
      return true;
    });
  }

  function updateGenderCounts() {
    const baseFiltered = state.allWords.filter(matchesSearchAndLetter);
    const counts = { all: baseFiltered.length, der: 0, die: 0, das: 0 };
    for (const w of baseFiltered) {
      if (counts[w.article] !== undefined) counts[w.article] += 1;
    }
    els.countAll.textContent = counts.all;
    els.countDer.textContent = counts.der;
    els.countDie.textContent = counts.die;
    els.countDas.textContent = counts.das;
  }

  function renderAzBar() {
    const availableLetters = new Set();
    for (const w of state.allWords) {
      if (state.genderFilter !== 'all' && w.article !== state.genderFilter) continue;
      const letter = getStartingLetter(w, state.azLang);
      if (letter) availableLetters.add(letter);
    }

    const allBtn = `<button type="button" class="az-letter-btn ${
      state.azLetter === 'ALL' ? 'is-active' : ''
    }" data-letter="ALL">Tất cả</button>`;

    const letterBtns = ALPHABET.map((letter) => {
      const isActive = state.azLetter === letter;
      const isEmpty = !availableLetters.has(letter);
      return `<button type="button" class="az-letter-btn ${isActive ? 'is-active' : ''} ${
        isEmpty ? 'is-empty' : ''
      }" data-letter="${letter}">${letter}</button>`;
    }).join('');

    els.azBar.innerHTML = allBtn + letterBtns;
  }

  const GENDER_META = {
    der: { label: 'der', sub: 'Giống Đực' },
    die: { label: 'die', sub: 'Giống Cái' },
    das: { label: 'das', sub: 'Giống Trung' },
  };

  function renderWordCard(word) {
    const svg = resolveGetWordSvg(word.iconKey, word.english, word.vietnamese);
    const articleSafe = escapeHtml(word.article);
    const nounSafe = escapeHtml(word.noun);
    const ipaSafe = escapeHtml(word.ipa || '—');
    const meaningSafe = `${escapeHtml(word.vietnamese)} • ${escapeHtml(word.english)}`;

    return `
      <article
        class="word-card word-card--${articleSafe}"
        data-word-id="${escapeHtml(word.id)}"
        data-speak="${escapeHtml(word.german)}"
        tabindex="0"
        role="button"
        aria-label="Nghe phát âm ${escapeHtml(word.german)}"
      >
        <button
          type="button"
          class="speak-btn"
          data-word-id="${escapeHtml(word.id)}"
          data-speak="${escapeHtml(word.german)}"
          aria-label="Nghe phát âm ${escapeHtml(word.german)}"
          title="Nghe phát âm"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        </button>
        <div class="icon-badge icon-badge--${articleSafe}" aria-hidden="true">
          ${svg}
        </div>
        <div class="word-german">
          <span class="word-article--${articleSafe}">${articleSafe}</span> ${nounSafe}
        </div>
        <div class="word-ipa">${ipaSafe}</div>
        <div class="word-meaning">${meaningSafe}</div>
      </article>
    `;
  }

  function renderCards() {
    updateGenderCounts();
    renderAzBar();

    const filtered = getFilteredWords();
    const hasFilters =
      state.genderFilter !== 'all' || state.azLetter !== 'ALL' || state.searchQuery.trim() !== '';

    els.resultsSummary.textContent = `Hiển thị ${filtered.length} / ${state.allWords.length} từ`;
    els.btnResetFilters.hidden = !hasFilters;

    if (filtered.length === 0) {
      els.wordGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    if (state.genderFilter === 'all') {
      els.wordGrid.className = 'gender-columns';
      const groups = { der: [], die: [], das: [] };
      for (const word of filtered) {
        if (groups[word.article]) groups[word.article].push(word);
      }

      els.wordGrid.innerHTML = ['der', 'die', 'das']
        .map((gender) => {
          const meta = GENDER_META[gender];
          const items = groups[gender];
          const cardsHtml =
            items.length > 0
              ? items.map(renderWordCard).join('')
              : '<div class="column-empty">Không có từ</div>';

          return `
            <div class="gender-column gender-column--${gender}">
              <button
                type="button"
                class="column-header column-header--${gender}"
                data-column-gender="${gender}"
                aria-label="Lọc chỉ xem giống ${meta.label} (${meta.sub})"
              >
                <span class="column-header-top">
                  <span>${meta.label}</span>
                  <span class="column-header-count">${items.length}</span>
                </span>
                <span class="column-header-sub">${meta.sub}</span>
              </button>
              ${cardsHtml}
            </div>
          `;
        })
        .join('');
    } else {
      els.wordGrid.className = 'word-grid';
      els.wordGrid.innerHTML = filtered.map(renderWordCard).join('');
    }
  }

  // Quiz Logic
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuizDeck() {
    const filtered = getFilteredWords();
    const pool = filtered.length > 0 ? filtered : state.allWords;
    state.quiz.deck = shuffleArray(pool);
    state.quiz.index = 0;
  }

  function updateQuizScoreboard() {
    const { correct, total, streak } = state.quiz;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    els.quizScore.textContent = `${correct} / ${total}`;
    els.quizStreak.textContent = String(streak);
    els.quizAccuracy.textContent = `${pct}%`;
  }

  function loadNextQuizWord() {
    if (state.allWords.length === 0) return;
    if (state.quiz.index >= state.quiz.deck.length) {
      buildQuizDeck();
    }

    const word = state.quiz.deck[state.quiz.index];
    state.quiz.index += 1;
    state.quiz.currentWord = word;
    state.quiz.answered = false;

    els.quizCard.classList.remove('is-der', 'is-die', 'is-das');
    els.quizBadge.classList.remove('is-der', 'is-die', 'is-das');
    els.quizBadge.innerHTML = resolveGetWordSvg(word.iconKey, word.english, word.vietnamese);

    els.quizWord.textContent = `___ ${word.noun}`;
    els.quizIpa.textContent = word.ipa || '';
    els.quizMeaning.textContent = `${word.vietnamese} • ${word.english}`;

    els.quizFeedback.hidden = true;
    els.quizFeedback.classList.remove('is-correct', 'is-wrong');
    els.btnQuizNext.hidden = true;

    els.quizChoiceBtns.forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove('is-dimmed', 'is-correct');
    });
  }

  function handleQuizAnswer(choice) {
    if (state.quiz.answered || !state.quiz.currentWord) return;
    state.quiz.answered = true;
    const word = state.quiz.currentWord;
    const isCorrect = choice === word.article;

    state.quiz.total += 1;
    if (isCorrect) {
      state.quiz.correct += 1;
      state.quiz.streak += 1;
    } else {
      state.quiz.streak = 0;
    }
    updateQuizScoreboard();

    els.quizCard.classList.add(`is-${word.article}`);
    els.quizBadge.classList.add(`is-${word.article}`);
    els.quizWord.innerHTML = `<span class="word-article--${escapeHtml(word.article)}">${escapeHtml(
      word.article
    )}</span> ${escapeHtml(word.noun)}`;

    els.quizChoiceBtns.forEach((btn) => {
      btn.disabled = true;
      const btnChoice = btn.dataset.choice;
      if (btnChoice === word.article) {
        btn.classList.add('is-correct');
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    els.quizFeedback.hidden = false;
    els.quizFeedback.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    els.quizFeedback.textContent = isCorrect
      ? `Chính xác! ${word.german}`
      : `Chưa đúng — Đáp án đúng là: ${word.german}`;

    els.btnQuizNext.hidden = false;
  }

  function setMode(mode) {
    state.mode = mode;
    const isCards = mode === 'cards';
    els.btnModeCards.classList.toggle('is-active', isCards);
    els.btnModeCards.setAttribute('aria-selected', String(isCards));
    els.btnModeQuiz.classList.toggle('is-active', !isCards);
    els.btnModeQuiz.setAttribute('aria-selected', String(!isCards));

    els.cardsView.hidden = !isCards;
    els.quizView.hidden = isCards;

    if (!isCards && !state.quiz.currentWord) {
      buildQuizDeck();
      loadNextQuizWord();
    }
  }

  // Modal Preview & Add Word
  function updateModalPreview() {
    const selectedRadio = els.addWordForm.querySelector('input[name="article"]:checked');
    const selectedArticle = selectedRadio ? selectedRadio.value : 'der';
    const parsed = extractArticleAndNoun(els.inputGerman.value, selectedArticle);
    const article = selectedArticle;
    const noun = parsed.noun || '...';
    const english = els.inputEnglish.value.trim() || 'English';
    const vietnamese = els.inputVietnamese.value.trim() || 'Nghĩa tiếng Việt';

    els.modalIconPreview.className = `icon-badge icon-badge--${article}`;
    els.modalIconPreview.innerHTML = resolveGetWordSvg('', english, vietnamese);
    els.modalPreviewGerman.textContent = `${article} ${noun}`;
    els.modalPreviewMeaning.textContent = `${vietnamese} • ${english}`;
  }

  function openAddModal() {
    els.addWordForm.reset();
    updateModalPreview();
    els.modal.hidden = false;
    els.inputGerman.focus();
  }

  function closeAddModal() {
    els.modal.hidden = true;
  }

  function handleAddWordSubmit(e) {
    e.preventDefault();
    const selectedRadio = els.addWordForm.querySelector('input[name="article"]:checked');
    const selectedArticle = selectedRadio ? selectedRadio.value : 'der';
    const parsed = extractArticleAndNoun(els.inputGerman.value, selectedArticle);

    const article = ['der', 'die', 'das'].includes(selectedArticle) ? selectedArticle : parsed.article;
    const noun = parsed.noun;
    const ipa = els.inputIpa.value.trim();
    const vietnamese = els.inputVietnamese.value.trim();
    const english = els.inputEnglish.value.trim();

    if (!noun || !vietnamese || !english) {
      showToast('Vui lòng nhập đầy đủ danh từ, nghĩa tiếng Việt và tiếng Anh.');
      return;
    }

    const newWord = normalizeWordRecord(
      {
        id: `custom-${Date.now()}`,
        german: `${article} ${noun}`,
        article,
        noun,
        ipa,
        english,
        vietnamese,
        iconKey: english.toLowerCase().replace(/\s+/g, '-'),
      },
      Date.now()
    );

    state.customWords.unshift(newWord);
    saveCustomWords(state.customWords);
    rebuildWordList();
    renderCards();
    closeAddModal();
    showToast(`Đã thêm "${newWord.german}"!`);
  }

  // Export & Import JSON
  function handleExportJson() {
    const blob = new Blob([JSON.stringify(state.allWords, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'words.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Đã tải xuống words.json (${state.allWords.length} từ).`);
  }

  function handleImportJsonFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!Array.isArray(parsed)) {
          showToast('Tệp JSON phải là một mảng danh sách từ vựng.');
          return;
        }
        const normalized = parsed.map((item, idx) => normalizeWordRecord(item, `import-${idx}`)).filter(Boolean);
        if (normalized.length === 0) {
          showToast('Không tìm thấy từ vựng hợp lệ trong tệp JSON.');
          return;
        }

        // Keep only words that aren't identical to baseWords, or store all imported as custom overlay
        const baseKeys = new Set(state.baseWords.map((w) => `${w.article}:${w.noun.toLowerCase()}`));
        const newCustoms = [];
        for (const w of normalized) {
          const key = `${w.article}:${w.noun.toLowerCase()}`;
          if (!baseKeys.has(key)) {
            newCustoms.push(w);
          }
        }

        state.customWords = newCustoms;
        saveCustomWords(state.customWords);
        rebuildWordList();
        renderCards();
        buildQuizDeck();
        showToast(`Đã nhập ${normalized.length} từ từ tệp JSON.`);
      } catch (err) {
        console.warn('JSON import error:', err);
        showToast('Tệp JSON không hợp lệ.');
      } finally {
        els.inputImportJson.value = '';
      }
    };
    reader.readAsText(file);
  }

  function resetAllFilters() {
    state.genderFilter = 'all';
    state.azLetter = 'ALL';
    state.searchQuery = '';
    els.searchInput.value = '';
    els.btnClearSearch.hidden = true;

    els.genderPills.forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.gender === 'all');
    });

    renderCards();
  }

  // Event Listeners
  function bindEvents() {
    if (els.btnToggleTheory && els.theoryBody) {
      els.btnToggleTheory.addEventListener('click', () => {
        const isHidden = els.theoryBody.hidden;
        els.theoryBody.hidden = !isHidden;
        els.btnToggleTheory.setAttribute('aria-expanded', String(isHidden));
        els.btnToggleTheory.textContent = isHidden ? 'Thu gọn' : 'Xem mẹo';
      });
    }

    els.btnModeCards.addEventListener('click', () => setMode('cards'));
    els.btnModeQuiz.addEventListener('click', () => setMode('quiz'));

    // Search
    els.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      els.btnClearSearch.hidden = state.searchQuery.length === 0;
      renderCards();
    });

    els.btnClearSearch.addEventListener('click', () => {
      state.searchQuery = '';
      els.searchInput.value = '';
      els.btnClearSearch.hidden = true;
      renderCards();
      els.searchInput.focus();
    });

    // Gender pills
    els.genderPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.genderFilter = pill.dataset.gender || 'all';
        els.genderPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderCards();
      });
    });

    // A-Z Language tabs
    els.azLangBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.azLang = btn.dataset.lang || 'de';
        els.azLangBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCards();
      });
    });

    // A-Z Letter bar (event delegation)
    els.azBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.az-letter-btn');
      if (!btn) return;
      state.azLetter = btn.dataset.letter || 'ALL';
      renderCards();
    });

    // Reset filters
    els.btnResetFilters.addEventListener('click', resetAllFilters);
    els.btnEmptyReset.addEventListener('click', resetAllFilters);

    // Card click, speak button & column header click (event delegation)
    els.wordGrid.addEventListener('click', (e) => {
      const colBtn = e.target.closest('.column-header');
      if (colBtn) {
        const targetGender = colBtn.dataset.columnGender;
        if (targetGender) {
          state.genderFilter = state.genderFilter === targetGender ? 'all' : targetGender;
          els.genderPills.forEach((p) =>
            p.classList.toggle('is-active', p.dataset.gender === state.genderFilter)
          );
          renderCards();
        }
        return;
      }

      const speakBtn = e.target.closest('.speak-btn');
      if (speakBtn) {
        const card = speakBtn.closest('.word-card');
        const wordId = speakBtn.dataset.wordId;
        const wordObj = state.allWords.find((w) => w.id === wordId) || speakBtn.dataset.speak;
        if (wordObj) speakGerman(wordObj, card || speakBtn);
        return;
      }

      const card = e.target.closest('.word-card');
      if (card) {
        const wordId = card.dataset.wordId;
        const wordObj = state.allWords.find((w) => w.id === wordId) || card.dataset.speak;
        if (wordObj) speakGerman(wordObj, card);
      }
    });

    els.wordGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.word-card');
      if (!card || e.target.closest('.speak-btn')) return;
      e.preventDefault();
      const wordId = card.dataset.wordId;
      const wordObj = state.allWords.find((w) => w.id === wordId) || card.dataset.speak;
      if (wordObj) speakGerman(wordObj, card);
    });

    // Quiz events
    els.quizChoiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        handleQuizAnswer(btn.dataset.choice);
      });
    });

    els.btnQuizNext.addEventListener('click', loadNextQuizWord);

    els.btnQuizReset.addEventListener('click', () => {
      state.quiz.correct = 0;
      state.quiz.total = 0;
      state.quiz.streak = 0;
      updateQuizScoreboard();
      buildQuizDeck();
      loadNextQuizWord();
    });

    els.btnQuizSpeak.addEventListener('click', () => {
      const word = state.quiz.currentWord;
      if (!word) return;
      const target = state.quiz.answered ? word : { german: word.noun, audio: '' };
      speakGerman(target, els.btnQuizSpeak);
    });

    // Modal & Import/Export
    els.btnOpenAddModal.addEventListener('click', openAddModal);
    els.btnCloseModal.addEventListener('click', closeAddModal);
    els.btnCancelModal.addEventListener('click', closeAddModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeAddModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.hidden) closeAddModal();
    });

    els.inputGerman.addEventListener('input', () => {
      const match = els.inputGerman.value.trim().match(/^(der|die|das)\s+/i);
      if (match) {
        const art = match[1].toLowerCase();
        const radio = els.addWordForm.querySelector(`input[name="article"][value="${art}"]`);
        if (radio) radio.checked = true;
      }
      updateModalPreview();
    });

    els.addWordForm.querySelectorAll('input[name="article"]').forEach((r) => {
      r.addEventListener('change', updateModalPreview);
    });
    els.inputEnglish.addEventListener('input', updateModalPreview);
    els.inputVietnamese.addEventListener('input', updateModalPreview);
    els.addWordForm.addEventListener('submit', handleAddWordSubmit);

    els.btnExportJson.addEventListener('click', handleExportJson);
    els.btnImportJson.addEventListener('click', () => els.inputImportJson.click());
    els.inputImportJson.addEventListener('change', handleImportJsonFile);
  }

  // Initialization
  async function init() {
    bindEvents();
    state.customWords = loadCustomWords();

    try {
      const res = await fetch('words.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        state.baseWords = data.map((w, i) => normalizeWordRecord(w, i)).filter(Boolean);
      }
    } catch (err) {
      console.warn('Could not load words.json:', err);
      showToast('Không thể tải words.json — đang dùng dữ liệu cục bộ.');
    }

    rebuildWordList();
    renderCards();
    updateQuizScoreboard();
  }

  init();
})();
