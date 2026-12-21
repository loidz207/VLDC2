// Bộ 3 đề thi thử Vật lí Đại cương 2 (PH1120) — theo đúng form đề thật Viện Vật lý Kỹ thuật ĐHBK Hà Nội
// Hằng số chuẩn theo đầu đề thi HUST: π = 3.14; g = 9.81 m/s²; ε₀ = 8.86·10⁻¹² C²/(N·m²); μ₀ = 4π·10⁻⁷ H/m; e = 1.60·10⁻¹⁹ C

const SVG_D1_DIPOLE = `
<svg viewBox="0 0 320 96" class="question-svg" style="max-width:320px" aria-label="Lưỡng cực điện trên trục">
  <line x1="20" y1="48" x2="300" y2="48" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.5"/>
  <circle cx="52" cy="48" r="5" fill="#dc2626"/>
  <text x="52" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">P</text>
  <circle cx="195" cy="48" r="10" fill="#dc2626"/>
  <text x="195" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">+</text>
  <text x="195" y="74" text-anchor="middle" font-size="12" fill="currentColor">+q</text>
  <circle cx="265" cy="48" r="10" fill="#2563eb"/>
  <text x="265" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">−</text>
  <text x="265" y="74" text-anchor="middle" font-size="12" fill="currentColor">−q</text>
  <line x1="230" y1="40" x2="230" y2="56" stroke="currentColor" stroke-width="1.2"/>
  <line x1="195" y1="18" x2="265" y2="18" stroke="currentColor" stroke-width="1.2"/>
  <text x="230" y="13" text-anchor="middle" font-size="12" fill="currentColor">2a</text>
  <line x1="52" y1="84" x2="230" y2="84" stroke="currentColor" stroke-width="1.2"/>
  <text x="141" y="95" text-anchor="middle" font-size="12" fill="currentColor">r</text>
</svg>`;

const SVG_D1_TWO_CHARGES = `
<svg viewBox="0 0 300 90" class="question-svg" style="max-width:300px" aria-label="Hai điện tích q1 và q2 trên trục Ox">
  <line x1="20" y1="52" x2="280" y2="52" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="280,52 272,48 272,56" fill="currentColor"/>
  <text x="285" y="56" font-size="12" font-style="italic" fill="currentColor">x</text>
  <circle cx="80" cy="52" r="10" fill="#dc2626"/>
  <text x="80" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">+</text>
  <text x="80" y="32" text-anchor="middle" font-size="12" fill="currentColor">q₁ = +9q</text>
  <text x="80" y="76" text-anchor="middle" font-size="11" fill="currentColor">x = 0</text>
  <circle cx="190" cy="52" r="9" fill="#2563eb"/>
  <text x="190" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">−</text>
  <text x="190" y="32" text-anchor="middle" font-size="12" fill="currentColor">q₂ = −q</text>
  <text x="190" y="76" text-anchor="middle" font-size="11" fill="currentColor">x = L</text>
</svg>`;

const SVG_D1_CYL_WIRE = `
<svg viewBox="0 0 220 130" class="question-svg" style="max-width:220px" aria-label="Dây dẫn đặc hình trụ bán kính R">
  <rect x="65" y="34" width="90" height="72" fill="#f59e0b" fill-opacity="0.18" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="110" cy="34" rx="45" ry="12" fill="#f59e0b" fill-opacity="0.32" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="110" cy="106" rx="45" ry="12" fill="#f59e0b" fill-opacity="0.22" stroke="#b45309" stroke-width="1.5"/>
  <line x1="110" y1="34" x2="110" y2="10" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="110,4 105,14 115,14" fill="#dc2626"/>
  <text x="122" y="16" font-size="13" font-weight="700" fill="#dc2626">I</text>
  <line x1="110" y1="34" x2="155" y2="34" stroke="currentColor" stroke-width="1.4"/>
  <text x="133" y="48" font-size="12" font-style="italic" fill="currentColor">R</text>
  <circle cx="130" cy="38" r="2.2" fill="currentColor"/>
  <text x="126" y="30" font-size="11" fill="currentColor">M</text>
</svg>`;

const SVG_D1_LEVER = `
<svg viewBox="0 0 320 136" class="question-svg" style="max-width:320px" aria-label="Thanh không khối lượng cân bằng trên trụ đỡ">
  <line x1="36" y1="48" x2="284" y2="48" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
  <polygon points="160,50 148,74 172,74" fill="currentColor" opacity="0.7"/>
  <line x1="120" y1="74" x2="200" y2="74" stroke="currentColor" stroke-width="2"/>
  <!-- Left charges -->
  <circle cx="48" cy="48" r="8" fill="#dc2626"/>
  <text x="48" y="33" text-anchor="middle" font-size="11" fill="currentColor">+q</text>
  <circle cx="48" cy="96" r="8" fill="#dc2626"/>
  <text x="48" y="118" text-anchor="middle" font-size="11" fill="currentColor">+Q</text>
  <line x1="24" y1="48" x2="24" y2="96" stroke="currentColor" stroke-width="1"/>
  <text x="15" y="76" font-size="11" font-style="italic" fill="currentColor">h</text>
  <!-- Right charges -->
  <circle cx="272" cy="48" r="8" fill="#dc2626"/>
  <text x="272" y="33" text-anchor="middle" font-size="11" fill="currentColor">+3q</text>
  <circle cx="272" cy="96" r="8" fill="#dc2626"/>
  <text x="272" y="118" text-anchor="middle" font-size="11" fill="currentColor">+Q</text>
  <!-- Hanging weight W -->
  <line x1="215" y1="48" x2="215" y2="82" stroke="currentColor" stroke-width="1.5"/>
  <rect x="200" y="82" width="30" height="24" rx="3" fill="#f59e0b" fill-opacity="0.3" stroke="#b45309" stroke-width="1.5"/>
  <text x="215" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">W</text>
  <!-- Dimension L and x -->
  <line x1="48" y1="16" x2="272" y2="16" stroke="currentColor" stroke-width="1"/>
  <text x="160" y="12" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">L</text>
  <line x1="48" y1="62" x2="215" y2="62" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="131" y="72" text-anchor="middle" font-size="11" font-style="italic" fill="#2563eb">x</text>
</svg>`;

const SVG_D1_ARC_90 = `
<svg viewBox="0 0 180 130" class="question-svg" style="max-width:190px" aria-label="Cung tròn tích điện đều 90 độ">
  <circle cx="120" cy="96" r="3" fill="currentColor"/>
  <text x="130" y="102" font-size="13" font-weight="700" fill="currentColor">P</text>
  <line x1="120" y1="96" x2="50" y2="96" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="120" y1="96" x2="120" y2="26" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 50 96 A 70 70 0 0 1 120 26" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
  <text x="80" y="84" font-size="12" fill="currentColor">90°</text>
  <text x="82" y="112" font-size="12" font-style="italic" fill="currentColor">R</text>
  <text x="58" y="42" font-size="12" fill="#dc2626" font-weight="600">λ</text>
</svg>`;

const SVG_D1_WIRE_ARC = `
<svg viewBox="0 0 210 130" class="question-svg" style="max-width:210px" aria-label="Dây dẫn gồm cung tròn pi/3 và 2 nhánh thẳng kéo dài qua tâm C">
  <circle cx="110" cy="104" r="3" fill="currentColor"/>
  <text x="118" y="112" font-size="13" font-weight="700" fill="currentColor">C</text>
  <line x1="110" y1="104" x2="72" y2="38" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
  <line x1="110" y1="104" x2="148" y2="38" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
  <!-- Straight radial segments -->
  <line x1="56" y1="12" x2="72" y2="38" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
  <line x1="148" y1="38" x2="164" y2="12" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
  <!-- Arc 60 deg -->
  <path d="M 72 38 A 76 76 0 0 1 148 38" fill="none" stroke="#b45309" stroke-width="3.5"/>
  <text x="110" y="76" text-anchor="middle" font-size="12" fill="currentColor">π/3</text>
  <text x="78" y="78" font-size="12" font-style="italic" fill="currentColor">R</text>
  <text x="46" y="22" font-size="12" font-weight="700" fill="#dc2626">I ↓</text>
  <text x="167" y="22" font-size="12" font-weight="700" fill="#dc2626">I ↑</text>
</svg>`;

const SVG_D2_EQUIPOT = `
<svg viewBox="0 0 260 220" class="question-svg" style="max-width:260px" aria-label="Đồ thị các đường đẳng thế trên lưới ô vuông 1 cm">
  <defs>
    <pattern id="eqgrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.28"/>
    </pattern>
  </defs>
  <rect x="20" y="16" width="224" height="192" fill="url(#eqgrid)" stroke="currentColor" stroke-width="1" opacity="0.85"/>
  <!-- Concentric curved equipotentials centered near top-center (tighter at A, wider at B) -->
  <path d="M 36 16 Q 132 76 228 16" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <path d="M 28 16 Q 132 108 236 16" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <path d="M 20 38 Q 132 146 244 38" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <path d="M 20 88 Q 132 192 244 88" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <path d="M 20 148 Q 132 216 244 148" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <!-- Voltage labels -->
  <text x="26" y="34" font-size="11" font-weight="700" fill="#2563eb">10V</text>
  <text x="26" y="54" font-size="11" font-weight="700" fill="#2563eb">8V</text>
  <text x="26" y="84" font-size="11" font-weight="700" fill="#2563eb">6V</text>
  <text x="26" y="128" font-size="11" font-weight="700" fill="#2563eb">4V</text>
  <text x="26" y="176" font-size="11" font-weight="700" fill="#2563eb">2V</text>
  <!-- Point A on 8V line (tighter spacing) -->
  <circle cx="132" cy="62" r="4.5" fill="#dc2626"/>
  <text x="142" y="60" font-size="13" font-weight="800" fill="#dc2626">A</text>
  <!-- Point B on 2V line (wider spacing) -->
  <circle cx="132" cy="182" r="4.5" fill="#dc2626"/>
  <text x="142" y="186" font-size="13" font-weight="800" fill="#dc2626">B</text>
</svg>`;

const SVG_D2_TWO_WIRES = `
<svg viewBox="0 0 240 130" class="question-svg" style="max-width:240px" aria-label="Hai dây dẫn song song và điểm P lập thành tam giác vuông cân">
  <polygon points="50,100 190,100 120,30" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="120" cy="30" r="4" fill="#dc2626"/>
  <text x="120" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">P (90°)</text>
  <circle cx="50" cy="100" r="10" fill="var(--surface)" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="50" cy="100" r="2.6" fill="currentColor"/>
  <text x="30" y="104" font-size="12" fill="currentColor">I₁</text>
  <circle cx="190" cy="100" r="10" fill="var(--surface)" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="190" cy="100" r="2.6" fill="currentColor"/>
  <text x="206" y="104" font-size="12" fill="currentColor">I₂</text>
  <text x="120" y="118" text-anchor="middle" font-size="12" fill="currentColor">d = 6,0 cm</text>
  <text x="74" y="60" font-size="11" font-style="italic" fill="currentColor">r</text>
  <text x="160" y="60" font-size="11" font-style="italic" fill="currentColor">r</text>
</svg>`;

const SVG_D2_VORTEX = `
<svg viewBox="0 0 200 175" class="question-svg" style="max-width:200px" aria-label="Từ trường đều tăng dần trong vùng tròn bán kính R">
  <circle cx="100" cy="88" r="70" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.8"/>
  <text x="64" y="54" font-size="13" fill="#0d9488">×  ×  ×</text>
  <text x="48" y="88" font-size="13" fill="#0d9488">×  ×  ×  ×</text>
  <text x="64" y="124" font-size="13" fill="#0d9488">×  ×  ×</text>
  <circle cx="100" cy="88" r="2.5" fill="currentColor"/>
  <text x="90" y="100" font-size="12" fill="currentColor">C</text>
  <line x1="100" y1="88" x2="100" y2="38" stroke="currentColor" stroke-width="1.3"/>
  <text x="106" y="64" font-size="11" font-style="italic" fill="currentColor">r</text>
  <circle cx="100" cy="38" r="3.5" fill="#dc2626"/>
  <text x="107" y="37" font-size="12" font-weight="700" fill="#dc2626">a</text>
  <circle cx="144" cy="88" r="3.5" fill="#dc2626"/>
  <text x="150" y="92" font-size="12" font-weight="700" fill="#dc2626">b</text>
  <line x1="100" y1="38" x2="144" y2="88" stroke="#dc2626" stroke-width="1.6"/>
  <text x="154" y="148" font-size="12" font-style="italic" fill="currentColor">R</text>
</svg>`;

