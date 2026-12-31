// =========================================================================
// 模式 6：Ch5-1 不定積分的基本公式
// 完整覆蓋 5-1 PDF（12 條基本公式、例題 1–4、4 題隨堂練習、本節提要）＋自動檢驗 +C ＋無限變形
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ==================== 5-1 十二大基本公式卡片資料 ====================
  const FORMULAS_12 = [
    { no: 1, cat: 'pow', q: '\\int k\\,dx', a: 'kx + C', note: '$k$ 為常數，切記不要忘記 $+ C$！', check: '(kx + C)\' = k' },
    { no: 2, cat: 'pow', q: '\\int x^n\\,dx\\quad (n\\ne -1)', a: '\\frac{x^{n+1}}{n+1} + C', note: '次方加 $1$ 再除以新次方；根式與分式一律先改寫成 $x^n$！', check: '\\left(\\frac{x^{n+1}}{n+1}\\right)\' = x^n' },
    { no: 3, cat: 'pow', q: '\\int \\frac{1}{x}\\,dx\\quad (x\\ne 0)', a: '\\ln|x| + C', note: '$n=-1$ 專用公式！真數必須加**絕對值** $|x|$！', check: '(\\ln|x|)\' = \\frac{1}{x}' },
    { no: 4, cat: 'pow', q: '\\int (\\alpha f(x) \\pm \\beta g(x))\\,dx', a: '\\alpha\\int f(x)\\,dx \\pm \\beta\\int g(x)\\,dx', note: '線性性質：常數可提出，加減可拆項；**乘除不可直接拆開**，須先展開化簡！', check: '線性運算律' },
    { no: 5, cat: 'exp', q: '\\int e^x\\,dx', a: 'e^x + C', note: '自然指數的微分與積分都是自己本身！', check: '(e^x)\' = e^x' },
    { no: 6, cat: 'trig', q: '\\int \\sin x\\,dx', a: '-\\cos x + C', note: '⚠️ 結果開頭為 co-（$\\cos$）→ **帶負號**！', check: '(-\\cos x)\' = \\sin x' },
    { no: 7, cat: 'trig', q: '\\int \\cos x\\,dx', a: '\\sin x + C', note: '正號！切勿和微分 $(\\cos x)\'=-\\sin x$ 搞混！', check: '(\\sin x)\' = \\cos x' },
    { no: 8, cat: 'trig', q: '\\int \\sec^2 x\\,dx', a: '\\tan x + C', note: '對應 $(\\tan x)\' = \\sec^2 x$。', check: '(\\tan x)\' = \\sec^2 x' },
    { no: 9, cat: 'trig', q: '\\int \\csc^2 x\\,dx', a: '-\\cot x + C', note: '⚠️ 結果開頭為 co-（$\\cot$）→ **帶負號**！', check: '(-\\cot x)\' = \\csc^2 x' },
    { no: 10, cat: 'trig', q: '\\int \\sec x\\tan x\\,dx', a: '\\sec x + C', note: '對應 $(\\sec x)\' = \\sec x\\tan x$。', check: '(\\sec x)\' = \\sec x\\tan x' },
    { no: 11, cat: 'trig', q: '\\int \\csc x\\cot x\\,dx', a: '-\\csc x + C', note: '⚠️ 結果開頭為 co-（$\\csc$）→ **帶負號**！', check: '(-\\csc x)\' = \\csc x\\cot x' },
    { no: 12, cat: 'exp', q: '\\int a^x\\,dx\\quad (a>0,\\; a\\ne 1)', a: '\\frac{a^x}{\\ln a} + C', note: '⚠️ 微分是**乘** $\\ln a$，積分是**除以** $\\ln a$！', check: '\\left(\\frac{a^x}{\\ln a}\\right)\' = a^x' }
  ];

  const PDF_WALKTHROUGHS = [
    {
      name: '例題 1：∫ x(x + 4) dx',
      tex: '\\int x(x + 4)\\,dx',
      steps: [
        '【先展開乘積】不定積分不能把乘積拆開積，先展開得 $\\int (x^2 + 4x)\\,dx$。',
        '【線性拆項】$= \\int x^2\\,dx + 4\\int x\\,dx$。',
        '【套用冪次公式並加 C】$= \\frac{1}{3}x^3 + 4\\cdot\\frac{1}{2}x^2 + C = \\frac{1}{3}x^3 + 2x^2 + C$。'
      ]
    },
    {
      name: '例題 2：∫ (⁵√(x³) + x² − eˣ) dx',
      tex: '\\int \\left(\\sqrt[5]{x^3} + x^2 - e^x\\right)dx',
      steps: [
        '【根式轉分數次方】$\\sqrt[5]{x^3} = x^{\\frac{3}{5}}$，改寫為 $\\int x^{\\frac{3}{5}}\\,dx + \\int x^2\\,dx - \\int e^x\\,dx$。',
        '【套用公式】$\\frac{1}{\\frac{3}{5}+1}x^{\\frac{3}{5}+1} + \\frac{1}{3}x^3 - e^x + C$。',
        '【化簡係數】$\\frac{5}{8}x^{\\frac{8}{5}} + \\frac{1}{3}x^3 - e^x + C$。'
      ]
    },
    {
      name: '隨堂練習 1(1)：∫ x²/√x dx',
      tex: '\\int \\frac{x^2}{\\sqrt{x}}\\,dx',
      steps: [
        '【指數律合併】$\\frac{x^2}{x^{1/2}} = x^{2 - \\frac{1}{2}} = x^{\\frac{3}{2}}$。',
        '【冪次積分】$\\frac{1}{\\frac{3}{2}+1}x^{\\frac{3}{2}+1} + C = \\frac{2}{5}x^{\\frac{5}{2}} + C$。'
      ]
    },
    {
      name: '隨堂練習 1(2)：∫ (x + x^(1/3))(x^(1/3) − 2) dx',
      tex: '\\int \\left(x + x^{\\frac{1}{3}}\\right)\\left(x^{\\frac{1}{3}} - 2\\right)dx',
      steps: [
        '【全部展開】$= \\int \\left(x^{\\frac{4}{3}} - 2x + x^{\\frac{2}{3}} - 2x^{\\frac{1}{3}}\\right)dx$。',
        '【逐項次方加 1 除新次方】$\\frac{3}{7}x^{\\frac{7}{3}} - x^2 + \\frac{3}{5}x^{\\frac{5}{3}} - 2\\cdot\\frac{3}{4}x^{\\frac{4}{3}} + C$。',
        '【整理】$= \\frac{3}{7}x^{\\frac{7}{3}} + \\frac{3}{5}x^{\\frac{5}{3}} - \\frac{3}{2}x^{\\frac{4}{3}} - x^2 + C$。'
      ]
    },
    {
      name: '例題 3：∫ (4cos x − 2sin x + 3/x) dx',
      tex: '\\int \\left(4\\cos x - 2\\sin x + \\frac{3}{x}\\right)dx',
      steps: [
        '【拆項】$4\\int\\cos x\\,dx - 2\\int\\sin x\\,dx + 3\\int\\frac{1}{x}\\,dx$。',
        '【注意 −2∫sin x = +2cos x 與 ln|x|】$= 4\\sin x + 2\\cos x + 3\\ln|x| + C$。'
      ]
    },
    {
      name: '例題 4：∫ (3·2ˣ − 2·3ˣ) / 2ˣ dx（高頻陷阱題！）',
      tex: '\\int \\frac{3\\cdot 2^x - 2\\cdot 3^x}{2^x}\\,dx',
      steps: [
        '【分母逐項拆開】$\\frac{3\\cdot 2^x}{2^x} - \\frac{2\\cdot 3^x}{2^x} = 3 - 2\\cdot\\left(\\frac{3}{2}\\right)^x$。',
        '【套用 ∫aˣ dx = aˣ/ln a】$\\int 3\\,dx - 2\\int\\left(\\frac{3}{2}\\right)^x\\,dx = 3x - \\frac{2}{\\ln(3/2)}\\cdot\\left(\\frac{3}{2}\\right)^x + C$。'
      ]
    }
  ];

  // ==================== 自由互動沙盒：12 公式翻卡 + 化簡步進機 ====================
  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="cards">🃏 5-1 十二大基本公式翻卡＆正負號特訓</button>
        <button type="button" class="sub-tab-btn" data-sb="walk">🧮 講義例題＆練習逐步拆解器</button>
      </div>
      <div data-sb-body="cards"></div>
      <div data-sb-body="walk" class="hidden"></div>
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

    // --- Tab 1: 12 公式翻卡 ---
    const cHost = container.querySelector('[data-sb-body="cards"]');
    let cat = 'all';
    let showAll = true;

    function renderFormulas() {
      const list = FORMULAS_12.filter(f => cat === 'all' || f.cat === cat);
      cHost.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>5-1 不定積分十二大基本公式（對應微分逆運算）</h3>
            <span class="pill-info">三角負號口訣：積出 co-（cos / cot / csc）必加負號！</span>
          </div>
          <div class="controls-group">
            <button type="button" class="sub-tab-btn ${cat === 'all' ? 'active' : ''}" data-cat="all">全部 12 條</button>
            <button type="button" class="sub-tab-btn ${cat === 'pow' ? 'active' : ''}" data-cat="pow">冪次與對數</button>
            <button type="button" class="sub-tab-btn ${cat === 'exp' ? 'active' : ''}" data-cat="exp">指數公式</button>
            <button type="button" class="sub-tab-btn ${cat === 'trig' ? 'active' : ''}" data-cat="trig">三角六公式</button>
            <button type="button" class="btn" data-flip-all>${showAll ? '🙈 遮住公式自我默背' : '👁️ 全部顯示公式'}</button>
          </div>
          <div class="flash-grid" data-f-grid></div>
        </div>
      `;
      cHost.querySelectorAll('[data-cat]').forEach(b => {
        b.addEventListener('click', () => { cat = b.dataset.cat; renderFormulas(); });
      });
      cHost.querySelector('[data-flip-all]').addEventListener('click', () => { showAll = !showAll; renderFormulas(); });

      const grid = cHost.querySelector('[data-f-grid]');
      list.forEach(f => {
        const card = document.createElement('div');
        card.className = 'flash-card';
        card.innerHTML = `
          <div class="flash-card-head">
            <span class="source-pill hw">公式 #${f.no}</span>
            <button type="button" class="btn" style="padding:3px 9px;font-size:12px;" data-one-flip>${showAll ? '隱藏答案' : '翻開答案'}</button>
          </div>
          <div class="flash-q">${E.renderTex(f.q, true)}</div>
          <div class="flash-ans ${showAll ? '' : 'hidden'}" data-one-ans>
            <div style="text-align:center;font-size:17px;margin-bottom:4px;">${E.renderTex('= ' + f.a, true)}</div>
            <div>${E.renderMathText(f.note)}</div>
            <div style="font-size:12px;color:#15803d;margin-top:4px;">微分反驗：${E.renderMathText('$' + f.check + '$')}</div>
          </div>
        `;
        const fb = card.querySelector('[data-one-flip]');
        const ab = card.querySelector('[data-one-ans]');
        fb.addEventListener('click', () => {
          const hid = ab.classList.toggle('hidden');
          fb.textContent = hid ? '翻開答案' : '隱藏答案';
        });
        grid.appendChild(card);
      });
    }
    renderFormulas();

    // --- Tab 2: 講義例題逐步拆解 ---
    const wHost = container.querySelector('[data-sb-body="walk"]');
    let wIdx = 5; // 預設高頻的例題 4
    let wStep = 1;

    function renderWalk() {
      const w = PDF_WALKTHROUGHS[wIdx];
      wHost.innerHTML = `
        <div class="sandbox-panel">
          <h3>5-1 講義例題與隨堂練習逐步拆解</h3>
          <div class="controls-group">
            <select class="match-select" style="flex:1;min-width:250px;" data-w-sel>
              ${PDF_WALKTHROUGHS.map((it, i) => `<option value="${i}" ${i === wIdx ? 'selected' : ''}>${E.escHtml(it.name)}</option>`).join('')}
            </select>
            <button type="button" class="btn primary" data-w-next ${wStep >= w.steps.length ? 'disabled' : ''}>▶ 下一步（${wStep}/${w.steps.length}）</button>
            <button type="button" class="btn" data-w-all>全部展開</button>
          </div>
          <div class="math-hero-box">${E.renderTex(w.tex, true)}</div>
          <div class="deriv-steps">
            ${w.steps.slice(0, wStep).map((s, i) => `<div class="deriv-step"><strong style="color:#1d4ed8;">Step ${i + 1}：</strong>${E.renderMathText(s)}</div>`).join('')}
          </div>
        </div>
      `;
      wHost.querySelector('[data-w-sel]').addEventListener('change', e => { wIdx = Number(e.target.value); wStep = 1; renderWalk(); });
      wHost.querySelector('[data-w-next]').addEventListener('click', () => { if (wStep < w.steps.length) { wStep++; renderWalk(); } });
      wHost.querySelector('[data-w-all]').addEventListener('click', () => { wStep = w.steps.length; renderWalk(); });
    }
    renderWalk();
  }

  // ==================== Ch5-1 講義原題庫 ====================
  const HW51 = {
    trig_match: () => ({
      type: 'match',
      title: '5-1 三角不定積分六大公式正負號配對',
      mockTitle: '三角函數不定積分公式配對',
      prompt: '三角函數不定積分最常錯在正負號！請為左方六個不定積分選出正確結果（別忘了 $+ C$）：',
      mockPrompt: '為下列六個三角不定積分選擇對應反導函數：',
      sourceType: 'hw', sourceLabel: '📘 5-1 基本公式 #6–#11',
      legend: [
        { key: 'A', text: '$-\\cos x + C$' },
        { key: 'B', text: '$\\sin x + C$' },
        { key: 'C', text: '$\\tan x + C$' },
        { key: 'D', text: '$-\\cot x + C$' },
        { key: 'E', text: '$\\sec x + C$' },
        { key: 'F', text: '$-\\csc x + C$' }
      ],
      choices: ['A', 'B', 'C', 'D', 'E', 'F'],
      items: [
        { left: '$\\displaystyle\\int \\sin x\\,dx$', answer: 'A' },
        { left: '$\\displaystyle\\int \\cos x\\,dx$', answer: 'B' },
        { left: '$\\displaystyle\\int \\sec^2 x\\,dx$', answer: 'C' },
        { left: '$\\displaystyle\\int \\csc^2 x\\,dx$', answer: 'D' },
        { left: '$\\displaystyle\\int \\sec x\\tan x\\,dx$', answer: 'E' },
        { left: '$\\displaystyle\\int \\csc x\\cot x\\,dx$', answer: 'F' }
      ],
      hint: '口訣：積出來的結果若是 co- 開頭（$\\cos, \\cot, \\csc$）一律加負號！',
      steps: ['依序配對 A, B, C, D, E, F。'],
      explain: '記住「積出 co- 加負號」，正負號再也不會跟微分搞混！'
    }),

    ex1: () => ({
      type: 'math-input',
      title: '5-1 例題 1｜展開多項式求不定積分',
      mockTitle: '多項式不定積分',
      prompt: '求下列不定積分（**別忘記加 `+ C`**）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義例題 1',
      mathTex: '\\int x(x + 4)\\,dx',
      fields: [{
        label: '請輸入不定積分結果（例：1/3*x^3 + 2x^2 + C）：',
        mode: 'indef', varName: 'x', expr: '(1/3)*x^3 + 2*x^2',
        accept: ['1/3*x^3+2x^2+c', 'x^3/3+2x^2+c']
      }],
      hint: '先展開成 $x^2 + 4x$ 再逐項積分，最後補 $+ C$！',
      steps: PDF_WALKTHROUGHS[0].steps,
      answerTex: '\\frac{1}{3}x^3 + 2x^2 + C',
      explain: '乘積一定要先展開成多項式和差才能套用冪次公式。'
    }),

    ex2: () => ({
      type: 'math-input',
      title: '5-1 例題 2｜根式轉分數次方與指數不定積分',
      mockTitle: '根式與指數不定積分',
      prompt: '求下列不定積分（記得加 `+ C`）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義例題 2',
      mathTex: '\\int \\left(\\sqrt[5]{x^3} + x^2 - e^x\\right)dx',
      fields: [{
        label: '請輸入結果（例：5/8*x^(8/5) + 1/3*x^3 - e^x + C）：',
        mode: 'indef', varName: 'x', expr: '(5/8)*x^(8/5) + (1/3)*x^3 - e^x',
        accept: ['5/8*x^(8/5)+1/3*x^3-e^x+c']
      }],
      hint: '將 $\\sqrt[5]{x^3}$ 寫成 $x^{3/5}$，新次方是 $\\frac{8}{5}$，係數為其倒數 $\\frac{5}{8}$！',
      steps: PDF_WALKTHROUGHS[1].steps,
      answerTex: '\\frac{5}{8}x^{\\frac{8}{5}} + \\frac{1}{3}x^3 - e^x + C',
      explain: '除分數 $\\frac{8}{5}$ 等於乘倒數 $\\frac{5}{8}$。'
    }),

    prac1_1: () => ({
      type: 'math-input',
      title: '5-1 練習 1(1)｜分式根號化簡不定積分',
      mockTitle: '根式分式不定積分',
      prompt: '求下列不定積分（記得加 `+ C`）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義練習 1(1)',
      mathTex: '\\int \\frac{x^2}{\\sqrt{x}}\\,dx',
      fields: [{
        label: '請輸入結果（例：2/5*x^(5/2) + C）：',
        mode: 'indef', varName: 'x', expr: '(2/5)*x^(5/2)',
        accept: ['2/5*x^(5/2)+c']
      }],
      hint: '$\\frac{x^2}{x^{1/2}} = x^{3/2}$，次方加 $1$ 變 $\\frac{5}{2}$！',
      steps: PDF_WALKTHROUGHS[2].steps,
      answerTex: '\\frac{2}{5}x^{\\frac{5}{2}} + C',
      explain: '分母有單項根式時，先用指數律相減化為單一 $x^n$！'
    }),

    prac1_2: () => ({
      type: 'math-input',
      title: '5-1 練習 1(2)｜分數次方展開不定積分',
      mockTitle: '分數次方展開不定積分',
      prompt: '先展開括號後求下列不定積分（記得加 `+ C`）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義練習 1(2)',
      mathTex: '\\int \\left(x + x^{\\frac{1}{3}}\\right)\\left(x^{\\frac{1}{3}} - 2\\right)dx',
      fields: [{
        label: '請輸入結果（例：3/7*x^(7/3) + 3/5*x^(5/3) - 3/2*x^(4/3) - x^2 + C）：',
        mode: 'indef', varName: 'x', expr: '(3/7)*x^(7/3) + (3/5)*x^(5/3) - (3/2)*x^(4/3) - x^2',
        accept: ['3/7*x^(7/3)+3/5*x^(5/3)-3/2*x^(4/3)-x^2+c']
      }],
      hint: '展開四項：$x^{4/3} - 2x + x^{2/3} - 2x^{1/3}$，逐項套用冪次公式！',
      steps: PDF_WALKTHROUGHS[3].steps,
      answerTex: '\\frac{3}{7}x^{\\frac{7}{3}} + \\frac{3}{5}x^{\\frac{5}{3}} - \\frac{3}{2}x^{\\frac{4}{3}} - x^2 + C',
      explain: '注意 $-2x^{1/3}$ 積分是 $-2\\cdot\\frac{3}{4}x^{4/3} = -\\frac{3}{2}x^{4/3}$！'
    }),

    ex3: () => ({
      type: 'math-input',
      title: '5-1 例題 3｜三角與 $\\frac{1}{x}$ 綜合不定積分',
      mockTitle: '三角與對數不定積分',
      prompt: '求下列不定積分（記得加 `+ C` 與絕對值）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義例題 3',
      mathTex: '\\int \\left(4\\cos x - 2\\sin x + \\frac{3}{x}\\right)dx',
      fields: [{
        label: '請輸入結果（例：4sin(x) + 2cos(x) + 3ln|x| + C）：',
        mode: 'indef', varName: 'x', expr: '4*sin(x) + 2*cos(x) + 3*ln(abs(x))',
        accept: ['4sin(x)+2cos(x)+3ln|x|+c', '4sinx+2cosx+3ln|x|+c']
      }],
      hint: '小心 $-2\\int\\sin x\\,dx = -2(-\\cos x) = +2\\cos x$！',
      steps: PDF_WALKTHROUGHS[4].steps,
      answerTex: '4\\sin x + 2\\cos x + 3\\ln|x| + C',
      explain: '兩處負號讓 $-2\\sin x$ 積成 $+2\\cos x$，且 $\\frac{3}{x}$ 積成 $3\\ln|x|$！'
    }),

    prac2: () => ({
      type: 'math-input',
      title: '5-1 練習 2(1) & 2(2)｜三角與一般指數 $a^x$ 不定積分',
      mockTitle: '三角與指數不定積分',
      prompt: '求下列兩題不定積分（皆須加 `+ C`）：',
      mockPrompt: '求下列兩題不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義練習 2(1)、2(2)',
      mathTex: '(1)\\;\\int \\left(2\\cos x - 4\\sin x + \\frac{1}{x}\\right)dx \\qquad (2)\\;\\int 5^x\\,dx',
      fields: [
        {
          label: '(1) 結果：',
          mode: 'indef', varName: 'x', expr: '2*sin(x) + 4*cos(x) + ln(abs(x))',
          accept: ['2sin(x)+4cos(x)+ln|x|+c']
        },
        {
          label: '(2) 結果（例：5^x/ln(5) + C）：',
          mode: 'indef', varName: 'x', expr: '5^x / ln(5)',
          accept: ['5^x/ln(5)+c', '5^x/ln5+c']
        }
      ],
      hint: '(2) $\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$，是**除以** $\\ln 5$！',
      steps: [
        '(1) $2\\sin x + 4\\cos x + \\ln|x| + C$。',
        '(2) $\\frac{5^x}{\\ln 5} + C$。'
      ],
      answerTex: '(1)\\;2\\sin x + 4\\cos x + \\ln|x| + C,\\quad (2)\\;\\frac{5^x}{\\ln 5} + C',
      explain: '牢記 $\\int 5^x\\,dx = \\frac{5^x}{\\ln 5} + C$，千萬別寫成 $5^x\\ln 5$！'
    }),

    ex4: () => ({
      type: 'math-input',
      title: '5-1 例題 4｜指數分式拆項（高頻必考題！）',
      mockTitle: '指數分式不定積分',
      prompt: '將分式拆開後求下列不定積分（記得加 `+ C`）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'hw', sourceLabel: '📘 5-1 講義例題 4（必考經典）',
      mathTex: '\\int \\frac{3\\cdot 2^x - 2\\cdot 3^x}{2^x}\\,dx',
      fields: [{
        label: '請輸入結果（例：3x - 2/ln(3/2)*(3/2)^x + C）：',
        mode: 'indef', varName: 'x', expr: '3*x - (2/ln(3/2))*(3/2)^x',
        accept: ['3x-2/ln(3/2)*(3/2)^x+c']
      }],
      hint: '先拆成 $\\int [3 - 2\\cdot(\\frac{3}{2})^x]\\,dx$，再對 $(\\frac{3}{2})^x$ 套用 $\\frac{a^x}{\\ln a}$！',
      steps: PDF_WALKTHROUGHS[5].steps,
      answerTex: '3x - \\frac{2}{\\ln(3/2)}\\left(\\frac{3}{2}\\right)^x + C',
      explain: '這題把「分式拆項」與「$\\int a^x dx = \\frac{a^x}{\\ln a} + C$」合在一起考，是 5-1 最經典的考題！'
    }),

    trap_choice: () => ({
      type: 'choice',
      title: '5-1 觀念防雷｜常見不定積分錯誤抓錯',
      mockTitle: '不定積分公式正誤判別',
      prompt: '下列哪一個不定積分公式或計算結果是**完全正確**的？',
      mockPrompt: '下列四個不定積分等式何者正確？',
      sourceType: 'hw', sourceLabel: '📘 5-1 必防扣分陷阱',
      options: [
        '$\\displaystyle\\int \\left(\\sec^2 x - \\csc x\\cot x + 3^x\\right)dx = \\tan x + \\csc x + \\frac{3^x}{\\ln 3} + C$',
        '$\\displaystyle\\int x^{-1}\\,dx = \\frac{x^0}{0} + C$',
        '$\\displaystyle\\int 2^x\\,dx = 2^x\\ln 2 + C$',
        '$\\displaystyle\\int x\\sin x\\,dx = \\left(\\int x\\,dx\\right)\\left(\\int \\sin x\\,dx\\right) = -\\frac{1}{2}x^2\\cos x + C$'
      ],
      answer: 0,
      hint: '檢驗每一項：$-\\int\\csc x\\cot x\\,dx = -(-\\csc x) = +\\csc x$；乘積不能直接拆開積分！',
      steps: [
        'A 正確：$\\int\\sec^2 x = \\tan x$、$-\\int\\csc x\\cot x = +\\csc x$、$\\int 3^x = \\frac{3^x}{\\ln 3}$。',
        'B 錯（$n=-1$ 應為 $\\ln|x|+C$）；C 錯（應除以 $\\ln 2$）；D 錯（乘積不可拆成兩積分相乘）。'
      ],
      explain: '四大考場最常見錯誤一次掃雷！'
    })
  };

  function makeProceduralIndef(lv) {
    const kind = lv % 4;
    if (kind === 0) {
      const a = randInt(2, 5), b = randInt(2, 6), c = randInt(1, 5);
      return {
        type: 'math-input',
        title: '無限變形｜多項式與 $e^x$ 不定積分',
        mockTitle: '多項式與指數不定積分',
        prompt: '求下列不定積分（記得加 `+ C`）：',
        mockPrompt: '求下列不定積分：',
        sourceType: 'var', sourceLabel: '✨ 5-1 變形題',
        mathTex: `\\int \\left(${3 * a}x^2 - ${2 * b}x + ${c}e^x\\right)dx`,
        fields: [{
          label: '請輸入結果：',
          mode: 'indef', varName: 'x', expr: `${a}*x^3 - ${b}*x^2 + ${c}*e^x`,
          accept: [`${a}x^3-${b}x^2+${c}e^x+c`]
        }],
        hint: '逐項套用冪次公式與 $\\int e^x dx = e^x$，最後補 $+ C$！',
        steps: [`$${a}x^3 - ${b}x^2 + ${c}e^x + C$。`],
        answerTex: `${a}x^3 - ${b}x^2 + ${c}e^x + C`,
        explain: '做完順手微分驗算一次，保證 100% 正確！'
      };
    }
    if (kind === 1) {
      const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 6);
      return {
        type: 'math-input',
        title: '無限變形｜三角與 $\\frac{1}{x}$ 不定積分',
        mockTitle: '三角與對數不定積分',
        prompt: '求下列不定積分（記得加 `+ C`）：',
        mockPrompt: '求下列不定積分：',
        sourceType: 'var', sourceLabel: '✨ 5-1 例題 3 變形',
        mathTex: `\\int \\left(${a}\\cos x - ${b}\\sin x + \\frac{${c}}{x}\\right)dx`,
        fields: [{
          label: '請輸入結果：',
          mode: 'indef', varName: 'x', expr: `${a}*sin(x) + ${b}*cos(x) + ${c}*ln(abs(x))`,
          accept: [`${a}sin(x)+${b}cos(x)+${c}ln|x|+c`]
        }],
        hint: '$-\\int \\sin x\\,dx = +\\cos x$！',
        steps: [`$${a}\\sin x + ${b}\\cos x + ${c}\\ln|x| + C$。`],
        answerTex: `${a}\\sin x + ${b}\\cos x + ${c}\\ln|x| + C`,
        explain: '注意正負號與絕對值 $|x|$！'
      };
    }
    if (kind === 2) {
      const p = randInt(2, 5), q = randInt(2, 5);
      // ∫ (p*2^x + q*5^x)/2^x dx = p*x + q/ln(5/2)*(5/2)^x + C
      return {
        type: 'math-input',
        title: '無限變形｜指數分式拆項不定積分',
        mockTitle: '指數分式不定積分',
        prompt: '拆項化簡後求下列不定積分（記得加 `+ C`）：',
        mockPrompt: '求下列不定積分：',
        sourceType: 'var', sourceLabel: '✨ 5-1 例題 4 變形',
        mathTex: `\\int \\frac{${p}\\cdot 2^x + ${q}\\cdot 5^x}{2^x}\\,dx`,
        fields: [{
          label: '請輸入結果：',
          mode: 'indef', varName: 'x', expr: `${p}*x + (${q}/ln(5/2))*(5/2)^x`,
          accept: [`${p}x+${q}/ln(5/2)*(5/2)^x+c`]
        }],
        hint: `拆成 $\\int [${p} + ${q}(\\frac{5}{2})^x]\\,dx$！`,
        steps: [`$${p}x + \\frac{${q}}{\\ln(5/2)}\\left(\\frac{5}{2}\\right)^x + C$。`],
        answerTex: `${p}x + \\frac{${q}}{\\ln(5/2)}\\left(\\frac{5}{2}\\right)^x + C`,
        explain: '記得除以 $\\ln(\\frac{5}{2})$！'
      };
    }
    const a = randInt(2, 5), b = randInt(2, 5);
    return {
      type: 'math-input',
      title: '無限變形｜$\\sec^2 x$ 與 $\\csc^2 x$ 不定積分',
      mockTitle: '三角平方不定積分',
      prompt: '求下列不定積分（記得加 `+ C`）：',
      mockPrompt: '求下列不定積分：',
      sourceType: 'var', sourceLabel: '✨ 5-1 三角變形',
      mathTex: `\\int \\left(${a}\\sec^2 x - ${b}\\csc^2 x\\right)dx`,
      fields: [{
        label: '請輸入結果：',
        mode: 'indef', varName: 'x', expr: `${a}*tan(x) + ${b}*cot(x)`,
        accept: [`${a}tan(x)+${b}cot(x)+c`]
      }],
      hint: '$\\int \\csc^2 x\\,dx = -\\cot x$，負負得正變成 $+ ' + b + '\\cot x$！',
      steps: [`$${a}\\tan x - ${b}(-\\cot x) + C = ${a}\\tan x + ${b}\\cot x + C$。`],
      answerTex: `${a}\\tan x + ${b}\\cot x + C`,
      explain: '看到 $-\\csc^2 x$ 立刻雙負得正變 $+\\cot x$！'
    };
  }

  const WORLD1 = [
    { tag: '三角6公式', gen: () => HW51.trig_match() },
    { tag: '5-1 例題1', gen: () => HW51.ex1() },
    { tag: '5-1 例題2', gen: () => HW51.ex2() },
    { tag: '5-1 練習1(1)', gen: () => HW51.prac1_1() },
    { tag: '5-1 練習1(2)', gen: () => HW51.prac1_2() },
    { tag: '5-1 例題3', gen: () => HW51.ex3() },
    { tag: '5-1 練習2', gen: () => HW51.prac2() },
    { tag: '5-1 例題4', gen: () => HW51.ex4() },
    { tag: '5-1 防雷', gen: () => HW51.trap_choice() },
    { tag: '變形1', gen: () => makeProceduralIndef(10) },
    { tag: '變形2', gen: () => makeProceduralIndef(11) },
    { tag: '變形3', gen: () => makeProceduralIndef(12) },
    { tag: '變形4', gen: () => makeProceduralIndef(13) },
    { tag: '變形5', gen: () => makeProceduralIndef(14) },
    { tag: '變形6', gen: () => makeProceduralIndef(15) }
  ];

  function levelTag(lv) {
    if (lv <= 15) return WORLD1[lv - 1].tag;
    return '5-1 變形';
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1[lv - 1].gen();
    return makeProceduralIndef(lv);
  }

  function getMockPuzzle(spec) {
    const id = spec && spec.id;
    if (id && HW51[id]) return HW51[id]();
    return makeProceduralIndef(randInt(16, 30));
  }

  window.IndefModule = E.createModule({
    id: 'indef',
    containerId: 'subject-indef',
    title: 'Ch5-1 不定積分的基本公式',
    subtitle: '涵蓋 5-1 講義全部 12 條公式、例題 1–4 與隨堂練習，自動檢驗 +C 與反導函數等價性，附公式翻卡與步進拆解器。',
    storageKey: 'calc_prog_indef_v1',
    worldNames: [
      '世界 1：📘 5-1 講義公式、例題與練習全制霸（第 1–15 關）',
      '世界 2：🚀 綜合不定積分無限變形訓練（第 16–30 關）'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
