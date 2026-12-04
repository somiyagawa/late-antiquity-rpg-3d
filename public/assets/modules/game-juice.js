
/* V22: Game Juice, Momentum & Addictive Progression System (Bilingual JA + EN)
 * Non-destructive additive module that wraps core hooks cleanly without altering historical data.
 * Features:
 *  1. Insight Fever & Rising Musical Combo Chimes + Quick Insight Speed Bonus + Streak Shield
 *  2. Live Zone Mastery Progress Bar + 100% Zone Mastered Celebration + Floating Pickups
 *  3. Sprint / Dash Mode (Shift key or 1-click toggle) for snappy exploration across 337 zones
 *  4. Grand Level-Up Celebration Banner & Fanfare + 8 Scholar Ranks
 *  5. 24 Collectible Journey Medals with slide-in Trophy Toasts
 *  6. 3 Auto-Refreshing Dynamic Mini-Missions ("just one more!" loop)
 *  7. Blessings of Light Shop (spend Light Particles ✦ on permanent gameplay perks)
 *  8. 1-Click "Quick Duel" chain button on battle victory & hub drawer
 */
const GAME_JUICE = (() => {
  'use strict';
  if (typeof window === 'undefined') return null;

  const curLang = () => (typeof I18N !== 'undefined' && typeof I18N.lang === 'function' ? I18N.lang() : 'ja');
  const isEn = () => curLang() === 'en';
  const isGrc = () => curLang() === 'grc';
  const isCop = () => curLang() === 'cop';
  const T = (ja, en, grc, cop) => {
    const l = curLang();
    return l === 'cop' ? (cop || en) : l === 'grc' ? (grc || en) : l === 'en' ? en : ja;
  };
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => (typeof escapeHTML === 'function' ? escapeHTML(s) : String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  // =========================================================================
  // 1. PERSISTENT STATE (stored in state.juice via normaliseSave)
  // =========================================================================
  const DEFAULT_JUICE = () => ({
    dashOn: false,
    quickInsights: 0,
    battleWins: 0,
    perfectWins: 0,
    talkedNpcs: [],
    masteredZones: [],
    medals: [],
    blessings: {},       // { lamp, sandals, flame, amulet, caravan }
    missions: [],        // 3 active mission slots: { id, kind, target, start, rewardExp, rewardLight, rewardCoin }
    missionsDone: 0,
    langTried: { ja: false, en: false, grc: false, cop: false },
  });

  function getJ() {
    if (typeof state === 'undefined' || !state) return DEFAULT_JUICE();
    if (!state.juice || typeof state.juice !== 'object') state.juice = DEFAULT_JUICE();
    const j = state.juice;
    if (!Array.isArray(j.talkedNpcs)) j.talkedNpcs = [];
    if (!Array.isArray(j.masteredZones)) j.masteredZones = [];
    if (!Array.isArray(j.medals)) j.medals = [];
    if (!j.blessings || typeof j.blessings !== 'object') j.blessings = {};
    if (!Array.isArray(j.missions)) j.missions = [];
    if (!j.langTried || typeof j.langTried !== 'object') j.langTried = { ja: false, en: false, grc: false, cop: false };
    j.quickInsights = Number(j.quickInsights) || 0;
    j.battleWins = Number(j.battleWins) || 0;
    j.perfectWins = Number(j.perfectWins) || 0;
    j.missionsDone = Number(j.missionsDone) || 0;
    return j;
  }

  const _origNormaliseSave = window.normaliseSave;
  if (typeof _origNormaliseSave === 'function') {
    window.normaliseSave = function (raw) {
      const st = _origNormaliseSave.apply(this, arguments);
      const src = raw && raw.juice && typeof raw.juice === 'object' ? raw.juice : {};
      const clean = DEFAULT_JUICE();
      clean.dashOn = !!src.dashOn;
      clean.quickInsights = Math.max(0, Math.min(99999, Math.round(Number(src.quickInsights) || 0)));
      clean.battleWins = Math.max(0, Math.min(99999, Math.round(Number(src.battleWins) || 0)));
      clean.perfectWins = Math.max(0, Math.min(99999, Math.round(Number(src.perfectWins) || 0)));
      clean.missionsDone = Math.max(0, Math.min(99999, Math.round(Number(src.missionsDone) || 0)));
      if (Array.isArray(src.talkedNpcs)) clean.talkedNpcs = [...new Set(src.talkedNpcs.filter(x => typeof x === 'string'))].slice(0, 1500);
      if (Array.isArray(src.masteredZones)) clean.masteredZones = [...new Set(src.masteredZones.filter(x => typeof x === 'string'))].slice(0, 500);
      if (Array.isArray(src.medals)) clean.medals = [...new Set(src.medals.filter(x => typeof x === 'string'))].slice(0, 100);
      if (src.blessings && typeof src.blessings === 'object') {
        for (const k of ['lamp', 'sandals', 'flame', 'amulet', 'caravan']) {
          if (src.blessings[k]) clean.blessings[k] = true;
        }
      }
      if (Array.isArray(src.missions)) {
        clean.missions = src.missions.filter(m => m && typeof m.kind === 'string' && Number(m.target) > 0).slice(0, 3);
      }
      if (src.langTried && typeof src.langTried === 'object') {
        clean.langTried = { ja: !!src.langTried.ja, en: !!src.langTried.en, grc: !!src.langTried.grc, cop: !!src.langTried.cop };
      }
      st.juice = clean;
      return st;
    };
  }

  // =========================================================================
  // 2. WEB AUDIO JUICE SYNTHESIZER (Rich harmonic chimes, rising combo scale)
  // =========================================================================
  let audioCtx = null;
  function getAudio() {
    if (typeof state !== 'undefined' && state && state.soundEnabled === false) return null;
    try {
      if (typeof ensureAudio === 'function') {
        const c = ensureAudio();
        if (c) return c;
      }
    } catch {}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch { return null; }
  }

  function playChord(freqs, step = 0.055, dur = 0.32, vol = 0.09, wave = 'triangle') {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(f, now + idx * step);
        g.gain.setValueAtTime(0.0001, now + idx * step);
        g.gain.linearRampToValueAtTime(vol, now + idx * step + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * step + dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + idx * step);
        osc.stop(now + idx * step + dur + 0.04);
      });
    } catch {}
  }

  // Rising pentatonic combo chime: climbs in pitch with streak!
  const COMBO_SEMITONES = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  function sfxComboHit(streak, isQuick, isFever) {
    const idx = Math.min(Math.max(0, (streak || 1) - 1), COMBO_SEMITONES.length - 1);
    const root = 440 * Math.pow(2, COMBO_SEMITONES[idx] / 12);
    playChord([root, root * 1.25, root * 1.5], 0.045, 0.28, isFever ? 0.11 : 0.085, 'triangle');
    if (isQuick) {
      setTimeout(() => playChord([root * 1.5, root * 2.0, root * 2.5], 0.035, 0.24, 0.075, 'sine'), 130);
    }
    if (streak === 3 || streak === 5 || streak === 8 || streak === 12) {
      setTimeout(() => playChord([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.045, 0.42, 0.095, 'sine'), 240);
    }
  }
  function sfxMedal() { playChord([587.33, 739.99, 880, 1174.66, 1479.98], 0.055, 0.45, 0.095, 'sine'); }
  function sfxLevelUp() { playChord([392, 493.88, 587.33, 783.99, 987.77, 1174.66], 0.06, 0.55, 0.11, 'triangle'); }
  function sfxZoneMaster() { playChord([523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98], 0.06, 0.6, 0.105, 'sine'); }
  function sfxShield() { playChord([659.25, 880, 1318.5], 0.04, 0.35, 0.09, 'sine'); }
  function sfxBlessing() { playChord([440, 554.37, 659.25, 880, 1108.73], 0.05, 0.45, 0.1, 'sine'); }

  // =========================================================================
  // 3. 60FPS FULL-SCREEN PARTICLE & FLOATING CALLOUT ENGINE
  // =========================================================================
  let fxCanvas = null, fxCtx = null, fxRaf = 0;
  const particles = [];
  const floaters = [];

  function ensureFxCanvas() {
    if (fxCanvas && fxCanvas.isConnected) return fxCtx;
    fxCanvas = document.createElement('canvas');
    fxCanvas.id = 'gjFxCanvas';
    fxCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(fxCanvas);
    fxCtx = fxCanvas.getContext('2d');
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      fxCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    return fxCtx;
  }

  function spawnBurst(x, y, count = 24, palette = ['#f6d57a', '#fff1b8', '#e5a94c', '#69d4c0']) {
    if (reduceMotion()) return;
    ensureFxCanvas();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = 2.2 + Math.random() * 5.8;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.8,
        g: 0.14 + Math.random() * 0.06,
        size: 2.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        decay: 0.016 + Math.random() * 0.014,
        color: palette[i % palette.length],
        shape: i % 3 === 0 ? 'diamond' : 'rect',
      });
    }
    kickFxLoop();
  }

  function spawnConfetti(count = 60) {
    if (reduceMotion()) return;
    ensureFxCanvas();
    const w = window.innerWidth;
    const cols = ['#f6d57a', '#fff2c2', '#e09644', '#63d2be', '#e87962', '#a8d5f7'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: -10 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 3.8,
        vy: 2.0 + Math.random() * 4.2,
        g: 0.075,
        size: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: 0.007 + Math.random() * 0.006,
        color: cols[i % cols.length],
        shape: 'rect',
      });
    }
    kickFxLoop();
  }

  function spawnFloat(text, x, y, color = '#ffe596', size = 18) {
    if (!text) return;
    ensureFxCanvas();
    floaters.push({
      text, x, y,
      vy: reduceMotion() ? -0.35 : -1.25,
      life: 1,
      decay: reduceMotion() ? 0.022 : 0.015,
      color, size,
    });
    kickFxLoop();
  }

  function kickFxLoop() {
    if (fxRaf) return;
    const tick = () => {
      if (!fxCtx || (!particles.length && !floaters.length)) {
        if (fxCtx && fxCanvas) fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        fxRaf = 0;
        return;
      }
      fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985; p.rot += p.vrot; p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.fillStyle = p.color;
        if (p.shape === 'diamond') {
          fxCtx.beginPath();
          fxCtx.moveTo(0, -p.size); fxCtx.lineTo(p.size * 0.7, 0); fxCtx.lineTo(0, p.size); fxCtx.lineTo(-p.size * 0.7, 0);
          fxCtx.closePath(); fxCtx.fill();
        } else {
          fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        fxCtx.restore();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const f = floaters[i];
        f.y += f.vy; f.vy *= 0.975; f.life -= f.decay;
        if (f.life <= 0) { floaters.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = Math.min(1, f.life * 1.4);
        fxCtx.font = `700 ${f.size}px system-ui, -apple-system, sans-serif`;
        fxCtx.textAlign = 'center';
        fxCtx.lineWidth = 4;
        fxCtx.strokeStyle = 'rgba(10, 18, 18, 0.85)';
        fxCtx.strokeText(f.text, f.x, f.y);
        fxCtx.fillStyle = f.color;
        fxCtx.fillText(f.text, f.x, f.y);
        fxCtx.restore();
      }
      fxRaf = requestAnimationFrame(tick);
    };
    fxRaf = requestAnimationFrame(tick);
  }

  // =========================================================================
  // 4. CATALOGS: RANKS, BLESSINGS, MEDALS & DYNAMIC MISSIONS
  // =========================================================================
  const RANKS = [
    { pts: 0,    ja: '見習い書記',       en: 'Apprentice Scribe',               grc: 'Μαθητὴς Γραμματεύς',            cop: 'Ⲙⲁⲑⲏⲧⲏⲥ ⲛ̄ⲅⲣⲁⲙⲙⲁⲧⲉⲩⲥ',         icon: '🪶' },
    { pts: 80,   ja: '旅の聴聞者',       en: 'Wandering Hearer',                grc: 'Περιηγητὴς Ἀκροατής',           cop: 'Ⲣⲉϥⲥⲱⲧⲙ̄ ⲛ̄ⲧⲉϩⲓⲏ',             icon: '🧭' },
    { pts: 200,  ja: '史料の探究者',     en: 'Seeker of Sources',               grc: 'Ζητητὴς Μαρτυριῶν',             cop: 'Ⲣⲉϥϣⲓⲛⲉ ⲛ̄ⲛ̄ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ',       icon: '📜' },
    { pts: 400,  ja: '光の論客',         en: 'Debater of Light',                grc: 'Διαλεκτικὸς τοῦ Φωτός',         cop: 'Ⲣⲉϥϣⲁϫⲉ ⲙ̄ⲡⲟⲩⲟⲉⲓⲛ',            icon: '🔥' },
    { pts: 700,  ja: '諸国の記録官',     en: 'Chronicler of Realms',            grc: 'Χρονογράφος τῶν Ἐθνῶν',         cop: 'Ⲥⲁϩ ⲛ̄ⲛ̄ⲭⲱⲣⲁ',                 icon: '🏛️' },
    { pts: 1100, ja: '黄金の弁証家',     en: 'Golden Dialectician',             grc: 'Χρυσοῦς Διαλεκτικός',           cop: 'Ⲥⲟⲫⲟⲥ ⲛ̄ⲛⲟⲩⲃ',                 icon: '⚖️' },
    { pts: 1600, ja: 'アレクサンドリアの賢者', en: 'Sage of Alexandria',        grc: 'Σοφὸς Ἀλεξανδρείας',            cop: 'Ⲡⲥⲟⲫⲟⲥ ⲛ̄Ⲣⲁⲕⲟⲧⲉ',              icon: '🌟' },
    { pts: 2300, ja: '古代末期の碩学',   en: 'Grand Scholar of Late Antiquity', grc: 'Μέγας Πολυμαθὴς τῆς Ἀρχαιότητος', cop: 'Ⲡⲛⲟϭ ⲛ̄ⲥⲁϩ ⲛ̄ⲧⲁⲣⲭⲁⲓⲟⲧⲏⲥ',     icon: '👑' },
  ];

  const BLESSINGS = [
    {
      id: 'lamp', icon: '📜', cost: 80,
      ja: '速読の灯', en: 'Lamp of Swift Reading', grc: 'Λύχνος Ταχείας Ἀναγνώσεως', cop: 'Ⲡϩⲏⲃⲥ̄ ⲙ̄ⲡⲱϣ ⲛ̄ϭⲉⲡⲏ',
      descJa: '早押し閃き判定を 8秒→12秒 に延長し、閃きボーナス +50%',
      descEn: 'Extends Quick Insight window from 8s to 12s & boosts speed bonus +50%',
      descGrc: 'Παρατείνει τὸν χρόνον ἀγχινοίας ἀπὸ 8 εἰς 12 δευτ. καὶ αὐξάνει τὸ δῶρον +50%',
      descCop: 'Ϥⲟⲩⲱϣⲥ̄ ⲙ̄ⲡⲉⲟⲩⲟⲉⲓϣ ⲛ̄ϭⲉⲡⲏ ϫⲓⲛ 8 ϣⲁ 12 ⲇⲉⲩⲧ. ⲁⲩⲱ ϥⲧⲁϣⲟ ⲙ̄ⲡⲧⲁⲉⲓⲟ +50%',
    },
    {
      id: 'sandals', icon: '🧭', cost: 100,
      ja: '旅人の健脚', en: "Strider's Sandals", grc: 'Σανδάλια τοῦ Ὁδοιπόρου', cop: 'Ⲛⲧⲟⲟⲩⲉ ⲙ̄ⲡⲣⲉϥⲙⲟⲟϣⲉ',
      descJa: '駆け足移動をさらに高速化（超快足）＆ 発見時の光粒子 +15%',
      descEn: 'Unlocks Turbo Dash speed & grants +15% Light Particles on discoveries',
      descGrc: 'Ταχυτέρα πορεία δρόμου καὶ +15% μόρια φωτὸς ἐν ταῖς εὑρέσεσιν',
      descCop: 'Ⲡⲱⲧ ϩⲛ̄ ⲟⲩϭⲉⲡⲏ ⲉⲙⲁⲧⲉ ⲙⲛ̄ +15% ⲛ̄ϣⲏⲙ ⲛ̄ⲟⲩⲟⲉⲓⲛ ϩⲛ̄ ⲛ̄ϭⲓⲛⲉ',
    },
    {
      id: 'flame', icon: '🔥', cost: 120,
      ja: '論勢の炎', en: 'Flame of Eloquence', grc: 'Φλὸξ Εὐγλωττίας', cop: 'Ⲡϣⲁϩ ⲙ̄ⲡϣⲁϫⲉ',
      descJa: '霊知高揚/フィーバー倍率を ×1.75 / ×2.5 に強化',
      descEn: 'Upgrades Insight Surge & Fever multipliers to ×1.75 / ×2.5 EXP & Light',
      descGrc: 'Αὐξάνει τοὺς πολλαπλασιαστὰς Γνώσεως εἰς ×1.75 / ×2.5',
      descCop: 'Ϥⲧⲁϣⲟ ⲛ̄ⲧϭⲟⲙ ⲙ̄ⲡⲥⲟⲟⲩⲛ ϣⲁ ×1.75 / ×2.5',
    },
    {
      id: 'amulet', icon: '💎', cost: 150,
      ja: '知恵の護符', en: 'Amulet of Insight', grc: 'Φυλακτήριον Σοφίας', cop: 'Ⲡⲫⲩⲗⲁⲕⲧⲏⲣⲓⲟⲛ ⲛ̄ⲧⲥⲟⲫⲓⲁ',
      descJa: '1回の論戦で1度だけ不正解時の連勝ストップを防ぐ「連勝ガード」',
      descEn: 'Streak Shield: protects your combo streak from 1 wrong answer per debate',
      descGrc: 'Ἀσπὶς σειρᾶς: φυλάττει τὰς συνεχεῖς ὀρθὰς ἅπαξ καθ᾽ ἑκάστην διάλεξιν',
      descCop: 'Ⲑⲩⲣⲱⲛ: ϥϩⲁⲣⲉϩ ⲉⲛⲉⲕϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲛ̄ⲟⲩⲥⲟⲡ ϩⲛ̄ ⲧⲇⲓⲁⲗⲉⲝⲓⲥ ⲧⲏⲣⲥ̄',
    },
    {
      id: 'caravan', icon: '🪙', cost: 180,
      ja: '隊商の縁', en: 'Caravan Favour', grc: 'Χάρις τῆς Συνοδίας', cop: 'Ⲧⲉⲭⲁⲣⲓⲥ ⲛ̄ⲧⲥⲩⲛⲟⲇⲓⲁ',
      descJa: '★★★完全勝利・エリア完全踏破ごとに旅費の金貨 +1 を追加獲得',
      descEn: 'Grants +1 bonus gold coin on every ★★★ perfect debate & Zone Mastery',
      descGrc: 'Χαρίζει +1 χρυσοῦν νόμισμα ἐπὶ πάσῃ ★★★ νίκῃ καὶ τελείᾳ ἐρεύνη τόπου',
      descCop: 'Ϥϯ +1 ⲛ̄ⲛⲟⲩⲃ ϩⲓϫⲛ̄ ϫⲣⲟ ⲛⲓⲙ ⲙⲛ̄ ★★★ ⲁⲩⲱ ϫⲱⲕ ⲛⲓⲙ ⲙ̄ⲡⲙⲁ',
    },
  ];

  function countPerfectStars() {
    if (typeof state === 'undefined' || !state?.bossRatings) return 0;
    return Object.values(state.bossRatings).filter(v => v >= 3).length;
  }
  function countLetters() {
    let n = 0;
    try {
      if (typeof state !== 'undefined' && Array.isArray(state?.houseCompleted)) n += state.houseCompleted.length;
      if (typeof LETTER_RELAY !== 'undefined' && typeof LETTER_RELAY.deliveredCount === 'function') n = Math.max(n, LETTER_RELAY.deliveredCount());
    } catch {}
    return n;
  }

  const MEDALS = [
    { id: 'disc_1',   icon: '🔍', reward: 20, ja: 'はじめの一歩',     en: 'First Discovery',          grc: 'Πρώτη Εὕρεσις',           cop: 'Ⲡϣⲟⲣⲡ̄ ⲛ̄ϭⲓⲛⲉ',            dJa: '史料を1つ発見する',           dEn: 'Discover 1 source',                  dGrc: 'Εὑρεῖν 1 μαρτυρίαν',                dCop: 'Ϭⲓⲛⲉ ⲛ̄1 ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ',            prog: () => (state.discoveredLandmarks?.length || 0), goal: 1 },
    { id: 'disc_10',  icon: '📜', reward: 35, ja: '碑文の収集家',     en: 'Collector of Inscriptions', grc: 'Συλλέκτης Ἐπιγραφῶν',    cop: 'Ⲣⲉϥⲥⲱⲟⲩϩ ⲛ̄ⲛ̄ⲥϩⲁⲓ',       dJa: '史料を10個発見する',          dEn: 'Discover 10 sources',                dGrc: 'Εὑρεῖν 10 μαρτυρίας',               dCop: 'Ϭⲓⲛⲉ ⲛ̄10 ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ',           prog: () => (state.discoveredLandmarks?.length || 0), goal: 10 },
    { id: 'disc_30',  icon: '📚', reward: 55, ja: '書庫の案内人',     en: 'Archivist of the East',    grc: 'Βιβλιοφύλαξ τῆς Ἀνατολῆς', cop: 'Ⲣⲉϥϩⲁⲣⲉϩ ⲉⲛ̄ϫⲱⲱⲙⲉ',      dJa: '史料を30個発見する',          dEn: 'Discover 30 sources',                dGrc: 'Εὑρεῖν 30 μαρτυρίας',               dCop: 'Ϭⲓⲛⲉ ⲛ̄30 ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ',           prog: () => (state.discoveredLandmarks?.length || 0), goal: 30 },
    { id: 'disc_75',  icon: '🏛️', reward: 90, ja: '大図書館の継承者', en: 'Heir of the Great Library', grc: 'Κληρονόμος τῆς Βιβλιοθήκης', cop: 'Ⲕⲗⲏⲣⲟⲛⲟⲙⲟⲥ ⲛ̄ⲧⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ', dJa: '史料を75個発見する',     dEn: 'Discover 75 sources',                dGrc: 'Εὑρεῖν 75 μαρτυρίας',               dCop: 'Ϭⲓⲛⲉ ⲛ̄75 ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ',           prog: () => (state.discoveredLandmarks?.length || 0), goal: 75 },
    { id: 'win_1',    icon: '⚔️', reward: 25, ja: '初論戦の勝者',     en: 'First Debate Won',         grc: 'Πρώτη Νίκη Διαλέξεως',    cop: 'Ⲡϣⲟⲣⲡ̄ ⲛ̄ϫⲣⲟ',            dJa: '論戦で1回勝利する',           dEn: 'Win 1 debate',                       dGrc: 'Νικῆσαι ἐν 1 διαλέξει',             dCop: 'Ϫⲣⲟ ϩⲛ̄ 1 ⲇⲓⲁⲗⲉⲝⲓⲥ',             prog: () => getJ().battleWins, goal: 1 },
    { id: 'win_10',   icon: '🛡️', reward: 50, ja: '百戦の弁論家',     en: 'Seasoned Debater',         grc: 'Δόκιμος Ῥήτωρ',           cop: 'Ⲣⲏⲧⲱⲣ ⲉⲧⲥⲟⲧⲡ̄',           dJa: '論戦で10回勝利する',          dEn: 'Win 10 debates',                     dGrc: 'Νικῆσαι ἐν 10 διαλέξεσιν',          dCop: 'Ϫⲣⲟ ϩⲛ̄ 10 ⲇⲓⲁⲗⲉⲝⲓⲥ',            prog: () => getJ().battleWins, goal: 10 },
    { id: 'str_3',    icon: '🔥', reward: 25, ja: '霊知高揚',         en: 'Insight Surge',            grc: 'Ὁρμὴ Γνώσεως',            cop: 'Ⲧϭⲟⲙ ⲙ̄ⲡⲥⲟⲟⲩⲛ',           dJa: '3問連続で正解する',           dEn: 'Reach a 3-answer streak',            dGrc: '3 συνεχεῖς ὀρθαὶ ἀποκρίσεις',       dCop: '3 ⲛ̄ϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲉⲩⲟⲩⲏϩ',       prog: () => (state.maxStreak || 0), goal: 3 },
    { id: 'str_5',    icon: '✨', reward: 40, ja: '霊知フィーバー',   en: 'Insight Fever',            grc: 'Ζῆλος Γνώσεως',           cop: 'Ⲡⲕⲱϩ ⲙ̄ⲡⲥⲟⲟⲩⲛ',           dJa: '5問連続で正解する',           dEn: 'Reach a 5-answer streak',            dGrc: '5 συνεχεῖς ὀρθαὶ ἀποκρίσεις',       dCop: '5 ⲛ̄ϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲉⲩⲟⲩⲏϩ',       prog: () => (state.maxStreak || 0), goal: 5 },
    { id: 'str_10',   icon: '🌟', reward: 70, ja: '不敗の論客',       en: 'Unbroken Chain',           grc: 'Ἀήττητος Σειρά',          cop: 'Ⲧⲙⲛ̄ⲧⲁⲧϫⲣⲟ',              dJa: '10問連続で正解する',          dEn: 'Reach a 10-answer streak',           dGrc: '10 συνεχεῖς ὀρθαὶ ἀποκρίσεις',      dCop: '10 ⲛ̄ϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲉⲩⲟⲩⲏϩ',      prog: () => (state.maxStreak || 0), goal: 10 },
    { id: 'str_20',   icon: '👑', reward: 120,ja: '光の宗師',         en: 'Master of Light',          grc: 'Διδάσκαλος τοῦ Φωτός',    cop: 'Ⲡⲥⲁϩ ⲙ̄ⲡⲟⲩⲟⲉⲓⲛ',          dJa: '20問連続で正解する',          dEn: 'Reach a 20-answer streak',           dGrc: '20 συνεχεῖς ὀρθαὶ ἀποκρίσεις',      dCop: '20 ⲛ̄ϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲉⲩⲟⲩⲏϩ',      prog: () => (state.maxStreak || 0), goal: 20 },
    { id: 'quick_3',  icon: '⚡', reward: 30, ja: '電光石火の閃き',   en: 'Quick Mind',               grc: 'Ἀγχίνοια',                cop: 'Ⲡϩⲏⲧ ⲛ̄ϭⲉⲡⲏ',             dJa: '閃き正解を3回決める',         dEn: 'Land 3 Quick Insight answers',       dGrc: '3 ταχεῖαι ὀρθαὶ ἀποκρίσεις',        dCop: '3 ⲛ̄ⲟⲩⲱϣⲃ̄ ⲛ̄ϭⲉⲡⲏ',              prog: () => getJ().quickInsights, goal: 3 },
    { id: 'quick_15', icon: '🌩️', reward: 65, ja: '即断の賢者',       en: 'Lightning Scholar',        grc: 'Ὀξύνους Σοφός',           cop: 'Ⲥⲟⲫⲟⲥ ⲛ̄ϭⲉⲡⲏ',            dJa: '閃き正解を15回決める',        dEn: 'Land 15 Quick Insight answers',      dGrc: '15 ταχεῖαι ὀρθαὶ ἀποκρίσεις',       dCop: '15 ⲛ̄ⲟⲩⲱϣⲃ̄ ⲛ̄ϭⲉⲡⲏ',             prog: () => getJ().quickInsights, goal: 15 },
    { id: 'perf_1',   icon: '⭐', reward: 40, ja: '完全論破',         en: 'Flawless Debate',          grc: 'Τελεία Διάλεξις',         cop: 'Ⲇⲓⲁⲗⲉⲝⲓⲥ ⲉⲧϫⲏⲕ',          dJa: '全問正解(★★★)で1勝する',     dEn: 'Win a debate with ★★★',             dGrc: 'Νικῆσαι μετὰ ★★★',                 dCop: 'Ϫⲣⲟ ⲙⲛ̄ ★★★',                    prog: () => Math.max(getJ().perfectWins, countPerfectStars()), goal: 1 },
    { id: 'perf_5',   icon: '🌠', reward: 85, ja: '五つ星の知性',     en: 'Five-Star Mastery',        grc: 'Πεντάκις Τέλειος',        cop: 'Ⲡϫⲱⲕ ⲛ̄ϯⲟⲩ',              dJa: '★★★評価を5回達成する',       dEn: 'Achieve 5 perfect ★★★ ratings',     dGrc: '5 νῖκαι μετὰ ★★★',                 dCop: '5 ⲛ̄ϫⲣⲟ ⲙⲛ̄ ★★★',                prog: () => Math.max(getJ().perfectWins, countPerfectStars()), goal: 5 },
    { id: 'seal_1',   icon: '🏺', reward: 35, ja: '第一の調査印',     en: 'First Survey Seal',        grc: 'Πρώτη Σφραγὶς Ἐρεύνης',   cop: 'Ⲧϣⲟⲣⲡ̄ ⲛ̄ⲥⲫⲣⲁⲅⲓⲥ',         dJa: '都市ボスを1人撃破する',       dEn: 'Earn 1 City Survey Seal',            dGrc: 'Λαβεῖν 1 Σφραγῖδα Ἐρεύνης',        dCop: 'Ϫⲓ 1 ⲥⲫⲣⲁⲅⲓⲥ ⲙ̄ⲡϣⲓⲛⲉ',           prog: () => (state.clearedNodes?.length || 0), goal: 1 },
    { id: 'seal_6',   icon: '🧭', reward: 75, ja: '西方宣教の半ば',   en: 'Halfway to Alexandria',    grc: 'Μέσον τῆς Ὁδοιπορίας',    cop: 'Ⲧⲙⲏⲧⲉ ⲛ̄ⲧⲉϩⲓⲏ',           dJa: '調査印を6つ集める',           dEn: 'Collect 6 City Survey Seals',        dGrc: 'Συλλέξαι 6 Σφραγῖδας Ἐρεύνης',     dCop: 'Ⲥⲱⲟⲩϩ ⲛ̄6 ⲥⲫⲣⲁⲅⲓⲥ',              prog: () => (state.clearedNodes?.length || 0), goal: 6 },
    { id: 'seal_13',  icon: '👑', reward: 200,ja: '十三都の踏破者',   en: 'Conqueror of 13 Cities',   grc: 'Περιηγητὴς τῶν ΙΓ΄ Πόλεων', cop: 'Ⲡϫⲱⲕ ⲛ̄ⲧ13 ⲙ̄ⲡⲟⲗⲓⲥ',     dJa: '全13都市の調査印を集める',  dEn: 'Collect all 13 City Survey Seals',   dGrc: 'Συλλέξαι πάσας τὰς 13 Σφραγῖδας',  dCop: 'Ⲥⲱⲟⲩϩ ⲛ̄ⲛ̄13 ⲥⲫⲣⲁⲅⲓⲥ ⲧⲏⲣⲟⲩ',     prog: () => (state.clearedNodes?.length || 0), goal: 13 },
    { id: 'talk_10',  icon: '💬', reward: 25, ja: '街角の聞き手',     en: 'Listener in the Agora',    grc: 'Ἀκροατὴς ἐν τῇ Ἀγορᾷ',    cop: 'Ⲣⲉϥⲥⲱⲧⲙ̄ ϩⲛ̄ ⲧⲁⲅⲟⲣⲁ',     dJa: '10人の人々と会話する',        dEn: 'Speak with 10 different people',     dGrc: 'Διαλεχθῆναι μετὰ 10 ἀνθρώπων',     dCop: 'Ϣⲁϫⲉ ⲙⲛ̄ 10 ⲣⲱⲙⲉ',               prog: () => getJ().talkedNpcs.length, goal: 10 },
    { id: 'talk_35',  icon: '🗣️', reward: 60, ja: '諸民族の対話者',   en: 'Voice of Many Peoples',    grc: 'Φωνὴ Πολλῶν Ἐθνῶν',       cop: 'Ⲧⲉⲥⲙⲏ ⲛ̄ϩⲁϩ ⲛ̄ⲗⲁⲟⲥ',      dJa: '35人の人々と会話する',        dEn: 'Speak with 35 different people',     dGrc: 'Διαλεχθῆναι μετὰ 35 ἀνθρώπων',     dCop: 'Ϣⲁϫⲉ ⲙⲛ̄ 35 ⲣⲱⲙⲉ',               prog: () => getJ().talkedNpcs.length, goal: 35 },
    { id: 'visit_5',  icon: '🗺️', reward: 30, ja: '旅路の始まり',     en: 'Roads of Antiquity',       grc: 'Ὁδοὶ τῆς Ἀρχαιότητος',    cop: 'Ⲛⲉϩⲓⲟⲟⲩⲉ ⲛ̄ⲁⲣⲭⲁⲓⲟⲛ',      dJa: '5つのエリアを訪れる',         dEn: 'Visit 5 different locations',        dGrc: 'Ἐπισκέψασθαι 5 τόπους',            dCop: 'Ⲃⲱⲕ ⲉ5 ⲙⲁ',                       prog: () => (state.visitedZones?.length || 0), goal: 5 },
    { id: 'visit_20', icon: '⛵', reward: 70, ja: '地中海の大旅行家', en: 'Grand Traveller',          grc: 'Μέγας Περιηγητής',        cop: 'Ⲡⲛⲟϭ ⲛ̄ⲣⲉϥⲙⲟⲟϣⲉ',         dJa: '20のエリアを訪れる',          dEn: 'Visit 20 different locations',       dGrc: 'Ἐπισκέψασθαι 20 τόπους',           dCop: 'Ⲃⲱⲕ ⲉ20 ⲙⲁ',                      prog: () => (state.visitedZones?.length || 0), goal: 20 },
    { id: 'zmas_1',   icon: '🎯', reward: 40, ja: 'エリア完全踏破',   en: 'Zone Mastered',            grc: 'Τελεία Ἔρευνα Τόπου',     cop: 'Ⲡϫⲱⲕ ⲙ̄ⲡⲙⲁ',              dJa: '1エリアの全史料を発見する',   dEn: 'Master 100% of sources in 1 zone',   dGrc: 'Εὑρεῖν πάσας τὰς μαρτυρίας 1 τόπου', dCop: 'Ϭⲓⲛⲉ ⲛ̄ⲛ̄ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ ⲧⲏⲣⲟⲩ ⲛ̄1 ⲙⲁ', prog: () => getJ().masteredZones.length, goal: 1 },
    { id: 'zmas_5',   icon: '🏆', reward: 95, ja: '徹底調査の達人',   en: 'Master Surveyor',          grc: 'Δόκιμος Ἐρευνητής',       cop: 'Ⲣⲉϥϣⲓⲛⲉ ⲉⲧϫⲏⲕ',           dJa: '5エリアの全史料を発見する',   dEn: 'Master 100% of sources in 5 zones',  dGrc: 'Εὑρεῖν πάσας τὰς μαρτυρίας 5 τόπων', dCop: 'Ϭⲓⲛⲉ ⲛ̄ⲛ̄ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ ⲧⲏⲣⲟⲩ ⲛ̄5 ⲙⲁ', prog: () => getJ().masteredZones.length, goal: 5 },
    { id: 'biling',   icon: '🌐', reward: 30, ja: '多言語の書記',     en: 'Polyglot Scribe',          grc: 'Πολύγλωσσος Γραμματεύς',  cop: 'Ⲥⲁϩ ⲛ̄ϩⲁϩ ⲛ̄ⲁⲥⲡⲉ',        dJa: '複数の言語で遊ぶ',            dEn: 'Play in 2 or more languages',        dGrc: 'Παῖξαι ἐν δυσὶν ἢ πλείοσι γλώσσαις', dCop: 'Ⲥⲱⲃⲉ ϩⲛ̄ ⲥⲛ̄ⲧⲉ ⲛ̄ⲁⲥⲡⲉ',           prog: () => ((getJ().langTried.ja ? 1 : 0) + (getJ().langTried.en ? 1 : 0) + (getJ().langTried.grc ? 1 : 0) + (getJ().langTried.cop ? 1 : 0)), goal: 2 },
  ];

  const MISSION_TEMPLATES = [
    { kind: 'discover', baseStep: 2, exp: 45, light: 25, coin: 0, ja: n => `史料をあと ${n} つ発見する`,         en: n => `Discover ${n} more sources`,         grc: n => `Εὑρεῖν ἔτι ${n} μαρτυρίας`,         cop: n => `Ϭⲓⲛⲉ ⲛ̄ⲕⲉ ${n} ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ` },
    { kind: 'talk',     baseStep: 3, exp: 40, light: 25, coin: 0, ja: n => `新しい人物と ${n} 人話す`,          en: n => `Speak with ${n} new people`,         grc: n => `Διαλεχθῆναι μετὰ ${n} νέων ἀνθρώπων`, cop: n => `Ϣⲁϫⲉ ⲙⲛ̄ ${n} ⲣⲱⲙⲉ ⲛ̄ⲃⲣ̄ⲣⲉ` },
    { kind: 'correct',  baseStep: 4, exp: 50, light: 30, coin: 0, ja: n => `論戦で合計 ${n} 問正解する`,        en: n => `Answer ${n} debate questions right`, grc: n => `Ἀποκριθῆναι ὀρθῶς εἰς ${n} ἐρωτήσεις`, cop: n => `Ⲟⲩⲱϣⲃ̄ ϩⲛ̄ ⲟⲩⲙⲉ ⲉ${n} ϣⲓⲛⲉ` },
    { kind: 'quick',    baseStep: 2, exp: 55, light: 35, coin: 0, ja: n => `早押し「閃き」正解を ${n} 回決める`, en: n => `Land ${n} Quick Insight answers`,    grc: n => `Κατορθῶσαι ${n} ταχείας ὀρθάς`,       cop: n => `Ⲟⲩⲱϣⲃ̄ ⲛ̄ϭⲉⲡⲏ ⲛ̄${n} ⲥⲟⲡ` },
    { kind: 'visit',    baseStep: 2, exp: 45, light: 30, coin: 0, ja: n => `新しいエリアを ${n} か所訪れる`,     en: n => `Visit ${n} new locations`,           grc: n => `Ἐπισκέψασθαι ${n} νέους τόπους`,     cop: n => `Ⲃⲱⲕ ⲉ${n} ⲙⲁ ⲛ̄ⲃⲣ̄ⲣⲉ` },
    { kind: 'win',      baseStep: 1, exp: 65, light: 35, coin: 1, ja: n => `論戦で ${n} 回勝利する`,            en: n => `Win ${n} debate${n > 1 ? 's' : ''}`, grc: n => `Νικῆσαι ἐν ${n} διαλέξει`,           cop: n => `Ϫⲣⲟ ϩⲛ̄ ${n} ⲇⲓⲁⲗⲉⲝⲓⲥ` },
    { kind: 'perfect',  baseStep: 1, exp: 80, light: 45, coin: 1, ja: n => `全問正解(★★★)で ${n} 回勝利する`,   en: n => `Win ${n} debate with ★★★`,          grc: n => `Νικῆσαι ${n} φορὰν μετὰ ★★★`,         cop: n => `Ϫⲣⲟ ${n} ⲥⲟⲡ ⲙⲛ̄ ★★★` },
  ];

  function metricFor(kind) {
    const j = getJ();
    switch (kind) {
      case 'discover': return state.discoveredLandmarks?.length || 0;
      case 'talk': return j.talkedNpcs.length;
      case 'correct': return state.totalCorrect || 0;
      case 'quick': return j.quickInsights;
      case 'visit': return state.visitedZones?.length || 0;
      case 'win': return j.battleWins;
      case 'perfect': return j.perfectWins;
      default: return 0;
    }
  }

  function ensureMissions() {
    if (typeof state === 'undefined' || !state) return;
    const j = getJ();
    const activeKinds = new Set(j.missions.map(m => m.kind));
    let safety = 0;
    while (j.missions.length < 3 && safety++ < 20) {
      const pool = MISSION_TEMPLATES.filter(t => !activeKinds.has(t.kind));
      const pick = pool[(j.missionsDone + j.missions.length + safety) % pool.length] || MISSION_TEMPLATES[0];
      const scale = 1 + Math.floor(j.missionsDone / 6);
      const step = pick.kind === 'win' || pick.kind === 'perfect' ? 1 : Math.min(pick.baseStep * scale, pick.baseStep + 4);
      const start = metricFor(pick.kind);
      j.missions.push({
        id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        kind: pick.kind,
        start,
        target: step,
        rewardExp: pick.exp + Math.min(40, j.missionsDone * 4),
        rewardLight: pick.light + Math.min(30, j.missionsDone * 3),
        rewardCoin: pick.coin,
      });
      activeKinds.add(pick.kind);
    }
  }

  function scholarScore() {
    if (typeof state === 'undefined' || !state) return 0;
    const j = getJ();
    return (
      (state.discoveredLandmarks?.length || 0) * 10 +
      (state.clearedNodes?.length || 0) * 80 +
      (state.totalCorrect || 0) * 4 +
      j.medals.length * 35 +
      j.masteredZones.length * 30 +
      j.missionsDone * 20
    );
  }
  function currentRank() {
    const sc = scholarScore();
    let r = RANKS[0], next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (sc >= RANKS[i].pts) { r = RANKS[i]; next = RANKS[i + 1] || null; }
    }
    return { rank: r, next, score: sc };
  }

  // =========================================================================
  // 5. TOAST BANNER QUEUE (Medal Unlock / Mission Complete / Level Up / Zone Mastery)
  // =========================================================================
  const bannerQueue = [];
  let bannerShowing = false;
  function pushBanner(kind, icon, eyebrow, title, sub) {
    bannerQueue.push({ kind, icon, eyebrow, title, sub });
    if (!bannerShowing) nextBanner();
  }
  function nextBanner() {
    if (!bannerQueue.length) { bannerShowing = false; return; }
    bannerShowing = true;
    const item = bannerQueue.shift();
    let el = document.getElementById('gjBanner');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gjBanner';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('data-no-i18n', '');
      el.setAttribute('data-no-furigana', '');
      document.body.appendChild(el);
    }
    el.className = 'gjBanner gjBanner--' + item.kind;
    el.innerHTML = `<span class="gjBannerIcon" aria-hidden="true">${item.icon}</span><div class="gjBannerText"><small>${esc(item.eyebrow)}</small><strong>${esc(item.title)}</strong>${item.sub ? `<span>${esc(item.sub)}</span>` : ''}</div>`;
    void el.offsetWidth;
    el.classList.add('is-in');
    setTimeout(() => {
      el.classList.remove('is-in');
      setTimeout(nextBanner, 280);
    }, item.kind === 'level' || item.kind === 'zone' ? 3200 : 2700);
  }

  function grantCoins(n) {
    if (!n || typeof state === 'undefined' || !state?.wallet) return;
    const isEast = ['ctesiphon', 'karkha', 'dura'].includes(state.selectedNodeId || '');
    if (isEast) state.wallet.dinar = (state.wallet.dinar || 0) + n;
    else state.wallet.aureus = (state.wallet.aureus || 0) + n;
  }

  function checkProgressAndRewards() {
    if (typeof state === 'undefined' || !state) return;
    const j = getJ();
    let changed = false;

    // 1. Check 24 Medals
    for (const m of MEDALS) {
      if (j.medals.includes(m.id)) continue;
      if (m.prog() >= m.goal) {
        j.medals.push(m.id);
        state.lightParticles = (state.lightParticles || 0) + m.reward;
        if (typeof window.grantPartyExp === 'function') window.grantPartyExp(Math.round(m.reward * 0.8));
        sfxMedal();
        spawnBurst(window.innerWidth * 0.5, 92, 26);
        pushBanner('medal', m.icon, T('勲章を獲得！', 'MEDAL UNLOCKED!', 'ΣΤΕΦΑΝΟΣ ΕΛΗΦΘΗ!', 'ⲠⲔⲖⲞⲘ ⲀϤϢⲰⲠⲈ!'), T(m.ja, m.en, m.grc, m.cop), `+${m.reward} ✦`);
        changed = true;
      }
    }

    // 2. Check 3 Active Mini-Missions
    ensureMissions();
    for (let i = j.missions.length - 1; i >= 0; i--) {
      const m = j.missions[i];
      const cur = metricFor(m.kind) - m.start;
      if (cur >= m.target) {
        const tpl = MISSION_TEMPLATES.find(t => t.kind === m.kind);
        j.missions.splice(i, 1);
        j.missionsDone += 1;
        state.lightParticles = (state.lightParticles || 0) + m.rewardLight;
        if (m.rewardCoin) grantCoins(m.rewardCoin);
        if (typeof window.grantPartyExp === 'function') window.grantPartyExp(m.rewardExp);
        sfxMedal();
        spawnBurst(window.innerWidth * 0.5, 110, 22, ['#69d4c0', '#f6d57a', '#fff4cc']);
        const rStr = `+${m.rewardExp} EXP · +${m.rewardLight} ✦` + (m.rewardCoin ? ` · +${m.rewardCoin} 🪙` : '');
        const mLabel = tpl ? (isCop() ? tpl.cop(m.target) : isGrc() ? tpl.grc(m.target) : isEn() ? tpl.en(m.target) : tpl.ja(m.target)) : '';
        pushBanner('mission', '🎯', T('旅の目標を達成！', 'GOAL COMPLETE!', 'ΣΤΟΧΟΣ ΕΠΛΗΡΩΘΗ!', 'ⲠⲤⲔⲞⲠⲞⲤ ⲀϤϪⲰⲔ!'), mLabel, rStr);
        changed = true;
      }
    }
    ensureMissions();

    if (changed) {
      try { if (typeof saveState === 'function') saveState(); } catch {}
      try { if (typeof renderHUD === 'function') renderHUD(); } catch {}
    }
    updateZoneMasteryBar();
    updateHubBadge();
    if (drawerOpen) renderDrawer();
  }

  // =========================================================================
  // 6. WRAPPED GAME HOOKS (Zero-conflict additive layers)
  // =========================================================================

  // A. Sprint / Dash Mode (Shift key OR 1-click toggle)
  let shiftHeld = false;
  window.addEventListener('keydown', e => { if (e.key === 'Shift') shiftHeld = true; });
  window.addEventListener('keyup', e => { if (e.key === 'Shift') shiftHeld = false; });
  window.addEventListener('blur', () => { shiftHeld = false; });

  const _origFieldStepMs = window.fieldStepMs;
  if (typeof _origFieldStepMs === 'function') {
    window.fieldStepMs = function () {
      const base = _origFieldStepMs.apply(this, arguments);
      const j = getJ();
      if (shiftHeld || j.dashOn) {
        return j.blessings.sandals ? 82 : 98;
      }
      return base;
    };
  }

  // B. Level-Up Fanfare & Banner on grantPartyExp
  let inJuiceExp = false;
  const _origGrantPartyExp = window.grantPartyExp;
  if (typeof _origGrantPartyExp === 'function') {
    window.grantPartyExp = function (baseAmount) {
      const lead = typeof getLeadMember === 'function' ? getLeadMember() : null;
      const prevLv = lead ? lead.lv : 0;
      const leveled = _origGrantPartyExp.apply(this, arguments);
      if (leveled && lead && lead.lv > prevLv) {
        const leadName = curLang() !== 'ja' && typeof I18N !== 'undefined' && typeof I18N.t === 'function' ? I18N.t(lead.name) : lead.name;
        sfxLevelUp();
        spawnConfetti(48);
        pushBanner(
          'level', '⬆️',
          T('レベルアップ！', 'LEVEL UP!', 'ΑΝΑΒΑΣΙΣ ΒΑΘΜΟΥ!', 'ⲀϤⲂⲰⲔ ⲈϨⲢⲀⲒ!'),
          `${leadName}  Lv.${prevLv} → Lv.${lead.lv}`,
          T('最大HP上昇＆全回復！', 'Max HP Up & Full Recovery!', 'Μέγιστον HP ηὐξήθη καὶ τελεία ἴασις!', 'ⲀⲡHP ⲁⲓⲁⲓ ⲁⲩⲱ ⲁϥⲗⲟ ⲧⲏⲣϥ̄!')
        );
      }
      return leveled;
    };
  }

  // C. Battle Fever, Quick Insight Speed Bonus, Streak Shield & Floating Juice!
  let questionShownAt = performance.now();
  let shieldUsedThisBattle = false;
  let quickTickTimer = null;

  function stopQuickTimer() {
    if (quickTickTimer) { clearInterval(quickTickTimer); quickTickTimer = null; }
  }

  function startQuickTimer() {
    stopQuickTimer();
    quickTickTimer = setInterval(() => {
      const b = state?.battle;
      if (!b || b.finished || b.answeredCurrent || (state.currentTab && state.currentTab !== 'battle')) { stopQuickTimer(); updateBattleFeverUI(); return; }
      const limit = getJ().blessings.lamp ? 12.0 : 8.0;
      const elapsed = (performance.now() - questionShownAt) / 1000;
      if (elapsed >= limit) { stopQuickTimer(); }
      updateBattleFeverUI();
    }, 200);
  }

  function resetBattleJuice() {
    questionShownAt = performance.now();
    shieldUsedThisBattle = false;
    updateBattleFeverUI();
    startQuickTimer();
  }

  function onBattleFinished(b) {
    if (!b || !b.finished) return;
    stopQuickTimer();
    if (!b._gjCounted) {
      b._gjCounted = true;
      const j = getJ();
      if (b.outcome === 'win') {
        j.battleWins += 1;
        const perfect = (b.correctInBattle || 0) >= b.questions.length;
        if (perfect) {
          j.perfectWins += 1;
          spawnConfetti(55);
          if (j.blessings.caravan) {
            grantCoins(1);
            spawnFloat(T('🪙 隊商の縁：金貨 +1', '🪙 Caravan Favour: +1 Coin', '🪙 Χάρις Συνοδίας: +1 Χρυσοῦς', '🪙 Ⲧⲉⲭⲁⲣⲓⲥ: +1 Ⲛⲟⲩⲃ'), window.innerWidth * 0.5, window.innerHeight * 0.34, '#ffe17d', 18);
          }
        } else {
          spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.4, 30);
        }
      }
      checkProgressAndRewards();
    }
    updateBattleFeverUI();
    setTimeout(injectQuickDuelButton, 40);
  }

  for (const fn of ['startNodeBattle', 'startWildOrTrainerBattle', 'startFreePracticeQuiz', 'startReview']) {
    const orig = window[fn];
    if (typeof orig === 'function') {
      window[fn] = function () {
        const res = orig.apply(this, arguments);
        resetBattleJuice();
        return res;
      };
    }
  }

  const _origHandleAnswerChoice = window.handleAnswerChoice;
  if (typeof _origHandleAnswerChoice === 'function') {
    window.handleAnswerChoice = function (choiceIdx) {
      const b = state?.battle;
      const pending = !!(b && !b.answeredCurrent && !b.finished);
      const prevStreak = state?.currentStreak || 0;
      const elapsedSec = (performance.now() - questionShownAt) / 1000;
      const j = getJ();

      const res = _origHandleAnswerChoice.apply(this, arguments);

      if (pending && state?.battle === b && b.answeredCurrent) {
        const q = b.questions[b.currentIndex];
        const correct = b.selectedChoice === q.answer;
        const cx = window.innerWidth * 0.5;
        const cy = window.innerHeight * 0.38;

        if (correct) {
          const streak = state.currentStreak || 1;
          const quickWinSec = j.blessings.lamp ? 12.0 : 8.0;
          const isQuick = elapsedSec <= quickWinSec;
          const isFever = streak >= 5;
          const isSurge = streak >= 3;

          // Multiplier bonus (Flame of Eloquence enhances it!)
          let bonusExp = 0, bonusLight = 0;
          if (isFever) {
            const mult = j.blessings.flame ? 1.5 : 1.0;
            bonusExp += Math.round(18 * mult);
            bonusLight += Math.round(14 * mult);
          } else if (isSurge) {
            const mult = j.blessings.flame ? 1.25 : 1.0;
            bonusExp += Math.round(10 * mult);
            bonusLight += Math.round(8 * mult);
          }
          if (isQuick) {
            j.quickInsights += 1;
            const qMult = j.blessings.lamp ? 1.5 : 1.0;
            bonusExp += Math.round(15 * qMult);
            bonusLight += Math.round(12 * qMult);
          }

          if (bonusLight) state.lightParticles = (state.lightParticles || 0) + bonusLight;
          if (bonusExp && typeof window.grantPartyExp === 'function' && !inJuiceExp) {
            inJuiceExp = true;
            try { window.grantPartyExp(bonusExp); } finally { inJuiceExp = false; }
          }

          sfxComboHit(streak, isQuick, isFever);
          spawnBurst(cx, cy, isFever ? 38 : isQuick ? 26 : 16,
            isFever ? ['#ffe17d', '#fff7d4', '#ff9f43', '#63d2be'] : ['#f6d57a', '#fff2c2', '#69d4c0']);

          if (isQuick) {
            spawnFloat(T(`⚡ 閃き！ (${elapsedSec.toFixed(1)}s)`, `⚡ QUICK INSIGHT! (${elapsedSec.toFixed(1)}s)`, `⚡ ἈΓΧΙΝΟΙΑ! (${elapsedSec.toFixed(1)}s)`, `⚡ Ⲛ̄ϬⲈⲠⲎ! (${elapsedSec.toFixed(1)}s)`), cx, cy - 34, '#7bf2dc', 20);
          }
          if (isFever) {
            spawnFloat(T(`✨ 霊知フィーバー ×${streak}！`, `✨ INSIGHT FEVER ×${streak}!`, `✨ ΖΗΛΟΣ ΓΝΩΣΕΩΣ ×${streak}!`, `✨ ⲠⲔⲰϨ Ⲙ̄ⲠⲤⲞⲞⲨⲚ ×${streak}!`), cx, cy - (isQuick ? 64 : 34), '#ffe17d', 22);
          } else if (isSurge) {
            spawnFloat(T(`🔥 霊知高揚 ×${streak}`, `🔥 SURGE ×${streak}`, `🔥 ὉΡΜΗ ×${streak}`, `🔥 ⲦϬⲞⲘ ×${streak}`), cx, cy - (isQuick ? 62 : 32), '#ffc266', 19);
          }
          if (bonusExp || bonusLight) {
            spawnFloat(`+${bonusExp} EXP  +${bonusLight} ✦`, cx, cy + 8, '#fff2be', 16);
          }
        } else {
          // Wrong answer: Amulet of Insight Streak Shield!
          if (j.blessings.amulet && !shieldUsedThisBattle && prevStreak >= 2) {
            shieldUsedThisBattle = true;
            state.currentStreak = prevStreak;
            sfxShield();
            spawnBurst(cx, cy, 24, ['#8be8ff', '#d6f7ff', '#f6d57a']);
            spawnFloat(T(`💎 連勝ガード発動！（×${prevStreak} 維持）`, `💎 STREAK SHIELD! (×${prevStreak} SAVED)`, `💎 ἈΣΠΙΣ ΣΕΙΡΑΣ! (×${prevStreak})`, `💎 ⲐⲨⲢⲰⲚ! (×${prevStreak})`), cx, cy - 30, '#8be8ff', 19);
          } else if (!reduceMotion()) {
            const stage = document.getElementById('battleStageWrap');
            if (stage) {
              stage.classList.remove('gjShake');
              void stage.offsetWidth;
              stage.classList.add('gjShake');
              setTimeout(() => stage.classList.remove('gjShake'), 320);
            }
          }
        }
        stopQuickTimer();
        updateBattleFeverUI();
        checkProgressAndRewards();
      }
      return res;
    };
  }

  const _origHandleNextQuestion = window.handleNextQuestion;
  if (typeof _origHandleNextQuestion === 'function') {
    window.handleNextQuestion = function () {
      const b = state?.battle;
      const prevIdx = b ? b.currentIndex : -1;
      const res = _origHandleNextQuestion.apply(this, arguments);
      if (state?.battle === b) {
        if (b && !b.finished && b.currentIndex !== prevIdx) {
          questionShownAt = performance.now();
          updateBattleFeverUI();
          startQuickTimer();
        } else if (b && b.finished) {
          onBattleFinished(b);
        }
      }
      return res;
    };
  }

  const _origRenderBattleState = window.renderBattleState;
  if (typeof _origRenderBattleState === 'function') {
    window.renderBattleState = function () {
      const res = _origRenderBattleState.apply(this, arguments);
      const b = state?.battle;
      if (b && b.finished) onBattleFinished(b);
      else updateBattleFeverUI();
      return res;
    };
  }

  // D. Landmark Discovery + 100% Zone Mastery Celebration
  const _origInteractWithTile = window.interactWithTile;
  if (typeof _origInteractWithTile === 'function') {
    window.interactWithTile = function () {
      const beforeCount = state?.discoveredLandmarks?.length || 0;
      const res = _origInteractWithTile.apply(this, arguments);
      const afterCount = state?.discoveredLandmarks?.length || 0;
      if (afterCount > beforeCount) {
        const j = getJ();
        const extraL = j.blessings.sandals ? 5 : 0;
        if (extraL) state.lightParticles = (state.lightParticles || 0) + extraL;
        spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.46, 26);
        spawnFloat(T(`✨ 新史料を発見！ +25 EXP · +${30 + extraL} ✦`, `✨ SOURCE DISCOVERED! +25 EXP · +${30 + extraL} ✦`, `✨ ΝΕΑ ΜΑΡΤΥΡΙΑ! +25 EXP · +${30 + extraL} ✦`, `✨ ⲘⲚ̄ⲦⲘⲚ̄ⲦⲢⲈ Ⲛ̄ⲂⲢ̄ⲢⲈ! +25 EXP · +${30 + extraL} ✦`), window.innerWidth * 0.5, window.innerHeight * 0.42, '#ffe596', 18);
        checkZoneMastery();
        checkProgressAndRewards();
      }
      return res;
    };
  }

  // E. First-Time NPC Talk Bonus
  const _origOpenNpc = window.openNpcConversation;
  if (typeof _origOpenNpc === 'function') {
    window.openNpcConversation = function (npc, zone) {
      const res = _origOpenNpc.apply(this, arguments);
      if (res && npc) {
        const j = getJ();
        const uid = (zone?.id || state?.zoneId || '') + ':' + (npc.id || npc.name || '');
        if (uid && !j.talkedNpcs.includes(uid)) {
          j.talkedNpcs.push(uid);
          state.lightParticles = (state.lightParticles || 0) + 10;
          spawnFloat(T('💬 新たな対話 +10 ✦', '💬 New Conversation +10 ✦', '💬 Νέος Διάλογος +10 ✦', '💬 Ϣⲁϫⲉ ⲛ̄ⲃⲣ̄ⲣⲉ +10 ✦'), window.innerWidth * 0.5, 95, '#9be8d8', 15);
          checkProgressAndRewards();
        }
      }
      return res;
    };
  }

  // F. New Zone Discovery Bonus & Mastery Refresh
  const _origEnterZone = window.enterZone;
  if (typeof _origEnterZone === 'function') {
    window.enterZone = function (zoneId) {
      const beforeV = state?.visitedZones?.length || 0;
      const res = _origEnterZone.apply(this, arguments);
      const afterV = state?.visitedZones?.length || 0;
      if (afterV > beforeV) {
        state.lightParticles = (state.lightParticles || 0) + 15;
        spawnFloat(T('🗺️ 新天地を踏破！ +15 ✦', '🗺️ New Location Reached! +15 ✦', '🗺️ Νέος Τόπος! +15 ✦', '🗺️ Ⲙⲁ ⲛ̄ⲃⲣ̄ⲣⲉ! +15 ✦'), window.innerWidth * 0.5, 118, '#ffe596', 16);
      }
      checkZoneMastery();
      checkProgressAndRewards();
      return res;
    };
  }

  function currentZoneStats() {
    if (typeof getCurrentZone !== 'function' || typeof state === 'undefined' || !state) return null;
    const z = getCurrentZone();
    if (!z) return null;
    const lms = Array.isArray(z.landmarks) ? z.landmarks : [];
    const lmDone = lms.filter(l => state.discoveredLandmarks?.includes(l.id)).length;
    const npcs = Array.isArray(z.npcs) ? z.npcs.filter(n => n.role !== 'chest') : [];
    const j = getJ();
    const npcDone = npcs.filter(n => j.talkedNpcs.includes(z.id + ':' + (n.id || n.name || ''))).length;
    return { id: z.id, lmDone, lmTotal: lms.length, npcDone, npcTotal: npcs.length };
  }

  function checkZoneMastery() {
    const st = currentZoneStats();
    if (!st || st.lmTotal === 0 || st.lmDone < st.lmTotal) return;
    const j = getJ();
    if (j.masteredZones.includes(st.id)) return;
    j.masteredZones.push(st.id);
    const coinBonus = j.blessings.caravan ? 2 : 1;
    state.lightParticles = (state.lightParticles || 0) + 40;
    grantCoins(coinBonus);
    if (typeof window.grantPartyExp === 'function') window.grantPartyExp(60);
    sfxZoneMaster();
    spawnConfetti(65);
    pushBanner(
      'zone', '✨',
      T('エリア完全踏破！', 'ZONE MASTERED!', 'ΤΕΛΕΙΑ ἘΡΕΥΝΑ ΤΟΠΟΥ!', 'ⲠⲘⲀ ⲀϤϪⲰⲔ!'),
      T(`この場所の全 ${st.lmTotal} 史料を発見`, `All ${st.lmTotal} sources discovered here`, `Πᾶσαι αἱ ${st.lmTotal} μαρτυρίαι εὑρέθησαν`, `Ⲛ̄ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ ⲧⲏⲣⲟⲩ (${st.lmTotal}) ⲁⲩϭⲓⲛⲉ ⲙ̄ⲙⲟⲟⲩ`),
      `+60 EXP · +40 ✦ · +${coinBonus} 🪙`
    );
  }

  // =========================================================================
  // 7. SLEEK UI COMPONENTS (Zone Mastery Pill, Dash Pill, Battle Fever, Hub Drawer)
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('gjStyles')) return;
    const st = document.createElement('style');
    st.id = 'gjStyles';
    st.textContent = `
#gjFxCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:999}
.gjBanner{position:fixed;top:max(14px,env(safe-area-inset-top));left:50%;transform:translate(-50%,-120%);z-index:1001;display:flex;align-items:center;gap:12px;padding:11px 18px;border-radius:14px;border:1px solid #e7c97f99;background:linear-gradient(135deg,rgba(19,34,33,.96),rgba(33,26,18,.96));color:#f7eed8;box-shadow:0 12px 32px rgba(0,0,0,.55);backdrop-filter:blur(10px);transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .25s;opacity:0;pointer-events:none;max-width:min(92vw,440px)}
.gjBanner.is-in{transform:translate(-50%,0);opacity:1}
.gjBanner--level{border-color:#ffe082;box-shadow:0 12px 36px rgba(246,204,92,.35)}
.gjBanner--zone{border-color:#69d4c0;box-shadow:0 12px 36px rgba(99,210,190,.3)}
.gjBannerIcon{font-size:26px;line-height:1;flex:none}
.gjBannerText{display:flex;flex-direction:column;gap:2px;min-width:0}
.gjBannerText small{font:700 10px/1.2 sans-serif;letter-spacing:.14em;color:#e6c474;text-transform:uppercase}
.gjBannerText strong{font:700 15px/1.3 var(--serif,Georgia,serif);color:#fff7e2}
.gjBannerText span{font:600 12px/1.3 sans-serif;color:#8ee8d7}

.gjZonePill{display:inline-flex;align-items:center;gap:8px;margin-top:7px;padding:4px 10px;border-radius:999px;border:1px solid #d5bc8866;background:rgba(14,24,24,.82);color:#eadfc5;font:600 11px/1.2 sans-serif;backdrop-filter:blur(6px);max-width:100%;pointer-events:auto;cursor:pointer;transition:border-color .15s,background .15s}
.gjZonePill:hover{border-color:#f3cf76cc;background:rgba(24,42,40,.92)}
.gjZonePill.isMaster{border-color:#f3cf76cc;background:linear-gradient(90deg,rgba(44,36,18,.88),rgba(20,38,34,.88));color:#ffe9a8}
.gjZoneBar{width:52px;height:5px;border-radius:999px;background:rgba(255,255,255,.15);overflow:hidden;flex:none}
.gjZoneBar>i{display:block;height:100%;background:linear-gradient(90deg,#68d4be,#f3cf76);transition:width .25s ease}

#viewField .fieldUtilityBar{flex-wrap:wrap;justify-content:flex-end;align-items:center;max-width:min(640px,calc(100% - 260px))}
.gjUtilBtn{display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:4px 11px;border-radius:999px;border:1px solid #d7c39a66;background:rgba(16,27,27,.84);color:#efe6d2;font:600 12px/1 sans-serif;cursor:pointer;white-space:nowrap;backdrop-filter:blur(8px);box-shadow:0 2px 10px #0005;position:relative;transition:background .15s,border-color .15s,transform .12s}
.gjUtilBtn:hover{background:rgba(32,52,49,.94);border-color:#efd69b}
.gjUtilBtn:active{transform:scale(.96)}
.gjUtilBtn.isOn{border-color:#f3cf76;background:rgba(66,52,22,.9);color:#ffe8a6}
.gjDot{position:absolute;top:-3px;right:-3px;width:9px;height:9px;border-radius:50%;background:#66e0c8;box-shadow:0 0 8px #66e0c8;display:none}
.gjDot.isOn{display:block}

.gjFeverBar{position:absolute;bottom:10px;left:clamp(18px,4vw,64px);z-index:5;display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;border:1px solid #d5bc8866;background:rgba(15,24,25,.86);color:#efe6d2;font:700 12px/1.2 sans-serif;backdrop-filter:blur(6px);pointer-events:none;transition:border-color .2s ease,background .2s ease,box-shadow .2s ease;max-width:calc(100% - 36px)}
.gjFeverBar.isSurge{border-color:#f2a654;background:rgba(56,33,15,.9);color:#ffd28e;box-shadow:0 0 18px rgba(242,166,84,.35)}
.gjFeverBar.isFever{border-color:#ffe082;background:linear-gradient(90deg,rgba(78,52,14,.94),rgba(32,58,50,.94));color:#fff1b8;box-shadow:0 0 24px rgba(255,224,130,.5)}
.gjFeverMeter{width:54px;height:6px;border-radius:999px;background:rgba(255,255,255,.16);overflow:hidden;flex:none}
.gjFeverMeter>i{display:block;height:100%;background:linear-gradient(90deg,#68d4be,#f5b942,#ffe799);transition:width .25s ease}
.gjQuickTag{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:999px;background:rgba(104,212,190,.2);border:1px solid #68d4be88;color:#9cf7e5;font:700 10.5px/1.1 sans-serif;white-space:nowrap}
#battleStageWrap.gjFeverGlow{box-shadow:inset 0 0 42px rgba(255,212,102,.32)}
@keyframes gjShakeKf{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}45%{transform:translateX(6px)}70%{transform:translateX(-3px)}}
#battleStageWrap.gjShake{animation:gjShakeKf .28s ease}

.gjQuickDuelBtn{display:inline-flex;align-items:center;gap:5px;padding:6px 13px;border-radius:8px;border:1px solid #f0cf7b;background:linear-gradient(135deg,#b48436,#d8ac55);color:#171d1a;font:700 12px/1.2 sans-serif;cursor:pointer;box-shadow:0 3px 12px rgba(216,172,85,.3)}
.gjQuickDuelBtn:hover{filter:brightness(1.08)}

#gjDrawerOverlay{position:fixed;inset:0;z-index:950;background:rgba(7,12,13,.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px}
#gjDrawerOverlay.hidden{display:none}
.gjDrawer{width:min(760px,96vw);max-height:min(86vh,760px);display:flex;flex-direction:column;border-radius:16px;border:1px solid #c9af7977;background:linear-gradient(180deg,#122021,#0f181a);color:#f3ebd6;box-shadow:0 24px 64px rgba(0,0,0,.65);overflow:hidden}
.gjDrawerHead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid #c9af7938;background:rgba(255,255,255,.03)}
.gjRankBox{display:flex;align-items:center;gap:10px;min-width:0}
.gjRankIcon{font-size:28px;line-height:1}
.gjRankMeta small{display:block;font:600 11px/1.2 sans-serif;color:#b8c7be}
.gjRankMeta strong{display:block;font:700 17px/1.25 var(--serif,Georgia,serif);color:#f7dea0}
.gjDrawerClose{min-height:36px;padding:6px 14px;border-radius:8px;border:1px solid #c9af7966;background:transparent;color:#efe5cc;font:600 13px/1 sans-serif;cursor:pointer}
.gjDrawerTabs{display:flex;gap:6px;padding:10px 18px 0;border-bottom:1px solid #c9af7928}
.gjTabBtn{padding:8px 14px;border:0;border-bottom:2px solid transparent;background:transparent;color:#aebbb3;font:600 13px/1.2 sans-serif;cursor:pointer}
.gjTabBtn.isOn{color:#f8dfa0;border-bottom-color:#e4bf6b}
.gjDrawerBody{padding:14px 18px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:10px}
.gjCard{padding:12px 14px;border-radius:12px;border:1px solid #c9af7933;background:rgba(255,255,255,.04);display:flex;align-items:center;justify-content:space-between;gap:12px}
.gjCard.isDone{border-color:#68d4be88;background:rgba(32,72,62,.35)}
.gjCardInfo{min-width:0;flex:1}
.gjCardInfo strong{display:block;font:700 14px/1.35 sans-serif;color:#f8f0dc}
.gjCardInfo small{display:block;font:500 12px/1.4 sans-serif;color:#b7c5bd;margin-top:2px}
.gjProgRow{display:flex;align-items:center;gap:8px;margin-top:6px}
.gjProgTrack{flex:1;height:6px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden}
.gjProgTrack>i{display:block;height:100%;background:linear-gradient(90deg,#63d2be,#f3cf76)}
.gjProgNum{font:700 11px/1 sans-serif;color:#d6e2db;min-width:44px;text-align:right}
.gjBuyBtn{flex:none;padding:8px 14px;border-radius:999px;border:1px solid #e5c372;background:#2a3c37;color:#fae6ad;font:700 12px/1 sans-serif;cursor:pointer}
.gjBuyBtn:disabled{opacity:.45;cursor:default}
.gjBuyBtn.isOwned{border-color:#68d4be;background:rgba(48,110,94,.45);color:#aef5e6}
.gjMedalGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:9px}
.gjMedalCard{padding:10px 12px;border-radius:11px;border:1px solid #c9af7928;background:rgba(255,255,255,.03);opacity:.72}
.gjMedalCard.isOn{opacity:1;border-color:#ecc97788;background:linear-gradient(135deg,rgba(62,48,20,.48),rgba(20,40,37,.5))}
.gjMedalHead{display:flex;align-items:center;gap:8px}
.gjMedalHead span{font-size:20px}
.gjMedalHead strong{font:700 13px/1.3 sans-serif;color:#f8eed8}
.gjMedalCard small{display:block;font:500 11px/1.35 sans-serif;color:#b5c3bc;margin-top:4px}
.gjSummaryRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:12px;background:rgba(229,195,114,.09);border:1px solid #e5c37244}
@media (max-width:768px){
  #viewField .fieldUtilityBar{max-width:calc(100% - 140px);gap:5px}
  .gjUtilBtn{min-height:32px;padding:3px 8px;font-size:11px}
  .gjHubLong{display:none}
  .gjFeverBar{left:50%;transform:translateX(-50%);bottom:8px;font-size:11px;padding:4px 9px}
}
`;
    document.head.appendChild(st);
  }

  function ensureFieldWidgets() {
    injectStyles();
    // 1. Live Zone Mastery Pill under #fieldObjectiveBtn (clickable to open Journey Hub!)
    const zh = document.querySelector('#viewField .zoneHead');
    if (zh && !document.getElementById('gjZonePill')) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'gjZonePill';
      pill.className = 'gjZonePill';
      pill.setAttribute('data-no-i18n', '');
      pill.setAttribute('data-no-furigana', '');
      pill.addEventListener('click', e => { e.stopPropagation(); openDrawer('goals'); });
      const objBtn = document.getElementById('fieldObjectiveBtn');
      if (objBtn && objBtn.parentNode === zh) zh.insertBefore(pill, objBtn.nextSibling);
      else zh.appendChild(pill);
    }

    // 2. Dash toggle + Quests/Medals/Blessings button right in .fieldUtilityBar
    const bar = document.querySelector('#viewField .fieldUtilityBar');
    if (bar) {
      if (!document.getElementById('gjDashBtn')) {
        const dash = document.createElement('button');
        dash.id = 'gjDashBtn';
        dash.type = 'button';
        dash.className = 'gjUtilBtn';
        dash.setAttribute('data-no-i18n', '');
        dash.setAttribute('data-no-furigana', '');
        dash.addEventListener('click', e => {
          e.stopPropagation();
          const j = getJ();
          j.dashOn = !j.dashOn;
          syncUtilButtons();
          try { if (typeof saveState === 'function') saveState(); } catch {}
          if (typeof showToast === 'function') {
            showToast(j.dashOn
              ? T('🏃 駆け足 ON（移動スピードアップ！）', '🏃 Dash ON (Faster stride!)', '🏃 Δρόμος ON (Ταχυτέρα πορεία!)', '🏃 Ⲡⲱⲧ ON (Ⲙⲟⲟϣⲉ ⲛ̄ϭⲉⲡⲏ!)')
              : T('🚶 通常歩調に戻しました', '🚶 Normal walking pace', '🚶 Συνήθης βάδισις', '🚶 Ⲙⲟⲟϣⲉ ⲕⲁⲧⲁ ⲧⲥⲩⲛⲏⲑⲓⲁ'));
          }
        });
        bar.appendChild(dash);
      }
      if (!document.getElementById('gjHubBtn')) {
        const hub = document.createElement('button');
        hub.id = 'gjHubBtn';
        hub.type = 'button';
        hub.className = 'gjUtilBtn';
        hub.setAttribute('data-no-i18n', '');
        hub.setAttribute('data-no-furigana', '');
        hub.innerHTML = '<span id="gjHubLabel"></span><i id="gjHubDot" class="gjDot" aria-hidden="true"></i>';
        hub.addEventListener('click', e => { e.stopPropagation(); openDrawer(); });
        bar.appendChild(hub);
      }
    }
    syncUtilButtons();
    updateZoneMasteryBar();
    updateHubBadge();
  }

  function syncUtilButtons() {
    const j = getJ();
    const dash = document.getElementById('gjDashBtn');
    if (dash) {
      dash.classList.toggle('isOn', !!j.dashOn);
      dash.setAttribute('aria-pressed', String(!!j.dashOn));
      dash.textContent = j.dashOn ? T('🏃 駆け足 ON', '🏃 Dash ON', '🏃 Δρόμος ON', '🏃 Ⲡⲱⲧ ON') : T('🏃 駆け足', '🏃 Dash', '🏃 Δρόμος', '🏃 Ⲡⲱⲧ');
      dash.title = T('駆け足切替（Shift長押しでも駆け足）', 'Toggle Dash (or hold Shift while walking)', 'Δρόμος (ἢ Shift)', 'Ⲡⲱⲧ (ⲏ Shift)');
    }
    const lbl = document.getElementById('gjHubLabel');
    if (lbl) {
      lbl.innerHTML = `🏆 <span class="gjHubLong">${T('目標・勲章 ', 'Goals ', 'Στόχοι ', 'Ⲥⲕⲟⲡⲟⲥ ')}</span>(${j.medals.length}/${MEDALS.length})`;
    }
  }

  function updateHubBadge() {
    const dot = document.getElementById('gjHubDot');
    if (!dot || typeof state === 'undefined' || !state) return;
    const j = getJ();
    const lp = state.lightParticles || 0;
    const canBuy = BLESSINGS.some(b => !j.blessings[b.id] && lp >= b.cost);
    dot.classList.toggle('isOn', canBuy);
    syncUtilButtons();
  }

  function updateZoneMasteryBar() {
    const pill = document.getElementById('gjZonePill');
    if (!pill) return;
    const st = currentZoneStats();
    if (!st || (st.lmTotal === 0 && st.npcTotal === 0)) {
      pill.style.display = 'none';
      return;
    }
    pill.style.display = 'inline-flex';
    const pct = st.lmTotal ? Math.round((st.lmDone / st.lmTotal) * 100) : Math.round((st.npcDone / Math.max(1, st.npcTotal)) * 100);
    const mastered = st.lmTotal > 0 && st.lmDone >= st.lmTotal;
    pill.classList.toggle('isMaster', mastered);
    const lmPart = st.lmTotal ? T(`史料 ${st.lmDone}/${st.lmTotal}`, `Sources ${st.lmDone}/${st.lmTotal}`, `Μαρτυρίαι ${st.lmDone}/${st.lmTotal}`, `Ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ ${st.lmDone}/${st.lmTotal}`) : '';
    const npcPart = st.npcTotal ? T(`人物 ${st.npcDone}/${st.npcTotal}`, `People ${st.npcDone}/${st.npcTotal}`, `Ἄνθρωποι ${st.npcDone}/${st.npcTotal}`, `Ⲣⲱⲙⲉ ${st.npcDone}/${st.npcTotal}`) : '';
    const sep = lmPart && npcPart ? ' · ' : '';
    const crown = mastered ? T(' ✨踏破', ' ✨100%', ' ✨Τέλειον', ' ✨Ϫⲱⲕ') : '';
    pill.innerHTML = `<span>${lmPart}${sep}${npcPart}${crown}</span><span class="gjZoneBar"><i style="width:${pct}%"></i></span>`;
  }

  function updateBattleFeverUI() {
    const wrap = document.getElementById('battleStageWrap');
    if (!wrap) return;
    let bar = document.getElementById('gjFeverBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'gjFeverBar';
      bar.className = 'gjFeverBar';
      bar.setAttribute('data-no-i18n', '');
      bar.setAttribute('data-no-furigana', '');
      wrap.appendChild(bar);
    }
    const b = state?.battle;
    if (!b || b.finished) {
      bar.style.display = 'none';
      wrap.classList.remove('gjFeverGlow');
      return;
    }
    bar.style.display = 'inline-flex';
    const streak = state?.currentStreak || 0;
    const j = getJ();
    const isFever = streak >= 5;
    const isSurge = streak >= 3;
    bar.classList.toggle('isFever', isFever);
    bar.classList.toggle('isSurge', !isFever && isSurge);
    wrap.classList.toggle('gjFeverGlow', isFever);
    const pct = Math.min(100, Math.round((streak / 5) * 100));
    const shieldIcon = j.blessings.amulet && !shieldUsedThisBattle ? ' 💎' : '';
    let label;
    if (isFever) {
      const m = j.blessings.flame ? '×2.5' : '×2.0';
      label = T(`✨ 霊知フィーバー ×${streak} (${m})${shieldIcon}`, `✨ INSIGHT FEVER ×${streak} (${m})${shieldIcon}`, `✨ ΖΗΛΟΣ ΓΝΩΣΕΩΣ ×${streak} (${m})${shieldIcon}`, `✨ ⲠⲔⲰϨ Ⲙ̄ⲠⲤⲞⲞⲨⲚ ×${streak} (${m})${shieldIcon}`);
    } else if (isSurge) {
      const m = j.blessings.flame ? '×1.75' : '×1.5';
      label = T(`🔥 霊知高揚 ×${streak} (${m})${shieldIcon}`, `🔥 SURGE ×${streak} (${m})${shieldIcon}`, `🔥 ὉΡΜΗ ×${streak} (${m})${shieldIcon}`, `🔥 ⲦϬⲞⲘ ×${streak} (${m})${shieldIcon}`);
    } else {
      const left = 3 - streak;
      label = T(`⚡ 連勝 ${streak}（あと${left}問で高揚）${shieldIcon}`, `⚡ Streak ${streak} (${left} to Surge)${shieldIcon}`, `⚡ Σειρά ${streak} (ἔτι ${left})${shieldIcon}`, `⚡ Ⲟⲩⲏϩ ${streak} (ⲕⲉ ${left})${shieldIcon}`);
    }
    let quickHtml = '';
    if (!b.answeredCurrent) {
      const limit = j.blessings.lamp ? 12.0 : 8.0;
      const rem = limit - (performance.now() - questionShownAt) / 1000;
      if (rem > 0.1) {
        quickHtml = `<span class="gjQuickTag">⚡ ${T('閃き', 'Quick', 'Ἀγχίνοια', 'Ϭⲉⲡⲏ')} ${Math.ceil(rem)}s</span>`;
      }
    }
    bar.innerHTML = `<span>${label}</span><span class="gjFeverMeter"><i style="width:${pct}%"></i></span>${quickHtml}`;
  }

  function injectQuickDuelButton() {
    const panel = document.getElementById('battleOutcomePanel');
    if (!panel) return;
    let btn = document.getElementById('gjQuickDuelBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'gjQuickDuelBtn';
      btn.type = 'button';
      btn.className = 'gjQuickDuelBtn';
      btn.setAttribute('data-no-i18n', '');
      btn.setAttribute('data-no-furigana', '');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (typeof window.startFreePracticeQuiz === 'function') {
          window.startFreePracticeQuiz();
        }
      });
      const row = panel.querySelector('.flex.flex-wrap') || panel;
      row.appendChild(btn);
    }
    btn.textContent = T('⚡ もう1戦！（早押し論戦）', '⚡ Quick Duel Again!', '⚡ Ἄλλη Διάλεξις!', '⚡ Ⲕⲉⲇⲓⲁⲗⲉⲝⲓⲥ!');
  }

  // =========================================================================
  // 8. JOURNEY HUB DRAWER (Goals / 24 Medals / Blessings Shop)
  // =========================================================================
  let drawerOpen = false;
  let activeTab = 'goals';

  function openDrawer(tab) {
    if (tab) activeTab = tab;
    drawerOpen = true;
    ensureMissions();
    let ov = document.getElementById('gjDrawerOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'gjDrawerOverlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('data-no-i18n', '');
      ov.setAttribute('data-no-furigana', '');
      ov.addEventListener('click', e => { if (e.target === ov) closeDrawer(); });
      document.body.appendChild(ov);
    }
    ov.classList.remove('hidden');
    renderDrawer();
  }

  function closeDrawer() {
    drawerOpen = false;
    const ov = document.getElementById('gjDrawerOverlay');
    if (ov) ov.classList.add('hidden');
  }

  window.addEventListener('keydown', e => { if (e.key === 'Escape' && drawerOpen) closeDrawer(); });

  function renderDrawer() {
    const ov = document.getElementById('gjDrawerOverlay');
    if (!ov || !drawerOpen) return;
    const j = getJ();
    const rk = currentRank();
    const lp = state?.lightParticles || 0;
    const nextHint = rk.next
      ? T(`次の称号「${rk.next.ja}」まであと ${Math.max(0, rk.next.pts - rk.score)} pt`, `${Math.max(0, rk.next.pts - rk.score)} pts to "${rk.next.en}"`, `Ἔτι ${Math.max(0, rk.next.pts - rk.score)} pt πρὸς «${rk.next.grc}»`, `Ⲕⲉ ${Math.max(0, rk.next.pts - rk.score)} pt ϣⲁ «${rk.next.cop}»`)
      : T('最高位の称号に到達！', 'Highest scholar rank reached!', 'Ἔφθασας τὸν ὕπατον βαθμόν!', 'Ⲁⲕⲡⲱϩ ⲉⲡϫⲓⲥⲉ ⲛ̄ⲧⲥⲟⲫⲓⲁ!');

    let bodyHtml = '';
    if (activeTab === 'goals') {
      bodyHtml += `<div class="gjSummaryRow">
        <div><strong>${T('⚡ 今すぐ腕試ししたい？', '⚡ In the mood for a quick duel?', '⚡ Βούλει ταχεῖαν διάλεξιν;', '⚡ Ⲕⲟⲩⲱϣ ⲛ̄ⲟⲩⲇⲓⲁⲗⲉⲝⲓⲥ ⲛ̄ϭⲉⲡⲏ?')}</strong><div style="font-size:12px;color:#b8c7be;margin-top:2px">${T(`現在の連勝：×${state?.currentStreak || 0} ／ 最高連勝：×${state?.maxStreak || 0} ／ 光粒子：${lp} ✦`, `Current Streak: ×${state?.currentStreak || 0} · Best: ×${state?.maxStreak || 0} · Light: ${lp} ✦`, `Σειρά: ×${state?.currentStreak || 0} · Ἄριστον: ×${state?.maxStreak || 0} · Φῶς: ${lp} ✦`, `Ⲟⲩⲏϩ: ×${state?.currentStreak || 0} · Ⲡϫⲓⲥⲉ: ×${state?.maxStreak || 0} · Ⲟⲩⲟⲉⲓⲛ: ${lp} ✦`)}</div></div>
        <button type="button" class="gjQuickDuelBtn" id="gjHubQuickDuel" style="margin:0">${T('⚡ 早押し論戦へ', '⚡ Quick Duel', '⚡ Ταχεῖα Διάλεξις', '⚡ Ⲇⲓⲁⲗⲉⲝⲓⲥ ⲛ̄ϭⲉⲡⲏ')}</button>
      </div>`;
      for (const m of j.missions) {
        const tpl = MISSION_TEMPLATES.find(t => t.kind === m.kind);
        const cur = Math.min(m.target, Math.max(0, metricFor(m.kind) - m.start));
        const pct = Math.round((cur / Math.max(1, m.target)) * 100);
        const rStr = `+${m.rewardExp} EXP · +${m.rewardLight} ✦` + (m.rewardCoin ? ` · +${m.rewardCoin} 🪙` : '');
        const mLabel = tpl ? (isCop() ? tpl.cop(m.target) : isGrc() ? tpl.grc(m.target) : isEn() ? tpl.en(m.target) : tpl.ja(m.target)) : m.kind;
        bodyHtml += `<div class="gjCard">
          <div class="gjCardInfo">
            <strong>🎯 ${esc(mLabel)}</strong>
            <small>${T('達成報酬：', 'Reward: ', 'Μισθός: ', 'Ⲃⲉⲕⲉ: ')}${rStr}</small>
            <div class="gjProgRow"><span class="gjProgTrack"><i style="width:${pct}%"></i></span><span class="gjProgNum">${cur} / ${m.target}</span></div>
          </div>
        </div>`;
      }
      bodyHtml += `<div style="font-size:12px;color:#9eb0a6;padding:2px 4px">${T(`これまでに達成した目標：${j.missionsDone} 件（達成すると自動で新しい目標が追加されます）`, `Goals completed so far: ${j.missionsDone} (a fresh goal rolls in automatically on completion)`, `Πεπληρωμένοι στόχοι: ${j.missionsDone} (νέος στόχος προστίθεται αὐτομάτως)`, `Ⲥⲕⲟⲡⲟⲥ ⲉⲛⲧⲁⲩϫⲱⲕ: ${j.missionsDone} (ϣⲁⲣⲉ ⲟⲩⲃⲣ̄ⲣⲉ ϣⲱⲡⲉ ⲙⲁⲩⲁⲁϥ)`)}</div>`;
    } else if (activeTab === 'medals') {
      bodyHtml += `<div style="font-size:12px;color:#c2d0c7">${T(`獲得済み勲章：${j.medals.length} / ${MEDALS.length}（各勲章の達成で光粒子✦と経験値を獲得）`, `Unlocked Medals: ${j.medals.length} / ${MEDALS.length} (each unlock awards Light Particles ✦ & EXP)`, `Κεκτημένοι στέφανοι: ${j.medals.length} / ${MEDALS.length} (ἕκαστος δίδωσι μόρια φωτὸς ✦ καὶ EXP)`, `Ⲛ̄ⲕⲗⲟⲙ: ${j.medals.length} / ${MEDALS.length} (ⲡⲟⲩⲁ ⲡⲟⲩⲁ ϯ ⲛ̄ϣⲏⲙ ⲛ̄ⲟⲩⲟⲉⲓⲛ ✦ ⲙⲛ̄ EXP)`)}</div><div class="gjMedalGrid">`;
      for (const m of MEDALS) {
        const owned = j.medals.includes(m.id);
        const cur = Math.min(m.goal, m.prog());
        const pct = Math.round((cur / Math.max(1, m.goal)) * 100);
        bodyHtml += `<div class="gjMedalCard ${owned ? 'isOn' : ''}">
          <div class="gjMedalHead"><span>${m.icon}</span><strong>${esc(T(m.ja, m.en, m.grc, m.cop))}</strong></div>
          <small>${esc(T(m.dJa, m.dEn, m.dGrc, m.dCop))}</small>
          <div class="gjProgRow"><span class="gjProgTrack"><i style="width:${pct}%"></i></span><span class="gjProgNum">${owned ? '✓' : `${cur}/${m.goal}`}</span></div>
        </div>`;
      }
      bodyHtml += '</div>';
    } else {
      bodyHtml += `<div class="gjSummaryRow">
        <div><strong>✨ ${T(`所持している光粒子：${lp} ✦`, `Available Light Particles: ${lp} ✦`, `Μόρια Φωτός: ${lp} ✦`, `Ϣⲏⲙ ⲛ̄ⲟⲩⲟⲉⲓⲛ: ${lp} ✦`)}</strong><div style="font-size:12px;color:#b8c7be;margin-top:2px">${T('集めた光粒子で探索・論戦がもっと快適になるゲーム上の恒久強化を解放できます。', 'Spend Light Particles on permanent game-mechanic perks for exploration & debates.', 'Δαπάνησον μόρια φωτὸς εἰς διαρκεῖς χάριτας τοῦ παιγνίου δι᾽ ἔρευναν καὶ διάλεξιν.', 'Ⲭⲣⲱ ⲛ̄ⲛ̄ϣⲏⲙ ⲛ̄ⲟⲩⲟⲉⲓⲛ ⲉϩⲉⲛⲭⲁⲣⲓⲥ ⲙ̄ⲡⲥⲱⲃⲉ ⲉⲧⲙⲏⲛ ⲉⲃⲟⲗ.')}</div></div>
      </div>`;
      for (const b of BLESSINGS) {
        const owned = !!j.blessings[b.id];
        const canAfford = lp >= b.cost;
        bodyHtml += `<div class="gjCard ${owned ? 'isDone' : ''}">
          <div class="gjCardInfo">
            <strong>${b.icon} ${esc(T(b.ja, b.en, b.grc, b.cop))}</strong>
            <small>${esc(T(b.descJa, b.descEn, b.descGrc, b.descCop))}</small>
          </div>
          <button type="button" class="gjBuyBtn ${owned ? 'isOwned' : ''}" data-gj-buy="${b.id}" ${(owned || !canAfford) ? 'disabled' : ''}>${owned ? T('✓ 解放済み', '✓ Active', '✓ Ἐνεργόν', '✓ Ⲉϥⲉⲛⲉⲣⲅⲉⲓ') : `${b.cost} ✦`}</button>
        </div>`;
      }
    }

    ov.innerHTML = `<div class="gjDrawer">
      <header class="gjDrawerHead">
        <div class="gjRankBox">
          <span class="gjRankIcon">${rk.rank.icon}</span>
          <div class="gjRankMeta">
            <small>${T('学者ランク', 'SCHOLAR RANK', 'ΒΑΘΜΟΣ ΣΟΦΙΑΣ', 'ⲂⲀⲐⲘⲞⲤ Ⲛ̄ⲦⲤⲞⲪⲒⲀ')} · ${rk.score} pt</small>
            <strong>${esc(T(rk.rank.ja, rk.rank.en, rk.rank.grc, rk.rank.cop))}</strong>
            <small style="color:#8cdbc9">${esc(nextHint)}</small>
          </div>
        </div>
        <button type="button" class="gjDrawerClose" id="gjDrawerCloseBtn">${T('閉じる ×', 'Close ×', 'Κλεῖσον ×', 'Ϣⲧⲁⲙ ×')}</button>
      </header>
      <div class="gjDrawerTabs">
        <button type="button" class="gjTabBtn ${activeTab === 'goals' ? 'isOn' : ''}" data-gj-tab="goals">${T('🎯 旅の目標', '🎯 Active Goals', '🎯 Στόχοι', '🎯 Ⲥⲕⲟⲡⲟⲥ')}</button>
        <button type="button" class="gjTabBtn ${activeTab === 'medals' ? 'isOn' : ''}" data-gj-tab="medals">${T(`🏆 勲章 (${j.medals.length}/${MEDALS.length})`, `🏆 Medals (${j.medals.length}/${MEDALS.length})`, `🏆 Στέφανοι (${j.medals.length}/${MEDALS.length})`, `🏆 Ⲕⲗⲟⲙ (${j.medals.length}/${MEDALS.length})`)}</button>
        <button type="button" class="gjTabBtn ${activeTab === 'shop' ? 'isOn' : ''}" data-gj-tab="shop">${T(`✨ 光の祝福 (${lp}✦)`, `✨ Blessings (${lp}✦)`, `✨ Χάριτες (${lp}✦)`, `✨ Ⲭⲁⲣⲓⲥ (${lp}✦)`)}</button>
      </div>
      <div class="gjDrawerBody">${bodyHtml}</div>
    </div>`;

    ov.querySelector('#gjDrawerCloseBtn')?.addEventListener('click', closeDrawer);
    ov.querySelectorAll('[data-gj-tab]').forEach(b => b.addEventListener('click', () => { activeTab = b.dataset.gjTab; renderDrawer(); }));
    ov.querySelector('#gjHubQuickDuel')?.addEventListener('click', () => {
      closeDrawer();
      if (typeof window.startFreePracticeQuiz === 'function') window.startFreePracticeQuiz();
    });
    ov.querySelectorAll('[data-gj-buy]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.gjBuy;
      const item = BLESSINGS.find(x => x.id === id);
      if (!item || j.blessings[id] || (state.lightParticles || 0) < item.cost) return;
      state.lightParticles -= item.cost;
      j.blessings[id] = true;
      sfxBlessing();
      spawnConfetti(36);
      pushBanner('medal', item.icon, T('光の祝福を解放！', 'BLESSING UNLOCKED!', 'ΧΑΡΙΣ ΕΛΗΦΘΗ!', 'ⲦⲈⲬⲀⲢⲒⲤ ⲀⲤϢⲰⲠⲈ!'), T(item.ja, item.en, item.grc, item.cop), T(item.descJa, item.descEn, item.descGrc, item.descCop));
      try { if (typeof saveState === 'function') saveState(); } catch {}
      try { if (typeof renderHUD === 'function') renderHUD(); } catch {}
      updateHubBadge();
      renderDrawer();
    }));
  }

  // Keep UI synchronized on HUD renders & language flips
  const _origRenderHUD = window.renderHUD;
  if (typeof _origRenderHUD === 'function') {
    window.renderHUD = function () {
      const res = _origRenderHUD.apply(this, arguments);
      try {
        ensureFieldWidgets();
        updateZoneMasteryBar();
        updateHubBadge();
      } catch {}
      return res;
    };
  }

  window.addEventListener('adda-lang-change', ev => {
    const l = ev?.detail?.lang || curLang();
    const j = getJ();
    if (l === 'en') j.langTried.en = true;
    else if (l === 'grc') j.langTried.grc = true;
    else if (l === 'cop') j.langTried.cop = true;
    else j.langTried.ja = true;
    syncUtilButtons();
    updateZoneMasteryBar();
    updateBattleFeverUI();
    const qd = document.getElementById('gjQuickDuelBtn');
    if (qd) qd.textContent = T('⚡ もう1戦！（早押し論戦）', '⚡ Quick Duel Again!', '⚡ Ἄλλη Διάλεξις!', '⚡ Ⲕⲉⲇⲓⲁⲗⲉⲝⲓⲥ!');
    if (drawerOpen) renderDrawer();
    checkProgressAndRewards();
  });

  function init() {
    injectStyles();
    ensureFieldWidgets();
    ensureMissions();
    const j = getJ();
    j.langTried[curLang()] = true;
    updateZoneMasteryBar();
    updateHubBadge();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else setTimeout(init, 0);

  return {
    openDrawer, closeDrawer, checkProgressAndRewards,
    stats: () => ({ rank: currentRank(), medals: getJ().medals.length, totalMedals: MEDALS.length, missions: getJ().missions.length, blessings: { ...getJ().blessings } }),
  };
})();
window.GAME_JUICE = GAME_JUICE;
