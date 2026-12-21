(() => {
  const STORAGE_KEY = "vldc2_quiz_state_v1";

  // ===== Theme sync with quiz page =====
  function getSavedTheme() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return "light";
      return (JSON.parse(raw).settings || {}).theme || "light";
    } catch {
      return "light";
    }
  }

  function saveTheme(theme) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : { history: {}, settings: {} };
      parsed.settings = { ...(parsed.settings || {}), theme };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch {
      // ignore
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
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
    } catch {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ===== DATA =====
  const STORY_STEPS = [
    {
      num: "BƯỚC 1",
      chapters: "Chương 1, 2, 3",
      title: "Tĩnh điện",
      short: "Điện tích đứng yên sinh ra E, tương tác với vật dẫn & điện môi.",
      headline: "Điện tích đứng yên → Điện trường tĩnh (trường thế)",
      summary: "Mọi thứ bắt đầu từ điện tích $q$ đứng yên. Xung quanh nó tồn tại điện trường tĩnh $\\vec{E}$ gây lực lên các điện tích khác.",
      points: [
        "<strong>Chương 1 (Chân không / môi trường đều):</strong> Tính lực Coulomb, cường độ $\\vec{E}$, dùng định lý O–G ($\\oiint \\vec{D}\\cdot d\\vec{S} = \\sum q$) khi đối xứng, và điện thế $V$ (vì $\\oint \\vec{E}\\cdot d\\vec{l} = 0$).",
        "<strong>Chương 2 (Vật dẫn):</strong> Có electron <em>tự do</em> → ở cân bằng tĩnh điện, điện tích dồn ra bề mặt, bên trong $\\vec{E} = 0$, cả vật đẳng thế $V = \\text{const}$. Hai vật dẫn tạo nên <strong>tụ điện</strong> ($C = Q/U$).",
        "<strong>Chương 3 (Điện môi):</strong> Điện tích <em>liên kết</em> không chạy tự do được, chỉ lệch tạo lưỡng cực (phân cực $\\vec{P}$) → sinh trường phụ ngược chiều làm $E$ giảm $\\varepsilon$ lần, còn $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$ loại bỏ điện tích liên kết."
      ]
    },
    {
      num: "BƯỚC 2",
      chapters: "Chương 4, 6",
      title: "Tĩnh từ",
      short: "Điện tích chuyển động (dòng điện) sinh ra B và từ hóa vật chất.",
      headline: "Điện tích chuyển động → Từ trường (trường xoáy)",
      summary: "Khi điện tích chuyển động tạo dòng điện $I$, ngoài điện trường nó còn sinh ra từ trường $\\vec{B}$ có các đường sức <strong>khép kín</strong>.",
      points: [
        "<strong>Chương 4 (Từ trường):</strong> Dùng định luật Biot–Savart hoặc định lý Ampere ($\\oint \\vec{H}\\cdot d\\vec{l} = \\sum I$) để tìm $B, H$. Lực tác dụng lên dòng điện là lực Ampere ($d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B}$), lên hạt chuyển động là lực Lorentz ($\\vec{F}_L = q\\vec{v}\\times\\vec{B}$).",
        "<strong>Lưu ý lớn:</strong> Lực Lorentz luôn vuông góc với vận tốc $\\vec{v}$ nên <em>không sinh công</em> (tốc độ và động năng không đổi).",
        "<strong>Chương 6 (Vật liệu từ):</strong> Đặt vật chất vào từ trường bị từ hóa $\\vec{J} = \\chi_m\\vec{H}$: <em>nghịch từ</em> ($\\mu < 1$, đẩy yếu), <em>thuận từ</em> ($\\mu > 1$, hút yếu), <em>sắt từ</em> ($\\mu \\gg 1$, có từ dư & mất từ dư tại nhiệt độ Curie)."
      ]
    },
    {
      num: "BƯỚC 3",
      chapters: "Chương 5, 7",
      title: "Nối Điện ↔ Từ",
      short: "Trường này biến thiên sinh ra trường kia — hợp nhất thành Maxwell.",
      headline: "Biến thiên theo thời gian → Điện và Từ là 2 mặt của 1 trường thống nhất",
      summary: "Ở trạng thái tĩnh, Điện và Từ tách rời. Khi biến thiên theo thời gian, chúng <strong>sinh ra lẫn nhau</strong>.",
      points: [
        "<strong>Chương 5 (Faraday–Lenz):</strong> Từ thông biến thiên sinh suất điện động cảm ứng $\\mathcal{E}_c = -d\\Phi_m/dt$. Dấu trừ (định luật Lenz) thể hiện <em>bảo toàn năng lượng</em>: chống lại nguyên nhân sinh ra nó.",
        "<strong>Hiện tượng tự cảm:</strong> Dòng $I$ trong mạch biến thiên làm từ thông của chính nó biến thiên → sinh $\\mathcal{E}_{tc} = -L\\,dI/dt$, tích trữ năng lượng từ $W_m = \\frac{1}{2}LI^2$.",
        "<strong>Chương 7 (Maxwell):</strong> Bổ sung <em>dòng điện dịch</em> $\\vec{J}_{\\text{dịch}} = \\partial\\vec{D}/\\partial t$ (điện trường biến thiên sinh từ trường) → hoàn thiện hệ 4 phương trình Maxwell."
      ]
    },
    {
      num: "BƯỚC 4",
      chapters: "Chương 8, 9",
      title: "Dao động & Sóng",
      short: "Năng lượng Điện–Từ chuyền qua lại và lan truyền với tốc độ v.",
      headline: "Năng lượng chuyển hóa liên tục: $W_e \\longleftrightarrow W_m$",
      summary: "Khi ghép tụ điện $C$ (giữ $W_e$) với cuộn cảm $L$ (giữ $W_m$), hoặc trong không gian tự do có $\\vec{E}$ và $\\vec{H}$ biến thiên:",
      points: [
        "<strong>Dao động điều hòa ($LC$):</strong> Không có điện trở $R$ → năng lượng bảo toàn, $\\omega_0 = 1/\\sqrt{LC}$, $T = 2\\pi\\sqrt{LC}$.",
        "<strong>Dao động tắt dần ($RLC$):</strong> Có $R$ tỏa nhiệt Jun–Lenz → biên độ giảm theo $e^{-\\beta t}$ với $\\beta = R/(2L)$; chỉ dao động khi $R < 2\\sqrt{L/C}$.",
        "<strong>Sóng điện từ:</strong> $\\vec{E} \\perp \\vec{H} \\perp \\vec{v}$ lập thành tam diện thuận, cùng pha, lan truyền với tốc độ $v = c/\\sqrt{\\varepsilon\\mu}$ và tải năng lượng theo vectơ Poynting $\\vec{P} = \\vec{E}\\times\\vec{H}$."
      ]
    }
  ];

  const SYMMETRY_ROWS = [
    {
      label: "Trường gây lực",
      elec: "$\\vec{E}$ (điện trường, phụ thuộc $\\varepsilon$)",
      mag: "$\\vec{B}$ (cảm ứng từ, phụ thuộc $\\mu$)"
    },
    {
      label: "Trường phụ trợ",
      elec: "$\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$",
      mag: "$\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0\\mu}$"
    },
    {
      label: "Liên hệ phân cực / từ hóa",
      elec: "$\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$, $\\vec{P} = \\varepsilon_0\\chi_e\\vec{E}$",
      mag: "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{J})$, $\\vec{J} = \\chi_m\\vec{H}$"
    },
    {
      label: "Hằng số môi trường",
      elec: "$\\varepsilon = 1 + \\chi_e$ (luôn $\\ge 1$)",
      mag: "$\\mu = 1 + \\chi_m$ ($<1$: nghịch từ, $>1$: thuận/sắt từ)"
    },
    {
      label: "Hằng số chân không",
      elec: "$\\varepsilon_0 \\approx 8{,}86\\cdot 10^{-12}\\ \\text{F/m}$",
      mag: "$\\mu_0 = 4\\pi\\cdot 10^{-7}\\ \\text{H/m}$"
    },
    {
      label: "Thông lượng qua mặt $S$",
      elec: "$\\Phi_E = \\displaystyle\\iint_{(S)} \\vec{E}\\cdot d\\vec{S}$ ($\\text{V}\\cdot\\text{m}$)",
      mag: "$\\Phi_m = \\displaystyle\\iint_{(S)} \\vec{B}\\cdot d\\vec{S}$ ($\\text{Wb}$)"
    },
    {
      label: "Định lý O–G (mặt kín)",
      elec: "$\\displaystyle\\oiint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{tự do}}$",
      mag: "$\\displaystyle\\oiint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$"
    },
    {
      label: "Lưu số (trạng thái tĩnh)",
      elec: "$\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = 0$ (trường thế)",
      mag: "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum I_{\\text{dẫn}}$ (trường xoáy)"
    },
    {
      label: "Lực tác dụng lên nguồn",
      elec: "$\\vec{F} = q\\vec{E}$",
      mag: "$\\vec{F} = I\\vec{l}\\times\\vec{B}$, $\\vec{F}_L = q\\vec{v}\\times\\vec{B}$"
    },
    {
      label: "Phần tử tích trữ năng lượng",
      elec: "Tụ điện $C$: $W_e = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$",
      mag: "Cuộn cảm $L$: $W_m = \\dfrac{1}{2}LI^2 = \\dfrac{\\Phi_m^2}{2L}$"
    },
    {
      label: "Mật độ năng lượng ($\\text{J/m}^3$)",
      elec: "$w_e = \\dfrac{1}{2}ED = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon}$",
      mag: "$w_m = \\dfrac{1}{2}BH = \\dfrac{1}{2}\\mu_0\\mu H^2 = \\dfrac{B^2}{2\\mu_0\\mu}$"
    }
  ];

  const UNITS = [
    // Group: elec
    {
      id: "V", group: "elec", symbol: "$V,\\, U$", shortUnit: "V",
      name: "Điện thế / Hiệu điện thế / Suất điện động",
      unitFull: "$\\text{V} = \\text{J/C} = \\text{N}\\cdot\\text{m/C}$",
      formula: "$V = \\dfrac{W}{q},\\quad U = \\displaystyle\\int E\\,ds$",
      why: "Công để dịch chuyển $1\\text{ C}$ điện tích dương giữa 2 điểm.",
      parents: ["C"],
      children: ["E", "C_cap", "Phi_m", "L"]
    },
    {
      id: "C", group: "elec", symbol: "$q,\\, Q$", shortUnit: "C",
      name: "Điện tích",
      unitFull: "$\\text{C} = \\text{A}\\cdot\\text{s}$",
      formula: "$Q = I \\cdot t$",
      why: "Lượng điện tích đi qua tiết diện trong $1\\text{ s}$ khi dòng điện $1\\text{ A}$.",
      parents: ["A"],
      children: ["V", "D", "C_cap", "E"]
    },
    {
      id: "E", group: "elec", symbol: "$\\vec{E}$", shortUnit: "V/m",
      name: "Cường độ điện trường",
      unitFull: "$\\text{V/m} = \\text{N/C}$",
      formula: "$E = \\dfrac{F}{q} = -\\dfrac{dV}{ds}$",
      why: "Vì $1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ C}\\cdot\\text{V}$ nên $\\text{N/C}$ và $\\text{V/m}$ hoàn toàn giống nhau!",
      parents: ["V", "C"],
      children: ["D", "eps0", "Phi_E", "w", "Poynting"]
    },
    {
      id: "D", group: "elec", symbol: "$\\vec{D},\\, \\vec{P},\\, \\sigma$", shortUnit: "C/m²",
      name: "Vectơ điện cảm / Phân cực / Mật độ điện mặt",
      unitFull: "$\\text{C/m}^2$",
      formula: "$\\displaystyle\\oiint \\vec{D}\\cdot d\\vec{S} = \\sum q,\\quad \\sigma' = P_n,\\quad \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$",
      why: "Cả 3 đại lượng cộng/trừ và bằng nhau trực tiếp nên bắt buộc cùng đơn vị $\\text{C/m}^2$.",
      parents: ["C", "E"],
      children: ["eps0", "j_dich", "w"]
    },
    {
      id: "C_cap", group: "elec", symbol: "$C$", shortUnit: "F",
      name: "Điện dung",
      unitFull: "$\\text{F} = \\text{C/V}$",
      formula: "$C = \\dfrac{Q}{U} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$",
      why: "Cần bao nhiêu Coulomb để tăng điện thế vật dẫn lên $1\\text{ V}$.",
      parents: ["C", "V"],
      children: ["eps0"]
    },
    {
      id: "eps0", group: "elec", symbol: "$\\varepsilon_0$", shortUnit: "F/m",
      name: "Hằng số điện",
      unitFull: "$\\text{F/m} = \\text{C/(V}\\cdot\\text{m)} = \\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$",
      formula: "$\\varepsilon_0 = \\dfrac{D}{\\varepsilon E} = \\dfrac{Cd}{\\varepsilon S} \\approx 8{,}86\\cdot 10^{-12}$",
      why: "Chia đơn vị $D$ ($\\text{C/m}^2$) cho $E$ ($\\text{V/m}$) ra ngay $\\text{C/(V}\\cdot\\text{m)} = \\text{F/m}$.",
      parents: ["D", "E", "C_cap"],
      children: ["w"]
    },
    {
      id: "Phi_E", group: "elec", symbol: "$\\Phi_E$", shortUnit: "V·m",
      name: "Điện thông",
      unitFull: "$\\text{V}\\cdot\\text{m} = \\text{N}\\cdot\\text{m}^2/\\text{C}$",
      formula: "$\\Phi_E = \\displaystyle\\iint \\vec{E}\\cdot d\\vec{S}$",
      why: "Lấy $(\\text{V/m}) \\times \\text{m}^2 = \\text{V}\\cdot\\text{m}$.",
      parents: ["E"],
      children: []
    },

    // Group: mag
    {
      id: "A", group: "mag", symbol: "$I$", shortUnit: "A",
      name: "Cường độ dòng điện",
      unitFull: "$\\text{A} = \\text{C/s}$",
      formula: "$I = \\dfrac{dq}{dt}$",
      why: "Đơn vị cơ bản trong hệ SI, là nguồn sinh ra từ trường.",
      parents: [],
      children: ["C", "H", "B", "L", "j_dich"]
    },
    {
      id: "H", group: "mag", symbol: "$\\vec{H},\\, \\vec{J}$", shortUnit: "A/m",
      name: "Cường độ từ trường / Từ độ",
      unitFull: "$\\text{A/m}$",
      formula: "$\\displaystyle\\oint \\vec{H}\\cdot d\\vec{l} = \\sum I,\\quad \\vec{J} = \\chi_m\\vec{H}$",
      why: "Tích phân đường dài $\\text{m}$ cho ra dòng điện $\\text{A}$ $\\Rightarrow [H] = \\text{A/m}$. Không nhầm với đơn vị Henry (H)!",
      parents: ["A"],
      children: ["B", "mu0", "w", "Poynting"]
    },
    {
      id: "B", group: "mag", symbol: "$\\vec{B}$", shortUnit: "T",
      name: "Cảm ứng từ",
      unitFull: "$\\text{T} = \\text{Wb/m}^2 = \\text{N/(A}\\cdot\\text{m)} = \\text{V}\\cdot\\text{s/m}^2$",
      formula: "$F = IlB,\\quad \\Phi_m = BS$",
      why: "Lực từ tác dụng lên đoạn dây dài $1\\text{ m}$ mang dòng $1\\text{ A}$.",
      parents: ["A", "H"],
      children: ["Phi_m", "mu0", "w"]
    },
    {
      id: "Phi_m", group: "mag", symbol: "$\\Phi_m$", shortUnit: "Wb",
      name: "Từ thông",
      unitFull: "$\\text{Wb} = \\text{T}\\cdot\\text{m}^2 = \\text{V}\\cdot\\text{s}$",
      formula: "$\\Phi_m = \\displaystyle\\iint \\vec{B}\\cdot d\\vec{S},\\quad \\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt}$",
      why: "Từ Faraday, $\\text{V} = \\text{Wb/s} \\implies 1\\text{ Wb} = 1\\text{ V}\\cdot\\text{s}$!",
      parents: ["B", "V"],
      children: ["L"]
    },
    {
      id: "L", group: "mag", symbol: "$L$", shortUnit: "H",
      name: "Độ tự cảm",
      unitFull: "$\\text{H} = \\text{Wb/A} = \\text{V}\\cdot\\text{s/A} = \\Omega\\cdot\\text{s}$",
      formula: "$L = \\dfrac{\\Phi_m}{I},\\quad \\mathcal{E}_{tc} = -L\\dfrac{dI}{dt}$",
      why: "Từ thông tự gửi qua mạch khi dòng điện $I = 1\\text{ A}$.",
      parents: ["Phi_m", "A", "V"],
      children: ["mu0"]
    },
    {
      id: "mu0", group: "mag", symbol: "$\\mu_0$", shortUnit: "H/m",
      name: "Hằng số từ",
      unitFull: "$\\text{H/m} = \\text{T}\\cdot\\text{m/A} = \\text{V}\\cdot\\text{s/(A}\\cdot\\text{m)}$",
      formula: "$\\mu_0 = \\dfrac{B}{\\mu H} = \\dfrac{Ll}{\\mu N^2 S} = 4\\pi\\cdot 10^{-7}$",
      why: "Chia đơn vị $B$ ($\\text{T}$) cho $H$ ($\\text{A/m}$) ra ngay $\\text{T}\\cdot\\text{m/A} = \\text{H/m}$.",
      parents: ["B", "H", "L"],
      children: ["w"]
    },

    // Group: wave
    {
      id: "j_dich", group: "wave", symbol: "$\\vec{j}_{\\text{dẫn}},\\, \\vec{j}_{\\text{dịch}}$", shortUnit: "A/m²",
      name: "Mật độ dòng điện dẫn & dòng điện dịch",
      unitFull: "$\\text{A/m}^2 = \\text{C/(m}^2\\cdot\\text{s)}$",
      formula: "$j_{\\text{dẫn}} = \\dfrac{I}{S} = \\sigma E,\\quad j_{\\text{dịch}} = \\dfrac{\\partial D}{\\partial t}$",
      why: "Đạo hàm $D$ ($\\text{C/m}^2$) theo $t$ ($\\text{s}$) cho đúng $\\text{C/(m}^2\\cdot\\text{s)} = \\text{A/m}^2$!",
      parents: ["A", "D"],
      children: []
    },
    {
      id: "w", group: "wave", symbol: "$w_e,\\, w_m,\\, w$", shortUnit: "J/m³",
      name: "Mật độ năng lượng trường điện từ",
      unitFull: "$\\text{J/m}^3 = \\text{N/m}^2$ (cùng đơn vị áp suất!)",
      formula: "$w_e = \\dfrac{1}{2}ED,\\quad w_m = \\dfrac{1}{2}BH,\\quad w_{\\text{sóng}} = \\varepsilon_0\\varepsilon E^2 = \\mu_0\\mu H^2$",
      why: "$(\\text{V/m})\\cdot(\\text{C/m}^2) = \\text{J/m}^3$ và $\\text{T}\\cdot(\\text{A/m}) = \\text{N/m}^2 = \\text{J/m}^3$.",
      parents: ["E", "D", "B", "H", "eps0", "mu0"],
      children: ["Poynting"]
    },
    {
      id: "Poynting", group: "wave", symbol: "$\\vec{P}$", shortUnit: "W/m²",
      name: "Mật độ năng thông sóng (Vectơ Poynting)",
      unitFull: "$\\text{W/m}^2 = \\text{J/(m}^2\\cdot\\text{s)}$",
      formula: "$\\vec{P} = \\vec{E}\\times\\vec{H},\\quad |\\vec{P}| = EH = w\\cdot v$",
      why: "Nhân $(\\text{V/m})\\cdot(\\text{A/m}) = (\\text{V}\\cdot\\text{A})/\\text{m}^2 = \\text{W/m}^2$ (công suất trên $1\\text{ m}^2$).",
      parents: ["E", "H", "w"],
      children: []
    }
  ];

  const unitById = new Map(UNITS.map(u => [u.id, u]));

  const GEOMETRIES = [
    {
      id: "sphere", label: "Cầu / Điểm",
      elecLabel: "Mặt cầu / điện tích điểm ($r > R$)",
      elecEq: "$$E = \\frac{Q}{4\\pi\\varepsilon\\varepsilon_0 r^2},\\quad D = \\frac{Q}{4\\pi r^2}$$",
      magLabel: "Không có đơn cực từ",
      magEq: "$$\\oiint \\vec{B}\\cdot d\\vec{S} = 0$$",
      note: "Diện tích mặt cầu là $4\\pi r^2$. Riêng <strong>bên trong</strong> quả cầu tích điện đều theo thể tích ($r < R$): $E = \\dfrac{Qr}{4\\pi\\varepsilon\\varepsilon_0 R^3}$ (tỉ lệ thuận với $r$). Bên trong vỏ cầu kim loại rỗng: $E = 0$."
    },
    {
      id: "wire", label: "Dây dài vô hạn",
      elecLabel: "Dây tích điện đều $\\lambda$ (cách $r$)",
      elecEq: "$$E = \\frac{|\\lambda|}{2\\pi\\varepsilon\\varepsilon_0 r} = \\frac{2k|\\lambda|}{\\varepsilon r}$$",
      magLabel: "Dây có dòng $I$ (cách $r$)",
      magEq: "$$H = \\frac{I}{2\\pi r},\\quad B = \\frac{\\mu_0\\mu I}{2\\pi r}$$",
      note: "Cả hai đều có mẫu $2\\pi r$ (chu vi đường tròn bao quanh dây). Với đoạn dây hữu hạn $AB$ trong từ trường: $B = \\dfrac{\\mu_0\\mu I}{4\\pi r}(\\cos\\theta_1 - \\cos\\theta_2)$."
    },
    {
      id: "plane", label: "Mặt phẳng / Tụ phẳng",
      elecLabel: "1 mặt phẳng vô hạn / giữa 2 mặt $\\pm\\sigma$",
      elecEq: "$$E_{\\text{1 mặt}} = \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0},\\quad E_{\\text{2 mặt}} = \\frac{|\\sigma|}{\\varepsilon\\varepsilon_0}$$",
      magLabel: "Ống dây dài vô hạn (Solenoid)",
      magEq: "$$H = n_0 I,\\quad B = \\mu_0\\mu n_0 I\\quad \\left(n_0 = \\frac{N}{l}\\right)$$",
      note: "Cả mặt phẳng vô hạn lẫn lòng solenoid đều cho <strong>trường đều</strong>, không phụ thuộc vào khoảng cách!"
    },
    {
      id: "ring", label: "Vòng tròn (trên trục)",
      elecLabel: "Vòng tích điện $Q$, bán kính $R$, cách tâm $h$",
      elecEq: "$$E = \\frac{Qh}{4\\pi\\varepsilon\\varepsilon_0 (R^2 + h^2)^{3/2}}$$",
      magLabel: "Vòng dòng điện $I$, bán kính $R$, cách tâm $h$",
      magEq: "$$B = \\frac{\\mu_0\\mu I R^2}{2(R^2 + h^2)^{3/2}},\\quad H = \\frac{I R^2}{2(R^2 + h^2)^{3/2}}$$",
      note: "Mẫu giống hệt nhau là $(R^2+h^2)^{3/2}$. Mẹo: tại tâm ($h=0$), <strong>điện</strong> có $h$ ở tử $\\Rightarrow E = 0$; <strong>từ</strong> có $R^2$ ở tử $\\Rightarrow B = \\dfrac{\\mu_0\\mu I}{2R}$."
    },
    {
      id: "disk", label: "Đĩa tròn (trên trục)",
      elecLabel: "Đĩa bán kính $R$, mật độ mặt $\\sigma$, cách tâm $h$",
      elecEq: "$$E = \\frac{\\sigma}{2\\varepsilon\\varepsilon_0}\\left(1 - \\frac{h}{\\sqrt{R^2 + h^2}}\\right)$$",
      magLabel: "Kiểm tra giới hạn $R \\to \\infty$",
      magEq: "$$\\lim_{R\\to\\infty} E = \\frac{\\sigma}{2\\varepsilon\\varepsilon_0}$$",
      note: "Lấy tích phân theo từng vành khăn $dq = \\sigma \\cdot 2\\pi x\\,dx$. Khi $h \\ll R$ (rất gần tâm đĩa), đĩa cư xử như mặt phẳng vô hạn!"
    },
    {
      id: "toroid", label: "Ống xuyến (Toroid)",
      elecLabel: "Mật độ vòng dây $n_0 = \\frac{N}{2\\pi r}$",
      elecEq: "Bên ngoài ống xuyến: $B = 0$",
      magLabel: "Bên trong ống xuyến ($N$ vòng, bán kính $r$)",
      magEq: "$$H = \\frac{NI}{2\\pi r},\\quad B = \\frac{\\mu_0\\mu NI}{2\\pi r}$$",
      note: "Bên trong ống xuyến, từ trường <strong>không đều</strong> hoàn toàn (phụ thuộc $1/r$); khi $r$ rất lớn so với tiết diện thì gần như đều."
    }
  ];

  const FLASH_QUESTIONS = [
    {
      q: "Đại lượng nào sau đây KHÔNG cùng đơn vị với $\\vec{D}$?",
      opts: ["Vectơ phân cực $\\vec{P}$", "Mật độ điện mặt $\\sigma$", "Cường độ điện trường $E$", "Mật độ điện liên kết $\\sigma'$"],
      ans: 2,
      exp: "$D, P, \\sigma, \\sigma'$ đều có đơn vị $\\text{C/m}^2$; còn $E$ có đơn vị $\\text{V/m}$."
    },
    {
      q: "Đơn vị nào tương đương với $1\\text{ Wb}$ (Vêbe)?",
      opts: ["$1\\text{ T/m}^2$", "$1\\text{ V}\\cdot\\text{s}$", "$1\\text{ V/s}$", "$1\\text{ A/m}$"],
      ans: 1,
      exp: "Từ $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt} \\Rightarrow [\\Phi_m] = [\\mathcal{E}]\\cdot[t] = \\text{V}\\cdot\\text{s}$."
    },
    {
      q: "Đơn vị của hằng số điện $\\varepsilon_0$ là:",
      opts: ["$\\text{H/m}$", "$\\text{F/m}$", "$\\text{C/m}^2$", "$\\text{V}\\cdot\\text{m}$"],
      ans: 1,
      exp: "Từ $C = \\varepsilon_0 S/d \\Rightarrow [\\varepsilon_0] = \\text{F/m}$."
    },
    {
      q: "Đơn vị của hằng số từ $\\mu_0$ là:",
      opts: ["$\\text{H/m}$", "$\\text{F/m}$", "$\\text{T/m}$", "$\\text{Wb}\\cdot\\text{m}$"],
      ans: 0,
      exp: "Từ $L = \\mu_0 N^2 S/l \\Rightarrow [\\mu_0] = \\text{H/m}$."
    },
    {
      q: "Vectơ Poynting $\\vec{P} = \\vec{E}\\times\\vec{H}$ có đơn vị là:",
      opts: ["$\\text{J/m}^3$", "$\\text{W/m}^2$", "$\\text{V/m}^2$", "$\\text{N/m}^2$"],
      ans: 1,
      exp: "$(\\text{V/m})\\cdot(\\text{A/m}) = \\text{W/m}^2$ (mật độ năng thông sóng)."
    },
    {
      q: "Biểu thức mật độ dòng điện dịch nào đúng thứ nguyên $\\text{A/m}^2$?",
      opts: ["$\\partial\\vec{E}/\\partial t$", "$\\partial\\vec{D}/\\partial t$", "$\\varepsilon_0\\vec{E}$", "$\\partial\\vec{B}/\\partial t$"],
      ans: 1,
      exp: "$[D] = \\text{C/m}^2 \\implies [\\partial D/\\partial t] = \\text{C/(m}^2\\cdot\\text{s)} = \\text{A/m}^2$."
    },
    {
      q: "Độ tự cảm $1\\text{ H}$ (Henry) bằng:",
      opts: ["$1\\text{ Wb/A}$", "$1\\text{ Wb}\\cdot\\text{A}$", "$1\\text{ V}\\cdot\\text{A/s}$", "$1\\text{ T}\\cdot\\text{m}$"],
      ans: 0,
      exp: "Từ $L = \\Phi_m / I \\Rightarrow 1\\text{ H} = 1\\text{ Wb/A} = 1\\text{ V}\\cdot\\text{s/A} = 1\\,\\Omega\\cdot\\text{s}$."
    },
    {
      q: "Mật độ năng lượng từ trường trong mọi môi trường là:",
      opts: ["$\\dfrac{1}{2}BH$", "$BH$", "$\\dfrac{1}{2}\\mu_0\\mu B^2$", "$\\dfrac{1}{2}H^2$"],
      ans: 0,
      exp: "$w_m = \\dfrac{1}{2}BH = \\dfrac{1}{2}\\mu_0\\mu H^2 = \\dfrac{B^2}{2\\mu_0\\mu}$."
    },
    {
      q: "Đưa khối điện môi $\\varepsilon$ vào tụ phẳng ĐÃ NGẮT KHỎI NGUỒN thì đại lượng nào KHÔNG ĐỔI?",
      opts: ["Hiệu điện thế $U$", "Cường độ $E$", "Điện cảm $D$ & điện tích $Q$", "Điện dung $C$"],
      ans: 2,
      exp: "Ngắt nguồn nên $Q$ bảo toàn $\\Rightarrow \\sigma = Q/S$ không đổi $\\Rightarrow D = \\sigma$ không đổi."
    },
    {
      q: "Tụ phẳng VẪN NỐI NGUỒN ($U = \\text{const}$), kéo 2 bản xa ra thì năng lượng tụ $W$:",
      opts: ["Tăng", "Giảm", "Không đổi", "Bằng 0"],
      ans: 1,
      exp: "$d \\uparrow \\Rightarrow C = \\varepsilon_0 S/d \\downarrow \\Rightarrow W = \\dfrac{1}{2}CU^2 \\downarrow$."
    },
    {
      q: "Biểu thức tốc độ sóng điện từ trong chân không là:",
      opts: ["$\\sqrt{\\varepsilon_0\\mu_0}$", "$\\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$", "$\\sqrt{\\dfrac{\\mu_0}{\\varepsilon_0}}$", "$\\dfrac{1}{\\varepsilon_0\\mu_0}$"],
      ans: 1,
      exp: "$c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3\\cdot 10^8\\text{ m/s}$."
    },
    {
      q: "Đại lượng nào sau đây KHÔNG phụ thuộc vận tốc $v$ khi điện tích bay vuông góc với $\\vec{B}$ đều?",
      opts: ["Lực Lorentz $F_L$", "Bán kính quỹ đạo $R$", "Chu kỳ quay $T$", "Động năng $W_d$"],
      ans: 2,
      exp: "$T = \\dfrac{2\\pi m}{|q|B}$ hoàn toàn độc lập với $v$ và $R$!"
    }
  ];

  // ===== TAB 1: STORY =====
  let activeStory = 0;
  function renderStory() {
    const flow = document.getElementById("story-flow");
    const detail = document.getElementById("story-detail");
    flow.innerHTML = "";

    STORY_STEPS.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `story-step ${idx === activeStory ? "active" : ""}`;
      btn.innerHTML = `
        <span class="story-step-num"><span>${s.num}</span><span>${s.chapters}</span></span>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
      `;
      btn.addEventListener("click", () => {
        activeStory = idx;
        renderStory();
      });
      flow.appendChild(btn);
    });

    const cur = STORY_STEPS[activeStory];
    detail.innerHTML = `
      <span class="badge" style="margin-bottom:8px">${cur.num} • ${cur.chapters}</span>
      <h3>${cur.headline}</h3>
      <p style="margin:0;color:var(--text-muted)">${cur.summary}</p>
      <ul>${cur.points.map(p => `<li>${p}</li>`).join("")}</ul>
    `;
    renderMath(detail);
  }

  // ===== TAB 2: SYMMETRY =====
  let symMask = "none";
  function renderSymmetry() {
    const tbody = document.getElementById("sym-tbody");
    tbody.innerHTML = "";

    SYMMETRY_ROWS.forEach(row => {
      const tr = document.createElement("tr");
      const maskElec = symMask === "elec";
      const maskMag = symMask === "mag";
      tr.innerHTML = `
        <td><strong>${row.label}</strong></td>
        <td class="${maskElec ? "sym-cell-masked" : ""}"><div class="sym-inner">${row.elec}</div></td>
        <td class="${maskMag ? "sym-cell-masked" : ""}"><div class="sym-inner">${row.mag}</div></td>
      `;
      tr.querySelectorAll(".sym-cell-masked").forEach(td => {
        td.addEventListener("click", () => td.classList.toggle("revealed"));
      });
      tbody.appendChild(tr);
    });

    renderMath(tbody);
  }

  // ===== TAB 3: UNIT MAP =====
  let activeUnitId = "Phi_m";
  function renderUnits() {
    const active = unitById.get(activeUnitId) || UNITS[0];
    const groups = {
      elec: document.getElementById("unit-chips-elec"),
      mag: document.getElementById("unit-chips-mag"),
      wave: document.getElementById("unit-chips-wave")
    };
    Object.values(groups).forEach(g => (g.innerHTML = ""));

    UNITS.forEach(u => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "unit-chip";
      if (u.id === active.id) btn.classList.add("active");
      else if (active.parents.includes(u.id)) btn.classList.add("is-parent");
      else if (active.children.includes(u.id)) btn.classList.add("is-child");

      btn.innerHTML = `<strong>${u.symbol}</strong><span>${u.shortUnit}</span>`;
      btn.addEventListener("click", () => {
        activeUnitId = u.id;
        renderUnits();
      });
      groups[u.group].appendChild(btn);
    });

    const parentBtns = active.parents.map(pid => {
      const p = unitById.get(pid);
      return p ? `<button type="button" class="ui-link-btn" data-uid="${p.id}">${p.symbol} (${p.shortUnit})</button>` : "";
    }).join("");

    const childBtns = active.children.map(cid => {
      const c = unitById.get(cid);
      return c ? `<button type="button" class="ui-link-btn" data-uid="${c.id}">${c.symbol} (${c.shortUnit})</button>` : "";
    }).join("");

    const inspector = document.getElementById("unit-inspector");
    inspector.innerHTML = `
      <div class="ui-head">
        <span class="ui-symbol">${active.symbol}</span>
        <span class="ui-unit-pill">${active.shortUnit}</span>
      </div>
      <div style="font-weight:700;font-size:1rem;margin-bottom:4px">${active.name}</div>
      <div style="font-size:0.9rem;color:var(--text-muted)">${active.unitFull}</div>

      <div class="ui-row">
        <div class="ui-row-label">Công thức gốc</div>
        <div>${active.formula}</div>
      </div>

      <div class="ui-row">
        <div class="ui-row-label">Cách tự suy ra</div>
        <div>${active.why}</div>
      </div>

      ${parentBtns ? `
        <div class="ui-row">
          <div class="ui-row-label" style="color:#2563eb">Suy từ (viền xanh dương)</div>
          <div class="ui-links">${parentBtns}</div>
        </div>
      ` : ""}

      ${childBtns ? `
        <div class="ui-row">
          <div class="ui-row-label" style="color:#0d9488">Dùng để suy ra (viền xanh ngọc)</div>
          <div class="ui-links">${childBtns}</div>
        </div>
      ` : ""}
    `;

    inspector.querySelectorAll("[data-uid]").forEach(b => {
      b.addEventListener("click", () => {
        activeUnitId = b.dataset.uid;
        renderUnits();
      });
    });

    Object.values(groups).forEach(renderMath);
    renderMath(inspector);
  }

  // ===== TAB 4: GEOMETRY & SIMULATOR =====
  let activeGeo = "wire";
  function renderGeo() {
    const pills = document.getElementById("geo-pills");
    const detail = document.getElementById("geo-detail");
    pills.innerHTML = "";

    GEOMETRIES.forEach(g => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip ${g.id === activeGeo ? "active" : ""}`;
      btn.textContent = g.label;
      btn.addEventListener("click", () => {
        activeGeo = g.id;
        renderGeo();
      });
      pills.appendChild(btn);
    });

    const cur = GEOMETRIES.find(g => g.id === activeGeo);
    detail.innerHTML = `
      <div class="geo-box">
        <h4>Điện: ${cur.elecLabel}</h4>
        <div class="geo-box-eq">${cur.elecEq}</div>
      </div>
      <div class="geo-box">
        <h4>Từ: ${cur.magLabel}</h4>
        <div class="geo-box-eq">${cur.magEq}</div>
      </div>
      <div class="geo-note">${cur.note}</div>
    `;
    renderMath(detail);
  }

  let simSource = "disconnected";
  let simAction = "dielectric";
  const SIM_RESULTS = {
    "disconnected:dielectric": [
      ["Q", "same", "Không đổi", "Ngắt khỏi nguồn nên điện tích được bảo toàn."],
      ["C", "up", "Tăng ε lần", "$C = \\varepsilon\\varepsilon_0 S / d$."],
      ["D", "same", "Không đổi", "$D = \\sigma = Q/S$ chỉ phụ thuộc điện tích tự do."],
      ["E", "down", "Giảm ε lần", "$E = D/(\\varepsilon\\varepsilon_0)$."],
      ["U", "down", "Giảm ε lần", "$U = Q/C = Ed$."],
      ["W", "down", "Giảm ε lần", "$W = Q^2/(2C)$."]
    ],
    "disconnected:increase-d": [
      ["Q", "same", "Không đổi", "Ngắt khỏi nguồn nên $Q$ giữ nguyên."],
      ["C", "down", "Giảm", "$C = \\varepsilon_0 S / d$ tỉ lệ nghịch $d$."],
      ["D", "same", "Không đổi", "$D = Q/S$ không đổi."],
      ["E", "same", "Không đổi", "$E = Q/(\\varepsilon_0 S)$ độc lập với $d$!"],
      ["U", "up", "Tăng", "$U = Ed$ tăng theo $d$."],
      ["W", "up", "Tăng", "$W = Q^2/(2C)$ (công tay ta kéo thắng lực hút)."]
    ],
    "disconnected:decrease-d": [
      ["Q", "same", "Không đổi", "Ngắt khỏi nguồn nên $Q$ giữ nguyên."],
      ["C", "up", "Tăng", "$C = \\varepsilon_0 S / d$ tăng khi $d$ giảm."],
      ["D", "same", "Không đổi", "$D = Q/S$ không đổi."],
      ["E", "same", "Không đổi", "$E = Q/(\\varepsilon_0 S)$ độc lập với $d$!"],
      ["U", "down", "Giảm", "$U = Ed$ giảm theo $d$."],
      ["W", "down", "Giảm", "$W = Q^2/(2C)$ giảm."]
    ],
    "connected:dielectric": [
      ["U", "same", "Không đổi", "Vẫn mắc vào nguồn nên $U$ cố định."],
      ["C", "up", "Tăng ε lần", "$C = \\varepsilon\\varepsilon_0 S / d$."],
      ["E", "same", "Không đổi", "$E = U/d$ không đổi!"],
      ["D", "up", "Tăng ε lần", "$D = \\varepsilon\\varepsilon_0 E$ tăng $\\varepsilon$ lần."],
      ["Q", "up", "Tăng ε lần", "$Q = CU$ tăng $\\varepsilon$ lần."],
      ["W", "up", "Tăng ε lần", "$W = \\frac{1}{2}CU^2$ tăng $\\varepsilon$ lần."]
    ],
    "connected:increase-d": [
      ["U", "same", "Không đổi", "Vẫn nối nguồn nên $U$ không đổi."],
      ["C", "down", "Giảm", "$C = \\varepsilon_0 S / d$ giảm."],
      ["E", "down", "Giảm", "$E = U/d$ giảm khi $d$ tăng."],
      ["D", "down", "Giảm", "$D = \\varepsilon_0 E$ giảm."],
      ["Q", "down", "Giảm", "$Q = CU$ giảm."],
      ["W", "down", "Giảm", "$W = \\frac{1}{2}CU^2$ giảm."]
    ],
    "connected:decrease-d": [
      ["U", "same", "Không đổi", "Vẫn nối nguồn nên $U$ không đổi."],
      ["C", "up", "Tăng", "$C = \\varepsilon_0 S / d$ tăng."],
      ["E", "up", "Tăng", "$E = U/d$ tăng khi $d$ giảm."],
      ["D", "up", "Tăng", "$D = \\varepsilon_0 E$ tăng."],
      ["Q", "up", "Tăng", "$Q = CU$ tăng."],
      ["W", "up", "Tăng", "$W = \\frac{1}{2}CU^2$ tăng."]
    ]
  };

  function renderSim() {
    const out = document.getElementById("sim-output");
    const rows = SIM_RESULTS[`${simSource}:${simAction}`] || [];
    out.innerHTML = rows.map(([name, kind, badge, desc]) => `
      <div class="sim-metric">
        <div class="sim-metric-head">
          <span class="sim-metric-name">$${name}$</span>
          <span class="sim-badge sim-${kind}">${badge}</span>
        </div>
        <div class="sim-metric-desc">${desc}</div>
      </div>
    `).join("");
    renderMath(out);
  }

  // ===== TAB 5: FLASH QUIZ =====
  let flashItems = [];
  let flashAnswers = {};

  function initFlash() {
    flashItems = shuffle(FLASH_QUESTIONS).map(item => ({
      ...item,
      order: shuffle([0, 1, 2, 3])
    }));
    flashAnswers = {};
    renderFlash();
  }

  function renderFlash() {
    const grid = document.getElementById("flash-grid");
    grid.innerHTML = "";
    let ok = 0, bad = 0;

    flashItems.forEach((item, idx) => {
      const sel = flashAnswers[idx];
      const answered = sel !== undefined;
      const correctDisp = item.order.indexOf(item.ans);

      if (answered) {
        if (sel === correctDisp) ok++;
        else bad++;
      }

      const card = document.createElement("div");
      card.className = `flash-card ${answered ? (sel === correctDisp ? "is-ok" : "is-bad") : ""}`;
      card.innerHTML = `
        <div class="flash-q">${idx + 1}. ${item.q}</div>
        <div class="flash-opts">
          ${item.order.map((origIdx, dispIdx) => {
            let cls = "flash-opt";
            if (answered) {
              if (dispIdx === correctDisp) cls += " correct";
              else if (dispIdx === sel) cls += " wrong";
            }
            return `<button type="button" class="${cls}" data-q="${idx}" data-o="${dispIdx}" ${answered ? "disabled" : ""}>${item.opts[origIdx]}</button>`;
          }).join("")}
        </div>
        ${answered ? `<div class="flash-exp">${item.exp}</div>` : ""}
      `;

      card.querySelectorAll(".flash-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          flashAnswers[Number(btn.dataset.q)] = Number(btn.dataset.o);
          renderFlash();
        });
      });

      grid.appendChild(card);
    });

    document.getElementById("flash-done").textContent = `${ok + bad}/${flashItems.length}`;
    document.getElementById("flash-ok").textContent = String(ok);
    document.getElementById("flash-bad").textContent = String(bad);
    renderMath(grid);
  }

  // ===== SEARCH =====
  function buildSearchIndex() {
    const idx = [];
    STORY_STEPS.forEach(s => {
      idx.push({
        cat: `Bản đồ • ${s.chapters}`,
        title: `${s.num}: ${s.title}`,
        body: `${s.headline} ${s.summary} ${s.points.join(" ")}`
      });
    });
    SYMMETRY_ROWS.forEach(r => {
      idx.push({
        cat: "Song sinh Điện ↔ Từ",
        title: r.label,
        body: `Điện: ${r.elec} | Từ: ${r.mag}`
      });
    });
    UNITS.forEach(u => {
      idx.push({
        cat: `Đơn vị SI • ${u.shortUnit}`,
        title: `${u.symbol} — ${u.name}`,
        body: `${u.unitFull} — ${u.formula} — ${u.why}`
      });
    });
    GEOMETRIES.forEach(g => {
      idx.push({
        cat: "Máy sinh công thức (Đối xứng)",
        title: g.label,
        body: `${g.elecEq} ${g.magEq} ${g.note}`
      });
    });
    return idx;
  }

  const searchIndex = buildSearchIndex();
  let activeTab = "map";

  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    const resPanel = document.getElementById("cs-search-results");
    const grid = document.getElementById("search-results-grid");
    const tabPanels = document.querySelectorAll('[id^="tab-"]');

    if (!q) {
      resPanel.classList.add("hidden");
      tabPanels.forEach(p => p.classList.toggle("hidden", p.id !== `tab-${activeTab}`));
      return;
    }

    tabPanels.forEach(p => p.classList.add("hidden"));
    resPanel.classList.remove("hidden");

    const matches = searchIndex.filter(it =>
      (it.cat + " " + it.title + " " + it.body).toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      grid.innerHTML = `<div class="sr-item"><p>Không tìm thấy mục nào khớp với "<strong>${escapeHtml(query)}</strong>".</p></div>`;
      return;
    }

    grid.innerHTML = matches.map(m => `
      <div class="sr-item">
        <div class="sr-item-cat">${m.cat}</div>
        <h4>${m.title}</h4>
        <p>${m.body}</p>
      </div>
    `).join("");
    renderMath(grid);
  }

  // ===== EVENTS =====
  function bindEvents() {
    document.getElementById("btn-theme").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });

    // Tabs
    document.querySelectorAll(".cs-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        activeTab = tab.dataset.tab;
        document.querySelectorAll(".cs-tab").forEach(t => t.classList.toggle("active", t === tab));
        document.getElementById("cs-search").value = "";
        document.getElementById("cs-search-results").classList.add("hidden");
        document.querySelectorAll('[id^="tab-"]').forEach(p => {
          p.classList.toggle("hidden", p.id !== `tab-${activeTab}`);
        });
        renderMath(document.getElementById(`tab-${activeTab}`));
      });
    });

    // Symmetry mask toggles
    document.querySelectorAll("[data-mask]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-mask]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        symMask = btn.dataset.mask;
        renderSymmetry();
      });
    });

    // Simulator toggles
    document.querySelectorAll("[data-sim-source]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-sim-source]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        simSource = btn.dataset.simSource;
        renderSim();
      });
    });
    document.querySelectorAll("[data-sim-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-sim-action]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        simAction = btn.dataset.simAction;
        renderSim();
      });
    });

    // Flash reset
    document.getElementById("btn-flash-reset").addEventListener("click", initFlash);

    // Search
    const searchInput = document.getElementById("cs-search");
    searchInput.addEventListener("input", e => handleSearch(e.target.value));
    document.getElementById("btn-clear-search").addEventListener("click", () => {
      searchInput.value = "";
      handleSearch("");
    });

    window.addEventListener("load", () => {
      renderMath(document.body);
    });
  }

  // ===== INIT =====
  applyTheme(getSavedTheme());
  bindEvents();
  renderStory();
  renderSymmetry();
  renderUnits();
  renderGeo();
  renderSim();
  initFlash();
  renderMath(document.body);
})();
