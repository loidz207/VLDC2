// Ngân hàng 110 câu hỏi trắc nghiệm Vật lí Đại cương 2
// Nguồn: CLB Hỗ trợ Học tập Bách Khoa (Bản in lần thứ 2, tháng 1/2026)

window.QUIZ_CHAPTERS = [
  {
    id: 1,
    title: "Chương 1",
    name: "Điện trường tĩnh",
    shortName: "Điện trường tĩnh",
    range: "Câu 1 – 20",
    count: 20,
    color: "#b91c1c"
  },
  {
    id: 2,
    title: "Chương 2",
    name: "Vật dẫn",
    shortName: "Vật dẫn",
    range: "Câu 21 – 40",
    count: 20,
    color: "#c2410c"
  },
  {
    id: 3,
    title: "Chương 3",
    name: "Điện môi",
    shortName: "Điện môi",
    range: "Câu 41 – 47",
    count: 7,
    color: "#b45309"
  },
  {
    id: 4,
    title: "Chương 4",
    name: "Từ trường",
    shortName: "Từ trường",
    range: "Câu 48 – 85",
    count: 38,
    color: "#0f766e"
  },
  {
    id: 5,
    title: "Chương 5",
    name: "Cảm ứng điện từ",
    shortName: "Cảm ứng điện từ",
    range: "Câu 86 – 106",
    count: 21,
    color: "#1d4ed8"
  },
  {
    id: 6,
    title: "Chương 6",
    name: "Vật liệu từ",
    shortName: "Vật liệu từ",
    range: "Câu 107 – 110",
    count: 4,
    color: "#6d28d9"
  }
];

const SVG_CAP_SERIES = `
<svg viewBox="0 0 260 150" class="question-svg" aria-label="Tụ điện phẳng gồm hai lớp điện môi nối tiếp">
  <rect x="20" y="18" width="220" height="12" rx="2" fill="currentColor" opacity="0.85"/>
  <text x="130" y="13" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.75">Bản cực +</text>
  <rect x="26" y="30" width="208" height="45" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="130" y="57" text-anchor="middle" font-size="16" font-style="italic" font-weight="600" fill="currentColor">ε₁</text>
  <rect x="26" y="75" width="208" height="45" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="130" y="102" text-anchor="middle" font-size="16" font-style="italic" font-weight="600" fill="currentColor">ε₂</text>
  <rect x="20" y="120" width="220" height="12" rx="2" fill="currentColor" opacity="0.85"/>
  <text x="130" y="146" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.75">Bản cực −</text>
</svg>`;

const SVG_CAP_PARALLEL = `
<svg viewBox="0 0 260 150" class="question-svg" aria-label="Tụ điện phẳng gồm hai lớp điện môi song song">
  <rect x="20" y="18" width="220" height="12" rx="2" fill="currentColor" opacity="0.85"/>
  <text x="130" y="13" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.75">Bản cực +</text>
  <rect x="26" y="30" width="104" height="90" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="78" y="80" text-anchor="middle" font-size="16" font-style="italic" font-weight="600" fill="currentColor">ε₁</text>
  <rect x="130" y="30" width="104" height="90" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="182" y="80" text-anchor="middle" font-size="16" font-style="italic" font-weight="600" fill="currentColor">ε₂</text>
  <rect x="20" y="120" width="220" height="12" rx="2" fill="currentColor" opacity="0.85"/>
  <text x="130" y="146" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.75">Bản cực −</text>
</svg>`;

