// =========================================================================
// 搶救期末考｜微積分 過關考點抽考引擎 (StageQuiz)
// 完整支援 KaTeX 數學公式排版，涵蓋 6 大模式核心觀念與教授常考防雷陷阱
// =========================================================================
(function () {
  'use strict';

  const SUBJECT_META = {
    qorig: { tag: '🔥 小考原題核心抽考' },
    lhop: { tag: 'Ch3-3 羅必達法則抽考' },
    riem: { tag: 'Ch4-1 黎曼和與定義抽考' },
    ftc: { tag: 'Ch4-2 微積分基本定理抽考' },
    def: { tag: 'Ch4-3 性質與幾何面積抽考' },
    indef: { tag: 'Ch5-1 不定積分公式抽考' }
  };

  const BANK = {
    qorig: [
      {
        sec: '小考 1 必背速解',
        q: '下列哪一個公式是求 $\\displaystyle\\lim_{x\\to\\infty}\\left(1 + \\frac{a}{x}\\right)^{bx}$ 的正確結果？',
        options: ['$e^{ab}$', '$e^{a/b}$', '$e^{a+b}$', '$1$'],
        answer: 0,
        explain: '取自然對數並令 $u=\\frac{1}{x}\\to 0$，指數極限為 $\\lim_{u\\to 0}\\frac{b\\ln(1+au)}{u}=ab$，故結果為 $e^{ab}$！'
      },
      {
        sec: '小考 2 必防地雷',
        q: '小考 2 考了兩次負區間反割函數積分！請問 $\\sec^{-1}(-2)$ 的精確值為何？',
        options: ['$\\dfrac{2\\pi}{3}$', '$-\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{5\\pi}{6}$'],
        answer: 0,
        explain: '$\\sec^{-1}x$ 的負值在第二象限 $(\\frac{\\pi}{2},\\pi]$，因 $\\cos\\frac{2\\pi}{3}=-\\frac{1}{2}$，故 $\\sec^{-1}(-2)=\\frac{2\\pi}{3}$！'
      },
      {
        sec: '小考 2 面積陷阱',
        q: '求 $y=\\cos x$ 在 $0\\le x\\le 2\\pi$ 與 $x$ 軸所圍之「面積」與直接計算定積分 $\\displaystyle\\int_0^{2\\pi}\\cos x\\,dx$，兩者分別為何？',
        options: ['面積 $= 4$，定積分 $= 0$', '面積 $= 0$，定積分 $= 4$', '兩者皆為 $4$', '面積 $= 2$，定積分 $= 0$'],
        answer: 0,
        explain: '算面積必須加絕對值 $\\int_0^{2\\pi}|\\cos x|\\,dx = 4$；直接定積分正負抵銷為 $0$！'
      },
      {
        sec: '小考 2 高斯符號',
        q: '小考 2 第 2 題與第 12 題都用到 $\\displaystyle\\int_{-1}^2 [x]\\,dx$，請問它的值為何？',
        options: ['$0$', '$1$', '$2$', '$-1$'],
        answer: 0,
        explain: '在 $[-1,0)$ 為 $-1$、$[0,1)$ 為 $0$、$[1,2)$ 為 $1$，相加 $(-1)+0+1=0$！'
      },
      {
        sec: '小考 2 FTC 變下限',
        q: '若 $f(t)=\\displaystyle\\int_{-t^2}^0 \\sqrt{1+x^2}\\,dx$，求 $f\'(t)$ 時為何最終係數是**正號** $+2t$？',
        options: ['上下限對調產生一個負號，乘上連鎖律 $(-t^2)\'=-2t$ 的負號，負負得正', '因為被積函數有根號所以一定為正', '下限微分直接套正號不需對調', '因為上限是 $0$ 所以不用乘連鎖律'],
        answer: 0,
        explain: '$f(t)=-\\int_0^{-t^2}\\sqrt{1+x^2}\\,dx \\implies f\'(t)=-\\sqrt{1+t^4}\\cdot(-2t)=+2t\\sqrt{1+t^4}$！'
      }
    ],
    lhop: [
      {
        sec: 'Ch3-3 適用條件',
        q: '使用羅必達法則前，分式極限 $\\displaystyle\\lim\\frac{f(x)}{g(x)}$ 必須先滿足什麼型式？',
        options: ['$\\dfrac{0}{0}$ 型或 $\\dfrac{\\infty}{\\infty}$ 型', '任意分式都可以直接分子分母各自微分', '只要分母極限為 $0$ 就可以用', '只要出現三角函數就可以用'],
        answer: 0,
        explain: '不是 $0/0$ 或 $\\infty/\\infty$ 時套用羅必達一定算錯（例如習題 3-3 #2(2)）！'
      },
      {
        sec: 'Ch3-3 羅必達失效',
        q: '在習題 3-3 第 3 大題 $\\displaystyle\\lim_{x\\to 0}\\frac{x^2\\sin(1/x)}{\\sin x}$ 中，羅必達法則失效代表什麼？',
        options: ['僅代表 $\\lim\\frac{f\'(x)}{g\'(x)}$ 不存在，原極限仍可能存在（本題原極限為 $0$）', '代表原極限一定不存在', '代表原極限等於 $\\infty$', '代表分母不能是 $\\sin x$'],
        answer: 0,
        explain: '羅必達失效時不可直接宣判極限不存在，應改用夾擠定理或其他代數拆項方法！'
      },
      {
        sec: 'Ch3-3 指數不定型',
        q: '遇到 $1^\\infty$、$0^0$、$\\infty^0$ 型極限 $\\lim f(x)^{g(x)}$ 時，標準的第一步轉換為何？',
        options: ['改寫成 $e^{\\lim g(x)\\ln f(x)}$，再將指數轉化為 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型', '直接寫成 $(\\lim f(x))^{\\lim g(x)}$', '對底數和指數分別微分', '全部答案都是 $1$'],
        answer: 0,
        explain: '利用 $a^b = e^{b\\ln a}$ 把次方降下來變成乘積 $g(x)\\ln f(x)$ 就能轉化套用羅必達。'
      },
      {
        sec: 'Ch3-3 微分陷阱',
        q: '套用羅必達法則計算 $\\displaystyle\\lim_{x\\to 0}\\frac{f(x)}{g(x)}$ 時，正確的微分規則為何？',
        options: ['分子、分母「各自」獨立微分：$\\dfrac{f\'(x)}{g\'(x)}$', '對整個分式使用除法規則（Quotient Rule）', '只微分子不微分母', '先通分再平方'],
        answer: 0,
        explain: '羅必達是 $\\frac{f\'(x)}{g\'(x)}$，千萬別誤用商的微分法則 $\\frac{f\'g-fg\'}{g^2}$！'
      }
    ],
    riem: [
      {
        sec: 'Ch4-1 正則分割',
        q: '將區間 $[a, b]$ 等分成 $n$ 等份，每一等份寬度 $\\Delta x_i$ 與第 $i$ 個子區間的右端點 $z_i$ 分別為何？',
        options: ['$\\Delta x_i = \\dfrac{b-a}{n},\\; z_i = a + i\\cdot\\dfrac{b-a}{n}$', '$\\Delta x_i = \\dfrac{b+a}{n},\\; z_i = \\dfrac{i}{n}$', '$\\Delta x_i = \\dfrac{b-a}{n},\\; z_i = \\dfrac{bi}{n}$', '$\\Delta x_i = \\dfrac{1}{n},\\; z_i = a + \\dfrac{i}{n}$'],
        answer: 0,
        explain: '起點 $a \\ne 0$ 時右端點一定要從 $a$ 開始加 $i\\Delta x_i$（例如習題 4-1 #1(2) 的 $z_i = 2 + \\frac{3i}{n}$）！'
      },
      {
        sec: 'Ch4-1 求和公式',
        q: '計算 $\\displaystyle\\int_0^3 x^3\\,dx$ 的黎曼和時，會用到哪一條求和公式？',
        options: ['$\\displaystyle\\sum_{i=1}^n i^3 = \\frac{n^2(n+1)^2}{4}$', '$\\displaystyle\\sum_{i=1}^n i^3 = \\frac{n(n+1)(2n+1)}{6}$', '$\\displaystyle\\sum_{i=1}^n i^3 = \\frac{n(n+1)}{2}$', '$\\displaystyle\\sum_{i=1}^n i^3 = n^4$'],
        answer: 0,
        explain: '立方和等於一次和的平方：$\\left[\\frac{n(n+1)}{2}\\right]^2 = \\frac{n^2(n+1)^2}{4}$。'
      },
      {
        sec: 'Ch4-1 級數轉積分',
        q: '將 $\\displaystyle\\lim_{n\\to\\infty}\\left(\\frac{1}{n+1}+\\frac{1}{n+2}+\\cdots+\\frac{1}{n+n}\\right)$ 改寫成區間 $[0,1]$ 的定積分 $\\displaystyle\\int_0^1 f(x)\\,dx$ 時，$f(x)$ 為何？',
        options: ['$\\dfrac{1}{1+x}$', '$\\dfrac{1}{x}$', '$1+x$', '$\\dfrac{x}{1+x}$'],
        answer: 0,
        explain: '提出 $\\frac{1}{n}$ 得 $\\sum_{k=1}^n\\frac{1}{1+k/n}\\cdot\\frac{1}{n}$；在 $[0,1]$ 上 $x_k=\\frac{k}{n}$，故 $f(x)=\\frac{1}{1+x}$！'
      }
    ],
    ftc: [
      {
        sec: 'Ch4-2 FTC 第一定理',
        q: '對變上下限積分求導 $\\displaystyle\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt$ 的正確公式為何？',
        options: ['$f(h(x))h\'(x) - f(g(x))g\'(x)$', '$f(h(x)) - f(g(x))$', '$f\'(h(x))h\'(x) - f\'(g(x))g\'(x)$', '$f(g(x))g\'(x) - f(h(x))h\'(x)$'],
        answer: 0,
        explain: '必須同時代入上下限並乘上各自導數（連鎖律），且是上限減下限！'
      },
      {
        sec: 'Ch4-2 反三角值域',
        q: '下列哪一個反三角函數特值是**錯誤**的？',
        options: ['$\\sec^{-1}(-\\sqrt{2}) = -\\dfrac{\\pi}{4}$', '$\\tan^{-1}(-\\sqrt{3}) = -\\dfrac{\\pi}{3}$', '$\\sin^{-1}(-\\frac{1}{2}) = -\\dfrac{\\pi}{6}$', '$\\sec^{-1}(-1) = \\pi$'],
        answer: 0,
        explain: '$\\sec^{-1}(-\\sqrt{2})$ 應在第二象限等於 $\\frac{3\\pi}{4}$，不是 $-\\frac{\\pi}{4}$！'
      },
      {
        sec: 'Ch4-2 對數化簡',
        q: '計算 $\\displaystyle\\int_0^{\\ln 32} e^{\\frac{x}{5}}\\,dx$ 時，$e^{\\frac{\\ln 32}{5}}$ 化簡後等於多少？',
        options: ['$2$', '$\\frac{32}{5}$', '$5$', '$\\ln 2$'],
        answer: 0,
        explain: '$e^{\\frac{1}{5}\\ln 32} = e^{\\ln(32^{1/5})} = 32^{1/5} = 2$！'
      }
    ],
    def: [
      {
        sec: 'Ch4-3 奇偶對稱',
        q: '已知 $f(x)$ 在 $[-a, a]$ 連續，若 $f(-x) = -f(x)$（奇函數），則 $\\displaystyle\\int_{-a}^a f(x)\\,dx$ 等於？',
        options: ['$0$', '$2\\int_0^a f(x)\\,dx$', '$f(a)-f(-a)$', '$2af(a)$'],
        answer: 0,
        explain: '奇函數圖形關於原點對稱，左右正負面積完全抵銷為 $0$。'
      },
      {
        sec: 'Ch4-3 幾何面積',
        q: '定積分 $\\displaystyle\\int_{-r}^r \\sqrt{r^2 - x^2}\\,dx$（$r>0$）代表的幾何意義與數值為何？',
        options: ['半徑為 $r$ 的半圓面積 $= \\dfrac{1}{2}\\pi r^2$', '半徑為 $r$ 的整圓面積 $= \\pi r^2$', '四分之一圓面積 $= \\dfrac{1}{4}\\pi r^2$', '邊長為 $r$ 的正方形面積 $= r^2$'],
        answer: 0,
        explain: '$y=\\sqrt{r^2-x^2}\\ge 0$ 為上半圓，故在 $[-r,r]$ 上積分恰為半圓面積 $\\frac{1}{2}\\pi r^2$。'
      },
      {
        sec: 'Ch4-3 高斯分段',
        q: '計算 $\\displaystyle\\int_0^2 [x^2]\\,dx$ 時，應在哪些點切開積分區間？',
        options: ['$x = 1,\\; \\sqrt{2},\\; \\sqrt{3}$', '$x = \\frac{1}{2},\\; 1,\\; \\frac{3}{2}$', '只需在 $x = 1$ 切開', '不需切開直接積分 $\\frac{x^3}{3}$'],
        answer: 0,
        explain: '$[x^2]$ 在 $x^2$ 跨越整數 $1, 2, 3$ 時跳躍，即 $x=1, \\sqrt{2}, \\sqrt{3}$！'
      },
      {
        sec: 'Ch4-3 不等式估計',
        q: '在 $x\\in[\\frac{\\pi}{4},\\frac{\\pi}{3}]$ 中，已知 $\\frac{3}{2}\\le 1+\\sin^2 x\\le \\frac{7}{4}$，取倒數後正確的不等式為何？',
        options: ['$\\dfrac{4}{7} \\le \\dfrac{1}{1+\\sin^2 x} \\le \\dfrac{2}{3}$', '$\\dfrac{2}{3} \\le \\dfrac{1}{1+\\sin^2 x} \\le \\dfrac{4}{7}$', '$\\dfrac{3}{2} \\le \\dfrac{1}{1+\\sin^2 x} \\le \\dfrac{7}{4}$', '$-\\dfrac{7}{4} \\le \\dfrac{1}{1+\\sin^2 x} \\le -\\dfrac{3}{2}$'],
        answer: 0,
        explain: '正數取倒數必須**反轉不等號**，原來的上限變下限、下限變上限！'
      }
    ],
    indef: [
      {
        sec: 'Ch5-1 三角負號口訣',
        q: '下列六個基本三角不定積分中，哪三個結果會帶有**負號**？',
        options: ['$\\int\\sin x,\\; \\int\\csc^2 x,\\; \\int\\csc x\\cot x$（積出 $\\cos, \\cot, \\csc$）', '$\\int\\cos x,\\; \\int\\sec^2 x,\\; \\int\\sec x\\tan x$', '全部都是正號', '只有 $\\int\\sin x$ 是負號'],
        answer: 0,
        explain: '凡是積出來以 co- 開頭（$-\\cos x, -\\cot x, -\\csc x$）都必帶負號！'
      },
      {
        sec: 'Ch5-1 指數積分',
        q: '關於 $\\displaystyle\\int a^x\\,dx$（$a>0,\\; a\\ne 1$），下列何者正確？',
        options: ['$\\dfrac{a^x}{\\ln a} + C$', '$a^x\\ln a + C$', '$\\dfrac{a^{x+1}}{x+1} + C$', '$a^x + C$'],
        answer: 0,
        explain: '微分是乘 $\\ln a$，積分則是**除以** $\\ln a$，且絕不能套用多項式公式 $\\frac{a^{x+1}}{x+1}$！'
      },
      {
        sec: 'Ch5-1 乘除化簡原則',
        q: '計算 $\\displaystyle\\int \\frac{3\\cdot 2^x - 2\\cdot 3^x}{2^x}\\,dx$ 的正確第一步為何？',
        options: ['先將分式逐項拆開成 $\\int \\left[3 - 2\\left(\\frac{3}{2}\\right)^x\\right]dx$', '分別對分子和分母積分再相除', '直接消掉 $x$ 次方', '視為常數直接乘以 $x$'],
        answer: 0,
        explain: '積分沒有「商的公式」，一定要先拆項化簡成線性組合！'
      },
      {
        sec: 'Ch5-1 1/x 公式',
        q: '為何 $\\displaystyle\\int x^{-1}\\,dx$ 不能套用冪次公式 $\\dfrac{x^{n+1}}{n+1}+C$？',
        options: ['當 $n=-1$ 時分母 $n+1=0$ 無意義，正確公式為 $\\ln|x| + C$', '因為 $x^{-1}$ 不能積分', '因為答案其實是 $x^0 + C$', '只有在 $x>1$ 才能套冪次公式'],
        answer: 0,
        explain: '冪次公式限定 $n\\ne -1$；$n=-1$ 時由 $(\\ln|x|)\'=\\frac{1}{x}$ 得 $\\ln|x|+C$。'
      }
    ]
  };

  let overlay, badgeEl, progEl, secEl, qEl, optsEl, expEl, nextBtn, closeBtn;
  let sessionQs = [];
  let idx = 0;
  let correctCount = 0;
  let answered = false;
  let isMandatory = false;
  let completed = false;
  let sessionOpts = {};

  function pickQuestions(subjectId) {
    const pool = BANK[subjectId] || BANK.qorig;
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(2, copy.length));
  }

  function renderSummary() {
    completed = true;
    const total = sessionQs.length;
    const isPerfect = correctCount === total;
    progEl.textContent = `抽考完成（${correctCount} / ${total}）`;
    secEl.textContent = isPerfect ? '★ 考點全數命中！' : '觀念複習完成！';
    qEl.textContent = `本次過關抽考答對 ${correctCount} / ${total} 題`;
    expEl.className = `quiz-explain ${isPerfect ? 'ok' : 'bad'}`;
    expEl.textContent = isPerfect
      ? '太棒了！這關的核心公式與考場陷阱都已牢記，繼續往下一關邁進！'
      : '剛才答錯的陷阱務必記下來，這些正是期末考最常扣分的細節！';

    optsEl.innerHTML = '';
    const actionsWrap = document.createElement('div');
    actionsWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:4px;';

    if (typeof sessionOpts.onBackMap === 'function') {
      const mapBtn = document.createElement('button');
      mapBtn.type = 'button';
      mapBtn.className = 'btn';
      mapBtn.textContent = '☰ 返回選關地圖';
      mapBtn.addEventListener('click', () => {
        const fn = sessionOpts.onBackMap;
        close(true);
        fn();
      });
      actionsWrap.appendChild(mapBtn);
    }

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn';
    doneBtn.textContent = '留在本關查看詳解';
    doneBtn.addEventListener('click', () => close(true));
    actionsWrap.appendChild(doneBtn);

    if (typeof sessionOpts.onNextLevel === 'function') {
      const lvNext = (Number(sessionOpts.level) || 1) + 1;
      const nextLvBtn = document.createElement('button');
      nextLvBtn.type = 'button';
      nextLvBtn.className = 'btn primary';
      nextLvBtn.textContent = `▶ 挑戰第 ${lvNext} 關`;
      nextLvBtn.addEventListener('click', () => {
        const fn = sessionOpts.onNextLevel;
        close(true);
        fn();
      });
      actionsWrap.appendChild(nextLvBtn);
    }

    optsEl.appendChild(actionsWrap);
    nextBtn.classList.add('hidden');
    if (closeBtn) {
      closeBtn.classList.remove('hidden');
      closeBtn.textContent = '關閉';
    }
  }

  function renderQuestion() {
    const E = window.CalcEngine;
    const item = sessionQs[idx];
    if (!item) { renderSummary(); return; }
    answered = false;
    progEl.textContent = `第 ${idx + 1} / ${sessionQs.length} 題` + (isMandatory ? '（過關必答）' : '');
    secEl.textContent = item.sec || '';
    qEl.innerHTML = E.renderMathText(item.q);
    expEl.className = 'quiz-explain hidden';
    expEl.innerHTML = '';
    nextBtn.classList.add('hidden');

    if (closeBtn) {
      closeBtn.classList.toggle('hidden', isMandatory && !completed);
      closeBtn.textContent = '關閉';
    }

    const indexed = item.options.map((text, origIdx) => ({ text, isRight: origIdx === item.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }

    const letters = ['A', 'B', 'C', 'D'];
    optsEl.innerHTML = '';
    indexed.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-opt';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${E.renderMathText(opt.text)}</span>`;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        if (opt.isRight) correctCount += 1;
        optsEl.querySelectorAll('.choice-opt').forEach((b, bi) => {
          b.disabled = true;
          if (indexed[bi].isRight) b.classList.add('is-correct');
          else if (bi === i) b.classList.add('is-wrong');
        });
        expEl.className = `quiz-explain ${opt.isRight ? 'ok' : 'bad'}`;
        expEl.innerHTML = (opt.isRight ? '<strong>✓ 答對！</strong> ' : '<strong>✕ 答錯了！</strong> ') + E.renderMathText(item.explain);
        nextBtn.textContent = idx + 1 < sessionQs.length ? '下一題 →' : '查看抽考結果 →';
        nextBtn.classList.remove('hidden');
      });
      optsEl.appendChild(btn);
    });
  }

  function openFor(subjectId, opts) {
    if (!overlay) return;
    const meta = SUBJECT_META[subjectId] || { tag: '考點抽考' };
    sessionOpts = (opts && typeof opts === 'object') ? opts : { level: Number(opts) || 1 };
    isMandatory = sessionOpts.mandatory !== false;
    completed = false;
    correctCount = 0;
    badgeEl.textContent = meta.tag;
    sessionQs = pickQuestions(subjectId);
    idx = 0;
    overlay.classList.remove('hidden');
    renderQuestion();
  }

  function close(force) {
    if (!force && isMandatory && !completed) return;
    if (overlay) overlay.classList.add('hidden');
  }

  function init() {
    overlay = document.getElementById('stage-quiz-overlay');
    badgeEl = document.getElementById('quiz-subject-badge');
    progEl = document.getElementById('quiz-progress-text');
    secEl = document.getElementById('quiz-sec-label');
    qEl = document.getElementById('quiz-q-text');
    optsEl = document.getElementById('quiz-options');
    expEl = document.getElementById('quiz-explain');
    nextBtn = document.getElementById('btn-quiz-next');
    closeBtn = document.getElementById('btn-quiz-close');

    if (closeBtn) closeBtn.addEventListener('click', () => close(false));
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx++;
        if (idx < sessionQs.length) renderQuestion();
        else renderSummary();
      });
    }
    if (overlay) {
      overlay.addEventListener('click', e => {
        if (e.target === overlay && (!isMandatory || completed)) close(false);
      });
    }
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
        if (!isMandatory || completed) close(false);
      }
    });
  }

  window.StageQuiz = { init, openFor, maybeTrigger: () => true };
})();
