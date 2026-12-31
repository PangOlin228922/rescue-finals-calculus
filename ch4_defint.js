// =========================================================================
// 模式 5：Ch4-3 定積分性質、幾何面積、高斯符號與不等式證明
// 完整覆蓋習題 4-3（大題 1(1)–(9)、大題 2(1)–(4)、大題 3(1)–(5)、大題 4(1)–(2)、大題 5）
// 並整合小考 2 全相關原題＋SVG 幾何面積圖解沙盒
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ==================== 自由互動沙盒：6 大幾何面積與分段積分 SVG 視覺圖解 + 奇偶秒殺檢測器 ====================
  const GEOM_VIEWS = [
    {
      name: '🔥 扇形拼圖：∫₀^(1/2) √3x + ∫_(1/2)¹ √(1−x²)（習4-3 #3(2) / 考2 #20）',
      tex: '\\int_0^{\\frac{1}{2}}\\sqrt{3}x\\,dx + \\int_{\\frac{1}{2}}^1\\sqrt{1-x^2}\\,dx = \\frac{1}{2}(1)^2\\cdot\\frac{\\pi}{3} = \\frac{\\pi}{6}',
      explain: '藍色直角三角形（底 $\\frac{1}{2}$、高 $\\frac{\\sqrt{3}}{2}$）與綠色圓弧下方（$x\\in[\\frac{1}{2},1]$）在點 $(\\frac{1}{2},\\frac{\\sqrt{3}}{2})$ 完美拼接成圓心角 $\\frac{\\pi}{3}$ ($60^\\circ$) 的單位圓扇形！',
      svg: () => {
        // 原點 (70, 200), 半徑 R = 160
        const ox = 70, oy = 200, R = 160;
        const px = ox + R * 0.5, py = oy - R * Math.sqrt(3) / 2; // (150, 61.4)
        const rx = ox + R, ry = oy;
        return `<svg viewBox="0 0 320 235" width="320" height="235">
          <line x1="35" y1="${oy}" x2="290" y2="${oy}" stroke="#64748b" stroke-width="1.5"/>
          <line x1="${ox}" y1="20" x2="${ox}" y2="220" stroke="#64748b" stroke-width="1.5"/>
          <!-- 單位圓四分之一輪廓 -->
          <path d="M ${ox} ${oy - R} A ${R} ${R} 0 0 1 ${rx} ${ry}" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
          <!-- 藍色三角形：0 到 1/2 -->
          <polygon points="${ox},${oy} ${px},${oy} ${px},${py.toFixed(1)}" fill="rgba(59,130,246,0.28)" stroke="#2563eb" stroke-width="2"/>
          <!-- 綠色圓弧下方：1/2 到 1 -->
          <path d="M ${px} ${oy} L ${px} ${py.toFixed(1)} A ${R} ${R} 0 0 1 ${rx} ${ry} Z" fill="rgba(22,163,74,0.25)" stroke="#15803d" stroke-width="2"/>
          <circle cx="${px}" cy="${py.toFixed(1)}" r="4.5" fill="#dc2626"/>
          <text x="${px + 6}" y="${(py - 6).toFixed(1)}" font-size="11.5" font-weight="800" fill="#dc2626">(1/2, √3/2)</text>
          <text x="${ox + 34}" y="${oy - 14}" font-size="12" font-weight="800" fill="#1d4ed8">θ = π/3</text>
          <text x="${px}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1/2</text>
          <text x="${rx}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1</text>
          <text x="${ox - 10}" y="${oy + 16}" font-size="12" font-weight="700" fill="#334155">0</text>
        </svg>`;
      }
    },
    {
      name: '📘 雙圓弧壓軸題：∫₀^(1/2) √(2x−x²) + ∫_(1/2)¹ √(1−x²)（習4-3 #5）',
      tex: '\\int_0^{\\frac{1}{2}}\\sqrt{1-(x-1)^2}\\,dx + \\int_{\\frac{1}{2}}^1\\sqrt{1-x^2}\\,dx = 2\\left(\\frac{1}{2}\\cdot\\frac{\\pi}{3} - \\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{3} - \\frac{\\sqrt{3}}{4}',
      explain: '配方 $\\sqrt{2x-x^2} = \\sqrt{1-(x-1)^2}$ 是圓心在 $(1,0)$、半徑 $1$ 的上半圓！與圓心在 $(0,0)$ 的單位圓對稱相交於 $x=\\frac{1}{2}$，每一塊都是「圓心角 $\\frac{\\pi}{3}$ 扇形 − 直角三角形」，兩塊對稱乘以 $2$！',
      svg: () => {
        const ox = 70, oy = 200, R = 160;
        const px = ox + R * 0.5, py = oy - R * Math.sqrt(3) / 2;
        const rx = ox + R;
        return `<svg viewBox="0 0 320 235" width="320" height="235">
          <line x1="35" y1="${oy}" x2="290" y2="${oy}" stroke="#64748b" stroke-width="1.5"/>
          <line x1="${ox}" y1="20" x2="${ox}" y2="220" stroke="#64748b" stroke-width="1.5"/>
          <path d="M ${ox} ${oy - R} A ${R} ${R} 0 0 1 ${rx} ${oy}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
          <path d="M ${ox} ${oy} A ${R} ${R} 0 0 1 ${rx} ${oy - R}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
          <!-- 左弧 [0, 1/2] -->
          <path d="M ${ox} ${oy} A ${R} ${R} 0 0 1 ${px} ${py.toFixed(1)} L ${px} ${oy} Z" fill="rgba(59,130,246,0.28)" stroke="#2563eb" stroke-width="2"/>
          <!-- 右弧 [1/2, 1] -->
          <path d="M ${px} ${oy} L ${px} ${py.toFixed(1)} A ${R} ${R} 0 0 1 ${rx} ${oy} Z" fill="rgba(168,85,247,0.25)" stroke="#7c3aed" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${px}" y2="${py.toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,3"/>
          <line x1="${rx}" y1="${oy}" x2="${px}" y2="${py.toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,3"/>
          <circle cx="${px}" cy="${py.toFixed(1)}" r="4.5" fill="#dc2626"/>
          <text x="${px}" y="${(py - 8).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">(1/2, √3/2)</text>
          <text x="${ox}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">0</text>
          <text x="${px}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1/2</text>
          <text x="${rx}" y="${oy + 16}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1</text>
        </svg>`;
      }
    },
    {
      name: '🔥 半圓與負長方形：∫₋₁¹ (−3 − √(1−x²))（習4-3 #1(9)）',
      tex: '\\int_{-1}^1 (-3 - \\sqrt{1-x^2})\\,dx = -\\left(3\\times 2 + \\frac{1}{2}\\pi(1)^2\\right) = -6 - \\frac{\\pi}{2}',
      explain: '提出負號後變為 $-( \\int_{-1}^1 3\\,dx + \\int_{-1}^1 \\sqrt{1-x^2}\\,dx )$，即「寬 2 高 3 的長方形」加上「半徑 1 的半圓」，全部在 $x$ 軸下方取負！',
      svg: () => `<svg viewBox="0 0 340 215" width="340" height="215">
        <line x1="30" y1="30" x2="310" y2="30" stroke="#334155" stroke-width="1.8"/>
        <line x1="170" y1="15" x2="170" y2="205" stroke="#64748b" stroke-width="1.4"/>
        <!-- 長方形 [-1, 1] x [-3, 0] -->
        <rect x="90" y="30" width="160" height="105" fill="rgba(59,130,246,0.2)" stroke="#2563eb" stroke-width="2"/>
        <!-- 下凸半圓 (R=80, 半徑在比例中用 55 示意) -->
        <path d="M 90 135 A 80 55 0 0 0 250 135 Z" fill="rgba(220,38,38,0.2)" stroke="#dc2626" stroke-width="2"/>
        <text x="170" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">長方形面積 = 3 × 2 = 6</text>
        <text x="170" y="168" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">半圓面積 = π/2</text>
        <text x="90" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">-1</text>
        <text x="250" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1</text>
      </svg>`
    },
    {
      name: '🔥 高斯階梯函數：∫₋₁² [x] dx 與 ∫₀² [x²] dx（習4-3 #3(4)(5)）',
      tex: '\\int_{-1}^2 [x]\\,dx = (-1) + 0 + 1 = 0 \\qquad \\int_0^2 [x^2]\\,dx = 0 + (\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3}) = 5 - \\sqrt{2} - \\sqrt{3}',
      explain: '高斯符號 $[x^2]$ 的跳躍點是讓 $x^2$ 為整數的 $x = 1, \\sqrt{2}, \\sqrt{3}, 2$！每一階都是水平長方形，寬度乘高度再加總！',
      svg: () => {
        // 畫 [x^2] 在 [0, 2] 上，x ∈ [0,2] 映射到 [50, 330] (寬 280 -> 140px/unit)
        const ox = 50, oy = 185, sx = 140, sy = 45;
        const x1 = ox + 1 * sx, x2 = ox + Math.SQRT2 * sx, x3 = ox + Math.sqrt(3) * sx, x4 = ox + 2 * sx;
        return `<svg viewBox="0 0 370 215" width="370" height="215">
          <line x1="30" y1="${oy}" x2="355" y2="${oy}" stroke="#64748b" stroke-width="1.5"/>
          <line x1="${ox}" y1="20" x2="${ox}" y2="200" stroke="#64748b" stroke-width="1.5"/>
          <!-- y=1 on [1, √2] -->
          <rect x="${x1}" y="${oy - sy}" width="${(x2 - x1).toFixed(1)}" height="${sy}" fill="rgba(59,130,246,0.28)" stroke="#2563eb" stroke-width="1.8"/>
          <!-- y=2 on [√2, √3] -->
          <rect x="${x2.toFixed(1)}" y="${oy - 2 * sy}" width="${(x3 - x2).toFixed(1)}" height="${2 * sy}" fill="rgba(22,163,74,0.26)" stroke="#15803d" stroke-width="1.8"/>
          <!-- y=3 on [√3, 2] -->
          <rect x="${x3.toFixed(1)}" y="${oy - 3 * sy}" width="${(x4 - x3).toFixed(1)}" height="${3 * sy}" fill="rgba(234,88,12,0.25)" stroke="#ea580c" stroke-width="1.8"/>
          <text x="${ox}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="700">0</text>
          <text x="${x1}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="700">1</text>
          <text x="${x2.toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="700">√2</text>
          <text x="${x3.toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="700">√3</text>
          <text x="${x4}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="700">2</text>
          <text x="${((x1 + x2) / 2).toFixed(1)}" y="${oy - sy - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">高=1</text>
          <text x="${((x2 + x3) / 2).toFixed(1)}" y="${oy - 2 * sy - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">高=2</text>
          <text x="${((x3 + x4) / 2).toFixed(1)}" y="${oy - 3 * sy - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">高=3</text>
        </svg>`;
      }
    },
    {
      name: '🔥 絕對值偶函數：∫₋₃³ |x²−1| dx（習4-3 #1(4) / 考2 #8）',
      tex: '\\int_{-3}^3 |x^2-1|\\,dx = 2\\left(\\int_0^1 (1-x^2)\\,dx + \\int_1^3 (x^2-1)\\,dx\\right) = 2\\left(\\frac{2}{3} + \\frac{20}{3}\\right) = \\frac{44}{3}',
      explain: '因 $y=|x^2-1|$ 左右對稱，先用偶函數性質只看 $[0,3]$ 再乘以 $2$：在 $[0,1]$ 上翻折變 $1-x^2$，在 $[1,3]$ 上保持 $x^2-1$！',
      svg: () => {
        const ox = 180, oy = 185, sx = 46, sy = 19;
        const pts = [];
        for (let i = -60; i <= 60; i++) {
          const x = (i / 60) * 3;
          const y = Math.abs(x * x - 1);
          pts.push(`${(ox + x * sx).toFixed(1)},${(oy - y * sy).toFixed(1)}`);
        }
        return `<svg viewBox="0 0 360 215" width="360" height="215">
          <line x1="25" y1="${oy}" x2="335" y2="${oy}" stroke="#64748b" stroke-width="1.5"/>
          <line x1="${ox}" y1="15" x2="${ox}" y2="200" stroke="#64748b" stroke-width="1.5"/>
          <polyline fill="rgba(59,130,246,0.2)" stroke="#2563eb" stroke-width="2.5" points="${ox - 3 * sx},${oy} ${pts.join(' ')} ${ox + 3 * sx},${oy}"/>
          <circle cx="${ox - sx}" cy="${oy}" r="4" fill="#dc2626"/>
          <circle cx="${ox + sx}" cy="${oy}" r="4" fill="#dc2626"/>
          <text x="${ox - 3 * sx}" y="${oy + 16}" text-anchor="middle" font-size="11.5">-3</text>
          <text x="${ox - sx}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">-1</text>
          <text x="${ox + sx}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">1</text>
          <text x="${ox + 3 * sx}" y="${oy + 16}" text-anchor="middle" font-size="11.5">3</text>
          <text x="${ox}" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">左右對稱：偶函數 = 2 × 右半邊</text>
        </svg>`;
      }
    },
    {
      name: '🔥 cos x 與 x 軸所圍面積（考2 #10 & #19）',
      tex: '\\int_{-\\frac{\\pi}{2}}^{\\pi}|\\cos x|\\,dx = 3 \\qquad \\int_0^{2\\pi}|\\cos x|\\,dx = 4',
      explain: '$y=\\cos x$ 每跨越寬度 $\\frac{\\pi}{2}$ 的半個拱形，面積剛好都是 $1$！算「面積」時 $x$ 軸下方那塊要取正值相加！',
      svg: () => {
        const ox = 85, oy = 115, sx = 34, sy = 72; // pi/2 -> 53px
        const xScale = 110 / Math.PI;
        const posPts = [], negPts = [];
        for (let i = 0; i <= 40; i++) {
          const x = -Math.PI / 2 + (Math.PI * i / 40);
          posPts.push(`${(ox + x * xScale).toFixed(1)},${(oy - Math.cos(x) * sy).toFixed(1)}`);
        }
        for (let i = 0; i <= 20; i++) {
          const x = Math.PI / 2 + (Math.PI / 2 * i / 20);
          negPts.push(`${(ox + x * xScale).toFixed(1)},${(oy - Math.cos(x) * sy).toFixed(1)}`);
        }
        return `<svg viewBox="0 0 320 215" width="320" height="215">
          <line x1="20" y1="${oy}" x2="300" y2="${oy}" stroke="#64748b" stroke-width="1.5"/>
          <line x1="${ox}" y1="20" x2="${ox}" y2="205" stroke="#64748b" stroke-width="1.5"/>
          <polygon points="${(ox - Math.PI / 2 * xScale).toFixed(1)},${oy} ${posPts.join(' ')} ${(ox + Math.PI / 2 * xScale).toFixed(1)},${oy}" fill="rgba(22,163,74,0.28)" stroke="#15803d" stroke-width="2"/>
          <polygon points="${(ox + Math.PI / 2 * xScale).toFixed(1)},${oy} ${negPts.join(' ')} ${(ox + Math.PI * xScale).toFixed(1)},${oy}" fill="rgba(220,38,38,0.25)" stroke="#dc2626" stroke-width="2"/>
          <text x="${ox}" y="${oy - 28}" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">面積 = 2</text>
          <text x="${(ox + 0.78 * Math.PI * xScale).toFixed(1)}" y="${oy + 38}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">面積 = 1</text>
          <text x="${(ox - Math.PI / 2 * xScale).toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-size="11.5">-π/2</text>
          <text x="${(ox + Math.PI / 2 * xScale).toFixed(1)}" y="${oy - 8}" text-anchor="middle" font-size="11.5">π/2</text>
          <text x="${(ox + Math.PI * xScale).toFixed(1)}" y="${oy - 8}" text-anchor="middle" font-size="11.5">π</text>
        </svg>`;
      }
    }
  ];

  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="geom">🖼️ 幾何面積＆分段積分 SVG 視覺畫布</button>
        <button type="button" class="sub-tab-btn" data-sb="parity">⚖️ 對稱區間奇偶函數秒殺檢測器</button>
      </div>
      <div data-sb-body="geom"></div>
      <div data-sb-body="parity" class="hidden"></div>
    `;

    const tabs = container.querySelectorAll('[data-sb]');
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sb;
        tabs.forEach(t => t.classList.toggle('active', t === btn));
        container.querySelectorAll('[data-sb-body]').forEach(p => {
          p.classList.toggle('hidden', p.dataset.sbBody !== key);
        });
      });
    });

    // --- Tab 1: 幾何面積 SVG 畫布 ---
    const geomBox = container.querySelector('[data-sb-body="geom"]');
    let gIdx = 0;

    function renderGeom() {
      const g = GEOM_VIEWS[gIdx];
      geomBox.innerHTML = `
        <div class="sandbox-panel">
          <h3>定積分幾何面積與分段圖解</h3>
          <div class="controls-group">
            <select class="match-select" style="flex:1;min-width:260px;" data-g-sel>
              ${GEOM_VIEWS.map((it, i) => `<option value="${i}" ${i === gIdx ? 'selected' : ''}>${E.escHtml(it.name)}</option>`).join('')}
            </select>
          </div>
          <div class="svg-box">${g.svg()}</div>
          <div class="math-hero-box" style="font-size:16px;">${E.renderTex(g.tex, true)}</div>
          <div class="puzzle-solution-box">${E.renderMathText(g.explain)}</div>
        </div>
      `;
      geomBox.querySelector('[data-g-sel]').addEventListener('change', e => {
        gIdx = Number(e.target.value);
        renderGeom();
      });
    }
    renderGeom();

    // --- Tab 2: 奇偶函數秒殺檢測器 ---
    const parBox = container.querySelector('[data-sb-body="parity"]');
    const PAR_CASES = [
      {
        title: '🔥 小考2 #6 / 習4-3 #3(1)',
        tex: '\\int_{-\\frac{\\pi}{4}}^{\\frac{\\pi}{4}} (\\tan^{2011} x^{99} + x^7)\\,dx',
        terms: [
          { t: '\\tan^{2011}(x^{99})', parity: '奇函數', keep: false, reason: '$(-x)^{99}=-x^{99},\\;\\tan(-u)=-\\tan u,\\;(-1)^{2011}=-1$' },
          { t: 'x^7', parity: '奇函數', keep: false, reason: '$(-x)^7 = -x^7$' }
        ],
        res: '0'
      },
      {
        title: '🔥 小考2 #27',
        tex: '\\int_{-2}^2 (3x^2 - 2x + 2\\sin(x^5))\\,dx',
        terms: [
          { t: '3x^2', parity: '偶函數', keep: true, reason: '$3(-x)^2 = 3x^2 \\implies 2\\int_0^2 3x^2\\,dx = 16$' },
          { t: '-2x', parity: '奇函數', keep: false, reason: '$-2(-x) = +2x = -(-2x)$' },
          { t: '2\\sin(x^5)', parity: '奇函數', keep: false, reason: '$2\\sin((-x)^5) = -2\\sin(x^5)$' }
        ],
        res: '16'
      },
      {
        title: '🔥 小考2 #28 / 習4-3 #1(5)',
        tex: '\\int_{-11}^{11} (x^{99} + x + 11)\\,dx',
        terms: [
          { t: 'x^{99}', parity: '奇函數', keep: false, reason: '奇數次方直接砍成 $0$' },
          { t: 'x', parity: '奇函數', keep: false, reason: '奇數次方直接砍成 $0$' },
          { t: '11', parity: '偶函數（常數）', keep: true, reason: '$2\\int_0^{11} 11\\,dx = 2\\times 11\\times 11 = 242$' }
        ],
        res: '242'
      },
      {
        title: '🔥 小考2 #30 / 習4-3 #1(6)',
        tex: '\\int_{-\\frac{\\pi}{4}}^{\\frac{\\pi}{4}} (\\cos 2x + \\sin 2x)\\,dx',
        terms: [
          { t: '\\cos 2x', parity: '偶函數', keep: true, reason: '$\\cos(-2x)=\\cos 2x \\implies 2\\int_0^{\\pi/4}\\cos 2x\\,dx = 1$' },
          { t: '\\sin 2x', parity: '奇函數', keep: false, reason: '$\\sin(-2x)=-\\sin 2x \\implies 0$' }
        ],
        res: '1'
      }
    ];
    parBox.innerHTML = `
      <div class="sandbox-panel">
        <h3>對稱區間 $[-a, a]$ 奇偶函數秒殺原則</h3>
        <div class="math-hero-box" style="font-size:16px;">
          ${E.renderTex('\\text{奇函數 } f(-x)=-f(x) \\implies \\int_{-a}^a f(x)\\,dx = 0 \\qquad \\text{偶函數 } f(-x)=f(x) \\implies \\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx', true)}
        </div>
        <div class="flash-grid">
          ${PAR_CASES.map(c => `
            <div class="flash-card">
              <span class="source-pill quiz">${E.escHtml(c.title)}</span>
              <div class="flash-q">${E.renderTex(c.tex, true)}</div>
              <div style="display:flex;flex-direction:column;gap:5px;font-size:12.5px;">
                ${c.terms.map(tm => `
                  <div style="padding:5px 9px;border-radius:7px;background:${tm.keep ? '#f0fdf4' : '#fef2f2'};border:1px solid ${tm.keep ? '#86efac' : '#fca5a5'};">
                    <strong style="color:${tm.keep ? '#15803d' : '#dc2626'};${tm.keep ? '' : 'text-decoration:line-through;'}">${E.renderTex(tm.t)}</strong>
                    （${E.escHtml(tm.parity)}）→ ${E.renderMathText(tm.reason)}
                  </div>
                `).join('')}
              </div>
              <div style="text-align:right;font-weight:800;color:#1d4ed8;">最終秒殺答案：${E.renderTex(c.res)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    const parH3 = parBox.querySelector('h3');
    if (parH3) parH3.innerHTML = E.renderMathText('對稱區間 $[-a, a]$ 奇偶函數秒殺原則');
  }

  // ==================== Ch4-3 習題原題庫 ====================
  const HW43 = {
    hw1_1_2: () => ({
      type: 'math-input',
      title: '習題 4-3 #1(1) & #1(2)｜多項式與根式定積分',
      mockTitle: '定積分基本計算',
      prompt: '求下列兩題定積分值：',
      mockPrompt: '求下列兩題定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #1(1)、#1(2)',
      mathTex: '(1)\\;\\int_1^4 (3x^2 - 2x + 3)\\,dx \\qquad (2)\\;\\int_1^4 \\frac{5}{\\sqrt{x}}\\,dx',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 57, accept: ['57'] },
        { label: '(2) 答案：', mode: 'num', value: 10, accept: ['10'] }
      ],
      hint: '(2) 寫成 $5x^{-1/2}$，反導函數為 $10x^{1/2}$！',
      steps: [
        '(1) $(x^3 - x^2 + 3x)\\big|_1^4 = (64 - 16 + 12) - (1 - 1 + 3) = 60 - 3 = 57$。',
        '(2) $10x^{\\frac{1}{2}}\\big|_1^4 = 10(2 - 1) = 10$。'
      ],
      answerTex: '(1)\\;57,\\quad (2)\\;10',
      explain: '分數次方積分記得除以新指數 $\\frac{1}{2}$ 等同乘以 $2$！'
    }),

    hw1_7_9: () => ({
      type: 'math-input',
      title: '習題 4-3 #1(7) & #1(9)｜奇函數與負半圓面積',
      mockTitle: '對稱區間與幾何定積分',
      prompt: '求下列兩題定積分值：',
      mockPrompt: '求下列兩題定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #1(7)、#1(9)',
      mathTex: '(1)\\;\\int_{-1}^1 \\sin(x^5)\\,dx \\qquad (2)\\;\\int_{-1}^1 (-3 - \\sqrt{1 - x^2})\\,dx',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 0, accept: ['0'] },
        { label: '(2) 答案（例：-pi/2 - 6）：', mode: 'num', value: -Math.PI / 2 - 6, accept: ['-pi/2-6', '-6-pi/2'] }
      ],
      hint: '(1) $\\sin(x^5)$ 為奇函數；(2) 提出負號後算長方形（寬 2 高 3）＋半徑 1 的半圓！',
      steps: [
        '(1) $\\sin((-x)^5) = -\\sin(x^5)$ 為奇函數，對稱區間 $[-1,1]$ 上積分為 $0$。',
        '(2) $-\\int_{-1}^1 (3 + \\sqrt{1-x^2})\\,dx = -(3\\times 2 + \\frac{1}{2}\\pi\\cdot 1^2) = -6 - \\frac{\\pi}{2}$。'
      ],
      answerTex: '(1)\\;0,\\quad (2)\\;-\\frac{\\pi}{2}-6',
      explain: '看到 $-\\sqrt{r^2-x^2}$ 要特別注意是負的半圓面積！'
    }),

    hw2_areas: () => ({
      type: 'math-input',
      title: '習題 4-3 #2(1)、(2)、(4)｜曲線與 x 軸所圍面積',
      mockTitle: '平面區域面積計算',
      prompt: '求下列三個曲線與 $x$ 軸在指定區間所圍之面積：',
      mockPrompt: '求下列三個區域的面積：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #2(1)、#2(2)、#2(4)',
      mathTex: '(1)\\;y=\\sqrt{x},\\;[1,9] \\qquad (2)\\;y=x^2,\\;[-1,2] \\qquad (3)\\;y=e^{2x},\\;[0,1]',
      fields: [
        { label: '(1) 面積：', mode: 'num', value: 52 / 3, accept: ['52/3'] },
        { label: '(2) 面積：', mode: 'num', value: 3, accept: ['3'] },
        { label: '(3) 面積（例：(e^2-1)/2）：', mode: 'num', value: (Math.E * Math.E - 1) / 2, accept: ['(e^2-1)/2', '1/2*(e^2-1)'] }
      ],
      hint: '(1) $\\frac{2}{3}x^{3/2}\\big|_1^9 = \\frac{2}{3}(27-1)$；(3) $\\frac{1}{2}e^{2x}\\big|_0^1$（別忘了 $e^0 = 1$）！',
      steps: [
        '(1) $\\int_1^9 x^{1/2}\\,dx = \\frac{2}{3}x^{3/2}\\big|_1^9 = \\frac{2}{3}(27-1) = \\frac{52}{3}$。（註：習題解答 PDF 中間行將 $\\frac{2}{3}$ 誤印成 $\\frac{3}{2}$，正確結果仍為 $\\frac{52}{3}$）',
        '(2) $\\int_{-1}^2 x^2\\,dx = \\frac{1}{3}x^3\\big|_{-1}^2 = \\frac{1}{3}(8 - (-1)) = 3$。',
        '(3) $\\int_0^1 e^{2x}\\,dx = \\frac{1}{2}e^{2x}\\big|_0^1 = \\frac{1}{2}(e^2 - 1)$。'
      ],
      answerTex: '(1)\\;\\frac{52}{3},\\quad (2)\\;3,\\quad (3)\\;\\frac{e^2-1}{2}',
      explain: '這三個函數在區間上恆大於等於 0，直接定積分即為面積。'
    }),

    hw3_floor_x: () => ({
      type: 'step-blank',
      title: '習題 4-3 #3(4)｜高斯符號 $\\int_{-1}^2 [x]\\,dx$ 分段拆解',
      mockTitle: '高斯函數定積分',
      prompt: '依高斯函數 $[x]$ 在每個整數區間的常數值，完成分段定積分計算：',
      mockPrompt: '補齊 $\\displaystyle\\int_{-1}^2 [x]\\,dx$ 的分段積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #3(4) 原題',
      mathTex: '\\int_{-1}^2 [x]\\,dx',
      tokens: ['-1', '0', '1', '2'],
      lines: [
        { badge: '分段', text: '$\\int_{-1}^2 [x]\\,dx = \\int_{-1}^0 (\\text{__BLANK_0__})\\,dx + \\int_0^1 (\\text{__BLANK_1__})\\,dx + \\int_1^2 (\\text{__BLANK_2__})\\,dx$' },
        { badge: '加總', text: '$= (-1) + 0 + 1 =$ __BLANK_3__ 。' }
      ],
      blanks: [
        { mode: 'num', value: -1, accept: ['-1'], width: 8 },
        { mode: 'num', value: 0, accept: ['0'], width: 8 },
        { mode: 'num', value: 1, accept: ['1'], width: 8 },
        { mode: 'num', value: 0, accept: ['0'], width: 8 }
      ],
      hint: '高斯函數 $[x]$ 為不大於 $x$ 的最大整數：在 $[-1,0)$ 為 $-1$，在 $[0,1)$ 為 $0$，在 $[1,2)$ 為 $1$！',
      steps: ['$\\int_{-1}^0 (-1)\\,dx + \\int_0^1 0\\,dx + \\int_1^2 1\\,dx = -1 + 0 + 1 = 0$。'],
      answerTex: '0',
      explain: '牢記 $\\int_{-1}^2 [x]\\,dx = 0$，小考 2 第 2 題與第 12 題都直接考到它！'
    }),

    hw3_floor_x2: () => ({
      type: 'math-input',
      title: '習題 4-3 #3(5)｜進階高斯函數 $\\int_0^2 [x^2]\\,dx$',
      mockTitle: '進階高斯函數定積分',
      prompt: '求下列含高斯符號之定積分精確值：',
      mockPrompt: '求下列定積分之精確值（其中 $[\\;]$ 為高斯符號）：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #3(5) 原題',
      mathTex: '\\int_0^2 [x^2]\\,dx',
      fields: [{ label: '請輸入精確答案（例：5 - sqrt(2) - sqrt(3)）：', mode: 'num', value: 5 - Math.SQRT2 - Math.sqrt(3), accept: ['5-sqrt(2)-sqrt(3)', '5-sqrt(3)-sqrt(2)'] }],
      hint: '以 $x = 1, \\sqrt{2}, \\sqrt{3}$ 切四段：$[x^2]$ 依序為 $0, 1, 2, 3$！',
      steps: [
        '在 $[0,1)$ 為 $0$、$[1,\\sqrt{2})$ 為 $1$、$[\\sqrt{2},\\sqrt{3})$ 為 $2$、$[\\sqrt{3},2)$ 為 $3$。',
        '原式 $= 0(1-0) + 1(\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3})$。',
        '合併同類項：$(-1+6) + (1-2)\\sqrt{2} + (2-3)\\sqrt{3} = 5 - \\sqrt{2} - \\sqrt{3}$。'
      ],
      answerTex: '5 - \\sqrt{2} - \\sqrt{3}',
      explain: '切點不是等距整數，而是讓 $x^2 = 1, 2, 3, 4$ 的 $x = 1, \\sqrt{2}, \\sqrt{3}, 2$！'
    }),

    hw4_ineq_1: () => ({
      type: 'step-blank',
      title: '習題 4-3 #4(1)｜定積分不等式估計證明（三角分式）',
      mockTitle: '定積分不等式證明填空',
      prompt: '補齊證明 $\\displaystyle\\frac{\\pi}{21} < \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\frac{dx}{1+\\sin^2 x} < \\frac{\\pi}{18}$ 的關鍵上下界：',
      mockPrompt: '補齊下列定積分不等式證明的上下界空欄：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #4(1) 證明原題',
      mathTex: '\\frac{\\pi}{21} < \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\frac{dx}{1 + \\sin^2 x} < \\frac{\\pi}{18}',
      tokens: ['3/2', '7/4', '4/7', '2/3', 'pi/12'],
      lines: [
        { badge: '範圍', text: '對所有 $x \\in [\\frac{\\pi}{4}, \\frac{\\pi}{3}]$，有 $\\frac{\\sqrt{2}}{2} \\le \\sin x \\le \\frac{\\sqrt{3}}{2}$。' },
        { badge: '分母界', text: '平方加 $1$ 得 __BLANK_0__ $\\le 1 + \\sin^2 x \\le$ __BLANK_1__ 。' },
        { badge: '取倒數', text: '取倒數不等號反向：__BLANK_2__ $\\le \\frac{1}{1+\\sin^2 x} \\le$ __BLANK_3__ 。' },
        { badge: '同積分', text: '區間長度為 $\\frac{\\pi}{3} - \\frac{\\pi}{4} = \\frac{\\pi}{12}$，乘上兩端得 $\\frac{4}{7}\\cdot\\frac{\\pi}{12} = \\frac{\\pi}{21}$ 與 $\\frac{2}{3}\\cdot\\frac{\\pi}{12} = \\frac{\\pi}{18}$！' }
      ],
      blanks: [
        { mode: 'num', value: 1.5, accept: ['3/2', '1.5'], width: 8 },
        { mode: 'num', value: 1.75, accept: ['7/4', '1.75'], width: 8 },
        { mode: 'num', value: 4 / 7, accept: ['4/7'], width: 8 },
        { mode: 'num', value: 2 / 3, accept: ['2/3'], width: 8 }
      ],
      hint: '$1 + (\\frac{\\sqrt{2}}{2})^2 = 1 + \\frac{1}{2} = \\frac{3}{2}$；$1 + (\\frac{\\sqrt{3}}{2})^2 = 1 + \\frac{3}{4} = \\frac{7}{4}$；取倒數要左右對調！',
      steps: [
        '$\\frac{\\sqrt{2}}{2} \\le \\sin x \\le \\frac{\\sqrt{3}}{2} \\implies \\frac{3}{2} \\le 1+\\sin^2 x \\le \\frac{7}{4}$。',
        '取倒數得 $\\frac{4}{7} \\le \\frac{1}{1+\\sin^2 x} \\le \\frac{2}{3}$。',
        '對 $[\\frac{\\pi}{4}, \\frac{\\pi}{3}]$ 積分（長度 $\\frac{\\pi}{12}$）：$\\frac{\\pi}{21} \\le \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}}\\frac{dx}{1+\\sin^2 x} \\le \\frac{\\pi}{18}$。'
      ],
      answerTex: '\\frac{4}{7} \\le \\frac{1}{1+\\sin^2 x} \\le \\frac{2}{3}',
      explain: '定積分比較定理的標準寫法：先夾出被積函數的常數上下界，再同取定積分！'
    }),

    hw4_ineq_2: () => ({
      type: 'step-blank',
      title: '習題 4-3 #4(2)｜定積分不等式證明（根式夾擠）',
      mockTitle: '定積分比較定理證明',
      prompt: '補齊證明 $\\displaystyle 0 < \\int_0^1 \\frac{x^7}{\\sqrt[3]{1+x^6}}\\,dx < \\frac{1}{8}$ 的關鍵步驟：',
      mockPrompt: '補齊下方不等式證明的空白處：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #4(2) 證明原題',
      mathTex: '0 < \\int_0^1 \\frac{x^7}{\\sqrt[3]{1 + x^6}}\\,dx < \\frac{1}{8}',
      tokens: ['1', 'x^7', '1/8', 'x^6', '1/7'],
      lines: [
        { badge: '分母界', text: '對 $x \\in (0,1)$，因 $1+x^6 > 1$，故 $0 < \\frac{1}{\\sqrt[3]{1+x^6}} <$ __BLANK_0__ 。' },
        { badge: '乘 x⁷', text: '同乘正數 $x^7$ 得 $0 < \\frac{x^7}{\\sqrt[3]{1+x^6}} <$ __BLANK_1__ 。' },
        { badge: '積分', text: '對 $[0,1]$ 同取定積分：$0 < \\int_0^1 \\frac{x^7}{\\sqrt[3]{1+x^6}}\\,dx < \\int_0^1 x^7\\,dx =$ __BLANK_2__ 。' }
      ],
      blanks: [
        { mode: 'num', value: 1, accept: ['1'], width: 8 },
        { mode: 'expr', varName: 'x', expr: 'x^7', testPoints: [0.2, 0.4, 0.6, 0.8], accept: ['x^7'], width: 9 },
        { mode: 'num', value: 1 / 8, accept: ['1/8', '0.125'], width: 9 }
      ],
      hint: '因為分母 $\\sqrt[3]{1+x^6} > 1$，把分母變小成 $1$ 會讓整個分數變大成 $x^7$，再積分 $\\int_0^1 x^7\\,dx = \\frac{1}{8}$！',
      steps: [
        '對 $x\\in(0,1)$，$0 < \\frac{1}{\\sqrt[3]{1+x^6}} < 1 \\implies 0 < \\frac{x^7}{\\sqrt[3]{1+x^6}} < x^7$。',
        '由定積分單調性：$0 < \\int_0^1\\frac{x^7}{\\sqrt[3]{1+x^6}}\\,dx < \\int_0^1 x^7\\,dx = \\frac{1}{8}$。'
      ],
      answerTex: '\\int_0^1 x^7\\,dx = \\frac{1}{8}',
      explain: '想把積分往「大」估計，就把分母縮小（例如把 $1+x^6$ 換成 $1$）！'
    }),

    hw5_double_arc: () => ({
      type: 'math-input',
      title: '習題 4-3 #5｜雙單位圓交疊弧面積（壓軸原題）',
      mockTitle: '幾何雙圓弧定積分',
      prompt: '配方後轉化為幾何面積，求下列定積分之和：',
      mockPrompt: '求下列定積分之和：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-3 #5 壓軸原題',
      mathTex: '\\int_0^{\\frac{1}{2}} \\sqrt{2x - x^2}\\,dx + \\int_{\\frac{1}{2}}^1 \\sqrt{1 - x^2}\\,dx',
      fields: [{ label: '請輸入精確答案（例：pi/3 - sqrt(3)/4）：', mode: 'num', value: Math.PI / 3 - Math.sqrt(3) / 4, accept: ['pi/3-sqrt(3)/4'] }],
      hint: '配方 $\\sqrt{2x-x^2} = \\sqrt{1-(x-1)^2}$！兩塊完全對稱，各自等於「圓心角 $\\frac{\\pi}{3}$ 扇形 − 底 $\\frac{1}{2}$ 高 $\\frac{\\sqrt{3}}{2}$ 的直角三角形」，記得乘以 $2$！',
      steps: [
        '配方得 $\\int_0^{\\frac{1}{2}}\\sqrt{1-(x-1)^2}\\,dx + \\int_{\\frac{1}{2}}^1\\sqrt{1-x^2}\\,dx$。',
        '兩塊圖形關於 $x=\\frac{1}{2}$ 對稱，各自為「半徑 $1$、圓心角 $\\frac{\\pi}{3}$ 的扇形」減去「底 $\\frac{1}{2}$、高 $\\frac{\\sqrt{3}}{2}$ 的三角形」。',
        '總面積 $= 2\\left(\\frac{1}{2}\\cdot 1^2\\cdot\\frac{\\pi}{3} - \\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{3} - \\frac{\\sqrt{3}}{4}$。'
      ],
      answerTex: '\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{4}',
      explain: '習題 4-3 最後一題！可切到「自由互動沙盒」看精準 SVG 幾何拼圖！'
    })
  };

  const Q2 = () => window.CalcQuizOrigData.EXAM2_ITEMS;
  const toSingle = it => window.CalcQuizOrigData.toSinglePuzzle(it);

  function makeProceduralDefInt(lv) {
    const kind = lv % 4;
    if (kind === 0) {
      const a = randInt(2, 5), c = randInt(2, 6);
      const ans = 2 * c * a;
      return {
        type: 'math-input',
        title: '無限變形｜高次奇函數 + 常數',
        mockTitle: '對稱區間定積分',
        prompt: '利用奇偶函數性質求下列定積分值：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-3 #1(5) / 小考2 #28 變形',
        mathTex: `\\int_{-${a}}^{${a}} (x^{77} + 5x^3 + ${c})\\,dx`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [String(ans)] }],
        hint: '奇數次方全部歸零，只剩常數 ' + c + ' 乘區間長度 ' + (2 * a) + '！',
        steps: [`$x^{77}$ 與 $5x^3$ 皆為奇函數積分為 $0$，原式 $= ${c}\\times ${2 * a} = ${ans}$。`],
        answerTex: String(ans),
        explain: '對稱區間秒殺常客！'
      };
    }
    if (kind === 1) {
      const r = randInt(2, 5);
      const h = randInt(1, 4);
      const ans = -(2 * r * h + 0.5 * Math.PI * r * r);
      const piPart = (r * r) % 2 === 0 ? `${(r * r) / 2}\\pi` : `\\frac{${r * r}\\pi}{2}`;
      return {
        type: 'math-input',
        title: '無限變形｜長方形與負半圓面積',
        mockTitle: '幾何面積定積分',
        prompt: '轉為幾何面積求下列定積分值：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-3 #1(9) 變形',
        mathTex: `\\int_{-${r}}^{${r}} (-${h} - \\sqrt{${r * r} - x^2})\\,dx`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [`-${2 * r * h}-${r * r}*pi/2`] }],
        hint: `提出負號，寬 $${2 * r}$ 高 $${h}$ 長方形加上半徑 $${r}$ 半圓！`,
        steps: [`$-(${h}\\times ${2 * r} + \\frac{1}{2}\\pi(${r})^2) = -${2 * r * h} - ${piPart}$。`],
        answerTex: `-${2 * r * h} - ${piPart}`,
        explain: '注意整體都在 $x$ 軸下方，必須加負號！'
      };
    }
    if (kind === 2) {
      const n = randInt(2, 5);
      // ∫_{-1}^n [x] dx = -1 + 0 + 1 + ... + (n-1) = n(n-1)/2 - 1
      const ans = (n * (n - 1)) / 2 - 1;
      return {
        type: 'math-input',
        title: '無限變形｜高斯函數定積分',
        mockTitle: '高斯符號定積分',
        prompt: '其中 $[x]$ 表示高斯函數，求下列定積分值：',
        mockPrompt: '求 $\\displaystyle\\int_{-1}^{' + n + '} [x]\\,dx$（$[x]$ 為高斯函數）：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-3 #3(4) 變形',
        mathTex: `\\int_{-1}^{${n}} [x]\\,dx`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [String(ans)] }],
        hint: `每個長度 1 的區間常數依序為 $-1, 0, 1, \\dots, ${n - 1}$，相加即可！`,
        steps: [`$-1 + 0 + 1 + \\cdots + ${n - 1} = \\frac{${n - 1}\\cdot ${n}}{2} - 1 = ${ans}$。`],
        answerTex: String(ans),
        explain: '等寬度為 $1$ 的階梯直接加總高度！'
      };
    }
    const k = [2, 3, 4][randInt(0, 2)];
    return {
      type: 'math-input',
      title: '無限變形｜$\\cos x$ 所圍面積',
      mockTitle: '三角函數區域面積',
      prompt: `求 $y = \\cos x$ 在 $0 \\le x \\le ${k}\\pi$ 與 $x$ 軸所圍之面積：`,
      mockPrompt: `求 $y = \\cos x$ 在 $[0, ${k}\\pi]$ 與 $x$ 軸所圍面積：`,
      sourceType: 'var', sourceLabel: '✨ 習題 4-3 #2(3) / 小考2 #19 變形',
      mathTex: `A = \\int_0^{${k}\\pi} |\\cos x|\\,dx`,
      fields: [{ label: '請輸入面積值：', mode: 'num', value: 2 * k, accept: [String(2 * k)] }],
      hint: '每 $\\frac{\\pi}{2}$ 的面積是 $1$，看區間長度共有幾個 $\\frac{\\pi}{2}$！',
      steps: [`共有 ${2 * k} 個寬 $\\frac{\\pi}{2}$ 的對稱拱形，每個面積為 $1$，總面積 $= ${2 * k}$。`],
      answerTex: String(2 * k),
      explain: '算面積取絕對值，每個 $\\frac{\\pi}{2}$ 拱形貢獻 $1$！'
    };
  }

  const WORLD1 = [
    { tag: '習1(1)(2)', gen: () => HW43.hw1_1_2() },
    { tag: '考2 #25', gen: () => toSingle(Q2()[24]) },
    { tag: '考2 #28', gen: () => toSingle(Q2()[27]) },
    { tag: '考2 #30', gen: () => toSingle(Q2()[29]) },
    { tag: '考2 #6', gen: () => toSingle(Q2()[5]) },
    { tag: '考2 #26', gen: () => toSingle(Q2()[25]) },
    { tag: '習1(7)(9)', gen: () => HW43.hw1_7_9() },
    { tag: '考2 #8', gen: () => toSingle(Q2()[7]) },
    { tag: '習2(1)(2)(4)', gen: () => HW43.hw2_areas() },
    { tag: '考2 #10', gen: () => toSingle(Q2()[9]) },
    { tag: '考2 #20扇形', gen: () => toSingle(Q2()[19]) },
    { tag: '習3(4)高斯', gen: () => HW43.hw3_floor_x() },
    { tag: '習3(5)[x²]', gen: () => HW43.hw3_floor_x2() },
    { tag: '習4(1)不等式', gen: () => HW43.hw4_ineq_1() },
    { tag: '習5雙圓弧', gen: () => HW43.hw5_double_arc() }
  ];

  function levelTag(lv) {
    if (lv <= 15) return WORLD1[lv - 1].tag;
    if (lv === 16) return '習4(2)不等式';
    if (lv === 17) return '考2 #2';
    if (lv === 18) return '考2 #12';
    return '4-3 變形';
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1[lv - 1].gen();
    if (lv === 16) return HW43.hw4_ineq_2();
    if (lv === 17) return toSingle(Q2()[1]);
    if (lv === 18) return toSingle(Q2()[11]);
    return makeProceduralDefInt(lv);
  }

  function getMockPuzzle(spec) {
    const id = spec && spec.id;
    if (id && HW43[id]) return HW43[id]();
    return makeProceduralDefInt(randInt(19, 30));
  }

  window.DefIntModule = E.createModule({
    id: 'def',
    containerId: 'subject-def',
    title: 'Ch4-3 定積分性質、幾何面積、高斯符號與不等式證明',
    subtitle: '涵蓋習題 4-3 全五大題（奇偶函數、絕對值、幾何面積、高斯函數、不等式證明、雙圓弧）＋SVG 幾何畫布。',
    storageKey: 'calc_prog_def_v1',
    worldNames: [
      '世界 1：📘 習題 4-3 與小考性質面積全制霸（第 1–15 關）',
      '世界 2：🚀 不等式補完、高斯組合與無限變形（第 16–30 關）'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
