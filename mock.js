// =========================================================================
// 第七模式：模擬訓練（Mock Training）
// 針對「教授最愛出小考原題與習題原題」特性設計：
//   - 小考原題（全 50 題）初始權重 2.5
//   - 習題原題（3-3 ~ 5-1 全 39 題）初始權重 1.5
//   - 變形進階題（6 類動態生成）初始權重 1.0
//   - 隱藏動態權重機制：每答對一題權數降為當前 50%，抽題機率 P(i) = w_i / Σ w_j
//   - 支援切換題池：全範圍教授加權 / 純小考原題 50 題 / 習題原題盲測
//   - 嚴格盲改、無提示、無解答、隱藏題源標籤
// =========================================================================
(function () {
  'use strict';

  const STORAGE_KEY = 'calc_mock_training_v1';

  function buildQuestionPool() {
    const pool = [];

    // 1. 小考 1 (20 題) + 小考 2 (30 題) = 全 50 題小考原題（初始權重 2.5）
    if (window.CalcQuizOrigData && Array.isArray(window.CalcQuizOrigData.ALL_QUIZ_ITEMS)) {
      window.CalcQuizOrigData.ALL_QUIZ_ITEMS.forEach(it => {
        pool.push({
          qid: 'quiz:' + it.id,
          mode: 'qorig',
          scope: 'quiz',
          baseWeight: 2.5,
          spec: { qid: it.id }
        });
      });
    }

    // 2. 各章節習題原題（初始權重 1.5）
    const hwEntries = [
      // Ch3-3 習題原題
      { qid: 'lhop:hw1_4_7',      mode: 'lhop', spec: { id: 'hw1_4_7' } },
      { qid: 'lhop:hw1_5_6_step', mode: 'lhop', spec: { id: 'hw1_5_6_step' } },
      { qid: 'lhop:hw1_6',        mode: 'lhop', spec: { id: 'hw1_6' } },
      { qid: 'lhop:hw2_1_7',      mode: 'lhop', spec: { id: 'hw2_1_7' } },
      { qid: 'lhop:hw2_2_3',      mode: 'lhop', spec: { id: 'hw2_2_3' } },
      { qid: 'lhop:hw3_fail',     mode: 'lhop', spec: { id: 'hw3_fail' } },
      { qid: 'lhop:hw4_1_2',      mode: 'lhop', spec: { id: 'hw4_1_2' } },
      { qid: 'lhop:hw4_3_4',      mode: 'lhop', spec: { id: 'hw4_3_4' } },
      { qid: 'lhop:hw4_5',        mode: 'lhop', spec: { id: 'hw4_5' } },

      // Ch4-1 黎曼和習題原題
      { qid: 'riem:hw41_1_step',    mode: 'riem', spec: { id: 'hw41_1_step' } },
      { qid: 'riem:hw41_2_3',       mode: 'riem', spec: { id: 'hw41_2_3' } },
      { qid: 'riem:hw41_4_step',    mode: 'riem', spec: { id: 'hw41_4_step' } },
      { qid: 'riem:hw41_5_step',    mode: 'riem', spec: { id: 'hw41_5_step' } },
      { qid: 'riem:hw41_trapezoid', mode: 'riem', spec: { id: 'hw41_trapezoid' } },
      { qid: 'riem:hw42_3_2_val',   mode: 'riem', spec: { id: 'hw42_3_2_val' } },
      { qid: 'riem:hw42_4_scale',   mode: 'riem', spec: { id: 'hw42_4_scale' } },

      // Ch4-2 FTC 習題原題
      { qid: 'ftc:poly_basic',      mode: 'ftc', spec: { id: 'poly_basic' } },
      { qid: 'ftc:neg_trig',        mode: 'ftc', spec: { id: 'neg_trig' } },
      { qid: 'ftc:sec5x',           mode: 'ftc', spec: { id: 'sec5x' } },
      { qid: 'ftc:exp_log',         mode: 'ftc', spec: { id: 'exp_log' } },
      { qid: 'ftc:invtrig_table',   mode: 'ftc', spec: { id: 'invtrig_table' } },
      { qid: 'ftc:ftc_direct_write',mode: 'ftc', spec: { id: 'ftc_direct_write' } },

      // Ch4-3 性質、面積、高斯、不等式習題原題
      { qid: 'def:hw1_1_2',       mode: 'def', spec: { id: 'hw1_1_2' } },
      { qid: 'def:hw1_7_9',       mode: 'def', spec: { id: 'hw1_7_9' } },
      { qid: 'def:hw2_areas',     mode: 'def', spec: { id: 'hw2_areas' } },
      { qid: 'def:hw3_floor_x',   mode: 'def', spec: { id: 'hw3_floor_x' } },
      { qid: 'def:hw3_floor_x2',  mode: 'def', spec: { id: 'hw3_floor_x2' } },
      { qid: 'def:hw4_ineq_1',    mode: 'def', spec: { id: 'hw4_ineq_1' } },
      { qid: 'def:hw4_ineq_2',    mode: 'def', spec: { id: 'hw4_ineq_2' } },
      { qid: 'def:hw5_double_arc',mode: 'def', spec: { id: 'hw5_double_arc' } },

      // Ch5-1 不定積分講義例題與練習
      { qid: 'indef:trig_match',  mode: 'indef', spec: { id: 'trig_match' } },
      { qid: 'indef:ex1',         mode: 'indef', spec: { id: 'ex1' } },
      { qid: 'indef:ex2',         mode: 'indef', spec: { id: 'ex2' } },
      { qid: 'indef:prac1_1',     mode: 'indef', spec: { id: 'prac1_1' } },
      { qid: 'indef:prac1_2',     mode: 'indef', spec: { id: 'prac1_2' } },
      { qid: 'indef:ex3',         mode: 'indef', spec: { id: 'ex3' } },
      { qid: 'indef:prac2',       mode: 'indef', spec: { id: 'prac2' } },
      { qid: 'indef:ex4',         mode: 'indef', spec: { id: 'ex4' } },
      { qid: 'indef:trap_choice', mode: 'indef', spec: { id: 'trap_choice' } }
    ];
    hwEntries.forEach(e => {
      pool.push(Object.assign({ scope: 'hw', baseWeight: 1.5 }, e));
    });

    // 3. 動態變係數抽題槽（初始權重 1.0）
    ['lhop', 'riem', 'ftc', 'def', 'indef'].forEach(m => {
      pool.push({ qid: `var:${m}`, mode: m, scope: 'var', baseWeight: 1.0, spec: {} });
    });

    return pool;
  }

  // 中性考場紀錄資訊（絕不洩露章節與解題提示）
  const DECOY_NOTES = [
    '考場紀錄：微積分(一)期末會考・禁止使用工程計算機與公式表・答題卷編號 #2026-F108・作答時間 90 分鐘。',
    '試場公告：所有計算結果請化為最簡精確值（保留 π、e、ln、根號），填空題需自行驗算正負號。',
    '評分標準：本題採精確等價批改，不提供步驟提示；請依考場節奏獨立完成並檢查定義域與常數項。',
    '考場環境：綜合大樓階梯教室・座位序號 B-24・試卷版本 A 卷・考卷頁數共 4 頁（含背面計算區）。'
  ];

  const SCOPE_LABELS = {
    all: '教授權重全範圍',
    quiz_only: '純小考原題 50 題',
    hw_only: '習題原題盲測'
  };

  let QUESTION_POOL = [];
  let selectedScope = 'all'; // 'all' | 'quiz_only' | 'hw_only'

  let stats = {
    attempted: 0,
    passed: 0,
    firstTryPass: 0,
    streak: 0,
    bestStreak: 0,
    weights: {}
  };

  let active = false;
  let currentMode = null;
  let currentQid = null;
  let currentBaseWeight = 1;
  let roundNo = 0;
  let roundAttempts = 0;
  let roundFinished = false;
  let startTimeMs = 0;
  let timerHandle = null;

  const el = {};

  function getWeight(item) {
    const w = stats.weights && typeof stats.weights[item.qid] === 'number'
      ? stats.weights[item.qid]
      : (item.baseWeight || 1);
    return (Number.isFinite(w) && w > 0) ? w : (item.baseWeight || 1);
  }

  function decayWeightOnPass(qid, baseW) {
    if (!qid) return;
    if (!stats.weights || typeof stats.weights !== 'object') stats.weights = {};
    const cur = typeof stats.weights[qid] === 'number' ? stats.weights[qid] : (baseW || 1);
    stats.weights[qid] = cur * 0.5;
  }

  function pickWeightedQuestion() {
    let list = QUESTION_POOL;
    if (selectedScope === 'quiz_only') list = QUESTION_POOL.filter(q => q.scope === 'quiz');
    else if (selectedScope === 'hw_only') list = QUESTION_POOL.filter(q => q.scope === 'hw');
    if (!list.length) list = QUESTION_POOL;

    let totalWeight = 0;
    for (let i = 0; i < list.length; i++) totalWeight += getWeight(list[i]);
    if (!(totalWeight > 0)) return list[Math.floor(Math.random() * list.length)];

    let r = Math.random() * totalWeight;
    for (let i = 0; i < list.length; i++) {
      r -= getWeight(list[i]);
      if (r < 0) return list[i];
    }
    return list[list.length - 1];
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        const cleanWeights = {};
        if (p.weights && typeof p.weights === 'object') {
          Object.entries(p.weights).forEach(([k, v]) => {
            const num = Number(v);
            if (Number.isFinite(num) && num > 0) cleanWeights[k] = num;
          });
        }
        stats = {
          attempted: Math.max(0, Number(p.attempted) || 0),
          passed: Math.max(0, Number(p.passed) || 0),
          firstTryPass: Math.max(0, Number(p.firstTryPass) || 0),
          streak: Math.max(0, Number(p.streak) || 0),
          bestStreak: Math.max(0, Number(p.bestStreak) || 0),
          weights: cleanWeights
        };
      }
    } catch (_) {}
  }

  function saveStats() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch (_) {}
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
  }

  function reloadFromStorage() {
    stats = { attempted: 0, passed: 0, firstTryPass: 0, streak: 0, bestStreak: 0, weights: {} };
    loadStats();
    renderDashboard();
  }

  function formatDuration(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }

  function startTimer() {
    stopTimer();
    startTimeMs = Date.now();
    if (el.bannerTimer) el.bannerTimer.textContent = '00:00';
    timerHandle = setInterval(() => {
      if (el.bannerTimer) el.bannerTimer.textContent = formatDuration(Date.now() - startTimeMs);
    }, 500);
  }

  function getModMap() {
    return {
      qorig: window.QuizOrigModule,
      lhop: window.LhopitalModule,
      riem: window.RiemannModule,
      ftc: window.FtcModule,
      def: window.DefIntModule,
      indef: window.IndefModule
    };
  }

  function endActiveModuleMock() {
    if (!currentMode) return;
    const mod = getModMap()[currentMode];
    if (mod && typeof mod.endMockChallenge === 'function') mod.endMockChallenge();
    currentMode = null;
    currentQid = null;
  }

  function renderDashboard() {
    if (!el.statAttempted) return;
    el.statAttempted.textContent = String(stats.attempted);
    el.statPassed.textContent = String(stats.passed);
    const rate = stats.attempted > 0 ? Math.round((stats.firstTryPass / stats.attempted) * 100) : 0;
    el.statFirstRate.textContent = `${rate}%`;
    el.statStreak.textContent = String(stats.streak);
    el.statBestStreak.textContent = String(stats.bestStreak);
  }

  function setBannerResult(type, msg, showNext) {
    if (!el.resultBar) return;
    if (!msg) {
      el.resultBar.className = 'mock-result-bar hidden';
      el.resultText.textContent = '';
      return;
    }
    el.resultBar.className = `mock-result-bar ${type}`;
    el.resultText.textContent = msg;
    if (el.btnNextMock) el.btnNextMock.classList.toggle('hidden', !showNext);
  }

  function handleMockResult(res) {
    if (!active || roundFinished) return;
    roundAttempts += 1;

    if (res && res.passed) {
      roundFinished = true;
      stopTimer();
      stats.attempted += 1;
      stats.passed += 1;
      if (roundAttempts === 1) stats.firstTryPass += 1;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
      decayWeightOnPass(currentQid, currentBaseWeight);
      saveStats();
      renderDashboard();
      const elapsed = formatDuration(Date.now() - startTimeMs);
      setBannerResult('success', `✓ 模擬訓練通過！耗時 ${elapsed}（嘗試 ${roundAttempts} 次）`, true);
      if (el.banner && el.banner.scrollIntoView) el.banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (res && res.final) {
      roundFinished = true;
      stopTimer();
      stats.attempted += 1;
      stats.streak = 0;
      saveStats();
      renderDashboard();
      const elapsed = formatDuration(Date.now() - startTimeMs);
      setBannerResult('error', `✕ 模擬訓練未通過（耗時 ${elapsed}）。請直接抽下一題繼續訓練。`, true);
    } else {
      setBannerResult('error', `✕ 第 ${roundAttempts} 次送出未通過（無提示模式不揭露詳解，請重新驗算或換抽一題）。`, false);
    }
  }

  function startRandomQuestion() {
    if (!QUESTION_POOL.length) QUESTION_POOL = buildQuestionPool();
    endActiveModuleMock();

    const picked = pickWeightedQuestion();
    const mod = getModMap()[picked.mode];
    if (!mod || typeof mod.startMockChallenge !== 'function') return;

    active = true;
    currentMode = picked.mode;
    currentQid = picked.qid;
    currentBaseWeight = picked.baseWeight || 1;
    roundNo += 1;
    roundAttempts = 0;
    roundFinished = false;

    const appEl = document.querySelector('.app');
    if (appEl) appEl.classList.add('mock-exam-active');
    if (el.banner) el.banner.classList.remove('hidden');
    if (el.bannerRound) el.bannerRound.textContent = `第 ${roundNo} 題`;
    if (el.bannerScope) el.bannerScope.textContent = SCOPE_LABELS[selectedScope] || '教授權重全範圍';
    if (el.decoyNote) el.decoyNote.textContent = DECOY_NOTES[Math.floor(Math.random() * DECOY_NOTES.length)];
    setBannerResult('', '', false);
    startTimer();

    if (typeof window.switchSubject === 'function') {
      window.switchSubject(picked.mode, { keepMockTab: true });
    }

    mod.startMockChallenge(Object.assign({}, picked.spec, {
      onResult: handleMockResult
    }));
  }

  function exitMock(switchToMockDashboard) {
    if (switchToMockDashboard === undefined) switchToMockDashboard = true;
    stopTimer();
    endActiveModuleMock();
    active = false;
    roundFinished = false;
    const appEl = document.querySelector('.app');
    if (appEl) appEl.classList.remove('mock-exam-active');
    if (el.banner) el.banner.classList.add('hidden');
    setBannerResult('', '', false);
    renderDashboard();
    if (switchToMockDashboard && typeof window.switchSubject === 'function') {
      window.switchSubject('mock');
    }
  }

  function init() {
    QUESTION_POOL = buildQuestionPool();

    el.banner = document.getElementById('mock-exam-banner');
    el.bannerRound = document.getElementById('mock-round-badge');
    el.bannerScope = document.getElementById('mock-scope-badge');
    el.bannerTimer = document.getElementById('mock-timer-text');
    el.decoyNote = document.getElementById('mock-decoy-note');
    el.resultBar = document.getElementById('mock-result-bar');
    el.resultText = document.getElementById('mock-result-text');
    el.btnNextMock = document.getElementById('btn-mock-next-q');
    el.btnRerollMock = document.getElementById('btn-mock-reroll');
    el.btnExitMock = document.getElementById('btn-mock-exit');

    el.btnStart = document.getElementById('btn-mock-start');
    el.btnResetStats = document.getElementById('btn-mock-reset-stats');
    el.statAttempted = document.getElementById('mock-stat-attempted');
    el.statPassed = document.getElementById('mock-stat-passed');
    el.statFirstRate = document.getElementById('mock-stat-first-rate');
    el.statStreak = document.getElementById('mock-stat-streak');
    el.statBestStreak = document.getElementById('mock-stat-best-streak');

    document.querySelectorAll('[data-mock-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedScope = btn.dataset.mockScope;
        document.querySelectorAll('[data-mock-scope]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    loadStats();
    renderDashboard();

    if (el.btnStart) el.btnStart.addEventListener('click', () => startRandomQuestion());
    if (el.btnNextMock) el.btnNextMock.addEventListener('click', () => startRandomQuestion());
    if (el.btnRerollMock) el.btnRerollMock.addEventListener('click', () => startRandomQuestion());
    if (el.btnExitMock) el.btnExitMock.addEventListener('click', () => exitMock(true));
    if (el.btnResetStats) {
      el.btnResetStats.addEventListener('click', () => {
        if (!confirm('確定要重置模擬訓練戰績統計嗎？')) return;
        stats = { attempted: 0, passed: 0, firstTryPass: 0, streak: 0, bestStreak: 0, weights: {} };
        saveStats();
        renderDashboard();
      });
    }
  }

  window.MockTraining = {
    init,
    startRandomQuestion,
    exitMock,
    isActive: () => active,
    render: renderDashboard,
    reloadFromStorage
  };
})();
