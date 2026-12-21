// Logic tương tác trang Ôn 25 Câu Hỏi Tự Luận Lý Thuyết VLDC2 (2025.1 - CLB HTHT)
(function () {
  "use strict";

  const THEME_STORAGE_KEY = "vldc2_quiz_state_v1";
  const MASTERY_STORAGE_KEY = "vldc2_theory_25_mastered_v1";

  const ALL_QUESTIONS = [
    ...(window.THEORY_PART1 || []),
    ...(window.THEORY_PART2 || [])
  ].sort((a, b) => a.id - b.id);

  // State
  const state = {
    chapter: "all",
    status: "all",
    query: "",
    mastered: loadMastered(),
    openKeypoints: new Set(ALL_QUESTIONS.map((q) => q.id)),
    openProofs: new Set(),
    allKeypointsVisible: true,
    drillId: null,
    drillShowKeypoints: false,
    drillShowProof: false
  };

  // Elements
  const elSearch = document.getElementById("th-search");
  const elMasteredCount = document.getElementById("th-mastered-count");
  const elMasteredPct = document.getElementById("th-mastered-pct");
  const elBarFill = document.getElementById("th-bar-fill");
  const elJumpGrid = document.getElementById("th-jump-grid");
  const elDrillBox = document.getElementById("th-drill-box");
  const elChapterTabs = document.getElementById("th-chapter-tabs");
  const elStatusFilters = document.getElementById("th-status-filters");
  const elList = document.getElementById("th-list");
  const btnRandomDrill = document.getElementById("btn-random-drill");
  const btnResetMastery = document.getElementById("btn-reset-mastery");
  const btnToggleAllKeypoints = document.getElementById("btn-toggle-all-keypoints");
  const btnExpandAllProofs = document.getElementById("btn-expand-all-proofs");
  const btnCollapseAllProofs = document.getElementById("btn-collapse-all-proofs");
  const btnTheme = document.getElementById("btn-theme");

  // ==================== HELPERS ====================
  function loadMastered() {
    try {
      const raw = localStorage.getItem(MASTERY_STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr.map(Number)) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify([...state.mastered]));
    } catch (_) {
      // ignore storage errors
    }
  }

  function initTheme() {
    let theme = "light";
    try {
      const saved = JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) || "{}");
      if (saved && saved.settings && (saved.settings.theme === "dark" || saved.settings.theme === "light")) {
        theme = saved.settings.theme;
      }
    } catch (_) {
      // ignore
    }
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      const saved = JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) || "{}");
      saved.settings = saved.settings || {};
      saved.settings.theme = next;
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(saved));
    } catch (_) {
      // ignore
    }
  }

  function foldVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function matchesQuestion(q) {
    if (state.chapter !== "all" && String(q.chapter) !== String(state.chapter)) {
      return false;
    }
    const isMastered = state.mastered.has(q.id);
    if (state.status === "hot" && !q.hot) return false;
    if (state.status === "mastered" && !isMastered) return false;
    if (state.status === "unmastered" && isMastered) return false;

    if (state.query.trim()) {
      const needle = foldVi(state.query.trim());
      const hay = foldVi(
        [
          `cau ${q.id}`,
          q.title,
          q.chapterLabel,
          q.examTag || "",
          q.question,
          ...(q.keyPoints || []),
          ...(q.sections || []).flatMap((s) => [s.heading, ...(s.steps || [])])
        ].join(" ")
      );
      if (!hay.includes(needle)) return false;
    }
    return true;
  }

  // ==================== RENDERING ====================
  function renderProgressAndMap() {
    const total = ALL_QUESTIONS.length || 25;
    const done = state.mastered.size;
    const pct = Math.round((done / total) * 100);

    elMasteredCount.textContent = String(done);
    elMasteredPct.textContent = `${pct}%`;
    elBarFill.style.width = `${pct}%`;

    elJumpGrid.innerHTML = ALL_QUESTIONS.map((q) => {
      const isM = state.mastered.has(q.id);
      const cls = [
        "th-jump-pill",
        q.hot ? "is-hot" : "",
        isM ? "is-mastered" : ""
      ]
        .filter(Boolean)
        .join(" ");
      const tip = `${q.title}${isM ? " (Đã thuộc)" : q.hot ? " (Trọng tâm)" : ""}`;
      return `<button type="button" class="${cls}" data-jump="${q.id}" title="${tip.replace(/"/g, "&quot;")}">${q.id}</button>`;
    }).join("");
  }

  function buildProofHtml(q) {
    return (q.sections || [])
      .map(
        (sec) => `
        <div class="th-sec">
          <h4>${sec.heading}</h4>
          <div class="th-sec-steps">
            ${(sec.steps || []).map((st) => `<p>${st}</p>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function buildKeyPointsHtml(q) {
    return `
      <div class="th-keypoints">
        <div class="th-keypoints-title">📌 Dàn ý &amp; Công thức chốt nhớ nhanh</div>
        <ul>
          ${(q.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}
        </ul>
      </div>`;
  }

  function renderDrillBox() {
    if (!state.drillId) {
      elDrillBox.classList.add("hidden");
      elDrillBox.innerHTML = "";
      return;
    }
    const q = ALL_QUESTIONS.find((item) => item.id === state.drillId);
    if (!q) return;

    const isM = state.mastered.has(q.id);
    elDrillBox.classList.remove("hidden");
    elDrillBox.innerHTML = `
      <div class="th-drill-head">
        <div class="th-badges">
          <span class="th-drill-badge">🎲 Chế độ tự khảo bài</span>
          <span class="th-qnum">Câu ${q.id} / 25</span>
          <span class="th-ch-tag">${q.chapterLabel}</span>
          ${q.hot ? `<span class="th-hot-tag">🔥 ${q.examTag || "Trọng tâm"}</span>` : ""}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-drill-action="close">✕ Đóng</button>
      </div>

      <div class="th-drill-prompt">
        <strong>Đề bài Câu ${q.id}:</strong> ${q.question}
      </div>

      <p class="th-drill-hint">
        💡 <em>Gợi ý học chủ động:</em> Hãy tự nhẩm hoặc viết nhanh ra giấy các ý chính và công thức trước khi bấm đối chiếu đáp án bên dưới.
      </p>

      <div class="th-drill-actions">
        <button type="button" class="btn btn-outline btn-sm" data-drill-action="toggle-kp">
          ${state.drillShowKeypoints ? "Ẩn dàn ý chốt" : "📌 Hiện dàn ý & công thức chốt"}
        </button>
        <button type="button" class="btn btn-outline btn-sm" data-drill-action="toggle-proof">
          ${state.drillShowProof ? "Ẩn lời giải chi tiết" : "📖 Hiện lời giải chứng minh đầy đủ"}
        </button>
        <button type="button" class="th-master-btn ${isM ? "active" : ""}" data-drill-action="toggle-master">
          ${isM ? "✓ Đã thuộc câu này" : "○ Đánh dấu đã thuộc"}
        </button>
        <button type="button" class="btn btn-primary btn-sm" data-drill-action="next">
          🎲 Bốc câu khác
        </button>
      </div>

      ${
        state.drillShowKeypoints || state.drillShowProof
          ? `<div style="margin-top:14px;">
              ${q.diagram && state.drillShowProof ? `<div class="th-diagram-wrap">${q.diagram}</div>` : ""}
              ${state.drillShowKeypoints ? buildKeyPointsHtml(q) : ""}
              ${state.drillShowProof ? `<div class="th-full-proof">${buildProofHtml(q)}</div>` : ""}
            </div>`
          : ""
      }
    `;
    renderMath(elDrillBox);
  }

  function renderList() {
    const filtered = ALL_QUESTIONS.filter(matchesQuestion);

    if (filtered.length === 0) {
      elList.innerHTML = `
        <div class="th-empty">
          <p style="margin:0 0 10px; font-weight:700;">Không tìm thấy câu hỏi lý thuyết nào khớp bộ lọc hiện tại.</p>
          <button type="button" id="btn-clear-filters" class="btn btn-outline btn-sm">Xoá bộ lọc để xem đủ 25 câu</button>
        </div>`;
      const btnClear = document.getElementById("btn-clear-filters");
      if (btnClear) {
        btnClear.addEventListener("click", () => {
          state.chapter = "all";
          state.status = "all";
          state.query = "";
          elSearch.value = "";
          syncFilterButtons();
          renderList();
        });
      }
      return;
    }

    elList.innerHTML = filtered
      .map((q) => {
        const isM = state.mastered.has(q.id);
        const showKp = state.openKeypoints.has(q.id);
        const showProof = state.openProofs.has(q.id);

        return `
        <article id="cau-${q.id}" class="th-card ${q.hot ? "is-hot" : ""} ${isM ? "is-mastered" : ""}">
          <div class="th-card-top">
            <div class="th-badges">
              <span class="th-qnum">Câu ${q.id}</span>
              <span class="th-ch-tag">${q.chapterLabel}</span>
              ${q.hot ? `<span class="th-hot-tag">🔥 ${q.examTag || "Trọng tâm"}</span>` : ""}
            </div>

            <button type="button" class="th-master-btn ${isM ? "active" : ""}" data-action="master" data-id="${q.id}">
              ${isM ? "✓ Đã thuộc" : "○ Đánh dấu đã thuộc"}
            </button>
          </div>

          <h2 class="th-title">${q.title}</h2>

          <div class="th-question-box">
            <strong>Đề bài:</strong> ${q.question}
          </div>

          ${q.diagram ? `<div class="th-diagram-wrap">${q.diagram}</div>` : ""}

          <div class="th-card-controls">
            <button type="button" class="btn ${showKp ? "btn-outline" : "btn-ghost"} btn-sm" data-action="toggle-kp" data-id="${q.id}">
              ${showKp ? "📌 Ẩn dàn ý chốt" : "📌 Xem dàn ý & công thức chốt"}
            </button>
            <button type="button" class="btn ${showProof ? "btn-primary" : "btn-outline"} btn-sm" data-action="toggle-proof" data-id="${q.id}">
              ${showProof ? "📖 Thu gọn lời giải chi tiết" : "📖 Xem lời giải tự luận chi tiết"}
            </button>
          </div>

          ${showKp ? buildKeyPointsHtml(q) : ""}
          ${showProof ? `<div class="th-full-proof">${buildProofHtml(q)}</div>` : ""}
        </article>`;
      })
      .join("");

    renderMath(elList);
  }

  function syncFilterButtons() {
    elChapterTabs.querySelectorAll(".cs-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.ch === String(state.chapter));
    });
    elStatusFilters.querySelectorAll(".th-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === state.status);
    });
    btnToggleAllKeypoints.textContent = state.allKeypointsVisible ? "Ẩn tất cả dàn ý" : "Hiện tất cả dàn ý";
  }

  function drawRandomQuestion() {
    // Prefer unmastered in current chapter filter, fallback to all unmastered, fallback to all
    let pool = ALL_QUESTIONS.filter(
      (q) =>
        (state.chapter === "all" || String(q.chapter) === String(state.chapter)) &&
        !state.mastered.has(q.id)
    );
    if (pool.length === 0) {
      pool = ALL_QUESTIONS.filter((q) => !state.mastered.has(q.id));
    }
    if (pool.length === 0) {
      pool = [...ALL_QUESTIONS];
    }
    if (pool.length > 1 && state.drillId !== null) {
      pool = pool.filter((q) => q.id !== state.drillId);
    }
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (!picked) return;

    state.drillId = picked.id;
    state.drillShowKeypoints = false;
    state.drillShowProof = false;
    renderDrillBox();
    elDrillBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function toggleMastered(id) {
    if (state.mastered.has(id)) {
      state.mastered.delete(id);
    } else {
      state.mastered.add(id);
    }
    saveMastered();
    renderProgressAndMap();
    if (state.drillId === id) {
      renderDrillBox();
    }
    renderList();
  }

  // ==================== EVENTS ====================
  if (btnTheme) {
    btnTheme.addEventListener("click", toggleTheme);
  }

  elSearch.addEventListener("input", () => {
    state.query = elSearch.value;
    renderList();
  });

  elChapterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cs-tab");
    if (!btn) return;
    state.chapter = btn.dataset.ch;
    syncFilterButtons();
    renderList();
  });

  elStatusFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".th-chip");
    if (!btn) return;
    state.status = btn.dataset.status;
    syncFilterButtons();
    renderList();
  });

  elJumpGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn) return;
    const id = Number(btn.dataset.jump);
    const targetQ = ALL_QUESTIONS.find((q) => q.id === id);
    if (!targetQ) return;

    // Ensure target question is visible in filters
    if (!matchesQuestion(targetQ)) {
      state.chapter = "all";
      state.status = "all";
      state.query = "";
      elSearch.value = "";
      syncFilterButtons();
    }
    state.openProofs.add(id);
    renderList();

    const card = document.getElementById(`cau-${id}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  btnRandomDrill.addEventListener("click", drawRandomQuestion);

  btnResetMastery.addEventListener("click", () => {
    if (state.mastered.size === 0) return;
    if (!window.confirm("Đặt lại toàn bộ đánh dấu 'Đã thuộc' của 25 câu lý thuyết?")) return;
    state.mastered.clear();
    saveMastered();
    renderProgressAndMap();
    renderDrillBox();
    renderList();
  });

  elDrillBox.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-drill-action]");
    if (!btn) return;
    const act = btn.dataset.drillAction;
    if (act === "close") {
      state.drillId = null;
      renderDrillBox();
    } else if (act === "toggle-kp") {
      state.drillShowKeypoints = !state.drillShowKeypoints;
      renderDrillBox();
    } else if (act === "toggle-proof") {
      state.drillShowProof = !state.drillShowProof;
      renderDrillBox();
    } else if (act === "toggle-master" && state.drillId) {
      toggleMastered(state.drillId);
    } else if (act === "next") {
      drawRandomQuestion();
    }
  });

  btnToggleAllKeypoints.addEventListener("click", () => {
    state.allKeypointsVisible = !state.allKeypointsVisible;
    if (state.allKeypointsVisible) {
      ALL_QUESTIONS.forEach((q) => state.openKeypoints.add(q.id));
    } else {
      state.openKeypoints.clear();
    }
    syncFilterButtons();
    renderList();
  });

  btnExpandAllProofs.addEventListener("click", () => {
    ALL_QUESTIONS.forEach((q) => state.openProofs.add(q.id));
    renderList();
  });

  btnCollapseAllProofs.addEventListener("click", () => {
    state.openProofs.clear();
    renderList();
  });

  elList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const act = btn.dataset.action;

    if (act === "master") {
      toggleMastered(id);
    } else if (act === "toggle-kp") {
      if (state.openKeypoints.has(id)) state.openKeypoints.delete(id);
      else state.openKeypoints.add(id);
      renderList();
    } else if (act === "toggle-proof") {
      if (state.openProofs.has(id)) state.openProofs.delete(id);
      else state.openProofs.add(id);
      renderList();
    }
  });

  // ==================== INIT ====================
  initTheme();
  renderProgressAndMap();
  syncFilterButtons();

  // Check URL hash #cau-N
  const hashMatch = (window.location.hash || "").match(/^#cau-(\d+)$/);
  if (hashMatch) {
    const jumpId = Number(hashMatch[1]);
    if (jumpId >= 1 && jumpId <= 25) {
      state.openProofs.add(jumpId);
    }
  }

  renderList();

  window.addEventListener("load", () => {
    renderMath(elList);
    renderMath(elDrillBox);
    if (hashMatch) {
      const card = document.getElementById(`cau-${Number(hashMatch[1])}`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
})();