window.QUIZ_QUESTIONS = [
  // ===================== CHƯƠNG 1: ĐIỆN TRƯỜNG TĨNH (1 - 20) =====================
  {
    id: 1, chapter: 1,
    question: "Phát biểu nào sau đây là SAI?",
    options: [
      "Hai điện tích cùng dấu thì đẩy nhau, trái dấu thì hút nhau.",
      "Điện tích của một hệ cô lập luôn không đổi.",
      "Điện tích của electron là điện tích nguyên tố.",
      "Lực tương tác giữa các điện tích điểm tỉ lệ nghịch với khoảng cách giữa chúng."
    ],
    answer: 3,
    explanation: "Theo định luật Coulomb, lực tương tác tĩnh điện tỉ lệ nghịch với bình phương khoảng cách giữa hai điện tích điểm ($F \\propto 1/r^2$)."
  },
  {
    id: 2, chapter: 1,
    question: "Phát biểu nào sau đây là SAI?",
    options: [
      "Vectơ cường độ điện trường là đại lượng đặc trưng cho điện trường về phương diện tác dụng lực.",
      "Trong môi trường điện môi đẳng hướng, cường độ điện trường giảm $\\varepsilon$ lần so với trong chân không.",
      "Đơn vị đo cường độ điện trường là vôn trên mét (V/m).",
      "Điện trường tĩnh là điện trường có cường độ $E$ không đổi tại mọi điểm."
    ],
    answer: 3,
    explanation: "Điện trường tĩnh là điện trường không đổi theo thời gian; cường độ $E$ vẫn có thể thay đổi theo vị trí trong không gian."
  },
  {
    id: 3, chapter: 1,
    question: "Một điện tích điểm $q < 0$ được đặt trên trục của một vành khuyên tâm $O$ mang điện tích dương, sau đó được thả tự do. Kết luận nào sau đây là đúng?",
    options: [
      "Điện tích $q$ dịch chuyển về phía vành khuyên, đến tâm $O$ thì dừng lại.",
      "Điện tích $q$ dịch chuyển nhanh dần về phía vành khuyên, đến tâm $O$ và tiếp tục đi thẳng chậm dần, rồi dừng lại đổi chiều chuyển động.",
      "Điện tích $q$ đứng yên tại $M$.",
      "Điện tích $q$ dịch chuyển từ $M$ ra xa tâm $O$."
    ],
    answer: 1,
    explanation: "Lực hút hướng về tâm $O$ làm $q$ tăng tốc đến $O$. Do quán tính, $q$ vượt qua $O$, lực hút đổi chiều kéo ngược lại làm nó chậm dần, dừng lại và dao động quanh $O$."
  },
  {
    id: 4, chapter: 1,
    question: "Một điện tích điểm dương $q$, khối lượng $m$, lúc đầu đứng yên. Sau đó được thả nhẹ vào điện trường đều có vectơ cường độ điện trường $\\vec{E}$ hướng dọc theo chiều dương của trục $Ox$ (bỏ qua trọng lực và sức cản). Chuyển động của $q$ có tính chất nào sau đây?",
    options: [
      "Thẳng nhanh dần đều theo chiều dương của trục $Ox$ với gia tốc $\\dfrac{qE}{m}$.",
      "Thẳng nhanh dần đều theo chiều âm của trục $Ox$ với gia tốc $\\dfrac{qE}{m}$.",
      "Thẳng đều theo chiều dương của trục $Ox$.",
      "Thẳng đều theo chiều âm của trục $Ox$."
    ],
    answer: 0,
    explanation: "Vì $q > 0$, lực điện $\\vec{F} = q\\vec{E}$ cùng chiều $\\vec{E}$ (chiều dương $Ox$), gia tốc không đổi $a = \\dfrac{qE}{m}$."
  },
  {
    id: 5, chapter: 1,
    question: "Phát biểu nào sau đây là đúng khi nói về cường độ điện trường tại điểm $M$ do điện tích điểm $Q$ gây ra?",
    options: [
      "Tỉ lệ nghịch với khoảng cách từ $Q$ đến $M$.",
      "Phụ thuộc vào giá trị của điện tích thử $q$ đặt vào $M$.",
      "Hướng ra xa $Q$ nếu $Q > 0$.",
      "A, B, C đều đúng."
    ],
    answer: 2,
    keepOrder: true,
    explanation: "Cường độ điện trường tỉ lệ nghịch với $r^2$, không phụ thuộc điện tích thử $q$, và hướng ra xa $Q$ khi $Q > 0$."
  },
  {
    id: 6, chapter: 1,
    question: "Một điện trường có vectơ cường độ điện trường $\\vec{E}$ được biểu diễn bởi công thức: $\\vec{E} = E_x \\vec{i} + E_y \\vec{j} + E_z \\vec{k}$, trong đó $E_x, E_y, E_z$ là các hằng số và $\\vec{i}, \\vec{j}, \\vec{k}$ là các vectơ đơn vị của hệ tọa độ Descartes. Điện trường này là:",
    options: [
      "Điện trường xoáy.",
      "Điện trường tĩnh, đều.",
      "Điện trường tĩnh, không đều.",
      "Điện trường biến thiên."
    ],
    answer: 1,
    explanation: "Các thành phần $E_x, E_y, E_z$ là hằng số (không phụ thuộc không gian và thời gian) nên đây là điện trường tĩnh và đều."
  },
  {
    id: 7, chapter: 1,
    question: "Hai điện tích điểm $Q_1, Q_2$ lần lượt gây ra tại $M$ các vectơ cường độ điện trường $\\vec{E}_1$ và $\\vec{E}_2$. Phát biểu nào sau đây là đúng khi nói về vectơ cường độ điện trường tổng hợp tại $M$?",
    options: [
      "$\\vec{E} = \\vec{E}_1 + \\vec{E}_2$ nếu $Q_1, Q_2$ cùng dấu.",
      "$\\vec{E} = \\vec{E}_1 - \\vec{E}_2$ nếu $Q_1, Q_2$ trái dấu.",
      "Luôn được tính bởi công thức: $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$.",
      "$E = E_1 + E_2$."
    ],
    answer: 2,
    explanation: "Theo nguyên lý chồng chất điện trường, vectơ tổng hợp luôn bằng tổng vectơ $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$, không phụ thuộc dấu của các điện tích."
  },
  {
    id: 8, chapter: 1,
    question: "Gọi $\\vec{e}_r$ là vectơ đơn vị hướng từ điện tích điểm $Q$ đến điểm $M$; $r$ là khoảng cách từ $Q$ đến $M$; $\\varepsilon_0$ là hằng số điện, $\\varepsilon$ là hệ số điện môi của môi trường và $q$ là điện tích thử. Biểu thức nào sau đây xác định vectơ cường độ điện trường do điện tích $Q$ gây ra tại $M$?",
    options: [
      "$\\vec{E} = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2} \\vec{e}_r$",
      "$\\vec{E} = \\dfrac{q}{4\\pi\\varepsilon\\varepsilon_0 r^2} \\vec{e}_r$",
      "$\\vec{E} = \\dfrac{Qq}{4\\pi\\varepsilon\\varepsilon_0 r^2} \\vec{e}_r$",
      "$\\vec{E} = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^3} \\vec{e}_r$"
    ],
    answer: 0,
    explanation: "Vì $\\vec{e}_r = \\vec{r}/r$ là vectơ đơn vị nên mẫu số là $r^2$ và tử số chỉ chứa điện tích nguồn $Q$."
  },
  {
    id: 9, chapter: 1,
    question: "Mặt phẳng $(P)$ rộng vô hạn, tích điện đều với mật độ điện mặt $\\sigma$. Cường độ điện trường do mặt phẳng này gây ra tại điểm $M$ trong không khí, cách $(P)$ một khoảng $a$ được tính bởi biểu thức nào sau đây?",
    options: [
      "$E = \\dfrac{\\sigma}{\\varepsilon_0}$",
      "$E = \\dfrac{2\\sigma}{\\varepsilon_0}$",
      "$E = \\dfrac{\\sigma}{2\\varepsilon_0}$",
      "$E = \\dfrac{\\sigma}{2a\\varepsilon_0}$"
    ],
    answer: 2,
    explanation: "Điện trường của mặt phẳng vô hạn tích điện đều trong không khí ($\\varepsilon = 1$) là đều và bằng $E = \\dfrac{\\sigma}{2\\varepsilon_0}$, không phụ thuộc khoảng cách $a$."
  },
  {
    id: 10, chapter: 1,
    question: "Một vòng dây tròn, bán kính $R$ tích điện đều với điện tích tổng cộng là $Q$, đặt trong không khí. Cường độ điện trường tại tâm vòng dây được tính theo biểu thức nào sau đây?",
    options: [
      "$E = \\dfrac{k|Q|}{R^2}$",
      "$E = \\dfrac{k|Q|}{\\sqrt{2}R^2}$",
      "$E = \\dfrac{k|Q|}{2\\sqrt{2}R^2}$",
      "$E = 0$"
    ],
    answer: 3,
    explanation: "Do tính đối xứng tâm của vòng dây tròn tích điện đều, các vectơ $d\\vec{E}$ triệt tiêu nhau từng đôi một nên $E = 0$."
  },
  {
    id: 11, chapter: 1,
    question: "Một sợi dây thẳng dài vô hạn, đặt trong không khí, tích điện đều với mật độ điện tích dài $\\lambda$. Cường độ điện trường do sợi dây này gây ra tại điểm $M$ cách dây một đoạn $h$ được tính bởi biểu thức nào sau đây? ($k = 9 \\cdot 10^9\\ \\text{Nm}^2/\\text{C}^2$)",
    options: [
      "$E = \\dfrac{k|\\lambda|}{h}$",
      "$E = \\dfrac{2k|\\lambda|}{h}$",
      "$E = \\dfrac{k|\\lambda|}{h^2}$",
      "$E = \\dfrac{k|\\lambda|}{2h}$"
    ],
    answer: 1,
    explanation: "$E = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 h} = \\dfrac{2|\\lambda|}{4\\pi\\varepsilon_0 h} = \\dfrac{2k|\\lambda|}{h}$."
  },
  {
    id: 12, chapter: 1,
    question: "Phát biểu nào sau đây là SAI?",
    options: [
      "Thông lượng của vectơ cường độ điện trường gửi qua mặt $(S)$ gọi là điện thông $\\Phi_E$.",
      "Điện thông $\\Phi_E$ là đại lượng vô hướng có thể dương, âm hoặc bằng không.",
      "Điện thông $\\Phi_E$ gửi qua một mặt $(S)$ bất kì luôn bằng không.",
      "Trong hệ SI, đơn vị đo điện thông $\\Phi_E$ là vôn mét (Vm)."
    ],
    answer: 2,
    explanation: "Điện thông qua mặt kín chỉ bằng 0 khi tổng điện tích bên trong mặt kín bằng 0; với mặt hở bất kì, điện thông nói chung khác 0."
  },
  {
    id: 13, chapter: 1,
    question: "Đường sức của điện trường là đường:",
    options: [
      "Vuông góc với vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "Mà tiếp tuyến với nó tại mỗi điểm trùng với phương của vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "Mà pháp tuyến với nó tại mỗi điểm trùng với phương của vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.",
      "Do các hạt nam châm sắt từ vẽ nên."
    ],
    answer: 1
  },
  {
    id: 14, chapter: 1,
    question: "Điện tích $q$ di chuyển trong điện trường của điện tích $Q$, từ điểm $M$ đến điểm $N$, cách $Q$ những khoảng $r_M, r_N$ trong không khí. Biểu thức nào sau đây tính công của lực điện trường?",
    options: [
      "$A = q\\left(\\dfrac{kQ}{r_M} - \\dfrac{kQ}{r_N}\\right)$",
      "$A = |q|\\left(\\dfrac{kQ}{r_M} - \\dfrac{kQ}{r_N}\\right)$",
      "$A = q\\left(\\dfrac{kQ}{r_N} - \\dfrac{kQ}{r_M}\\right)$",
      "$A = |Qq|\\left(\\dfrac{k}{r_M} - \\dfrac{k}{r_N}\\right)$"
    ],
    answer: 0,
    explanation: "$A_{MN} = q(V_M - V_N) = q\\left(\\dfrac{kQ}{r_M} - \\dfrac{kQ}{r_N}\\right)$."
  },
  {
    id: 15, chapter: 1,
    question: "Công thức của định lý Ostrogradski–Gauss về điện trường:",
    options: [
      "$\\Phi_E = \\displaystyle\\iint_{(S)} \\vec{E}\\cdot d\\vec{S}$",
      "$\\displaystyle\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_i q_i$ trong $(S)$",
      "$\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{\\ell} = 0$",
      "$\\displaystyle\\oiint_{(S)} \\vec{E}\\cdot d\\vec{S} = \\sum_i q_i$ trong $(S)$"
    ],
    answer: 1,
    explanation: "Định lý O-G tổng quát trong điện môi: $\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_i$ (điện tích tự do nằm trong mặt kín $S$)."
  },
  {
    id: 16, chapter: 1,
    question: "Hai quả cầu kim loại nhỏ, giống hệt nhau, tích điện cùng dấu $q_1 \\neq q_2$, đặt cách nhau một khoảng $r$ trong không khí thì đẩy nhau một lực $F_1$. Nếu cho chúng chạm nhau rồi đưa về vị trí cũ thì chúng:",
    options: [
      "Hút nhau một lực $F_2 > F_1$.",
      "Đẩy nhau một lực $F_2 < F_1$.",
      "Đẩy nhau một lực $F_2 > F_1$.",
      "Không tương tác với nhau nữa."
    ],
    answer: 2,
    explanation: "Sau khi chạm, mỗi quả cầu mang điện tích $q = \\dfrac{q_1 + q_2}{2}$. Theo bất đẳng thức Cauchy (AM-GM), vì $q_1 \\neq q_2$ cùng dấu nên $q^2 = \\left(\\dfrac{q_1+q_2}{2}\\right)^2 > q_1 q_2 \\Rightarrow F_2 > F_1$."
  },
  {
    id: 17, chapter: 1,
    question: "Diện tích phẳng $S$ nằm trong mặt phẳng $(Oxy)$, điện trường đều có vectơ cường độ điện trường $\\vec{E} = a\\vec{i} + b\\vec{j}$ với $a, b$ là những hằng số dương. Thông lượng điện trường $\\Phi_E$ qua diện tích $S$ sẽ là:",
    options: [
      "$\\Phi_E = \\sqrt{a^2 + b^2}\\,S$",
      "$\\Phi_E = aS$",
      "$\\Phi_E = 0$",
      "$\\Phi_E = bS$"
    ],
    answer: 2,
    explanation: "Vectơ pháp tuyến của mặt phẳng $(Oxy)$ hướng theo trục $Oz$ ($\\vec{k}$), vuông góc với $\\vec{E}$ nằm trong $(Oxy)$, nên $\\Phi_E = \\vec{E}\\cdot\\vec{S} = 0$."
  },
  {
    id: 18, chapter: 1,
    question: "Một đĩa tròn bán kính $R$ tích điện đều với mật độ điện tích mặt $\\sigma$, đặt trong không khí. Phát biểu nào sau đây SAI khi nói về vectơ cường độ điện trường tại những điểm nằm ngoài đĩa, gần tâm $O$ của đĩa?",
    options: [
      "Vuông góc với mặt phẳng của đĩa tròn.",
      "Hướng ra xa đĩa, nếu $\\sigma > 0$.",
      "$E = 0$.",
      "Hướng lại gần đĩa, nếu $\\sigma < 0$."
    ],
    answer: 2,
    explanation: "Ở ngoài đĩa gần tâm ($h \\ll R$), đĩa gần giống mặt phẳng vô hạn nên $E \\approx \\dfrac{|\\sigma|}{2\\varepsilon_0} \\neq 0$."
  },
  {
    id: 19, chapter: 1,
    question: "Phát biểu nào sau đây về đường sức điện là sai:",
    options: [
      "Đường sức điện có phương trùng với phương của lực điện trường.",
      "Đường sức điện đi ra từ điện tích dương và kết thúc là điện tích âm.",
      "Qua một điểm chỉ vẽ được duy nhất một đường sức điện.",
      "Tập hợp các đường sức của điện trường được gọi là điện phổ."
    ],
    answer: 0,
    note: "Theo bảng đáp án gốc của tài liệu: A. (Cách diễn đạt chuẩn phải là: \"tiếp tuyến với đường sức điện tại mỗi điểm trùng với phương của lực điện trường\" chứ không phải bản thân đường cong trùng với phương lực)."
  },
  {
    id: 20, chapter: 1,
    question: "Hai mặt phẳng rộng vô hạn, tích điện đều với mật độ điện tích mặt $+\\sigma$ và $-\\sigma$, đặt trong không khí, song song nhau, cách nhau một khoảng $2a$. Chọn gốc điện thế tại mặt phẳng $+\\sigma$. Tính điện thế tại điểm nằm cách đều hai mặt phẳng một khoảng $a$.",
    options: [
      "$V = \\dfrac{a\\sigma}{2\\varepsilon_0}$",
      "$V = -\\dfrac{a\\sigma}{2\\varepsilon_0}$",
      "$V = \\dfrac{a\\sigma}{\\varepsilon_0}$",
      "$V = -\\dfrac{a\\sigma}{\\varepsilon_0}$"
    ],
    answer: 3,
    explanation: "Giữa hai bản, $E = \\dfrac{\\sigma}{\\varepsilon_0}$ hướng từ $+\\sigma$ sang $-\\sigma$. Vì $V(0) = 0$ nên tại $x = a$: $V(a) = V(0) - E\\cdot a = -\\dfrac{a\\sigma}{\\varepsilon_0}$."
  },

  // ===================== CHƯƠNG 2: VẬT DẪN (21 - 40) =====================
  {
    id: 21, chapter: 2,
    question: "Chọn phát biểu đúng:",
    options: [
      "Hòn bi sắt nằm trên bàn gỗ khô, sau khi được tích điện thì điện tích phân bố đều trong thể tích hòn bi.",
      "Vật tích điện mà có điện tích phân bố trong thể tích của vật thì chắc chắn nó không phải là kim loại.",
      "Một lá thép hình lục giác đều được tích điện, thì điện tích sẽ phân bố đều trên bề mặt lá thép.",
      "Các vật bằng kim loại, nếu nhiễm điện thì điện tích luôn phân bố đều trên mặt ngoài của vật."
    ],
    answer: 1,
    explanation: "Ở trạng thái cân bằng tĩnh điện, điện tích của vật dẫn kim loại chỉ phân bố trên bề mặt ngoài (và tập trung nhiều hơn ở các chỗ nhọn)."
  },
  {
    id: 22, chapter: 2,
    question: "Tích điện $Q < 0$ cho một quả tạ hình cầu bằng thép. Phát biểu nào sau đây là SAI?",
    options: [
      "Điện tích không phân bố trong lòng quả tạ.",
      "Ở trong lòng quả tạ, cường độ điện trường triệt tiêu.",
      "Điện tích phân bố đều trên bề mặt quả tạ.",
      "Điện thế tại tâm $O$ lớn hơn ở bề mặt quả tạ."
    ],
    answer: 3,
    explanation: "Vật dẫn ở trạng thái cân bằng tĩnh điện là vật đẳng thế nên điện thế tại tâm $O$ bằng điện thế trên bề mặt."
  },
  {
    id: 23, chapter: 2,
    question: "Một vật dẫn tích điện thì điện tích của vật dẫn đó sẽ phân bố:",
    options: [
      "Đều trong toàn thể tích vật dẫn.",
      "Đều trên bề mặt vật dẫn.",
      "Chỉ bên trong lòng vật dẫn.",
      "Chỉ trên bề mặt vật dẫn, phụ thuộc hình dáng bề mặt."
    ],
    answer: 3
  },
  {
    id: 24, chapter: 2,
    question: "Tụ điện phẳng không khí được tích điện $Q$, rồi ngắt khỏi nguồn. Ta cho 2 bản tụ rời xa nhau một chút thì:",
    options: [
      "Điện tích $Q$ của tụ không đổi.",
      "Hiệu điện thế giữa 2 bản tụ không đổi.",
      "Hiệu điện thế giữa 2 bản tụ giảm.",
      "Cường độ điện trường trong lòng tụ điện tăng."
    ],
    answer: 0,
    explanation: "Khi ngắt khỏi nguồn, điện tích $Q$ được bảo toàn. Tăng $d$ làm giảm $C = \\varepsilon_0 S / d$, tăng $U = Q/C$, còn $E = Q/(\\varepsilon_0 S)$ không đổi."
  },
  {
    id: 25, chapter: 2,
    question: "Tụ điện phẳng không khí được mắc cố định với ắc qui. Cho 2 bản tụ tiến lại gần nhau một chút. Phát biểu nào sau đây là SAI?",
    options: [
      "Cường độ điện trường trong lòng tụ tăng.",
      "Năng lượng của tụ không đổi.",
      "Hiệu điện thế giữa 2 bản tụ không đổi.",
      "Điện dung của tụ tăng."
    ],
    answer: 1,
    explanation: "Mắc cố định với ắc qui nên $U$ không đổi. Khi $d$ giảm: $C = \\varepsilon_0 S/d$ tăng, $E = U/d$ tăng, và $W = \\frac{1}{2}CU^2$ tăng (không thể không đổi)."
  },
  {
    id: 26, chapter: 2,
    question: "Tụ điện phẳng không khí được tích điện $Q$ rồi ngắt khỏi nguồn. Ta lấp đầy lòng tụ một chất điện môi $\\varepsilon = 3$, thì:",
    options: [
      "Cường độ điện trường trong lòng tụ giảm.",
      "Điện tích $Q$ của tụ giảm.",
      "Điện dung của tụ giảm 3 lần.",
      "Điện áp giữa 2 bản tụ không đổi."
    ],
    answer: 0,
    explanation: "Ngắt nguồn nên $Q$ không đổi. Điện dung $C$ tăng 3 lần, còn $E = E_0/\\varepsilon$ và $U = U_0/\\varepsilon$ đều giảm 3 lần."
  },
  {
    id: 27, chapter: 2,
    question: "Một tụ điện phẳng không khí được tích điện, điện tích trên bản cực là $Q$. Ngắt tụ khỏi nguồn và đưa khối điện môi có hằng số điện môi $\\varepsilon = 6$ lấp đầy khoảng không gian giữa hai bản cực. Câu nào dưới đây là SAI:",
    options: [
      "Điện tích ở hai bản cực không đổi.",
      "Trị số của vectơ điện cảm giảm đi 6 lần.",
      "Cường độ điện trường trong tụ điện giảm đi 6 lần.",
      "Hiệu điện thế giữa hai bản cực giảm đi 6 lần."
    ],
    answer: 1,
    explanation: "Vì $Q$ không đổi nên mật độ điện mặt tự do $\\sigma$ không đổi, do đó $D = \\sigma$ không đổi."
  },
  {
    id: 28, chapter: 2,
    question: "Điện dung của hệ hai vật dẫn phụ thuộc vào:",
    options: [
      "Điện tích của chúng.",
      "Hiệu điện thế giữa chúng.",
      "Điện trường giữa chúng.",
      "Hình dạng, kích thước, khoảng cách giữa chúng."
    ],
    answer: 3
  },
  {
    id: 29, chapter: 2,
    question: "Đặt một hộp kim loại kín vào điện trường đều có $\\vec{E}$ hướng sang phải. Phát biểu nào sau đây là SAI?",
    options: [
      "Các electron tự do của hộp kim loại tập trung về mặt bên phải.",
      "Trong hộp kín cường độ điện trường bằng không.",
      "Điện thế tại điểm bên trong hộp luôn bằng điện thế tại điểm trên mặt hộp.",
      "Mặt ngoài của hộp xuất hiện các điện tích trái dấu."
    ],
    answer: 0,
    explanation: "Electron mang điện âm nên chịu lực $\\vec{F} = -|e|\\vec{E}$ ngược chiều $\\vec{E}$, tức là tập trung về mặt bên trái."
  },
  {
    id: 30, chapter: 2,
    question: "Chọn phát biểu đúng: Điện trường giữa hai bản tụ điện:",
    options: [
      "Phẳng là điện trường đều.",
      "Cầu là điện trường đều.",
      "Trụ là điện trường đều.",
      "Phẳng, cầu, trụ là các điện trường đều."
    ],
    answer: 0
  },
  {
    id: 31, chapter: 2,
    question: "Hai quả cầu kim loại ở khá xa nhau, tích điện $Q_1$ và $Q_2$. Nối hai quả cầu này bằng một dây dẫn có điện dung không đáng kể thì hai quả cầu sẽ:",
    options: [
      "Mất hết điện tích.",
      "Có cùng điện tích.",
      "Có cùng điện thế.",
      "Cùng điện thế và điện tích."
    ],
    answer: 2
  },
  {
    id: 32, chapter: 2,
    question: "Hai quả cầu kim loại tích điện, có bán kính khác nhau, ở khá xa nhau, được nối với nhau bằng sợi dây dẫn mảnh, có điện dung không đáng kể. Quả cầu nào sẽ có mật độ điện tích mặt lớn hơn?",
    options: [
      "Quả bé.",
      "Quả lớn.",
      "Bằng nhau.",
      "Bằng nhau và bằng không."
    ],
    answer: 0,
    explanation: "Khi nối dây: $V_1 = V_2 \\Rightarrow \\dfrac{Q_1}{R_1} = \\dfrac{Q_2}{R_2} \\Rightarrow \\sigma R = \\text{const}$. Vậy quả cầu bán kính bé có mật độ điện mặt $\\sigma$ lớn hơn."
  },
  {
    id: 33, chapter: 2,
    question: "Vật dẫn cân bằng tĩnh điện KHÔNG có tính chất nào sau đây?",
    options: [
      "Điện tích phân bố đều trong thể tích của vật dẫn, nếu nó có dạng khối cầu.",
      "Trong lòng vật dẫn không có điện trường.",
      "Điện thế tại điểm trong lòng và điểm trên bề mặt vật dẫn luôn bằng nhau.",
      "Vectơ cường độ điện trường tại một điểm sát mặt ngoài vật dẫn luôn hướng theo pháp tuyến của bề mặt vật dẫn tại điểm đó."
    ],
    answer: 0
  },
  {
    id: 34, chapter: 2,
    question: "Hai khối kim loại, một khối hình lập phương cạnh $a$, một khối hình hộp chữ nhật cạnh $a, 2a, 3a$, khối lượng riêng của 2 khối là như nhau, hai khối có điện dung không đáng kể. Điện thế lúc sau của các quả cầu sẽ như thế nào; quả nào có điện thế cao hơn? (gốc điện thế ở vô cùng).",
    options: [
      "Khối lập phương.",
      "Khối hình hộp chữ nhật.",
      "Bằng nhau.",
      "Bằng nhau và bằng không."
    ],
    answer: 0,
    note: "Đề bài trong tài liệu gốc diễn đạt chưa đầy đủ (thiếu giả thiết tích cùng điện tích dương $Q$), đáp án theo tài liệu gốc là A (khối lập phương nhỏ hơn nên điện dung nhỏ hơn, điện thế cao hơn)."
  },
  {
    id: 35, chapter: 2,
    question: "Chọn đáp án đúng nhất:",
    options: [
      "Khi vật dẫn ở trạng thái cân bằng tĩnh điện, điện tích chỉ phân bố trên bề mặt của vật dẫn. Bên trong vật dẫn điện tích khác 0.",
      "Điện dung của hệ hai vật dẫn phụ thuộc vào khoảng cách giữa chúng.",
      "Sự phân bố điện tích trên mặt vật dẫn chỉ thuộc vào hình dạng của mặt đó.",
      "Điện trường giữa hai bản tụ điện cầu là điện trường đều."
    ],
    answer: 1
  },
  {
    id: 36, chapter: 2,
    question: "Một quả cầu kim loại được tích điện đến điện thế $V_0$ (gốc điện thế ở vô cùng). Đặt quả cầu này vào trong một vỏ cầu rỗng trung hòa điện có bán kính lớn hơn, rồi nối quả cầu nhỏ với vỏ cầu bằng một dây kim loại. Điện thế mới của quả cầu là $V$. So sánh với $V_0$, ta thấy:",
    options: [
      "$V < V_0$",
      "$V > V_0$",
      "$V = 0,5 V_0$",
      "$V = V_0$"
    ],
    answer: 0,
    explanation: "Khi nối dây, toàn bộ điện tích $Q$ truyền ra mặt ngoài vỏ cầu bán kính $R > r$, nên $V = \\dfrac{kQ}{R} < \\dfrac{kQ}{r} = V_0$."
  },
  {
    id: 37, chapter: 2,
    question: "Hai vật dẫn tích điện, được nối với nhau bằng một sợi dây dẫn, khi chúng ở trạng thái cân bằng tĩnh điện thì:",
    options: [
      "Điện trường trên bề mặt 2 vật có cường độ như nhau.",
      "Điện thế và điện tích 2 vật đều như nhau.",
      "Điện tích 2 vật bằng nhau.",
      "Điện thế 2 vật bằng nhau."
    ],
    answer: 3
  },
  {
    id: 38, chapter: 2,
    question: "Điện dung của một vật dẫn cô lập phụ thuộc vào điểm nào sau đây?",
    options: [
      "Hình dạng, kích thước vật dẫn.",
      "Điện tích chứa trên vật dẫn.",
      "Điện thế của vật dẫn.",
      "Cả 3 yếu tố A, B, C."
    ],
    answer: 0,
    keepOrder: true
  },
  {
    id: 39, chapter: 2,
    question: "Hai tụ điện có điện dung $C_1, C_2$ mắc nối tiếp, $C_1 > C_2$. Gọi $Q_1, Q_2$ và $U_1, U_2$ là điện tích và hiệu điện thế của tụ $C_1, C_2$. Quan hệ nào sau đây là đúng?",
    options: [
      "$U_1 = U_2$ và $Q_1 = Q_2$",
      "$U_1 < U_2$ và $Q_1 = Q_2$",
      "$U_1 > U_2$ và $Q_1 = Q_2$",
      "$U_1 = U_2$ và $Q_1 > Q_2$"
    ],
    answer: 1,
    explanation: "Mắc nối tiếp: $Q_1 = Q_2 = Q$. Vì $U = Q/C$ và $C_1 > C_2$ nên $U_1 < U_2$."
  },
  {
    id: 40, chapter: 2,
    question: "Hai tụ điện có điện dung $C_1, C_2$ mắc song song, $C_1 > C_2$. Gọi $Q_1, Q_2$ và $U_1, U_2$ là điện tích và hiệu điện thế của tụ $C_1, C_2$. Quan hệ nào sau đây là đúng?",
    options: [
      "$Q_1 = Q_2$ và $U_1 = U_2$",
      "$Q_1 < Q_2$ và $U_1 = U_2$",
      "$Q_1 > Q_2$ và $U_1 = U_2$",
      "$Q_1 = Q_2$ và $U_1 > U_2$"
    ],
    answer: 2,
    explanation: "Mắc song song: $U_1 = U_2 = U$. Vì $Q = CU$ và $C_1 > C_2$ nên $Q_1 > Q_2$."
  },

  // ===================== CHƯƠNG 3: ĐIỆN MÔI (41 - 47) =====================
  {
    id: 41, chapter: 3,
    question: "Trên bề mặt vật dẫn, điện trường tại mọi điểm vuông góc với bề mặt, điều này dẫn tới:",
    options: [
      "Điện tích phân bố đều tại mọi điểm trên bề mặt.",
      "Điện trường tại mọi điểm trên bề mặt là như nhau.",
      "Điện thế tại mọi điểm trên bề mặt là như nhau.",
      "Lực điện sẽ thực hiện công khác không khi dịch chuyển điện tích trên bề mặt."
    ],
    answer: 2
  },
  {
    id: 42, chapter: 3,
    question: "Xét một quả cầu kim loại cô lập, tích điện. Nhúng quả cầu vào trong một chất lỏng điện môi có hằng số điện môi $\\varepsilon$. Ta có:",
    options: [
      "Điện thế quả cầu không thay đổi.",
      "Điện thế quả cầu giảm.",
      "Điện thế quả cầu tăng.",
      "Điện tích quả cầu giảm."
    ],
    answer: 1,
    explanation: "Điện tích $Q$ không đổi, trong điện môi $V = \\dfrac{Q}{4\\pi\\varepsilon\\varepsilon_0 R}$ giảm $\\varepsilon$ lần."
  },
  {
    id: 43, chapter: 3,
    question: "Khi xảy ra sự phân cực điện môi đối với khối chất điện môi không đồng chất thì:",
    options: [
      "Tất cả các phân tử chất điện môi đều không trở thành một lưỡng cực điện.",
      "Tổng mômen lưỡng cực điện phân tử trong toàn bộ khối chất điện môi luôn bằng không.",
      "Có sự xuất hiện điện tích trên bề mặt và bên trong khối chất điện môi.",
      "Chỉ có sự xuất hiện điện tích trên bề mặt khối điện môi."
    ],
    answer: 2
  },
  {
    id: 44, chapter: 3,
    question: "Khi đặt một thanh điện môi vào trong một điện trường đều, có đường sức song song với thanh thì một trong hai đầu thanh xuất hiện:",
    options: [
      "Điện tích dương.",
      "Các ion dương.",
      "Điện tích của các phân tử.",
      "(A) và (C) đúng."
    ],
    answer: 0,
    keepOrder: true,
    note: "Đáp án theo bảng đáp án gốc của tài liệu: A."
  },
  {
    id: 45, chapter: 3,
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ. So sánh độ lớn của vectơ cường độ điện trường trong hai điện môi ta có:",
    diagram: SVG_CAP_SERIES,
    options: [
      "$E_1 = E_2$",
      "$\\varepsilon_1 E_1 = \\varepsilon_2 E_2$",
      "$\\varepsilon_1 E_2 = \\varepsilon_2 E_1$",
      "$(\\varepsilon_1 - 1)E_2 = (\\varepsilon_2 - 1)E_1$"
    ],
    answer: 1,
    explanation: "Hai lớp điện môi xếp nối tiếp song song với bản tụ nên thành phần pháp tuyến của vectơ điện cảm liên tục: $D_1 = D_2 \\Rightarrow \\varepsilon_1 E_1 = \\varepsilon_2 E_2$."
  },
  {
    id: 46, chapter: 3,
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ. So sánh độ lớn của vectơ cảm ứng điện trong hai điện môi ta có:",
    diagram: SVG_CAP_PARALLEL,
    options: [
      "$D_1 = D_2$",
      "$\\varepsilon_1 D_1 = \\varepsilon_2 D_2$",
      "$\\varepsilon_1 D_2 = \\varepsilon_2 D_1$",
      "$(\\varepsilon_1 - 1)D_2 = (\\varepsilon_2 - 1)D_1$"
    ],
    answer: 2,
    explanation: "Hai lớp điện môi xếp song song (vuông góc với bản tụ) nên thành phần tiếp tuyến cường độ điện trường liên tục: $E_1 = E_2 \\Rightarrow \\dfrac{D_1}{\\varepsilon_1} = \\dfrac{D_2}{\\varepsilon_2} \\Rightarrow \\varepsilon_1 D_2 = \\varepsilon_2 D_1$."
  },
  {
    id: 47, chapter: 3,
    question: "Một tụ điện phẳng được lấp đầy bởi hai điện môi như hình vẽ. So sánh hiệu điện thế (đề gốc ghi \"năng lượng điện trường\") trong hai điện môi ta có:",
    diagram: SVG_CAP_SERIES,
    options: [
      "$U_1 = U_2$",
      "$\\varepsilon_1 U_1 = \\varepsilon_2 U_2$",
      "$\\varepsilon_1 U_2 = \\varepsilon_2 U_1$",
      "$(\\varepsilon_1 - 1)U_2 = (\\varepsilon_2 - 1)U_1$"
    ],
    answer: 1,
    explanation: "Với hai lớp dày bằng nhau mắc nối tiếp: $D_1 = D_2 \\Rightarrow \\varepsilon_1 E_1 = \\varepsilon_2 E_2 \\Rightarrow \\varepsilon_1 U_1 = \\varepsilon_2 U_2$.",
    note: "Đề bài gốc ghi nhầm \"năng lượng điện trường\", nhưng kí hiệu các đáp án đều là hiệu điện thế $U_1, U_2$."
  },

  // ===================== CHƯƠNG 4: TỪ TRƯỜNG (48 - 85) =====================
  {
    id: 48, chapter: 4,
    question: "Cường độ từ trường của một dòng điện thẳng dài vô hạn tại một điểm cách dòng điện $r$ là (biết cường độ dòng điện có độ lớn là $I$):",
    options: [
      "$H = \\dfrac{I}{2\\pi r}$",
      "$H = \\dfrac{I}{\\pi r}$",
      "$H = \\dfrac{\\mu_0 I}{\\pi r}$",
      "$H = \\dfrac{\\mu_0 I}{2\\pi r}$"
    ],
    answer: 0,
    note: "Trong bản in PDF gốc bị lỗi in nhầm chữ $I$ ở tử số đáp án A thành số $1$."
  },
  {
    id: 49, chapter: 4,
    question: "Đồ thị của từ trường tạo bởi dây dẫn thẳng dài vô hạn có dòng điện chạy qua theo khoảng cách tới dây dẫn là:",
    options: [
      "Đường tròn",
      "Đường thẳng",
      "Đường hyperbol",
      "Đường parabol"
    ],
    answer: 2,
    explanation: "Vì $B = \\dfrac{\\mu_0 I}{2\\pi r} \\propto \\dfrac{1}{r}$ nên đồ thị $B(r)$ là nhánh đường hyperbol."
  },
  {
    id: 50, chapter: 4,
    question: "Biểu thức định lý Ampere là:",
    options: [
      "$\\displaystyle\\oint H\\,dl = 0$",
      "$\\displaystyle\\oint H\\,dl = \\mu_0 \\sum I$",
      "$\\displaystyle\\oint B\\,dl = 0$",
      "$\\displaystyle\\oint B\\,dl = \\mu_0 \\sum I$"
    ],
    answer: 3,
    explanation: "Trong chân không, định lý Ampere viết theo vectơ cảm ứng từ là $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 \\sum I$ (còn theo $\\vec{H}$ là $\\oint \\vec{H}\\cdot d\\vec{l} = \\sum I$)."
  },
  {
    id: 51, chapter: 4,
    question: "Trong biểu thức định lí Ampere, dấu của dòng điện được xác định theo quy tắc:",
    options: [
      "Bàn tay phải: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp dương.",
      "Bàn tay phải: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp âm.",
      "Bàn tay trái: Uốn cong các ngón tay trái theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp dương.",
      "Bàn tay trái: Uốn cong các ngón tay phải theo chiều lấy tích phân dọc theo đường kín, ngón tay cái choãi ra sẽ cho chiều dòng điện có đóng góp âm."
    ],
    answer: 0
  },
  {
    id: 52, chapter: 4,
    question: "Biểu thức định nghĩa từ thông ($\\theta$ là góc hợp bởi vectơ pháp tuyến $\\vec{n}$ của mặt $S$ và vectơ cảm ứng từ $\\vec{B}$):",
    options: [
      "$\\varphi = B \\cdot S$",
      "$\\varphi = B \\cdot S \\cdot \\cos\\theta$",
      "$\\varphi = B \\cdot S \\cdot \\sin\\theta$",
      "$\\varphi = B \\cdot S \\cdot \\theta$"
    ],
    answer: 1
  },
  {
    id: 53, chapter: 4,
    question: "Phát biểu nào sau đây là SAI? Từ trường có ở xung quanh:",
    options: [
      "Các dòng điện",
      "Các nam châm",
      "Các điện tích đứng yên",
      "Các vật nhiễm từ"
    ],
    answer: 2,
    explanation: "Xung quanh điện tích đứng yên chỉ có điện trường tĩnh, không có từ trường."
  },
  {
    id: 54, chapter: 4,
    question: "Phát biểu nào sau đây không đúng khi nói về từ thông?",
    options: [
      "Biểu thức định nghĩa của từ thông là $\\Phi = BS\\cos\\alpha$.",
      "Đơn vị của từ thông là Vêbe (Wb).",
      "Từ thông đối với một mặt là tích phân mặt của cảm ứng từ trên toàn mặt đó.",
      "Từ thông là một đại lượng có hướng."
    ],
    answer: 3,
    explanation: "Từ thông là đại lượng vô hướng (có thể dương, âm hoặc bằng không)."
  },
  {
    id: 55, chapter: 4,
    question: "Phát biểu nào sau đây không đúng?",
    options: [
      "Từ thông là một đại lượng vô hướng.",
      "Từ thông qua mặt phẳng khung dây bằng 0 khi khung dây dẫn đặt trong từ trường có các đường sức từ song song với mặt phẳng khung dây.",
      "Từ thông qua một mặt kín luôn khác 0.",
      "Từ thông đối với một mặt kín bất kì bằng không."
    ],
    answer: 3,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi D, nhưng về mặt vật lý phát biểu C mới là phát biểu KHÔNG ĐÚNG (theo định lý Gauss cho từ trường, từ thông qua mặt kín bất kì luôn bằng 0)."
  },
  {
    id: 56, chapter: 4,
    question: "Đơn vị của từ thông có thể là:",
    options: [
      "$\\text{T/m}$",
      "$\\text{T}\\cdot\\text{m}$",
      "$\\text{T/m}^2$",
      "$\\text{T}\\cdot\\text{m}^2$"
    ],
    answer: 3,
    explanation: "$1\\ \\text{Wb} = 1\\ \\text{T}\\cdot\\text{m}^2$."
  },
  {
    id: 57, chapter: 4,
    question: "Biểu thức mô tả định lí Gauss đối với từ trường là:",
    options: [
      "$\\displaystyle\\oiint \\vec{B}\\cdot d\\vec{S} = \\frac{\\sum i}{\\mu_0}$",
      "$\\displaystyle\\oiint \\vec{B}\\cdot d\\vec{S} = \\sum i$",
      "$\\displaystyle\\oiint \\vec{B}\\cdot d\\vec{S} = \\frac{\\sum q}{\\varepsilon_0}$",
      "$\\displaystyle\\oiint \\vec{B}\\cdot d\\vec{S} = 0$"
    ],
    answer: 3
  },
  {
    id: 58, chapter: 4,
    question: "Từ thông qua khung dây có diện tích $S$ đặt trong từ trường đều đạt giá trị cực đại khi:",
    options: [
      "Các đường sức từ vuông góc với mặt phẳng khung dây.",
      "Các đường sức từ song song với mặt phẳng khung dây.",
      "Các đường sức từ hợp với mặt phẳng khung dây góc $0^\\circ$.",
      "Các đường sức từ hợp với mặt phẳng khung dây góc $60^\\circ$."
    ],
    answer: 0
  },
  {
    id: 59, chapter: 4,
    question: "Biểu thức mô tả lực từ tác dụng lên dòng điện đặt trong từ trường:",
    options: [
      "$\\vec{F} = q\\vec{v} \\times \\vec{B}$",
      "$F = Bqv\\sin\\theta$",
      "$\\vec{F} = I\\vec{l} \\times \\vec{B}$",
      "$F = IlB\\cos\\theta$"
    ],
    answer: 2
  },
  {
    id: 60, chapter: 4,
    question: "Xét lực từ tác dụng lên dòng điện đặt trong từ trường. Phát biểu nào sau đây đúng?",
    options: [
      "$\\vec{F}; \\vec{B}; \\vec{l}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{B}; \\vec{F}; \\vec{l}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{l}; \\vec{F}; \\vec{B}$ theo thứ tự hợp thành tam diện thuận.",
      "$\\vec{l}; \\vec{B}; \\vec{F}$ theo thứ tự hợp thành tam diện thuận."
    ],
    answer: 3,
    explanation: "Vì $\\vec{F} = I\\vec{l} \\times \\vec{B}$ nên bộ ba $(\\vec{l}, \\vec{B}, \\vec{F})$ theo thứ tự tạo thành tam diện thuận."
  },
  {
    id: 61, chapter: 4,
    question: "Phát biểu nào sau đây là đúng?",
    options: [
      "Hai dây dẫn có dòng điện cùng chiều thì đẩy nhau.",
      "Hai dây dẫn có dòng điện cùng chiều thì hút nhau.",
      "Hai dây dẫn có dòng điện ngược chiều thì hút nhau.",
      "Hai dây dẫn có dòng điện thì không hút cũng không đẩy nhau."
    ],
    answer: 1
  },
  {
    id: 62, chapter: 4,
    question: "Xét hai dòng điện song song có chiều dài $l$ đặt cách nhau một khoảng là $d$. Cường độ dòng điện trong dây thứ nhất là $I_1$, cường độ dòng điện trong dây thứ hai là $I_2$. Lực do dòng điện $I_2$ tác dụng lên một đoạn dài $l$ của dòng điện $I_1$ là:",
    options: [
      "$F = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{4\\pi d}\\cdot l$",
      "$F = \\dfrac{\\mu_0 I_1 I_2}{2\\pi l}\\cdot d$"
    ],
    answer: 0
  },
  {
    id: 63, chapter: 4,
    question: "Cuộn dây gồm $N$ vòng, có diện tích một vòng dây là $S$ được đặt trong từ trường đều $B$. Cường độ dòng điện chạy trong cuộn dây có độ lớn là $I$. Mômen lực từ lớn nhất có thể tác dụng lên cuộn dây bằng:",
    options: [
      "$NISB$",
      "$NIS$",
      "$BIS$",
      "$0$"
    ],
    answer: 0
  },
  {
    id: 64, chapter: 4,
    question: "Khi nói về đường cảm ứng từ, phát biểu nào sau đây là SAI?",
    options: [
      "Đường cảm ứng từ là đường mà tiếp tuyến với nó tại mỗi điểm trùng với phương của vectơ cảm ứng từ tại điểm đó.",
      "Tập hợp các đường cảm ứng từ cho ta cảm nhận trực quan về phân bố từ trường trong không gian.",
      "Độ lớn của vectơ cảm ứng từ tỉ lệ thuận với mật độ đường cảm ứng từ tại nơi khảo sát.",
      "Nơi nào các đường cảm ứng từ đồng dạng với nhau thì tại đó có từ trường đều."
    ],
    answer: 3,
    explanation: "Từ trường đều có các đường cảm ứng từ song song và cách đều nhau, không chỉ là \"đồng dạng\"."
  },
  {
    id: 65, chapter: 4,
    question: "Các đường cảm ứng từ gây bởi dòng điện thẳng dài vô hạn KHÔNG có đặc điểm nào sau đây?",
    options: [
      "Là những đường tròn đồng tâm",
      "Có chiều xác định theo quy tắc \"nắm tay phải\"",
      "Nằm trong các mặt phẳng vuông góc với dòng điện",
      "Chúng đồng dạng với nhau"
    ],
    answer: 0,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi A, tuy nhiên thực tế đường cảm ứng từ của dòng điện thẳng dài vô hạn chính là những đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dòng điện và có chiều theo quy tắc nắm tay phải (nên đáp án không đúng phải là D)."
  },
  {
    id: 66, chapter: 4,
    question: "Xét một đoạn dây dẫn thẳng, có dòng điện $I$, đặt trong từ trường. Chọn phát biểu đúng:",
    options: [
      "Đoạn dây dẫn luôn bị lực từ tác dụng.",
      "Lực từ tác dụng lên đoạn dây có phương hợp với dây dẫn một góc bất kì.",
      "Chiều của lực từ luôn xác định theo quy tắc bàn tay trái.",
      "Lực có phương song song với dây dẫn."
    ],
    answer: 2
  },
  {
    id: 67, chapter: 4,
    question: "Đoạn dây dẫn thẳng có dòng điện $I$ chạy qua, đặt trong từ trường đều và vuông góc với các đường sức từ. Lực từ tác dụng lên đoạn dây có phương:",
    options: [
      "Song song với các đường cảm ứng từ.",
      "Song song với dây dẫn.",
      "Vuông góc với dây dẫn và song song với các đường cảm ứng từ.",
      "Vuông góc với dây dẫn và vuông góc với đường cảm ứng từ."
    ],
    answer: 3
  },
  {
    id: 68, chapter: 4,
    question: "Từ thông $\\Phi_m$ gửi qua mặt $(S)$ nào đó sẽ cho biết:",
    options: [
      "Từ trường tại $(S)$ mạnh hay yếu.",
      "Số đường cảm ứng từ gửi qua mặt $(S)$ nhiều hay ít.",
      "Trong mặt $(S)$ đó có nam châm hay không.",
      "Phân bố từ trường tại mặt $(S)$."
    ],
    answer: 1
  },
  {
    id: 69, chapter: 4,
    question: "Đường cảm ứng từ gây bởi nam châm thẳng có đặc điểm nào sau đây?",
    options: [
      "Có chiều đi ra ở cực S và đi vào cực N của nam châm.",
      "Là đường khép kín.",
      "Là đường tròn nằm trong mặt phẳng vuông góc với trục của thanh nam châm.",
      "Là đường tròn nằm trong mặt phẳng chứa trục của thanh nam châm."
    ],
    answer: 1
  },
  {
    id: 70, chapter: 4,
    question: "Xét một mặt kín $(S)$ bất kì, nằm trong không gian có từ trường. Phát biểu nào sau đây là đúng?",
    options: [
      "Nếu có một đường cảm ứng từ chui vào $(S)$ thì nó sẽ chui ra khỏi $(S)$.",
      "Nếu trong mặt kín có nam châm thì đường cảm ứng từ chui ra khỏi $(S)$ sẽ đi ra xa mà không chui vào $(S)$.",
      "Từ thông gửi qua $(S)$ sẽ khác không nếu trong mặt kín có nam châm.",
      "Từ thông gửi qua mặt kín bất kì bằng tổng các dòng điện xuyên qua mặt kín đó."
    ],
    answer: 0
  },
  {
    id: 71, chapter: 4,
    question: "Bắn một hạt điện tích $q$ vào từ trường đều theo phương vuông góc với các đường sức từ. Nếu nhìn theo hướng của đường sức từ, ta sẽ thấy điện tích $q$:",
    options: [
      "Quay cùng chiều kim đồng hồ nếu $q > 0$ và ngược chiều kim đồng hồ nếu $q < 0$.",
      "Quay ngược chiều kim đồng hồ nếu $q > 0$ và cùng chiều kim đồng hồ nếu $q < 0$.",
      "Luôn quay cùng chiều kim đồng hồ.",
      "Luôn quay ngược chiều kim đồng hồ."
    ],
    answer: 1,
    explanation: "Áp dụng quy tắc bàn tay trái (hoặc $\\vec{F}_L = q\\vec{v} \\times \\vec{B}$) khi $\\vec{B}$ hướng vào trong trang giấy: hạt $q > 0$ chịu lực hướng tâm làm quay ngược chiều kim đồng hồ."
  },
  {
    id: 72, chapter: 4,
    question: "Bắn một điện tích $q$ vào từ trường không đều. Phát biểu nào sau đây là SAI?",
    options: [
      "Tốc độ chuyển động của $q$ không đổi.",
      "Động năng của $q$ không đổi.",
      "Lực Lorentz tác dụng lên $q$ có độ lớn không đổi.",
      "Động lượng của $q$ có độ lớn không đổi."
    ],
    answer: 2,
    explanation: "Lực Lorentz luôn vuông góc với vận tốc nên không sinh công ($v$, $W_d$, $|\\vec{p}|$ không đổi). Tuy nhiên vì từ trường không đều ($B$ thay đổi) nên độ lớn $F_L = |q|vB\\sin\\alpha$ thay đổi."
  },
  {
    id: 73, chapter: 4,
    question: "Một electron bay vào từ trường đều với vận tốc $v$, có phương vuông góc với vectơ cảm ứng từ $B$. Nhận xét nào dưới đây là không đúng?",
    options: [
      "Chu kỳ quay của electron trên quỹ đạo không phụ thuộc vào vận tốc.",
      "Quỹ đạo của electron trong từ trường là đường tròn.",
      "Chu kỳ tỷ lệ nghịch với vận tốc.",
      "Chu kỳ tỷ lệ thuận với gia tốc."
    ],
    answer: 0,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi A, nhưng thực tế $T = \\dfrac{2\\pi m}{|q|B}$ không phụ thuộc vào vận tốc (tức là A và B đúng, C và D sai)."
  },
  {
    id: 74, chapter: 4,
    question: "Điện trường không đổi $E$ hướng theo trục $z$ của hệ trục tọa độ Descartes $Oxyz$. Một từ trường $B$ được đặt hướng theo trục $x$. Điện tích $q > 0$ có khối lượng $m$ bắt đầu chuyển động theo trục $y$ với vận tốc $v$. Bỏ qua lực hút của Trái Đất lên điện tích. Quỹ đạo của điện tích khi chuyển động thẳng (tìm vận tốc $v$):",
    options: [
      "$\\dfrac{E}{B}$",
      "$\\dfrac{EB}{m}$",
      "$mEB$",
      "$\\dfrac{EB}{m}$"
    ],
    answer: 0,
    explanation: "Để điện tích chuyển động thẳng đều thì lực điện cân bằng lực Lorentz: $qE = qvB \\Rightarrow v = \\dfrac{E}{B}$.",
    note: "Đề gốc trong PDF bị mất chữ ở cuối câu hỏi và trùng nội dung giữa đáp án B và D."
  },
  {
    id: 75, chapter: 4,
    question: "Xét một electron chuyển động trong từ trường đều sao cho phương của vận tốc $v$ vuông góc với cảm ứng từ $B$. Quỹ đạo của electron là:",
    options: [
      "Đường elip.",
      "Đường thẳng.",
      "Đường tròn.",
      "Đường xoắn ốc."
    ],
    answer: 2
  },
  {
    id: 76, chapter: 4,
    question: "Cường độ từ trường tại tâm một vòng dây tròn là $H$ khi hiệu điện thế giữa hai đầu vòng dây là $U$. Nếu bán kính vòng dây tăng gấp đôi nhưng cường độ từ trường tại tâm vòng dây không đổi thì hiệu điện thế giữa hai đầu vòng dây phải thay đổi như thế nào?",
    options: [
      "Tăng 2 lần.",
      "Giảm 2 lần.",
      "Giảm 4 lần.",
      "Tăng 4 lần."
    ],
    answer: 3,
    explanation: "$H = \\dfrac{I}{2R} = \\dfrac{U}{2R\\cdot \\rho\\frac{2\\pi R}{S}} = \\dfrac{US}{4\\pi\\rho R^2}$. Khi $R$ tăng 2 lần để $H$ không đổi thì $U$ phải tăng $2^2 = 4$ lần."
  },
  {
    id: 77, chapter: 4,
    question: "Một electron bay vào từ trường đều với vận tốc $v$ có phương vuông góc với vectơ cảm ứng từ $B$. Nhận xét nào dưới đây là không đúng?",
    options: [
      "Quỹ đạo của electron trong từ trường là đường tròn.",
      "Bán kính quỹ đạo của electron tỷ lệ thuận với vận tốc.",
      "Chu kỳ quay của electron trên quỹ đạo tỷ lệ nghịch với vận tốc.",
      "Chu kỳ quay của electron trên quỹ đạo không phụ thuộc vào vận tốc."
    ],
    answer: 2
  },
  {
    id: 78, chapter: 4,
    question: "Vectơ cảm ứng từ $\\vec{B}$ và vectơ cường độ từ trường $\\vec{H}$ có mối quan hệ nào sau đây?",
    options: [
      "$\\vec{H} = \\mu\\mu_0 \\vec{B}$",
      "$\\vec{H} = \\dfrac{\\vec{B}}{\\mu\\mu_0}$",
      "$\\vec{B} = \\dfrac{\\vec{H}}{\\mu\\mu_0}$",
      "$\\vec{B} - \\vec{H} = \\mu\\mu_0$"
    ],
    answer: 1
  },
  {
    id: 79, chapter: 4,
    question: "Vectơ cường độ từ trường gây bởi một yếu tố dòng điện $I\\,d\\vec{l}$ KHÔNG có đặc điểm nào sau đây?",
    options: [
      "Phương: vuông góc với mặt phẳng chứa yếu tố dòng $I\\,d\\vec{l}$ và điểm khảo sát.",
      "Chiều: tuân theo quy tắc \"cái đinh ốc\" – xoay cái đinh ốc sao cho nó tiến theo chiều của dòng điện thì chiều quay của cái đinh ốc là chiều của vectơ cường độ từ trường.",
      "Độ lớn: $dH = \\dfrac{\\mu_0 I\\,dl\\sin\\varphi}{4\\pi r^2}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 2,
    explanation: "Độ lớn cường độ từ trường theo định luật Biot-Savart-Laplace không có hệ số $\\mu_0$: $dH = \\dfrac{I\\,dl\\sin\\varphi}{4\\pi r^2}$ (còn có $\\mu_0$ là $dB$)."
  },
  {
    id: 80, chapter: 4,
    question: "Khi nói về vectơ cảm ứng từ $\\vec{B}$ do dòng điện thẳng dài vô hạn $I$ gây ra tại điểm $M$ cách dòng điện $I$ một khoảng $h$, phát biểu nào sau đây là SAI?",
    options: [
      "Phương: nằm trong mặt phẳng chứa dòng điện $I$ và điểm $M$.",
      "Chiều: tuân theo quy tắc \"nắm tay phải\" – nắm tay phải lại sao cho ngón cái hướng dọc theo chiều của dòng điện thì 4 ngón còn lại sẽ ôm theo chiều của $\\vec{B}$.",
      "Độ lớn: $B = \\dfrac{\\mu\\mu_0 I}{2\\pi h}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 0,
    explanation: "Vectơ $\\vec{B}$ vuông góc với mặt phẳng chứa dòng điện $I$ và điểm $M$, không nằm trong mặt phẳng đó."
  },
  {
    id: 81, chapter: 4,
    question: "Khi nói về vectơ cảm ứng từ $\\vec{B}$ do dòng điện $I$ chạy trong vòng dây dẫn tròn, bán kính $R$, gây ra tại điểm $M$ trên trục vòng dây, cách tâm $O$ một khoảng $h$, phát biểu nào sau đây là SAI?",
    options: [
      "Phương: là trục của vòng dây.",
      "Chiều: luôn hướng xa tâm $O$.",
      "Độ lớn: $B = \\dfrac{\\mu\\mu_0 IR^2}{2(R^2 + h^2)^{3/2}}$.",
      "Điểm đặt: tại điểm khảo sát."
    ],
    answer: 1,
    explanation: "Chiều của $\\vec{B}$ phụ thuộc vào chiều dòng điện $I$ (theo quy tắc nắm tay phải), có thể hướng vào tâm $O$ hoặc ra xa tâm $O$."
  },
  {
    id: 82, chapter: 4,
    question: "Một ống dây hình xuyến (toroid) có dòng điện $I$ chạy qua. Kết luận nào sau đây là đúng?",
    options: [
      "Bên ngoài ống dây không có từ trường.",
      "Từ trường bên trong ống dây là từ trường đều.",
      "Vectơ cường độ từ trường luôn có phương qua tâm của ống dây.",
      "Có độ lớn tỉ lệ nghịch với mật độ vòng dây."
    ],
    answer: 0
  },
  {
    id: 83, chapter: 4,
    question: "Cường độ từ trường $H$ trong lòng ống dây thẳng, dài (solenoid) có đặc điểm nào sau đây?",
    options: [
      "Có phương vuông góc với trục ống dây.",
      "Thay đổi theo khoảng cách từ điểm khảo sát tới trục ống dây.",
      "Tỉ lệ nghịch với mật độ vòng dây.",
      "Là từ trường đều."
    ],
    answer: 3
  },
  {
    id: 84, chapter: 4,
    question: "Có 3 dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình vẽ. Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:",
    options: [
      "Lên trên.",
      "Xuống dưới.",
      "Sang phải.",
      "Sang trái."
    ],
    answer: 3,
    note: "⚠️ Hình vẽ gốc trong file PDF không có trong văn bản bạn gửi. Đáp án theo bảng đáp án của tài liệu là D (Sang trái)."
  },
  {
    id: 85, chapter: 4,
    question: "Có 3 dây dẫn thẳng song song, vuông góc với mặt phẳng hình vẽ, có dòng điện $I_1, I_2, I_3$ chạy qua như hình vẽ. Dòng $I_1$ và $I_2$ được giữ chặt. Dòng $I_3$ sẽ chuyển động:",
    options: [
      "Lên trên.",
      "Xuống dưới.",
      "Sang phải.",
      "Sang trái."
    ],
    answer: 1,
    note: "⚠️ Hình vẽ gốc trong file PDF không có trong văn bản bạn gửi. Đáp án theo bảng đáp án của tài liệu là B (Xuống dưới)."
  },

  // ===================== CHƯƠNG 5: CẢM ỨNG ĐIỆN TỪ (86 - 106) =====================
  {
    id: 86, chapter: 5,
    question: "Phát biểu nào sau đây là đúng về định luật Lenz?",
    options: [
      "Suất điện động cảm ứng sinh ra trong một mạch luôn có hướng làm tăng tốc độ biến đổi từ thông qua mạch.",
      "Suất điện động cảm ứng sinh ra trong một mạch luôn có hướng làm giảm từ thông ban đầu.",
      "Dòng điện cảm ứng sinh ra trong mạch kín có hướng chống lại nguyên nhân sinh ra nó.",
      "Dòng điện cảm ứng sinh ra trong mạch kín có hướng làm tăng từ trường ban đầu."
    ],
    answer: 2
  },
  {
    id: 87, chapter: 5,
    question: "Phát biểu nào sau đây đúng với định luật Faraday về cảm ứng điện từ?",
    options: [
      "Suất điện động cảm ứng trong mạch kín luôn có giá trị không đổi bất kể tốc độ thay đổi từ thông.",
      "Suất điện động cảm ứng trong mạch kín tỉ lệ với tốc độ biến đổi từ thông qua mạch.",
      "Suất điện động cảm ứng trong mạch kín tỉ lệ với diện tích mạch và không phụ thuộc vào sự biến đổi từ thông.",
      "Suất điện động cảm ứng trong mạch kín luôn làm tăng từ trường xuyên qua mạch."
    ],
    answer: 2,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi C, nhưng theo định luật Faraday thì B mới đúng ($\\mathcal{E}_c = -\\dfrac{d\\Phi}{dt}$)."
  },
  {
    id: 88, chapter: 5,
    question: "Công thức nào sau đây biểu thị đúng suất điện động tự cảm?",
    options: [
      "$E = -L\\cdot I$",
      "$E = -L\\cdot \\dfrac{dI}{dt}$",
      "$E = L\\cdot \\dfrac{dI}{dt}$",
      "$E = -\\dfrac{d\\Phi}{dt}$"
    ],
    answer: 1
  },
  {
    id: 89, chapter: 5,
    question: "Phát biểu nào sau đây đúng với hiện tượng cảm ứng điện từ trong vật dẫn chuyển động?",
    options: [
      "Suất điện động cảm ứng trong vật dẫn chuyển động tỉ lệ với khối lượng của vật dẫn.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động tỉ lệ với tốc độ chuyển động của vật và vuông góc với từ trường.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động luôn bằng không nếu vật chuyển động trong từ trường đều.",
      "Suất điện động cảm ứng trong vật dẫn chuyển động không phụ thuộc vào tốc độ của vật."
    ],
    answer: 1
  },
  {
    id: 90, chapter: 5,
    question: "Công thức nào sau đây biểu thị đúng suất điện động cảm ứng xuất hiện trong một vật dẫn dài $l$ chuyển động vuông góc với từ trường đều $B$ với vận tốc $v$?",
    options: [
      "$E = B \\cdot l \\cdot v$",
      "$E = \\dfrac{B \\cdot v}{l}$",
      "$E = B \\cdot l \\cdot \\dfrac{1}{v}$",
      "$E = \\dfrac{B}{l \\cdot v}$"
    ],
    answer: 0
  },
  {
    id: 91, chapter: 5,
    question: "Hiện tượng tự cảm xảy ra khi nào?",
    options: [
      "Dòng điện trong mạch không đổi và từ thông qua mạch tăng.",
      "Từ thông qua mạch thay đổi do dòng điện trong mạch biến thiên.",
      "Từ thông qua mạch không đổi nhưng dòng điện trong mạch thay đổi.",
      "Dòng điện trong mạch và từ thông đều không thay đổi."
    ],
    answer: 1
  },
  {
    id: 92, chapter: 5,
    question: "Công thức nào sau đây đúng với suất điện động tự cảm?",
    options: [
      "$E_c = -L \\cdot I$",
      "$E_c = L \\cdot \\dfrac{dI}{dt}$",
      "$E_c = -L \\cdot \\dfrac{dI}{dt}$",
      "$E_c = \\dfrac{\\Phi_m}{L}$"
    ],
    answer: 2
  },
  {
    id: 93, chapter: 5,
    question: "Độ tự cảm của một cuộn dây phụ thuộc vào yếu tố nào sau đây?",
    options: [
      "Chỉ phụ thuộc vào cường độ dòng điện chạy qua cuộn dây.",
      "Chỉ phụ thuộc vào vật liệu làm lõi cuộn dây.",
      "Phụ thuộc vào số vòng dây, diện tích tiết diện của cuộn dây, chiều dài cuộn dây và môi trường từ.",
      "Không phụ thuộc vào hình dạng và cấu trúc của cuộn dây."
    ],
    answer: 2
  },
  {
    id: 94, chapter: 5,
    question: "Biểu thức nào sau đây đúng với độ tự cảm $L$ của một cuộn dây?",
    options: [
      "$L = \\dfrac{E_c}{I}$",
      "$L = \\dfrac{\\Phi_m}{I}$",
      "$L = \\Phi_m \\cdot I$",
      "$L = \\dfrac{I}{\\Phi_m}$"
    ],
    answer: 1
  },
  {
    id: 95, chapter: 5,
    question: "Đâu là ứng dụng của hiện tượng tự cảm?",
    options: [
      "Cuộn cảm trong mạch điện xoay chiều.",
      "Máy biến áp.",
      "Hiện tượng phát sáng của bóng đèn sợi đốt khi có dòng điện đi qua.",
      "Các thiết bị bảo vệ điện áp khi ngắt mạch."
    ],
    answer: 0
  },
  {
    id: 96, chapter: 5,
    question: "Đâu không phải là ứng dụng của hiện tượng tự cảm?",
    options: [
      "Giảm sốc điện áp trong mạch điện khi ngắt mạch.",
      "Lưu trữ năng lượng từ trường trong cuộn cảm.",
      "Sự phát sáng của bóng đèn LED trong mạch điện một chiều.",
      "Hoạt động của cuộn cảm trong bộ lọc tần số."
    ],
    answer: 2
  },
  {
    id: 97, chapter: 5,
    question: "Phát biểu nào sau đây đúng với năng lượng từ trường?",
    options: [
      "Năng lượng từ trường chỉ tồn tại trong cuộn dây khi không có dòng điện chạy qua.",
      "Năng lượng từ trường được xác định bởi mật độ năng lượng và thể tích từ trường.",
      "Năng lượng từ trường không phụ thuộc vào dòng điện qua cuộn dây.",
      "Mật độ năng lượng từ trường bằng tích của $B$ và $H$."
    ],
    answer: 1
  },
  {
    id: 98, chapter: 5,
    question: "Biểu thức nào sau đây đúng với năng lượng từ trường trong một thể tích $V$?",
    options: [
      "$W_m = \\displaystyle\\int_V B \\cdot H\\,dV$",
      "$W_m = \\displaystyle\\int_V \\frac{1}{2} B \\cdot H\\,dV$",
      "$W_m = \\displaystyle\\int_V \\frac{1}{2} B^2\\,dV$",
      "$W_m = \\frac{1}{2}\\displaystyle\\int_V H^2\\,dV$"
    ],
    answer: 1
  },
  {
    id: 99, chapter: 5,
    question: "Giá trị tuyệt đối của từ thông qua diện tích $S$ đặt vuông góc với cảm ứng từ $B$:",
    options: [
      "Tỉ lệ với số đường sức qua một đơn vị diện tích $S$.",
      "Tỉ lệ với độ lớn chu vi của diện tích $S$.",
      "Là giá trị của cảm ứng từ $B$ tại nơi đặt diện tích $S$.",
      "Tỉ lệ với số đường sức qua diện tích $S$."
    ],
    answer: 0,
    note: "Đáp án theo bảng đáp án gốc của tài liệu: A. (Với $S$ không đổi thì $\\Phi = BS$ tỉ lệ với $B$, tức là mật độ đường sức trên một đơn vị diện tích)."
  },
  {
    id: 100, chapter: 5,
    question: "Từ thông phụ thuộc vào các yếu tố nào sau đây?",
    options: [
      "Điện trở suất dây dẫn làm khung.",
      "Đường kính dây dẫn làm khung.",
      "Hình dạng và kích thước của khung dây dẫn.",
      "Điện trở của dây dẫn."
    ],
    answer: 2
  },
  {
    id: 101, chapter: 5,
    question: "Một vòng dây dẫn được đặt trong một từ trường đều, sao cho mặt phẳng của vòng dây vuông góc với đường cảm ứng. Hiện tượng cảm ứng điện từ xảy ra khi:",
    options: [
      "Nó bị làm cho biến dạng.",
      "Nó được quay xung quanh pháp tuyến của nó.",
      "Nó được dịch chuyển tịnh tiến.",
      "Nó được quay xung quanh một trục trùng với đường cảm ứng từ."
    ],
    answer: 0,
    explanation: "Khi biến dạng, diện tích $S$ thay đổi làm từ thông $\\Phi = BS$ biến thiên, xuất hiện hiện tượng cảm ứng điện từ."
  },
  {
    id: 102, chapter: 5,
    question: "Chọn câu đúng.",
    options: [
      "Số đường sức và từ thông là hai khái niệm khác nhau, vì vậy không thể có mối quan hệ gì với nhau.",
      "Từ thông qua một diện tích bằng với số đường sức qua diện tích đó.",
      "Từ thông qua diện tích $S$ chính là giá trị của cảm ứng từ tại đó.",
      "Người ta dùng khái niệm từ thông để diễn tả số đường sức từ qua một diện tích nào đó."
    ],
    answer: 3
  },
  {
    id: 103, chapter: 5,
    question: "Định luật Lenz về chiều của dòng điện cảm ứng là hệ quả của định luật bảo toàn nào?",
    options: [
      "Năng lượng.",
      "Điện tích.",
      "Động lượng.",
      "Khối lượng."
    ],
    answer: 0
  },
  {
    id: 104, chapter: 5,
    question: "Khung dây kín đặt vuông góc với các đường sức của một từ trường đều, rộng. Trong trường hợp nào sau đây, từ thông qua khung dây không thay đổi?",
    options: [
      "Khung dây chuyển động tịnh tiến với tốc độ tăng dần.",
      "Khung dây quay quanh một đường kính của nó.",
      "Khung dây đứng yên nhưng bị bóp méo.",
      "Khung dây vừa chuyển động tịnh tiến, vừa bị bóp méo."
    ],
    answer: 1,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi B, nhưng theo vật lý khi khung dây chuyển động tịnh tiến trong từ trường đều rộng (A) thì từ thông mới không thay đổi, còn quay quanh đường kính (B) thì góc $\\alpha$ thay đổi nên từ thông biến thiên."
  },
  {
    id: 105, chapter: 5,
    question: "Từ thông qua một mạch điện phụ thuộc vào:",
    options: [
      "Đường kính của dây dẫn làm mạch điện.",
      "Điện trở suất của dây dẫn.",
      "Khối lượng riêng của dây dẫn.",
      "Hình dạng và kích thước của mạch điện."
    ],
    answer: 2,
    note: "⚠️ Lưu ý: Bảng đáp án gốc của tài liệu ghi C, nhưng theo vật lý từ thông phụ thuộc hình dạng và kích thước của mạch điện (D)."
  },
  {
    id: 106, chapter: 5,
    question: "Định luật Lenz được dùng để xác định:",
    options: [
      "Độ lớn của suất điện động cảm ứng trong một mạch điện kín.",
      "Chiều dòng điện cảm ứng xuất hiện trong một mạch điện kín.",
      "Cường độ của dòng điện cảm ứng xuất hiện trong một mạch điện kín.",
      "Sự biến thiên của từ thông qua một mạch điện kín, phẳng."
    ],
    answer: 1
  },

  // ===================== CHƯƠNG 6: VẬT LIỆU TỪ (107 - 110) =====================
  {
    id: 107, chapter: 6,
    question: "Trong những phát biểu sau, phát biểu nào đúng:",
    options: [
      "Từ độ $J$ của sắt từ tỷ lệ nghịch với $H$.",
      "Mọi chất sắt từ đều có tính từ dư.",
      "Khi sự từ hóa đạt trạng thái bão hòa, đại lượng $B$ giảm tuyến tính theo đại lượng $H$.",
      "Khi nung nóng khối sắt từ đến nhiệt độ Curie, thì tính từ dư của sắt từ vẫn còn."
    ],
    answer: 1
  },
  {
    id: 108, chapter: 6,
    question: "Trong những phát biểu sau, phát biểu nào sai:",
    options: [
      "Đối với các chất nghịch từ, vectơ từ độ luôn ngược chiều với từ trường ngoài.",
      "Độ từ hóa của các chất nghịch từ trong từ trường ngoài luôn dương.",
      "Nhôm và sắt đều có thể bị từ hóa.",
      "Nếu xảy ra hiệu ứng nghịch từ, nguyên tử có thêm mômen từ phụ ngược chiều với từ trường ngoài."
    ],
    answer: 1,
    explanation: "Độ từ hóa (độ cảm từ $\\chi_m$) của chất nghịch từ luôn âm ($\\chi_m < 0$)."
  },
  {
    id: 109, chapter: 6,
    question: "Trong các phát biểu sau, phát biểu nào sai?",
    options: [
      "Mọi chất đặt trong từ trường đều bị từ hóa.",
      "Trong các chất thuận từ, từ trường phụ cùng phương cùng chiều với vectơ cảm ứng từ của từ trường ban đầu.",
      "Trong các chất nghịch từ, từ trường phụ cùng phương cùng chiều với vectơ cảm ứng từ của từ trường ban đầu.",
      "Hiệu ứng nghịch từ có ở mọi nguyên tử đặt trong từ trường ngoài."
    ],
    answer: 2,
    explanation: "Trong chất nghịch từ, từ trường phụ $\\vec{B}'$ ngược chiều với từ trường ban đầu $\\vec{B}_0$."
  },
  {
    id: 110, chapter: 6,
    question: "Một ống dây dẫn thẳng dài, hai đầu dây để ở hiệu điện thế không đổi, trong ống dây là chân không. Năng lượng từ trường trong ống là $\\frac{1}{2} L_0 I_0^2$. Nếu đổ đầy vòng trong ống một chất sắt từ có độ từ thẩm $\\mu$ thì năng lượng từ trường thay đổi như thế nào?",
    options: [
      "Năng lượng từ trường không đổi vì năng lượng dòng điện cung cấp không đổi.",
      "Năng lượng từ trường giảm vì hệ số tự cảm $L$ tăng lên ($L = \\mu L_0$) làm cho trở kháng tăng, do đó $I^2$ giảm.",
      "Năng lượng từ trường tăng lên $\\mu$ lần vì các mômen nguyên tử sắp xếp theo từ trường.",
      "Năng lượng từ trường tăng lên vì làm cho các nguyên tử sắp xếp có trật tự làm giảm mức độ chuyển động nhiệt hỗn loạn, tức chuyển một phần năng lượng nhiệt thành năng lượng từ trường."
    ],
    answer: 2,
    explanation: "Với nguồn một chiều ($U$ không đổi), sau khi ổn định dòng $I_0 = U/R$ không đổi, trong khi $L = \\mu L_0$ nên $W_m = \\frac{1}{2}LI_0^2$ tăng lên $\\mu$ lần."
  }
];
