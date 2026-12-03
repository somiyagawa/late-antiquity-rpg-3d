
/* The meal of the Elect, and hearers won in debate.
 * Addā, as one of the Elect, does not pick fruit himself: melons and cucumbers come as alms from hearers.
 * Eating them restores the party's HP and releases the light particles bound in them (Manichaean teaching
 * as reported by Augustine and summarised by Sundermann). A fictional opponent beaten in debate becomes a
 * hearer and offers alms; real historical persons are never "converted" by the game.
 */
const LIGHT_MEAL = (() => {
  const SRC = {
    faustus: {title: 'アウグスティヌス『ファウストゥス駁論』5.10（NPNF英訳・ラテン語原文, BKV）', url: 'https://bkv.unifr.ch/works/cpl-321/versions/reply-to-faustus-the-manichaean/divisions/33'},
    conf: {title: 'アウグスティヌス『告白』3.10.18（NPNF英訳, CCEL）', url: 'https://www.ccel.org/ccel/schaff/npnf101.vi.III.X.html'},
    eir: {title: 'W. Sundermann, “Manicheism i. General survey”, Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/articles/manicheism-1-general-survey'}
  };
  const FOOD = {
    melon: {name: 'メロン', portion: 'メロン1つ', hp: 60, light: 25},
    cucumber: {name: 'キュウリ', portion: 'キュウリ1本', hp: 35, light: 15}
  };
  const NOTE = {
    id: 'manichaean_meal', title: '選ばれた者の食事',
    description: 'マニ教では、選ばれた者（エレクトス）は肉も酒も口にせず、果実や野菜を食べることで、そこに閉じ込められた光の粒子を解き放つと考えられた。スンダーマンは、選ばれた者がメロン・キュウリ・ブドウなどを食べて光の粒子を自由にし、光は彼らの讃歌と祈りとともに新しい楽園へ昇ると説明する。聴聞者（アウディトル）の務めは、選ばれた者にだけ、食べ物・衣・住まいを施すことだった。\n\nアウグスティヌスは、果実を選ばれた者が自分で摘まず、他人の手で摘まれた実を食べて神の粒子を解き放つ、という教えを伝える（『告白』3.10.18）。また、功徳を積んだ聴聞者の魂はメロンやキュウリに生まれ変わり、選ばれた者に食べられて清められる、とマニ教徒が説いたと批判している（『ファウストゥス駁論』5.10）。\n\nゲームでは、聴聞者から施されたメロンとキュウリを食べると、仲間のHPが回復し、光の粒子が増えます。',
    period: '3世紀以来のマニ教の教え（4世紀末〜5世紀初頭のアウグスティヌスの証言を含む）', kind: 'マニ教の教え', place: '旅の食事',
    evidence: 'アウグスティヌスは一時マニ教の聴聞者で、のちにこれを離れて批判した立場から書いています。教えの要約は Encyclopaedia Iranica に拠り、HP回復と数値はゲームの仕組みです。',
    sourceTitle: SRC.eir.title, sourceUrl: SRC.eir.url, sources: [SRC.eir, SRC.conf, SRC.faustus],
    nextStep: 'クテシフォンでは、朝のパン焼き職人にメロンを、渡し場の船頭にキュウリを分けてもらえます。論戦に勝って聴聞者になった相手からも食べ物を受け取れます。'
  };
  let ready = false;
  const n = k => Math.max(0, Number(state[k]) || 0);

  // ------------------------------------------------------------ eating
  function eat(kind) {
    const f = FOOD[kind]; if (!f) return false;
    const key = kind === 'melon' ? 'melons' : 'cucumbers';
    if (n(key) <= 0) { if (typeof showToast === 'function') showToast(f.name + 'がありません。街の人に話しかけて、食べ物を分けてもらいましょう。'); return false; }
    state[key] = n(key) - 1;
    let healed = 0;
    for (const m of state.party || []) { const before = m.hp; m.hp = Math.min(m.maxHp, Math.max(0, m.hp) + f.hp); healed += m.hp - before; }
    state.lightParticles = (Number(state.lightParticles) || 0) + f.light;
    state.lightReleased = n('lightReleased') + f.light;
    if (typeof sfxHealCenter === 'function') sfxHealCenter();
    if (typeof showToast === 'function') showToast(f.name + 'を食べた。仲間のHP +' + f.hp + '。実に閉じ込められていた光の粒子 +' + f.light + ' が解き放たれた。');
    if (!state.mealNoteSeen) {
      state.mealNoteSeen = true;
      try { if (typeof openDiscoveryCard === 'function') openDiscoveryCard({...NOTE, newDiscovery: true, recorded: true}); } catch (e) { /* card optional */ }
    }
    render(); if (typeof renderHUD === 'function') renderHUD(); if (typeof renderFieldSidebars === 'function') renderFieldSidebars();
    saveState();
    return healed;
  }
  function canReceive(kind) {
    return n(kind === 'melon' ? 'melons' : 'cucumbers') < 999;
  }
  function give(kind, count, who) {
    const key = kind === 'melon' ? 'melons' : 'cucumbers';
    state[key] = n(key) + count;
    render();
    return (who ? who + 'が、施しとして' : '施しとして') + FOOD[kind].name + (count > 1 ? 'を' + count + 'つ' : 'を') + '差し出した。';
  }

  // ------------------------------------------------------------ hearers won in debate
  function convertible(b) {
    if (!b || b.mode === 'node' || !b.trainerId || b.trainerId === 'npc_boss_mani') return false;
    const boss = (typeof HISTORICAL_BOSSES !== 'undefined') && HISTORICAL_BOSSES.find(x => x.trainerId === b.trainerId);
    if (boss) return boss.fictional === true;
    return !/boss_/.test(b.trainerId);
  }

  // ------------------------------------------------------------ HUD and menu
  function render() {
    const host = document.querySelector('.headerJourney'); if (!host) return;
    let el = document.getElementById('hudMeal');
    if (!el) {
      el = document.createElement('button'); el.id = 'hudMeal'; el.type = 'button'; el.className = 'journeyProgress hudMeal';
      el.setAttribute('aria-haspopup', 'true');
      el.addEventListener('click', e => { e.stopPropagation(); togglePop(); });
      host.appendChild(el);
    }
    el.innerHTML = '聴聞者 <b>' + (state.converts || []).length + '</b> · メロン <b>' + n('melons') + '</b> · キュウリ <b>' + n('cucumbers') + '</b>';
    el.title = 'メロンとキュウリを食べる（HP回復・光の粒子の解放）';
    for (const k of ['melon', 'cucumber']) {
      const btn = document.getElementById('eat_' + k); if (!btn) continue;
      const c = n(k === 'melon' ? 'melons' : 'cucumbers');
      btn.disabled = c <= 0; btn.querySelector('span').textContent = String(c);
    }
  }
  function button(kind, cls) {
    const f = FOOD[kind], b = document.createElement('button');
    b.type = 'button'; b.id = (cls ? cls + '_' : 'eat_') + kind; b.className = cls ? 'mealPopBtn' : 'p-2 rounded-xl bg-emerald-950/70 border border-lime-500/50 text-left mealMenuBtn';
    b.innerHTML = '<div class="text-xs font-bold text-lime-200">' + f.name + 'を食べる</div><div class="text-[10px] text-lime-100/80">HP +' + f.hp + '・光の粒子 +' + f.light + '（残り <span>0</span>）</div>';
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); eat(kind); updatePop(); });
    return b;
  }
  function pop() {
    let p = document.getElementById('mealPop');
    if (!p) {
      p = document.createElement('div'); p.id = 'mealPop'; p.className = 'mealPop hidden'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', '旅の食事');
      p.innerHTML = '<p class="mealPopTitle">旅の食事 — 聴聞者の施し</p><p class="mealPopNote">選ばれた者は自分では実を摘まず、聴聞者の施しを食べて、実に閉じ込められた光を解き放つ（マニ教の教え）。</p>';
      const image = PROLOGUE.setPainting(document.createElement('img'), 'meal');
      image.className = 'mealPopArt'; p.querySelector('.mealPopTitle').after(image);
      p.appendChild(button('melon', 'pop')); p.appendChild(button('cucumber', 'pop'));
      const more = document.createElement('button'); more.type = 'button'; more.className = 'mealPopMore'; more.textContent = 'この教えについて読む';
      more.addEventListener('click', e => { e.stopPropagation(); try { openDiscoveryCard({...NOTE, newDiscovery: false, recorded: true}); } catch (err) { /* optional */ } p.classList.add('hidden'); });
      p.appendChild(more);
      document.body.appendChild(p);
      document.addEventListener('click', e => { if (!p.contains(e.target) && e.target.id !== 'hudMeal') p.classList.add('hidden'); });
    }
    return p;
  }
  function updatePop() {
    const p = document.getElementById('mealPop'); if (!p) return;
    for (const k of ['melon', 'cucumber']) { const b = document.getElementById('pop_' + k); const c = n(k === 'melon' ? 'melons' : 'cucumbers'); b.disabled = c <= 0; b.querySelector('span').textContent = String(c); }
  }
  function togglePop() {
    const p = pop(), hud = document.getElementById('hudMeal');
    const r = hud.getBoundingClientRect(), top = Math.max(8, Math.min(r.bottom + 6, window.innerHeight - 56));
    p.style.left = Math.max(8, Math.min(window.innerWidth - 298, r.left)) + 'px';
    p.style.top = top + 'px'; p.style.maxHeight = 'calc(100dvh - ' + (top + 8) + 'px)';
    p.classList.toggle('hidden'); updatePop();
    if (!p.classList.contains('hidden')) FIELD_RULES.rewardReading('meal:introduction');
  }

  function install() {
    // menu buttons beside the travel supply
    const alms = document.getElementById('almsMealBtn');
    if (alms && !document.getElementById('eat_melon')) {
      const supplies = document.createElement('div');
      supplies.className = 'mealSupplies';
      const picture = PROLOGUE.setPainting(document.createElement('img'), 'meal');
      supplies.append(picture, button('melon'), button('cucumber'));
      alms.after(supplies);
    }
    // first wins over fictional opponents: they become hearers and give alms
    const prevNext = handleNextQuestion;
    handleNextQuestion = function () {
      const b = state.battle, open = b && !b.finished;
      const first = b && b.trainerId && !state.defeatedTrainers.includes(b.trainerId);
      const r = prevNext.apply(this, arguments);
      if (open && b === state.battle && b.finished && b.outcome === 'win' && first && convertible(b) && !(state.converts || []).includes(b.trainerId)) {
        (state.converts ||= []).push(b.trainerId);
        const kind = state.converts.length % 2 ? 'melon' : 'cucumber';
        const line = give(kind, 1, b.enemyName);
        const desc = document.getElementById('battleOutcomeDesc');
        if (desc) desc.textContent += '　' + b.enemyName + 'は論戦の末に光の教えに耳を傾け、聴聞者となった（ゲーム上の結末）。' + line;
        render(); saveState();
      }
      return r;
    };
    const prevNorm = normaliseSave;
    normaliseSave = function (raw) {
      const st = prevNorm.apply(this, arguments);
      for (const k of ['melons', 'cucumbers', 'lightReleased']) st[k] = Math.max(0, Math.min(999, Number(raw && raw[k]) || 0));
      st.converts = Array.isArray(raw && raw.converts) ? raw.converts.filter(x => typeof x === 'string').slice(0, 200) : [];
      st.mealNoteSeen = !!(raw && raw.mealNoteSeen); st.mealInit = !!(raw && raw.mealInit); st.prologueSeen = !!(raw && raw.prologueSeen);
      return st;
    };
    const prevEnter = enterZone;
    enterZone = function () { const r = prevEnter.apply(this, arguments); try { provision(); } catch (e) { /* before a game */ } return r; };
    const prevHUD = renderHUD;
    renderHUD = function () { const r = prevHUD.apply(this, arguments); try { render(); } catch (e) { /* hud optional */ } return r; };
  }
  // the hearers of Ctesiphon send the Elect off with provisions
  function provision() {
    if (state.mealInit || !state.party || !state.party.length) return;
    state.mealInit = true; state.melons = n('melons') + 2; state.cucumbers = n('cucumbers') + 2;
    render();
    if (typeof showToast === 'function') showToast('クテシフォンの聴聞者たちから、旅の食事としてメロン2つとキュウリ2本を託された。');
    saveState();
  }
  function init() {
    if (ready) return; ready = true;
    install(); render();
    window.LIGHT_MEAL_READY = true;
  }
  return {init, eat, give, canReceive, convertible, render, NOTE, SRC, FOOD, provision};
})();
function initLightMealWorld() { LIGHT_MEAL.init(); }

