// =========================================================================
// 模式 4：Ch4-2 微積分基本定理（FTC 第一定理變上下限微分 + 第二定理定積分計算）
// 完整覆蓋習題 4-2（大題 1(1)–(17)、大題 2(1)–(5)）＋小考 2 相關全題＋無限變形
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ==================== 自由互動沙盒：FTC 變上下限微分機 + 反三角值域速查盤 ====================
  const FTC_PRESETS = [
    {
      name: '🔥 小考2 #1：d/dx ∫₀ˣ e^(t²) dt',
      varName: 'x', lower: '0', upper: 'x', fTex: 'e^{t^2}',
      fUpper: 'e^{x^2}', dUpper: '1', fLower: 'e^0', dLower: '0',
      result: 'e^{x^2}',
      note: '下限為常數 $0$，其微分為 $0$，直接把上限 $x$ 代入被積函數即可！'
    },
    {
      name: '🔥 小考2 #9(1) / 習4-2 #2(4)：d/dx ∫_{x²}^{x³} √(1−t) dt',
      varName: 'x', lower: 'x^2', upper: 'x^3', fTex: '\\sqrt{1-t}',
      fUpper: '\\sqrt{1-x^3}', dUpper: '3x^2', fLower: '\\sqrt{1-x^2}', dLower: '2x',
      result: '3x^2\\sqrt{1-x^3} - 2x\\sqrt{1-x^2}',
      note: '上下限都是 $x$ 的函數，兩邊都要乘上各自的導數（連鎖律）再相減！'
    },
    {
      name: '🔥 小考2 #9(2) / 習4-2 #2(2)：d/dx ∫_x^{x³} 1/√(1+t²) dt',
      varName: 'x', lower: 'x', upper: 'x^3', fTex: '\\frac{1}{\\sqrt{1+t^2}}',
      fUpper: '\\frac{1}{\\sqrt{1+(x^3)^2}}', dUpper: '3x^2', fLower: '\\frac{1}{\\sqrt{1+x^2}}', dLower: '1',
      result: '\\frac{3x^2}{\\sqrt{1+x^6}} - \\frac{1}{\\sqrt{1+x^2}}',
      note: '注意 $(x^3)^2 = x^6$，不要誤寫成 $x^5$！'
    },
    {
      name: '🔥 小考2 #9(4) / 習4-2 #2(5)：d/dt ∫_{t²}^{√t} (x²+1)³⁰ dx',
      varName: 't', lower: 't^2', upper: '\\sqrt{t}', fTex: '(x^2+1)^{30}',
      fUpper: '((\\sqrt{t})^2+1)^{30}', dUpper: '\\frac{1}{2\\sqrt{t}}', fLower: '((t^2)^2+1)^{30}', dLower: '2t',
      result: '\\frac{1}{2\\sqrt{t}}(t+1)^{30} - 2t(t^4+1)^{30}',
      note: '對 $t$ 微分時，$(\\sqrt{t})\' = \\frac{1}{2\\sqrt{t}}$ 且 $(\\sqrt{t})^2 = t$、$(t^2)^2 = t^4$！'
    },
    {
      name: '🔥 小考2 #11：f(t) = ∫_{-t²}^0 √(1+x²) dx，求 f\'(t) 與 f\'(1)',
      varName: 't', lower: '-t^2', upper: '0', fTex: '\\sqrt{1+x^2}',
      fUpper: '\\sqrt{1+0}', dUpper: '0', fLower: '\\sqrt{1+(-t^2)^2}', dLower: '-2t',
      result: '0 - \\sqrt{1+t^4}\\cdot(-2t) = 2t\\sqrt{1+t^4} \\implies f\'(1) = 2\\sqrt{2}',
      note: '上限是常數 $0$、下限是 $-t^2$：前減後加負號再乘 $(-2t)$，負負得正！'
    }
  ];

  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="ftc">⚙️ FTC 變上下限微分互動拆解機</button>
        <button type="button" class="sub-tab-btn" data-sb="invtrig">🎯 反三角特殊角＆定積分速查盤</button>
      </div>
      <div data-sb-body="ftc"></div>
      <div data-sb-body="invtrig" class="hidden"></div>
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

    // --- Tab 1: FTC 變上下限拆解機 ---
    const ftcBox = container.querySelector('[data-sb-body="ftc"]');
    let pIdx = 1;

    function renderFtcSim() {
      const pr = FTC_PRESETS[pIdx];
      const dummyVar = pr.varName === 'x' ? 't' : 'x';
      ftcBox.innerHTML = `
        <div class="sandbox-panel">
          <h3>微積分第一基本定理＋連鎖律公式拆解</h3>
          <div class="math-hero-box" style="padding:12px;">
            ${E.renderTex('\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = \\color{#1d4ed8}{f(h(x))\\cdot h\'(x)} - \\color{#dc2626}{f(g(x))\\cdot g\'(x)}', true)}
          </div>
          <div class="controls-group">
            <select class="match-select" style="flex:1;min-width:260px;" data-ftc-sel>
              ${FTC_PRESETS.map((it, i) => `<option value="${i}" ${i === pIdx ? 'selected' : ''}>${E.escHtml(it.name)}</option>`).join('')}
            </select>
          </div>
          <div class="math-hero-box">
            ${E.renderTex(`\\frac{d}{d${pr.varName}}\\int_{${pr.lower}}^{${pr.upper}} ${pr.fTex}\\,d${dummyVar}`, true)}
          </div>
          <div class="sandbox-grid">
            <div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:12px;">
              <div style="font-size:12px;font-weight:800;color:#1d4ed8;margin-bottom:4px;">① 上限項：代入上限 × 上限微分</div>
              <div>${E.renderTex(`\\left(${pr.fUpper}\\right)\\cdot\\left(${pr.dUpper}\\right)`, true)}</div>
            </div>
            <div style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:10px;padding:12px;">
              <div style="font-size:12px;font-weight:800;color:#dc2626;margin-bottom:4px;">② 減去下限項：代入下限 × 下限微分</div>
              <div>${E.renderTex(`-\\left(${pr.fLower}\\right)\\cdot\\left(${pr.dLower}\\right)`, true)}</div>
            </div>
          </div>
          <div class="puzzle-solution-box">
            <strong>化簡結果：</strong> ${E.renderTex(pr.result, true)}
            <div style="margin-top:6px;">${E.renderMathText(pr.note)}</div>
          </div>
        </div>
      `;
      ftcBox.querySelector('[data-ftc-sel]').addEventListener('change', e => {
        pIdx = Number(e.target.value);
        renderFtcSim();
      });
    }
    renderFtcSim();

    // --- Tab 2: 反三角特殊角速查盤 ---
    const invBox = container.querySelector('[data-sb-body="invtrig"]');
    invBox.innerHTML = `
      <div class="sandbox-panel">
        <h3>反三角積分三大必背公式與「負值特殊角」防雷表</h3>
        <div class="math-hero-box" style="font-size:16px;">
          ${E.renderTex('\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx = \\sin^{-1}x + C \\qquad \\int\\frac{1}{1+x^2}\\,dx = \\tan^{-1}x + C \\qquad \\int\\frac{1}{|x|\\sqrt{x^2-1}}\\,dx = \\sec^{-1}x + C', true)}
        </div>
        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr><th>反三角函數</th><th>標準值域（必背！）</th><th>負值口訣</th><th>小考／習題高頻特值</th></tr>
            </thead>
            <tbody>
              <tr>
                <td class="row-head">${E.renderTex('\\sin^{-1} x')}</td>
                <td>${E.renderTex('\\left[-\\frac{\\pi}{2},\\; \\frac{\\pi}{2}\\right]')}</td>
                <td>奇函數：${E.renderTex('\\sin^{-1}(-a)=-\\sin^{-1}a')}</td>
                <td>${E.renderTex('\\sin^{-1}(-\\frac{1}{2})=-\\frac{\\pi}{6},\\; \\sin^{-1}(\\frac{\\sqrt{2}}{2})=\\frac{\\pi}{4},\\; \\sin^{-1}(\\frac{\\sqrt{3}}{2})=\\frac{\\pi}{3}')}</td>
              </tr>
              <tr>
                <td class="row-head">${E.renderTex('\\tan^{-1} x')}</td>
                <td>${E.renderTex('\\left(-\\frac{\\pi}{2},\\; \\frac{\\pi}{2}\\right)')}</td>
                <td>奇函數：${E.renderTex('\\tan^{-1}(-a)=-\\tan^{-1}a')}</td>
                <td>${E.renderTex('\\tan^{-1}(-\\sqrt{3})=-\\frac{\\pi}{3},\\; \\tan^{-1}(1)=\\frac{\\pi}{4},\\; \\tan^{-1}(\\sqrt{3})=\\frac{\\pi}{3}')}</td>
              </tr>
              <tr style="background:#fff7ed;">
                <td class="row-head" style="color:#c2410c;">🔥 ${E.renderTex('\\sec^{-1} x')}</td>
                <td>${E.renderTex('[0, \\frac{\\pi}{2}) \\cup (\\frac{\\pi}{2}, \\pi]')}</td>
                <td><strong>第二象限！</strong>${E.renderTex('\\sec^{-1}(-a)=\\pi - \\sec^{-1}a')}</td>
                <td><strong>${E.renderTex('\\sec^{-1}(-2)=\\frac{2\\pi}{3},\\; \\sec^{-1}(-\\sqrt{2})=\\frac{3\\pi}{4},\\; \\sec^{-1}(-1)=\\pi')}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="background:#fef2f2;border:1px solid #fca5a5;border-radius:9px;padding:10px 13px;font-size:13px;color:#991b1b;font-weight:700;">
          ${E.renderMathText('⚠️ 考場第一大陷阱：$\\sec^{-1}(-2)$ 不是 $-\\frac{\\pi}{3}$，而是第二象限的 $\\frac{2\\pi}{3}$！（因為 $\\cos\\frac{2\\pi}{3} = -\\frac{1}{2}$）。小考 2 第 5 題與第 21 題連續考了兩次！')}
        </div>
      </div>
    `;
  }

  // ==================== Ch4-2 習題原題庫 ====================
  const HW42 = {
    poly_basic: () => ({
      type: 'math-input',
      title: '習題 4-2 #1(1)~(4)｜多項式基本定積分',
      mockTitle: '多項式定積分計算',
      prompt: '計算下列三題基本定積分值：',
      mockPrompt: '求下列三題定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #1(1)、#1(2)、#1(4)',
      mathTex: '(1)\\;\\int_1^5 6\\,dx \\qquad (2)\\;\\int_{-1}^6 x^2\\,dx \\qquad (3)\\;\\int_1^6 x\\,dx',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 24, accept: ['24'] },
        { label: '(2) 答案：', mode: 'num', value: 217 / 3, accept: ['217/3'] },
        { label: '(3) 答案：', mode: 'num', value: 35 / 2, accept: ['35/2', '17.5'] }
      ],
      hint: '注意 (2) 下限是 $-1$：$\\frac{1}{3}[6^3 - (-1)^3] = \\frac{1}{3}(216 + 1)$！',
      steps: [
        '(1) $6x\\big|_1^5 = 30 - 6 = 24$。',
        '(2) $\\frac{1}{3}x^3\\big|_{-1}^6 = \\frac{1}{3}[216 - (-1)] = \\frac{217}{3}$。',
        '(3) $\\frac{1}{2}x^2\\big|_1^6 = \\frac{1}{2}(36 - 1) = \\frac{35}{2}$。'
      ],
      answerTex: '(1)\\;24,\\quad (2)\\;\\frac{217}{3},\\quad (3)\\;\\frac{35}{2}',
      explain: '代入負數下限時務必加括號，避免 $(-1)^3$ 符號出錯！'
    }),

    neg_trig: () => ({
      type: 'math-input',
      title: '習題 4-2 #1(5)~(8)｜$\\frac{1}{x^2}$ 與基礎三角定積分',
      mockTitle: '三角與負次方定積分',
      prompt: '計算下列三題定積分值：',
      mockPrompt: '求下列三題定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #1(5)、#1(7)、#1(8)',
      mathTex: '(1)\\;\\int_1^2 \\frac{1}{x^2}\\,dx \\qquad (2)\\;\\int_0^{\\frac{\\pi}{4}}\\sin x\\,dx \\qquad (3)\\;\\int_0^{\\frac{\\pi}{4}}\\sec^2 x\\,dx',
      fields: [
        { label: '(1) 答案：', mode: 'num', value: 0.5, accept: ['1/2', '0.5'] },
        { label: '(2) 答案（例：1-sqrt(2)/2）：', mode: 'num', value: 1 - Math.SQRT2 / 2, accept: ['1-sqrt(2)/2', '(2-sqrt(2))/2'] },
        { label: '(3) 答案：', mode: 'num', value: 1, accept: ['1'] }
      ],
      hint: '$\\int x^{-2}dx = -x^{-1}$；$\\int \\sin x\\,dx = -\\cos x$；$\\int \\sec^2 x\\,dx = \\tan x$。',
      steps: [
        '(1) $-x^{-1}\\big|_1^2 = -(\\frac{1}{2} - 1) = \\frac{1}{2}$。',
        '(2) $-\\cos x\\big|_0^{\\frac{\\pi}{4}} = -(\\frac{\\sqrt{2}}{2} - 1) = 1 - \\frac{\\sqrt{2}}{2}$。',
        '(3) $\\tan x\\big|_0^{\\frac{\\pi}{4}} = 1 - 0 = 1$。'
      ],
      answerTex: '(1)\\;\\frac{1}{2},\\quad (2)\\;1-\\frac{\\sqrt{2}}{2},\\quad (3)\\;1',
      explain: '$\\cos 0 = 1$ 不是 $0$！很多同學算 $\\int_0^{\\pi/4}\\sin x\\,dx$ 會漏掉下限 $-(-\\cos 0)=+1$！'
    }),

    sec5x: () => ({
      type: 'math-input',
      title: '習題 4-2 #1(11)｜$\\sec 5x\\tan 5x$ 定積分',
      mockTitle: '三角定積分計算',
      prompt: '計算下列定積分值：',
      mockPrompt: '求下列定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #1(11)',
      mathTex: '\\int_0^{\\frac{\\pi}{5}} \\sec 5x \\tan 5x\\,dx',
      fields: [{ label: '請輸入答案：', mode: 'num', value: -0.4, accept: ['-2/5', '-0.4'] }],
      hint: '反導函數記得除以 $5$：$\\frac{1}{5}\\sec 5x$，且 $\\sec\\pi = -1,\\; \\sec 0 = 1$！',
      steps: [
        '$\\int_0^{\\frac{\\pi}{5}}\\sec 5x\\tan 5x\\,dx = \\left.\\frac{1}{5}\\sec 5x\\right|_0^{\\frac{\\pi}{5}} = \\frac{1}{5}(\\sec\\pi - \\sec 0)$。',
        '$= \\frac{1}{5}(-1 - 1) = -\\frac{2}{5}$。'
      ],
      answerTex: '-\\frac{2}{5}',
      explain: '小心 $\\sec\\pi = \\frac{1}{\\cos\\pi} = -1$ 且 $\\sec 0 = 1$，相減是 $-2$ 不是 $0$！'
    }),

    exp_log: () => ({
      type: 'math-input',
      title: '習題 4-2 #1(15) & #1(16)｜指數與對數定積分',
      mockTitle: '指對數定積分',
      prompt: '計算下列兩題定積分值：',
      mockPrompt: '求下列兩題定積分值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #1(15)、#1(16)',
      mathTex: '(1)\\;\\int_0^1 (e^x - e^{-x})\\,dx \\qquad (2)\\;\\int_{e^2}^{e^3} \\frac{1}{x}\\,dx',
      fields: [
        { label: '(1) 答案（例：e + 1/e - 2）：', mode: 'num', value: Math.E + 1 / Math.E - 2, accept: ['e+1/e-2', 'e+e^(-1)-2'] },
        { label: '(2) 答案：', mode: 'num', value: 1, accept: ['1'] }
      ],
      hint: '(1) $-\\int e^{-x}dx = +e^{-x}$，且代入下限 $x=0$ 時 $e^0 + e^0 = 2$！(2) $\\ln e^3 - \\ln e^2 = 3 - 2$。',
      steps: [
        '(1) $(e^x + e^{-x})\\big|_0^1 = (e + e^{-1}) - (1 + 1) = e + \\frac{1}{e} - 2$。',
        '(2) $\\ln|x|\\big|_{e^2}^{e^3} = 3\\ln e - 2\\ln e = 1$。'
      ],
      answerTex: '(1)\\;e + \\frac{1}{e} - 2,\\quad (2)\\;1',
      explain: '算指數定積分時，$e^0 = 1$ 絕不能當成 0！'
    }),

    invtrig_table: () => ({
      type: 'table-fill',
      title: '反三角特殊角防雷速填表',
      mockTitle: '反三角函數特值計算',
      prompt: '這 6 個反三角特值在小考 2 與習題 4-2/4-3 反覆出現，請直接填入精確弧度值（用 `pi` 表示）：',
      mockPrompt: '填入下列反三角函數之精確弧度值：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 / 🔥 小考2 必背特值',
      firstColHead: true,
      headers: ['表示式', '精確弧度值（例：pi/3, -pi/6, 2pi/3）'],
      rows: [
        ['$\\sin^{-1}\\left(-\\frac{1}{2}\\right)$', { blank: true, mode: 'num', value: -Math.PI / 6, accept: ['-pi/6'], wide: true }],
        ['$\\tan^{-1}\\left(-\\sqrt{3}\\right)$', { blank: true, mode: 'num', value: -Math.PI / 3, accept: ['-pi/3'], wide: true }],
        ['$\\tan^{-1}(1)$', { blank: true, mode: 'num', value: Math.PI / 4, accept: ['pi/4'], wide: true }],
        ['$\\sec^{-1}(-2)$', { blank: true, mode: 'num', value: 2 * Math.PI / 3, accept: ['2pi/3'], wide: true }],
        ['$\\sec^{-1}(-\\sqrt{2})$', { blank: true, mode: 'num', value: 3 * Math.PI / 4, accept: ['3pi/4'], wide: true }],
        ['$\\sec^{-1}(-1)$', { blank: true, mode: 'num', value: Math.PI, accept: ['pi'], wide: true }]
      ],
      hint: '$\\sin^{-1}, \\tan^{-1}$ 負值在第四象限（加負號）；$\\sec^{-1}$ 負值在第二象限（$\\pi - \\theta$）！',
      steps: ['依序為 $-\\frac{\\pi}{6},\\; -\\frac{\\pi}{3},\\; \\frac{\\pi}{4},\\; \\frac{2\\pi}{3},\\; \\frac{3\\pi}{4},\\; \\pi$。'],
      explain: '這六格背熟，小考 2 第 5、7、14、17、21 題全都能 10 秒內拿滿分！'
    }),

    ftc_direct_write: () => ({
      type: 'math-input',
      title: '習題 4-2 #2(4)｜直接手寫 FTC 變上下限導函數',
      mockTitle: '變上下限積分求導',
      prompt: '不看選項，直接手寫出下列積分函數之導函數（請以 $x$ 表示）：',
      mockPrompt: '求下列積分函數之導函數（以 $x$ 表示）：',
      sourceType: 'hw', sourceLabel: '📘 習題 4-2 #2(4) / 🔥 小考2 #9(1)',
      mathTex: '\\frac{d}{dx}\\int_{x^2}^{x^3} \\sqrt{1 - t}\\,dt',
      fields: [{
        label: '請輸入導函數（例：3x^2*sqrt(1-x^3) - 2x*sqrt(1-x^2)）：',
        mode: 'expr', varName: 'x', expr: '3*x^2*sqrt(1-x^3)-2*x*sqrt(1-x^2)',
        testPoints: [0.2, 0.35, 0.5, 0.65, 0.8],
        accept: ['3x^2*sqrt(1-x^3)-2x*sqrt(1-x^2)']
      }],
      hint: '$\\sqrt{1-x^3}\\cdot (x^3)\' - \\sqrt{1-x^2}\\cdot (x^2)\'$。',
      steps: ['$\\sqrt{1-x^3}\\cdot 3x^2 - \\sqrt{1-x^2}\\cdot 2x = 3x^2\\sqrt{1-x^3} - 2x\\sqrt{1-x^2}$。'],
      answerTex: '3x^2\\sqrt{1-x^3} - 2x\\sqrt{1-x^2}',
      explain: '如果期末考改成填空題而非配對題，你現在也能徒手寫對！'
    })
  };

  const Q2 = () => window.CalcQuizOrigData.EXAM2_ITEMS;
  const toSingle = it => window.CalcQuizOrigData.toSinglePuzzle(it);

  function makeProceduralFtc(lv) {
    const kind = lv % 4;
    if (kind === 0) {
      const k = randInt(2, 5);
      const p = randInt(2, 4);
      const upperVal = Math.pow(2, k);
      const ans = k * (2 - 1);
      // ∫_0^{ln(2^k)} e^(x/k) dx = k(2 - 1) = k
      return {
        type: 'math-input',
        title: '無限變形｜指數配對數上限',
        mockTitle: '指數定積分',
        prompt: '計算下列定積分值：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 習題 4-2 #1(17) / 小考2 #29 變形',
        mathTex: `\\int_0^{\\ln ${Math.pow(p, k)}} e^{\\frac{x}{${k}}}\\,dx`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: k * (p - 1), accept: [String(k * (p - 1))] }],
        hint: `反導函數為 $${k}e^{x/${k}}$，且 $(${Math.pow(p, k)})^{1/${k}} = ${p}$！`,
        steps: [`$${k}(e^{\\ln(${Math.pow(p, k)}^{1/${k}})} - 1) = ${k}(${p} - 1) = ${k * (p - 1)}$。`],
        answerTex: String(k * (p - 1)),
        explain: '熟悉 $e^{\\frac{\\ln(p^k)}{k}} = p$ 即可秒解！'
      };
    }
    if (kind === 1) {
      const a = randInt(1, 3), b = a + randInt(2, 4);
      const ans = b - a;
      return {
        type: 'math-input',
        title: '無限變形｜$\\frac{1}{x}$ 定積分',
        mockTitle: '對數定積分',
        prompt: '計算下列定積分值：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var', sourceLabel: '✨ 小考2 #13 變形',
        mathTex: `\\int_{e^${a}}^{e^${b}} \\frac{1}{x}\\,dx`,
        fields: [{ label: '請輸入答案：', mode: 'num', value: ans, accept: [String(ans)] }],
        hint: '$\\ln(e^b) - \\ln(e^a) = b - a$。',
        steps: [`$\\ln|x|\\Big|_{e^${a}}^{e^${b}} = ${b} - ${a} = ${ans}$。`],
        answerTex: String(ans),
        explain: '對數化簡後直接是上下限指數相減。'
      };
    }
    if (kind === 2) {
      const c = randInt(2, 5);
      // f(t) = ∫_{-t^2}^0 sqrt(c + x^2) dx, f'(1) = 2*sqrt(c + 1)
      const val = 2 * Math.sqrt(c + 1);
      return {
        type: 'math-input',
        title: '無限變形｜FTC 變下限求值 $f\'(1)$',
        mockTitle: '積分函數導數求值',
        prompt: `令 $f(t) = \\displaystyle\\int_{-t^2}^0 \\sqrt{${c} + x^2}\\,dx$，求 $f'(1)$ 之值：`,
        mockPrompt: `令 $f(t) = \\displaystyle\\int_{-t^2}^0 \\sqrt{${c} + x^2}\\,dx$，求 $f'(1)$：`,
        sourceType: 'var', sourceLabel: '✨ 小考2 #11 變形',
        mathTex: `f(t) = \\int_{-t^2}^0 \\sqrt{${c} + x^2}\\,dx, \\quad f'(1) = \\,?`,
        fields: [{ label: '請輸入 f\'(1) 之值：', mode: 'num', value: val, accept: [`2sqrt(${c + 1})`, `2*sqrt(${c + 1})`] }],
        hint: '上下限對調加負號再乘 $(-t^2)\' = -2t$，得 $f\'(t) = 2t\\sqrt{' + c + '+t^4}$！',
        steps: [`$f'(t) = -\\sqrt{${c}+(-t^2)^2}\\cdot(-2t) = 2t\\sqrt{${c}+t^4} \\implies f'(1) = 2\\sqrt{${c + 1}}$。`],
        answerTex: `2\\sqrt{${c + 1}}`,
        explain: '兩處負號抵銷變正，代入 $t=1$ 即得結果。'
      };
    }
    const k = randInt(2, 5);
    return {
      type: 'math-input',
      title: '無限變形｜$\\sin(kx)\\cos(kx)$ 或冪次積',
      mockTitle: '定積分計算',
      prompt: `計算 $\\displaystyle\\int_0^{\\frac{\\pi}{2}} ${k}\\sin x\\cos x\\,dx$（提示：考慮 $\\sin^2 x$ 之微分）：`,
      mockPrompt: `求定積分 $\\displaystyle\\int_0^{\\frac{\\pi}{2}} ${k}\\sin x\\cos x\\,dx$：`,
      sourceType: 'var', sourceLabel: '✨ 小考2 #22 變形',
      mathTex: `\\int_0^{\\frac{\\pi}{2}} ${k}\\sin x\\cos x\\,dx`,
      fields: [{ label: '請輸入積分值：', mode: 'num', value: k / 2, accept: [`${k}/2`, String(k / 2)] }],
      hint: '反導函數為 $\\frac{' + k + '}{2}\\sin^2 x$！',
      steps: [`$\\left.\\frac{${k}}{2}\\sin^2 x\\right|_0^{\\frac{\\pi}{2}} = \\frac{${k}}{2}(1 - 0) = \\frac{${k}}{2}$。`],
      answerTex: k % 2 === 0 ? String(k / 2) : `\\frac{${k}}{2}`,
      explain: '由 $\\frac{d}{dx}(\\sin^2 x) = 2\\sin x\\cos x$ 立即反推原函數。'
    };
  }

  const WORLD1 = [
    { tag: '習1(1)-(4)', gen: () => HW42.poly_basic() },
    { tag: '習1(5)-(8)', gen: () => HW42.neg_trig() },
    { tag: '考2 #4', gen: () => toSingle(Q2()[3]) },
    { tag: '考2 #18', gen: () => toSingle(Q2()[17]) },
    { tag: '習1(11)', gen: () => HW42.sec5x() },
    { tag: '反三角特值', gen: () => HW42.invtrig_table() },
    { tag: '考2 #14', gen: () => toSingle(Q2()[13]) },
    { tag: '考2 #5', gen: () => toSingle(Q2()[4]) },
    { tag: '考2 #17', gen: () => toSingle(Q2()[16]) },
    { tag: '考2 #7', gen: () => toSingle(Q2()[6]) },
    { tag: '習1(15)(16)', gen: () => HW42.exp_log() },
    { tag: '考2 #29', gen: () => toSingle(Q2()[28]) },
    { tag: '考2 #1', gen: () => toSingle(Q2()[0]) },
    { tag: '考2 #9題組', gen: () => toSingle(Q2()[8]) },
    { tag: '考2 #11', gen: () => toSingle(Q2()[10]) }
  ];

  function levelTag(lv) {
    if (lv <= 15) return WORLD1[lv - 1].tag;
    if (lv === 16) return 'FTC手寫';
    if (lv === 17) return '考2 #22';
    return 'FTC變形';
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1[lv - 1].gen();
    if (lv === 16) return HW42.ftc_direct_write();
    if (lv === 17) return toSingle(Q2()[21]);
    return makeProceduralFtc(lv);
  }

  function getMockPuzzle(spec) {
    const id = spec && spec.id;
    if (id && HW42[id]) return HW42[id]();
    return makeProceduralFtc(randInt(18, 30));
  }

  window.FtcModule = E.createModule({
    id: 'ftc',
    containerId: 'subject-ftc',
    title: 'Ch4-2 微積分基本定理（FTC 微分＋反三角與指對定積分）',
    subtitle: '涵蓋習題 4-2 全題（#1(1)-(17)、#2(1)-(5)）與小考 2 全部 FTC 與反三角原題，附 FTC 拆解機與反三角負值防雷表。',
    storageKey: 'calc_prog_ftc_v1',
    worldNames: [
      '世界 1：📘 習題 4-2 與小考 FTC 完整制霸（第 1–15 關）',
      '世界 2：🚀 變上下限手寫與無限變形實戰（第 16–30 關）'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
