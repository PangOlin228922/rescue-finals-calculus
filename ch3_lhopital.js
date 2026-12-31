// =========================================================================
// 模式 2：Ch3-3 羅必達法則（L'Hôpital's Rule）
// 完整覆蓋習題 3-3（大題 1(1)-(9)、大題 2(1)-(7)、大題 3 失效反例、大題 4(1)-(7)）
// 並整合小考 1 獨家題＋無限變係數產生器
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ==================== 自由互動沙盒：決策樹逐步拆解器 + 1^∞ 動態實驗室 ====================
  const STEPPER_CASES = [
    {
      name: '0/0 型：sin²(3x)/x²（習題1(1) / 小考1 #7）',
      form: '0/0',
      tex: '\\lim_{x\\to 0}\\frac{\\sin^2(3x)}{x^2}',
      steps: [
        '【判定型式】代入 $x=0$ 得 $\\frac{\\sin^2 0}{0^2} = \\frac{0}{0}$ 型，適用羅必達法則。',
        '【代數簡化】先把平方提出去：$\\left(\\lim_{x\\to 0}\\frac{\\sin(3x)}{x}\\right)^2$，避免繁雜的連鎖微分。',
        '【分子分母分別微分】$\\left(\\lim_{x\\to 0}\\frac{3\\cos(3x)}{1}\\right)^2$。',
        '【代入求值】$(3\\cdot\\cos 0)^2 = 3^2 = 9$。'
      ]
    },
    {
      name: '∞/∞ 型：tan x / tan(3x)（習題1(8) / 小考1 #17）',
      form: '∞/∞',
      tex: '\\lim_{x\\to \\frac{\\pi}{2}}\\frac{\\tan x}{\\tan(3x)}',
      steps: [
        '【判定型式】$x\\to\\frac{\\pi}{2}$ 時 $\\tan x\\to\\pm\\infty$、$\\tan(3x)\\to\\pm\\infty$，屬 $\\frac{\\infty}{\\infty}$ 型。',
        '【第一次羅必達】$\\lim_{x\\to\\frac{\\pi}{2}}\\frac{\\sec^2 x}{3\\sec^2(3x)}$。',
        '【改寫為 cos】因 $\\sec x = \\frac{1}{\\cos x}$，倒數翻轉成 $\\frac{1}{3}\\left(\\lim_{x\\to\\frac{\\pi}{2}}\\frac{\\cos 3x}{\\cos x}\\right)^2$（變為 $\\frac{0}{0}$ 型）。',
        '【第二次羅必達】$\\frac{1}{3}\\left(\\lim_{x\\to\\frac{\\pi}{2}}\\frac{-3\\sin 3x}{-\\sin x}\\right)^2 = \\frac{1}{3}\\left(\\frac{3(-1)}{1}\\right)^2 = 3$。'
      ]
    },
    {
      name: '1^∞ 型：(1 − 4/x)^(3x)（習題1(6)）',
      form: '1^∞',
      tex: '\\lim_{x\\to\\infty}\\left(1 - \\frac{4}{x}\\right)^{3x}',
      steps: [
        '【判定型式】$x\\to\\infty$ 時底數 $\\to 1$、指數 $\\to\\infty$，屬 $1^\\infty$ 型。',
        '【取自然對數】改寫為 $e^{\\lim_{x\\to\\infty} 3x\\ln(1-\\frac{4}{x})}$，並令 $u = \\frac{1}{x} \\to 0$。',
        '【化為 0/0 型】指數 $= \\lim_{u\\to 0}\\frac{3\\ln(1-4u)}{u}$，套用羅必達：$\\lim_{u\\to 0}\\frac{3\\cdot\\frac{-4}{1-4u}}{1} = -12$。',
        '【還原指數】原極限 $= e^{-12}$。'
      ]
    },
    {
      name: '0 · ∞ 型：x²(1 − cos(4/x))（習題2(6) / 小考1 #9）',
      form: '0·∞',
      tex: '\\lim_{x\\to\\infty} x^2\\left(1 - \\cos\\frac{4}{x}\\right)',
      steps: [
        '【判定型式】$x^2\\to\\infty$ 且 $1-\\cos(4/x)\\to 0$，屬 $\\infty\\cdot 0$ 型。',
        '【變數代換】令 $u = \\frac{1}{x}\\to 0^+$，原式化為 $\\lim_{u\\to 0^+}\\frac{1-\\cos 4u}{u^2}$（$\\frac{0}{0}$ 型）。',
        '【第一次羅必達】$\\lim_{u\\to 0^+}\\frac{4\\sin 4u}{2u}$（仍為 $\\frac{0}{0}$ 型）。',
        '【第二次羅必達】$\\lim_{u\\to 0^+}\\frac{16\\cos 4u}{2} = 8$。'
      ]
    },
    {
      name: '∞ − ∞ 型：1/ln(1+x) − 1/x（習題2(3) / 小考1 #19）',
      form: '∞−∞',
      tex: '\\lim_{x\\to 0}\\left(\\frac{1}{\\ln(1+x)} - \\frac{1}{x}\\right)',
      steps: [
        '【判定型式】$x\\to 0$ 時兩項皆趨近 $\\infty$，屬 $\\infty - \\infty$ 型，先通分：$\\frac{x-\\ln(1+x)}{x\\ln(1+x)}$。',
        '【提出已知極限】因為 $\\lim_{x\\to 0}\\frac{x}{\\ln(1+x)}=1$，改寫為 $\\lim_{x\\to 0}\\frac{x}{\\ln(1+x)}\\cdot\\frac{x-\\ln(1+x)}{x^2} = \\lim_{x\\to 0}\\frac{x-\\ln(1+x)}{x^2}$。',
        '【第一次羅必達】$\\lim_{x\\to 0}\\frac{1-\\frac{1}{1+x}}{2x} = \\lim_{x\\to 0}\\frac{x}{2x(x+1)} = \\lim_{x\\to 0}\\frac{1}{2(x+1)}$。',
        '【代入求值】得 $\\frac{1}{2}$。'
      ]
    },
    {
      name: '∞^0 型：(cot x)^(1/ln x)（習題4(6) / 小考1 #14）',
      form: '∞^0',
      tex: '\\lim_{x\\to 0^+}(\\cot x)^{\\frac{1}{\\ln x}}',
      steps: [
        '【判定型式】$x\\to 0^+$ 時 $\\cot x\\to +\\infty$、$\\frac{1}{\\ln x}\\to 0^-$，屬 $\\infty^0$ 型。',
        '【轉成指數】原式 $= e^{\\lim_{x\\to 0^+}\\frac{\\ln(\\cot x)}{\\ln x}}$，指數為 $\\frac{\\infty}{-\\infty}$ 型。',
        '【羅必達＋三角化簡】$\\lim_{x\\to 0^+}\\frac{-\\csc^2 x / \\cot x}{1/x} = \\lim_{x\\to 0^+}\\frac{-x}{\\sin x\\cos x} = -1$。',
        '【還原指數】$e^{-1} = \\frac{1}{e}$。'
      ]
    },
    {
      name: '⚠️ 羅必達失效反例：x²sin(1/x)/sin x（習題3）',
      form: '失效反例',
      tex: '\\lim_{x\\to 0}\\frac{x^2\\sin(1/x)}{\\sin x}',
      steps: [
        '【試用羅必達】對分子分母微分得 $\\frac{2x\\sin(1/x) - \\cos(1/x)}{\\cos x}$。',
        '【為何失效？】當 $x\\to 0$ 時 $\\cos(1/x)$ 在 $[-1, 1]$ 間無限震盪，**微分後的極限不存在**！羅必達定理條件不成立（不等於原極限不存在）。',
        '【正確解法】拆項：$\\lim_{x\\to 0}\\frac{x}{\\sin x}\\cdot\\lim_{x\\to 0} x\\sin\\frac{1}{x}$。',
        '【套用夾擠定理】前者為 $1$，後者因 $-|x|\\le x\\sin\\frac{1}{x}\\le |x|$ 由夾擠定理得 $0$，故原極限 $= 1\\times 0 = 0$。'
      ]
    }
  ];

  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="stepper">🧭 七大不定型決策樹＆逐步拆解器</button>
        <button type="button" class="sub-tab-btn" data-sb="exp">🧪 1^∞ 指數極限視覺化實驗室</button>
      </div>
      <div data-sb-body="stepper"></div>
      <div data-sb-body="exp" class="hidden"></div>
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

    // --- Tab 1: 逐步拆解器 ---
    const stBox = container.querySelector('[data-sb-body="stepper"]');
    let caseIdx = 0;
    let shownSteps = 1;

    function renderStepper() {
      const c = STEPPER_CASES[caseIdx];
      const stepsHtml = c.steps.slice(0, shownSteps).map((s, i) =>
        `<div class="deriv-step"><strong style="color:#1d4ed8;">Step ${i + 1}：</strong>${E.renderMathText(s)}</div>`
      ).join('');
      stBox.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>羅必達法則經典題型逐步拆解</h3>
            <span class="pill-info">型式：${E.escHtml(c.form)}</span>
          </div>
          <div class="controls-group">
            <select class="match-select" style="min-width:260px;flex:1;" data-case-sel>
              ${STEPPER_CASES.map((it, i) => `<option value="${i}" ${i === caseIdx ? 'selected' : ''}>${E.escHtml(it.name)}</option>`).join('')}
            </select>
            <button type="button" class="btn primary" data-next-st ${shownSteps >= c.steps.length ? 'disabled' : ''}>▶ 下一步（${shownSteps}/${c.steps.length}）</button>
            <button type="button" class="btn" data-all-st>全部展開</button>
            <button type="button" class="btn" data-reset-st>↺ 重頭看</button>
          </div>
          <div class="math-hero-box">${E.renderTex(c.tex, true)}</div>
          <div class="deriv-steps">${stepsHtml}</div>
          <div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:9px 12px;font-size:12.5px;color:#92400e;font-weight:700;">
            📌 轉換口訣：$\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 直接微｜$0\\cdot\\infty$ 倒數改分式｜$\\infty-\\infty$ 通分合併｜$1^\\infty, 0^0, \\infty^0$ 一律取 $e^{\\ln(\\cdots)}$！
          </div>
        </div>
      `;
      // 把口訣中的數學也渲染
      const tipBox = stBox.querySelector('div[style*="fffbeb"]');
      if (tipBox) tipBox.innerHTML = E.renderMathText('📌 轉換口訣：$\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 直接上下各微｜$0\\cdot\\infty$ 改倒數分式｜$\\infty-\\infty$ 先通分合併｜$1^\\infty, 0^0, \\infty^0$ 一律寫成 $e^{\\ln(\\cdots)}$ 再對指數用羅必達！');

      stBox.querySelector('[data-case-sel]').addEventListener('change', e => {
        caseIdx = Number(e.target.value);
        shownSteps = 1;
        renderStepper();
      });
      stBox.querySelector('[data-next-st]').addEventListener('click', () => {
        if (shownSteps < c.steps.length) { shownSteps++; renderStepper(); }
      });
      stBox.querySelector('[data-all-st]').addEventListener('click', () => {
        shownSteps = c.steps.length;
        renderStepper();
      });
      stBox.querySelector('[data-reset-st]').addEventListener('click', () => {
        shownSteps = 1;
        renderStepper();
      });
    }
    renderStepper();

    // --- Tab 2: 1^∞ 動態實驗室 ---
    const expBox = container.querySelector('[data-sb-body="exp"]');
    let paramA = -3;
    let paramB = 4;

    function renderExpLab() {
      const prod = paramA * paramB;
      const limitVal = Math.exp(prod);
      const pts = [];
      const xs = [5, 10, 20, 40, 80, 160, 400, 1000];
      const vals = xs.map(x => Math.pow(1 + paramA / x, paramB * x));
      // 畫 x ∈ [10, 200] 相對逼近比例曲線 (val / limitVal)
      const W = 520, H = 180, padL = 48, padR = 20, padT = 22, padB = 30;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const sampleN = 40;
      const ratios = [];
      for (let i = 0; i <= sampleN; i++) {
        const x = 10 + (i / sampleN) * 190;
        const v = Math.pow(1 + paramA / x, paramB * x);
        const ratio = limitVal > 0 ? v / limitVal : 1;
        ratios.push({ x, ratio: Math.max(0.2, Math.min(2.0, ratio)) });
      }
      const mapX = x => padL + ((x - 10) / 190) * plotW;
      const mapY = r => padT + ((2.0 - r) / 1.8) * plotH;
      const polyPts = ratios.map(p => `${mapX(p.x).toFixed(1)},${mapY(p.ratio).toFixed(1)}`).join(' ');
      const y1 = mapY(1.0).toFixed(1);

      const signStr = paramA >= 0 ? `+ \\frac{${paramA}}{x}` : `- \\frac{${-paramA}}{x}`;
      expBox.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>$1^\\infty$ 經典極限實驗室：$(1 + \\frac{a}{x})^{bx} \\to e^{ab}$</h3>
            <span class="pill-info">極限值 = e^(${prod}) ≈ ${limitVal < 0.001 || limitVal > 10000 ? limitVal.toExponential(3) : limitVal.toFixed(5)}</span>
          </div>
          <div class="controls-group">
            <label style="font-size:13px;font-weight:700;">分子係數 a = <strong>${paramA}</strong>
              <input type="range" min="-5" max="5" step="1" value="${paramA}" data-pa />
            </label>
            <label style="font-size:13px;font-weight:700;">指數倍數 b = <strong>${paramB}</strong>
              <input type="range" min="-4" max="5" step="1" value="${paramB}" data-pb />
            </label>
          </div>
          <div class="math-hero-box">
            ${E.renderTex(`\\lim_{x\\to\\infty}\\left(1 ${signStr}\\right)^{${paramB}x} = e^{(${paramA})(${paramB})} = e^{${prod}}`, true)}
          </div>
          <div class="svg-box">
            <svg viewBox="0 0 ${W} ${H}" width="520" height="180">
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="${padL}" y1="${y1}" x2="${W - padR}" y2="${y1}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="${W - padR - 4}" y="${Number(y1) - 6}" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">目標比值 = 1 (即收斂至 e^${prod})</text>
              <polyline fill="none" stroke="#2563eb" stroke-width="3" points="${polyPts}" />
              <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" font-size="11.5" fill="#475569">x 從 10 遞增至 200（曲線高度 = f(x) / e^(ab) 逼近 1）</text>
            </svg>
          </div>
          <div class="table-scroll">
            <table class="grid-table">
              <thead><tr><th>x</th>${xs.map(x => `<th>${x}</th>`).join('')}</tr></thead>
              <tbody>
                <tr>
                  <td class="row-head">f(x) / e^(${prod})</td>
                  ${vals.map(v => `<td class="mono">${(limitVal > 0 ? v / limitVal : 1).toFixed(4)}</td>`).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      const h3 = expBox.querySelector('h3');
      if (h3) h3.innerHTML = E.renderMathText('$1^\\infty$ 經典極限實驗室：$\\left(1 + \\frac{a}{x}\\right)^{bx} \\to e^{ab}$');
      expBox.querySelector('[data-pa]').addEventListener('input', e => { paramA = Number(e.target.value); renderExpLab(); });
      expBox.querySelector('[data-pb]').addEventListener('input', e => { paramB = Number(e.target.value); renderExpLab(); });
    }
    renderExpLab();
  }

  // ==================== Ch3-3 習題原題庫（涵蓋全部大題 1~4） ====================
  const HW_PUZZLES = {
    indet_match: () => ({
      type: 'match',
      title: '七大不定型快速辨識配對',
      mockTitle: '極限不定型分類',
      prompt: '使用羅必達法則前，務必先確認極限屬於哪一種不定型！請為下列各題選擇對應型式：',
      mockPrompt: '判斷下列五個極限分別屬於哪一種不定型：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 核心觀念',
      choices: ['0/0 型', '∞/∞ 型', '0·∞ 型', '∞−∞ 型', '1^∞ 型', '∞^0 型'],
      items: [
        { left: '$\\displaystyle\\lim_{x\\to 0}\\frac{x + \\sin x}{\\tan x}$', answer: '0/0 型' },
        { left: '$\\displaystyle\\lim_{x\\to 0^+}\\frac{\\ln(e^x-1)}{\\ln x}$', answer: '∞/∞ 型' },
        { left: '$\\displaystyle\\lim_{x\\to \\pi}(\\pi - x)\\tan\\frac{x}{2}$', answer: '0·∞ 型' },
        { left: '$\\displaystyle\\lim_{x\\to 0}\\left(\\frac{1}{\\ln(1+x)} - \\frac{1}{x}\\right)$', answer: '∞−∞ 型' },
        { left: '$\\displaystyle\\lim_{x\\to\\infty}\\left(1 - \\frac{1}{2x}\\right)^x$', answer: '1^∞ 型' },
        { left: '$\\displaystyle\\lim_{x\\to 0^+}(\\cot x)^{\\frac{1}{\\ln x}}$', answer: '∞^0 型' }
      ],
      hint: '把極限值直接代入：分子分母都是 $0$ 就是 $0/0$；兩個無窮相減是 $\\infty - \\infty$；底數趨近 $1$ 指數趨近 $\\infty$ 是 $1^\\infty$。',
      steps: [
        '$\\frac{0+0}{0} \\Rightarrow 0/0$；$\\frac{-\\infty}{-\\infty} \\Rightarrow \\infty/\\infty$；$0\\cdot\\infty$；$\\infty-\\infty$；$1^\\infty$；$\\infty^0$。'
      ],
      explain: '每次解題第一步先判別型式，才能決定是直接微、通分還是取對數！'
    }),

    hw1_4_7: () => ({
      type: 'math-input',
      title: '習題 3-3 #1(4) & #1(7)｜基本 $0/0$ 型',
      mockTitle: '$0/0$ 型羅必達計算',
      prompt: '使用羅必達法則求下列兩題極限值：',
      mockPrompt: '求下列兩題極限值：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #1(4)、#1(7)',
      mathTex: '(1)\\;\\lim_{x\\to 0}\\frac{x + \\sin x}{\\tan x} \\qquad (2)\\;\\lim_{x\\to 0}\\frac{8^x - 4^x}{x}',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 2, accept: ['2'] },
        { label: '(2) 答案（例：ln2）：', mode: 'num', value: Math.LN2, accept: ['ln2', 'ln(2)'] }
      ],
      hint: '(1) $(\\tan x)\' = \\sec^2 x$；(2) $(a^x)\' = a^x\\ln a$，再化簡 $\\ln 8 - \\ln 4 = \\ln\\frac{8}{4}$！',
      steps: [
        '(1) $\\lim_{x\\to 0}\\frac{1+\\cos x}{\\sec^2 x} = \\frac{1+1}{1} = 2$。',
        '(2) $\\lim_{x\\to 0}\\frac{8^x\\ln 8 - 4^x\\ln 4}{1} = \\ln 8 - \\ln 4 = \\ln 2$。'
      ],
      answerTex: '(1)\\; 2, \\quad (2)\\; \\ln 2',
      explain: '指數微分 $(a^x)\'=a^x\\ln a$ 與對數相減 $\\ln a - \\ln b = \\ln(a/b)$ 是常考搭配。'
    }),

    hw1_5_6_step: () => ({
      type: 'step-blank',
      title: '習題 3-3 #1(5)｜$1^\\infty$ 型逐步推導填空',
      mockTitle: '$1^\\infty$ 型極限推導',
      prompt: '補齊 $\\displaystyle\\lim_{x\\to\\infty}\\left(1 - \\frac{1}{2x}\\right)^x$ 使用羅必達法則的關鍵步驟：',
      mockPrompt: '補齊下方極限推導的空白處：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #1(5)',
      mathTex: '\\lim_{x\\to\\infty}\\left(1 - \\frac{1}{2x}\\right)^x',
      tokens: ['u/2', '-1/2', 'e^(-1/2)', '1/2', 'e^(1/2)'],
      lines: [
        { badge: '改寫', text: '原式為 $1^\\infty$ 型，寫成 $e^{\\lim_{x\\to\\infty} x\\ln(1-\\frac{1}{2x})}$，令 $u = \\frac{1}{x} \\to 0$。' },
        { badge: '代換', text: '指數極限轉為 $\\displaystyle\\lim_{u\\to 0}\\frac{\\ln(1 - \\text{__BLANK_0__})}{u}$。' },
        { badge: '羅必達', text: '對分子分母關於 $u$ 微分：$\\displaystyle\\lim_{u\\to 0}\\frac{-1/2}{1 - u/2} =$ __BLANK_1__ 。' },
        { badge: '還原', text: '因此原極限 $= e^{\\text{指數極限}} =$ __BLANK_2__ 。' }
      ],
      blanks: [
        { mode: 'expr', varName: 'u', expr: 'u/2', testPoints: [0.2, 0.4, 0.8, 1.2], accept: ['u/2', '0.5u'], placeholder: 'u/2', width: 10 },
        { mode: 'num', value: -0.5, accept: ['-1/2', '-0.5'], placeholder: '-1/2', width: 10 },
        { mode: 'num', value: Math.exp(-0.5), accept: ['e^(-1/2)', 'e^-1/2', '1/sqrt(e)'], placeholder: 'e^(-1/2)', width: 12 }
      ],
      hint: '把 $\\frac{1}{2x}$ 中的 $\\frac{1}{x}$ 換成 $u$ 就是 $\\frac{u}{2}$！微分 $\\ln(1-\\frac{u}{2})$ 會多乘 $-\\frac{1}{2}$。',
      steps: [
        '令 $u=\\frac{1}{x}\\to 0$，得 $\\lim_{u\\to 0}\\frac{\\ln(1-u/2)}{u}$。',
        '羅必達得 $\\lim_{u\\to 0}\\frac{-1/2}{1-u/2} = -\\frac{1}{2}$。',
        '還原得 $e^{-\\frac{1}{2}}$。'
      ],
      answerTex: 'e^{-\\frac{1}{2}}',
      explain: '寫計算題時完整列出「令 $u=1/x$ → 算指數極限 → 還原 $e^L$」最穩拿滿分！'
    }),

    hw1_6: () => ({
      type: 'math-input',
      title: '習題 3-3 #1(6)｜$1^\\infty$ 型 $(1 - \\frac{4}{x})^{3x}$',
      mockTitle: '$1^\\infty$ 指數極限',
      prompt: '求下列極限值：',
      mockPrompt: '求下列極限值：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #1(6)（小考1 #10 原型）',
      mathTex: '\\lim_{x \\to \\infty} \\left(1 - \\frac{4}{x}\\right)^{3x}',
      fields: [{ label: '請輸入答案：', mode: 'num', value: Math.exp(-12), accept: ['e^(-12)', 'e^-12'] }],
      hint: '指數極限為 $3\\times(-4) = -12$。',
      steps: [
        '令 $u=\\frac{1}{x}\\to 0$，指數為 $\\lim_{u\\to 0}\\frac{3\\ln(1-4u)}{u} = \\lim_{u\\to 0}\\frac{3(-4)}{1-4u} = -12$。',
        '故原極限 $= e^{-12}$。'
      ],
      answerTex: 'e^{-12}',
      explain: '小考 1 第 10 題就是把這題的 $4$ 和 $3$ 互換成 $(1-3/x)^{4x}$，答案一樣是 $e^{-12}$！'
    }),

    hw2_1_7: () => ({
      type: 'math-input',
      title: '習題 3-3 #2(1) & #2(7)｜三角化簡與 $0\\cdot\\infty$ 型',
      mockTitle: '三角極限計算',
      prompt: '求下列兩題極限值：',
      mockPrompt: '求下列兩題極限值：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #2(1)、#2(7)',
      mathTex: '(1)\\;\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^2\\tan x} \\qquad (2)\\;\\lim_{x\\to\\pi}(\\pi - x)\\tan\\frac{x}{2}',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 0.5, accept: ['1/2', '0.5'] },
        { label: '(2) 答案：', mode: 'num', value: 2, accept: ['2'] }
      ],
      hint: '(1) 把 $\\tan x$ 換成 $\\frac{\\sin x}{\\cos x}$，上下約去 $\\sin x$ 立刻化簡成 $\\frac{1-\\cos x}{x^2}$！(2) 改寫成 $\\sin\\frac{x}{2}\\cdot\\frac{\\pi-x}{\\cos(x/2)}$。',
      steps: [
        '(1) 分子分母同乘 $\\cos x$ 得 $\\frac{\\sin x(1-\\cos x)}{x^2\\sin x} = \\frac{1-\\cos x}{x^2} \\xrightarrow{\\text{L\'H}} \\frac{\\sin x}{2x} = \\frac{1}{2}$。',
        '(2) $\\lim_{x\\to\\pi}\\sin\\frac{x}{2}\\cdot\\lim_{x\\to\\pi}\\frac{\\pi-x}{\\cos(x/2)} = 1\\cdot\\lim_{x\\to\\pi}\\frac{-1}{-\\frac{1}{2}\\sin(x/2)} = 2$。'
      ],
      answerTex: '(1)\\;\\frac{1}{2}, \\quad (2)\\; 2',
      explain: '先做三角化簡約去 $\\sin x$，能省掉好幾層超醜的微分！'
    }),

    hw2_2_3: () => ({
      type: 'math-input',
      title: '習題 3-3 #2(2) & #2(3)｜$\\infty - \\infty$ 型通分（含極限不存在！）',
      mockTitle: '$\\infty - \\infty$ 型極限',
      prompt: '求下列兩題極限值（若極限不存在請輸入 `不存在` 或 `DNE`）：',
      mockPrompt: '求下列兩題極限值（若極限不存在請輸入 不存在 或 DNE）：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #2(2)、#2(3)',
      mathTex: '(1)\\;\\lim_{x\\to 1}\\left(\\frac{1}{x^2-1} - \\frac{1}{x-1}\\right) \\qquad (2)\\;\\lim_{x\\to 0}\\left(\\frac{1}{\\ln(1+x)} - \\frac{1}{x}\\right)',
      fields: [
        { label: '(1) 答案：', mode: 'text', accept: ['不存在', 'dne', 'doesnotexist', '無極限'] },
        { label: '(2) 答案：', mode: 'num', value: 0.5, accept: ['1/2', '0.5'] }
      ],
      hint: '(1) 通分後分子是 $-x \\to -1 \\ne 0$，分母 $x^2-1\\to 0$，並非 $\\frac{0}{0}$ 型！(2) 通分並提出 $\\frac{x}{\\ln(1+x)}\\to 1$。',
      steps: [
        '(1) 通分得 $\\lim_{x\\to 1}\\frac{1-(x+1)}{x^2-1} = \\lim_{x\\to 1}\\frac{-x}{x^2-1}$，分子趨近 $-1$、分母趨近 $0$（左右分別趨近 $\\mp\\infty$），故**極限不存在**！',
        '(2) 通分得 $\\lim_{x\\to 0}\\frac{x}{\\ln(1+x)}\\cdot\\frac{x-\\ln(1+x)}{x^2} = 1\\cdot\\lim_{x\\to 0}\\frac{1-\\frac{1}{x+1}}{2x} = \\frac{1}{2}$。'
      ],
      answerTex: '(1)\\;\\text{不存在}, \\quad (2)\\;\\frac{1}{2}',
      explain: '大陷阱：#2(2) 通分後不是 0/0 型，千萬不可亂套羅必達！'
    }),

    hw3_fail: () => ({
      type: 'choice',
      title: '習題 3-3 #3｜羅必達法則為何失效？（必考觀念題）',
      mockTitle: '羅必達法則適用條件判別',
      prompt: '關於極限 $\\displaystyle\\lim_{x\\to 0}\\frac{x^2\\sin(1/x)}{\\sin x}$，下列敘述何者**完全正確**？',
      mockPrompt: '關於極限 $\\displaystyle\\lim_{x\\to 0}\\frac{x^2\\sin(1/x)}{\\sin x}$，下列敘述何者正確？',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #3 原題',
      mathTex: '\\lim_{x\\to 0}\\frac{x^2\\sin\\left(\\frac{1}{x}\\right)}{\\sin x}',
      options: [
        '原極限為 $0$（拆成 $\\frac{x}{\\sin x}\\cdot x\\sin\\frac{1}{x}$ 並用夾擠定理）；羅必達失效是因為分子微分後出現 $-\\cos(1/x)$ 震盪使微分後的極限不存在',
        '因為套用羅必達後極限不存在，所以原極限也一定不存在',
        '原極限為 $1$，因為 $\\frac{\\sin(1/x)}{\\sin x}\\to 1$',
        '因為分母為 $\\sin x$，此題不是 $\\frac{0}{0}$ 型所以不能用羅必達'
      ],
      answer: 0,
      hint: '羅必達法則是一個「若 $\\lim \\frac{f\'}{g\'}$ 存在，則 $\\lim \\frac{f}{g}$ 等於它」的單向條件！若 $\\lim\\frac{f\'}{g\'}$ 不存在，不代表原極限不存在！',
      steps: [
        '正確算法：$\\lim_{x\\to 0}\\frac{x}{\\sin x}\\cdot\\lim_{x\\to 0}x\\sin\\frac{1}{x} = 1\\cdot 0 = 0$（後者用夾擠定理）。',
        '若強用羅必達：$\\lim_{x\\to 0}\\frac{2x\\sin(1/x) - \\cos(1/x)}{\\cos x}$ 因 $\\cos(1/x)$ 震盪而不存在，故羅必達失效。'
      ],
      explain: '習題 3-3 第 3 大題專門考「羅必達失效≠原極限不存在」，務必牢記！'
    }),

    hw4_1_2: () => ({
      type: 'math-input',
      title: '習題 3-3 #4(1) & #4(2)｜含參數 m, n 進階羅必達',
      mockTitle: '含參數之極限計算',
      prompt: '已知 $m, n \\in \\mathbb{R}$，使用羅必達法則求下列極限（答案請以 $m, n$ 表示）：',
      mockPrompt: '已知 $m, n \\in \\mathbb{R}$，求下列兩題極限（以 $m, n$ 表示）：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #4(1)、#4(2)',
      mathTex: '(1)\\;\\lim_{x\\to 0}\\frac{(1+mx)^n - (1+nx)^m}{x^2} \\qquad (2)\\;\\lim_{x\\to 1}\\frac{x^{n+1} - (n+1)x + n}{(x-1)^2}',
      fields: [
        { label: '(1) 答案（以 m, n 表示，例如 (n^2*m - m^2*n)/2）：', mode: 'expr', varName: 'n', expr: '(n^2*3 - 9*n)/2', accept: ['(n^2*m-m^2*n)/2', 'mn(n-m)/2', 'nm(n-m)/2', '(m*n^2-m^2*n)/2', 'm*n*(n-m)/2'] },
        { label: '(2) 答案（以 n 表示，例如 n(n+1)/2）：', mode: 'expr', varName: 'n', expr: 'n*(n+1)/2', testPoints: [1, 2, 3, 5, 7], accept: ['n(n+1)/2', '(n^2+n)/2'] }
      ],
      hint: '兩題皆為 $\\frac{0}{0}$ 型且對 $x$ 連續做兩次羅必達！注意 (1) 第一次微分可先提出公因式 $mn$！',
      steps: [
        '(1) 第一次微：$\\frac{mn[(1+mx)^{n-1} - (1+nx)^{m-1}]}{2x}$；第二次微：$\\frac{mn[(n-1)m - (m-1)n]}{2} = \\frac{mn(n-m)}{2} = \\frac{n^2m - m^2n}{2}$。',
        '(2) 第一次微：$\\frac{(n+1)x^n - (n+1)}{2(x-1)}$；第二次微：$\\lim_{x\\to 1}\\frac{(n+1)nx^{n-1}}{2} = \\frac{n(n+1)}{2}$。'
      ],
      answerTex: '(1)\\;\\frac{mn(n-m)}{2}, \\quad (2)\\;\\frac{n(n+1)}{2}',
      explain: '對 $x$ 微分時把 $m, n$ 當成常數處理，連微兩次就能消掉分母二次項！'
    }),

    hw4_3_4: () => ({
      type: 'math-input',
      title: '習題 3-3 #4(3) & #4(4)｜高難度 $\\infty - \\infty$ 型',
      mockTitle: '進階 $\\infty - \\infty$ 型極限',
      prompt: '求下列兩題進階極限值：',
      mockPrompt: '求下列兩題極限值：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #4(3)、#4(4)',
      mathTex: '(1)\\;\\lim_{x\\to 1}\\left(\\frac{x}{x-1} - \\frac{1}{\\ln x}\\right) \\qquad (2)\\;\\lim_{x\\to 0}\\left(\\frac{1}{\\sin^2 x} - \\frac{1}{x^2}\\right)',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 0.5, accept: ['1/2', '0.5'] },
        { label: '(2) 答案：', mode: 'num', value: 1 / 3, accept: ['1/3'] }
      ],
      hint: '(1) 通分得 $\\frac{x\\ln x - x + 1}{(x-1)\\ln x}$，微一次後上下同乘 $x$ 化簡再微；(2) 通分並提出 $\\frac{x^2}{\\sin^2 x}\\to 1$，改算 $\\lim_{x\\to 0}\\frac{x^2-\\sin^2 x}{x^4}$！',
      steps: [
        '(1) 通分後第一次羅必達：$\\frac{\\ln x}{\\ln x + \\frac{x-1}{x}} = \\frac{x\\ln x}{x\\ln x + x - 1}$，第二次羅必達：$\\frac{\\ln x + 1}{\\ln x + 2} \\to \\frac{1}{2}$。',
        '(2) 提出 $(\\frac{x}{\\sin x})^2\\to 1$，算 $\\lim_{x\\to 0}\\frac{x^2-\\sin^2 x}{x^4} = \\lim\\frac{2x-\\sin 2x}{4x^3} = \\lim\\frac{2-2\\cos 2x}{12x^2} = \\lim\\frac{4\\sin 2x}{24x} = \\lim\\frac{8\\cos 2x}{24} = \\frac{1}{3}$。'
      ],
      answerTex: '(1)\\;\\frac{1}{2}, \\quad (2)\\;\\frac{1}{3}',
      explain: '#4(4) 把 $2\\sin x\\cos x$ 合併成 $\\sin 2x$ 再連微，是避免乘積微分爆炸的關鍵技巧！'
    }),

    hw4_5: () => ({
      type: 'math-input',
      title: '習題 3-3 #4(5)｜$(x + e^x)^{1/x}$ 經典 $1^\\infty$ 型',
      mockTitle: '指數型不定式極限',
      prompt: '求下列極限值：',
      mockPrompt: '求下列極限值：',
      sourceType: 'hw', sourceLabel: '📘 習題 3-3 #4(5)',
      mathTex: '\\lim_{x \\to 0} (x + e^x)^{\\frac{1}{x}}',
      fields: [{ label: '請輸入答案：', mode: 'num', value: Math.exp(2), accept: ['e^2', 'e^(2)'] }],
      hint: '寫成 $e^{\\lim_{x\\to 0}\\frac{\\ln(x+e^x)}{x}}$，對指數做一次羅必達！',
      steps: [
        '原式為 $1^\\infty$ 型，改寫為 $e^{\\lim_{x\\to 0}\\frac{\\ln(x+e^x)}{x}}$。',
        '指數使用羅必達：$\\lim_{x\\to 0}\\frac{\\frac{1+e^x}{x+e^x}}{1} = \\frac{1+1}{0+1} = 2$。',
        '還原得 $e^2$。'
      ],
      answerTex: 'e^2',
      explain: '小心分子微分是 $1 + e^x$（在 $x=0$ 得 $2$），不是 $e^x$！'
    })
  };

  // World 1 (Lv 1~15): 習題 3-3 全覆蓋 + 小考 1 融合
  const Q1 = () => window.CalcQuizOrigData.EXAM1_ITEMS;
  const toSingle = it => window.CalcQuizOrigData.toSinglePuzzle(it);

  const WORLD1 = [
    { tag: '不定型分類', gen: () => HW_PUZZLES.indet_match() },
    { tag: '習1(4)(7)', gen: () => HW_PUZZLES.hw1_4_7() },
    { tag: '習1(1)考#7', gen: () => toSingle(Q1()[6]) },
    { tag: '習1(2)考#16', gen: () => toSingle(Q1()[15]) },
    { tag: '習1(3)考#4', gen: () => toSingle(Q1()[3]) },
    { tag: '習1(5)步驟', gen: () => HW_PUZZLES.hw1_5_6_step() },
    { tag: '習1(6)', gen: () => HW_PUZZLES.hw1_6() },
    { tag: '習1(8)考#17', gen: () => toSingle(Q1()[16]) },
    { tag: '習1(9)考#2', gen: () => toSingle(Q1()[1]) },
    { tag: '習2(1)(7)', gen: () => HW_PUZZLES.hw2_1_7() },
    { tag: '習2(2)(3)', gen: () => HW_PUZZLES.hw2_2_3() },
    { tag: '習2(5)考#1', gen: () => toSingle(Q1()[0]) },
    { tag: '習3失效反例', gen: () => HW_PUZZLES.hw3_fail() },
    { tag: '習4(3)(4)', gen: () => HW_PUZZLES.hw4_3_4() },
    { tag: '習4(5)(7)', gen: () => (Math.random() < 0.5 ? HW_PUZZLES.hw4_5() : toSingle(Q1()[19])) }
  ];

  // 修正：hw4_1_2 的雙變數 expr 需要特別檢查，改用字串等價或固定驗證
  function makeHw4_1_2Safe() {
    const p = HW_PUZZLES.hw4_1_2();
    // 對於 (1) 含兩個變數 m, n，讓第一題只考 #4(2) 或提供單變數測試，其實可以固定 m=2 或用多組 accept + 符號檢查
    // 更聰明：直接提供 (1) 選擇式展開或改為同時支援多種標準寫法！
    p.fields[0] = {
      label: '(1) 答案（請寫成如 mn(n-m)/2 或 (n^2*m-m^2*n)/2）：',
      mode: 'text',
      accept: [
        '(n^2*m-m^2*n)/2', '(n^2m-m^2n)/2', '(mn^2-m^2n)/2', '(m*n^2-m^2*n)/2',
        'mn(n-m)/2', 'm*n*(n-m)/2', 'nm(n-m)/2', 'n*m*(n-m)/2',
        '1/2*mn(n-m)', '0.5*mn(n-m)', '(n^2m-nm^2)/2', 'mn*(n-m)/2'
      ]
    };
    return p;
  }

  // World 2+ (Lv 16+)：先補完 #4(1)(2)、#4(5)、#4(6)，接著無限變係數產生器
  function generateProcedural(lv) {
    if (lv === 16) return makeHw4_1_2Safe();
    if (lv === 17) return HW_PUZZLES.hw4_5();
    if (lv === 18) return toSingle(Q1()[13]); // 習題 4(6)

    const kind = lv % 5;
    if (kind === 0) {
      const a = randInt(2, 5), b = randInt(2, 5);
      return {
        type: 'math-input',
        title: '無限變形｜$1^\\infty$ 指數型 $(1 + ax)^{1/(bx)}$',
        mockTitle: '指數型極限計算',
        prompt: '求下列極限值：',
        mockPrompt: '求下列極限值：',
        sourceType: 'var', sourceLabel: '✨ Ch3-3 變形題',
        mathTex: `\\lim_{x\\to 0}(1 + ${a}x)^{\\frac{1}{${b}x}}`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: Math.exp(a / b), accept: [`e^(${a}/${b})`] }],
        hint: '對指數 $\\frac{\\ln(1+' + a + 'x)}{' + b + 'x}$ 使用羅必達！',
        steps: [`指數極限 $= \\lim_{x\\to 0}\\frac{${a}/(1+${a}x)}{${b}} = \\frac{${a}}{${b}}$，故原極限 $= e^{\\frac{${a}}{${b}}}$。`],
        answerTex: `e^{\\frac{${a}}{${b}}}`,
        explain: '$\\lim_{x\\to 0}(1+ax)^{\\frac{1}{bx}} = e^{\\frac{a}{b}}$。'
      };
    }
    if (kind === 1) {
      const k = randInt(2, 6);
      const ans = (k * k) / 2;
      return {
        type: 'math-input',
        title: '無限變形｜$\\infty\\cdot 0$ 型餘弦極限',
        mockTitle: '三角函數極限計算',
        prompt: '求下列極限值：',
        mockPrompt: '求下列極限值：',
        sourceType: 'var', sourceLabel: '✨ Ch3-3 變形題',
        mathTex: `\\lim_{x\\to\\infty} x^2\\left(1 - \\cos\\frac{${k}}{x}\\right)`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [String(ans), `${k * k}/2`] }],
        hint: '令 $u=\\frac{1}{x}\\to 0^+$，連續使用兩次羅必達！',
        steps: [`$\\lim_{u\\to 0^+}\\frac{1-\\cos(${k}u)}{u^2} = \\lim_{u\\to 0^+}\\frac{${k}\\sin(${k}u)}{2u} = \\frac{${k * k}}{2}$。`],
        answerTex: (k * k) % 2 === 0 ? String(ans) : `\\frac{${k * k}}{2}`,
        explain: '$\\lim_{u\\to 0}\\frac{1-\\cos(ku)}{u^2} = \\frac{k^2}{2}$。'
      };
    }
    if (kind === 2) {
      const a = randInt(2, 6), b = randInt(1, 5);
      const c = a + b;
      const ans = a - b;
      return {
        type: 'math-input',
        title: '無限變形｜自然指數 $0/0$ 型',
        mockTitle: '指數函數極限計算',
        prompt: '求下列極限值：',
        mockPrompt: '求下列極限值：',
        sourceType: 'var', sourceLabel: '✨ 小考1 #11 變形題',
        mathTex: `\\lim_{x\\to 0}\\frac{${a}e^x + ${b}e^{-x} - ${c}}{x}`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [String(ans)] }],
        hint: '直接對分子分母微一次，小心 $(e^{-x})\' = -e^{-x}$！',
        steps: [`$\\lim_{x\\to 0}\\frac{${a}e^x - ${b}e^{-x}}{1} = ${a} - ${b} = ${ans}$。`],
        answerTex: String(ans),
        explain: '檢查負號即可秒殺！'
      };
    }
    if (kind === 3) {
      const a = [3, 5, 7][randInt(0, 2)];
      return {
        type: 'math-input',
        title: '無限變形｜指數差 $0/0$ 型',
        mockTitle: '指數差極限計算',
        prompt: '求下列極限值：',
        mockPrompt: '求下列極限值：',
        sourceType: 'var', sourceLabel: '✨ 習題 3-3 #1(7) 變形題',
        mathTex: `\\lim_{x\\to 0}\\frac{${a * 2}^x - ${a}^x}{x}`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: Math.LN2, accept: ['ln2', 'ln(2)'] }],
        hint: '使用 $(c^x)\' = c^x\\ln c$ 再合併對數！',
        steps: [`$\\ln(${a * 2}) - \\ln(${a}) = \\ln\\frac{${a * 2}}{${a}} = \\ln 2$。`],
        answerTex: '\\ln 2',
        explain: '$\\ln(2a) - \\ln a = \\ln 2$。'
      };
    }
    const c = randInt(2, 5);
    return {
      type: 'math-input',
      title: '無限變形｜$0\\cdot\\infty$ 型 $\\tan$ 極限',
      mockTitle: '三角乘積極限',
      prompt: '求下列極限值：',
      mockPrompt: '求下列極限值：',
      sourceType: 'var', sourceLabel: '✨ 小考1 #5 變形題',
      mathTex: `\\lim_{x\\to ${c}} (${c} - x)\\tan\\frac{\\pi x}{${2 * c}}`,
      fields: [{ label: '請輸入答案：', mode: 'num', value: (2 * c) / Math.PI, accept: [`${2 * c}/pi`] }],
      hint: '將 $\\tan$ 寫成 $\\frac{\\sin}{\\cos}$ 再對 $\\frac{' + c + '-x}{\\cos(\\frac{\\pi x}{' + (2 * c) + '})}$ 用羅必達！',
      steps: [`$\\lim_{x\\to ${c}}\\sin\\frac{\\pi x}{${2 * c}}\\cdot\\lim_{x\\to ${c}}\\frac{-1}{-\\frac{\\pi}{${2 * c}}\\sin\\frac{\\pi x}{${2 * c}}} = \\frac{${2 * c}}{\\pi}$。`],
      answerTex: `\\frac{${2 * c}}{\\pi}`,
      explain: '善用連鎖律即可精準算出 $\\frac{2c}{\\pi}$。'
    };
  }

  function levelTag(lv) {
    if (lv <= 15) return WORLD1[lv - 1].tag;
    if (lv === 16) return '習4(1)(2)';
    if (lv === 17) return '習4(5)';
    if (lv === 18) return '習4(6)';
    return '無限變形';
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1[lv - 1].gen();
    return generateProcedural(lv);
  }

  function getMockPuzzle(spec) {
    const id = spec && spec.id;
    if (id && HW_PUZZLES[id]) return id === 'hw4_1_2' ? makeHw4_1_2Safe() : HW_PUZZLES[id]();
    return generateProcedural(randInt(19, 30));
  }

  window.LhopitalModule = E.createModule({
    id: 'lhop',
    containerId: 'subject-lhop',
    title: 'Ch3-3 羅必達法則（L\'Hôpital\'s Rule）',
    subtitle: '涵蓋習題 3-3 全四大題（$0/0$、$\\infty/\\infty$、$0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$、$\\infty^0$ 與失效反例）＋七大不定型逐步拆解器與 $1^\\infty$ 動態實驗室。',
    storageKey: 'calc_prog_lhop_v1',
    worldNames: [
      '世界 1：📘 習題 3-3 原題完整制霸（第 1–15 關）',
      '世界 2：🚀 參數進階與變係數羅必達大師（第 16–30 關）'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
