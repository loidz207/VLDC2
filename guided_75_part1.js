// PHẦN 1/2: 30 Bài tập tự luận định hướng gốc trong Slide TS. Đỗ Phúc Hải (Chương 1, 2, 3)
// Chương 1 (19 bài) + Chương 2 (6 bài) + Chương 3 (5 bài) = 30 bài

const SVG_75_HEXAGON = `
<svg viewBox="0 0 260 150" class="question-svg" style="max-width:260px" aria-label="Lục giác đều cạnh a đặt 6 điện tích tại 6 đỉnh">
  <polygon points="90,22 170,22 210,75 170,128 90,128 50,75" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.7"/>
  <line x1="90" y1="22" x2="170" y2="128" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
  <line x1="170" y1="22" x2="90" y2="128" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
  <line x1="50" y1="75" x2="210" y2="75" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
  <circle cx="130" cy="75" r="3.5" fill="currentColor"/>
  <text x="130" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">O</text>
  <!-- 6 vertices (TH3 illustrated: 1,4,5 red +, 2,3,6 blue -) -->
  <circle cx="90" cy="22" r="9" fill="#dc2626"/><text x="90" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">1</text>
  <circle cx="170" cy="22" r="9" fill="#2563eb"/><text x="170" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">2</text>
  <circle cx="210" cy="75" r="9" fill="#2563eb"/><text x="210" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">3</text>
  <circle cx="170" cy="128" r="9" fill="#dc2626"/><text x="170" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">4</text>
  <circle cx="90" cy="128" r="9" fill="#dc2626"/><text x="90" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">5</text>
  <circle cx="50" cy="75" r="9" fill="#2563eb"/><text x="50" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">6</text>
  <text x="130" y="15" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">a</text>
</svg>`;

const SVG_75_133 = `
<svg viewBox="0 0 260 135" class="question-svg" style="max-width:260px" aria-label="Hình vẽ bài 1.33">
  <polygon points="45,105 215,105 130,25" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="130" y1="25" x2="130" y2="105" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="45" cy="105" r="8" fill="#dc2626"/>
  <text x="30" y="122" font-size="12" font-weight="700" fill="#dc2626">Q₁</text>
  <circle cx="215" cy="105" r="8" fill="#2563eb"/>
  <text x="220" y="122" font-size="12" font-weight="700" fill="#2563eb">Q₂</text>
  <text x="130" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">C</text>
  <text x="130" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">D</text>
  <text x="88" y="99" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">a</text>
  <text x="172" y="99" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">a</text>
  <text x="138" y="70" font-size="11" font-style="italic" fill="currentColor">a</text>
</svg>`;

const SVG_75_PLANE_HOLE = `
<svg viewBox="0 0 270 125" class="question-svg" style="max-width:270px" aria-label="Mặt phẳng tích điện khoét lỗ tròn bán kính a">
  <polygon points="24,20 120,8 120,100 24,112" fill="#3b82f6" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.5"/>
  <ellipse cx="72" cy="60" rx="14" ry="26" fill="var(--surface)" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
  <line x1="72" y1="60" x2="236" y2="60" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="72" y1="60" x2="72" y2="34" stroke="#dc2626" stroke-width="1.4"/>
  <text x="80" y="47" font-size="11" font-style="italic" fill="#dc2626">a</text>
  <circle cx="198" cy="60" r="4" fill="#dc2626"/>
  <text x="198" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">M</text>
  <line x1="72" y1="94" x2="198" y2="94" stroke="currentColor" stroke-width="1"/>
  <text x="135" y="108" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">b</text>
  <text x="40" y="32" font-size="12" font-weight="700" fill="#2563eb">+σ</text>
</svg>`;

