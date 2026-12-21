// PHẦN 1/2: Bộ câu hỏi Lý thuyết VLDC2 2025.1 - CLB HTHT (Câu 1 đến Câu 12)
// Đầy đủ nội dung đề bài, dàn ý công thức chốt, hình vẽ SVG và lời giải tự luận chi tiết từng bước

const SVG_TH_RING_DISK = `
<svg viewBox="0 0 300 130" class="question-svg" style="max-width:300px" aria-label="Vành tròn và đĩa tròn tích điện đều">
  <ellipse cx="76" cy="65" rx="18" ry="46" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="76" y1="65" x2="255" y2="65" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="76" cy="19" r="3.5" fill="#dc2626"/>
  <text x="64" y="15" font-size="11" font-weight="700" fill="#dc2626">dq</text>
  <line x1="76" y1="65" x2="76" y2="19" stroke="currentColor" stroke-width="1.2"/>
  <text x="63" y="45" font-size="11" font-style="italic" fill="currentColor">R</text>
  <line x1="76" y1="19" x2="205" y2="65" stroke="#dc2626" stroke-width="1.3"/>
  <circle cx="205" cy="65" r="3.8" fill="currentColor"/>
  <text x="202" y="81" font-size="12" font-weight="700" fill="currentColor">M</text>
  <line x1="205" y1="65" x2="258" y2="65" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="262,65 253,61 253,69" fill="#dc2626"/>
  <text x="242" y="55" font-size="11" font-weight="700" fill="#dc2626">dE_y</text>
  <line x1="205" y1="65" x2="250" y2="81" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="245" y="95" font-size="11" fill="#dc2626">dE</text>
  <text x="140" y="78" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">h</text>
  <text x="174" y="61" font-size="11" fill="currentColor">φ</text>
</svg>`;

const SVG_TH_GAUSS = `
<svg viewBox="0 0 300 130" class="question-svg" style="max-width:300px" aria-label="Mặt cầu Gauss và mặt trụ Gauss">
  <!-- Left: Spherical Gauss -->
  <circle cx="72" cy="65" r="46" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="72" cy="65" r="24" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="72" cy="65" r="2.5" fill="currentColor"/>
  <line x1="72" y1="65" x2="96" y2="65" stroke="#dc2626" stroke-width="1.3"/>
  <text x="84" y="60" font-size="10" font-style="italic" fill="#dc2626">R</text>
  <line x1="72" y1="65" x2="105" y2="33" stroke="#2563eb" stroke-width="1.3"/>
  <text x="92" y="42" font-size="10" font-style="italic" fill="#2563eb">r</text>
  <text x="72" y="124" text-anchor="middle" font-size="11" fill="currentColor">Mặt cầu Gauss (S)</text>
  <!-- Right: Cylindrical Gauss across plane -->
  <polygon points="186,20 226,10 226,100 186,110" fill="#f59e0b" fill-opacity="0.2" stroke="#b45309" stroke-width="1.5"/>
  <rect x="160" y="46" width="92" height="32" rx="4" fill="#2563eb" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 2"/>
  <line x1="252" y1="62" x2="278" y2="62" stroke="#dc2626" stroke-width="2"/>
  <polygon points="282,62 274,58 274,66" fill="#dc2626"/>
  <line x1="160" y1="62" x2="134" y2="62" stroke="#dc2626" stroke-width="2"/>
  <polygon points="130,62 138,58 138,66" fill="#dc2626"/>
  <text x="272" y="53" font-size="11" font-weight="700" fill="#dc2626">D</text>
  <text x="136" y="53" font-size="11" font-weight="700" fill="#dc2626">D</text>
  <text x="208" y="124" text-anchor="middle" font-size="11" fill="currentColor">Mặt trụ Gauss qua (P)</text>
</svg>`;

const SVG_TH_DIELECTRIC = `
<svg viewBox="0 0 280 125" class="question-svg" style="max-width:280px" aria-label="Khối trụ xiên trong điện môi phân cực">
  <polygon points="64,95 184,95 220,32 100,32" fill="#3b82f6" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.8"/>
  <!-- Field E / Pe horizontal or along slant -->
  <line x1="184" y1="95" x2="220" y2="32" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="64" y1="95" x2="100" y2="32" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Normal vector n on right face -->
  <line x1="202" y1="63" x2="246" y2="88" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="250,90 241,89 245,82" fill="currentColor"/>
  <text x="246" y="79" font-size="12" font-weight="700" fill="currentColor">n⃗</text>
  <!-- Pe horizontal -->
  <line x1="202" y1="63" x2="256" y2="63" stroke="#dc2626" stroke-width="2"/>
  <polygon points="260,63 252,59 252,67" fill="#dc2626"/>
  <text x="252" y="53" font-size="12" font-weight="700" fill="#dc2626">P⃗ₑ</text>
  <text x="225" y="75" font-size="11" fill="currentColor">α</text>
  <text x="196" y="26" font-size="11" font-weight="700" fill="#dc2626">+σ'</text>
  <text x="68" y="26" font-size="11" font-weight="700" fill="#2563eb">−σ'</text>
  <text x="128" y="112" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">L</text>
</svg>`;

