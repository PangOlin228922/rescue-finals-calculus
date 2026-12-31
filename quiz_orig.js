// =========================================================================
// 模式 1：🔥 教授小考原題特訓（完整收錄小考 1「3-3」全 20 題 + 小考 2「4-1~5-1」全 30 題）
// 針對教授「最愛出小考原題」之出題特色打造：
//   - World 1 (Lv 1~15)  : 小考 1（3-3 羅必達法則）全 20 題完整覆蓋
//   - World 2 (Lv 16~30) : 小考 2（4-1~5-1 積分）全 30 題（含第 9 題五小題配對）完整覆蓋
//   - World 3+ (Lv 31+)  : 兩次小考全 50 題亂序混刷 + 教授同型變係數無限關
//   - 自由互動沙盒：小考全 50 題原題總覽＆收藏卡片牆 + 考場閃電刷題機
// =========================================================================
(function () {
  'use strict';
  const E = window.CalcEngine;

  // 完整收錄 ULearn 小考 1（exam 28511, 3-3, 共 20 題）與小考 2（exam 29261, 4-1--5-1, 共 30 題）
  const EXAM1_ITEMS = [
    {
      id: 'q1_01', exam: 1, no: 1, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #2(5)',
      title: '小考 1 第 1 題｜三角 $0/0$ 型二次羅必達',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\frac{\\pi}{4}} \\frac{\\sec^2 x - 2\\tan x}{1 + \\cos 4x}',
      mode: 'num', value: 0.5, accept: ['1/2', '0.5'], answerTex: '\\frac{1}{2}',
      hint: '屬 $\\frac{0}{0}$ 型。第一次羅必達後把不為 0 的 $2\\sec^2 x$ 先拉出來代入 $x=\\frac{\\pi}{4}$ 得 $4$，再對剩下部分做第二次羅必達！',
      steps: [
        '代入 $x=\\frac{\\pi}{4}$ 得 $\\frac{2-2}{1+(-1)}=\\frac{0}{0}$ 型，使用羅必達法則：$\\lim_{x\\to\\frac{\\pi}{4}}\\frac{2\\sec^2 x\\tan x - 2\\sec^2 x}{-4\\sin 4x}$。',
        '提出公因式 $2\\sec^2 x$，由於 $\\lim_{x\\to\\frac{\\pi}{4}} 2\\sec^2 x = 2(\\sqrt{2})^2 = 4$，改寫為 $4\\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\tan x - 1}{-4\\sin 4x}$。',
        '仍為 $\\frac{0}{0}$ 型，再微一次：$4\\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\sec^2 x}{-16\\cos 4x} = 4\\cdot\\frac{2}{-16(-1)} = \\frac{1}{2}$。'
      ],
      explain: '善用極限乘法拆出非零因式 $2\\sec^2 x$，可避免第二次微分過於繁雜。'
    },
    {
      id: 'q1_02', exam: 1, no: 2, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(9)',
      title: '小考 1 第 2 題｜對數 $\\infty/\\infty$ 型',
      prompt: '求下列右極限值：',
      mathTex: '\\lim_{x \\to 0^+} \\frac{\\ln(e^x - 1)}{\\ln x}',
      mode: 'num', value: 1, accept: ['1'], answerTex: '1',
      hint: '屬 $\\frac{-\\infty}{-\\infty}$ 型，微一次整理成 $\\frac{xe^x}{e^x-1}$ 後再微一次！',
      steps: [
        '為 $\\frac{\\infty}{\\infty}$ 型，第一次羅必達：$\\lim_{x\\to 0^+}\\frac{\\frac{e^x}{e^x-1}}{\\frac{1}{x}} = \\lim_{x\\to 0^+}\\frac{xe^x}{e^x-1}$。',
        '變為 $\\frac{0}{0}$ 型，第二次羅必達：$\\lim_{x\\to 0^+}\\frac{e^x + xe^x}{e^x} = \\lim_{x\\to 0^+}(1+x) = 1$。'
      ],
      explain: '對數比值做完一次羅必達後一定要先整理繁分數再做第二次。'
    },
    {
      id: 'q1_03', exam: 1, no: 3, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家常考變形',
      title: '小考 1 第 3 題｜$1^\\infty$ 指數型極限',
      prompt: '試求下列極限值：',
      mathTex: '\\lim_{x \\to 0} (1 + 2x)^{\\frac{1}{3x}}',
      mode: 'num', value: Math.exp(2 / 3), accept: ['e^(2/3)', 'e^2/3'], answerTex: 'e^{\\frac{2}{3}}',
      hint: '屬 $1^\\infty$ 型，先寫成 $e^{\\lim_{x\\to 0}\\frac{\\ln(1+2x)}{3x}}$ 再對指數用羅必達。',
      steps: [
        '令原式 $= \\lim_{x\\to 0} e^{\\frac{\\ln(1+2x)}{3x}}$。',
        '算指數極限（$\\frac{0}{0}$ 型）：$\\lim_{x\\to 0}\\frac{\\ln(1+2x)}{3x} = \\lim_{x\\to 0}\\frac{\\frac{2}{1+2x}}{3} = \\frac{2}{3}$。',
        '還原指數得 $e^{\\frac{2}{3}}$。'
      ],
      explain: '速記：$\\lim_{x\\to 0}(1+ax)^{\\frac{1}{bx}} = e^{\\frac{a}{b}}$，此處 $a=2, b=3$。'
    },
    {
      id: 'q1_04', exam: 1, no: 4, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(3)',
      title: '小考 1 第 4 題｜變數代換 $u = \\frac{1}{x}$',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\infty} \\frac{\\sin \\frac{1}{x}}{\\tan^{-1} \\frac{1}{x}}',
      mode: 'num', value: 1, accept: ['1'], answerTex: '1',
      hint: '令 $u = \\frac{1}{x}$，當 $x\\to\\infty$ 時 $u\\to 0$，再對 $u$ 使用羅必達！',
      steps: [
        '令 $u = \\frac{1}{x}$，當 $x\\to\\infty$ 時 $u\\to 0$，原式化為 $\\lim_{u\\to 0}\\frac{\\sin u}{\\tan^{-1} u}$（$\\frac{0}{0}$ 型）。',
        '羅必達法則：$\\lim_{u\\to 0}\\frac{\\cos u}{\\frac{1}{1+u^2}} = \\lim_{u\\to 0}(1+u^2)\\cos u = 1$。'
      ],
      explain: '遇到 $\\frac{1}{x}$ 且 $x\\to\\infty$，先變數代換 $u=\\frac{1}{x}\\to 0$ 最俐落！'
    },
    {
      id: 'q1_05', exam: 1, no: 5, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #2(7) 變形',
      title: '小考 1 第 5 題｜$0\\cdot\\infty$ 型三角乘積',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 2} (2 - x)\\tan\\frac{\\pi x}{4}',
      mode: 'num', value: 4 / Math.PI, accept: ['4/pi', '4/Pi'], answerTex: '\\frac{4}{\\pi}',
      hint: '將 $\\tan\\frac{\\pi x}{4}$ 改寫為 $\\frac{\\sin(\\pi x/4)}{\\cos(\\pi x/4)}$，讓 $\\frac{2-x}{\\cos(\\pi x/4)}$ 形成 $\\frac{0}{0}$ 型。',
      steps: [
        '原式 $= \\lim_{x\\to 2}\\sin\\frac{\\pi x}{4}\\cdot\\lim_{x\\to 2}\\frac{2-x}{\\cos\\frac{\\pi x}{4}}$。',
        '前者 $\\sin\\frac{\\pi}{2}=1$；後者為 $\\frac{0}{0}$ 型，使用羅必達：$\\lim_{x\\to 2}\\frac{-1}{-\\frac{\\pi}{4}\\sin\\frac{\\pi x}{4}} = \\frac{-1}{-\\frac{\\pi}{4}} = \\frac{4}{\\pi}$。'
      ],
      explain: '別忘了連鎖律微 $\\cos(\\frac{\\pi x}{4})$ 會多出係數 $\\frac{\\pi}{4}$！'
    },
    {
      id: 'q1_06', exam: 1, no: 6, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家常考題',
      title: '小考 1 第 6 題｜$\\infty - \\infty$ 型通分',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\left(\\frac{1}{\\sin x} - \\frac{1}{x}\\right)',
      mode: 'num', value: 0, accept: ['0'], answerTex: '0',
      hint: '先通分為 $\\frac{x-\\sin x}{x\\sin x}$（$\\frac{0}{0}$ 型），連續使用兩次羅必達！',
      steps: [
        '通分得 $\\lim_{x\\to 0}\\frac{x-\\sin x}{x\\sin x}$（$\\frac{0}{0}$ 型）。',
        '第一次羅必達：$\\lim_{x\\to 0}\\frac{1-\\cos x}{\\sin x + x\\cos x}$（仍為 $\\frac{0}{0}$ 型）。',
        '第二次羅必達：$\\lim_{x\\to 0}\\frac{\\sin x}{\\cos x + \\cos x - x\\sin x} = \\frac{0}{2} = 0$。'
      ],
      explain: '遇到 $\\infty - \\infty$ 型，第一步永遠是「通分合併成單一分式」。'
    },
    {
      id: 'q1_07', exam: 1, no: 7, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(1)',
      title: '小考 1 第 7 題｜平方三角 $0/0$ 型',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\frac{\\sin^2(3x)}{x^2}',
      mode: 'num', value: 9, accept: ['9'], answerTex: '9',
      hint: '先寫成 $\\left(\\lim_{x\\to 0}\\frac{\\sin(3x)}{x}\\right)^2$，只需微一次！',
      steps: [
        '改寫為 $\\left(\\lim_{x\\to 0}\\frac{\\sin(3x)}{x}\\right)^2$。',
        '對內部使用羅必達：$\\left(\\lim_{x\\to 0}\\frac{3\\cos(3x)}{1}\\right)^2 = 3^2 = 9$。'
      ],
      explain: '分子分母都有平方時先提出平方，比直接對 $\\sin^2(3x)$ 微兩次快很多。'
    },
    {
      id: 'q1_08', exam: 1, no: 8, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家常考題',
      title: '小考 1 第 8 題｜$1^\\infty$ 型配 $\\csc x$',
      prompt: '求下列右極限值：',
      mathTex: '\\lim_{x \\to 0^+} (1 - 4x)^{\\csc x}',
      mode: 'num', value: Math.exp(-4), accept: ['e^(-4)', 'e^-4', '1/e^4'], answerTex: 'e^{-4}',
      hint: '$\\csc x = \\frac{1}{\\sin x}$，先取自然對數把指數變成 $\\frac{\\ln(1-4x)}{\\sin x}$！',
      steps: [
        '原式為 $1^\\infty$ 型，改寫為 $e^{\\lim_{x\\to 0^+}\\csc x\\ln(1-4x)} = e^{\\lim_{x\\to 0^+}\\frac{\\ln(1-4x)}{\\sin x}}$。',
        '對指數用羅必達：$\\lim_{x\\to 0^+}\\frac{\\frac{-4}{1-4x}}{\\cos x} = \\frac{-4}{1} = -4$。',
        '故原極限 $= e^{-4}$。'
      ],
      explain: '看到 $\\csc x$ 放在次方，馬上寫成除以 $\\sin x$ 就能直接套羅必達。'
    },
    {
      id: 'q1_09', exam: 1, no: 9, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #2(6)',
      title: '小考 1 第 9 題｜$\\infty\\cdot 0$ 型餘弦極限',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\infty} x^2\\left(1 - \\cos\\frac{4}{x}\\right)',
      mode: 'num', value: 8, accept: ['8'], answerTex: '8',
      hint: '令 $u=\\frac{1}{x}\\to 0^+$，化為 $\\lim_{u\\to 0^+}\\frac{1-\\cos 4u}{u^2}$ 後微兩次！',
      steps: [
        '令 $u = \\frac{1}{x}$，當 $x\\to\\infty$ 時 $u\\to 0^+$，原式 $= \\lim_{u\\to 0^+}\\frac{1-\\cos 4u}{u^2}$。',
        '第一次羅必達：$\\lim_{u\\to 0^+}\\frac{4\\sin 4u}{2u}$。',
        '第二次羅必達：$\\lim_{u\\to 0^+}\\frac{16\\cos 4u}{2} = 8$。'
      ],
      explain: '記得 $\\lim_{u\\to 0}\\frac{1-\\cos(ku)}{u^2} = \\frac{k^2}{2}$，此處 $k=4 \\Rightarrow \\frac{16}{2}=8$。'
    },
    {
      id: 'q1_10', exam: 1, no: 10, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(6) 變形',
      title: '小考 1 第 10 題｜$1^\\infty$ 型 $(1 - \\frac{3}{x})^{4x}$',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\infty} \\left(1 - \\frac{3}{x}\\right)^{4x}',
      mode: 'num', value: Math.exp(-12), accept: ['e^(-12)', 'e^-12', '1/e^12'], answerTex: 'e^{-12}',
      hint: '令 $u=\\frac{1}{x}\\to 0$，指數為 $\\lim_{u\\to 0}\\frac{4\\ln(1-3u)}{u}$。',
      steps: [
        '改寫為 $e^{\\lim_{x\\to\\infty} 4x\\ln(1-\\frac{3}{x})}$，令 $u=\\frac{1}{x}\\to 0$。',
        '指數極限 $= \\lim_{u\\to 0}\\frac{4\\ln(1-3u)}{u} = \\lim_{u\\to 0}\\frac{4\\cdot(-3)}{1-3u} = -12$。',
        '還原得 $e^{-12}$。'
      ],
      explain: '速記公式：$\\lim_{x\\to\\infty}(1+\\frac{a}{x})^{bx} = e^{ab}$，此處 $(-3)\\times 4 = -12$。'
    },
    {
      id: 'q1_11', exam: 1, no: 11, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家常考題',
      title: '小考 1 第 11 題｜自然指數 $0/0$ 型',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\frac{2e^x + 3e^{-x} - 5}{x}',
      mode: 'num', value: -1, accept: ['-1'], answerTex: '-1',
      hint: '代入 $x=0$ 得 $\\frac{2+3-5}{0}=\\frac{0}{0}$ 型，直接上下微分一次，注意 $(e^{-x})\' = -e^{-x}$！',
      steps: [
        '代入 $x=0$ 為 $\\frac{0}{0}$ 型。',
        '羅必達法則：$\\lim_{x\\to 0}\\frac{2e^x - 3e^{-x}}{1} = 2(1) - 3(1) = -1$。'
      ],
      explain: '最容易粗心的地方是 $e^{-x}$ 微分要變號成 $-e^{-x}$！'
    },
    {
      id: 'q1_12', exam: 1, no: 12, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家變形',
      title: '小考 1 第 12 題｜$1^\\infty$ 型負負得正',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\infty} \\left(1 - \\frac{2}{x}\\right)^{-3x}',
      mode: 'num', value: Math.exp(6), accept: ['e^6', 'e^(6)'], answerTex: 'e^6',
      hint: '同為 $1^\\infty$ 型，注意兩個負號 $(-2)\\times(-3)$ 相乘變正！',
      steps: [
        '令 $u=\\frac{1}{x}\\to 0$，指數為 $\\lim_{u\\to 0}\\frac{-3\\ln(1-2u)}{u}$。',
        '羅必達法則：$\\lim_{u\\to 0}\\frac{-3\\cdot(-2)}{1-2u} = 6$。',
        '故原極限 $= e^6$。'
      ],
      explain: '套用 $e^{ab}$ 檢驗：$a=-2, b=-3 \\Rightarrow e^{(-2)(-3)}=e^6$。'
    },
    {
      id: 'q1_13', exam: 1, no: 13, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #4(3) 類似題',
      title: '小考 1 第 13 題｜$x\\to 1$ 的 $\\infty - \\infty$ 型',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 1} \\left(\\frac{1}{\\ln x} - \\frac{1}{x - 1}\\right)',
      mode: 'num', value: 0.5, accept: ['1/2', '0.5'], answerTex: '\\frac{1}{2}',
      hint: '通分得 $\\frac{x-1-\\ln x}{(x-1)\\ln x}$，第一次羅必達後記得上下同乘 $x$ 化簡再做第二次！',
      steps: [
        '通分為 $\\lim_{x\\to 1}\\frac{x-1-\\ln x}{(x-1)\\ln x}$（$\\frac{0}{0}$ 型）。',
        '第一次羅必達：$\\lim_{x\\to 1}\\frac{1 - \\frac{1}{x}}{\\ln x + \\frac{x-1}{x}} = \\lim_{x\\to 1}\\frac{x-1}{x\\ln x + x - 1}$。',
        '第二次羅必達：$\\lim_{x\\to 1}\\frac{1}{\\ln x + 1 + 1} = \\frac{1}{0+2} = \\frac{1}{2}$。'
      ],
      explain: '這題與習題 3-3 #4(3) 幾乎完全相同，關鍵是微完一次先上下同乘 $x$ 消去分母！'
    },
    {
      id: 'q1_14', exam: 1, no: 14, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #4(6)',
      title: '小考 1 第 14 題｜$\\infty^0$ 型 $(\\cot x)^{1/\\ln x}$',
      prompt: '求下列右極限值：',
      mathTex: '\\lim_{x \\to 0^+} (\\cot x)^{\\frac{1}{\\ln x}}',
      mode: 'num', value: 1 / Math.E, accept: ['1/e', 'e^(-1)', 'e^-1'], answerTex: '\\frac{1}{e}',
      hint: '寫成 $e^{\\lim_{x\\to 0^+}\\frac{\\ln(\\cot x)}{\\ln x}}$，注意 $(\\cot x)\' = -\\csc^2 x$。',
      steps: [
        '原式 $= e^{\\lim_{x\\to 0^+}\\frac{\\ln(\\cot x)}{\\ln x}}$（指數為 $\\frac{\\infty}{-\\infty}$ 型）。',
        '羅必達法則：$\\lim_{x\\to 0^+}\\frac{-\\csc^2 x / \\cot x}{1/x} = \\lim_{x\\to 0^+}\\frac{-x}{\\sin x\\cos x}$。',
        '再微一次（或拆 $\\frac{-x}{\\sin x}\\cdot\\frac{1}{\\cos x}$）：$\\lim_{x\\to 0^+}\\frac{-1}{\\cos^2 x - \\sin^2 x} = -1$。',
        '故原極限 $= e^{-1} = \\frac{1}{e}$。'
      ],
      explain: '化簡 $\\frac{-\\csc^2 x}{\\cot x} = \\frac{-1/\\sin^2 x}{\\cos x/\\sin x} = \\frac{-1}{\\sin x\\cos x}$ 是本題最快關鍵！'
    },
    {
      id: 'q1_15', exam: 1, no: 15, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #2(4)',
      title: '小考 1 第 15 題｜分子分母分開取極限',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\infty} \\frac{2^{\\frac{1}{x}}}{\\left(1 - \\frac{1}{x}\\right)^x}',
      mode: 'num', value: Math.E, accept: ['e'], answerTex: 'e',
      hint: '分子 $2^{1/x} \\to 2^0 = 1$；分母 $(1-\\frac{1}{x})^x \\to e^{-1}$，兩者相除！',
      steps: [
        '分子極限：$\\lim_{x\\to\\infty} 2^{\\frac{1}{x}} = 2^0 = 1$。',
        '分母極限（$1^\\infty$ 型）：$\\lim_{x\\to\\infty}(1-\\frac{1}{x})^x = e^{-1}$。',
        '原式 $= \\frac{1}{e^{-1}} = e$。'
      ],
      explain: '切勿盲目整題微分！分子極限已存在且非零，分開求最簡潔。'
    },
    {
      id: 'q1_16', exam: 1, no: 16, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(2)',
      title: '小考 1 第 16 題｜餘弦平移 $0/0$ 型',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\frac{3\\cos\\left(x + \\frac{\\pi}{2}\\right)}{2x}',
      mode: 'num', value: -1.5, accept: ['-3/2', '-1.5'], answerTex: '-\\frac{3}{2}',
      hint: '代入 $x=0$ 得 $\\frac{3\\cos(\\pi/2)}{0}=\\frac{0}{0}$ 型，使用一次羅必達即可。',
      steps: [
        '為 $\\frac{0}{0}$ 型，直接對分子分母微分：$\\lim_{x\\to 0}\\frac{-3\\sin(x+\\frac{\\pi}{2})}{2}$。',
        '代入 $x=0$：$\\frac{-3\\sin(\\frac{\\pi}{2})}{2} = -\\frac{3}{2}$。'
      ],
      explain: '也可用三角誘導公式 $\\cos(x+\\frac{\\pi}{2}) = -\\sin x$ 驗算：$-\\frac{3}{2}\\lim\\frac{\\sin x}{x} = -\\frac{3}{2}$。'
    },
    {
      id: 'q1_17', exam: 1, no: 17, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #1(8)',
      title: '小考 1 第 17 題｜$\\tan x\\cdot\\cot(3x)$',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to \\frac{\\pi}{2}} \\tan x \\cot(3x)',
      mode: 'num', value: 3, accept: ['3'], answerTex: '3',
      hint: '將 $\\cot(3x)$ 換成 $\\frac{1}{\\tan(3x)}$，變為習題 3-3 #1(8) 原題 $\\frac{\\tan x}{\\tan(3x)}$！',
      steps: [
        '改寫為 $\\lim_{x\\to\\frac{\\pi}{2}}\\frac{\\tan x}{\\tan(3x)}$（$\\frac{\\infty}{\\infty}$ 型）。',
        '羅必達法則：$\\lim_{x\\to\\frac{\\pi}{2}}\\frac{\\sec^2 x}{3\\sec^2(3x)} = \\frac{1}{3}\\left(\\lim_{x\\to\\frac{\\pi}{2}}\\frac{\\cos(3x)}{\\cos x}\\right)^2$。',
        '內部再羅必達：$\\frac{1}{3}\\left(\\lim_{x\\to\\frac{\\pi}{2}}\\frac{-3\\sin(3x)}{-\\sin x}\\right)^2 = \\frac{1}{3}\\left(\\frac{3(-1)}{1}\\right)^2 = \\frac{1}{3}\\cdot 9 = 3$。'
      ],
      explain: '記得 $\\sec^2 x = \\frac{1}{\\cos^2 x}$，翻回 $\\cos$ 再微就會立刻終止！'
    },
    {
      id: 'q1_18', exam: 1, no: 18, topic: '3-3 羅必達',
      hwRef: '小考 1 獨家常考題',
      title: '小考 1 第 18 題｜指數極限 $\\infty\\cdot 0$ 型',
      prompt: '求極限值：',
      mathTex: '\\lim_{x \\to \\infty} x\\left(2^{\\frac{1}{x}} - 1\\right)',
      mode: 'num', value: Math.LN2, accept: ['ln2', 'ln(2)'], answerTex: '\\ln 2',
      hint: '令 $u=\\frac{1}{x}\\to 0^+$，原式變成 $\\lim_{u\\to 0^+}\\frac{2^u - 1}{u}$，注意 $(a^u)\' = a^u\\ln a$！',
      steps: [
        '令 $u = \\frac{1}{x}$，當 $x\\to\\infty$ 時 $u\\to 0^+$，原式 $= \\lim_{u\\to 0^+}\\frac{2^u - 1}{u}$（$\\frac{0}{0}$ 型）。',
        '羅必達法則：$\\lim_{u\\to 0^+}\\frac{2^u\\ln 2}{1} = 2^0\\ln 2 = \\ln 2$。'
      ],
      explain: '重要微分公式：$(a^u)\' = a^u\\ln a$，別漏掉 $\\ln 2$！'
    },
    {
      id: 'q1_19', exam: 1, no: 19, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #2(3) 變形',
      title: '小考 1 第 19 題｜$\\ln(1+2x)$ 的 $\\infty - \\infty$ 型',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\left(\\frac{1}{\\ln(1 + 2x)} - \\frac{1}{2x}\\right)',
      mode: 'num', value: 0.5, accept: ['1/2', '0.5'], answerTex: '\\frac{1}{2}',
      hint: '令 $u = 2x \\to 0$，直接化為習題 3-3 #2(3) 原題 $\\lim_{u\\to 0}(\\frac{1}{\\ln(1+u)}-\\frac{1}{u})$！',
      steps: [
        '令 $u = 2x$，當 $x\\to 0$ 時 $u\\to 0$，原式 $= \\lim_{u\\to 0}\\frac{u - \\ln(1+u)}{u\\ln(1+u)}$。',
        '利用 $\\lim_{u\\to 0}\\frac{u}{\\ln(1+u)}=1$ 拆成 $1\\cdot\\lim_{u\\to 0}\\frac{u - \\ln(1+u)}{u^2}$。',
        '使用羅必達：$\\lim_{u\\to 0}\\frac{1 - \\frac{1}{1+u}}{2u} = \\lim_{u\\to 0}\\frac{u}{2u(1+u)} = \\lim_{u\\to 0}\\frac{1}{2(1+u)} = \\frac{1}{2}$。'
      ],
      explain: '令 $u=2x$ 代換能瞬間看出答案和習題 3-3 #2(3) 完全一樣都是 $\\frac{1}{2}$！'
    },
    {
      id: 'q1_20', exam: 1, no: 20, topic: '3-3 羅必達',
      hwRef: '對應 習題 3-3 #4(7)',
      title: '小考 1 第 20 題｜高次複合三角拆項壓軸題',
      prompt: '求下列極限值：',
      mathTex: '\\lim_{x \\to 0} \\frac{\\sin^6(\\tan(x^3))}{\\tan^3(\\sin^3(x^2))}',
      mode: 'num', value: 1, accept: ['1'], answerTex: '1',
      hint: '切忌硬微！檢查分子總次方 $6\\times 3 = 18$，分母總次方 $3\\times 3\\times 2 = 18$，配湊 $\\frac{\\sin(\\text{內})}{\\text{內}}\\to 1$ 與 $\\frac{\\tan(\\text{內})}{\\text{內}}\\to 1$！',
      steps: [
        '拆成四組皆趨近 $1$ 的比值乘積：',
        '$\\left(\\frac{\\sin(\\tan(x^3))}{\\tan(x^3)}\\right)^6 \\cdot \\left(\\frac{\\tan(x^3)}{x^3}\\right)^6 \\cdot \\left(\\frac{x^2}{\\sin(x^2)}\\right)^9 \\cdot \\left(\\frac{\\sin^3(x^2)}{\\tan(\\sin^3(x^2))}\\right)^3$。',
        '當 $x\\to 0$，四個括號內極限皆為 $1$，故原極限 $= 1^6 \\times 1^6 \\times 1^9 \\times 1^3 = 1$。'
      ],
      explain: '教授壓軸愛題！只要分子分母主導階數皆為 $x^{18}$ 且係數皆為 1，配湊極限乘積立刻得 1。'
    }
  ];

  const EXAM2_ITEMS = [
    {
      id: 'q2_01', exam: 2, no: 1, topic: '4-2 FTC',
      hwRef: 'FTC 第一定理基礎必考',
      title: '小考 2 第 1 題｜FTC 第一基本定理',
      prompt: '求下列積分函數之導函數（請以 $x$ 表示）：',
      mathTex: '\\frac{d}{dx} \\int_0^x e^{t^2}\\,dt',
      mode: 'expr', varName: 'x', expr: 'e^(x^2)', testPoints: [0.2, 0.5, 0.8, 1.1, 1.4],
      accept: ['e^(x^2)', 'exp(x^2)'], answerTex: 'e^{x^2}',
      hint: '直接套用微積分基本定理 $\\frac{d}{dx}\\int_a^x f(t)dt = f(x)$，不需真的求出反導函數！',
      steps: [
        '因為 $f(t)=e^{t^2}$ 為連續函數，下限為常數 $0$、上限為 $x$。',
        '由微積分第一基本定理直接將 $t$ 換成 $x$：$\\frac{d}{dx}\\int_0^x e^{t^2}\\,dt = e^{x^2}$。'
      ],
      explain: '$e^{t^2}$ 沒有初等反導函數，正是考你直接套用 FTC 第一定理！'
    },
    {
      id: 'q2_02', exam: 2, no: 2, topic: '4-3 性質與面積',
      hwRef: '小考 2 獨家（結合習題 4-3 高斯符號）',
      title: '小考 2 第 2 題｜絕對值 + 高斯符號定積分',
      prompt: '其中 $[x]$ 表示高斯函數，求下列定積分值：',
      mathTex: '\\int_{-1}^2 (|x| + [x])\\,dx',
      mode: 'num', value: 2.5, accept: ['5/2', '2.5'], answerTex: '\\frac{5}{2}',
      hint: '拆成 $\\int_{-1}^2 |x|dx + \\int_{-1}^2 [x]dx$ 分別分段計算！',
      steps: [
        '$\\int_{-1}^2 |x|\\,dx = \\int_{-1}^0 (-x)\\,dx + \\int_0^2 x\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}$。',
        '$\\int_{-1}^2 [x]\\,dx = \\int_{-1}^0 (-1)\\,dx + \\int_0^1 0\\,dx + \\int_1^2 1\\,dx = -1 + 0 + 1 = 0$。',
        '相加得 $\\frac{5}{2} + 0 = \\frac{5}{2}$。'
      ],
      explain: '記住 $\\int_{-1}^2 [x]\\,dx = 0$（習題 4-3 #3(4) 原題！），再加上 $|x|$ 面積即可秒殺。'
    },
    {
      id: 'q2_03', exam: 2, no: 3, topic: '4-3 性質與面積',
      hwRef: '奇函數 + 半圓面積綜合',
      title: '小考 2 第 3 題｜對稱區間奇函數 + 半圓面積',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-2}^2 (\\sin^5 x + \\sqrt{4 - x^2})\\,dx',
      mode: 'num', value: 2 * Math.PI, accept: ['2pi', '2*pi'], answerTex: '2\\pi',
      hint: '區間 $[-2,2]$ 對稱原點：$\\sin^5 x$ 是奇函數積分為 $0$；$\\sqrt{4-x^2}$ 是半徑 $2$ 的半圓面積！',
      steps: [
        '拆成 $\\int_{-2}^2 \\sin^5 x\\,dx + \\int_{-2}^2 \\sqrt{4-x^2}\\,dx$。',
        '$\\sin^5(-x) = -\\sin^5 x$ 為奇函數，在 $[-2,2]$ 上積分為 $0$。',
        '$y=\\sqrt{4-x^2}$ 為半徑 $r=2$ 的上半圓，面積 $= \\frac{1}{2}\\pi(2^2) = 2\\pi$。'
      ],
      explain: '看到對稱區間先砍奇函數，看到 $\\sqrt{r^2-x^2}$ 直接想圓面積 $\\frac{1}{2}\\pi r^2$！'
    },
    {
      id: 'q2_04', exam: 2, no: 4, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(9)',
      title: '小考 2 第 4 題｜$\\csc^2 x$ 定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} \\csc^2 x\\,dx',
      mode: 'num', value: 1, accept: ['1'], answerTex: '1',
      hint: '$\\int \\csc^2 x\\,dx = -\\cot x + C$，注意前面的負號！',
      steps: [
        '$\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} \\csc^2 x\\,dx = -\\cot x\\Big|_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} = -\\left(\\cot\\frac{\\pi}{2} - \\cot\\frac{\\pi}{4}\\right) = -(0 - 1) = 1$。'
      ],
      explain: '因為 $(\\cot x)\' = -\\csc^2 x$，反導函數必帶負號。'
    },
    {
      id: 'q2_05', exam: 2, no: 5, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(13)',
      title: '小考 2 第 5 題｜反割函數 $\\sec^{-1}x$ 定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-2}^{-1} \\frac{1}{|x|\\sqrt{x^2 - 1}}\\,dx',
      mode: 'num', value: Math.PI / 3, accept: ['pi/3'], answerTex: '\\frac{\\pi}{3}',
      hint: '反導函數為 $\\sec^{-1} x$；記得 $\\sec^{-1}(-1)=\\pi$、$\\sec^{-1}(-2)=\\frac{2\\pi}{3}$！',
      steps: [
        '$\\int_{-2}^{-1}\\frac{1}{|x|\\sqrt{x^2-1}}\\,dx = \\sec^{-1} x\\Big|_{-2}^{-1} = \\sec^{-1}(-1) - \\sec^{-1}(-2)$。',
        '由 $\\cos\\pi=-1$ 與 $\\cos\\frac{2\\pi}{3}=-\\frac{1}{2}$ 得 $\\pi - \\frac{2\\pi}{3} = \\frac{\\pi}{3}$。'
      ],
      explain: '教授超愛考負區間的 $\\sec^{-1} x$！務必背熟 $\\sec^{-1}(-1)=\\pi, \\sec^{-1}(-\\sqrt{2})=\\frac{3\\pi}{4}, \\sec^{-1}(-2)=\\frac{2\\pi}{3}$。'
    },
    {
      id: 'q2_06', exam: 2, no: 6, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #3(1)',
      title: '小考 2 第 6 題｜奇函數秒殺題',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-\\frac{\\pi}{4}}^{\\frac{\\pi}{4}} (\\tan^{2011} x^{99} + x^7)\\,dx',
      mode: 'num', value: 0, accept: ['0'], answerTex: '0',
      hint: '檢驗 $f(-x)$ 與 $-f(x)$ 的關係！',
      steps: [
        '令 $f(x) = \\tan^{2011}(x^{99}) + x^7$。',
        '$f(-x) = \\tan^{2011}((-x)^{99}) + (-x)^7 = -\\tan^{2011}(x^{99}) - x^7 = -f(x)$，為奇函數。',
        '對稱區間 $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$ 上奇函數定積分恆為 $0$。'
      ],
      explain: '看到誇張的奇數次方（2011、99、7）搭配對稱上下限，答案就是 0！'
    },
    {
      id: 'q2_07', exam: 2, no: 7, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(14) 變形',
      title: '小考 2 第 7 題｜反正弦 $\\sin^{-1}x$ 定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{\\frac{\\sqrt{2}}{2}}^{\\frac{\\sqrt{3}}{2}} \\frac{1}{\\sqrt{1 - x^2}}\\,dx',
      mode: 'num', value: Math.PI / 12, accept: ['pi/12'], answerTex: '\\frac{\\pi}{12}',
      hint: '反導函數為 $\\sin^{-1} x$，計算 $\\sin^{-1}(\\frac{\\sqrt{3}}{2}) - \\sin^{-1}(\\frac{\\sqrt{2}}{2})$。',
      steps: [
        '$\\int_{\\frac{\\sqrt{2}}{2}}^{\\frac{\\sqrt{3}}{2}} \\frac{1}{\\sqrt{1-x^2}}\\,dx = \\sin^{-1} x\\Big|_{\\frac{\\sqrt{2}}{2}}^{\\frac{\\sqrt{3}}{2}} = \\frac{\\pi}{3} - \\frac{\\pi}{4} = \\frac{\\pi}{12}$。'
      ],
      explain: '$\\sin^{-1}(\\frac{\\sqrt{3}}{2})=\\frac{\\pi}{3}$， $\\sin^{-1}(\\frac{\\sqrt{2}}{2})=\\frac{\\pi}{4}$，通分得 $\\frac{\\pi}{12}$。'
    },
    {
      id: 'q2_08', exam: 2, no: 8, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #1(4)',
      title: '小考 2 第 8 題｜偶函數絕對值分段積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-3}^3 |x^2 - 1|\\,dx',
      mode: 'num', value: 44 / 3, accept: ['44/3'], answerTex: '\\frac{44}{3}',
      hint: '$|x^2-1|$ 為偶函數，先寫成 $2\\int_0^3 |x^2-1|\\,dx$，再以 $x=1$ 拆兩段！',
      steps: [
        '因為 $|x^2-1|$ 為偶函數，原式 $= 2\\int_0^3 |x^2-1|\\,dx = 2\\left[\\int_0^1 (1-x^2)\\,dx + \\int_1^3 (x^2-1)\\,dx\\right]$。',
        '$\\int_0^1(1-x^2)\\,dx = \\left(x - \\frac{x^3}{3}\\right)\\Big|_0^1 = \\frac{2}{3}$。',
        '$\\int_1^3(x^2-1)\\,dx = \\left(\\frac{x^3}{3} - x\\right)\\Big|_1^3 = (9-3) - (\\frac{1}{3}-1) = \\frac{20}{3}$。',
        '原式 $= 2\\left(\\frac{2}{3} + \\frac{20}{3}\\right) = \\frac{44}{3}$。'
      ],
      explain: '偶函數先縮成 $2\\int_0^3$ 可少算負半邊兩段，大幅降低正負號失誤！'
    },
    {
      id: 'q2_09', exam: 2, no: 9, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #2(1)–(5) 全部五題',
      title: '小考 2 第 9 題（10 分題組）｜FTC 變上下限微分五題配對',
      type: 'match',
      prompt: '從下方五個式子（A～E）中，為每一小題選出正確的導函數代號：',
      legend: [
        { key: 'A', text: '$\\dfrac{1}{\\sqrt{1+x}}$' },
        { key: 'B', text: '$\\dfrac{3x^2}{\\sqrt{1+x^6}} - \\dfrac{1}{\\sqrt{1+x^2}}$' },
        { key: 'C', text: '$\\sqrt{1-x}$' },
        { key: 'D', text: '$3x^2\\sqrt{1-x^3} - 2x\\sqrt{1-x^2}$' },
        { key: 'E', text: '$\\dfrac{1}{2\\sqrt{t}}(t+1)^{30} - 2t(t^4+1)^{30}$' }
      ],
      choices: ['A', 'B', 'C', 'D', 'E'],
      items: [
        { left: '(1) $\\dfrac{d}{dx}\\displaystyle\\int_{x^2}^{x^3}\\sqrt{1-t}\\,dt$', answer: 'D' },
        { left: '(2) $\\dfrac{d}{dx}\\displaystyle\\int_{x}^{x^3}\\dfrac{1}{\\sqrt{1+t^2}}\\,dt$', answer: 'B' },
        { left: '(3) $\\dfrac{d}{dx}\\displaystyle\\int_{2}^{x}\\dfrac{1}{\\sqrt{1+t}}\\,dt$', answer: 'A' },
        { left: '(4) $\\dfrac{d}{dt}\\displaystyle\\int_{t^2}^{\\sqrt{t}}(x^2+1)^{30}\\,dx$', answer: 'E' },
        { left: '(5) $\\dfrac{d}{dx}\\displaystyle\\int_{-1}^{x}\\sqrt{1-t}\\,dt$', answer: 'C' }
      ],
      hint: '核心公式：$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h\'(x) - f(g(x))g\'(x)$！下限為常數時第二項為 0。',
      steps: [
        '(1) $\\sqrt{1-x^3}\\cdot(3x^2) - \\sqrt{1-x^2}\\cdot(2x) \\Rightarrow$ 選 **D**。',
        '(2) $\\frac{1}{\\sqrt{1+(x^3)^2}}\\cdot(3x^2) - \\frac{1}{\\sqrt{1+x^2}}\\cdot 1 \\Rightarrow$ 選 **B**。',
        '(3) 下限為常數 $2$，直接代 $x$ 得 $\\frac{1}{\\sqrt{1+x}} \\Rightarrow$ 選 **A**。',
        '(4) $((\\sqrt{t})^2+1)^{30}\\cdot\\frac{1}{2\\sqrt{t}} - ((t^2)^2+1)^{30}\\cdot(2t) \\Rightarrow$ 選 **E**。',
        '(5) 下限為常數 $-1$，直接代 $x$ 得 $\\sqrt{1-x} \\Rightarrow$ 選 **C**。'
      ],
      explain: '小考 2 占 10 分的大題組，與習題 4-2 #2(1)–(5) 幾乎一字不差！'
    },
    {
      id: 'q2_10', exam: 2, no: 10, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #2(3) 變形',
      title: '小考 2 第 10 題｜$\\cos x$ 在 $[-\\frac{\\pi}{2}, \\pi]$ 所圍面積',
      prompt: '求曲線 $y = \\cos x$ 在 $-\\frac{\\pi}{2} \\le x \\le \\pi$ 及 $x$ 軸所圍之面積：',
      mathTex: 'A = \\int_{-\\frac{\\pi}{2}}^{\\pi} |\\cos x|\\,dx',
      mode: 'num', value: 3, accept: ['3'], answerTex: '3',
      hint: '求「面積」一定要加絕對值！$\\cos x$ 每一個長度 $\\frac{\\pi}{2}$ 的拱形面積都是 $1$，數看看 $[-\\frac{\\pi}{2},\\pi]$ 有幾個 $\\frac{\\pi}{2}$！',
      steps: [
        '在 $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ 上 $\\cos x \\ge 0$；在 $[\\frac{\\pi}{2}, \\pi]$ 上 $\\cos x \\le 0$。',
        '$A = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\cos x\\,dx + \\int_{\\frac{\\pi}{2}}^{\\pi} (-\\cos x)\\,dx = [1-(-1)] + [0-(-1)] = 2 + 1 = 3$。'
      ],
      explain: '考場必防陷阱：求「面積」是 $\\int |\\cos x|\\,dx = 3$，不是直接積分 $\\int \\cos x\\,dx = 1$！'
    },
    {
      id: 'q2_11', exam: 2, no: 11, topic: '4-2 FTC',
      hwRef: '小考 2 獨家變下限高頻題',
      title: '小考 2 第 11 題｜FTC 變下限求值 $f\'(1)$',
      prompt: '令 $f(t) = \\displaystyle\\int_{-t^2}^0 \\sqrt{1 + x^2}\\,dx$，求 $f\'(1)$ 之值：',
      mathTex: 'f(t) = \\int_{-t^2}^0 \\sqrt{1 + x^2}\\,dx, \\quad f\'(1) = \\,?',
      mode: 'num', value: 2 * Math.SQRT2, accept: ['2sqrt(2)', '2*sqrt(2)', '2*2^(1/2)', 'sqrt(8)'], answerTex: '2\\sqrt{2}',
      hint: '先上下限對調加負號：$f(t) = -\\int_0^{-t^2}\\sqrt{1+x^2}\\,dx$，再用 FTC 與連鎖律微分！',
      steps: [
        '上下限對調：$f(t) = -\\int_0^{-t^2}\\sqrt{1+x^2}\\,dx$。',
        '由 FTC 與連鎖律：$f\'(t) = -\\sqrt{1+(-t^2)^2}\\cdot\\frac{d}{dt}(-t^2) = -\\sqrt{1+t^4}\\cdot(-2t) = 2t\\sqrt{1+t^4}$。',
        '代入 $t=1$ 得 $f\'(1) = 2(1)\\sqrt{1+1} = 2\\sqrt{2}$。'
      ],
      explain: '兩處負號（下限對調的負號 + $(-t^2)\'=-2t$）相乘變正，超容易漏掉其中一個！'
    },
    {
      id: 'q2_12', exam: 2, no: 12, topic: '4-3 性質與面積',
      hwRef: '小考 2 獨家（高斯 + 絕對值）',
      title: '小考 2 第 12 題｜$|x - 1| + [x]$ 定積分',
      prompt: '其中 $[\\;]$ 表示高斯函數，求下列定積分值：',
      mathTex: '\\int_{-1}^2 (|x - 1| + [x])\\,dx',
      mode: 'num', value: 2.5, accept: ['5/2', '2.5'], answerTex: '\\frac{5}{2}',
      hint: '$|x-1|$ 在 $[-1,2]$ 上是兩個直角三角形（底 2 高 2 與底 1 高 1）；$\\int_{-1}^2[x]\\,dx = 0$。',
      steps: [
        '$\\int_{-1}^2 |x-1|\\,dx = \\int_{-1}^1 (1-x)\\,dx + \\int_1^2 (x-1)\\,dx = \\frac{1}{2}(2)(2) + \\frac{1}{2}(1)(1) = 2 + \\frac{1}{2} = \\frac{5}{2}$。',
        '$\\int_{-1}^2 [x]\\,dx = -1 + 0 + 1 = 0$。',
        '總和 $= \\frac{5}{2}$。'
      ],
      explain: '一次絕對值函數的定積分用三角形面積算最快又不容易出錯！'
    },
    {
      id: 'q2_13', exam: 2, no: 13, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(16) 變形',
      title: '小考 2 第 13 題｜$\\frac{1}{x}$ 對數定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{e^2}^{e^4} \\frac{1}{x}\\,dx',
      mode: 'num', value: 2, accept: ['2'], answerTex: '2',
      hint: '$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$，再利用 $\\ln(e^k)=k$。',
      steps: [
        '$\\int_{e^2}^{e^4} \\frac{1}{x}\\,dx = \\ln|x|\\Big|_{e^2}^{e^4} = \\ln(e^4) - \\ln(e^2) = 4 - 2 = 2$。'
      ],
      explain: '與習題 4-2 #1(16) 只差上限由 $e^3$ 改為 $e^4$。'
    },
    {
      id: 'q2_14', exam: 2, no: 14, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(12)',
      title: '小考 2 第 14 題｜反正切 $\\tan^{-1}x$ 定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-\\sqrt{3}}^1 \\frac{1}{1 + x^2}\\,dx',
      mode: 'num', value: 7 * Math.PI / 12, accept: ['7pi/12', '7*pi/12'], answerTex: '\\frac{7\\pi}{12}',
      hint: '$\\tan^{-1}(1)=\\frac{\\pi}{4}$， $\\tan^{-1}(-\\sqrt{3})=-\\frac{\\pi}{3}$，注意減去負數變加法！',
      steps: [
        '$\\int_{-\\sqrt{3}}^1 \\frac{1}{1+x^2}\\,dx = \\tan^{-1} x\\Big|_{-\\sqrt{3}}^1 = \\tan^{-1}(1) - \\tan^{-1}(-\\sqrt{3})$。',
        '$= \\frac{\\pi}{4} - \\left(-\\frac{\\pi}{3}\\right) = \\frac{3\\pi + 4\\pi}{12} = \\frac{7\\pi}{12}$。'
      ],
      explain: '$\\tan^{-1}$ 的值域是 $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$，故 $\\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3}$。'
    },
    {
      id: 'q2_15', exam: 2, no: 15, topic: '4-1 黎曼和',
      hwRef: '對應 習題 4-2 #3(1)',
      title: '小考 2 第 15 題｜級數轉黎曼和（4 分）',
      prompt: '利用黎曼和轉換為定積分，求下列極限值：',
      mathTex: '\\lim_{n \\to \\infty} \\left(\\frac{n+1}{n} + \\frac{n+2}{n} + \\cdots + \\frac{n+n}{n}\\right) \\cdot \\frac{1}{n}',
      mode: 'num', value: 1.5, accept: ['3/2', '1.5'], answerTex: '\\frac{3}{2}',
      hint: '把第 $k$ 項寫成 $1 + \\frac{k}{n}$，即可轉成 $\\int_0^1 (1+x)\\,dx$！',
      steps: [
        '將每項拆開：$\\lim_{n\\to\\infty}\\sum_{k=1}^n \\left(1 + \\frac{k}{n}\\right)\\cdot\\frac{1}{n}$。',
        '令 $x_k = \\frac{k}{n},\\; \\Delta x = \\frac{1}{n}$，轉為定積分 $\\int_0^1 (1+x)\\,dx$。',
        '計算得 $\\left(x + \\frac{x^2}{2}\\right)\\Big|_0^1 = 1 + \\frac{1}{2} = \\frac{3}{2}$。'
      ],
      explain: '看到 $\\frac{1}{n}$ 配上 $\\frac{k}{n}$，馬上辨識為 $[0,1]$ 上的右端點黎曼和！'
    },
    {
      id: 'q2_16', exam: 2, no: 16, topic: '4-1 黎曼和',
      hwRef: '對應 習題 4-2 #3(2)',
      title: '小考 2 第 16 題｜找出黎曼和對應的被積函數 f(x)（4 分）',
      prompt: '若 $\\displaystyle\\lim_{n \\to \\infty}\\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\cdots + \\frac{1}{n+n}\\right) = \\int_0^1 f(x)\\,dx$，求 $f(x)$（**不需算出積分值**）：',
      mathTex: '\\lim_{n \\to \\infty}\\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\cdots + \\frac{1}{n+n}\\right) = \\int_0^1 f(x)\\,dx',
      mode: 'expr', varName: 'x', expr: '1/(1+x)', testPoints: [0.1, 0.3, 0.5, 0.7, 0.9],
      accept: ['1/(1+x)', '1/(x+1)'], answerTex: '\\frac{1}{1+x}',
      hint: '把每項分母提出 $n$：$\\frac{1}{n+k} = \\frac{1}{1 + k/n}\\cdot\\frac{1}{n}$，對照 $\\int_0^1 f(x)\\,dx$！',
      steps: [
        '將每項分子分母同除以 $n$：$\\lim_{n\\to\\infty}\\sum_{k=1}^n \\frac{1}{1+\\frac{k}{n}}\\cdot\\frac{1}{n}$。',
        '區間為 $[0,1]$、$x_k = \\frac{k}{n}$、$\\Delta x = \\frac{1}{n}$，故原式 $= \\int_0^1 \\frac{1}{1+x}\\,dx$，即 $f(x) = \\frac{1}{1+x}$。'
      ],
      explain: '注意題目問的是 $[0,1]$ 上的 $f(x)$（而非 $\\int_1^2 \\frac{1}{x}dx$），看清積分上下限超重要！'
    },
    {
      id: 'q2_17', exam: 2, no: 17, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(14)',
      title: '小考 2 第 17 題｜反正弦跨正負區間',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-\\frac{1}{2}}^{\\frac{\\sqrt{3}}{2}} \\frac{1}{\\sqrt{1 - x^2}}\\,dx',
      mode: 'num', value: Math.PI / 2, accept: ['pi/2'], answerTex: '\\frac{\\pi}{2}',
      hint: '$\\sin^{-1}(\\frac{\\sqrt{3}}{2})=\\frac{\\pi}{3}$， $\\sin^{-1}(-\\frac{1}{2})=-\\frac{\\pi}{6}$。',
      steps: [
        '$\\sin^{-1} x\\Big|_{-\\frac{1}{2}}^{\\frac{\\sqrt{3}}{2}} = \\sin^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right) - \\sin^{-1}\\left(-\\frac{1}{2}\\right) = \\frac{\\pi}{3} - \\left(-\\frac{\\pi}{6}\\right) = \\frac{\\pi}{2}$。'
      ],
      explain: '與習題 4-2 #1(14) 完全原題！'
    },
    {
      id: 'q2_18', exam: 2, no: 18, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(10)',
      title: '小考 2 第 18 題｜$\\csc x\\cot x$ 定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} \\csc x \\cot x\\,dx',
      mode: 'num', value: Math.SQRT2 - 1, accept: ['sqrt(2)-1', '2^(1/2)-1'], answerTex: '\\sqrt{2} - 1',
      hint: '$\\int \\csc x\\cot x\\,dx = -\\csc x + C$，且 $\\csc\\frac{\\pi}{2}=1,\\; \\csc\\frac{\\pi}{4}=\\sqrt{2}$。',
      steps: [
        '$\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\csc x\\cot x\\,dx = -\\csc x\\Big|_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} = -(1 - \\sqrt{2}) = \\sqrt{2} - 1$。'
      ],
      explain: '記得 $\\csc x = \\frac{1}{\\sin x}$，代入 $\\frac{\\pi}{4}$ 為 $\\sqrt{2}$。'
    },
    {
      id: 'q2_19', exam: 2, no: 19, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #2(3)',
      title: '小考 2 第 19 題｜$\\cos x$ 在 $[0, 2\\pi]$ 所圍面積',
      prompt: '求曲線 $y = \\cos x$ 在 $0 \\le x \\le 2\\pi$ 及 $x$ 軸所圍之面積：',
      mathTex: 'A = \\int_0^{2\\pi} |\\cos x|\\,dx',
      mode: 'num', value: 4, accept: ['4'], answerTex: '4',
      hint: '$[0, 2\\pi]$ 包含 4 個對稱的 $\\frac{\\pi}{2}$ 拱形！',
      steps: [
        '由對稱性，$A = \\int_0^{2\\pi}|\\cos x|\\,dx = 4\\int_0^{\\frac{\\pi}{2}}\\cos x\\,dx = 4\\sin x\\Big|_0^{\\frac{\\pi}{2}} = 4$。'
      ],
      explain: '若直接算 $\\int_0^{2\\pi}\\cos x\\,dx$ 會得到 $0$，算面積務必取絕對值！'
    },
    {
      id: 'q2_20', exam: 2, no: 20, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #3(2)',
      title: '小考 2 第 20 題｜幾何轉換：扇形面積拼圖',
      prompt: '利用幾何面積概念求下列定積分之和：',
      mathTex: '\\int_0^{\\frac{1}{2}} \\sqrt{3}x\\,dx + \\int_{\\frac{1}{2}}^1 \\sqrt{1 - x^2}\\,dx',
      mode: 'num', value: Math.PI / 6, accept: ['pi/6'], answerTex: '\\frac{\\pi}{6}',
      hint: '直線 $y=\\sqrt{3}x$ 與單位圓 $y=\\sqrt{1-x^2}$ 交於 $(\\frac{1}{2}, \\frac{\\sqrt{3}}{2})$，兩塊合起來正好是一個圓心角 $\\frac{\\pi}{3}$ 的扇形！',
      steps: [
        '直線 $y=\\sqrt{3}x$ 過原點且斜率為 $\\sqrt{3} = \\tan\\frac{\\pi}{3}$，在 $x=\\frac{1}{2}$ 處與單位圓相交於 $(\\frac{1}{2},\\frac{\\sqrt{3}}{2})$。',
        '第一塊 $[0,\\frac{1}{2}]$ 是直角三角形，第二塊 $[\\frac{1}{2},1]$ 是圓弧下方，合起來恰為半徑 $1$、圓心角 $\\frac{\\pi}{3}$ 的扇形。',
        '扇形面積 $= \\frac{1}{2}r^2\\theta = \\frac{1}{2}(1)^2\\left(\\frac{\\pi}{3}\\right) = \\frac{\\pi}{6}$。'
      ],
      explain: '教授最愛考的幾何面積代表題！直接硬算 $\\sqrt{1-x^2}$ 會卡關，畫圖一秒看出是扇形！'
    },
    {
      id: 'q2_21', exam: 2, no: 21, topic: '4-2 FTC',
      hwRef: '對應 習題 4-3 #3(3)',
      title: '小考 2 第 21 題｜4 倍反割函數定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-2}^{-\\sqrt{2}} \\frac{4}{|x|\\sqrt{x^2 - 1}}\\,dx',
      mode: 'num', value: Math.PI / 3, accept: ['pi/3'], answerTex: '\\frac{\\pi}{3}',
      hint: '提出 $4$ 後套用 $\\sec^{-1}(-\\sqrt{2})=\\frac{3\\pi}{4}$ 與 $\\sec^{-1}(-2)=\\frac{2\\pi}{3}$！',
      steps: [
        '$4\\sec^{-1} x\\Big|_{-2}^{-\\sqrt{2}} = 4\\left(\\sec^{-1}(-\\sqrt{2}) - \\sec^{-1}(-2)\\right) = 4\\left(\\frac{3\\pi}{4} - \\frac{2\\pi}{3}\\right)$。',
        '$= 4\\cdot\\frac{\\pi}{12} = \\frac{\\pi}{3}$。'
      ],
      explain: '小考 2 第 5 題與第 21 題都考了負區間 $\\sec^{-1} x$，期末考出現機率極高！'
    },
    {
      id: 'q2_22', exam: 2, no: 22, topic: '4-2 FTC',
      hwRef: '小考 2 獨家（提示反推原函數）',
      title: '小考 2 第 22 題｜$\\sin x\\cos x$ 定積分',
      prompt: '求下列定積分值（提示：考慮 $(\\sin^2 x)$ 之微分）：',
      mathTex: '\\int_0^{\\frac{\\pi}{2}} \\sin x \\cos x\\,dx',
      mode: 'num', value: 0.5, accept: ['1/2', '0.5'], answerTex: '\\frac{1}{2}',
      hint: '由 $\\frac{d}{dx}(\\frac{1}{2}\\sin^2 x) = \\sin x\\cos x$，直接用 FTC 代入上下限！',
      steps: [
        '因為 $\\frac{d}{dx}\\left(\\frac{1}{2}\\sin^2 x\\right) = \\sin x\\cos x$。',
        '由 FTC：$\\left.\\frac{1}{2}\\sin^2 x\\right|_0^{\\frac{\\pi}{2}} = \\frac{1}{2}(1^2 - 0^2) = \\frac{1}{2}$。'
      ],
      explain: '亦可用倍角公式 $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$ 積分得 $-\\frac{1}{4}\\cos 2x\\big|_0^{\\pi/2} = \\frac{1}{2}$。'
    },
    {
      id: 'q2_23', exam: 2, no: 23, topic: '4-1 黎曼和',
      hwRef: '小考 2 獨家黎曼和（4 分）',
      title: '小考 2 第 23 題｜Sigma 級數極限轉定積分（4 分）',
      prompt: '求下列極限 $L$ 之值：',
      mathTex: 'L = \\lim_{n \\to \\infty} \\sum_{k=1}^n \\frac{k^2 + n^2}{n^3}',
      mode: 'num', value: 4 / 3, accept: ['4/3'], answerTex: '\\frac{4}{3}',
      hint: '把 $\\frac{1}{n^3}$ 拆成 $\\frac{1}{n^2}\\cdot\\frac{1}{n}$，即可看出 $\\left(\\frac{k}{n}\\right)^2 + 1$！',
      steps: [
        '改寫一般項：$\\frac{k^2 + n^2}{n^3} = \\left[\\left(\\frac{k}{n}\\right)^2 + 1\\right]\\cdot\\frac{1}{n}$。',
        '化為定積分：$L = \\int_0^1 (x^2 + 1)\\,dx = \\left(\\frac{x^3}{3} + x\\right)\\Big|_0^1 = \\frac{1}{3} + 1 = \\frac{4}{3}$。'
      ],
      explain: '也可以直接用 $\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$ 展開取極限，一樣得到 $\\frac{1}{3}+1=\\frac{4}{3}$！'
    },
    {
      id: 'q2_24', exam: 2, no: 24, topic: '4-1 黎曼和',
      hwRef: '對應 習題 4-1 #1(5)',
      title: '小考 2 第 24 題｜曲線 $y = x^3$ 在 $[0, 3]$ 面積',
      prompt: '求區域 $R = \\{(x,y) \\mid 0 \\le x \\le 3,\\; 0 \\le y \\le x^3\\}$ 的面積：',
      mathTex: 'A = \\int_0^3 x^3\\,dx',
      mode: 'num', value: 81 / 4, accept: ['81/4', '20.25'], answerTex: '\\frac{81}{4}',
      hint: '可用 FTC 直接算 $\\frac{1}{4}x^4\\big|_0^3$，亦為習題 4-1 #1(5) 黎曼和原題！',
      steps: [
        '區域 $R$ 的面積 $= \\int_0^3 x^3\\,dx = \\left.\\frac{x^4}{4}\\right|_0^3 = \\frac{3^4}{4} - 0 = \\frac{81}{4}$。'
      ],
      explain: '若考題要求「用黎曼和定義」則須套用 $\\sum_{i=1}^n i^3 = \\frac{n^2(n+1)^2}{4}$，答案皆為 $\\frac{81}{4}$。'
    },
    {
      id: 'q2_25', exam: 2, no: 25, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #1(3)',
      title: '小考 2 第 25 題｜負次方冪次定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_1^3 \\frac{6}{x^2}\\,dx',
      mode: 'num', value: 4, accept: ['4'], answerTex: '4',
      hint: '改寫為 $\\int_1^3 6x^{-2}\\,dx = -6x^{-1}\\big|_1^3$。',
      steps: [
        '$\\int_1^3 6x^{-2}\\,dx = \\left.-\\frac{6}{x}\\right|_1^3 = -6\\left(\\frac{1}{3} - 1\\right) = -6\\left(-\\frac{2}{3}\\right) = 4$。'
      ],
      explain: '與習題 4-3 #1(3) 一字不差！'
    },
    {
      id: 'q2_26', exam: 2, no: 26, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #1(8)',
      title: '小考 2 第 26 題｜半徑 $\\sqrt{2}$ 之半圓面積',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-\\sqrt{2}}^{\\sqrt{2}} \\sqrt{2 - x^2}\\,dx',
      mode: 'num', value: Math.PI, accept: ['pi'], answerTex: '\\pi',
      hint: '圖形為半徑 $r = \\sqrt{2}$ 的上半圓！',
      steps: [
        '$y = \\sqrt{2-x^2}$ 代表圓心在原點、半徑 $r=\\sqrt{2}$ 的上半圓。',
        '定積分值 $= \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi(\\sqrt{2})^2 = \\pi$。'
      ],
      explain: '看到 $\\int_{-r}^r \\sqrt{r^2-x^2}\\,dx$ 立刻寫 $\\frac{1}{2}\\pi r^2$！'
    },
    {
      id: 'q2_27', exam: 2, no: 27, topic: '4-3 性質與面積',
      hwRef: '小考 2 獨家奇偶函數混合題',
      title: '小考 2 第 27 題｜奇函數歸零 + 偶函數加倍',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-2}^2 (3x^2 - 2x + 2\\sin(x^5))\\,dx',
      mode: 'num', value: 16, accept: ['16'], answerTex: '16',
      hint: '$-2x$ 與 $2\\sin(x^5)$ 皆為奇函數，在 $[-2,2]$ 上積分為 $0$，只需算 $\\int_{-2}^2 3x^2\\,dx$！',
      steps: [
        '因為 $-2x$ 與 $2\\sin(x^5)$ 皆為奇函數，在對稱區間 $[-2,2]$ 上積分為 $0$。',
        '原式 $= \\int_{-2}^2 3x^2\\,dx = x^3\\Big|_{-2}^2 = 8 - (-8) = 16$。'
      ],
      explain: '不要被 $2\\sin(x^5)$ 嚇到，它是奇函數，在對稱區間直接劃掉歸零！'
    },
    {
      id: 'q2_28', exam: 2, no: 28, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #1(5)',
      title: '小考 2 第 28 題｜高次奇函數 + 常數定積分',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-11}^{11} (x^{99} + x + 11)\\,dx',
      mode: 'num', value: 242, accept: ['242'], answerTex: '242',
      hint: '$x^{99}$ 與 $x$ 都是奇函數積分為 $0$，只剩 $\\int_{-11}^{11} 11\\,dx$！',
      steps: [
        '$x^{99}$ 與 $x$ 皆為奇函數，積分為 $0$。',
        '原式 $= \\int_{-11}^{11} 11\\,dx = 11 \\times [11 - (-11)] = 11 \\times 22 = 242$。'
      ],
      explain: '與習題 4-3 #1(5) 完全原題！'
    },
    {
      id: 'q2_29', exam: 2, no: 29, topic: '4-2 FTC',
      hwRef: '對應 習題 4-2 #1(17)',
      title: '小考 2 第 29 題｜指數配對數上限',
      prompt: '求下列定積分值：',
      mathTex: '\\int_0^{\\ln 32} e^{\\frac{x}{5}}\\,dx',
      mode: 'num', value: 5, accept: ['5'], answerTex: '5',
      hint: '$\\int e^{x/5}\\,dx = 5e^{x/5} + C$，再利用 $e^{\\frac{\\ln 32}{5}} = 32^{1/5} = 2$！',
      steps: [
        '反導函數為 $5e^{\\frac{x}{5}}$，代入上下限：$5\\left(e^{\\frac{\\ln 32}{5}} - e^0\\right)$。',
        '因 $e^{\\ln(32^{1/5})} = 32^{1/5} = 2$，故 $= 5(2 - 1) = 5$。'
      ],
      explain: '與習題 4-2 #1(17) 一字不差，考對數律 $e^{k\\ln a} = a^k$！'
    },
    {
      id: 'q2_30', exam: 2, no: 30, topic: '4-3 性質與面積',
      hwRef: '對應 習題 4-3 #1(6)',
      title: '小考 2 第 30 題｜偶函數 $\\cos 2x$ + 奇函數 $\\sin 2x$',
      prompt: '求下列定積分值：',
      mathTex: '\\int_{-\\frac{\\pi}{4}}^{\\frac{\\pi}{4}} (\\cos 2x + \\sin 2x)\\,dx',
      mode: 'num', value: 1, accept: ['1'], answerTex: '1',
      hint: '$\\sin 2x$ 為奇函數積分為 $0$；$\\cos 2x$ 為偶函數，改為 $2\\int_0^{\\pi/4}\\cos 2x\\,dx$！',
      steps: [
        '$\\sin 2x$ 為奇函數在對稱區間積分為 $0$；$\\cos 2x$ 為偶函數。',
        '原式 $= 2\\int_0^{\\frac{\\pi}{4}}\\cos 2x\\,dx = \\sin 2x\\Big|_0^{\\frac{\\pi}{4}} = \\sin\\frac{\\pi}{2} - \\sin 0 = 1$。'
      ],
      explain: '與習題 4-3 #1(6) 完全原題！'
    }
  ];

  const ALL_QUIZ_ITEMS = EXAM1_ITEMS.concat(EXAM2_ITEMS);

  // 轉成 CalcEngine 單題結構
  function toSinglePuzzle(item) {
    const srcLabel = item.exam === 1
      ? `🔥 小考1 第${item.no}題・${item.hwRef}`
      : `🔥 小考2 第${item.no}題・${item.hwRef}`;
    if (item.type === 'match') {
      return {
        type: 'match',
        title: item.title,
        mockTitle: '微積分基本定理變上下限配對計算',
        prompt: item.prompt,
        mockPrompt: item.prompt,
        sourceType: 'quiz',
        sourceLabel: srcLabel,
        legend: item.legend,
        choices: item.choices,
        items: item.items,
        hint: item.hint,
        steps: item.steps,
        explain: item.explain
      };
    }
    return {
      type: 'math-input',
      title: item.title,
      mockTitle: item.topic === '3-3 羅必達' ? '極限計算題' : '積分計算題',
      prompt: item.prompt,
      mockPrompt: item.prompt,
      sourceType: 'quiz',
      sourceLabel: srcLabel,
      mathTex: item.mathTex,
      fields: [{
        label: '請輸入精確答案：',
        mode: item.mode || 'num',
        value: item.value,
        expr: item.expr,
        varName: item.varName,
        testPoints: item.testPoints,
        accept: item.accept
      }],
      hint: item.hint,
      steps: item.steps,
      answerTex: item.answerTex,
      explain: item.explain
    };
  }

  // 合併 2 題為一組雙題特訓關（讓 World 1 的 15 關完整覆蓋小考 1 全 20 題、World 2 的 15 關完整覆蓋小考 2 全 30 題！）
  function toPairPuzzle(itemA, itemB, pairTitle) {
    const srcLabel = `🔥 小考${itemA.exam} 第${itemA.no}、${itemB.no}題原題`;
    const solHtml =
      `<div><strong>(1) ${E.renderMathText(itemA.title)}</strong></div>` +
      E.formatStepsHtml(itemA.steps, itemA.answerTex) +
      `<div style="margin-top:10px;"><strong>(2) ${E.renderMathText(itemB.title)}</strong></div>` +
      E.formatStepsHtml(itemB.steps, itemB.answerTex);

    return {
      type: 'math-input',
      title: pairTitle,
      mockTitle: '綜合計算題組',
      prompt: '請依序求出下列兩題小考原題的精確答案：',
      mockPrompt: '請依序求出下列兩題的精確答案：',
      sourceType: 'quiz',
      sourceLabel: srcLabel,
      mathTex: `(1)\\; ${itemA.mathTex} \\qquad (2)\\; ${itemB.mathTex}`,
      fields: [
        {
          label: `(1) 小考${itemA.exam} #${itemA.no} 答案：`,
          mode: itemA.mode || 'num',
          value: itemA.value,
          expr: itemA.expr,
          varName: itemA.varName,
          testPoints: itemA.testPoints,
          accept: itemA.accept
        },
        {
          label: `(2) 小考${itemB.exam} #${itemB.no} 答案：`,
          mode: itemB.mode || 'num',
          value: itemB.value,
          expr: itemB.expr,
          varName: itemB.varName,
          testPoints: itemB.testPoints,
          accept: itemB.accept
        }
      ],
      hint: `(1) ${itemA.hint}\n(2) ${itemB.hint}`,
      solutionHtml: solHtml,
      explain: `已一次收服兩題小考${itemA.exam}原題（#${itemA.no} 與 #${itemB.no}）！`
    };
  }

  // World 1 (Lv 1~15): 小考 1 全 20 題排程
  const WORLD1_PLAN = [
    { tag: '考1 #7', gen: () => toSinglePuzzle(EXAM1_ITEMS[6]) },   // sin^2(3x)/x^2
    { tag: '考1 #16', gen: () => toSinglePuzzle(EXAM1_ITEMS[15]) }, // 3cos(x+pi/2)/(2x)
    { tag: '考1 #11', gen: () => toSinglePuzzle(EXAM1_ITEMS[10]) }, // (2e^x+3e^-x-5)/x
    { tag: '考1 #4', gen: () => toSinglePuzzle(EXAM1_ITEMS[3]) },   // sin(1/x)/atan(1/x)
    { tag: '考1 #2', gen: () => toSinglePuzzle(EXAM1_ITEMS[1]) },   // ln(e^x-1)/ln x
    { tag: '考1 #3,#10', gen: () => toPairPuzzle(EXAM1_ITEMS[2], EXAM1_ITEMS[9], '小考 1 原題雙連發｜$1^\\infty$ 指數型 (#3 & #10)') },
    { tag: '考1 #12,#15', gen: () => toPairPuzzle(EXAM1_ITEMS[11], EXAM1_ITEMS[14], '小考 1 原題雙連發｜$1^\\infty$ 變形 (#12 & #15)') },
    { tag: '考1 #8', gen: () => toSinglePuzzle(EXAM1_ITEMS[7]) },   // (1-4x)^csc x
    { tag: '考1 #5,#9', gen: () => toPairPuzzle(EXAM1_ITEMS[4], EXAM1_ITEMS[8], '小考 1 原題雙連發｜$0\\cdot\\infty$ 型 (#5 & #9)') },
    { tag: '考1 #17,#18', gen: () => toPairPuzzle(EXAM1_ITEMS[16], EXAM1_ITEMS[17], '小考 1 原題雙連發｜三角與指數 (#17 & #18)') },
    { tag: '考1 #6', gen: () => toSinglePuzzle(EXAM1_ITEMS[5]) },   // 1/sin x - 1/x
    { tag: '考1 #13,#19', gen: () => toPairPuzzle(EXAM1_ITEMS[12], EXAM1_ITEMS[18], '小考 1 原題雙連發｜對數 $\\infty - \\infty$ 型 (#13 & #19)') },
    { tag: '考1 #1', gen: () => toSinglePuzzle(EXAM1_ITEMS[0]) },   // (sec^2 x - 2tan x)/(1+cos4x)
    { tag: '考1 #14', gen: () => toSinglePuzzle(EXAM1_ITEMS[13]) }, // (cot x)^(1/ln x)
    { tag: '考1 #20', gen: () => toSinglePuzzle(EXAM1_ITEMS[19]) }  // sin^6(tan(x^3))/tan^3(sin^3(x^2))
  ];

  // World 2 (Lv 16~30): 小考 2 全 30 題排程（每關 1~2 題，完整覆蓋全部 30 題！）
  const WORLD2_PLAN = [
    { tag: '考2 #1,#13', gen: () => toPairPuzzle(EXAM2_ITEMS[0], EXAM2_ITEMS[12], '小考 2 原題雙連發｜FTC 與 $\\frac{1}{x}$ (#1 & #13)') },
    { tag: '考2 #4,#18', gen: () => toPairPuzzle(EXAM2_ITEMS[3], EXAM2_ITEMS[17], '小考 2 原題雙連發｜三角定積分 (#4 & #18)') },
    { tag: '考2 #22,#25', gen: () => toPairPuzzle(EXAM2_ITEMS[21], EXAM2_ITEMS[24], '小考 2 原題雙連發｜基本定積分 (#22 & #25)') },
    { tag: '考2 #24,#29', gen: () => toPairPuzzle(EXAM2_ITEMS[23], EXAM2_ITEMS[28], '小考 2 原題雙連發｜冪次與指數 (#24 & #29)') },
    { tag: '考2 #7,#17', gen: () => toPairPuzzle(EXAM2_ITEMS[6], EXAM2_ITEMS[16], '小考 2 原題雙連發｜反正弦 $\\sin^{-1}x$ (#7 & #17)') },
    { tag: '考2 #5,#21', gen: () => toPairPuzzle(EXAM2_ITEMS[4], EXAM2_ITEMS[20], '小考 2 原題雙連發｜負區間 $\\sec^{-1}x$ (#5 & #21)') },
    { tag: '考2 #14', gen: () => toSinglePuzzle(EXAM2_ITEMS[13]) }, // tan^-1
    { tag: '考2 #9 題組', gen: () => toSinglePuzzle(EXAM2_ITEMS[8]) }, // 10 分 FTC 5 小題配對
    { tag: '考2 #11', gen: () => toSinglePuzzle(EXAM2_ITEMS[10]) }, // f(t) = int_{-t^2}^0 sqrt(1+x^2) dx, f'(1)
    { tag: '考2 #6,#28', gen: () => toPairPuzzle(EXAM2_ITEMS[5], EXAM2_ITEMS[27], '小考 2 原題雙連發｜奇函數秒殺 (#6 & #28)') },
    { tag: '考2 #27,#30', gen: () => toPairPuzzle(EXAM2_ITEMS[26], EXAM2_ITEMS[29], '小考 2 原題雙連發｜奇偶函數拆解 (#27 & #30)') },
    { tag: '考2 #3,#26', gen: () => toPairPuzzle(EXAM2_ITEMS[2], EXAM2_ITEMS[25], '小考 2 原題雙連發｜半圓幾何面積 (#3 & #26)') },
    { tag: '考2 #10,#19', gen: () => toPairPuzzle(EXAM2_ITEMS[9], EXAM2_ITEMS[18], '小考 2 原題雙連發｜$\\cos x$ 面積陷阱 (#10 & #19)') },
    { tag: '考2 #2,#12', gen: () => toPairPuzzle(EXAM2_ITEMS[1], EXAM2_ITEMS[11], '小考 2 原題雙連發｜高斯 + 絕對值 (#2 & #12)') },
    { tag: '考2 #8,#20', gen: () => toPairPuzzle(EXAM2_ITEMS[7], EXAM2_ITEMS[19], '小考 2 原題雙連發｜$|x^2-1|$ 與扇形 (#8 & #20)') }
  ];

  // 注意：小考 2 #15, #16, #23（黎曼和三題）安排進 World 3 開頭 Lv 31~33，也在沙盒全 50 題與 Ch4-1 中完整收錄！
  const WORLD3_RIEM_PLAN = [
    { tag: '考2 #15', gen: () => toSinglePuzzle(EXAM2_ITEMS[14]) },
    { tag: '考2 #16', gen: () => toSinglePuzzle(EXAM2_ITEMS[15]) },
    { tag: '考2 #23', gen: () => toSinglePuzzle(EXAM2_ITEMS[22]) }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // World 3+ (Lv 34+)：從 50 題原題隨機抽題或生成教授同型改係數變形題
  function generateVariationOrRandom(lv) {
    if (lv % 3 !== 0) {
      const pick = ALL_QUIZ_ITEMS[randInt(0, ALL_QUIZ_ITEMS.length - 1)];
      return toSinglePuzzle(pick);
    }
    const kind = lv % 4;
    if (kind === 0) {
      const a = randInt(2, 6) * (Math.random() < 0.5 ? -1 : 1);
      const b = randInt(2, 5);
      const signStr = a > 0 ? `+ \\frac{${a}}{x}` : `- \\frac{${-a}}{x}`;
      const prod = a * b;
      return {
        type: 'math-input',
        title: '小考 1 同型變形｜$1^\\infty$ 指數型極限',
        mockTitle: '指數型不定式極限',
        prompt: '求下列極限值：',
        mockPrompt: '求下列極限值：',
        sourceType: 'var',
        sourceLabel: '✨ 小考1 #10/#12 變係數題',
        mathTex: `\\lim_{x \\to \\infty} \\left(1 ${signStr}\\right)^{${b}x}`,
        fields: [{ label: '請輸入極限值：', mode: 'num', value: Math.exp(prod), accept: [`e^(${prod})`, `e^${prod}`] }],
        hint: '套用 $\\lim_{x\\to\\infty}(1+\\frac{a}{x})^{bx} = e^{ab}$ 或令 $u=\\frac{1}{x}$ 取 $\\ln$ 羅必達！',
        steps: [
          `令 $u=\\frac{1}{x}\\to 0$，指數極限為 $\\lim_{u\\to 0}\\frac{${b}\\ln(1${a > 0 ? '+' + a : a}u)}{u} = ${b}\\times(${a}) = ${prod}$。`,
          `還原指數得 $e^{${prod}}$。`
        ],
        answerTex: `e^{${prod}}`,
        explain: '係數相乘即指數結果。'
      };
    }
    if (kind === 1) {
      const r = randInt(2, 5);
      const oddPow = [3, 5, 7][randInt(0, 2)];
      const ans = 0.5 * Math.PI * r * r;
      const ansTex = (r * r) % 2 === 0 ? `${(r * r) / 2}\\pi` : `\\frac{${r * r}}{2}\\pi`;
      return {
        type: 'math-input',
        title: '小考 2 同型變形｜奇函數 + 半圓面積',
        mockTitle: '對稱區間定積分',
        prompt: '求下列定積分值：',
        mockPrompt: '求下列定積分值：',
        sourceType: 'var',
        sourceLabel: '✨ 小考2 #3/#26 變半徑題',
        mathTex: `\\int_{-${r}}^{${r}} \\left(\\sin^{${oddPow}} x + \\sqrt{${r * r} - x^2}\\right)\\,dx`,
        fields: [{ label: '請輸入定積分值：', mode: 'num', value: ans, accept: [`${r * r}*pi/2`] }],
        hint: '$\\sin^{\\text{奇}} x$ 在對稱區間積分為 $0$，剩下半徑為 ' + r + ' 的半圓面積！',
        steps: [
          `$\\sin^{${oddPow}} x$ 為奇函數，在 $[-${r},${r}]$ 積分為 $0$。`,
          `$\\int_{-${r}}^{${r}}\\sqrt{${r * r}-x^2}\\,dx = \\frac{1}{2}\\pi(${r})^2 = ${ansTex}$。`
        ],
        answerTex: ansTex,
        explain: '半圓面積公式 $\\frac{1}{2}\\pi r^2$。'
      };
    }
    const k = randInt(2, 6);
    return {
      type: 'math-input',
      title: '小考 1 同型變形｜平方三角 $0/0$ 極限',
      mockTitle: '三角函數極限',
      prompt: '求下列極限值：',
      mockPrompt: '求下列極限值：',
      sourceType: 'var',
      sourceLabel: '✨ 小考1 #7 變係數題',
      mathTex: `\\lim_{x \\to 0} \\frac{\\sin^2(${k}x)}{x^2}`,
      fields: [{ label: '請輸入極限值：', mode: 'num', value: k * k, accept: [String(k * k)] }],
      hint: '改寫成 $\\left(\\lim_{x\\to 0}\\frac{\\sin(${k}x)}{x}\\right)^2$。',
      steps: [`$\\left(\\lim_{x\\to 0}\\frac{${k}\\cos(${k}x)}{1}\\right)^2 = ${k}^2 = ${k * k}$。`],
      answerTex: String(k * k),
      explain: '$\\lim_{x\\to 0}\\frac{\\sin^2(kx)}{x^2} = k^2$。'
    };
  }

  function levelTag(lv) {
    if (lv <= 15) return WORLD1_PLAN[lv - 1].tag;
    if (lv <= 30) return WORLD2_PLAN[lv - 16].tag;
    if (lv <= 33) return WORLD3_RIEM_PLAN[lv - 31].tag;
    return `全50混刷`;
  }

  function generateLevel(lv) {
    if (lv <= 15) return WORLD1_PLAN[lv - 1].gen();
    if (lv <= 30) return WORLD2_PLAN[lv - 16].gen();
    if (lv <= 33) return WORLD3_RIEM_PLAN[lv - 31].gen();
    return generateVariationOrRandom(lv);
  }

  function getMockPuzzle(spec) {
    if (spec && spec.qid) {
      const found = ALL_QUIZ_ITEMS.find(it => it.id === spec.qid);
      if (found) return toSinglePuzzle(found);
    }
    const pick = ALL_QUIZ_ITEMS[randInt(0, ALL_QUIZ_ITEMS.length - 1)];
    return toSinglePuzzle(pick);
  }

  // ==================== 自由互動沙盒：全 50 題卡片牆 + 閃電刷題機 ====================
  const STAR_KEY = 'calc_quiz_orig_bookmarks_v1';
  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(STAR_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (_) { return new Set(); }
  }
  function saveBookmarks(set) {
    try { localStorage.setItem(STAR_KEY, JSON.stringify(Array.from(set))); } catch (_) {}
  }

  function buildSandbox(container) {
    container.innerHTML = `
      <div class="sub-tabs" style="padding-top:0;border-top:none;">
        <button type="button" class="sub-tab-btn active" data-sb="cards">📋 兩次小考全 50 題原題總覽＆速刷卡片</button>
        <button type="button" class="sub-tab-btn" data-sb="drill">⚡ 小考原題閃電刷題機</button>
      </div>
      <div data-sb-body="cards"></div>
      <div data-sb-body="drill" class="hidden"></div>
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

    // --- Tab 1: 全 50 題卡片牆 ---
    const cardsHost = container.querySelector('[data-sb-body="cards"]');
    let filterMode = 'all'; // 'all' | 'exam1' | 'exam2' | 'starred'
    let showAllAns = false;
    const bookmarks = loadBookmarks();

    function renderCards() {
      const filtered = ALL_QUIZ_ITEMS.filter(it => {
        if (filterMode === 'exam1') return it.exam === 1;
        if (filterMode === 'exam2') return it.exam === 2;
        if (filterMode === 'starred') return bookmarks.has(it.id);
        return true;
      });

      cardsHost.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>兩次 ULearn 小考全 50 題原題庫（含對應習題出處與完整推導）</h3>
            <span class="pill-info">目前顯示 ${filtered.length} / 50 題・已收藏 ${bookmarks.size} 題</span>
          </div>
          <div class="controls-group">
            <button type="button" class="sub-tab-btn ${filterMode === 'all' ? 'active' : ''}" data-flt="all">全部 50 題</button>
            <button type="button" class="sub-tab-btn ${filterMode === 'exam1' ? 'active' : ''}" data-flt="exam1">🔥 小考 1：3-3 羅必達（20 題）</button>
            <button type="button" class="sub-tab-btn ${filterMode === 'exam2' ? 'active' : ''}" data-flt="exam2">🔥 小考 2：4-1~5-1 積分（30 題）</button>
            <button type="button" class="sub-tab-btn ${filterMode === 'starred' ? 'active' : ''}" data-flt="starred">⭐ 我的弱題收藏（${bookmarks.size}）</button>
            <button type="button" class="btn" data-toggle-all>${showAllAns ? '🙈 全部隱藏解答' : '👁️ 全部展開解答'}</button>
          </div>
          <div class="flash-grid" data-card-grid></div>
        </div>
      `;

      cardsHost.querySelectorAll('[data-flt]').forEach(b => {
        b.addEventListener('click', () => { filterMode = b.dataset.flt; renderCards(); });
      });
      cardsHost.querySelector('[data-toggle-all]').addEventListener('click', () => {
        showAllAns = !showAllAns;
        renderCards();
      });

      const grid = cardsHost.querySelector('[data-card-grid]');
      if (!filtered.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:24px;">目前沒有收藏的弱題，點擊卡片右上角 ☆ 即可加入重點複習清單！</div>';
        return;
      }

      filtered.forEach(it => {
        const isStar = bookmarks.has(it.id);
        const card = document.createElement('div');
        card.className = 'flash-card' + (isStar ? ' starred' : '');

        let qHtml = '';
        if (it.type === 'match') {
          qHtml = `<div style="text-align:left;font-size:13px;line-height:1.8;">${it.items.map(sub => `<div>${E.renderMathText(sub.left)} = <strong>?</strong></div>`).join('')}</div>`;
        } else {
          qHtml = E.renderTex(it.mathTex, true);
        }

        const ansHtml = it.type === 'match'
          ? `<div><strong>配對正解：</strong>(1) D、(2) B、(3) A、(4) E、(5) C</div>${E.formatStepsHtml(it.steps)}`
          : E.formatStepsHtml(it.steps, it.answerTex);

        card.innerHTML = `
          <div class="flash-card-head">
            <span class="source-pill quiz">小考${it.exam} #${it.no}・${E.escHtml(it.topic)}</span>
            <button type="button" class="btn" style="padding:3px 8px;font-size:12px;" data-star="${it.id}">${isStar ? '★ 已收藏' : '☆ 收藏'}</button>
          </div>
          <div style="font-size:12px;color:var(--text-muted);font-weight:700;">${E.escHtml(it.hwRef)}</div>
          <div class="flash-q">${qHtml}</div>
          <div class="controls-group" style="justify-content:space-between;">
            <button type="button" class="btn primary" style="padding:4px 10px;font-size:12px;" data-flip>${showAllAns ? '隱藏詳解' : '查看答案與詳解'}</button>
          </div>
          <div class="flash-ans ${showAllAns ? '' : 'hidden'}" data-ans-box>${ansHtml}</div>
        `;

        card.querySelector('[data-star]').addEventListener('click', () => {
          if (bookmarks.has(it.id)) bookmarks.delete(it.id);
          else bookmarks.add(it.id);
          saveBookmarks(bookmarks);
          renderCards();
        });
        const flipBtn = card.querySelector('[data-flip]');
        const ansBox = card.querySelector('[data-ans-box]');
        flipBtn.addEventListener('click', () => {
          const hidden = ansBox.classList.toggle('hidden');
          flipBtn.textContent = hidden ? '查看答案與詳解' : '隱藏詳解';
        });

        grid.appendChild(card);
      });
    }
    renderCards();

    // --- Tab 2: 閃電刷題機 ---
    const drillHost = container.querySelector('[data-sb-body="drill"]');
    const drillPoolBase = ALL_QUIZ_ITEMS.filter(it => it.type !== 'match');
    let drillScope = 'all';
    let drillItem = null;
    let drillTotal = 0;
    let drillRight = 0;
    let drillAnswered = false;

    function pickDrill() {
      const pool = drillPoolBase.filter(it => drillScope === 'all' || (drillScope === 'exam1' ? it.exam === 1 : it.exam === 2));
      drillItem = pool[randInt(0, pool.length - 1)];
      drillAnswered = false;
      renderDrill();
    }

    function renderDrill() {
      if (!drillItem) { pickDrill(); return; }
      const rate = drillTotal > 0 ? Math.round((drillRight / drillTotal) * 100) : 0;
      drillHost.innerHTML = `
        <div class="sandbox-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <h3>⚡ 小考原題閃電刷題機（看題直接心算／筆算輸入）</h3>
            <span class="pill-info">本輪命中：${drillRight} / ${drillTotal}（${rate}%）</span>
          </div>
          <div class="controls-group">
            <button type="button" class="sub-tab-btn ${drillScope === 'all' ? 'active' : ''}" data-ds="all">全部 49 題填空</button>
            <button type="button" class="sub-tab-btn ${drillScope === 'exam1' ? 'active' : ''}" data-ds="exam1">只刷小考 1（3-3）</button>
            <button type="button" class="sub-tab-btn ${drillScope === 'exam2' ? 'active' : ''}" data-ds="exam2">只刷小考 2（4-1~5-1）</button>
          </div>
          <div class="math-hero-box">
            <div style="margin-bottom:6px;"><span class="source-pill quiz">🔥 小考${drillItem.exam} 第${drillItem.no}題・${E.escHtml(drillItem.hwRef)}</span></div>
            <div style="font-size:14px;color:var(--text-muted);margin-bottom:6px;">${E.renderMathText(drillItem.prompt)}</div>
            ${E.renderTex(drillItem.mathTex, true)}
          </div>
          <div class="math-input-row">
            <input type="text" class="math-input" data-drill-inp autocomplete="off" spellcheck="false" placeholder="輸入答案（如 1/2、pi/3、e^(-4)、sqrt(2)-1、ln2）" />
            <button type="button" class="btn primary" data-drill-check>✓ 立即對答案</button>
            <button type="button" class="btn" data-drill-next>🎲 下一題</button>
          </div>
          <div data-drill-fb class="hidden"></div>
        </div>
      `;

      drillHost.querySelectorAll('[data-ds]').forEach(b => {
        b.addEventListener('click', () => { drillScope = b.dataset.ds; pickDrill(); });
      });
      const inp = drillHost.querySelector('[data-drill-inp]');
      const fb = drillHost.querySelector('[data-drill-fb]');

      function doCheck() {
        if (drillAnswered) { pickDrill(); return; }
        const val = inp.value.trim();
        if (!val) return;
        const r = E.checkMathAnswer(val, {
          mode: drillItem.mode || 'num',
          value: drillItem.value,
          expr: drillItem.expr,
          varName: drillItem.varName,
          testPoints: drillItem.testPoints,
          accept: drillItem.accept
        });
        drillAnswered = true;
        drillTotal++;
        if (r.ok) drillRight++;
        inp.classList.add(r.ok ? 'is-ok' : 'is-bad');
        fb.className = r.ok ? 'puzzle-solution-box' : 'puzzle-hint-box';
        fb.style.borderColor = r.ok ? '#86efac' : '#fca5a5';
        fb.style.background = r.ok ? '#f0fdf4' : '#fef2f2';
        fb.style.color = r.ok ? '#14532d' : '#7f1d1d';
        fb.innerHTML = `<strong>${r.ok ? '✓ 秒殺答對！' : '✕ 算錯了，快把這題記起來！'}</strong>` + E.formatStepsHtml(drillItem.steps, drillItem.answerTex);
        const pill = drillHost.querySelector('.pill-info');
        if (pill) pill.textContent = `本輪命中：${drillRight} / ${drillTotal}（${Math.round((drillRight / drillTotal) * 100)}%）`;
      }

      drillHost.querySelector('[data-drill-check]').addEventListener('click', doCheck);
      drillHost.querySelector('[data-drill-next]').addEventListener('click', pickDrill);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doCheck(); } });
    }
    pickDrill();
  }

  window.CalcQuizOrigData = {
    EXAM1_ITEMS,
    EXAM2_ITEMS,
    ALL_QUIZ_ITEMS,
    toSinglePuzzle
  };

  window.QuizOrigModule = E.createModule({
    id: 'qorig',
    containerId: 'subject-qorig',
    title: '🔥 教授小考原題特訓（小考 1 + 小考 2 全 50 題）',
    subtitle: '教授最愛考小考原題！World 1 攻破小考 1（3-3 全 20 題）、World 2 攻破小考 2（4-1~5-1 全 30 題），沙盒附全 50 題速刷卡片與收藏功能。',
    storageKey: 'calc_prog_qorig_v1',
    worldNames: [
      '世界 1：🔥 小考 1（3-3 羅必達法則）全 20 題制霸',
      '世界 2：🔥 小考 2（4-1～5-1 積分）全 30 題制霸',
      '世界 3：🔥 黎曼和補完＋全 50 題小考亂序特訓'
    ],
    levelTag,
    buildSandbox,
    generateLevel,
    getMockPuzzle
  });
})();
