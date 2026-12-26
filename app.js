(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "vldc2_quiz_state_v1";

  const chapters = window.QUIZ_CHAPTERS || [];
  const allQuestions = window.QUIZ_QUESTIONS || [];
  const illustrations = window.QUIZ_ILLUSTRATIONS || {};
  const questionById = new Map(allQuestions.map(q => [q.id, q]));

  // ===== State =====
  const defaultState = {
    history: {}, // { [questionId]: { correct: boolean, selectedOriginal: number } }
    settings: {
      shuffleQuestions: false,
      shuffleOptions: false,
      autoNext: false,
      showIllustrations: true,
      theme: "light"
    }
  };

  let state = loadState();
  let autoNextTimer = null;

  let session = {
    mode: "all",       // "chapter" | "all" | "wrong"
    chapterId: null,   // number | null
    title: "",
    items: [],         // [{ question, optionOrder: number[] }]
    currentIndex: 0,
    answers: {},       // { [questionId]: selectedDisplayedIndex }
    navFilter: "all",
    reviewFilter: "all"
  };

  // ===== Elements =====
  const el = id => document.getElementById(id);

  const views = {
    home: el("view-home"),
    quiz: el("view-quiz"),
    summary: el("view-summary")
  };

  // ===== Storage =====
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        history: parsed.history || {},
        settings: { ...defaultState.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  // ===== Helpers =====
  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(container) {
    if (!container || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch {
      // gracefully ignore malformed math
    }
  }

  function clearAutoNext() {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.settings.theme);
  }

  function switchView(name) {
    clearAutoNext();
    Object.entries(views).forEach(([k, node]) => {
      node.classList.toggle("hidden", k !== name);
    });

    const isQuiz = name === "quiz";
    el("quiz-header-stats").classList.toggle("hidden", !isQuiz);
    el("quiz-progress-bar").classList.toggle("hidden", !isQuiz);
    el("btn-open-nav").classList.toggle("hidden", !isQuiz);
    closeNavDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== Home View =====
  function renderHome() {
    // Sync toggles
    el("opt-shuffle-questions").checked = state.settings.shuffleQuestions;
    el("opt-shuffle-options").checked = state.settings.shuffleOptions;
    el("opt-auto-next").checked = state.settings.autoNext;
    if (el("opt-show-illustrations")) {
      el("opt-show-illustrations").checked = state.settings.showIllustrations !== false;
    }

    // Overall stats
    let done = 0, correct = 0, wrong = 0;
    allQuestions.forEach(q => {
      const h = state.history[q.id];
      if (!h) return;
      done++;
      if (h.correct) correct++;
      else wrong++;
    });

    el("home-done").textContent = `${done}/${allQuestions.length}`;
    el("home-correct").textContent = String(correct);
    el("home-wrong").textContent = String(wrong);
    el("home-accuracy").textContent = done > 0 ? `${Math.round((correct / done) * 100)}%` : "—";

    // Wrong practice CTA
    el("wrong-all-count").textContent = String(wrong);
    el("btn-practice-wrong-all").classList.toggle("hidden", wrong === 0);

    // Chapter cards
    const grid = el("chapter-grid");
    grid.innerHTML = "";

    chapters.forEach(ch => {
      const qs = allQuestions.filter(q => q.chapter === ch.id);
      let cDone = 0, cCorrect = 0, cWrong = 0;
      qs.forEach(q => {
        const h = state.history[q.id];
        if (!h) return;
        cDone++;
        if (h.correct) cCorrect++;
        else cWrong++;
      });

      const pctCorrect = (cCorrect / qs.length) * 100;
      const pctWrong = (cWrong / qs.length) * 100;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "chapter-card";
      card.innerHTML = `
        <div class="chapter-card-top">
          <span class="chapter-num" style="background:${ch.color}">${ch.title}</span>
          <span class="chapter-count">${qs.length} câu</span>
        </div>
        <h3>${escapeHtml(ch.name)}</h3>
        <div class="chapter-range">${ch.range}</div>
        <div class="chapter-progress">
          <div class="chapter-bar">
            <div class="chapter-bar-correct" style="width:${pctCorrect}%"></div>
            <div class="chapter-bar-wrong" style="width:${pctWrong}%"></div>
          </div>
          <div class="chapter-stats-row">
            <span>Đã làm ${cDone}/${qs.length}</span>
            <span>${cDone > 0 ? `Đúng ${cCorrect} • Sai ${cWrong}` : "Chưa bắt đầu"}</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => startSession("chapter", ch.id));
      grid.appendChild(card);
    });
  }

  // ===== Session Builder =====
  function buildItems(questions, shuffleQ, shuffleO) {
    const ordered = shuffleQ ? shuffleArray(questions) : questions.slice();
    return ordered.map(q => {
      const baseOrder = q.options.map((_, i) => i);
      const optionOrder = (shuffleO && !q.keepOrder) ? shuffleArray(baseOrder) : baseOrder;
      return { question: q, optionOrder };
    });
  }

  function startSession(mode, chapterId = null, customQuestions = null, forceShuffle = false) {
    clearAutoNext();
    let qs = [];
    let title = "";

    if (mode === "chapter") {
      const ch = chapters.find(c => c.id === chapterId);
      qs = allQuestions.filter(q => q.chapter === chapterId);
      title = ch ? `${ch.title}: ${ch.name}` : `Chương ${chapterId}`;
    } else if (mode === "wrong") {
      qs = customQuestions || allQuestions.filter(q => state.history[q.id] && !state.history[q.id].correct);
      title = `Ôn lại câu sai (${qs.length} câu)`;
    } else {
      qs = allQuestions.slice();
      title = `Tất cả các chương (${qs.length} câu)`;
    }

    if (qs.length === 0) {
      switchView("home");
      renderHome();
      return;
    }

    const doShuffleQ = forceShuffle || state.settings.shuffleQuestions;
    const doShuffleO = forceShuffle || state.settings.shuffleOptions;

    session = {
      mode,
      chapterId,
      title,
      items: buildItems(qs, doShuffleQ, doShuffleO),
      currentIndex: 0,
      answers: {},
      navFilter: "all",
      reviewFilter: "all",
      shuffledQ: doShuffleQ,
      shuffledO: doShuffleO
    };

    // Update badges
    el("quiz-chapter-badge").textContent = title;
    const shuffleBadge = el("quiz-shuffle-badge");
    if (doShuffleQ && doShuffleO) {
      shuffleBadge.textContent = "Đảo câu & đáp án";
      shuffleBadge.classList.remove("hidden");
    } else if (doShuffleQ) {
      shuffleBadge.textContent = "Đã đảo câu";
      shuffleBadge.classList.remove("hidden");
    } else if (doShuffleO) {
      shuffleBadge.textContent = "Đã đảo đáp án";
      shuffleBadge.classList.remove("hidden");
    } else {
      shuffleBadge.classList.add("hidden");
    }

    // Reset filter chip UI
    document.querySelectorAll(".nav-filters .filter-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    switchView("quiz");
    renderQuestion();
    renderNavGrid();
    updateQuizStats();
  }

  function reshuffleCurrentSession() {
    clearAutoNext();
    const qs = session.items.map(it => it.question);
    session.items = buildItems(qs, true, true);
    session.answers = {};
    session.currentIndex = 0;
    session.shuffledQ = true;
    session.shuffledO = true;
    el("quiz-shuffle-badge").textContent = "Đảo câu & đáp án";
    el("quiz-shuffle-badge").classList.remove("hidden");
    renderQuestion();
    renderNavGrid();
    updateQuizStats();
  }

  // ===== Quiz Rendering =====
  function getItemStatus(item) {
    const selected = session.answers[item.question.id];
    if (selected === undefined) return "unanswered";
    const originalSelected = item.optionOrder[selected];
    return originalSelected === item.question.answer ? "correct" : "wrong";
  }

  function updateQuizStats() {
    let correct = 0, wrong = 0, done = 0;
    session.items.forEach(item => {
      const st = getItemStatus(item);
      if (st === "correct") { correct++; done++; }
      else if (st === "wrong") { wrong++; done++; }
    });
    el("hdr-correct").textContent = String(correct);
    el("hdr-wrong").textContent = String(wrong);

    const pct = session.items.length > 0 ? (done / session.items.length) * 100 : 0;
    el("quiz-progress-fill").style.width = `${pct}%`;
  }

  function renderQuestion() {
    const item = session.items[session.currentIndex];
    if (!item) return;

    const q = item.question;
    const total = session.items.length;
    const ch = chapters.find(c => c.id === q.chapter);
    const selectedDisplayed = session.answers[q.id];
    const hasAnswered = selectedDisplayed !== undefined;
    const correctDisplayed = item.optionOrder.indexOf(q.answer);

    el("q-index").textContent = `Câu ${session.currentIndex + 1} / ${total}`;
    el("q-origin").textContent = `Câu gốc #${q.id}${ch ? " • " + ch.title : ""}`;

    // Stem
    const qText = el("q-text");
    qText.innerHTML = escapeHtml(q.question);

    // Diagram (mandatory exam figure OR optional visual illustration)
    const diag = el("q-diagram");
    const illust = illustrations[q.id];
    const showIllust = state.settings.showIllustrations !== false;

    const btnIllust = el("btn-toggle-illust");
    if (btnIllust) {
      btnIllust.textContent = showIllust ? "🖼 Hình minh họa: Bật" : "🖼 Hình minh họa: Tắt";
      btnIllust.classList.toggle("is-illust-on", showIllust);
    }

    if (q.diagram) {
      diag.innerHTML = `
        <div class="q-diagram-inner">
          <span class="q-diagram-badge is-exam">Hình đề bài</span>
          ${q.diagram}
        </div>`;
      diag.classList.remove("hidden");
    } else if (illust && showIllust) {
      diag.innerHTML = `
        <div class="q-diagram-inner">
          <span class="q-diagram-badge">Minh họa trực quan</span>
          ${illust.svg}
          <div class="q-diagram-caption">${escapeHtml(illust.caption)}</div>
        </div>`;
      diag.classList.remove("hidden");
    } else {
      diag.innerHTML = "";
      diag.classList.add("hidden");
    }

    // Options
    const optContainer = el("q-options");
    optContainer.innerHTML = "";

    item.optionOrder.forEach((origIdx, dispIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      let statusLabel = "";
      if (hasAnswered) {
        btn.disabled = true;
        if (dispIdx === correctDisplayed) {
          btn.classList.add("is-correct");
          statusLabel = "✓ Đáp án đúng";
        } else if (dispIdx === selectedDisplayed) {
          btn.classList.add("is-wrong");
          statusLabel = "✗ Bạn chọn";
        } else {
          btn.classList.add("is-dimmed");
        }
      }

      btn.innerHTML = `
        <span class="option-key">${LETTERS[dispIdx]}</span>
        <span class="option-content">${escapeHtml(q.options[origIdx])}</span>
        ${statusLabel ? `<span class="option-status">${statusLabel}</span>` : ""}
      `;

      if (!hasAnswered) {
        btn.addEventListener("click", () => selectOption(dispIdx));
      }
      optContainer.appendChild(btn);
    });

    // Feedback box
    const fb = el("q-feedback");
    const fbTitle = el("q-feedback-title");
    const fbExp = el("q-feedback-exp");
    const fbNote = el("q-feedback-note");

    if (hasAnswered) {
      const isCorrect = selectedDisplayed === correctDisplayed;
      fb.classList.remove("hidden", "is-correct", "is-wrong");
      fb.classList.add(isCorrect ? "is-correct" : "is-wrong");

      if (isCorrect) {
        fbTitle.textContent = `Chính xác! Đáp án đúng là ${LETTERS[correctDisplayed]}.`;
      } else {
        fbTitle.textContent = `Chưa đúng. Đáp án đúng là ${LETTERS[correctDisplayed]} (bạn chọn ${LETTERS[selectedDisplayed]}).`;
      }

      if (q.explanation) {
        fbExp.innerHTML = escapeHtml(q.explanation);
        fbExp.classList.remove("hidden");
      } else {
        fbExp.innerHTML = "";
        fbExp.classList.add("hidden");
      }

      if (q.note) {
        fbNote.innerHTML = escapeHtml(q.note);
        fbNote.classList.remove("hidden");
      } else {
        fbNote.innerHTML = "";
        fbNote.classList.add("hidden");
      }
    } else {
      fb.classList.add("hidden");
    }

    // Footer buttons
    el("btn-prev").disabled = session.currentIndex === 0;
    el("btn-retry-one").classList.toggle("hidden", !hasAnswered);

    const isLast = session.currentIndex === total - 1;
    el("btn-next").textContent = isLast ? "Xem kết quả →" : "Câu tiếp →";

    // Render KaTeX math
    renderMath(el("question-card"));
  }

  function selectOption(dispIdx) {
    clearAutoNext();
    const item = session.items[session.currentIndex];
    if (!item) return;
    const q = item.question;
    if (session.answers[q.id] !== undefined) return;

    session.answers[q.id] = dispIdx;
    const origIdx = item.optionOrder[dispIdx];
    const isCorrect = origIdx === q.answer;

    state.history[q.id] = {
      correct: isCorrect,
      selectedOriginal: origIdx
    };
    saveState();

    renderQuestion();
    renderNavGrid();
    updateQuizStats();

    if (state.settings.autoNext && isCorrect && !q.note && session.currentIndex < session.items.length - 1) {
      autoNextTimer = setTimeout(() => {
        if (session.currentIndex < session.items.length - 1) {
          session.currentIndex++;
          renderQuestion();
          renderNavGrid();
        }
      }, 900);
    }
  }

  function retryCurrentQuestion() {
    clearAutoNext();
    const item = session.items[session.currentIndex];
    if (!item) return;
    delete session.answers[item.question.id];
    renderQuestion();
    renderNavGrid();
    updateQuizStats();
  }

  function goToQuestion(idx) {
    clearAutoNext();
    if (idx < 0 || idx >= session.items.length) return;
    session.currentIndex = idx;
    renderQuestion();
    renderNavGrid();
    closeNavDrawer();
  }

  function goNext() {
    clearAutoNext();
    if (session.currentIndex < session.items.length - 1) {
      session.currentIndex++;
      renderQuestion();
      renderNavGrid();
    } else {
      showSummary();
    }
  }

  function goPrev() {
    clearAutoNext();
    if (session.currentIndex > 0) {
      session.currentIndex--;
      renderQuestion();
      renderNavGrid();
    }
  }

  // ===== Navigator Grid =====
  function renderNavGrid() {
    const grid = el("nav-grid");
    grid.innerHTML = "";
    const filter = session.navFilter;

    session.items.forEach((item, idx) => {
      const status = getItemStatus(item);
      if (filter !== "all" && status !== filter) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = String(idx + 1);
      if (status === "correct") btn.classList.add("is-correct");
      if (status === "wrong") btn.classList.add("is-wrong");
      if (idx === session.currentIndex) btn.classList.add("is-current");
      btn.title = `Câu ${idx + 1} (gốc #${item.question.id})`;
      btn.addEventListener("click", () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    if (grid.children.length === 0) {
      const empty = document.createElement("div");
      empty.style.gridColumn = "1 / -1";
      empty.style.textAlign = "center";
      empty.style.fontSize = "0.82rem";
      empty.style.color = "var(--text-soft)";
      empty.style.padding = "18px 4px";
      empty.textContent = "Không có câu nào trong mục này.";
      grid.appendChild(empty);
    }
  }

  function openNavDrawer() {
    el("nav-drawer").classList.add("open");
    el("nav-backdrop").classList.remove("hidden");
  }

  function closeNavDrawer() {
    el("nav-drawer").classList.remove("open");
    el("nav-backdrop").classList.add("hidden");
  }

  // ===== Summary View =====
  function showSummary() {
    clearAutoNext();
    const total = session.items.length;
    let correct = 0, wrong = 0, skip = 0;

    session.items.forEach(item => {
      const st = getItemStatus(item);
      if (st === "correct") correct++;
      else if (st === "wrong") wrong++;
      else skip++;
    });

    const answered = correct + wrong;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    el("summary-chapter-badge").textContent = session.title;
    el("summary-percent").textContent = `${pct}%`;
    el("summary-answered").textContent = `${answered}/${total}`;
    el("summary-correct").textContent = String(correct);
    el("summary-wrong").textContent = String(wrong);
    el("summary-skip").textContent = String(skip);

    const headline =
      pct >= 90 ? "Xuất sắc! Nắm rất chắc kiến thức." :
      pct >= 75 ? "Làm rất tốt! Ôn thêm vài câu nữa là hoàn hảo." :
      pct >= 50 ? "Khá ổn! Xem lại các câu sai để nhớ sâu hơn." :
      "Cần ôn lại thêm — thử làm lại các câu sai nhé!";
    el("summary-headline").textContent = headline;

    // Score ring animation
    const circumference = 2 * Math.PI * 52;
    const ring = el("summary-ring-fg");
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference);
    ring.style.stroke = pct >= 75 ? "var(--correct)" : pct >= 50 ? "var(--primary)" : "var(--wrong)";
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = String(circumference * (1 - pct / 100));
    });

    // Retry wrong button
    const retryBtn = el("btn-retry-wrong");
    el("summary-wrong-btn").textContent = String(wrong);
    retryBtn.classList.toggle("hidden", wrong === 0);

    // Breakdown by chapter (if multi-chapter session)
    const involvedChapterIds = [...new Set(session.items.map(it => it.question.chapter))].sort((a, b) => a - b);
    const breakdownWrap = el("summary-breakdown-wrap");
    const breakdown = el("summary-breakdown");
    if (involvedChapterIds.length > 1) {
      breakdownWrap.classList.remove("hidden");
      breakdown.innerHTML = "";
      involvedChapterIds.forEach(cid => {
        const ch = chapters.find(c => c.id === cid);
        const items = session.items.filter(it => it.question.chapter === cid);
        const cOk = items.filter(it => getItemStatus(it) === "correct").length;
        const cBad = items.filter(it => getItemStatus(it) === "wrong").length;
        const row = document.createElement("div");
        row.className = "breakdown-item";
        row.innerHTML = `
          <div class="breakdown-item-top">
            <span>${ch ? `${ch.title}: ${ch.name}` : `Chương ${cid}`}</span>
            <span>${cOk}/${items.length}</span>
          </div>
          <div class="chapter-bar">
            <div class="chapter-bar-correct" style="width:${(cOk / items.length) * 100}%"></div>
            <div class="chapter-bar-wrong" style="width:${(cBad / items.length) * 100}%"></div>
          </div>
        `;
        breakdown.appendChild(row);
      });
    } else {
      breakdownWrap.classList.add("hidden");
    }

    session.reviewFilter = "all";
    document.querySelectorAll(".review-tabs .filter-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.review === "all");
    });

    switchView("summary");
    renderReviewList();
  }

  function renderReviewList() {
    const list = el("review-list");
    list.innerHTML = "";

    const rows = session.items.filter(item => {
      if (session.reviewFilter === "wrong") return getItemStatus(item) === "wrong";
      return true;
    });

    if (rows.length === 0) {
      list.innerHTML = `<div class="review-card"><p style="margin:0;color:var(--text-muted)">Không có câu sai nào 🎉</p></div>`;
      return;
    }

    rows.forEach((item, idx) => {
      const q = item.question;
      const st = getItemStatus(item);
      const dispSel = session.answers[q.id];
      const dispCorrect = item.optionOrder.indexOf(q.answer);
      const ch = chapters.find(c => c.id === q.chapter);

      const card = document.createElement("div");
      card.className = `review-card ${st === "correct" ? "is-correct" : st === "wrong" ? "is-wrong" : ""}`;

      const badgeText =
        st === "correct" ? "✓ Đúng" :
        st === "wrong" ? "✗ Sai" : "— Chưa làm";

      const badgeColor =
        st === "correct" ? "var(--correct)" :
        st === "wrong" ? "var(--wrong)" : "var(--text-soft)";

      const reviewIllust = q.diagram
        ? `<div class="review-diagram">${q.diagram}</div>`
        : (state.settings.showIllustrations !== false && illustrations[q.id]
            ? `<div class="review-diagram">${illustrations[q.id].svg}</div>`
            : "");

      card.innerHTML = `
        <div class="review-card-head">
          <span>Câu gốc #${q.id}${ch ? " • " + ch.title : ""}</span>
          <strong style="color:${badgeColor}">${badgeText}</strong>
        </div>
        <div class="review-q">${escapeHtml(q.question)}</div>
        ${reviewIllust}
        <div class="review-answers">
          <div style="color:var(--correct)">
            <strong>Đáp án đúng (${LETTERS[dispCorrect]}):</strong> ${escapeHtml(q.options[q.answer])}
          </div>
          ${st === "wrong" ? `
            <div style="color:var(--wrong)">
              <strong>Bạn đã chọn (${LETTERS[dispSel]}):</strong> ${escapeHtml(q.options[item.optionOrder[dispSel]])}
            </div>
          ` : ""}
          ${q.explanation ? `<div style="margin-top:4px;color:var(--text-muted);font-size:0.86rem">${escapeHtml(q.explanation)}</div>` : ""}
          ${q.note ? `<div class="q-feedback-note" style="margin-top:6px">${escapeHtml(q.note)}</div>` : ""}
        </div>
      `;
      list.appendChild(card);
    });

    renderMath(list);
  }

  // ===== Event Wiring =====
  function bindEvents() {
    el("btn-brand").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });

    el("btn-back-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });

    el("btn-summary-home").addEventListener("click", () => {
      switchView("home");
      renderHome();
    });

    el("btn-theme").addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Settings toggles
    el("opt-shuffle-questions").addEventListener("change", e => {
      state.settings.shuffleQuestions = e.target.checked;
      saveState();
    });
    el("opt-shuffle-options").addEventListener("change", e => {
      state.settings.shuffleOptions = e.target.checked;
      saveState();
    });
    el("opt-auto-next").addEventListener("change", e => {
      state.settings.autoNext = e.target.checked;
      saveState();
    });
    if (el("opt-show-illustrations")) {
      el("opt-show-illustrations").addEventListener("change", e => {
        state.settings.showIllustrations = e.target.checked;
        saveState();
      });
    }
    if (el("btn-toggle-illust")) {
      el("btn-toggle-illust").addEventListener("click", () => {
        state.settings.showIllustrations = state.settings.showIllustrations === false;
        saveState();
        renderQuestion();
      });
    }

    el("btn-reset-all").addEventListener("click", () => {
      if (!confirm("Đặt lại toàn bộ tiến độ làm bài của cả 110 câu?")) return;
      state.history = {};
      saveState();
      renderHome();
    });

    // Home actions
    el("btn-start-all").addEventListener("click", () => startSession("all"));
    el("btn-practice-wrong-all").addEventListener("click", () => startSession("wrong"));

    // Quiz actions
    el("btn-prev").addEventListener("click", goPrev);
    el("btn-next").addEventListener("click", goNext);
    el("btn-retry-one").addEventListener("click", retryCurrentQuestion);
    el("btn-reshuffle").addEventListener("click", () => {
      const answeredCount = Object.keys(session.answers).length;
      if (answeredCount > 0 && !confirm("Trộn lại sẽ làm mới lượt làm hiện tại. Tiếp tục?")) return;
      reshuffleCurrentSession();
    });

    el("btn-finish-quiz").addEventListener("click", showSummary);
    el("btn-reset-session").addEventListener("click", () => {
      if (!confirm("Làm lại tất cả các câu trong bộ này?")) return;
      session.answers = {};
      session.currentIndex = 0;
      renderQuestion();
      renderNavGrid();
      updateQuizStats();
    });

    // Nav drawer (mobile)
    el("btn-open-nav").addEventListener("click", openNavDrawer);
    el("btn-close-nav").addEventListener("click", closeNavDrawer);
    el("nav-backdrop").addEventListener("click", closeNavDrawer);

    // Nav filters
    document.querySelectorAll(".nav-filters .filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-filters .filter-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        session.navFilter = btn.dataset.filter;
        renderNavGrid();
      });
    });

    // Review filters
    document.querySelectorAll(".review-tabs .filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".review-tabs .filter-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        session.reviewFilter = btn.dataset.review;
        renderReviewList();
      });
    });

    // Summary actions
    el("btn-retry-wrong").addEventListener("click", () => {
      const wrongQs = session.items
        .filter(it => getItemStatus(it) === "wrong")
        .map(it => it.question);
      startSession("wrong", null, wrongQs, false);
    });

    el("btn-restart-shuffled").addEventListener("click", () => {
      const qs = session.items.map(it => it.question);
      if (session.mode === "chapter") startSession("chapter", session.chapterId, null, true);
      else if (session.mode === "wrong") startSession("wrong", null, qs, true);
      else startSession("all", null, null, true);
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      if (views.quiz.classList.contains("hidden")) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const key = e.key.toLowerCase();
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
      if (key in map) {
        const item = session.items[session.currentIndex];
        if (item && map[key] < item.optionOrder.length && session.answers[item.question.id] === undefined) {
          e.preventDefault();
          selectOption(map[key]);
        }
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    });

    // Re-render math after deferred KaTeX finishes loading
    window.addEventListener("load", () => {
      if (!views.quiz.classList.contains("hidden")) renderMath(el("question-card"));
      if (!views.summary.classList.contains("hidden")) renderMath(el("review-list"));
    });
  }

  // ===== Init =====
  applyTheme();
  bindEvents();
  renderHome();
})();
