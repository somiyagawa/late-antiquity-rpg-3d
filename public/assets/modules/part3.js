/* Part 3 — Bēth Lapaṭ (2026-12-13). Mani's last audience, the debate with the high priest Kartir,
 * the prison and the way west, built like finale.js: scenes with choices, paintings, and its own
 * save slot (state.part3). This first version has the scenes up to the audience; the debate,
 * the prison and the epilogue come in later versions. Text and sources: the claude.ai project
 * docs claude/物語の本文案.md (3rd draft) and claude/第3部ベート・ラパトの実装案.md.
 * The paintings are the user's Gemini illustrations (tools/story/images), put in by patch_part3.py. */
const part3Chapter = (() => {
  'use strict';
  const VERSION = 1;
  const PERIOD = '274年（または277年）· フーゼスターン';
  const ART = {roof: './assets/illustrations/6ae2f6a1cfcfb94335d787eeba58f55019317bf99293a2fa5ea8952e259811eb.webp', audience: './assets/illustrations/f77522f6e4fa51f96fccb050db43a0537db3060d7481ed057d406f45bfde9581.webp', kartir: './assets/illustrations/4d09195529ebf03b450f28fa2f9e7cdeea5df9047f1b7fc0999143ffb639281e.webp'};
  const ALT = {
    roof: '夜明けに屋根の上で祈るマニと、それを見上げる弟子たちの想像画',
    audience: '食卓についた王の前に進み出るマニと通訳たちの想像画',
    kartir: '火の祭壇の前に立つ祭司長カルティールの想像画'
  };
  const HISTORY = [
    'アッダーとパポスがベート・ラパトへ向かう旅と、アッダーと師・パッティーグ・カルデールのやりとりの台詞は創作です。師が屋根で祈る場面、宮殿の門の前の策謀、謁見の場の人物と王と師の言葉は、マニ教の伝承（中期ペルシア語・パルティア語の断片とコプト語の『説教集』）の要約にもとづきます。',
    'アルタバン（アルダワーン）の子カルデール（キルディール）は、ダブリン本『ケファライア』338章でシャープール1世にマニを引き合わせる廷臣で、シャープール1世の碑文の廷臣表にも名があります。祭司長カルティールとは名が同じだけの別人とし、謁見を伝える断片 M 3 で王のそばにいる人物を同じ人とみるのは、U. ヴェーバーの説によります。',
    'マニの没年には274年説と277年説があり、ダブリン本『ケファライア』は277年説を支えるとされます。王の名は、マニ教の伝承どおり「バフラーム」としました。',
    'ベート・ラパト（グンデーシャープール）の3世紀の町の姿を伝える記述はほとんどないため、この章には町の地図を設けていません。'
  ];
  const sources = [
    {title: 'Database of Manichaean Texts, Anthology 1: Historical Texts (M 4579, M 6031, M 3)', url: 'https://www.manichaeism.de/wp-content/uploads/2024/08/DB-Antholog.-1-Hist..pdf'},
    {title: 'W. B. Henning, “Mani’s Last Journey”, BSOAS 10/4 (1942)', url: ''},
    {title: 'W. Sundermann, Mitteliranische manichäische Texte kirchengeschichtlichen Inhalts (Berliner Turfantexte 11, 1981), §4a.12–13', url: ''},
    {title: 'H. J. Polotsky, Manichäische Homilien (Stuttgart 1934), 45.11–18, 47.22–24', url: ''},
    {title: 'U. Weber, Prosopographie des Sāsānidenreiches im 3. Jh., “Kerdīr, Sohn des Ardawān” (2023)', url: 'https://www.dr-ursula-weber.de/Prosopographie/web/files/Kerdir_Sohn.pdf'},
    {title: '“Kephalaia”, Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/articles/kephalaia/'},
    {title: 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6', url: 'https://www.iranicaonline.org/?p=10343'},
    {title: 'W. Sundermann, “Addā”, Encyclopaedia Iranica I/5', url: 'https://www.iranicaonline.org/?p=4921'}
  ];
  const sceneIds = ['prologue', 'roof', 'gate', 'petition', 'audience', 'kartir'];
  const scenes = {
    roof: {number: '一', title: '屋根の上の祈り', art: 'roof', speaker: 'マニ',
      text: 'ホルミズド・アルダシールの、信徒の家。選ばれた者と聴聞者が、夜のうちから集まっていた。\n\n夜明け、師は屋根に上って祈っていた。\n\nアッダーは下から呼びかけた。「師よ。」\n\n師はふり向いた。「遠い国から、よく来た。」',
      choices: [
        {id: 'egypt', label: 'エジプトで、言われたとおりに留まっていました。', reply: '「宝を集める商人のように、だね。その宝の話を、あとでゆっくり聞かせておくれ。」'},
        {id: 'danger', label: '王のもとへ行かれるのは、危うくありませんか。', reply: '「危うさなら、旅のはじめからあった。私は、行くべき所へ行くだけだ。」'},
        {id: 'pattig', label: 'パッティーグさまは、どちらに。', reply: '「下で待っている。宮殿の門のあたりを見てきたところだ。」'}
      ], next: 'gate', nextLabel: '階段を下りる'},
    gate: {number: '二', title: '宮殿の門の前で', art: null, speaker: 'パッティーグ',
      text: '階段の下で、年老いたパッティーグが待っていた。むかしアッダーを連れて西へ旅立った、教師である。\n\n「アッダー、よく来た。だが、喜んでばかりもいられない。宮殿の門の前で、カルティールたちが策をめぐらしている。」',
      choices: [
        {id: 'who', label: 'カルティールとは、どんな人ですか。', reply: '「王ホルミズドのもとで『オフルマズドの祭司長』と呼ばれた祭司だ。国々に火を据えたと誇っている。」'},
        {id: 'kardel', label: '「カルデール」という名も聞きました。同じ人ですか。', reply: '「名は似ているが、別の人だ。むかしシャープール王に師を引き合わせたのは、アルタバンの子カルデールだった。……その人もいま、王のそばにいる。」'},
        {id: 'guard', label: '師をお守りしましょう。', reply: '「守れるものならな。だが師は、自分の足で宮殿へ行くと言っておられる。」'}
      ], next: 'petition', nextLabel: '宮殿の町へ'},
    petition: {number: '三', title: '訴え', art: null, speaker: null,
      text: '祭司たちの訴えは、カルデールから、王の側近たちを経て、王のもとへ上げられた。\n\nアッダーは考えた。むかし師を王に引き合わせた人が、いま師を訴えたのだろうか。\n\n（注）コプト語の『説教集』が伝えるこの「カルデール」を、祭司長カルティールと読むか、アルタバンの子カルデールと読むかは、ダブリン本『ケファライア』の刊行で問い直されている。',
      choices: null, next: 'audience', nextLabel: '謁見の間へ'},
    audience: {number: '四', title: '謁見', art: 'audience', speaker: '王バフラーム', replySpeaker: '（語り）',
      text: '師は、通訳ヌーフザーダグ、クシュタイ、アブザクヤーを先に入れた。王は食卓にいて、まだ手を洗っていなかった。\n\nやがて王が、サカの王妃と、アルタバンの子カルデールとともに出てきた。\n\nアッダーは息をのんだ。あの人は、むかし師をシャープール王のもとへ導いた人ではないか。カルデールは目をそらした。「王の前では、私は王の家来だ。」\n\n王は言った。「お前を歓迎しない。この国にお前を入れぬと誓ったのだ。」\n\n師は答えた。「私はあなたに悪をなしたことはない。多くの人から悪霊を追い出し、熱を下げ、病を癒やし、死にかけた者を生き返らせてきた。」\n\n王は問うた。「神はなぜ、それを私にではなく、お前に示したのか。」',
      choices: [
        {id: 'kardel', label: 'カルデールの顔を見つめる。', reply: 'カルデールは何も言わなかった。その手が、かすかに震えていた。'},
        {id: 'master', label: '師の答えを、一言も聞きもらすまいとする。', reply: '師の声は静かだった。王の顔色だけが、しだいに変わっていった。'},
        {id: 'kartir', label: '柱の陰の祭司に気づく。', reply: '柱の陰に、帽子に鋏の形の徽章をつけた祭司が立っていた。祭司長カルティールである。'}
      ], next: 'kartir', nextLabel: 'カルティールの前へ'}
  };
  const fresh = () => ({version: VERSION, scene: 'prologue', choices: {}, kartirCleared: false, completed: false});
  const unlocked = (st = state) => { const p2 = window.MH_STORY?.part2 || []; return p2.length > 0 && p2.every(id => (st.clearedNodes || []).includes(id)); };
  const progress = () => { if (!state.part3 || state.part3.version !== VERSION) state.part3 = fresh(); return state.part3; };
  const byId = id => document.getElementById(id);
  const esc = s => escapeHTML(String(s));
  const paras = t => t.split('\n\n').map(x => `<p>${esc(x)}</p>`).join('');
  const LOCKED = '第2部の五つの調査印を集めると、第3部が開きます。';
  let initialized = false;
  function button(action, label, extra = '') { return `<button type="button" data-part3-action="${action}" ${extra}>${esc(label)}</button>`; }
  function header(title, chapter) { return `<header class="finaleHeading"><p class="finaleEyebrow"><span>${esc(chapter)}</span> ｜ <span>${esc(PERIOD)}</span></p><h2>${esc(title)}</h2><p class="finaleFictionLabel">実在の人物を登場させた創作の物語</p></header>`; }
  function painting(key) { return ART[key] && !ART[key].startsWith('__') ? `<img src="${esc(ART[key])}" alt="${esc(ALT[key])}" width="1672" height="941">` : ''; }
  function historyMarkup() {
    const list = sources.map(s => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</li>`).join('');
    return `<details class="finaleHistory" data-reading-key="part3-history"><summary>史実と創作・参照史料</summary>${HISTORY.map(t => `<p>${esc(t)}</p>`).join('')}<ul>${list}</ul></details>`;
  }
  function render() {
    const p = progress(), host = byId('part3Document'); if (!host) return;
    let body = '';
    if (p.scene === 'prologue') {
      body = header('ベート・ラパト', '第3部') + `<div class="finaleEnding part3Scene"><div class="finaleParagraphs">${paras('クテシフォンで、師はすでに東のベート・ラパトへ召されたと聞いた。アッダーとパポスはティグリスを渡り、フーゼスターンへ向かう。\n\n王のいる町の手前、ホルミズド・アルダシールの信徒の家に、師が身を寄せているという。\n\n間に合うのか。会えたとして、何ができるのか。答えのないまま、二人は道を急いだ。')}</div><div class="finaleActions">${button('begin', '第3部をはじめる')}${button('leave', '旅に戻る')}</div></div>`;
    } else if (scenes[p.scene]) {
      const s = scenes[p.scene], choice = s.choices && s.choices.find(c => c.id === p.choices[p.scene]);
      const choices = s.choices ? `<div class="finaleChoices" aria-label="返答を選ぶ">${s.choices.map(c => button('choose', c.label, `data-choice="${c.id}" aria-pressed="${p.choices[p.scene] === c.id}"`)).join('')}</div>` : '';
      const reply = choice ? `<div class="finaleReply" tabindex="-1" aria-live="polite"><p class="finaleSpeaker">${esc(s.replySpeaker || s.speaker)}</p><p>${esc(choice.reply)}</p></div>` : '';
      const go = !s.choices || choice ? `<div class="finaleActions">${button('advance', s.nextLabel)}</div>` : '';
      body = header(s.title, '第3部・' + s.number) + `<div class="finaleEnding part3Scene">${painting(s.art)}${s.speaker ? `<p class="finaleSpeaker">${esc(s.speaker)}</p>` : ''}<div class="finaleParagraphs">${paras(s.text)}</div>${choices}${reply}${go}</div>`;
    } else {
      body = header('最後の論戦 — カルティール', '第3部・五') + `<div class="finaleEnding part3Scene">${painting('kartir')}<p class="finaleSpeaker">${esc('カルティール')}</p><div class="finaleParagraphs">${paras('火の祭壇の前で、祭司長カルティールが待っていた。\n\n「私は、王ホルミズドのもとで『オフルマズドの祭司長』と呼ばれた者だ。私は国々に、ウラフラーンの火を据えた。」')}</div><p class="finaleFictionLabel">${esc('カルティールとの最後の論戦と、牢の場面、終幕は、次の版で加わります。')}</p><div class="finaleActions">${button('leave', '旅に戻る')}${button('restart', '第3部を最初から読む')}</div></div>`;
    }
    host.innerHTML = body + historyMarkup();
    byId('readerModal')?.classList.add('hasFinale');
    updateMenu();
  }
  function showScene(id) {
    if (!unlocked()) { showToast(LOCKED); return false; }
    if (!sceneIds.includes(id)) return false;
    const p = progress(); p.scene = id; render(); openReader('part3'); saveState(); return true;
  }
  function open() {
    if (!unlocked()) { showToast(LOCKED); return false; }
    if (typeof closeConversation === 'function') closeConversation(false);
    byId('campMenuModal')?.classList.add('hidden');
    return showScene(progress().scene);
  }
  function choose(id) {
    const p = progress(), s = scenes[p.scene]; if (!unlocked() || !s || !s.choices || !s.choices.some(c => c.id === id)) return false;
    p.choices[p.scene] = id; render();
    if (!(typeof FIELD_RULES !== 'undefined' && FIELD_RULES.rewardReading && FIELD_RULES.rewardReading('part3-reply:' + p.scene + ':' + id))) saveState();
    byId('part3Document')?.querySelector('.finaleReply')?.focus({preventScroll: true}); return true;
  }
  function advance() {
    const p = progress(), s = scenes[p.scene]; if (!s) return false;
    if (s.choices && !s.choices.some(c => c.id === p.choices[p.scene])) return false;
    return showScene(s.next);
  }
  function menuLabel() {
    const p = progress();
    if (!unlocked()) return '第3部 ベート・ラパト — 第2部の五つの調査印で解放';
    return p.scene === 'prologue' ? '第3部へ — ベート・ラパト' : '第3部の続きを読む — ベート・ラパト';
  }
  function updateMenu() {
    const b = byId('part3MenuBtn'); if (!b) return;
    b.disabled = !unlocked(); b.textContent = menuLabel();
  }
  function init() {
    if (initialized) return; initialized = true;
    READER_DOCUMENTS.part3 = {id: 'part3Document', title: '第3部 · ベート・ラパト｜274年（または277年）', reading: () => progress().scene};
    if (!byId('part3Document')) {
      const home = document.createElement('div'); home.id = 'part3DocumentHome'; home.hidden = true;
      const article = document.createElement('article'); article.id = 'part3Document'; article.className = 'finaleDocument part3Document';
      home.appendChild(article); document.body.appendChild(home);
    }
    const host = document.querySelector('.campNextActions');
    if (host && !byId('part3MenuBtn')) { const b = document.createElement('button'); b.id = 'part3MenuBtn'; b.type = 'button'; b.className = 'campPrimary finaleMenuButton'; b.dataset.part3Action = 'open'; host.appendChild(b); }
    updateMenu();
  }
  // Save slot: kept only while Part 3 is open; unknown scenes and choices fall back to the start.
  const oldNormaliseSave = window.normaliseSave;
  window.normaliseSave = function (raw) {
    const st = oldNormaliseSave.apply(this, arguments), p = fresh(), r = raw?.part3;
    if (unlocked(st) && r && r.version === VERSION) {
      p.scene = sceneIds.includes(r.scene) ? r.scene : 'prologue';
      for (const [id, s] of Object.entries(scenes)) { const c = r.choices?.[id]; if (s.choices?.some(x => x.id === c)) p.choices[id] = c; }
    }
    st.part3 = p; return st;
  };
  // Mani's guidance: after the Egyptian seals (the Part 1 finale keeps its own line), point to Part 3.
  const oldDirection = window.maniDirection;
  if (typeof oldDirection === 'function') window.maniDirection = function (zone, point) {
    const r = oldDirection.apply(this, arguments);
    if ((r && r.key === 'finale') || !zone || zone.indoor || !unlocked() || progress().completed) return r;
    return {key: 'part3', text: 'アッダー、東のフーゼスターンへ来なさい。私はホルミズド・アルダシールの信徒の家にいる。旅のメニューから第3部を開きなさい。'};
  };
  const oldSidebar = window.renderFieldSidebars;
  if (typeof oldSidebar === 'function') window.renderFieldSidebars = function () { const result = oldSidebar.apply(this, arguments); updateMenu(); return result; };
  const oldJournal = window.openJourneyJournal;
  if (typeof oldJournal === 'function') window.openJourneyJournal = function () {
    const result = oldJournal.apply(this, arguments), host = byId('journeyDocument');
    if (host && unlocked()) { const section = document.createElement('section'); section.className = 'finaleJournalLink'; section.innerHTML = `<p><span>${esc('第3部')}</span> ｜ <span>${esc(PERIOD)}</span></p><h3>${esc('ベート・ラパト')}</h3><p>${esc('王の宮廷での謁見、祭司長カルティールとの論戦、牢の師との別れを描く創作の物語。')}</p>${button('open', progress().scene === 'prologue' ? '第3部へ進む' : '第3部の続きを読む')}`; host.prepend(section); }
    return result;
  };
  const oldOpenReader = window.openReader;
  window.openReader = function (key) { const result = oldOpenReader.apply(this, arguments); if (key === 'part3') byId('readerModal')?.classList.add('hasFinale'); return result; };
  document.addEventListener('click', event => {
    const control = event.target.closest?.('button'); if (!control || control.disabled) return;
    const action = control.dataset.part3Action; if (!action) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (action === 'open') open();
    else if (action === 'begin') showScene('roof');
    else if (action === 'choose') choose(control.dataset.choice);
    else if (action === 'advance') advance();
    else if (action === 'restart') showScene('prologue');
    else if (action === 'leave') { closeReader(); switchTab('field'); saveState(); }
  }, true);
  return {init, open, showScene, choose, advance, unlocked, progress, scenes, sources};
})();
function initPart3World() { part3Chapter.init(); }
