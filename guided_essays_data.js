// Ngân hàng Ôn Tự Luận & Danh mục 75 Bài Tập Định Hướng trích từ Slide TS. Đỗ Phúc Hải (Viện VLKT - ĐHBK Hà Nội)
// Hằng số chuẩn HUST: π = 3.14; g = 9.81 m/s²; ε₀ = 8.86·10⁻¹² C²/(N·m²); μ₀ = 4π·10⁻⁷ H/m; e = 1.60·10⁻¹⁹ C

const SVG_GE_PLANE_HOLE = `
<svg viewBox="0 0 280 130" class="question-svg" style="max-width:280px" aria-label="Mặt phẳng vô hạn khoét lỗ tròn bán kính a">
  <polygon points="24,22 124,8 124,104 24,118" fill="#3b82f6" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.5"/>
  <ellipse cx="74" cy="63" rx="14" ry="28" fill="var(--surface)" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
  <line x1="74" y1="63" x2="246" y2="63" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="74" y1="63" x2="74" y2="35" stroke="#dc2626" stroke-width="1.4"/>
  <text x="82" y="48" font-size="11" font-style="italic" fill="#dc2626">a</text>
  <circle cx="206" cy="63" r="4" fill="#dc2626"/>
  <text x="206" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">M</text>
  <line x1="74" y1="98" x2="206" y2="98" stroke="currentColor" stroke-width="1.1"/>
  <text x="140" y="112" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">b</text>
  <text x="42" y="34" font-size="12" font-weight="700" fill="#2563eb">+σ</text>
</svg>`;

const SVG_GE_RIGHT_WIRE = `
<svg viewBox="0 0 230 155" class="question-svg" style="max-width:230px" aria-label="Dây dẫn dài vô hạn uốn góc vuông">
  <line x1="44" y1="132" x2="44" y2="18" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="44,12 39,22 49,22" fill="#b45309"/>
  <line x1="44" y1="132" x2="202" y2="132" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="130,132 120,127 120,137" fill="#b45309"/>
  <text x="30" y="144" font-size="12" font-weight="700" fill="currentColor">O</text>
  <text x="26" y="32" font-size="12" font-weight="700" fill="#b45309">I</text>
  <!-- Point A on Ox -->
  <circle cx="96" cy="132" r="3.8" fill="#2563eb"/>
  <text x="96" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">A</text>
  <!-- Bisector and Point B -->
  <line x1="44" y1="132" x2="154" y2="22" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="128" cy="48" r="4" fill="#dc2626"/>
  <text x="140" y="52" font-size="12" font-weight="700" fill="#dc2626">B</text>
  <text x="64" y="124" font-size="11" fill="currentColor">45°</text>
</svg>`;

const SVG_GE_COAX = `
<svg viewBox="0 0 210 150" class="question-svg" style="max-width:210px" aria-label="Tiết diện cáp đồng trục">
  <circle cx="105" cy="75" r="56" fill="#0d9488" fill-opacity="0.08" stroke="#0d9488" stroke-width="3"/>
  <circle cx="105" cy="75" r="14" fill="#dc2626" fill-opacity="0.25" stroke="#dc2626" stroke-width="2"/>
  <circle cx="105" cy="75" r="2.6" fill="#dc2626"/>
  <line x1="105" y1="75" x2="119" y2="75" stroke="#dc2626" stroke-width="1.3"/>
  <text x="115" y="69" font-size="10" font-weight="700" fill="#dc2626">R₁</text>
  <line x1="105" y1="75" x2="145" y2="35" stroke="#0d9488" stroke-width="1.3"/>
  <text x="134" y="56" font-size="11" font-weight="700" fill="#0d9488">R₂</text>
  <text x="167" y="42" font-size="11" fill="#0d9488">⊗ I</text>
  <text x="72" y="80" font-size="11" fill="#dc2626">⊙ I</text>
</svg>`;

const SVG_GE_WIRE_LOOP = `
<svg viewBox="0 0 240 155" class="question-svg" style="max-width:240px" aria-label="Khung dây hình vuông cạnh dòng điện thẳng dài">
  <line x1="42" y1="14" x2="42" y2="142" stroke="#dc2626" stroke-width="3.2"/>
  <polygon points="42,14 37,24 47,24" fill="#dc2626"/>
  <text x="22" y="34" font-size="12" font-weight="700" fill="#dc2626">I₁</text>
  <!-- Axis -->
  <line x1="142" y1="14" x2="142" y2="142" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.65"/>
  <!-- Square loop -->
  <rect x="102" y="38" width="80" height="80" fill="#3b82f6" fill-opacity="0.1" stroke="#2563eb" stroke-width="2.2"/>
  <polygon points="102,72 98,80 106,80" fill="#2563eb"/>
  <polygon points="182,84 178,76 186,76" fill="#2563eb"/>
  <text x="190" y="64" font-size="12" font-weight="700" fill="#2563eb">I₂</text>
  <text x="142" y="32" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">a</text>
  <!-- Distance b -->
  <line x1="42" y1="130" x2="142" y2="130" stroke="currentColor" stroke-width="1.1"/>
  <text x="92" y="143" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">b</text>
</svg>`;

