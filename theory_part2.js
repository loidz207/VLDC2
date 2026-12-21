// PHẦN 2/2: Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT (Câu 13 đến Câu 25)
// Đầy đủ nội dung đề bài, dàn ý công thức chốt, hình vẽ SVG và lời giải tự luận chi tiết từng bước

const SVG_TH_BIOT_SAVART = `
<svg viewBox="0 0 320 135" class="question-svg" style="max-width:320px" aria-label="Dòng điện thẳng và dòng điện tròn">
  <!-- Left: Straight wire AB -->
  <line x1="42" y1="14" x2="42" y2="118" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="42,46 38,55 46,55" fill="#2563eb"/>
  <text x="27" y="54" font-size="11" font-weight="700" fill="#2563eb">I</text>
  <text x="28" y="114" font-size="10" font-weight="700" fill="currentColor">A</text>
  <text x="28" y="22" font-size="10" font-weight="700" fill="currentColor">B</text>
  <line x1="42" y1="74" x2="118" y2="74" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="80" y="86" text-anchor="middle" font-size="10" font-style="italic" fill="currentColor">R</text>
  <line x1="42" y1="108" x2="118" y2="74" stroke="#dc2626" stroke-width="1.2"/>
  <line x1="42" y1="22" x2="118" y2="74" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="118" cy="74" r="3.5" fill="#dc2626"/>
  <text x="124" y="78" font-size="11" font-weight="700" fill="#dc2626">M (⊗B)</text>
  <text x="47" y="100" font-size="10" fill="currentColor">θ₁</text>
  <text x="46" y="34" font-size="10" fill="currentColor">θ₂</text>
  <!-- Right: Circular current loop -->
  <ellipse cx="204" cy="68" rx="16" ry="44" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="2.3"/>
  <line x1="204" y1="68" x2="298" y2="68" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="204" y1="68" x2="204" y2="24" stroke="currentColor" stroke-width="1.2"/>
  <text x="192" y="48" font-size="10" font-style="italic" fill="currentColor">R</text>
  <line x1="204" y1="24" x2="268" y2="68" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="268" cy="68" r="3.5" fill="currentColor"/>
  <text x="265" y="83" font-size="11" font-weight="700" fill="currentColor">M</text>
  <line x1="268" y1="68" x2="306" y2="68" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="310,68 302,64 302,72" fill="#dc2626"/>
  <text x="292" y="59" font-size="11" font-weight="700" fill="#dc2626">B⃗</text>
  <text x="236" y="80" text-anchor="middle" font-size="10" font-style="italic" fill="currentColor">h</text>
</svg>`;

const SVG_TH_AMPERE_LOOP = `
<svg viewBox="0 0 320 130" class="question-svg" style="max-width:320px" aria-label="Định lý Ampere và cuộn dây hình xuyến">
  <!-- Left: Loop enclosing I -->
  <ellipse cx="75" cy="64" rx="52" ry="38" fill="#3b82f6" fill-opacity="0.09" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="127,64 123,56 131,56" fill="#2563eb"/>
  <circle cx="68" cy="64" r="6" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626" stroke-width="1.6"/>
  <circle cx="68" cy="64" r="2.2" fill="#dc2626"/>
  <text x="78" y="68" font-size="11" font-weight="700" fill="#dc2626">I (⊙)</text>
  <line x1="68" y1="64" x2="112" y2="39" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 2"/>
  <text x="86" y="48" font-size="10" font-style="italic" fill="currentColor">r</text>
  <text x="75" y="118" text-anchor="middle" font-size="10.5" fill="currentColor">(C) bao quanh I ⇒ ∮H⃗dl⃗ = I</text>
  <!-- Right: Toroid -->
  <circle cx="238" cy="62" r="44" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="238" cy="62" r="22" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="238" cy="62" r="33" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="238" cy="62" r="2.2" fill="currentColor"/>
  <line x1="238" y1="62" x2="262" y2="39" stroke="#dc2626" stroke-width="1.3"/>
  <text x="253" y="56" font-size="10" font-style="italic" fill="#dc2626">r</text>
  <text x="238" y="118" text-anchor="middle" font-size="10.5" fill="currentColor">Cuộn xuyến: H = nI / (2πr)</text>
</svg>`;

const SVG_TH_LORENTZ_HELIX = `
<svg viewBox="0 0 320 125" class="question-svg" style="max-width:320px" aria-label="Quỹ đạo đinh ốc của hạt điện trong từ trường đều">
  <!-- B axis -->
  <line x1="20" y1="64" x2="296" y2="64" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="302,64 292,59 292,69" fill="#2563eb"/>
  <text x="288" y="52" font-size="12" font-weight="700" fill="#2563eb">B⃗</text>
  <!-- Helical path -->
  <path d="M 35,64 C 50,18 75,18 90,64 C 105,110 130,110 145,64 C 160,18 185,18 200,64 C 215,110 240,110 255,64" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Pitch h -->
  <line x1="62" y1="26" x2="172" y2="26" stroke="currentColor" stroke-width="1.2"/>
  <line x1="62" y1="21" x2="62" y2="31" stroke="currentColor" stroke-width="1.2"/>
  <line x1="172" y1="21" x2="172" y2="31" stroke="currentColor" stroke-width="1.2"/>
  <text x="117" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Bước ốc h = v∥·T</text>
  <!-- Radius R -->
  <line x1="200" y1="64" x2="227" y2="98" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="223" y="84" font-size="10.5" font-style="italic" fill="currentColor">R</text>
</svg>`;

const SVG_TH_EM_WAVE = `
<svg viewBox="0 0 320 130" class="question-svg" style="max-width:320px" aria-label="Sóng điện từ phẳng đơn sắc và véctơ Poynting">
  <!-- Propagation axis Ox (v, P) -->
  <line x1="36" y1="70" x2="296" y2="70" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="302,70 293,66 293,74" fill="currentColor"/>
  <text x="275" y="86" font-size="11" font-weight="700" fill="currentColor">v⃗, P⃗ (Ox)</text>
  <!-- Vertical axis Oy (E) -->
  <line x1="46" y1="116" x2="46" y2="14" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="46,10 42,18 50,18" fill="#dc2626"/>
  <text x="53" y="20" font-size="11" font-weight="700" fill="#dc2626">E⃗ (Oy)</text>
  <!-- Slanted axis Oz (H) -->
  <line x1="46" y1="70" x2="14" y2="108" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="11,112 14,103 20,108" fill="#2563eb"/>
  <text x="16" y="122" font-size="11" font-weight="700" fill="#2563eb">H⃗ (Oz)</text>
  <!-- E wave (vertical red) -->
  <path d="M 46,70 Q 82,16 118,70 T 190,70 T 262,70" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="82" y1="70" x2="82" y2="43" stroke="#dc2626" stroke-width="1.2"/>
  <line x1="226" y1="70" x2="226" y2="43" stroke="#dc2626" stroke-width="1.2"/>
  <!-- H wave (perspective blue) -->
  <path d="M 46,70 Q 72,96 118,70 T 190,70 T 262,70" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
  <line x1="82" y1="70" x2="68" y2="85" stroke="#2563eb" stroke-width="1.2"/>
</svg>`;