window.THEORY_PART1 = [
  // ==================== CHƯƠNG 1: ĐIỆN TRƯỜNG TĨNH (CÂU 1 – 6) ====================
  {
    id: 1,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Câu 1 — Định luật Coulomb, Điện trường, Véctơ E & Nguyên lý chồng chất",
    question: "Phát biểu định luật Coulomb. Định nghĩa điện trường. Nêu đặc điểm của véctơ cường độ điện trường. Phát biểu nguyên lý chồng chất điện trường.",
    keyPoints: [
      "Định luật Coulomb: $F = \\dfrac{|q_1 q_2|}{4\\pi\\varepsilon_0\\varepsilon r^2} = \\dfrac{k|q_1 q_2|}{\\varepsilon r^2}$ (cùng dấu đẩy, trái dấu hút; $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\ \\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$).",
      "Điện trường: môi trường vật chất bao quanh điện tích, tác dụng lực điện lên các điện tích khác đặt trong nó.",
      "Véctơ $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$: phương nối $Q$ và $M$, hướng ra xa nếu $Q > 0$, lại gần nếu $Q < 0$, độ lớn $E = \\dfrac{|Q|}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.",
      "Nguyên lý chồng chất: $\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\displaystyle\\sum_{i=1}^n \\vec{E}_i$."
    ],
    sections: [
      {
        heading: "1. Định luật Coulomb",
        steps: [
          "<strong>Phát biểu:</strong> Lực tương tác tĩnh điện giữa hai điện tích điểm đặt đứng yên có phương nằm trên đường thẳng nối hai điện tích, có chiều đẩy nhau nếu hai điện tích cùng dấu và hút nhau nếu hai điện tích trái dấu, có độ lớn tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.",
          "<strong>Biểu thức độ lớn:</strong> $$F = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0\\varepsilon r^2} = \\frac{k|q_1 q_2|}{\\varepsilon r^2}$$ trong đó $q_1, q_2$ là hai điện tích ($\\text{C}$); $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$; $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\ \\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$ là hằng số điện; $\\varepsilon$ là hằng số điện môi của môi trường (chân không $\\varepsilon = 1$)."
        ]
      },
      {
        heading: "2. Định nghĩa điện trường & Đặc điểm véctơ cường độ điện trường",
        steps: [
          "<strong>Định nghĩa điện trường:</strong> Là khoảng không gian (dạng vật chất đặc biệt) tồn tại xung quanh điện tích, có đặc trưng cơ bản là gây ra lực điện tác dụng lên mọi điện tích khác đặt trong nó.",
          "<strong>Đặc điểm véctơ cường độ điện trường $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$ do điện tích điểm $Q$ gây ra tại $M$:</strong><br>• <em>Điểm đặt:</em> tại điểm khảo sát $M$.<br>• <em>Phương:</em> nằm trên đường thẳng nối điện tích $Q$ đến điểm $M$.<br>• <em>Chiều:</em> hướng ra xa $Q$ nếu $Q > 0$, hướng lại gần $Q$ nếu $Q < 0$.<br>• <em>Độ lớn:</em> $E = \\dfrac{k|Q|}{\\varepsilon r^2} = \\dfrac{|Q|}{4\\pi\\varepsilon\\varepsilon_0 r^2}$ (đơn vị $\\text{V/m}$ hoặc $\\text{N/C}$)."
        ]
      },
      {
        heading: "3. Nguyên lý chồng chất điện trường",
        steps: [
          "Véctơ cường độ điện trường tổng hợp do một hệ điện tích điểm gây ra tại một điểm bằng tổng hình học (tổng véctơ) các véctơ cường độ điện trường do từng điện tích điểm riêng rẽ của hệ gây ra tại điểm đó: $$\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\sum_{i=1}^{n} \\vec{E}_i$$"
        ]
      }
    ]
  },

  {
    id: 2,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "Trọng tâm chứng minh",
    title: "Câu 2 — Xác định E của hệ gián đoạn, liên tục (Lưỡng cực, Dây dài, Vành tròn, Đĩa tròn)",
    question: "Nêu cách xác định véctơ cường độ điện trường của điện tích điểm, hệ điện tích điểm phân bố gián đoạn và hệ điện tích phân bố liên tục. Áp dụng cho lưỡng cực điện, dây dẫn thẳng dài (vô hạn), vành tròn, đĩa tròn tích điện đều.",
    diagram: SVG_TH_RING_DISK,
    keyPoints: [
      "Điện tích điểm: $\\vec{E} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\dfrac{\\vec{r}}{r}$; Gián đoạn: $\\vec{E} = \\sum \\vec{E}_i$; Liên tục: $\\vec{E} = \\displaystyle\\int_{\\text{vật}} d\\vec{E}$.",
      "Lưỡng cực điện ($\\vec{p}_e = q\\vec{l}$) trên trung trực: $E = \\dfrac{p_e}{4\\pi\\varepsilon\\varepsilon_0 r^3}$ ($\\vec{E} \\uparrow\\downarrow \\vec{p}_e$).",
      "Dây thẳng dài vô hạn: $E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon\\varepsilon_0 r}$ (đổi biến $x = r\\tan\\alpha$, tích phân từ $-\\pi/2 \\to \\pi/2$).",
      "Vành tròn bán kính $R$ trên trục: $E = \\dfrac{|q|h}{4\\pi\\varepsilon\\varepsilon_0(R^2 + h^2)^{3/2}}$.",
      "Đĩa tròn bán kính $R$: $E = \\dfrac{|\\sigma|}{2\\varepsilon\\varepsilon_0}\\left(1 - \\dfrac{h}{\\sqrt{R^2 + h^2}}\\right) \\xrightarrow{R\\to\\infty} \\dfrac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$."
    ],
    sections: [
      {
        heading: "1. Công thức tổng quát (Điểm • Gián đoạn • Liên tục)",
        steps: [
          "<strong>Điện tích điểm $q$:</strong> $\\vec{E} = \\dfrac{\\vec{F}}{q_0} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\cdot\\dfrac{\\vec{r}}{r}$ (với $\\vec{r}$ hướng từ $q$ đến điểm xét $M$).",
          "<strong>Hệ điện tích điểm phân bố gián đoạn:</strong> $\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\displaystyle\\sum_{i=1}^n \\dfrac{q_i}{4\\pi\\varepsilon\\varepsilon_0 r_i^3}\\vec{r}_i$.",
          "<strong>Vật mang điện phân bố liên tục:</strong> Chia vật thành các phần tử vô cùng nhỏ mang điện tích $dq$ (dài $dq = \\lambda\\,dl$, mặt $dq = \\sigma\\,dS$, khối $dq = \\rho\\,dV$), tính $d\\vec{E}$ rồi lấy tích phân trên toàn bộ vật: $$\\vec{E} = \\int_{\\text{toàn vật}} d\\vec{E} = \\int_{\\text{toàn vật}} \\frac{dq}{4\\pi\\varepsilon\\varepsilon_0 r^2}\\frac{\\vec{r}}{r}$$"
        ]
      },
      {
        heading: "2. Áp dụng cho Lưỡng cực điện & Dây dẫn thẳng dài vô hạn",
        steps: [
          "<strong>Lưỡng cực điện:</strong> Hệ hai điện tích $+q, -q$ cách nhau $l$ rất nhỏ so với khoảng cách khảo sát. Mômen lưỡng cực điện $\\vec{p}_e = q\\vec{l}$ (hướng từ $-q$ sang $+q$). Tại điểm $M$ trên mặt phẳng trung trực ($r_1 \\gg l$): $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$ ngược chiều $\\vec{p}_e$, độ lớn: $$E = 2E_1\\cos\\alpha = E_1\\frac{l}{r_1} = \\frac{ql}{4\\pi\\varepsilon\\varepsilon_0 r_1^3} = \\frac{p_e}{4\\pi\\varepsilon\\varepsilon_0 r_1^3}$$",
          "<strong>Dây thẳng dài vô hạn (mật độ dài $\\lambda$, cách điểm xét khoảng $r$):</strong><br>Chia dây thành các phần tử $dx$ mang điện $dq = \\lambda\\,dx$. Thành phần $dE_x$ song song dây triệt tiêu từng đôi đối xứng; thành phần vuông góc $dE_y = dE\\cos\\alpha = \\dfrac{\\lambda\\,dx\\cos\\alpha}{4\\pi\\varepsilon\\varepsilon_0 R^2}$.<br>Đặt $x = r\\tan\\alpha \\implies dx = \\dfrac{r\\,d\\alpha}{\\cos^2\\alpha}$ và $R = \\dfrac{r}{\\cos\\alpha}$, lấy tích phân từ $-\\pi/2$ đến $+\\pi/2$: $$E = \\int_{-\\pi/2}^{\\pi/2} \\frac{\\lambda\\cos\\alpha\\,d\\alpha}{4\\pi\\varepsilon\\varepsilon_0 r} = \\frac{|\\lambda|}{2\\pi\\varepsilon\\varepsilon_0 r}$$"
        ]
      },
      {
        heading: "3. Áp dụng cho Vành tròn & Đĩa tròn tích điện đều",
        steps: [
          "<strong>Vành tròn bán kính $R$, điện tích $q$ (điểm $M$ trên trục cách tâm đoạn $h$):</strong><br>Chia vành thành các phần tử $dq$. Thành phần vuông góc trục đối xứng từng đôi triệt tiêu, chỉ còn thành phần dọc trục $dE_y = dE\\cos\\varphi$ với $\\cos\\varphi = \\dfrac{h}{\\sqrt{R^2 + h^2}}$: $$E = \\int_{\\text{vành}} \\frac{dq\\cdot h}{4\\pi\\varepsilon\\varepsilon_0(R^2 + h^2)^{3/2}} = \\frac{|q|h}{4\\pi\\varepsilon\\varepsilon_0(R^2 + h^2)^{3/2}}$$",
          "<strong>Đĩa tròn bán kính $R$, mật độ mặt $\\sigma$ (trên trục cách tâm $h$):</strong><br>Chia đĩa thành các hình vành khăn đồng tâm bán kính $r$, bề rộng $dr$, diện tích $dS = 2\\pi r\\,dr$, điện tích $dq = \\sigma\\cdot 2\\pi r\\,dr$. Áp dụng công thức vành tròn rồi tích phân từ $0 \\to R$: $$E = \\int_0^R \\frac{\\sigma h\\cdot 2\\pi r\\,dr}{4\\pi\\varepsilon\\varepsilon_0(r^2 + h^2)^{3/2}} = \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0}\\left(1 - \\frac{1}{\\sqrt{1 + R^2/h^2}}\\right)$$<br><em>Hệ quả:</em> Cho $R \\to \\infty$ thu được mặt phẳng vô hạn tích điện đều: $E = \\dfrac{|\\sigma|}{2\\varepsilon\\varepsilon_0}$."
        ]
      }
    ]
  },

  {
    id: 3,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "Trọng tâm chứng minh",
    title: "Câu 3 — Định lý Ostrogradski–Gauss & 4 bài toán áp dụng kinh điển",
    question: "Phát biểu và chứng minh định lý Ostrogradski-Gauss (Định luật Gauss). Áp dụng cho trường hợp mặt cầu mang điện đều, mặt phẳng vô hạn mang điện đều, hai mặt phẳng mang điện tích đối nhau, mặt trụ thẳng dài vô hạn mang điện đều.",
    diagram: SVG_TH_GAUSS,
    keyPoints: [
      "Định lý O–G: $\\Phi_e = \\displaystyle\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_i$ (thông lượng điện cảm qua mặt kín bằng tổng đại số các điện tích tự do bên trong).",
      "Mặt cầu bán kính $R$, điện tích $q$: trong ($r < R$) có $E = 0$; ngoài ($r > R$) có $E = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.",
      "Một mặt phẳng vô hạn $\\sigma$: chọn mặt trụ Gauss xuyên vuông góc $\\implies 2DS = \\sigma S \\implies E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$.",
      "Hai mặt phẳng song song $\\pm\\sigma$: ở giữa hai mặt $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$ (cùng chiều cộng lại); ở bên ngoài $E = 0$.",
      "Mặt trụ dài vô hạn mật độ dài $\\lambda$: mặt trụ Gauss bán kính $r$, dài $l$ $\\implies D\\cdot 2\\pi rl = \\lambda l \\implies E = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$."
    ],
    sections: [
      {
        heading: "1. Phát biểu & Chứng minh định lý Ostrogradski–Gauss",
        steps: [
          "<strong>Phát biểu:</strong> Thông lượng của véctơ cảm ứng điện $\\vec{D}$ gửi qua một mặt kín $(S)$ bất kỳ (theo pháp tuyến hướng ra ngoài) có giá trị bằng tổng đại số các điện tích tự do chứa bên trong mặt kín ấy: $$\\Phi_e = \\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_i$$",
          "<strong>Chứng minh:</strong> Thông lượng qua diện tích vi phân $dS$ là $d\\Phi_e = \\vec{D}\\cdot d\\vec{S} = D\\,dS\\cos\\alpha = D_n\\,dS$.<br>• Với 1 điện tích điểm $q$ nằm trong mặt kín $(S)$: xét góc khối $d\\Omega = \\dfrac{dS\\cos\\alpha}{r^2}$, ta có $d\\Phi_e = \\dfrac{q}{4\\pi r^2}dS\\cos\\alpha = \\dfrac{q}{4\\pi}d\\Omega$. Tích phân trên toàn mặt kín bao quanh $q$ ($\\Omega = 4\\pi$, cụ thể với mặt cầu tâm $O$ bán kính $r$: $\\Phi_e = \\dfrac{q}{4\\pi r^2}\\cdot 4\\pi r^2 = q$). Nếu $q$ nằm ngoài $(S)$ thì đường sức đi vào lại đi ra nên $\\Phi_e = 0$.<br>• Với hệ nhiều điện tích: do $\\vec{D} = \\sum \\vec{D}_i$ nên $\\oiint_{(S)}\\vec{D}\\cdot d\\vec{S} = \\sum_i q_i$ (chỉ tính các điện tích nằm trong $S$)."
        ]
      },
      {
        heading: "2. Áp dụng cho Mặt cầu & Mặt phẳng vô hạn mang điện đều",
        steps: [
          "<strong>Mặt cầu tâm $O$ bán kính $R$ tích điện đều $q$:</strong> Chọn mặt Gauss là mặt cầu đồng tâm bán kính $r$ đi qua điểm xét $M$:<br>• Khi $r > R$ (ngoài mặt cầu): $\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = D\\cdot 4\\pi r^2 = q \\implies D = \\dfrac{q}{4\\pi r^2} \\implies E = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.<br>• Khi $r < R$ (trong mặt cầu rỗng): không có điện tích bên trong mặt Gauss ($\\sum q_i = 0$) $\\implies D = 0 \\implies E = 0$.",
          "<strong>Mặt phẳng rộng vô hạn tích điện đều mật độ $\\sigma$:</strong> Chọn mặt Gauss là hình trụ thẳng có đường sinh vuông góc mặt phẳng, hai đáy diện tích $\\Delta S$ cách đều mặt phẳng:<br>$\\Phi_e = \\iint_{\\text{2 đáy}} \\vec{D}\\cdot d\\vec{S} + \\iint_{\\text{mặt bên}} \\vec{D}\\cdot d\\vec{S} = 2D\\,\\Delta S + 0 = \\sigma\\,\\Delta S \\implies D = \\dfrac{\\sigma}{2} \\implies E = \\dfrac{\\sigma}{2\\varepsilon\\varepsilon_0}$."
        ]
      },
      {
        heading: "3. Áp dụng cho Hai mặt phẳng tích điện đối nhau & Mặt trụ dài vô hạn",
        steps: [
          "<strong>Hai mặt phẳng song song vô hạn mang điện $+\\sigma$ và $-\\sigma$:</strong><br>• Ở khoảng giữa hai mặt phẳng: $\\vec{D}_1 \\uparrow\\uparrow \\vec{D}_2$ nên $D = 2D_1 = \\sigma \\implies E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$ (điện trường đều hướng từ bản $+$ sang bản $-$).<br>• Ở bên ngoài hai mặt phẳng: $\\vec{D}_1 \\uparrow\\downarrow \\vec{D}_2$ cùng độ lớn nên triệt tiêu $\\implies E = 0$.",
          "<strong>Mặt trụ thẳng dài vô hạn tích điện đều (mật độ dài $\\lambda$, bán kính $R$):</strong> Chọn mặt trụ Gauss đồng trục bán kính $r > R$, chiều dài $l$. Thông lượng qua hai đáy bằng $0$, chỉ qua mặt bên:<br>$D\\cdot 2\\pi r l = Q = \\lambda l \\implies D = \\dfrac{\\lambda}{2\\pi r} \\implies E = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0 r}$ (bên trong mặt trụ rỗng $r < R$ có $E = 0$)."
        ]
      }
    ]
  },

  {
    id: 4,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "TL Cuối kỳ 20241 (11201)",
    title: "Câu 4 — Tính công của lực tĩnh điện & Chứng tỏ trường tĩnh điện là trường thế",
    question: "Tính công của lực tĩnh điện. Từ đó chứng tỏ trường tĩnh điện là một trường thế.",
    keyPoints: [
      "Công vi phân: $dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r^2}ds\\cos\\alpha = \\dfrac{q q_0\\,dr}{4\\pi\\varepsilon\\varepsilon_0 r^2}$.",
      "Công trên đường cong $MN$: $A_{MN} = \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r_M} - \\dfrac{q q_0}{4\\pi\\varepsilon\\varepsilon_0 r_N}$.",
      "Không phụ thuộc hình dạng đường đi, chỉ phụ thuộc điểm đầu $M$ và điểm cuối $N$ $\\implies$ trường thế.",
      "Lưu số dọc theo đường cong kín bất kỳ luôn bằng không: $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$."
    ],
    sections: [
      {
        heading: "1. Tính công của lực tĩnh điện",
        steps: [
          "Xét điện tích thử $q_0$ dịch chuyển từ điểm $M$ đến điểm $N$ theo đường cong bất kỳ trong điện trường của điện tích điểm $q$ đặt đứng yên tại gốc $O$.",
          "Công nguyên tố trên đoạn dịch chuyển vô cùng nhỏ $d\\vec{s}$ (gọi $\\alpha$ là góc giữa $\\vec{r}$ và $d\\vec{s}$, hình chiếu $ds\\cos\\alpha = dr$): $$dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\frac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r^2}ds\\cos\\alpha = \\frac{q_0 q\\,dr}{4\\pi\\varepsilon\\varepsilon_0 r^2}$$",
          "Lấy tích phân từ $M$ ($r_M$) đến $N$ ($r_N$): $$A_{MN} = \\int_{r_M}^{r_N} \\frac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0}\\frac{dr}{r^2} = \\frac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r_M} - \\frac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r_N}$$",
          "Với hệ điện tích bất kỳ, theo nguyên lý chồng chất $\\vec{E} = \\sum \\vec{E}_i$: $$A_{MN} = \\sum_i \\left(\\frac{q_0 q_i}{4\\pi\\varepsilon\\varepsilon_0 r_{iM}} - \\frac{q_0 q_i}{4\\pi\\varepsilon\\varepsilon_0 r_{iN}}\\right)$$"
        ]
      },
      {
        heading: "2. Chứng tỏ trường tĩnh điện là trường thế",
        steps: [
          "Từ biểu thức trên, công của lực tĩnh điện <strong>không phụ thuộc vào hình dạng đường đi</strong> mà chỉ phụ thuộc vào vị trí điểm đầu $M$ và điểm cuối $N$. Vậy trường tĩnh điện là một <strong>trường thế</strong> (lực tĩnh điện là lực thế).",
          "Nếu dịch chuyển $q_0$ theo một đường cong kín $(C)$ bất kỳ ($M \\equiv N \\implies r_M = r_N$) thì công bằng không: $$A = \\oint_{(C)} \\vec{F}\\cdot d\\vec{s} = q_0 \\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0 \\implies \\oint_{(C)} \\vec{E}\\cdot d\\vec{s} = 0$$ (Lưu số của véctơ cường độ điện trường tĩnh dọc theo mọi đường cong kín luôn bằng $0$)."
        ]
      }
    ]
  },

  {
    id: 5,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: true,
    examTag: "TL Cuối kỳ 20241 & TN 20232",
    title: "Câu 5 — Thế năng trong điện trường, Điện thế, Hiệu điện thế & Mặt đẳng thế",
    question: "Dẫn ra công thức tính thế năng của điện tích trong điện trường. Nêu định nghĩa, ý nghĩa của điện thế và hiệu điện thế. Nêu định nghĩa và các tính chất của mặt đẳng thế.",
    keyPoints: [
      "Thế năng: $A_{MN} = W_M - W_N \\implies W(r) = \\dfrac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r}$ (chọn $W_\\infty = 0$); tổng quát $W_M = \\displaystyle\\int_M^\\infty q_0\\vec{E}\\cdot d\\vec{s}$.",
      "Điện thế $V = \\dfrac{W}{q_0} = \\displaystyle\\int_M^\\infty \\vec{E}\\cdot d\\vec{s}$ (công dịch chuyển $+1\\text{ C}$ từ $M$ ra $\\infty$); Hiệu điện thế $U_{MN} = V_M - V_N = \\dfrac{A_{MN}}{q_0}$.",
      "Mặt đẳng thế ($V = \\text{const}$): (1) Các mặt đẳng thế không cắt nhau; (2) Công dịch chuyển trên mặt đẳng thế bằng $0$; (3) $\\vec{E}$ luôn vuông góc với mặt đẳng thế tại mọi điểm."
    ],
    sections: [
      {
        heading: "1. Công thức tính thế năng của điện tích trong điện trường",
        steps: [
          "Vì trường tĩnh điện là trường thế nên công của lực tĩnh điện bằng độ giảm thế năng: $A_{MN} = \\displaystyle\\int_M^N q_0\\vec{E}\\cdot d\\vec{s} = W_M - W_N$.",
          "Trong điện trường của điện tích điểm $q$: $A_{MN} = \\dfrac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r_M} - \\dfrac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r_N} \\implies W(r) = \\dfrac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r} + C$. Chọn gốc thế năng ở xa vô cùng ($W_\\infty = 0 \\implies C = 0$): $$W = \\frac{q_0 q}{4\\pi\\varepsilon\\varepsilon_0 r}$$",
          "Trong điện trường của hệ điện tích điểm: $W = \\displaystyle\\sum_i \\dfrac{q_0 q_i}{4\\pi\\varepsilon\\varepsilon_0 r_i}$; trong điện trường bất kỳ: $W_M = \\displaystyle\\int_M^\\infty q_0\\vec{E}\\cdot d\\vec{s}$."
        ]
      },
      {
        heading: "2. Định nghĩa & Ý nghĩa của Điện thế và Hiệu điện thế",
        steps: [
          "<strong>Định nghĩa điện thế:</strong> Tỉ số $V = \\dfrac{W}{q_0}$ không phụ thuộc vào điện tích thử $q_0$, đặc trưng cho điện trường về mặt năng lượng tại điểm đang xét: $V_M = \\dfrac{W_M}{q_0} = \\displaystyle\\int_M^\\infty \\vec{E}\\cdot d\\vec{s}$ (đơn vị Vôn, $\\text{V} = \\text{J/C}$).",
          "<strong>Ý nghĩa:</strong><br>• <em>Điện thế $V_M$:</em> về trị số bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương ($+1\\text{ C}$) từ điểm $M$ ra xa vô cùng.<br>• <em>Hiệu điện thế $U_{MN} = V_M - V_N = \\dfrac{A_{MN}}{q_0}$:</em> về trị số bằng công của lực tĩnh điện khi dịch chuyển một đơn vị điện tích dương từ $M$ tới $N$."
        ]
      },
      {
        heading: "3. Định nghĩa & Ba tính chất của Mặt đẳng thế",
        steps: [
          "<strong>Định nghĩa:</strong> Mặt đẳng thế là quỹ tích những điểm trong điện trường có cùng một điện thế ($V = \\text{const}$).",
          "<strong>Các tính chất:</strong><br>1) <em>Các mặt đẳng thế không cắt nhau</em> (vì tại mỗi điểm trong điện trường chỉ có một giá trị điện thế xác định duy nhất).<br>2) <em>Công của lực tĩnh điện khi dịch chuyển điện tích $q_0$ trên cùng một mặt đẳng thế luôn bằng không:</em> $A_{MN} = q_0(V_M - V_N) = 0$.<br>3) <em>Véctơ cường độ điện trường $\\vec{E}$ tại mọi điểm trên mặt đẳng thế luôn vuông góc với mặt đẳng thế tại điểm đó</em> (vì $dA = q_0\\vec{E}\\cdot d\\vec{s} = 0$ với mọi dịch chuyển tiếp tuyến $d\\vec{s}$ trên mặt đẳng thế $\\implies \\vec{E} \\perp d\\vec{s}$)."
        ]
      }
    ]
  },

  {
    id: 6,
    chapter: 1,
    chapterLabel: "Chương 1 • Điện trường tĩnh",
    hot: false,
    title: "Câu 6 — Liên hệ giữa E và V (Áp dụng cho 2 mặt phẳng song song, mặt cầu, mặt trụ)",
    question: "Trình bày về mối liên hệ giữa cường độ điện trường và điện thế. Áp dụng cho hai mặt phẳng song song vô hạn mang điện đều, trái dấu; mặt cầu mang điện đều; mặt trụ thẳng dài vô hạn mang điện đều.",
    keyPoints: [
      "Hệ thức vi phân: $dV = -\\vec{E}\\cdot d\\vec{s} \\implies E_s = -\\dfrac{\\partial V}{\\partial s}$ hay $\\vec{E} = -\\mathrm{grad}\\,V$ ($\\vec{E}$ luôn hướng theo chiều điện thế giảm).",
      "Hai mặt phẳng song song vô hạn $\\pm\\sigma$ cách nhau $d$: $V_1 - V_2 = E d = \\dfrac{\\sigma d}{\\varepsilon\\varepsilon_0}$.",
      "Mặt cầu mang điện đều $q$ (bán kính $R$): $V_1 - V_2 = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$, điện thế mặt cầu $V = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R}$.",
      "Mặt trụ dài vô hạn mật độ dài $\\lambda$: $V_1 - V_2 = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1}$."
    ],
    sections: [
      {
        heading: "1. Mối liên hệ giữa cường độ điện trường và điện thế",
        steps: [
          "Xét dịch chuyển vô cùng nhỏ $d\\vec{s}$ giữa hai mặt đẳng thế sát nhau có điện thế $V$ và $V + dV$: công của lực tĩnh điện là $dA = q_0\\vec{E}\\cdot d\\vec{s}$, mặt khác $dA = q_0[V - (V + dV)] = -q_0\\,dV$.",
          "Từ đó suy ra: $$dV = -\\vec{E}\\cdot d\\vec{s} = -E\\,ds\\cos\\alpha = -E_s\\,ds \\implies E_s = -\\frac{dV}{ds}$$ (Tổng quát trong không gian: $\\vec{E} = -\\mathrm{grad}\\,V = -\\vec{\\nabla}V$).",
          "<strong>Hai kết luận quan trọng:</strong><br>• <em>Kết luận 1:</em> Véctơ cường độ điện trường $\\vec{E}$ luôn hướng theo chiều điện thế giảm.<br>• <em>Kết luận 2:</em> Hình chiếu của $\\vec{E}$ lên một phương bất kỳ về trị số bằng độ giảm điện thế trên một đơn vị chiều dài dọc theo phương đó."
        ]
      },
      {
        heading: "2. Ba bài toán áp dụng (Phẳng • Cầu • Trụ)",
        steps: [
          "<strong>Hai mặt phẳng song song vô hạn tích điện $+\\sigma, -\\sigma$ cách nhau $d$:</strong><br>Giữa hai bản $E = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0} = \\text{const}$ nên $V_1 - V_2 = \\displaystyle\\int_0^d E\\,ds = E d = \\dfrac{\\sigma d}{\\varepsilon\\varepsilon_0}$.",
          "<strong>Mặt cầu bán kính $R$ mang điện đều $q$ (xét $R_2 > R_1 \\ge R$):</strong><br>Ta có $-dV = E_r\\,dr = \\dfrac{q\\,dr}{4\\pi\\varepsilon\\varepsilon_0 r^2} \\implies V_1 - V_2 = \\displaystyle\\int_{R_1}^{R_2} \\dfrac{q\\,dr}{4\\pi\\varepsilon\\varepsilon_0 r^2} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$.<br>Cho $R_1 = R$ và $R_2 \\to \\infty$ ($V_2 = 0$), điện thế mặt cầu là $V = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 R}$.",
          "<strong>Mặt trụ thẳng dài vô hạn tích điện đều ($\\lambda = \\dfrac{Q}{l} = 2\\pi R\\sigma$, xét $R_2 > R_1 \\ge R$):</strong><br>Ta có $-dV = \\dfrac{\\lambda\\,dr}{2\\pi\\varepsilon\\varepsilon_0 r} \\implies V_1 - V_2 = \\displaystyle\\int_{R_1}^{R_2} \\dfrac{\\lambda\\,dr}{2\\pi\\varepsilon\\varepsilon_0 r} = \\dfrac{\\lambda}{2\\pi\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1} = \\dfrac{Q}{2\\pi\\varepsilon\\varepsilon_0 l}\\ln\\dfrac{R_2}{R_1} = \\dfrac{\\sigma R}{\\varepsilon\\varepsilon_0}\\ln\\dfrac{R_2}{R_1}$."
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 2: VẬT DẪN (CÂU 7 – 9) ====================
  {
    id: 7,
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn",
    hot: true,
    examTag: "TN Cuối kỳ 20232 & 20241",
    title: "Câu 7 — Điều kiện cân bằng tĩnh điện, Tính chất vật dẫn & Điện dung vật dẫn cô lập",
    question: "Nêu điều kiện cân bằng tĩnh điện và tính chất của vật dẫn tích điện. Nêu định nghĩa và công thức tính điện dung của vật dẫn cô lập.",
    keyPoints: [
      "Điều kiện cân bằng tĩnh điện: (1) Trong lòng vật dẫn $\\vec{E}_{\\text{tr}} = \\vec{0}$; (2) Trên bề mặt $\\vec{E}_t = \\vec{0} \\implies \\vec{E} = \\vec{E}_n \\perp$ bề mặt.",
      "Ba tính chất: (1) Vật dẫn là vật đẳng thế ($V = \\text{const}$); (2) Điện tích chỉ phân bố ở mặt ngoài, bên trong $\\sum q = 0$ (màn chắn tĩnh điện); (3) Phân bố mặt phụ thuộc hình dạng — tập trung ở mũi nhọn (gió điện, cột thu lôi).",
      "Điện dung vật dẫn cô lập: $C = \\dfrac{Q}{V}$ (đơn vị Farad, $\\text{F} = \\text{C/V}$); với quả cầu bán kính $R$: $C = 4\\pi\\varepsilon_0\\varepsilon R$."
    ],
    sections: [
      {
        heading: "1. Điều kiện cân bằng tĩnh điện của vật dẫn",
        steps: [
          "1) Véctơ cường độ điện trường tại mọi điểm <strong>bên trong</strong> vật dẫn phải bằng không: $\\vec{E}_{\\text{tr}} = \\vec{0}$.",
          "2) Thành phần tiếp tuyến của véctơ cường độ điện trường tại mọi điểm <strong>trên bề mặt</strong> vật dẫn phải bằng không: $\\vec{E}_t = \\vec{0}$, hay $\\vec{E} = \\vec{E}_n$ vuông góc với bề mặt vật dẫn.<br><em>(Nếu vi phạm một trong hai điều kiện trên, các electron tự do sẽ dịch chuyển có hướng, trái với giả thiết cân bằng).</em>"
        ]
      },
      {
        heading: "2. Ba tính chất của vật dẫn cân bằng tĩnh điện",
        steps: [
          "<strong>Tính chất 1 — Vật dẫn là một khối đẳng thế:</strong> Vì $\\vec{E}_{\\text{tr}} = \\vec{0}$ và $E_t = 0$ trên bề mặt nên $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{s} = 0$ với mọi cặp điểm $M, N$ thuộc vật dẫn $\\implies V = \\text{const}$ ở mọi điểm trong và trên mặt vật dẫn.",
          "<strong>Tính chất 2 — Điện tích chỉ phân bố trên bề mặt ngoài (bên trong $\\rho = 0$):</strong> Lấy mặt kín $(S)$ bất kỳ nằm hoàn toàn trong thịt vật dẫn, do $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E} = \\vec{0}$ trên $(S)$ nên theo định lý O–G: $\\sum q_i = \\oiint_{(S)}\\vec{D}\\cdot d\\vec{S} = 0$. Với vật dẫn rỗng, điện trường trong phần rỗng cũng bằng $0$ $\\implies$ dùng làm <strong>màn chắn tĩnh điện</strong> và máy phát tĩnh điện Van de Graaff.",
          "<strong>Tính chất 3 — Phân bố điện tích phụ thuộc hình dạng bề mặt:</strong> Điện tích tập trung mật độ rất lớn ở những chỗ lồi nhọn (bán kính cong nhỏ) và rất ít ở chỗ lõm $\\implies$ <strong>hiệu ứng mũi nhọn / gió điện</strong> (ứng dụng làm cột thu lôi, xả tĩnh điện cánh máy bay)."
        ]
      },
      {
        heading: "3. Điện dung của vật dẫn cô lập",
        steps: [
          "<strong>Vật dẫn cô lập:</strong> Là vật dẫn đặt đủ xa các vật khác để chúng không ảnh hưởng tới sự phân bố điện tích trên nó.",
          "<strong>Định nghĩa điện dung:</strong> Là đại lượng đặc trưng cho khả năng tích điện của vật dẫn ở một điện thế nhất định, về trị số bằng điện tích cần truyền cho vật dẫn cô lập để điện thế của nó tăng thêm $1$ đơn vị: $C = \\dfrac{Q}{V}$ (đơn vị Farad: $1\\ \\text{F} = 1\\ \\text{C/V}$).",
          "<strong>Quả cầu kim loại cô lập bán kính $R$ trong môi trường $\\varepsilon$:</strong> $V = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon R} \\implies C = 4\\pi\\varepsilon_0\\varepsilon R$ (chỉ phụ thuộc kích thước hình học và môi trường; quả cầu có $C = 1\\ \\text{F}$ trong chân không phải có $R \\approx 9\\cdot 10^9\\ \\text{m} \\approx 1500 R_{\\text{Trái Đất}}$!)."
        ]
      }
    ]
  },

  {
    id: 8,
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn",
    hot: true,
    examTag: "TN Cuối kỳ 20232 & 20241",
    title: "Câu 8 — Hiện tượng điện hưởng, Định nghĩa tụ điện & Công thức tụ phẳng, cầu, trụ",
    question: "Định nghĩa hiện tượng điện hưởng. Thế nào là điện hưởng một phần, điện hưởng toàn phần? Định nghĩa tụ điện. Tính điện dung của tụ phẳng, tụ trụ, và tụ cầu.",
    keyPoints: [
      "Điện hưởng: đặt vật dẫn trung hòa vào điện trường ngoài $\\vec{E}_0$, electron tự do chạy ngược chiều $\\vec{E}_0$ làm hai đầu xuất hiện điện tích cảm ứng trái dấu $\\pm q'$.",
      "Điện hưởng một phần: $|q'| < |q|$; Điện hưởng toàn phần (vật $B$ bao bọc kín vật $A$): $|q'| = |q|$.",
      "Tụ điện: hệ hai vật dẫn ở trạng thái điện hưởng toàn phần, $q = C(V_1 - V_2) = CU$.",
      "Ba công thức điện dung: $C_{\\text{phẳng}} = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$; $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$; $C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$."
    ],
    sections: [
      {
        heading: "1. Hiện tượng điện hưởng (Một phần & Toàn phần)",
        steps: [
          "<strong>Định nghĩa & Giải thích:</strong> Khi đặt một vật dẫn trung hòa điện trong điện trường ngoài $\\vec{E}_0$, dưới tác dụng của lực điện các electron tự do dịch chuyển ngược hướng $\\vec{E}_0$ cho tới khi trường phụ $\\vec{E}'$ triệt tiêu $\\vec{E}_0$ trong lòng vật dẫn. Kết quả trên hai phía bề mặt vật dẫn xuất hiện các điện tích trái dấu gọi là <em>điện tích cảm ứng</em>. Hiện tượng này gọi là <strong>hiện tượng điện hưởng</strong>.",
          "<strong>Điện hưởng một phần:</strong> Chỉ một phần số đường cảm ứng điện xuất phát từ vật mang điện $A$ tới kết thúc trên vật dẫn bị điện hưởng $\\implies$ độ lớn điện tích cảm ứng nhỏ hơn độ lớn điện tích vật mang điện: $|q'| < |q|$.",
          "<strong>Điện hưởng toàn phần:</strong> Khi vật dẫn $B$ rỗng bao bọc hoàn toàn vật mang điện $A$, toàn bộ đường cảm ứng điện từ $A$ đều tận cùng ở mặt trong của $B$. Theo định lý các phần tử tương ứng (hoặc định lý O–G chọn mặt kín trong thành vật dẫn $B$): $|q'| = |q|$."
        ]
      },
      {
        heading: "2. Định nghĩa tụ điện & Điện dung của 3 loại tụ",
        steps: [
          "<strong>Định nghĩa tụ điện:</strong> Là hệ hai vật dẫn $A$ và $B$ đặt gần nhau (cách điện với nhau) sao cho vật này bao bọc hoàn toàn vật kia để chúng ở trạng thái <strong>điện hưởng toàn phần</strong>. Hai bản mang điện trái dấu bằng nhau về độ lớn ($q_1 = -q_2 = q$) và $q = C(V_1 - V_2) = CU$.",
          "<strong>1) Tụ điện phẳng</strong> (diện tích đối diện $S$, khoảng cách $d$):<br>$U = V_1 - V_2 = E d = \\dfrac{\\sigma d}{\\varepsilon_0\\varepsilon} = \\dfrac{Q d}{\\varepsilon_0\\varepsilon S} \\implies C = \\dfrac{Q}{U} = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$.",
          "<strong>2) Tụ điện cầu</strong> (hai mặt cầu đồng tâm bán kính $R_1 < R_2$):<br>$U = V_1 - V_2 = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0\\varepsilon R_1 R_2} \\implies C = \\dfrac{Q}{U} = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$.",
          "<strong>3) Tụ điện trụ</strong> (hai mặt trụ đồng trục dài $l$, bán kính $R_1 < R_2$):<br>$U = V_1 - V_2 = \\dfrac{Q}{2\\pi\\varepsilon_0\\varepsilon l}\\ln\\dfrac{R_2}{R_1} \\implies C = \\dfrac{Q}{U} = \\dfrac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$."
        ]
      }
    ]
  },

  {
    id: 9,
    chapter: 2,
    chapterLabel: "Chương 2 • Vật dẫn",
    hot: true,
    examTag: "GK 2025.1 & CK 20241",
    title: "Câu 9 — Chứng minh công thức năng lượng hệ điện tích, vật dẫn, tụ điện & điện trường",
    question: "Chứng minh công thức tính năng lượng tương tác điện của hệ điện tích điểm, vật dẫn cô lập tích điện, năng lượng tụ điện phẳng và năng lượng điện trường.",
    keyPoints: [
      "Hệ $n$ điện tích điểm: $W = \\dfrac{1}{2}\\displaystyle\\sum_{i=1}^n q_i V_i$ ($V_i$ là điện thế do các điện tích còn lại gây ra tại $q_i$).",
      "Vật dẫn cô lập: $W = \\dfrac{1}{2}qV = \\dfrac{1}{2}CV^2 = \\dfrac{q^2}{2C}$.",
      "Tụ điện: $W = \\dfrac{1}{2}(q_1 V_1 + q_2 V_2) = \\dfrac{1}{2}q(V_1 - V_2) = \\dfrac{1}{2}qU = \\dfrac{1}{2}CU^2 = \\dfrac{q^2}{2C}$.",
      "Mật độ năng lượng điện trường: $w_e = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon} = \\dfrac{1}{2}ED$; toàn không gian $W = \\displaystyle\\int_V \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2\\,dV$."
    ],
    sections: [
      {
        heading: "1. Năng lượng tương tác của hệ điện tích điểm",
        steps: [
          "<strong>Hệ 2 điện tích điểm $q_1, q_2$ cách nhau $r_{12}$:</strong><br>$W_{12} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}} = \\dfrac{1}{2}q_1\\left(\\dfrac{q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}}\\right) + \\dfrac{1}{2}q_2\\left(\\dfrac{q_1}{4\\pi\\varepsilon_0\\varepsilon r_{12}}\\right) = \\dfrac{1}{2}(q_1 V_1 + q_2 V_2)$, với $V_1$ là điện thế do $q_2$ gây ra tại vị trí $q_1$ và ngược lại.",
          "<strong>Hệ 3 và $n$ điện tích điểm:</strong> Cộng tương tác từng đôi $W = W_{12} + W_{23} + W_{31}$, tách đôi mỗi số hạng thu được công thức tổng quát cho $n$ điện tích điểm: $$W = \\frac{1}{2}\\sum_{i=1}^{n} q_i V_i$$ (trong đó $V_i = \\sum_{j \\neq i}\\dfrac{q_j}{4\\pi\\varepsilon_0\\varepsilon r_{ij}}$ là điện thế tại vị trí của $q_i$ do $n - 1$ điện tích kia gây ra)."
        ]
      },
      {
        heading: "2. Năng lượng vật dẫn cô lập, Tụ điện & Điện trường",
        steps: [
          "<strong>Vật dẫn cô lập tích điện $q$:</strong> Chia vật dẫn thành các phần tử $dq$; vì vật dẫn đẳng thế ($V = \\text{const}$) nên: $$W = \\frac{1}{2}\\int_{\\text{vật}} V\\,dq = \\frac{1}{2}V\\int dq = \\frac{1}{2}qV = \\frac{1}{2}CV^2 = \\frac{q^2}{2C}$$",
          "<strong>Tụ điện:</strong> Là hệ 2 vật dẫn có $q_1 = +q$ (điện thế $V_1$) và $q_2 = -q$ (điện thế $V_2$): $$W = \\frac{1}{2}(q_1 V_1 + q_2 V_2) = \\frac{1}{2}q(V_1 - V_2) = \\frac{1}{2}qU = \\frac{1}{2}CU^2 = \\frac{q^2}{2C}$$",
          "<strong>Năng lượng định xứ trong điện trường:</strong> Xét tụ điện phẳng có $C = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$, $U = Ed$ và thể tích lòng tụ $\\Delta V = S d$: $$W = \\frac{1}{2}\\frac{\\varepsilon_0\\varepsilon S}{d}(Ed)^2 = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 (Sd) = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2\\,\\Delta V$$<br>Suy ra <em>mật độ năng lượng điện trường</em> (đúng cho điện trường bất kỳ): $$w_e = \\frac{W}{\\Delta V} = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{D^2}{2\\varepsilon_0\\varepsilon} = \\frac{1}{2}ED \\implies W = \\int_V w_e\\,dV = \\frac{1}{2}\\int_V \\varepsilon_0\\varepsilon E^2\\,dV$$"
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 3: ĐIỆN MÔI (CÂU 10) ====================
  {
    id: 10,
    chapter: 3,
    chapterLabel: "Chương 3 • Điện môi",
    hot: true,
    examTag: "TN Cuối kỳ 20241",
    title: "Câu 10 — Sự phân cực điện môi, Véctơ phân cực Pe, Điện tích liên kết σ' & Trường E, D",
    question: "Sự phân cực điện môi là gì? Giải thích hiện tượng phân cực điện môi. Định nghĩa và công thức tính độ lớn của véctơ phân cực điện môi. Trình bày về mối liên hệ giữa véctơ phân cực điện môi và mật độ điện mặt của các điện tích liên kết. Nêu công thức tính cường độ điện trường và điện cảm trong điện môi.",
    diagram: SVG_TH_DIELECTRIC,
    keyPoints: [
      "Phân cực điện môi: xuất hiện các <em>điện tích liên kết</em> định xứ trên mặt giới hạn khối điện môi đặt trong điện trường (sinh trường phụ $\\vec{E}'$ ngược chiều $\\vec{E}_0$).",
      "Véctơ phân cực $\\vec{P}_e = \\dfrac{\\sum \\vec{p}_{ei}}{\\Delta V} = \\varepsilon_0\\chi_e\\vec{E}$ (đơn vị $\\text{C/m}^2$; $\\chi_e$ là độ cảm điện môi).",
      "Liên hệ mật độ điện mặt liên kết: $\\sigma' = P_e\\cos\\alpha = P_{en} = \\varepsilon_0\\chi_e E_n = \\varepsilon_0(\\varepsilon - 1)E_n$.",
      "Trong điện môi đồng chất: $E = \\dfrac{E_0}{1 + \\chi_e} = \\dfrac{E_0}{\\varepsilon}$ (giảm $\\varepsilon$ lần) và $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\varepsilon\\vec{E}$."
    ],
    sections: [
      {
        heading: "1. Hiện tượng phân cực điện môi & Giải thích vi mô",
        steps: [
          "<strong>Định nghĩa:</strong> Hiện tượng trên thanh/khối điện môi đặt trong điện trường ngoài xuất hiện các điện tích trái dấu ở bề mặt giới hạn được gọi là <strong>sự phân cực điện môi</strong>. Các điện tích này định xứ tại chỗ, không thể dịch chuyển tự do nên gọi là <em>điện tích liên kết</em> ($q'$), sinh ra điện trường phụ $\\vec{E}'$ làm trường tổng hợp là $\\vec{E} = \\vec{E}_0 + \\vec{E}'$.",
          "<strong>Giải thích:</strong><br>• <em>Điện môi có phân tử không phân cực</em> (tâm điện dương và âm trùng nhau khi $\\vec{E}_0 = \\vec{0}$, $\\vec{p}_{ei} = \\vec{0}$): Khi $\\vec{E}_0 \\neq \\vec{0}$, đám mây electron bị kéo lệch so với hạt nhân biến mỗi phân tử thành một lưỡng cực cảm ứng $\\vec{p}_e = \\alpha\\varepsilon_0\\vec{E}$ cùng hướng $\\vec{E}$ (phân cực điện tử).<br>• <em>Điện môi có phân tử phân cực</em> ($\\vec{p}_{ei} \\neq \\vec{0}$ sẵn, nhưng khi $\\vec{E}_0 = \\vec{0}$ chuyển động nhiệt làm $\\sum \\vec{p}_{ei} = \\vec{0}$): Khi $\\vec{E}_0 \\neq \\vec{0}$, các lưỡng cực bị xoay định hướng theo chiều $\\vec{E}_0$ (phân cực định hướng). Trong lòng khối điện môi các đầu $+$ và $-$ trung hòa nhau, còn trên mặt giới hạn xuất hiện các điện tích liên kết trái dấu."
        ]
      },
      {
        heading: "2. Véctơ phân cực điện môi & Liên hệ với mật độ điện tích liên kết σ'",
        steps: [
          "<strong>Định nghĩa:</strong> Véctơ phân cực điện môi $\\vec{P}_e$ đo bằng tổng véctơ mômen lưỡng cực điện của các phân tử có trong một đơn vị thể tích của khối điện môi: $$\\vec{P}_e = \\frac{\\sum_{i=1}^{n} \\vec{p}_{ei}}{\\Delta V} = \\varepsilon_0 \\chi_e \\vec{E} \\quad (\\text{đơn vị: } \\text{C/m}^2)$$ (Với phân tử không phân cực: $\\chi_e = n_0\\alpha$; với phân tử phân cực ở trường yếu: $\\chi_e = \\dfrac{n_0 p_e^2}{3\\varepsilon_0 k T}$).",
          "<strong>Liên hệ giữa $\\vec{P}_e$ và $\\sigma'$:</strong> Tách trong điện môi một khối trụ xiên có đường sinh dài $L$ song song $\\vec{P}_e$, hai đáy diện tích $\\Delta S$ có pháp tuyến ngoài $\\vec{n}$ hợp với $\\vec{P}_e$ góc $\\alpha$ (thể tích $\\Delta V = \\Delta S\\cdot L\\cos\\alpha$). Khối trụ tương đương một lưỡng cực lớn gồm $\\pm\\sigma'\\Delta S$ cách nhau $L$, có mômen $(\\sigma'\\Delta S)L$: $$P_e = \\frac{\\sigma'\\,\\Delta S\\cdot L}{\\Delta S\\cdot L\\cos\\alpha} = \\frac{\\sigma'}{\\cos\\alpha} \\implies \\sigma' = P_e\\cos\\alpha = P_{en}$$"
        ]
      },
      {
        heading: "3. Cường độ điện trường E và Véctơ điện cảm D trong điện môi",
        steps: [
          "<strong>Cường độ điện trường:</strong> Xét điện môi lấp đầy giữa hai mặt phẳng song song $\\pm\\sigma$. Trường phụ $\\vec{E}'$ ngược chiều $\\vec{E}_0$ có độ lớn $E' = \\dfrac{\\sigma'}{\\varepsilon_0} = \\dfrac{\\varepsilon_0\\chi_e E}{\\varepsilon_0} = \\chi_e E$. Do đó: $$E = E_0 - E' = E_0 - \\chi_e E \\implies E = \\frac{E_0}{1 + \\chi_e} = \\frac{E_0}{\\varepsilon}$$ với $\\varepsilon = 1 + \\chi_e$ là hằng số điện môi (cường độ điện trường trong điện môi đồng chất giảm $\\varepsilon$ lần so với trong chân không).",
          "<strong>Véctơ cảm ứng điện (điện cảm):</strong> $$\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E} = \\varepsilon_0(1 + \\chi_e)\\vec{E} = \\varepsilon_0\\vec{E} + \\vec{P}_e$$"
        ]
      }
    ]
  },

  // ==================== CHƯƠNG 4: TỪ TRƯỜNG (CÂU 11 – 12) ====================
  {
    id: 11,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: false,
    title: "Câu 11 — Véctơ mật độ dòng điện, Định luật Ohm vi phân & Suất điện động tổng quát",
    question: "Nêu định nghĩa, đặc điểm, ý nghĩa vật lý của véctơ mật độ dòng điện. Chứng minh công thức định luật Ohm dạng vi phân. Tìm biểu thức suất điện động của nguồn điện trong trường hợp tổng quát.",
    keyPoints: [
      "Véctơ mật độ dòng điện $\\vec{j}$: hướng theo chiều chuyển động của hạt điện dương, độ lớn $j = \\dfrac{dI}{dS_n}$ (đơn vị $\\text{A/m}^2$).",
      "Định luật Ohm dạng vi phân: $\\vec{j} = \\sigma\\vec{E}$, với $\\sigma = \\dfrac{1}{\\rho}$ là điện dẫn suất ($(\\Omega\\cdot\\text{m})^{-1}$).",
      "Suất điện động tổng quát: $\\zeta = \\displaystyle\\oint_{(C)} (\\vec{E} + \\vec{E}^*)\\cdot d\\vec{s} = \\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s}$ (vì $\\oint \\vec{E}_{\\text{tĩnh}}\\cdot d\\vec{s} = 0$)."
    ],
    sections: [
      {
        heading: "1. Véctơ mật độ dòng điện j",
        steps: [
          "<strong>Định nghĩa & Đặc điểm:</strong> Véctơ mật độ dòng điện $\\vec{j}$ tại một điểm $M$ là một véctơ có:<br>• <em>Gốc:</em> tại điểm $M$.<br>• <em>Hướng:</em> trùng với hướng chuyển động có hướng của các hạt mang điện dương đi qua điểm đó.<br>• <em>Độ lớn:</em> bằng cường độ dòng điện đi qua một đơn vị diện tích đặt vuông góc với hướng chuyển động ấy: $j = \\dfrac{dI}{dS_n}$ (đơn vị SI: $\\text{A/m}^2$).",
          "<strong>Ý nghĩa vật lý:</strong> Đặc trưng cho độ mạnh yếu và phương chiều của dòng điện tại từng điểm riêng biệt trong môi trường dẫn điện ($I = \\iint_{(S)}\\vec{j}\\cdot d\\vec{S}$)."
        ]
      },
      {
        heading: "2. Chứng minh định luật Ohm dạng vi phân",
        steps: [
          "Xét một phần tử hình trụ vô cùng nhỏ dọc theo đường dòng trong dây dẫn có chiều dài $dl$, hai đáy diện tích $dS_n$ vuông góc với $\\vec{E}$, điện thế hai đáy là $V$ và $V + dV$.",
          "Áp dụng định luật Ohm cho đoạn trụ nhỏ (điện trở $R = \\rho\\dfrac{dl}{dS_n}$ và $V - (V + dV) = -dV = E\\,dl$): $$dI = \\frac{V - (V + dV)}{R} = \\frac{-dV}{\\rho\\frac{dl}{dS_n}} = \\frac{E\\,dl}{\\rho\\frac{dl}{dS_n}} = \\frac{E}{\\rho}dS_n$$",
          "Suy ra $j = \\dfrac{dI}{dS_n} = \\dfrac{1}{\\rho}E = \\sigma E$. Do $\\vec{j}$ luôn cùng hướng với $\\vec{E}$ nên: $$\\vec{j} = \\sigma\\vec{E}$$ trong đó $\\sigma = \\dfrac{1}{\\rho}$ là <em>điện dẫn suất</em> của vật liệu, đơn vị $(\\Omega\\cdot\\text{m})^{-1}$."
        ]
      },
      {
        heading: "3. Biểu thức suất điện động tổng quát của nguồn điện",
        steps: [
          "Để duy trì dòng điện không đổi trong mạch kín $(C)$, ngoài lực tĩnh điện $q\\vec{E}$ phải có thêm lực lạ $q\\vec{E}^*$ ($\\vec{E}^*$ là trường lạ).",
          "Công của lực tổng hợp khi dịch chuyển điện tích $q$ đi một vòng kín $(C)$ là $A = \\oint_{(C)} q(\\vec{E} + \\vec{E}^*)\\cdot d\\vec{s}$. Vì trường tĩnh điện là trường thế nên $\\oint_{(C)}\\vec{E}\\cdot d\\vec{s} = 0$, do đó suất điện động của nguồn trong mạch kín là: $$\\zeta = \\frac{A}{q} = \\oint_{(C)} \\left(\\vec{E} + \\vec{E}^*\\right)\\cdot d\\vec{s} = \\oint_{(C)} \\vec{E}^*\\cdot d\\vec{s}$$"
        ]
      }
    ]
  },

  {
    id: 12,
    chapter: 4,
    chapterLabel: "Chương 4 • Từ trường",
    hot: false,
    title: "Câu 12 — Tương tác từ, Định luật Ampere, Từ trường & Véctơ cảm ứng từ B",
    question: "Tương tác từ là gì? Nêu nội dung của định luật Ampere. Định nghĩa từ trường. Nêu đặc điểm của véctơ cảm ứng từ.",
    keyPoints: [
      "Tương tác từ: tương tác giữa nam châm–nam châm, nam châm–dòng điện, dòng điện–dòng điện.",
      "Định luật Ampere: $d\\vec{F} = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I_0 d\\vec{l}_0 \\times (I d\\vec{l} \\times \\vec{r})}{r^3}$, độ lớn $dF = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I\\,dl\\sin\\theta\\cdot I_0\\,dl_0\\sin\\theta_0}{r^2}$ ($\\mu_0 = 4\\pi\\cdot 10^{-7}\\ \\text{H/m}$).",
      "Véctơ cảm ứng từ $d\\vec{B} = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I d\\vec{l}\\times\\vec{r}}{r^3}$: vuông góc mặt phẳng $(I d\\vec{l}, M)$, bộ ba $(d\\vec{l}, \\vec{r}, d\\vec{B})$ lập tam diện thuận, độ lớn $dB = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$."
    ],
    sections: [
      {
        heading: "1. Tương tác từ & Định luật Ampere",
        steps: [
          "<strong>Tương tác từ:</strong> Là sự tương tác giữa nam châm với nam châm, giữa nam châm với dòng điện và giữa hai dòng điện với nhau (tương tác giữa các hạt mang điện chuyển động).",
          "<strong>Định luật Ampere:</strong> Xét hai phần tử dòng điện $I\\,d\\vec{l}$ và $I_0\\,d\\vec{l}_0$ cách nhau $\\vec{r} = \\overrightarrow{OM}$ trong môi trường có độ từ thẩm $\\mu$ (gọi $\\theta$ là góc giữa $I\\,d\\vec{l}$ và $\\vec{r}$; $\\vec{n}$ là pháp tuyến mặt phẳng chứa $I\\,d\\vec{l}$ và $M$ sao cho $(d\\vec{l}, \\vec{r}, \\vec{n})$ thuận; $\\theta_0$ là góc giữa $I_0\\,d\\vec{l}_0$ và $\\vec{n}$). Từ lực $d\\vec{F}$ do $I\\,d\\vec{l}$ tác dụng lên $I_0\\,d\\vec{l}_0$ là một véctơ:<br>• <em>Phương:</em> vuông góc với mặt phẳng chứa $I_0\\,d\\vec{l}_0$ và $\\vec{n}$.<br>• <em>Chiều:</em> sao cho $(d\\vec{l}_0, \\vec{n}, d\\vec{F})$ theo thứ tự tạo thành tam diện thuận.<br>• <em>Độ lớn & dạng véctơ:</em> $$dF = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,dl\\sin\\theta\\cdot I_0\\,dl_0\\sin\\theta_0}{r^2} \\Longleftrightarrow d\\vec{F} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I_0\\,d\\vec{l}_0 \\times (I\\,d\\vec{l} \\times \\vec{r})}{r^3}$$ với $\\mu_0 = 4\\pi\\cdot 10^{-7}\\ \\text{H/m}$ là hằng số từ."
        ]
      },
      {
        heading: "2. Định nghĩa từ trường & Đặc điểm véctơ cảm ứng từ (Định luật Biot–Savart–Laplace)",
        steps: [
          "<strong>Từ trường:</strong> Là dạng vật chất tồn tại xung quanh dòng điện (các điện tích chuyển động) hoặc nam châm; đặc trưng của từ trường là gây ra lực từ tác dụng lên dòng điện khác hoặc nam châm khác đặt trong nó.",
          "<strong>Đặc điểm véctơ cảm ứng từ $d\\vec{B}$ do phần tử $I\\,d\\vec{l}$ gây ra tại $M$ (cách $r$):</strong><br>• <em>Điểm đặt:</em> tại điểm khảo sát $M$.<br>• <em>Phương:</em> vuông góc với mặt phẳng chứa phần tử dòng điện $I\\,d\\vec{l}$ và điểm $M$.<br>• <em>Chiều:</em> sao cho ba véctơ $(d\\vec{l}, \\vec{r}, d\\vec{B})$ theo thứ tự lập thành một tam diện thuận (quy tắc vặn đinh ốc / nắm tay phải).<br>• <em>Độ lớn:</em> $$dB = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2} \\quad \\left(d\\vec{B} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}\\right)$$ (đơn vị Tesla, $\\text{T}$)."
        ]
      }
    ]
  }
];
