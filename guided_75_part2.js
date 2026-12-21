// PHẦN 2/2: 45 Bài tập tự luận định hướng gốc trong Slide TS. Đỗ Phúc Hải (Chương 4, 5, 7, 8, 10)
// Chương 4 (20 bài) + Chương 5 (12 bài) + Chương 7 (3 bài) + Chương 8 (8 bài) + Chương 10 (2 bài) = 45 bài

const SVG_75_404 = `
<svg viewBox="0 0 290 105" class="question-svg" style="max-width:290px" aria-label="Ba dòng điện thẳng song song tại A, B, C">
  <line x1="36" y1="55" x2="254" y2="55" stroke="currentColor" stroke-width="1.4"/>
  <!-- A: into page (+) -->
  <circle cx="50" cy="55" r="12" fill="var(--surface)" stroke="#2563eb" stroke-width="2"/>
  <line x1="42" y1="47" x2="58" y2="63" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="58" y1="47" x2="42" y2="63" stroke="#2563eb" stroke-width="1.8"/>
  <text x="50" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">I₁ = I</text>
  <text x="50" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">A</text>
  <!-- M -->
  <circle cx="110" cy="55" r="4" fill="#dc2626"/>
  <text x="110" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">M</text>
  <text x="80" y="48" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">x</text>
  <!-- B: into page (+) -->
  <circle cx="145" cy="55" r="12" fill="var(--surface)" stroke="#2563eb" stroke-width="2"/>
  <line x1="137" y1="47" x2="153" y2="63" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="153" y1="47" x2="137" y2="63" stroke="#2563eb" stroke-width="1.8"/>
  <text x="145" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">I₂ = I</text>
  <text x="145" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">B</text>
  <!-- C: out of page (.) -->
  <circle cx="240" cy="55" r="12" fill="var(--surface)" stroke="#0d9488" stroke-width="2"/>
  <circle cx="240" cy="55" r="3" fill="#0d9488"/>
  <text x="240" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488">I₃ = 2I</text>
  <text x="240" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">C</text>
</svg>`;

const SVG_75_405 = `
<svg viewBox="0 0 240 155" class="question-svg" style="max-width:240px" aria-label="Hai dòng điện thẳng vuông góc đồng phẳng">
  <!-- Horizontal I2 -->
  <line x1="22" y1="115" x2="220" y2="115" stroke="#2563eb" stroke-width="2.6"/>
  <polygon points="222,115 212,110 212,120" fill="#2563eb"/>
  <text x="206" y="104" font-size="12" font-weight="700" fill="#2563eb">I₂ = 3A</text>
  <!-- Vertical I1 -->
  <line x1="120" y1="140" x2="120" y2="16" stroke="#dc2626" stroke-width="2.6"/>
  <polygon points="120,12 115,22 125,22" fill="#dc2626"/>
  <text x="90" y="26" font-size="12" font-weight="700" fill="#dc2626">I₁ = 2A</text>
  <!-- Projections -->
  <line x1="70" y1="55" x2="170" y2="55" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"/>
  <line x1="70" y1="55" x2="70" y2="115" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"/>
  <line x1="170" y1="55" x2="170" y2="115" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"/>
  <circle cx="170" cy="55" r="4.5" fill="#dc2626"/>
  <text x="180" y="58" font-size="12" font-weight="700" fill="currentColor">M₁</text>
  <circle cx="70" cy="55" r="4.5" fill="#0d9488"/>
  <text x="45" y="58" font-size="12" font-weight="700" fill="currentColor">M₂</text>
  <text x="126" y="68" font-size="11" fill="currentColor">A</text>
  <text x="166" y="130" font-size="11" fill="currentColor">B</text>
  <text x="66" y="130" font-size="11" fill="currentColor">C</text>
  <text x="126" y="130" font-size="11" fill="currentColor">O</text>
</svg>`;

const SVG_75_514 = `
<svg viewBox="0 0 270 155" class="question-svg" style="max-width:270px" aria-label="Mạch tự cảm RL khi mở khoá K">
  <!-- Outer source loop -->
  <line x1="36" y1="30" x2="108" y2="30" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="110" cy="30" r="3" fill="currentColor"/>
  <circle cx="150" cy="30" r="3" fill="currentColor"/>
  <text x="130" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">U = 120V</text>
  <line x1="152" y1="30" x2="224" y2="30" stroke="currentColor" stroke-width="1.8"/>
  <!-- Switch K -->
  <line x1="224" y1="30" x2="224" y2="46" stroke="currentColor" stroke-width="1.8"/>
  <line x1="224" y1="46" x2="240" y2="62" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="224" cy="66" r="2.8" fill="currentColor"/>
  <text x="245" y="64" font-size="12" font-weight="700" fill="#dc2626">K</text>
  <line x1="224" y1="68" x2="224" y2="128" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="30" x2="36" y2="128" stroke="currentColor" stroke-width="1.8"/>
  <!-- Middle branch (L, R) between A and B -->
  <line x1="36" y1="84" x2="88" y2="84" stroke="#2563eb" stroke-width="2"/>
  <path d="M 88 84 Q 96 68 104 84 Q 112 68 120 84 Q 128 68 136 84 Q 144 68 152 84 Q 160 68 168 84" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="168" y1="84" x2="224" y2="84" stroke="#2563eb" stroke-width="2"/>
  <text x="128" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">R, L</text>
  <text x="22" y="88" font-size="12" font-weight="700" fill="currentColor">A</text>
  <text x="232" y="88" font-size="12" font-weight="700" fill="currentColor">B</text>
  <!-- Bottom branch R1 -->
  <line x1="36" y1="128" x2="96" y2="128" stroke="currentColor" stroke-width="1.8"/>
  <rect x="96" y="119" width="68" height="18" fill="var(--surface)" stroke="currentColor" stroke-width="1.8"/>
  <text x="130" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">R₁</text>
  <line x1="164" y1="128" x2="224" y2="128" stroke="currentColor" stroke-width="1.8"/>
</svg>`;