window.THEORY_PART2 = [
  // ==================== TIẾP CHƯƠNG 4: TỪ TRƯỜNG (CÂU 13 – 17) ====================
  {
    id: 13,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: true,
    examTag: "Trọng tâm chứng minh",
    title: "Câu 13 — Nguyên lý chồng chất từ trường (Áp dụng: Dòng điện thẳng & Dòng điện tròn)",
    question: "Phát biểu nguyên lý chồng chất từ trường. Áp dụng cho dòng điện thẳng, dòng điện tròn.",
    diagram: SVG_TH_BIOT_SAVART,
    keyPoints: [
      "Nguyên lý chồng chất: Một dòng điện $\\vec{B} = \\displaystyle\\int_{\\text{dòng}} d\\vec{B}$; Nhiều dòng điện $\\vec{B} = \\displaystyle\\sum_{i=1}^n \\vec{B}_i$.",
      "Đoạn dòng điện thẳng $AB$ cách $M$ khoảng $R$: $B = \\dfrac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$ (dây dài vô hạn: $\\theta_1\\to 0, \\theta_2\\to\\pi \\Rightarrow B = \\dfrac{\\mu\\mu_0 I}{2\\pi R}$).",
      "Dòng điện tròn bán kính $R$ tại điểm $M$ trên trục cách tâm $h$: $B = \\dfrac{\\mu\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$ (tại tâm $O$: $h = 0 \\Rightarrow B_O = \\dfrac{\\mu\\mu_0 I}{2R}$)."
    ],
    sections: [
      {
        heading: "1. Phát biểu nguyên lý chồng chất từ trường",
        steps: [
          "<strong>Từ trường do một dòng điện bất kì gây ra:</strong> Véctơ cảm ứng từ $\\vec{B}$ do một dòng điện bất kì gây ra tại điểm $M$ bằng tổng hình học các véctơ cảm ứng từ nguyên tố $d\\vec{B}$ do tất cả các phần tử nhỏ $I\\,d\\vec{l}$ của dòng điện gây ra tại điểm ấy: $$\\vec{B} = \\int_{\\text{cả dòng điện}} d\\vec{B}$$",
          "<strong>Từ trường do hệ nhiều dòng điện gây ra:</strong> Véctơ cảm ứng từ $\\vec{B}$ của hệ $n$ dòng điện gây ra tại điểm $M$ bằng tổng các véctơ cảm ứng từ do từng dòng điện riêng rẽ gây ra tại điểm ấy: $$\\vec{B} = \\vec{B}_1 + \\vec{B}_2 + \\dots + \\vec{B}_n = \\sum_{i=1}^{n} \\vec{B}_i$$"
        ]
      },
      {
        heading: "2. Áp dụng TH1: Dòng điện thẳng AB",
        steps: [
          "Xét đoạn dây dẫn thẳng $AB$ có dòng điện không đổi $I$, điểm $M$ cách dây một khoảng hạ vuông góc $MH = R$. Chia dây $AB$ thành các phần tử nhỏ chiều dài $dl$.",
          "Theo định luật Biot–Savart–Laplace, mọi phần tử $I\\,d\\vec{l}$ đều gây ra tại $M$ véctơ $d\\vec{B}$ có cùng phương vuông góc mặt phẳng $(M, AB)$, cùng chiều (theo quy tắc nắm tay phải), và có độ lớn: $$dB = \\frac{\\mu\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$$",
          "Vì các véctơ $d\\vec{B}$ cùng phương, cùng chiều nên $B = \\displaystyle\\int_{AB} dB$. Đổi biến theo góc $\\theta$ trong tam giác vuông: $$\\frac{l}{R} = \\cot\\theta \\implies |dl| = \\frac{R\\,d\\theta}{\\sin^2\\theta}, \\qquad \\sin\\theta = \\frac{R}{r} \\implies r = \\frac{R}{\\sin\\theta}$$",
          "Thay vào tích phân với cận từ $\\theta_1$ (tại đầu $A$) đến $\\theta_2$ (tại đầu $B$): $$B = \\frac{\\mu\\mu_0 I}{4\\pi R}\\int_{\\theta_1}^{\\theta_2} \\sin\\theta\\,d\\theta = \\frac{\\mu\\mu_0 I}{4\\pi R}(\\cos\\theta_1 - \\cos\\theta_2)$$",
          "<em>Hệ quả (dây thẳng dài vô hạn):</em> Khi $\\theta_1 \\to 0$ và $\\theta_2 \\to \\pi$ thì $\\cos\\theta_1 - \\cos\\theta_2 = 2$, suy ra $B_{\\infty} = \\dfrac{\\mu\\mu_0 I}{2\\pi R}$ và $H_{\\infty} = \\dfrac{I}{2\\pi R}$."
        ]
      },
      {
        heading: "3. Áp dụng TH2: Dòng điện tròn bán kính R",
        steps: [
          "Xét dòng điện tròn cường độ $I$, bán kính $R$; tìm $\\vec{B}$ tại điểm $M$ nằm trên trục vòng dây cách tâm $O$ một đoạn $h$ (khoảng cách từ vành tới $M$ là $r = \\sqrt{R^2 + h^2}$).",
          "Chia vòng dây thành từng cặp phần tử $d\\vec{l}_1, d\\vec{l}_2$ đối xứng nhau qua tâm $O$. Hai véctơ $d\\vec{B}_1, d\\vec{B}_2$ đối xứng qua trục vòng dây nên thành phần vuông góc trục triệt tiêu từng đôi; véctơ $\\vec{B}$ tổng hợp nằm dọc theo trục vòng dây (chiều theo quy tắc nắm tay phải).",
          "Do $d\\vec{l} \\perp \\vec{r}$ tại mọi điểm trên vòng tròn nên $\\theta = \\dfrac{\\pi}{2} \\Rightarrow \\sin\\theta = 1$, suy ra: $$dB = \\frac{\\mu\\mu_0}{4\\pi}\\frac{I\\,dl}{r^2}$$",
          "Gọi $\\beta$ là góc giữa $d\\vec{B}$ và trục vòng dây ($\\cos\\beta = \\dfrac{R}{r}$). Hình chiếu của $d\\vec{B}$ lên trục là: $$dB_n = dB\\cos\\beta = \\frac{\\mu\\mu_0}{4\\pi}\\frac{IR\\,dl}{r^3}$$",
          "Lấy tích phân trên toàn bộ chu vi vòng tròn ($\\oint dl = 2\\pi R$ với $r = \\sqrt{R^2 + h^2}$ không đổi): $$B = \\int_{\\text{vòng}} dB_n = \\frac{\\mu\\mu_0 IR}{4\\pi r^3}\\cdot 2\\pi R = \\frac{\\mu\\mu_0 I R^2}{2(R^2 + h^2)^{3/2}}$$ (Tại tâm vòng dây $h = 0 \\implies B_O = \\dfrac{\\mu\\mu_0 I}{2R}$)."
        ]
      }
    ]
  },

  {
    id: 14,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: false,
    title: "Câu 14 — Từ thông & Định lý Ostrogradski–Gauss đối với từ trường",
    question: "Định nghĩa từ thông. Nêu nội dung định lý Ostrogradski-Gauss (Định luật Gauss) đối với từ trường.",
    keyPoints: [
      "Từ thông vi phân qua diện tích nhỏ $dS$: $d\\Phi_m = \\vec{B}\\cdot d\\vec{S} = B\\,dS\\cos\\alpha$ (đơn vị Weber, $\\text{Wb} = \\text{T}\\cdot\\text{m}^2$).",
      "Từ thông qua mặt $(S)$ bất kì: $\\Phi_m = \\displaystyle\\iint_{(S)} \\vec{B}\\cdot d\\vec{S}$.",
      "Định lý O–G đối với từ trường: $\\displaystyle\\oiint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$ (từ thông qua mọi mặt kín bằng 0 — đường sức từ luôn khép kín, không có từ tích)."
    ],
    sections: [
      {
        heading: "1. Định nghĩa từ thông",
        steps: [
          "Từ thông gửi qua một mặt $(S)$ là thông lượng của véctơ cảm ứng từ $\\vec{B}$ gửi qua mặt ấy.",
          "<strong>Qua phần tử diện tích vô cùng nhỏ $dS$</strong> (trên đó coi $\\vec{B}$ không đổi): $$d\\Phi_m = \\vec{B}\\cdot d\\vec{S} = B\\,dS\\cos\\alpha$$ trong đó $d\\vec{S} = \\vec{n}\\,dS$ là véctơ diện tích có phương pháp tuyến $\\vec{n}$ của diện tích đang xét, chiều theo chiều dương pháp tuyến đã chọn, độ lớn bằng $dS$; $\\alpha = (\\vec{B}, \\vec{n})$.",
          "<strong>Qua mặt $(S)$ bất kì:</strong> $$\\Phi_m = \\iint_{(S)} d\\Phi_m = \\iint_{(S)} \\vec{B}\\cdot d\\vec{S}$$ (Từ thông là đại lượng vô hướng đại số, đơn vị trong hệ SI là Weber: $1\\ \\text{Wb} = 1\\ \\text{T}\\cdot\\text{m}^2$)."
        ]
      },
      {
        heading: "2. Nội dung định lý Ostrogradski–Gauss đối với từ trường",
        steps: [
          "<strong>Nội dung:</strong> Từ thông toàn phần gửi qua một mặt kín $(S)$ bất kì trong từ trường luôn luôn bằng không.",
          "<strong>Biểu thức toán học:</strong> $$\\oiint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\quad (\\text{dạng vi phân: } \\mathrm{div}\\,\\vec{B} = 0)$$",
          "<strong>Ý nghĩa vật lý:</strong> Thể hiện tính chất xoáy (khép kín) của từ trường — trong tự nhiên không tồn tại các \"hạt từ tích\" (đơn cực từ) cô lập; số đường cảm ứng từ đi vào mặt kín luôn bằng số đường cảm ứng từ đi ra khỏi mặt kín đó."
        ]
      }
    ]
  },

  {
    id: 15,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: true,
    examTag: "Trọng tâm chứng minh",
    title: "Câu 15 — Định lý Ampere về dòng điện toàn phần (Áp dụng: Cuộn dây xuyến & Ống dây dài)",
    question: "Chứng minh định lý Ampere về dòng điện toàn phần. Áp dụng cho cuộn dây hình xuyến, bên trong ống dây điện thẳng dài vô hạn.",
    diagram: SVG_TH_AMPERE_LOOP,
    keyPoints: [
      "Định lý dòng toàn phần: $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{i=1}^n I_i$ (quy ước dấu $I_i$ theo quy tắc vặn đinh ốc thuận với chiều đi trên $(C)$).",
      "Chứng minh với dòng thẳng dài ($H = \\dfrac{I}{2\\pi r}$, $dl\\cos\\alpha = r\\,d\\varphi$): $(C)$ bao quanh $I$ cho $\\dfrac{I}{2\\pi}\\cdot 2\\pi = I$; $(C)$ không bao quanh $I$ cho $\\dfrac{I}{2\\pi}(\\Delta\\varphi - \\Delta\\varphi) = 0$.",
      "Cuộn dây hình xuyến ($n$ vòng): $2\\pi r H = nI \\implies H = \\dfrac{nI}{2\\pi r},\\; B = \\dfrac{\\mu\\mu_0 nI}{2\\pi r}$.",
      "Bên trong ống dây thẳng dài vô hạn ($n_0 = n/L$ vòng/mét): $H = \\dfrac{nI}{L} = n_0 I,\\; B = \\mu\\mu_0 n_0 I$ (từ trường đều)."
    ],
    sections: [
      {
        heading: "1. Chứng minh định lý Ampere về dòng điện toàn phần",
        steps: [
          "Xét dòng điện thẳng dài vô hạn cường độ $I$ và một đường cong kín $(C)$ định hướng nằm trong mặt phẳng vuông góc với dòng điện. Tại điểm cách dây khoảng $r$, $H = \\dfrac{I}{2\\pi r}$. Chú ý tích vô hướng $\\vec{H}\\cdot d\\vec{l} = H\\,dl\\cos\\alpha = \\dfrac{I}{2\\pi r}(r\\,d\\varphi) = \\dfrac{I}{2\\pi}d\\varphi$ (với $dl\\cos\\alpha = r\\,d\\varphi$ là độ dài cung chắn góc ở tâm $d\\varphi$).",
          "<strong>TH1 — Đường cong kín $(C)$ bao quanh dòng điện $I$ (chiều thuận với $I$):</strong> Khi đi trọn một vòng quanh dòng điện, góc $\\varphi$ tăng thêm $2\\pi$: $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\oint_{(C)} H\\,dl\\cos\\alpha = \\frac{I}{2\\pi}\\oint_{(C)} \\frac{dl\\cos\\alpha}{r} = \\frac{I}{2\\pi}\\oint_{(C)} d\\varphi = \\frac{I}{2\\pi}\\cdot 2\\pi = I$$ (Nếu chiều dịch chuyển trên $(C)$ ngược quy tắc đinh ốc với $I$ thì tích phân bằng $-I$).",
          "<strong>TH2 — Đường cong kín $(C)$ không bao quanh dòng điện $I$:</strong> Kẻ hai tiếp tuyến từ dòng điện tới $(C)$, chia $(C)$ thành hai cung $1a2$ (góc $\\varphi$ tăng một lượng $+\\Delta\\varphi$) và $2b1$ (góc $\\varphi$ giảm một lượng $-\\Delta\\varphi$): $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\frac{I}{2\\pi}\\left(\\int_{1a2} d\\varphi + \\int_{2b1} d\\varphi\\right) = \\frac{I}{2\\pi}(\\Delta\\varphi - \\Delta\\varphi) = 0$$",
          "<strong>Tổng quát hóa cho hệ nhiều dòng điện bất kì:</strong> Theo nguyên lý chồng chất $\\vec{H} = \\sum \\vec{H}_k$, chỉ những dòng điện $I_i$ nằm bên trong (bị bao quanh bởi) đường cong kín $(C)$ mới đóng góp vào lưu số: $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{i=1}^{n} I_i$$ <em>Phát biểu:</em> Lưu số của véctơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kì bằng tổng đại số cường độ các dòng điện xuyên qua diện tích giới hạn bởi đường cong kín ấy."
        ]
      },
      {
        heading: "2. Áp dụng cho cuộn dây hình xuyến & ống dây thẳng dài vô hạn",
        steps: [
          "<strong>a) Cuộn dây hình xuyến (Toroid) gồm $n$ vòng dây có dòng điện $I$:</strong><br>• Chọn đường cong kín $(C)$ là đường tròn đồng tâm bán kính $r$ nằm trong lõi cuộn xuyến. Do đối xứng trụ, tại mọi điểm trên $(C)$ véctơ $\\vec{H}$ tiếp tuyến với $(C)$ và có cùng độ lớn $H$.<br>• Đường tròn $(C)$ bao quanh cả $n$ vòng dây cùng chiều dòng $I$: $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = H\\oint_{(C)} dl = H\\cdot 2\\pi r = nI \\implies H = \\frac{nI}{2\\pi r}, \\qquad B = \\frac{\\mu\\mu_0 nI}{2\\pi r}$$ (Nếu lấy $(C)$ ở ngoài cuộn xuyến thì tổng đại số dòng điện bằng $0 \\implies H_{\\text{ngoài}} = 0$).",
          "<strong>b) Bên trong ống dây điện thẳng dài vô hạn (Solenoid):</strong><br>• Có thể coi ống dây thẳng dài vô hạn là giới hạn của cuộn dây hình xuyến khi bán kính $r \\to \\infty$, chu vi $2\\pi r \\to L$ (chiều dài ống chứa $n$ vòng dây).<br>• Gọi $n_0 = \\dfrac{n}{L}$ là mật độ vòng dây (số vòng dây trên một đơn vị chiều dài): $$H = \\frac{nI}{L} = n_0 I, \\qquad B = \\mu\\mu_0\\frac{n}{L}I = \\mu\\mu_0 n_0 I$$ (Từ trường bên trong ống dây thẳng dài vô hạn là <em>từ trường đều</em>, dọc theo trục ống)."
        ]
      }
    ]
  },

  {
    id: 16,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: false,
    title: "Câu 16 — Lực từ Ampere, Tác dụng của từ trường đều lên khung dây kín & Công của lực từ",
    question: "Nêu đặc điểm của lực từ (lực Ampere). Trình bày về tác dụng của từ trường đều lên một mạch điện kín. Tính công của lực từ.",
    keyPoints: [
      "Lực Ampere: $d\\vec{F} = I\\,d\\vec{l} \\times \\vec{B}$ (vuông góc mặt phẳng $(I d\\vec{l}, \\vec{B})$, bộ ba $(d\\vec{l}, \\vec{B}, d\\vec{F})$ thuận, độ lớn $dF = I\\,dl\\,B\\sin\\alpha$).",
      "Khung dây kín trong từ trường đều: tổng lực tịnh tiến bằng $\\vec{0}$, xuất hiện ngẫu lực từ $\\vec{M} = \\vec{P}_m \\times \\vec{B}$ làm khung quay tới vị trí cân bằng bền khi mặt khung $\\perp \\vec{B}$ ($\\vec{P}_m \\uparrow\\uparrow \\vec{B}$).",
      "Công của lực từ khi mạch dịch chuyển từ $(1) \\to (2)$: $dA = I\\,d\\Phi_m \\implies A = I(\\Phi_{m2} - \\Phi_{m1}) = I\\,\\Delta\\Phi_m$."
    ],
    sections: [
      {
        heading: "1. Đặc điểm của lực từ (Lực Ampere)",
        steps: [
          "Lực từ tác dụng lên phần tử dòng điện $I\\,d\\vec{l}$ đặt trong từ trường $\\vec{B}$ được xác định bởi: $$d\\vec{F} = I\\,d\\vec{l} \\times \\vec{B}$$",
          "<strong>Đặc điểm của $d\\vec{F}$:</strong><br>• <em>Điểm đặt:</em> tại trung điểm phần tử $d\\vec{l}$.<br>• <em>Phương:</em> vuông góc với mặt phẳng chứa phần tử $I\\,d\\vec{l}$ và véctơ $\\vec{B}$.<br>• <em>Chiều:</em> sao cho ba véctơ $(d\\vec{l}, \\vec{B}, d\\vec{F})$ theo thứ tự tạo thành một tam diện thuận (hoặc xác định bằng quy tắc bàn tay trái).<br>• <em>Độ lớn:</em> $dF = I\\,dl\\,B\\sin\\alpha$, với $\\alpha = (d\\vec{l}, \\vec{B})$ (đối với đoạn dây thẳng dài $l$ trong từ trường đều: $F = IlB\\sin\\alpha$)."
        ]
      },
      {
        heading: "2. Tác dụng của từ trường đều lên một mạch điện kín",
        steps: [
          "Xét khung dây hình chữ nhật cứng $ABCD$ (các cạnh $a, b$) có dòng điện $I$ chạy qua, có thể quay quanh trục $\\Delta$, đặt trong từ trường đều $\\vec{B}$ vuông góc với trục quay $\\Delta$.",
          "Các lực từ tác dụng lên hai cạnh ngang: $\\vec{F}_1 \\uparrow\\downarrow \\vec{F}_2$, $F_1 = F_2$, cùng giá nằm dọc theo trục quay $\\Delta$ nên tự triệt tiêu (cân bằng với phản lực trục).",
          "Các lực từ tác dụng lên hai cạnh đứng: $\\vec{F} \\uparrow\\downarrow \\vec{F}'$, $F = F' = IbB$, có giá song song khác nhau nên tạo thành một <em>ngẫu lực từ</em> (mômen $M = ISB\\sin\\theta$, với $\\theta = (\\vec{n}, \\vec{B})$).",
          "Ngẫu lực làm khung dây quay theo chiều giảm góc $\\theta$ cho tới khi <em>mặt phẳng khung dây vuông góc với $\\vec{B}$</em> ($\\vec{n} \\uparrow\\uparrow \\vec{B}$, tức $\\vec{P}_m \\uparrow\\uparrow \\vec{B}$, từ thông gửi qua khung đạt cực đại) — đó là vị trí cân bằng bền."
        ]
      },
      {
        heading: "3. Công của lực từ",
        steps: [
          "Xét thanh dẫn thẳng $AB$ dài $l$ có dòng điện $I$, trượt không ma sát trên hai thanh ray song song một đoạn nhỏ $ds$ theo chiều lực từ $\\vec{F}$ trong từ trường đều $\\vec{B}$ vuông góc với mặt phẳng mạch.",
          "Lực từ tác dụng lên thanh là $F = IlB$. Công nguyên tố của lực từ trong dịch chuyển $ds$: $$dA = F\\,ds = IlB\\,ds = IB(l\\,ds) = IB\\,dS = I\\,d\\Phi_m$$ trong đó $dS = l\\,ds$ là phần diện tích quét thêm và $d\\Phi_m = B\\,dS$ là độ biến thiên từ thông gửi qua mạch kín.",
          "Khi mạch điện bất kì dịch chuyển trong từ trường từ vị trí $(1)$ đến vị trí $(2)$ với dòng $I$ không đổi: $$A = \\int_{1}^{2} I\\,d\\Phi_m = I\\left(\\Phi_{m2} - \\Phi_{m1}\\right) = I\\,\\Delta\\Phi_m$$ <em>Kết luận:</em> Công của lực từ trong sự dịch chuyển một mạch điện kín có dòng điện không đổi bằng tích giữa cường độ dòng điện trong mạch và độ biến thiên từ thông gửi qua diện tích của mạch đó."
        ]
      }
    ]
  },

  {
    id: 17,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: true,
    examTag: "Trọng tâm thi GK & CK",
    title: "Câu 17 — Đặc điểm lực Lorentz & Khảo sát chuyển động của hạt điện trong từ trường đều",
    question: "Nêu đặc điểm của lực Lorentz. Nêu kết quả khảo sát chuyển động của hạt tích điện trong từ trường đều (xét cả trường hợp hạt mang điện bay vào từ trường theo phương không vuông góc với đường sức từ trường đều).",
    diagram: SVG_TH_LORENTZ_HELIX,
    keyPoints: [
      "Lực Lorentz: $\\vec{F}_L = q\\vec{v} \\times \\vec{B}$, độ lớn $F_L = |q|vB\\sin\\alpha$. Vì $\\vec{F}_L \\perp \\vec{v}$ luôn luôn nên $\\vec{F}_L$ <strong>không sinh công</strong>, tốc độ $v$ và động năng $W_{\\text{đ}}$ bảo toàn.",
      "Khi $\\vec{v} \\perp \\vec{B}$ ($\\alpha = 90^\\circ$): Quỹ đạo <strong>tròn đều</strong> bán kính $R = \\dfrac{mv}{|q|B}$, tần số góc $\\omega = \\dfrac{|q|B}{m}$, chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$ (không phụ thuộc $v$).",
      "Khi $(\\vec{v}, \\vec{B}) = \\alpha$ bất kì: Quỹ đạo <strong>đường xoắn ốc (đinh ốc)</strong> bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$, chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$, bước ốc $h = v_{\\parallel}T = \\dfrac{2\\pi mv\\cos\\alpha}{|q|B}$."
    ],
    sections: [
      {
        heading: "1. Đặc điểm của lực Lorentz",
        steps: [
          "Hạt mang điện tích $q$ chuyển động với vận tốc $\\vec{v}$ tương đương với phần tử dòng điện $I\\,d\\vec{l} = q\\vec{v}$. Khi bay trong từ trường $\\vec{B}$, hạt chịu tác dụng của lực Lorentz: $$\\vec{F}_L = q\\vec{v} \\times \\vec{B}$$",
          "<strong>Đặc điểm của $\\vec{F}_L$:</strong><br>• <em>Phương:</em> vuông góc với mặt phẳng chứa $\\vec{v}$ và $\\vec{B}$ ($\\vec{F}_L \\perp \\vec{v}$ và $\\vec{F}_L \\perp \\vec{B}$).<br>• <em>Chiều:</em> sao cho ba véctơ $(q\\vec{v}, \\vec{B}, \\vec{F}_L)$ theo thứ tự tạo thành tam diện thuận (chú ý đổi chiều nếu $q < 0$).<br>• <em>Độ lớn:</em> $F_L = |q|vB\\sin\\alpha$, với $\\alpha = (\\vec{v}, \\vec{B})$.",
          "<strong>Hệ quả năng lượng:</strong> Vì $\\vec{F}_L \\perp \\vec{v}$ tại mọi thời điểm nên công suất $P = \\vec{F}_L\\cdot\\vec{v} = 0$ — lực Lorentz <em>không sinh công</em>, không làm thay đổi độ lớn vận tốc $v$ và động năng của hạt, mà chỉ làm đổi hướng véctơ $\\vec{v}$ (đóng vai trò lực hướng tâm)."
        ]
      },
      {
        heading: "2. Khảo sát TH1: Hạt bay vuông góc với từ trường đều (v ⊥ B)",
        steps: [
          "Khi $\\vec{v} \\perp \\vec{B}$ ($\\alpha = 90^\\circ$), $F_L = |q|vB$ nằm trong mặt phẳng vuông góc với $\\vec{B}$ và đóng vai trò lực hướng tâm: $$F_L = F_{\\text{ht}} \\Longleftrightarrow |q|vB = \\frac{mv^2}{R} \\implies R = \\frac{mv}{|q|B}$$",
          "Hạt chuyển động <strong>tròn đều</strong> trong mặt phẳng vuông góc với $\\vec{B}$ với:<br>• <em>Bán kính quỹ đạo:</em> $R = \\dfrac{mv}{|q|B}$ (tỉ lệ bậc nhất với $v$).<br>• <em>Chu kỳ quay & Tần số góc cyclotron:</em> $$T = \\frac{2\\pi R}{v} = \\frac{2\\pi m}{|q|B}, \\qquad \\omega = \\frac{|q|B}{m}$$ (Chu kỳ $T$ và tần số góc $\\omega$ chỉ phụ thuộc tỉ số điện tích riêng $|q|/m$ và $B$, <strong>không phụ thuộc</strong> vận tốc $v$).<br>• <em>Phương trình chuyển động & quỹ đạo (tâm tại gốc tọa độ):</em> $x = R\\cos(\\omega t + \\varphi),\\; y = R\\sin(\\omega t + \\varphi) \\implies x^2 + y^2 = R^2$."
        ]
      },
      {
        heading: "3. Khảo sát TH2: Hạt bay xiên góc α với từ trường đều",
        steps: [
          "Phân tích vận tốc thành hai thành phần: $\\vec{v} = \\vec{v}_{\\perp} + \\vec{v}_{\\parallel}$, với $v_{\\perp} = v\\sin\\alpha$ ($\\perp \\vec{B}$) và $v_{\\parallel} = v\\cos\\alpha$ ($\\parallel \\vec{B}$).",
          "Lực Lorentz tác dụng lên hạt: $$\\vec{F}_L = q(\\vec{v}_{\\perp} + \\vec{v}_{\\parallel})\\times\\vec{B} = q\\vec{v}_{\\perp}\\times\\vec{B} + \\vec{0} \\implies F_L = |q|v_{\\perp}B = |q|vB\\sin\\alpha$$",
          "Chuyển động của hạt là tổng hợp của hai chuyển động độc lập:<br>1) <em>Trong mặt phẳng vuông góc với $\\vec{B}$:</em> chuyển động tròn đều với vận tốc $v_{\\perp} = v\\sin\\alpha$: $$|q|v_{\\perp}B = \\frac{mv_{\\perp}^2}{R} \\implies R = \\frac{mv_{\\perp}}{|q|B} = \\frac{mv\\sin\\alpha}{|q|B}, \\qquad T = \\frac{2\\pi R}{v_{\\perp}} = \\frac{2\\pi m}{|q|B}, \\qquad \\omega = \\frac{|q|B}{m}$$<br>2) <em>Dọc theo phương của $\\vec{B}$:</em> không chịu lực tác dụng nên chuyển động thẳng đều với vận tốc $v_{\\parallel} = v\\cos\\alpha$.",
          "<strong>Kết luận:</strong> Quỹ đạo tổng hợp của hạt là một <strong>đường xoắn ốc (đinh ốc)</strong> cuốn quanh các đường sức từ, có bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$ và <em>bước ốc</em> (quãng đường đi dọc $\\vec{B}$ sau một chu kỳ $T$): $$h = v_{\\parallel}T = \\frac{2\\pi mv\\cos\\alpha}{|q|B}$$"
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 5: CẢM ỨNG ĐIỆN TỪ (CÂU 18 – 19) ====================
  {
    id: 18,
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: true,
    examTag: "Trọng tâm lý thuyết",
    title: "Câu 18 — Hiện tượng cảm ứng điện từ, Định luật Faraday–Lenz, Tự cảm & Hiệu ứng bề mặt",
    question: "Định nghĩa hiện tượng cảm ứng điện từ. Nêu nội dung các định luật về hiện tượng cảm ứng điện từ. Hiện tượng tự cảm là gì? Nêu định nghĩa, công thức tính độ tự cảm; công thức tính suất điện động tự cảm. Giải thích định tính hiệu ứng bề mặt.",
    keyPoints: [
      "Cảm ứng điện từ: từ thông $\\Phi_m$ qua mạch kín biến thiên sinh ra dòng điện cảm ứng $I_c$ và suất điện động cảm ứng $\\xi_c = -\\dfrac{d\\Phi_m}{dt}$ (Định luật Faraday–Lenz).",
      "Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại nguyên nhân đã sinh ra nó.",
      "Độ tự cảm: $L = \\dfrac{\\Phi_m}{I}$ (đơn vị Henry, $\\text{H}$); với ống dây thẳng dài: $L = \\mu_0\\mu\\dfrac{n^2 S}{l} = \\mu_0\\mu n_0^2 V$.",
      "Suất điện động tự cảm: $\\xi_{\\text{tc}} = -\\dfrac{d(LI)}{dt} = -L\\dfrac{dI}{dt}$ (khi $L = \\text{const}$).",
      "Hiệu ứng bề mặt: dòng điện cao tần hầu như chỉ chạy ở lớp vỏ mặt ngoài dây dẫn do dòng tự cảm chống lại biến thiên từ thông mạnh nhất ở lõi dây."
    ],
    sections: [
      {
        heading: "1. Hiện tượng cảm ứng điện từ & Các định luật cơ bản",
        steps: [
          "<strong>Định nghĩa:</strong> Khi từ thông gửi qua diện tích của một mạch điện kín biến đổi theo thời gian thì trong mạch xuất hiện một dòng điện gọi là <em>dòng điện cảm ứng</em>. Hiện tượng đó gọi là hiện tượng cảm ứng điện từ.",
          "<strong>Kết quả thí nghiệm Faraday:</strong><br>• Sự biến thiên của từ thông gửi qua mạch kín là nguyên nhân sinh ra dòng điện cảm ứng $I_c$.<br>• $I_c$ chỉ tồn tại trong khoảng thời gian từ thông gửi qua mạch thay đổi.<br>• Cường độ $I_c$ tỉ lệ thuận với tốc độ biến thiên của từ thông.<br>• Chiều của $I_c$ phụ thuộc vào từ thông qua mạch đang tăng hay đang giảm.",
          "<strong>Định luật Lenz:</strong> Dòng điện cảm ứng phải có chiều sao cho từ trường do nó sinh ra có tác dụng chống lại nguyên nhân đã sinh ra nó.",
          "<strong>Định luật cơ bản của hiện tượng cảm ứng điện từ (Faraday–Lenz):</strong> Suất điện động cảm ứng $\\xi_c$ trong mạch kín luôn bằng về trị số nhưng trái dấu với tốc độ biến thiên của từ thông gửi qua diện tích của mạch điện: $$\\xi_c = -\\frac{d\\Phi_m}{dt}$$"
        ]
      },
      {
        heading: "2. Hiện tượng tự cảm, Độ tự cảm L & Suất điện động tự cảm",
        steps: [
          "<strong>Hiện tượng tự cảm:</strong> Khi cường độ dòng điện $I$ trong chính mạch điện biến thiên, từ thông do chính dòng điện đó gửi qua diện tích của mạch thay đổi và làm xuất hiện dòng điện cảm ứng $I_{\\text{tc}}$ trong mạch — gọi là hiện tượng tự cảm.",
          "<strong>Định nghĩa độ tự cảm $L$:</strong> Vì $\\Phi_m \\propto B \\propto I$ nên $\\Phi_m = LI$. Hệ số tỉ lệ $L = \\dfrac{\\Phi_m}{I}$ gọi là độ tự cảm của mạch điện, về trị số bằng từ thông tự cảm gửi qua mạch khi dòng điện trong mạch có cường độ bằng 1 đơn vị ($I = 1\\ \\text{A}$). Đơn vị SI: Henry ($1\\ \\text{H} = 1\\ \\text{Wb/A}$).",
          "<strong>Độ tự cảm của ống dây thẳng dài (chiều dài $l$, tiết diện $S$, gồm $n$ vòng, lõi có độ từ thẩm $\\mu$):</strong><br>• Cảm ứng từ đều trong lòng ống: $B = \\mu_0\\mu n_0 I = \\mu_0\\mu\\dfrac{n}{l}I$.<br>• Từ thông toàn phần qua $n$ vòng dây: $\\Phi_m = nBS = \\mu_0\\mu\\dfrac{n^2 S}{l}I$.<br>• Suy ra độ tự cảm của ống dây: $$L = \\frac{\\Phi_m}{I} = \\mu_0\\mu\\frac{n^2 S}{l} = \\mu_0\\mu n_0^2 V$$ (với $V = Sl$ là thể tích ống dây).",
          "<strong>Suất điện động tự cảm:</strong> Theo định luật Faraday–Lenz với $\\Phi_m = LI$: $$\\xi_{\\text{tc}} = -\\frac{d\\Phi_m}{dt} = -\\frac{d(LI)}{dt} \\xrightarrow{L = \\text{const}} \\xi_{\\text{tc}} = -L\\frac{dI}{dt}$$"
        ]
      },
      {
        heading: "3. Giải thích định tính hiệu ứng bề mặt (Skin effect)",
        steps: [
          "<strong>Hiện tượng:</strong> Khi cho dòng điện xoay chiều tần số cao (cao tần) chạy qua dây dẫn, do hiện tượng tự cảm, dòng điện hầu như không chạy ở phần lõi bên trong mà tập trung chạy ở một lớp mỏng sát bề mặt ngoài của dây dẫn.",
          "<strong>Giải thích:</strong> Tưởng tượng chia dây dẫn hình trụ thành các đường dòng ở sát trục (lõi trong) và sát bề mặt ngoài. Các đường sức từ vòng quanh trục bao bọc phần lõi nhiều hơn phần bề mặt nên từ thông gửi qua tiết diện chứa lõi lớn hơn ngoài biên. Khi dòng cao tần biến thiên cực nhanh ($\\omega$ lớn), trong $1/4$ chu kỳ dòng $I$ tăng (hoặc giảm), dòng điện tự cảm $i_{\\text{tc}}$ xoáy xuất hiện chống lại biến thiên $\\vec{B}$: ở lõi dây $i_{\\text{tc}}$ ngược chiều dòng chính làm triệt tiêu dòng ở lõi, còn ở sát bề mặt ngoài $i_{\\text{tc}}$ cùng chiều làm tăng cường mật độ dòng $j_{\\text{ngoài}} \\gg j_{\\text{trong}}$. (Ứng dụng: dây dẫn cao tần làm rỗng ruột hoặc bện nhiều sợi mảnh cách điện; tôi cao tần bề mặt kim loại)."
        ]
      }
    ]
  },

  {
    id: 19,
    chapter: 5,
    chapterLabel: "Chương 5 • Cảm ứng điện từ",
    hot: true,
    examTag: "Trọng tâm chứng minh",
    title: "Câu 19 — Năng lượng từ trường của cuộn cảm L & Năng lượng từ trường bất kì",
    question: "Dẫn ra công thức tính năng lượng từ trường của mạch điện có độ tự cảm L, năng lượng của từ trường bất kỳ.",
    keyPoints: [
      "Cân bằng năng lượng khi thiết lập dòng $i$: $\\xi i\\,dt = Ri^2\\,dt + L i\\,di \\implies dW_m = L i\\,di$.",
      "Năng lượng từ trường của mạch có độ tự cảm $L$: $W_m = \\displaystyle\\int_0^I L i\\,di = \\dfrac{1}{2}LI^2$.",
      "Mật độ năng lượng từ trường: $\\omega_m = \\dfrac{W_m}{V} = \\dfrac{1}{2}\\mu\\mu_0 H^2 = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}BH$ ($\\text{J/m}^3$).",
      "Năng lượng từ trường bất kì trong thể tích $V$: $W_m = \\displaystyle\\int_V \\omega_m\\,dV = \\dfrac{1}{2}\\int_V BH\\,dV$."
    ],
    sections: [
      {
        heading: "1. Dẫn ra năng lượng từ trường của mạch điện có độ tự cảm L",
        steps: [
          "Xét mạch kín gồm nguồn điện suất điện động $\\xi$, điện trở toàn phần $R$ và cuộn dây có độ tự cảm $L$. Khi đóng khóa K, dòng điện tức thời $i$ tăng dần từ $0$ đến giá trị ổn định $I$, trong mạch xuất hiện suất điện động tự cảm $\\xi_{\\text{tc}} = -L\\dfrac{di}{dt}$.",
          "Áp dụng định luật Ohm cho mạch kín: $$\\xi + \\xi_{\\text{tc}} = Ri \\implies \\xi - L\\frac{di}{dt} = Ri \\implies \\xi = Ri + L\\frac{di}{dt}$$",
          "Nhân hai vế với $i\\,dt$: $$\\xi i\\,dt = Ri^2\\,dt + L i\\,di$$ trong đó:<br>• $\\xi i\\,dt$: tổng năng lượng do nguồn điện cung cấp trong thời gian $dt$;<br>• $Ri^2\\,dt$: nhiệt lượng Joule–Lenz tỏa ra trên điện trở $R$ trong thời gian $dt$;<br>• $dW_m = L i\\,di$: phần năng lượng dùng để thiết lập và tích lũy dưới dạng <em>năng lượng từ trường</em> của cuộn dây.",
          "Lấy tích phân trong suốt quá trình thiết lập dòng điện từ $i = 0$ đến $i = I$: $$W_m = \\int_{0}^{W_m} dW_m = \\int_{0}^{I} L i\\,di = \\frac{1}{2}LI^2$$"
        ]
      },
      {
        heading: "2. Dẫn ra mật độ năng lượng & Năng lượng của từ trường bất kì",
        steps: [
          "Xét một ống dây thẳng rất dài (thể tích $V = Sl$, độ tự cảm $L = \\mu\\mu_0\\dfrac{n^2 S}{l}$), từ trường đều hầu như định xứ hoàn toàn trong lòng ống với $B = \\mu\\mu_0\\dfrac{n}{l}I = \\mu\\mu_0 H$.",
          "<strong>Mật độ năng lượng từ trường</strong> (năng lượng trong một đơn vị thể tích): $$\\omega_m = \\frac{W_m}{V} = \\frac{\\frac{1}{2}LI^2}{Sl} = \\frac{1}{2}\\frac{\\mu\\mu_0\\frac{n^2 S}{l}I^2}{Sl} = \\frac{1}{2}\\mu\\mu_0\\left(\\frac{n}{l}I\\right)^2$$",
          "Thay $H = \\dfrac{n}{l}I$ và $B = \\mu\\mu_0 H$, ta thu được công thức tổng quát đúng cho từ trường bất kì tại mỗi điểm: $$\\omega_m = \\frac{1}{2}\\mu\\mu_0 H^2 = \\frac{B^2}{2\\mu\\mu_0} = \\frac{1}{2}BH \\quad (\\text{đơn vị } \\text{J/m}^3)$$",
          "<strong>Năng lượng từ trường bất kì trong không gian thể tích $V$:</strong> Chia $V$ thành các thể tích nguyên tố $dV$ rất nhỏ (trong mỗi $dV$ coi từ trường là đều) rồi lấy tích phân: $$W_m = \\int_{V} \\omega_m\\,dV = \\frac{1}{2}\\int_{V} BH\\,dV$$"
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 6: VẬT LIỆU TỪ (CÂU 20 – 21) ====================
  {
    id: 20,
    chapter: 6,
    chapterLabel: "Chương 6 • Vật liệu từ",
    hot: false,
    title: "Câu 20 — Sự từ hóa, Phân loại vật liệu từ, Mômen từ nguyên tử & Hiệu ứng nghịch từ",
    question: "Sự từ hóa là gì? Phân biệt các loại vật liệu từ. Nêu đặc điểm của mômen từ và mômen động lượng của nguyên tử. Giải thích hiệu ứng nghịch từ.",
    keyPoints: [
      "Sự từ hóa: mọi chất đặt trong từ trường ngoài $\\vec{B}_0$ đều bị từ hóa, sinh từ trường phụ $\\vec{B}' \\implies \\vec{B} = \\vec{B}_0 + \\vec{B}'$.",
      "Phân loại: Nghịch từ ($\\vec{B}' \\uparrow\\downarrow \\vec{B}_0,\\; B < B_0$); Thuận từ ($\\vec{B}' \\uparrow\\uparrow \\vec{B}_0,\\; B > B_0$); Sắt từ ($\\vec{B}' \\uparrow\\uparrow \\vec{B}_0,\\; B \\gg B_0$).",
      "Mômen từ quỹ đạo electron: $\\vec{P}_m = i\\vec{S}$ ($P_m = \\dfrac{evr}{2}$); Mômen động lượng quỹ đạo: $\\vec{L} = \\vec{r}\\times m\\vec{v}$ ($L = mvr$); hệ thức $\\vec{P}_m = -\\dfrac{e}{2m}\\vec{L}$.",
      "Hiệu ứng nghịch từ: tuế sai Larmor trong $\\vec{B}_0$ sinh mômen từ phụ nguyên tử $\\Delta\\vec{P}_m = -\\dfrac{e^2 Z\\overline{r^2}}{6m}\\vec{B}_0$ luôn ngược chiều $\\vec{B}_0$."
    ],
    sections: [
      {
        heading: "1. Sự từ hóa & Phân loại vật liệu từ",
        steps: [
          "<strong>Sự từ hóa:</strong> Thực nghiệm (với lõi Sắt bị hút mạnh, thanh Nhôm bị hút rất nhẹ, miếng Bismuth $\\text{Bi}$ bị đẩy rất yếu) chứng tỏ mọi chất đặt trong từ trường ban đầu $\\vec{B}_0$ đều bị <em>từ hóa</em>, trở thành có từ tính và sinh ra một từ trường phụ $\\vec{B}'$. Từ trường tổng hợp trong khối chất là: $$\\vec{B} = \\vec{B}_0 + \\vec{B}'$$",
          "<strong>Phân biệt 3 loại vật liệu từ:</strong><br>• <em>Chất nghịch từ (ví dụ $\\text{Bi}, \\text{Cu}, \\text{He}, \\text{H}_2\\text{O}$):</em> $\\vec{B}' \\uparrow\\downarrow \\vec{B}_0 \\implies B < B_0$ ($\\mu < 1$, cỡ $1 - 10^{-5}$).<br>• <em>Chất thuận từ (ví dụ $\\text{Al}, \\text{O}_2, \\text{Na}, \\text{Pt}$):</em> $\\vec{B}' \\uparrow\\uparrow \\vec{B}_0 \\implies B > B_0$ chút ít ($\\mu > 1$, cỡ $1 + 10^{-5} \\div 10^{-4}$).<br>• <em>Chất sắt từ (ví dụ $\\text{Fe}, \\text{Ni}, \\text{Co}$):</em> $\\vec{B}' \\uparrow\\uparrow \\vec{B}_0$ và rất lớn $\\implies B \\gg B_0$ ($\\mu \\gg 1$, hàng nghìn đến hàng vạn)."
        ]
      },
      {
        heading: "2. Mômen từ & Mômen động lượng quỹ đạo của electron trong nguyên tử",
        steps: [
          "Xét một electron (độ lớn điện tích $e$, khối lượng $m$) chuyển động tròn đều với tốc độ $v$ trên quỹ đạo bán kính $r$ quanh hạt nhân, tương đương dòng điện tròn $i = \\dfrac{e}{T} = \\dfrac{ev}{2\\pi r}$ (chiều dòng điện ngược chiều chuyển động của electron).",
          "<strong>Mômen từ quỹ đạo $\\vec{P}_m$:</strong><br>• <em>Định nghĩa:</em> $\\vec{P}_m = i\\vec{S}$.<br>• <em>Phương:</em> vuông góc với mặt phẳng quỹ đạo.<br>• <em>Chiều:</em> tuân theo quy tắc vặn đinh ốc theo chiều dòng điện $i$.<br>• <em>Độ lớn:</em> $$P_m = iS = \\frac{ev}{2\\pi r}\\cdot \\pi r^2 = \\frac{evr}{2}$$",
          "<strong>Mômen động lượng quỹ đạo $\\vec{l}$ (hay $\\vec{L}$):</strong><br>• <em>Định nghĩa:</em> $\\vec{l} = \\vec{r} \\times m\\vec{v}$, vuông góc với mặt phẳng quỹ đạo, độ lớn $l = mvr$.<br>• Vì electron mang điện tích âm ($-e$), $\\vec{P}_m$ và $\\vec{l}$ cùng phương nhưng <em>ngược chiều nhau</em>: $$\\vec{P}_m = -\\frac{e}{2m}\\vec{l}$$"
        ]
      },
      {
        heading: "3. Giải thích hiệu ứng nghịch từ",
        steps: [
          "Khi đặt nguyên tử vào từ trường ngoài $\\vec{B}_0$, mômen lực từ $\\vec{M} = \\vec{P}_m \\times \\vec{B}_0$ tác dụng lên quỹ đạo electron làm véctơ $\\vec{l}$ chuyển động <em>tuế sai</em> (quay hình nón) quanh phương $\\vec{B}_0$ với vận tốc góc Larmor $\\vec{\\Omega}_L = \\dfrac{e}{2m}\\vec{B}_0$.",
          "Chuyển động tuế sai phụ này của $Z$ electron trong nguyên tử tương đương các dòng điện tròn phụ, sinh ra một <em>mômen từ phụ</em> $\\Delta\\vec{P}_m$ luôn hướng <strong>ngược chiều</strong> với $\\vec{B}_0$: $$\\Delta\\vec{P}_m = -\\frac{e^2 Z\\overline{r^2}}{6m}\\vec{B}_0$$ (với $\\overline{r^2}$ là trung bình bình phương khoảng cách từ electron tới hạt nhân). Hiệu ứng này xảy ra trong mọi nguyên tử và được gọi là <em>hiệu ứng nghịch từ</em>."
        ]
      }
    ]
  },

  {
    id: 21,
    chapter: 6,
    chapterLabel: "Chương 6 • Vật liệu từ",
    hot: false,
    title: "Câu 21 — Véctơ từ độ J, Giải thích Nghịch từ – Thuận từ, Tính chất Sắt từ & Miền từ hóa tự nhiên",
    question: "Nêu đặc điểm của véctơ từ độ. Giải thích định tính hiện tượng nghịch từ và thuận từ. Nêu các tính chất của vật liệu sắt từ (nhiệt độ Curie, hiện tượng từ trễ, Ferit từ). Trình bày sơ lược về thuyết miền từ hóa tự nhiên.",
    keyPoints: [
      "Véctơ từ độ (mức độ từ hóa): $\\vec{J} = \\dfrac{\\sum_{\\Delta V} \\vec{P}_{mi}}{\\Delta V} = \\chi_m\\vec{H} = \\dfrac{\\chi_m}{\\mu_0}\\vec{B}_0$ ($\\chi_m$: độ cảm từ, $\\mu = 1 + \\chi_m$, đơn vị $J$ là $\\text{A/m}$).",
      "Nghịch từ: tổng mômen từ sẵn có bằng $\\vec{0}$, $\\chi_m = -\\dfrac{\\mu_0 n_0 e^2 Z\\overline{r^2}}{6m} < 0$ (không phụ thuộc nhiệt độ $T$).",
      "Thuận từ: nguyên tử có $\\vec{p}_m \\neq \\vec{0}$ sẵn; khi có $\\vec{B}_0$ định hướng ưu tiên theo $\\vec{B}_0$ chống lại chuyển động nhiệt ($\\overline{P_{mB_0}} = \\dfrac{p_m^2 B_0}{3kT} \\implies \\chi_m > 0$ tỉ lệ nghịch với $T$).",
      "Sắt từ: mất tính sắt từ khi $T \\ge T_C$ (nhiệt độ Curie), có hiện tượng từ trễ (từ dư $B_r$, lực kháng từ $H_c$), cấu tạo từ các miền từ hóa tự nhiên bão hòa spin."
    ],
    sections: [
      {
        heading: "1. Định nghĩa & Đặc điểm của véctơ từ độ J",
        steps: [
          "<strong>Định nghĩa:</strong> Véctơ từ độ $\\vec{J}$ đặc trưng cho mức độ từ hóa của vật liệu từ, được đo bằng tổng véctơ mômen từ của các nguyên tử (phân tử) có trong một đơn vị thể tích của khối vật liệu: $$\\vec{J} = \\frac{\\displaystyle\\sum_{\\Delta V} \\vec{P}_{mi}}{\\Delta V} \\quad (\\text{đơn vị SI: } \\text{A/m})$$",
          "<strong>Liên hệ với từ trường (đối với chất nghịch từ và thuận từ đồng chất, đẳng hướng):</strong> Thực nghiệm cho thấy $\\vec{J}$ tỉ lệ thuận với $\\vec{B}_0 = \\mu_0\\vec{H}$: $$\\vec{J} = \\frac{\\chi_m}{\\mu_0}\\vec{B}_0 = \\chi_m\\vec{H}$$ trong đó $\\chi_m$ là <em>độ từ hóa (độ cảm từ)</em> của vật liệu (không thứ nguyên; liên hệ với độ từ thẩm qua $\\mu = 1 + \\chi_m$)."
        ]
      },
      {
        heading: "2. Giải thích định tính hiện tượng nghịch từ & thuận từ",
        steps: [
          "<strong>a) Chất nghịch từ (khí hiếm $\\text{He}, \\text{Ne}$, ion $\\text{Na}^+, \\text{Cl}^-$, $\\text{Bi}, \\text{Cu}$...):</strong><br>• Khi $\\vec{B}_0 = \\vec{0}$: tổng mômen từ vốn có (quỹ đạo + spin) của mỗi nguyên tử bằng $\\vec{0}$.<br>• Khi $\\vec{B}_0 \\neq \\vec{0}$: hiệu ứng tuế sai làm mỗi nguyên tử xuất hiện mômen từ phụ $\\Delta\\vec{p}_m = -\\dfrac{e^2 Z\\overline{r^2}}{6m}\\vec{B}_0$. Với mật độ nguyên tử $n_0$: $$\\vec{J} = n_0\\Delta\\vec{p}_m = -\\frac{n_0 e^2 Z\\overline{r^2}}{6m}\\vec{B}_0 = \\frac{\\chi_m}{\\mu_0}\\vec{B}_0 \\implies \\chi_m = -\\frac{\\mu_0 n_0 e^2 Z\\overline{r^2}}{6m} < 0$$ ($\\chi_m$ âm, rất nhỏ cỡ $-10^{-5}$ và không phụ thuộc nhiệt độ).",
          "<strong>b) Chất thuận từ ($\\text{Na}, \\text{K}, \\text{Al}, \\text{O}_2$...):</strong><br>• Khi $\\vec{B}_0 = \\vec{0}$: mỗi nguyên tử đã có sẵn mômen từ tổng hợp $\\vec{p}_m \\neq \\vec{0}$, nhưng do chuyển động nhiệt hỗn loạn nên $\\sum \\vec{p}_{mi} = \\vec{0}$, khối chất chưa có từ tính.<br>• Khi $\\vec{B}_0 \\neq \\vec{0}$: từ trường ngoài kéo các $\\vec{p}_m$ xoay ưu tiên theo hướng $\\vec{B}_0$ (áp đảo hiệu ứng nghịch từ rất yếu), trong khi chuyển động nhiệt chống lại sự định hướng đó. Giá trị trung bình hình chiếu mômen từ lên hướng $\\vec{B}_0$ ở trường yếu là: $$\\overline{P_{mB_0}} = \\frac{p_m^2 B_0}{3kT} \\implies \\chi_m = \\frac{\\mu_0 n_0 p_m^2}{3kT} > 0$$ ($\\chi_m$ dương và giảm khi nhiệt độ tuyệt đối $T$ tăng)."
        ]
      },
      {
        heading: "3. Các tính chất của vật liệu sắt từ & Thuyết miền từ hóa tự nhiên",
        steps: [
          "<strong>Nhiệt độ Curie ($T_C$):</strong> Khi nung nóng khối sắt từ đến nhiệt độ tới hạn $T \\ge T_C$ (ví dụ sắt $T_C \\approx 770^\\circ\\text{C}$), tính sắt từ và từ dư biến mất hoàn toàn, vật liệu trở thành chất thuận từ.",
          "<strong>Hiện tượng từ trễ:</strong> Cảm ứng từ $B$ (hoặc từ độ $J$) trong chất sắt từ không phụ thuộc tuyến tính và không biến đổi tức thời theo $H$ mà phụ thuộc vào lịch sử từ hóa trước đó, tạo thành <em>chu trình (vòng lặp) từ trễ</em> khép kín (xuất hiện từ dư $B_r$ khi $H = 0$ và cần từ trường khử / lực kháng từ $H_c$ để triệt tiêu $B$; sắt từ mềm có vòng trễ hẹp, sắt từ cứng có vòng trễ rộng làm nam châm vĩnh cửu).",
          "<strong>Ferit từ:</strong> Là vật liệu từ gốm không đồng nhất (hợp chất oxit sắt $\\text{Fe}_2\\text{O}_3$ với oxit kim loại hóa trị II), có tính từ mạnh giống sắt từ (nhưng các phân mạng mômen từ bù trừ không hoàn toàn) đồng thời có <em>điện trở suất rất lớn</em> nên giảm tối đa tổn hao dòng điện xoáy Foucault ở tần số cao.",
          "<strong>Sơ lược thuyết miền từ hóa tự nhiên (Weiss – Frenkel – Heisenberg):</strong> Ngay cả khi chưa có từ trường ngoài, do lực trao đổi lượng tử giữa các electron lớp trong chưa lấp đầy, khối sắt từ tự chia thành vô số vùng nhỏ cỡ $10^{-6}\\div 10^{-4}\\ \\text{m}$ gọi là <em>miền từ hóa tự nhiên (domain)</em>. Trong mỗi miền, các mômen từ spin định hướng song song với nhau đến mức bão hòa; khi $\\vec{H}_0 = \\vec{0}$ hướng từ hóa của các miền phân bố hỗn loạn nên tổng mômen từ cả khối bằng 0; khi đặt $\\vec{H}_0 \\neq \\vec{0}$, vách miền dịch chuyển và các miền xoay đồng loạt theo $\\vec{H}_0$ tạo nên từ trường phụ cực mạnh."
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 7: TRƯỜNG ĐIỆN TỪ (CÂU 22 – 23) ====================
  {
    id: 22,
    chapter: 7,
    chapterLabel: "Chương 7 • Trường điện từ",
    hot: true,
    examTag: "Đã ra TL CK 20232 & 20241",
    title: "Câu 22 — Điện trường xoáy, Luận điểm I & PT Maxwell–Faraday, Dòng điện dịch, Luận điểm II & PT Maxwell–Ampere",
    question: "Nêu định nghĩa và đặc điểm của điện trường xoáy. Phát biểu luận điểm I của Maxwell. Thành lập phương trình Maxwell-Faraday. Nêu định nghĩa và biểu thức của dòng điện dịch. Phát biểu luận điểm II của Maxwell. Thành lập phương trình Maxwell-Ampere.",
    keyPoints: [
      "Điện trường xoáy: sinh ra từ $\\vec{B}(t)$ biến thiên, đường sức là <strong>đường cong khép kín</strong>, lưu số $\\oint_{(C)}\\vec{E}\\cdot d\\vec{l} \\neq 0$ (không phải trường thế).",
      "Luận điểm I & PT Maxwell–Faraday: $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\Longleftrightarrow \\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$.",
      "Mật độ dòng điện dịch: $\\vec{J}_{\\text{dịch}} = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t} + \\dfrac{\\partial\\vec{P}_e}{\\partial t}$ (không tỏa nhiệt Joule–Lenz trong chân không, nhưng sinh ra từ trường giống dòng dẫn).",
      "Luận điểm II & PT Maxwell–Ampere: $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\iint_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\Longleftrightarrow \\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}$."
    ],
    sections: [
      {
        heading: "1. Định nghĩa & Đặc điểm của điện trường xoáy",
        steps: [
          "<strong>Định nghĩa:</strong> Khi đặt mạch dây dẫn kín $(C)$ trong từ trường biến thiên $\\vec{B}(\\vec{r}, t)$, trong mạch xuất hiện suất điện động cảm ứng $\\xi_c = -\\dfrac{d\\Phi_m}{dt} = -\\displaystyle\\iint_{(S)}\\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$, chứng tỏ tại mọi điểm trên $(C)$ tồn tại một điện trường động lực $\\vec{E}$ làm dịch chuyển các điện tích tự do với lưu số $\\oint_{(C)}\\vec{E}\\cdot d\\vec{l} = \\xi_c \\neq 0$. Điện trường có lưu số trên đường cong kín khác không này có bản chất khác hẳn điện trường tĩnh và được gọi là <em>điện trường xoáy</em>.",
          "<strong>Đặc điểm của điện trường xoáy:</strong><br>• Được hình thành từ sự biến thiên của từ trường theo thời gian (tồn tại ngay cả trong khoảng không gian chân không không có vòng dây dẫn).<br>• Các đường sức của điện trường xoáy là những <strong>đường cong khép kín</strong> bao quanh các đường cảm ứng từ (không có điểm đầu, không có điểm cuối).<br>• Công của lực điện xoáy phụ thuộc vào đường đi (không phải trường thế: $\\oint_{(C)}\\vec{E}_{\\text{xoáy}}\\cdot d\\vec{l} \\neq 0$)."
        ]
      },
      {
        heading: "2. Luận điểm I của Maxwell & Thành lập phương trình Maxwell–Faraday",
        steps: [
          "<strong>Luận điểm I của Maxwell:</strong> <em>\"Bất kỳ một từ trường nào biến đổi theo thời gian cũng sinh ra một điện trường xoáy.\"</em>",
          "<strong>Phương trình Maxwell–Faraday dạng tích phân:</strong> Xét đường cong kín $(C)$ bất kì cố định trong không gian và mặt định hướng $(S)$ tựa trên $(C)$ (chiều pháp tuyến của $(S)$ thuận với chiều đi trên $(C)$). Kết hợp $\\xi_c = \\oint_{(C)}\\vec{E}\\cdot d\\vec{l}$ và $\\xi_c = -\\dfrac{d}{dt}\\iint_{(S)}\\vec{B}\\cdot d\\vec{S}$: $$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\frac{d}{dt}\\iint_{(S)} \\vec{B}\\cdot d\\vec{S} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$$ <em>Phát biểu:</em> Lưu số của véctơ cường độ điện trường dọc theo một đường cong kín bất kì bằng về giá trị tuyệt đối nhưng trái dấu với tốc độ biến thiên theo thời gian của từ thông gửi qua diện tích giới hạn bởi đường cong đó.",
          "<strong>Phương trình Maxwell–Faraday dạng vi phân:</strong> Áp dụng công thức giải tích véctơ Stokes $\\oint_{(C)}\\vec{E}\\cdot d\\vec{l} = \\iint_{(S)}\\mathrm{rot}\\,\\vec{E}\\cdot d\\vec{S}$: $$\\iint_{(S)} \\mathrm{rot}\\,\\vec{E}\\cdot d\\vec{S} = \\iint_{(S)} \\left(-\\frac{\\partial\\vec{B}}{\\partial t}\\right)\\cdot d\\vec{S}$$ Vì mặt $(S)$ chọn tùy ý nên tại mọi điểm: $$\\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$$"
        ]
      },
      {
        heading: "3. Định nghĩa & Biểu thức của dòng điện dịch",
        steps: [
          "<strong>Định nghĩa:</strong> <em>Dòng điện dịch</em> là dòng điện tương đương với điện trường biến đổi theo thời gian về phương diện sinh ra từ trường.",
          "<strong>So sánh dòng điện dẫn và dòng điện dịch:</strong><br>• <em>Dòng điện dẫn:</em> là dòng chuyển dời có hướng của các hạt mang điện; gây tỏa nhiệt Joule–Lenz; sinh ra từ trường $\\vec{B}$.<br>• <em>Dòng điện dịch:</em> bản chất là sự biến thiên của điện trường $\\vec{E}$ theo thời gian (tồn tại được cả trong chân không và giữa hai bản tụ điện); không gây tỏa nhiệt Joule–Lenz trong chân không; sinh ra từ trường $\\vec{B}$.",
          "<strong>Biểu thức véctơ mật độ dòng điện dịch:</strong><br>• Trong chân không ($\\vec{D} = \\varepsilon_0\\vec{E}$): $\\vec{J}_{\\text{dịch}} = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$.<br>• Trong môi trường chất điện môi ($\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e$): $$\\vec{J}_{\\text{dịch}} = \\frac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} + \\frac{\\partial\\vec{P}_e}{\\partial t}$$"
        ]
      },
      {
        heading: "4. Luận điểm II của Maxwell & Thành lập phương trình Maxwell–Ampere",
        steps: [
          "<strong>Luận điểm II của Maxwell:</strong> <em>\"Bất kỳ một điện trường nào biến đổi theo thời gian cũng sinh ra một từ trường.\"</em>",
          "<strong>Phương trình Maxwell–Ampere dạng tích phân:</strong> Mở rộng định lý Ampere với khái niệm dòng điện toàn phần $I_{\\text{tp}} = I_{\\text{dẫn}} + I_{\\text{dịch}}$ xuyên qua mặt $(S)$ tựa trên đường cong kín $(C)$, với $\\vec{J}_{\\text{tp}} = \\vec{J} + \\vec{J}_{\\text{dịch}} = \\vec{J} + \\dfrac{\\partial\\vec{D}}{\\partial t}$: $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = I_{\\text{tp}} = \\iint_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$$ <em>Phát biểu:</em> Lưu số của véctơ cường độ từ trường dọc theo một đường cong kín bất kì bằng cường độ dòng điện toàn phần chạy qua diện tích giới hạn bởi đường cong đó.",
          "<strong>Phương trình Maxwell–Ampere dạng vi phân:</strong> Áp dụng định lý Stokes $\\oint_{(C)}\\vec{H}\\cdot d\\vec{l} = \\iint_{(S)}\\mathrm{rot}\\,\\vec{H}\\cdot d\\vec{S}$ cho mặt $(S)$ bất kì: $$\\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}$$"
        ]
      }
    ]
  },

  {
    id: 23,
    chapter: 7,
    chapterLabel: "Chương 7 • Trường điện từ",
    hot: true,
    examTag: "Tổng hợp 4 PT Maxwell",
    title: "Câu 23 — Khái niệm trường điện từ, Hệ phương trình Maxwell & Năng lượng trường điện từ",
    question: "Trường điện từ là gì? Viết hệ phương trình Maxwell. Trình bày về năng lượng của trường điện từ.",
    keyPoints: [
      "Trường điện từ: điện trường biến thiên và từ trường biến thiên chuyển hóa lẫn nhau, đồng thời tồn tại tạo thành một trường vật chất thống nhất.",
      "4 PT Maxwell vi phân: (1) $\\mathrm{rot}\\,\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$; (2) $\\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\dfrac{\\partial\\vec{D}}{\\partial t}$; (3) $\\mathrm{div}\\,\\vec{D} = \\rho$; (4) $\\mathrm{div}\\,\\vec{B} = 0$.",
      "3 PT liên hệ môi trường: $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$, $\\vec{B} = \\mu_0\\mu\\vec{H}$, $\\vec{J} = \\sigma\\vec{E}$.",
      "Mật độ & năng lượng trường điện từ: $w = w_e + w_m = \\dfrac{1}{2}(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2) = \\dfrac{1}{2}(ED + BH) \\implies W = \\dfrac{1}{2}\\displaystyle\\int_V (ED + BH)\\,dV$."
    ],
    sections: [
      {
        heading: "1. Định nghĩa trường điện từ",
        steps: [
          "Điện trường biến thiên và từ trường biến thiên liên hệ mật thiết, sinh ra nhau và đồng thời tồn tại trong không gian tạo thành một trường vật chất thống nhất gọi là <strong>trường điện từ</strong> (điện trường tĩnh và từ trường không đổi chỉ là các trường hợp riêng của trường điện từ)."
        ]
      },
      {
        heading: "2. Hệ phương trình Maxwell (Dạng tích phân & Dạng vi phân)",
        steps: [
          "<strong>a) Phương trình Maxwell–Faraday:</strong> $$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\qquad \\Longleftrightarrow \\qquad \\mathrm{rot}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$$",
          "<strong>b) Phương trình Maxwell–Ampere:</strong> $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\iint_{(S)} \\left(\\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\qquad \\Longleftrightarrow \\qquad \\mathrm{rot}\\,\\vec{H} = \\vec{J} + \\frac{\\partial\\vec{D}}{\\partial t}$$",
          "<strong>c) Định lý Ostrogradski–Gauss đối với điện trường:</strong> $$\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_{i} q_i = \\iiint_{(V)} \\rho\\,dV \\qquad \\Longleftrightarrow \\qquad \\mathrm{div}\\,\\vec{D} = \\rho$$",
          "<strong>d) Định lý Ostrogradski–Gauss đối với từ trường:</strong> $$\\oiint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\qquad \\Longleftrightarrow \\qquad \\mathrm{div}\\,\\vec{B} = 0$$",
          "<strong>e) Các phương trình trạng thái liên hệ tính chất môi trường (đứng yên, đồng chất, đẳng hướng):</strong><br>• Môi trường điện môi: $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$<br>• Môi trường dẫn điện: $\\vec{J} = \\sigma\\vec{E}$ (hoặc $\\vec{J} = \\sigma(\\vec{E} + \\vec{E}^*)$)<br>• Môi trường từ hóa: $\\vec{B} = \\mu_0\\mu\\vec{H}$"
        ]
      },
      {
        heading: "3. Năng lượng của trường điện từ",
        steps: [
          "<strong>Mật độ năng lượng của trường điện từ</strong> tại một điểm bằng tổng mật độ năng lượng điện trường $w_e$ và mật độ năng lượng từ trường $w_m$: $$w = w_e + w_m = \\frac{1}{2}\\left(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2\\right) = \\frac{1}{2}(ED + BH) \\quad (\\text{J/m}^3)$$",
          "<strong>Năng lượng trường điện từ định xứ trong thể tích $V$:</strong> $$W = \\int_{V} w\\,dV = \\frac{1}{2}\\int_{V} \\left(\\varepsilon_0\\varepsilon E^2 + \\mu_0\\mu H^2\\right)dV = \\frac{1}{2}\\int_{V} (ED + BH)\\,dV$$"
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 8, 9: DAO ĐỘNG ĐIỆN TỪ & SÓNG ĐIỆN TỪ (CÂU 24 – 25) ====================
  {
    id: 24,
    chapter: 8,
    chapterLabel: "Chương 8, 9 • Dao động & Sóng điện từ",
    hot: true,
    examTag: "Tổng hợp 3 chế độ mạch RLC",
    title: "Câu 24 — Dao động điện từ điều hòa, Dao động điện từ tắt dần & Dao động điện từ cưỡng bức",
    question: "Trình bày về dao động điện từ điều hòa, dao động điện từ tắt dần, và dao động điện từ cưỡng bức.",
    keyPoints: [
      "Điều hòa (mạch $LC$ lý tưởng): $\\dfrac{d^2 I}{dt^2} + \\omega_0^2 I = 0$ với $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $I = I_0\\cos(\\omega_0 t + \\varphi)$, năng lượng $W = \\dfrac{q^2}{2C} + \\dfrac{1}{2}LI^2 = \\text{const}$.",
      "Tắt dần (mạch $RLC$, $\\beta = \\dfrac{R}{2L} < \\omega_0$): $\\dfrac{d^2 I}{dt^2} + 2\\beta\\dfrac{dI}{dt} + \\omega_0^2 I = 0 \\implies I = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$, giảm lượng loga $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$.",
      "Cưỡng bức ($\\xi = \\xi_0\\sin\\Omega t$): $\\dfrac{d^2 I}{dt^2} + 2\\beta\\dfrac{dI}{dt} + \\omega_0^2 I = \\dfrac{\\xi_0\\Omega}{L}\\cos\\Omega t \\implies$ dừng $I = I_0\\cos(\\Omega t + \\Phi)$, với $I_0 = \\dfrac{\\xi_0}{\\sqrt{R^2 + (\\Omega L - \\frac{1}{\\Omega C})^2}}$, $\\cot\\Phi = -\\dfrac{\\Omega L - \\frac{1}{\\Omega C}}{R}$."
    ],
    sections: [
      {
        heading: "1. Dao động điện từ điều hòa (Mạch LC lý tưởng, R = 0)",
        steps: [
          "<strong>Khái niệm:</strong> Là sự biến đổi tuần hoàn theo quy luật hàm điều hòa (sin/cosin) của các đại lượng điện và từ ($q, U, I$) trong mạch $LC$ không có tổn hao năng lượng (dao động điện từ riêng).",
          "<strong>Thiết lập phương trình vi phân từ bảo toàn năng lượng:</strong> Tổng năng lượng điện từ không đổi: $$W = W_e + W_m = \\frac{1}{2}\\frac{q^2}{C} + \\frac{1}{2}LI^2 = \\text{const}$$ Đạo hàm hai vế theo $t$ (với $I = \\dfrac{dq}{dt}$): $$\\frac{q}{C}\\frac{dq}{dt} + LI\\frac{dI}{dt} = 0 \\implies \\frac{q}{C} + L\\frac{dI}{dt} = 0$$ Đạo hàm theo $t$ một lần nữa và đặt $\\omega_0^2 = \\dfrac{1}{LC}$: $$\\frac{d^2 I}{dt^2} + \\frac{1}{LC}I = 0 \\Longleftrightarrow \\frac{d^2 I}{dt^2} + \\omega_0^2 I = 0$$",
          "<strong>Nghiệm & các đại lượng đặc trưng:</strong><br>• Tần số góc riêng: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, chu kỳ riêng $T_0 = 2\\pi\\sqrt{LC}$ (công thức Thomson).<br>• Dòng điện: $I = I_0\\cos(\\omega_0 t + \\varphi)$.<br>• Điện tích & điện áp trên tụ ($dq = I\\,dt$): $q = q_0\\sin(\\omega_0 t + \\varphi)$ với $q_0 = \\dfrac{I_0}{\\omega_0}$, và $U = \\dfrac{q}{C} = U_0\\sin(\\omega_0 t + \\varphi)$ ($I$ và $q, U$ vuông pha)."
        ]
      },
      {
        heading: "2. Dao động điện từ tắt dần (Mạch RLC nối tiếp)",
        steps: [
          "<strong>Thiết lập phương trình:</strong> Khi mạch có điện trở $R$, trong thời gian $dt$ năng lượng điện từ giảm một lượng đúng bằng nhiệt lượng Joule–Lenz tỏa ra trên $R$: $$-dW = -d\\left(\\frac{1}{2}\\frac{q^2}{C} + \\frac{1}{2}LI^2\\right) = RI^2\\,dt \\implies \\frac{q}{C} + L\\frac{dI}{dt} + RI = 0$$ Đạo hàm hai vế theo $t$ và đặt $\\omega_0^2 = \\dfrac{1}{LC}$, hệ số tắt dần $\\beta = \\dfrac{R}{2L}$: $$\\frac{d^2 I}{dt^2} + \\frac{R}{L}\\frac{dI}{dt} + \\frac{1}{LC}I = 0 \\Longleftrightarrow \\frac{d^2 I}{dt^2} + 2\\beta\\frac{dI}{dt} + \\omega_0^2 I = 0$$",
          "<strong>Nghiệm (khi điện trở không quá lớn, $\\omega_0 > \\beta \\Leftrightarrow \\dfrac{1}{LC} > \\left(\\dfrac{R}{2L}\\right)^2$):</strong> $$I = I_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$$<br>• Biên độ giảm theo quy luật hàm mũ: $A(t) = I_0 e^{-\\beta t}$.<br>• Tần số góc và chu kỳ tắt dần: $$\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{\\frac{1}{LC} - \\left(\\frac{R}{2L}\\right)^2}, \\qquad T = \\frac{2\\pi}{\\omega}$$<br>• <em>Giảm lượng lôgarit $\\delta$:</em> đặc trưng mức độ tắt nhanh sau mỗi chu kỳ: $$\\delta = \\ln\\frac{A(t)}{A(t + T)} = \\ln\\frac{I_0 e^{-\\beta t}}{I_0 e^{-\\beta(t+T)}} = \\beta T = \\frac{R}{2L}T$$"
        ]
      },
      {
        heading: "3. Dao động điện từ cưỡng bức (Mạch RLC mắc nguồn xoay chiều)",
        steps: [
          "<strong>Thiết lập phương trình:</strong> Mắc nối tiếp nguồn ngoài có suất điện động tuần hoàn $\\xi = \\xi_0\\sin\\Omega t$ vào mạch $RLC$. Trong thời gian $dt$, công nguồn ngoài bằng độ tăng năng lượng điện từ cộng nhiệt tỏa ra trên $R$: $$\\xi I\\,dt = d\\left(\\frac{1}{2}\\frac{q^2}{C} + \\frac{1}{2}LI^2\\right) + RI^2\\,dt \\implies \\frac{q}{C} + L\\frac{dI}{dt} + RI = \\xi_0\\sin\\Omega t$$ Đạo hàm theo $t$ và chia cho $L$: $$\\frac{d^2 I}{dt^2} + 2\\beta\\frac{dI}{dt} + \\omega_0^2 I = \\frac{\\xi_0\\Omega}{L}\\cos\\Omega t$$",
          "<strong>Nghiệm ổn định (sau thời gian quá độ khi thành phần tắt dần $I'_0 e^{-\\beta t}\\cos(\\omega t + \\varphi) \\to 0$):</strong> $$I = I_0\\cos(\\Omega t + \\Phi)$$ trong đó:<br>• Biên độ dòng cưỡng bức: $$I_0 = \\frac{\\xi_0}{Z} = \\frac{\\xi_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}}$$ với $Z$ là tổng trở, $X_L = \\Omega L$ là cảm kháng, $X_C = \\dfrac{1}{\\Omega C}$ là dung kháng.<br>• Pha $\\Phi$ xác định bởi: $$\\cot\\Phi = -\\frac{\\Omega L - \\dfrac{1}{\\Omega C}}{R}$$<br>• <em>Hiện tượng cộng hưởng điện:</em> Khi tần số nguồn ngoài bằng tần số riêng $\\Omega = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ (tức $\\Omega L = \\dfrac{1}{\\Omega C}$), biên độ dòng đạt cực đại $I_{0\\max} = \\dfrac{\\xi_0}{R}$."
        ]
      }
    ]
  },

  {
    id: 25,
    chapter: 8,
    chapterLabel: "Chương 8, 9 • Dao động & Sóng điện từ",
    hot: true,
    examTag: "Trọng tâm sóng & Poynting",
    title: "Câu 25 — Sóng điện từ, Sóng điện từ phẳng đơn sắc, Năng lượng & Véctơ Poynting",
    question: "Định nghĩa sóng điện từ. Nêu các tính chất tổng quát của sóng điện từ. Nêu đặc điểm, phương trình của sóng điện từ phẳng, đơn sắc. Trình bày về năng lượng và năng thông sóng điện từ.",
    diagram: SVG_TH_EM_WAVE,
    keyPoints: [
      "Sóng điện từ: trường điện từ biến thiên lan truyền trong không gian; truyền được trong cả vật chất và chân không; là <strong>sóng ngang</strong>; vận tốc $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}} = \\dfrac{c}{n}$.",
      "Sóng phẳng đơn sắc: $(\\vec{E}, \\vec{H}, \\vec{v})$ đôi một vuông góc lập thành <strong>tam diện thuận</strong>; $\\vec{E}$ và $\\vec{H}$ luôn dao động <strong>cùng pha</strong> và thỏa mãn $\\sqrt{\\varepsilon_0\\varepsilon}|\\vec{E}| = \\sqrt{\\mu_0\\mu}|\\vec{H}|$.",
      "Phương trình sóng truyền dọc $Ox$: $E = E_m\\cos\\omega\\left(t - \\dfrac{x}{v}\\right)$, $H = H_m\\cos\\omega\\left(t - \\dfrac{x}{v}\\right)$.",
      "Mật độ năng lượng ($w_e = w_m$): $w = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH$.",
      "Véctơ mật độ năng thông (véctơ Poynting): $\\vec{P} = w\\vec{v} = \\vec{E} \\times \\vec{H}$ (đơn vị $\\text{W/m}^2$)."
    ],
    sections: [
      {
        heading: "1. Định nghĩa & Các tính chất tổng quát của sóng điện từ",
        steps: [
          "<strong>Định nghĩa:</strong> Sóng điện từ là trường điện từ biến thiên truyền đi trong không gian theo thời gian.",
          "<strong>Các tính chất tổng quát:</strong><br>• Sóng điện từ tồn tại và lan truyền được trong cả các môi trường vật chất lẫn trong <em>chân không</em> (với tốc độ $c \\approx 3\\cdot 10^8\\ \\text{m/s}$).<br>• Sóng điện từ là <strong>sóng ngang</strong>: tại mỗi điểm, phương dao động của các véctơ $\\vec{E}$ và $\\vec{H}$ đều vuông góc với phương truyền sóng $\\vec{v}$.<br>• Vận tốc truyền sóng trong môi trường đồng chất, đẳng hướng: $$v = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0\\varepsilon\\mu}} = \\frac{c}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{n}$$ trong đó $n = \\sqrt{\\varepsilon\\mu}$ là chiết suất tuyệt đối của môi trường."
        ]
      },
      {
        heading: "2. Đặc điểm & Phương trình của sóng điện từ phẳng, đơn sắc",
        steps: [
          "<strong>Đặc điểm của sóng điện từ phẳng, đơn sắc:</strong><br>• Các mặt đầu sóng là những mặt phẳng song song vuông góc với tia sóng (nguồn sóng ở rất xa); sóng có tần số góc $\\omega$ (chu kỳ $T = \\dfrac{2\\pi}{\\omega}$) và bước sóng $\\lambda = vT$ xác định.<br>• 1) Hai véctơ $\\vec{E}$ và $\\vec{H}$ luôn luôn vuông góc với nhau ($\\vec{E} \\perp \\vec{H}$).<br>• 2) Ba véctơ $(\\vec{E}, \\vec{H}, \\vec{v})$ theo đúng thứ tự đó hợp thành một <strong>tam diện thuận</strong> ba mặt vuông góc.<br>• 3) $\\vec{E}$ và $\\vec{H}$ luôn dao động <strong>cùng pha</strong> và tại mọi thời điểm độ lớn của chúng tỉ lệ với nhau theo hệ thức: $$\\sqrt{\\varepsilon_0\\varepsilon}\\,|\\vec{E}| = \\sqrt{\\mu_0\\mu}\\,|\\vec{H}|$$",
          "<strong>Phương trình sóng điện từ phẳng, đơn sắc:</strong> Chọn trục $Ox$ trùng chiều truyền sóng $\\vec{v}$, trục $Oy$ theo phương $\\vec{E}$, trục $Oz$ theo phương $\\vec{H}$. Giả sử tại gốc $O$ ($x = 0$): $E_0 = E_m\\cos\\omega t,\\; H_0 = H_m\\cos\\omega t$. Khi đó tại điểm $M$ có tọa độ $OM = x$: $$E = E_m\\cos\\omega\\left(t - \\frac{x}{v}\\right), \\qquad H = H_m\\cos\\omega\\left(t - \\frac{x}{v}\\right)$$"
        ]
      },
      {
        heading: "3. Năng lượng sóng điện từ & Véctơ mật độ năng thông (Poynting)",
        steps: [
          "<strong>Mật độ năng lượng sóng điện từ:</strong> $w = w_e + w_m = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 + \\dfrac{1}{2}\\mu_0\\mu H^2$. Đối với sóng phẳng đơn sắc, vì $\\sqrt{\\varepsilon_0\\varepsilon}E = \\sqrt{\\mu_0\\mu}H \\implies \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2$ (phần năng lượng điện và năng lượng từ luôn bằng nhau: $w_e = w_m$), nên: $$w = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2 = \\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH$$",
          "<strong>Năng thông & Véctơ mật độ năng thông sóng điện từ (Véctơ Poynting $\\vec{P}$):</strong><br>• <em>Năng thông</em> là năng lượng sóng điện từ truyền qua một diện tích trong một đơn vị thời gian (công suất bức xạ, $\\text{W}$).<br>• <em>Véctơ mật độ năng thông $\\vec{P}$</em> có hướng trùng với hướng truyền sóng $\\vec{v}$ và có độ lớn bằng năng lượng truyền qua một đơn vị diện tích đặt vuông góc với tia sóng trong một đơn vị thời gian: $\\vec{P} = w\\vec{v}$.<br>• Độ lớn của $\\vec{P}$: $$P = wv = \\left(\\sqrt{\\varepsilon_0\\varepsilon\\mu_0\\mu}\\,EH\\right)\\cdot \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0\\varepsilon\\mu}} = EH \\quad (\\text{W/m}^2)$$<br>• Kết hợp chiều của $(\\vec{E}, \\vec{H}, \\vec{v})$ là tam diện thuận và $\\vec{P} \\uparrow\\uparrow \\vec{v}$, ta có biểu thức véctơ Poynting: $$\\vec{P} = \\vec{E} \\times \\vec{H}$$"
        ]
      }
    ]
  }
];
