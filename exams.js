(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const THEME_KEY = "vldc2_quiz_state_v1";
  const BEST_KEY = "vldc2_mock_exams_best_v1";
  const MASTERED_KEY = "vldc2_guided_essays_mastered_v1";
  const MASTERED_75_KEY = "vldc2_guided_75_mastered_v1";

  const exams = window.MOCK_EXAMS || [];
  const all75 = [...(window.GUIDED_75_PART1 || []), ...(window.GUIDED_75_PART2 || [])];
  const guidedEssays = window.GUIDED_ESSAYS || [];
  const guidedCatalog = window.GUIDED_CATALOG || [];

  let bestScores = loadJson(BEST_KEY, {});
  let masteredMap = loadJson(MASTERED_KEY, {});
  let mastered75Map = loadJson(MASTERED_75_KEY, {});

  let activeHubTab = "exams";
  let g75Chapter = "all";
  let g75Status = "all";
  let g75Query = "";
  let g75AllExpanded = false;

  let geFilter = "all";
  let geAllExpanded = false;

  let state = {
    exam: null,
    items: [],      // [{ q, order }]
    answers: {},    // { [idx]: dispOpt }
    instant: false,
    useTimer: true,
    submitted: false,
    secondsLeft: 0,
    secondsElapsed: 0,
    timerId: null
  };

  const el = id => document.getElementById(id);

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }
  function getTheme() {
    try { return (JSON.parse(localStorage.getItem(THEME_KEY) || "{}").settings || {}).theme || "light"; } catch { return "light"; }
  }
  function saveTheme(theme) {
    try {
      const raw = JSON.parse(localStorage.getItem(THEME_KEY) || '{"history":{},"settings":{}}');
      raw.settings = { ...(raw.settings || {}), theme };
      localStorage.setItem(THEME_KEY, JSON.stringify(raw));
    } catch {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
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
    } catch {}
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  // ===== Hub Tabs =====
  function switchHubTab(tabName) {
    activeHubTab = tabName;
    document.querySelectorAll("[data-hub-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.hubTab === tabName);
    });
    ["exams", "all75", "essays", "catalog"].forEach(name => {
      const sec = el(`hub-tab-${name}`);
      if (sec) sec.classList.toggle("hidden", name !== tabName);
    });
    if (tabName === "all75") renderAll75();
    if (tabName === "essays") renderGuidedEssays();
    if (tabName === "catalog") renderCatalog();
    renderMath(el(`hub-tab-${tabName}`));
  }

  // ===== Home / Exam Grid =====
  function renderHome() {
    stopTimer();
    el("exam-timer").classList.add("hidden");
    el("exam-home").classList.remove("hidden");
    el("exam-active").classList.add("hidden");

    const grid = el("exam-grid");
    grid.innerHTML = "";
    exams.forEach(ex => {
      const best = bestScores[ex.id];
      const card = document.createElement("div");
      card.className = "exam-card";
      card.innerHTML = `
        <div class="chapter-card-top">
          <span class="badge">${ex.badge}</span>
          <span class="chapter-count">${ex.durationMinutes} phút</span>
        </div>
        <h3>${ex.title}</h3>
        <p>${ex.sourceNote}</p>
        <div class="exam-card-foot">
          <span class="exam-best">${best ? `Cao nhất: ${best.score10}/10 (${best.correct}/${ex.mcqs.length})` : "Chưa làm lần nào"}</span>
          <button type="button" class="btn btn-primary btn-sm">Bắt đầu →</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => startExam(ex));
      grid.appendChild(card);
    });

    updateG75MasteredStat();
    updateMasteredStat();
    if (activeHubTab === "all75") renderAll75();
    if (activeHubTab === "essays") renderGuidedEssays();
    if (activeHubTab === "catalog") renderCatalog();
    renderMath(el("exam-home"));
  }

  // ===== Tab 2: ALL 75 Original Guided Exercises =====
  function updateG75MasteredStat() {
    const count = all75.filter(item => mastered75Map[item.code]).length;
    const node = el("g75-mastered-stat");
    if (node) node.textContent = `Đã nắm vững: ${count}/${all75.length}`;
  }

  function matchesG75Chapter(item, chFilter) {
    if (chFilter === "all") return true;
    if (chFilter === "7810") return item.chapter === 7 || item.chapter === 8 || item.chapter === 10;
    return String(item.chapter) === chFilter;
  }

  function renderAll75() {
    const list = el("g75-list");
    if (!list) return;
    list.innerHTML = "";
    updateG75MasteredStat();

    const q = g75Query.trim().toLowerCase();
    const filtered = all75.filter(item => {
      if (!matchesG75Chapter(item, g75Chapter)) return false;
      const done = Boolean(mastered75Map[item.code]);
      if (g75Status === "hot" && !item.hot) return false;
      if (g75Status === "todo" && done) return false;
      if (g75Status === "done" && !done) return false;
      if (q) {
        const hay = `${item.code} ${item.title} ${item.chapterLabel} ${item.examTag || ""} ${item.prompt.join(" ")} ${item.hint}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countNode = el("g75-showing-count");
    if (countNode) countNode.textContent = `Đang hiện ${filtered.length}/${all75.length} bài`;

    if (filtered.length === 0) {
      list.innerHTML = `<div class="essay-card"><p style="margin:0;color:var(--text-muted)">Không tìm thấy bài tập định hướng nào khớp bộ lọc hiện tại.</p></div>`;
      return;
    }

    filtered.forEach(item => {
      const safeId = item.code.replace(".", "_");
      const isMastered = Boolean(mastered75Map[item.code]);
      const card = document.createElement("article");
      card.id = `g75-card-${safeId}`;
      card.className = `essay-card ${isMastered ? "is-mastered" : ""}`;
      card.style.scrollMarginTop = "88px";

      card.innerHTML = `
        <div class="ge-card-top">
          <div class="ge-tags">
            <span class="badge">${item.chapterLabel}</span>
            <span class="badge badge-subtle">Mã gốc: Bài ${item.code}</span>
            ${item.examTag ? `<span class="cat-exam-tag">🔥 Đã ra: ${item.examTag}</span>` : ""}
          </div>
        </div>
        <h3>${item.title}</h3>
        ${item.diagram ? `<div class="q-diagram">${item.diagram}</div>` : ""}
        <div class="essay-prompt">${item.prompt.map(p => `<div>${p}</div>`).join("")}</div>

        <div class="ge-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-g75-hint="${safeId}">💡 Gợi ý hướng giải</button>
          <button type="button" class="btn btn-outline btn-sm" data-g75-sol="${safeId}">${g75AllExpanded ? "Ẩn lời giải chi tiết" : "Xem lời giải chi tiết"}</button>
          <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-g75-master="${item.code}">
            ${isMastered ? "✓ Đã nắm vững" : "○ Đánh dấu đã nắm vững"}
          </button>
        </div>

        <div class="essay-hint hidden" id="g75-hint-${safeId}">
          <strong>💡 Hướng giải &amp; Công thức chốt:</strong> ${item.hint}
        </div>
        <div class="essay-sol ${g75AllExpanded ? "" : "hidden"}" id="g75-sol-${safeId}">
          ${item.solution.map(s => `<div>${s}</div>`).join("")}
        </div>
      `;

      card.querySelector(`[data-g75-hint="${safeId}"]`).addEventListener("click", e => {
        const box = el(`g75-hint-${safeId}`);
        const hidden = box.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "💡 Gợi ý hướng giải" : "Ẩn gợi ý";
        if (!hidden) renderMath(box);
      });

      card.querySelector(`[data-g75-sol="${safeId}"]`).addEventListener("click", e => {
        const box = el(`g75-sol-${safeId}`);
        const hidden = box.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "Xem lời giải chi tiết" : "Ẩn lời giải chi tiết";
        if (!hidden) renderMath(box);
      });

      card.querySelector(`[data-g75-master="${item.code}"]`).addEventListener("click", () => {
        mastered75Map[item.code] = !mastered75Map[item.code];
        saveJson(MASTERED_75_KEY, mastered75Map);
        renderAll75();
      });

      list.appendChild(card);
    });

    renderMath(list);
  }

  function jumpToG75Code(code) {
    g75Chapter = "all";
    g75Status = "all";
    g75Query = "";
    const inp = el("g75-search");
    if (inp) inp.value = "";
    document.querySelectorAll("[data-g75-ch]").forEach(b => b.classList.toggle("active", b.dataset.g75Ch === "all"));
    document.querySelectorAll("[data-g75-status]").forEach(b => b.classList.toggle("active", b.dataset.g75Status === "all"));

    switchHubTab("all75");
    const safeId = code.replace(".", "_");
    const target = el(`g75-card-${safeId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.style.boxShadow = "0 0 0 3px var(--primary)";
      setTimeout(() => { target.style.boxShadow = ""; }, 1600);
    }
  }

  // ===== Tab 3: 12 Synthesized Multi-part Guided Essays =====
  function updateMasteredStat() {
    const count = guidedEssays.filter(g => masteredMap[g.id]).length;
    const node = el("ge-mastered-stat");
    if (node) node.textContent = `Đã nắm vững: ${count}/${guidedEssays.length}`;
  }

  function renderGuidedEssays() {
    const list = el("ge-list");
    if (!list) return;
    list.innerHTML = "";

    const rows = guidedEssays.filter(g => geFilter === "all" || g.chapterGroup === geFilter);

    rows.forEach(g => {
      const isMastered = Boolean(masteredMap[g.id]);
      const card = document.createElement("article");
      card.className = `essay-card ${isMastered ? "is-mastered" : ""}`;

      card.innerHTML = `
        <div class="ge-card-top">
          <div class="ge-tags">
            <span class="badge">${g.chapterLabel}</span>
            <span class="badge badge-subtle">Slide TS. Đỗ Phúc Hải • ${g.slideRefs}</span>
          </div>
        </div>
        <h3>${g.title}</h3>
        ${g.diagram ? `<div class="q-diagram">${g.diagram}</div>` : ""}
        <div class="essay-prompt">${g.prompt.map(p => `<div>${p}</div>`).join("")}</div>

        <div class="ge-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-ge-hint="${g.id}">💡 Gợi ý hướng giải</button>
          <button type="button" class="btn btn-outline btn-sm" data-ge-sol="${g.id}">${geAllExpanded ? "Ẩn lời giải chi tiết" : "Xem lời giải chi tiết"}</button>
          <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-ge-master="${g.id}">
            ${isMastered ? "✓ Đã nắm vững" : "○ Đánh dấu đã nắm vững"}
          </button>
        </div>

        <div class="essay-hint hidden" id="ge-hint-${g.id}">
          <strong>💡 Hướng tư duy:</strong> ${g.hint}
        </div>
        <div class="essay-sol ${geAllExpanded ? "" : "hidden"}" id="ge-sol-${g.id}">
          ${g.solution.map(s => `<div>${s}</div>`).join("")}
        </div>
      `;

      card.querySelector(`[data-ge-hint="${g.id}"]`).addEventListener("click", e => {
        const box = el(`ge-hint-${g.id}`);
        const hidden = box.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "💡 Gợi ý hướng giải" : "Ẩn gợi ý";
        if (!hidden) renderMath(box);
      });

      card.querySelector(`[data-ge-sol="${g.id}"]`).addEventListener("click", e => {
        const box = el(`ge-sol-${g.id}`);
        const hidden = box.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "Xem lời giải chi tiết" : "Ẩn lời giải chi tiết";
        if (!hidden) renderMath(box);
      });

      card.querySelector(`[data-ge-master="${g.id}"]`).addEventListener("click", () => {
        masteredMap[g.id] = !masteredMap[g.id];
        saveJson(MASTERED_KEY, masteredMap);
        renderGuidedEssays();
      });

      list.appendChild(card);
    });

    updateMasteredStat();
    renderMath(list);
  }

  // ===== Tab 4: 75 Guided Exercises Catalog (click to jump!) =====
  function renderCatalog() {
    const wrap = el("catalog-list");
    if (!wrap) return;
    const onlyHot = el("cat-only-hot") && el("cat-only-hot").checked;
    wrap.innerHTML = "";

    guidedCatalog.forEach(group => {
      const items = onlyHot ? group.items.filter(it => it.hot) : group.items;
      if (items.length === 0) return;

      const sec = document.createElement("div");
      sec.className = "catalog-chapter-card";
      sec.innerHTML = `
        <div class="cs-card-head" style="margin-bottom:4px">
          <h3 style="margin:0;color:${group.color}">${group.chapter}</h3>
          <span class="badge badge-subtle">Bấm vào từng bài để mở lời giải chi tiết</span>
        </div>
        <div class="catalog-items-grid">
          ${items.map(it => `
            <button type="button" class="cat-item ${it.hot ? "is-hot" : ""}" data-jump-code="${it.code}">
              <div class="cat-item-head">
                <span class="cat-code">Bài ${it.code} ${mastered75Map[it.code] ? "✓" : ""}</span>
                ${it.examTag ? `<span class="cat-exam-tag">${it.examTag}</span>` : ""}
              </div>
              <div>${it.topic}</div>
            </button>
          `).join("")}
        </div>
      `;
      sec.querySelectorAll("[data-jump-code]").forEach(btn => {
        btn.addEventListener("click", () => jumpToG75Code(btn.dataset.jumpCode));
      });
      wrap.appendChild(sec);
    });

    renderMath(wrap);
  }

  // ===== Start Exam =====
  function startExam(ex) {
    stopTimer();
    const doShuffle = el("ex-shuffle").checked;
    const instant = el("ex-instant").checked;
    const useTimer = el("ex-timer").checked;

    const ordered = doShuffle ? shuffle(ex.mcqs) : ex.mcqs.slice();
    state = {
      exam: ex,
      items: ordered.map(q => ({ q, order: doShuffle ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3] })),
      answers: {},
      instant,
      useTimer,
      submitted: false,
      secondsLeft: ex.durationMinutes * 60,
      secondsElapsed: 0,
      timerId: null
    };

    const hasEssays = ex.essays && ex.essays.length > 0;
    const mcqPts = ex.mcqPoints || (hasEssays ? 6 : 10);
    const essayPts = ex.essayPoints || (hasEssays ? 4 : 0);

    el("ex-title-badge").textContent = ex.shortTitle;
    el("ex-mode-badge").textContent = instant ? "Luyện tập (hiện đáp án ngay)" : "Thi thử (nộp bài mới chấm)";
    el("ex-part1-heading").textContent = `PHẦN I — Trắc nghiệm (${state.items.length} câu • ${mcqPts} điểm)`;
    el("ex-part2-heading").textContent = `PHẦN II — Tự luận (${essayPts} điểm • Form đề cuối kỳ)`;
    el("ex-result-banner").classList.add("hidden");
    el("btn-ex-submit-top").classList.remove("hidden");
    el("btn-ex-submit").classList.remove("hidden");

    el("exam-home").classList.add("hidden");
    el("exam-active").classList.remove("hidden");

    if (useTimer) {
      const tp = el("exam-timer");
      tp.classList.remove("hidden", "urgent");
      tp.textContent = `⏱ ${formatTime(state.secondsLeft)}`;
      state.timerId = setInterval(() => {
        state.secondsElapsed++;
        state.secondsLeft--;
        tp.textContent = `⏱ ${formatTime(state.secondsLeft)}`;
        tp.classList.toggle("urgent", state.secondsLeft <= 300);
        if (state.secondsLeft <= 0) {
          submitExam(true);
        }
      }, 1000);
    } else {
      el("exam-timer").classList.add("hidden");
      state.timerId = setInterval(() => { state.secondsElapsed++; }, 1000);
    }

    renderExamQuestions();
    renderEssays();
    renderNavGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildQuestionCardInner(item, idx) {
    const { q, order } = item;
    const sel = state.answers[idx];
    const reveal = state.submitted || (state.instant && sel !== undefined);
    const correctDisp = order.indexOf(q.answer);

    const optsHtml = order.map((origIdx, dispIdx) => {
      let cls = "option-btn";
      let status = "";
      if (reveal) {
        if (dispIdx === correctDisp) {
          cls += " is-correct";
          status = "✓ Đáp án đúng";
        } else if (dispIdx === sel) {
          cls += " is-wrong";
          status = "✗ Bạn chọn";
        } else {
          cls += " is-dimmed";
        }
      }
      const selectedStyle = (!reveal && dispIdx === sel)
        ? 'style="border-color:var(--primary);background:var(--primary-soft)"'
        : "";
      return `
        <button type="button" class="${cls}" ${selectedStyle} data-q="${idx}" data-o="${dispIdx}" ${reveal ? "disabled" : ""}>
          <span class="option-key" ${(!reveal && dispIdx === sel) ? 'style="background:var(--primary);color:#fff;border-color:var(--primary)"' : ""}>${LETTERS[dispIdx]}</span>
          <span class="option-content">${q.options[origIdx]}</span>
          ${status ? `<span class="option-status">${status}</span>` : ""}
        </button>
      `;
    }).join("");

    return `
      <div class="q-header">
        <span class="q-index">Câu ${idx + 1}</span>
        <span class="q-origin">Mã gốc #${q.id}</span>
      </div>
      <div class="q-text">${q.question}</div>
      ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}
      <div class="q-options">${optsHtml}</div>
      ${reveal ? `<div class="exam-sol-box"><strong>Lời giải:</strong> ${q.solution}</div>` : ""}
    `;
  }

  function renderExamQuestions() {
    const list = el("ex-q-list");
    list.innerHTML = "";

    state.items.forEach((item, idx) => {
      const { q, order } = item;
      const sel = state.answers[idx];
      const reveal = state.submitted || (state.instant && sel !== undefined);
      const isOk = sel !== undefined && sel === order.indexOf(q.answer);

      const card = document.createElement("article");
      card.id = `ex-q-${idx}`;
      card.className = "exam-q-item" + (reveal && sel !== undefined ? (isOk ? " is-correct" : " is-wrong") : "");
      card.innerHTML = buildQuestionCardInner(item, idx);

      card.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.answers[Number(btn.dataset.q)] = Number(btn.dataset.o);
          rerenderQuestion(Number(btn.dataset.q));
          renderNavGrid();
        });
      });

      list.appendChild(card);
    });

    renderMath(list);
  }

  function rerenderQuestion(idx) {
    const old = el(`ex-q-${idx}`);
    if (!old) return;
    const item = state.items[idx];
    const sel = state.answers[idx];
    const reveal = state.submitted || (state.instant && sel !== undefined);
    const isOk = sel !== undefined && sel === item.order.indexOf(item.q.answer);

    old.className = "exam-q-item" + (reveal && sel !== undefined ? (isOk ? " is-correct" : " is-wrong") : "");
    old.innerHTML = buildQuestionCardInner(item, idx);

    old.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.answers[Number(btn.dataset.q)] = Number(btn.dataset.o);
        rerenderQuestion(Number(btn.dataset.q));
        renderNavGrid();
      });
    });

    renderMath(old);
  }

  function renderEssays() {
    const wrap = el("ex-essays-wrap");
    const box = el("ex-essays");
    if (!state.exam.essays || state.exam.essays.length === 0) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    box.innerHTML = "";

    state.exam.essays.forEach((es, i) => {
      const card = document.createElement("div");
      card.className = "essay-card";
      card.innerHTML = `
        <h3>${es.title}</h3>
        <div class="essay-prompt">${es.prompt.map(p => `<div>${p}</div>`).join("")}</div>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top:12px" data-toggle-sol="${i}">Xem hướng dẫn giải</button>
        <div class="essay-sol hidden" id="essay-sol-${i}">
          ${es.solution.map(s => `<div>${s}</div>`).join("")}
        </div>
      `;
      card.querySelector(`[data-toggle-sol="${i}"]`).addEventListener("click", e => {
        const sol = el(`essay-sol-${i}`);
        const hidden = sol.classList.toggle("hidden");
        e.currentTarget.textContent = hidden ? "Xem hướng dẫn giải" : "Ẩn hướng dẫn giải";
        if (!hidden) renderMath(sol);
      });
      box.appendChild(card);
    });
    renderMath(box);
  }

  function renderNavGrid() {
    const grid = el("ex-nav-grid");
    grid.innerHTML = "";
    const answered = Object.keys(state.answers).length;
    el("ex-answered-count").textContent = `${answered}/${state.items.length}`;

    state.items.forEach((item, idx) => {
      const sel = state.answers[idx];
      const reveal = state.submitted || (state.instant && sel !== undefined);
      const correctDisp = item.order.indexOf(item.q.answer);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = String(idx + 1);
      if (reveal && sel !== undefined) {
        btn.classList.add(sel === correctDisp ? "is-correct" : "is-wrong");
      } else if (sel !== undefined) {
        btn.classList.add("is-current");
      }
      btn.addEventListener("click", () => {
        const target = el(`ex-q-${idx}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      grid.appendChild(btn);
    });
  }

  function submitExam(fromTimer = false) {
    if (state.submitted) return;
    if (!fromTimer) {
      const un = state.items.length - Object.keys(state.answers).length;
      if (un > 0 && !confirm(`Bạn còn ${un} câu chưa chọn. Vẫn nộp bài và xem lời giải?`)) return;
    }

    stopTimer();
    state.submitted = true;

    let correct = 0;
    state.items.forEach((item, idx) => {
      const sel = state.answers[idx];
      if (sel !== undefined && item.order[sel] === item.q.answer) correct++;
    });

    const total = state.items.length;
    const score10 = ((correct / total) * 10).toFixed(1);
    const hasEssays = state.exam.essays && state.exam.essays.length > 0;
    const mcqPts = state.exam.mcqPoints || (hasEssays ? 6 : 10);
    const earnedMcqPts = ((correct / total) * mcqPts).toFixed(2);

    const prev = bestScores[state.exam.id];
    if (!prev || Number(score10) >= Number(prev.score10)) {
      bestScores[state.exam.id] = { score10, correct };
      saveJson(BEST_KEY, bestScores);
    }

    el("ex-score-10").textContent = `${score10}/10`;
    el("ex-score-raw").textContent = hasEssays
      ? `(${correct}/${total} câu TN đúng • Điểm Phần I: ${earnedMcqPts}/${mcqPts}đ)`
      : `(${correct}/${total} câu trắc nghiệm đúng)`;
    el("ex-res-tag").textContent = fromTimer ? "Hết giờ — Đã tự nộp bài" : "Đã nộp bài";
    el("ex-res-time").textContent = `Thời gian làm bài: ${formatTime(state.secondsElapsed)}`;
    el("ex-result-banner").classList.remove("hidden");
    el("btn-ex-submit-top").classList.add("hidden");
    el("btn-ex-submit").classList.add("hidden");

    renderExamQuestions();
    renderNavGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== Bind Events =====
  applyTheme(getTheme());
  el("btn-theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });

  // Hub tabs
  document.querySelectorAll("[data-hub-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchHubTab(btn.dataset.hubTab));
  });

  // All 75 filters & search
  document.querySelectorAll("[data-g75-ch]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-g75-ch]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      g75Chapter = btn.dataset.g75Ch;
      renderAll75();
    });
  });

  document.querySelectorAll("[data-g75-status]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-g75-status]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      g75Status = btn.dataset.g75Status;
      renderAll75();
    });
  });

  el("g75-search").addEventListener("input", e => {
    g75Query = e.target.value;
    renderAll75();
  });

  el("btn-g75-toggle-all").addEventListener("click", e => {
    g75AllExpanded = !g75AllExpanded;
    e.currentTarget.textContent = g75AllExpanded ? "Ẩn tất cả lời giải" : "Hiện tất cả lời giải";
    renderAll75();
  });

  // 12 Synthesized Guided essays filters & expand all
  document.querySelectorAll("[data-ge-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ge-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      geFilter = btn.dataset.geFilter;
      renderGuidedEssays();
    });
  });

  el("btn-ge-toggle-all").addEventListener("click", e => {
    geAllExpanded = !geAllExpanded;
    e.currentTarget.textContent = geAllExpanded ? "Ẩn tất cả lời giải" : "Hiện tất cả lời giải";
    renderGuidedEssays();
  });

  el("cat-only-hot").addEventListener("change", renderCatalog);

  el("btn-ex-back").addEventListener("click", renderHome);
  el("btn-ex-home2").addEventListener("click", renderHome);
  el("btn-ex-submit").addEventListener("click", () => submitExam(false));
  el("btn-ex-submit-top").addEventListener("click", () => submitExam(false));
  el("btn-ex-retake").addEventListener("click", () => startExam(state.exam));

  // Hash routing (#all75, #essays, #catalog)
  if (location.hash === "#all75" || location.hash === "#essays") switchHubTab("all75");
  else if (location.hash === "#synthesized") switchHubTab("essays");
  else if (location.hash === "#catalog") switchHubTab("catalog");

  window.addEventListener("load", () => renderMath(document.body));
  renderHome();
})();