window.GUIDED_75_PART1 = [
  // ==================== CHƯƠNG 1: ĐIỆN TRƯỜNG TĨNH (19 BÀI) ====================
  {
    code: "1.5",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.5 — Hai quả cầu tích điện treo dây nhúng vào chất điện môi lỏng",
    prompt: [
      "Hai quả cầu mang điện có bán kính và khối lượng bằng nhau được treo ở hai đầu sợi dây mảnh có chiều dài bằng nhau vào cùng một điểm. Người ta nhúng ngập chúng vào một chất điện môi lỏng (dầu) có khối lượng riêng $\\rho_1$ và hằng số điện môi $\\varepsilon$.",
      "Hỏi khối lượng riêng $\\rho$ của chất làm quả cầu phải bằng bao nhiêu để góc lệch giữa các sợi dây trong không khí và trong chất điện môi là như nhau?"
    ],
    hint: "Viết điều kiện cân bằng lực $\\vec{P} + \\vec{T} + \\vec{F} = \\vec{0}$ trong không khí ($\\tan\\alpha = F/P$) và khi nhúng trong dầu ($\\vec{P} + \\vec{T}' + \\vec{F}' + \\vec{F}_A = \\vec{0} \\implies \\tan\\alpha' = F'/(P - F_A)$ với $F' = F/\\varepsilon$).",
    solution: [
      "Trong không khí, tại vị trí cân bằng: $T\\sin\\alpha = F$ và $T\\cos\\alpha = P \\implies \\tan\\alpha = \\dfrac{F}{P} = \\dfrac{kq^2}{r^2 V\\rho g}$.",
      "Khi nhúng trong dầu điện môi $\\varepsilon$, lực tĩnh điện giảm $\\varepsilon$ lần ($F' = \\dfrac{kq^2}{\\varepsilon r^2}$) và xuất hiện thêm lực đẩy Archimedes $F_A = V\\rho_1 g$ hướng thẳng đứng lên trên: $\\tan\\alpha' = \\dfrac{F'}{P - F_A} = \\dfrac{kq^2}{\\varepsilon r^2 V(\\rho - \\rho_1)g}$.",
      "Để góc lệch không đổi ($\\alpha = \\alpha'$, suy ra khoảng cách $r$ cũng không đổi): $\\tan\\alpha = \\tan\\alpha' \\iff V\\rho g = \\varepsilon V(\\rho - \\rho_1)g \\implies \\rho = \\dfrac{\\varepsilon}{\\varepsilon - 1}\\rho_1$."
    ]
  },
  {
    code: "1.9",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "CK 20241",
    title: "Bài 1.9 — Lực điện tác dụng lên điện tích điểm đặt tại tâm nửa vòng xuyến",
    prompt: [
      "Xác định lực tĩnh điện tác dụng lên một điện tích điểm $q = \\dfrac{5}{3}\\cdot 10^{-9}\\text{ C}$ đặt ở tâm $O$ của nửa vòng xuyến mảnh bán kính $r_0 = 5\\text{ cm}$ tích điện đều với điện tích $Q = 3\\cdot 10^{-7}\\text{ C}$ (đặt trong chân không)."
    ],
    hint: "Chia nửa vòng tròn thành các phần tử $dl = r_0\\,d\\alpha$ mang điện tích $dQ = \\dfrac{Q}{\\pi}d\\alpha$ (với $\\alpha \\in [-\\pi/2, \\pi/2]$). Thành phần vuông góc trục đối xứng tự triệt tiêu.",
    solution: [
      "Phần tử $dl = r_0\\,d\\alpha$ mang điện tích $dQ = \\dfrac{Q}{\\pi r_0}r_0\\,d\\alpha = \\dfrac{Q}{\\pi}d\\alpha$, gây ra lực $dF = \\dfrac{q\\,dQ}{4\\pi\\varepsilon_0 r_0^2} = \\dfrac{Qq}{4\\pi^2\\varepsilon_0 r_0^2}d\\alpha$.",
      "Chọn trục $Ox$ trùng trục đối xứng của nửa vòng tròn: thành phần $F_y = \\displaystyle\\int_{-\\pi/2}^{\\pi/2} dF\\sin\\alpha = 0$ do đối xứng.",
      "Độ lớn lực tổng hợp: $F = F_x = \\displaystyle\\int_{-\\pi/2}^{\\pi/2} \\dfrac{Qq}{4\\pi^2\\varepsilon_0 r_0^2}\\cos\\alpha\\,d\\alpha = \\dfrac{Qq}{2\\pi^2\\varepsilon_0 r_0^2}$.",
      "Thay số: $F = \\dfrac{3\\cdot 10^{-7}\\cdot \\frac{5}{3}\\cdot 10^{-9}}{2\\cdot 3{,}14^2\\cdot 8{,}86\\cdot 10^{-12}\\cdot (0{,}05)^2} \\approx 1{,}14\\cdot 10^{-3}\\text{ N}$."
    ]
  },
  {
    code: "1.11",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "GK 2025.1 • CK 20232 & 20241",
    title: "Bài 1.11 — Tìm vị trí cường độ điện trường triệt tiêu giữa hai điện tích",
    prompt: [
      "Cho hai điện tích điểm cùng dấu $q$ và $2q$ đặt cố định cách nhau $l = 10\\text{ cm}$. Hỏi tại điểm nào trên đường thẳng nối hai điện tích ấy cường độ điện trường tổng hợp bị triệt tiêu?"
    ],
    hint: "Hai điện tích cùng dấu nên điểm có $\\vec{E} = \\vec{0}$ phải nằm trong đoạn thẳng nối hai điện tích và gần điện tích có độ lớn nhỏ hơn.",
    solution: [
      "Gọi $M$ nằm trong đoạn nối hai điện tích, cách $q$ một đoạn $r$ và cách $2q$ một đoạn $(l - r)$. Tại $M$, $\\vec{E}_1$ và $\\vec{E}_2$ cùng phương ngược chiều.",
      "Để $\\vec{E} = \\vec{0} \\iff E_1 = E_2 \\iff \\dfrac{|q|}{4\\pi\\varepsilon\\varepsilon_0 r^2} = \\dfrac{2|q|}{4\\pi\\varepsilon\\varepsilon_0 (l - r)^2} \\implies (l - r)^2 = 2r^2$.",
      "Lấy căn dương ($0 < r < l$): $l - r = r\\sqrt{2} \\implies r = \\dfrac{l}{1 + \\sqrt{2}} = \\dfrac{10}{1 + \\sqrt{2}} \\approx 4{,}14\\text{ cm}$ (cách điện tích $q$ một đoạn $4{,}14\\text{ cm}$)."
    ]
  },
  {
    code: "1.12",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.12 — Cường độ điện trường tại tâm lục giác đều cạnh a",
    diagram: SVG_75_HEXAGON,
    prompt: [
      "Xác định cường độ điện trường tại tâm $O$ của một lục giác đều cạnh $a$, biết tại 6 đỉnh của nó có đặt:",
      "1) Sáu điện tích điểm bằng nhau về độ lớn và cùng dấu.",
      "2) Ba điện tích âm $(-q)$ và ba điện tích dương $(+q)$ cùng độ lớn $q$ (xét đầy đủ các cách sắp xếp khác nhau trên 6 đỉnh)."
    ],
    hint: "Gộp từng cặp đỉnh đối diện qua tâm $O$: nếu hai đỉnh đối diện cùng dấu thì chúng tự triệt tiêu; nếu trái dấu thì hai vectơ cùng chiều cộng lại thành $E_{\\text{cặp}} = 2\\cdot\\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 a^2} = \\dfrac{q}{2\\pi\\varepsilon\\varepsilon_0 a^2}$.",
    solution: [
      "1) <strong>Sáu điện tích cùng dấu:</strong> Ba cặp đỉnh đối diện $(1\\text{–}4)$, $(2\\text{–}5)$, $(3\\text{–}6)$ đều gồm hai điện tích cùng dấu nên từng cặp tự triệt tiêu tại $O \\implies E_O = 0$.",
      "2) <strong>Ba điện tích $+q$ và ba điện tích $-q$</strong> có 3 cấu hình độc lập:<br>• <em>TH1 (Đặt xen kẽ $+, -, +, -, +, -$):</em> Ba cặp đối diện đều trái dấu, tạo ra 3 vectơ có cùng độ lớn $E_0 = \\dfrac{q}{2\\pi\\varepsilon\\varepsilon_0 a^2}$ nhưng lệch nhau từng đôi $120^\\circ \\implies \\vec{E}_O = \\vec{0}$ ($E_O = 0$).<br>• <em>TH2 (3 dương liên tiếp $1, 2, 3$ và 3 âm liên tiếp $4, 5, 6$):</em> Ba cặp đối diện tạo ra 3 vectơ cùng độ lớn $E_0$, trong đó hai vectơ ngoài hợp với vectơ giữa góc $60^\\circ$: $E_O = E_0 + 2E_0\\cos 60^\\circ = 2E_0 = \\dfrac{q}{\\pi\\varepsilon\\varepsilon_0 a^2}$.<br>• <em>TH3 (2 dương liền nhau tách với 1 dương, ví dụ $1, 4, 5$ dương và $2, 3, 6$ âm như hình):</em> Cặp $(1\\text{–}4)$ cùng dương triệt tiêu, cặp $(3\\text{–}6)$ cùng âm triệt tiêu, chỉ còn cặp $(2\\text{–}5)$ trái dấu $\\implies E_O = E_{25} = \\dfrac{q}{2\\pi\\varepsilon\\varepsilon_0 a^2}$."
    ]
  },
  {
    code: "1.13",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.13 — Góc lệch của quả cầu treo cạnh mặt phẳng vô hạn tích điện đều",
    prompt: [
      "Cho $AA'$ là một mặt phẳng thẳng đứng rộng vô hạn tích điện đều với mật độ điện mặt $\\sigma = 4\\cdot 10^{-9}\\text{ C/cm}^2$ và $B$ là một quả cầu nhỏ tích điện cùng dấu với mặt phẳng, được treo bằng sợi dây mảnh trong không khí. Khối lượng quả cầu $m = 1\\text{ g}$, điện tích quả cầu $q = 10^{-9}\\text{ C}$. Hỏi sợi dây treo lệch đi một góc $\\alpha$ bằng bao nhiêu so với phương thẳng đứng?"
    ],
    hint: "Đổi đơn vị $\\sigma = 4\\cdot 10^{-9}\\text{ C/cm}^2 = 4\\cdot 10^{-5}\\text{ C/m}^2$! Điện trường của một mặt phẳng vô hạn là $E = \\dfrac{\\sigma}{2\\varepsilon_0}$.",
    solution: [
      "Đổi đơn vị: $\\sigma = 4\\cdot 10^{-9}\\text{ C/cm}^2 = 4\\cdot 10^{-5}\\text{ C/m}^2$; $m = 10^{-3}\\text{ kg}$.",
      "Quả cầu cân bằng dưới tác dụng của $\\vec{P}, \\vec{T}, \\vec{F}$: $T\\sin\\alpha = F = qE = \\dfrac{\\sigma q}{2\\varepsilon_0}$ và $T\\cos\\alpha = mg$.",
      "Suy ra: $\\tan\\alpha = \\dfrac{\\sigma q}{2\\varepsilon_0 mg} = \\dfrac{4\\cdot 10^{-5}\\cdot 10^{-9}}{2\\cdot 8{,}86\\cdot 10^{-12}\\cdot 10^{-3}\\cdot 9{,}81} \\approx 0{,}230 \\implies \\alpha \\approx 13^\\circ$."
    ]
  },
  {
    code: "1.16",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.16 — Cường độ điện trường trên trung trực của thanh tích điện đều",
    prompt: [
      "Một thanh mảnh thẳng tích điện đều với điện tích $q = 2\\cdot 10^{-7}\\text{ C}$ đặt trong không khí. Xác định cường độ điện trường tại điểm $P$ cách đều hai đầu thanh một khoảng $R = 300\\text{ cm}$ và cách trung điểm của thanh một đoạn $R_0 = 10\\text{ cm}$."
    ],
    hint: "Chia thanh chiều dài $l = 2\\sqrt{R^2 - R_0^2}$ thành phần tử $dx$ mang điện $dq = (q/l)dx$, đặt $x = R_0\\tan\\alpha$ để tính tích phân $\\int dE\\cos\\alpha$.",
    solution: [
      "Chiều dài thanh: $l = 2\\sqrt{R^2 - R_0^2}$. Phần tử $dx$ cách trung điểm đoạn $x$ gây ra hình chiếu điện trường lên đường trung trực là $dE_y = \\dfrac{q R_0\\,dx}{4\\pi\\varepsilon_0 l (R_0^2 + x^2)^{3/2}}$ (thành phần song song thanh triệt tiêu do đối xứng).",
      "Đặt $x = R_0\\tan\\alpha \\implies dx = \\dfrac{R_0\\,d\\alpha}{\\cos^2\\alpha}$, với $\\sin\\alpha_0 = \\dfrac{l/2}{R} = \\dfrac{l}{2R}$:",
      "$E = \\dfrac{q}{4\\pi\\varepsilon_0 l R_0}\\displaystyle\\int_{-\\alpha_0}^{\\alpha_0} \\cos\\alpha\\,d\\alpha = \\dfrac{2q\\sin\\alpha_0}{4\\pi\\varepsilon_0 l R_0} = \\dfrac{q}{4\\pi\\varepsilon_0 R R_0}$.",
      "Thay số ($R = 3\\text{ m}, R_0 = 0{,}1\\text{ m}$): $E = \\dfrac{2\\cdot 10^{-7}}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 3\\cdot 0{,}1} \\approx 6{,}0\\cdot 10^{3}\\text{ V/m}$."
    ]
  },
  {
    code: "1.17",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.17 — Mặt phẳng rộng vô hạn tích điện đều bị khoét lỗ tròn",
    diagram: SVG_75_PLANE_HOLE,
    prompt: [
      "Một mặt phẳng rộng vô hạn tích điện đều với mật độ $\\sigma$ đặt trong môi trường $\\varepsilon$. Tại khoảng giữa của mặt có khoét một lỗ tròn bán kính $a$. Tính cường độ điện trường tại điểm $M$ nằm trên đường thẳng vuông góc với mặt phẳng đi qua tâm lỗ tròn và cách tâm đó một đoạn $b$."
    ],
    hint: "Dùng nguyên lý chồng chất: coi mặt phẳng có lỗ = mặt phẳng nguyên vẹn tích điện $(+\\sigma)$ chồng chất với đĩa tròn bán kính $a$ đặt khít vào lỗ nhưng tích điện $(-\\sigma)$.",
    solution: [
      "Điện trường của mặt phẳng vô hạn nguyên vẹn mang mật độ $+\\sigma$: $E_1 = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$.",
      "Điện trường của đĩa tròn bán kính $a$ mang mật độ $-\\sigma$ tại $M$ (ngược chiều $\\vec{E}_1$): $E_2 = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}\\left(1 - \\dfrac{1}{\\sqrt{1 + a^2/b^2}}\\right)$.",
      "Theo nguyên lý chồng chất điện trường: $E = E_1 - E_2 = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0\\sqrt{1 + a^2/b^2}} = \\dfrac{\\sigma b}{2\\varepsilon\\varepsilon_0\\sqrt{a^2 + b^2}}$."
    ]
  },
  {
    code: "1.18",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.18 — Lực điện của dây thẳng dài tác dụng lên hạt bụi (Định lý O–G)",
    prompt: [
      "Một hạt bụi mang điện tích $q_2 = -1{,}7\\cdot 10^{-16}\\text{ C}$ nằm gần trung điểm của một sợi dây dẫn thẳng, cách dây một khoảng $R_0 = 0{,}4\\text{ cm}$. Đoạn dây dài $l = 150\\text{ cm} \\gg R_0$, mang điện tích $q_1 = 2\\cdot 10^{-7}\\text{ C}$ phân bố đều trong không khí. Xác định lực điện tác dụng lên hạt bụi."
    ],
    hint: "Vì $R_0 = 0{,}4\\text{ cm} \\ll l = 150\\text{ cm}$, coi dây như dài vô hạn với mật độ dài $\\lambda = q_1/l$ và dùng mặt trụ Gauss bán kính $R_0$.",
    solution: [
      "Chọn mặt Gauss là mặt trụ đồng trục với dây, bán kính $R_0$, chiều dài $l$. Thông lượng của $\\vec{D}$ qua hai đáy bằng $0$, qua mặt bên bằng $D\\cdot 2\\pi R_0 l = q_1 \\implies E = \\dfrac{q_1}{2\\pi\\varepsilon_0 R_0 l}$.",
      "Độ lớn lực hút tĩnh điện tác dụng lên hạt bụi: $F = |q_2|E = \\dfrac{|q_1 q_2|}{2\\pi\\varepsilon_0 R_0 l}$.",
      "Thay số: $F = \\dfrac{2\\cdot 10^{-7}\\cdot 1{,}7\\cdot 10^{-16}}{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 4\\cdot 10^{-3}\\cdot 1{,}5} \\approx 1{,}0\\cdot 10^{-10}\\text{ N}$ (hướng vuông góc vào dây)."
    ]
  },
  {
    code: "1.19",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.19 — So sánh lực của mặt phẳng vô hạn tác dụng lên hai thanh tích điện",
    prompt: [
      "Trong điện trường của một mặt phẳng rộng vô hạn tích điện đều (ở cùng một phía của mặt phẳng), người ta đặt hai thanh tích điện giống hệt nhau (cùng tổng điện tích $q$). Hỏi lực tác dụng của điện trường lên hai thanh đó có như nhau không nếu một thanh đặt song song với mặt phẳng và một thanh đặt vuông góc với mặt phẳng?"
    ],
    hint: "Lưu ý điện trường do mặt phẳng rộng vô hạn tích điện đều gây ra là điện trường ĐỀU ($\\vec{E} = \\text{const}$, không phụ thuộc khoảng cách tới mặt phẳng!).",
    solution: [
      "Mặt phẳng rộng vô hạn tích điện đều sinh ra điện trường đều ($\\vec{E}$ không đổi về cả phương, chiều và độ lớn tại mọi điểm cùng một phía mặt phẳng).",
      "Lực tác dụng lên thanh song song: $\\vec{F}_1 = \\displaystyle\\int_{\\text{thanh 1}} \\vec{E}\\,dq = \\vec{E}\\displaystyle\\int dq = q\\vec{E}$.",
      "Lực tác dụng lên thanh vuông góc: $\\vec{F}_2 = \\displaystyle\\int_{\\text{thanh 2}} \\vec{E}\\,dq = \\vec{E}\\displaystyle\\int dq = q\\vec{E}$.",
      "Vậy lực điện trường tác dụng lên hai thanh <strong>hoàn toàn như nhau</strong> ($\\vec{F}_1 = \\vec{F}_2$)."
    ]
  },
  {
    code: "1.22",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.22 — Cường độ điện trường giữa hai dây dẫn hình trụ song song",
    prompt: [
      "Giữa hai dây dẫn hình trụ dài song song đặt trong không khí, cách nhau một khoảng $l = 15\\text{ cm}$, người ta đặt một hiệu điện thế $U = 1500\\text{ V}$. Bán kính mỗi dây là $r = 0{,}1\\text{ cm} \\ll l$. Hãy xác định cường độ điện trường tại trung điểm của đoạn nối hai trục dây."
    ],
    hint: "Hai dây tích điện trái dấu $\\pm\\lambda$. Tại điểm cách dây 1 đoạn $x$: $E(x) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\left(\\dfrac{1}{x} + \\dfrac{1}{l - x}\\right)$. Tích phân từ $r$ đến $l - r$ để tìm $\\lambda$ theo $U$.",
    solution: [
      "Trên mặt phẳng nối hai trục dây, điện trường do hai dây $+\\lambda$ và $-\\lambda$ gây ra cùng chiều: $E(x) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\left(\\dfrac{1}{x} + \\dfrac{1}{l - x}\\right)$.",
      "Hiệu điện thế giữa hai mặt dây: $U = \\displaystyle\\int_r^{l-r} E(x)\\,dx = \\dfrac{\\lambda}{\\pi\\varepsilon_0}\\ln\\dfrac{l - r}{r} \\implies \\lambda = \\dfrac{\\pi\\varepsilon_0 U}{\\ln\\frac{l - r}{r}}$.",
      "Tại trung điểm $x = l/2$: $E_{\\text{giữa}} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\cdot\\dfrac{4}{l} = \\dfrac{2U}{l\\ln\\frac{l - r}{r}}$.",
      "Thay số: $E_{\\text{giữa}} = \\dfrac{2\\cdot 1500}{0{,}15\\cdot\\ln\\frac{0{,}149}{0{,}001}} \\approx 4{,}0\\cdot 10^{3}\\text{ V/m}$."
    ]
  },
  {
    code: "1.24",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.24 — Công dịch chuyển điện tích từ gần quả cầu ra xa vô cực",
    prompt: [
      "Tính công của lực tĩnh điện khi dịch chuyển điện tích điểm $q_1 = \\dfrac{1}{3}\\cdot 10^{-7}\\text{ C}$ từ điểm $M$ cách bề mặt quả cầu tích điện (bán kính $r = 1\\text{ cm}$) một khoảng $R = 10\\text{ cm}$ ra xa vô cực trong không khí. Biết quả cầu có mật độ điện mặt $\\sigma = 10^{-11}\\text{ C/cm}^2$."
    ],
    hint: "Đổi $\\sigma = 10^{-11}\\text{ C/cm}^2 = 10^{-7}\\text{ C/m}^2$. Khoảng cách từ điểm $M$ đến TÂM quả cầu là $R_1 = r + R = 11\\text{ cm}$!",
    solution: [
      "Tổng điện tích quả cầu: $Q = 4\\pi r^2\\sigma$, với $\\sigma = 10^{-11}\\text{ C/cm}^2 = 10^{-7}\\text{ C/m}^2$. Khoảng cách từ $M$ đến tâm quả cầu là $R_1 = r + R = 11\\text{ cm} = 0{,}11\\text{ m}$.",
      "Công dịch chuyển $q_1$ từ $M$ ra $\\infty$ ($V_\\infty = 0$): $A = q_1(V_M - 0) = \\dfrac{q_1 Q}{4\\pi\\varepsilon_0 (r + R)} = \\dfrac{\\sigma q_1 r^2}{\\varepsilon_0(r + R)}$.",
      "Thay số: $A = \\dfrac{10^{-7}\\cdot \\frac{1}{3}\\cdot 10^{-7}\\cdot (10^{-2})^2}{8{,}86\\cdot 10^{-12}\\cdot 0{,}11} \\approx 3{,}42\\cdot 10^{-7}\\text{ J}$."
    ]
  },
  {
    code: "1.26",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.26 — Tìm mật độ điện dài từ công dịch chuyển điện tích quanh dây thẳng",
    prompt: [
      "Một điện tích điểm $q = \\dfrac{2}{3}\\cdot 10^{-9}\\text{ C}$ ban đầu nằm cách một sợi dây thẳng dài vô hạn tích điện đều một khoảng $r_1 = 4\\text{ cm}$ trong không khí. Dưới tác dụng của lực điện trường do dây gây ra, điện tích dịch chuyển theo hướng đường sức đến khoảng cách $r_2 = 2\\text{ cm}$ và lực điện thực hiện công dương $A = 50\\cdot 10^{-7}\\text{ J}$. Tính mật độ điện dài $\\lambda$ của dây."
    ],
    hint: "$q > 0$ tự dịch chuyển lại gần dây dưới tác dụng của lực điện sinh công dương $A > 0$, chứng tỏ dây mang điện ÂM ($\\lambda < 0$)!",
    solution: [
      "Công của lực điện khi $q$ đi từ $r_1$ đến $r_2$: $A = \\displaystyle\\int_{r_1}^{r_2} q\\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}\\,dr = \\dfrac{q\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_2}{r_1}$.",
      "Vì $r_2 < r_1$ nên $\\ln(r_2/r_1) = -\\ln(r_1/r_2) = -\\ln 2 < 0$. Do $q > 0$ và $A > 0$ (lực điện kéo $q$ lại gần dây) nên dây tích điện âm ($\\lambda < 0$):",
      "$\\lambda = \\dfrac{2\\pi\\varepsilon_0 A}{q\\ln(r_2/r_1)} = -\\dfrac{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 50\\cdot 10^{-7}}{\\frac{2}{3}\\cdot 10^{-9}\\cdot \\ln 2} \\approx -6{,}0\\cdot 10^{-7}\\text{ C/m}$ (độ lớn $|\\lambda| = 6{,}0\\cdot 10^{-7}\\text{ C/m}$)."
    ]
  },
  {
    code: "1.29",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.29 — Điện thế trên trục của đĩa tròn tích điện đều",
    prompt: [
      "Thiết lập công thức tính điện thế tại một điểm $A$ nằm trên trục của một đĩa tròn tích điện đều trong chân không và cách tâm đĩa một khoảng $h$. Đĩa có bán kính $R$ và mật độ điện mặt $\\sigma$ (chọn gốc điện thế ở vô cực)."
    ],
    hint: "Chia đĩa thành các hình vành khăn đồng tâm bán kính $x$, bề rộng $dx$ ($0 \\le x \\le R$), diện tích $dS = 2\\pi x\\,dx$. Mọi điểm trên một vành khăn đều cách $A$ cùng khoảng $\\sqrt{h^2 + x^2}$.",
    solution: [
      "Xét vành khăn mảnh bán kính $x$, bề rộng $dx$: diện tích $dS = 2\\pi x\\,dx$, điện tích $dq = \\sigma\\,dS = 2\\pi\\sigma x\\,dx$.",
      "Vì mọi phần tử trên vành khăn đều cách $A$ một khoảng $r = \\sqrt{h^2 + x^2}$ nên điện thế do vành khăn gây ra tại $A$ là: $dV = \\dfrac{dq}{4\\pi\\varepsilon_0\\sqrt{h^2 + x^2}} = \\dfrac{\\sigma x\\,dx}{2\\varepsilon_0\\sqrt{h^2 + x^2}}$.",
      "Lấy tích phân trên toàn bộ đĩa từ $x = 0$ đến $x = R$:",
      "$V_A = \\displaystyle\\int_0^R \\dfrac{\\sigma x\\,dx}{2\\varepsilon_0\\sqrt{h^2 + x^2}} = \\dfrac{\\sigma}{2\\varepsilon_0}\\Big[\\sqrt{h^2 + x^2}\\Big]_0^R = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{h^2 + R^2} - h\\right)$."
    ]
  },
  {
    code: "1.32",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.32 — Hiệu điện thế giữa hai đỉnh hình chữ nhật",
    prompt: [
      "Tại hai đỉnh $C, D$ của một hình chữ nhật $ABCD$ trong không khí (có cạnh $AB = 4\\text{ m}$, $BC = 3\\text{ m}$) người ta đặt hai điện tích điểm $q_1 = -3\\cdot 10^{-8}\\text{ C}$ (tại $C$) và $q_2 = +3\\cdot 10^{-8}\\text{ C}$ (tại $D$). Tính hiệu điện thế $U_{AB} = V_A - V_B$."
    ],
    hint: "Trong hình chữ nhật $ABCD$: $AD = BC = 3\\text{ m}$ và hai đường chéo $AC = BD = \\sqrt{3^2 + 4^2} = 5\\text{ m}$. Tính $V_A = V_{1A} + V_{2A}$ và $V_B = V_{1B} + V_{2B}$.",
    solution: [
      "Ta có $AD = BC = 3\\text{ m}$ và $AC = BD = \\sqrt{AB^2 + BC^2} = \\sqrt{4^2 + 3^2} = 5\\text{ m}$.",
      "Điện thế tại $A$: $V_A = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1}{AC} + \\dfrac{q_2}{AD}\\right) \\approx 9\\cdot 10^9\\left(\\dfrac{-3\\cdot 10^{-8}}{5} + \\dfrac{3\\cdot 10^{-8}}{3}\\right) = 36\\text{ V}$.",
      "Điện thế tại $B$: $V_B = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1}{BC} + \\dfrac{q_2}{BD}\\right) \\approx 9\\cdot 10^9\\left(\\dfrac{-3\\cdot 10^{-8}}{3} + \\dfrac{3\\cdot 10^{-8}}{5}\\right) = -36\\text{ V}$.",
      "Vậy hiệu điện thế: $U_{AB} = V_A - V_B = 36 - (-36) = 72\\text{ V}$."
    ]
  },
  {
    code: "1.33",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "TL 20241",
    title: "Bài 1.33 — Công của lực điện trường trong hệ hai điện tích điểm",
    diagram: SVG_75_133,
    prompt: [
      "Hai điện tích điểm $Q_1 = \\dfrac{10}{3}\\cdot 10^{-9}\\text{ C}$ và $Q_2 = -2\\cdot 10^{-9}\\text{ C}$ đặt cố định cách nhau $2a$ trong không khí (với $a = 6\\text{ cm}$, trung điểm là $C$). Điểm $D$ nằm trên đường trung trực của đoạn nối $Q_1 Q_2$ và cách $C$ một đoạn $CD = a$ (như hình vẽ). Tính công của lực điện trường khi dịch chuyển điện tích $q = 10^{-9}\\text{ C}$ từ $C$ đến $D$."
    ],
    hint: "Khoảng cách từ $Q_1, Q_2$ tới $C$ là $a$; khoảng cách từ $Q_1, Q_2$ tới $D$ là $\\sqrt{a^2 + a^2} = a\\sqrt{2}$. Áp dụng $A_{CD} = q(V_C - V_D)$.",
    solution: [
      "Điện thế tại trung điểm $C$: $V_C = \\dfrac{Q_1 + Q_2}{4\\pi\\varepsilon_0 a} = \\dfrac{(\\frac{10}{3} - 2)\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}06} \\approx 199{,}6\\text{ V}$.",
      "Khoảng cách từ mỗi điện tích tới $D$ là $r_D = a\\sqrt{2} = 0{,}06\\sqrt{2}\\text{ m}$, nên $V_D = \\dfrac{Q_1 + Q_2}{4\\pi\\varepsilon_0 a\\sqrt{2}} = \\dfrac{V_C}{\\sqrt{2}} \\approx 141{,}1\\text{ V}$.",
      "Công của lực điện trường: $A_{CD} = q(V_C - V_D) = 10^{-9}\\cdot(199{,}6 - 141{,}1) \\approx 5{,}85\\cdot 10^{-8}\\text{ J}$."
    ]
  },
  {
    code: "1.34",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.34 — Hạt bụi rơi đều có sức cản không khí giữa hai bản phẳng ngang",
    prompt: [
      "Giữa hai mặt phẳng song song vô hạn đặt nằm ngang cách nhau $d = 1\\text{ cm}$, có một hạt bụi khối lượng $m = 5\\cdot 10^{-14}\\text{ kg}$. Khi chưa có điện trường, do lực cản của không khí tỉ lệ thuận với vận tốc ($F_c = kv$), hạt rơi thẳng đứng với tốc độ không đổi $v_1$. Khi đặt hiệu điện thế $U = 600\\text{ V}$ giữa hai bản (lực điện hướng lên), hạt rơi đều chậm đi với tốc độ $v_2 = \\dfrac{v_1}{2}$. Tìm độ lớn điện tích $q$ của hạt."
    ],
    hint: "Rơi đều nghĩa là tổng hợp lực bằng $0$: lúc chưa có $E$ thì $mg = kv_1$; lúc có $E = U/d$ thì $mg - qE = kv_2$. Lập tỉ số hai phương trình để khử hệ số cản $k$!",
    solution: [
      "Khi chưa có điện trường (hạt rơi đều với $v_1$): $mg = kv_1 \\quad (1)$.",
      "Khi có điện trường $E = U/d$ hướng cản chuyển động rơi: $mg - qE = kv_2 \\quad (2)$.",
      "Chia $(2)$ cho $(1)$: $\\dfrac{mg - qE}{mg} = \\dfrac{v_2}{v_1} \\implies q = \\dfrac{mg}{E}\\left(1 - \\dfrac{v_2}{v_1}\\right) = \\dfrac{mgd}{U}\\left(1 - \\dfrac{v_2}{v_1}\\right)$.",
      "Thay số: $q = \\dfrac{5\\cdot 10^{-14}\\cdot 9{,}81\\cdot 10^{-2}}{600}(1 - 0{,}5) \\approx 4{,}09\\cdot 10^{-18}\\text{ C}$."
    ]
  },
  {
    code: "1.35",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "CK 20232 & 20241",
    title: "Bài 1.35 — Công của lực tĩnh điện trên các đường tròn đồng tâm (Mặt đẳng thế)",
    prompt: [
      "Có một điện tích điểm $q$ đặt tại tâm $O$ của hai đường tròn đồng tâm bán kính $r$ và $R$ ($r < R$). Một đường thẳng bất kỳ qua tâm $O$ cắt hai đường tròn lần lượt tại các điểm $A, B, C, D$ theo thứ tự ($A, D$ thuộc đường tròn lớn bán kính $R$; $B, C$ thuộc đường tròn nhỏ bán kính $r$).",
      "1) Tính công của lực điện trường khi dịch chuyển điện tích $q_0$ từ $B$ đến $C$, và từ $A$ đến $D$.",
      "2) So sánh độ lớn công của lực tĩnh điện khi dịch chuyển $q_0$ từ $A$ đến $C$ và từ $C$ đến $D$."
    ],
    hint: "Các điểm cách đều điện tích điểm $q$ nằm trên cùng một mặt cầu đẳng thế!",
    solution: [
      "Vì $OA = OD = R$ và $OB = OC = r$ nên $V_A = V_D = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R}$ và $V_B = V_C = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r}$.",
      "1) Công dịch chuyển giữa hai điểm cùng điện thế bằng $0$:<br>$A_{BC} = q_0(V_B - V_C) = 0;\\qquad A_{AD} = q_0(V_A - V_D) = 0$.",
      "2) Ta có $A_{AC} = q_0(V_A - V_C)$ và $A_{CD} = q_0(V_C - V_D) = q_0(V_C - V_A) = -A_{AC}$. Vậy hai công này <strong>trái dấu nhưng có độ lớn bằng nhau</strong>: $|A_{AC}| = |A_{CD}|$."
    ]
  },
  {
    code: "1.38",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "GK 2025.1 • CK 20232",
    title: "Bài 1.38 — Hiệu điện thế bên trong quả cầu tích điện đều theo thể tích",
    prompt: [
      "Cho một quả cầu bán kính $a$, hằng số điện môi $\\varepsilon$, được tích điện đều trong toàn thể tích với mật độ điện khối $\\rho$. Tính hiệu điện thế giữa hai điểm nằm bên trong quả cầu cách tâm lần lượt là $a/2$ và $a$."
    ],
    hint: "Dùng định lý O–G cho mặt cầu bán kính $r \\le a$ tìm $E(r) = \\dfrac{\\rho r}{3\\varepsilon\\varepsilon_0}$, sau đó lấy tích phân $U = \\int_{a/2}^a E(r)\\,dr$.",
    solution: [
      "Chọn mặt cầu Gauss đồng tâm bán kính $r \\le a$. Theo định lý O–G: $\\varepsilon\\varepsilon_0 E\\cdot 4\\pi r^2 = \\rho\\cdot\\dfrac{4}{3}\\pi r^3 \\implies E(r) = \\dfrac{\\rho r}{3\\varepsilon\\varepsilon_0}$.",
      "Hiệu điện thế giữa điểm cách tâm $a/2$ và bề mặt $r = a$:",
      "$U = V_{a/2} - V_a = \\displaystyle\\int_{a/2}^{a} \\dfrac{\\rho r}{3\\varepsilon\\varepsilon_0}\\,dr = \\dfrac{\\rho}{3\\varepsilon\\varepsilon_0}\\cdot\\dfrac{1}{2}\\left(a^2 - \\dfrac{a^2}{4}\\right) = \\dfrac{\\rho a^2}{8\\varepsilon\\varepsilon_0}$."
    ]
  },
  {
    code: "1.39",
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Bài 1.39 — Điện trường và mật độ điện mặt của hai mặt trụ đồng trục",
    prompt: [
      "Đặt hiệu điện thế $U = 450\\text{ V}$ giữa hai hình trụ dài đồng trục bằng kim loại mỏng đặt trong không khí có bán kính $r_1 = 3\\text{ cm}$ và $r_2 = 10\\text{ cm}$. Tính:",
      "1) Điện tích trên một đơn vị chiều dài ($\\lambda$) của mỗi hình trụ.",
      "2) Mật độ điện mặt $\\sigma_1, \\sigma_2$ trên mỗi hình trụ.",
      "3) Cường độ điện trường ở sát mặt trụ trong, sát mặt trụ ngoài và tại trung điểm khoảng cách giữa hai mặt trụ."
    ],
    hint: "Giữa hai mặt trụ: $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} \\implies U = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_2}{r_1} \\implies E(r) = \\dfrac{U}{r\\ln(r_2/r_1)}$.",
    solution: [
      "1) Từ $U = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_2}{r_1} \\implies \\lambda = \\dfrac{2\\pi\\varepsilon_0 U}{\\ln(r_2/r_1)} = \\dfrac{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 450}{\\ln(10/3)} \\approx 2{,}08\\cdot 10^{-8}\\text{ C/m}$.",
      "2) Mật độ điện mặt ($\\sigma = \\dfrac{\\lambda}{2\\pi r}$):<br>• Trụ trong: $|\\sigma_1| = \\dfrac{\\lambda}{2\\pi r_1} \\approx \\dfrac{2{,}08\\cdot 10^{-8}}{2\\cdot 3{,}14\\cdot 0{,}03} \\approx 1{,}10\\cdot 10^{-7}\\text{ C/m}^2$.<br>• Trụ ngoài: $|\\sigma_2| = \\dfrac{\\lambda}{2\\pi r_2} \\approx 3{,}31\\cdot 10^{-8}\\text{ C/m}^2$.",
      "3) Dùng $E(r) = \\dfrac{U}{r\\ln(10/3)}$:<br>• Sát mặt trụ trong ($r = 3\\text{ cm}$): $E_1 \\approx 12\\,460\\text{ V/m} \\approx 12{,}5\\text{ kV/m}$.<br>• Tại trung điểm ($r = 6{,}5\\text{ cm}$): $E_m \\approx 5750\\text{ V/m}$.<br>• Sát mặt trụ ngoài ($r = 10\\text{ cm}$): $E_2 \\approx 3740\\text{ V/m}$."
    ]
  },

  // ==================== CHƯƠNG 2: VẬT DẪN – TỤ ĐIỆN (6 BÀI) ====================
  {
    code: "2.1",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: true,
    examTag: "CK 20241 (3 câu liền)",
    title: "Bài 2.1 — Điện trường và điện thế của hệ hai mặt cầu kim loại đồng tâm",
    prompt: [
      "Cho hai mặt cầu kim loại mỏng đồng tâm đặt trong không khí có bán kính $R_1 = 4\\text{ cm}$, $R_2 = 2\\text{ cm}$, mang điện tích tương ứng $Q_1 = -\\dfrac{2}{3}\\cdot 10^{-9}\\text{ C}$ và $Q_2 = +3\\cdot 10^{-9}\\text{ C}$. Tính cường độ điện trường $E$ và điện thế $V$ tại các điểm cách tâm những khoảng $r$ bằng: $1\\text{ cm}, 2\\text{ cm}, 3\\text{ cm}, 4\\text{ cm}, 5\\text{ cm}$."
    ],
    hint: "Với một mặt cầu kim loại bán kính $R$, điện tích $Q$: $E_{\\text{trong}} = 0$, $E_{\\text{ngoài}} = \\dfrac{k|Q|}{r^2}$; còn điện thế $V_{\\text{trong}} = \\dfrac{kQ}{R} = \\text{const}$, $V_{\\text{ngoài}} = \\dfrac{kQ}{r}$. Áp dụng chồng chất cho cả hai mặt cầu!",
    solution: [
      "Với $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 8{,}99\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ ($R_2 = 2\\text{ cm}$ là mặt trong, $R_1 = 4\\text{ cm}$ là mặt ngoài):",
      "• $r = 1\\text{ cm} < R_2$: $E = 0$; $V = k\\left(\\dfrac{Q_2}{0{,}02} + \\dfrac{Q_1}{0{,}04}\\right) \\approx 1198\\text{ V}$.",
      "• $r = 2\\text{ cm} = R_2$ (sát ngoài mặt trong): $E = \\dfrac{k|Q_2|}{0{,}02^2} \\approx 67\\,400\\text{ V/m}$; $V \\approx 1198\\text{ V}$.",
      "• $r = 3\\text{ cm}$ ($R_2 < r < R_1$): $E = \\dfrac{k|Q_2|}{0{,}03^2} \\approx 29\\,960\\text{ V/m}$; $V = k\\left(\\dfrac{Q_2}{0{,}03} + \\dfrac{Q_1}{0{,}04}\\right) \\approx 749\\text{ V}$.",
      "• $r = 4\\text{ cm} = R_1$ (sát ngoài mặt ngoài): $E = \\dfrac{k|Q_1 + Q_2|}{0{,}04^2} \\approx 13\\,100\\text{ V/m}$; $V = \\dfrac{k(Q_1 + Q_2)}{0{,}04} \\approx 524\\text{ V}$.",
      "• $r = 5\\text{ cm} > R_1$: $E = \\dfrac{k|Q_1 + Q_2|}{0{,}05^2} \\approx 8390\\text{ V/m}$; $V = \\dfrac{k(Q_1 + Q_2)}{0{,}05} \\approx 419\\text{ V}$."
    ]
  },
  {
    code: "2.3",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: false,
    title: "Bài 2.3 — Tìm điện tích của hai quả cầu kim loại khi biết điện thế",
    prompt: [
      "Hai quả cầu kim loại có cùng bán kính $r = 2{,}5\\text{ cm}$ đặt trong không khí, tâm cách nhau $a = 1\\text{ m}$ ($a \\gg r$). Điện thế của quả cầu thứ nhất là $V_1 = +1200\\text{ V}$, của quả cầu thứ hai là $V_2 = -1200\\text{ V}$. Tính điện tích $Q_1, Q_2$ của mỗi quả cầu."
    ],
    hint: "Do $a \\gg r$, điện thế mỗi quả cầu bằng tổng điện thế do chính nó ($kQ_1/r$) và do quả cầu kia coi như điện tích điểm gây ra ($kQ_2/(a-r)$ hoặc $kQ_2/a$). Vì $V_1 = -V_2$ và hình học đối xứng nên $Q_1 = -Q_2$.",
    solution: [
      "Áp dụng nguyên lý chồng chất điện thế (theo slide thầy Hải lấy khoảng cách tới mặt cầu là $a - r$):<br>$V_1 = \\dfrac{Q_1}{4\\pi\\varepsilon_0 r} + \\dfrac{Q_2}{4\\pi\\varepsilon_0(a - r)}$ và $V_2 = \\dfrac{Q_1}{4\\pi\\varepsilon_0(a - r)} + \\dfrac{Q_2}{4\\pi\\varepsilon_0 r}$.",
      "Do $V_1 = -V_2 \\implies Q_2 = -Q_1$. Thay vào phương trình đầu: $V_1 = \\dfrac{Q_1}{4\\pi\\varepsilon_0}\\left(\\dfrac{1}{r} - \\dfrac{1}{a - r}\\right)$.",
      "Thay số ($V_1 = 1200\\text{ V}, r = 0{,}025\\text{ m}, a = 1\\text{ m}$):<br>$Q_1 = \\dfrac{1200}{9\\cdot 10^9\\left(\\frac{1}{0{,}025} - \\frac{1}{0{,}975}\\right)} \\approx +3{,}42\\cdot 10^{-9}\\text{ C}$ và $Q_2 = -3{,}42\\cdot 10^{-9}\\text{ C}$."
    ]
  },
  {
    code: "2.4",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: false,
    title: "Bài 2.4 — Hai quả cầu kim loại treo dây đẩy nhau: tìm điện tích và điện thế",
    prompt: [
      "Hai quả cầu kim loại giống hệt nhau có bán kính $R = 1\\text{ cm}$, khối lượng $m = 4\\cdot 10^{-5}\\text{ kg}$ được treo ở đầu hai sợi dây dài $l = 10\\text{ cm}$ (từ điểm treo đến tâm quả cầu) trong không khí. Sau khi truyền điện tích cho hai quả cầu tiếp xúc nhau, chúng đẩy nhau làm dây treo lệch góc $\\alpha$ với lực căng dây $T = 4{,}9\\cdot 10^{-4}\\text{ N}$. Tính điện tích và điện thế của mỗi quả cầu (lấy $g = 10\\text{ m/s}^2$ theo slide)."
    ],
    hint: "Từ $T\\cos\\alpha = mg$ tìm được góc $\\alpha$, suy ra khoảng cách hai tâm $x = 2l\\sin\\alpha$ và lực đẩy $F = T\\sin\\alpha = \\dfrac{kq^2}{x^2}$. Sau đó tính $V = kq\\left(\\dfrac{1}{R} + \\dfrac{1}{x - R}\\right)$.",
    solution: [
      "Chiếu phương trình cân bằng: $\\cos\\alpha = \\dfrac{mg}{T} = \\dfrac{4\\cdot 10^{-5}\\cdot 10}{4{,}9\\cdot 10^{-4}} \\approx 0{,}816 \\implies \\alpha \\approx 35{,}3^\\circ$.",
      "Khoảng cách giữa hai tâm quả cầu: $x = 2l\\sin\\alpha = 2\\cdot 0{,}10\\cdot\\sin 35{,}3^\\circ \\approx 0{,}1155\\text{ m}$.",
      "Từ $F = T\\sin\\alpha = \\dfrac{q^2}{4\\pi\\varepsilon_0 x^2} \\implies q = \\pm\\sqrt{4\\pi\\varepsilon_0 T x^2\\sin\\alpha} \\approx \\pm 2{,}05\\cdot 10^{-8}\\text{ C}$.",
      "Điện thế của mỗi quả cầu: $V_1 = V_2 = \\dfrac{q}{4\\pi\\varepsilon_0}\\left(\\dfrac{1}{R} + \\dfrac{1}{x - R}\\right) \\approx \\pm 2{,}02\\cdot 10^{4}\\text{ V}$."
    ]
  },
  {
    code: "2.10",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: false,
    title: "Bài 2.10 — Vận tốc electron chuyển động trong tụ điện trụ",
    prompt: [
      "Cho một tụ điện hình trụ không khí có bán kính hai bản $r = 1{,}5\\text{ cm}$ và $R = 3{,}5\\text{ cm}$, hiệu điện thế giữa hai bản là $U_0 = 2300\\text{ V}$. Tính vận tốc của một electron chuyển động theo đường sức điện trường từ khoảng cách $l_1 = 2{,}5\\text{ cm}$ đến $l_2 = 3{,}0\\text{ cm}$ (bản ngoài tích điện dương), biết vận tốc ban đầu của electron bằng không."
    ],
    hint: "Cường độ điện trường trong tụ trụ: $E(x) = \\dfrac{U_0}{x\\ln(R/r)}$. Công lực điện $A = |e|\\Delta U = \\frac{1}{2}m_e v^2$.",
    solution: [
      "Hiệu điện thế giữa hai vị trí $l_1$ và $l_2$: $|\\Delta U| = \\displaystyle\\int_{l_1}^{l_2} \\dfrac{U_0\\,dx}{x\\ln(R/r)} = U_0\\dfrac{\\ln(l_2/l_1)}{\\ln(R/r)}$.",
      "Áp dụng định lý động năng: $\\dfrac{1}{2}m_e v^2 = |e||\\Delta U| \\implies v = \\sqrt{\\dfrac{2|e|U_0\\ln(l_2/l_1)}{m_e\\ln(R/r)}}$.",
      "Thay số: $v = \\sqrt{\\dfrac{2\\cdot 1{,}6\\cdot 10^{-19}\\cdot 2300\\cdot\\ln(3/2{,}5)}{9{,}1\\cdot 10^{-31}\\cdot\\ln(3{,}5/1{,}5)}} \\approx 1{,}32\\cdot 10^{7}\\text{ m/s}$."
    ]
  },
  {
    code: "2.12",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: true,
    examTag: "CK 20232 (tụ cầu)",
    title: "Bài 2.12 — Vận tốc electron chuyển động trong tụ điện cầu",
    prompt: [
      "Cho một tụ điện cầu không khí có bán kính hai bản $R_1 = 1\\text{ cm}$ (bản dương) và $R_2 = 3\\text{ cm}$ (bản âm), hiệu điện thế giữa hai bản là $U_0 = 2300\\text{ V}$. Tính vận tốc của một electron xuất phát không vận tốc đầu, chuyển động theo đường sức từ điểm cách tâm $r_1 = 3\\text{ cm}$ đến điểm cách tâm $r_2 = 2\\text{ cm}$."
    ],
    hint: "Trong tụ cầu, $E(x) = \\dfrac{U_0 R_1 R_2}{(R_2 - R_1)x^2}$. Tích phân từ $r_2$ đến $r_1$ để tìm $|\\Delta U|$ mà electron đi qua.",
    solution: [
      "Từ $C = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}$ suy ra cường độ điện trường giữa hai bản: $E(x) = \\dfrac{Q}{4\\pi\\varepsilon_0 x^2} = \\dfrac{U_0 R_1 R_2}{(R_2 - R_1)x^2}$.",
      "Độ chênh điện thế từ $r_1$ đến $r_2$: $|\\Delta U| = \\dfrac{U_0 R_1 R_2}{R_2 - R_1}\\left(\\dfrac{1}{r_2} - \\dfrac{1}{r_1}\\right) = \\dfrac{U_0 R_1 R_2 (r_1 - r_2)}{(R_2 - R_1)r_1 r_2}$.",
      "Bảo toàn năng lượng ($\\frac{1}{2}m_e v^2 = |e||\\Delta U|$): $v = \\sqrt{\\dfrac{2|e|U_0 R_1 R_2 (r_1 - r_2)}{m_e(R_2 - R_1)r_1 r_2}} = \\sqrt{\\dfrac{2\\cdot 1{,}6\\cdot 10^{-19}\\cdot 2300\\cdot 1\\cdot 3\\cdot (3-2)}{9{,}1\\cdot 10^{-31}\\cdot (3-1)\\cdot 3\\cdot 2}} \\approx 1{,}42\\cdot 10^{7}\\text{ m/s}$."
    ]
  },
  {
    code: "2.15",
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn – Tụ điện",
    hot: false,
    title: "Bài 2.15 — Điện tích và hiệu điện thế trên bộ hai tụ ghép nối tiếp",
    prompt: [
      "Hai tụ điện có điện dung $C_1 = 2\\ \\mu\\text{F}$ và $C_2 = 4\\ \\mu\\text{F}$ được ghép nối tiếp nhau rồi mắc vào hai điểm $A, B$ có hiệu điện thế $U = 6\\text{ V}$. Tính điện tích và hiệu điện thế trên mỗi tụ điện."
    ],
    hint: "Ghép nối tiếp: $q_1 = q_2 = q = C_{\\text{nt}} U$ với $C_{\\text{nt}} = \\dfrac{C_1 C_2}{C_1 + C_2}$. Tụ nào điện dung nhỏ hơn sẽ chịu hiệu điện thế lớn hơn!",
    solution: [
      "Điện dung tương đương của bộ ghép nối tiếp: $C_{\\text{nt}} = \\dfrac{C_1 C_2}{C_1 + C_2} = \\dfrac{2\\cdot 4}{2 + 4} = \\dfrac{4}{3}\\ \\mu\\text{F}$.",
      "Điện tích trên mỗi tụ bằng nhau: $q_1 = q_2 = q = C_{\\text{nt}} U = \\dfrac{4}{3}\\cdot 6 = 8\\ \\mu\\text{C} = 8\\cdot 10^{-6}\\text{ C}$.",
      "Hiệu điện thế trên từng tụ: $U_1 = \\dfrac{q}{C_1} = \\dfrac{8}{2} = 4\\text{ V}$ và $U_2 = \\dfrac{q}{C_2} = \\dfrac{8}{4} = 2\\text{ V}$."
    ]
  },

  // ==================== CHƯƠNG 3: ĐIỆN MÔI (5 BÀI) ====================
  {
    code: "3.3",
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: true,
    examTag: "CK 20241 (cả 2 mã)",
    title: "Bài 3.3 — Cường độ điện trường, điện tích tự do và liên kết trong tụ phẳng",
    prompt: [
      "Một tụ điện phẳng chứa đầy chất điện môi có hằng số điện môi $\\varepsilon = 6$, khoảng cách giữa hai bản là $d = 0{,}4\\text{ cm}$, hiệu điện thế giữa hai bản là $U = 1200\\text{ V}$. Tính:",
      "1) Cường độ điện trường trong chất điện môi.",
      "2) Mật độ điện mặt tự do $\\sigma$ trên hai bản tụ điện.",
      "3) Mật độ điện mặt liên kết $\\sigma'$ xuất hiện trên bề mặt chất điện môi."
    ],
    hint: "Ba công thức vàng của chương Điện môi: $E = U/d$; $\\sigma = D = \\varepsilon_0\\varepsilon E$; $\\sigma' = P_n = (\\varepsilon - 1)\\varepsilon_0 E$.",
    solution: [
      "1) Cường độ điện trường trong chất điện môi: $E = \\dfrac{U}{d} = \\dfrac{1200}{4\\cdot 10^{-3}} = 3\\cdot 10^{5}\\text{ V/m}$.",
      "2) Mật độ điện mặt trên hai bản cực: $\\sigma = \\varepsilon_0\\varepsilon E = 8{,}86\\cdot 10^{-12}\\cdot 6\\cdot 3\\cdot 10^5 \\approx 1{,}59\\cdot 10^{-5}\\text{ C/m}^2$.",
      "3) Mật độ điện mặt liên kết trên bề mặt điện môi: $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = 5\\cdot 8{,}86\\cdot 10^{-12}\\cdot 3\\cdot 10^5 \\approx 1{,}33\\cdot 10^{-5}\\text{ C/m}^2$."
    ]
  },
  {
    code: "3.6",
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: false,
    title: "Bài 3.6 — Từ lực hút giữa hai bản tụ suy ra mật độ điện tích liên kết",
    prompt: [
      "Giữa hai bản của một tụ điện phẳng có lấp đầy một bản thuỷ tinh ($\\varepsilon = 6$). Diện tích mỗi bản tụ điện bằng $S = 100\\text{ cm}^2$. Các bản tụ điện hút nhau với một lực $F = 4{,}9\\cdot 10^{-3}\\text{ N}$. Tính mật độ điện tích liên kết $\\sigma'$ trên mặt thuỷ tinh."
    ],
    hint: "Mỗi bản tụ mang điện $q$ nằm trong trường $E/2$ do bản kia (cùng sự phân cực) gây ra nên lực hút là $F = \\frac{1}{2}qE = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 S$. Từ đó rút $E$ rồi thế vào $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E$.",
    solution: [
      "Lực hút tĩnh điện giữa hai bản tụ điện phẳng: $F = \\dfrac{1}{2}qE = \\dfrac{1}{2}(\\varepsilon\\varepsilon_0 E S)E = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 S E^2 \\implies E = \\sqrt{\\dfrac{2F}{\\varepsilon\\varepsilon_0 S}}$.",
      "Mật độ điện tích liên kết trên bề mặt thuỷ tinh: $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = (\\varepsilon - 1)\\varepsilon_0\\sqrt{\\dfrac{2F}{\\varepsilon\\varepsilon_0 S}} = \\dfrac{\\varepsilon - 1}{\\varepsilon}\\sqrt{\\dfrac{2\\varepsilon\\varepsilon_0 F}{S}}$.",
      "Thay số ($S = 0{,}01\\text{ m}^2$): $\\sigma' = \\dfrac{5}{6}\\sqrt{\\dfrac{2\\cdot 6\\cdot 8{,}86\\cdot 10^{-12}\\cdot 4{,}9\\cdot 10^{-3}}{0{,}01}} \\approx 6{,}0\\cdot 10^{-6}\\text{ C/m}^2$."
    ]
  },
  {
    code: "3.7",
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: false,
    title: "Bài 3.7 — Tụ điện cầu có một nửa chứa điện môi, một nửa không khí",
    prompt: [
      "Một tụ điện cầu có bán kính các bản là $r = 5\\text{ cm}$ và $R = 6\\text{ cm}$. Một nửa không gian giữa hai bản chứa đầy chất điện môi đồng chất có $\\varepsilon = 7$, nửa còn lại là không khí. Bỏ qua hiệu ứng bờ tại mặt phân cách, hãy xác định điện dung $C$ của tụ điện."
    ],
    hint: "Đường phân cách đi theo phương đường sức (từ bản trong ra bản ngoài) nên hai nửa mặt cầu có CÙNG hiệu điện thế $U$ $\\Rightarrow$ tương đương hai tụ bán cầu mắc SONG SONG!",
    solution: [
      "Điện dung của một tụ điện bán cầu (diện tích bằng một nửa mặt cầu) chứa điện môi $\\varepsilon$ là $C_{\\text{bán cầu}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 R r}{R - r}$.",
      "Hai nửa tụ cầu có chung hai bản cực nên mắc song song: $C = C_1 + C_2 = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 R r}{R - r} + \\dfrac{2\\pi\\varepsilon_0 R r}{R - r} = \\dfrac{2\\pi(\\varepsilon + 1)\\varepsilon_0 R r}{R - r}$.",
      "Thay số: $C = \\dfrac{2\\cdot 3{,}14\\cdot (7 + 1)\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}06\\cdot 0{,}05}{0{,}06 - 0{,}05} \\approx 1{,}34\\cdot 10^{-10}\\text{ F} = 134\\text{ pF}$."
    ]
  },
  {
    code: "3.8",
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: false,
    title: "Bài 3.8 — Tụ điện phẳng chèn tấm điện môi dày d₁ < d song song bản tụ",
    prompt: [
      "Trong một tụ điện phẳng không khí có diện tích bản $S$, khoảng cách giữa hai bản là $d$, người ta đặt một tấm điện môi phẳng bề dày $d_1 < d$, hằng số điện môi $\\varepsilon$, diện tích $S$ nằm song song với các bản tụ. Xác định điện dung $C$ của tụ điện."
    ],
    hint: "Các lớp nằm song song với bản tụ nên có cùng vectơ điện cảm $\\vec{D}$ $\\Rightarrow$ coi như các tụ phẳng mắc NỐI TIẾP (không phụ thuộc tấm điện môi đặt lệch về phía bản nào!).",
    solution: [
      "Gọi $d_2, d_3$ là bề dày hai lớp không khí ở hai bên tấm điện môi ($d_2 + d_3 = d - d_1$). Hệ tương đương 3 tụ phẳng mắc nối tiếp:",
      "$\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3} = \\dfrac{1}{\\varepsilon_0 S}\\left(\\dfrac{d_1}{\\varepsilon} + d_2 + d_3\\right) = \\dfrac{1}{\\varepsilon_0 S}\\left(\\dfrac{d_1}{\\varepsilon} + d - d_1\\right)$.",
      "Suy ra: $C = \\dfrac{\\varepsilon_0 S}{d - d_1 + d_1/\\varepsilon} = \\dfrac{\\varepsilon\\varepsilon_0 S}{\\varepsilon d - (\\varepsilon - 1)d_1}$."
    ]
  },
  {
    code: "3.10",
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: true,
    examTag: "GK 2025.1",
    title: "Bài 3.10 — Năng lượng điện trường bên trong và bên ngoài quả cầu tích điện đều",
    prompt: [
      "Một điện tích $q$ được phân bố đều trong khắp thể tích của một quả cầu bán kính $R$. Cho hằng số điện môi của môi trường bên trong cũng như bên ngoài quả cầu đều bằng $\\varepsilon$.",
      "1) Tính năng lượng điện trường $W_1$ bên trong quả cầu.",
      "2) Tính năng lượng điện trường $W_2$ bên ngoài quả cầu.",
      "3) Khi cắt đôi quả cầu thành hai nửa bằng nhau rồi để chúng tự tách xa nhau, năng lượng điện trường của hệ tăng hay giảm?"
    ],
    hint: "Dùng $dW = w_e\\,dV = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 \\cdot 4\\pi r^2\\,dr$, lấy tích phân từ $0 \\to R$ cho $W_1$ và từ $R \\to \\infty$ cho $W_2$.",
    solution: [
      "Theo định lý O–G: với $r < R$ thì $E_{\\text{trong}} = \\dfrac{qr}{4\\pi\\varepsilon\\varepsilon_0 R^3}$; với $r > R$ thì $E_{\\text{ngoài}} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.",
      "1) Năng lượng bên trong quả cầu:<br>$W_1 = \\displaystyle\\int_0^R \\dfrac{1}{2}\\varepsilon\\varepsilon_0\\left(\\dfrac{qr}{4\\pi\\varepsilon\\varepsilon_0 R^3}\\right)^2 4\\pi r^2\\,dr = \\dfrac{q^2}{8\\pi\\varepsilon\\varepsilon_0 R^6}\\displaystyle\\int_0^R r^4\\,dr = \\dfrac{q^2}{40\\pi\\varepsilon\\varepsilon_0 R}$.",
      "2) Năng lượng bên ngoài quả cầu:<br>$W_2 = \\displaystyle\\int_R^\\infty \\dfrac{1}{2}\\varepsilon\\varepsilon_0\\left(\\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\right)^2 4\\pi r^2\\,dr = \\dfrac{q^2}{8\\pi\\varepsilon\\varepsilon_0}\\displaystyle\\int_R^\\infty \\dfrac{dr}{r^2} = \\dfrac{q^2}{8\\pi\\varepsilon\\varepsilon_0 R}$.",
      "3) Khi chia đôi quả cầu, hai bán cầu tích điện cùng dấu đẩy nhau ra xa sinh công dương ($A_{\\text{đẩy}} > 0$). Theo định luật bảo toàn năng lượng: $W_{\\text{trước}} = W_{\\text{sau}} + A_{\\text{đẩy}} \\implies W_{\\text{sau}} < W_{\\text{trước}}$ (năng lượng điện trường <strong>giảm</strong>)."
    ]
  }
];