window.MOCK_EXAMS = [
  // =====================================================================
  // ĐỀ 1 — FORM GIỮA KỲ 2025.1 (15 câu TN • 30 phút)
  // =====================================================================
  {
    id: "de1-gk",
    title: "Đề 1 — Giữa kỳ PH1120 (Form 2025.1)",
    shortTitle: "Đề 1 • Giữa kỳ",
    badge: "15 câu TN • 30 phút",
    durationMinutes: 30,
    sourceNote: "Mô phỏng sát đề mẫu giữa kỳ PH1120_2025.1_MidDemo (Khoa Vật lý Kỹ thuật ĐHBK Hà Nội). Bao phủ Ch.1–4, thiên về biến đổi công thức và tính toán nhanh.",
    mcqs: [
      {
        id: 1,
        question: "Cường độ điện trường gây bởi một điện tích điểm $q$ tại điểm cách nó khoảng $r$ trong môi trường $\\varepsilon$ là $E$. Khoảng cách $r$ là:",
        options: [
          "$r = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon E}$",
          "$r = \\sqrt{\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon E}}$",
          "$r = \\sqrt{\\dfrac{4\\pi\\varepsilon_0\\varepsilon E}{|q|}}$",
          "$r = \\dfrac{\\varepsilon E}{4\\pi\\varepsilon_0 |q|}$"
        ],
        answer: 1,
        solution: "Từ $E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2} \\implies r^2 = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon E} \\implies r = \\sqrt{\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon E}}$."
      },
      {
        id: 2,
        question: "Một mặt cầu kim loại bán kính $R = 12{,}0\\text{ cm}$, tích điện đều điện tích $18{,}0\\ \\mu\\text{C}$ trong không khí. Cường độ điện trường tại điểm cách tâm mặt cầu khoảng $r = 18{,}0\\text{ cm}$ là:",
        options: [
          "$4{,}99\\cdot 10^{6}\\text{ V/m}$",
          "$4{,}99\\cdot 10^{10}\\text{ V/m}$",
          "$1{,}12\\cdot 10^{7}\\text{ V/m}$",
          "$2{,}49\\cdot 10^{6}\\text{ V/m}$"
        ],
        answer: 0,
        solution: "Vì $r = 18\\text{ cm} > R = 12\\text{ cm}$, dùng định lý O–G: $E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{18\\cdot 10^{-6}}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}18^2} \\approx 4{,}99\\cdot 10^{6}\\text{ V/m}$."
      },
      {
        id: 3,
        question: "Cường độ điện trường trong khoảng giữa hai tấm phẳng lớn đặt trong không khí (xem là rộng vô hạn) tích điện đều $+\\sigma = 3{,}544\\cdot 10^{-8}\\text{ C/m}^2$ và $-\\sigma = -3{,}544\\cdot 10^{-8}\\text{ C/m}^2$ có độ lớn là:",
        options: [
          "$2{,}00\\cdot 10^{3}\\text{ V/m}$",
          "$4{,}00\\cdot 10^{3}\\text{ V/m}$",
          "$4{,}00\\cdot 10^{2}\\text{ V/m}$",
          "$8{,}00\\cdot 10^{3}\\text{ V/m}$"
        ],
        answer: 1,
        solution: "Giữa hai mặt phẳng vô hạn tích điện trái dấu, hai điện trường cùng chiều nên $E = 2\\cdot\\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{3{,}544\\cdot 10^{-8}}{8{,}86\\cdot 10^{-12}} = 4{,}00\\cdot 10^{3}\\text{ V/m}$."
      },
      {
        id: 4,
        question: "Tại điểm $P$ nằm trên trục của lưỡng cực điện (gồm $+q, -q$ cách nhau $2a$) và cách tâm lưỡng cực một khoảng $r \\gg a$, cường độ điện trường có độ lớn là $E$. Điện tích của lưỡng cực là:",
        diagram: SVG_D1_DIPOLE,
        options: [
          "$|q| = \\dfrac{\\pi\\varepsilon_0\\varepsilon r^3 E}{a}$",
          "$|q| = \\dfrac{2\\pi\\varepsilon_0\\varepsilon r^3 E}{a}$",
          "$|q| = \\dfrac{\\pi\\varepsilon_0\\varepsilon r^3 E}{2a}$",
          "$|q| = \\dfrac{\\pi\\varepsilon_0\\varepsilon r^3 a}{E}$"
        ],
        answer: 0,
        solution: "Trên trục lưỡng cực ($r \\gg a$): $E = \\dfrac{p_e}{2\\pi\\varepsilon_0\\varepsilon r^3} = \\dfrac{2a|q|}{2\\pi\\varepsilon_0\\varepsilon r^3} = \\dfrac{a|q|}{\\pi\\varepsilon_0\\varepsilon r^3} \\implies |q| = \\dfrac{\\pi\\varepsilon_0\\varepsilon r^3 E}{a}$."
      },
      {
        id: 5,
        question: "Các điện tích chuyển động trong lõi nóng chảy của một hành tinh tạo thành dòng điện tròn bán kính $4000\\text{ km}$ với cường độ $I = 1{,}50\\cdot 10^{9}\\text{ A}$. Mômen từ của dòng điện này là:",
        options: [
          "$7{,}54\\cdot 10^{22}\\text{ J/T}$",
          "$3{,}77\\cdot 10^{22}\\text{ J/T}$",
          "$1{,}88\\cdot 10^{22}\\text{ J/T}$",
          "$7{,}54\\cdot 10^{16}\\text{ J/T}$"
        ],
        answer: 0,
        solution: "$P_m = I S = I\\pi R^2 = 1{,}50\\cdot 10^{9} \\cdot 3{,}14 \\cdot (4\\cdot 10^{6})^2 \\approx 7{,}54\\cdot 10^{22}\\text{ J/T}$."
      },
      {
        id: 6,
        question: "Một hạt bụi khối lượng $m = 3{,}20\\cdot 10^{-6}\\text{ kg}$ mang điện tích $q$ nằm cân bằng trong điện trường đều $E = 1{,}60\\cdot 10^{4}\\text{ V/m}$ hướng thẳng đứng từ trên xuống. Độ lớn điện tích của hạt bụi là:",
        options: [
          "$1{,}96\\text{ nC}$",
          "$19{,}6\\text{ nC}$",
          "$0{,}51\\text{ nC}$",
          "$5{,}10\\text{ nC}$"
        ],
        answer: 0,
        solution: "Cân bằng lực: $|q|E = mg \\implies |q| = \\dfrac{mg}{E} = \\dfrac{3{,}20\\cdot 10^{-6}\\cdot 9{,}81}{1{,}60\\cdot 10^{4}} = 1{,}96\\cdot 10^{-9}\\text{ C} = 1{,}96\\text{ nC}$ (và $q < 0$ để lực điện hướng lên)."
      },
      {
        id: 7,
        question: "Hai điện tích điểm cố định $q_1 = +9q$ ở gốc $x = 0$ và $q_2 = -q$ ở $x = L$. Một proton đặt trên trục $Ox$ sẽ nằm cân bằng tại toạ độ:",
        diagram: SVG_D1_TWO_CHARGES,
        options: [
          "$x = 1{,}5L$",
          "$x = 2L$",
          "$x = -1{,}5L$",
          "$x = 0{,}75L$"
        ],
        answer: 0,
        solution: "Hai điện tích trái dấu nên điểm cân bằng nằm ngoài, gần $|q_2|$ hơn ($x > L$). Ta có: $\\dfrac{9q}{x^2} = \\dfrac{q}{(x-L)^2} \\implies \\dfrac{3}{x} = \\dfrac{1}{x-L} \\implies 2x = 3L \\implies x = 1{,}5L$."
      },
      {
        id: 8,
        question: "Một dòng điện $I$ chạy qua dây dẫn đặc hình trụ dài vô hạn bán kính $R$, phân bố đều trên tiết diện. Cường độ từ trường tại điểm $M$ cách trục dây khoảng $r$ ($0 < r < R$) là:",
        diagram: SVG_D1_CYL_WIRE,
        options: [
          "$H = \\dfrac{Ir}{\\pi R^2}$",
          "$H = \\dfrac{Ir}{2\\pi R^2}$",
          "$H = \\dfrac{I}{2\\pi r}$",
          "$H = \\dfrac{Ir}{2\\pi R}$"
        ],
        answer: 1,
        solution: "Áp dụng định lý Ampere cho đường tròn bán kính $r < R$: $H\\cdot 2\\pi r = I\\cdot\\dfrac{\\pi r^2}{\\pi R^2} \\implies H = \\dfrac{Ir}{2\\pi R^2}$."
      },
      {
        id: 9,
        question: "Hai quả cầu dẫn điện $A, B$ giống hệt nhau đặt cách nhau một khoảng $a$ trong không khí. Ban đầu $A$ mang điện $+Q$, $B$ trung hoà. Nối hai quả cầu bằng dây dẫn mảnh rồi bỏ dây ra. Lực tương tác giữa chúng lúc sau là:",
        options: [
          "$F = \\dfrac{Q^2}{8\\pi\\varepsilon_0 a^2}$",
          "$F = \\dfrac{Q^2}{16\\pi\\varepsilon_0 a^2}$",
          "$F = \\dfrac{Q^2}{4\\pi\\varepsilon_0 a^2}$",
          "$F = \\dfrac{Q^2}{16\\pi\\varepsilon_0 a}$"
        ],
        answer: 1,
        solution: "Hai quả cầu giống hệt nên sau khi nối dây mỗi quả mang điện $q' = Q/2$. Lực đẩy Coulomb: $F = \\dfrac{(Q/2)^2}{4\\pi\\varepsilon_0 a^2} = \\dfrac{Q^2}{16\\pi\\varepsilon_0 a^2}$."
      },
      {
        id: 10,
        question: "Một quả cầu bán kính $R = 4{,}0\\text{ cm}$ tích điện $q = 22{,}6\\text{ nC}$ phân bố đều theo thể tích, hằng số điện môi $\\varepsilon = 2{,}5$. Hiệu điện thế giữa hai điểm cách tâm lần lượt $r_1 = 2{,}0\\text{ cm}$ và $r_2 = 4{,}0\\text{ cm}$ là:",
        options: [
          "$762\\text{ V}$",
          "$1523\\text{ V}$",
          "$381\\text{ V}$",
          "$1015\\text{ V}$"
        ],
        answer: 0,
        solution: "Bên trong quả cầu: $E(r) = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$. Do đó $U = \\displaystyle\\int_{r_1}^{r_2} E(r)\\,dr = \\dfrac{q(r_2^2 - r_1^2)}{8\\pi\\varepsilon_0\\varepsilon R^3} = \\dfrac{22{,}6\\cdot 10^{-9}(0{,}04^2 - 0{,}02^2)}{8\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2{,}5\\cdot 0{,}04^3} \\approx 762\\text{ V}$."
      },
      {
        id: 11,
        question: "Một quả cầu bán kính $R = 2{,}00\\text{ cm}$ tích điện đều theo thể tích với mật độ $\\rho = 2{,}00\\cdot 10^{-8}\\text{ C/cm}^3$, hằng số điện môi $\\varepsilon = 2{,}00$. Năng lượng điện trường BÊN TRONG quả cầu là:",
        options: [
          "$1{,}01\\cdot 10^{-14}\\text{ J}$",
          "$10{,}1\\text{ mJ}$",
          "$20{,}2\\text{ mJ}$",
          "$5{,}04\\text{ mJ}$"
        ],
        answer: 1,
        solution: "Đổi $\\rho = 2{,}00\\cdot 10^{-2}\\text{ C/m}^3$. Bên trong: $E = \\dfrac{\\rho r}{3\\varepsilon_0\\varepsilon}$. Do đó $W_{\\text{trong}} = \\displaystyle\\int_0^R \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 \\cdot 4\\pi r^2\\,dr = \\frac{2\\pi\\rho^2 R^5}{45\\varepsilon_0\\varepsilon} \\approx 1{,}01\\cdot 10^{-2}\\text{ J} = 10{,}1\\text{ mJ}$. *(Bẫy: quên đổi $\\text{cm}^3 \\to \\text{m}^3$ sẽ ra $10^{-14}\\text{ J}$!)*"
      },
      {
        id: 12,
        question: "Một thanh nhẹ không dẫn điện dài $L$ có thể quay quanh trục đi qua trung điểm. Hai đầu trái và phải gắn $+q$ và $+3q$. Ngay dưới mỗi đầu cách khoảng $h$ đặt cố định $+Q$. Để thanh nằm ngang cân bằng cần treo vật nặng trọng lượng $W$ tại vị trí cách đầu bên trái một khoảng $x$ bằng:",
        diagram: SVG_D1_LEVER,
        options: [
          "$x = \\dfrac{qQL}{4\\pi\\varepsilon_0\\varepsilon h^2 W} + \\dfrac{L}{2}$",
          "$x = \\dfrac{3qQL}{4\\pi\\varepsilon_0\\varepsilon h^2 W} + \\dfrac{L}{2}$",
          "$x = \\dfrac{qQL}{8\\pi\\varepsilon_0\\varepsilon h^2 W} + \\dfrac{L}{2}$",
          "$x = \\dfrac{qQL}{4\\pi\\varepsilon_0\\varepsilon h^2 W} - \\dfrac{L}{2}$"
        ],
        answer: 0,
        solution: "Lực đẩy lên ở đầu phải lớn hơn đầu trái: $F_R - F_L = \\dfrac{2qQ}{4\\pi\\varepsilon_0\\varepsilon h^2}$. Cân bằng mômen quanh trục $L/2$: $W(x - L/2) = (F_R - F_L)\\dfrac{L}{2} \\implies x = \\dfrac{qQL}{4\\pi\\varepsilon_0\\varepsilon h^2 W} + \\dfrac{L}{2}$."
      },
      {
        id: 13,
        question: "Một thanh nhựa mảnh tích điện đều với mật độ dài $\\lambda = 6{,}28\\cdot 10^{-9}\\text{ C/m}$ được uốn thành cung tròn bán kính $R$ góc ở tâm $90^\\circ$ trong không khí. Điện thế tại tâm $P$ của cung tròn là:",
        diagram: SVG_D1_ARC_90,
        options: [
          "$88{,}6\\text{ V}$",
          "$177{,}2\\text{ V}$",
          "$44{,}3\\text{ V}$",
          "$118{,}1\\text{ V}$"
        ],
        answer: 0,
        solution: "Mọi phần tử trên cung đều cách tâm $P$ một đoạn $R$, nên $V = \\dfrac{Q}{4\\pi\\varepsilon_0 R} = \\dfrac{\\lambda R\\alpha}{4\\pi\\varepsilon_0 R} = \\dfrac{\\lambda\\alpha}{4\\pi\\varepsilon_0} = \\dfrac{6{,}28\\cdot 10^{-9}\\cdot (\\pi/2)}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}} \\approx 88{,}6\\text{ V}$."
      },
      {
        id: 14,
        question: "Một thanh nhựa dài $L = 4{,}00\\text{ cm}$ mang điện tích $Q = 8{,}86\\text{ nC}$ phân bố đều trong không khí. Điểm $P$ nằm trên đường thẳng chứa thanh, cách đầu gần hơn một khoảng $d = 2{,}00\\text{ cm}$. Điện thế tại $P$ là:",
        options: [
          "$2{,}19\\text{ kV}$",
          "$1{,}38\\text{ kV}$",
          "$3{,}28\\text{ kV}$",
          "$1{,}99\\text{ kV}$"
        ],
        answer: 0,
        solution: "$V_P = \\displaystyle\\int_d^{d+L} \\dfrac{\\lambda\\,dx}{4\\pi\\varepsilon_0 x} = \\dfrac{Q}{4\\pi\\varepsilon_0 L}\\ln\\dfrac{L+d}{d} = \\dfrac{8{,}86\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}04}\\ln 3 \\approx 2187\\text{ V} \\approx 2{,}19\\text{ kV}$."
      },
      {
        id: 15,
        question: "Một sợi dây dẫn mang dòng điện $I$ gồm một cung tròn bán kính $R$ góc ở tâm $\\pi/3$ và hai đoạn thẳng kéo dài đi qua tâm $C$ (như hình vẽ). Cảm ứng từ tại $C$ là:",
        diagram: SVG_D1_WIRE_ARC,
        options: [
          "$B = \\dfrac{\\mu_0 I}{6R}$",
          "$B = \\dfrac{\\mu_0 I}{12R}$",
          "$B = \\dfrac{\\mu_0 I}{8R}$",
          "$B = \\dfrac{\\mu_0 I}{4\\pi R}$"
        ],
        answer: 1,
        solution: "Hai đoạn thẳng kéo dài qua tâm $C$ có $\\sin\\theta = 0$ nên không gây từ trường tại $C$. Cung tròn góc $\\alpha = \\pi/3$ gây cảm ứng từ $B = \\dfrac{\\mu_0 I\\alpha}{4\\pi R} = \\dfrac{\\mu_0 I(\\pi/3)}{4\\pi R} = \\dfrac{\\mu_0 I}{12R}$."
      }
    ]
  },

  // =====================================================================
  // ĐỀ 2 — FORM CUỐI KỲ A (Theo Mã đề 11201 & 11204 • 15 TN + 2 TL)
  // =====================================================================
  {
    id: "de2-ck",
    title: "Đề 2 — Cuối kỳ PH1120 (Form 11201/11204)",
    shortTitle: "Đề 2 • Cuối kỳ A",
    badge: "15 TN + 2 Tự luận",
    durationMinutes: 90,
    sourceNote: "Mô phỏng đúng cấu trúc đề thi cuối kỳ PH1120 năm 20241 (Mã đề 11201 & 11204): đọc đồ thị đẳng thế, điện liên kết, dây trụ đặc, điện trường xoáy + 2 câu tự luận.",
    mcqs: [
      {
        id: 1,
        question: "Công thức nào sau đây mô tả đúng định luật Gauss đối với điện trường?",
        options: [
          "$\\displaystyle\\oint_l \\vec{E}\\cdot d\\vec{l} = 0$",
          "$\\displaystyle\\oiint_S \\vec{B}\\cdot d\\vec{S} = 0$",
          "$\\displaystyle\\oint_l \\vec{H}\\cdot d\\vec{l} = \\sum I_i$",
          "$\\displaystyle\\oiint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_i$"
        ],
        answer: 3,
        solution: "Định luật Gauss cho điện trường tổng quát: $\\oiint_S \\vec{D}\\cdot d\\vec{S} = \\sum q_i$ (tổng đại số điện tích tự do nằm trong mặt kín $S$)."
      },
      {
        id: 2,
        question: "Khi nói về hiện tượng điện hưởng, phát biểu nào sau đây SAI?",
        options: [
          "Trong điện hưởng một phần, độ lớn điện tích cảm ứng nhỏ hơn độ lớn điện tích vật mang điện.",
          "Trong điện hưởng toàn phần, độ lớn điện tích cảm ứng bằng độ lớn điện tích vật mang điện.",
          "Trong điện hưởng, độ lớn điện tích cảm ứng lớn hơn độ lớn điện tích vật mang điện.",
          "Là hiện tượng xuất hiện điện tích cảm ứng trên vật dẫn trung hoà khi đặt trong điện trường."
        ],
        answer: 2,
        solution: "Độ lớn điện tích cảm ứng luôn thoả mãn $|q'| \\le |q|$, không bao giờ lớn hơn $|q|$."
      },
      {
        id: 3,
        question: "Điện thông gửi qua một mặt Gauss hình cầu có tâm trùng với điện tích điểm sẽ thay đổi thế nào nếu tăng bán kính mặt Gauss lên gấp 3 lần?",
        options: [
          "Tăng 9 lần.",
          "Không đổi.",
          "Tăng 3 lần.",
          "Giảm 3 lần."
        ],
        answer: 1,
        solution: "Theo định luật Gauss, điện thông $\\Phi_E = Q/\\varepsilon_0$ chỉ phụ thuộc điện tích bên trong, không phụ thuộc bán kính mặt cầu."
      },
      {
        id: 4,
        question: "(Dùng hình các đường đẳng thế bên dưới) Hiệu điện thế $U_{AB} = V_A - V_B$ giữa hai điểm $A$ và $B$ bằng:",
        diagram: SVG_D2_EQUIPOT,
        options: [
          "$6\\text{ V}$",
          "$-6\\text{ V}$",
          "$8\\text{ V}$",
          "$2\\text{ V}$"
        ],
        answer: 0,
        solution: "Đọc trực tiếp trên hình: $A$ nằm trên đường đẳng thế $8\\text{ V}$, $B$ nằm trên đường đẳng thế $2\\text{ V}$ $\\implies U_{AB} = V_A - V_B = 8 - 2 = 6\\text{ V}$."
      },
      {
        id: 5,
        question: "(Dùng hình các đường đẳng thế bên dưới) Khi dịch chuyển một electron từ điểm $A$ đến điểm $B$, công của lực điện bằng:",
        diagram: SVG_D2_EQUIPOT,
        options: [
          "$+6\\text{ eV}$",
          "$-6\\text{ eV}$",
          "$0\\text{ eV}$",
          "$-8\\text{ eV}$"
        ],
        answer: 1,
        solution: "$A_{AB} = q(V_A - V_B) = (-e)(6\\text{ V}) = -6\\text{ eV}$."
      },
      {
        id: 6,
        question: "(Dùng hình các đường đẳng thế bên dưới) Phát biểu nào sau đây đúng?",
        diagram: SVG_D2_EQUIPOT,
        options: [
          "Cường độ điện trường tại $A$ nhỏ hơn tại $B$.",
          "Cường độ điện trường tại $A$ lớn hơn tại $B$.",
          "Cường độ điện trường tại $A$ và $B$ có cùng độ lớn.",
          "Hai đường đẳng thế có thể cắt nhau tại một điểm."
        ],
        answer: 1,
        solution: "Nơi nào các đường đẳng thế càng sít nhau (độ giảm điện thế trên cùng khoảng cách lớn hơn) thì cường độ điện trường càng mạnh. Ở gần $A$ các đường dày hơn gần $B$ nên $E_A > E_B$."
      },
      {
        id: 7,
        question: "Một mặt cầu kim loại bán kính $R = 5\\text{ cm}$, tích điện đều $Q = 4\\text{ nC}$ trong chân không. Hiệu của cường độ điện trường tại tâm $O$ và tại điểm cách tâm $10\\text{ cm}$ có độ lớn là:",
        options: [
          "$0\\text{ V/m}$",
          "$3600\\text{ V/m}$",
          "$1440\\text{ V/m}$",
          "$7200\\text{ V/m}$"
        ],
        answer: 1,
        solution: "Tại tâm $O$ (trong mặt cầu kim loại): $E_O = 0$. Tại $r = 10\\text{ cm} = 0{,}1\\text{ m}$: $E_M = \\dfrac{kQ}{r^2} = \\dfrac{9\\cdot 10^9\\cdot 4\\cdot 10^{-9}}{0{,}1^2} = 3600\\text{ V/m}$."
      },
      {
        id: 8,
        question: "Một tụ điện phẳng lấp đầy điện môi polystyren có hằng số điện môi $\\varepsilon = 4{,}0$. Khoảng cách hai bản $d = 2{,}50\\text{ mm}$, hiệu điện thế $U = 500\\text{ V}$. Mật độ điện mặt liên kết trên mặt chất điện môi là:",
        options: [
          "$5{,}32\\cdot 10^{-6}\\text{ C/m}^2$",
          "$1{,}77\\cdot 10^{-6}\\text{ C/m}^2$",
          "$7{,}09\\cdot 10^{-6}\\text{ C/m}^2$",
          "$3{,}54\\cdot 10^{-6}\\text{ C/m}^2$"
        ],
        answer: 0,
        solution: "$E = U/d = 500/0{,}0025 = 2\\cdot 10^5\\text{ V/m}$. Mật độ điện mặt liên kết: $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = 3\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2\\cdot 10^5 \\approx 5{,}32\\cdot 10^{-6}\\text{ C/m}^2$."
      },
      {
        id: 9,
        question: "Một sợi dây dài tích điện đều $\\lambda = 2{,}215\\cdot 10^{-9}\\text{ C/m}$ được uốn ở giữa thành nửa đường tròn bán kính $R = 10{,}0\\text{ cm}$, hai đầu còn lại thẳng dài dọc theo đường kính kéo dài ra hai phía (không ảnh hưởng đối xứng ngang). Cường độ điện trường tại tâm $O$ của nửa đường tròn xấp xỉ:",
        options: [
          "$398\\text{ V/m}$",
          "$199\\text{ V/m}$",
          "$796\\text{ V/m}$",
          "$0\\text{ V/m}$"
        ],
        answer: 0,
        solution: "Hai nhánh thẳng đối xứng nằm cùng phương qua $O$ triệt tiêu lẫn nhau. Nửa đường tròn gây ra $E_O = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 R} = \\dfrac{2{,}215\\cdot 10^{-9}}{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}10} \\approx 398\\text{ V/m}$."
      },
      {
        id: 10,
        question: "Cho dòng điện $I = 12{,}0\\text{ A}$ phân bố đều trong dây dẫn đặc hình trụ bán kính $R = 6{,}00\\text{ mm}$. Cường độ từ trường tại điểm cách trục dây $r = 3{,}00\\text{ mm}$ là:",
        options: [
          "$159\\text{ A/m}$",
          "$318\\text{ A/m}$",
          "$637\\text{ A/m}$",
          "$79{,}6\\text{ A/m}$"
        ],
        answer: 0,
        solution: "Vì $r < R$: $H = \\dfrac{Ir}{2\\pi R^2} = \\dfrac{12\\cdot 0{,}003}{2\\cdot 3{,}14\\cdot 0{,}006^2} \\approx 159\\text{ A/m}$."
      },
      {
        id: 11,
        question: "Một ion nặng mang điện tích $+e$ thực hiện $5{,}00$ chu kỳ quay trong từ trường đều $B = 50{,}0\\text{ mT}$ trong thời gian $t = 0{,}80\\text{ ms}$. Khối lượng của ion này là:",
        options: [
          "$2{,}04\\cdot 10^{-25}\\text{ kg}$",
          "$1{,}02\\cdot 10^{-25}\\text{ kg}$",
          "$4{,}08\\cdot 10^{-25}\\text{ kg}$",
          "$6{,}40\\cdot 10^{-25}\\text{ kg}$"
        ],
        answer: 0,
        solution: "$T = \\dfrac{t}{5} = 1{,}60\\cdot 10^{-4}\\text{ s}$. Từ $T = \\dfrac{2\\pi m}{eB} \\implies m = \\dfrac{eBT}{2\\pi} = \\dfrac{1{,}60\\cdot 10^{-19}\\cdot 0{,}05\\cdot 1{,}60\\cdot 10^{-4}}{2\\cdot 3{,}14} \\approx 2{,}04\\cdot 10^{-25}\\text{ kg}$."
      },
      {
        id: 12,
        question: "Hai dây dẫn thẳng dài song song cách nhau $d = 6{,}0\\text{ cm}$, cùng mang dòng điện $I_1 = I_2 = 12{,}0\\text{ A}$ cùng chiều (hướng ra ngoài). Độ lớn cảm ứng từ tổng hợp tại điểm $P$ (sao cho tam giác $I_1 P I_2$ vuông cân tại $P$) là:",
        diagram: SVG_D2_TWO_WIRES,
        options: [
          "$80{,}0\\ \\mu\\text{T}$",
          "$56{,}6\\ \\mu\\text{T}$",
          "$113\\ \\mu\\text{T}$",
          "$40{,}0\\ \\mu\\text{T}$"
        ],
        answer: 0,
        solution: "$r_1 = r_2 = d/\\sqrt{2}$. Vì $\\vec{B}_1 \\perp \\vec{B}_2$ tại $P$ và $B_1 = B_2 = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2\\cdot 10^{-7}\\cdot 12}{0{,}06/\\sqrt{2}} \\approx 56{,}6\\ \\mu\\text{T}$, nên $B = B_1\\sqrt{2} = 80{,}0\\ \\mu\\text{T}$."
      },
      {
        id: 13,
        question: "Một khung dây phẳng gồm $N = 20$ vòng, diện tích mỗi vòng $S = 50\\text{ cm}^2$, đặt trong từ trường đều sao cho vectơ $\\vec{B}$ tạo với MẶT PHẲNG khung góc $30^\\circ$. Cho $B$ giảm đều từ $0{,}08\\text{ T}$ về $0$ trong $0{,}02\\text{ s}$. Suất điện động cảm ứng xuất hiện trong khung có độ lớn là:",
        options: [
          "$0{,}20\\text{ V}$",
          "$0{,}35\\text{ V}$",
          "$0{,}40\\text{ V}$",
          "$0{,}10\\text{ V}$"
        ],
        answer: 0,
        solution: "Góc giữa $\\vec{B}$ và pháp tuyến $\\vec{n}$ là $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$. $|\\mathcal{E}_c| = N S \\cos 60^\\circ \\dfrac{\\Delta B}{\\Delta t} = 20\\cdot 50\\cdot 10^{-4}\\cdot 0{,}5\\cdot \\dfrac{0{,}08}{0{,}02} = 0{,}20\\text{ V}$."
      },
      {
        id: 14,
        question: "(Dùng hình vùng từ trường tròn bên dưới) Từ trường trong vùng tròn tâm $C$, bán kính $R$ tăng đều theo thời gian với tốc độ $dB/dt$. Lực điện tác dụng lên điện tích điểm $+q$ đứng yên tại điểm $a$ (cách $C$ một đoạn $r < R$) có độ lớn là:",
        diagram: SVG_D2_VORTEX,
        options: [
          "$F = \\dfrac{1}{2}qR\\dfrac{dB}{dt}$",
          "$F = \\dfrac{1}{2}qr\\dfrac{dB}{dt}$",
          "$F = qr\\dfrac{dB}{dt}$",
          "$F = \\dfrac{q}{2r}\\dfrac{dB}{dt}$"
        ],
        answer: 1,
        solution: "Áp dụng phương trình Maxwell–Faraday cho đường tròn tâm $C$, bán kính $r$: $E\\cdot 2\\pi r = \\pi r^2 \\dfrac{dB}{dt} \\implies E = \\dfrac{r}{2}\\dfrac{dB}{dt} \\implies F = qE = \\dfrac{1}{2}qr\\dfrac{dB}{dt}$."
      },
      {
        id: 15,
        question: "(Dùng hình vùng từ trường tròn bên dưới) Nếu nối một đoạn dây dẫn theo dây cung $ab$ khép kín cùng hai bán kính $Ca, Cb$ thành mạch kín $Cab$ (từ trường $\\vec{B}$ hướng vào trong đang tăng), chiều dòng điện cảm ứng chạy qua đoạn $ab$ là:",
        diagram: SVG_D2_VORTEX,
        options: [
          "Từ $b$ đến $a$ (ngược chiều kim đồng hồ quanh $Cab$).",
          "Từ $a$ đến $b$ (cùng chiều kim đồng hồ quanh $Cab$).",
          "Không có dòng điện cảm ứng.",
          "Là dòng điện xoay chiều."
        ],
        answer: 0,
        solution: "Từ thông $\\Phi_m$ hướng vào trong đang tăng $\\implies$ theo định luật Lenz, $\\vec{B}'$ cảm ứng hướng ra ngoài. Áp dụng quy tắc nắm tay phải: dòng cảm ứng chạy ngược chiều kim đồng hồ quanh tam giác $Cab$, tức trên dây cung $ab$ đi từ $b \\to a$."
      }
    ],
    essays: [
      {
        title: "Câu 1 (Lý thuyết — 2 điểm): Công lực tĩnh điện & Thế năng",
        prompt: [
          "a) Tính công của lực tĩnh điện khi dịch chuyển điện tích điểm $q_0$ trong điện trường của một điện tích điểm $q$ từ $M$ đến $N$.",
          "b) Nêu kết luận về đặc điểm của công tính được ở câu a) và viết công thức lưu số $\\vec{E}$ dọc theo đường cong kín.",
          "c) Từ kết quả ở câu a), suy ra công thức thế năng tương tác của hệ hai điện tích điểm $q$ và $q_0$ cách nhau khoảng $r$ (chọn gốc thế năng ở vô cùng)."
        ],
        solution: [
          "a) $dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{qq_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,dr$. Tích phân từ $r_M$ đến $r_N$: $A_{MN} = \\dfrac{qq_0}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$.",
          "b) Công chỉ phụ thuộc vị trí đầu $M$ và cuối $N$, không phụ thuộc hình dạng đường đi $\\Rightarrow$ trường tĩnh điện là <strong>trường thế</strong>. Do đó $\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = 0$.",
          "c) Vì $A_{MN} = W_M - W_N$ nên $W(r) = \\dfrac{qq_0}{4\\pi\\varepsilon_0\\varepsilon r} + C$. Chọn $W(\\infty) = 0 \\implies C = 0 \\implies W = \\dfrac{qq_0}{4\\pi\\varepsilon_0\\varepsilon r}$."
        ]
      },
      {
        title: "Câu 2 (Bài toán ứng dụng — 2 điểm): Phân tích chùm ion trong từ trường",
        prompt: [
          "Một chùm ion $^{10}\\text{B}^+$ (khối lượng $m_1 = 1{,}66\\cdot 10^{-26}\\text{ kg}$, điện tích $q = +1{,}60\\cdot 10^{-19}\\text{ C}$) được gia tốc từ nghỉ bởi hiệu điện thế $U = 16{,}0\\text{ kV}$, sau đó bay vuông góc vào vùng từ trường đều $B = 0{,}400\\text{ T}$.",
          "a) Tìm tốc độ của ion sau khi được gia tốc.",
          "b) Tính độ lớn lực từ tác dụng lên ion.",
          "c) Tính bán kính quỹ đạo tròn của ion $^{10}\\text{B}^+$."
        ],
        solution: [
          "a) Bảo toàn năng lượng: $\\dfrac{1}{2}m_1 v^2 = qU \\implies v = \\sqrt{\\dfrac{2qU}{m_1}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 16000}{1{,}66\\cdot 10^{-26}}} \\approx 5{,}55\\cdot 10^{5}\\text{ m/s}$.",
          "b) Lực Lorentz: $F_L = qvB = 1{,}60\\cdot 10^{-19}\\cdot 5{,}55\\cdot 10^{5}\\cdot 0{,}400 \\approx 3{,}55\\cdot 10^{-14}\\text{ N}$.",
          "c) Bán kính quỹ đạo: $R = \\dfrac{m_1 v}{qB} = \\dfrac{1{,}66\\cdot 10^{-26}\\cdot 5{,}55\\cdot 10^{5}}{1{,}60\\cdot 10^{-19}\\cdot 0{,}400} \\approx 0{,}144\\text{ m} = 14{,}4\\text{ cm}$."
        ]
      }
    ]
  },

  // =====================================================================
  // ĐỀ 3 — FORM CUỐI KỲ B (Theo Mã đề 11206 • 15 TN + 2 TL)
  // =====================================================================
  {
    id: "de3-ck",
    title: "Đề 3 — Cuối kỳ PH1120 (Form 11206)",
    shortTitle: "Đề 3 • Cuối kỳ B",
    badge: "15 TN + 2 Tự luận",
    durationMinutes: 90,
    sourceNote: "Mô phỏng sát mã đề 11206 (PH1120 20241): 2 mặt cầu đồng tâm, 3 điện tích thẳng hàng, dòng điện dịch trong tụ AC, lực Lorentz 3D + tự luận Maxwell–Ampere & bộ lọc vận tốc.",
    mcqs: [
      {
        id: 1,
        question: "Điểm $M$ trong môi trường có hằng số điện môi $\\varepsilon$, cách điện tích điểm $q$ khoảng $r$. Độ lớn cường độ điện trường tại $M$ là:",
        options: [
          "$\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$",
          "$\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r}$",
          "$\\dfrac{|q|}{\\varepsilon_0\\varepsilon r}$",
          "$\\dfrac{|q|}{2\\pi\\varepsilon_0\\varepsilon r^2}$"
        ],
        answer: 0,
        solution: "Công thức cơ bản cường độ điện trường của điện tích điểm: $E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$."
      },
      {
        id: 2,
        question: "Đại lượng nào sau đây KHÔNG phụ thuộc vào hằng số điện môi $\\varepsilon$ của môi trường đồng nhất?",
        options: [
          "Cường độ điện trường $\\vec{E}$.",
          "Vectơ cảm ứng điện $\\vec{D}$.",
          "Công của lực tĩnh điện.",
          "Thế năng tương tác điện."
        ],
        answer: 1,
        solution: "Vì $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E} = \\dfrac{Q}{4\\pi r^2}\\vec{e}_r$, điện cảm $\\vec{D}$ chỉ phụ thuộc điện tích tự do, không phụ thuộc $\\varepsilon$."
      },
      {
        id: 3,
        question: "Thí nghiệm nào sau đây đã phát hiện ra sự tồn tại của sóng điện từ trong thực nghiệm?",
        options: [
          "Thí nghiệm của Lenz.",
          "Thí nghiệm của Ampere.",
          "Thí nghiệm của Hertz.",
          "Thí nghiệm của Oersted."
        ],
        answer: 2,
        solution: "Maxwell tiên đoán sóng điện từ bằng lý thuyết; Heinrich Hertz là người đầu tiên tạo ra và phát hiện sóng điện từ bằng thực nghiệm (1887)."
      },
      {
        id: 4,
        question: "Ba điện tích điểm $q_1 = +16\\text{ nC}$, $q_2 = -20\\text{ nC}$, $q_3 = +9\\text{ nC}$ lần lượt cố định tại $A, O, B$ thẳng hàng ($O$ nằm giữa $A$ và $B$). Biết $AO = 10\\text{ cm}$, $OB = 15\\text{ cm}$. Lực tổng hợp tác dụng lên $q_2$ có độ lớn là:",
        options: [
          "$0{,}216\\text{ mN}$",
          "$0{,}360\\text{ mN}$",
          "$0{,}144\\text{ mN}$",
          "$0{,}288\\text{ mN}$"
        ],
        answer: 0,
        solution: "$F_{12} = \\dfrac{k|q_1 q_2|}{AO^2} = \\dfrac{9\\cdot 10^9\\cdot 16\\cdot 20\\cdot 10^{-18}}{0{,}10^2} = 0{,}288\\text{ mN}$ (hướng về $A$). $F_{32} = \\dfrac{9\\cdot 10^9\\cdot 9\\cdot 20\\cdot 10^{-18}}{0{,}15^2} = 0{,}072\\text{ mN}$ (hướng về $B$). Hai lực ngược chiều nên $F = 0{,}288 - 0{,}072 = 0{,}216\\text{ mN}$."
      },
      {
        id: 5,
        question: "Hai quả cầu kim loại $A$ và $B$ có bán kính $R$ và $2R$ đặt rất xa nhau, nối với nhau bằng dây dẫn mảnh có điện dung không đáng kể. Tỉ số điện tích $\\dfrac{Q_A}{Q_B}$ sau khi cân bằng tĩnh điện là:",
        options: [
          "$1$",
          "$1/2$",
          "$2$",
          "$1/4$"
        ],
        answer: 1,
        solution: "Cân bằng tĩnh điện: $V_A = V_B \\implies \\dfrac{Q_A}{R} = \\dfrac{Q_B}{2R} \\implies \\dfrac{Q_A}{Q_B} = \\dfrac{1}{2}$."
      },
      {
        id: 6,
        question: "Một tụ điện phẳng có khoảng cách hai bản $d = 2{,}00\\text{ mm}$, lấp đầy chất điện môi có $\\varepsilon = 5{,}00$, tích điện đến hiệu điện thế $U = 800\\text{ V}$. Mật độ điện tích liên kết trên bề mặt chất điện môi là:",
        options: [
          "$1{,}42\\cdot 10^{-5}\\text{ C/m}^2$",
          "$1{,}77\\cdot 10^{-5}\\text{ C/m}^2$",
          "$3{,}54\\cdot 10^{-6}\\text{ C/m}^2$",
          "$7{,}09\\cdot 10^{-6}\\text{ C/m}^2$"
        ],
        answer: 0,
        solution: "$E = U/d = 4\\cdot 10^5\\text{ V/m} \\implies \\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = 4\\cdot 8{,}86\\cdot 10^{-12}\\cdot 4\\cdot 10^5 \\approx 1{,}42\\cdot 10^{-5}\\text{ C/m}^2$."
      },
      {
        id: 7,
        question: "(Dùng thông tin sau cho câu 7, 8, 9) Hai mặt cầu kim loại đồng tâm $O$ bán kính $R_1 = 3\\text{ cm}$, $R_2 = 6\\text{ cm}$ trong không khí, mang điện tích $Q_1 = +4\\text{ nC}$ và $Q_2 = -4\\text{ nC}$. Cường độ điện trường tại điểm $M$ cách tâm $O$ một khoảng $r = 4\\text{ cm}$ bằng:",
        options: [
          "$0\\text{ kV/m}$",
          "$22{,}5\\text{ kV/m}$",
          "$45{,}0\\text{ kV/m}$",
          "$11{,}2\\text{ kV/m}$"
        ],
        answer: 1,
        solution: "Vì $R_1 < r < R_2$, mặt cầu Gauss bán kính $r$ chỉ chứa $Q_1$: $E = \\dfrac{kQ_1}{r^2} = \\dfrac{9\\cdot 10^9\\cdot 4\\cdot 10^{-9}}{0{,}04^2} = 22{,}5\\text{ kV/m}$."
      },
      {
        id: 8,
        question: "(Hai mặt cầu đồng tâm ở trên) Điện thế tại điểm $M$ cách tâm $O$ một khoảng $r = 4\\text{ cm}$ bằng:",
        options: [
          "$300\\text{ V}$",
          "$900\\text{ V}$",
          "$600\\text{ V}$",
          "$0\\text{ V}$"
        ],
        answer: 0,
        solution: "$V_M = V_1 + V_2 = \\dfrac{kQ_1}{r} + \\dfrac{kQ_2}{R_2} = 9\\cdot 10^9\\left(\\dfrac{4\\cdot 10^{-9}}{0{,}04} - \\dfrac{4\\cdot 10^{-9}}{0{,}06}\\right) = 900 - 600 = 300\\text{ V}$."
      },
      {
        id: 9,
        question: "(Hai mặt cầu đồng tâm ở trên) Năng lượng điện trường trong khoảng không gian giữa hai mặt cầu bằng:",
        options: [
          "$1{,}20\\cdot 10^{-6}\\text{ J}$",
          "$2{,}40\\cdot 10^{-6}\\text{ J}$",
          "$0{,}60\\cdot 10^{-6}\\text{ J}$",
          "$0\\text{ J}$"
        ],
        answer: 0,
        solution: "Đây là tụ điện cầu: $W = \\dfrac{Q_1^2}{8\\pi\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{kQ_1^2}{2}\\left(\\dfrac{1}{0{,}03} - \\dfrac{1}{0{,}06}\\right) \\approx 1{,}20\\cdot 10^{-6}\\text{ J}$."
      },
      {
        id: 10,
        question: "Tại một điểm trên bề mặt của vật dẫn cân bằng tĩnh điện, góc giữa vectơ cường độ điện trường và vectơ pháp tuyến của mặt vật dẫn bằng:",
        options: [
          "$0^\\circ$",
          "$45^\\circ$",
          "$90^\\circ$",
          "$60^\\circ$"
        ],
        answer: 0,
        solution: "Tại mặt vật dẫn cân bằng tĩnh điện, thành phần tiếp tuyến $E_t = 0$, nên $\\vec{E}$ vuông góc với bề mặt, tức <strong>song song</strong> với vectơ pháp tuyến $\\vec{n}$ (góc $0^\\circ$ hoặc $180^\\circ$)."
      },
      {
        id: 11,
        question: "Cảm ứng từ tại một điểm cách dòng điện thẳng dài vô hạn khoảng $r$, trong môi trường có độ từ thẩm $\\mu$ được xác định bởi công thức:",
        options: [
          "$B = \\mu_0\\mu\\dfrac{I}{4\\pi r}$",
          "$B = \\mu_0\\mu\\dfrac{I}{2\\pi r^2}$",
          "$B = \\dfrac{I}{2\\pi r}$",
          "$B = \\mu_0\\mu\\dfrac{I}{2\\pi r}$"
        ],
        answer: 3,
        solution: "Định luật Ampere cho dòng thẳng dài vô hạn: $H = \\dfrac{I}{2\\pi r} \\implies B = \\mu_0\\mu H = \\dfrac{\\mu_0\\mu I}{2\\pi r}$."
      },
      {
        id: 12,
        question: "Một dây dẫn đặc hình trụ thẳng dài vô hạn bán kính $a = 4{,}0\\text{ mm}$ mang dòng điện $I = 20{,}0\\text{ A}$ phân bố đều trên tiết diện. Cường độ từ trường tại điểm cách trục dây $r = 2{,}0\\text{ mm}$ là:",
        options: [
          "$398\\text{ A/m}$",
          "$796\\text{ A/m}$",
          "$199\\text{ A/m}$",
          "$1592\\text{ A/m}$"
        ],
        answer: 0,
        solution: "Bên trong dây dẫn đặc ($r < a$): $H = \\dfrac{Ir}{2\\pi a^2} = \\dfrac{20\\cdot 0{,}002}{2\\cdot 3{,}14\\cdot 0{,}004^2} \\approx 398\\text{ A/m}$."
      },
      {
        id: 13,
        question: "Với dây dẫn đặc hình trụ bán kính $a = 4{,}0\\text{ mm}$ ở câu 12, điểm $N$ nằm NGOÀI dây cách trục dây khoảng bao nhiêu để cường độ từ trường tại $N$ bằng một nửa giá trị tại bề mặt dây?",
        options: [
          "$8{,}0\\text{ mm}$",
          "$6{,}0\\text{ mm}$",
          "$2{,}0\\text{ mm}$",
          "$16{,}0\\text{ mm}$"
        ],
        answer: 0,
        solution: "Ngoài dây ($r > a$): $H = \\dfrac{I}{2\\pi r}$. Để $H(r) = \\dfrac{1}{2}H(a) = \\dfrac{I}{4\\pi a}$ thì $r = 2a = 8{,}0\\text{ mm}$."
      },
      {
        id: 14,
        question: "Một tụ điện phẳng không khí có khoảng cách hai bản $d = 4{,}0\\text{ mm}$ được mắc vào điện áp xoay chiều $u = 160\\cos(100\\pi t)\\text{ V}$. Giá trị cực đại của mật độ dòng điện dịch trong tụ gần nhất với:",
        options: [
          "$0{,}11\\text{ mA/m}^2$",
          "$0{,}22\\text{ mA/m}^2$",
          "$1{,}11\\text{ mA/m}^2$",
          "$0{,}035\\text{ mA/m}^2$"
        ],
        answer: 0,
        solution: "$|j_d|_{\\max} = \\varepsilon_0 \\dfrac{U_0\\omega}{d} = 8{,}86\\cdot 10^{-12}\\cdot \\dfrac{160\\cdot 100\\cdot 3{,}14}{0{,}004} \\approx 1{,}11\\cdot 10^{-4}\\text{ A/m}^2 = 0{,}11\\text{ mA/m}^2$."
      },
      {
        id: 15,
        question: "Một electron ($|e| = 1{,}60\\cdot 10^{-19}\\text{ C}$) chuyển động với vận tốc $v_x = 3{,}0\\cdot 10^6\\text{ m/s}$, $v_y = -4{,}0\\cdot 10^6\\text{ m/s}$, $v_z = 0$ vào vùng từ trường $B_x = 0$, $B_y = 6{,}0\\text{ mT}$, $B_z = -8{,}0\\text{ mT}$. Độ lớn lực Lorentz tác dụng lên electron là:",
        options: [
          "$7{,}02\\cdot 10^{-15}\\text{ N}$",
          "$8{,}00\\cdot 10^{-15}\\text{ N}$",
          "$5{,}12\\cdot 10^{-15}\\text{ N}$",
          "$4{,}39\\cdot 10^{-15}\\text{ N}$"
        ],
        answer: 0,
        solution: "Tính tích có hướng $\\vec{v}\\times\\vec{B} = (v_y B_z - v_z B_y,\\; v_z B_x - v_x B_z,\\; v_x B_y - v_y B_x) = (32,\\; 24,\\; 18)\\cdot 10^3\\text{ mT}\\cdot\\text{m/s}$. Độ lớn $|\\vec{v}\\times\\vec{B}| = \\sqrt{32^2+24^2+18^2}\\cdot 10^3 \\approx 4{,}39\\cdot 10^4\\text{ T}\\cdot\\text{m/s} \\implies F_L = |e||\\vec{v}\\times\\vec{B}| \\approx 7{,}02\\cdot 10^{-15}\\text{ N}$."
      }
    ],
    essays: [
      {
        title: "Câu 1 (Lý thuyết — 2 điểm): Dòng điện dịch & Phương trình Maxwell–Ampere",
        prompt: [
          "a) Dòng điện dịch là gì? So sánh ngắn gọn dòng điện dịch và dòng điện dẫn.",
          "b) Phát biểu luận điểm II của Maxwell và viết phương trình Maxwell–Ampere dạng tích phân.",
          "c) Từ dạng tích phân, suy ra phương trình Maxwell–Ampere dạng vi phân (dùng định lý Stokes)."
        ],
        solution: [
          "a) Dòng điện dịch là dòng tương đương với điện trường biến thiên theo thời gian về phương diện sinh ra từ trường ($\\vec{j}_{\\text{dịch}} = \\partial\\vec{D}/\\partial t$). Khác với dòng dẫn (chuyển dời hạt mang điện, toả nhiệt Jun–Lenz), dòng dịch trong chân không không toả nhiệt Jun–Lenz.",
          "b) Luận điểm II: Mọi điện trường biến thiên theo thời gian đều sinh ra từ trường. Dạng tích phân: $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\iint_{(S)} \\left(\\vec{J} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$.",
          "c) Áp dụng định lý Stokes: $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\iint_{(S)} \\mathrm{rot}\\,\\vec{H}\\cdot d\\vec{S}$. Do mặt $S$ bất kỳ $\\implies \\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\dfrac{\\partial\\vec{D}}{\\partial t}$."
        ]
      },
      {
        title: "Câu 2 (Bài toán ứng dụng — 2 điểm): Bộ lọc vận tốc",
        prompt: [
          "Một ion dương ($m = 3{,}32\\cdot 10^{-26}\\text{ kg}$, $q = +1{,}60\\cdot 10^{-19}\\text{ C}$) bay vào vùng không gian có điện trường đều $E = 4{,}0\\text{ kV/m}$ và từ trường đều $B = 0{,}25\\text{ T}$ vuông góc với nhau (bỏ qua trọng lực).",
          "a) Nêu các lực tác dụng lên ion và điều kiện để ion đi thẳng không bị lệch.",
          "b) Tính vận tốc $v$ của ion khi đi thẳng qua bộ lọc.",
          "c) Nếu tắt điện trường (chỉ còn từ trường $B$), tìm bán kính quỹ đạo tròn của ion đó."
        ],
        solution: [
          "a) Hai lực ngược chiều nhau: lực điện $F_e = qE$ và lực Lorentz $F_L = qvB$. Để đi thẳng đều: $F_e = F_L \\iff qE = qvB$.",
          "b) Vận tốc chọn lọc: $v = \\dfrac{E}{B} = \\dfrac{4000}{0{,}25} = 1{,}60\\cdot 10^4\\text{ m/s}$.",
          "c) Khi chỉ còn từ trường: $R = \\dfrac{mv}{qB} = \\dfrac{3{,}32\\cdot 10^{-26}\\cdot 1{,}60\\cdot 10^4}{1{,}60\\cdot 10^{-19}\\cdot 0{,}25} \\approx 0{,}0133\\text{ m} = 1{,}33\\text{ cm}$."
        ]
      }
    ]
  },

  // =====================================================================
  // ĐỀ 4 — FORM CUỐI KỲ 20232 (Theo Mã đề 11202 • 16 TN [4đ] + 2 TL [6đ])
  // =====================================================================
  {
    id: "de4-20232",
    title: "Đề 4 — Cuối kỳ PH1120 (Form 20232 Mã 11202)",
    shortTitle: "Đề 4 • Cuối kỳ 20232",
    badge: "16 TN + 2 Tự luận",
    mcqPoints: 4,
    essayPoints: 6,
    durationMinutes: 90,
    sourceNote: "Bám sát 100% cấu trúc đề thi cuối kỳ đại trà học kỳ 20232 (mã đề 11202): 16 câu trắc nghiệm (4 điểm) rút trực tiếp từ Bài tập định hướng slide (dây góc vuông 4.10, cánh máy bay 5.5, tụ cầu, khối cầu ρ 1.38, đinh ốc 4.44) + 2 câu tự luận.",
    mcqs: [
      {
        id: 1,
        question: "Tương tác nào sau đây KHÔNG phải là tương tác từ?",
        options: [
          "Tương tác giữa hai nam châm.",
          "Tương tác giữa hai dòng điện.",
          "Tương tác giữa dòng điện và nam châm.",
          "Tương tác giữa hai điện tích đứng yên."
        ],
        answer: 3,
        solution: "Hai điện tích đứng yên chỉ tương tác tĩnh điện (lực Coulomb), không sinh ra từ trường nên không có tương tác từ."
      },
      {
        id: 2,
        question: "Điểm $M$ nằm trên trung trực của đoạn dây dẫn thẳng $AB$, cách $AB$ một đoạn $4{,}0\\text{ cm}$ và nhìn $AB$ dưới góc $120^\\circ$. Dòng điện chạy qua $AB$ có cường độ $I = 12{,}56\\text{ A}$. Cường độ từ trường tại $M$ là:",
        options: [
          "$43{,}3\\text{ A/m}$",
          "$25{,}0\\text{ A/m}$",
          "$50{,}0\\text{ A/m}$",
          "$86{,}6\\text{ A/m}$"
        ],
        answer: 0,
        solution: "$M$ nhìn $AB$ dưới góc $120^\\circ$ nên nửa góc ở đỉnh là $60^\\circ \\implies \\theta_1 = 30^\\circ,\\; \\theta_2 = 150^\\circ$. Ta có $H_M = \\dfrac{I}{4\\pi r}(\\cos 30^\\circ - \\cos 150^\\circ) = \\dfrac{12{,}56\\cdot \\sqrt{3}}{4\\cdot 3{,}14\\cdot 0{,}04} = 25\\sqrt{3} \\approx 43{,}3\\text{ A/m}$."
      },
      {
        id: 3,
        question: "Một tụ điện cầu gồm hai mặt cầu kim loại đồng tâm bán kính $R_1 = 4{,}0\\text{ cm}$ và $R_2 = 5{,}0\\text{ cm}$, giữa hai bản là không khí. Điện dung của tụ điện là:",
        options: [
          "$22{,}26\\text{ pF}$",
          "$11{,}13\\text{ pF}$",
          "$22{,}26\\text{ nF}$",
          "$44{,}51\\text{ pF}$"
        ],
        answer: 0,
        solution: "$C = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1} = \\dfrac{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}04\\cdot 0{,}05}{0{,}05 - 0{,}04} \\approx 22{,}26\\cdot 10^{-12}\\text{ F} = 22{,}26\\text{ pF}$."
      },
      {
        id: 4,
        question: "Về mặt đẳng thế, phát biểu nào sau đây KHÔNG đúng?",
        options: [
          "Công của lực tĩnh điện khi dịch chuyển một điện tích giữa hai mặt đẳng thế bất kỳ luôn bằng không.",
          "Các mặt đẳng thế không cắt nhau.",
          "Vectơ cường độ điện trường tại một điểm trên mặt đẳng thế vuông góc với mặt đẳng thế tại điểm đó.",
          "Mặt đẳng thế là quỹ tích những điểm có cùng điện thế."
        ],
        answer: 0,
        solution: "Công của lực tĩnh điện chỉ bằng $0$ khi dịch chuyển điện tích <strong>trên cùng một</strong> mặt đẳng thế; còn giữa hai mặt đẳng thế khác nhau ($V_1 \\neq V_2$) thì $A = q(V_1 - V_2) \\neq 0$."
      },
      {
        id: 5,
        question: "(ĐH 4.10) Một dây dẫn dài vô hạn được uốn thành một góc vuông, trên có dòng điện $I = 5{,}0\\text{ A}$ chạy qua. Điểm $M$ nằm trên phân giác trong của góc vuông và cách đỉnh góc vuông $5{,}0\\text{ cm}$. Cường độ từ trường tại $M$ có độ lớn gần nhất với:",
        options: [
          "$38{,}4\\text{ A/m}$",
          "$19{,}2\\text{ A/m}$",
          "$76{,}8\\text{ A/m}$",
          "$15{,}9\\text{ A/m}$"
        ],
        answer: 0,
        solution: "Khoảng cách từ $M$ tới mỗi cạnh góc vuông là $d = OM\\sin 45^\\circ = \\dfrac{0{,}05}{\\sqrt{2}}\\text{ m}$. Hai nửa dây gây ra từ trường cùng chiều tại $M$: $H_M = 2\\cdot\\dfrac{I}{4\\pi d}(\\cos 0^\\circ - \\cos 135^\\circ) = \\dfrac{2\\cdot 5\\sqrt{2}}{4\\cdot 3{,}14\\cdot 0{,}05}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right) \\approx 38{,}4\\text{ A/m}$."
      },
      {
        id: 6,
        question: "Độ lớn của suất điện động cảm ứng trong một mạch kín:",
        options: [
          "Không đổi khi tăng tốc độ biến thiên của từ thông.",
          "Giảm khi tăng tốc độ biến thiên của từ thông.",
          "Tăng khi giảm tốc độ biến thiên của từ thông.",
          "Tỉ lệ thuận với tốc độ biến thiên của từ thông qua mạch."
        ],
        answer: 3,
        solution: "Theo định luật Faraday: $|\\mathcal{E}_c| = \\left|\\dfrac{d\\Phi_m}{dt}\\right|$, tỉ lệ với tốc độ biến thiên từ thông."
      },
      {
        id: 7,
        question: "Một ống dây dẫn đứng yên được nối kín với một điện kế nhạy. Kim điện kế sẽ:",
        options: [
          "Chỉ số $0$ khi đưa thanh nam châm lại gần ống dây.",
          "Chỉ số $0$ khi rút thanh nam châm ra xa ống dây.",
          "Bị lệch khỏi vạch $0$ khi thanh nam châm chuyển động tương đối so với ống dây.",
          "Bị lệch một góc cố định khác $0$ khi thanh nam châm nằm đứng yên bên trong ống dây."
        ],
        answer: 2,
        solution: "Khi nam châm chuyển động tương đối so với ống dây thì từ thông qua ống dây biến thiên $\\implies$ xuất hiện dòng điện cảm ứng làm lệch kim điện kế."
      },
      {
        id: 8,
        question: "(ĐH 5.5) Một máy bay bay ngang với vận tốc $v = 900\\text{ km/h}$. Khoảng cách giữa hai đầu cánh máy bay là $l = 20\\text{ m}$. Biết thành phần thẳng đứng của cảm ứng từ Trái Đất tại độ cao đó là $B_\\perp = 0{,}40\\text{ mT}$. Suất điện động cảm ứng giữa hai đầu cánh máy bay là:",
        options: [
          "$2{,}0\\text{ V}$",
          "$7{,}2\\text{ V}$",
          "$0{,}20\\text{ V}$",
          "$4{,}0\\text{ V}$"
        ],
        answer: 0,
        solution: "Đổi $v = 900 / 3{,}6 = 250\\text{ m/s}$. Cánh máy bay cắt vuông góc các đường sức thẳng đứng: $|\\mathcal{E}_c| = B_\\perp l v = 0{,}40\\cdot 10^{-3}\\cdot 20\\cdot 250 = 2{,}0\\text{ V}$."
      },
      {
        id: 9,
        question: "Một mặt cầu kim loại cô lập bán kính $R = 8{,}86\\text{ cm}$ được tích điện đến điện thế $V = 250\\text{ V}$ trong chân không (gốc điện thế ở vô cùng). Mật độ điện tích mặt $\\sigma$ của mặt cầu là:",
        options: [
          "$2{,}5\\cdot 10^{-8}\\text{ C/m}^2$",
          "$2{,}5\\cdot 10^{-6}\\text{ C/m}^2$",
          "$5{,}0\\cdot 10^{-8}\\text{ C/m}^2$",
          "$1{,}25\\cdot 10^{-8}\\text{ C/m}^2$"
        ],
        answer: 0,
        solution: "$V = \\dfrac{Q}{4\\pi\\varepsilon_0 R} = \\dfrac{4\\pi R^2\\sigma}{4\\pi\\varepsilon_0 R} = \\dfrac{\\sigma R}{\\varepsilon_0} \\implies \\sigma = \\dfrac{\\varepsilon_0 V}{R} = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 250}{0{,}0886} = 2{,}5\\cdot 10^{-8}\\text{ C/m}^2$."
      },
      {
        id: 10,
        question: "Hai điện tích điểm $q_1 = +6{,}28\\ \\mu\\text{C}$ và $q_2 = -4{,}43\\ \\mu\\text{C}$ đặt cách nhau $20\\text{ cm}$ trong không khí. Thế năng tương tác tĩnh điện của hệ hai điện tích này là:",
        options: [
          "$-1{,}25\\text{ J}$",
          "$+1{,}25\\text{ J}$",
          "$-2{,}50\\text{ J}$",
          "$-1{,}25\\cdot 10^{-6}\\text{ J}$"
        ],
        answer: 0,
        solution: "$W = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0 r} = \\dfrac{6{,}28\\cdot 10^{-6}\\cdot (-4{,}43\\cdot 10^{-6})}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}20} = \\dfrac{-2\\cdot 0{,}5}{4\\cdot 0{,}20} = -1{,}25\\text{ J}$."
      },
      {
        id: 11,
        question: "(ĐH 1.38) Một quả cầu bán kính $a$, hằng số điện môi $\\varepsilon = 1$, tích điện đều trong toàn thể tích với mật độ điện khối $\\rho$. Cường độ điện trường tại điểm cách tâm quả cầu một khoảng $r = \\dfrac{a}{3}$ là:",
        options: [
          "$E = \\dfrac{\\rho a}{9\\varepsilon_0}$",
          "$E = \\dfrac{\\rho a}{3\\varepsilon_0}$",
          "$E = \\dfrac{\\rho a}{6\\varepsilon_0}$",
          "$E = \\dfrac{3\\rho a}{\\varepsilon_0}$"
        ],
        answer: 0,
        solution: "Theo định lý O–G cho mặt cầu bán kính $r < a$: $E\\cdot 4\\pi r^2 = \\dfrac{\\rho\\cdot \\frac{4}{3}\\pi r^3}{\\varepsilon_0} \\implies E = \\dfrac{\\rho r}{3\\varepsilon_0}$. Thay $r = a/3$ được $E = \\dfrac{\\rho a}{9\\varepsilon_0}$."
      },
      {
        id: 12,
        question: "(ĐH 1.11) Hai điện tích điểm $q_1 = +9\\ \\mu\\text{C}$ và $q_2 = +1\\ \\mu\\text{C}$ đặt cố định tại hai điểm $A$ và $B$. Điểm $M$ có cường độ điện trường tổng hợp bằng không cách $A$ một đoạn $9{,}0\\text{ cm}$. Khoảng cách $AB$ là:",
        options: [
          "$12{,}0\\text{ cm}$",
          "$6{,}0\\text{ cm}$",
          "$13{,}5\\text{ cm}$",
          "$18{,}0\\text{ cm}$"
        ],
        answer: 0,
        solution: "Hai điện tích cùng dấu nên $M$ nằm trong đoạn $AB$: $\\dfrac{\\sqrt{q_1}}{AM} = \\dfrac{\\sqrt{q_2}}{BM} \\implies \\dfrac{3}{9{,}0} = \\dfrac{1}{BM} \\implies BM = 3{,}0\\text{ cm} \\implies AB = 9{,}0 + 3{,}0 = 12{,}0\\text{ cm}$."
      },
      {
        id: 13,
        question: "Đại lượng đặc trưng cho điện trường về phương diện tác dụng lực là:",
        options: [
          "Vectơ cường độ điện trường.",
          "Thế năng tĩnh điện.",
          "Điện thế.",
          "Điện thông."
        ],
        answer: 0,
        solution: "Vectơ cường độ điện trường $\\vec{E} = \\vec{F}/q_0$ đặc trưng cho điện trường về phương diện tác dụng lực."
      },
      {
        id: 14,
        question: "Khi dòng điện chạy trong một ống dây thẳng biến thiên với tốc độ $80\\text{ A/s}$ thì độ lớn suất điện động tự cảm xuất hiện trong ống dây là $0{,}48\\text{ V}$. Hệ số tự cảm của ống dây là:",
        options: [
          "$6{,}0\\text{ mH}$",
          "$3{,}0\\text{ mH}$",
          "$12{,}0\\text{ mH}$",
          "$0{,}60\\text{ mH}$"
        ],
        answer: 0,
        solution: "$|\\mathcal{E}_{tc}| = L\\left|\\dfrac{dI}{dt}\\right| \\implies L = \\dfrac{0{,}48}{80} = 6{,}0\\cdot 10^{-3}\\text{ H} = 6{,}0\\text{ mH}$."
      },
      {
        id: 15,
        question: "Đối với một vật dẫn ở trạng thái cân bằng tĩnh điện, phát biểu nào sau đây ĐÚNG?",
        options: [
          "Bên trong vật dẫn, mật độ điện tích khối khác không.",
          "Bề mặt của vật dẫn là một mặt đẳng thế.",
          "Bên trong vật dẫn, vectơ điện cảm $\\vec{D}$ khác không.",
          "Điện tích luôn phân bố đều trên bề mặt vật dẫn bất kể hình dạng."
        ],
        answer: 1,
        solution: "Vật dẫn cân bằng tĩnh điện có $\\vec{E}_{\\text{trong}} = 0$ và $\\vec{E}_t = 0$ trên bề mặt nên toàn bộ vật dẫn (và bề mặt của nó) là đẳng thế."
      },
      {
        id: 16,
        question: "(ĐH 4.44) Một proton ($m = 1{,}67\\cdot 10^{-27}\\text{ kg}$, $q = 1{,}60\\cdot 10^{-19}\\text{ C}$) được gia tốc từ nghỉ bởi hiệu điện thế $U = 69{,}0\\text{ V}$, sau đó bay vào từ trường đều $B = 5{,}0\\text{ T}$ theo phương hợp với đường sức từ góc $\\alpha = 30^\\circ$ (quỹ đạo đinh ốc). Bán kính vòng xoắn ốc của proton là:",
        options: [
          "$0{,}12\\text{ mm}$",
          "$0{,}24\\text{ mm}$",
          "$0{,}06\\text{ mm}$",
          "$1{,}20\\text{ mm}$"
        ],
        answer: 0,
        solution: "$v = \\sqrt{\\dfrac{2qU}{m}} \\implies R = \\dfrac{mv\\sin\\alpha}{qB} = \\dfrac{\\sqrt{2mqU}\\sin 30^\\circ}{qB} = \\dfrac{\\sqrt{2\\cdot 1{,}67\\cdot 10^{-27}\\cdot 1{,}60\\cdot 10^{-19}\\cdot 69{,}0}\\cdot 0{,}5}{1{,}60\\cdot 10^{-19}\\cdot 5{,}0} \\approx 1{,}20\\cdot 10^{-4}\\text{ m} = 0{,}12\\text{ mm}$."
      }
    ],
    essays: [
      {
        title: "Câu 17 (Lý thuyết — 3 điểm): Điện trường xoáy & Phương trình Maxwell–Faraday",
        prompt: [
          "a) Điện trường xoáy là gì? Nêu sự khác biệt cơ bản giữa đường sức điện trường xoáy và đường sức điện trường tĩnh.",
          "b) Phát biểu luận điểm thứ nhất của Maxwell và thành lập phương trình Maxwell–Faraday dạng tích phân.",
          "c) Từ dạng tích phân, suy ra phương trình Maxwell–Faraday dạng vi phân và nêu ý nghĩa vật lý."
        ],
        solution: [
          "a) Điện trường xoáy là điện trường sinh ra do từ trường biến thiên theo thời gian. Đường sức của điện trường xoáy là các <strong>đường cong khép kín</strong> ($\\oint \\vec{E}\\cdot d\\vec{l} \\neq 0$, không phải trường thế), khác với điện trường tĩnh có đường sức hở xuất phát từ điện tích dương và kết thúc ở điện tích âm ($\\oint \\vec{E}_{\\text{tĩnh}}\\cdot d\\vec{l} = 0$).",
          "b) Luận điểm I Maxwell: Bất kỳ từ trường nào biến thiên theo thời gian cũng sinh ra một điện trường xoáy. Từ $\\mathcal{E}_c = \\oint_{(C)}\\vec{E}\\cdot d\\vec{l}$ và $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt} = -\\iint_{(S)}\\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\implies \\oint_{(C)}\\vec{E}\\cdot d\\vec{l} = -\\iint_{(S)}\\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$.",
          "c) Áp dụng định lý Stokes $\\oint_{(C)}\\vec{E}\\cdot d\\vec{l} = \\iint_{(S)}\\mathrm{rot}\\,\\vec{E}\\cdot d\\vec{S}$ với mặt $S$ tuỳ ý $\\implies \\mathrm{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$. Ý nghĩa: từ trường biến thiên theo thời gian tại điểm nào thì sinh ra điện trường xoáy ngay tại điểm đó."
        ]
      },
      {
        title: "Câu 18 (Bài toán từ ĐH 4.44 & 4.46 — 3 điểm): Quỹ đạo đinh ốc & Lọc vận tốc electron",
        prompt: [
          "Một electron ($m = 9{,}10\\cdot 10^{-31}\\text{ kg}$, $|e| = 1{,}60\\cdot 10^{-19}\\text{ C}$) được gia tốc từ trạng thái nghỉ bởi hiệu điện thế $U = 4550\\text{ V}$, sau đó bay vào từ trường đều $B = 1{,}30\\cdot 10^{-2}\\text{ T}$ theo hướng hợp với đường sức từ một góc $\\alpha = 30^\\circ$.",
          "a) Tính vận tốc $v$ của electron ngay sau khi được gia tốc.",
          "b) Giải thích vì sao quỹ đạo của electron là đường đinh ốc. Tính bán kính $R$ và bước xoắn $h$ của đường đinh ốc.",
          "c) Nếu electron bay vuông góc với $\\vec{B}$ với cùng vận tốc $v$ trên, cần đặt thêm điện trường đều $\\vec{E}$ có hướng và độ lớn thế nào để electron chuyển động thẳng đều không bị lệch?"
        ],
        solution: [
          "a) Bảo toàn năng lượng: $\\dfrac{1}{2}mv^2 = |e|U \\implies v = \\sqrt{\\dfrac{2|e|U}{m}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 4550}{9{,}10\\cdot 10^{-31}}} = 4{,}00\\cdot 10^{7}\\text{ m/s}$.",
          "b) Tách $\\vec{v} = \\vec{v}_\\parallel + \\vec{v}_\\perp$: thành phần $v_\\parallel = v\\cos 30^\\circ$ song song $\\vec{B}$ không chịu lực từ nên chuyển động thẳng đều; thành phần $v_\\perp = v\\sin 30^\\circ$ chịu lực Lorentz đóng vai trò lực hướng tâm gây chuyển động tròn đều. Tổng hợp tạo quỹ đạo đinh ốc với:<br>• $R = \\dfrac{mv\\sin 30^\\circ}{|e|B} = \\dfrac{9{,}10\\cdot 10^{-31}\\cdot 4{,}00\\cdot 10^7\\cdot 0{,}5}{1{,}60\\cdot 10^{-19}\\cdot 1{,}30\\cdot 10^{-2}} = 8{,}75\\cdot 10^{-3}\\text{ m} = 0{,}875\\text{ cm}$.<br>• $h = v\\cos 30^\\circ\\cdot \\dfrac{2\\pi m}{|e|B} = \\dfrac{2\\pi R}{\\tan 30^\\circ} \\approx 9{,}52\\cdot 10^{-2}\\text{ m} = 9{,}52\\text{ cm}$.",
          "c) Để đi thẳng đều: $\\vec{F}_e + \\vec{F}_L = \\vec{0} \\iff -|e|\\vec{E} + (-|e|\\vec{v}\\times\\vec{B}) = \\vec{0} \\implies \\vec{E} = -(\\vec{v}\\times\\vec{B})$ (vuông góc với cả $\\vec{v}$ và $\\vec{B}$), độ lớn $E = vB = 4{,}00\\cdot 10^7\\cdot 1{,}30\\cdot 10^{-2} = 5{,}20\\cdot 10^5\\text{ V/m}$."
        ]
      }
    ]
  },

  // =====================================================================
  // ĐỀ 5 — ĐỀ TỰ TẠO MỞ RỘNG A (Bài tập định hướng Slide Ch.1 – 5)
  // =====================================================================
  {
    id: "de5-dh-a",
    title: "Đề 5 — Đề Mở Rộng A (Bài tập định hướng Ch.1–5)",
    shortTitle: "Đề 5 • Định hướng A",
    badge: "15 TN + 2 Tự luận",
    mcqPoints: 6,
    essayPoints: 4,
    durationMinutes: 90,
    sourceNote: "Đề tự biên soạn nâng cao từ danh sách Bài tập định hướng của TS. Đỗ Phúc Hải (Ch.1–5): quả cầu nhúng dầu 1.5, mặt phẳng khoét lỗ 1.17, tụ cầu gia tốc e 2.12, lực hút bản tụ 3.6, vòng tròn nối nguồn 4.14, cáp đồng trục 4.24, điện kế xung kích 5.12.",
    mcqs: [
      {
        id: 1,
        question: "(ĐH 1.5) Hai quả cầu nhỏ tích điện giống hệt nhau được treo bằng hai sợi dây mảnh cùng chiều dài vào một điểm. Khi đặt trong không khí và khi nhúng ngập hoàn toàn vào dầu hoả (khối lượng riêng $\\rho_1 = 800\\text{ kg/m}^3$, hằng số điện môi $\\varepsilon = 2{,}5$), góc lệch giữa hai dây treo là như nhau. Khối lượng riêng $\\rho$ của chất làm quả cầu là:",
        options: [
          "$1333\\text{ kg/m}^3$",
          "$2000\\text{ kg/m}^3$",
          "$1200\\text{ kg/m}^3$",
          "$1600\\text{ kg/m}^3$"
        ],
        answer: 0,
        solution: "Góc dây không đổi $\\iff \\tan\\alpha = \\dfrac{F}{P} = \\dfrac{F/\\varepsilon}{P - F_A} \\implies \\rho g V = \\varepsilon(\\rho - \\rho_1)gV \\implies \\rho = \\dfrac{\\varepsilon}{\\varepsilon - 1}\\rho_1 = \\dfrac{2{,}5}{1{,}5}\\cdot 800 \\approx 1333\\text{ kg/m}^3$."
      },
      {
        id: 2,
        question: "(ĐH 1.9) Một nửa vòng dây tròn mảnh bán kính $r_0 = 4{,}0\\text{ cm}$ tích điện đều với tổng điện tích $Q = 1{,}57\\cdot 10^{-7}\\text{ C}$ trong chân không. Đặt điện tích điểm $q = 2{,}0\\text{ nC}$ tại tâm $O$ của nửa vòng tròn. Độ lớn lực điện tác dụng lên $q$ là:",
        options: [
          "$1{,}12\\text{ mN}$",
          "$1{,}76\\text{ mN}$",
          "$0{,}56\\text{ mN}$",
          "$2{,}25\\text{ mN}$"
        ],
        answer: 0,
        solution: "Tích phân hình chiếu lên trục đối xứng: $F = \\dfrac{Qq}{2\\pi^2\\varepsilon_0 r_0^2} = \\dfrac{1{,}57\\cdot 10^{-7}\\cdot 2{,}0\\cdot 10^{-9}}{2\\cdot 3{,}14^2\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}04^2} \\approx 1{,}12\\cdot 10^{-3}\\text{ N} = 1{,}12\\text{ mN}$."
      },
      {
        id: 3,
        question: "(ĐH 1.17) Một mặt phẳng rộng vô hạn tích điện đều mật độ $\\sigma = 8{,}86\\cdot 10^{-8}\\text{ C/m}^2$ trong không khí, ở giữa bị khoét một lỗ tròn bán kính $a = 3{,}0\\text{ cm}$. Cường độ điện trường tại điểm $M$ nằm trên trục đi qua tâm lỗ tròn và cách tâm lỗ một đoạn $b = 4{,}0\\text{ cm}$ là:",
        options: [
          "$4000\\text{ V/m}$",
          "$5000\\text{ V/m}$",
          "$1000\\text{ V/m}$",
          "$3000\\text{ V/m}$"
        ],
        answer: 0,
        solution: "Chồng chất mặt phẳng nguyên vẹn ($+\\sigma$) và đĩa tròn bán kính $a$ tích điện $(-\\sigma)$: $E = E_{\\text{phẳng}} - E_{\\text{đĩa}} = \\dfrac{\\sigma}{2\\varepsilon_0} - \\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{b}{\\sqrt{a^2+b^2}}\\right) = \\dfrac{\\sigma b}{2\\varepsilon_0\\sqrt{a^2+b^2}} = \\dfrac{8{,}86\\cdot 10^{-8}\\cdot 0{,}04}{2\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}05} = 4000\\text{ V/m}$."
      },
      {
        id: 4,
        question: "(ĐH 1.29) Một đĩa tròn phẳng bán kính $R = 8{,}0\\text{ cm}$ tích điện đều với mật độ điện mặt $\\sigma = 3{,}544\\cdot 10^{-8}\\text{ C/m}^2$ đặt trong không khí. Điện thế tại điểm $A$ trên trục đĩa, cách tâm đĩa một khoảng $h = 6{,}0\\text{ cm}$ (chọn $V(\\infty)=0$) là:",
        options: [
          "$80\\text{ V}$",
          "$160\\text{ V}$",
          "$200\\text{ V}$",
          "$40\\text{ V}$"
        ],
        answer: 0,
        solution: "Chia đĩa thành các vành khăn mảnh: $V_A = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2 + h^2} - h\\right) = \\dfrac{3{,}544\\cdot 10^{-8}}{2\\cdot 8{,}86\\cdot 10^{-12}}(0{,}10 - 0{,}06) = 2000\\cdot 0{,}04 = 80\\text{ V}$."
      },
      {
        id: 5,
        question: "(ĐH 2.12) Một tụ điện cầu không khí có bán kính hai bản $R_1 = 2{,}0\\text{ cm}$ (bản dương) và $R_2 = 6{,}0\\text{ cm}$ (bản âm), hiệu điện thế giữa hai bản là $U_0 = 1820\\text{ V}$. Một electron bắt đầu chuyển động không vận tốc đầu từ bản ngoài ($r_1 = 6{,}0\\text{ cm}$) đến điểm cách tâm $r_2 = 3{,}0\\text{ cm}$. Vận tốc của electron tại đó là ($m_e = 9{,}10\\cdot 10^{-31}\\text{ kg}$):",
        options: [
          "$1{,}79\\cdot 10^{7}\\text{ m/s}$",
          "$2{,}53\\cdot 10^{7}\\text{ m/s}$",
          "$8{,}94\\cdot 10^{6}\\text{ m/s}$",
          "$1{,}26\\cdot 10^{7}\\text{ m/s}$"
        ],
        answer: 0,
        solution: "Độ chênh điện thế trên quãng đường đi: $\\Delta U = U_0\\dfrac{R_1 R_2}{R_2 - R_1}\\left(\\dfrac{1}{r_2} - \\dfrac{1}{r_1}\\right) = 1820\\cdot\\dfrac{2\\cdot 6}{4}\\left(\\dfrac{1}{3} - \\dfrac{1}{6}\\right) = 910\\text{ V}$. Vậy $v = \\sqrt{\\dfrac{2|e|\\Delta U}{m_e}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 910}{9{,}10\\cdot 10^{-31}}} \\approx 1{,}79\\cdot 10^{7}\\text{ m/s}$."
      },
      {
        id: 6,
        question: "(ĐH 3.6) Giữa hai bản của một tụ điện phẳng diện tích mỗi bản $S = 120\\text{ cm}^2$ có lấp đầy bản thuỷ tinh $\\varepsilon = 6$. Hai bản tụ hút nhau một lực $F = 7{,}974\\cdot 10^{-3}\\text{ N}$. Mật độ điện tích liên kết $\\sigma'$ trên bề mặt thuỷ tinh là:",
        options: [
          "$7{,}00\\cdot 10^{-6}\\text{ C/m}^2$",
          "$8{,}40\\cdot 10^{-6}\\text{ C/m}^2$",
          "$3{,}50\\cdot 10^{-6}\\text{ C/m}^2$",
          "$1{,}40\\cdot 10^{-5}\\text{ C/m}^2$"
        ],
        answer: 0,
        solution: "Từ $F = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 S \\implies E = \\sqrt{\\dfrac{2F}{\\varepsilon\\varepsilon_0 S}}$. Do đó $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = \\dfrac{\\varepsilon - 1}{\\varepsilon}\\sqrt{\\dfrac{2\\varepsilon\\varepsilon_0 F}{S}} = \\dfrac{5}{6}\\sqrt{\\dfrac{2\\cdot 6\\cdot 8{,}86\\cdot 10^{-12}\\cdot 7{,}974\\cdot 10^{-3}}{0{,}012}} \\approx 7{,}00\\cdot 10^{-6}\\text{ C/m}^2$."
      },
      {
        id: 7,
        question: "(ĐH 3.7) Một tụ điện cầu có bán kính hai bản $r = 4{,}0\\text{ cm}$ và $R = 5{,}0\\text{ cm}$. Một nửa không gian giữa hai bản chứa đầy điện môi đồng chất $\\varepsilon = 5$, nửa còn lại là không khí. Điện dung của tụ điện này là:",
        options: [
          "$66{,}8\\text{ pF}$",
          "$133{,}5\\text{ pF}$",
          "$55{,}6\\text{ pF}$",
          "$33{,}4\\text{ pF}$"
        ],
        answer: 0,
        solution: "Hai nửa mặt cầu ghép song song (cùng hiệu điện thế $U$ giữa hai bản): $C = C_1 + C_2 = \\dfrac{2\\pi(\\varepsilon + 1)\\varepsilon_0 R r}{R - r} = \\dfrac{2\\cdot 3{,}14\\cdot 6\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}05\\cdot 0{,}04}{0{,}01} \\approx 66{,}8\\text{ pF}$."
      },
      {
        id: 8,
        question: "(ĐH 3.8) Tụ điện phẳng không khí có khoảng cách giữa hai bản là $d = 5{,}0\\text{ mm}$, điện dung ban đầu là $C_0$. Đưa một tấm điện môi phẳng dày $d_1 = 3{,}0\\text{ mm}$ có $\\varepsilon = 3$ và cùng diện tích $S$ vào song song giữa hai bản tụ. Điện dung mới $C$ của tụ bằng:",
        options: [
          "$\\dfrac{5}{3}C_0$",
          "$3C_0$",
          "$\\dfrac{9}{5}C_0$",
          "$\\dfrac{3}{5}C_0$"
        ],
        answer: 0,
        solution: "Ghép nối tiếp phần không khí dày $(d - d_1)$ và tấm điện môi dày $d_1$: $C = \\dfrac{\\varepsilon_0 S}{(d - d_1) + d_1/\\varepsilon} = \\dfrac{d}{(5 - 3) + 3/3}\\cdot\\dfrac{\\varepsilon_0 S}{d} = \\dfrac{5}{3}C_0$."
      },
      {
        id: 9,
        question: "(ĐH 4.9) Một dây dẫn được uốn thành hình thang cân mang dòng điện $I = 10\\text{ A}$. Tỉ số chiều dài hai đáy bằng $2$, đáy bé dài $l = 12\\text{ cm}$. Giao điểm $A$ của hai cạnh bên kéo dài cách đáy bé một đoạn $b = 8{,}0\\text{ cm}$. Độ lớn cảm ứng từ tại $A$ là:",
        options: [
          "$7{,}50\\ \\mu\\text{T}$",
          "$15{,}0\\ \\mu\\text{T}$",
          "$22{,}5\\ \\mu\\text{T}$",
          "$3{,}75\\ \\mu\\text{T}$"
        ],
        answer: 0,
        solution: "Hai cạnh bên đi qua $A$ không gây từ trường tại $A$. Hai đáy nhìn từ $A$ dưới cùng góc mở nhưng ngược chiều dòng điện và cách $A$ lần lượt $b$ và $2b$: $B_A = B_{\\text{bé}} - B_{\\text{lớn}} = \\dfrac{\\mu_0 I l}{4\\pi b\\sqrt{l^2 + 4b^2}} = \\dfrac{10^{-7}\\cdot 10\\cdot 0{,}12}{0{,}08\\sqrt{0{,}12^2 + 4\\cdot 0{,}08^2}} = 7{,}50\\ \\mu\\text{T}$."
      },
      {
        id: 10,
        question: "(ĐH 4.14) Một vòng dây dẫn tròn đồng chất tiết diện đều được nối với nguồn điện một chiều tại hai điểm $A, B$ chia vòng dây thành hai cung có chiều dài tỉ lệ $1 : 3$. Hai dây dẫn nối vào $A, B$ thẳng dài hướng theo phương bán kính đi qua tâm $O$. Cường độ từ trường tổng hợp tại tâm $O$ bằng:",
        options: [
          "$0$",
          "$\\dfrac{I}{4R}$",
          "$\\dfrac{3I}{8R}$",
          "$\\dfrac{I}{2R}$"
        ],
        answer: 0,
        solution: "Hai dây dẫn hướng qua tâm $O$ không gây từ trường tại $O$. Hai cung $l_1, l_2$ mắc song song nên $\\dfrac{I_1}{I_2} = \\dfrac{R_2}{R_1} = \\dfrac{l_2}{l_1} \\implies I_1 l_1 = I_2 l_2$. Vì $H_1 \\propto I_1\\alpha_1$ và $H_2 \\propto I_2\\alpha_2$ ngược chiều nhau nên $H_1 - H_2 = 0$ với <strong>mọi</strong> vị trí $A, B$!"
      },
      {
        id: 11,
        question: "(ĐH 4.24) Dòng điện $I = 15\\text{ A}$ chạy dọc theo vỏ ống trụ mỏng bán kính $R_2 = 2{,}0\\text{ cm}$ rồi chạy ngược lại qua dây dẫn đặc ở trục có bán kính $R_1 = 1{,}0\\text{ mm}$. Bỏ qua từ trường bên trong phần kim loại. Từ thông gửi qua khoảng không gian giữa dây và vỏ trên MỘT MÉT chiều dài của cáp là:",
        options: [
          "$8{,}99\\ \\mu\\text{Wb}$",
          "$4{,}50\\ \\mu\\text{Wb}$",
          "$3{,}00\\ \\mu\\text{Wb}$",
          "$18{,}0\\ \\mu\\text{Wb}$"
        ],
        answer: 0,
        solution: "Trong khoảng $R_1 < r < R_2$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$. Từ thông trên $l = 1\\text{ m}$: $\\Phi_0 = \\displaystyle\\int_{R_1}^{R_2} \\dfrac{\\mu_0 I}{2\\pi r}\\cdot 1\\cdot dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot 15\\cdot \\ln 20 \\approx 8{,}99\\cdot 10^{-6}\\text{ Wb}$."
      },
      {
        id: 12,
        question: "(ĐH 4.29) Một sợi dây dẫn dài $s = 47{,}1\\text{ cm}$ được uốn thành nửa vòng tròn, mang dòng điện $I = 15\\text{ A}$, đặt trong mặt phẳng vuông góc với các đường sức của từ trường đều $B = 0{,}20\\text{ T}$. Độ lớn lực từ tổng hợp tác dụng lên nửa vòng dây là:",
        options: [
          "$0{,}90\\text{ N}$",
          "$1{,}41\\text{ N}$",
          "$0{,}45\\text{ N}$",
          "$0\\text{ N}$"
        ],
        answer: 0,
        solution: "Lực từ tác dụng lên đường dây cong trong từ trường đều bằng lực tác dụng lên đoạn dây thẳng nối hai đầu mút (đường kính $2R$ với $R = s/\\pi$): $F = I B (2R) = \\dfrac{2IBs}{\\pi} = \\dfrac{2\\cdot 15\\cdot 0{,}20\\cdot 0{,}471}{3{,}14} = 0{,}90\\text{ N}$."
      },
      {
        id: 13,
        question: "(ĐH 4.35) Hai dây dẫn thẳng dài vô hạn đặt song song mang cùng dòng điện $I$ cùng chiều. Để kéo hai dây ra xa tới khoảng cách gấp đôi ban đầu cần thực hiện một công trên mỗi mét chiều dài dây là $A_0 = 2{,}77\\cdot 10^{-5}\\text{ J/m}$. Cường độ dòng điện $I$ gần nhất với:",
        options: [
          "$14{,}1\\text{ A}$",
          "$20{,}0\\text{ A}$",
          "$10{,}0\\text{ A}$",
          "$28{,}3\\text{ A}$"
        ],
        answer: 0,
        solution: "$A_0 = \\displaystyle\\int_{r_0}^{2r_0} \\dfrac{\\mu_0 I^2}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I^2}{2\\pi}\\ln 2 \\implies I = \\sqrt{\\dfrac{2\\pi A_0}{\\mu_0\\ln 2}} = \\sqrt{\\dfrac{2{,}77\\cdot 10^{-5}}{2\\cdot 10^{-7}\\cdot 0{,}693}} \\approx 14{,}1\\text{ A}$."
      },
      {
        id: 14,
        question: "(ĐH 5.7) Một thanh kim loại thẳng dài $l = 1{,}0\\text{ m}$ quay đều với tốc độ góc $\\omega = 20\\text{ rad/s}$ trong từ trường đều $B = 0{,}05\\text{ T}$. Trục quay vuông góc với thanh, song song với $\\vec{B}$ và cách một đầu thanh đoạn $l_1 = 20\\text{ cm}$. Độ lớn hiệu điện thế giữa hai đầu thanh là:",
        options: [
          "$0{,}30\\text{ V}$",
          "$0{,}50\\text{ V}$",
          "$0{,}34\\text{ V}$",
          "$0{,}16\\text{ V}$"
        ],
        answer: 0,
        solution: "Hai đoạn $l_1 = 0{,}2\\text{ m}$ và $l_2 = 0{,}8\\text{ m}$ sinh suất điện động cùng hướng vào (hoặc ra khỏi) trục quay $O$: $|U_{AB}| = |U_{OB} - U_{OA}| = \\dfrac{1}{2}B\\omega(l_2^2 - l_1^2) = \\dfrac{1}{2}\\cdot 0{,}05\\cdot 20\\cdot (0{,}64 - 0{,}04) = 0{,}30\\text{ V}$."
      },
      {
        id: 15,
        question: "(ĐH 5.12) Một cuộn dây dẹt gồm $N = 40$ vòng, diện tích mỗi vòng $S = 2{,}5\\text{ cm}^2$, đặt vuông góc với đường sức giữa hai cực nam châm điện và nối kín với điện kế xung kích (tổng điện trở toàn mạch $R = 1000\\ \\Omega$). Khi rút nhanh cuộn dây ra khỏi từ trường, điện lượng phóng qua điện kế là $q = 1{,}5\\ \\mu\\text{C}$. Cảm ứng từ $B$ giữa hai cực nam châm là:",
        options: [
          "$0{,}15\\text{ T}$",
          "$0{,}30\\text{ T}$",
          "$0{,}06\\text{ T}$",
          "$1{,}50\\text{ T}$"
        ],
        answer: 0,
        solution: "Điện lượng cảm ứng: $q = \\displaystyle\\int I\\,dt = \\dfrac{|\\Delta\\Phi_m|}{R} = \\dfrac{NBS}{R} \\implies B = \\dfrac{Rq}{NS} = \\dfrac{1000\\cdot 1{,}5\\cdot 10^{-6}}{40\\cdot 2{,}5\\cdot 10^{-4}} = 0{,}15\\text{ T}$."
      }
    ],
    essays: [
      {
        title: "Câu 1 (Tự luận từ ĐH 3.10 — 2 điểm): Năng lượng điện trường của quả cầu tích điện theo thể tích",
        prompt: [
          "Một điện tích $q$ được phân bố đều trong toàn bộ thể tích của quả cầu điện môi bán kính $R$, hằng số điện môi $\\varepsilon$ (bên ngoài quả cầu là chân không hoặc cùng môi trường $\\varepsilon$, xét cả trong và ngoài đều có hằng số điện môi $\\varepsilon$ như ĐH 3.10).",
          "a) Dùng định lý O–G tìm cường độ điện trường $E$ tại điểm bên trong ($r < R$) và bên ngoài ($r > R$) quả cầu.",
          "b) Tính năng lượng điện trường $W_1$ bên trong quả cầu và $W_2$ bên ngoài quả cầu.",
          "c) Khi cắt đôi quả cầu thành hai bán cầu rồi để chúng tự đẩy nhau ra xa, tổng năng lượng điện trường tăng hay giảm? Giải thích bằng bảo toàn năng lượng."
        ],
        solution: [
          "a) Dùng mặt cầu Gauss đồng tâm bán kính $r$:<br>• Khi $r < R$: $D\\cdot 4\\pi r^2 = q\\dfrac{r^3}{R^3} \\implies E_1(r) = \\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}$.<br>• Khi $r > R$: $D\\cdot 4\\pi r^2 = q \\implies E_2(r) = \\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}$.",
          "b) Dùng $dW = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 \\cdot 4\\pi r^2\\,dr$:<br>• $W_1 = \\displaystyle\\int_0^R \\dfrac{1}{2}\\varepsilon_0\\varepsilon\\left(\\dfrac{qr}{4\\pi\\varepsilon_0\\varepsilon R^3}\\right)^2 4\\pi r^2\\,dr = \\dfrac{q^2}{40\\pi\\varepsilon_0\\varepsilon R}$.<br>• $W_2 = \\displaystyle\\int_R^\\infty \\dfrac{1}{2}\\varepsilon_0\\varepsilon\\left(\\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r^2}\\right)^2 4\\pi r^2\\,dr = \\dfrac{q^2}{8\\pi\\varepsilon_0\\varepsilon R}$ (gấp $5$ lần $W_1$!). Tổng $W = W_1 + W_2 = \\dfrac{3q^2}{20\\pi\\varepsilon_0\\varepsilon R}$.",
          "c) Hai bán cầu tích điện cùng dấu nên lực tĩnh điện đẩy chúng ra xa sinh công dương ($A > 0$) chuyển thành động năng. Theo bảo toàn năng lượng: $W_{\\text{trước}} = W_{\\text{sau}} + A \\implies W_{\\text{sau}} < W_{\\text{trước}}$ (năng lượng điện trường <strong>giảm</strong>)."
        ]
      },
      {
        title: "Câu 2 (Tự luận từ ĐH 4.20 & 4.34 — 2 điểm): Khung dây mang dòng điện cạnh dòng thẳng dài",
        prompt: [
          "Một dây dẫn thẳng dài vô hạn mang dòng điện $I_1 = 30\\text{ A}$. Đặt trong cùng mặt phẳng một khung dây vuông cứng cạnh $a = 20\\text{ mm}$ mang dòng điện $I_2 = 2{,}0\\text{ A}$. Trục đối xứng song song với dây thẳng đi qua trung điểm hai cạnh đối diện cách dây thẳng một đoạn $b = 30\\text{ mm}$.",
          "a) Tính độ lớn lực từ tổng hợp $F$ do dòng $I_1$ tác dụng lên khung dây.",
          "b) Tính từ thông $\\Phi_0$ do dòng $I_1$ gửi qua khung dây ở vị trí ban đầu.",
          "c) Tính công cần thiết để quay khung một góc $180^\\circ$ xung quanh trục đối xứng nói trên."
        ],
        solution: [
          "a) Hai cạnh vuông góc với dây $I_1$ chịu hai lực đối xứng ngược chiều triệt tiêu nhau. Hai cạnh song song cách dây lần lượt $b - a/2 = 20\\text{ mm}$ và $b + a/2 = 40\\text{ mm}$: $F = \\left(\\dfrac{\\mu_0 I_1}{2\\pi(b - a/2)} - \\dfrac{\\mu_0 I_1}{2\\pi(b + a/2)}\\right)I_2 a = \\dfrac{\\mu_0 I_1 I_2 a^2}{2\\pi(b^2 - a^2/4)} = 6{,}0\\cdot 10^{-6}\\text{ N}$.",
          "b) Chia khung thành các dải mảnh $dS = a\\,dx$: $\\Phi_0 = \\displaystyle\\int_{b-a/2}^{b+a/2} \\dfrac{\\mu_0 I_1}{2\\pi x}a\\,dx = \\dfrac{\\mu_0 I_1 a}{2\\pi}\\ln\\dfrac{2b+a}{2b-a} = 2\\cdot 10^{-7}\\cdot 30\\cdot 0{,}02\\cdot\\ln 2 \\approx 8{,}32\\cdot 10^{-8}\\text{ Wb}$.",
          "c) Khi quay $180^\\circ$, từ thông đổi dấu từ $+\\Phi_0$ sang $-\\Phi_0$ ($|\\Delta\\Phi| = 2\\Phi_0$). Công cần thực hiện: $A = I_2|\\Delta\\Phi| = 2 I_2 \\Phi_0 = \\dfrac{\\mu_0 I_1 I_2 a}{\\pi}\\ln\\dfrac{2b+a}{2b-a} \\approx 3{,}33\\cdot 10^{-7}\\text{ J}$."
        ]
      }
    ]
  },

  // =====================================================================
  // ĐỀ 6 — ĐỀ TỰ TẠO MỞ RỘNG B (Cảm ứng, Trường ĐT, Dao động & Sóng Ch.5–10)
  // =====================================================================
  {
    id: "de6-dh-b",
    title: "Đề 6 — Đề Mở Rộng B (Cảm ứng, Maxwell, RLC & Sóng ĐT)",
    shortTitle: "Đề 6 • Định hướng B",
    badge: "15 TN + 2 Tự luận",
    mcqPoints: 6,
    essayPoints: 4,
    durationMinutes: 90,
    sourceNote: "Đề tự biên soạn bao phủ trọn vẹn nửa sau học phần từ Bài tập định hướng Ch.5, 7, 8, 10: hỗ cảm khung quay 5.3, mở khoá mạch RL 5.14, dòng dịch trong kim loại 7.5–7.6, tắt dần RLC 8.26–8.30 và sóng điện từ 10.20–10.21.",
    mcqs: [
      {
        id: 1,
        question: "(ĐH 5.3) Tại tâm của khung dây tròn phẳng lớn gồm $N_1 = 40$ vòng, bán kính $R = 20\\text{ cm}$ mang dòng điện không đổi $I = 5{,}0\\text{ A}$, đặt một khung dây nhỏ gồm $N_2 = 100$ vòng, diện tích mỗi vòng $S = 2{,}0\\text{ cm}^2$. Cho khung nhỏ quay đều quanh một đường kính của khung lớn với tần số $n = 50\\text{ vòng/s}$. Biên độ suất điện động cảm ứng trong khung nhỏ là:",
        options: [
          "$3{,}94\\text{ mV}$",
          "$7{,}89\\text{ mV}$",
          "$0{,}63\\text{ mV}$",
          "$39{,}4\\text{ mV}$"
        ],
        answer: 0,
        solution: "Từ trường tại tâm khung lớn: $B = \\dfrac{\\mu_0 N_1 I}{2R}$. Do $S \\ll \\pi R^2$, từ thông qua khung nhỏ là $\\Phi = N_2 B S\\cos(2\\pi n t) \\implies \\mathcal{E}_{c\\max} = N_2 S\\cdot\\dfrac{\\mu_0 N_1 I}{2R}\\cdot 2\\pi n = \\dfrac{4\\cdot 3{,}14\\cdot 10^{-7}\\cdot 40\\cdot 5\\cdot 100\\cdot 2\\cdot 10^{-4}\\cdot 2\\cdot 3{,}14\\cdot 50}{2\\cdot 0{,}20} \\approx 3{,}94\\text{ mV}$."
      },
      {
        id: 2,
        question: "(ĐH 5.4) Trong cùng mặt phẳng với dòng điện thẳng dài vô hạn $I = 25\\text{ A}$, đặt hai thanh ray kim loại song song với dòng điện, thanh ray gần hơn cách dây $x_0 = 1{,}0\\text{ cm}$, hai thanh ray cách nhau $l = 30\\text{ cm}$. Một thanh dẫn thẳng dài $l$ trượt đều dọc theo hai ray với vận tốc $v = 4{,}0\\text{ m/s}$ (song song dây $I$). Độ lớn hiệu điện thế cảm ứng giữa hai đầu thanh trượt là:",
        options: [
          "$68{,}7\\ \\mu\\text{V}$",
          "$34{,}3\\ \\mu\\text{V}$",
          "$20{,}0\\ \\mu\\text{V}$",
          "$137\\ \\mu\\text{V}$"
        ],
        answer: 0,
        solution: "Chia thanh thành phần tử $dx$ cách dây đoạn $x$: $d\\mathcal{E} = B(x)v\\,dx = \\dfrac{\\mu_0 I v}{2\\pi x}\\,dx \\implies U = \\displaystyle\\int_{x_0}^{x_0+l} \\dfrac{\\mu_0 I v}{2\\pi x}\\,dx = \\dfrac{\\mu_0 I v}{2\\pi}\\ln\\dfrac{x_0+l}{x_0} = 2\\cdot 10^{-7}\\cdot 25\\cdot 4\\cdot\\ln 31 \\approx 68{,}7\\ \\mu\\text{V}$."
      },
      {
        id: 3,
        question: "(ĐH 5.14) Một cuộn dây có độ tự cảm $L = 4{,}0\\text{ H}$ và điện trở thuần $R = 100\\ \\Omega$ được mắc song song với điện trở $R_1 = 400\\ \\Omega$, rồi nối qua khoá $K$ vào nguồn một chiều $U = 100\\text{ V}$. Sau khi dòng điện đã ổn định, người ta ngắt khoá $K$. Hiệu điện thế giữa hai đầu điện trở $R_1$ tại thời điểm $\\tau = 2{,}0\\text{ ms}$ sau khi ngắt khoá $K$ là:",
        options: [
          "$311{,}5\\text{ V}$",
          "$400{,}0\\text{ V}$",
          "$77{,}9\\text{ V}$",
          "$100{,}0\\text{ V}$"
        ],
        answer: 0,
        solution: "Trước khi ngắt $K$, dòng qua cuộn dây là $I_0 = U/R = 1{,}0\\text{ A}$. Sau khi ngắt $K$, cuộn dây khép mạch qua $R_1$: $-L\\dfrac{dI}{dt} = (R + R_1)I \\implies I(t) = I_0 e^{-(R+R_1)t/L}$. Tại $\\tau = 0{,}002\\text{ s}$: $U_{AB} = I(\\tau)R_1 = 1{,}0\\cdot 400\\cdot e^{-500\\cdot 0{,}002/4} = 400\\cdot e^{-0{,}25} \\approx 311{,}5\\text{ V}$."
      },
      {
        id: 4,
        question: "(ĐH 5.17) Một ống dây thẳng không lõi sắt có đường kính $D = 5{,}0\\text{ cm}$, độ tự cảm $L = 1{,}57\\text{ mH}$, được quấn sát nhau chỉ một lớp bằng dây dẫn có đường kính tổng cộng $d = 0{,}50\\text{ mm}$. Tổng số vòng dây $N$ của ống dây xấp xỉ là:",
        options: [
          "$319\\text{ vòng}$",
          "$159\\text{ vòng}$",
          "$637\\text{ vòng}$",
          "$500\\text{ vòng}$"
        ],
        answer: 0,
        solution: "Quấn sát 1 lớp nên chiều dài ống $l = Nd$. Từ $L = \\mu_0\\dfrac{N^2 S}{Nd} = \\mu_0\\dfrac{N\\pi D^2}{4d} \\implies N = \\dfrac{4Ld}{\\mu_0\\pi D^2} = \\dfrac{4\\cdot 1{,}57\\cdot 10^{-3}\\cdot 0{,}5\\cdot 10^{-3}}{4\\cdot 3{,}14\\cdot 10^{-7}\\cdot 3{,}14\\cdot 0{,}05^2} \\approx 319\\text{ vòng}$."
      },
      {
        id: 5,
        question: "(ĐH 5.23) Một ống dây thẳng dài $l = 40\\text{ cm}$, diện tích tiết diện ngang $S = 5{,}0\\text{ cm}^2$, độ tự cảm $L = 0{,}40\\text{ mH}$. Để mật độ năng lượng từ trường bên trong ống dây đạt $w_m = 0{,}90\\text{ J/m}^3$, cường độ dòng điện chạy qua ống dây phải bằng:",
        options: [
          "$0{,}95\\text{ A}$",
          "$0{,}67\\text{ A}$",
          "$1{,}34\\text{ A}$",
          "$0{,}90\\text{ A}$"
        ],
        answer: 0,
        solution: "$w_m = \\dfrac{W_m}{V} = \\dfrac{\\frac{1}{2}LI^2}{Sl} \\implies I = \\sqrt{\\dfrac{2Slw_m}{L}} = \\sqrt{\\dfrac{2\\cdot 5\\cdot 10^{-4}\\cdot 0{,}40\\cdot 0{,}90}{0{,}40\\cdot 10^{-3}}} = \\sqrt{0{,}90} \\approx 0{,}95\\text{ A}$."
      },
      {
        id: 6,
        question: "(ĐH 7.5) Cho dòng điện xoay chiều $i = 2{,}9\\cos(100\\pi t)\\text{ A}$ chạy qua dây đồng tiết diện $S = 1{,}0\\text{ mm}^2$, điện dẫn suất $\\sigma = 5{,}8\\cdot 10^{7}\\ (\\Omega\\cdot\\text{m})^{-1}$ (coi $\\varepsilon = 1$). Biên độ mật độ dòng điện dịch xuất hiện bên trong dây đồng là:",
        options: [
          "$1{,}39\\cdot 10^{-10}\\text{ A/m}^2$",
          "$2{,}78\\cdot 10^{-10}\\text{ A/m}^2$",
          "$4{,}43\\cdot 10^{-13}\\text{ A/m}^2$",
          "$1{,}39\\cdot 10^{-7}\\text{ A/m}^2$"
        ],
        answer: 0,
        solution: "$E_0 = \\dfrac{j_0}{\\sigma} = \\dfrac{I_0}{\\sigma S} = \\dfrac{2{,}9}{5{,}8\\cdot 10^7\\cdot 10^{-6}} = 0{,}05\\text{ V/m}$. Vậy $j_{d\\max} = \\varepsilon_0\\omega E_0 = 8{,}86\\cdot 10^{-12}\\cdot 100\\cdot 3{,}14\\cdot 0{,}05 \\approx 1{,}39\\cdot 10^{-10}\\text{ A/m}^2$."
      },
      {
        id: 7,
        question: "(ĐH 7.6) Phóng dòng điện cao tần vào một thanh kim loại có điện dẫn suất $\\sigma = 2{,}215\\cdot 10^{7}\\ (\\Omega\\cdot\\text{m})^{-1}$ ($\\varepsilon = 1$), người ta thấy mật độ dòng điện dẫn cực đại gấp $2{,}5\\cdot 10^{7}$ lần mật độ dòng điện dịch cực đại. Chu kỳ biến đổi $T$ của dòng điện cao tần là:",
        options: [
          "$6{,}28\\cdot 10^{-11}\\text{ s}$",
          "$3{,}14\\cdot 10^{-11}\\text{ s}$",
          "$6{,}28\\cdot 10^{-8}\\text{ s}$",
          "$1{,}00\\cdot 10^{-10}\\text{ s}$"
        ],
        answer: 0,
        solution: "$\\dfrac{j_{\\max}}{j_{d\\max}} = \\dfrac{\\sigma}{\\varepsilon_0\\omega} = \\dfrac{\\sigma T}{2\\pi\\varepsilon_0} \\implies T = \\dfrac{2\\pi\\varepsilon_0}{\\sigma}\\cdot\\dfrac{j_{\\max}}{j_{d\\max}} = \\dfrac{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2{,}5\\cdot 10^7}{2{,}215\\cdot 10^7} = 6{,}28\\cdot 10^{-11}\\text{ s}$."
      },
      {
        id: 8,
        question: "(ĐH 8.25) Mạch dao động $LC$ lý tưởng gồm cuộn cảm $L = 8{,}0\\cdot 10^{-5}\\text{ H}$ (có $Z = 24$ vòng dây giống nhau) và tụ điện $C = 2{,}0\\cdot 10^{-5}\\text{ F}$. Hiệu điện thế cực đại trên tụ là $U_0 = 90\\text{ V}$. Giá trị cực đại của từ thông gửi qua MỘT vòng dây của cuộn cảm là:",
        options: [
          "$150\\ \\mu\\text{Wb}$",
          "$3{,}6\\text{ mWb}$",
          "$75\\ \\mu\\text{Wb}$",
          "$300\\ \\mu\\text{Wb}$"
        ],
        answer: 0,
        solution: "Bảo toàn năng lượng: $\\dfrac{1}{2}LI_0^2 = \\dfrac{1}{2}CU_0^2 \\implies LI_0 = U_0\\sqrt{LC}$. Từ thông qua 1 vòng cực đại là $\\Phi_{1\\max} = \\dfrac{LI_0}{Z} = \\dfrac{U_0\\sqrt{LC}}{Z} = \\dfrac{90\\sqrt{8\\cdot 10^{-5}\\cdot 2\\cdot 10^{-5}}}{24} = 1{,}5\\cdot 10^{-4}\\text{ Wb} = 150\\ \\mu\\text{Wb}$."
      },
      {
        id: 9,
        question: "(ĐH 8.26) Một mạch dao động $RLC$ nối tiếp có $C = 0{,}25\\ \\mu\\text{F}$, $L = 1{,}0\\cdot 10^{-2}\\text{ H}$ và điện trở nhỏ $R = 4{,}0\\ \\Omega$. Sau thời gian đúng một chu kỳ dao động, biên độ hiệu điện thế trên hai bản tụ giảm đi bao nhiêu lần?",
        options: [
          "$1{,}065\\text{ lần}$",
          "$1{,}134\\text{ lần}$",
          "$1{,}032\\text{ lần}$",
          "$2{,}000\\text{ lần}$"
        ],
        answer: 0,
        solution: "$\\beta = \\dfrac{R}{2L} = 200\\text{ s}^{-1}$, $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = 2\\cdot 10^4\\text{ rad/s} \\gg \\beta \\implies T \\approx 2\\pi\\sqrt{LC} = 3{,}14\\cdot 10^{-4}\\text{ s}$. Tỉ số giảm biên độ sau 1 chu kỳ: $\\dfrac{U(t)}{U(t+T)} = e^{\\beta T} = e^{200\\cdot 3{,}14\\cdot 10^{-4}} = e^{0{,}0628} \\approx 1{,}065\\text{ lần}$."
      },
      {
        id: 10,
        question: "(ĐH 8.27) Mạch dao động tắt dần có $L = 2{,}0\\cdot 10^{-4}\\text{ H}$, $C = 8{,}0\\cdot 10^{-10}\\text{ F}$ và giảm lượng loga $\\delta = 0{,}010$. Thời gian để NĂNG LƯỢNG điện từ trong mạch giảm đi $99\\%$ (chỉ còn $1\\%$ ban đầu) là:",
        options: [
          "$0{,}58\\text{ ms}$",
          "$1{,}16\\text{ ms}$",
          "$0{,}29\\text{ ms}$",
          "$2{,}30\\text{ ms}$"
        ],
        answer: 0,
        solution: "Năng lượng tỉ lệ với bình phương biên độ: $\\dfrac{W(t)}{W_0} = e^{-2\\beta t} = 0{,}01$. Vì $\\delta = \\beta T \\approx 2\\pi\\beta\\sqrt{LC}$, suy ra $t = \\dfrac{-\\ln(0{,}01)\\cdot \\pi\\sqrt{LC}}{\\delta} = \\dfrac{4{,}605\\cdot 3{,}14\\cdot 4\\cdot 10^{-7}}{0{,}010} \\approx 5{,}78\\cdot 10^{-4}\\text{ s} \\approx 0{,}58\\text{ ms}$."
      },
      {
        id: 11,
        question: "(ĐH 8.28) Đặt nguồn xoay chiều có biên độ suất điện động $\\mathcal{E}_0 = 100\\text{ V}$, tần số $f = 50\\text{ Hz}$ vào mạch $RLC$ nối tiếp có $R = 60\\ \\Omega$, $L = 0{,}50\\text{ H}$, $C = 50\\ \\mu\\text{F}$. Biên độ cường độ dòng điện cưỡng bức trong mạch là:",
        options: [
          "$0{,}90\\text{ A}$",
          "$1{,}67\\text{ A}$",
          "$0{,}64\\text{ A}$",
          "$1{,}25\\text{ A}$"
        ],
        answer: 0,
        solution: "$\\Omega = 2\\pi f = 314\\text{ rad/s} \\implies Z_L = 157\\ \\Omega$, $Z_C = \\dfrac{1}{314\\cdot 50\\cdot 10^{-6}} \\approx 63{,}7\\ \\Omega$. Vậy $I_0 = \\dfrac{\\mathcal{E}_0}{\\sqrt{R^2 + (Z_L - Z_C)^2}} = \\dfrac{100}{\\sqrt{60^2 + 93{,}3^2}} \\approx 0{,}90\\text{ A}$."
      },
      {
        id: 12,
        question: "(ĐH 8.29) Một mạch dao động có $L = 4{,}0\\cdot 10^{-5}\\text{ H}$, $C = 1{,}6\\cdot 10^{-5}\\text{ F}$, điện trở $R = 2{,}0\\ \\Omega$ (tắt dần yếu). Để duy trì dao động không tắt với hiệu điện thế cực đại trên tụ là $U_0 = 1{,}0\\text{ V}$, công suất trung bình cần cung cấp bù cho mạch là:",
        options: [
          "$0{,}40\\text{ W}$",
          "$0{,}80\\text{ W}$",
          "$0{,}20\\text{ W}$",
          "$1{,}60\\text{ W}$"
        ],
        answer: 0,
        solution: "$I_0 \\approx U_0\\sqrt{\\dfrac{C}{L}} \\implies P = \\dfrac{1}{2}I_0^2 R = \\dfrac{U_0^2 C R}{2L} = \\dfrac{1{,}0^2\\cdot 1{,}6\\cdot 10^{-5}\\cdot 2{,}0}{2\\cdot 4{,}0\\cdot 10^{-5}} = 0{,}40\\text{ W}$."
      },
      {
        id: 13,
        question: "(ĐH 8.30) Cho mạch $RLC$ nối tiếp gồm cuộn cảm $L = 4{,}0\\text{ mH}$ và tụ điện $C = 1{,}0\\ \\mu\\text{F}$. Trong mạch chỉ xảy ra dao động điện từ tắt dần khi điện trở $R$ của mạch nhỏ hơn giá trị tới hạn $R_{\\text{gh}}$ bằng:",
        options: [
          "$126{,}5\\ \\Omega$",
          "$63{,}2\\ \\Omega$",
          "$253{,}0\\ \\Omega$",
          "$40{,}0\\ \\Omega$"
        ],
        answer: 0,
        solution: "Điều kiện có dao động tắt dần: $\\omega_0 > \\beta \\iff \\dfrac{1}{\\sqrt{LC}} > \\dfrac{R}{2L} \\iff R < 2\\sqrt{\\dfrac{L}{C}} = 2\\sqrt{\\dfrac{4{,}0\\cdot 10^{-3}}{1{,}0\\cdot 10^{-6}}} \\approx 126{,}5\\ \\Omega$."
      },
      {
        id: 14,
        question: "(ĐH 10.20) Một mạch phát sóng điện từ có điện dung $C = 400\\text{ pF}$ và độ tự cảm $L = 0{,}25\\text{ mH}$. Bước sóng điện từ trong chân không ($c = 3{,}00\\cdot 10^8\\text{ m/s}$) mà mạch phát ra gần nhất với:",
        options: [
          "$596\\text{ m}$",
          "$298\\text{ m}$",
          "$1884\\text{ m}$",
          "$188\\text{ m}$"
        ],
        answer: 0,
        solution: "$\\lambda = cT = 2\\pi c\\sqrt{LC} = 2\\cdot 3{,}14\\cdot 3{,}00\\cdot 10^8\\sqrt{400\\cdot 10^{-12}\\cdot 0{,}25\\cdot 10^{-3}} \\approx 596\\text{ m}$."
      },
      {
        id: 15,
        question: "(ĐH 10.21) Mạch thu sóng gồm cuộn cảm $L = 2{,}5\\cdot 10^{-4}\\text{ H}$ ghép với tụ điện phẳng có diện tích bản $S = 100\\text{ cm}^2$, khoảng cách giữa hai bản $d = 0{,}443\\text{ mm}$, chứa đầy điện môi $\\varepsilon$. Biết mạch cộng hưởng với sóng điện từ có bước sóng $\\lambda = 942\\text{ m}$ trong chân không. Hằng số điện môi $\\varepsilon$ là:",
        options: [
          "$5{,}0$",
          "$2{,}5$",
          "$6{,}0$",
          "$10{,}0$"
        ],
        answer: 0,
        solution: "Từ $\\lambda = 2\\pi c\\sqrt{LC} \\implies C = \\dfrac{\\lambda^2}{4\\pi^2 c^2 L} = \\dfrac{942^2}{4\\cdot 3{,}14^2\\cdot 9\\cdot 10^{16}\\cdot 2{,}5\\cdot 10^{-4}} = 1{,}00\\cdot 10^{-9}\\text{ F}$. Điện dung khi không khí: $C_0 = \\dfrac{\\varepsilon_0 S}{d} = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 0{,}01}{4{,}43\\cdot 10^{-4}} = 2{,}00\\cdot 10^{-10}\\text{ F} \\implies \\varepsilon = \\dfrac{C}{C_0} = 5{,}0$."
      }
    ],
    essays: [
      {
        title: "Câu 1 (Lý thuyết — 2 điểm): Năng lượng từ trường & Sóng điện từ phẳng đơn sắc",
        prompt: [
          "a) Từ hiện tượng tự cảm trong mạch $RL$, dẫn ra công thức năng lượng từ trường $W_m = \\dfrac{1}{2}LI^2$ và mật độ năng lượng từ trường $w_m = \\dfrac{1}{2}BH$.",
          "b) Nêu các tính chất cơ bản của sóng điện từ phẳng, đơn sắc (quan hệ phương, chiều, pha và biên độ giữa $\\vec{E}, \\vec{H}, \\vec{v}$).",
          "c) Viết biểu thức mật độ năng lượng sóng điện từ và vectơ mật độ năng thông sóng (vectơ Poynting)."
        ],
        solution: [
          "a) Trong mạch $RL$: $\\xi = Ri + L\\dfrac{di}{dt} \\implies \\xi i\\,dt = Ri^2\\,dt + Li\\,di$. Phần năng lượng tích luỹ thành từ trường là $dW_m = Li\\,di \\implies W_m = \\displaystyle\\int_0^I Li\\,di = \\dfrac{1}{2}LI^2$. Với ống dây dài ($L = \\mu_0\\mu n_0^2 V$, $H = n_0 I$, $B = \\mu_0\\mu H$): $w_m = \\dfrac{W_m}{V} = \\dfrac{1}{2}\\mu_0\\mu H^2 = \\dfrac{1}{2}BH$.",
          "b) Sóng điện từ là sóng ngang: $\\vec{E} \\perp \\vec{H} \\perp \\vec{v}$, bộ ba $(\\vec{E}, \\vec{H}, \\vec{v})$ theo thứ tự lập thành <strong>tam diện thuận</strong>; $\\vec{E}$ và $\\vec{H}$ luôn dao động <strong>cùng pha</strong> và liên hệ qua $\\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|$; tốc độ truyền sóng $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$.",
          "c) Do $w_e = w_m$ trong sóng phẳng đơn sắc nên $w = w_e + w_m = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH$. Vectơ Poynting: $\\vec{P} = w\\vec{v} = \\vec{E}\\times\\vec{H}$ (đơn vị $\\text{W/m}^2$)."
        ]
      },
      {
        title: "Câu 2 (Bài toán từ ĐH 8.26 & 8.27 — 2 điểm): Khảo sát mạch dao động điện từ tắt dần RLC",
        prompt: [
          "Một mạch dao động gồm cuộn dây có độ tự cảm $L = 2{,}50\\cdot 10^{-4}\\text{ H}$, tụ điện $C = 1{,}00\\text{ nF}$ và điện trở thuần $R = 1{,}00\\ \\Omega$. Ban đầu tích điện cho tụ đến hiệu điện thế $U_0 = 100\\text{ V}$ rồi cho phóng điện.",
          "a) Kiểm tra điều kiện dao động và tính hệ số tắt dần $\\beta$, tần số góc riêng $\\omega_0$, chu kỳ dao động $T$.",
          "b) Tính giảm lượng loga $\\delta$ và hiệu điện thế cực đại trên tụ sau đúng $10$ chu kỳ.",
          "c) Sau thời gian bao lâu kể từ lúc bắt đầu dao động thì năng lượng điện từ của mạch giảm đi $99\\%$?"
        ],
        solution: [
          "a) $2\\sqrt{L/C} = 2\\sqrt{2{,}5\\cdot 10^{-4}/10^{-9}} = 1000\\ \\Omega > R = 1\\ \\Omega \\implies$ mạch dao động tắt dần yếu. $\\beta = \\dfrac{R}{2L} = 2000\\text{ s}^{-1}$; $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = 2{,}00\\cdot 10^6\\text{ rad/s} \\gg \\beta \\implies \\omega \\approx \\omega_0$, $T = \\dfrac{2\\pi}{\\omega} \\approx 3{,}14\\ \\mu\\text{s}$.",
          "b) Giảm lượng loga: $\\delta = \\beta T = 2000\\cdot 3{,}14\\cdot 10^{-6} = 6{,}28\\cdot 10^{-3}$. Sau $10$ chu kỳ: $U_{10} = U_0 e^{-10\\delta} = 100\\cdot e^{-0{,}0628} \\approx 93{,}9\\text{ V}$.",
          "c) Năng lượng còn $1\\%$: $e^{-2\\beta t} = 0{,}01 \\implies t = \\dfrac{-\\ln(0{,}01)}{2\\beta} = \\dfrac{4{,}605}{4000} \\approx 1{,}15\\cdot 10^{-3}\\text{ s} = 1{,}15\\text{ ms}$."
        ]
      }
    ]
  }
];
