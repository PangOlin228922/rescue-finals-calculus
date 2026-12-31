// =========================================================================
// 模式 3：Ch4-1 黎曼和與定積分定義（含 4-2 #3、#4 級數轉定積分與小考 2 黎曼和原題）
// 涵蓋習題 4-1 全題（1(1)-(5)、2 梯形面積驗證）＋習題 4-2 #3(1)(2)、#4＋小考 2 #15, #16, #23, #24
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ==================== 自由互動沙盒：黎曼和 SVG 視覺繪圖儀 + 級數轉積分拆解器 ====================
  const RIEM_FUNCS = [
    {
      name: 'f(x) = x，[0, 1]（習題 4-1 #1(1)）',
      fn: x => x, a: 0, b: 1, exact: 0.5, exactTex: '\\frac{1}{2}',
      fTex: 'x',
      steps: [
        '(a) 等分 $[0,1]$ 為 $n$ 份：$\\Delta x_i = \\frac{1-0}{n} = \\frac{1}{n}$。',
        '(b) 取右端點：$z_i = \\frac{i}{n},\\; i = 1,2,\\dots,n$。',
        '(c) $\\sum_{i=1}^n f(z_i)\\Delta x_i = \\sum_{i=1}^n \\frac{i}{n}\\cdot\\frac{1}{n} = \\frac{1}{n^2}\\cdot\\frac{n(n+1)}{2} = \\frac{n^2+n}{2n^2}$。',
        '(d) 取極限：$\\lim_{n\\to\\infty}\\frac{n^2+n}{2n^2} = \\frac{1}{2}$。'
      ]
    },
    {
      name: 'f(x) = 3x，[0, 2]（習題 4-1 #1(3)）',
      fn: x => 3 * x, a: 0, b: 2, exact: 6, exactTex: '6',
      fTex: '3x',
      steps: [
        '(a) 等分 $[0,2]$ 為 $n$ 份：$\\Delta x_i = \\frac{2-0}{n} = \\frac{2}{n}$。',
        '(b) 取右端點：$z_i = \\frac{2i}{n}$。',
        '(c) $\\sum_{i=1}^n 3\\left(\\frac{2i}{n}\\right)\\frac{2}{n} = \\frac{12}{n^2}\\sum_{i=1}^n i = \\frac{6n^2+6n}{n^2}$。',
        '(d) $\\int_0^2 3x\\,dx = \\lim_{n\\to\\infty}\\frac{6n^2+6n}{n^2} = 6$。（註：解答 PDF 末行誤植為 $\\int_2^5$，正確題目區間為 $[0,2]$）'
      ]
    },
    {
      name: 'f(x) = x²，[0, 4]（習題 4-1 #1(4)）',
      fn: x => x * x, a: 0, b: 4, exact: 64 / 3, exactTex: '\\frac{64}{3}',
      fTex: 'x^2',
      steps: [
        '(a) 等分 $[0,4]$ 為 $n$ 份：$\\Delta x_i = \\frac{4}{n}$。',
        '(b) 取右端點：$z_i = \\frac{4i}{n}$。',
        '(c) $\\sum_{i=1}^n \\left(\\frac{4i}{n}\\right)^2\\frac{4}{n} = \\frac{64}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} = \\frac{128n^3+192n^2+64n}{6n^3}$。',
        '(d) 取極限：$\\lim_{n\\to\\infty}\\frac{128n^3+192n^2+64n}{6n^3} = \\frac{64}{3}$。'
      ]
    },
    {
      name: 'f(x) = x³，[0, 3]（習題 4-1 #1(5) / 小考2 #24）',
      fn: x => x * x * x, a: 0, b: 3, exact: 81 / 4, exactTex: '\\frac{81}{4}',
      fTex: 'x^3',
      steps: [
        '(a) 等分 $[0,3]$ 為 $n$ 份：$\\Delta x_i = \\frac{3}{n}$。',
        '(b) 取右端點：$z_i = \\frac{3i}{n}$。',
        '(c) $\\sum_{i=1}^n \\left(\\frac{3i}{n}\\right)^3\\frac{3}{n} = \\frac{81}{n^4}\\cdot\\frac{n^2(n+1)^2}{4} = \\frac{81n^4+162n^3+81n^2}{4n^4}$。',
        '(d) 取極限：$\\lim_{n\\to\\infty}\\frac{81n^4+162n^3+81n^2}{4n^4} = \\frac{81}{4}$。'
      ]
    },
    {
      name: 'f(x) = 1 + x，[0, 1]（習題 4-2 #3(1) / 小考2 #15）',
      fn: x => 1 + x, a: 0, b: 1, exact: 1.5, exactTex: '\\frac{3}{2}',
      fTex: '1+x',
      steps: [
        '對應級數：$\\lim_{n\\to\\infty}\\left(\\frac{n+1}{n}+\\frac{n+2}{n}+\\cdots+\\frac{n+n}{n}\\right)\\frac{1}{n}$。',
        '每項改寫成 $(1+\\frac{k}{n})\\frac{1}{n}$，對應 $[0,1]$ 上 $f(x)=1+x$ 之右端點黎曼和。',
        '定積分值 $= \\int_0^1 (1+x)\\,dx = \\left(x + \\frac{x^2}{2}\\right)\\Big|_0^1 = \\frac{3}{2}$。'
      ]
    },
    {
      name: 'f(x) = 1/(1+x)，[0, 1]（習題 4-2 #3(2) / 小考2 #16）',
      fn: x => 1 / (1 + x), a: 0, b: 1, exact: Math.LN2, exactTex: '\\ln 2',
      fTex: '\\frac{1}{1+x}',
      steps: [
        '對應級數：$\\lim_{n\\to\\infty}\\left(\\frac{1}{n+1}+\\frac{1}{n+2}+\\cdots+\\frac{1}{n+n}\\right)$。',
        '每項提出 $\\frac{1}{n}$ 得 $\\sum_{k=1}^n \\frac{1}{1+k/n}\\cdot\\frac{1}{n} = \\int_0^1 \\frac{1}{1+x}\\,dx$（亦等於 $\\int_1^2 \\frac{1}{x}\\,dx$）。',
        '定積分值 $= \\ln(1+x)\\big|_0^1 = \\ln 2$。'
      ]
    }
  ];

  function buildRiemannSvg(fObj, n, sampleMode) {
    const W = 540, H = 240, padL = 46, padR = 20, padT = 18, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const a = fObj.a, b = fObj.b;
    let yMax = 0.001;
    for (let i = 0; i <= 80; i++) {
      const x = a + (b - a) * (i / 80);
      yMax = Math.max(yMax, fObj.fn(x));
    }
    yMax *= 1.12;

    const mapX = x => padL + ((x - a) / (b - a)) * plotW;
    const mapY = y => padT + plotH - (y / yMax) * plotH;

    const dx = (b - a) / n;
    let rects = '';
    let rSum = 0;
    for (let i = 0; i < n; i++) {
      const xL = a + i * dx;
      const xR = a + (i + 1) * dx;
      const z = sampleMode === 'left' ? xL : (sampleMode === 'mid' ? (xL + xR) / 2 : xR);
      const yVal = fObj.fn(z);
      rSum += yVal * dx;
      const rx = mapX(xL);
      const rw = Math.max(1, mapX(xR) - rx);
      const ry = mapY(yVal);
      const rh = Math.max(0, mapY(0) - ry);
      rects += `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="rgba(59,130,246,0.24)" stroke="#2563eb" stroke-width="${n > 30 ? 0.7 : 1.2}"/>`;
    }

    const curvePts = [];
    for (let i = 0; i <= 100; i++) {
      const x = a + (b - a) * (i / 100);
      curvePts.push(`${mapX(x).toFixed(1)},${mapY(fObj.fn(x)).toFixed(1)}`);
    }

    const svg = `
      <svg viewBox="0 0 ${W} ${H}" width="540" height="240">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#64748b" stroke-width="1.5"/>
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#64748b" stroke-width="1.5"/>
        ${rects}
        <polyline fill="none" stroke="#dc2626" stroke-width="2.8" points="${curvePts.join(' ')}"/>
        <text x="${padL}" y="${H - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${a}</text>
        <text x="${W - padR}" y="${H - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${b}</text>
        <text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#475569">區間 [${a}, ${b}]，等分 n = ${n}，Δx = ${((b - a) / n).toFixed(3)}</text>
        <text x="${padL - 8}" y="${padT + 8}" text-anchor="end" font-size="11" fill="#475569">${(yMax / 1.12).toFixed(1)}</text>
      </svg>
    `;
    return { svg, rSum };
  }

  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="plot">📊 黎曼和互動長方形繪圖儀（SVG）</button>
        <button type="button" class="sub-tab-btn" data-sb="convert">📐 級數極限 ↔ 定積分轉換對照表</button>
      </div>
      <div data-sb-body="plot"></div>
      <div data-sb-body="convert" class="hidden"></div>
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

    // --- Tab 1: 黎曼和繪圖儀 ---
    const plotBox = container.querySelector('[data-sb-body="plot"]');
    let fIdx = 2; // x^2
    let nDiv = 8;
    let sampleMode = 'right';

    function renderPlot() {
      const fObj = RIEM_FUNCS[fIdx];
      const { svg, rSum } = buildRiemannSvg(fObj, nDiv, sampleMode);
      const err = Math.abs(rSum - fObj.exact);

      plotBox.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>黎曼和矩形逼近互動模擬</h3>
            <span class="pill-info">黎曼和 ≈ ${rSum.toFixed(4)} ｜ 精確值 ≈ ${fObj.exact.toFixed(4)} ｜ 誤差 ${err.toFixed(4)}</span>
          </div>
          <div class="controls-group">
            <select class="match-select" style="flex:1;min-width:240px;" data-fn-sel>
              ${RIEM_FUNCS.map((f, i) => `<option value="${i}" ${i === fIdx ? 'selected' : ''}>${E.escHtml(f.name)}</option>`).join('')}
            </select>
            <label style="font-size:13px;font-weight:700;">分割數 n = <strong>${nDiv}</strong>
              <input type="range" min="2" max="50" step="1" value="${nDiv}" data-n-rng />
            </label>
          </div>
          <div class="controls-group">
            <button type="button" class="sub-tab-btn ${sampleMode === 'right' ? 'active' : ''}" data-sm="right">右端點（課本標準）</button>
            <button type="button" class="sub-tab-btn ${sampleMode === 'left' ? 'active' : ''}" data-sm="left">左端點</button>
            <button type="button" class="sub-tab-btn ${sampleMode === 'mid' ? 'active' : ''}" data-sm="mid">中點</button>
          </div>
          <div class="svg-box">${svg}</div>
          <div class="puzzle-solution-box">
            <strong>課本標準四步驟推導（${E.renderTex(`\\int_${fObj.a}^${fObj.b} ${fObj.fTex}\\,dx = ${fObj.exactTex}`, false)}）：</strong>
            <div class="deriv-steps">
              ${fObj.steps.map(st => `<div class="deriv-step">${E.renderMathText(st)}</div>`).join('')}
            </div>
          </div>
        </div>
      `;
      plotBox.querySelector('[data-fn-sel]').addEventListener('change', e => { fIdx = Number(e.target.value); renderPlot(); });
      plotBox.querySelector('[data-n-rng]').addEventListener('input', e => { nDiv = Number(e.target.value); renderPlot(); });
      plotBox.querySelectorAll('[data-sm]').forEach(b => {
        b.addEventListener('click', () => { sampleMode = b.dataset.sm; renderPlot(); });
      });
    }
    renderPlot();

    // --- Tab 2: 級數極限轉定積分速查 ---
    const convBox = container.querySelector('[data-sb-body="convert"]');
    convBox.innerHTML = `
      <div class="sandbox-panel">
        <h3>級數極限 ↔ 定積分轉換公式與常考原題對照</h3>
        <div class="math-hero-box">
          ${E.renderTex('\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{k=1}^n f\\!\\left(a + k\\cdot\\frac{b-a}{n}\\right) = \\int_a^b f(x)\\,dx \\qquad\\text{特別地 } [0,1]:\\; \\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n f\\!\\left(\\frac{k}{n}\\right) = \\int_0^1 f(x)\\,dx', true)}
        </div>
        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr><th>出處</th><th>題目級數極限</th><th>${E.renderMathText('拆出 $\\frac{k}{n}$ 與 $\\frac{1}{n}$')}</th><th>對應定積分與答案</th></tr>
            </thead>
            <tbody>
              <tr>
                <td class="row-head">🔥 小考2 #15<br>📘 習題4-2 #3(1)</td>
                <td>${E.renderTex('\\lim_{n\\to\\infty}\\left(\\frac{n+1}{n}+\\cdots+\\frac{n+n}{n}\\right)\\frac{1}{n}')}</td>
                <td>${E.renderTex('\\sum_{k=1}^n\\left(1+\\frac{k}{n}\\right)\\frac{1}{n}')}</td>
                <td>${E.renderTex('\\int_0^1(1+x)\\,dx = \\frac{3}{2}')}</td>
              </tr>
              <tr>
                <td class="row-head">🔥 小考2 #16<br>📘 習題4-2 #3(2)</td>
                <td>${E.renderTex('\\lim_{n\\to\\infty}\\left(\\frac{1}{n+1}+\\cdots+\\frac{1}{n+n}\\right)')}</td>
                <td>${E.renderTex('\\sum_{k=1}^n\\frac{1}{1+\\frac{k}{n}}\\cdot\\frac{1}{n}')}</td>
                <td>${E.renderTex('\\int_0^1\\frac{1}{1+x}\\,dx = \\int_1^2\\frac{1}{x}\\,dx = \\ln 2')}</td>
              </tr>
              <tr>
                <td class="row-head">🔥 小考2 #23</td>
                <td>${E.renderTex('\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac{k^2+n^2}{n^3}')}</td>
                <td>${E.renderTex('\\sum_{k=1}^n\\left[\\left(\\frac{k}{n}\\right)^2+1\\right]\\frac{1}{n}')}</td>
                <td>${E.renderTex('\\int_0^1(x^2+1)\\,dx = \\frac{4}{3}')}</td>
              </tr>
              <tr>
                <td class="row-head">📘 習題4-2 #4</td>
                <td>${E.renderTex('\\int_0^{10}f(x)\\,dx=1,\\;\\text{求}\\int_0^5 f(2x)\\,dx')}</td>
                <td>${E.renderTex('\\frac{1}{2}\\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{10k}{n}\\right)\\frac{10}{n}')}</td>
                <td>${E.renderTex('\\frac{1}{2}\\int_0^{10}f(x)\\,dx = \\frac{1}{2}')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:9px;padding:10px 13px;font-size:13px;line-height:1.8;">
          ${E.renderMathText('**📌 習題 4-1 必背三大級數和公式：**\n① $\\displaystyle\\sum_{i=1}^n i = \\frac{n(n+1)}{2}$　② $\\displaystyle\\sum_{i=1}^n i^2 = \\frac{n(n+1)(2n+1)}{6}$　③ $\\displaystyle\\sum_{i=1}^n i^3 = \\frac{n^2(n+1)^2}{4}$')}
        </div>
      </div>
    `;
  }

  // ==================== Ch4-1 題庫（含習題 4-1 全部 + 4-2 #3/#4 + 小考 2 黎曼和） ====================
  const RIEM_PUZZLES = {
    sum_formulas: () => ({
      type: 'match',
      title: '黎曼和必背三大級數和公式配對',
      mockTitle: '常見求和公式配對',
      prompt: '用黎曼和定義求定積分時，以下四個求和公式是展開 $\\sum f(z_i)\\Delta x_i$ 的必備工具，請正確配對：',
      mockPrompt: '為下列四個求和式選擇正確的封閉公式：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-1 必備公式',
      legend: [
        { key: 'A', text: '$cn$' },
        { key: 'B', text: '$\\dfrac{n(n+1)}{2}$' },
        { key: 'C', text: '$\\dfrac{n(n+1)(2n+1)}{6}$' },
        { key: 'D', text: '$\\dfrac{n^2(n+1)^2}{4}$' }
      ],
      choices: ['A', 'B', 'C', 'D'],
      items: [
        { left: '$\\displaystyle\\sum_{i=1}^n c$（$c$ 為常數）', answer: 'A' },
        { left: '$\\displaystyle\\sum_{i=1}^n i$', answer: 'B' },
        { left: '$\\displaystyle\\sum_{i=1}^n i^2$', answer: 'C' },
        { left: '$\\displaystyle\\sum_{i=1}^n i^3$', answer: 'D' }
      ],
      hint: '記住最高次係數：$\\sum i \\sim \\frac{n^2}{2}$、$\\sum i^2 \\sim \\frac{n^3}{3}$、$\\sum i^3 \\sim \\frac{n^4}{4}$！',
      steps: ['常數和 $cn$、一次和 $\\frac{n(n+1)}{2}$、平方和 $\\frac{n(n+1)(2n+1)}{6}$、立方和 $\\left(\\frac{n(n+1)}{2}\\right)^2$。'],
      explain: '這四條公式幾乎佔了習題 4-1 每一題的核心計算！'
    }),

    hw41_1_step: () => ({
      type: 'step-blank',
      title: '習題 4-1 #1(1)｜黎曼和四步驟定義求 $\\int_0^1 x\\,dx$',
      mockTitle: '黎曼和四步驟推導',
      prompt: '依習題 4-1 標準四步驟（正則分割＋右端點），補齊計算 $\\displaystyle\\int_0^1 x\\,dx$ 的空格：',
      mockPrompt: '補齊利用右端點黎曼和計算 $\\displaystyle\\int_0^1 x\\,dx$ 的各步驟空格：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-1 #1(1)',
      mathTex: '\\int_0^1 x\\,dx',
      tokens: ['1/n', 'i/n', '(n^2+n)/(2n^2)', '1/2', '2/n'],
      lines: [
        { badge: '(a) 等分', text: '將 $[0,1]$ 等分成 $n$ 份，每一等份長 $\\Delta x_i = \\frac{1-0}{n} =$ __BLANK_0__ 。' },
        { badge: '(b) 右端點', text: '取右端點 $z_i = x_i =$ __BLANK_1__ （$i = 1,2,\\dots,n$）。' },
        { badge: '(c) 黎曼和', text: '$\\sum_{i=1}^n f(z_i)\\Delta x_i = \\frac{1}{n^2}\\sum_{i=1}^n i = \\frac{1}{n^2}\\cdot\\frac{n(n+1)}{2} =$ __BLANK_2__ 。' },
        { badge: '(d) 取極限', text: '$\\int_0^1 x\\,dx = \\lim_{n\\to\\infty}\\sum_{i=1}^n f(z_i)\\Delta x_i =$ __BLANK_3__ 。' }
      ],
      blanks: [
        { mode: 'expr', varName: 'n', expr: '1/n', testPoints: [2, 4, 8, 10], accept: ['1/n'], placeholder: '1/n', width: 9 },
        { mode: 'text', accept: ['i/n'], placeholder: 'i/n', width: 9 },
        { mode: 'expr', varName: 'n', expr: '(n^2+n)/(2*n^2)', testPoints: [2, 4, 5, 10], accept: ['(n^2+n)/(2n^2)', '(n+1)/(2n)'], placeholder: '(n+1)/(2n)', width: 15 },
        { mode: 'num', value: 0.5, accept: ['1/2', '0.5'], placeholder: '1/2', width: 9 }
      ],
      hint: '$\\Delta x_i = \\frac{b-a}{n} = \\frac{1}{n}$；右端點 $z_i = a + i\\Delta x_i = \\frac{i}{n}$；套用 $\\sum i = \\frac{n(n+1)}{2}$。',
      steps: RIEM_FUNCS[0].steps,
      answerTex: '\\frac{1}{2}',
      explain: '記熟 (a) Δx → (b) 右端點 zᵢ → (c) 展開求和 → (d) 取極限四步驟，考場計算題穩拿滿分！'
    }),

    hw41_2_3: () => ({
      type: 'step-blank',
      title: '習題 4-1 #1(2) & #1(3)｜常數與線性函數黎曼和',
      mockTitle: '常數與線性黎曼和計算',
      prompt: '依黎曼和定義填入 $\\displaystyle\\int_2^5 8\\,dx$ 與 $\\displaystyle\\int_0^2 3x\\,dx$ 的分割參數與積分值：',
      mockPrompt: '計算 $\\displaystyle\\int_2^5 8\\,dx$ 與 $\\displaystyle\\int_0^2 3x\\,dx$ 的相關量：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-1 #1(2)、#1(3)',
      mathTex: '(1)\\;\\int_2^5 8\\,dx \\qquad (2)\\;\\int_0^2 3x\\,dx',
      tokens: ['3/n', '24', '2/n', '6'],
      lines: [
        { badge: '#1(2)', text: '對 $\\int_2^5 8\\,dx$：等分長 $\\Delta x_i =$ __BLANK_0__ ，右端點 $z_i = 2 + \\frac{3i}{n}$，積分值 $=$ __BLANK_1__ 。' },
        { badge: '#1(3)', text: '對 $\\int_0^2 3x\\,dx$：等分長 $\\Delta x_i =$ __BLANK_2__ ，右端點 $z_i = \\frac{2i}{n}$，積分值 $=$ __BLANK_3__ 。' }
      ],
      blanks: [
        { mode: 'expr', varName: 'n', expr: '3/n', testPoints: [2, 3, 6, 9], accept: ['3/n'], width: 9 },
        { mode: 'num', value: 24, accept: ['24'], width: 9 },
        { mode: 'expr', varName: 'n', expr: '2/n', testPoints: [2, 4, 6, 8], accept: ['2/n'], width: 9 },
        { mode: 'num', value: 6, accept: ['6'], width: 9 }
      ],
      hint: '$\\Delta x_i = \\frac{b-a}{n}$；$\\sum_{i=1}^n 8\\cdot\\frac{3}{n} = 24$；$\\int_0^2 3x\\,dx = \\lim_{n\\to\\infty}\\frac{6n^2+6n}{n^2} = 6$。',
      steps: [
        '#1(2)：$\\Delta x_i = \\frac{5-2}{n}=\\frac{3}{n}$，$\\sum_{i=1}^n 8\\cdot\\frac{3}{n} = 24$。',
        '#1(3)：$\\Delta x_i = \\frac{2-0}{n}=\\frac{2}{n}$，$\\sum_{i=1}^n 3(\\frac{2i}{n})\\frac{2}{n} = \\frac{12}{n^2}\\cdot\\frac{n(n+1)}{2} \\to 6$。'
      ],
      answerTex: '(1)\\;24, \\quad (2)\\;6',
      explain: '區間起點 $a \\ne 0$ 時，右端點記得加上 $a$：$z_i = a + i\\Delta x_i$！'
    }),

    hw41_4_step: () => ({
      type: 'step-blank',
      title: '習題 4-1 #1(4)｜黎曼和求 $\\int_0^4 x^2\\,dx$',
      mockTitle: '二次函數黎曼和',
      prompt: '補齊利用右端點黎曼和計算 $\\displaystyle\\int_0^4 x^2\\,dx$ 的關鍵步驟：',
      mockPrompt: '補齊 $\\displaystyle\\int_0^4 x^2\\,dx$ 的黎曼和推導：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-1 #1(4)',
      mathTex: '\\int_0^4 x^2\\,dx',
      tokens: ['4/n', '64', '64/3', '16', '32/3'],
      lines: [
        { badge: '(a) 等分', text: '等分 $[0,4]$ 為 $n$ 份：$\\Delta x_i =$ __BLANK_0__ ，右端點 $z_i = \\frac{4i}{n}$。' },
        { badge: '(c) 求和', text: '$\\sum_{i=1}^n \\left(\\frac{4i}{n}\\right)^2\\cdot\\frac{4}{n} = \\frac{\\text{__BLANK_1__}}{n^3}\\sum_{i=1}^n i^2 = \\frac{64}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6}$。' },
        { badge: '(d) 取極限', text: '$\\int_0^4 x^2\\,dx = \\lim_{n\\to\\infty}\\frac{128n^3 + 192n^2 + 64n}{6n^3} =$ __BLANK_2__ 。' }
      ],
      blanks: [
        { mode: 'expr', varName: 'n', expr: '4/n', testPoints: [2, 4, 8, 10], accept: ['4/n'], width: 9 },
        { mode: 'num', value: 64, accept: ['64'], width: 9 },
        { mode: 'num', value: 64 / 3, accept: ['64/3'], width: 10 }
      ],
      hint: '$4^2 \\times 4 = 64$；最高次項係數比為 $\\frac{64\\times 2}{6} = \\frac{64}{3}$！',
      steps: RIEM_FUNCS[2].steps,
      answerTex: '\\frac{64}{3}',
      explain: '看到 $n^3$ 除以 $n^3$，只要抓分子分母最高次係數比 $\\frac{128}{6}=\\frac{64}{3}$ 就對了！'
    }),

    hw41_5_step: () => ({
      type: 'step-blank',
      title: '習題 4-1 #1(5) / 小考 2 #24｜區域 $R$ 面積 $\\int_0^3 x^3\\,dx$',
      mockTitle: '三次函數區域面積',
      prompt: '求區域 $R = \\{(x,y)\\mid 0\\le x\\le 3,\\; 0\\le y\\le x^3\\}$ 的面積（補齊黎曼和步驟與最終面積）：',
      mockPrompt: '求 $R = \\{(x,y)\\mid 0\\le x\\le 3,\\; 0\\le y\\le x^3\\}$ 的黎曼和係數與面積：',
      sourceType: 'quiz', sourceLabel: '🔥 小考2 #24・📘 習題 4-1 #1(5)',
      mathTex: '\\int_0^3 x^3\\,dx',
      tokens: ['3/n', '81', '81/4', '27'],
      lines: [
        { badge: '(a) 等分', text: '將 $[0,3]$ 等分 $n$ 份：$\\Delta x_i =$ __BLANK_0__ ，右端點 $z_i = \\frac{3i}{n}$。' },
        { badge: '(c) 求和', text: '$\\sum_{i=1}^n \\left(\\frac{3i}{n}\\right)^3\\cdot\\frac{3}{n} = \\frac{\\text{__BLANK_1__}}{n^4}\\sum_{i=1}^n i^3 = \\frac{81}{n^4}\\cdot\\frac{n^2(n+1)^2}{4}$。' },
        { badge: '(d) 取極限', text: '區域 $R$ 的面積 $= \\lim_{n\\to\\infty}\\frac{81n^4+162n^3+81n^2}{4n^4} =$ __BLANK_2__ 。' }
      ],
      blanks: [
        { mode: 'expr', varName: 'n', expr: '3/n', testPoints: [2, 3, 6, 9], accept: ['3/n'], width: 9 },
        { mode: 'num', value: 81, accept: ['81'], width: 9 },
        { mode: 'num', value: 81 / 4, accept: ['81/4', '20.25'], width: 10 }
      ],
      hint: '$3^3 \\times 3 = 81$，套用 $\\sum i^3 = \\frac{n^2(n+1)^2}{4}$，取極限得 $\\frac{81}{4}$。',
      steps: RIEM_FUNCS[3].steps,
      answerTex: '\\frac{81}{4}',
      explain: '這題直接出現在小考 2 第 24 題！'
    }),

    hw41_trapezoid: () => ({
      type: 'step-blank',
      title: '習題 4-1 #2｜直線面積定積分與梯形面積驗證',
      mockTitle: '梯形面積黎曼和驗證',
      prompt: '給予直線 $y = f(x) = b + \\frac{b-a}{h}(x-h)$，利用右端點黎曼和求區域 $R=\\{(x,y)\\mid 0\\le x\\le h,\\; 0\\le y\\le f(x)\\}$ 面積並驗證梯形公式：',
      mockPrompt: '補齊直線 $y = b + \\frac{b-a}{h}(x-h)$ 在 $[0,h]$ 上黎曼和推導：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-1 #2 原題',
      mathTex: '\\int_0^h \\left(b + \\frac{b-a}{h}(x-h)\\right)dx',
      tokens: ['h/n', 'a', 'ah', '(a+b)h/2'],
      lines: [
        { badge: '(a) 等分', text: '將 $[0,h]$ 等分成 $n$ 份：$\\Delta x_i =$ __BLANK_0__ ，右端點 $z_i = \\frac{ih}{n}$。' },
        { badge: '(c) 化簡', text: '代入 $z_i$：$b + \\frac{b-a}{h}(\\frac{ih}{n} - h) = b + \\frac{(b-a)i}{n} - (b-a) =$ __BLANK_1__ $+ \\frac{(b-a)i}{n}$。' },
        { badge: '(c) 求和', text: '$\\sum_{i=1}^n f(z_i)\\Delta x_i = $ __BLANK_2__ $+ \\frac{(b-a)h}{n^2}\\cdot\\frac{n(n+1)}{2}$。' },
        { badge: '(d) 驗證', text: '取 $n\\to\\infty$ 得 $ah + \\frac{(b-a)h}{2} =$ __BLANK_3__ （恰為上底 $a$、下底 $b$、高 $h$ 之梯形面積！）。' }
      ],
      blanks: [
        { mode: 'text', accept: ['h/n'], width: 9 },
        { mode: 'text', accept: ['a'], width: 8 },
        { mode: 'text', accept: ['ah', 'a*h'], width: 9 },
        { mode: 'text', accept: ['(a+b)h/2', '(a+b)*h/2', '((a+b)h)/2', 'h(a+b)/2', '(b+a)h/2'], width: 14 }
      ],
      hint: '$b - (b-a) = a$；常數 $a$ 加 $n$ 次乘上 $\\frac{h}{n}$ 得 $ah$；最後 $ah + \\frac{(b-a)h}{2} = \\frac{(a+b)h}{2}$。',
      steps: [
        '(a) $\\Delta x_i = \\frac{h}{n}$；(b) $z_i = \\frac{ih}{n}$。',
        '(c) $f(z_i) = a + \\frac{(b-a)i}{n}$，故黎曼和 $= ah + \\frac{(b-a)h}{n^2}\\cdot\\frac{n(n+1)}{2}$。',
        '(d) 取極限 $= ah + \\frac{(b-a)h}{2} = \\frac{(a+b)h}{2} =$ 梯形面積。'
      ],
      answerTex: '\\frac{(a+b)h}{2}',
      explain: '習題 4-1 第 2 大題證明題，化簡出 $a + \\frac{(b-a)i}{n}$ 後就豁然開朗！'
    }),

    hw42_3_2_val: () => ({
      type: 'math-input',
      title: '習題 4-2 #3(2)｜調和級數黎曼和求值',
      mockTitle: '級數極限轉定積分求值',
      prompt: '將下列級數寫成定積分後，求出其精確極限值：',
      mockPrompt: '求下列級數極限之精確值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #3(2)（小考2 #16 原型）',
      mathTex: '\\lim_{n\\to\\infty}\\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\cdots + \\frac{1}{n+n}\\right)',
      fields: [{ label: '請輸入極限值（如 ln2）：', mode: 'num', value: Math.LN2, accept: ['ln2', 'ln(2)'] }],
      hint: '每項分母提 $n$ 得 $\\sum_{k=1}^n \\frac{1}{1+k/n}\\cdot\\frac{1}{n} = \\int_1^2 \\frac{1}{x}\\,dx$！',
      steps: RIEM_FUNCS[5].steps,
      answerTex: '\\ln 2',
      explain: '小考 2 #16 問的是被積函數 $f(x)=\\frac{1}{1+x}$，習題 4-2 #3(2) 則進一步算出積分值 $\\ln 2$！'
    }),

    hw42_4_scale: () => ({
      type: 'math-input',
      title: '習題 4-2 #4｜用黎曼和觀念求伸縮積分',
      mockTitle: '連續函數伸縮定積分',
      prompt: '假設 $f(x)$ 為連續函數且 $\\displaystyle\\int_0^{10} f(x)\\,dx = 1$，利用黎曼和觀念求 $\\displaystyle\\int_0^5 f(2x)\\,dx$：',
      mockPrompt: '假設 $f(x)$ 連續且 $\\displaystyle\\int_0^{10} f(x)\\,dx = 1$，求 $\\displaystyle\\int_0^5 f(2x)\\,dx$：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #4 原題',
      mathTex: '\\int_0^{10} f(x)\\,dx = 1 \\implies \\int_0^5 f(2x)\\,dx = \\,?',
      fields: [{ label: '請輸入積分值：', mode: 'num', value: 0.5, accept: ['1/2', '0.5'] }],
      hint: '寫出 $[0,5]$ 的黎曼和：$\\sum f(2\\cdot\\frac{5k}{n})\\frac{5}{n} = \\frac{1}{2}\\sum f(\\frac{10k}{n})\\frac{10}{n} = \\frac{1}{2}\\int_0^{10} f(x)\\,dx$！',
      steps: [
        '$\\int_0^5 f(2x)\\,dx = \\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(2\\cdot\\frac{5k}{n}\\right)\\frac{5}{n} = \\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{10k}{n}\\right)\\frac{5}{n}$。',
        '補出 $\\frac{10}{n}$：$= \\frac{1}{2}\\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{10k}{n}\\right)\\frac{10}{n} = \\frac{1}{2}\\int_0^{10} f(x)\\,dx = \\frac{1}{2}$。'
      ],
      answerTex: '\\frac{1}{2}',
      explain: '非常漂亮的黎曼和觀念題！把 $x$ 壓縮成 $2x$，區間長度減半，面積也跟著變 $\\frac{1}{2}$ 倍！'
    })
  };

  const Q2 = () => window.CalcQuizOrigData.EXAM2_ITEMS;
  const toSingle = it => window.CalcQuizOrigData.toSinglePuzzle(it);

  function makeProceduralRiemann(lv) {
    const kind = lv % 4;
    if (kind === 0) {
      const a = randInt(1, 5), b = a + randInt(2, 6), c = randInt(2, 9);
      const ans = c * (b - a);
      return {
        type: 'math-input',
        title: '無限變形｜常數函數黎曼和',
        mockTitle: '定積分計算',
        prompt: '以黎曼和定義計算下列定積分：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-1 #1(2) 變形',
        mathTex: `\\int_${a}^${b} ${c}\\,dx`,
        fields: [{ label: '請輸入積分值：', mode: 'num', value: ans, accept: [String(ans)] }],
        hint: '$\\Delta x_i = \\frac{' + (b - a) + '}{n}$，常數乘以區間長度！',
        steps: [`$\\sum_{i=1}^n ${c}\\cdot\\frac{${b - a}}{n} = ${ans}$。`],
        answerTex: String(ans),
        explain: '常數函數定積分等於常數乘以區間長度。'
      };
    }
    if (kind === 1) {
      const b = randInt(2, 6);
      const ans = (b * b * b) / 3;
      return {
        type: 'math-input',
        title: '無限變形｜二次函數黎曼和',
        mockTitle: '二次函數定積分',
        prompt: '利用黎曼和計算下列定積分：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-1 #1(4) 變形',
        mathTex: `\\int_0^${b} x^2\\,dx`,
        fields: [{ label: '請輸入積分值：', mode: 'num', value: ans, accept: [`${b * b * b}/3`] }],
        hint: '$\\sum_{i=1}^n (\\frac{' + b + 'i}{n})^2\\frac{' + b + '}{n} = \\frac{' + (b * b * b) + '}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6}$。',
        steps: [`$\\lim_{n\\to\\infty}\\frac{${b * b * b}}{n^3}\\cdot\\frac{2n^3+3n^2+n}{6} = \\frac{${b * b * b}}{3}$。`],
        answerTex: (b * b * b) % 3 === 0 ? String(ans) : `\\frac{${b * b * b}}{3}`,
        explain: '套用平方和公式取最高次係數比即得 $\\frac{b^3}{3}$。'
      };
    }
    if (kind === 2) {
      const c = randInt(2, 6);
      const ans = 1 / 3 + c;
      const num = 1 + 3 * c;
      return {
        type: 'math-input',
        title: '無限變形｜Sigma 級數極限轉定積分',
        mockTitle: '級數極限計算',
        prompt: '轉換為定積分後求出極限值：',
        mockPrompt: '求下列級數極限值：',
        sourceType: 'var', sourceLabel: '✨ 小考2 #23 變形',
        mathTex: `\\lim_{n\\to\\infty}\\sum_{k=1}^n \\frac{k^2 + ${c}n^2}{n^3}`,
        fields: [{ label: '請輸入極限值：', mode: 'num', value: ans, accept: [`${num}/3`] }],
        hint: '化為 $\\int_0^1 (x^2 + ' + c + ')\\,dx$！',
        steps: [`$\\int_0^1 (x^2 + ${c})\\,dx = \\frac{1}{3} + ${c} = \\frac{${num}}{3}$。`],
        answerTex: `\\frac{${num}}{3}`,
        explain: '把 $\\frac{1}{n^3}$ 拆成 $\\frac{1}{n^2}\\cdot\\frac{1}{n}$ 立刻看出被積函數 $x^2 + ' + c + '$。'
      };
    }
    const k = randInt(2, 5);
    const val = randInt(2, 6);
    const ans = val / k;
    return {
      type: 'math-input',
      title: '無限變形｜黎曼和伸縮定積分',
      mockTitle: '伸縮定積分計算',
      prompt: `假設 $f(x)$ 為連續函數且 $\\displaystyle\\int_0^{${k * 5}} f(x)\\,dx = ${val}$，求 $\\displaystyle\\int_0^5 f(${k}x)\\,dx$：`,
      mockPrompt: `已知 $\\displaystyle\\int_0^{${k * 5}} f(x)\\,dx = ${val}$，求 $\\displaystyle\\int_0^5 f(${k}x)\\,dx$：`,
      sourceType: 'var', sourceLabel: '✨ 習題 4-2 #4 變形',
      mathTex: `\\int_0^{${k * 5}} f(x)\\,dx = ${val} \\implies \\int_0^5 f(${k}x)\\,dx = \\,?`,
      fields: [{ label: '請輸入積分值：', mode: 'num', value: ans, accept: [`${val}/${k}`] }],
      hint: '由黎曼和觀念，結果為 $\\frac{1}{' + k + '}\\int_0^{' + (k * 5) + '} f(x)\\,dx$！',
      steps: [`$\\int_0^5 f(${k}x)\\,dx = \\frac{1}{${k}}\\int_0^{${k * 5}} f(x)\\,dx = \\frac{${val}}{${k}}$。`],
      answerTex: val % k === 0 ? String(ans) : `\\frac{${val}}{${k}}`,
      explain: '伸縮 $k$ 倍，對應積分值除以 $k$。'
    };
  }

  const WORLD1 = [
    { tag: '求和公式', gen: () => RIEM_PUZZLES.sum_formulas() },
    { tag: '習4-1 #1(1)', gen: () => RIEM_PUZZLES.hw41_1_step() },
    { tag: '習4-1 #1(2)(3)', gen: () => RIEM_PUZZLES.hw41_2_3() },
    { tag: '習4-1 #1(4)', gen: () => RIEM_PUZZLES.hw41_4_step() },
    { tag: '考2 #24', gen: () => RIEM_PUZZLES.hw41_5_step() },
    { tag: '習4-1 #2梯形', gen: () => RIEM_PUZZLES.hw41_trapezoid() },
    { tag: '考2 #15', gen: () => toSingle(Q2()[14]) },
    { tag: '考2 #16', gen: () => toSingle(Q2()[15]) },
    { tag: '習4-2 #3(2)', gen: () => RIEM_PUZZLES.hw42_3_2_val() },
    { tag: '考2 #23', gen: () => toSingle(Q2()[22]) },
    { tag: '習4-2 #4', gen: () => RIEM_PUZZLES.hw42_4_scale() },
    { tag: '變形1', gen: () => makeProceduralRiemann(12) },
    { tag: '變形2', gen: () => makeProceduralRiemann(13) },
    { tag: '變形3', gen: () => makeProceduralRiemann(14) },
    { tag: '變形4', gen: () => makeProceduralRiemann(15) }
  ];

  function levelTag(lv) {
    if (lv <= 15) return WORLD1[lv - 1].tag;
    return '黎曼和變形';
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1[lv - 1].gen();
    return makeProceduralRiemann(lv);
  }

  function getMockPuzzle(spec) {
    const id = spec && spec.id;
    if (id && RIEM_PUZZLES[id]) return RIEM_PUZZLES[id]();
    return makeProceduralRiemann(randInt(16, 30));
  }

  window.RiemannModule = E.createModule({
    id: 'riem',
    containerId: 'subject-riem',
    title: 'Ch4-1 黎曼和與定積分定義（含級數轉定積分）',
    subtitle: '涵蓋習題 4-1 全題、梯形面積驗證、習題 4-2 #3~#4 與小考 2 全部黎曼和原題，附 SVG 互動長方形繪圖儀。',
    storageKey: 'calc_prog_riem_v1',
    worldNames: [
      '世界 1：📘 習題 4-1 與小考黎曼和完整制霸（第 1–15 關）',
      '世界 2：🚀 黎曼和與級數極限無限變形（第 16–30 關）'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
