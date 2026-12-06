
/* Offline Realistic Neural Character & Battle Quiz Voice Engine (v3)
 * - Plays pre-generated Japanese neural speech clips embedded in REALISTIC_VOICE_PACK.
 * - 6-way gender x age speaker routing (elder/adult/youth x female/male).
 * - Strict battle voice isolation: stops and blocks ALL map/field voices during battle.
 * - Battle quiz read-aloud: reads each quiz question + shuffled A/B/C/D choices cleanly,
 *   immediately stopping the previous quiz on answer, next question, retry, or exit.
 * - Zero runtime network calls.
 */
(() => {
  'use strict';

  const PACK = window.REALISTIC_VOICE_PACK || { version: 4, mime: 'audio/mp4', count: 0, clips: {}, durs: {} };
  const CLIPS = PACK.clips || {};
  const DURS = PACK.durs || {};
  const MIME = PACK.mime || 'audio/mp4';
  const NAME_GROUP = PACK.nameGroup || {};
  const SCENE_GROUP = PACK.sceneGroup || {};
  const PORTRAIT_GROUP = PACK.portraitGroup || {};
  const SCENE_PROFILE = PACK.sceneProfile || {};
  const NAME_PROFILE = PACK.nameProfile || {};
  const PROFILE_GROUP = PACK.profileGroup || {};
  const BATTLE_GROUP_PROFILE = PACK.battleGroupProfile || { em: 'elder_deep', ym: 'young_male', am: 'stern_scholar', af: 'female_scholar' };
  const FEMALE_NAMES = new Set(PACK.femaleNames || []);
  const FEMALE_SCENES = new Set(PACK.femaleScenes || []);

  function curVoiceLang() {
    return typeof I18N !== 'undefined' && typeof I18N.lang === 'function' ? I18N.lang() : 'ja';
  }
  function isEnLang() {
    return curVoiceLang() === 'en';
  }
  function isGrcLang() {
    return curVoiceLang() === 'grc';
  }
  function isCopLang() {
    return curVoiceLang() === 'cop';
  }
  function findGreekBrowserVoice() {
    try {
      if (!('speechSynthesis' in window) || !window.speechSynthesis.getVoices) return null;
      const all = window.speechSynthesis.getVoices() || [];
      return all.find(v => /^el([-_]|$)/i.test(v.lang) && v.localService)
        || all.find(v => /^el([-_]|$)/i.test(v.lang))
        || null;
    } catch { return null; }
  }
  function enClips() {
    return (window.REALISTIC_VOICE_PACK_EN && window.REALISTIC_VOICE_PACK_EN.clips) || null;
  }
  function enDurs() {
    return (window.REALISTIC_VOICE_PACK_EN && window.REALISTIC_VOICE_PACK_EN.durs) || null;
  }
  function grcClips() {
    return (window.REALISTIC_VOICE_PACK_GRC && window.REALISTIC_VOICE_PACK_GRC.clips) || null;
  }
  function grcDurs() {
    return (window.REALISTIC_VOICE_PACK_GRC && window.REALISTIC_VOICE_PACK_GRC.durs) || null;
  }
  function copClips() {
    return (window.REALISTIC_VOICE_PACK_COP && window.REALISTIC_VOICE_PACK_COP.clips) || null;
  }
  function copDurs() {
    return (window.REALISTIC_VOICE_PACK_COP && window.REALISTIC_VOICE_PACK_COP.durs) || null;
  }
  function activePackClips() {
    if (isCopLang()) return copClips();
    if (isGrcLang()) return grcClips();
    if (isEnLang()) return enClips();
    return CLIPS;
  }
  function activePackDurs() {
    if (isCopLang()) return copDurs();
    if (isGrcLang()) return grcDurs();
    if (isEnLang()) return enDurs();
    return DURS;
  }
  function activePackCount() {
    const c = activePackClips();
    return c ? Object.keys(c).length : 0;
  }
  function hasClipKey(k) {
    const c = activePackClips();
    return !!(c && Object.prototype.hasOwnProperty.call(c, k));
  }
  function sourceTextOf(el) {
    if (!el) return '';
    if (typeof I18N !== 'undefined' && typeof I18N.originalText === 'function') {
      return I18N.originalText(el);
    }
    return el.textContent || '';
  }

  function normalizeKey(text) {
    return String(text || '')
      .replace(/[「」『』★👑💎🎨🪙🔥🪨🏺⚗🌊♥⚔✦]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hashKey(norm) {
    let h1 = 0x811c9dc5 >>> 0;
    let h2 = 0x01000193 >>> 0;
    for (let i = 0; i < norm.length; i++) {
      const code = norm.charCodeAt(i);
      h1 = Math.imul((h1 ^ code) >>> 0, 0x01000193) >>> 0;
      h2 = Math.imul((h2 ^ (code ^ 0x5a5a)) >>> 0, 0x85ebca6b) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  function isGrayHex(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || hex.length !== 7) return false;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r + g + b) / 3 >= 85;
  }

  function resolveVoiceGroup(speaker, sceneId) {
    if (sceneId && SCENE_GROUP[sceneId]) return SCENE_GROUP[sceneId];
    if (speaker && NAME_GROUP[speaker]) return NAME_GROUP[speaker];

    if (typeof activeConversation !== 'undefined' && activeConversation?.descriptor) {
      const d = activeConversation.descriptor;
      if (d.sceneId && SCENE_GROUP[d.sceneId]) return SCENE_GROUP[d.sceneId];
      if (d.name && NAME_GROUP[d.name]) return NAME_GROUP[d.name];
      if (d.residentPortrait && PORTRAIT_GROUP[d.residentPortrait]) return PORTRAIT_GROUP[d.residentPortrait];
      if (d.npc?.look) {
        const lk = d.npc.look;
        const elder = lk.beard === 'long' || isGrayHex(lk.hair);
        if (lk.sex === 'f') return elder ? 'ef' : 'af';
        if (lk.sex === 'm') return elder ? 'em' : 'am';
      }
      if (d.npc?.sprite === 'oasis_healer') return 'af';
      if (d.npc?.sprite === 'pattig' || d.npc?.sprite === 'alchemist_zosimos') return 'em';
    }

    if (state?.currentTab === 'battle' && state?.battle) {
      const b = state.battle;
      const oppId = (typeof getOpponentProfile === 'function' ? getOpponentProfile(b)?.id : '') || b.nodeId || '';
      if (oppId && SCENE_GROUP[oppId]) return SCENE_GROUP[oppId];
      if (b.enemyName && NAME_GROUP[b.enemyName]) return NAME_GROUP[b.enemyName];
    }

    if ((sceneId && FEMALE_SCENES.has(sceneId)) || (speaker && FEMALE_NAMES.has(speaker))) return 'af';
    return '';
  }

  function lookupSingle(seg, group) {
    const norm = normalizeKey(seg);
    if (!norm) return null;
    if (group) {
      const gh = hashKey('g:' + group + '|' + norm);
      if (hasClipKey(gh)) return gh;
      // Legacy fallback for female prefix if ever present
      if (group === 'af' || group === 'ef' || group === 'yf') {
        const fh = hashKey('f|' + norm);
        if (hasClipKey(fh)) return fh;
      }
    }
    const h = hashKey(norm);
    if (hasClipKey(h)) return h;
    return null;
  }

  function lookupQuizKey(prefix, raw) {
    const norm = normalizeKey(raw);
    if (!norm) return null;
    const h = hashKey(prefix + '|' + norm);
    return hasClipKey(h) ? h : null;
  }

  function lookupQuizText(raw, prof = '', grp = '') {
    if (prof) {
      const k = lookupQuizKey('quiz:' + prof, raw);
      if (k) return k;
    }
    if (grp) {
      const normGrp = (grp === 'ef' || grp === 'yf') ? 'af' : grp;
      const k = lookupQuizKey('quiz_g:' + normGrp, raw);
      if (k) return k;
    }
    return lookupQuizKey('quiz', raw);
  }

  function lookupQuizLabel(choiceIdx, prof = 'stern_scholar') {
    if (prof) {
      const h = hashKey('quiz_lbl:' + prof + '|' + choiceIdx);
      if (hasClipKey(h)) return h;
    }
    const hDef = hashKey('quiz_lbl:stern_scholar|' + choiceIdx);
    if (hasClipKey(hDef)) return hDef;
    const hLegacy = hashKey('quiz_lbl|' + choiceIdx);
    return hasClipKey(hLegacy) ? hLegacy : null;
  }

  function resolveBattleOpponentProfile(b) {
    if (!b) return { oppId: '', profile: 'stern_scholar', group: 'am' };
    let oppId = '';
    if (b.finaleChapter) {
      oppId = 'finale-dionysius';
    } else if (typeof getOpponentProfile === 'function') {
      oppId = getOpponentProfile(b)?.id || '';
    }
    if (!oppId) oppId = b.nodeId || b.mode || 'practice';

    let profile = SCENE_PROFILE[oppId] || NAME_PROFILE[b.enemyName] || '';
    if (!profile) {
      const g = resolveVoiceGroup(b.enemyName || '', oppId);
      const normG = (g === 'ef' || g === 'yf') ? 'af' : g;
      profile = BATTLE_GROUP_PROFILE[normG] || 'stern_scholar';
    }
    const rawGroup = PROFILE_GROUP[profile] || 'am';
    const group = (rawGroup === 'ef' || rawGroup === 'yf') ? 'af' : rawGroup;
    return { oppId, profile, group };
  }

  function inferQuestionOwnerProfile(qObj) {
    if (!qObj) return '';
    const qid = String(qObj.id || '');
    if (qid.startsWith('finale-dionysius')) return 'elder_deep';
    let bestKey = '';
    for (const k of Object.keys(SCENE_PROFILE)) {
      if ((qid === k || qid.startsWith(k + '-') || qid.startsWith(k + '_')) && k.length > bestKey.length) {
        bestKey = k;
      }
    }
    if (bestKey) return SCENE_PROFILE[bestKey];
    if (qObj.nodeId && SCENE_PROFILE[qObj.nodeId]) return SCENE_PROFILE[qObj.nodeId];
    return '';
  }

  function splitSegments(str) {
    const out = [];
    const paras = String(str || '').split(/\n{2,}|\n/).map(p => p.trim()).filter(Boolean);
    for (const p of paras) {
      const opens = (p.match(/「/g) || []).length;
      if (opens > 0 && !(p.startsWith('「') && p.endsWith('」') && opens === 1)) {
        const parts = p
          .replace(/。(「)/g, '。\n$1')
          .replace(/(」)([^」\s])/g, '$1\n$2')
          .split('\n')
          .map(x => x.trim())
          .filter(Boolean);
        if (parts.length > 1) {
          for (const x of parts) out.push(x);
          continue;
        }
      }
      out.push(p);
    }
    return out;
  }

  function resolveClips(rawText, speaker = '', sceneId = '') {
    if (!rawText) return [];
    const str = String(rawText);
    const group = resolveVoiceGroup(speaker, sceneId);
    const direct = lookupSingle(str, group);
    if (direct) return [direct];

    const segs = splitSegments(str);
    if (segs.length > 1) {
      const matched = [];
      for (const seg of segs) {
        const k = lookupSingle(seg, group);
        if (k) matched.push(k);
      }
      if (matched.length > 0) return matched;
    }
    return [];
  }

  function hasClip(rawText, speaker = '', sceneId = '') {
    return resolveClips(rawText, speaker, sceneId).length > 0;
  }

  function totalDurationMs(rawText, speaker = '', sceneId = '') {
    const keys = resolveClips(rawText, speaker, sceneId);
    if (!keys.length) return 0;
    const rate = Math.max(0.7, Math.min(1.3, Number(state?.voiceRate) || 1));
    const ld = activePackDurs();
    let sec = 0;
    for (const k of keys) sec += Number((ld && ld[k]) || DURS[k]) || 0;
    sec += Math.max(0, keys.length - 1) * 0.24;
    return Math.round((sec / rate) * 1000);
  }

  // Decode base64 to cached Blob Object URL (quadrilingual JA + EN + GRC + COP voice pack aware)
  const urlCache = new Map();
  function clipUrl(key) {
    const vLang = curVoiceLang();
    const fromCop = vLang === 'cop';
    const fromGrc = vLang === 'grc';
    const fromEn = vLang === 'en';
    const c = activePackClips();
    if (!c || !Object.prototype.hasOwnProperty.call(c, key)) return '';
    const cacheKey = vLang + ':' + key;
    if (urlCache.has(cacheKey)) return urlCache.get(cacheKey);
    const b64 = c[key];
    if (!b64) return '';
    if (b64.startsWith('./assets/voices/')) return b64;
    if (b64.startsWith('./assets/voices-en/')) return b64;
    if (b64.startsWith('./assets/voices-grc/')) return b64;
    if (b64.startsWith('./assets/voices-cop/')) return b64;
    const mime = (fromCop && window.REALISTIC_VOICE_PACK_COP && window.REALISTIC_VOICE_PACK_COP.mime)
      || (fromGrc && window.REALISTIC_VOICE_PACK_GRC && window.REALISTIC_VOICE_PACK_GRC.mime)
      || (fromEn && window.REALISTIC_VOICE_PACK_EN && window.REALISTIC_VOICE_PACK_EN.mime)
      || MIME;
    try {
      const bin = atob(b64);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
      urlCache.set(cacheKey, url);
      return url;
    } catch {
      return 'data:' + mime + ';base64,' + b64;
    }
  }

  // Single reusable audio player for reliable playback across desktop & mobile Safari/Chrome
  const player = new Audio();
  player.preload = 'auto';

  let playToken = 0;
  let gapTimer = null;
  let isAudioPlaying = false;
  let isAudioPaused = false;
  let activeQueue = []; // array of { key, gapAfter }
  let activeIndex = 0;
  let activeOnEnd = null;
  let activeMode = ''; // 'prologue' | 'dialogue' | 'finale' | 'starter' | 'battle' | 'sample'
  let lastConversationSpeech = null;
  let lastFinaleSpeech = null;
  let lastPrologueSpeech = null;

  // Strict battle audio isolation state
  let battleAudioLocked = false;
  let battleLockTimer = null;
  let battleSpeakSeq = 0;
  let suppressBattleSpeak = false;

  function isInBattleAudioMode() {
    return battleAudioLocked || state?.currentTab === 'battle';
  }

  function lockBattleAudio(withSafetyTimeout = false) {
    battleAudioLocked = true;
    if (battleLockTimer !== null) {
      clearTimeout(battleLockTimer);
      battleLockTimer = null;
    }
    if (withSafetyTimeout) {
      // If encounter flash gets cancelled before entering battle tab, release the lock cleanly
      battleLockTimer = setTimeout(() => {
        battleLockTimer = null;
        if (state?.currentTab !== 'battle') battleAudioLocked = false;
      }, 950);
    }
  }

  function unlockBattleAudio() {
    battleAudioLocked = false;
    if (battleLockTimer !== null) {
      clearTimeout(battleLockTimer);
      battleLockTimer = null;
    }
  }

  function updateSpeakingButtons(speaking) {
    document.querySelectorAll('.rvVoiceBtn').forEach(btn => {
      const isThis = speaking && btn.dataset.rvActive === '1';
      btn.dataset.speaking = isThis ? 'true' : 'false';
      const labelEl = btn.querySelector('.rvVoiceLabel');
      if (labelEl) {
        labelEl.textContent = isThis ? '停止' : (btn.dataset.rvIdleLabel || '声を聞く');
      }
    });
  }

  function clearAudioTimers() {
    if (gapTimer !== null) {
      clearTimeout(gapTimer);
      gapTimer = null;
    }
  }

  function stopAudioOnly() {
    playToken++;
    clearAudioTimers();
    isAudioPlaying = false;
    isAudioPaused = false;
    activeQueue = [];
    activeIndex = 0;
    activeOnEnd = null;
    activeMode = '';
    try {
      player.onended = null;
      player.onerror = null;
      player.onplay = null;
      player.pause();
      player.currentTime = 0;
    } catch {}
    document.querySelectorAll('.rvVoiceBtn[data-rv-active="1"]').forEach(b => delete b.dataset.rvActive);
    updateSpeakingButtons(false);
  }

  function playNextInQueue(token) {
    if (token !== playToken) return;
    if (activeIndex >= activeQueue.length) {
      const done = activeOnEnd;
      isAudioPlaying = false;
      isAudioPaused = false;
      activeMode = '';
      if (typeof setVoiceIndicator === 'function') setVoiceIndicator(false);
      document.querySelectorAll('.rvVoiceBtn[data-rv-active="1"]').forEach(b => delete b.dataset.rvActive);
      updateSpeakingButtons(false);
      if (typeof done === 'function') done(true);
      return;
    }
    const item = activeQueue[activeIndex];
    const key = typeof item === 'string' ? item : item.key;
    const gapAfter = (typeof item === 'object' && Number.isFinite(item.gapAfter)) ? item.gapAfter : 240;
    const url = clipUrl(key);
    if (!url) {
      activeIndex++;
      playNextInQueue(token);
      return;
    }
    const vol = Math.max(0, Math.min(1, Number(state?.voiceVolume ?? 92) / 100));
    const rate = Math.max(0.7, Math.min(1.3, Number(state?.voiceRate) || 1));
    player.src = url;
    player.volume = vol;
    player.playbackRate = rate;
    try {
      player.preservesPitch = true;
      player.webkitPreservesPitch = true;
      player.mozPreservesPitch = true;
    } catch {}

    player.onplay = () => {
      if (token !== playToken) return;
      isAudioPlaying = true;
      isAudioPaused = false;
      if (typeof setVoiceIndicator === 'function') setVoiceIndicator(true);
      updateSpeakingButtons(true);
    };

    const advance = () => {
      if (token !== playToken) return;
      activeIndex++;
      if (activeIndex < activeQueue.length) {
        gapTimer = setTimeout(() => {
          gapTimer = null;
          if (!isAudioPaused) playNextInQueue(token);
        }, gapAfter);
      } else {
        playNextInQueue(token);
      }
    };

    player.onended = advance;
    player.onerror = advance;

    const p = player.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (token !== playToken) return;
        const done = activeOnEnd;
        stopAudioOnly();
        if (typeof setVoiceIndicator === 'function') setVoiceIndicator(false);
        if (typeof done === 'function') done(false);
      });
    }
  }

  function playKeys(keys, opts = {}) {
    if (!keys || !keys.length) return false;
    if (typeof window.stopCurrentSpeech === 'function') window.stopCurrentSpeech();
    else stopAudioOnly();
    const token = ++playToken;
    activeQueue = keys.map(k => (typeof k === 'string' ? { key: k, gapAfter: opts.gapMs ?? 240 } : k));
    activeIndex = 0;
    activeOnEnd = opts.onEnd || null;
    activeMode = opts.mode || 'dialogue';
    isAudioPlaying = true;
    isAudioPaused = false;
    if (opts.button) {
      document.querySelectorAll('.rvVoiceBtn[data-rv-active="1"]').forEach(b => delete b.dataset.rvActive);
      opts.button.dataset.rvActive = '1';
      updateSpeakingButtons(true);
    }
    playNextInQueue(token);
    return true;
  }

  function pauseAudio() {
    if (!isAudioPlaying || isAudioPaused) return;
    isAudioPaused = true;
    clearAudioTimers();
    try { player.pause(); } catch {}
    if (typeof setVoiceIndicator === 'function') setVoiceIndicator(false);
  }

  function resumeAudio() {
    if (!isAudioPlaying || !isAudioPaused) return;
    isAudioPaused = false;
    if (player.src && player.paused && !player.ended && player.currentTime > 0) {
      const p = player.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      if (typeof setVoiceIndicator === 'function') setVoiceIndicator(true);
    } else {
      playNextInQueue(playToken);
    }
  }

  const PERSONA_PITCH = {
    Charon: 0.84,
    Fenrir: 0.90,
    Orus: 0.96,
    Puck: 1.06,
    Aoede: 1.12,
    Kore: 1.08,
  };

  function speakBrowserFallback(rawText, personaOverride, onEnd, forceAllow = false) {
    if ((!state?.browserTtsFallback && !forceAllow) || !('speechSynthesis' in window)) {
      if (typeof onEnd === 'function') onEnd(false);
      return false;
    }
    const rawStr = String(rawText || '').trim();
    if (!rawStr) {
      if (typeof onEnd === 'function') onEnd(false);
      return false;
    }
    const vLang = curVoiceLang();
    const ttsLang = vLang === 'cop' ? 'en' : vLang;
    // Translate BEFORE stripping quotes/brackets so exact I18N dictionary lookup succeeds!
    const translated = ttsLang !== 'ja' && typeof I18N !== 'undefined' && I18N.translate ? I18N.translate(rawStr, ttsLang) : rawStr;
    const rawSpoken = normalizeKey(translated);
    if (!rawSpoken) {
      if (typeof onEnd === 'function') onEnd(false);
      return false;
    }
    const spoken = ttsLang === 'ja'
      ? rawSpoken
          .replace(/上下エジプト/g, 'かみしもエジプト')
          .replace(/上エジプト/g, 'かみエジプト')
          .replace(/下エジプト/g, 'しもエジプト')
          .replace(/上ヌビア/g, 'かみヌビア')
          .replace(/下ヌビア/g, 'しもヌビア')
          .replace(/上メソポタミア/g, 'かみメソポタミア')
          .replace(/下メソポタミア/g, 'しもメソポタミア')
      : rawSpoken;
    const gen = typeof speechGeneration === 'number' ? speechGeneration : 0;
    try {
      const utter = new SpeechSynthesisUtterance(spoken);
      if (ttsLang === 'grc') {
        utter.lang = 'el-GR';
        const elVoice = findGreekBrowserVoice();
        if (elVoice) utter.voice = elVoice;
      } else if (ttsLang === 'en') {
        utter.lang = 'en-US';
        const allVoices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const enVoice = allVoices.find(v => /^en[-_](GB|US)/i.test(v.lang) && v.localService)
          || allVoices.find(v => /^en/i.test(v.lang));
        if (enVoice) utter.voice = enVoice;
      } else {
        const voices = typeof availableJapaneseVoices === 'function' ? availableJapaneseVoices() : [];
        utter.lang = 'ja-JP';
        const selected = voices.find(v => v.voiceURI === state.browserVoiceURI) || voices.find(v => v.localService) || voices[0];
        if (selected) utter.voice = selected;
      }
      utter.rate = Math.max(0.7, Math.min(1.3, Number(state.voiceRate) || 1));
      utter.pitch = PERSONA_PITCH[personaOverride] || 1;
      utter.volume = Math.max(0, Math.min(1, Number(state?.voiceVolume ?? 92) / 100));
      utter.onstart = () => { if (typeof setVoiceIndicator === 'function') setVoiceIndicator(true); };
      utter.onend = utter.onerror = () => {
        if (typeof speechGeneration !== 'number' || gen === speechGeneration) {
          if (typeof setVoiceIndicator === 'function') setVoiceIndicator(false);
          if (typeof onEnd === 'function') onEnd(true);
        }
      };
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      if (typeof setVoiceIndicator === 'function') setVoiceIndicator(false);
      if (typeof onEnd === 'function') onEnd(false);
      return false;
    }
  }

  // 1. Global stopCurrentSpeech & speakDialogue (with strict battle isolation!)
  const origStop = window.stopCurrentSpeech;
  window.stopCurrentSpeech = function () {
    stopAudioOnly();
    if (typeof origStop === 'function') origStop();
  };

  window.speakDialogue = function (speaker, rawText, personaOverride, opts = {}) {
    if (!rawText) return false;
    if (!state?.voiceEnabled && !opts.force) return false;

    // During battle or encounter flash: block ALL map/field/system speech!
    // Only allow explicit battle audio, voice settings samples, or post-battle opponent reaction.
    const inBattle = isInBattleAudioMode();
    if (inBattle && !opts.allowInBattle && opts.mode !== 'battle' && opts.mode !== 'sample') {
      const isReaction = !!(state?.battle?.finished && speaker !== '勝利' && speaker !== '資料収集');
      if (!isReaction) return false;
      // Post-battle opponent reaction: resolve opponent's exact gender/age voice!
      const b = state.battle;
      const oppId = (typeof getOpponentProfile === 'function' ? getOpponentProfile(b)?.id : '') || b.nodeId || '';
      const rKeys = resolveClips(rawText, speaker || b.enemyName || '', oppId);
      if (rKeys.length) {
        return playKeys(rKeys, { ...opts, mode: 'battle', allowInBattle: true });
      }
      return false;
    }

    const keys = resolveClips(rawText, speaker || '', opts.sceneId || '');
    if (keys.length) {
      return playKeys(keys, opts);
    }
    if (isGrcLang() && findGreekBrowserVoice()) {
      if (typeof window.stopCurrentSpeech === 'function') window.stopCurrentSpeech();
      return speakBrowserFallback(rawText, personaOverride, opts.onEnd, true);
    }
    if (typeof window.stopCurrentSpeech === 'function') window.stopCurrentSpeech();
    return speakBrowserFallback(rawText, personaOverride, opts.onEnd);
  };

  // Prevent field dialogue autoSpeak from firing while entering or inside battle
  const origSetFieldDialogue = window.setFieldDialogue;
  if (typeof origSetFieldDialogue === 'function') {
    window.setFieldDialogue = function (speaker, text, voicePersona = 'Orus', autoSpeak = false) {
      if (isInBattleAudioMode()) {
        return origSetFieldDialogue.call(this, speaker, text, voicePersona, false);
      }
      return origSetFieldDialogue.apply(this, arguments);
    };
  }

  // 2. Helper to build a sleek replay/stop button
  function createVoiceBtn(idleLabel, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rvVoiceBtn';
    btn.dataset.rvIdleLabel = idleLabel;
    btn.dataset.speaking = 'false';
    btn.innerHTML = `<span class="rvVoiceBars" aria-hidden="true"><i></i><i></i><i></i></span><span class="rvVoiceLabel">${idleLabel}</span>`;
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      if (btn.dataset.speaking === 'true') {
        window.stopCurrentSpeech();
      } else {
        onClick(btn);
      }
    });
    return btn;
  }

  // 3. Conversation Modal integration
  function ensureConversationVoiceButton() {
    const speakerEl = document.getElementById('conversationSpeaker');
    if (!speakerEl) return null;
    let btn = document.getElementById('conversationVoiceBtn');
    if (!btn) {
      const row = document.createElement('div');
      row.className = 'conversationSpeakerRow';
      speakerEl.parentNode.insertBefore(row, speakerEl);
      row.appendChild(speakerEl);
      btn = createVoiceBtn('声を聞く', b => {
        if (!lastConversationSpeech) return;
        state.voiceEnabled = true;
        if (typeof renderHUD === 'function') renderHUD();
        window.speakDialogue(lastConversationSpeech.speaker, lastConversationSpeech.text, null, {
          force: true, button: b, mode: 'dialogue', sceneId: lastConversationSpeech.sceneId || ''
        });
      });
      btn.id = 'conversationVoiceBtn';
      row.appendChild(btn);
    }
    return btn;
  }

  const origConversationSay = window.conversationSay;
  if (typeof origConversationSay === 'function') {
    window.conversationSay = function (text, phase = 'choices', speaker) {
      const result = origConversationSay.apply(this, arguments);
      try {
        if (isInBattleAudioMode()) return result;
        const a = typeof activeConversation !== 'undefined' ? activeConversation : null;
        const spokenText = a?.fullText || String(text || '');
        const name = speaker || a?.descriptor?.name || '';
        const sid = a?.descriptor?.sceneId || '';
        lastConversationSpeech = { speaker: name, text: spokenText, sceneId: sid };
        const btn = ensureConversationVoiceButton();
        const playable = hasClip(spokenText, name, sid) || !!state?.browserTtsFallback;
        if (btn) btn.hidden = !playable;
        if (state?.voiceEnabled && playable) {
          window.speakDialogue(name, spokenText, null, { button: btn, mode: 'dialogue', sceneId: sid });
        } else {
          window.stopCurrentSpeech();
        }
      } catch {}
      return result;
    };
  }

  // 4. Starter Companion Choice Modal integration (Mani + 3 Pappos preview voices)
  function ensureStarterVoiceButton() {
    const speech = document.getElementById('starterManiSpeech');
    if (!speech) return null;
    const strong = speech.previousElementSibling;
    let btn = document.getElementById('starterManiVoiceBtn');
    if (!btn && strong) {
      const row = document.createElement('div');
      row.className = 'rvStarterRow';
      strong.parentNode.insertBefore(row, strong);
      row.appendChild(strong);
      btn = createVoiceBtn('マニの声を聞く', b => {
        state.voiceEnabled = true;
        if (typeof renderHUD === 'function') renderHUD();
        window.speakDialogue('マニ', sourceTextOf(speech), 'Charon', { force: true, button: b, mode: 'starter', sceneId: 'mani' });
      });
      btn.id = 'starterManiVoiceBtn';
      row.appendChild(btn);
    }
    return btn;
  }

  const origOpenStarter = window.openStarterChoice;
  if (typeof origOpenStarter === 'function') {
    window.openStarterChoice = function () {
      const res = origOpenStarter.apply(this, arguments);
      try {
        const btn = ensureStarterVoiceButton();
        const speech = sourceTextOf(document.getElementById('starterManiSpeech'));
        if (state?.voiceEnabled && speech && hasClip(speech, 'マニ', 'mani')) {
          setTimeout(() => {
            if (!document.getElementById('starterChoiceModal')?.classList.contains('hidden')) {
              window.speakDialogue('マニ', speech, 'Charon', { button: btn, mode: 'starter', sceneId: 'mani' });
            }
          }, 180);
        }
      } catch {}
      return res;
    };
  }

  const origSelectStarter = window.selectStarterCandidate;
  if (typeof origSelectStarter === 'function') {
    window.selectStarterCandidate = function (id) {
      const res = origSelectStarter.apply(this, arguments);
      try {
        if (res && state?.voiceEnabled) {
          const c = Array.isArray(STARTER_COMPANIONS) ? STARTER_COMPANIONS.find(x => x.id === id) : null;
          const sid = 'starter_' + id;
          const greeting = (typeof STARTER_CONVERSATIONS !== 'undefined' && STARTER_CONVERSATIONS[id]?.opening) || c?.description;
          if (greeting && hasClip(greeting, c?.name || 'パッポス', sid)) {
            window.speakDialogue(c?.name || 'パッポス', greeting, 'Puck', { mode: 'starter', sceneId: sid });
          }
        }
      } catch {}
      return res;
    };
  }

  const origCloseStarter = window.closeStarterChoice;
  if (typeof origCloseStarter === 'function') {
    window.closeStarterChoice = function () {
      window.stopCurrentSpeech();
      return origCloseStarter.apply(this, arguments);
    };
  }

  // 5. Battle Lifecycle Isolation + Full Quiz Read-Aloud + Instant Cutoff on Next Quiz
  function ensureBattleQuizVoiceButton() {
    const tools = document.querySelector('#viewBattle .battleQuestionTools');
    if (!tools) return null;
    let btn = document.getElementById('rvBattleQuizVoiceBtn');
    if (!btn) {
      btn = createVoiceBtn('読み上げ', () => {
        state.voiceEnabled = true;
        if (typeof renderHUD === 'function') renderHUD();
        window.speakCurrentBattleQuestion(true);
      });
      btn.id = 'rvBattleQuizVoiceBtn';
      btn.classList.add('rvBattleQuizBtn');
      const ref = document.getElementById('battleReadQuestionBtn');
      if (ref && ref.parentNode === tools) tools.insertBefore(btn, ref);
      else tools.appendChild(btn);
    }
    return btn;
  }

  function buildBattleQuizQueue(b, qObj) {
    if (!qObj || !qObj.q) return null;
    const opp = resolveBattleOpponentProfile(b);
    let qKey = null;
    let voiceProf = opp.profile;
    let matchKind = 'prof'; // 'prof' | 'grp' | 'owner'

    // 1) Exact opponent character voice (56 historical bosses, city bosses with distinct voices, finale, optional opponents)
    qKey = lookupQuizKey('quiz:' + opp.profile, qObj.q);
    if (!qKey) {
      // 2) Opponent's exact gender x age group voice (shared questionPool across city bosses, wild, trainers, practice, review)
      qKey = lookupQuizKey('quiz_g:' + opp.group, qObj.q);
      if (qKey) {
        matchKind = 'grp';
        voiceProf = BATTLE_GROUP_PROFILE[opp.group] || opp.profile;
      }
    }
    if (!qKey) {
      // 3) Owner fallback (e.g., review mode replaying a missed historical boss or optional opponent question)
      const ownerProf = inferQuestionOwnerProfile(qObj);
      const candidates = ownerProf
        ? [ownerProf, 'stern_scholar', 'elder_deep', 'old_man', 'calm_male', 'artisan_male', 'young_male', 'boy_youth', 'soldier_guard', 'mani', 'female_scholar', 'female_calm', 'female_young']
        : ['stern_scholar', 'elder_deep', 'old_man', 'calm_male', 'artisan_male', 'young_male', 'boy_youth', 'soldier_guard', 'mani', 'female_scholar', 'female_calm', 'female_young'];
      for (const p of candidates) {
        const k = lookupQuizKey('quiz:' + p, qObj.q);
        if (k) {
          qKey = k;
          matchKind = 'owner';
          voiceProf = p;
          break;
        }
      }
    }
    if (!qKey) {
      qKey = lookupQuizKey('quiz', qObj.q);
      if (qKey) {
        matchKind = 'owner';
        voiceProf = inferQuestionOwnerProfile(qObj) || opp.profile;
      }
    }
    if (!qKey) return null;

    const queue = [{ key: qKey, gapAfter: 320 }];
    const choices = Array.isArray(qObj.choices) ? qObj.choices : [];
    const hidden = Array.isArray(b.hiddenChoiceIndices) ? b.hiddenChoiceIndices : [];
    for (let i = 0; i < choices.length; i++) {
      if (hidden.includes(i)) continue;
      let cKey = null;
      if (matchKind === 'prof') {
        cKey = lookupQuizKey('quiz:' + opp.profile, choices[i])
          || lookupQuizKey('quiz_g:' + opp.group, choices[i])
          || lookupQuizKey('quiz', choices[i]);
      } else if (matchKind === 'grp') {
        cKey = lookupQuizKey('quiz_g:' + opp.group, choices[i])
          || lookupQuizKey('quiz:' + voiceProf, choices[i])
          || lookupQuizKey('quiz', choices[i]);
      } else {
        cKey = lookupQuizKey('quiz:' + voiceProf, choices[i])
          || lookupQuizKey('quiz_g:' + (PROFILE_GROUP[voiceProf] || 'am'), choices[i])
          || lookupQuizKey('quiz', choices[i]);
      }
      if (!cKey) return null;
      const lblKey = lookupQuizLabel(i, voiceProf);
      if (lblKey) queue.push({ key: lblKey, gapAfter: 80 });
      queue.push({ key: cKey, gapAfter: 250 });
    }
    return queue;
  }

  window.speakCurrentBattleQuestion = function (force = false) {
    if (suppressBattleSpeak && !force) return false;
    battleSpeakSeq++;
    // Always cut off ANY prior quiz or map audio immediately!
    window.stopCurrentSpeech();

    const b = state?.battle;
    if (!b || b.finished) return false;
    if (state?.currentTab !== 'battle' && !force) return false;
    if (!state?.voiceEnabled && !force) return false;

    const qObj = b.questions?.[b.currentIndex];
    if (!qObj || !qObj.q) return false;

    const btn = ensureBattleQuizVoiceButton();
    const queue = buildBattleQuizQueue(b, qObj);
    const vLang = curVoiceLang();
    if (queue && queue.length) {
      return playKeys(queue, { mode: 'battle', allowInBattle: true, button: btn });
    }
    if (vLang === 'grc' && findGreekBrowserVoice()) {
      const trG = s => (typeof I18N !== 'undefined' && I18N.translate ? I18N.translate(s, 'grc') : s);
      const gLabels = ['Α', 'Β', 'Γ', 'Δ'];
      const hidden = Array.isArray(b.hiddenChoiceIndices) ? b.hiddenChoiceIndices : [];
      const choiceText = (qObj.choices || [])
        .map((c, i) => (hidden.includes(i) ? '' : `${gLabels[i] || (i + 1)}, ${trG(c)}`))
        .filter(Boolean)
        .join('. ');
      const fullQ = trG(qObj.q) + (choiceText ? '. ' + choiceText : '');
      return speakBrowserFallback(fullQ, b.voicePersona || 'Orus', null, true);
    }

    // Safety fallback via browser speech synthesis if an unknown quiz ever appears
    const nonJa = vLang !== 'ja';
    const tr = s => (nonJa && typeof I18N !== 'undefined' && I18N.translate ? I18N.translate(s, vLang) : s);
    const labels = vLang === 'grc' ? ['Α', 'Β', 'Γ', 'Δ'] : vLang === 'en' ? ['A', 'B', 'C', 'D'] : ['エー', 'ビー', 'シー', 'ディー'];
    const sep = nonJa ? '. ' : '。';
    const comma = nonJa ? ', ' : '、';
    const hidden = Array.isArray(b.hiddenChoiceIndices) ? b.hiddenChoiceIndices : [];
    const choiceText = (qObj.choices || [])
      .map((c, i) => (hidden.includes(i) ? '' : `${labels[i] || (i + 1)}${comma}${tr(c)}`))
      .filter(Boolean)
      .join(sep);
    const fullQ = tr(qObj.q) + (choiceText ? sep + choiceText : '');
    return speakBrowserFallback(fullQ, b.voicePersona || 'Orus', null, true);
  };

  // Stop map/field voices the INSTANT an encounter flash starts!
  const origTriggerFlash = window.triggerFlashAndStartBattle;
  if (typeof origTriggerFlash === 'function') {
    window.triggerFlashAndStartBattle = function (cb) {
      window.stopCurrentSpeech();
      lockBattleAudio(true);
      const wrappedCb = typeof cb === 'function' ? function () {
        window.stopCurrentSpeech();
        lockBattleAudio(false);
        return cb.apply(this, arguments);
      } : cb;
      return origTriggerFlash.call(this, wrappedCb);
    };
  }

  // Ensure every battle entry function stops map audio cleanly first
  for (const fnName of ['startNodeBattle', 'startWildOrTrainerBattle', 'startFreePracticeQuiz']) {
    const origFn = window[fnName];
    if (typeof origFn === 'function') {
      window[fnName] = function () {
        window.stopCurrentSpeech();
        lockBattleAudio(false);
        return origFn.apply(this, arguments);
      };
    }
  }

  // Fix startReview(): suppress the discarded random practice Q and read the real review Q1!
  const origStartReview = window.startReview;
  if (typeof origStartReview === 'function') {
    window.startReview = function () {
      window.stopCurrentSpeech();
      lockBattleAudio(false);
      suppressBattleSpeak = true;
      let res;
      try {
        res = origStartReview.apply(this, arguments);
      } finally {
        suppressBattleSpeak = false;
      }
      if (state?.currentTab === 'battle' && state?.battle && !state.battle.finished) {
        window.speakCurrentBattleQuestion();
      }
      return res;
    };
  }

  // Stop quiz reading immediately when player selects an answer
  const origHandleAnswerChoice = window.handleAnswerChoice;
  if (typeof origHandleAnswerChoice === 'function') {
    window.handleAnswerChoice = function () {
      const b = state?.battle;
      const wasPending = !!(b && !b.answeredCurrent && !b.finished);
      const res = origHandleAnswerChoice.apply(this, arguments);
      if (wasPending && state?.battle === b && b.answeredCurrent) {
        window.stopCurrentSpeech();
      }
      return res;
    };
  }

  // Stop previous quiz immediately when advancing to the next quiz (or ending battle)
  const origHandleNextQuestion = window.handleNextQuestion;
  if (typeof origHandleNextQuestion === 'function') {
    window.handleNextQuestion = function () {
      const b = state?.battle;
      const canAdvance = !!(
        b && b.answeredCurrent && !b.finished &&
        !(b.feedbackUntil && performance.now() < b.feedbackUntil)
      );
      if (canAdvance) {
        window.stopCurrentSpeech();
      }
      return origHandleNextQuestion.apply(this, arguments);
    };
  }

  // Stop ALL voices on tab switch; lock battle audio when entering battle, unlock when leaving
  const origSwitchTab = window.switchTab;
  if (typeof origSwitchTab === 'function') {
    window.switchTab = function (tab) {
      window.stopCurrentSpeech();
      if (tab === 'battle') lockBattleAudio(false);
      else unlockBattleAudio();

      const seqBefore = battleSpeakSeq;
      const res = origSwitchTab.apply(this, arguments);

      if (tab === 'battle') {
        ensureBattleQuizVoiceButton();
        // If user switched to battle tab directly to resume an active unanswered quiz, read it!
        setTimeout(() => {
          if (
            seqBefore === battleSpeakSeq &&
            state?.currentTab === 'battle' &&
            state?.battle &&
            !state.battle.finished &&
            !state.battle.answeredCurrent &&
            state?.voiceEnabled &&
            !isAudioPlaying
          ) {
            window.speakCurrentBattleQuestion();
          }
        }, 0);
      }
      return res;
    };
  }

  // Immediately stop any active battle reaction/quiz speech before retrying a battle
  document.addEventListener('click', e => {
    const act = e.target?.closest?.('[data-action]')?.dataset?.action;
    if (act === 'retry-battle') {
      window.stopCurrentSpeech();
      lockBattleAudio(false);
    }
  }, true);

  // Add replay voice button inside battle reactions modal
  const origOpenBattleDetails = window.openBattleDetails;
  if (typeof origOpenBattleDetails === 'function') {
    window.openBattleDetails = function (mode = 'question') {
      const res = origOpenBattleDetails.apply(this, arguments);
      try {
        if (mode === 'reaction' || mode === 'outcome') {
          const reactBox = document.querySelector('#battleReadingContent .battleReaction > div');
          const r = window.BATTLE_REACTIONS?.reaction?.();
          const b = state?.battle;
          const oppId = (typeof getOpponentProfile === 'function' ? getOpponentProfile(b)?.id : '') || b?.nodeId || '';
          if (reactBox && r?.text && hasClip(r.text, r.name, oppId) && !reactBox.querySelector('.rvBattleVoiceChip')) {
            const btn = createVoiceBtn('もう一度聞く', bt => {
              state.voiceEnabled = true;
              if (typeof renderHUD === 'function') renderHUD();
              window.speakDialogue(r.name, r.text, b?.voicePersona || 'Orus', {
                force: true, button: bt, mode: 'battle', allowInBattle: true, sceneId: oppId
              });
            });
            btn.classList.add('rvBattleVoiceChip');
            reactBox.appendChild(btn);
          }
        }
      } catch {}
      return res;
    };
  }

  // 6. Finale Chapter integration (multi-speaker drama + replay buttons!)
  function enhanceFinaleDom() {
    const doc = document.getElementById('finaleDocument');
    const modal = document.getElementById('readerModal');
    if (!doc || !modal || modal.classList.contains('hidden') || !modal.classList.contains('hasFinale')) return;
    if (isInBattleAudioMode()) return;

    const mainText = (() => {
      const paraBox = doc.querySelector('.finaleParagraphs');
      if (paraBox) return [...paraBox.querySelectorAll('p')].map(p => sourceTextOf(p).trim()).filter(Boolean).join('\n\n');
      const speech = doc.querySelector('.finaleSpeech');
      if (speech) return [...speech.querySelectorAll(':scope > p')].filter(p => !p.classList.contains('finaleSpeaker') && !p.classList.contains('finaleHint')).map(p => sourceTextOf(p).trim()).filter(Boolean).join('\n\n');
      const arrival = doc.querySelector('.finaleArrival > div');
      if (arrival) return [...arrival.querySelectorAll(':scope > p')].map(p => sourceTextOf(p).trim()).filter(Boolean).join('');
      const ending = doc.querySelector('.finaleEnding');
      if (ending) return sourceTextOf(ending.querySelector('p')).trim() || '';
      return '';
    })();

    const replyBox = doc.querySelector('.finaleReply');
    const replyText = replyBox
      ? [...replyBox.querySelectorAll('p')].filter(p => !p.classList.contains('finaleSpeaker')).map(p => sourceTextOf(p).trim()).filter(Boolean).join('\n\n')
      : '';

    if (mainText && hasClip(mainText)) {
      const host = doc.querySelector('.finaleSpeech') || doc.querySelector('.finaleArrival > div') || doc.querySelector('.finaleEnding');
      if (host && !host.querySelector('.rvFinaleMainBtn')) {
        const spk = host.querySelector('.finaleSpeaker');
        const btn = createVoiceBtn('場面を聴く', b => {
          state.voiceEnabled = true;
          if (typeof renderHUD === 'function') renderHUD();
          window.speakDialogue('終章', mainText, null, { force: true, button: b, mode: 'finale' });
        });
        btn.classList.add('rvFinaleMainBtn');
        if (spk) {
          const bar = document.createElement('div');
          bar.className = 'rvFinaleBar';
          spk.parentNode.insertBefore(bar, spk);
          bar.appendChild(spk);
          bar.appendChild(btn);
        } else {
          host.prepend(btn);
        }
      }
    }

    if (replyBox && replyText && hasClip(replyText) && !replyBox.querySelector('.rvFinaleReplyBtn')) {
      const spk = replyBox.querySelector('.finaleSpeaker');
      const btn = createVoiceBtn('返答を聴く', b => {
        state.voiceEnabled = true;
        if (typeof renderHUD === 'function') renderHUD();
        window.speakDialogue('終章', replyText, null, { force: true, button: b, mode: 'finale' });
      });
      btn.classList.add('rvFinaleReplyBtn');
      if (spk) {
        const bar = document.createElement('div');
        bar.className = 'rvFinaleBar';
        spk.parentNode.insertBefore(bar, spk);
        bar.appendChild(spk);
        bar.appendChild(btn);
      } else {
        replyBox.prepend(btn);
      }
    }

    const activeText = replyText || mainText;
    const activeBtn = replyText ? doc.querySelector('.rvFinaleReplyBtn') : doc.querySelector('.rvFinaleMainBtn');
    if (activeText && activeText !== lastFinaleSpeech) {
      lastFinaleSpeech = activeText;
      if (state?.voiceEnabled && hasClip(activeText)) {
        window.speakDialogue('終章', activeText, null, { button: activeBtn, mode: 'finale' });
      }
    }
  }

  const origCloseReader = window.closeReader;
  if (typeof origCloseReader === 'function') {
    window.closeReader = function () {
      lastFinaleSpeech = null;
      window.stopCurrentSpeech();
      return origCloseReader.apply(this, arguments);
    };
  }

  function watchFinale() {
    const doc = document.getElementById('finaleDocument');
    if (!doc) return;
    const obs = new MutationObserver(() => enhanceFinaleDom());
    obs.observe(doc, { childList: true, subtree: true });
  }

  // 7. Title-screen voice preference
  function syncOpeningVoiceButton() {
    const btn = document.getElementById('openingVoice');
    if (!btn) return;
    const on = !!state?.voiceEnabled;
    btn.innerHTML = `<span aria-hidden="true">${on ? '🔊' : '🔇'}</span> 声 ${on ? 'ON' : 'OFF'}`;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? '序章のナレーションをオフにする' : '序章のナレーションをオンにする');
  }

  function ensureOpeningVoiceButton() {
    const soundBtn = document.getElementById('openingSound');
    if (!soundBtn || document.getElementById('openingVoice')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'openingVoice';
    btn.className = 'openingVoice';
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      state.voiceEnabled = !state.voiceEnabled;
      syncOpeningVoiceButton();
      if (typeof renderHUD === 'function') renderHUD();
      if (typeof saveState === 'function') saveState();
      if (!state.voiceEnabled) window.stopCurrentSpeech();
    });
    if (soundBtn.parentNode) soundBtn.parentNode.insertBefore(btn, soundBtn);
    syncOpeningVoiceButton();
  }

  // 8. Enhanced Voice Settings Modal UI + Save Persistence
  function enhanceVoiceModal() {
    const modal = document.getElementById('voiceSettingsModal');
    if (!modal || modal.dataset.rvEnhanced === '1') return;
    modal.dataset.rvEnhanced = '1';

    const title = document.getElementById('voiceSettingsTitle');
    if (title) title.textContent = 'セリフ音声・バトルクイズ読み上げ';

    const body = modal.querySelector('.voiceBody');
    if (!body) return;

    const firstP = body.querySelector('p');
    if (firstP) {
      firstP.textContent = '序章・登場人物・すべての町の人々・名士・終章のセリフを性別や年代（女性・老人・若者・成人）に合わせて配役し、バトル中の全クイズ設問・選択肢もリアルな日本語ニューラル音声で読み上げます。音声は必要に応じて読み込みます。';
    }

    const badge = document.createElement('p');
    badge.className = 'rvSettingsBadge';
    badge.id = 'rvPackBadge';
    badge.textContent = `収録済みリアル音声：${PACK.count || Object.keys(CLIPS).length} クリップ（21種の声質配役・バトルクイズ全問対応）`;
    body.insertBefore(badge, firstP ? firstP.nextSibling : body.firstChild);

    const enableLabel = document.createElement('label');
    enableLabel.className = 'rvCheckRow';
    enableLabel.innerHTML = '<input type="checkbox" id="rvEnableInput" /><span>キャラクター音声・バトルクイズ読み上げを有効にする</span>';
    badge.insertAdjacentElement('afterend', enableLabel);

    const volRow = document.createElement('div');
    volRow.className = 'rvSettingsRow';
    volRow.innerHTML = '<label for="rvVolumeInput" style="margin:0">声の大きさ</label><output id="rvVolumeOut" for="rvVolumeInput">92%</output>';
    enableLabel.insertAdjacentElement('afterend', volRow);

    const volInput = document.createElement('input');
    volInput.type = 'range';
    volInput.id = 'rvVolumeInput';
    volInput.min = '10';
    volInput.max = '100';
    volInput.step = '2';
    volInput.value = '92';
    volInput.addEventListener('input', () => {
      const out = document.getElementById('rvVolumeOut');
      if (out) out.textContent = volInput.value + '%';
      if (state) state.voiceVolume = Number(volInput.value);
      try { player.volume = Number(volInput.value) / 100; } catch {}
    });
    volRow.insertAdjacentElement('afterend', volInput);

    // Audition sample buttons across 女性 / 老人 / 若者 / ナレーション
    const sampleGrid = document.createElement('div');
    sampleGrid.className = 'rvSampleGrid';
    const samples = [
      ['序章の語り', PROLOGUE.SCENES[0].head + '。' + PROLOGUE.SCENES[0].text, ''],
      ['女性（青のパッポス）', '私はパッポス。話したいことがあれば聞こう。答えを急がず、何を問うているのか、一緒に考えてみよう。', 'starter_blue'],
      ['老人（長老）', '「封を解く前に、あなたに問う。残された言葉を、誰かに都合のよい結論へ曲げずに読めるか。」', 'finale-dionysius'],
      ['若者（赤のパッポス）', '呼んでくれてありがとう。少し足を休めようか。僕はパッポス。困った時には、遠慮なく声をかけてくれ。', 'starter_red'],
    ];
    for (const [label, sampleText, sid] of samples) {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.textContent = '🔊 ' + label;
      sb.addEventListener('click', e => {
        e.preventDefault();
        if (typeof saveBrowserVoiceSettings === 'function') saveBrowserVoiceSettings();
        state.voiceEnabled = true;
        const cb = document.getElementById('rvEnableInput');
        if (cb) cb.checked = true;
        if (typeof renderHUD === 'function') renderHUD();
        window.speakDialogue(label, sampleText, null, { force: true, mode: 'sample', sceneId: sid });
      });
      sampleGrid.appendChild(sb);
    }
    volInput.insertAdjacentElement('afterend', sampleGrid);

    const browserLabel = modal.querySelector('label[for="browserVoiceSelect"]');
    if (browserLabel && browserLabel.parentNode) {
      const fbLabel = document.createElement('label');
      fbLabel.className = 'rvCheckRow';
      fbLabel.innerHTML = '<input type="checkbox" id="rvBrowserFallbackInput" /><span>未収録の台詞も端末の読み上げ音声で補う</span>';
      browserLabel.parentNode.insertBefore(fbLabel, browserLabel);
      browserLabel.textContent = '補助読み上げ用の端末音声（任意）';
    }
  }

  const origRenderVoiceControls = window.renderBrowserVoiceControls;
  if (typeof origRenderVoiceControls === 'function') {
    window.renderBrowserVoiceControls = function () {
      enhanceVoiceModal();
      const res = origRenderVoiceControls.apply(this, arguments);
      try {
        const en = document.getElementById('rvEnableInput');
        if (en) en.checked = !!state?.voiceEnabled;
        const vol = document.getElementById('rvVolumeInput');
        const out = document.getElementById('rvVolumeOut');
        const vVal = Math.max(10, Math.min(100, Number(state?.voiceVolume ?? 92)));
        if (vol) vol.value = String(vVal);
        if (out) out.textContent = vVal + '%';
        const fb = document.getElementById('rvBrowserFallbackInput');
        if (fb) fb.checked = !!state?.browserTtsFallback;
        const badge = document.getElementById('rvPackBadge');
        const activeCnt = activePackCount() || PACK.count || Object.keys(CLIPS).length;
        if (badge) {
          if (!badge.dataset.rvBase) badge.dataset.rvBase = sourceTextOf(badge);
          badge.textContent = badge.dataset.rvBase.replace(/\d+/, String(activeCnt));
        }
        const status = document.getElementById('voiceEngineStatusText');
        if (status) {
          status.textContent = `リアル音声 ${activeCnt} クリップ（全セリフ＋全バトルクイズ）を再生できます。`;
        }
      } catch {}
      return res;
    };
  }

  const origSaveVoiceSettings = window.saveBrowserVoiceSettings;
  if (typeof origSaveVoiceSettings === 'function') {
    window.saveBrowserVoiceSettings = function () {
      const res = origSaveVoiceSettings.apply(this, arguments);
      try {
        const en = document.getElementById('rvEnableInput');
        if (en) state.voiceEnabled = !!en.checked;
        const vol = document.getElementById('rvVolumeInput');
        if (vol) state.voiceVolume = Math.max(10, Math.min(100, Math.round(Number(vol.value) || 92)));
        const fb = document.getElementById('rvBrowserFallbackInput');
        if (fb) state.browserTtsFallback = !!fb.checked;
        syncOpeningVoiceButton();
        if (typeof renderHUD === 'function') renderHUD();
      } catch {}
      return res;
    };
  }

  // 9. Save state migration & persistence
  const origNormaliseSave = window.normaliseSave;
  if (typeof origNormaliseSave === 'function') {
    window.normaliseSave = function (raw) {
      const st = origNormaliseSave.apply(this, arguments);
      st.voiceVolume = Math.max(10, Math.min(100, Number(raw?.voiceVolume ?? 92)));
      st.browserTtsFallback = raw?.browserTtsFallback === true;
      if (!raw || !raw.voicePackVersion) {
        st.voiceEnabled = true;
      }
      st.voicePackVersion = 4;
      return st;
    };
  }

  const origRenderHUD = window.renderHUD;
  if (typeof origRenderHUD === 'function') {
    window.renderHUD = function () {
      const res = origRenderHUD.apply(this, arguments);
      try {
        const campVoice = document.getElementById('campVoice');
        if (campVoice) campVoice.textContent = 'セリフ音声 ' + (state.voiceEnabled ? 'ON' : 'OFF');
        syncOpeningVoiceButton();
      } catch {}
      return res;
    };
  }

  // 10. Recorded speech for the prologue and the game (quadrilingual JA + EN + GRC + COP)
  window.REALISTIC_VOICE = {
    version: PACK.version || 4,
    count: PACK.count || Object.keys(CLIPS).length,
    get enCount() { const ec = enClips(); return ec ? Object.keys(ec).length : 0; },
    get grcCount() { const gc = grcClips(); return gc ? Object.keys(gc).length : 0; },
    get copCount() { const cc = copClips(); return cc ? Object.keys(cc).length : 0; },
    get lang() { return curVoiceLang(); },
    hasEnPack: () => { const ec = enClips(); return !!(ec && Object.keys(ec).length); },
    hasGrcPack: () => { const gc = grcClips(); return !!(gc && Object.keys(gc).length); },
    hasCopPack: () => { const cc = copClips(); return !!(cc && Object.keys(cc).length); },
    hasClip,
    lookupQuizText,
    lookupQuizLabel,
    resolveVoiceGroup,
    resolveBattleOpponentProfile,
    buildBattleQuizQueue,
    totalDurationMs,
    get isPlaying() { return isAudioPlaying && !isAudioPaused; },
    get mode() { return activeMode; },
    get battleLocked() { return isInBattleAudioMode(); },
    pause: pauseAudio,
    resume: resumeAudio,
    stop: () => window.stopCurrentSpeech(),
    playPrologue(sceneIdx, text, onDone, force = false) {
      lastPrologueSpeech = text ? { sceneIdx, text, onDone } : null;
      if ((!state?.voiceEnabled && !force) || !text) {
        stopAudioOnly();
        return false;
      }
      const keys = resolveClips(text);
      if (keys.length) return playKeys(keys, { mode: 'prologue', onEnd: onDone });
      if (isGrcLang() && findGreekBrowserVoice()) {
        return speakBrowserFallback(text, 'Charon', onDone, true);
      }
      return false;
    },
    syncOpeningVoiceButton,
  };

  window.addEventListener('adda-lang-change', () => {
    const wasPlaying = isAudioPlaying && !isAudioPaused;
    const prevMode = activeMode;
    window.stopCurrentSpeech();
    syncOpeningVoiceButton();
    if (typeof renderBrowserVoiceControls === 'function') {
      try { renderBrowserVoiceControls(); } catch {}
    }
    if (!state?.voiceEnabled) return;
    // Seamlessly restart active voice in the newly chosen language!
    try {
      const proRoot = document.getElementById('prologueRoot');
      if (proRoot && !proRoot.classList.contains('hidden') && lastPrologueSpeech) {
        window.REALISTIC_VOICE.playPrologue(lastPrologueSpeech.sceneIdx, lastPrologueSpeech.text, lastPrologueSpeech.onDone, true);
        return;
      }
      if (state?.currentTab === 'battle' && state?.battle && !state.battle.finished && !state.battle.answeredCurrent) {
        window.speakCurrentBattleQuestion();
        return;
      }
      const convModal = document.getElementById('conversationModal');
      if (convModal && !convModal.classList.contains('hidden') && lastConversationSpeech) {
        const btn = document.getElementById('conversationVoiceBtn');
        window.speakDialogue(lastConversationSpeech.speaker, lastConversationSpeech.text, null, {
          button: btn, mode: 'dialogue', sceneId: lastConversationSpeech.sceneId || ''
        });
        return;
      }
      const starterModal = document.getElementById('starterChoiceModal');
      if (starterModal && !starterModal.classList.contains('hidden')) {
        const sp = sourceTextOf(document.getElementById('starterManiSpeech'));
        if (sp) window.speakDialogue('マニ', sp, 'Charon', { mode: 'starter', sceneId: 'mani' });
        return;
      }
      const readerModal = document.getElementById('readerModal');
      if (readerModal && !readerModal.classList.contains('hidden') && readerModal.classList.contains('hasFinale') && lastFinaleSpeech) {
        window.speakDialogue('終章', lastFinaleSpeech, null, { mode: 'finale' });
      }
    } catch {}
  });

  function initRealisticVoices() {
    if (typeof state === 'object' && state) {
      if (state.voiceVolume === undefined) state.voiceVolume = 92;
      if (state.browserTtsFallback === undefined) state.browserTtsFallback = false;
      if (!state.voicePackVersion) {
        state.voiceEnabled = true;
      }
      state.voicePackVersion = 4;
    }
    ensureOpeningVoiceButton();
    ensureBattleQuizVoiceButton();
    enhanceVoiceModal();
    watchFinale();
    if (typeof renderHUD === 'function') renderHUD();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRealisticVoices, { once: true });
  } else {
    initRealisticVoices();
  }
})();
