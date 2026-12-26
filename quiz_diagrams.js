// Thư viện hình vẽ SVG minh họa trực quan cho 110 câu trắc nghiệm Vật lí Đại cương 2
// Thiết kế sắc nét, tự thích ứng chế độ Sáng/Tối và KHÔNG làm lộ đáp án câu hỏi
(function () {
  "use strict";

  const C = "currentColor";
  const RED = "#dc2626";
  const BLUE = "#2563eb";
  const GREEN = "#16a34a";
  const AMBER = "#d97706";
  const PURPLE = "#7c3aed";

  function wrap(w, h, body, caption) {
    return {
      caption,
      svg: `<svg viewBox="0 0 ${w} ${h}" class="question-svg" style="max-width:${Math.min(w + 30, 380)}px" role="img" aria-label="${caption}">${body}</svg>`
    };
  }

  const ln = (x1, y1, x2, y2, sw = 1.6, col = C, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 3, col = C) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const txt = (x, y, s, sz = 11.5, col = C, anchor = "middle", w = 700) =>
    `<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${col}" text-anchor="${anchor}">${s}</text>`;
  function arr(x1, y1, x2, y2, col = C, sw = 1.8, head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p1x = (x2 - head * Math.cos(a - 0.44)).toFixed(1);
    const p1y = (y2 - head * Math.sin(a - 0.44)).toFixed(1);
    const p2x = (x2 - head * Math.cos(a + 0.44)).toFixed(1);
    const p2y = (y2 - head * Math.sin(a + 0.44)).toFixed(1);
    return `${ln(x1, y1, x2, y2, sw, col)}<polygon points="${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}" fill="${col}"/>`;
  }
  function charge(cx, cy, sign = "+", label = "", r = 11) {
    const col = sign === "+" ? RED : BLUE;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" fill-opacity="0.14" stroke="${col}" stroke-width="1.8"/>` +
      txt(cx, cy + 4, sign, 13, col, "middle", 800) +
      (label ? txt(cx, cy - r - 5, label, 11, col) : "");
  }
  function crossB(cx, cy, r = 7, col = BLUE) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="1.4"/>` +
      ln(cx - 4, cy - 4, cx + 4, cy + 4, 1.4, col) + ln(cx + 4, cy - 4, cx - 4, cy + 4, 1.4, col);
  }
  function dotB(cx, cy, r = 7, col = RED) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="1.4"/>` + dot(cx, cy, 2.4, col);
  }

  // ==================== CHƯƠNG 1: ĐIỆN TRƯỜNG TĨNH ====================
  const D_COULOMB = wrap(290, 96,
    ln(68, 48, 222, 48, 1.4, C, "4 3") +
    charge(68, 48, "+", "q₁") + charge(222, 48, "-", "q₂") +
    arr(82, 48, 118, 48, RED, 2) + arr(208, 48, 172, 48, BLUE, 2) +
    txt(145, 38, "r", 12, C, "middle", 700) +
    txt(105, 68, "F⃗₁₂", 11, RED) + txt(185, 68, "F⃗₂₁", 11, BLUE),
    "Tương tác tĩnh điện Coulomb giữa hai điện tích điểm cách nhau r"
  );

  const D_RING_Q_NEG = wrap(310, 126,
    `<ellipse cx="86" cy="64" rx="18" ry="46" fill="${RED}" fill-opacity="0.1" stroke="${RED}" stroke-width="2.4"/>` +
    txt(58, 26, "+Q", 11.5, RED) + txt(86, 22, "+", 11, RED) + txt(86, 112, "+", 11, RED) +
    ln(44, 64, 276, 64, 1.4, C, "4 3") +
    dot(86, 64, 3, C) + txt(96, 78, "O", 11.5) +
    charge(218, 64, "−", "q < 0 (tại M)", 10) +
    txt(152, 54, "Trục vành khuyên", 10.5, C, "middle", 500),
    "Điện tích điểm q < 0 đặt tại M trên trục vành khuyên tích điện dương"
  );

  const D_CHARGE_IN_E = wrap(300, 108,
    arr(32, 24, 268, 24, RED, 1.4) + arr(32, 54, 268, 54, RED, 1.4) + arr(32, 84, 268, 84, RED, 1.4) +
    txt(256, 16, "E⃗ đều", 11.5, RED) +
    arr(26, 98, 274, 98, C, 1.3) + txt(274, 92, "Ox", 11) +
    charge(96, 54, "+", "q > 0, m (v₀ = 0)", 11),
    "Điện tích dương q thả nhẹ vào điện trường đều E dọc theo chiều +Ox"
  );

  const D_POINT_Q_M = wrap(290, 98,
    ln(74, 54, 214, 54, 1.5, C, "4 3") +
    charge(74, 54, "+", "Q") +
    dot(214, 54, 3.8, C) + txt(214, 74, "M", 12) +
    arr(118, 54, 152, 54, BLUE, 2) + txt(135, 44, "e⃗ᵣ", 11.5, BLUE) +
    txt(144, 72, "r", 11.5, C),
    "Điểm M cách điện tích điểm Q một khoảng r (véctơ đơn vị eᵣ)"
  );

  const D_UNIFORM_E_XYZ = wrap(270, 124,
    arr(68, 96, 68, 16, C, 1.6) + txt(56, 22, "z", 11.5) +
    arr(68, 96, 210, 96, C, 1.6) + txt(216, 100, "y", 11.5) +
    arr(68, 96, 26, 118, C, 1.6) + txt(18, 118, "x", 11.5) +
    arr(104, 72, 168, 36, RED, 2) + arr(144, 82, 208, 46, RED, 2) + arr(184, 90, 248, 54, RED, 2) +
    txt(186, 28, "E⃗ = Eₓi⃗ + Eᵧj⃗ + E_zk⃗ (hằng số)", 10.5, RED),
    "Điện trường có các thành phần Ex, Ey, Ez không đổi trong hệ Oxyz"
  );

  const D_SUPERPOSITION = wrap(290, 122,
    charge(58, 32, "+", "Q₁", 10) + charge(58, 92, "−", "Q₂", 10) +
    ln(58, 32, 186, 60, 1.2, C, "3 3") + ln(58, 92, 186, 60, 1.2, C, "3 3") +
    dot(186, 60, 3.8, C) + txt(182, 48, "M", 12) +
    arr(186, 60, 248, 74, RED, 2) + txt(256, 78, "E⃗₁", 11, RED) +
    arr(186, 60, 146, 70, BLUE, 2) + txt(138, 86, "E⃗₂", 11, BLUE),
    "Hai điện tích điểm Q1, Q2 gây ra các véctơ E1, E2 tại M"
  );

  const D_INF_PLANE = wrap(290, 124,
    `<polygon points="74,24 128,10 128,106 74,120" fill="${AMBER}" fill-opacity="0.18" stroke="${AMBER}" stroke-width="2"/>` +
    txt(101, 36, "+", 12, RED) + txt(101, 64, "+", 12, RED) + txt(101, 92, "+", 12, RED) +
    txt(62, 22, "(P), σ", 11.5, AMBER) +
    ln(101, 64, 226, 64, 1.5, C, "4 3") +
    dot(226, 64, 3.8, C) + txt(226, 82, "M", 12) +
    txt(166, 54, "a", 12, C),
    "Mặt phẳng vô hạn (P) tích điện đều mật độ σ và điểm M cách khoảng a"
  );

  const D_RING_CENTER = wrap(240, 124,
    `<circle cx="120" cy="62" r="44" fill="${RED}" fill-opacity="0.08" stroke="${RED}" stroke-width="2.5"/>` +
    dot(120, 62, 3.5, C) + txt(110, 56, "O", 12) +
    ln(120, 62, 164, 62, 1.5, C) + txt(142, 56, "R", 11.5) +
    txt(120, 14, "+ + Q + +", 11, RED) + txt(120, 118, "+ + +", 11, RED),
    "Vòng dây tròn bán kính R tích điện đều tổng điện tích Q, tâm O"
  );

  const D_INF_WIRE = wrap(280, 124,
    ln(76, 12, 76, 112, 3, RED) +
    txt(62, 24, "+", 11, RED) + txt(62, 54, "+", 11, RED) + txt(62, 84, "+", 11, RED) + txt(62, 106, "λ", 12, RED) +
    ln(76, 62, 212, 62, 1.5, C, "4 3") +
    `<polyline points="76,52 86,52 86,62" fill="none" stroke="${C}" stroke-width="1.2"/>` +
    dot(212, 62, 3.8, C) + txt(212, 80, "M", 12) +
    txt(144, 52, "h", 12),
    "Sợi dây thẳng dài vô hạn tích điện đều mật độ dài λ, điểm M cách dây đoạn h"
  );

  const D_FLUX_SURFACE = wrap(280, 120,
    `<ellipse cx="140" cy="64" rx="68" ry="32" fill="${BLUE}" fill-opacity="0.1" stroke="${BLUE}" stroke-width="2"/>` +
    arr(52, 86, 224, 34, RED, 1.8) + arr(68, 98, 240, 46, RED, 1.8) +
    arr(140, 64, 140, 18, C, 2) + txt(154, 24, "n⃗", 12, C) +
    txt(228, 30, "E⃗", 12, RED) + txt(190, 92, "Mặt (S)", 11, BLUE),
    "Thông lượng điện trường Φ_E gửi qua mặt (S)"
  );

  const D_FIELD_LINE = wrap(280, 110,
    `<path d="M 36,84 Q 136,18 244,68" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
    dot(132, 46, 3.8, C) + txt(132, 34, "M", 11.5) +
    arr(132, 46, 184, 36, BLUE, 2) + txt(190, 32, "E⃗", 11.5, BLUE, "start"),
    "Minh họa đường sức điện trường đi qua điểm M"
  );

  const D_WORK_MN = wrap(290, 116,
    charge(58, 62, "+", "Q", 11) +
    `<path d="M 122,42 Q 178,12 232,74" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 3"/>` +
    arr(212, 52, 230, 72, BLUE, 1.8, 6) +
    ln(58, 62, 122, 42, 1.2, C, "3 2") + txt(88, 44, "r_M", 10.5) +
    ln(58, 62, 232, 74, 1.2, C, "3 2") + txt(150, 82, "r_N", 10.5) +
    dot(122, 42, 3.6, RED) + txt(120, 30, "M (q)", 11, RED) +
    dot(232, 74, 3.6, RED) + txt(244, 84, "N", 11.5, RED),
    "Điện tích q di chuyển từ M đến N trong điện trường của điện tích Q"
  );

  const D_GAUSS_CLOSED = wrap(260, 118,
    `<path d="M 62,62 C 58,24 126,14 176,26 C 216,36 218,88 168,100 C 118,112 66,98 62,62 Z" fill="${BLUE}" fill-opacity="0.1" stroke="${BLUE}" stroke-width="2" stroke-dasharray="5 3"/>` +
    charge(108, 56, "+", "q₁", 9) + charge(152, 70, "−", "q₂", 9) +
    arr(196, 46, 236, 36, RED, 1.8) + txt(228, 28, "dS⃗", 11, RED) +
    txt(132, 112, "Mặt kín (S)", 11, BLUE),
    "Mặt kín Gauss (S) bao quanh các điện tích bên trong"
  );

  const D_TWO_SPHERES_TOUCH = wrap(310, 110,
    // Before
    charge(44, 46, "+", "q₁", 11) + charge(112, 46, "+", "q₂", 11) +
    ln(55, 46, 101, 46, 1.3, C, "3 2") + txt(78, 38, "r", 10.5) +
    txt(78, 76, "Ban đầu: F₁", 10.5, C) +
    // Arrow ->
    arr(136, 46, 168, 46, AMBER, 2, 6) + txt(152, 36, "Chạm", 10, AMBER) +
    // After
    charge(196, 46, "+", "q'", 11) + charge(264, 46, "+", "q'", 11) +
    ln(207, 46, 253, 46, 1.3, C, "3 2") + txt(230, 38, "r", 10.5) +
    txt(230, 76, "Lúc sau: F₂", 10.5, RED),
    "Hai quả cầu kim loại giống hệt nhau q1 ≠ q2 chạm nhau rồi đưa về vị trí cũ"
  );

  const D_SURFACE_OXY = wrap(290, 126,
    arr(82, 92, 82, 16, C, 1.6) + txt(72, 22, "z", 11.5) +
    arr(82, 92, 248, 92, C, 1.6) + txt(254, 96, "y", 11.5) +
    arr(82, 92, 34, 118, C, 1.6) + txt(24, 120, "x", 11.5) +
    // Surface S lying flat in Oxy
    `<polygon points="104,92 184,92 158,110 78,110" fill="${BLUE}" fill-opacity="0.22" stroke="${BLUE}" stroke-width="1.8"/>` +
    txt(132, 105, "S ∈ (Oxy)", 10, BLUE) +
    // E = ai + bj lying in Oxy
    arr(82, 92, 188, 106, RED, 2.2) + txt(208, 114, "E⃗ = ai⃗ + bj⃗", 11, RED),
    "Diện tích S nằm trong mặt phẳng (Oxy) và điện trường E = ai + bj"
  );

  const D_CHARGED_DISK = wrap(290, 124,
    `<ellipse cx="86" cy="64" rx="22" ry="46" fill="${RED}" fill-opacity="0.16" stroke="${RED}" stroke-width="2.2"/>` +
    txt(86, 40, "+", 11, RED) + txt(86, 68, "O", 11.5, C) + txt(86, 94, "+", 11, RED) +
    ln(86, 64, 86, 18, 1.2, C) + txt(76, 44, "R", 10.5) +
    ln(86, 64, 244, 64, 1.4, C, "4 3") +
    dot(132, 64, 3.6, BLUE) + txt(146, 54, "M (gần tâm O)", 10.5, BLUE, "start") +
    txt(50, 22, "Đĩa tròn σ", 10.5, RED),
    "Đĩa tròn bán kính R tích điện đều mật độ σ và điểm M gần tâm O"
  );

  const D_TWO_PLANES_2A = wrap(310, 122,
    ln(74, 18, 74, 104, 3.5, RED) + txt(56, 36, "+", 12, RED) + txt(56, 64, "+", 12, RED) + txt(56, 92, "+", 12, RED) +
    txt(74, 13, "+σ (V = 0)", 10.5, RED) +
    ln(234, 18, 234, 104, 3.5, BLUE) + txt(250, 36, "−", 12, BLUE) + txt(250, 64, "−", 12, BLUE) + txt(250, 92, "−", 12, BLUE) +
    txt(234, 13, "−σ", 11, BLUE) +
    ln(74, 62, 234, 62, 1.3, C, "4 3") +
    dot(154, 62, 4, AMBER) + txt(154, 49, "M (cách đều)", 10.5, AMBER) +
    txt(114, 78, "a", 11) + txt(194, 78, "a", 11) +
    ln(74, 96, 234, 96, 1.1, C) + txt(154, 111, "2a", 11),
    "Hai mặt phẳng vô hạn +σ và −σ song song cách nhau 2a, gốc thế tại +σ"
  );

  // ==================== CHƯƠNG 2: VẬT DẪN ====================
  const D_METAL_SPHERE = wrap(250, 120,
    `<circle cx="125" cy="62" r="42" fill="${BLUE}" fill-opacity="0.12" stroke="${BLUE}" stroke-width="2.4"/>` +
    dot(125, 62, 3, C) + txt(136, 66, "O", 11.5) +
    txt(125, 16, "−  −  −  Q < 0  −  −  −", 10.5, BLUE) +
    txt(125, 116, "Quả cầu bằng thép (vật dẫn)", 10.5, C, "middle", 500),
    "Quả cầu kim loại (thép) tích điện Q < 0"
  );

  const D_CAP_PULL_APART = wrap(310, 116,
    // Left plate
    ln(76, 20, 76, 96, 3.2, RED) + txt(64, 40, "+", 11, RED) + txt(64, 76, "+", 11, RED) +
    // Right plate original (dashed) & pulled right
    ln(156, 20, 156, 96, 1.5, BLUE, "4 3") +
    ln(212, 20, 212, 96, 3.2, BLUE) + txt(224, 40, "−", 11, BLUE) + txt(224, 76, "−", 11, BLUE) +
    arr(160, 58, 204, 58, AMBER, 2.2) + txt(182, 46, "d tăng", 10.5, AMBER) +
    txt(144, 111, "Ngắt nguồn (Q không đổi) — kéo 2 bản xa nhau", 10.5, C, "middle", 600),
    "Tụ phẳng ngắt khỏi nguồn (Q = const) rồi kéo 2 bản tụ rời xa nhau"
  );

  const D_CAP_BATTERY_CLOSER = wrap(310, 120,
    // Battery on left
    ln(44, 24, 118, 24, 1.6) + ln(44, 92, 118, 92, 1.6) +
    ln(44, 24, 44, 50, 1.6) + ln(44, 62, 44, 92, 1.6) +
    ln(32, 50, 56, 50, 2.4, RED) + ln(38, 62, 50, 62, 3.5, BLUE) + txt(20, 60, "U", 11.5, RED) +
    // Plates
    ln(118, 24, 118, 92, 3.2, RED) +
    ln(214, 24, 214, 92, 1.5, BLUE, "4 3") +
    ln(170, 24, 170, 92, 3.2, BLUE) +
    ln(118, 92, 170, 92, 1.6) +
    arr(212, 58, 176, 58, AMBER, 2.2) + txt(196, 46, "d giảm", 10.5, AMBER) +
    txt(162, 112, "Nối cố định ắc-quy (U = const) — đưa 2 bản lại gần", 10.5, C, "middle", 600),
    "Tụ phẳng mắc cố định với ắc-quy (U = const), cho 2 bản tiến lại gần"
  );

  const D_CAP_DIELECTRIC_INSERT = wrap(310, 118,
    ln(74, 22, 74, 94, 3.2, RED) + txt(62, 58, "+Q", 11, RED) +
    ln(186, 22, 186, 94, 3.2, BLUE) + txt(200, 58, "−Q", 11, BLUE) +
    `<rect x="110" y="26" width="70" height="64" rx="4" fill="${AMBER}" fill-opacity="0.24" stroke="${AMBER}" stroke-width="1.8"/>` +
    txt(145, 62, "Điện môi ε", 11, AMBER) +
    arr(248, 58, 200, 58, GREEN, 2) + txt(248, 46, "Đưa vào", 10, GREEN) +
    txt(155, 112, "Ngắt khỏi nguồn (Q = const) rồi lấp đầy điện môi ε", 10.5, C, "middle", 600),
    "Ngắt tụ khỏi nguồn rồi đưa khối điện môi ε lấp đầy lòng tụ"
  );

  const D_METAL_BOX_E = wrap(300, 120,
    arr(24, 32, 86, 32, RED, 1.8) + arr(24, 62, 86, 62, RED, 1.8) + arr(24, 92, 86, 92, RED, 1.8) +
    arr(214, 32, 276, 32, RED, 1.8) + arr(214, 62, 276, 62, RED, 1.8) + arr(214, 92, 276, 92, RED, 1.8) +
    txt(54, 20, "E⃗ ngoài", 11, RED) +
    `<rect x="98" y="22" width="104" height="80" rx="5" fill="${BLUE}" fill-opacity="0.1" stroke="${C}" stroke-width="2.4"/>` +
    `<rect x="110" y="34" width="80" height="56" rx="2" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.3" stroke-dasharray="3 2"/>` +
    txt(150, 66, "Hộp kim loại kín", 10.5, C),
    "Đặt hộp kim loại kín vào điện trường đều E hướng sang phải"
  );

  const D_TWO_SPHERES_WIRE = wrap(310, 116,
    `<circle cx="68" cy="58" r="22" fill="${RED}" fill-opacity="0.12" stroke="${RED}" stroke-width="2"/>` +
    txt(68, 62, "R₁, Q₁", 10.5, RED) +
    `<circle cx="232" cy="58" r="34" fill="${BLUE}" fill-opacity="0.12" stroke="${BLUE}" stroke-width="2"/>` +
    txt(232, 62, "R₂, Q₂", 10.5, BLUE) +
    `<path d="M 90,58 Q 144,32 198,58" fill="none" stroke="${C}" stroke-width="2"/>` +
    txt(146, 34, "Dây dẫn mảnh", 10.5, C) +
    txt(155, 108, "Hai quả cầu ở rất xa nhau, nối dây dẫn", 10.5, C, "middle", 500),
    "Hai quả cầu kim loại bán kính khác nhau nối bằng sợi dây dẫn mảnh"
  );

  const D_SPHERE_IN_SHELL = wrap(280, 128,
    `<circle cx="140" cy="64" r="50" fill="${BLUE}" fill-opacity="0.08" stroke="${BLUE}" stroke-width="2.4"/>` +
    `<circle cx="140" cy="64" r="20" fill="${RED}" fill-opacity="0.18" stroke="${RED}" stroke-width="2"/>` +
    txt(140, 68, "V₀", 11.5, RED) +
    ln(160, 64, 190, 64, 2.2, AMBER) + txt(175, 55, "Dây nối", 9.5, AMBER) +
    txt(218, 28, "Vỏ cầu rỗng", 10.5, BLUE) + txt(218, 42, "(trung hòa)", 10, BLUE),
    "Quả cầu kim loại điện thế V0 đặt trong vỏ cầu rỗng rồi nối dây"
  );

  const D_CAP_SERIES = wrap(290, 96,
    ln(26, 48, 102, 48, 1.8) + ln(114, 48, 176, 48, 1.8) + ln(188, 48, 264, 48, 1.8) +
    ln(102, 26, 102, 70, 2.6, BLUE) + ln(114, 26, 114, 70, 2.6, BLUE) +
    ln(176, 26, 176, 70, 2.6, RED) + ln(188, 26, 188, 70, 2.6, RED) +
    txt(108, 18, "C₁ (lớn hơn)", 10.5, BLUE) + txt(182, 18, "C₂", 10.5, RED) +
    txt(108, 86, "Q₁, U₁", 10.5) + txt(182, 86, "Q₂, U₂", 10.5),
    "Hai tụ điện C1 > C2 mắc nối tiếp"
  );

  const D_CAP_PARALLEL = wrap(290, 114,
    ln(34, 56, 86, 56, 1.8) + ln(86, 28, 86, 84, 1.8) + ln(204, 28, 204, 84, 1.8) + ln(204, 56, 256, 56, 1.8) +
    ln(86, 28, 138, 28, 1.8) + ln(150, 28, 204, 28, 1.8) +
    ln(138, 14, 138, 42, 2.6, BLUE) + ln(150, 14, 150, 42, 2.6, BLUE) + txt(144, 10, "C₁ > C₂", 10.5, BLUE) +
    ln(86, 84, 138, 84, 1.8) + ln(150, 84, 204, 84, 1.8) +
    ln(138, 70, 138, 98, 2.6, RED) + ln(150, 70, 150, 98, 2.6, RED) + txt(144, 110, "C₂", 10.5, RED),
    "Hai tụ điện C1 > C2 mắc song song"
  );

  // ==================== CHƯƠNG 3: ĐIỆN MÔI ====================
  const D_SPHERE_IN_LIQUID = wrap(270, 122,
    `<rect x="46" y="34" width="178" height="78" rx="6" fill="${BLUE}" fill-opacity="0.12" stroke="${BLUE}" stroke-width="1.8"/>` +
    `<path d="M 46,44 Q 90,38 135,44 T 224,44" fill="none" stroke="${BLUE}" stroke-width="1.5"/>` +
    `<circle cx="135" cy="74" r="24" fill="${RED}" fill-opacity="0.18" stroke="${RED}" stroke-width="2"/>` +
    txt(135, 78, "Q", 12, RED) + txt(194, 98, "Chất lỏng ε", 10.5, BLUE),
    "Quả cầu kim loại cô lập tích điện nhúng vào chất lỏng điện môi ε"
  );

  const D_DIELECTRIC_ROD = wrap(300, 108,
    arr(26, 24, 274, 24, RED, 1.4) + arr(26, 88, 274, 88, RED, 1.4) + txt(262, 16, "E⃗ đều", 11, RED) +
    `<rect x="78" y="38" width="144" height="36" rx="4" fill="${AMBER}" fill-opacity="0.2" stroke="${AMBER}" stroke-width="2"/>` +
    txt(150, 60, "Thanh điện môi", 11, AMBER),
    "Thanh điện môi đặt song song đường sức điện trường đều E"
  );

  // ==================== CHƯƠNG 4: TỪ TRƯỜNG ====================
  const D_STRAIGHT_WIRE_B = wrap(280, 124,
    arr(76, 108, 76, 16, BLUE, 2.6) + txt(60, 32, "I", 12.5, BLUE) +
    `<ellipse cx="76" cy="64" rx="52" ry="18" fill="none" stroke="${RED}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    ln(76, 64, 212, 64, 1.4, C, "4 3") +
    dot(212, 64, 3.8, C) + txt(212, 82, "M", 12) + txt(144, 54, "r (hoặc h)", 10.5),
    "Dòng điện thẳng dài vô hạn I gây từ trường tại điểm M cách khoảng r"
  );

  const D_GRAPH_H_R = wrap(260, 120,
    arr(40, 102, 40, 14, C, 1.6) + arr(40, 102, 230, 102, C, 1.6) +
    txt(28, 22, "H", 12) + txt(226, 94, "r", 12) +
    `<path d="M 54,22 Q 72,78 216,94" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` +
    txt(148, 52, "H = I / (2πr)", 11.5, BLUE),
    "Đồ thị cường độ từ trường H của dây dẫn thẳng dài theo khoảng cách r"
  );

  const D_AMPERE_LOOP = wrap(270, 118,
    `<ellipse cx="135" cy="62" rx="84" ry="38" fill="${BLUE}" fill-opacity="0.08" stroke="${BLUE}" stroke-width="2"/>` +
    arr(212, 46, 218, 60, BLUE, 1.8, 6) +
    dotB(108, 62, 8, RED) + txt(108, 82, "I₁", 11, RED) +
    crossB(164, 62, 8, PURPLE) + txt(164, 82, "I₂", 11, PURPLE) +
    txt(135, 18, "Đường cong kín (C)", 11, BLUE),
    "Định lý Ampere về lưu số từ trường dọc đường cong kín (C)"
  );

  const D_MAG_FLUX = wrap(270, 118,
    `<polygon points="74,84 176,84 206,42 104,42" fill="${BLUE}" fill-opacity="0.14" stroke="${BLUE}" stroke-width="2"/>` +
    txt(186, 76, "S", 12, BLUE) +
    arr(140, 64, 140, 14, C, 2) + txt(152, 22, "n⃗", 12) +
    arr(140, 64, 198, 22, RED, 2) + txt(208, 24, "B⃗", 12, RED) +
    txt(156, 42, "θ", 11.5, AMBER),
    "Từ thông gửi qua khung diện tích S, góc θ giữa pháp tuyến n và B"
  );

  const D_AMPERE_FORCE = wrap(280, 116,
    crossB(52, 26) + crossB(112, 26) + crossB(172, 26) + crossB(232, 26) +
    crossB(52, 86) + crossB(112, 86) + crossB(172, 86) + crossB(232, 86) +
    ln(44, 56, 212, 56, 3.4, RED) + arr(102, 56, 154, 56, RED, 3.4, 8) +
    txt(128, 44, "I, l", 11.5, RED) + txt(244, 58, "B⃗ (⊗)", 11, BLUE),
    "Đoạn dây dẫn mang dòng điện I đặt trong từ trường đều B"
  );

  const D_TWO_PARALLEL_I = wrap(290, 118,
    arr(82, 104, 82, 16, BLUE, 2.5) + txt(68, 32, "I₁", 12, BLUE) +
    arr(198, 104, 198, 16, RED, 2.5) + txt(214, 32, "I₂", 12, RED) +
    ln(82, 60, 198, 60, 1.3, C, "4 3") + txt(140, 52, "d", 11.5) +
    txt(140, 104, "Hai dòng song song chiều dài l", 10.5, C, "middle", 500),
    "Hai dây dẫn thẳng song song mang dòng điện I1, I2 cách nhau khoảng d"
  );

  const D_COIL_IN_B = wrap(280, 118,
    arr(26, 36, 254, 36, RED, 1.5) + arr(26, 62, 254, 62, RED, 1.5) + arr(26, 88, 254, 88, RED, 1.5) +
    txt(244, 26, "B⃗ đều", 11, RED) +
    `<rect x="100" y="24" width="80" height="72" rx="4" fill="${BLUE}" fill-opacity="0.1" stroke="${BLUE}" stroke-width="2.4"/>` +
    txt(140, 66, "N vòng, S, I", 10.5, BLUE),
    "Cuộn dây N vòng diện tích S mang dòng I đặt trong từ trường đều B"
  );

  const D_BAR_MAGNET = wrap(290, 118,
    `<rect x="86" y="46" width="59" height="28" fill="${RED}" fill-opacity="0.2" stroke="${RED}" stroke-width="1.8"/>` +
    `<rect x="145" y="46" width="59" height="28" fill="${BLUE}" fill-opacity="0.2" stroke="${BLUE}" stroke-width="1.8"/>` +
    txt(115, 64, "N", 13, RED) + txt(174, 64, "S", 13, BLUE) +
    `<path d="M 86,52 C 42,10 248,10 204,52" fill="none" stroke="${C}" stroke-width="1.5" stroke-dasharray="4 2"/>` +
    `<path d="M 86,68 C 42,110 248,110 204,68" fill="none" stroke="${C}" stroke-width="1.5" stroke-dasharray="4 2"/>` +
    arr(142, 22, 154, 22, C, 1.5, 5) + arr(142, 98, 154, 98, C, 1.5, 5),
    "Đường cảm ứng từ khép kín xung quanh nam châm thẳng N-S"
  );

  const D_LORENTZ_PERP = wrap(280, 118,
    crossB(52, 28) + crossB(112, 28) + crossB(172, 28) + crossB(232, 28) +
    crossB(52, 88) + crossB(112, 88) + crossB(172, 88) + crossB(232, 88) +
    txt(244, 58, "B⃗ (⊗)", 11, BLUE) +
    charge(78, 58, "+", "q", 10) +
    arr(89, 58, 152, 58, RED, 2.2) + txt(124, 48, "v⃗ ⊥ B⃗", 11.5, RED),
    "Hạt điện tích q bay với vận tốc v vuông góc với từ trường đều B"
  );

  const D_CROSSED_EBV = wrap(280, 126,
    arr(92, 92, 92, 16, RED, 2.2) + txt(106, 24, "E⃗ (Oz)", 11.5, RED, "start") +
    arr(92, 92, 224, 92, GREEN, 2.2) + txt(226, 84, "v⃗ (Oy)", 11.5, GREEN, "end") +
    arr(92, 92, 36, 120, BLUE, 2.2) + txt(24, 110, "B⃗ (Ox)", 11.5, BLUE, "start") +
    charge(144, 92, "+", "q > 0", 9),
    "Điện trường E theo Oz, từ trường B theo Ox, hạt q > 0 bay theo Oy"
  );

  const D_RING_CURRENT_B = wrap(290, 124,
    `<ellipse cx="86" cy="64" rx="18" ry="44" fill="${BLUE}" fill-opacity="0.1" stroke="${BLUE}" stroke-width="2.4"/>` +
    txt(58, 28, "I, R", 11.5, BLUE) +
    ln(86, 64, 248, 64, 1.4, C, "4 3") +
    dot(86, 64, 3, C) + txt(96, 78, "O", 11.5) +
    dot(208, 64, 3.8, RED) + txt(208, 82, "M", 12, RED) +
    txt(148, 54, "h", 11.5),
    "Vòng dây tròn bán kính R có dòng điện I và điểm M trên trục cách tâm h"
  );

  const D_TOROID = wrap(250, 122,
    `<circle cx="125" cy="62" r="46" fill="none" stroke="${C}" stroke-width="2"/>` +
    `<circle cx="125" cy="62" r="24" fill="none" stroke="${C}" stroke-width="2"/>` +
    `<circle cx="125" cy="62" r="35" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
    txt(125, 118, "Ống dây hình xuyến (Toroid)", 10.5, C, "middle", 600),
    "Ống dây hình xuyến (toroid) có dòng điện I chạy qua"
  );

  const D_SOLENOID = wrap(290, 112,
    `<rect x="52" y="30" width="186" height="52" rx="6" fill="${BLUE}" fill-opacity="0.08" stroke="${BLUE}" stroke-width="2"/>` +
    ln(74, 30, 74, 82, 1.6, BLUE) + ln(96, 30, 96, 82, 1.6, BLUE) + ln(118, 30, 118, 82, 1.6, BLUE) +
    ln(140, 30, 140, 82, 1.6, BLUE) + ln(162, 30, 162, 82, 1.6, BLUE) + ln(184, 30, 184, 82, 1.6, BLUE) + ln(206, 30, 206, 82, 1.6, BLUE) +
    arr(32, 56, 260, 56, RED, 2) + txt(252, 46, "H⃗, B⃗", 11, RED) +
    txt(145, 102, "Ống dây thẳng dài (Solenoid)", 10.5, C, "middle", 600),
    "Từ trường đều bên trong lòng ống dây thẳng dài (solenoid)"
  );

  const D_THREE_WIRES_84 = wrap(280, 122,
    dotB(72, 60, 10, RED) + txt(72, 38, "I₁ (giữ chặt)", 10.5, RED) +
    crossB(208, 60, 10, BLUE) + txt(208, 38, "I₂ (giữ chặt)", 10.5, BLUE) +
    dotB(140, 60, 10, GREEN) + txt(140, 88, "I₃ (tự do)", 11, GREEN) +
    txt(140, 112, "Minh họa 3 dây song song thẳng hàng (I₁ hút I₃, I₂ đẩy I₃)", 9.8, C, "middle", 500),
    "Ba dây dẫn thẳng song song I1, I2 (giữ chặt) và I3 (tự do)"
  );

  const D_THREE_WIRES_85 = wrap(280, 126,
    dotB(86, 94, 10, RED) + txt(66, 114, "I₁ (giữ chặt)", 10, RED) +
    dotB(194, 94, 10, RED) + txt(214, 114, "I₂ (giữ chặt)", 10, RED) +
    dotB(140, 34, 10, GREEN) + txt(140, 18, "I₃ (tự do)", 11, GREEN) +
    ln(86, 94, 140, 34, 1.2, C, "3 3") + ln(194, 94, 140, 34, 1.2, C, "3 3"),
    "Ba dây dẫn song song tạo thành tam giác, I1 và I2 giữ chặt, I3 tự do"
  );

  // ==================== CHƯƠNG 5: CẢM ỨNG ĐIỆN TỪ ====================
  const D_LENZ_MAGNET = wrap(290, 116,
    // Magnet approaching coil
    `<rect x="34" y="42" width="38" height="28" fill="${BLUE}" fill-opacity="0.2" stroke="${BLUE}" stroke-width="1.8"/>` +
    `<rect x="72" y="42" width="38" height="28" fill="${RED}" fill-opacity="0.2" stroke="${RED}" stroke-width="1.8"/>` +
    txt(53, 60, "S", 12, BLUE) + txt(91, 60, "N", 12, RED) +
    arr(116, 56, 152, 56, AMBER, 2.2) + txt(134, 44, "v⃗", 11.5, AMBER) +
    // Coil
    `<ellipse cx="196" cy="56" rx="16" ry="38" fill="none" stroke="${C}" stroke-width="2.2"/>` +
    `<ellipse cx="212" cy="56" rx="16" ry="38" fill="none" stroke="${C}" stroke-width="2.2"/>` +
    `<ellipse cx="228" cy="56" rx="16" ry="38" fill="none" stroke="${C}" stroke-width="2.2"/>` +
    txt(212, 108, "Cuộn dây kín (Φₘ biến thiên)", 10.5, C, "middle", 600),
    "Nam châm chuyển động lại gần cuộn dây tạo biến thiên từ thông"
  );

  const D_MOVING_ROD = wrap(280, 116,
    crossB(52, 28) + crossB(108, 28) + crossB(164, 28) + crossB(220, 28) +
    crossB(52, 86) + crossB(108, 86) + crossB(164, 86) + crossB(220, 86) +
    ln(124, 18, 124, 96, 4, RED) + txt(112, 60, "l", 12.5, RED) +
    arr(128, 56, 186, 56, GREEN, 2.2) + txt(160, 46, "v⃗", 12, GREEN) +
    txt(244, 58, "B⃗ (⊗)", 11, BLUE),
    "Thanh dẫn dài l chuyển động vận tốc v vuông góc từ trường đều B"
  );

  const D_LOOP_IN_B = wrap(270, 116,
    crossB(48, 28) + crossB(108, 28) + crossB(168, 28) + crossB(222, 28) +
    crossB(48, 88) + crossB(108, 88) + crossB(168, 88) + crossB(222, 88) +
    `<circle cx="135" cy="58" r="32" fill="${AMBER}" fill-opacity="0.12" stroke="${AMBER}" stroke-width="2.4"/>` +
    txt(135, 62, "Vòng dây S", 10.5, AMBER) +
    txt(238, 58, "B⃗ (⊗)", 11, BLUE),
    "Vòng dây kín đặt vuông góc với các đường sức từ trường đều B"
  );

  // ==================== CHƯƠNG 6: VẬT LIỆU TỪ ====================
  const D_SOLENOID_CORE_MU = wrap(300, 120,
    `<rect x="52" y="26" width="196" height="52" rx="6" fill="${AMBER}" fill-opacity="0.2" stroke="${BLUE}" stroke-width="2.2"/>` +
    ln(76, 26, 76, 78, 1.5, BLUE) + ln(104, 26, 104, 78, 1.5, BLUE) + ln(132, 26, 132, 78, 1.5, BLUE) +
    ln(160, 26, 160, 78, 1.5, BLUE) + ln(188, 26, 188, 78, 1.5, BLUE) + ln(216, 26, 216, 78, 1.5, BLUE) +
    txt(150, 56, "Lõi sắt từ (độ từ thẩm μ)", 11, AMBER) +
    ln(52, 78, 52, 102, 1.6) + ln(248, 78, 248, 102, 1.6) + ln(52, 102, 248, 102, 1.6) +
    `<rect x="112" y="92" width="76" height="20" rx="4" fill="var(--surface, #fff)" stroke="${RED}" stroke-width="1.6"/>` +
    txt(150, 106, "U = const", 10.5, RED),
    "Ống dây nối hiệu điện thế không đổi U = const, đổ đầy lõi sắt từ độ từ thẩm μ"
  );

  const D_MAG_MATERIALS = wrap(290, 106,
    arr(22, 32, 268, 32, BLUE, 1.5) + arr(22, 76, 268, 76, BLUE, 1.5) + txt(252, 22, "B⃗₀ ngoài", 11, BLUE) +
    `<rect x="78" y="38" width="134" height="32" rx="6" fill="${AMBER}" fill-opacity="0.18" stroke="${AMBER}" stroke-width="2"/>` +
    txt(145, 58, "Mẫu vật liệu từ (μ)", 11, AMBER),
    "Mẫu vật liệu từ đặt trong từ trường ngoài B0"
  );

  // Map question IDs (1..110) -> illustrative SVG object
  // (Q45, Q46, Q47 already have mandatory exam diagrams directly inside questions.js)
  window.QUIZ_ILLUSTRATIONS = {
    1: D_COULOMB,
    3: D_RING_Q_NEG,
    4: D_CHARGE_IN_E,
    5: D_POINT_Q_M,
    6: D_UNIFORM_E_XYZ,
    7: D_SUPERPOSITION,
    8: D_POINT_Q_M,
    9: D_INF_PLANE,
    10: D_RING_CENTER,
    11: D_INF_WIRE,
    12: D_FLUX_SURFACE,
    13: D_FIELD_LINE,
    14: D_WORK_MN,
    15: D_GAUSS_CLOSED,
    16: D_TWO_SPHERES_TOUCH,
    17: D_SURFACE_OXY,
    18: D_CHARGED_DISK,
    19: D_FIELD_LINE,
    20: D_TWO_PLANES_2A,
    22: D_METAL_SPHERE,
    24: D_CAP_PULL_APART,
    25: D_CAP_BATTERY_CLOSER,
    26: D_CAP_DIELECTRIC_INSERT,
    27: D_CAP_DIELECTRIC_INSERT,
    29: D_METAL_BOX_E,
    31: D_TWO_SPHERES_WIRE,
    32: D_TWO_SPHERES_WIRE,
    36: D_SPHERE_IN_SHELL,
    37: D_TWO_SPHERES_WIRE,
    39: D_CAP_SERIES,
    40: D_CAP_PARALLEL,
    42: D_SPHERE_IN_LIQUID,
    44: D_DIELECTRIC_ROD,
    48: D_STRAIGHT_WIRE_B,
    49: D_STRAIGHT_WIRE_B,
    50: D_AMPERE_LOOP,
    51: D_AMPERE_LOOP,
    52: D_MAG_FLUX,
    55: D_GAUSS_CLOSED,
    57: D_GAUSS_CLOSED,
    58: D_MAG_FLUX,
    59: D_AMPERE_FORCE,
    60: D_AMPERE_FORCE,
    61: D_TWO_PARALLEL_I,
    62: D_TWO_PARALLEL_I,
    63: D_COIL_IN_B,
    65: D_STRAIGHT_WIRE_B,
    66: D_AMPERE_FORCE,
    67: D_AMPERE_FORCE,
    68: D_MAG_FLUX,
    69: D_BAR_MAGNET,
    70: D_GAUSS_CLOSED,
    71: D_LORENTZ_PERP,
    73: D_LORENTZ_PERP,
    74: D_CROSSED_EBV,
    75: D_LORENTZ_PERP,
    76: D_RING_CURRENT_B,
    77: D_LORENTZ_PERP,
    80: D_STRAIGHT_WIRE_B,
    81: D_RING_CURRENT_B,
    82: D_TOROID,
    83: D_SOLENOID,
    84: D_THREE_WIRES_84,
    85: D_THREE_WIRES_85,
    86: D_LENZ_MAGNET,
    87: D_LENZ_MAGNET,
    89: D_MOVING_ROD,
    90: D_MOVING_ROD,
    93: D_SOLENOID,
    94: D_SOLENOID,
    99: D_MAG_FLUX,
    101: D_LOOP_IN_B,
    103: D_LENZ_MAGNET,
    104: D_LOOP_IN_B,
    106: D_LENZ_MAGNET,
    107: D_MAG_MATERIALS,
    108: D_MAG_MATERIALS,
    109: D_MAG_MATERIALS,
    110: D_SOLENOID_CORE_MU
  };
})();