window.GUIDED_75_PART2 = [
  // ==================== CHƯƠNG 4: TỪ TRƯỜNG KHÔNG ĐỔI (20 BÀI) ====================
  {
    code: "4.4",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.4 — Tìm điểm có từ trường triệt tiêu của ba dòng điện thẳng song song",
    diagram: SVG_75_404,
    prompt: [
      "Ba dòng điện thẳng song song dài vô hạn cắt mặt phẳng vuông góc tại ba điểm thẳng hàng $A, B, C$ với $AB = BC = l = 5\\text{ cm}$. Dòng $I_1 = I$ tại $A$ và $I_2 = I$ tại $B$ cùng hướng vào trong mặt phẳng hình vẽ ($\\otimes$), còn dòng $I_3 = 2I$ tại $C$ hướng ra ngoài ($\\odot$). Tìm trên đoạn $AC$ điểm $M$ có cường độ từ trường tổng hợp bằng không."
    ],
    hint: "Dùng quy tắc nắm tay phải xét chiều các vectơ $\\vec{H}_1, \\vec{H}_2, \\vec{H}_3$ trên hai khoảng $AB$ và $BC$. Trên $BC$ cả ba vectơ đều hướng xuống nên không thể triệt tiêu; chỉ trên $AB$ mới có $\\vec{H}_2$ hướng lên ngược chiều $\\vec{H}_1, \\vec{H}_3$!",
    solution: [
      "Trên đoạn $BC$: $\\vec{H}_1, \\vec{H}_2, \\vec{H}_3$ đều hướng thẳng đứng xuống dưới nên $\\vec{H} \\neq \\vec{0}$.",
      "Trên đoạn $AB$: đặt $AM = x$ ($0 < x < 5\\text{ cm}$), khi đó $\\vec{H}_1, \\vec{H}_3$ hướng xuống còn $\\vec{H}_2$ hướng lên. Điều kiện $\\vec{H} = \\vec{0}$:<br>$H_1 - H_2 + H_3 = 0 \\iff \\dfrac{I}{2\\pi x} - \\dfrac{I}{2\\pi(l - x)} + \\dfrac{2I}{2\\pi(2l - x)} = 0$.",
      "Thay $l = 5\\text{ cm}$: $\\dfrac{1}{x} - \\dfrac{1}{5 - x} + \\dfrac{2}{10 - x} = 0 \\iff (5 - x)(10 - x) - x(10 - x) + 2x(5 - x) = 0 \\iff 50 - 15x = 0 \\implies x = \\dfrac{50}{15} \\approx 3{,}33\\text{ cm}$ (nằm trên đoạn $AB$, cách $A$ $3{,}33\\text{ cm}$)."
    ]
  },
  {
    code: "4.5",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.5 — Hai dòng điện thẳng dài vô hạn đặt vuông góc đồng phẳng",
    diagram: SVG_75_405,
    prompt: [
      "Hai dòng điện thẳng dài vô hạn đặt vuông góc với nhau trong cùng một mặt phẳng (dòng $I_1 = 2\\text{ A}$ hướng dọc trục tung lên trên, dòng $I_2 = 3\\text{ A}$ hướng dọc trục hoành sang phải). Xác định vectơ cường độ từ trường tổng hợp tại hai điểm $M_1$ (ở góc phần tư I) và $M_2$ (ở góc phần tư II), biết $AM_1 = AM_2 = 1\\text{ cm}$ và $BM_1 = CM_2 = 2\\text{ cm}$."
    ],
    hint: "Dùng quy tắc nắm tay phải: dòng $I_1$ gây từ trường đi vào ($\\otimes$) ở bên phải ($M_1$) và đi ra ($\\odot$) ở bên trái ($M_2$); dòng $I_2$ gây từ trường đi ra ($\\odot$) ở phía trên trục hoành (cả $M_1$ và $M_2$).",
    solution: [
      "Tại $M_1$: $\\vec{H}_1$ hướng vào trong ($\\otimes$) còn $\\vec{H}_2$ hướng ra ngoài ($\\odot$). Ta có $H_1 = \\dfrac{I_1}{2\\pi\\cdot AM_1} = \\dfrac{2}{2\\pi\\cdot 0{,}01} = \\dfrac{100}{\\pi}\\text{ A/m}$, $H_2 = \\dfrac{I_2}{2\\pi\\cdot BM_1} = \\dfrac{3}{2\\pi\\cdot 0{,}02} = \\dfrac{75}{\\pi}\\text{ A/m}$.<br>Vì $H_1 > H_2$ nên $\\vec{H}_{M_1}$ hướng vuông góc vào trong mặt phẳng hình vẽ với độ lớn $H_{M_1} = H_1 - H_2 = \\dfrac{25}{\\pi} \\approx 7{,}96\\text{ A/m}$.",
      "Tại $M_2$: cả $\\vec{H}_1'$ và $\\vec{H}_2'$ đều hướng vuông góc từ trong ra ngoài ($\\odot$), nên:<br>$H_{M_2} = H_1' + H_2' = \\dfrac{100}{\\pi} + \\dfrac{75}{\\pi} = \\dfrac{175}{\\pi} \\approx 55{,}73\\text{ A/m}$ (hướng từ trong ra ngoài)."
    ]
  },
  {
    code: "4.9",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.9 — Cảm ứng từ của khung dây hình thang cân",
    prompt: [
      "Một dây dẫn được uốn thành hình thang cân, có dòng điện cường độ $I = 6{,}28\\text{ A}$ chạy qua. Tỉ số chiều dài hai đáy bằng $2$. Tìm cảm ứng từ tại điểm $A$ là giao điểm của đường kéo dài hai cạnh bên, biết đáy bé của hình thang là $l = 20\\text{ cm}$ và khoảng cách từ $A$ tới đáy bé là $b = 5\\text{ cm}$."
    ],
    hint: "Hai cạnh bên kéo dài đi qua $A$ nên không gây từ trường tại $A$ ($d\\vec{l}\\times\\vec{r} = \\vec{0}$). Hai đáy nhìn từ $A$ dưới cùng một góc mở (cùng $\\cos\\theta_1$) nhưng dòng điện ngược chiều nhau và cách $A$ lần lượt là $b$ và $2b$!",
    solution: [
      "Hai cạnh bên có đường kéo dài đi qua $A$ nên cảm ứng từ của chúng tại $A$ bằng $0$.",
      "Hai đáy song song có dòng điện ngược chiều và cùng góc nhìn từ $A$ ($\\cos\\theta_2 = -\\cos\\theta_1$, với $\\cos\\theta_1 = \\dfrac{l/2}{\\sqrt{(l/2)^2 + b^2}} = \\dfrac{l}{\\sqrt{l^2 + 4b^2}}$), cách $A$ các khoảng $b$ và $2b$:",
      "$B_A = B_{\\text{đáy bé}} - B_{\\text{đáy lớn}} = \\dfrac{\\mu_0 I (2\\cos\\theta_1)}{4\\pi b} - \\dfrac{\\mu_0 I (2\\cos\\theta_1)}{4\\pi (2b)} = \\dfrac{\\mu_0 I\\cos\\theta_1}{4\\pi b} = \\dfrac{\\mu_0 I l}{4\\pi b\\sqrt{l^2 + 4b^2}}$.",
      "Thay số: $B_A = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 6{,}28\\cdot 0{,}20}{4\\pi\\cdot 0{,}05\\sqrt{0{,}20^2 + 4\\cdot 0{,}05^2}} \\approx 11{,}23\\cdot 10^{-6}\\text{ T} = 11{,}23\\ \\mu\\text{T}$."
    ]
  },
  {
    code: "4.10",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "CK 20232",
    title: "Bài 4.10 — Dây dẫn dài vô hạn uốn thành một góc vuông",
    prompt: [
      "Một dây dẫn dài vô hạn được uốn thành một góc vuông $xOy$, trên có dòng điện $I = 20\\text{ A}$ chạy qua. Tìm:",
      "a) Cường độ từ trường tại điểm $A$ nằm trên một cạnh góc vuông (tia $Ox$) và cách đỉnh $O$ một đoạn $OA = 2\\text{ cm}$.",
      "b) Cường độ từ trường tại điểm $B$ nằm trên phân giác trong của góc vuông và cách đỉnh $O$ một đoạn $OB = 10\\text{ cm}$."
    ],
    hint: "Dùng công thức đoạn dòng thẳng $H = \\dfrac{I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$. Tại $A$ chỉ có nửa dây $yO$ gây từ trường ($\\theta_1 = 0, \\theta_2 = \\pi/2$). Tại $B$, khoảng cách tới mỗi cạnh là $R = OB/\\sqrt{2}$ và hai nhánh gây từ trường cùng chiều.",
    solution: [
      "a) Điểm $A$ nằm trên trục nhánh $Ox$ nên $H_{Ox}(A) = 0$. Nhánh nửa vô hạn $yO$ cách $A$ đoạn $R = OA = 0{,}02\\text{ m}$, có $\\theta_1 = 0$, $\\theta_2 = \\pi/2$:<br>$H_A = \\dfrac{I(\\cos 0 - \\cos\\frac{\\pi}{2})}{4\\pi\\cdot OA} = \\dfrac{20\\cdot 1}{4\\pi\\cdot 0{,}02} \\approx 79{,}58\\text{ A/m}$.",
      "b) Điểm $B$ trên phân giác cách mỗi cạnh $R_1 = R_2 = \\dfrac{OB}{\\sqrt{2}} = \\dfrac{0{,}10}{\\sqrt{2}}\\text{ m}$. Hai nhánh gây từ trường cùng phương, cùng chiều tại $B$:<br>$H_B = \\dfrac{I(\\cos 0 - \\cos\\frac{3\\pi}{4})}{4\\pi R_1} + \\dfrac{I(\\cos\\frac{\\pi}{4} - \\cos\\pi)}{4\\pi R_2} = 2\\cdot\\dfrac{20\\sqrt{2}}{4\\pi\\cdot 0{,}10}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right) \\approx 76{,}84\\text{ A/m}$."
    ]
  },
  {
    code: "4.13",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.13 — Cảm ứng từ tại tâm và trên trục của vòng dây tròn",
    prompt: [
      "Trên một vòng dây dẫn tròn bán kính $R = 10\\text{ cm}$ đặt trong không khí có dòng điện cường độ $I = 1\\text{ A}$ chạy qua. Tìm cảm ứng từ $B$:",
      "a) Tại tâm $O$ của vòng dây.",
      "b) Tại một điểm $M$ nằm trên trục của vòng dây và cách tâm $O$ một đoạn $h = 10\\text{ cm}$."
    ],
    hint: "Thiết lập từ Biot–Savart–Laplace cho dòng điện tròn: $B = \\dfrac{\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$. Khi $h = 0$ suy ra $B_O = \\dfrac{\\mu_0 I}{2R}$.",
    solution: [
      "Theo định luật Biot–Savart–Laplace cho vòng dây tròn trên trục: $B = \\dfrac{\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$.",
      "a) Tại tâm $O$ ($h = 0$): $B_O = \\dfrac{\\mu_0 I}{2R} = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 1}{2\\cdot 0{,}10} \\approx 6{,}28\\cdot 10^{-6}\\text{ T} \\approx 6{,}3\\ \\mu\\text{T}$.",
      "b) Tại điểm cách tâm $h = 10\\text{ cm} = 0{,}10\\text{ m}$: $B_M = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 1\\cdot 0{,}10^2}{2(0{,}10^2 + 0{,}10^2)^{3/2}} \\approx 2{,}22\\cdot 10^{-6}\\text{ T} \\approx 2{,}3\\ \\mu\\text{T}$."
    ]
  },
  {
    code: "4.14",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.14 — Vòng dây tròn đồng chất nối nguồn tại hai điểm bất kỳ",
    prompt: [
      "Người ta nối hai điểm $A, B$ bất kỳ của một vòng dây dẫn kín hình tròn (đồng chất, tiết diện đều) với hai cực của nguồn điện một chiều. Phương của hai dây dẫn nối thẳng dài đi qua tâm $O$ của vòng dây. Xác định cường độ từ trường tổng hợp tại tâm $O$."
    ],
    hint: "Hai dây nối có phương qua tâm $O$ nên không sinh từ trường tại $O$. Hai nhánh cung tròn $AMB$ và $ANB$ mắc song song nhau vào hiệu điện thế $U_{AB}$!",
    solution: [
      "Các dây dẫn nối có đường kéo dài đi qua tâm $O$ nên từ trường do chúng gây ra tại $O$ bằng $0$.",
      "Gọi $l_1, l_2$ là chiều dài hai cung $AMB, ANB$ và $\\rho_d$ là điện trở trên một đơn vị dài của dây. Dòng qua hai nhánh là $I_1 = \\dfrac{U_{AB}}{\\rho_d l_1}$ và $I_2 = \\dfrac{U_{AB}}{\\rho_d l_2}$.",
      "Hai dòng điện chạy theo hai chiều ngược nhau quanh tâm $O$, sinh ra $\\vec{H}_1, \\vec{H}_2$ ngược chiều nhau:<br>$H_O = |H_1 - H_2| = \\left|\\dfrac{I_1}{2r}\\cdot\\dfrac{l_1}{2\\pi r} - \\dfrac{I_2}{2r}\\cdot\\dfrac{l_2}{2\\pi r}\\right| = \\left|\\dfrac{U_{AB}}{4\\pi\\rho_d r^2} - \\dfrac{U_{AB}}{4\\pi\\rho_d r^2}\\right| = 0$."
    ]
  },
  {
    code: "4.17",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.17 — Hai vòng dây dẫn tròn đồng trục (cùng chiều & ngược chiều)",
    prompt: [
      "Hai vòng dây dẫn tròn giống nhau bán kính $R = 10\\text{ cm}$ đặt song song đồng trục trong không khí, mặt phẳng của chúng cách nhau $a = 20\\text{ cm}$. Tìm cảm ứng từ tại tâm của mỗi vòng dây và tại trung điểm $M$ nối hai tâm khi:",
      "a) Hai dòng điện bằng nhau ($I_1 = I_2 = 3\\text{ A}$) và chạy CÙNG CHIỀU.",
      "b) Hai dòng điện bằng nhau ($I_1 = I_2 = 3\\text{ A}$) nhưng chạy NGƯỢC CHIỀU."
    ],
    hint: "Tại một điểm trên trục chung cách vòng 1 đoạn $h_1$ và cách vòng 2 đoạn $h_2$: $B = |B_1 \\pm B_2|$ với $B_i = \\dfrac{\\mu_0 I R^2}{2(R^2 + h_i^2)^{3/2}}$ (dấu $+$ khi cùng chiều, dấu $-$ khi ngược chiều).",
    solution: [
      "a) <strong>Hai dòng cùng chiều</strong> ($\\vec{B}_1 \\uparrow\\uparrow \\vec{B}_2$):<br>• Tại tâm mỗi vòng ($h_1 = 0, h_2 = a$): $B_{O_1} = B_{O_2} = \\dfrac{\\mu_0 I}{2}\\left(\\dfrac{1}{R} + \\dfrac{R^2}{(R^2 + a^2)^{3/2}}\\right) = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 3}{2}\\left(\\dfrac{1}{0{,}1} + \\dfrac{0{,}01}{0{,}05^{3/2}}\\right) \\approx 2{,}05\\cdot 10^{-5}\\text{ T} \\approx 2{,}1\\cdot 10^{-5}\\text{ T}$.<br>• Tại trung điểm $M$ ($h_1 = h_2 = a/2 = 0{,}10\\text{ m}$): $B_M = 2\\cdot\\dfrac{\\mu_0 I R^2}{2(R^2 + a^2/4)^{3/2}} \\approx 1{,}33\\cdot 10^{-5}\\text{ T} \\approx 1{,}35\\cdot 10^{-5}\\text{ T}$.",
      "b) <strong>Hai dòng ngược chiều</strong> ($\\vec{B}_1 \\uparrow\\downarrow \\vec{B}_2$):<br>• Tại tâm mỗi vòng: $|B_{O_1}| = |B_{O_2}| = \\dfrac{\\mu_0 I}{2}\\left(\\dfrac{1}{R} - \\dfrac{R^2}{(R^2 + a^2)^{3/2}}\\right) \\approx 1{,}72\\cdot 10^{-5}\\text{ T} \\approx 1{,}7\\cdot 10^{-5}\\text{ T}$ (hai vectơ tại $O_1, O_2$ ngược chiều nhau).<br>• Tại trung điểm $M$: do đối xứng và ngược chiều nên $B_M = B_1 - B_2 = 0\\text{ T}$."
    ]
  },
  {
    code: "4.20",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.20 — Từ thông của dòng điện thẳng dài gửi qua khung dây vuông",
    prompt: [
      "Một khung dây hình vuông $abcd$ mỗi cạnh $l = 2\\text{ cm}$ đặt gần dòng điện thẳng dài vô hạn $AB$ có cường độ $I = 30\\text{ A}$ trong không khí. Khung và dây cùng nằm trong một mặt phẳng, cạnh $ad$ song song với dây $AB$ và cách dây một đoạn $r = 1\\text{ cm}$. Tính từ thông gửi qua khung dây."
    ],
    hint: "Từ trường của dây thẳng không đều (giảm theo $1/x$), nên chia khung vuông thành những dải hẹp song song với dây có chiều rộng $dx$, chiều dài $l$, diện tích $dS = l\\,dx$ (từ $x = r$ đến $x = r + l$).",
    solution: [
      "Trên dải hẹp $dS = l\\,dx$ cách dây đoạn $x$, cảm ứng từ không đổi và vuông góc mặt khung: $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$.",
      "Từ thông qua toàn khung: $\\Phi = \\displaystyle\\int_r^{r+l} \\dfrac{\\mu_0 I}{2\\pi x}l\\,dx = \\dfrac{\\mu_0 I l}{2\\pi}\\ln\\dfrac{r + l}{r}$.",
      "Thay số: $\\Phi = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 30\\cdot 0{,}02}{2\\pi}\\ln\\dfrac{1 + 2}{1} = 1{,}2\\cdot 10^{-7}\\cdot\\ln 3 \\approx 1{,}32\\cdot 10^{-7}\\text{ Wb}$."
    ]
  },
  {
    code: "4.21",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.21 — Từ thông qua khung dây phẳng quay đều trong từ trường đều",
    prompt: [
      "Một khung dây phẳng diện tích $S = 16\\text{ cm}^2$ quay đều trong từ trường đều với tốc độ $n = 2\\text{ vòng/s}$ (trong không khí). Trục quay nằm trong mặt phẳng khung và vuông góc với các đường sức từ. Cường độ từ trường bằng $H = 7{,}96\\cdot 10^{4}\\text{ A/m}$. Tìm:",
      "a) Biểu thức phụ thuộc của từ thông gửi qua khung theo thời gian $t$.",
      "b) Giá trị cực đại của từ thông gửi qua khung."
    ],
    hint: "$B = \\mu_0 H$, vận tốc góc $\\omega = 2\\pi n = 4\\pi\\text{ rad/s}$, và $\\Phi(t) = BS\\cos(\\omega t + \\alpha)$.",
    solution: [
      "b) Từ thông cực đại: $\\Phi_0 = B S = \\mu_0 H S = 4\\pi\\cdot 10^{-7}\\cdot 7{,}96\\cdot 10^4\\cdot 16\\cdot 10^{-4} \\approx 1{,}60\\cdot 10^{-4}\\text{ Wb}$ (vì $4\\pi\\cdot 7{,}96 \\approx 100$).",
      "a) Với $\\omega = 2\\pi n = 4\\pi\\text{ rad/s}$, góc giữa pháp tuyến khung và $\\vec{B}$ là $\\theta = \\omega t + \\alpha$, nên:<br>$\\Phi(t) = \\Phi_0\\cos(\\omega t + \\alpha) = 1{,}6\\cdot 10^{-4}\\cos(4\\pi t + \\alpha)\\ (\\text{Wb})$."
    ]
  },
  {
    code: "4.23",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "GK 2025.1 • CK 20241 (cả 2 mã)",
    title: "Bài 4.23 — Định lý Ampere cho dây dẫn đặc hình trụ dài vô hạn",
    prompt: [
      "Cho dòng điện $I = 5\\text{ A}$ chạy phân bố đều qua tiết diện thẳng của một dây dẫn đặc hình trụ dài vô hạn có bán kính $R = 2\\text{ cm}$. Tính cường độ từ trường tại hai điểm $M_1$ và $M_2$ cách trục dây lần lượt là $r_1 = 1\\text{ cm}$ và $r_2 = 5\\text{ cm}$."
    ],
    hint: "Áp dụng $\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = H\\cdot 2\\pi r = I_{\\text{bao quanh}}$. Khi $r < R$ thì $I_{\\text{bao quanh}} = I\\dfrac{\\pi r^2}{\\pi R^2}$; khi $r > R$ thì $I_{\\text{bao quanh}} = I$.",
    solution: [
      "Chọn đường cong kín Ampere $(C)$ là đường tròn đồng trục bán kính $r$: $\\oint_{(C)}\\vec{H}\\cdot d\\vec{l} = H\\cdot 2\\pi r$.",
      "• Tại $M_1$ nằm trong dây ($r_1 = 1\\text{ cm} < R$): $H_1\\cdot 2\\pi r_1 = I\\dfrac{r_1^2}{R^2} \\implies H_1 = \\dfrac{I r_1}{2\\pi R^2} = \\dfrac{5\\cdot 0{,}01}{2\\pi\\cdot 0{,}02^2} \\approx 19{,}89\\text{ A/m} \\approx 20\\text{ A/m}$.",
      "• Tại $M_2$ nằm ngoài dây ($r_2 = 5\\text{ cm} > R$): $H_2\\cdot 2\\pi r_2 = I \\implies H_2 = \\dfrac{I}{2\\pi r_2} = \\dfrac{5}{2\\pi\\cdot 0{,}05} \\approx 15{,}92\\text{ A/m} \\approx 16\\text{ A/m}$."
    ]
  },
  {
    code: "4.24",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.24 — Từ trường và từ thông của cáp đồng trục dòng ngược chiều",
    prompt: [
      "Một dòng điện $I = 10\\text{ A}$ chạy dọc theo thành của một ống mỏng hình trụ bán kính $R_2 = 5\\text{ cm}$, sau đó chạy ngược lại qua một dây dẫn đặc bán kính $R_1 = 1\\text{ mm}$ đặt trùng với trục của ống. Coi hệ dài vô hạn và bỏ qua từ trường bên trong phần kim loại. Tìm:",
      "a) Cảm ứng từ tại các điểm cách trục của ống $r_1 = 6\\text{ cm}$ và $r_2 = 2\\text{ cm}$.",
      "b) Từ thông gây ra trên một đơn vị chiều dài ($1\\text{ m}$) của hệ thống."
    ],
    hint: "Ngoài ống ($r > R_2$), tổng đại số dòng điện xuyên qua đường tròn Ampere bằng $I - I = 0 \\implies B = 0$. Toàn bộ từ thông tập trung trong vùng $R_1 < r < R_2$.",
    solution: [
      "a) Dùng định lý Ampere $H\\cdot 2\\pi r = \\sum I_i$:<br>• Tại $r_1 = 6\\text{ cm} > R_2$ (ngoài ống): $\\sum I_i = I - I = 0 \\implies B_1 = 0$.<br>• Tại $r_2 = 2\\text{ cm}$ ($R_1 < r_2 < R_2$): $\\sum I_i = I \\implies B_2 = \\dfrac{\\mu_0 I}{2\\pi r_2} = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 10}{2\\pi\\cdot 0{,}02} = 10^{-4}\\text{ T}$.",
      "b) Vì $B = 0$ ở ngoài ống và bỏ qua từ trường trong kim loại, từ thông trên chiều dài $l = 1\\text{ m}$ là:<br>$\\Phi_0 = \\displaystyle\\int_{R_1}^{R_2} \\dfrac{\\mu_0 I}{2\\pi r}\\cdot 1\\cdot dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot 10\\cdot\\ln\\dfrac{0{,}05}{0{,}001} = 2\\cdot 10^{-6}\\ln 50 \\approx 7{,}82\\cdot 10^{-6}\\text{ Wb}$."
    ]
  },
  {
    code: "4.29",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.29 — Lực từ tác dụng lên dây dẫn uốn thành nửa vòng tròn",
    prompt: [
      "Trong một từ trường đều có cảm ứng từ $B = 0{,}1\\text{ T}$ và trong mặt phẳng vuông góc với các đường sức từ, người ta đặt một dây dẫn dài $s = 63\\text{ cm}$ uốn thành nửa vòng tròn, mang dòng điện $I = 20\\text{ A}$. Tìm lực từ tổng hợp tác dụng lên dây dẫn."
    ],
    hint: "Chia nửa vòng tròn bán kính $R = s/\\pi$ thành các phần tử $dl = R\\,d\\alpha$ ($0 \\le \\alpha \\le \\pi$). Thành phần lực dọc theo đường kính nối 2 đầu dây tự triệt tiêu, thành phần vuông góc đường kính cộng lại cho $F = 2IBR$.",
    solution: [
      "Bán kính nửa vòng tròn là $R = \\dfrac{s}{\\pi}$. Phần tử $dl = R\\,d\\alpha = \\dfrac{s}{\\pi}d\\alpha$ chịu lực $dF = IB\\,dl$ hướng dọc theo phương bán kính.",
      "Chiếu lên đường kính nối hai đầu dây ($Ft$) và phương vuông góc đường kính ($Fn$): $F_t = \\displaystyle\\int_0^\\pi IB\\dfrac{s}{\\pi}\\cos\\alpha\\,d\\alpha = 0$.",
      "Độ lớn hợp lực: $F = F_n = \\displaystyle\\int_0^\\pi IB\\dfrac{s}{\\pi}\\sin\\alpha\\,d\\alpha = \\dfrac{2IBs}{\\pi} = \\dfrac{2\\cdot 20\\cdot 0{,}1\\cdot 0{,}63}{3{,}1416} \\approx 0{,}80\\text{ N}$ (vuông góc với đường kính nối hai đầu dây)."
    ]
  },
  {
    code: "4.33",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.33 — Lực tương tác giữa hai cuộn dây nhỏ đồng trục đặt xa nhau",
    prompt: [
      "Hai cuộn dây nhỏ giống nhau đặt sao cho trục của chúng nằm trên cùng một đường thẳng, cách nhau khoảng $l = 200\\text{ mm}$ rất lớn so với kích thước của mỗi cuộn. Mỗi cuộn có $N = 200$ vòng, bán kính vòng dây $R = 10\\text{ mm}$, cùng mang dòng điện $I = 0{,}1\\text{ A}$. Tính lực tương tác giữa hai cuộn dây."
    ],
    hint: "Cuộn 1 gây ra từ trường trên trục ở xa ($l \\gg R$): $B(l) \\approx \\dfrac{\\mu_0 N I R^2}{2 l^3}$. Thế năng của cuộn 2 (mômen từ $p_m = N I \\pi R^2$) trong trường của cuộn 1 là $W_t = -p_m B(l)$, rồi lấy đạo hàm $F = -\\dfrac{\\partial W_t}{\\partial l}$.",
    solution: [
      "Mômen từ của mỗi cuộn dây: $p_m = N I S = N I \\pi R^2$. Cảm ứng từ do cuộn 1 gây ra tại vị trí cuộn 2 ($l \\gg R$): $B \\approx \\dfrac{\\mu_0 N I R^2}{2 l^3}$.",
      "Thế năng của cuộn 2 trong từ trường cuộn 1: $W_t = -p_m B = -\\dfrac{\\mu_0 \\pi N^2 I^2 R^4}{2 l^3}$.",
      "Độ lớn lực tương tác dọc theo trục: $F = \\left|-\\dfrac{\\partial W_t}{\\partial l}\\right| = \\dfrac{3\\pi\\mu_0 N^2 I^2 R^4}{2 l^4}$.",
      "Thay số: $F = \\dfrac{3\\pi\\cdot 4\\pi\\cdot 10^{-7}\\cdot 200^2\\cdot 0{,}1^2\\cdot (0{,}01)^4}{2\\cdot (0{,}2)^4} \\approx 1{,}48\\cdot 10^{-8}\\text{ N}$."
    ]
  },
  {
    code: "4.34",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.34 — Lực từ và công quay khung dây vuông cạnh dòng điện thẳng dài",
    prompt: [
      "Cạnh một dây dẫn thẳng dài có dòng điện $I_1 = 30\\text{ A}$, đặt một khung dây dẫn hình vuông cạnh $a = 20\\text{ mm}$ có dòng điện $I_2 = 2\\text{ A}$ trong cùng mặt phẳng. Khung có thể quay quanh trục song song với dây dẫn và đi qua trung điểm hai cạnh đối diện; trục quay cách dây một đoạn $b = 30\\text{ mm}$. Tìm:",
      "a) Lực từ tổng hợp $F$ tác dụng lên khung.",
      "b) Công cần thiết để quay khung $180^\\circ$ xung quanh trục của nó."
    ],
    hint: "a) Hai cạnh vuông góc dây có lực từ đối xứng tự triệt tiêu; hai cạnh song song dây cách dây $b - a/2$ và $b + a/2$. b) Tính từ thông ban đầu $\\Phi_0$, khi quay $180^\\circ$ thì $|\\Delta\\Phi| = 2\\Phi_0$ và $A = I_2|\\Delta\\Phi|$.",
    solution: [
      "a) Lực tổng hợp trên hai cạnh song song với dây $I_1$:<br>$F = |F_1 - F_3| = \\left(\\dfrac{\\mu_0 I_1}{2\\pi(b - a/2)} - \\dfrac{\\mu_0 I_1}{2\\pi(b + a/2)}\\right)I_2 a = \\dfrac{\\mu_0 I_1 I_2 a^2}{2\\pi(b^2 - a^2/4)} = 2\\cdot 10^{-7}\\cdot 30\\cdot 2\\cdot\\dfrac{20^2}{30^2 - 10^2} = 6{,}0\\cdot 10^{-6}\\text{ N}$.",
      "b) Từ thông gửi qua khung ở vị trí đồng phẳng ban đầu: $\\Phi_0 = \\displaystyle\\int_{b-a/2}^{b+a/2} \\dfrac{\\mu_0 I_1}{2\\pi x}a\\,dx = \\dfrac{\\mu_0 I_1 a}{2\\pi}\\ln\\dfrac{2b + a}{2b - a}$.<br>Khi quay $180^\\circ$, $|\\Delta\\Phi| = |(-\\Phi_0) - \\Phi_0| = 2\\Phi_0$, nên công cần thiết là:<br>$A = I_2|\\Delta\\Phi| = \\dfrac{\\mu_0 I_1 I_2 a}{\\pi}\\ln\\dfrac{2b + a}{2b - a} = 4\\cdot 10^{-7}\\cdot 30\\cdot 2\\cdot 0{,}02\\cdot\\ln\\dfrac{80}{40} \\approx 3{,}33\\cdot 10^{-7}\\text{ J}$."
    ]
  },
  {
    code: "4.35",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.35 — Công kéo hai dòng điện thẳng song song ra xa gấp đôi",
    prompt: [
      "Hai dây dẫn thẳng dài vô hạn đặt song song mang hai dòng điện bằng nhau và cùng chiều ($I_1 = I_2 = I$). Tìm cường độ dòng điện $I$ chạy qua mỗi dây, biết rằng để kéo hai dây ra xa tới khoảng cách lớn gấp đôi lúc đầu cần tốn một công trên mỗi mét chiều dài dây là $A_0 = 5{,}5\\cdot 10^{-5}\\text{ J/m}$."
    ],
    hint: "Hai dòng điện cùng chiều hút nhau với lực trên một mét dài là $f(r) = \\dfrac{\\mu_0 I^2}{2\\pi r}$. Tích phân công $A_0 = \\int_{r_0}^{2r_0} f(r)\\,dr$.",
    solution: [
      "Công ngoại lực cần thực hiện trên $1\\text{ m}$ dài dây để kéo từ $r_0$ ra $2r_0$: $A_0 = \\displaystyle\\int_{r_0}^{2r_0} \\dfrac{\\mu_0 I^2}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I^2}{2\\pi}\\ln 2$.",
      "Suy ra cường độ dòng điện: $I = \\sqrt{\\dfrac{2\\pi A_0}{\\mu_0\\ln 2}} = \\sqrt{\\dfrac{2\\pi\\cdot 5{,}5\\cdot 10^{-5}}{4\\pi\\cdot 10^{-7}\\cdot\\ln 2}} \\approx 19{,}9\\text{ A} \\approx 20\\text{ A}$."
    ]
  },
  {
    code: "4.37",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: false,
    title: "Bài 4.37 — Thế năng và công của lực từ lên khung dây điện kế",
    prompt: [
      "Cuộn dây của một điện kế gồm $N = 400$ vòng hình chữ nhật kích thước $3\\text{ cm} \\times 2\\text{ cm}$, đặt trong từ trường đều $B = 0{,}1\\text{ T}$, mang dòng điện $I = 10^{-7}\\text{ A}$. Tìm:",
      "a) Thế năng của khung dây trong từ trường tại Vị trí 1 (mặt phẳng khung song song đường sức, $\\alpha_1 = 0^\\circ$) và Vị trí 2 (mặt phẳng khung hợp với đường sức góc $\\alpha_2 = 30^\\circ$, pháp tuyến hợp góc nhọn với $\\vec{B}$).",
      "b) Công của lực điện từ khi khung quay từ Vị trí 1 sang Vị trí 2."
    ],
    hint: "Thế năng $W_t = -\\vec{p}_m\\cdot\\vec{B} = -N I S B\\cos\\varphi$, trong đó $\\varphi = 90^\\circ - \\alpha$ là góc giữa PHÁP TUYẾN $\\vec{n}$ của khung và $\\vec{B}$!",
    solution: [
      "a) Diện tích $S = 0{,}03\\cdot 0{,}02 = 6\\cdot 10^{-4}\\text{ m}^2$. Ta có $W_t = -N I S B\\cos\\varphi$:<br>• Vị trí 1 ($\\alpha_1 = 0^\\circ \\implies \\varphi_1 = 90^\\circ$): $W_{t1} = -N I S B\\cos 90^\\circ = 0\\text{ J}$.<br>• Vị trí 2 ($\\alpha_2 = 30^\\circ \\implies \\varphi_2 = 60^\\circ$): $W_{t2} = -400\\cdot 10^{-7}\\cdot 6\\cdot 10^{-4}\\cdot 0{,}1\\cdot\\cos 60^\\circ = -1{,}2\\cdot 10^{-9}\\text{ J}$.",
      "b) Công của lực từ bằng độ giảm thế năng: $A = W_{t1} - W_{t2} = 0 - (-1{,}2\\cdot 10^{-9}) = 1{,}2\\cdot 10^{-9}\\text{ J}$."
    ]
  },
  {
    code: "4.39",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "CK 20241 (TN + TL)",
    title: "Bài 4.39 — Bán kính, chu kỳ và mômen động lượng của electron trong từ trường",
    prompt: [
      "Một electron được gia tốc từ nghỉ bởi hiệu điện thế $U = 1000\\text{ V}$ rồi bay vào từ trường đều có cảm ứng từ $B = 1{,}19\\cdot 10^{-3}\\text{ T}$ theo hướng vuông góc với các đường sức từ. Tìm:",
      "a) Bán kính quỹ đạo $R$ của electron.",
      "b) Chu kỳ quay $T$ của electron trên quỹ đạo.",
      "c) Mômen động lượng $L$ của electron đối với tâm quỹ đạo."
    ],
    hint: "$\\frac{1}{2}mv^2 = |e|U \\implies v = \\sqrt{2|e|U/m}$; $R = \\dfrac{mv}{|e|B} = \\dfrac{1}{B}\\sqrt{\\dfrac{2mU}{|e|}}$; mômen động lượng $L = m R v = \\dfrac{2mU}{B}$.",
    solution: [
      "a) Bảo toàn năng lượng kết hợp lực Lorentz hướng tâm ($|e|vB = mv^2/R$):<br>$R = \\dfrac{1}{B}\\sqrt{\\dfrac{2m_e U}{|e|}} = \\dfrac{1}{1{,}19\\cdot 10^{-3}}\\sqrt{\\dfrac{2\\cdot 9{,}1\\cdot 10^{-31}\\cdot 1000}{1{,}6\\cdot 10^{-19}}} \\approx 0{,}090\\text{ m} = 9{,}0\\text{ cm}$.",
      "b) Chu kỳ quay: $T = \\dfrac{2\\pi m_e}{|e|B} = \\dfrac{2\\cdot 3{,}14\\cdot 9{,}1\\cdot 10^{-31}}{1{,}6\\cdot 10^{-19}\\cdot 1{,}19\\cdot 10^{-3}} \\approx 3{,}0\\cdot 10^{-8}\\text{ s}$.",
      "c) Mômen động lượng đối với tâm quỹ đạo: $L = m_e R v = \\dfrac{2 m_e U}{B} = \\dfrac{2\\cdot 9{,}1\\cdot 10^{-31}\\cdot 1000}{1{,}19\\cdot 10^{-3}} \\approx 1{,}53\\cdot 10^{-24}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$."
    ]
  },
  {
    code: "4.42",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "CK 20241",
    title: "Bài 4.42 — Chuyển động của hạt alpha trong từ trường đều",
    prompt: [
      "Một hạt $\\alpha$ (khối lượng $m \\approx 4\\cdot 1{,}66\\cdot 10^{-27} = 6{,}64\\cdot 10^{-27}\\text{ kg}$, điện tích $q = +2e$) có động năng $W_d = 500\\text{ eV}$ bay theo hướng vuông góc với đường sức của một từ trường đều $B = 0{,}1\\text{ T}$. Tìm:",
      "a) Độ lớn lực Lorentz tác dụng lên hạt $\\alpha$.",
      "b) Bán kính quỹ đạo tròn của hạt.",
      "c) Chu kỳ quay của hạt trên quỹ đạo."
    ],
    hint: "Đổi động năng ra Joule trước: $W_d = 500\\cdot 1{,}6\\cdot 10^{-19} = 8{,}0\\cdot 10^{-17}\\text{ J}$, từ đó tính $v = \\sqrt{2W_d/m}$ và điện tích $q = 2\\cdot 1{,}6\\cdot 10^{-19} = 3{,}2\\cdot 10^{-19}\\text{ C}$.",
    solution: [
      "a) Vận tốc của hạt $\\alpha$: $v = \\sqrt{\\dfrac{2W_d}{m}} = \\sqrt{\\dfrac{2\\cdot 500\\cdot 1{,}6\\cdot 10^{-19}}{6{,}64\\cdot 10^{-27}}} \\approx 1{,}55\\cdot 10^{5}\\text{ m/s}$.<br>Lực Lorentz: $F_L = qvB = 3{,}2\\cdot 10^{-19}\\cdot 1{,}55\\cdot 10^{5}\\cdot 0{,}1 \\approx 4{,}97\\cdot 10^{-15}\\text{ N} \\approx 5{,}0\\cdot 10^{-15}\\text{ N}$.",
      "b) Bán kính quỹ đạo: $R = \\dfrac{mv}{qB} = \\dfrac{6{,}64\\cdot 10^{-27}\\cdot 1{,}55\\cdot 10^5}{3{,}2\\cdot 10^{-19}\\cdot 0{,}1} \\approx 3{,}22\\cdot 10^{-2}\\text{ m} \\approx 3{,}2\\text{ cm}$.",
      "c) Chu kỳ quay: $T = \\dfrac{2\\pi m}{qB} = \\dfrac{2\\pi\\cdot 6{,}64\\cdot 10^{-27}}{3{,}2\\cdot 10^{-19}\\cdot 0{,}1} \\approx 1{,}30\\cdot 10^{-6}\\text{ s}$."
    ]
  },
  {
    code: "4.44",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "CK 20232",
    title: "Bài 4.44 — Quỹ đạo đường đinh ốc của electron bay xiên góc với từ trường",
    prompt: [
      "Một electron được gia tốc từ nghỉ bằng hiệu điện thế $U = 6000\\text{ V}$, sau đó bay vào từ trường đều $B = 1{,}3\\cdot 10^{-2}\\text{ T}$ theo hướng hợp với đường sức từ một góc $\\alpha = 30^\\circ$ (quỹ đạo là đường đinh ốc). Tìm:",
      "a) Bán kính $R$ của một vòng xoắn ốc.",
      "b) Bước xoắn $h$ của đường đinh ốc."
    ],
    hint: "Tách $v_\\perp = v\\sin\\alpha$ (gây chuyển động tròn bán kính $R = \\dfrac{mv\\sin\\alpha}{|e|B}$) và $v_\\parallel = v\\cos\\alpha$ (gây chuyển động tịnh tiến bước $h = v_\\parallel T = \\dfrac{2\\pi R}{\\tan\\alpha}$).",
    solution: [
      "Vận tốc sau khi gia tốc: $v = \\sqrt{\\dfrac{2|e|U}{m_e}} = \\sqrt{\\dfrac{2\\cdot 1{,}6\\cdot 10^{-19}\\cdot 6000}{9{,}1\\cdot 10^{-31}}} \\approx 4{,}59\\cdot 10^{7}\\text{ m/s}$.",
      "a) Bán kính vòng xoắn ốc: $R = \\dfrac{m_e v\\sin 30^\\circ}{|e|B} = \\dfrac{9{,}1\\cdot 10^{-31}\\cdot 4{,}59\\cdot 10^7\\cdot 0{,}5}{1{,}6\\cdot 10^{-19}\\cdot 1{,}3\\cdot 10^{-2}} \\approx 1{,}00\\cdot 10^{-2}\\text{ m} = 1{,}0\\text{ cm}$.",
      "b) Bước của đường đinh ốc: $h = v\\cos 30^\\circ\\cdot\\dfrac{2\\pi m_e}{|e|B} = \\dfrac{2\\pi R}{\\tan 30^\\circ} \\approx 0{,}109\\text{ m} \\approx 11\\text{ cm}$."
    ]
  },
  {
    code: "4.46",
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường không đổi",
    hot: true,
    examTag: "TL 20232 & 20241",
    title: "Bài 4.46 — Đặt từ trường để chùm electron không bị lệch trong điện trường (Bộ lọc vận tốc)",
    prompt: [
      "Một electron có động năng $W_d = 10^{3}\\text{ eV}$ bay vào một điện trường đều có cường độ $E = 800\\text{ V/cm}$ theo hướng vuông góc với đường sức điện trường. Hỏi phải đặt thêm một từ trường đều có phương, chiều và độ lớn cảm ứng từ $B$ như thế nào để chuyển động của electron không bị lệch phương?"
    ],
    hint: "Đổi $E = 800\\text{ V/cm} = 8\\cdot 10^{4}\\text{ V/m}$ và $W_d = 10^3\\cdot 1{,}6\\cdot 10^{-19}\\text{ J}$. Để đi thẳng đều: $\\vec{F}_L = -\\vec{F}_e \\implies B = E/v$.",
    solution: [
      "Đổi đơn vị: $E = 800\\text{ V/cm} = 8\\cdot 10^{4}\\text{ V/m}$. Vận tốc electron: $v = \\sqrt{\\dfrac{2W_d}{m_e}} = \\sqrt{\\dfrac{2\\cdot 10^3\\cdot 1{,}6\\cdot 10^{-19}}{9{,}1\\cdot 10^{-31}}} \\approx 1{,}875\\cdot 10^{7}\\text{ m/s}$.",
      "Để electron không bị lệch: $\\vec{F}_L + \\vec{F}_e = \\vec{0} \\iff -|e|(\\vec{v}\\times\\vec{B}) - |e|\\vec{E} = \\vec{0} \\implies \\vec{v}\\times\\vec{B} = -\\vec{E}$.",
      "Vậy $\\vec{B}$ phải <strong>vuông góc với cả $\\vec{v}$ và $\\vec{E}$</strong> (sao cho $\\vec{v}, \\vec{B}, -\\vec{E}$ lập thành tam diện thuận) và có độ lớn:<br>$B = \\dfrac{E}{v} = E\\sqrt{\\dfrac{m_e}{2W_d}} = \\dfrac{8\\cdot 10^4}{1{,}875\\cdot 10^7} \\approx 4{,}27\\cdot 10^{-3}\\text{ T} \\approx 4{,}2\\text{ mT}$."
    ]
  },

  // ==================== CHƯƠNG 5: CẢM ỨNG ĐIỆN TỪ (12 BÀI) ====================
  {
    code: "5.3",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.3 — Khung dây nhỏ quay đều tại tâm khung dây tròn lớn",
    prompt: [
      "Tại tâm của một khung dây tròn phẳng gồm $N_1 = 50$ vòng, bán kính $R = 20\\text{ cm}$ mang dòng điện không đổi $I = 10\\text{ A}$, người ta đặt một khung dây nhỏ gồm $N_2 = 100$ vòng, diện tích mỗi vòng $S = 1\\text{ cm}^2$. Khung nhỏ quay đều quanh một đường kính của khung lớn với tần số $n = 300\\text{ vòng/s}$. Tìm giá trị cực đại của suất điện động cảm ứng xuất hiện trong khung nhỏ."
    ],
    hint: "Vì $S = 1\\text{ cm}^2 \\ll \\pi R^2$, từ trường qua khung nhỏ coi là đều và bằng từ trường tại tâm khung lớn: $B = \\dfrac{\\mu_0 N_1 I}{2R}$. Chú ý đổi $n = 300\\text{ vòng/s} \\implies \\omega = 2\\pi n = 600\\pi\\text{ rad/s}$!",
    solution: [
      "Cảm ứng từ tại tâm khung tròn lớn: $B = \\dfrac{\\mu_0 N_1 I}{2R}$. Từ thông qua khung nhỏ khi quay: $\\Phi(t) = N_2 B S\\cos(\\omega t)$ với $\\omega = 2\\pi n = 600\\pi\\text{ rad/s}$.",
      "Biên độ suất điện động cảm ứng trong khung nhỏ: $\\mathcal{E}_{c\\max} = N_2 B S \\omega = \\dfrac{\\mu_0 N_1 N_2 I S \\omega}{2R}$.",
      "Thay số: $\\mathcal{E}_{c\\max} = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 50\\cdot 100\\cdot 10\\cdot 10^{-4}\\cdot 2\\pi\\cdot 300}{2\\cdot 0{,}20} \\approx 2{,}96\\cdot 10^{-2}\\text{ V} = 29{,}6\\text{ mV}$."
    ]
  },
  {
    code: "5.4",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.4 — Thanh dẫn trượt tịnh tiến song song cạnh dòng điện thẳng dài",
    prompt: [
      "Trong cùng một mặt phẳng với dòng điện thẳng dài vô hạn $I = 20\\text{ A}$, đặt hai thanh trượt kim loại song song với dòng điện; thanh gần hơn cách dòng điện $x_0 = 1\\text{ cm}$, hai thanh trượt cách nhau $l = 0{,}5\\text{ m}$. Một đoạn dây dẫn thẳng dài $l$ đặt vuông góc hai thanh và trượt tịnh tiến đều dọc theo hai thanh với vận tốc $v = 3\\text{ m/s}$. Tìm hiệu điện thế xuất hiện giữa hai đầu đoạn dây dẫn."
    ],
    hint: "Từ trường $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$ thay đổi dọc theo chiều dài thanh! Chia thanh thành phần tử $dx$ cách dây đoạn $x$, suất điện động trên phần tử là $d\\mathcal{E} = B(x)v\\,dx$, rồi lấy tích phân từ $x_0$ đến $x_0 + l$.",
    solution: [
      "Phần tử $dx$ cách dòng điện đoạn $x$ quét từ thông trong thời gian $dt$ là $d\\Phi = B(x)v\\,dt\\,dx = \\dfrac{\\mu_0 I v\\,dt}{2\\pi x}dx$.",
      "Mạch hở nên độ lớn hiệu điện thế giữa hai đầu thanh bằng suất điện động cảm ứng:<br>$U = |\\mathcal{E}_c| = \\displaystyle\\int_{x_0}^{x_0+l} \\dfrac{\\mu_0 I v}{2\\pi x}\\,dx = \\dfrac{\\mu_0 I v}{2\\pi}\\ln\\dfrac{x_0 + l}{x_0}$.",
      "Thay số: $U = 2\\cdot 10^{-7}\\cdot 20\\cdot 3\\cdot\\ln\\dfrac{0{,}51}{0{,}01} = 1{,}2\\cdot 10^{-5}\\ln 51 \\approx 4{,}7\\cdot 10^{-5}\\text{ V} = 47\\ \\mu\\text{V}$."
    ]
  },
  {
    code: "5.5",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: true,
    examTag: "CK 20232",
    title: "Bài 5.5 — Suất điện động cảm ứng giữa hai đầu cánh máy bay",
    prompt: [
      "Một máy bay bay ngang với vận tốc $v = 1500\\text{ km/h}$. Khoảng cách giữa hai đầu cánh máy bay là $l = 12\\text{ m}$. Tìm suất điện động cảm ứng xuất hiện giữa hai đầu cánh máy bay, biết thành phần thẳng đứng của cảm ứng từ Trái Đất ở độ cao của máy bay là $B_\\perp = 0{,}5\\cdot 10^{-4}\\text{ T}$."
    ],
    hint: "Đổi $v = \\dfrac{1500}{3{,}6}\\text{ m/s}$ và dùng công thức thanh dẫn cắt vuông góc đường sức từ: $|\\mathcal{E}_c| = B_\\perp l v$.",
    solution: [
      "Đổi vận tốc: $v = \\dfrac{1500\\cdot 10^3}{3600} = \\dfrac{1250}{3}\\text{ m/s} \\approx 416{,}7\\text{ m/s}$.",
      "Trong thời gian $t$, sải cánh máy bay quét diện tích ngang $S = lvt$, cắt thành phần thẳng đứng $B_\\perp$ của từ trường Trái Đất:",
      "$|\\mathcal{E}_c| = \\dfrac{d\\Phi}{dt} = B_\\perp l v = 0{,}5\\cdot 10^{-4}\\cdot 12\\cdot\\dfrac{1250}{3} = 0{,}25\\text{ V}$."
    ]
  },
  {
    code: "5.6",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.6 — Thanh kim loại quay đều quanh một đầu trong từ trường đều",
    prompt: [
      "Một thanh kim loại dài $l = 1\\text{ m}$ quay đều với vận tốc góc $\\omega = 20\\text{ rad/s}$ trong từ trường đều $B = 5\\cdot 10^{-2}\\text{ T}$. Trục quay đi qua một đầu của thanh, vuông góc với thanh và song song với đường sức từ. Tìm hiệu điện thế xuất hiện giữa hai đầu thanh."
    ],
    hint: "Trong thời gian $dt$, thanh quét một hình quạt diện tích $dS = \\frac{1}{2}l^2\\,d\\varphi = \\frac{1}{2}l^2\\omega\\,dt$.",
    solution: [
      "Diện tích hình quạt mà thanh quét trong thời gian $dt$: $dS = \\dfrac{1}{2}l^2\\omega\\,dt$.",
      "Từ thông quét được: $d\\Phi = B\\,dS = \\dfrac{1}{2}B\\omega l^2\\,dt$.",
      "Độ lớn hiệu điện thế giữa hai đầu thanh: $U = |\\mathcal{E}_c| = \\dfrac{d\\Phi}{dt} = \\dfrac{1}{2}B\\omega l^2 = 0{,}5\\cdot 5\\cdot 10^{-2}\\cdot 20\\cdot 1^2 = 0{,}50\\text{ V}$."
    ]
  },
  {
    code: "5.7",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.7 — Thanh kim loại quay quanh trục lệch tâm",
    prompt: [
      "Một thanh kim loại dài $l = 1{,}2\\text{ m}$ quay đều trong từ trường đều $B = 10^{-3}\\text{ T}$ với tốc độ $n = 120\\text{ vòng/phút}$. Trục quay $O$ vuông góc với thanh, song song với đường sức từ và cách một đầu $A$ của thanh một đoạn $l_1 = 25\\text{ cm}$. Tìm độ lớn hiệu điện thế xuất hiện giữa hai đầu $A, B$ của thanh."
    ],
    hint: "Tách thanh thành hai đoạn $OA = l_1$ và $OB = l - l_1$ cùng quay quanh $O$. Lực Lorentz đẩy electron trên cả hai đoạn cùng hướng về $O$ (hoặc cùng ra xa $O$), nên $|U_{AB}| = |U_{OB} - U_{OA}|$!",
    solution: [
      "Vận tốc góc: $\\omega = 2\\pi\\dfrac{120}{60} = 4\\pi\\text{ rad/s}$. Gọi $O$ là giao điểm trục quay với thanh ($OA = l_1 = 0{,}25\\text{ m}$, $OB = l - l_1 = 0{,}95\\text{ m}$).",
      "Hiệu điện thế giữa $O$ và từng đầu: $U_{OA} = \\dfrac{1}{2}B\\omega l_1^2$ và $U_{OB} = \\dfrac{1}{2}B\\omega (l - l_1)^2$ (cùng dấu điện thế so với $O$).",
      "Vậy hiệu điện thế giữa hai đầu $A, B$ của thanh là:<br>$|U_{AB}| = |U_{OB} - U_{OA}| = \\dfrac{1}{2}B\\omega\\left|(l - l_1)^2 - l_1^2\\right| = \\dfrac{1}{2}B\\omega l |l - 2l_1| = 0{,}5\\cdot 10^{-3}\\cdot 4\\pi\\cdot 1{,}2\\cdot(1{,}2 - 0{,}5) \\approx 5{,}28\\cdot 10^{-3}\\text{ V} = 5{,}28\\text{ mV}$."
    ]
  },
  {
    code: "5.9",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.9 — Đĩa kim loại Faraday quay đều khi B = 0 và khi có B ≠ 0",
    prompt: [
      "Một đĩa kim loại tròn bán kính $R = 25\\text{ cm}$ quay đều quanh trục của nó với tốc độ $n = 1000\\text{ vòng/phút}$. Tìm hiệu điện thế xuất hiện giữa tâm đĩa và một điểm trên mép đĩa trong hai trường hợp:",
      "a) Khi không có từ trường ($B = 0$).",
      "b) Khi đặt đĩa trong từ trường đều $B = 10^{-2}\\text{ T}$ có đường sức vuông góc với mặt đĩa."
    ],
    hint: "a) Khi $B = 0$, quán tính làm electron dồn ra mép đến khi lực điện đóng vai trò lực hướng tâm: $|e|E(r) = m_e\\omega^2 r$. b) Khi có $B$, coi đĩa như vô số thanh bán kính $R$ mắc song song: $U_B = \\frac{1}{2}B\\omega R^2 \\gg U_0$.",
    solution: [
      "Tốc độ góc: $\\omega = 2\\pi\\dfrac{1000}{60} = \\dfrac{100\\pi}{3} \\approx 104{,}7\\text{ rad/s}$.",
      "a) Khi $B = 0$: trạng thái dừng đạt được khi lực điện hướng tâm giữ electron quay tròn: $|e|E(r) = m_e\\omega^2 r \\implies U_0 = \\displaystyle\\int_0^R \\dfrac{m_e\\omega^2 r}{|e|}\\,dr = \\dfrac{m_e\\omega^2 R^2}{2|e|} = \\dfrac{9{,}1\\cdot 10^{-31}\\cdot 104{,}7^2\\cdot 0{,}25^2}{2\\cdot 1{,}6\\cdot 10^{-19}} \\approx 1{,}95\\cdot 10^{-9}\\text{ V}$.",
      "b) Khi có $B = 10^{-2}\\text{ T}$: mỗi bán kính $OA = R$ quét từ thông sinh suất điện động $U_B = \\dfrac{1}{2}B\\omega R^2 = 0{,}5\\cdot 10^{-2}\\cdot 104{,}7\\cdot 0{,}25^2 \\approx 3{,}27\\cdot 10^{-2}\\text{ V} = 32{,}7\\text{ mV}$. Vì $U_0 \\ll U_B$ nên $U \\approx U_B = 32{,}7\\text{ mV}$."
    ]
  },
  {
    code: "5.10",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.10 — Suất điện động xoay chiều trong cuộn dây quay đều",
    prompt: [
      "Một cuộn dây dẫn gồm $N = 100$ vòng quay đều trong từ trường đều $B = 0{,}1\\text{ T}$ với tốc độ $n = 5\\text{ vòng/s}$. Tiết diện ngang của cuộn dây là $S = 100\\text{ cm}^2$. Trục quay vuông góc với trục cuộn dây và vuông góc với đường sức từ. Tìm biểu thức suất điện động cảm ứng trong cuộn dây và giá trị cực đại của nó."
    ],
    hint: "$\\Phi(t) = NBS\\cos(2\\pi n t + \\varphi) \\implies \\mathcal{E}_c(t) = -\\Phi'(t) = 2\\pi n N B S \\sin(2\\pi n t + \\varphi)$.",
    solution: [
      "Từ thông gửi qua cuộn dây tại thời điểm $t$: $\\Phi(t) = N B S\\cos(\\omega t + \\varphi)$ với $\\omega = 2\\pi n = 10\\pi\\text{ rad/s}$ và $S = 10^{-2}\\text{ m}^2$.",
      "Suất điện động cảm ứng: $\\mathcal{E}_c(t) = -\\dfrac{d\\Phi}{dt} = N B S \\omega\\sin(\\omega t + \\varphi) = 3{,}14\\sin(10\\pi t + \\varphi)\\ (\\text{V})$.",
      "Giá trị cực đại của suất điện động: $\\mathcal{E}_{c\\max} = 2\\pi n N B S = 2\\cdot 3{,}14\\cdot 5\\cdot 100\\cdot 0{,}1\\cdot 10^{-2} = 3{,}14\\text{ V}$."
    ]
  },
  {
    code: "5.12",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.12 — Đo cảm ứng từ bằng cuộn dây nối với điện kế xung kích",
    prompt: [
      "Để đo cảm ứng từ giữa hai cực của một nam châm điện, người ta đặt vào đó một cuộn dây dẹt $N = 50$ vòng, diện tích mỗi vòng $S = 2\\text{ cm}^2$ sao cho trục cuộn dây song song với đường sức từ. Cuộn dây nối kín với một điện kế xung kích có điện trở $R = 2\\cdot 10^3\\ \\Omega$ (điện trở cuộn dây rất nhỏ so với $R$). Khi rút nhanh cuộn dây ra khỏi nam châm, kim điện kế lệch $n = 50$ vạch. Biết mỗi vạch ứng với điện lượng $q_0 = 2\\cdot 10^{-8}\\text{ C}$. Tính cảm ứng từ $B$ giữa hai cực nam châm."
    ],
    hint: "Tổng điện lượng phóng qua mạch khi từ thông biến thiên chỉ phụ thuộc $\\Delta\\Phi$ và $R$ (không phụ thuộc rút nhanh hay chậm miễn là đủ nhanh cho điện kế xung kích): $q = n q_0 = \\dfrac{|\\Delta\\Phi|}{R} = \\dfrac{NBS}{R}$.",
    solution: [
      "Khi rút cuộn dây ra khỏi từ trường, độ biến thiên từ thông là $|\\Delta\\Phi| = N B S - 0 = N B S$.",
      "Điện lượng cảm ứng chuyển qua điện kế: $q = \\displaystyle\\int I\\,dt = \\dfrac{|\\Delta\\Phi|}{R} = \\dfrac{NBS}{R}$.",
      "Mà $q = n q_0 = 50\\cdot 2\\cdot 10^{-8} = 10^{-6}\\text{ C}$, suy ra:<br>$B = \\dfrac{R n q_0}{N S} = \\dfrac{2\\cdot 10^3\\cdot 10^{-6}}{50\\cdot 2\\cdot 10^{-4}} = 0{,}20\\text{ T}$."
    ]
  },
  {
    code: "5.14",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.14 — Quá trình tắt dòng tự cảm khi mở khoá K trong mạch RL",
    diagram: SVG_75_514,
    prompt: [
      "Cho mạch điện như hình vẽ: cuộn dây có độ tự cảm $L = 6\\text{ H}$, điện trở thuần $R = 200\\ \\Omega$ mắc song song với điện trở $R_1 = 1000\\ \\Omega$ giữa hai nút $A, B$. Hệ được cấp bởi nguồn một chiều $U = 120\\text{ V}$ qua khoá $K$. Sau khi dòng điện đã ổn định, người ta mở khoá $K$. Tìm độ lớn hiệu điện thế giữa hai điểm $A$ và $B$ sau khi mở khoá $K$ một khoảng thời gian $\\tau = 0{,}001\\text{ s}$."
    ],
    hint: "Ngay trước khi mở $K$, dòng qua cuộn cảm là $I_0 = U/R = 0{,}6\\text{ A}$. Sau khi mở $K$, cuộn cảm phóng dòng tự cảm khép kín qua $R_1$ theo phương trình $-L\\frac{dI}{dt} = (R + R_1)I$. Chú ý $U_{AB}$ ngay sau khi mở $K$ nhảy vọt lên tới $I_0 R_1 = 600\\text{ V} > 120\\text{ V}$!",
    solution: [
      "Trước khi mở khoá $K$ (trạng thái ổn định một chiều): cường độ dòng điện qua cuộn cảm là $I_0 = \\dfrac{U}{R} = \\dfrac{120}{200} = 0{,}60\\text{ A}$.",
      "Sau khi mở khoá $K$, mạch kín gồm cuộn dây $(L, R)$ nối tiếp với $R_1$: $\\mathcal{E}_{tc} = I(R + R_1) \\iff -L\\dfrac{dI}{dt} = (R + R_1)I$.",
      "Tích phân từ $0$ đến $t$: $\\ln\\dfrac{I}{I_0} = -\\dfrac{R + R_1}{L}t \\implies I(t) = I_0 e^{-\\frac{R + R_1}{L}t}$.",
      "Độ lớn hiệu điện thế giữa $A$ và $B$ tại $t = \\tau = 10^{-3}\\text{ s}$:<br>$|U_{AB}(\\tau)| = I(\\tau)R_1 = \\dfrac{U}{R}R_1 e^{-\\frac{R + R_1}{L}\\tau} = \\dfrac{120}{200}\\cdot 1000\\cdot e^{-\\frac{200 + 1000}{6}\\cdot 0{,}001} = 600\\cdot e^{-0{,}2} \\approx 491{,}24\\text{ V}$."
    ]
  },
  {
    code: "5.16",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: true,
    examTag: "CK 20232",
    title: "Bài 5.16 — Độ tự cảm của ống dây thẳng khi không lõi và có lõi sắt",
    prompt: [
      "Tìm độ tự cảm $L$ của một ống dây thẳng dài gồm $N = 400$ vòng, chiều dài $l = 20\\text{ cm}$, diện tích tiết diện ngang $S = 9\\text{ cm}^2$ trong hai trường hợp:",
      "a) Ống dây không có lõi sắt ($\\mu = 1$).",
      "b) Ống dây có lõi sắt với độ từ thẩm $\\mu = 400$."
    ],
    hint: "Dùng công thức độ tự cảm của solenoid dài: $L = \\mu\\mu_0\\dfrac{N^2 S}{l}$.",
    solution: [
      "a) Khi không có lõi sắt ($\\mu = 1$):<br>$L_0 = \\mu_0\\dfrac{N^2 S}{l} = \\dfrac{4\\pi\\cdot 10^{-7}\\cdot 400^2\\cdot 9\\cdot 10^{-4}}{0{,}20} \\approx 9{,}05\\cdot 10^{-4}\\text{ H} \\approx 0{,}90\\text{ mH}$.",
      "b) Khi có lõi sắt ($\\mu = 400$):<br>$L = \\mu L_0 = 400\\cdot 9{,}05\\cdot 10^{-4} \\approx 0{,}362\\text{ H} \\approx 0{,}36\\text{ H}$."
    ]
  },
  {
    code: "5.17",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.17 — Tìm số vòng của ống dây quấn sát nhau một lớp",
    prompt: [
      "Một ống dây thẳng không lõi sắt có đường kính ống $D = 4\\text{ cm}$, độ tự cảm $L = 0{,}001\\text{ H}$, được quấn bởi loại dây dẫn có đường kính (kể cả vỏ cách điện) $d = 0{,}6\\text{ mm}$. Các vòng dây được quấn sát nhau và chỉ quấn một lớp. Tính số vòng $N$ của ống dây."
    ],
    hint: "Quấn sát nhau chỉ 1 lớp nên chiều dài ống dây chính là $l = N\\cdot d$! Thay $l = Nd$ và $S = \\pi D^2 / 4$ vào $L = \\mu_0\\dfrac{N^2 S}{l}$.",
    solution: [
      "Vì các vòng quấn sát nhau thành một lớp nên chiều dài ống dây là $l = N d$, tiết diện ống $S = \\dfrac{\\pi D^2}{4}$.",
      "Độ tự cảm: $L = \\mu_0\\dfrac{N^2 S}{N d} = \\mu_0\\dfrac{N \\pi D^2}{4d} \\implies N = \\dfrac{4 L d}{\\mu_0 \\pi D^2}$.",
      "Thay số: $N = \\dfrac{4\\cdot 10^{-3}\\cdot 0{,}6\\cdot 10^{-3}}{4\\pi\\cdot 10^{-7}\\cdot\\pi\\cdot (0{,}04)^2} = \\dfrac{6\\cdot 10^{-7}}{\\pi^2\\cdot 10^{-7}\\cdot 1{,}6\\cdot 10^{-3}} \\approx 380\\text{ vòng}$."
    ]
  },
  {
    code: "5.23",
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: false,
    title: "Bài 5.23 — Tính dòng điện từ mật độ năng lượng từ trường của ống dây",
    prompt: [
      "Một ống dây thẳng dài $l = 50\\text{ cm}$, diện tích tiết diện ngang $S = 2\\text{ cm}^2$, có độ tự cảm $L = 2\\cdot 10^{-7}\\text{ H}$. Tìm cường độ dòng điện $I$ chạy trong ống dây để mật độ năng lượng từ trường bên trong ống dây bằng $w = 10^{-3}\\text{ J/m}^3$."
    ],
    hint: "Năng lượng từ trường trong thể tích $V = Sl$ của ống dây là $W = w\\cdot Sl = \\frac{1}{2}LI^2$.",
    solution: [
      "Mật độ năng lượng từ trường trong lòng ống dây đều: $w = \\dfrac{W}{V} = \\dfrac{\\frac{1}{2}LI^2}{S l}$.",
      "Rút ra cường độ dòng điện: $I = \\sqrt{\\dfrac{2 S l w}{L}} = \\sqrt{\\dfrac{2\\cdot 2\\cdot 10^{-4}\\cdot 0{,}50\\cdot 10^{-3}}{2\\cdot 10^{-7}}} = 1{,}0\\text{ A}$."
    ]
  },

  // ==================== CHƯƠNG 7, 8, 10: TRƯỜNG ĐT, DAO ĐỘNG & SÓNG (13 BÀI) ====================
  {
    code: "7.5",
    chapter: 7,
    chapterLabel: "Chương 7 • Trường điện từ",
    hot: false,
    title: "Bài 7.5 — Giá trị cực đại của mật độ dòng điện dịch trong dây đồng",
    prompt: [
      "Tính giá trị cực đại của mật độ dòng điện dịch xuất hiện bên trong dây đồng có điện dẫn suất $\\sigma = 6\\cdot 10^{7}\\ \\Omega^{-1}\\text{m}^{-1}$ khi có dòng điện xoay chiều với cường độ cực đại $I_0 = 2\\text{ A}$ và chu kỳ $T = 0{,}01\\text{ s}$ chạy qua dây. Biết tiết diện ngang của dây là $S = 0{,}5\\text{ mm}^2$ (coi $\\varepsilon = 1$)."
    ],
    hint: "Dùng định luật Ohm vi phân $j = \\sigma E \\implies E(t) = \\dfrac{I_0\\cos\\omega t}{\\sigma S}$, sau đó tính $j_d = \\varepsilon_0\\dfrac{\\partial E}{\\partial t}$.",
    solution: [
      "Tần số góc $\\omega = \\dfrac{2\\pi}{T} = 200\\pi\\text{ rad/s}$. Theo định luật Ohm dạng vi phân: $E(t) = \\dfrac{j(t)}{\\sigma} = \\dfrac{I_0}{\\sigma S}\\cos\\omega t$.",
      "Mật độ dòng điện dịch trong dây: $j_d = \\dfrac{\\partial D}{\\partial t} = \\varepsilon_0\\dfrac{\\partial E}{\\partial t} = -\\dfrac{\\varepsilon_0 \\omega I_0}{\\sigma S}\\sin\\omega t$.",
      "Biên độ mật độ dòng điện dịch: $j_{d\\max} = \\dfrac{\\varepsilon_0 \\omega I_0}{\\sigma S} = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 200\\pi\\cdot 2}{6\\cdot 10^7\\cdot 0{,}5\\cdot 10^{-6}} \\approx 3{,}71\\cdot 10^{-10}\\text{ A/m}^2$."
    ]
  },
  {
    code: "7.6",
    chapter: 7,
    chapterLabel: "Chương 7 • Trường điện từ",
    hot: false,
    title: "Bài 7.6 — Tỉ số dòng điện dẫn và dòng điện dịch trong thanh kim loại cao tần",
    prompt: [
      "Khi phóng dòng điện cao tần vào một thanh natri có điện dẫn suất $\\sigma = 0{,}23\\cdot 10^{8}\\ \\Omega^{-1}\\text{m}^{-1}$ ($\\varepsilon = 1$), mật độ dòng điện dẫn cực đại có giá trị gấp khoảng $40$ triệu lần ($4\\cdot 10^{7}$ lần) mật độ dòng điện dịch cực đại. Xác định chu kỳ biến đổi $T$ của dòng điện."
    ],
    hint: "Trong cùng trường $E = E_0\\cos\\omega t$: $j_{\\max} = \\sigma E_0$ và $j_{d\\max} = \\varepsilon_0\\omega E_0$. Lập tỉ số sẽ khử được $E_0$!",
    solution: [
      "Tỉ số biên độ mật độ dòng điện dịch và dòng điện dẫn: $\\dfrac{j_{d\\max}}{j_{\\max}} = \\dfrac{\\varepsilon_0\\omega E_0}{\\sigma E_0} = \\dfrac{2\\pi\\varepsilon_0}{\\sigma T}$.",
      "Suy ra chu kỳ: $T = \\dfrac{2\\pi\\varepsilon_0}{\\sigma}\\cdot\\dfrac{j_{\\max}}{j_{d\\max}} = \\dfrac{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 4\\cdot 10^7}{0{,}23\\cdot 10^8} \\approx 9{,}68\\cdot 10^{-11}\\text{ s} \\approx 10^{-10}\\text{ s}$."
    ]
  },
  {
    code: "7.7",
    chapter: 7,
    chapterLabel: "Chương 7 • Trường điện từ",
    hot: true,
    examTag: "CK 20241 (11206)",
    title: "Bài 7.7 — Mật độ dòng điện dịch trong tụ điện phẳng mắc nguồn xoay chiều",
    prompt: [
      "Một tụ điện phẳng chứa đầy điện môi có hằng số điện môi $\\varepsilon = 6$, khoảng cách hai bản $d = 0{,}4\\text{ cm}$, được mắc vào hiệu điện thế xoay chiều $U = U_0\\cos\\omega t$ với $U_0 = 300\\text{ V}$, chu kỳ $T = 0{,}01\\text{ s}$. Tìm biểu thức và biên độ mật độ dòng điện dịch giữa hai bản tụ."
    ],
    hint: "$E(t) = \\dfrac{U_0}{d}\\cos\\omega t \\implies D(t) = \\dfrac{\\varepsilon\\varepsilon_0 U_0}{d}\\cos\\omega t \\implies j_d = \\dfrac{\\partial D}{\\partial t}$.",
    solution: [
      "Với $\\omega = \\dfrac{2\\pi}{T} = 200\\pi\\text{ rad/s}$, cường độ điện trường trong tụ là $E = \\dfrac{U_0}{d}\\cos(200\\pi t)$.",
      "Mật độ dòng điện dịch: $j_d = \\dfrac{\\partial D}{\\partial t} = \\varepsilon\\varepsilon_0\\dfrac{\\partial E}{\\partial t} = -\\dfrac{2\\pi\\varepsilon\\varepsilon_0 U_0}{T d}\\sin\\left(\\dfrac{2\\pi t}{T}\\right)$.",
      "Về độ lớn: $|j_d| = \\dfrac{2\\pi\\cdot 6\\cdot 8{,}86\\cdot 10^{-12}\\cdot 300}{0{,}01\\cdot 4\\cdot 10^{-3}}|\\sin(200\\pi t)| \\approx 2{,}5\\cdot 10^{-3}|\\sin(200\\pi t)|\\ (\\text{A/m}^2)$ (biên độ $j_{d\\max} = 2{,}5\\text{ mA/m}^2$)."
    ]
  },
  {
    code: "8.23",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.23 — Phương trình, năng lượng và tần số mạch dao động LC lý tưởng",
    prompt: [
      "Một mạch dao động điện từ gồm tụ điện $C = 0{,}25\\ \\mu\\text{F}$, cuộn cảm $L = 1{,}015\\text{ H}$ và điện trở $R = 0$. Ban đầu ($t = 0$) hai bản tụ được tích điện đến $Q_0 = 2{,}5\\cdot 10^{-6}\\text{ C}$ rồi đóng mạch.",
      "a) Viết phương trình dao động của điện tích $q(t)$ và dòng điện $i(t)$.",
      "b) Tính năng lượng điện từ của mạch.",
      "c) Tính tần số dao động riêng của mạch."
    ],
    hint: "$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$; tại $t = 0$ có $q(0) = Q_0$ và $i(0) = 0$ nên $\\varphi = 0$.",
    solution: [
      "Tần số góc riêng: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{1{,}015\\cdot 0{,}25\\cdot 10^{-6}}} \\approx 2{,}0\\cdot 10^{3}\\text{ rad/s}$.",
      "a) Vì $q(0) = Q_0 \\implies \\varphi = 0$: $q(t) = 2{,}5\\cdot 10^{-6}\\cos(2000t)\\ (\\text{C})$ và $i(t) = q'(t) = -5{,}0\\cdot 10^{-3}\\sin(2000t)\\ (\\text{A})$.",
      "b) Năng lượng điện từ: $W = \\dfrac{Q_0^2}{2C} = \\dfrac{(2{,}5\\cdot 10^{-6})^2}{2\\cdot 0{,}25\\cdot 10^{-6}} = 1{,}25\\cdot 10^{-5}\\text{ J}$.",
      "c) Tần số dao động: $f = \\dfrac{\\omega_0}{2\\pi} = \\dfrac{2000}{2\\pi} \\approx 318{,}3\\text{ Hz}$."
    ]
  },
  {
    code: "8.24",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.24 — Khảo sát mạch LC từ phương trình điện tích q(t)",
    prompt: [
      "Một mạch dao động lý tưởng ($R = 0$) có độ tự cảm $L = 1\\text{ H}$. Điện tích trên bản tụ biến thiên theo phương trình $q(t) = \\dfrac{5}{\\pi}\\cdot 10^{-5}\\cos(400\\pi t)\\ (\\text{C})$. Tìm:",
      "a) Chu kỳ dao động $T$ của mạch.",
      "b) Điện dung $C$ của tụ điện.",
      "c) Biểu thức cường độ dòng điện $i(t)$ trong mạch.",
      "d) Năng lượng điện từ của mạch."
    ],
    hint: "Đọc trực tiếp $Q_0 = \\frac{5}{\\pi}\\cdot 10^{-5}\\text{ C}$ và $\\omega_0 = 400\\pi\\text{ rad/s}$ từ phương trình $q(t)$.",
    solution: [
      "a) Chu kỳ dao động: $T = \\dfrac{2\\pi}{\\omega_0} = \\dfrac{2\\pi}{400\\pi} = 0{,}005\\text{ s} = 5\\text{ ms}$.",
      "b) Điện dung của tụ: $C = \\dfrac{1}{\\omega_0^2 L} = \\dfrac{1}{(400\\pi)^2\\cdot 1} \\approx 6{,}33\\cdot 10^{-7}\\text{ F} = 0{,}633\\ \\mu\\text{F}$.",
      "c) Cường độ dòng điện: $i(t) = q'(t) = -\\dfrac{5}{\\pi}\\cdot 10^{-5}\\cdot 400\\pi\\sin(400\\pi t) = -0{,}02\\sin(400\\pi t)\\ (\\text{A})$.",
      "d) Năng lượng điện từ: $W = \\dfrac{1}{2}L I_0^2 = \\dfrac{1}{2}\\cdot 1\\cdot (0{,}02)^2 = 2{,}0\\cdot 10^{-4}\\text{ J}$."
    ]
  },
  {
    code: "8.25",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.25 — Từ thông cực đại gửi qua một vòng dây của cuộn cảm trong mạch LC",
    prompt: [
      "Một mạch dao động lý tưởng gồm cuộn cảm $L = 5\\cdot 10^{-6}\\text{ H}$ (gồm $Z = 30$ vòng dây) và tụ điện $C = 2\\cdot 10^{-4}\\text{ F}$. Hiệu điện thế cực đại trên hai bản tụ là $U_0 = 120\\text{ V}$. Xác định giá trị cực đại của từ thông gửi qua MỘT vòng dây của cuộn cảm."
    ],
    hint: "Tổng từ thông qua cả cuộn cảm là $\\Phi_{\\text{toàn phần}} = Z\\Phi_1 = L i$. Từ bảo toàn năng lượng $\\frac{1}{2}LI_0^2 = \\frac{1}{2}CU_0^2$ rút $I_0$.",
    solution: [
      "Biên độ dòng điện trong mạch: $I_0 = U_0\\sqrt{\\dfrac{C}{L}}$.",
      "Từ thông cực đại qua 1 vòng dây (giả sử các vòng như nhau): $\\Phi_{1\\max} = \\dfrac{L I_0}{Z} = \\dfrac{U_0\\sqrt{LC}}{Z}$.",
      "Thay số: $\\Phi_{1\\max} = \\dfrac{120\\sqrt{5\\cdot 10^{-6}\\cdot 2\\cdot 10^{-4}}}{30} = 4\\cdot\\sqrt{10^{-9}} \\approx 1{,}265\\cdot 10^{-4}\\text{ Wb} = 12{,}65\\cdot 10^{-5}\\text{ Wb}$."
    ]
  },
  {
    code: "8.26",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.26 — Chu kỳ và độ giảm biên độ điện áp của mạch dao động tắt dần RLC",
    prompt: [
      "Một mạch dao động $RLC$ nối tiếp có $C = 0{,}405\\ \\mu\\text{F}$, $L = 10^{-2}\\text{ H}$ và điện trở $R = 2\\ \\Omega$. Tìm:",
      "a) Chu kỳ dao động tắt dần $T$ của mạch.",
      "b) Sau thời gian một chu kỳ, biên độ hiệu điện thế giữa hai bản tụ giảm đi bao nhiêu lần?"
    ],
    hint: "$\\beta = \\dfrac{R}{2L}$, $\\omega = \\sqrt{\\dfrac{1}{LC} - \\beta^2}$, $T = \\dfrac{2\\pi}{\\omega}$ và tỉ số giảm sau 1 chu kỳ là $\\dfrac{U(t)}{U(t+T)} = e^{\\beta T} = e^\\delta$.",
    solution: [
      "a) Hệ số tắt dần $\\beta = \\dfrac{R}{2L} = \\dfrac{2}{2\\cdot 10^{-2}} = 100\\text{ s}^{-1}$. Tần số góc $\\omega = \\sqrt{\\dfrac{1}{10^{-2}\\cdot 0{,}405\\cdot 10^{-6}} - 100^2} \\approx 1{,}571\\cdot 10^{4}\\text{ rad/s}$.<br>Chu kỳ dao động: $T = \\dfrac{2\\pi}{\\omega} \\approx 4{,}0\\cdot 10^{-4}\\text{ s}$.",
      "b) Sau một chu kỳ $T$, hiệu điện thế giảm đi: $\\dfrac{u(t)}{u(t+T)} = e^{\\beta T} = e^{100\\cdot 4\\cdot 10^{-4}} = e^{0{,}04} \\approx 1{,}041\\text{ lần}$."
    ]
  },
  {
    code: "8.27",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.27 — Tính thời gian năng lượng mạch giảm 99% từ giảm lượng loga δ",
    prompt: [
      "Một mạch dao động tắt dần có điện dung $C = 1{,}1\\cdot 10^{-9}\\text{ F}$, độ tự cảm $L = 5\\cdot 10^{-5}\\text{ H}$ và giảm lượng loga $\\delta = 0{,}005$. Hỏi sau thời gian bao lâu thì năng lượng điện từ trong mạch giảm đi $99\\%$?"
    ],
    hint: "Năng lượng $W(t) = W_0 e^{-2\\beta t}$ (hệ số $2\\beta$ chứ không phải $\\beta$!). Mất $99\\%$ nghĩa là còn lại $1 - \\eta = 0{,}01$. Với $\\delta \\ll 1$ thì $T \\approx 2\\pi\\sqrt{LC}$ và $\\beta = \\delta / T$.",
    solution: [
      "Tỉ số năng lượng còn lại sau thời gian $\\Delta t$: $\\dfrac{W(t + \\Delta t)}{W(t)} = e^{-2\\beta\\Delta t} = 1 - \\eta = 0{,}01 \\implies \\Delta t = \\dfrac{-\\ln(1 - \\eta)}{2\\beta}$.",
      "Do $\\delta = \\beta T = 0{,}005 \\ll 1$ nên $T \\approx 2\\pi\\sqrt{LC} \\implies \\beta = \\dfrac{\\delta}{2\\pi\\sqrt{LC}}$.",
      "Vậy $\\Delta t = \\dfrac{-\\pi\\sqrt{LC}\\ln(0{,}01)}{\\delta} = \\dfrac{-3{,}14\\sqrt{5\\cdot 10^{-5}\\cdot 1{,}1\\cdot 10^{-9}}\\cdot(-4{,}605)}{0{,}005} \\approx 6{,}8\\cdot 10^{-4}\\text{ s}$."
    ]
  },
  {
    code: "8.28",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.28 — Biên độ dòng điện dao động cưỡng bức trong mạch RLC",
    prompt: [
      "Một mạch dao động nối tiếp có $C = 35{,}4\\ \\mu\\text{F}$, $L = 0{,}7\\text{ H}$ và điện trở $R = 100\\ \\Omega$. Đặt vào mạch một nguồn điện xoay chiều có tần số $f = 50\\text{ Hz}$, biên độ suất điện động $\\mathcal{E}_0 = 220\\text{ V}$. Tìm biên độ cường độ dòng điện cưỡng bức ổn định trong mạch."
    ],
    hint: "$\\Omega = 2\\pi f = 100\\pi\\text{ rad/s}$, $Z_L = \\Omega L$, $Z_C = \\dfrac{1}{\\Omega C}$, và $I_0 = \\dfrac{\\mathcal{E}_0}{\\sqrt{R^2 + (Z_L - Z_C)^2}}$.",
    solution: [
      "Tần số góc ngoại lực: $\\Omega = 2\\pi f = 100\\pi\\text{ rad/s}$. Cảm kháng $Z_L = 100\\pi\\cdot 0{,}7 \\approx 219{,}9\\ \\Omega$; dung kháng $Z_C = \\dfrac{1}{100\\pi\\cdot 35{,}4\\cdot 10^{-6}} \\approx 89{,}9\\ \\Omega$.",
      "Biên độ dòng điện cưỡng bức: $I_0 = \\dfrac{\\mathcal{E}_0}{\\sqrt{R^2 + (Z_L - Z_C)^2}} = \\dfrac{220}{\\sqrt{100^2 + (219{,}9 - 89{,}9)^2}} = \\dfrac{220}{\\sqrt{100^2 + 130^2}} \\approx 1{,}34\\text{ A}$."
    ]
  },
  {
    code: "8.29",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.29 — Công suất cần cung cấp để duy trì dao động không tắt",
    prompt: [
      "Một mạch dao động gồm cuộn cảm $L = 3\\cdot 10^{-5}\\text{ H}$, điện trở $R = 1\\ \\Omega$ và tụ điện $C = 2{,}2\\cdot 10^{-5}\\text{ F}$. Hỏi công suất trung bình phải cung cấp bù cho mạch là bao nhiêu để duy trì dao động không tắt dần với hiệu điện thế cực đại trên hai bản tụ là $U_0 = 0{,}5\\text{ V}$?"
    ],
    hint: "Để duy trì dao động điều hòa, công suất cung cấp đúng bằng công suất toả nhiệt trung bình trên $R$: $P = \\frac{1}{2}I_0^2 R$, với $I_0 = U_0\\omega_0 C = U_0\\sqrt{C/L}$.",
    solution: [
      "Biên độ dòng điện trong mạch khi duy trì ở tần số riêng $\\omega_0 = 1/\\sqrt{LC}$: $I_0 = U_0\\omega_0 C = U_0\\sqrt{\\dfrac{C}{L}}$.",
      "Công suất toả nhiệt trung bình trong một chu kỳ: $P = \\dfrac{1}{T}\\displaystyle\\int_0^T i^2 R\\,dt = \\dfrac{1}{2}I_0^2 R = \\dfrac{U_0^2 C R}{2L}$.",
      "Thay số: $P = \\dfrac{0{,}5^2\\cdot 2{,}2\\cdot 10^{-5}\\cdot 1}{2\\cdot 3\\cdot 10^{-5}} \\approx 0{,}0917\\text{ W} \\approx 0{,}092\\text{ W}$."
    ]
  },
  {
    code: "8.30",
    chapter: 8,
    chapterLabel: "Chương 8 • Dao động điện từ",
    hot: false,
    title: "Bài 8.30 — Kiểm tra điều kiện xảy ra dao động điện từ khi ghép hai tụ",
    prompt: [
      "Hai tụ điện giống nhau mỗi cái có điện dung $C = 2\\text{ mF}$ được mắc vào một mạch gồm cuộn cảm $L = 1\\text{ mH}$ và điện trở $R = 5\\ \\Omega$. Hỏi những dao động điện từ có xuất hiện trong mạch không nếu hai tụ điện được:",
      "a) Mắc song song.",
      "b) Mắc nối tiếp."
    ],
    hint: "Mạch $RLC$ chỉ dao động tắt dần khi $\\omega_0^2 > \\beta^2 \\iff \\dfrac{1}{LC_b} > \\left(\\dfrac{R}{2L}\\right)^2 \\iff R < 2\\sqrt{\\dfrac{L}{C_b}}$. Nếu $R \\ge 2\\sqrt{L/C_b}$ thì tụ chỉ phóng điện một chiều không dao động!",
    solution: [
      "Hệ số tắt dần: $\\beta = \\dfrac{R}{2L} = \\dfrac{5}{2\\cdot 10^{-3}} = 2500\\text{ s}^{-1} \\implies \\beta^2 = 6{,}25\\cdot 10^{6}\\text{ s}^{-2}$.",
      "a) Khi ghép song song: $C_1 = 2C = 4\\cdot 10^{-3}\\text{ F} \\implies \\omega_{01}^2 = \\dfrac{1}{L C_1} = \\dfrac{1}{10^{-3}\\cdot 4\\cdot 10^{-3}} = 2{,}5\\cdot 10^{5} < \\beta^2$ (hay $2\\sqrt{L/C_1} = 1\\ \\Omega < R$). Vậy mạch <strong>không dao động</strong> (phóng điện không tuần hoàn).",
      "b) Khi ghép nối tiếp: $C_2 = \\dfrac{C}{2} = 10^{-3}\\text{ F} \\implies \\omega_{02}^2 = \\dfrac{1}{L C_2} = 10^{6} < \\beta^2$ (hay $2\\sqrt{L/C_2} = 2\\ \\Omega < R$). Vậy mạch cũng <strong>không có dao động điện từ</strong>."
    ]
  },
  {
    code: "10.20",
    chapter: 10,
    chapterLabel: "Chương 9, 10 • Sóng điện từ",
    hot: false,
    title: "Bài 10.20 — Bước sóng điện từ phát ra từ mạch dao động LC",
    prompt: [
      "Một mạch phát sóng điện từ có điện dung $C = 9\\cdot 10^{-10}\\text{ F}$ và hệ số tự cảm $L = 2\\cdot 10^{-3}\\text{ H}$. Tìm bước sóng điện từ tương ứng trong chân không ($c = 3\\cdot 10^{8}\\text{ m/s}$)."
    ],
    hint: "Sóng điện từ phát ra có cùng chu kỳ với dao động riêng của mạch: $\\lambda = c T = 2\\pi c\\sqrt{LC}$.",
    solution: [
      "Chu kỳ dao động riêng của mạch phát: $T = 2\\pi\\sqrt{LC}$.",
      "Bước sóng điện từ trong chân không: $\\lambda = c T = 2\\pi c\\sqrt{LC} = 2\\cdot 3{,}1416\\cdot 3\\cdot 10^8\\sqrt{2\\cdot 10^{-3}\\cdot 9\\cdot 10^{-10}} \\approx 2529\\text{ m} \\approx 2500\\text{ m}$."
    ]
  },
  {
    code: "10.21",
    chapter: 10,
    chapterLabel: "Chương 9, 10 • Sóng điện từ",
    hot: false,
    title: "Bài 10.21 — Cộng hưởng sóng điện từ xác định hằng số điện môi của tụ",
    prompt: [
      "Một mạch dao động điện từ gồm ống dây có độ tự cảm $L = 3\\cdot 10^{-5}\\text{ H}$ mắc nối tiếp với một tụ điện phẳng có diện tích bản $S = 100\\text{ cm}^2$, khoảng cách giữa hai bản $d = 0{,}1\\text{ mm}$. Hỏi hằng số điện môi $\\varepsilon$ của môi trường lấp đầy giữa hai bản tụ là bao nhiêu, biết mạch cộng hưởng với sóng điện từ có bước sóng trong chân không $\\lambda_{\\text{ch}} = 750\\text{ m}$?"
    ],
    hint: "Khi cộng hưởng: $\\lambda_{\\text{ch}} = 2\\pi c\\sqrt{LC}$ với $C = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$. Bình phương hai vế rút ra $\\varepsilon$!",
    solution: [
      "Khi xảy ra cộng hưởng: $\\dfrac{c}{\\lambda_{\\text{ch}}} = \\dfrac{1}{2\\pi\\sqrt{LC}} \\implies C = \\dfrac{\\lambda_{\\text{ch}}^2}{4\\pi^2 c^2 L}$.",
      "Thay $C = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$ vào được: $\\varepsilon = \\dfrac{\\lambda_{\\text{ch}}^2 d}{4\\pi^2 c^2 \\varepsilon_0 S L}$.",
      "Thay số: $\\varepsilon = \\dfrac{750^2\\cdot 10^{-4}}{4\\cdot 3{,}14^2\\cdot (3\\cdot 10^8)^2\\cdot 8{,}86\\cdot 10^{-12}\\cdot 10^{-2}\\cdot 3\\cdot 10^{-5}} \\approx 5{,}96 \\approx 6$."
    ]
  }
];