// Danh mục 75 bài tập định hướng trong 5 bộ slide của TS. Đỗ Phúc Hải
window.GUIDED_CATALOG = [
  {
    chapter: "Chương 1 — Điện trường tĩnh (19 bài)",
    color: "#b91c1c",
    slideFile: "Chương 1 VLDC II DP Hai",
    items: [
      { code: "1.5", topic: "Hai quả cầu treo nhúng trong dầu điện môi ($\\rho = \\frac{\\varepsilon}{\\varepsilon - 1}\\rho_1$)", hot: false },
      { code: "1.9", topic: "Lực tác dụng lên $q$ tại tâm nửa vòng xuyến ($F = \\frac{Qq}{2\\pi^2\\varepsilon_0 r_0^2}$)", hot: true, examTag: "CK 20241" },
      { code: "1.11", topic: "Tìm điểm điện trường triệt tiêu giữa hai điện tích điểm", hot: true, examTag: "GK 2025.1 • CK 20232 & 20241" },
      { code: "1.12", topic: "Điện trường tại tâm lục giác đều (6 đỉnh cùng dấu / xen kẽ / liên tiếp)", hot: false },
      { code: "1.13", topic: "Quả cầu treo lệch góc $\\alpha$ cạnh mặt phẳng vô hạn tích điện $\\sigma$", hot: false },
      { code: "1.16", topic: "Điện trường trên trung trực thanh tích điện đều chiều dài $l$", hot: false },
      { code: "1.17", topic: "Mặt phẳng vô hạn $\\sigma$ khoét lỗ tròn bán kính $a$ (nguyên lý chồng chất)", hot: false },
      { code: "1.18", topic: "Định lý O–G tìm lực của dây dài tác dụng lên hạt bụi", hot: false },
      { code: "1.19", topic: "So sánh lực tác dụng của mặt phẳng vô hạn lên 2 thanh đặt $\\parallel$ và $\\perp$", hot: false },
      { code: "1.22", topic: "Điện trường giữa hai dây dẫn hình trụ song song đặt hiệu điện thế $U$", hot: false },
      { code: "1.24", topic: "Công dịch chuyển điện tích từ gần mặt cầu tích điện $\\sigma$ ra xa vô cực", hot: false },
      { code: "1.26", topic: "Công dịch chuyển điện tích theo đường sức của dây thẳng dài ($A = \\frac{q\\lambda}{2\\pi\\varepsilon_0}\\ln\\frac{r_1}{r_2}$)", hot: false },
      { code: "1.29", topic: "Điện thế trên trục đĩa tròn tích điện đều: $V = \\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{R^2+h^2}-h)$", hot: false },
      { code: "1.32", topic: "Hiệu điện thế $U_{AB}$ giữa hai đỉnh hình chữ nhật khi đặt $q_1, q_2$ ở $C, D$", hot: false },
      { code: "1.33", topic: "Công dịch chuyển điện tích $q$ trong trường của hệ hai điện tích điểm", hot: true, examTag: "TL 20241" },
      { code: "1.34", topic: "Hạt bụi rơi có lực cản không khí $F_c = kv$ giữa hai bản phẳng nằm ngang", hot: false },
      { code: "1.35", topic: "Tính chất mặt đẳng thế trên hai đường tròn đồng tâm quanh $q$", hot: true, examTag: "CK 20232 & 20241" },
      { code: "1.38", topic: "Quả cầu tích điện đều mật độ khối $\\rho$: tìm $E(r)$ và $U$ giữa $a/2$ và $a$", hot: true, examTag: "GK 2025.1 • CK 20232" },
      { code: "1.39", topic: "Hai mặt trụ đồng trục đặt hiệu điện thế $U$: tìm $\\lambda, \\sigma_1, \\sigma_2, E(r)$", hot: false }
    ]
  },
  {
    chapter: "Chương 2 & 3 — Vật dẫn & Điện môi (11 bài)",
    color: "#c2410c",
    slideFile: "Chương 2+3 BT VLDC II DP Hai",
    items: [
      { code: "2.1", topic: "Hai mặt cầu kim loại đồng tâm mang $Q_1, Q_2$: lập bảng $E(r)$ và $V(r)$", hot: true, examTag: "CK 20241 (3 câu liền)" },
      { code: "2.3", topic: "Hai quả cầu kim loại cách nhau $a$, biết $V_1, V_2$ tìm $Q_1, Q_2$", hot: false },
      { code: "2.4", topic: "Hai quả cầu treo đẩy nhau biết lực căng dây $T$: tìm $q$ và điện thế $V$", hot: false },
      { code: "2.10", topic: "Tụ điện trụ hiệu điện thế $U_0$: tính vận tốc electron chuyển động từ $l_1 \\to l_2$", hot: false },
      { code: "2.12", topic: "Tụ điện cầu hiệu điện thế $U_0$: tính vận tốc electron chuyển động từ $r_1 \\to r_2$", hot: true, examTag: "CK 20232 (tụ cầu)" },
      { code: "2.15", topic: "Ghép nối tiếp hai tụ $C_1, C_2$: tìm $Q, U_1, U_2$", hot: false },
      { code: "3.3", topic: "Tụ phẳng chứa điện môi $\\varepsilon$: tìm $E$, mật độ tự do $\\sigma$ và liên kết $\\sigma'$", hot: true, examTag: "CK 20241 (cả 2 mã)" },
      { code: "3.6", topic: "Từ lực hút $F$ giữa hai bản tụ có thuỷ tinh $\\varepsilon$ suy ra mật độ liên kết $\\sigma'$", hot: false },
      { code: "3.7", topic: "Tụ điện cầu một nửa chứa điện môi $\\varepsilon$, một nửa không khí (ghép //)", hot: false },
      { code: "3.8", topic: "Tụ phẳng chèn tấm điện môi dày $d_1 < d$ song song bản tụ (ghép nối tiếp)", hot: false },
      { code: "3.10", topic: "Năng lượng điện trường bên trong & bên ngoài quả cầu tích điện đều; cắt đôi quả cầu", hot: true, examTag: "GK 2025.1" }
    ]
  },
  {
    chapter: "Chương 4 — Từ trường không đổi (20 bài)",
    color: "#0f766e",
    slideFile: "Chương 4 VLDC II DP Hai",
    items: [
      { code: "4.4", topic: "Ba dòng điện thẳng song song đồng phẳng: tìm điểm có $H = 0$", hot: false },
      { code: "4.5", topic: "Hai dòng điện thẳng dài vuông góc đồng phẳng: chồng chất $H$ tại $M_1, M_2$", hot: false },
      { code: "4.9", topic: "Khung dây hình thang cân mang dòng $I$: tìm $B$ tại giao điểm hai cạnh bên", hot: false },
      { code: "4.10", topic: "Dây dài vô hạn uốn góc vuông: tìm $H$ trên cạnh và trên đường phân giác", hot: true, examTag: "CK 20232" },
      { code: "4.13", topic: "Vòng dây tròn bán kính $R$: tính $B$ tại tâm và trên trục cách tâm $h$", hot: false },
      { code: "4.14", topic: "Vòng dây tròn nối nguồn tại $A, B$ bất kỳ (dây nối qua tâm) $\\Rightarrow H_O = 0$", hot: false },
      { code: "4.17", topic: "Hai vòng dây tròn đồng trục cùng chiều / ngược chiều: tính $B$ tại tâm và trung điểm", hot: false },
      { code: "4.20", topic: "Từ thông của dòng thẳng dài gửi qua khung dây vuông đặt cùng mặt phẳng", hot: false },
      { code: "4.21", topic: "Khung dây phẳng quay đều trong từ trường đều: biểu thức $\\Phi(t)$ và $\\Phi_{\\max}$", hot: false },
      { code: "4.23", topic: "Dây dẫn đặc hình trụ bán kính $R$: định lý Ampere tìm $H$ trong ($r < R$) và ngoài ($r > R$)", hot: true, examTag: "GK 2025.1 • CK 20241 (cả 2 mã)" },
      { code: "4.24", topic: "Cáp đồng trục dòng ngược chiều: tìm $B(r)$ và từ thông trên $1\\text{ m}$ dài", hot: false },
      { code: "4.29", topic: "Lực từ tác dụng lên dây dẫn uốn nửa vòng tròn trong từ trường đều ($F = 2IBR$)", hot: false },
      { code: "4.33", topic: "Lực tương tác giữa hai cuộn dây nhỏ đồng trục đặt xa nhau ($F = -\\partial W_t/\\partial l$)", hot: false },
      { code: "4.34", topic: "Khung vuông dòng $I_2$ cạnh dòng thẳng dài $I_1$: lực tổng hợp & công quay $180^\\circ$", hot: false },
      { code: "4.35", topic: "Công trên $1\\text{ m}$ dài để dịch chuyển hai dòng song song ra xa gấp đôi", hot: false },
      { code: "4.37", topic: "Thế năng $W_t = -\\vec{p}_m\\cdot\\vec{B}$ và công lực từ khi khung dây điện kế quay", hot: false },
      { code: "4.39", topic: "Electron gia tốc qua $U$ bay $\\perp \\vec{B}$: tìm $R$, chu kỳ $T$ và mômen động lượng $L$", hot: true, examTag: "CK 20241 (TN + TL)" },
      { code: "4.42", topic: "Hạt $\\alpha$ động năng $W_d$ (eV) bay $\\perp \\vec{B}$: tìm $F_L, R, T$", hot: true, examTag: "CK 20241" },
      { code: "4.44", topic: "Hạt gia tốc qua $U$ bay xiên góc $\\alpha$ với $\\vec{B}$ (quỹ đạo đinh ốc): tìm $R$ và bước $h$", hot: true, examTag: "CK 20232" },
      { code: "4.46", topic: "Bộ lọc vận tốc $\\vec{E} \\perp \\vec{B}$ để chùm hạt không bị lệch ($v = E/B$)", hot: true, examTag: "TL 20232 & 20241" }
    ]
  },
  {
    chapter: "Chương 5 — Cảm ứng điện từ (12 bài)",
    color: "#1d4ed8",
    slideFile: "Chương 5 VLDC II DP Hai",
    items: [
      { code: "5.3", topic: "Khung nhỏ $N_2$ quay đều tại tâm khung tròn lớn $N_1$: tìm $\\mathcal{E}_{c\\max}$", hot: false },
      { code: "5.4", topic: "Thanh dẫn dài $l$ trượt song song cạnh dòng thẳng dài vô hạn: $U = \\frac{\\mu_0 Iv}{2\\pi}\\ln\\frac{x_0+l}{x_0}$", hot: false },
      { code: "5.5", topic: "Suất điện động cảm ứng giữa hai đầu cánh máy bay cắt $B_\\perp$ Trái Đất", hot: true, examTag: "CK 20232" },
      { code: "5.6", topic: "Thanh kim loại dài $l$ quay quanh một đầu trong $\\vec{B}$ đều: $U = \\frac{1}{2}B\\omega l^2$", hot: false },
      { code: "5.7", topic: "Thanh kim loại quay quanh trục lệch tâm cách đầu $l_1$: $U = \\frac{1}{2}B\\omega l|l - 2l_1|$", hot: false },
      { code: "5.9", topic: "Đĩa kim loại Faraday quay đều khi $B = 0$ (quán tính e) và khi có $\\vec{B} \\perp$ đĩa", hot: false },
      { code: "5.10", topic: "Cuộn dây $N$ vòng quay đều trong $\\vec{B}$ đều: $\\mathcal{E}_c(t) = NBS\\omega\\sin(\\omega t + \\varphi)$", hot: false },
      { code: "5.12", topic: "Đo cảm ứng từ $B$ bằng cuộn dây nối điện kế xung kích ($q = NBS/R$)", hot: false },
      { code: "5.14", topic: "Ngắt khoá $K$ trong mạch tự cảm $RL$: dòng tắt dần $I(t) = I_0 e^{-(R+R_1)t/L}$", hot: false },
      { code: "5.16", topic: "Độ tự cảm $L$ của ống dây thẳng dài khi không có lõi và có lõi sắt $\\mu$", hot: true, examTag: "CK 20232" },
      { code: "5.17", topic: "Ống dây quấn sát nhau 1 lớp bằng dây đường kính $d$: tìm số vòng $N$", hot: false },
      { code: "5.23", topic: "Liên hệ giữa mật độ năng lượng từ $w_m$, độ tự cảm $L$ và dòng điện $I$", hot: false }
    ]
  },
  {
    chapter: "Chương 7, 8, 10 — Trường ĐT, Dao động & Sóng (13 bài)",
    color: "#6d28d9",
    slideFile: "Chương 7,8,10 VLDC II DP Hai",
    items: [
      { code: "7.5", topic: "Mật độ dòng điện dịch cực đại bên trong dây đồng mang dòng xoay chiều", hot: false },
      { code: "7.6", topic: "Tỉ số $j_{\\max} / j_{d\\max}$ trong kim loại ở tần số cao suy ra chu kỳ $T$", hot: false },
      { code: "7.7", topic: "Mật độ dòng điện dịch trong tụ phẳng mắc điện áp xoay chiều $U_0\\cos\\omega t$", hot: true, examTag: "CK 20241 (11206)" },
      { code: "8.23", topic: "Viết phương trình $q(t), i(t)$, năng lượng và tần số mạch dao động $LC$", hot: false },
      { code: "8.24", topic: "Từ phương trình $q(t)$ và $L$ suy ra $T, C, i(t)$ và năng lượng điện từ $W$", hot: false },
      { code: "8.25", topic: "Từ thông cực đại gửi qua 1 vòng dây của cuộn cảm trong mạch $LC$", hot: false },
      { code: "8.26", topic: "Chu kỳ và độ giảm biên độ điện áp sau 1 chu kỳ của mạch tắt dần $RLC$", hot: false },
      { code: "8.27", topic: "Từ giảm lượng loga $\\delta$ tính thời gian năng lượng mạch giảm đi $99\\%$", hot: false },
      { code: "8.28", topic: "Biên độ dòng điện dao động cưỡng bức trong mạch $RLC$ nối tiếp", hot: false },
      { code: "8.29", topic: "Công suất cần cung cấp bù nhiệt Jun–Lenz để duy trì dao động $U_0$", hot: false },
      { code: "8.30", topic: "Điều kiện xảy ra dao động tắt dần ($R < 2\\sqrt{L/C}$) khi ghép tụ // và nối tiếp", hot: false },
      { code: "10.20", topic: "Tính bước sóng điện từ $\\lambda = 2\\pi c\\sqrt{LC}$ do mạch $LC$ phát ra", hot: false },
      { code: "10.21", topic: "Cộng hưởng thu sóng bước sóng $\\lambda$ để xác định hằng số điện môi $\\varepsilon$ trong tụ", hot: false }
    ]
  }
];

