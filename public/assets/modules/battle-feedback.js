

/* =========================================================================
   v10: 論戦の手応え（解答スタンプ・連続正解・勝利時の評価・復習の導線）
   元の関数を包み、ゲームの進行処理そのものは変更しない。
   ========================================================================= */
(function(){
  'use strict';
  if (typeof state === 'undefined' || typeof handleAnswerChoice !== 'function') return;
  const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = (s) => (typeof escapeHTML === 'function' ? escapeHTML(s) : String(s));
  const STREAK_MILESTONES = [3, 5, 7, 10, 15, 20];

  /* ---------- 評価の保存 ---------- */
  function ratings() { if (!state.bossRatings || typeof state.bossRatings !== 'object') state.bossRatings = {}; return state.bossRatings; }
  function ratingKey(b) {
    if (!b) return null;
    if (b.mode === 'node' && b.nodeId) return 'node:' + b.nodeId;
    const boss = typeof historicalBossForBattle === 'function' ? historicalBossForBattle(b) : null;
    return boss ? 'boss:' + boss.id : null;
  }
  function validRatingKeys() {
    const keys = new Set(NODES.map((n) => 'node:' + n.id));
    (typeof HISTORICAL_BOSSES !== 'undefined' ? HISTORICAL_BOSSES : []).forEach((b) => keys.add('boss:' + b.id));
    return keys;
  }
  const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const starMarkup = (n, animate) => [0, 1, 2].map((i) => `<span class="${i < n ? 'on' : 'off'}"${animate ? ` style="animation-delay:${0.18 + i * 0.16}s"` : ''}>${i < n ? '★' : '☆'}</span>`).join('');

  const _normaliseSave = window.normaliseSave;
  if (typeof _normaliseSave === 'function') {
    window.normaliseSave = function (raw) {
      const st = _normaliseSave.apply(this, arguments);
      const out = {}, valid = validRatingKeys(), src = raw && raw.bossRatings;
      if (src && typeof src === 'object' && !Array.isArray(src)) {
        for (const [k, v] of Object.entries(src)) if (valid.has(k)) out[k] = Math.max(0, Math.min(3, Math.round(Number(v) || 0)));
      }
      st.bossRatings = out;
      return st;
    };
  }

  /* ---------- 1. 解答直後のスタンプ ---------- */
  function stageStamp(kind, main, sub) {
    const wrap = document.getElementById('battleStageWrap');
    if (!wrap) return;
    let el = document.getElementById('v10Stamp');
    if (!el) { el = document.createElement('div'); el.id = 'v10Stamp'; el.setAttribute('aria-hidden', 'true'); wrap.appendChild(el); }
    el.className = 'v10Stamp v10Stamp--' + kind;
    el.innerHTML = `<span class="v10StampMain">${esc(main)}</span>${sub ? `<span class="v10StampSub">${esc(sub)}</span>` : ''}`;
    void el.offsetWidth;
    el.classList.add('is-on');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('is-on'), reduceMotion() ? 900 : 1500);
  }
  function milestoneChime(streak) {
    if (!STREAK_MILESTONES.includes(streak) || typeof playNotes !== 'function') return;
    setTimeout(() => { try { playNotes([659.25, 783.99, 987.77, 1318.51], 0.06, 0.34, 'sine'); } catch (e) {} }, 420);
  }

  const _handleAnswerChoice = window.handleAnswerChoice;
  window.handleAnswerChoice = function (choiceIdx) {
    const b = state.battle;
    const pending = !!(b && !b.answeredCurrent && !b.finished);
    const result = _handleAnswerChoice.apply(this, arguments);
    if (pending && state.battle === b && b.answeredCurrent) {
      const q = b.questions[b.currentIndex];
      if (b.selectedChoice === q.answer) {
        const streak = state.currentStreak || 0;
        const sub = streak >= 2 ? `連続正解 ×${streak}` : (/有効な論拠/.test(b.lastResultHeadline || '') ? '有効な論拠' : '');
        stageStamp(streak >= 3 ? 'streak' : 'ok', '正解', sub);
        milestoneChime(streak);
      } else {
        stageStamp('ng', '反証', '解説で根拠を確かめよう');
      }
    }
    return result;
  };

  /* ---------- 2. 勝利・終了時の評価 ---------- */
  const _handleNextQuestion = window.handleNextQuestion;
  window.handleNextQuestion = function () {
    const b = state.battle;
    const wasOpen = !!(b && !b.finished);
    const result = _handleNextQuestion.apply(this, arguments);
    if (wasOpen && state.battle === b && b.finished && !b.v10Summary) {
      summarise(b);
      renderOutcomeExtras();
      try { saveState(); } catch (e) {}
    }
    return result;
  };

  function summarise(b) {
    const total = b.questions.length, correct = Math.min(b.correctInBattle || 0, total);
    const passed = b.outcome === 'win';
    const missedSet = new Set(state.missedQuestions || []);
    const missed = b.questions.filter((q) => missedSet.has(q.id)).map((q) => ({ q: q.q, answer: q.choices[q.answer], explanation: q.explanation || '' }));
    const key = ratingKey(b);
    let stars = null, previous = 0, newBest = false;
    if (key) {
      stars = correct >= total ? 3 : passed ? 2 : correct > 0 ? 1 : 0;
      previous = ratings()[key] || 0;
      if (stars > previous) { ratings()[key] = stars; newBest = previous > 0; }
    }
    const need = Math.max(0, Math.ceil(total * 0.65) - correct);
    b.v10Summary = { total, correct, passed, stars, previous, newBest, missed, need, isNode: b.mode === 'node', key };
    if (stars === 3 && typeof playNotes === 'function') setTimeout(() => { try { playNotes([783.99, 987.77, 1174.66, 1567.98], 0.07, 0.42, 'sine'); } catch (e) {} }, 900);
  }

  function victoryOverlayMarkup(s) {
    const eyebrow = s.passed ? (s.isNode ? '調査印を獲得' : s.key ? '対論の記録を獲得' : '論戦を終えた') : '再挑戦できます';
    const title = s.passed ? (s.stars === 3 ? '全問正解' : '論拠を示した') : (s.need > 0 ? `あと${s.need}問で突破` : 'もう一度挑もう');
    const stars = s.stars === null ? '' : `<p class="v10VictoryStars" aria-hidden="true">${starMarkup(s.stars, !reduceMotion())}</p>`;
    const best = s.newBest ? '<p class="v10VictoryBest">最高評価を更新</p>' : '';
    return `<p class="v10VictoryEyebrow">${eyebrow}</p><p class="v10VictoryTitle">${title}</p>${stars}<p class="v10VictoryScore">${s.correct} / ${s.total}問正解</p>${best}`;
  }

  function renderOutcomeExtras() {
    const b = state.battle, s = b && b.finished ? b.v10Summary : null;
    const stage = document.getElementById('battleStageWrap');
    const panel = document.getElementById('battleOutcomePanel');
    let overlay = document.getElementById('v10Victory');
    let extras = document.getElementById('v10OutcomeExtras');
    if (!s || !stage || !panel) { overlay && overlay.remove(); extras && extras.remove(); return; }
    if (!overlay) { overlay = document.createElement('div'); overlay.id = 'v10Victory'; overlay.setAttribute('aria-hidden', 'true'); stage.appendChild(overlay); }
    const sig = JSON.stringify([s.correct, s.total, s.stars, s.newBest, b.nodeId, b.title]);
    if (overlay.dataset.sig !== sig) {
      overlay.dataset.sig = sig;
      overlay.className = 'v10Victory' + (s.passed ? ' is-win' : ' is-retry') + (s.stars === 3 ? ' is-perfect' : '');
      overlay.innerHTML = victoryOverlayMarkup(s);
    }
    if (!extras) {
      extras = document.createElement('section');
      extras.id = 'v10OutcomeExtras';
      extras.className = 'v10OutcomeExtras';
      const desc = document.getElementById('battleOutcomeDesc');
      desc && desc.parentNode === panel ? desc.after(extras) : panel.appendChild(extras);
    }
    const rating = s.stars === null ? '' : `<p class="v10Rating"><span class="v10RatingStars" aria-hidden="true">${starText(s.stars)}</span><span class="v10Sr">評価 3段階中${s.stars}</span><span>${s.correct} / ${s.total}問正解</span>${s.newBest ? '<span class="v10RatingBest">最高評価を更新</span>' : ''}</p>`;
    const missed = s.missed.length ? `<details class="v10Missed"><summary>確かめたい論点（${s.missed.length}）</summary><ol>${s.missed.map((m) => `<li><p class="v10MissedQ">${esc(m.q)}</p><p class="v10MissedA">正解：${esc(m.answer)}</p>${m.explanation ? `<p class="v10MissedE">${esc(m.explanation)}</p>` : ''}</li>`).join('')}</ol></details>` : '';
    const html = rating + missed;
    if (extras.dataset.sig !== sig) { extras.dataset.sig = sig; extras.innerHTML = html; }
    extras.hidden = !html;
  }

  const _renderBattleState = window.renderBattleState;
  window.renderBattleState = function () {
    const result = _renderBattleState.apply(this, arguments);
    try { renderOutcomeExtras(); } catch (e) {}
    return result;
  };

  /* ---------- 3. 地図・都市ボス案内に最高評価を表示 ---------- */
  function ratingLabel(key) { const r = ratings()[key]; return r ? `最高評価 ${starText(r)}` : ''; }
  const _renderSelectedNodeDossier = window.renderSelectedNodeDossier;
  if (typeof _renderSelectedNodeDossier === 'function') {
    window.renderSelectedNodeDossier = function () {
      const result = _renderSelectedNodeDossier.apply(this, arguments);
      try {
        const host = document.getElementById('nodeOpponentName');
        const p = host && host.parentElement;
        if (p) {
          let tag = document.getElementById('v10NodeRating');
          if (!tag) { tag = document.createElement('span'); tag.id = 'v10NodeRating'; tag.className = 'v10NodeRating'; p.appendChild(tag); }
          const label = ratingLabel('node:' + state.selectedNodeId);
          tag.textContent = label; tag.hidden = !label;
        }
      } catch (e) {}
      return result;
    };
  }
  const _renderCityBossBrief = window.renderCityBossBrief;
  if (typeof _renderCityBossBrief === 'function') {
    window.renderCityBossBrief = function () {
      const boss = _renderCityBossBrief.apply(this, arguments);
      try {
        const label = boss ? ratingLabel('node:' + boss.id) : '';
        const small = label && document.querySelector('#conversationBossBrief small');
        if (small) small.textContent += '　' + label;
      } catch (e) {}
      return boss;
    };
  }
})();


