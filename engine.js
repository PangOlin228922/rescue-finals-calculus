// =========================================================================
// 搶救期末考｜微積分 共用互動闖關、KaTeX 公式排版與數學等價判題核心引擎 (CalcEngine)
// 支援：
//   - KaTeX 數學公式排版（含離線備援）
//   - 安全遞迴下降數學運算式解析器（支援數值等價、符號函數多點驗算、不定積分 +C 檢查）
//   - 憤怒鳥風格無限關卡選關地圖（每世界 15 關、依序解鎖、1~3 星、輔助漸消 Lv 1~10+）
//   - 五大微積分互動答題元件：
//       1. math-input : 數學填空題（含快捷符號鍵盤與即時 KaTeX 預覽）
//       2. step-blank : 步驟推導填空（低關卡含候選詞庫，高關卡／模擬訓練自動隱藏）
//       3. choice     : KaTeX 觀念／陷阱單選題
//       4. match      : KaTeX 配對題（含參考公式對照卡）
//       5. table-fill : 步驟表／分段積分表填格
//   - 第七模式模擬訓練無縫掛載（盲改、無提示、無解答、隱藏題源標籤）
// =========================================================================
(function () {
  'use strict';

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLobbyUrl() {
    if (window.location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)) {
      return '../../搶救期末考大廳/index.html';
    }
    return 'https://pangolin228922.github.io/rescue-finals-hub/';
  }

  function stripInvisible(str) {
    return String(str == null ? '' : str)
      .replace(/[\u200B-\u200F\u202A-\u202E\u2060\uFEFF\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, ' ');
  }

  // 全形英數與符號（０-９、Ａ-Ｚ、ａ-ｚ、＋－＊／＾．｜（）等）自動轉半形 ASCII
  function toHalfWidth(str) {
    return stripInvisible(str).replace(/[\uFF01-\uFF5E]/g, ch =>
      String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)
    );
  }

  // ==================== KaTeX 渲染工具 ====================
  function renderTex(tex, displayMode) {
    const clean = String(tex == null ? '' : tex);
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(clean, {
          displayMode: !!displayMode,
          output: 'html',
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (_) {}
    }
    return displayMode
      ? `<div class="mono" style="margin:6px 0;font-weight:700;">${escHtml(clean)}</div>`
      : `<span class="mono" style="font-weight:700;">${escHtml(clean)}</span>`;
  }

  // 將字串中的 $$...$$（區塊）與 $...$（行內）自動渲染為 KaTeX，其餘文字安全跳脫
  function renderMathText(str) {
    const s = String(str == null ? '' : str);
    let out = '';
    let i = 0;
    while (i < s.length) {
      if (s[i] === '$' && s[i + 1] === '$') {
        const end = s.indexOf('$$', i + 2);
        if (end !== -1) {
          out += renderTex(s.slice(i + 2, end), true);
          i = end + 2;
          continue;
        }
      }
      if (s[i] === '$') {
        const end = s.indexOf('$', i + 1);
        if (end !== -1) {
          out += renderTex(s.slice(i + 1, end), false);
          i = end + 1;
          continue;
        }
      }
      let next = s.indexOf('$', i);
      if (next === -1) next = s.length;
      if (next === i) {
        out += escHtml(s[i]);
        i++;
      } else {
        out += escHtml(s.slice(i, next))
          .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
          .replace(/`([^`]+)`/g, '<code>$1</code>')
          .replace(/\n/g, '<br>');
        i = next;
      }
    }
    return out;
  }

  // 將使用者輸入的 ASCII 數學式即時轉為大致對應的 TeX 供即時預覽（不影響實際解析）
  function asciiToPreviewTex(raw) {
    let s = toHalfWidth(raw).trim();
    if (!s) return '';
    if (/^(不存在|dne|does not exist)$/i.test(s)) return '\\text{不存在 (DNE)}';
    s = s.replace(/−|–/g, '-')
      .replace(/×|·/g, '\\cdot ')
      .replace(/π/g, '\\pi ')
      .replace(/\bpi\b/gi, '\\pi ')
      .replace(/∞/g, '\\infty ')
      .replace(/\binf(?:inity)?\b/gi, '\\infty ')
      .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
      .replace(/√([0-9a-zA-Z]+)/g, '\\sqrt{$1}')
      .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
      .replace(/\bln\s*\(/gi, '\\ln(')
      .replace(/\bln\s*([0-9a-zA-Z|]+)/gi, '\\ln $1')
      .replace(/\b(sin|cos|tan|sec|csc|cot)\b/gi, '\\$1')
      .replace(/\^\(([^)]+)\)/g, '^{$1}')
      .replace(/\^(-?[0-9a-zA-Z]+)/g, '^{$1}');
    // 將常見簡單分式轉為 \frac{...}{...}（不影響已含 \frac 或複雜多層括號）
    if (/^-\s*[0-9a-zA-Z\\]+\s*\/\s*[0-9a-zA-Z\\]+$/.test(s)) {
      const m = s.match(/^-\s*([0-9a-zA-Z\\]+)\s*\/\s*([0-9a-zA-Z\\]+)$/);
      return `-\\frac{${m[1]}}{${m[2]}}`;
    }
    if (/^\(([^()]+)\)\s*\/\s*\(([^()]+)\)$/.test(s)) {
      const m = s.match(/^\(([^()]+)\)\s*\/\s*\(([^()]+)\)$/);
      return `\\frac{${m[1]}}{${m[2]}}`;
    }
    if (/^\(([^()]+)\)\s*([a-zA-Z]?)\s*\/\s*([0-9a-zA-Z]+)$/.test(s)) {
      const m = s.match(/^\(([^()]+)\)\s*([a-zA-Z]?)\s*\/\s*([0-9a-zA-Z]+)$/);
      return `\\frac{(${m[1]})${m[2]}}{${m[3]}}`;
    }
    if (/^[0-9a-zA-Z\\]+\s*\/\s*[0-9a-zA-Z\\]+$/.test(s)) {
      const m = s.match(/^([0-9a-zA-Z\\]+)\s*\/\s*([0-9a-zA-Z\\]+)$/);
      return `\\frac{${m[1]}}{${m[2]}}`;
    }
    return s;
  }

  // ==================== 安全數學表達式解析器（遞迴下降） ====================
  function preprocessMathStr(raw) {
    let s = toHalfWidth(raw).trim();
    // 統一符號與全形
    s = s.replace(/[（【［]/g, '(').replace(/[）】］]/g, ')')
      .replace(/[−–—﹣]/g, '-')
      .replace(/[＋]/g, '+')
      .replace(/[×·＊]/g, '*')
      .replace(/[÷／]/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√\s*\(/g, 'sqrt(')
      .replace(/√\s*([0-9]+(?:\.[0-9]+)?|[a-zA-Z])/g, 'sqrt($1)')
      .replace(/\|([^|]+)\|/g, 'abs($1)');

    // 支援反三角與次方簡寫（允許前面緊接數字如 2sin^2(3x)、3sec^2(x)）
    s = s.replace(/(^|[^a-zA-Z])(sin|cos|tan|sec|csc|cot)\s*\^\s*\(?-1\)?\s*\(/gi, (_, p, fn) => p + 'a' + fn.toLowerCase() + '(');
    s = s.replace(/(^|[^a-zA-Z])arc(sin|cos|tan|sec|csc|cot)(?![a-zA-Z])/gi, (_, p, fn) => p + 'a' + fn.toLowerCase());
    s = s.replace(/(^|[^a-zA-Z])(sin|cos|tan|sec|csc|cot)\s*\^\s*([0-9]+)\s*\(([^()]+)\)/gi, '$1($2($4))^$3');
    s = s.replace(/(^|[^a-zA-Z])(sin|cos|tan|sec|csc|cot)\s*\^\s*([0-9]+)\s*([a-zA-Z])/gi, '$1($2($4))^$3');

    // ln abs(...) / 3lnabs(...) -> ln(abs(...))
    s = s.replace(/(^|[^a-zA-Z])ln\s*abs\(([^()]+)\)/gi, '$1ln(abs($2))');
    // 未帶括號的常見函數簡寫：ln2, 3ln x, 2cos 2x, 4sin x
    s = s.replace(/(^|[^a-zA-Z])(ln|log|sqrt|sin|cos|tan|sec|csc|cot|asin|acos|atan|asec)\s*(?!\()([0-9]+(?:\.[0-9]+)?\s*[a-zA-Z]|[0-9]+(?:\.[0-9]+)?|[a-zA-Z])(?![a-zA-Z])/gi, '$1$2($3)');

    return s;
  }

  const FUNC_SET = new Set([
    'sin', 'cos', 'tan', 'sec', 'csc', 'cot',
    'asin', 'acos', 'atan', 'asec',
    'ln', 'log', 'sqrt', 'abs', 'exp'
  ]);

  function tokenizeMath(src) {
    const tokens = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        let j = i;
        while (j < src.length && /[0-9.]/.test(src[j])) j++;
        const num = parseFloat(src.slice(i, j));
        if (!Number.isFinite(num)) return null;
        tokens.push({ type: 'num', val: num });
        i = j;
        continue;
      }
      if (/[a-zA-Z]/.test(ch)) {
        let j = i;
        while (j < src.length && /[a-zA-Z]/.test(src[j])) j++;
        const word = src.slice(i, j).toLowerCase();
        if (FUNC_SET.has(word)) {
          tokens.push({ type: 'fn', val: word });
        } else if (word === 'pi') {
          tokens.push({ type: 'const', val: 'pi' });
        } else if (word === 'e') {
          tokens.push({ type: 'const', val: 'e' });
        } else if (word.length === 1) {
          tokens.push({ type: 'var', val: word });
        } else {
          // 拆解連寫字母，例如 "xe" -> x * e, "ln" 已處理, "pi" 若夾在中間如 "xpi"
          let k = 0;
          while (k < word.length) {
            const rem = word.slice(k);
            let matched = false;
            for (const fn of ['asin', 'acos', 'atan', 'asec', 'sqrt', 'abs', 'exp', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'log', 'ln']) {
              if (rem.startsWith(fn)) {
                tokens.push({ type: 'fn', val: fn });
                k += fn.length;
                matched = true;
                break;
              }
            }
            if (matched) continue;
            if (rem.startsWith('pi')) {
              tokens.push({ type: 'const', val: 'pi' });
              k += 2;
            } else if (rem[0] === 'e') {
              tokens.push({ type: 'const', val: 'e' });
              k += 1;
            } else {
              tokens.push({ type: 'var', val: rem[0] });
              k += 1;
            }
          }
        }
        i = j;
        continue;
      }
      if ('+-*/^()'.includes(ch)) {
        tokens.push({ type: 'op', val: ch });
        i++;
        continue;
      }
      return null;
    }

    // 插入隱式乘號：例如 2 pi, 3 x, x (x+1), ) (, 2 sqrt(2), x sin(x)
    const out = [];
    for (let k = 0; k < tokens.length; k++) {
      const prev = out[out.length - 1];
      const cur = tokens[k];
      if (prev) {
        const prevEndsAtom = prev.type === 'num' || prev.type === 'const' || prev.type === 'var' || (prev.type === 'op' && prev.val === ')');
        const curStartsAtom = cur.type === 'num' || cur.type === 'const' || cur.type === 'var' || cur.type === 'fn' || (cur.type === 'op' && cur.val === '(');
        if (prevEndsAtom && curStartsAtom) {
          out.push({ type: 'op', val: '*' });
        }
      }
      out.push(cur);
    }
    return out;
  }

  function evalMathExpr(rawStr, vars) {
    if (rawStr == null) return NaN;
    const pre = preprocessMathStr(rawStr);
    if (!pre) return NaN;
    const tokens = tokenizeMath(pre);
    if (!tokens || !tokens.length) return NaN;

    const env = Object.assign({ pi: Math.PI, e: Math.E }, vars || {});
    let pos = 0;

    function peek() { return tokens[pos]; }
    function consume() { return tokens[pos++]; }

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
        const op = consume().val;
        const right = parseUnary();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePower();
    }

    function parsePower() {
      let base = parsePrimary();
      if (peek() && peek().type === 'op' && peek().val === '^') {
        consume();
        const exp = parseUnary(); // 支援 e^-4、2^-3
        // 處理負底數有理次方僅在偶分母無實根，但一般正底數直接 Math.pow
        if (base < 0 && !Number.isInteger(exp)) {
          // 例如 (-1)^(1/3)
          const inv = 1 / exp;
          if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) {
            return -Math.pow(-base, exp);
          }
          return NaN;
        }
        base = Math.pow(base, exp);
      }
      return base;
    }

    function applyFn(name, arg) {
      switch (name) {
        case 'sin': return Math.sin(arg);
        case 'cos': return Math.cos(arg);
        case 'tan': return Math.tan(arg);
        case 'sec': return 1 / Math.cos(arg);
        case 'csc': return 1 / Math.sin(arg);
        case 'cot': return 1 / Math.tan(arg);
        case 'asin': return Math.asin(arg);
        case 'acos': return Math.acos(arg);
        case 'atan': return Math.atan(arg);
        case 'asec': return Math.acos(1 / arg);
        case 'ln': return Math.log(arg);
        case 'log': return Math.log10 ? Math.log10(arg) : Math.log(arg) / Math.LN10;
        case 'sqrt': return Math.sqrt(arg);
        case 'abs': return Math.abs(arg);
        case 'exp': return Math.exp(arg);
        default: return NaN;
      }
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) return NaN;
      if (tok.type === 'num') { consume(); return tok.val; }
      if (tok.type === 'const') { consume(); return tok.val === 'pi' ? Math.PI : Math.E; }
      if (tok.type === 'var') {
        consume();
        return Object.prototype.hasOwnProperty.call(env, tok.val) ? env[tok.val] : NaN;
      }
      if (tok.type === 'fn') {
        const fnName = consume().val;
        if (peek() && peek().type === 'op' && peek().val === '(') {
          consume();
          const arg = parseExpr();
          if (!peek() || peek().type !== 'op' || peek().val !== ')') return NaN;
          consume();
          return applyFn(fnName, arg);
        }
        const arg = parseUnary();
        return applyFn(fnName, arg);
      }
      if (tok.type === 'op' && tok.val === '(') {
        consume();
        const val = parseExpr();
        if (!peek() || peek().type !== 'op' || peek().val !== ')') return NaN;
        consume();
        return val;
      }
      return NaN;
    }

    const result = parseExpr();
    if (pos !== tokens.length) return NaN;
    return Number.isFinite(result) ? result : NaN;
  }

  function normalizeSimple(str) {
    return toHalfWidth(str).trim().toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/π/g, 'pi')
      .replace(/\s+/g, '');
  }

  function nearlyEqual(a, b, tol) {
    const eps = tol || 1e-4;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));
  }

  // 核心判題介面：回傳 { ok: boolean, missingC?: boolean }
  function checkMathAnswer(userVal, spec) {
    const raw = stripInvisible(userVal).trim();
    if (!raw) return { ok: false };

    const mode = spec.mode || 'num';
    const acceptList = Array.isArray(spec.accept) ? spec.accept : (spec.accept != null ? [spec.accept] : []);
    const uSimple = normalizeSimple(raw);

    // 1. 直接比對白名單字串（例如 "不存在", "DNE", "0/0", "e^2/3" 等）
    if (acceptList.some(a => {
      if (a instanceof RegExp) return a.test(raw) || a.test(uSimple);
      return normalizeSimple(a) === uSimple;
    })) {
      return { ok: true };
    }

    // 2. 純文字模式（例如不定型分類 "0/0", "1^∞", "不存在"）
    if (mode === 'text') {
      return { ok: false };
    }

    // 3. 數值等價模式（極限、定積分等數值答案）
    if (mode === 'num') {
      const uNum = evalMathExpr(raw);
      if (!Number.isFinite(uNum)) return { ok: false };
      if (typeof spec.value === 'number' && nearlyEqual(uNum, spec.value)) {
        return { ok: true };
      }
      for (const acc of acceptList) {
        if (typeof acc === 'number' && nearlyEqual(uNum, acc)) return { ok: true };
        if (typeof acc === 'string') {
          const eNum = evalMathExpr(acc);
          if (Number.isFinite(eNum) && nearlyEqual(uNum, eNum)) return { ok: true };
        }
      }
      return { ok: false };
    }

    // 4. 符號函數等價模式（例如 FTC 導函數、f(x) = 1/(1+x)）
    if (mode === 'expr') {
      const varName = spec.varName || 'x';
      const pts = spec.testPoints || [0.23, 0.41, 0.67, 0.83, 1.35];
      const refExpr = spec.expr || (typeof acceptList[0] === 'string' ? acceptList[0] : '');
      if (!refExpr) return { ok: false };
      let validCount = 0;
      for (const pt of pts) {
        const env = {};
        env[varName] = pt;
        const eVal = evalMathExpr(refExpr, env);
        if (!Number.isFinite(eVal)) continue;
        const uVal = evalMathExpr(raw, env);
        if (!Number.isFinite(uVal) || !nearlyEqual(uVal, eVal, 1e-3)) return { ok: false };
        validCount++;
      }
      return { ok: validCount >= 3 };
    }

    // 5. 不定積分模式（檢查反導函數差值為常數 + 必須加上 + C）
    if (mode === 'indef') {
      const varName = spec.varName || 'x';
      const pts = spec.testPoints || [1.15, 1.48, 1.85, 2.27, 2.63];
      const refExpr = spec.expr || (typeof acceptList[0] === 'string' ? acceptList[0] : '');
      if (!refExpr) return { ok: false };

      // 偵測是否含積分常數 + c / + C：先去除所有含 c 的函數名（cos, csc, cot, sec, arc...）再檢查獨立常數 c
      const withoutTrigC = raw.replace(/(^|[^a-zA-Z])(?:arc)?(?:cos|csc|cot|sec)(?![a-zA-Z])/gi, '$1');
      const hasC = /(?:^|[+\-\s])c(?=$|[+\-\s])/i.test(withoutTrigC);

      // 測試時將變數 c 帶入一個固定常數 0（若有 +c 就自然能算）
      const diffs = [];
      for (const pt of pts) {
        const env = { c: 0 };
        env[varName] = pt;
        const eVal = evalMathExpr(refExpr, env);
        if (!Number.isFinite(eVal)) continue;
        const uVal = evalMathExpr(raw, env);
        if (!Number.isFinite(uVal)) return { ok: false };
        diffs.push(uVal - eVal);
      }
      if (diffs.length < 3) return { ok: false };
      const baseDiff = diffs[0];
      const isConstantDiff = diffs.every(d => nearlyEqual(d, baseDiff, 1e-3));
      if (!isConstantDiff) return { ok: false };
      if (!hasC) return { ok: false, missingC: true };
      return { ok: true };
    }

    return { ok: false };
  }

  // ==================== 輔助漸消規則（與計概／程式設計一致） ====================
  function getAssistProfile(level) {
    if (level <= 2) {
      return {
        tierLabel: '新手暖身', tierClass: '',
        assistText: '完整引導', dots: 4, low: false,
        showTokens: true, allowHint: true, allowSolution: true
      };
    }
    if (level <= 4) {
      return {
        tierLabel: '基礎進階', tierClass: '',
        assistText: '有限提示', dots: 3, low: false,
        showTokens: true, allowHint: true, allowSolution: true
      };
    }
    if (level <= 6) {
      return {
        tierLabel: '實戰強化', tierClass: 'tier-hard',
        assistText: '模糊提示', dots: 2, low: true,
        showTokens: false, allowHint: true, allowSolution: true
      };
    }
    if (level <= 9) {
      return {
        tierLabel: '高壓考驗', tierClass: 'tier-hard',
        assistText: '嚴格考驗', dots: 1, low: true,
        showTokens: false, allowHint: false, allowSolution: true
      };
    }
    return {
      tierLabel: '期末無提示大師', tierClass: 'tier-extreme',
      assistText: '無提示大師', dots: 0, low: true,
      showTokens: false, allowHint: false, allowSolution: false
    };
  }

  function renderAssistMeter(profile) {
    let dots = '';
    for (let i = 0; i < 4; i++) {
      const cls = i < profile.dots ? (profile.low ? 'assist-dot on low' : 'assist-dot on') : 'assist-dot';
      dots += `<span class="${cls}"></span>`;
    }
    return `<span>輔助：${escHtml(profile.assistText)}</span><span class="assist-dots">${dots}</span>`;
  }

  function renderStarsText(stars) {
    const n = Math.max(0, Math.min(3, Number(stars) || 0));
    return '★'.repeat(n) + '☆'.repeat(3 - n);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatStepsHtml(steps, finalAnswerTex) {
    if (!Array.isArray(steps) || !steps.length) return '';
    const rows = steps.map((st, idx) =>
      `<div class="deriv-step"><strong style="color:#15803d;">Step ${idx + 1}：</strong>${renderMathText(st)}</div>`
    ).join('');
    const ansLine = finalAnswerTex
      ? `<div style="margin-top:8px;font-size:14.5px;"><strong>最終答案：</strong>${renderTex(finalAnswerTex, false)}</div>`
      : '';
    return `<div class="deriv-steps">${rows}</div>${ansLine}`;
  }

  // 插入符號到目前聚焦的輸入框
  function insertAtCursor(inp, text, cursorBack) {
    if (!inp) return;
    const start = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    const nextVal = inp.value.slice(0, start) + text + inp.value.slice(end);
    inp.value = nextVal;
    const pos = start + text.length - (cursorBack || 0);
    inp.focus();
    try { inp.setSelectionRange(pos, pos); } catch (_) {}
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const SYMBOL_KEYS = [
    { label: 'π', insert: 'pi', back: 0 },
    { label: '√()', insert: 'sqrt()', back: 1 },
    { label: 'e^()', insert: 'e^()', back: 1 },
    { label: 'ln()', insert: 'ln()', back: 1 },
    { label: 'ln|x|', insert: 'ln|x|', back: 0 },
    { label: '^()', insert: '^()', back: 1 },
    { label: '/', insert: '/', back: 0 },
    { label: '+ C', insert: ' + C', back: 0 },
    { label: '不存在', insert: '不存在', back: 0 }
  ];

  // ==================== 建立模組主體 ====================
  function createModule(cfg) {
    const LEVELS_PER_WORLD = 15;
    let state = { unlocked: 1, stars: {}, streak: 0 };
    let view = 'challenge'; // 'challenge' | 'free'
    let subView = 'map';    // 'map' | 'play'
    let worldPage = 0;
    let activeLevel = 1;
    let currentPuzzle = null;
    let attempts = 0;
    let usedHint = false;
    let usedSolution = false;
    let passedCurrent = false;
    let mockMode = false;
    let mockCallback = null;
    let lastFocusedInput = null;

    const root = () => document.getElementById(cfg.containerId);

    function loadProgress() {
      try {
        const raw = localStorage.getItem(cfg.storageKey);
        if (raw) {
          const p = JSON.parse(raw);
          state.unlocked = Math.max(1, Number(p.unlocked) || 1);
          state.stars = (p.stars && typeof p.stars === 'object') ? p.stars : {};
          state.streak = Math.max(0, Number(p.streak) || 0);
        }
      } catch (_) {}
    }

    function saveProgress() {
      try { localStorage.setItem(cfg.storageKey, JSON.stringify(state)); } catch (_) {}
      if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
        window.CloudAuth.scheduleSync();
      }
    }

    function reloadFromStorage() {
      state = { unlocked: 1, stars: {}, streak: 0 };
      loadProgress();
      worldPage = Math.floor((state.unlocked - 1) / LEVELS_PER_WORLD);
      renderMap();
      const c = root();
      if (c && subView === 'play' && !mockMode) {
        const sEl = c.querySelector('[data-role="streak"]');
        const uEl = c.querySelector('[data-role="unlocked"]');
        const bEl = c.querySelector('[data-role="best-stars"]');
        if (sEl) sEl.textContent = String(state.streak);
        if (uEl) uEl.textContent = String(state.unlocked);
        if (bEl) bEl.textContent = renderStarsText(state.stars[activeLevel] || 0);
      }
    }

    function getTotalStars() {
      return Object.values(state.stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
    }

    function getWorldName(pageIdx) {
      if (Array.isArray(cfg.worldNames) && cfg.worldNames[pageIdx]) {
        return cfg.worldNames[pageIdx];
      }
      return `世界 ${pageIdx + 1}：無限變形大師試煉`;
    }

    function renderShell() {
      const container = root();
      if (!container) return;
      container.innerHTML = `
        <div class="card header-card">
          <div class="header-top">
            <div class="title-group">
              <h1>${renderMathText(cfg.title)}</h1>
              <p>${renderMathText(cfg.subtitle)}</p>
            </div>
            <div class="mode-switcher" role="tablist">
              <button type="button" class="mode-btn challenge-active" data-role="tab-challenge">闖關模式（無限關 ∞）</button>
              <button type="button" class="mode-btn" data-role="tab-free">自由互動沙盒</button>
            </div>
          </div>
        </div>

        <!-- 選關地圖 -->
        <div class="card map-card" data-role="map-panel">
          <div class="map-header">
            <div class="map-world-title">
              <h2 data-role="world-heading"></h2>
              <p>由第 1 關依序過關解鎖，已解鎖關卡可隨時重玩衝 3 星，不可跳關！</p>
            </div>
            <div class="map-summary-bar">
              <span class="star-counter-pill">★ <span data-role="total-stars">0</span></span>
              <button type="button" class="btn primary" data-role="btn-continue">▶ 挑戰第 1 關</button>
              <button type="button" class="btn danger" data-role="btn-reset">重置進度</button>
              <a class="btn lobby-back-btn" href="${getLobbyUrl()}">← 返回大廳</a>
            </div>
          </div>
          <div class="map-toast" data-role="map-toast"></div>
          <div class="map-grid" data-role="map-grid"></div>
          <div class="map-footer">
            <div class="world-pager">
              <button type="button" class="btn" data-role="btn-prev-world">‹ 上一世界</button>
              <span class="world-page-label" data-role="world-page-label"></span>
              <button type="button" class="btn" data-role="btn-next-world">下一世界 ›</button>
            </div>
            <div class="hint-roadmap">
              <span>輔助漸消規則：</span>
              <span class="roadmap-pill">Lv 1–2 完整引導</span>
              <span class="roadmap-pill">Lv 3–4 有限提示</span>
              <span class="roadmap-pill">Lv 5–6 模糊提示</span>
              <span class="roadmap-pill">Lv 7–9 嚴格考驗</span>
              <span class="roadmap-pill">Lv 10+ 無提示大師</span>
            </div>
          </div>
        </div>

        <!-- 闖關遊玩面板 -->
        <div class="card challenge-card hidden" data-role="play-panel">
          <div class="challenge-top">
            <div class="level-badges">
              <button type="button" class="btn" data-role="btn-back-map">☰ 選關地圖</button>
              <span class="level-pill" data-role="level-badge">第 1 關</span>
              <span class="tier-pill" data-role="tier-badge">新手暖身</span>
              <span class="assist-meter" data-role="assist-meter"></span>
            </div>
            <div class="challenge-metrics">
              <span>連勝：<strong data-role="streak">0</strong></span>
              <span>已解鎖：<strong data-role="unlocked">1</strong> 關</span>
              <span>本關最佳：<strong data-role="best-stars">☆☆☆</strong></span>
            </div>
          </div>

          <div class="puzzle-head">
            <div class="puzzle-title-row">
              <h2 class="puzzle-title" data-role="puzzle-title"></h2>
              <span data-role="source-badge"></span>
            </div>
            <p class="puzzle-prompt" data-role="puzzle-prompt"></p>
          </div>

          <div class="puzzle-hint-box hidden" data-role="hint-box"></div>
          <div class="puzzle-solution-box hidden" data-role="solution-box"></div>

          <div class="feedback-banner" data-role="feedback-banner">
            <div data-role="feedback-text"></div>
            <div data-role="feedback-actions" class="controls-group"></div>
          </div>
        </div>

        <!-- 闖關答題工作區 -->
        <div class="card work-card hidden" data-role="work-card">
          <div class="toolbar-row">
            <div style="font-size:13px;font-weight:800;color:var(--text-muted);" data-role="work-caption">請完成下方題目並送出檢查</div>
            <div class="controls-group">
              <button type="button" class="btn primary" data-role="btn-check">✓ 送出答案檢查</button>
              <button type="button" class="btn btn-mod-hint" data-role="btn-hint">💡 提示</button>
              <button type="button" class="btn btn-mod-solution" data-role="btn-solution">檢視解答</button>
              <button type="button" class="btn btn-mod-reroll" data-role="btn-reroll">🎲 換一題</button>
              <button type="button" class="btn danger" data-role="btn-clear-ans">清空重填</button>
              <button type="button" class="btn success btn-mod-next hidden" data-role="btn-next-lv">下一關 →</button>
            </div>
          </div>
          <div data-role="puzzle-body" style="display:flex;flex-direction:column;gap:14px;"></div>
        </div>

        <!-- 自由互動沙盒面板 -->
        <div class="card work-card hidden" data-role="sandbox-panel"></div>
      `;

      const q = sel => container.querySelector(sel);

      q('[data-role="tab-challenge"]').addEventListener('click', () => { view = 'challenge'; syncVisibility(); });
      q('[data-role="tab-free"]').addEventListener('click', () => { view = 'free'; syncVisibility(); });
      q('[data-role="btn-continue"]').addEventListener('click', () => startLevel(state.unlocked));
      q('[data-role="btn-reset"]').addEventListener('click', () => {
        if (!confirm(`確定要重置「${cfg.title}」的闖關進度與星星嗎？`)) return;
        state = { unlocked: 1, stars: {}, streak: 0 };
        worldPage = 0;
        saveProgress();
        renderMap();
      });
      q('[data-role="btn-prev-world"]').addEventListener('click', () => { if (worldPage > 0) { worldPage--; renderMap(); } });
      q('[data-role="btn-next-world"]').addEventListener('click', () => { worldPage++; renderMap(); });
      q('[data-role="btn-back-map"]').addEventListener('click', () => { subView = 'map'; renderMap(); syncVisibility(); });

      q('[data-role="btn-check"]').addEventListener('click', handleCheck);
      q('[data-role="btn-hint"]').addEventListener('click', handleHint);
      q('[data-role="btn-solution"]').addEventListener('click', handleSolution);
      q('[data-role="btn-reroll"]').addEventListener('click', () => startLevel(activeLevel));
      q('[data-role="btn-clear-ans"]').addEventListener('click', () => renderPuzzleBody());
      q('[data-role="btn-next-lv"]').addEventListener('click', () => startLevel(activeLevel + 1));

      const sbPanel = q('[data-role="sandbox-panel"]');
      if (typeof cfg.buildSandbox === 'function') {
        cfg.buildSandbox(sbPanel);
      }
      if (sbPanel) {
        sbPanel.insertAdjacentHTML('afterbegin', `
          <div class="sandbox-lobby-bar" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid #eceff4;">
            <span style="font-size:12.5px;font-weight:800;color:var(--text-muted);">自由互動沙盒</span>
            <a class="btn lobby-back-btn" href="${getLobbyUrl()}">← 返回大廳</a>
          </div>
        `);
      }
    }

    function syncVisibility() {
      const c = root();
      if (!c) return;
      const q = sel => c.querySelector(sel);
      const tabCh = q('[data-role="tab-challenge"]');
      const tabFr = q('[data-role="tab-free"]');
      if (tabCh) tabCh.className = view === 'challenge' ? 'mode-btn challenge-active' : 'mode-btn';
      if (tabFr) tabFr.className = view === 'free' ? 'mode-btn active' : 'mode-btn';

      const showMap = view === 'challenge' && subView === 'map' && !mockMode;
      const showPlay = (view === 'challenge' && subView === 'play') || mockMode;
      const showFree = view === 'free' && !mockMode;

      q('[data-role="map-panel"]').classList.toggle('hidden', !showMap);
      q('[data-role="play-panel"]').classList.toggle('hidden', !showPlay);
      q('[data-role="work-card"]').classList.toggle('hidden', !showPlay);
      q('[data-role="sandbox-panel"]').classList.toggle('hidden', !showFree);
    }

    function showMapToast(msg) {
      const el = root()?.querySelector('[data-role="map-toast"]');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('visible');
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove('visible'), 2400);
    }

    function renderMap() {
      const c = root();
      if (!c) return;
      const q = sel => c.querySelector(sel);
      const startLv = worldPage * LEVELS_PER_WORLD + 1;
      const endLv = startLv + LEVELS_PER_WORLD - 1;

      q('[data-role="world-heading"]').textContent = getWorldName(worldPage);
      q('[data-role="total-stars"]').textContent = String(getTotalStars());
      q('[data-role="btn-continue"]').textContent = `▶ 挑戰第 ${state.unlocked} 關`;
      q('[data-role="world-page-label"]').textContent = `世界 ${worldPage + 1}（第 ${startLv}–${endLv} 關）`;
      q('[data-role="btn-prev-world"]').disabled = worldPage === 0;

      const grid = q('[data-role="map-grid"]');
      grid.innerHTML = '';

      for (let lv = startLv; lv <= endLv; lv++) {
        const isCurrent = lv === state.unlocked;
        const isLocked = lv > state.unlocked;
        const stars = Number(state.stars[lv]) || 0;
        const tag = typeof cfg.levelTag === 'function' ? cfg.levelTag(lv) : `Lv ${lv}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'level-tile ' + (isLocked ? 'locked' : (isCurrent ? 'current' : 'cleared'));
        btn.innerHTML = `
          <span class="tile-tag">${escHtml(tag)}</span>
          ${isLocked ? '<span class="tile-lock">🔒</span>' : `<span class="tile-number">${lv}</span>`}
          <span class="tile-stars">${[1, 2, 3].map(s => `<span class="${s <= stars ? 'star-on' : 'star-off'}">★</span>`).join('')}</span>
        `;

        btn.addEventListener('click', () => {
          if (isLocked) {
            btn.classList.remove('shake');
            void btn.offsetWidth;
            btn.classList.add('shake');
            showMapToast(`第 ${lv} 關尚未解鎖！請先通過第 ${state.unlocked} 關。`);
            return;
          }
          startLevel(lv);
        });
        grid.appendChild(btn);
      }
    }

    function setFeedback(type, msgHtml, showNextBtn) {
      const c = root();
      if (!c) return;
      const fb = c.querySelector('[data-role="feedback-banner"]');
      const txt = c.querySelector('[data-role="feedback-text"]');
      const actions = c.querySelector('[data-role="feedback-actions"]');
      const nextBtn = c.querySelector('[data-role="btn-next-lv"]');
      if (!msgHtml) {
        fb.className = 'feedback-banner';
        txt.innerHTML = '';
        actions.innerHTML = '';
        if (nextBtn) nextBtn.classList.add('hidden');
        return;
      }
      fb.className = `feedback-banner visible ${type}`;
      txt.innerHTML = msgHtml;
      actions.innerHTML = '';
      if (nextBtn) nextBtn.classList.toggle('hidden', !showNextBtn || mockMode);
    }

    function buildSymbolPad(body) {
      const pad = document.createElement('div');
      pad.className = 'symbol-pad';
      pad.innerHTML = `<span class="symbol-pad-label">符號快鍵：</span>`;
      SYMBOL_KEYS.forEach(k => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sym-btn';
        b.textContent = k.label;
        b.addEventListener('mousedown', e => e.preventDefault());
        b.addEventListener('click', () => {
          const inputs = Array.from(body.querySelectorAll('input[type="text"]'));
          const target = (lastFocusedInput && body.contains(lastFocusedInput))
            ? lastFocusedInput
            : (inputs.find(inp => !inp.value.trim()) || inputs[0]);
          insertAtCursor(target, k.insert, k.back);
        });
        pad.appendChild(b);
      });
      return pad;
    }

    function renderPuzzleBody() {
      const c = root();
      if (!c || !currentPuzzle) return;
      const body = c.querySelector('[data-role="puzzle-body"]');
      const caption = c.querySelector('[data-role="work-caption"]');
      body.innerHTML = '';
      lastFocusedInput = null;

      const p = currentPuzzle;
      const profile = getAssistProfile(activeLevel);
      const showTokens = !mockMode && profile.showTokens && Array.isArray(p.tokens) && p.tokens.length > 0;

      // 主數學公式區
      if (p.mathTex) {
        const hero = document.createElement('div');
        hero.className = 'math-hero-box';
        hero.innerHTML = renderTex(p.mathTex, true);
        body.appendChild(hero);
      }

      // 選用視覺化前置區塊（SVG 幾何圖解 / 黎曼和圖表等）
      if (p.visualHtml) {
        const vis = document.createElement('div');
        vis.className = 'visual-stage';
        vis.innerHTML = p.visualHtml;
        body.appendChild(vis);
      }

      if (p.type === 'math-input') {
        caption.textContent = mockMode
          ? '輸入精確數學答案後送出（支援 1/2、0.5、pi、sqrt(2)、e^(-4)、ln2 等標準寫法）'
          : '請計算並填入答案（支援分數、小數、pi、sqrt()、e^()、ln() 等數學等價寫法）';

        body.appendChild(buildSymbolPad(body));

        const group = document.createElement('div');
        group.className = 'math-input-group';
        p.fields.forEach((f, idx) => {
          const card = document.createElement('div');
          card.className = 'math-field-card';
          const lbl = document.createElement('label');
          lbl.className = 'math-field-label';
          lbl.innerHTML = renderMathText(f.label || '請輸入答案：');
          card.appendChild(lbl);

          const row = document.createElement('div');
          row.className = 'math-input-row';

          const inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'math-input';
          inp.dataset.fieldIdx = String(idx);
          inp.autocomplete = 'off';
          inp.spellcheck = false;
          inp.placeholder = mockMode
            ? (f.mode === 'indef' ? '例如：1/3*x^3 + C' : '例如：1/2、pi/3、e^(-4)')
            : (f.placeholder || (f.mode === 'indef' ? '輸入反導函數（記得加 + C）' : '輸入答案，如 1/2、pi/3、sqrt(2)-1'));

          const prev = document.createElement('div');
          prev.className = 'math-live-preview';
          prev.innerHTML = '<span class="preview-tag">預覽</span><span data-pv>—</span>';

          inp.addEventListener('focus', () => { lastFocusedInput = inp; });
          inp.addEventListener('paste', e => {
            const pasted = (e.clipboardData || window.clipboardData)?.getData('text');
            if (pasted != null) {
              const cleaned = toHalfWidth(pasted).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
              if (cleaned !== pasted) {
                e.preventDefault();
                insertAtCursor(inp, cleaned, 0);
              }
            }
          });
          inp.addEventListener('input', () => {
            inp.classList.remove('is-ok', 'is-bad');
            const pvSpan = prev.querySelector('[data-pv]');
            const val = inp.value.trim();
            pvSpan.innerHTML = val ? renderTex(asciiToPreviewTex(val), false) : '—';
          });
          inp.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); handleCheck(); }
          });

          row.appendChild(inp);
          row.appendChild(prev);
          card.appendChild(row);
          group.appendChild(card);
        });
        body.appendChild(group);
      } else if (p.type === 'step-blank') {
        caption.textContent = mockMode
          ? '完成推導步驟中的所有空欄後送出檢查'
          : '完成下方微積分推導的關鍵步驟空欄（支援等價數學表達式）';

        if (showTokens) {
          const bank = document.createElement('div');
          bank.className = 'token-bank';
          bank.innerHTML = `<span class="token-bank-label">參考詞庫（點擊填入目前游標格）：</span>`;
          shuffleArray(p.tokens).forEach(tok => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'token-chip';
            if (typeof tok === 'object') {
              chip.innerHTML = renderMathText(tok.label);
            } else {
              const previewTex = asciiToPreviewTex(tok);
              chip.innerHTML = previewTex ? renderTex(previewTex, false) : escHtml(tok);
            }
            const insertVal = typeof tok === 'object' ? tok.value : tok;
            chip.addEventListener('click', () => {
              const inputs = Array.from(body.querySelectorAll('.inline-blank-input'));
              const target = (lastFocusedInput && body.contains(lastFocusedInput))
                ? lastFocusedInput
                : (inputs.find(inp => !inp.value.trim()) || inputs[0]);
              if (target) {
                target.value = insertVal;
                target.classList.remove('is-ok', 'is-bad');
                const idx = inputs.indexOf(target);
                const nextEmpty = inputs.slice(idx + 1).find(inp => !inp.value.trim());
                lastFocusedInput = nextEmpty || target;
                target.focus();
              }
            });
            bank.appendChild(chip);
          });
          body.appendChild(bank);
        }

        body.appendChild(buildSymbolPad(body));

        const card = document.createElement('div');
        card.className = 'step-blank-card';
        p.lines.forEach((line, lIdx) => {
          const row = document.createElement('div');
          row.className = 'step-line';
          // 先把 __BLANK_i__ 換成不含底線的安全標記，避免 KaTeX 在 \text{...} 內因 _ 產生 ParseError
          let prepared = String(line.text || '');
          p.blanks.forEach((_, bIdx) => {
            prepared = prepared.replace(new RegExp(`__BLANK_${bIdx}__`, 'g'), `CALCBLANK${bIdx}TOKEN`);
          });

          const badge = document.createElement('span');
          badge.className = 'step-num-badge';
          badge.textContent = line.badge || `Step ${lIdx + 1}`;

          const contentSpan = document.createElement('span');
          contentSpan.innerHTML = renderMathText(prepared);

          // 清除 KaTeX 隱藏 MathML 內的標記文字，避免重複替換或干擾螢幕閱讀器
          contentSpan.querySelectorAll('.katex-mathml').forEach(mml => {
            mml.textContent = mml.textContent.replace(/CALCBLANK\d+TOKEN/g, ' ___ ');
          });

          // 走訪所有可見文字節點，把安全標記精準替換為可互動 <input>
          const tokenRe = /CALCBLANK(\d+)TOKEN/g;
          const walker = document.createTreeWalker(contentSpan, NodeFilter.SHOW_TEXT, null);
          const textNodes = [];
          let curNode;
          while ((curNode = walker.nextNode())) {
            if (curNode.nodeValue && curNode.nodeValue.includes('CALCBLANK')) {
              textNodes.push(curNode);
            }
          }
          textNodes.forEach(node => {
            const val = node.nodeValue;
            const frag = document.createDocumentFragment();
            let lastIdx = 0;
            tokenRe.lastIndex = 0;
            let m;
            while ((m = tokenRe.exec(val)) !== null) {
              if (m.index > lastIdx) {
                frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
              }
              const bIdx = Number(m[1]);
              const b = p.blanks[bIdx] || {};
              const ph = mockMode ? `(${bIdx + 1})` : (b.placeholder || `(${bIdx + 1})`);
              const w = Math.max(7, Math.min(20, b.width || 10));
              const inp = document.createElement('input');
              inp.type = 'text';
              inp.className = 'inline-blank-input';
              if (node.parentElement && node.parentElement.closest('.katex')) {
                inp.classList.add('in-katex');
              }
              inp.dataset.blankIdx = String(bIdx);
              inp.autocomplete = 'off';
              inp.spellcheck = false;
              inp.style.width = `${w}ch`;
              inp.placeholder = ph;
              frag.appendChild(inp);
              lastIdx = m.index + m[0].length;
            }
            if (lastIdx < val.length) {
              frag.appendChild(document.createTextNode(val.slice(lastIdx)));
            }
            node.parentNode.replaceChild(frag, node);
          });

          row.appendChild(badge);
          row.appendChild(contentSpan);
          card.appendChild(row);
        });
        body.appendChild(card);

        body.querySelectorAll('.inline-blank-input').forEach(inp => {
          inp.addEventListener('focus', () => { lastFocusedInput = inp; });
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); handleCheck(); } });
        });
      } else if (p.type === 'choice') {
        caption.textContent = mockMode
          ? '選擇唯一正確選項（模擬訓練單選題一次定勝負）'
          : '選擇最正確的選項後點擊「送出答案檢查」';

        const list = document.createElement('div');
        list.className = 'choice-list';
        const letters = ['A', 'B', 'C', 'D', 'E'];
        p.options.forEach((opt, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-opt';
          btn.dataset.optIdx = String(idx);
          btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${renderMathText(opt)}</span>`;
          btn.addEventListener('click', () => {
            if (passedCurrent && !mockMode) return;
            if (mockMode && btn.disabled) return;
            list.querySelectorAll('.choice-opt').forEach(el => el.classList.remove('is-selected'));
            btn.classList.add('is-selected');
          });
          list.appendChild(btn);
        });
        body.appendChild(list);
      } else if (p.type === 'match') {
        caption.textContent = mockMode
          ? '為每個小題選擇對應代號或分類後送出檢查'
          : '請對照下方選項卡，為每一題選擇正確的對應答案';

        if (Array.isArray(p.legend) && p.legend.length) {
          const leg = document.createElement('div');
          leg.className = 'match-legend';
          p.legend.forEach(item => {
            const box = document.createElement('div');
            box.className = 'match-legend-item';
            box.innerHTML = `<span class="match-legend-key">${escHtml(item.key)}</span><span>${renderMathText(item.text)}</span>`;
            leg.appendChild(box);
          });
          body.appendChild(leg);
        }

        const list = document.createElement('div');
        list.className = 'match-list';
        const optsHtml = `<option value="">-- 請選擇 --</option>` +
          p.choices.map(ch => `<option value="${escHtml(ch.value != null ? ch.value : ch)}">${escHtml(ch.label != null ? ch.label : ch)}</option>`).join('');

        p.items.forEach((it, idx) => {
          const row = document.createElement('div');
          row.className = 'match-row';
          row.innerHTML = `
            <span class="match-left">${renderMathText(it.left)}</span>
            <select class="match-select" data-match-idx="${idx}">${optsHtml}</select>
          `;
          list.appendChild(row);
        });
        body.appendChild(list);
      } else if (p.type === 'table-fill') {
        caption.textContent = mockMode
          ? '填寫表格中所有空欄後送出檢查'
          : '逐步計算並填寫表格中的所有空白欄位';

        body.appendChild(buildSymbolPad(body));

        const wrap = document.createElement('div');
        wrap.className = 'table-scroll';
        let html = '<table class="grid-table"><thead><tr>';
        p.headers.forEach(h => { html += `<th>${renderMathText(h)}</th>`; });
        html += '</tr></thead><tbody>';
        let cellIdx = 0;
        p.rows.forEach(row => {
          html += '<tr>';
          row.forEach((cell, cIdx) => {
            if (cell && typeof cell === 'object' && cell.blank) {
              const cls = cell.wide ? 'cell-input wide' : 'cell-input';
              const ph = mockMode ? '?' : (cell.placeholder || '?');
              html += `<td><input type="text" class="${cls}" data-cell-idx="${cellIdx}" autocomplete="off" spellcheck="false" placeholder="${escHtml(ph)}" /></td>`;
              cellIdx++;
            } else if (cIdx === 0 && p.firstColHead) {
              html += `<td class="row-head">${renderMathText(cell)}</td>`;
            } else {
              html += `<td>${renderMathText(cell)}</td>`;
            }
          });
          html += '</tr>';
        });
        html += '</tbody></table>';
        wrap.innerHTML = html;
        body.appendChild(wrap);

        body.querySelectorAll('.cell-input').forEach(inp => {
          inp.addEventListener('focus', () => { lastFocusedInput = inp; });
          inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); handleCheck(); } });
        });
      }
    }

    function setSourceBadge(p) {
      const badgeHost = root()?.querySelector('[data-role="source-badge"]');
      if (!badgeHost) return;
      if (!p.sourceLabel || mockMode) {
        badgeHost.innerHTML = '';
        return;
      }
      const cls = p.sourceType === 'quiz' ? 'quiz' : (p.sourceType === 'hw' ? 'hw' : 'var');
      badgeHost.innerHTML = `<span class="source-pill ${cls}">${escHtml(p.sourceLabel)}</span>`;
    }

    function startLevel(lv) {
      mockMode = false;
      mockCallback = null;
      activeLevel = lv;
      subView = 'play';
      attempts = 0;
      usedHint = false;
      usedSolution = false;
      passedCurrent = false;
      currentPuzzle = cfg.generateLevel(lv);

      const c = root();
      const q = sel => c.querySelector(sel);
      const profile = getAssistProfile(lv);

      q('[data-role="level-badge"]').textContent = `第 ${lv} 關`;
      const tier = q('[data-role="tier-badge"]');
      tier.textContent = profile.tierLabel;
      tier.className = 'tier-pill ' + profile.tierClass;
      q('[data-role="assist-meter"]').innerHTML = renderAssistMeter(profile);
      q('[data-role="streak"]').textContent = String(state.streak);
      q('[data-role="unlocked"]').textContent = String(state.unlocked);
      q('[data-role="best-stars"]').textContent = renderStarsText(state.stars[lv] || 0);

      q('[data-role="puzzle-title"]').innerHTML = renderMathText(currentPuzzle.title);
      setSourceBadge(currentPuzzle);
      q('[data-role="puzzle-prompt"]').innerHTML = renderMathText(currentPuzzle.prompt);
      q('[data-role="hint-box"]').classList.add('hidden');
      q('[data-role="solution-box"]').classList.add('hidden');

      const btnHint = q('[data-role="btn-hint"]');
      const btnSol = q('[data-role="btn-solution"]');
      btnHint.disabled = !profile.allowHint;
      btnHint.title = profile.allowHint ? '顯示解題提示' : '本關卡已進入高階無提示區段';
      btnSol.disabled = !profile.allowSolution;
      btnSol.title = profile.allowSolution ? '檢視詳細步驟解答（本關最多 1 星）' : 'Lv 10+ 無提示大師禁止檢視解答';

      setFeedback('', '', false);
      renderPuzzleBody();
      syncVisibility();
    }

    function evaluateCurrent() {
      const c = root();
      const body = c.querySelector('[data-role="puzzle-body"]');
      const p = currentPuzzle;
      let allOk = true;
      let wrongCount = 0;
      let emptyCount = 0;
      let missingCFlag = false;

      if (p.type === 'math-input') {
        const inputs = Array.from(body.querySelectorAll('.math-input'));
        inputs.forEach((inp, idx) => {
          const f = p.fields[idx];
          const val = inp.value.trim();
          if (!val) emptyCount++;
          const r = checkMathAnswer(val, f);
          if (r.missingC) missingCFlag = true;
          if (!r.ok) { allOk = false; wrongCount++; }
          if (!mockMode) {
            inp.classList.toggle('is-ok', r.ok);
            inp.classList.toggle('is-bad', !r.ok);
          }
        });
      } else if (p.type === 'step-blank') {
        const inputs = Array.from(body.querySelectorAll('.inline-blank-input'));
        inputs.forEach((inp, idx) => {
          const b = p.blanks[idx];
          const val = inp.value.trim();
          if (!val) emptyCount++;
          const r = checkMathAnswer(val, b);
          if (r.missingC) missingCFlag = true;
          if (!r.ok) { allOk = false; wrongCount++; }
          if (!mockMode) {
            inp.classList.toggle('is-ok', r.ok);
            inp.classList.toggle('is-bad', !r.ok);
          }
        });
      } else if (p.type === 'table-fill') {
        const expectedCells = [];
        p.rows.forEach(row => row.forEach(cell => {
          if (cell && typeof cell === 'object' && cell.blank) expectedCells.push(cell);
        }));
        const inputs = Array.from(body.querySelectorAll('.cell-input'));
        inputs.forEach((inp, idx) => {
          const cell = expectedCells[idx];
          const val = inp.value.trim();
          if (!val) emptyCount++;
          const r = checkMathAnswer(val, cell);
          if (r.missingC) missingCFlag = true;
          if (!r.ok) { allOk = false; wrongCount++; }
          if (!mockMode) {
            inp.classList.toggle('is-ok', r.ok);
            inp.classList.toggle('is-bad', !r.ok);
          }
        });
      } else if (p.type === 'choice') {
        const selected = body.querySelector('.choice-opt.is-selected');
        if (!selected) return { allOk: false, noSelection: true };
        const chosen = Number(selected.dataset.optIdx);
        allOk = chosen === p.answer;
        if (!mockMode) {
          body.querySelectorAll('.choice-opt').forEach((btn, idx) => {
            btn.classList.remove('is-correct', 'is-wrong');
            if (idx === chosen) btn.classList.add(allOk ? 'is-correct' : 'is-wrong');
          });
        } else {
          body.querySelectorAll('.choice-opt').forEach(btn => { btn.disabled = true; });
        }
      } else if (p.type === 'match') {
        const sels = Array.from(body.querySelectorAll('.match-select'));
        sels.forEach((sel, idx) => {
          const val = sel.value;
          if (!val) emptyCount++;
          const ok = val === p.items[idx].answer;
          if (!ok) { allOk = false; wrongCount++; }
          if (!mockMode) {
            sel.classList.toggle('is-ok', ok);
            sel.classList.toggle('is-bad', !ok);
          }
        });
      }

      return { allOk, wrongCount, emptyCount, missingCFlag };
    }

    function handleCheck() {
      if (!currentPuzzle) return;
      const res = evaluateCurrent();
      if (res.noSelection) {
        setFeedback('error', '請先點選一個選項再送出！', false);
        return;
      }

      if (mockMode) {
        const isFinalChoice = currentPuzzle.type === 'choice' && !res.allOk;
        if (typeof mockCallback === 'function') {
          mockCallback({ passed: res.allOk, final: isFinalChoice });
        }
        if (res.allOk) {
          setFeedback('success', '✓ 作答正確！', false);
        } else if (isFinalChoice) {
          setFeedback('error', '✕ 答案未正確（模擬訓練單選題一次定勝負）。', false);
        } else {
          setFeedback('error', '答案尚未正確（模擬訓練無提示，不揭露錯誤位置，請重新驗算）。', false);
        }
        return;
      }

      if (passedCurrent) return;

      attempts++;
      if (res.allOk) {
        passedCurrent = true;
        let earnedStars = 3;
        if (usedSolution) earnedStars = 1;
        else if (usedHint || attempts >= 2) earnedStars = 2;

        const prev = Number(state.stars[activeLevel]) || 0;
        if (earnedStars > prev) state.stars[activeLevel] = earnedStars;
        if (activeLevel >= state.unlocked) state.unlocked = activeLevel + 1;
        state.streak += 1;
        saveProgress();

        const c = root();
        c.querySelector('[data-role="streak"]').textContent = String(state.streak);
        c.querySelector('[data-role="unlocked"]').textContent = String(state.unlocked);
        c.querySelector('[data-role="best-stars"]').textContent = renderStarsText(state.stars[activeLevel]);

        // 通關後也自動展開詳細步驟解析供複習
        const solBox = c.querySelector('[data-role="solution-box"]');
        if (currentPuzzle.steps || currentPuzzle.solutionHtml) {
          solBox.innerHTML = `<strong>詳細推導解析：</strong>${currentPuzzle.solutionHtml || formatStepsHtml(currentPuzzle.steps, currentPuzzle.answerTex)}`;
          solBox.classList.remove('hidden');
        }

        const explainHtml = currentPuzzle.explain ? `<br><span style="font-weight:600;color:#166534;">核心重點：${renderMathText(currentPuzzle.explain)}</span>` : '';
        setFeedback('success', `✓ 過關成功！獲得 ${renderStarsText(earnedStars)}（已解鎖第 ${state.unlocked} 關）${explainHtml}`, true);

        if (window.StageQuiz && typeof window.StageQuiz.openFor === 'function') {
          const clearedLv = activeLevel;
          const actions = c.querySelector('[data-role="feedback-actions"]');
          const quizBtn = document.createElement('button');
          quizBtn.type = 'button';
          quizBtn.className = 'btn primary';
          quizBtn.textContent = '📝 再做一次過關抽考';
          quizBtn.addEventListener('click', () => {
            window.StageQuiz.openFor(cfg.id, {
              level: clearedLv,
              mandatory: false,
              onNextLevel: () => startLevel(clearedLv + 1),
              onBackMap: () => { subView = 'map'; renderMap(); syncVisibility(); }
            });
          });
          actions.appendChild(quizBtn);

          setTimeout(() => {
            if (!mockMode && subView === 'play' && activeLevel === clearedLv && passedCurrent) {
              window.StageQuiz.openFor(cfg.id, {
                level: clearedLv,
                mandatory: true,
                onNextLevel: () => startLevel(clearedLv + 1),
                onBackMap: () => { subView = 'map'; renderMap(); syncVisibility(); }
              });
            }
          }, 280);
        }
      } else {
        state.streak = 0;
        saveProgress();
        root().querySelector('[data-role="streak"]').textContent = '0';
        let detail = '';
        if (res.missingCFlag) {
          detail = '反導函數計算正確，但別忘了<strong>不定積分必須加上積分常數 + C</strong>！';
        } else if (res.emptyCount > 0) {
          detail = `尚有 ${res.emptyCount} 格未填，共有 ${res.wrongCount} 處需要修正（紅框標示）。`;
        } else if (currentPuzzle.type === 'choice') {
          detail = '選項不正確，請重新檢查正負號、上下限或不定型條件！';
        } else {
          detail = `共有 ${res.wrongCount} 處不正確（已用紅框標示），請檢查符號與計算後重送！`;
        }
        setFeedback('error', `✕ ${detail}`, false);
      }
    }

    function handleHint() {
      if (mockMode || !currentPuzzle) return;
      const profile = getAssistProfile(activeLevel);
      if (!profile.allowHint) return;
      usedHint = true;
      const box = root().querySelector('[data-role="hint-box"]');
      box.innerHTML = `💡 <strong>解題提示：</strong>${renderMathText(currentPuzzle.hint || '請先判定題型，再檢查正負號與上下限！')}`;
      box.classList.remove('hidden');
    }

    function handleSolution() {
      if (mockMode || !currentPuzzle) return;
      const profile = getAssistProfile(activeLevel);
      if (!profile.allowSolution) return;
      usedSolution = true;
      const box = root().querySelector('[data-role="solution-box"]');
      const html = currentPuzzle.solutionHtml || formatStepsHtml(currentPuzzle.steps, currentPuzzle.answerTex) || renderMathText(currentPuzzle.explain || '');
      box.innerHTML = `<strong>標準解答與推導步驟：</strong><br>${html}`;
      box.classList.remove('hidden');
    }

    function startMockChallenge(spec) {
      mockMode = true;
      mockCallback = spec && spec.onResult ? spec.onResult : null;
      view = 'challenge';
      subView = 'play';
      activeLevel = 15;
      attempts = 0;
      usedHint = false;
      usedSolution = false;
      passedCurrent = false;

      currentPuzzle = typeof cfg.getMockPuzzle === 'function'
        ? cfg.getMockPuzzle(spec)
        : cfg.generateLevel(15);

      const c = root();
      const q = sel => c.querySelector(sel);
      q('[data-role="puzzle-title"]').innerHTML = renderMathText(currentPuzzle.mockTitle || currentPuzzle.title);
      setSourceBadge(currentPuzzle);
      q('[data-role="puzzle-prompt"]').innerHTML = renderMathText(currentPuzzle.mockPrompt || currentPuzzle.prompt);
      q('[data-role="hint-box"]').classList.add('hidden');
      q('[data-role="solution-box"]').classList.add('hidden');

      setFeedback('', '', false);
      renderPuzzleBody();
      syncVisibility();
    }

    function endMockChallenge() {
      if (!mockMode) return;
      mockMode = false;
      mockCallback = null;
      subView = 'map';
      renderMap();
      syncVisibility();
    }

    function init() {
      loadProgress();
      worldPage = Math.floor((state.unlocked - 1) / LEVELS_PER_WORLD);
      renderShell();
      renderMap();
      syncVisibility();
    }

    return { init, startMockChallenge, endMockChallenge, startLevel, reloadFromStorage };
  }

  window.CalcEngine = {
    escHtml,
    stripInvisible,
    renderTex,
    renderMathText,
    asciiToPreviewTex,
    evalMathExpr,
    checkMathAnswer,
    formatStepsHtml,
    getAssistProfile,
    shuffleArray,
    createModule
  };
})();