// 12 Câu Ôn Tự Luận chuẩn cấu trúc 4 ý (a, b, c, d) biên soạn từ Bài tập định hướng Slide
window.GUIDED_ESSAYS = [
  {
    id: "ge-01",
    chapterGroup: "ch1",
    chapterLabel: "Chương 1",
    slideRefs: "ĐH 1.5 & 1.13",
    title: "Bài 1: Cân bằng quả cầu tích điện treo dây & Ảnh hưởng của môi trường điện môi",
    prompt: [
      "Một quả cầu nhỏ khối lượng $m = 2{,}0\\text{ g}$, mang điện tích dương $q = 4{,}905\\text{ nC}$ được treo bằng sợi dây mảnh cách điện cạnh một mặt phẳng thẳng đứng rộng vô hạn tích điện đều cùng dấu với mật độ $\\sigma = 3{,}544\\cdot 10^{-5}\\text{ C/m}^2$ trong không khí.",
      "a) Tính cường độ điện trường do mặt phẳng rộng vô hạn gây ra và vẽ/nêu các lực tác dụng lên quả cầu.",
      "b) Tìm góc lệch $\\alpha$ của sợi dây so với phương thẳng đứng khi quả cầu cân bằng ($g = 9{,}81\\text{ m/s}^2$).",
      "c) Bây giờ bỏ mặt phẳng đi, treo hai quả cầu giống hệt nhau (cùng bán kính, cùng khối lượng riêng $\\rho$, cùng điện tích) vào chung một điểm treo. Khi nhúng toàn bộ hệ ngập vào dầu hoả ($\\rho_1 = 800\\text{ kg/m}^3$, hằng số điện môi $\\varepsilon = 2{,}0$), góc lệch giữa hai dây treo không thay đổi so với khi ở trong không khí. Tìm khối lượng riêng $\\rho$ của quả cầu."
    ],
    hint: "Ý a, b: chiếu phương trình $\\vec{P} + \\vec{T} + \\vec{F}_e = \\vec{0}$ lên phương ngang và thẳng đứng để rút ra $\\tan\\alpha = F_e / P$. Ý c: khi nhúng vào dầu, lực điện giảm $\\varepsilon$ lần ($F' = F/\\varepsilon$) đồng thời xuất hiện thêm lực đẩy Archimedes $F_A = \\rho_1 V g$ hướng lên làm giảm trọng lượng hiệu dụng còn $(\\rho - \\rho_1)Vg$.",
    solution: [
      "a) Điện trường của mặt phẳng rộng vô hạn trong không khí là điện trường đều vuông góc với mặt phẳng: $E = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{3{,}544\\cdot 10^{-5}}{2\\cdot 8{,}86\\cdot 10^{-12}} = 2{,}00\\cdot 10^{6}\\text{ V/m}$. Quả cầu chịu 3 lực: trọng lực $\\vec{P}$ hướng xuống, lực điện $\\vec{F}_e = q\\vec{E}$ hướng ngang ra xa mặt phẳng và lực căng dây $\\vec{T}$.",
      "b) Điều kiện cân bằng: $T\\sin\\alpha = qE$ và $T\\cos\\alpha = mg \\implies \\tan\\alpha = \\dfrac{qE}{mg} = \\dfrac{4{,}905\\cdot 10^{-9}\\cdot 2{,}00\\cdot 10^6}{2{,}0\\cdot 10^{-3}\\cdot 9{,}81} = 0{,}500 \\implies \\alpha \\approx 26{,}6^\\circ$.",
      "c) Trong không khí: $\\tan\\alpha = \\dfrac{F}{\\rho V g}$. Trong dầu: $\\tan\\alpha' = \\dfrac{F/\\varepsilon}{(\\rho - \\rho_1)Vg}$. Vì $\\alpha' = \\alpha$ nên $\\rho V g = \\varepsilon(\\rho - \\rho_1)Vg \\implies \\rho = \\dfrac{\\varepsilon}{\\varepsilon - 1}\\rho_1 = \\dfrac{2{,}0}{2{,}0 - 1}\\cdot 800 = 1600\\text{ kg/m}^3$."
    ]
  },
  {
    id: "ge-02",
    chapterGroup: "ch1",
    chapterLabel: "Chương 1",
    slideRefs: "ĐH 1.17 & 1.29",
    title: "Bài 2: Đĩa tròn tích điện đều & Mặt phẳng rộng vô hạn khoét lỗ tròn",
    diagram: SVG_GE_PLANE_HOLE,
    prompt: [
      "Cho một đĩa tròn mỏng bán kính $a = 8{,}0\\text{ cm}$ tích điện đều với mật độ điện mặt $\\sigma = 1{,}772\\cdot 10^{-7}\\text{ C/m}^2$ đặt trong không khí. Xét điểm $M$ nằm trên trục của đĩa và cách tâm đĩa một khoảng $b = 6{,}0\\text{ cm}$.",
      "a) Chia đĩa thành các hình vành khăn mảnh bán kính $x$, bề rộng $dx$ để thiết lập công thức tính điện thế $V_M$ tại $M$ (chọn $V(\\infty) = 0$) và tính giá trị bằng số.",
      "b) Từ biểu thức $V(b)$, lấy đạo hàm $E = -\\dfrac{dV}{db}$ để suy ra cường độ điện trường của đĩa tại $M$ và tính số.",
      "c) Thay đĩa trên bằng một mặt phẳng rộng vô hạn tích điện đều cùng mật độ $\\sigma$ nhưng bị khoét một lỗ tròn bán kính $a = 8{,}0\\text{ cm}$ ở giữa. Dùng nguyên lý chồng chất điện trường, tính cường độ điện trường tại điểm $M$ cách tâm lỗ đoạn $b = 6{,}0\\text{ cm}$."
    ],
    hint: "Vành khăn bán kính $x$, diện tích $dS = 2\\pi x\\,dx$ có mọi điểm cách $M$ cùng khoảng $\\sqrt{x^2 + b^2}$. Ở câu c: Mặt phẳng có lỗ = Mặt phẳng nguyên vẹn $(+\\sigma)$ chồng chất với đĩa tròn bán kính $a$ mang điện $(-\\sigma)$!",
    solution: [
      "a) $dq = \\sigma\\cdot 2\\pi x\\,dx \\implies dV = \\dfrac{\\sigma x\\,dx}{2\\varepsilon_0\\sqrt{x^2 + b^2}}$. Tích phân từ $0$ đến $a$: $V_M = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{a^2 + b^2} - b\\right) = \\dfrac{1{,}772\\cdot 10^{-7}}{2\\cdot 8{,}86\\cdot 10^{-12}}(0{,}10 - 0{,}06) = 10^{4}\\cdot 0{,}04 = 400\\text{ V}$.",
      "b) $E_{\\text{đĩa}} = -\\dfrac{dV}{db} = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{b}{\\sqrt{a^2 + b^2}}\\right) = 10^{4}\\left(1 - \\dfrac{6}{10}\\right) = 4000\\text{ V/m}$.",
      "c) Theo nguyên lý chồng chất: $\\vec{E}_{\\text{lỗ}} = \\vec{E}_{\\text{phẳng}}(+\\sigma) + \\vec{E}_{\\text{đĩa}}(-\\sigma)$. Về độ lớn: $E_{\\text{lỗ}} = \\dfrac{\\sigma}{2\\varepsilon_0} - E_{\\text{đĩa}} = \\dfrac{\\sigma b}{2\\varepsilon_0\\sqrt{a^2 + b^2}} = 10^4 - 4000 = 6000\\text{ V/m}$."
    ]
  },
  {
    id: "ge-03",
    chapterGroup: "ch1",
    chapterLabel: "Chương 1",
    slideRefs: "ĐH 1.38",
    title: "Bài 3: Khối cầu tích điện đều theo thể tích (Định lý O–G & Hiệu điện thế)",
    prompt: [
      "Một quả cầu bán kính $a = 6{,}0\\text{ cm}$, hằng số điện môi $\\varepsilon = 1$, được tích điện đều trong khắp thể tích với mật độ điện tích khối $\\rho = 5{,}316\\cdot 10^{-6}\\text{ C/m}^3$ (bên ngoài là không khí).",
      "a) Dùng định lý Ostrogradski–Gauss, thiết lập biểu thức cường độ điện trường $E(r)$ tại điểm bên trong ($r < a$) và bên ngoài ($r > a$) quả cầu theo $\\rho, a, r, \\varepsilon_0$.",
      "b) Tính độ lớn cường độ điện trường tại điểm $M_1$ cách tâm $r_1 = 3{,}0\\text{ cm}$ và điểm $M_2$ cách tâm $r_2 = 12{,}0\\text{ cm}$.",
      "c) Tính hiệu điện thế giữa điểm cách tâm $a/2 = 3{,}0\\text{ cm}$ và bề mặt quả cầu ($r = a = 6{,}0\\text{ cm}$)."
    ],
    hint: "Chọn mặt cầu Gauss đồng tâm bán kính $r$. Chú ý khi $r < a$, điện tích nằm trong mặt Gauss chỉ là $q(r) = \\rho\\cdot\\frac{4}{3}\\pi r^3$; khi $r > a$ toàn bộ điện tích $Q = \\rho\\cdot\\frac{4}{3}\\pi a^3$ nằm trong mặt Gauss.",
    solution: [
      "a) Do đối xứng cầu, $\\Phi_D = D\\cdot 4\\pi r^2 = \\varepsilon_0 E\\cdot 4\\pi r^2$:<br>• Với $r < a$: $\\varepsilon_0 E\\cdot 4\\pi r^2 = \\rho\\dfrac{4}{3}\\pi r^3 \\implies E_{\\text{trong}}(r) = \\dfrac{\\rho r}{3\\varepsilon_0}$ (tăng tuyến tính theo $r$).<br>• Với $r \\ge a$: $\\varepsilon_0 E\\cdot 4\\pi r^2 = \\rho\\dfrac{4}{3}\\pi a^3 \\implies E_{\\text{ngoài}}(r) = \\dfrac{\\rho a^3}{3\\varepsilon_0 r^2}$.",
      "b) Thay số:<br>• Tại $r_1 = 0{,}03\\text{ m} < a$: $E_1 = \\dfrac{5{,}316\\cdot 10^{-6}\\cdot 0{,}03}{3\\cdot 8{,}86\\cdot 10^{-12}} = 6000\\text{ V/m}$.<br>• Tại $r_2 = 0{,}12\\text{ m} = 2a$: $E_2 = \\dfrac{\\rho a}{3\\varepsilon_0\\cdot 4} = \\dfrac{5{,}316\\cdot 10^{-6}\\cdot 0{,}06}{12\\cdot 8{,}86\\cdot 10^{-12}} = 3000\\text{ V/m}$.",
      "c) $U = V(a/2) - V(a) = \\displaystyle\\int_{a/2}^{a} \\dfrac{\\rho r}{3\\varepsilon_0}\\,dr = \\dfrac{\\rho}{6\\varepsilon_0}\\left(a^2 - \\dfrac{a^2}{4}\\right) = \\dfrac{\\rho a^2}{8\\varepsilon_0} = \\dfrac{5{,}316\\cdot 10^{-6}\\cdot 0{,}06^2}{8\\cdot 8{,}86\\cdot 10^{-12}} = 270\\text{ V}$."
    ]
  },
  {
    id: "ge-04",
    chapterGroup: "ch23",
    chapterLabel: "Chương 2",
    slideRefs: "ĐH 2.1 & 2.12",
    title: "Bài 4: Hệ hai mặt cầu kim loại đồng tâm & Chuyển động của electron",
    prompt: [
      "Cho hai mặt cầu kim loại mỏng đồng tâm $O$ đặt trong không khí có bán kính $R_1 = 2{,}0\\text{ cm}$ và $R_2 = 6{,}0\\text{ cm}$, tích điện tương ứng $Q_1 = +4{,}0\\text{ nC}$ và $Q_2 = -6{,}0\\text{ nC}$.",
      "a) Viết công thức điện thế do một mặt cầu kim loại bán kính $R$, điện tích $Q$ gây ra tại điểm trong lòng ($r < R$) và bên ngoài ($r > R$) mặt cầu.",
      "b) Tính cường độ điện trường $E$ và điện thế $V$ tổng hợp tại 3 vị trí cách tâm $O$ lần lượt: $r_A = 1{,}0\\text{ cm}$, $r_B = 4{,}0\\text{ cm}$ và $r_C = 10{,}0\\text{ cm}$.",
      "c) Nếu nối hai mặt cầu vào nguồn điện sao cho chúng trở thành tụ điện cầu có hiệu điện thế $U_0 = 910\\text{ V}$ (bản trong dương, bản ngoài âm), tính vận tốc của một electron xuất phát từ nghỉ tại bản ngoài ($6{,}0\\text{ cm}$) khi bay tới vị trí cách tâm $3{,}0\\text{ cm}$."
    ],
    hint: "Với mặt cầu kim loại: $E_{\\text{trong}} = 0$, nhưng $V_{\\text{trong}} = \\dfrac{kQ}{R} = \\text{const} \\neq 0$! Dùng chồng chất $V = V_1 + V_2$ cho từng vùng.",
    solution: [
      "a) Với 1 mặt cầu kim loại: khi $r \\le R$ thì $V = \\dfrac{Q}{4\\pi\\varepsilon_0 R}$; khi $r > R$ thì $V = \\dfrac{Q}{4\\pi\\varepsilon_0 r}$ (với $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 8{,}99\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).",
      "b) Áp dụng định lý O–G và chồng chất điện thế:<br>• Tại $r_A = 1\\text{ cm} < R_1$: $E_A = 0$; $V_A = k\\left(\\dfrac{Q_1}{R_1} + \\dfrac{Q_2}{R_2}\\right) \\approx 8{,}99\\cdot 10^9(200 - 100)\\cdot 10^{-9} \\approx 899\\text{ V}$.<br>• Tại $r_B = 4\\text{ cm}$ ($R_1 < r_B < R_2$): $E_B = \\dfrac{k|Q_1|}{r_B^2} \\approx 22{,}5\\text{ kV/m}$; $V_B = k\\left(\\dfrac{Q_1}{r_B} + \\dfrac{Q_2}{R_2}\\right) = 8{,}99\\cdot 10^9(100 - 100)\\cdot 10^{-9} = 0\\text{ V}$!<br>• Tại $r_C = 10\\text{ cm} > R_2$: $E_C = \\dfrac{k|Q_1 + Q_2|}{r_C^2} \\approx 1{,}80\\text{ kV/m}$; $V_C = \\dfrac{k(Q_1 + Q_2)}{r_C} \\approx -180\\text{ V}$.",
      "c) Trong tụ cầu: $E(r) = \\dfrac{U_0 R_1 R_2}{(R_2 - R_1)r^2} \\implies \\Delta U = U_0\\dfrac{R_1 R_2}{R_2 - R_1}\\left(\\dfrac{1}{0{,}03} - \\dfrac{1}{0{,}06}\\right) = 910\\cdot\\dfrac{2\\cdot 6}{4}\\cdot\\dfrac{1}{6} = 455\\text{ V}$. Vận tốc electron: $v = \\sqrt{\\dfrac{2|e|\\Delta U}{m_e}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 455}{9{,}10\\cdot 10^{-31}}} \\approx 1{,}26\\cdot 10^{7}\\text{ m/s}$."
    ]
  },
  {
    id: "ge-05",
    chapterGroup: "ch23",
    chapterLabel: "Chương 2",
    slideRefs: "ĐH 1.39 & 2.10",
    title: "Bài 5: Tụ điện trụ đồng trục & Gia tốc electron trong điện trường trụ",
    prompt: [
      "Đặt hiệu điện thế $U_0 = 1820\\text{ V}$ giữa hai mặt trụ kim loại mỏng dài đồng trục đặt trong không khí có bán kính $r_1 = 2{,}0\\text{ cm}$ (bản dương) và $r_2 = 8{,}0\\text{ cm}$ (bản âm).",
      "a) Tính điện tích trên một mét chiều dài ($\\lambda$) của mặt trụ trong và mật độ điện mặt $\\sigma_1$ trên mặt trụ trong.",
      "b) Thiết lập biểu thức cường độ điện trường $E(r)$ theo $U_0, r_1, r_2, r$ và tính $E$ tại điểm cách trục $r = 4{,}0\\text{ cm}$.",
      "c) Một electron bắt đầu chuyển động không vận tốc đầu từ vị trí cách trục $l_2 = 4{,}0\\text{ cm}$ về phía bản dương tới vị trí cách trục $l_1 = 2{,}0\\text{ cm}$. Tính vận tốc của electron khi tới $l_1$."
    ],
    hint: "Giữa hai mặt trụ: $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} \\implies U_0 = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_2}{r_1}$. Khử $\\lambda$ sẽ được $E(r) = \\dfrac{U_0}{r\\ln(r_2/r_1)}$ rất gọn!",
    solution: [
      "a) Từ $U_0 = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_2}{r_1} \\implies \\lambda = \\dfrac{2\\pi\\varepsilon_0 U_0}{\\ln(8/2)} = \\dfrac{2\\cdot 3{,}14\\cdot 8{,}86\\cdot 10^{-12}\\cdot 1820}{\\ln 4} \\approx 7{,}30\\cdot 10^{-8}\\text{ C/m}$.<br>Mật độ điện mặt trên trụ trong: $\\sigma_1 = \\dfrac{\\lambda}{2\\pi r_1} = \\dfrac{7{,}30\\cdot 10^{-8}}{2\\cdot 3{,}14\\cdot 0{,}02} \\approx 5{,}82\\cdot 10^{-7}\\text{ C/m}^2$.",
      "b) Thay $\\lambda$ vào $E(r)$: $E(r) = \\dfrac{U_0}{r\\ln(r_2/r_1)}$. Tại $r = 0{,}04\\text{ m}$: $E = \\dfrac{1820}{0{,}04\\cdot\\ln 4} \\approx 3{,}28\\cdot 10^{4}\\text{ V/m}$.",
      "c) Hiệu điện thế electron đi qua: $\\Delta U = \\displaystyle\\int_{0{,}02}^{0{,}04} \\dfrac{U_0\\,dr}{r\\ln 4} = U_0\\dfrac{\\ln 2}{\\ln 4} = \\dfrac{U_0}{2} = 910\\text{ V}$.<br>Bảo toàn năng lượng: $v = \\sqrt{\\dfrac{2|e|\\Delta U}{m_e}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 910}{9{,}10\\cdot 10^{-31}}} \\approx 1{,}79\\cdot 10^{7}\\text{ m/s}$."
    ]
  },
  {
    id: "ge-06",
    chapterGroup: "ch23",
    chapterLabel: "Chương 3",
    slideRefs: "ĐH 3.3, 3.6 & 3.8",
    title: "Bài 6: Phân cực điện môi trong tụ phẳng, Điện tích liên kết & Lực hút hai bản tụ",
    prompt: [
      "Một tụ điện phẳng có diện tích mỗi bản $S = 100\\text{ cm}^2$, khoảng cách giữa hai bản $d = 4{,}0\\text{ mm}$.",
      "a) Ban đầu đưa một tấm điện môi phẳng dày $d_1 = 2{,}0\\text{ mm}$, hằng số điện môi $\\varepsilon = 4{,}0$, diện tích $S$ vào song song giữa hai bản tụ (phần còn lại là không khí). Tính điện dung của tụ khi đó.",
      "b) Bây giờ lấp đầy toàn bộ khoảng không gian giữa hai bản tụ bằng chất điện môi $\\varepsilon = 4{,}0$ và đặt vào hai bản hiệu điện thế $U = 800\\text{ V}$. Tính cường độ điện trường $E$, mật độ điện tích tự do $\\sigma$ trên bản tụ và mật độ điện tích liên kết $\\sigma'$ trên bề mặt điện môi.",
      "c) Tính lực hút tĩnh điện $F$ giữa hai bản tụ trong trường hợp câu b)."
    ],
    hint: "Câu a: coi như 2 tụ mắc nối tiếp (không khí dày $d - d_1$ và điện môi dày $d_1$). Câu c: bản tụ dương nằm trong điện trường $E_1 = E/2$ chỉ do bản kia (cùng lớp điện môi) gây ra, hoặc dùng năng lượng $F = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 S$.",
    solution: [
      "a) Ghép nối tiếp: $C = \\dfrac{\\varepsilon_0 S}{(d - d_1) + d_1/\\varepsilon} = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 0{,}01}{0{,}002 + 0{,}002/4} = 3{,}544\\cdot 10^{-11}\\text{ F} = 35{,}44\\text{ pF}$.",
      "b) Khi lấp đầy $\\varepsilon = 4{,}0$:<br>• $E = \\dfrac{U}{d} = \\dfrac{800}{4{,}0\\cdot 10^{-3}} = 2{,}00\\cdot 10^{5}\\text{ V/m}$.<br>• Mật độ tự do trên bản tụ: $\\sigma = D = \\varepsilon_0\\varepsilon E = 8{,}86\\cdot 10^{-12}\\cdot 4\\cdot 2\\cdot 10^5 = 7{,}09\\cdot 10^{-6}\\text{ C/m}^2$.<br>• Mật độ liên kết trên điện môi: $\\sigma' = (\\varepsilon - 1)\\varepsilon_0 E = 3\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2\\cdot 10^5 = 5{,}32\\cdot 10^{-6}\\text{ C/m}^2$.",
      "c) Lực hút giữa hai bản tụ: $F = \\dfrac{1}{2}QE = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 S = 0{,}5\\cdot 4\\cdot 8{,}86\\cdot 10^{-12}\\cdot (2\\cdot 10^5)^2\\cdot 0{,}01 \\approx 7{,}09\\cdot 10^{-3}\\text{ N} = 7{,}09\\text{ mN}$."
    ]
  },
  {
    id: "ge-07",
    chapterGroup: "ch4",
    chapterLabel: "Chương 4",
    slideRefs: "ĐH 4.10",
    title: "Bài 7: Từ trường của dây dẫn dài vô hạn uốn thành góc vuông",
    diagram: SVG_GE_RIGHT_WIRE,
    prompt: [
      "Một dây dẫn mảnh dài vô hạn được uốn thành một góc vuông $xOy$ tại đỉnh $O$, mang dòng điện không đổi $I = 15\\text{ A}$ chạy từ $\\infty$ dọc theo trục $yO$ đến $O$ rồi rẽ sang tia $Ox$ ra $\\infty$.",
      "a) Viết công thức tổng quát tính cường độ từ trường $H$ do một đoạn dòng điện thẳng hữu hạn gây ra tại điểm cách đường chứa dây một khoảng $d$ (theo các góc $\\theta_1, \\theta_2$).",
      "b) Tìm phương, chiều và độ lớn cường độ từ trường tại điểm $A$ nằm trên cạnh $Ox$, cách đỉnh $O$ một đoạn $OA = 3{,}0\\text{ cm}$.",
      "c) Tìm cường độ từ trường tổng hợp tại điểm $B$ nằm trên đường phân giác trong của góc vuông $xOy$ và cách đỉnh $O$ một đoạn $OB = 10{,}0\\text{ cm}$."
    ],
    hint: "Điểm $A$ nằm ngay trên đường chứa tia $Ox$ nên dòng trên tia $Ox$ không gây từ trường tại $A$! Chỉ còn nửa dây thẳng $yO$ ($\\theta_1 = 0^\\circ, \\theta_2 = 90^\\circ$ hoặc ngược lại). Với điểm $B$: $d = OB\\sin 45^\\circ$, hai nhánh gây từ trường CÙNG CHIỀU!",
    solution: [
      "a) Theo định luật Biot–Savart–Laplace: $H = \\dfrac{I}{4\\pi d}(\\cos\\theta_1 - \\cos\\theta_2)$.",
      "b) Dòng trên nhánh $Ox$ đi qua $A$ nên $H_{Ox}(A) = 0$. Nhánh nửa vô hạn $yO$ có $d = OA = 0{,}03\\text{ m}$, $\\theta_1 = 0^\\circ$ (ở $\\infty$) và $\\theta_2 = 90^\\circ$ (tại $O$):<br>$H_A = \\dfrac{I}{4\\pi\\cdot OA}(\\cos 0^\\circ - \\cos 90^\\circ) = \\dfrac{15}{4\\cdot 3{,}14\\cdot 0{,}03} \\approx 39{,}8\\text{ A/m}$ (vuông góc mặt phẳng $xOy$).",
      "c) Tại $B$ trên phân giác: khoảng cách tới mỗi cạnh là $d = OB\\sin 45^\\circ = \\dfrac{0{,}10}{\\sqrt{2}}\\text{ m}$. Theo quy tắc nắm tay phải, hai nhánh $yO$ và $Ox$ gây ra $\\vec{H}_1, \\vec{H}_2$ cùng chiều nhau và cùng độ lớn ($\\cos 0^\\circ - \\cos 135^\\circ = 1 + \\frac{\\sqrt{2}}{2}$):<br>$H_B = 2\\cdot\\dfrac{I}{4\\pi d}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{2\\cdot 15\\sqrt{2}}{4\\cdot 3{,}14\\cdot 0{,}10}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right) \\approx 57{,}7\\text{ A/m}$."
    ]
  },
  {
    id: "ge-08",
    chapterGroup: "ch4",
    chapterLabel: "Chương 4",
    slideRefs: "ĐH 4.23 & 4.24",
    title: "Bài 8: Cáp đồng trục (Định lý Ampere về dòng toàn phần & Từ thông)",
    diagram: SVG_GE_COAX,
    prompt: [
      "Một cáp đồng trục dài vô hạn gồm dây dẫn đặc hình trụ ở tâm có bán kính $R_1 = 2{,}0\\text{ mm}$ và vỏ trụ mỏng đồng trục bán kính $R_2 = 4{,}0\\text{ cm}$. Dòng điện $I = 12{,}0\\text{ A}$ phân bố đều trên tiết diện dây dẫn đặc bên trong và chạy ngược chiều trở về qua vỏ trụ mỏng bên ngoài ($\\mu = 1$).",
      "a) Dùng định lý Ampere, tìm biểu thức và giá trị cảm ứng từ $B$ tại điểm $M_1$ nằm bên trong lõi đặc cách trục $r_1 = 1{,}0\\text{ mm}$.",
      "b) Tìm cảm ứng từ tại điểm $M_2$ nằm trong khoảng giữa dây và vỏ ($r_2 = 1{,}0\\text{ cm}$) và điểm $M_3$ nằm ngoài vỏ cáp ($r_3 = 5{,}0\\text{ cm}$).",
      "c) Tính từ thông gửi qua khoảng không gian giữa lõi và vỏ ($R_1 < r < R_2$) trên một đơn vị chiều dài ($l = 1\\text{ m}$) của cáp."
    ],
    hint: "Vẽ đường tròn Ampere tâm $O$ bán kính $r$: khi $r < R_1$, dòng điện bị bao quanh chỉ chiếm tỉ lệ diện tích $I' = I\\frac{r^2}{R_1^2}$; khi $r > R_2$, tổng đại số dòng điện xuyên qua đường tròn bằng $I - I = 0$!",
    solution: [
      "a) Áp dụng $\\oint \\vec{H}\\cdot d\\vec{l} = H\\cdot 2\\pi r = \\sum I$.<br>Tại $r_1 = 1{,}0\\text{ mm} < R_1$: $H_1\\cdot 2\\pi r_1 = I\\dfrac{r_1^2}{R_1^2} \\implies B_1 = \\dfrac{\\mu_0 I r_1}{2\\pi R_1^2} = \\dfrac{2\\cdot 10^{-7}\\cdot 12\\cdot 0{,}001}{0{,}002^2} = 6{,}0\\cdot 10^{-4}\\text{ T} = 0{,}60\\text{ mT}$.",
      "b) • Tại $r_2 = 1{,}0\\text{ cm}$ ($R_1 < r_2 < R_2$): $B_2 = \\dfrac{\\mu_0 I}{2\\pi r_2} = \\dfrac{2\\cdot 10^{-7}\\cdot 12}{0{,}01} = 2{,}4\\cdot 10^{-4}\\text{ T}$.<br>• Tại $r_3 = 5{,}0\\text{ cm} > R_2$: đường tròn Ampere bao cả hai dòng ngược chiều $\\sum I = I - I = 0 \\implies B_3 = 0\\text{ T}$ (cáp đồng trục không rò từ trường ra ngoài!).",
      "c) Xét mặt phẳng chứa trục rộng từ $R_1$ đến $R_2$, dài $l = 1\\text{ m}$ ($dS = 1\\cdot dr$):<br>$\\Phi_0 = \\displaystyle\\int_{R_1}^{R_2} \\dfrac{\\mu_0 I}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot 12\\cdot\\ln\\dfrac{40}{2} \\approx 7{,}19\\cdot 10^{-6}\\text{ Wb/m}$."
    ]
  },
  {
    id: "ge-09",
    chapterGroup: "ch4",
    chapterLabel: "Chương 4",
    slideRefs: "ĐH 4.20 & 4.34",
    title: "Bài 9: Lực từ, Từ thông & Công quay khung dây đặt cạnh dòng thẳng dài",
    diagram: SVG_GE_WIRE_LOOP,
    prompt: [
      "Cạnh một dây dẫn thẳng dài vô hạn mang dòng điện $I_1 = 40\\text{ A}$, đặt một khung dây dẫn cứng hình vuông cạnh $a = 4{,}0\\text{ cm}$ mang dòng điện $I_2 = 3{,}0\\text{ A}$ cùng nằm trong một mặt phẳng. Khung có thể quay quanh trục đối xứng song song với dây thẳng, đi qua trung điểm hai cạnh đối diện và cách dây thẳng một đoạn $b = 4{,}0\\text{ cm}$ (cạnh gần dây thẳng có dòng $I_2$ cùng chiều $I_1$).",
      "a) Xác định phương, chiều và độ lớn lực từ tổng hợp $\\vec{F}$ tác dụng lên khung dây ở vị trí ban đầu.",
      "b) Tính từ thông $\\Phi_0$ do dòng điện $I_1$ gửi qua diện tích khung dây ở vị trí ban đầu.",
      "c) Tính công cần thiết của ngoại lực để quay khung dây một góc $180^\\circ$ quanh trục đối xứng trên."
    ],
    hint: "Hai cạnh vuông góc với dây thẳng chịu lực đối xứng nên tự triệt tiêu. Hai cạnh song song cách dây lần lượt là $b - a/2 = 2\\text{ cm}$ và $b + a/2 = 6\\text{ cm}$. Công của lực từ khi khung dịch chuyển: $A_{\\text{từ}} = I_2(\\Phi_2 - \\Phi_1)$.",
    solution: [
      "a) Hai cạnh vuông góc dây thẳng có lực từ bằng nhau ngược chiều triệt tiêu. Cạnh gần ($x_1 = b - a/2 = 0{,}02\\text{ m}$) bị hút, cạnh xa ($x_2 = b + a/2 = 0{,}06\\text{ m}$) bị đẩy:<br>$F = F_1 - F_2 = \\dfrac{\\mu_0 I_1 I_2 a}{2\\pi}\\left(\\dfrac{1}{0{,}02} - \\dfrac{1}{0{,}06}\\right) = 2\\cdot 10^{-7}\\cdot 40\\cdot 3\\cdot 0{,}04\\cdot\\dfrac{100}{3} = 3{,}2\\cdot 10^{-5}\\text{ N} = 32{,}0\\ \\mu\\text{N}$ (hướng lại gần dây $I_1$).",
      "b) Chia khung thành dải mảnh $dS = a\\,dx$ song song dây $I_1$:<br>$\\Phi_0 = \\displaystyle\\int_{0{,}02}^{0{,}06} \\dfrac{\\mu_0 I_1}{2\\pi x}a\\,dx = \\dfrac{\\mu_0 I_1 a}{2\\pi}\\ln\\dfrac{0{,}06}{0{,}02} = 2\\cdot 10^{-7}\\cdot 40\\cdot 0{,}04\\cdot\\ln 3 \\approx 3{,}52\\cdot 10^{-7}\\text{ Wb}$.",
      "c) Vị trí đầu ban đầu là cân bằng bền ($\\Phi_1 = +\\Phi_0$). Khi quay $180^\\circ$, pháp tuyến khung đổi chiều nên $\\Phi_2 = -\\Phi_0$. Công ngoại lực tối thiểu thắng lực từ: $A = -A_{\\text{từ}} = I_2(\\Phi_1 - \\Phi_2) = 2 I_2 \\Phi_0 \\approx 2\\cdot 3\\cdot 3{,}52\\cdot 10^{-7} = 2{,}11\\cdot 10^{-6}\\text{ J}$."
    ]
  },
  {
    id: "ge-10",
    chapterGroup: "ch4",
    chapterLabel: "Chương 4",
    slideRefs: "ĐH 4.39, 4.44 & 4.46",
    title: "Bài 10: Tổng hợp 3 bài toán chuyển động của electron trong từ trường & điện trường",
    prompt: [
      "Một electron ($m = 9{,}10\\cdot 10^{-31}\\text{ kg}$, $|e| = 1{,}60\\cdot 10^{-19}\\text{ C}$) được gia tốc từ trạng thái đứng yên bởi hiệu điện thế $U = 1820\\text{ V}$, sau đó đi vào vùng từ trường đều $B = 4{,}0\\text{ mT}$.",
      "a) Khi electron bay vuông góc với các đường sức từ: tính vận tốc $v$, bán kính quỹ đạo tròn $R$ và chứng minh mômen động lượng của electron đối với tâm quỹ đạo là $L = \\dfrac{2mU}{B}$ (không phụ thuộc $|e|$!), tính giá trị $L$.",
      "b) Nếu electron bay vào từ trường theo hướng hợp với $\\vec{B}$ góc $\\alpha = 30^\\circ$: tính bán kính vòng xoắn $R_h$ và bước đinh ốc $h$.",
      "c) Quay lại trường hợp bay vuông góc với $\\vec{B}$ ở câu a), cần đặt thêm một điện trường đều có độ lớn $E$ bằng bao nhiêu để electron đi thẳng không bị lệch? Nếu một electron khác có tốc độ lớn hơn $v$ đi vào bộ lọc này thì nó sẽ bị lệch về phía lực điện hay phía lực từ?"
    ],
    hint: "Mômen động lượng đối với tâm quỹ đạo tròn là $L = m v R$. Thay $R = mv/(|e|B)$ và $mv^2 = 2|e|U$ sẽ thấy $|e|$ tự giản ước hết!",
    solution: [
      "a) $v = \\sqrt{\\dfrac{2|e|U}{m}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 1820}{9{,}10\\cdot 10^{-31}}} \\approx 2{,}53\\cdot 10^7\\text{ m/s}$.<br>• $R = \\dfrac{mv}{|e|B} \\approx 3{,}60\\cdot 10^{-2}\\text{ m} = 3{,}60\\text{ cm}$.<br>• Mômen động lượng: $L = m v R = m v\\cdot\\dfrac{mv}{|e|B} = \\dfrac{m(2|e|U)}{|e|B} = \\dfrac{2mU}{B} = \\dfrac{2\\cdot 9{,}10\\cdot 10^{-31}\\cdot 1820}{4{,}0\\cdot 10^{-3}} \\approx 8{,}28\\cdot 10^{-25}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.",
      "b) Với $\\alpha = 30^\\circ$: $R_h = R\\sin 30^\\circ = 1{,}80\\text{ cm}$; bước ốc $h = v\\cos 30^\\circ\\cdot\\dfrac{2\\pi m}{|e|B} = \\dfrac{2\\pi R_h}{\\tan 30^\\circ} \\approx 19{,}6\\text{ cm}$.",
      "c) Cân bằng lực: $|e|E = |e|vB \\implies E = vB \\approx 2{,}53\\cdot 10^7\\cdot 4{,}0\\cdot 10^{-3} \\approx 1{,}01\\cdot 10^5\\text{ V/m} = 101\\text{ kV/m}$. Nếu hạt có $v' > v$ thì $F_L' = |e|v'B > |e|E = F_e$, nên hạt bị lệch về <strong>phía lực từ Lorentz</strong>."
    ]
  },
  {
    id: "ge-11",
    chapterGroup: "ch5",
    chapterLabel: "Chương 5",
    slideRefs: "ĐH 5.7, 5.9 & 5.12",
    title: "Bài 11: Đĩa kim loại quay Faraday (khi B = 0 và B ≠ 0) & Điện kế xung kích",
    prompt: [
      "Một đĩa tròn kim loại đồng chất bán kính $R = 20\\text{ cm}$ quay đều quanh trục đi qua tâm và vuông góc với mặt đĩa với tốc độ $n = 1200\\text{ vòng/phút}$.",
      "a) Khi KHÔNG có từ trường ($B = 0$): do quán tính ly tâm, các electron tự do dồn nhẹ ra mép đĩa tạo ra điện trường hướng tâm giữ chúng chuyển động tròn đều. Thiết lập công thức và tính hiệu điện thế $U_0$ giữa tâm đĩa và mép đĩa ($m_e = 9{,}10\\cdot 10^{-31}\\text{ kg}$).",
      "b) Đặt đĩa trong từ trường đều $B = 0{,}050\\text{ T}$ có đường sức vuông góc với mặt đĩa. Tính suất điện động cảm ứng $U_B$ giữa tâm và mép đĩa (so sánh với $U_0$).",
      "c) Để đo chính xác cảm ứng từ của một nam châm điện khác, người ta đặt cuộn dây dẹt $N = 50$ vòng, diện tích $S = 4{,}0\\text{ cm}^2$ vuông góc đường sức rồi nối kín với điện kế xung kích (tổng điện trở mạch $R_m = 500\\ \\Omega$). Khi rút nhanh cuộn dây ra ngoài, điện lượng phóng qua điện kế là $q = 20\\ \\mu\\text{C}$. Tính cảm ứng từ của nam châm đó."
    ],
    hint: "Câu a: tại trạng thái dừng, lực điện đóng vai trò lực hướng tâm cho electron ở bán kính $r$: $|e|E(r) = m_e\\omega^2 r$, rồi lấy tích phân $\\int_0^R E(r)\\,dr$. Câu b: coi đĩa gồm vô số thanh bán kính $R$ nối song song quét diện tích $dS = \\frac{1}{2}R^2\\omega\\,dt$.",
    solution: [
      "a) $\\omega = 2\\pi\\dfrac{1200}{60} = 40\\pi \\approx 125{,}6\\text{ rad/s}$. Khi $B = 0$: $|e|E(r) = m_e\\omega^2 r \\implies U_0 = \\displaystyle\\int_0^R \\dfrac{m_e\\omega^2 r}{|e|}\\,dr = \\dfrac{m_e\\omega^2 R^2}{2|e|} = \\dfrac{9{,}10\\cdot 10^{-31}\\cdot 125{,}6^2\\cdot 0{,}20^2}{2\\cdot 1{,}60\\cdot 10^{-19}} \\approx 1{,}79\\cdot 10^{-9}\\text{ V}$ (cực kỳ nhỏ!).",
      "b) Khi có $B = 0{,}050\\text{ T}$: mỗi bán kính quét từ thông $d\\Phi = B\\cdot\\dfrac{1}{2}R^2\\omega\\,dt \\implies U_B = \\dfrac{1}{2}B\\omega R^2 = 0{,}5\\cdot 0{,}050\\cdot 125{,}6\\cdot 0{,}20^2 \\approx 0{,}1256\\text{ V} \\gg U_0$ (lớn hơn $U_0$ gần $10^8$ lần nên hoàn toàn bỏ qua được $U_0$).",
      "c) $q = \\displaystyle\\int \\dfrac{|\\mathcal{E}_c|}{R_m}\\,dt = \\dfrac{|\\Delta\\Phi_m|}{R_m} = \\dfrac{N B_{\\text{đo}} S}{R_m} \\implies B_{\\text{đo}} = \\dfrac{R_m q}{NS} = \\dfrac{500\\cdot 20\\cdot 10^{-6}}{50\\cdot 4{,}0\\cdot 10^{-4}} = 0{,}50\\text{ T}$."
    ]
  },
  {
    id: "ge-12",
    chapterGroup: "ch7810",
    chapterLabel: "Chương 7, 8, 10",
    slideRefs: "ĐH 8.26, 8.27 & 10.21",
    title: "Bài 12: Dao động điện từ tắt dần RLC & Cộng hưởng thu sóng điện từ",
    prompt: [
      "Cho mạch dao động gồm cuộn cảm thuần có độ tự cảm $L = 2{,}50\\cdot 10^{-4}\\text{ H}$, điện trở $R = 1{,}00\\ \\Omega$ và tụ điện có điện dung $C = 1{,}00\\text{ nF}$.",
      "a) Tính tần số góc riêng $\\omega_0$, hệ số tắt dần $\\beta$ và chu kỳ dao động tắt dần $T$ của mạch.",
      "b) Tính giảm lượng loga $\\delta$ và cho biết sau thời gian bao lâu năng lượng điện từ trong mạch giảm đi $99\\%$?",
      "c) Thay tụ điện trên bằng một tụ điện phẳng có diện tích bản $S = 100\\text{ cm}^2$, khoảng cách hai bản $d = 0{,}443\\text{ mm}$ chứa đầy chất điện môi đồng chất có hằng số điện môi $\\varepsilon$ (bỏ qua $R$). Hỏi $\\varepsilon$ phải bằng bao nhiêu để mạch cộng hưởng thu được sóng điện từ có bước sóng trong chân không $\\lambda = 942\\text{ m}$?"
    ],
    hint: "Lưu ý phân biệt: biên độ giảm theo $e^{-\\beta t}$, nhưng NĂNG LƯỢNG tỉ lệ với bình phương biên độ nên giảm theo $e^{-2\\beta t}$! Ở câu c: khi cộng hưởng, tần số sóng tới bằng tần số riêng $\\omega_0 = 2\\pi c / \\lambda$.",
    solution: [
      "a) $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{2{,}50\\cdot 10^{-4}\\cdot 10^{-9}}} = 2{,}00\\cdot 10^{6}\\text{ rad/s}$; $\\beta = \\dfrac{R}{2L} = \\dfrac{1{,}00}{5{,}00\\cdot 10^{-4}} = 2000\\text{ s}^{-1}$.<br>Vì $\\beta \\ll \\omega_0$ nên $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} \\approx 2{,}00\\cdot 10^6\\text{ rad/s} \\implies T = \\dfrac{2\\pi}{\\omega} \\approx 3{,}14\\cdot 10^{-6}\\text{ s} = 3{,}14\\ \\mu\\text{s}$.",
      "b) Giảm lượng loga: $\\delta = \\beta T = 2000\\cdot 3{,}14\\cdot 10^{-6} = 6{,}28\\cdot 10^{-3}$.<br>Năng lượng giảm $99\\%$ (còn $1\\%$): $\\dfrac{W(t)}{W_0} = e^{-2\\beta t} = 0{,}01 \\implies t = \\dfrac{-\\ln(0{,}01)}{2\\beta} = \\dfrac{4{,}605}{4000} \\approx 1{,}15\\cdot 10^{-3}\\text{ s} = 1{,}15\\text{ ms}$.",
      "c) Điều kiện cộng hưởng: $\\lambda = 2\\pi c\\sqrt{LC_{\\text{mới}}} \\implies C_{\\text{mới}} = \\dfrac{\\lambda^2}{4\\pi^2 c^2 L} = \\dfrac{942^2}{4\\cdot 3{,}14^2\\cdot (3\\cdot 10^8)^2\\cdot 2{,}50\\cdot 10^{-4}} = 1{,}00\\cdot 10^{-9}\\text{ F}$.<br>Mà $C_{\\text{mới}} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d} \\implies \\varepsilon = \\dfrac{C_{\\text{mới}} d}{\\varepsilon_0 S} = \\dfrac{1{,}00\\cdot 10^{-9}\\cdot 4{,}43\\cdot 10^{-4}}{8{,}86\\cdot 10^{-12}\\cdot 0{,}01} = 5{,}00$."
    ]
  }
];
