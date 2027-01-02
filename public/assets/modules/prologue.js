
/* The title, camp and atlas share this illustrated prologue. */
const PROLOGUE = (() => {
  const SRC = {
    "psalm": {
      "t": "コプト語『マニ教詩篇』第223篇（G. Wurst校訂）",
      "u": "https://www.brepols.net/products/IS-9782503505268-1"
    },
    "fig": {
      "t": "アウグスティヌス『告白』3巻10章",
      "u": "https://ccel.org/ccel/augustine/confess.iv.x.html"
    },
    "m2": {
      "t": "中期ペルシア語の宣教史断片 M 2 I（原文・訳）",
      "u": "https://www.manichaeism.de/wp-content/uploads/2024/10/DB-Antholog.-1-Hist..pdf#page=21"
    },
    "sogdian": {
      "t": "ソグド語の宣教史断片 So 13941 + So 14285（原文・訳）",
      "u": "https://www.manichaeism.de/wp-content/uploads/2024/08/DB-Antholog.-1-Hist..pdf#page=24"
    }
  };
  const SCENES = [
    {
      "k": "worlds",
      "index": "三世紀中ごろ、メソポタミア",
      "head": "光と闇のはじまり",
      "text": "ティグリス河畔で、司教アッダーは師マニの話に耳を傾けた。「はじめ、光と闇は別々の国にあった。あるとき闇が境を越え、光の国に襲いかかったのだ」",
      "src": [
        "psalm"
      ],
      "cap": "マニの言葉は、コプト語で伝わる詩篇をもとにした創作です。"
    },
    {
      "k": "world",
      "index": "マニが説いた世界",
      "head": "川辺の葦にも、人の魂にも",
      "text": "光の国は「最初の人」を送り出した。戦いで光の一部が闇に呑み込まれ、今も人の魂や草木に宿っている。マニは、世界に散った光を解き放ち、もとの国へ帰す道があると説いた。",
      "src": [
        "psalm"
      ],
      "cap": "「最初の人」は、マニ教の創世神話で光の国を守る存在です。"
    },
    {
      "k": "elect",
      "index": "信徒の暮らし",
      "head": "ひと籠の果実",
      "text": "ひとりの信徒がアッダーに果実の籠を手渡した。「聴聞者」と呼ばれる信徒は、修行を担う「選ばれた者」に食べ物を届けた。選ばれた者が祈りとともに食べると、果実に宿る光が天に帰ると信じられていた。",
      "src": [
        "fig"
      ],
      "cap": "かつて聴聞者だったアウグスティヌスは、離教後にイチジクを例にこの信仰を記しています。"
    },
    {
      "k": "mani",
      "index": "西方への派遣",
      "head": "西へ旅立つ二人",
      "text": "マニは教師パッティーグと司教アッダーに『生命の宝』を託した。「ローマの地を通り、エジプトまで教えを届けてほしい」。パッティーグが巻物を手に取った。「アッダー、出発の前に一緒に読もう。あの果実に宿る光のことを、君なら町の人にどう話す？」",
      "src": [
        "sogdian",
        "m2"
      ],
      "cap": "ソグド語の宣教史は、教師パッティーグと司教アッダーらが書物を携えて西へ向かったと伝えます。出発の日の台詞は創作です。"
    },
    {
      "k": "mission",
      "index": "西への長い道",
      "head": "カルハーから、海の向こうへ",
      "text": "パッティーグは一年ののち師のもとへ帰った。アッダーは書記たちとともに西の地方に留まり、町々をめぐって教えを伝えた。やがてアッダーは、海を渡ってエジプトへ向かう。",
      "src": [
        "m2"
      ],
      "cap": "パッティーグの帰還と、師が書記を送ってアッダーを留まらせたことは、中期ペルシア語の宣教史 M 2 I によります。カルハーから海を渡る道筋と、エジプトに長く留まる設定は、ゲームの創作です。"
    },
    {
      "k": "arrival",
      "index": "アッダーとして旅立つ",
      "head": "アレクサンドリアの港へ",
      "text": "262年ごろ、アッダーの船はファロスの灯を目指してアレクサンドリアに入る。「目的地へ」で最初の史料へ向かおう。まずナイルを上り、エジプトの町々で人と語って、八つの調査印を集めよう。",
      "src": [
        "m2"
      ],
      "cap": "アッダーらのアレクサンドリア到達は宣教史が伝えます。年と船旅の場面は創作です。地図に示す十三の町を結ぶ道筋は、ゲームのために構成しました。"
    }
  ];
  let root = null, idx = 0, timer = null, autoAdvance = false;
  let journey = false, onDone = null, returnFocus = null;

  // ------------------------------------------------------------ map (real coordinates, equirectangular with a cos(30°) aspect)
  // 42 px per degree of latitude, 42·cos30° per degree of longitude; lng 24–46, lat 23.5–37.5 inside the frame
  const PX = (lat, lng) => [Math.round(400 + (lng - 24) * 36.4), Math.round(30 + (37.5 - lat) * 42)];
  const path = pts => pts.map(([la, lo], i) => (i ? 'L' : 'M') + PX(la, lo).join(',')).join(' ');
  const MED = [[37.5, 24], [32.0, 24], [31.6, 25.1], [31.35, 27.24], [30.95, 28.8], [31.2, 29.9], [31.46, 30.37], [31.52, 31.84], [31.27, 32.3], [31.04, 32.54], [31.13, 33.8], [31.52, 34.44], [32.08, 34.77], [32.5, 34.89], [32.82, 34.98], [33.27, 35.2], [33.9, 35.48], [34.43, 35.82], [35.52, 35.78], [36.12, 35.92], [36.59, 36.17], [36.9, 36.05], [36.57, 35.38], [36.8, 34.6], [36.38, 33.93], [36.07, 32.83], [36.54, 32.0], [36.88, 30.7], [36.3, 29.5], [36.7, 28.0], [37.5, 27.3]];
  const RED = [[29.97, 32.55], [28.36, 33.08], [27.26, 33.81], [26.1, 34.28], [25.07, 34.89], [23.91, 35.47], [22.5, 36.3], [22.5, 39.1], [24.09, 38.06], [25.05, 37.27], [26.24, 36.45], [27.35, 35.69], [27.95, 34.6], [29.29, 34.94], [29.53, 35.0], [29.49, 34.89], [28.5, 34.51], [27.73, 34.25], [28.24, 33.62], [29.6, 32.7]];
  const CYPRUS = [[35.18, 32.3], [35.35, 33.0], [35.6, 34.55], [35.2, 34.0], [34.6, 33.0], [34.7, 32.4]];
  const CRETE = [[35.3, 24.0], [35.5, 25.0], [35.3, 26.3], [35.0, 26.1], [35.0, 24.7]];
  const NILE = [[24.09, 32.89], [25.7, 32.64], [26.15, 32.7], [26.57, 31.75], [27.18, 31.18], [27.81, 30.88], [28.5, 30.8], [29.85, 31.25], [30.1, 31.2]];
  const NILE_W = [[30.1, 31.2], [30.8, 30.75], [31.46, 30.37]], NILE_E = [[30.1, 31.2], [30.9, 31.4], [31.52, 31.84]];
  const EUPH = [[37.5, 38.1], [36.8, 38.0], [36.0, 38.1], [35.95, 39.0], [35.34, 40.14], [34.75, 40.73], [34.45, 40.92], [34.47, 41.98], [33.64, 42.83], [33.35, 43.78], [32.5, 44.4], [31.0, 46.0]];
  const TIGR = [[37.5, 42.3], [37.33, 42.19], [36.34, 43.13], [34.6, 43.68], [34.2, 43.87], [33.33, 44.4], [33.09, 44.58], [32.5, 45.8], [31.8, 46.0]];
  // [name, lat, lng, label side ('r' right / 'l' left), label dy]
  const ROUTE = [['アレクサンドリア', 31.2, 29.9, 'l', -14], ['メンフィス', 29.85, 31.25, 'r', 4], ['ナルムティス', 29.19, 30.64, 'l', 8], ['ケリス', 25.52, 29.1, 'l', 0], ['リュコポリス', 27.18, 31.18, 'r', -6], ['パノポリス', 26.57, 31.75, 'r', 14], ['エレファンティネ', 24.09, 32.89, 'r', 6], ['ミュオス・ホルモス', 26.15, 34.24, 'r', 0], ['ペルシウム', 31.04, 32.54, 'r', 4], ['パルミラ', 34.55, 38.27, 'l', -12], ['ドゥラ', 34.75, 40.73, 'r', -12], ['カルハー', 35.47, 44.4, 'l', -10], ['クテシフォン', 33.09, 44.58, 'l', 22]];

  const PAINTED_SCENES = {"arrival":"./assets/illustrations/0c7b0592864e0ca53b4c4f3b5bae388468129d37f3b89e32a519be921e6d174d.webp","firstman":"./assets/illustrations/f4d855bef372664c51f03ec30a4e04d7cf6583b0683fc0b0a8ec305ed9919315.webp","world":"./assets/illustrations/b61fc30142b74d94ade2cf1cec50b5bb7a12ceeebd7be6515f68a61dbfb9840f.webp","ships":"./assets/illustrations/c28260a3071cf7451265bd6b451c54481ba81f0caddfd05b5abd4e1392cf1aed.webp","elect":"./assets/illustrations/8f0e0f634533f230a9d80ae368501976efad8c4bed8cdd84f7876e19cc633693.webp","end":"./assets/illustrations/49afe7464dde8b05d33cd0f7a25bf32f838a615614748db9a294e0334c8783e0.webp","debate":"./assets/illustrations/3cedc781242e409fe69170606f46d1a897d13c7a680a2574f2ced59b6e5341f9.webp","meal":"./assets/illustrations/52b0e74070da6f077ec5ed878e42d1e8b0388008e2f273547268493ac81e0637.webp"};
  const SHARED_PAINTINGS = {
    worlds: 'openingCosmologyImage',
    mani: 'openingManiImage',
    mission: 'openingJourneyImage'
  };
  const PAINTING_DESCRIPTIONS = {
    "arrival": "夕暮れの海で、船べりのアッダーが遠くのファロスの灯を見つめる想像図。",
    "worlds": "穏やかな金色の光と、うねる藍色の闇が境を接する。",
    "firstman": "暗い渦へ降りる「最初の人」のまわりに、五つの光の元素が流れる。",
    "world": "幾重もの天の下で、葦の葉と地層に小さな光が宿る。",
    "ships": "天の川に沿って、月を載せた銀色の舟と太陽を載せた金色の舟が浮かぶ。",
    "elect": "土壁の中庭で、聴聞者が選ばれた者に果実の籠を手渡す。",
    "end": "大いなる火の上へ光の粒が昇り、闇が下に残る。",
    "mani": "中庭で、マニが司教アッダーと年長の教師パッティーグに語りかける想像図。",
    "mission": "西方へ旅立つ一行の想像図。",
    "debate": "柱廊でアッダーと年長の対話者が向かい合い、街の人々が耳を傾ける。",
    "meal": "旅人が施された果実を口に運ぶ。手前の敷物にはメロンとキュウリが並ぶ。"
};

  function routeMap() {
    const pts = ROUTE.map(([, la, lo]) => PX(la, lo));
    const route = pts.map((p, i) => (i ? 'L' : 'M') + p.join(',')).join(' ');
    const [fx0, fy0] = PX(37.5, 24), [fx1, fy1] = PX(23.5, 46);
    return `<rect width="1600" height="900" fill="#1b1712"/><clipPath id="plMapClip"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath><g clip-path="url(#plMapClip)"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}" fill="#d9cba8"/><path d="${path(MED)} L${PX(37.5, 24).join(',')}Z" fill="#7fa6b8"/><path d="${path(RED)}Z" fill="#7fa6b8"/><path d="${path(CYPRUS)}Z" fill="#d9cba8"/><path d="${path(CRETE)}Z" fill="#d9cba8"/>` +
      [NILE, NILE_W, NILE_E, EUPH, TIGR].map(r => `<path d="${path(r)}" stroke="#5f8fa6" stroke-width="5" fill="none"/>`).join('') +
      `<path class="plRoute" d="${route}" stroke="#a3322a" stroke-width="5" fill="none" stroke-dasharray="12 8"/>` +
      pts.map((p, i) => `<g class="plCity" style="animation-delay:${.4 + i * .55}s"><circle cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 16 : 9}" fill="${i === pts.length - 1 ? '#a3322a' : '#3b2a1c'}"/><text x="${p[0] + (ROUTE[i][3] === 'l' ? -14 : 14)}" y="${p[1] + ROUTE[i][4] + 6}" text-anchor="${ROUTE[i][3] === 'l' ? 'end' : 'start'}" class="plCityText">${ROUTE[i][0]}</text></g>`).join('') +
      `<text x="${PX(34.0, 27.0)[0]}" y="${PX(34.0, 27.0)[1]}" class="plSea">地中海</text><text x="${PX(25.2, 36.4)[0]}" y="${PX(25.2, 36.4)[1]}" class="plSea">紅海</text></g><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}" fill="none" stroke="#d8c48f" stroke-width="3"/><text x="${fx1 + 16}" y="${fy0 + 90}" class="plNorth" style="fill:#d8c48f">↑ 北</text><text x="${fx1 + 16}" y="${fy0 + 130}" class="plNorth" style="fill:#bfb5a0;font-size:18px">東経24–46°</text><text x="${fx1 + 16}" y="${fy0 + 158}" class="plNorth" style="fill:#bfb5a0;font-size:18px">北緯23.5–37.5°</text>`;
  }

  const CSS = `
#prologueRoot {
  position: fixed; inset: 0; z-index: 10050; display: grid;
  grid-template-rows: minmax(0, 1fr) auto auto; overflow: hidden;
  background: #111a1b; color: #f4ecd8; font-family: var(--serif,serif);
}
#prologueRoot.hidden, #prologueRoot [hidden] { display: none; }
.plPlate { position: relative; display: flex; justify-content:center; align-items: stretch; min-width: 0; min-height: 0; overflow: hidden; background: #10191b; }
.plPicture { min-width:0; width:100%; height:100%; display:block; object-fit:contain; }
.plPlate.withMap .plPicture { width:32%; object-fit: cover; object-position:60% center; }
#plSvg { width:68%; height:100%; display:block; min-width:0; min-height:0; background:#1b1712; }
.plPanel { position:relative; overflow-y:auto; overscroll-behavior:contain; max-height:38dvh; padding:16px max(22px,calc((100vw - 1120px)/2)) 10px; border-top:1px solid #ae916458; background:#172422; }
.plIndex { margin:0; font:600 11px/1.7 sans-serif; letter-spacing:.13em; color:#d8bc86; }
.plHead { margin:3px 0 5px; font:600 clamp(20px,2.2vw,30px)/1.45 var(--serif,serif); }
.plText { margin:0; font-size:clamp(14px,1.23vw,17px); line-height:1.86; }
.plCap { margin:7px 0 0; color:#ccc6b6; font:11px/1.7 sans-serif; }
.plCap a { color:#bcdbe6; text-decoration:underline; }
.plBar { display:flex; align-items:center; gap:9px; padding:9px max(18px,calc((100vw - 1120px)/2)) max(10px,env(safe-area-inset-bottom)); background:#172422; color:#f4ecd8; font:13px sans-serif; }
.plBar button { min-height:40px; padding:6px 12px; color:#f7ecd4; background:#253731; border:1px solid #ad9770; border-radius:4px; }
.plOptions,.plNav { display:flex;flex-wrap:wrap;align-items:center;gap:6px; }
.plNav { margin-left:auto;justify-content:flex-end; }
.plBar button:disabled { opacity:.45; }
.plBar :focus-visible { outline:2px solid #ead89d;outline-offset:2px; }
.plBar button:hover { background:#385248; }
.plBar .plStart { color:#1b2922; background:#dcc49a; }
.plBar .plStart:hover,.plBar .plStart:focus-visible { color:#17231d;background:#efdeb6; }
.plDots { display:flex; gap:4px; flex:1; }
.plDots i { flex:1; height:3px; background:#526056; }
.plDots i.on { background:#d8bc86; }
.plCityText { font:17px sans-serif; fill:#2a1d12; paint-order:stroke; stroke:#e8dcc0; stroke-width:5px; }
.plSea { font:italic 24px serif; fill:#2f5a6c; }
.plNorth { font:26px sans-serif; }
.plRoute { stroke-dasharray:6000; stroke-dashoffset:6000; animation:plRouteDraw 9s linear forwards; }
.plCity { opacity:0; animation:plPlace .6s ease-out forwards; }
@keyframes plRouteDraw { to { stroke-dashoffset:0; } }
@keyframes plPlace { to { opacity:1; } }
#prologueRoot.paused * { animation-play-state:paused!important; }
#prologueRoot.paused .plCity, #prologueRoot.paused .plRoute { animation:none; opacity:1; stroke-dashoffset:0; }
@media (max-aspect-ratio:1/1) {
  #prologueRoot { grid-template-rows:minmax(0,min(55dvh,66vw)) minmax(0,1fr) auto; }
  .plPanel { max-height:none; padding:18px 20px 8px; }
  #prologueRoot:has(.withMap) { grid-template-rows:minmax(0,min(52dvh,86vw)) minmax(0,1fr) auto; }
  .plPlate.withMap { flex-direction:column; }
  .plPlate.withMap .plPicture { width:100%; height:clamp(44px,15vw,88px); object-position:60% 45%; }
  #plSvg { width:100%; flex:1; }
}
@media (max-width:560px) {
  .plBar { gap:5px; padding:7px 9px max(9px,env(safe-area-inset-bottom)); }
  .plBar button { padding:5px 9px; min-height:42px; font-size:12px; }
  .plBar { flex-direction:column;align-items:stretch;gap:4px; }
  .plNav { margin-left:0; }
  .plNav button:last-child { min-width:76px; }
  .plOptions { justify-content:flex-start; }
  .plOptions button { min-height:36px; }
}
@media (max-height:490px) and (orientation:landscape) {
  .plPanel { max-height:37dvh; padding:6px 17px; }
  .plBar { padding:4px 16px; }
  .plBar button { min-height:32px; }
  .plHead { margin:0; font-size:17px; }
  .plText { line-height:1.55; font-size:13px; }
}
@media (prefers-reduced-motion:reduce) {
  .plRoute,.plCity { animation:none; opacity:1; stroke-dashoffset:0; }
}
`;

 // The original opening score follows the illustrated pages.
 const voices = new Set();
 function hush(){
  for(const v of voices){try{v.osc.onended=null;v.osc.stop();v.osc.disconnect();v.gain.disconnect();}catch{}}
  voices.clear();
 }
 function tone(ctx,freq,offset,duration,volume){
  const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+offset;
  const v={osc,gain};voices.add(v);osc.type='sine';osc.frequency.setValueAtTime(freq,at);
  gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(volume,at+Math.min(.32,duration*.2));gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  osc.connect(gain);gain.connect(ctx.destination);osc.onended=()=>{voices.delete(v);osc.disconnect();gain.disconnect();};osc.start(at);osc.stop(at+duration+.05);
 }
 // An original underscore, scheduled from the current playhead after a pause.
 const score=[];
 [[0,[146.83,220,293.66]],[4,[174.61,261.63,349.23]],[8.3,[130.81,196,293.66]],[12.6,[146.83,220,293.66,440]]].forEach(([at,notes])=>{
  notes.forEach((f,i)=>score.push({at:at+i*.12,f,d:Math.min(5,17-at-i*.12),v:.013/(1+i*.3)}));
 });
 [[.8,440],[2.1,587.33],[4.65,523.25],[6.15,440],[8.9,392],[10.4,587.33],[13.2,440],[14.1,587.33],[15.2,880]].forEach(([at,f])=>score.push({at,f,d:Math.min(2.6,17-at),v:.014}));
 score.forEach(n=>{n.at*=49/17;n.d*=49/17;});
 function cue(){
  hush();if(document.hidden||!state.bgmEnabled||(state.bgmVolume??70)<=0)return;
  const ctx=ensureAudio();if(!ctx)return;
  try{
   const now=49*idx/SCENES.length;
   for(const n of score){const end=n.at+n.d;if(end<=now+.06)continue;const delay=Math.max(0,n.at-now),remaining=end-Math.max(now,n.at);tone(ctx,n.f,delay,remaining,n.v*(state.bgmVolume??70)/70*(state.voiceEnabled?.45:1));}
  }catch{hush();}
 }
  function control(id) { return root.querySelector('#' + id); }
  function visible() { return !!root && !films.active() && !root.classList.contains('hidden'); }
  function updateControls() {
    control('plPrev').disabled = idx === 0;
    control('plPause').textContent = autoAdvance ? '自動送り ON' : '自動送り OFF';
    control('plPause').setAttribute('aria-pressed', String(autoAdvance));
    const voiced = !!state.voiceEnabled;
    control('plVoice').textContent = voiced ? '声 ON' : '声 OFF';
    control('plVoice').setAttribute('aria-pressed', String(voiced));
    const last = idx === SCENES.length - 1;
    control('plNext').textContent = last ? (journey ? 'アレクサンドリアの港へ' : '戻る') : '次へ';
    control('plSkip').hidden = last;
    control('plSkip').textContent = journey ? '序章を飛ばす' : '閉じる';
  }
  function build() {
    if (root) return;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    root = document.getElementById('prologueRoot');
    root.innerHTML = `<div class="plPlate" id="plPlate"><img class="plPicture" id="plPicture" alt="" /><svg id="plSvg" viewBox="376 8 980 644" preserveAspectRatio="xMidYMid meet" role="img" aria-label="アレクサンドリアからクテシフォンまで、ゲームで訪ねる十三の町" hidden><g id="plStage"></g></svg></div>
<div class="plPanel"><p class="plIndex" id="plIndex"></p><div aria-live="polite" aria-atomic="true"><h2 class="plHead" id="plHead"></h2><p class="plText" id="plText"></p></div><p class="plCap" id="plCap"></p></div>
<div class="plBar"><div class="plOptions"><button type="button" id="plPause" aria-pressed="false">自動送り OFF</button><button type="button" id="plVoice" aria-pressed="true">声 ON</button><button type="button" id="plReplay" aria-label="この場面の音声をもう一度聞く">もう一度聞く</button></div><div class="plNav"><button type="button" id="plSkip">序章を飛ばす</button><button type="button" id="plPrev">前へ</button><button type="button" class="plStart" id="plNext">次へ</button></div></div>`;
    control('plPrev').addEventListener('click', () => go(idx - 1));
    control('plNext').addEventListener('click', next);
    control('plSkip').addEventListener('click', close);
    control('plPause').addEventListener('click', () => {
      autoAdvance = !autoAdvance;
      updateControls();
      if (!autoAdvance || window.REALISTIC_VOICE?.mode !== 'prologue') schedule();
    });
    control('plVoice').addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      updateControls(); renderHUD(); saveState(); speak();
    });
    control('plReplay').addEventListener('click', () => {
      if (!state.voiceEnabled) { state.voiceEnabled = true; updateControls(); renderHUD(); saveState(); }
      speak();
    });
    root.addEventListener('keydown', event => {
      event.stopPropagation();
      if (['Escape','ArrowLeft','ArrowRight'].includes(event.key)) {
        event.preventDefault();
        if (event.repeat) return;
        if (event.key === 'Escape') close();
        else if (event.key === 'ArrowLeft' && idx > 0) go(idx - 1);
        else if (event.key === 'ArrowRight') next();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (!visible()) return;
      if (document.hidden) { clearTimeout(timer); hush(); window.REALISTIC_VOICE?.stop(); }
      else { remember(); speak(); cue(); }
    });
  }
  function schedule(delay = 13000) {
    clearTimeout(timer);
    if (visible() && autoAdvance && !document.hidden && idx < SCENES.length - 1)
      timer = setTimeout(next, delay);
  }
  function speak() {
    clearTimeout(timer);
    window.REALISTIC_VOICE?.stop();
    if (document.hidden) return;
    const page = idx, scene = SCENES[idx];
    const playing = window.REALISTIC_VOICE?.playPrologue(idx, scene.head + '。' + scene.text, success => {
      if (visible() && idx === page) schedule(success ? 1800 : 13000);
    });
    if (!playing) schedule();
  }
  function remember() {
    if (document.hidden || !visible()) return;
    const key = SCENES[idx].k, changed = journey && state.prologuePage !== key;
    if (changed) state.prologuePage = key;
    if (!FIELD_RULES.rewardReading('prologue:' + key) && changed) saveState();
  }
  function go(page) {
    idx = page;
    const scene = SCENES[idx];
    setPainting(control('plPicture'), scene.k);
    const showMap = scene.k === 'arrival';
    control('plPlate').classList.toggle('withMap', showMap);
    control('plSvg').toggleAttribute('hidden', !showMap);
    control('plStage').innerHTML = showMap ? routeMap() : '';
    root.querySelector('.plPanel').scrollTop = 0;
    control('plIndex').textContent = `序章　${idx + 1} / ${SCENES.length}　${scene.index}`;
    control('plHead').textContent = scene.head;
    control('plText').textContent = scene.text;
    const links = scene.src.map(key => `<a href="${escapeHTML(SRC[key].u)}" target="_blank" rel="noopener noreferrer">${escapeHTML(SRC[key].t)}</a>`);
    control('plCap').innerHTML = escapeHTML(scene.cap) + (links.length ? '　出典：' + links.join('　') : '');
    updateControls(); remember(); speak(); cue();
  }
  function next() { if (idx === SCENES.length - 1) films.harbour(); else go(idx + 1); }
  function open(options = {}) {
    build();
    if (visible()) return;
    haltNavigation(); stopCurrentSpeech(); stopAmbientBgm();
    returnFocus = document.activeElement;
    journey = !!options.journey;
    onDone = options.onDone || null;
    autoAdvance = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.remove('hidden');
    go(journey ? Math.max(0, SCENES.findIndex(scene => scene.k === state.prologuePage)) : 0);
    control('plNext').focus({preventScroll:true});
  }
  function close() {
    if (!visible()) return;
    clearTimeout(timer); hush(); window.REALISTIC_VOICE?.stop();
    root.classList.add('hidden');
    const finish = onDone, target = returnFocus;
    onDone = null; returnFocus = null;
    window.REALISTIC_VOICE?.syncOpeningVoiceButton?.();
    if (finish) finish();
    else {
      requestAnimationFrame(() => { if (target?.isConnected && target.getClientRects().length && !target.closest('[inert]')) target.focus({preventScroll:true}); });
      updateAmbientBgm();
    }
  }
  function setPainting(image, key) {
    const shared = SHARED_PAINTINGS[key];
    image.alt = PAINTING_DESCRIPTIONS[key];
    image.src = shared ? document.getElementById(shared).src : PAINTED_SCENES[key];
    return image;
  }
// The far bank is a fixed painting, generated once per shot. The camera, water,
// oars, rigging, birds and near bank move independently in screen space.
function riverScene(place) {
  const sea=place==='alexandria', nile=place==='memphis';
  const {sin,cos,PI}=Math, W=1200, H=348, sun=sea?359:nile?818:702;
  const back=document.createElement('canvas');
  back.width=W; back.height=H;
  const g=back.getContext('2d');
  let seed=13;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  function poly(c,color,...pts){
    c.fillStyle=color; c.beginPath(); c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.fill();
  }
  function stroke(c,color,width,...pts){
    c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.stroke();
  }
  function oval(c,color,x,y,w,h,r=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,r,0,PI*2);c.fill();
  }
  function grad(c,y,z,...colors){
    const v=c.createLinearGradient(0,y,0,z);
    colors.forEach((color,i)=>v.addColorStop(i/(colors.length-1),color));
    return v;
  }
  function glow(c,x,y,r,light,edge){
    const v=c.createRadialGradient(x,y,0,x,y,r);
    v.addColorStop(0,light);v.addColorStop(1,edge);
    c.fillStyle=v;c.fillRect(x-r,y-r,2*r,2*r);
  }
  function palm(c,x,y,h,ink,lean,t=0){
    const X=x+h*lean, Y=y-h;
    poly(c,ink,x-h*.033,y,X-1,Y,X+h*.023,Y,x+h*.034,y);
    for(let i=0;i<15;i++){
      const side=i%2?1:-1, u=i/14;
      const dx=h*side*(.13+.27*sin(u*PI)), dy=h*(.85*u-.26);
      c.save();c.translate(X,Y);c.rotate(.035*sin(t*1.4+i*.73));
      const count=h>200?27:10;
      c.beginPath();c.moveTo(0,0);
      c.quadraticCurveTo(dx*.48,-h*(.21-u*.11),dx,dy);
      c.lineWidth=h*.011;c.strokeStyle=ink;c.stroke();
      c.beginPath();
      for(let k=1;k<=count;k++){
        const q=k/count, a=dx*q, b=dy*q*q-h*(.42-u*.22)*q*(1-q);
        const length=h*(.018+.095*sin(q*PI))*(1+.17*sin(k*13+i*3));
        c.moveTo(a,b);c.quadraticCurveTo(a+side*length*.32,b+length*.35,a+side*length*.45,b+length);
        c.lineTo(a-dx/count*1.8,b-h*.007);
      }
      c.fillStyle=ink;c.fill();
      c.restore();
    }
  }
  // Keep the close palm off the per-frame path.
  const near=document.createElement('canvas');
  if(!sea){
    near.width=500;near.height=700;
    palm(near.getContext('2d'),307,690,459,'#162425',-.14);
  }
  const sky=sea?['#194967','#5c9baf','#bed4cb','#ffe0a4']:nile?
    ['#3a6874','#98b2a7','#f2c78d','#fff1be']:['#27314d','#955768','#ef8857','#ffdf93'];
  g.fillStyle=grad(g,0,H,...sky);g.fillRect(0,0,W,H);
  const sy=sea?170:nile?158:252;
  glow(g,sun,sy,255,'#fff2b999','#ffcf6800');
  glow(g,sun,sy,80,'#fff8cacc','#ffc36800');
  oval(g,'#fffad8',sun,sy,sea?19:32,sea?19:32);
  for(let i=0;i<85;i++){
    const x=rnd()*W,y=53+rnd()*225,w=22+rnd()*136;
    oval(g,'#ffebbe28',x,y,w,1+4*rnd(),-.038);
    oval(g,'#ffe9bd24',x+w*.55,y-5,w*.6,2+rnd()*5,-.03);
  }
  // Fine, stable pigment in the sky, never regenerated on individual frames.
  for(let i=0;i<17500;i++){
    g.fillStyle=i%2?'#fffbe312':'#2520300d';g.fillRect(rnd()*W,rnd()*H,1.5,1.5);
  }
  if(nile){
    for(const [x,y,w] of [[635,227,134],[831,202,159],[485,256,92]]){
      poly(g,'#bd906d',x-w,324,x,y,x+w,324);
      poly(g,'#936964',x-w,324,x,y,x-24,324);
    }
    glow(g,763,299,254,'#fdeaab99','#ffe8a100');
  }
  for(let i=0;i<110;i++){
    const x=rnd()*W, h=6+27*rnd(),y=H-19-h-8*sin(x/54);
    g.fillStyle=sea?'#819697':nile?'#b48a66':'#ac6855';
    g.fillRect(x,y,8+rnd()*38,H-y);
    if(!sea&&rnd()<.27)palm(g,x,H-15,54+rnd()*20,g.fillStyle,-.12+rnd()*.27);
    if(sea&&i%5===0)stroke(g,'#675954',1,x,y+20,x-4,y-30);
  }
  if(sea){
    // High light on the right when entering the Great Harbour.
    g.save();g.translate(825,H);
    for(let i=-5;i<11;i++){
      const x=i*26,y=-10-rnd()*12;
      poly(g,'#59636a',x-36,0,x-20,y,x+1,y-4,x+35,0);
      poly(g,'#b89975',x-36,0,x-20,y,x+1,y-4,x-12,y+5);
    }
    function tier(y,h,w,bevel,rows){
      const top=y-h;
      poly(g,'#fce7b4',-w,y,-w+bevel,top,w-bevel,top,w,y);
      poly(g,'#ac8970',w*.3,y,w*.3-bevel/2,top,w-bevel,top,w,y);
      g.fillStyle='#886b58';g.fillRect(-w,top-3,2*w,6);
      g.fillStyle='#fff1c9';g.fillRect(-w-2,top-6,2*w+4,5);
      for(let r=0;r<rows;r++)for(const j of [-.61,-.06,.57]){
        g.fillStyle=j===.57?'#594953':'#896955';
        g.fillRect(j*w-2,top+(r+.45)*h/rows,4,7);
      }
      stroke(g,'#fff6d8',2,-w,y,-w+bevel,top);
    }
    tier(-13,26,65,3,0);tier(-42,131,43,6,6);tier(-178,53,24,1,2);
    for(let i=-2;i<=2;i++)stroke(g,i<1?'#fff5ce':'#a07b65',4,i*7,-236,i*7,-258);
    poly(g,'#987255',-21,-258,0,-272,21,-258);
    oval(g,'#66544c',0,-282,2.2,2.4);
    poly(g,'#66544c',-4,-271,-2,-281,2,-281,4,-271);
    glow(g,-4,-246,32,'#fffdeeb0','#fff3ab00');
    g.restore();
    for(let x=66;x<378;x+=24){
      const y=H-29-rnd()*32;
      g.fillStyle='#766957';g.fillRect(x,y,24,H-y);
      g.fillStyle='#e6b87d';g.fillRect(x,y,14,H-y);
      g.fillStyle='#664540';g.fillRect(x+3,y+5,4,7);
    }
  }else if(nile){
    g.fillStyle='#634442';g.fillRect(295,288,46,60);
    for(const x of [205,327]){
      poly(g,'#a76949',x,345,x+13,239,x+92,239,x+104,345);
      poly(g,'#dc9c60',x+18,345,x+29,239,x+92,239,x+104,345);
      poly(g,'#f6c27e',x+15,246,x+6,234,x+97,234,x+91,246);
      for(const k of [40,75])stroke(g,'#956448',3,x+k,260,x+k,340);
    }
    for(let i=0;i<30;i++)palm(g,rnd()*W,H,26+rnd()*58,i%3?'#4d5741':'#76623f',.3*rnd()-.15);
  }else{
    // Short mud-brick curtains and projecting towers at Veh Ardashir.
    for(let i=0;i<10;i++){
      const x=i*87, y=240+Math.pow((x-330)/52,2);
      g.fillStyle='#7c4546';g.fillRect(x,y+20,88,H-y);
      g.fillStyle='#c36e4d';g.fillRect(x,y+20,88,3);
      for(let j=0;j<8;j++)g.fillRect(x+j*11,y+15,6,6);
      g.fillStyle='#633c41';g.fillRect(x-17,y,34,H-y);
      g.fillStyle='#994d43';g.fillRect(x+6,y,11,H-y);
      g.fillStyle='#e3854b';g.fillRect(x+14,y,4,H-y);
      for(let j=0;j<4;j++)g.fillRect(x-16+j*10,y-6,6,6);
      for(let j=0;j<3;j++)stroke(g,'#402b3c',2,x-10+j*10,y+9,x-10+j*10,y+17);
    }
    glow(g,sun,sy,210,'#ffbb57cd','#fb9b5600');
    for(let i=0;i<25;i++)palm(g,rnd()*W,H,24+rnd()*82,'#4c3540',rnd()*.3-.15);
  }
  g.fillStyle=sea?'#414e54':nile?'#484439':'#432b35';
  g.fillRect(0,H-5,W,6);
  for(let i=0;i<520;i++){
    const x=rnd()*W; oval(g,g.fillStyle,x,H-4,3+9*rnd(),2+rnd()*6);
  }
  const glints=Array.from({length:475},()=>[rnd(),rnd(),rnd()]);
  function boat(c,x,y,s,t,sail){
    const ink=sea?'#3d2f30':nile?'#472f29':'#281e2b';
    c.save();c.translate(x,y+sin(t*1.83)*1.6);c.scale(nile?-s:s,s);c.rotate(sin(t*1.39)*.022);
    // Lateen rigs are not assumed. A transverse yard, with the belly of the
    // cloth and the slack of its foot changing under a gust.
    if(sail){
      stroke(c,ink,5,0,-12,-4,-173);
      stroke(c,ink,1.5,-82,-28,-4,-170,86,-28);
      stroke(c,ink,2,-76,-149,-4,-170,69,-157);
      const uv=(u,v)=>[-75+145*u+sin(v*PI)*(11+3*sin(t*2+u))+v*(11-14*u),
        -147-9*u+v*97+sin(u*PI)*v*(14+4*sin(t*1.6))];
      for(let i=0;i<10;i++){
        const a=i/10,b=a+.1;
        c.fillStyle=grad(c,-157,-34,i%2?'#f8deab':'#ffeec8',i%2?'#e09c59':'#e9b16b','#a45c40');
        c.beginPath();
        for(let j=0;j<=9;j++)c.lineTo(...uv(a,j/9));
        for(let j=9;j>=0;j--)c.lineTo(...uv(b,j/9));
        c.fill();
        stroke(c,'#865133',1.1,...uv(a,0),...uv(a,.25),...uv(a,.5),...uv(a,.75),...uv(a,1));
      }
      for(const v of [.08,.56,.93]){
        c.strokeStyle='#92523aab';c.lineWidth=v===.93?5:1.8;c.beginPath();
        for(let j=0;j<=10;j++)c.lineTo(...uv(j/10,v));c.stroke();
      }
      stroke(c,ink,4,-80,-149,75,-158);
      for(const i of [0,1])stroke(c,ink,1.5,...uv(i,1),i?82:-89,-27);
      poly(c,'#af4730',-4,-171,27,-169+sin(5*t)*3,-4,-162);
      poly(c,ink,-87,-22,-76,-45,-46,-46,-37,-22);
      stroke(c,'#bd7242',3,-80,-45,-47,-46);
      stroke(c,ink,4,-70,-27,-92,5);
      oval(c,ink,-94,6,9,3,-.94);
    }
    // One articulated stroke per cycle. The blade trails through the water
    // on the pull, then lifts forward; hands follow the shaft about its pivot.
    const phase=t*2.55, pull=-sin(phase), reach=cos(phase);
    const dx=sail?44:-11, ax=dx-8*pull;
    const end=dx+42*pull, level=-1+10*reach;
    const hx=dx-13*pull,hy=-30-4*reach;
    poly(c,ink,dx-10,-16,ax-5,-41,ax+6,-42,dx+10,-17);
    oval(c,ink,ax-2,-47,5,6,-.18);
    stroke(c,ink,4,ax-4,-38,ax-13,-31,hx-3,hy);
    stroke(c,ink,4,ax+4,-38,ax+11,-33,hx+4,hy+3);
    stroke(c,'#dfa25d',1.6,ax+3,-42,dx+8,-23);
    c.fillStyle=grad(c,-37,0,'#a46643',ink,ink);
    c.beginPath();c.moveTo(-102,-45);c.bezierCurveTo(-93,-18,41,-18,103,-37);
    c.quadraticCurveTo(92,-13,64,0);c.lineTo(-63,0);c.quadraticCurveTo(-94,-4,-102,-45);c.fill();
    c.strokeStyle='#efb96c';c.lineWidth=2.4;c.beginPath();c.moveTo(-100,-41);
    c.bezierCurveTo(-77,-17,30,-16,101,-34);c.stroke();
    stroke(c,'#aa5034',3,-85,-14,-64,-10,37,-9,88,-21);
    if(sail){
      oval(c,'#eab76b',82,-23,5,3,-.32);oval(c,ink,83,-23,2,2);
      stroke(c,ink,4,99,-34,107,-43);
    }else{
      stroke(c,ink,4,hx,hy,end,level);
      stroke(c,"#bd824d",1.2,hx+1,hy,end+1,level);
      stroke(c,ink,6,dx+34*pull,level-5,end,level);
      if(reach>0)oval(c,'#f9ce87ab',end,2,15*reach,1.75);
    }
    c.restore();
    for(let i=0;i<16;i++){
      const f=(i/16+t*.36)%1;
      oval(c,'#fff2c576',x+(nile?1:-1)*(81+f*125)*s,y+sin(7*i+t)*4+f*7,20*s*(1-f),1.4);
      oval(c,'#2b1d2580',x+(i%2?1:-1)*sin(i*78+t)*47*s,y+4+i*i*.34,(68-3*i)*s,2.7);
      if(sail)oval(c,'#f7c58177',x+sin(i*15+t)*15,y+37+i*6,26+(i%5)*6,2);
    }
  }
  function reeds(c,x,t,h){
    c.save();c.translate(x,560);c.scale(h,h);
    for(let i=0;i<43;i++){
      const a=sin(i*82)*154,b=-135-113*sin(i*17),wind=21*sin(t*1.27+i*.13);
      const ink=i%3?'#142127':'#2f3028';
      c.fillStyle=ink;c.beginPath();c.moveTo(a-5,0);
      c.quadraticCurveTo(a-5,b*.6,a+wind+i%7*16-34,b);
      c.quadraticCurveTo(a+7,b*.45,a+4,0);c.fill();
      if(i%4===0)oval(c,ink,a+wind+i%7*16-34,b,3,15,.18);
    }
    c.restore();
  }
  return (c,t,p)=>{
    const ease=p*p*(3-2*p), dolly=p*.62+ease*.38;
    const pan=sea?33+158*dolly:nile?208-180*dolly:18+187*dolly;
    const scale=1+.078*dolly;
    c.save();c.translate(480,336+(sea?4:1.5)*sin(1.69*t));c.scale(scale,scale);c.translate(-480,-H);
    c.drawImage(back,-pan,0);
    c.fillStyle=grad(c,H,H+219,...(sea?['#82b1af','#237281','#12304c']:nile?
       ['#d5b581','#538379','#152d31']:['#eca269','#933f41','#211f31']));
    c.fillRect(-1,H-.5,964,232);
    c.globalAlpha=sea?.35:.47;
    for(let k=0;k<82;k++){
      const d=k*1.3+.018*k*k, drift=sin(t*2+k*2.4)*(2+d*.048)+cos(t*3.1+k)*2;
      c.drawImage(back,pan+drift,H-3-d*.88,960,3,0,H+d,960,2+.036*k);
    }
    c.globalAlpha=1;
    for(const [u,v,w] of glints){
      const z=v*v, x=u*960+sin(t*1.3+u*17)*z*12, y=H+2+218*z+sin(5*t+w*68)*1.8;
      const spark=Math.abs(x+pan-sun)<13+z*130+w*44;
      c.fillStyle=spark?'#fff5bcda':w<.6?'#fce9bf56':'#12363855';
      c.fillRect(x,y,3+z*34*(.6+.4*sin(w*53+3*t)),spark?1+z*2:.7+z);
    }
    for(let j=0;j<8;j++){
      const x=1040-1020*p+sin(j*14)*143,y=137+cos(j*6.6)*31+22*sin(j*8+t*.67);
      const flap=sin(t*5+j),s=1.4-.105*j;
      c.save();c.translate(x,y);c.scale(s,s);
      poly(c,'#36303a',-12,7*flap,-5,5*flap-3,0,0,5,5*flap-3,12,7*flap,5,5*flap-1,0,3,-5,5*flap-1);
      c.restore();
    }
    if(sea)boat(c,132+369*p,406,1.23,t,true);
    else if(nile)boat(c,783-255*p,395,.90,t,true);
    else boat(c,217+449*p,405,1.39,t,false);
    c.restore();
    if(sea){
      // Passing the headland, close to the camera.
      for(let i=0;i<9;i++){
        const x=956+42*i-155*dolly, y=440+29*sin(i*4);
        poly(c,'#233037',x-66,564,x,y,x+56,y+7,x+123,552);
        poly(c,'#886856',x-66,549,x,y,x+55,y+7,x-5,y+29);
      }
    }else{
      c.drawImage(near,(nile?734+461*dolly:200-396*dolly)-307,-123);
      reeds(c,nile?81+167*dolly:73-201*dolly,t,1.04);
      reeds(c,1135-290*dolly,t+6,.7);
    }
  };
}

// A restrained, centred title reveal above the passing skiff.
function riverTitle(c,t){
  if(t<6.2)return;
  const a=Math.min(1,(t-6.2)/1.35);
  c.save();
  c.globalAlpha=a*a*(3-2*a);
  const shade=c.createLinearGradient(0,0,0,350);
  shade.addColorStop(0,'#0c1728d9');shade.addColorStop(.53,'#251c319e');shade.addColorStop(1,'#33203100');
  c.fillStyle=shade;c.fillRect(0,0,960,350);
  c.translate(480,138+12*(1-a));
  c.fillStyle='#ffdc9e';c.textAlign='center';
  c.shadowColor='#160f1f';c.shadowBlur=9;c.shadowOffsetY=2;
  c.font='26px Georgia,serif';c.fillText('L A T E',0,-36);
  c.font='72px Georgia,serif';c.fillStyle='#fff4d7';c.fillText('ANTIQUTY',0,34);
  c.font='23px Georgia,serif';c.fillStyle='#ffdc9e';c.fillText('R P G',0,79);
  for(const side of [-1,1]){
    c.fillRect(53*side,71,side*132*a,1.6);
    c.save();c.translate((59+132*a)*side,72);c.rotate(Math.PI/4);c.fillRect(-3,-3,6,6);c.restore();
  }
  c.restore();
}

// Red Sea, from under the yard. The brails follow the moving cloth through
// rings sewn to the reinforcing bands (Whitewright, fig. 6, Myos Hormos T331).
function redSea(c, t, p) {
  const {sin, cos, PI} = Math;
  let seed = 183;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pan = (1 - cos(PI * p)) / 2, swell = sin(1.4 * t);
  function grad(x, y, X, Y, ...colors) {
    const g = c.createLinearGradient(x,y,X,Y);
    colors.forEach((v,i) => g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  function mark(color, width, ...points) {
    c.beginPath();
    for(let i=0;i<points.length;i+=2) c.lineTo(points[i],points[i+1]);
    if (width) { c.lineWidth=width; c.strokeStyle=color; c.stroke(); }
    else { c.fillStyle=color; c.fill(); }
  }
  function disc(x,y,r,color) {
    c.beginPath(); c.arc(x,y,r,0,PI*2); c.fillStyle=color; c.fill();
  }

  c.save();
  c.translate(480,335+5*swell+28*(1-pan));
  c.rotate(.021*sin(1.16*t)+.007*sin(2.6*t));
  c.translate(-480,-335);
  const sx = 785-124*pan, sy = 237+10*p;
  c.fillStyle=grad(0,-50,0,340,'#26334e','#775575','#dc7868','#ffbb67','#ffe2a1');
  c.fillRect(-50,-90,1060,440);
  for(let i=0;i<55;i++){
    const x=rand()*1300-100-150*pan+t*2, y=rand()*270, w=15+rand()*180;
    mark('#663c582c',0,x-w,y,x-w*.24,y-rand()*13,x+w*.4,y-3,x+w,y,x,y+3);
    mark('#ffc6866b',0,x-w,y,x+w,y,x,y+3);
  }
  const haze=c.createRadialGradient(sx,sy,16,sx,sy,205);
  haze.addColorStop(0,'#fff6a5'); haze.addColorStop(.28,'#ffae4780'); haze.addColorStop(1,'#ff7c3000');
  disc(sx,sy,205,haze); disc(sx,sy,26,'#fffdd4');

  // Slipping headlands at three distinct distances.
  for(let k=0;k<3;k++){
    const ink=['#c57560','#955059','#513251'][k];
    let x=-50-pan*(118+38*k), y=308;
    for(let ridge=0;ridge<82;ridge++) {
      const X=x+6+rand()*28;
      const Y=Math.min(336,311+k*12-(27+19*cos(ridge*.23+2*k))*
        (.35+1.1*Math.abs(cos(.057*ridge)))*(.46+rand()*.55)-rand()*5);
      mark(ink,0,x-1,y,X,Y,X,338,x-1,338);
      const ledge = X-(X-x)*rand();
      if (Y>y) mark('#ffbb7038',0,x,y,X,Y,ledge,Y+5);
      x=X; y=Y;
    }
  }
  c.fillStyle=grad(0,335,0,534,'#db8166','#68516b','#304560','#172a43');
  c.fillRect(-50,335,1060,270);
  // The projected wavelength grows towards the moving hull.
  for(let i=0;i<690;i++){
    const z=(rand()+.055*t)%1, d=z*z;
    const x=rand()*1170-80-144*pan+110*pan*rand()+18*d*sin(i+2*t);
    const y=335+246*d, w=(4+45*d)*(.3+rand()), h=.7+6*d;
    const lit=Math.abs(x-sx)<(16+z*190)*rand();
    const a=.6+.4*sin(2.7*t+i);
    mark(lit?(a>.66?'#fff0a3':'#ff9f57'):(i%4?'#1729445c':'#ffd1a542'),0,
         x-w,y,x-.3*w,y-h*a,x+w,y,x+.2*w,y+h*.12);
  }
  for(let i=0;i<110;i++){
    const z=(rand()+.055*t)%1;
    const x=sx+(rand()-.5)*(42+90*z)+5*sin(i+t*2), y=336+246*z*z;
    const w=(4+18*z)*(.51+.48*sin(t*3+i));
    mark('#ffdd837d',0,x-w,y,x,y-1.9*z-.6,x+w,y);
  }
  c.restore();

  c.save();
  c.translate(50-211*pan, 10*cos(t*.81)-26*pan);
  c.rotate(.007*sin(t*1.6));
  c.lineCap='round'; c.lineJoin='round';
  const tar='#251d29';
  function rope(x,y,X,Y,w) {
    mark(tar,w,x,y,X,Y);
    mark('#c77a4c',w*.18,x+w*.32,y,X+w*.32,Y);
  }
  rope(598,39,966,548,4);
  rope(613,36,974,551,2.4);
  rope(154,-100,434,564,6);
  // Cotton billows away from the mast. Keep the head tied to the yard.
  function cloth(u,v){
    const gust=sin(2.3*t-6*v+3*u);
    const lift=sin(u*PI);
    return [u*752-158+(41+9*gust)*sin(PI*v)+22*v,
      -104+144*u+v*(428-71*u)-lift*v*(62+11*gust)+v*3*sin(u*38-3*t)];
  }
  function band(v){
    const pts=[];
    for(let j=0;j<=48;j++)pts.push(...cloth(j/48,v));
    return pts;
  }
  const linen=grad(88,254,593,100,'#563145','#bc6549','#ffbc67','#ffe398');
  mark(linen,0,...cloth(0,0),...cloth(1,0),...Array.from({length:16},(_,j)=>cloth(1,j/16)).flat(),
       ...Array.from({length:49},(_,j)=>cloth(1-j/48,1)).flat());
  for(let i=0;i<8;i++){
    // Narrow fold highlights on the lee side of each brail.
    const at=(v,du)=>cloth((i+du)/8,v);
    for(let j=0;j<24;j++) {
      const v=j/24,V=(j+1)/24;
      const fold=grad(...at(v,0),...at(v,1),'#6d243e6e','#ffae5100','#fff2b13d','#882d3f25');
      mark(fold,0,...at(v,0),...at(v,1),...at(V,1),...at(V,0));
    }
  }
  for(let j=1;j<=6;j++){
    const edge=band(j/6);
    mark('#69273791',j===6?8:5,...edge);
    mark('#ffda7b9c',1,...edge);
  }
  for(let i=1;i<=8;i++){
    const line=[];
    for(let j=0;j<=6;j++){
      const [x,y]=cloth(i/8,j/6);
      line.push(x,y);
      if(j<6) line.push(...cloth(i/8,(j+.5)/6));
      if(j>0){disc(x,y,4,'#693138');disc(x+1,y-1,2,'#ffbb68');}
    }
    mark(i===8?tar:'#643034',i===8?5:2,...line);
  }
  const [a,b]=cloth(1,1);
  rope(a,b,1021,525,5); rope(a,b,1028,534,2);
  rope(-118,-96,637,48,16);
  for(let i=0;i<=8;i++){
    const [x,y]=cloth(i/8,0);
    for(let j=0;j<3;j++) mark(tar,3,x+3*j,y-9,x-4+3*j,y+10);
  }
  const wood=grad(126,10,169,8,'#150f25','#482638','#663036','#f69e57');
  mark(wood,0,131,-80,156,-80,202,649,143,649);
  for(let j=0;j<10;j++) rope(139,317+5*j,184,311+5*j,5);
  // Curved timber bulwark and foreground standing rigging.
  for(let j=0;j<3;j++){
    const line=[];
    for(let i=-2;i<=13;i++)line.push(i*100,422+43*j+76*sin(.22*i));
    mark(j===0?'#da7747':'#6c3940',48,...line);
    mark(j===0?'#351f2a':'#1d1727',41,...line);
  }
  for(let x=1300;x>1180;x-=58)rope(x-449,-81,x,518,11);
  c.restore();
}

// A tracking shot past the tower tombs. Cache the stone courses and the
// limestone ridges separately so they pass the lens at different speeds.
function valleyOfTombs(){
  const {sin,cos,PI}=Math, tau=2*PI;
  let seed=103;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;return el.getContext('2d');
  }
  function fill(c,col,d){
    c.fillStyle=col;c.fill(new Path2D(d));
  }
  function oval(c,col,x,y,w,h,a=0){
    c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=col;c.fill();
  }
  function line(c,col,w,...points){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function wash(c,y,end,...colors){
    const g=c.createLinearGradient(0,y,0,end);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function ridge(c,col,light,peaks){
    for(let i=2;i<peaks.length;i+=2){
      const x=peaks[i-2],y=peaks[i-1],w=peaks[i]-x,h=peaks[i+1]-y;
      for(let j=0;j<8;j++){
        const l=x+w*j/8, r=l+w/8;
        const top=k=>y+h*k/8+sin(k*32+x)*5*sin(k*PI/8);
        const a=top(j), b=top(j+1);
        fill(c,col,'M'+l+' '+a+' L'+(r+1)+' '+b+'V540H'+l+'Z');
        if(h>0&&random()>.34)fill(c,light,'M'+l+' '+a+' L'+r+' '+b+'l'+(-random()*75)+' '+(6+random()*32)+'Z');
      }
    }
  }
  const sky=layer(1012,360), stone=layer(1110,410), earth=layer(1260,154);
  sky.fillStyle=wash(sky,0,330,'#284766','#789498','#e5b37f','#ffc880');sky.fillRect(0,0,1012,360);
  for(let i=0;i<92;i++)oval(sky,'#ffddac23',random()*1012,random()*201,random()*112,random()*4.5,-.065);
  const glow=sky.createRadialGradient(838,199,19,838,199,211);
  glow.addColorStop(0,'#fff8c1');glow.addColorStop(.25,'#ffd77d8e');glow.addColorStop(1,'#ffa56000');
  sky.fillStyle=glow;sky.fillRect(610,0,402,355);
  oval(sky,'#fffde0',838,199,27,27);
  ridge(sky,'#b78172','#ffd29548',[0,190,150,156,248,225,337,202,498,257,600,215,742,277,885,252,1012,178]);
  ridge(sky,'#915e5b','#efb28450',[0,172,135,215,199,197,345,270,516,280,641,244,766,303,928,276,1012,259]);
  // Elahbel, Gawlikowski fig. 133. Courses are illustrative, not a survey.
  function tower(x,y,s,veil){
    const c=stone;c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='#e7af71';c.fillRect(0,-249,93,249);
    for(let i=0;i<21;i++){
      const v=-249+12*i;
      for(let u=0;u<93;){
        const w=Math.min(93-u,15+random()*27);
        c.fillStyle=random()<.5?'#fff3b837':'#79483b28';c.fillRect(u,v,w,12);
        line(c,'#6c3c334c',.8,u,v+12,u+w,v+12,u+w,v);u+=w;
      }
    }
    fill(c,'#724745','M0 -249L-45 -234V-2L0 0Z');
    for(let j=0;j<20;j++)line(c,'#482d3936',1,-45,-233+j*11.6,0,-248+j*12.4);
    fill(c,'#693d38','M-49 -232L0 -251H97V-244H0L-49 -227Z');
    c.fillStyle='#f7ce8d';c.fillRect(-1,-253,99,6);
    for(let i=0;i<4;i++){
      const v=-75+i*10;
      c.fillStyle='#d79a62';c.fillRect(-i*4,v,93+i*8,-v);
      c.fillStyle='#fed496';c.fillRect(-i*4,v,93+i*8,2);
      c.fillStyle='#613b3e';c.fillRect(-46-i*4,v,46,-v);
    }
    for(let j=0;j<4;j++)line(c,'#7e4a394b',1,-12,-40+j*11,105,-40+j*11);
    for(const [u,v] of [[45,-222],[45,-201],[19,-180],[70,-163],[20,-144],[70,-106],[20,-92]]){
      c.fillStyle='#623935';c.fillRect(u,v,3,7);
    }
    fill(c,'#ffe2a1','M32 -151V-162A14 14 0 0 1 60 -162V-151Z');
    fill(c,'#492d33','M34 -150V-162A12 12 0 0 1 58 -162V-150Z');
    c.fillStyle='#916256';c.fillRect(37,-157,19,7);
    oval(c,'#dca16c',44,-162,3.5,5);oval(c,'#f4c08a',48,-158,7,3);
    c.fillStyle='#834b3a';c.fillRect(29,-150,34,6);
    c.fillStyle='#fdd490';c.fillRect(29,-151,34,3);
    c.fillRect(31,-42,31,42);c.fillStyle='#381f26';c.fillRect(35,-39,23,39);
    c.fillStyle='#885043';c.fillRect(35,-39,4,39);
    for(let j=0;j<3;j++)line(c,'#e7b47d',2,31-j*3,j*2,62+j*3,j*2);
    fill(c,veil,'M-46 -230L0 -250H93V-75L105 -45V0H-58V-45L-46 -75Z');
    c.restore();
  }
  ridge(stone,'#77494c','#e28e674a',[0,198,82,246,190,251,280,302,490,318,732,343,920,305,1110,289]);
  tower(190,267,.42,'#eaa47744');tower(330,319,.32,'#eda57661');
  tower(432,327,.19,'#edac7869');tower(1025,309,.38,'#e5a16f52');
  ridge(stone,'#945049','#ffa5672e',[0,282,90,271,184,264,237,268,319,319,446,326,635,350,910,344,1020,305,1110,300]);
  ridge(stone,'#a95d49','#ffc87b66',[0,272,125,299,210,323,407,346,577,320,719,351,900,333,1110,311]);
  tower(684,344,1.13,'#ffce810c');
  fill(stone,'#653940','M616 341L806 345L562 375L299 371Z');
  ridge(stone,'#c57d50','#e9a15c6e',[0,329,161,344,448,381,741,349,952,365,1110,337]);
  for(let i=0;i<2400;i++){
    stone.fillStyle=i%2?'#ffecb52e':'#49283b2e';stone.fillRect(random()*1110,369+random()*40,random()*11,1.5);
  }
  earth.fillStyle=wash(earth,0,154,'#d68b54','#ffc774','#ae6246','#59333a','#251e2a');
  earth.fillRect(0,0,1260,154);
  for(let i=0;i<1900;i++){
    const y=random()*150;
    oval(earth,i%2?'#6e353137':'#ffeaad44',random()*1260,y,random()*7+y*.038,.45+y*.008);
  }
  const scree=layer(1710,96);
  for(let i=0;i<190;i++){
    const x=i*9,y=66+19*sin(i*.14)+9*cos(i*.3)+random()*13;
    const h=3+random()**4*31, w=h*(1+random()*2);
    scree.save();scree.translate(x,y);scree.scale(w,h);
    fill(scree,'#39232f','M-1 1L-.45 -.82L.2 -1L.64 -.44L1 1V12H-1Z');
    fill(scree,'#975347','M-.45 -.82L.2 -1L.64 -.44L.11 -.86Z');
    fill(scree,'#552e36','M.11 -.86L.64 -.44L1 1Z');
    scree.restore();
  }
  // Break up flat colour with stable, extremely thin flecks of light and shadow.
  for(const c of [sky,stone]){
    c.globalCompositeOperation='source-atop';
    for(let j=0;j<16000;j++){
      c.fillStyle=j%2?'#712e3c15':'#fff0ce1a';
      c.fillRect(random()*c.canvas.width,random()*c.canvas.height,1+random()*2,1.4);
    }
  }
  // During stance the foot travels backwards at exactly the road speed.
  // The hind foot leads the forefoot on the same side by a short interval.
  function step(phase,length,lift){
    const q=phase%1, u=Math.max(0,(q-.62)/.38);
    return [length*(.31-q+u*u*(3-2*u)),lift*sin(PI*u)**2];
  }
  function camel(c,x,t,i){
    const q=t/1.32+.37*i, bob=1.7*sin(2*tau*q), nod=2.4*sin(tau*q-.7);
    const ink='#3b252a', lit=['#915138','#774638','#9b5737'][i];
    c.save();c.translate(x,435);
    oval(c,'#57253867',-48,2,98,4,-.021);
    for(const far of [1,0]){
      const tone=far?'#341f29':'#58322c';
      for(const front of [0,1]){
        const [d,h]=step(q+far*.5+(front?0:.12),86,10);
        const root=front?30:-29, foot=root+d, knee=root+d*.4+(front?2:-5)+(front?1:-1)*h*.56;
        line(c,tone,5,root,-61+bob,knee,-30-h*.45,foot,-6-h,foot+1,-2-h);
        line(c,tone,8,root,-59+bob,knee,-34-h*.45);
        oval(c,tone,foot+3,-2.1-h,5.3,2.35);
        oval(c,tone,knee,-30-h*.45,3,4);
        oval(c,tone,root+d*.1,-53+bob,8,13,-d*.012);
      }
      if(far){
        c.save();c.translate(0,bob);
        fill(c,ink,'M-38 -63Q-40 -80 -23 -82C-8 -87 -10 -108 4 -106C17 -104 15 -82 32 -81Q48 -77 38 -59C30 -46 -12 -43 -31 -51Z');
        fill(c,lit,'M-37 -68Q-37 -80 -23 -82C-8 -87 -10 -108 4 -106C17 -104 15 -82 32 -81Q46 -77 38 -66Q21 -73 7 -64T-37 -68Z');
        line(c,ink,3,-34,-73,-42,-61,-46,-42+nod);
        oval(c,ink,-46,-41+nod,2.8,6,.28);
        c.save();c.translate(29,-70);c.rotate(nod*.02);
        fill(c,ink,'M-4 -9C8 -15 14 -1 21 -5C31 -11 26 -45 40 -50L46 -45C39 -35 45 -5 29 5Q13 16 0 12Z');
        fill(c,lit,'M0 -10Q10 -12 19 -6C31 -8 27 -46 41 -50L44 -46C34 -36 39 -6 24 -1Q12 4 0 -10Z');
        fill(c,'#62362c','M39 -46L36 -56L42 -52Q49 -57 55 -51L65 -47Q69 -39 60 -39L43 -40Z');
        line(c,'#ffca80',1.6,41,-52,49,-54,63,-47);
        oval(c,'#190f1a',47,-49,1.7,1.7);
        line(c,'#df9a63',1.4,58,-49,56,-40,40,-47);
        c.restore();
        // Cloth and lashings swing less than the feet.
        c.save();c.rotate(.036*cos(tau*q));
        fill(c,i===1?'#264047':'#822d27','M-27 -87L19 -92L27 -58L-24 -54Z');
        line(c,'#e8a756',2,-24,-58,25,-62);
        for(let j=0;j<2;j++){
          const l=-23+j*23;
          c.fillStyle=j?'#bc7940':'#d39a55';c.beginPath();c.roundRect(l,-93,21,26,4);c.fill();
          c.fillStyle='#58293752';c.fillRect(l,-73,21,6);
          line(c,'#6f3930',2,l+4,-93,l+6,-67);
          line(c,'#6f3930',2,l+17,-93,l+16,-67);
          line(c,'#ffda86',1.5,l,-92,l+20,-92);
        }
        c.restore();c.restore();
      }
    }
    c.restore();
    return [x+29+56*cos(nod*.02)+41*sin(nod*.02),
      365+bob+56*sin(nod*.02)-41*cos(nod*.02)];
  }
  function guide(c,x,t){
    const q=t/.98, angle=tau*q, bob=1.1*sin(2*angle);
    c.save();c.translate(x,435);
    oval(c,'#53253666',-31,2,46,3);
    for(const side of [0,.5]){
      const [d,h]=step(q+side,86*.98/1.32,7);
      line(c,'#392331',5,0,-38+bob,d*.55+h,-20-h*.45,d,-3-h,d+5,-2-h);
    }
    c.translate(0,bob);
    fill(c,'#4d2831','M0 -69L-7 -60L-9 -39L-16 -21Q-3 -16 13 -22L8 -40L10 -59Z');
    line(c,'#b15d34',3,9,-57,6,-42,12,-23);
    line(c,'#e3a361',2,-9,-42,7,-43);
    const wrist=-8+5*sin(angle);
    line(c,'#412531',5,0,-57,-8,-44,wrist,-38);
    oval(c,'#593028',4,-69,6,9);
    fill(c,'#efbe74','M-1 -64L-6 -74Q-2 -82 9 -77L12 -71L1 -70L-6 -57L-9 -59Z');
    line(c,'#99503f',2,-5,-71,10,-74);
    c.restore();return [x+wrist,397+bob];
  }
  return function draw(c,t,p){
    const slide=286*p, lead=300+86*t/1.32-slide;
    c.lineCap='round';c.lineJoin='round';
    c.drawImage(sky.canvas,-50*p,0);
    c.drawImage(stone.canvas,-148*p,0);
    c.drawImage(earth.canvas,-slide,386);
    let hand=guide(c,lead+147,t);
    for(let i=0;i<3;i++){
      const x=lead-i*180, [u,v]=camel(c,x,t,i);
      c.beginPath();c.moveTo(u,v);c.quadraticCurveTo((hand[0]+u)/2,hand[1]+19+sin(3*t+i)*3,...hand);
      c.lineWidth=1.5;c.strokeStyle='#59342a';c.stroke();hand=[x-24,351+1.7*sin(2*tau*(t/1.32+.37*i))];
      for(let j=0;j<11;j++){
        const a=(.11*j+.75*t+.3*i)%1;
        c.globalAlpha=.16*sin(a*PI);
        oval(c,'#ffda92',x-29-80*a,432-a*(8+j*2),7+21*a,2+a*6);
      }
      c.globalAlpha=1;
    }
    // A closer scree slope frames the caravan without obscuring the feet.
    c.drawImage(scree.canvas,-732*p,444);
  };
}

// Dendera, from the entrance screen to the central bay. Geometry is local
// to the film. Build three painted surfaces only when a shot is requested.
function denderaPronaos(){
  const tau=2*Math.PI, ink='#182931', gold='#f0c782', blue='#246478';
  let seed=73;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function tile(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;
    const c=el.getContext('2d');c.translate(w/2,0);
    return c;
  }
  function paint(c,d,color,border=ink,width=1.5){
    const path=new Path2D(d);
    if(color){c.fillStyle=color;c.fill(path);}
    if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke(path);}
  }
  function block(c,x,y,w,h,color){
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  function wash(c,x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function oval(c,x,y,w,h,col){
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=col;c.fill();
  }
  function pair(c,half){
    c.save();half();c.scale(-1,1);half();c.restore();
  }
  function fleck(c,n){
    const {width:w,height:h}=c.canvas;
    c.save();c.globalCompositeOperation='source-atop';
    for(let i=0;i<n;i++)block(c,rand()*w-w/2,rand()*h,rand()*3,rand()*2,rand()>.5?'#ffe9a435':'#1b122329');
    c.restore();
  }
  function frieze(c,x,y,w,h){
    block(c,x,y,w,h,ink);
    for(let i=0;i<w-6;i+=11)block(c,x+i+1,y+2,9,h-4,[blue,gold,'#9f412e',gold][(i/11)%4]);
  }
  // Sistrum-shaped capital. A naos rises above the striped wig.
  const a=tile(360,760);
  block(a,-110,275,220,490,'#d29c59');
  for(let y=286;y<760;y+=155){
    frieze(a,-110,y,220,13);
    for(let i=-3;i<=3;i++){
      a.save();a.translate(i*32,y+16);
      paint(a,'M-13 135V14A13 13 0 0 1 13 14V135Z','#d7ad71','#664830');
      for(let j=0;j<4;j++){
        a.translate(0,29);
        paint(a,'M0 0Q-19 -18 0 -23Q19 -18 0 0','#387476');
        paint(a,'M-9 -14L0 -3L9 -14M0 -21V-2',null,gold);
      }
      a.restore();
    }
  }
  block(a,-110,275,220,490,wash(a,-110,0,110,0,'#231a1b50','#ffdd7c41','#4c282156','#181523d9'));
  block(a,-166,0,332,92,'#bb8248');
  pair(a,()=>{
    for(let x=50;x<160;x+=28){
      block(a,x,0,23,87,'#744226');
      block(a,x+2,0,18,83,'#e5b877');
      block(a,x+6,1,11,78,blue);
    }
    paint(a,'M120 91Q171 134 148 242L167 308Q117 340 51 311L0 290V76Z','#382632');
    paint(a,'M49 91Q121 63 134 127L143 249Q143 291 165 305Q94 327 51 294Z',blue);
    for(let i=0;i<7;i++)paint(a,'M'+(51+9*i)+' 96Q'+(65+i*11)+' 158 '+(70+i*11)+' 247l'+(3+i)+' 51',null,'#e2bb78',3);
    // Projecting bovine ears.
    paint(a,'M61 151Q102 116 163 137Q142 192 79 183Z','#f2c17b');
    paint(a,'M85 157Q110 135 150 141Q121 173 85 174Z','#975040');
    paint(a,'M93 163Q114 147 133 149L101 166Z','#632d26');
  });
  block(a,-49,0,98,91,ink);
  block(a,-40,0,80,83,'#864128');
  block(a,-33,0,66,78,ink);
  frieze(a,-160,0,320,10);
  paint(a,'M-10 73Q-2 52 -13 39Q-16 16 0 19Q15 19 10 40Q1 57 14 73Z',gold);
  oval(a,0,21,9,9,'#c24524');
  for(let j=0;j<4;j++)block(a,-6,35+j*6,12,3,blue);
  paint(a,'M-89 137Q-98 77 0 79Q98 77 89 137L74 222Q65 257 20 281Q0 289 -20 281Q-65 257 -74 222Z',
    wash(a,-88,147,80,207,'#f2be74','#ffe1a0','#da965c','#794132'),'#713b2b',3);
  pair(a,()=>{
    paint(a,'M0 96Q61 100 94 143L99 111Q76 70 0 70',ink,null);
    for(let i=0;i<4;i++)paint(a,'M0 '+(74+6*i)+'Q65 '+(74+6*i)+' 93 '+(111+8*i),null,i%2?gold:blue,4);
    paint(a,'M9 159Q34 132 80 148L91 144L80 153Q40 144 9 159',ink,null);
    paint(a,'M15 174Q37 150 65 165L86 160L63 171Q37 188 15 174Z','#ffe6b2',ink,3);
    oval(a,41,170,8,8,ink);oval(a,38,168,2,2,'#fff0c3');
    paint(a,'M21 175Q56 187 78 168L53 200Z','#7a371d35',null);
    paint(a,'M8 162L18 210Q20 221 2 216',null,'#87452b',2);
    oval(a,11,214,5,2,'#603425');
  });
  paint(a,'M-4 165L-12 207Q-8 214 3 208Z','#ffdc8c',null);
  paint(a,'M-32 232L-8 228L0 230L8 228L32 232Q0 257 -32 232','#ab4b32','#743424');
  paint(a,'M-30 232Q0 238 30 232',null,'#512127',2);
  paint(a,'M-16 252Q0 256 17 252',null,'#9f5a34',2);
  a.globalCompositeOperation='source-atop';
  block(a,-180,0,360,365,wash(a,-85,60,74,258,'#291e2b8c','#fffac00a','#331b267c'));
  fleck(a,6300);

  // A band of spread wings along the axis. Each feather is fixed in
  // the stone. The changing angle of view, not the relief, supplies motion.
  const b=tile(780,888);
  block(b,-390,0,780,888,'#a97945');
  block(b,-318,0,636,888,'#154c61');
  pair(b,()=>{
    friezeSide(244);friezeSide(317);
    function friezeSide(x){
      b.save();b.translate(x,0);b.rotate(Math.PI/2);frieze(b,0,0,888,13);b.restore();
    }
    for(let y=0;y<888;y+=18)for(let x=253;x<307;x+=18){
      b.save();b.translate(x,y+8);
      for(let k=0;k<5;k++){block(b,-.75,0,1.5,7,gold);b.rotate(tau/5)}
      b.restore();
    }
    for(let y=0;y<888;y+=74){
      paint(b,'M335 '+y+'l18 60l18 -60l-18 33Z',blue);
    }
  });
  for(let i=0;i<6;i++){
    b.save();b.translate(0,148*i+74);
    block(b,-231,-74,462,148,'#cb9f68');
    frieze(b,-231,-74,462,12);
    pair(b,()=>{
      const bend=i%2?33:21;
      for(let j=17;j>=0;j--){
        const x=j*10+25,y=-18-bend*j/18;
        paint(b,'M'+x+' '+y+'l11 -2l18 81q-4 6 -12 4Z',j%3?ink:blue,'#ddb476',1.4);
      }
      for(let j=0;j<18;j++){
        const x=j*10+25,y=-18-bend*j/18;
        paint(b,'M'+(x+12)+' '+(y+27)+'l8 32',null,'#d2ac7188',1);
      }
      b.scale(1,i%2?1:.72);
      paint(b,'M13 -25Q63 -7 218 -54L207 -16Q91 14 15 4Z',blue,gold,3);
      paint(b,'M17 -15Q75 -1 214 -42',null,'#bc5535',6);
      for(let k=1;k<=15;k++)oval(b,k*12+17,-6-k*k*.077,3,3,gold);
    });
    if(i%2){
      paint(b,'M-13 9L-24 63H24L13 9Z',blue);
      paint(b,'M-7 -31Q-28 -48 -47 -27L-27 -28Q-3 -15 -23 -5Q-23 34 0 37Q26 29 22 -8L5 -19L7 -34Z',gold);
      oval(b,-26,-35,3,3,ink);
      paint(b,'M-45 -28L-37 -28L-46 -22Z',ink);
      pair(b,()=>{
        paint(b,'M12 20L27 44L37 45M10 39L14 60',null,ink,2);
        oval(b,33,46,6,6,ink);oval(b,33,46,4,4,gold);
      });
    }else{
      paint(b,'M-24 -12Q-36 -45 -8 -45L-31 -46Q-35 -57 -9 -56Q11 -58 12 -39Q47 -30 15 11C0 33 33 32 28 51Q21 65 -24 46Q20 54 6 39Q-22 21 -24 -12Z','#b0542d');
      oval(b,-12,-51,2,2,ink);
      paint(b,'M-12 -7L-7 13Q0 33 16 40Q1 23 9 8L13 -12Z',gold);
      for(let j=0;j<4;j++)block(b,-6,6+j*4,12,1,ink);
    }
    oval(b,0,-17,17,17,ink);oval(b,0,-17,14,14,'#d75a26');
    b.restore();
  }
  fleck(b,13000);
  const roof=tile(1210,790);
  block(roof,-605,0,1210,790,'#754b33');
  for(let i=-2;i<=2;i++){
    roof.save();roof.translate(i*328,0);roof.drawImage(b.canvas,-164,0,328,790);roof.restore();
  }
  block(roof,-605,0,1210,790,'#18253290');

  function pillar(c,x,y,s,angle){
    c.save();c.translate(x,y);c.transform(s,0,angle*s,s,0,0);
    c.fillStyle='#392427';c.fillRect(-165,-52,330,69);
    c.drawImage(a.canvas,-180,0);
    c.restore();
  }
  const distance=tile(1152,540);
  distance.translate(-576,0);
  distance.drawImage(roof.canvas,-20,-143);
  for(let i=-1;i<5;i++)pillar(distance,i*286+63,62,.56,(1-i)*.06);
  block(distance,0,0,1152,540,'#19182b86');
  function hall(c,t){
    const r=t/4.6;
    c.drawImage(distance.canvas,-80+44*r,0);
    for(let i=-1;i<3;i++)pillar(c,i*480+142+95*r,9+94*r,.99,(.7-i)*.09);
    block(c,0,0,960,540,wash(c,0,0,940,0,'#cd8b4b60','#241d275e','#071925ab'));
    pillar(c,373+206*r,-117+125*r,1.7,-.06);
  }
  function above(c,t){
    const r=(t-4.5)/4.5;
    c.drawImage(roof.canvas,-121,-110);
    c.save();c.translate(480,270);c.rotate(.095-.12*r);
    c.scale(1.09-.12*r,1.09-.12*r);
    c.drawImage(b.canvas,-390,-314-214*r);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      for(let j=-1;j<=1;j++){
        c.save();c.translate(252,j*425+104-254*r);
        c.rotate(-Math.PI/2);pillar(c,0,0,.91,j*.24);
        c.restore();
      }
      c.restore();
    }
    c.restore();
  }
  const vignette=a.createRadialGradient(490,228,110,480,260,565);
  vignette.addColorStop(0,'#120e1900');vignette.addColorStop(1,'#050c1ad9');
  // Keep the full-frame lighting gradients out of the animation loop.
  const light=tile(525,270);
  light.translate(-262.5,0);light.scale(.5,.5);
  for(let i=0;i<4;i++){
    const x=40+i*91;
    block(light,0,0,1050,540,wash(light,x,0,x+143,-100,'#ffde8b00','#ffdf9715','#ffe29700'));
  }
  const shades=[tile(480,270),tile(480,270)];
  shades.forEach((d,i)=>{
    d.translate(-240,0);d.scale(.5,.5);
    block(d,0,0,960,540,i?wash(d,0,80,960,205,'#0e1e2fcc','#3325383a','#ffca6a1a','#091827b9'):wash(d,160,80,760,360,'#ffcc7255','#ffdea100','#0d162675'));
    block(d,0,0,960,540,vignette);
  });
  return (c,t)=>{
    if(t<4.5)hall(c,t);else above(c,t);
    c.drawImage(light.canvas,-36+21*Math.sin(.54*t),0,1050,540);
    c.save();
    for(let i=1;i<85;i++){
      const x=(i*131+11*Math.sin(i+t*.7)+947)%960,y=(i*83+t*(2+i%8))%540;
      c.globalAlpha=.55*Math.sin(t*.53+i)**2;
      oval(c,x,y,.45+i%4*.39,.45+i%4*.39,'#ffda93');
    }
    c.restore();
    c.drawImage(shades[t<4.5?0:1].canvas,0,0,960,540);
    const dip=Math.max(0,1-Math.abs(t-4.5)/.27);
    if(dip){c.save();c.globalAlpha=dip;block(c,0,0,960,540,ink);c.restore();}
  };
}

// Lower Tiber, looking across the towpath. The camera picks up the men
// first, then widens along their three lines to the boat against the current.
function tiberTow(){
  const {sin,cos,PI}=Math, tau=2*PI;
  let seed=593;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function sheet(w,h){
    const a=document.createElement('canvas');a.width=w;a.height=h;
    return a.getContext('2d');
  }
  function wash(c,y,to,...stops){
    const g=c.createLinearGradient(0,y,0,to);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g;
  }
  function box(c,color,x,y,w,h){
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  function oval(c,color,x,y,w,h,r=0){
    c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fillStyle=color;c.fill();
  }
  function shape(c,color,d){c.fillStyle=color;c.fill(new Path2D(d));}
  function line(c,color,w,...pts){
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  const far=sheet(1130,210), shore=sheet(1600,190);
  box(far,wash(far,0,194,'#465670','#d49276','#ffdd99','#ffeac0'),0,0,1130,210);
  const halo=far.createRadialGradient(550,119,7,550,119,175);
  halo.addColorStop(0,'#fff5bb');halo.addColorStop(1,'#ffd67800');
  box(far,halo,0,0,1130,210);
  oval(far,'#fffbd4',550,119,23,23);
  for(let i=0;i<90;i++)oval(far,'#ffe7ab24',rand()*1130,49+rand()*81,rand()*78,rand()*2);
  for(let i=0;i<2;i++){
    for(let x=0;x<1130;x++){
      const y=148+18*i+10*sin(x*.015+i)+6*cos(x*.033)+rand()*2;
      box(far,i?'#aa7769':'#ce9174',x,y,1,210-y);
    }
  }
  // Low warehouses and umbrella pines in the dusk.
  for(let x=0;x<1130;x+=41){
    const y=157+rand()*27;
    box(far,'#875759',x,y,41,40);
    box(far,'#edac72',x,y,8,40);
    line(far,'#663f44',4,x-1,y,x+42,y);
    for(let j=0;j<4;j++)box(far,'#5a404a',x+11+j*8,y+4,4,7);
  }
  for(let i=0;i<61;i++){
    const x=rand()*1130,y=100+rand()*85;
    if(Math.abs(550-x)<130)continue;
    const col=i%3?'#533f49':'#775058';
    line(far,col,3,x,204,x+3,y+12,x-13,y);
    line(far,col,2,x+3,y+12,x+13,y);
    for(let j=0;j<10;j++)oval(far,col,x+rand()*32-16,y+rand()*7,7+rand()*9,4+rand()*5);
  }
  for(let i=0;i<760;i++)oval(far,'#3f3643',1130*rand(),191+rand()*16,13,rand()*14);
  box(shore,wash(shore,0,190,'#956136','#e2a663','#ad6944','#4a3341'),0,8,1600,185);
  for(let i=0;i<4600;i++){
    const x=rand()*1600,y=rand()*190;
    oval(shore,i%2?'#82393233':'#ffde9536',x,y,rand()*12,rand()*1.8);
    if(y<14)line(shore,'#725235',2,x,y+3,x+rand()*11-4,y-rand()*23);
  }
  // Static construction of the lighter. Waterline at y=170, mast at x=332.
  const boat=sheet(428,190);
  box(boat,'#442331',328,6,9,142);
  box(boat,'#e79c52',335,6,2,135);
  for(let i=0;i<9;i++)box(boat,'#66362a',322,19+i*14,21,3);
  line(boat,'#723f30',2,58,128,332,13,407,110);
  line(boat,'#402531',1,109,126,332,19);
  for(let j=0;j<2;j++)for(let i=0;i<10;i++){
    const x=87+i*23+j*4,y=115+j*17+rand()*4-3;
    boat.save();boat.translate(x,y);boat.rotate(rand()*.55-.26);boat.translate(-x,-y);
    oval(boat,'#5e342e',x,y,13,17,.25);
    oval(boat,j?'#93502f':'#b36634',x+1,y-2,11,15,.25);
    oval(boat,'#efaa58',x+5,y-11,7,3,-.4);
    line(boat,'#532a23',3,x+3,y-15,x+6,y-18);
    line(boat,'#713b29',1.5,x-6,y+6,x-4,y-5,x+3,y-14);
    line(boat,'#dc884b',1,x+3,y-13,x+5,y-3,x+3,y+9);
    boat.restore();
  }
  shape(boat,wash(boat,108,171,'#ac5b31','#66372d','#321e29'),
    'M8 86 Q29 128 74 130 Q300 138 416 103 Q410 144 362 171 L54 171 Q13 152 8 86');
  for(let j=0;j<4;j++){
    boat.beginPath();boat.moveTo(19+j*6,114+j*12);
    boat.quadraticCurveTo(57,163+j*5,404-7*j,118+j*12);
    boat.strokeStyle='#28192a99';boat.lineWidth=2;boat.stroke();
  }
  shape(boat,'#ffc073','M8 86 Q29 128 74 130 Q300 138 416 103 L416 109 Q298 142 73 134 Q30 132 8 86');
  for(let i=0;i<11;i++)box(boat,'#371e24',64+i*29,128-13*(i/10)**2,6,26);
  for(let j=0;j<4;j++)box(boat,'#c79051',326,7+3*j,14,2);
  for(let x=68;x<=296;x+=76){
    line(boat,'#38232c',2,x,134,x+19,96,x+42,133);
    line(boat,'#efa457',.8,x+1,134,x+20,96,x+43,133);
  }
  // The stance foot stays fixed on the path. Swing has a separate toe lift.
  // Solve a two-link leg to that ankle, keeping the knee forward.
  const speed=50;
  function walker(c,t,i,x,y,mx,my){
    const ph=t*.9+i*.36;
    const rise=1.65*cos(2*tau*ph);
    const hip=-47+rise, neck=hip-33;
    const cloth=['#e1b876','#b55636','#f2d399'][i];
    const dark=['#815036','#6c2b27','#9e6645'][i];
    c.save();c.translate(x,y);
    oval(c,'#5228367a',-31,-1,61,3,.04);
    function leg(q,lit){
      const a=q%1, u=Math.max(0,(a-.6)/.4);
      const fx=(.3-a+u*u*(3-2*u))*speed/.9;
      const fy=-4-9*sin(PI*u);
      const h=fy-hip, k=Math.sqrt(Math.max(0,24*24/(fx*fx+h*h)-.25));
      const kx=fx/2+h*k,ky=hip+h/2-fx*k;
      line(c,'#482333',10,0,hip,kx,ky,fx,fy);
      line(c,lit?'#ae5737':'#7e3a2a',7,1,hip,kx+1,ky,fx+1,fy);
      line(c,'#542831',5,fx-2,fy+1,fx+9,fy+1+2*sin(PI*u));
      if(lit)line(c,'#ffb865',1.6,kx+4,ky,fx+4,fy-2);
    }
    leg(ph+.5,false);leg(ph,true);
    c.translate(0,hip);
    shape(c,dark,'M-15 16 L-10 -5 L8 -31 Q17 -43 29 -31 L12 2 L17 14 Q3 20 -15 16');
    shape(c,cloth,'M-11 13 L-6 -6 L11 -31 Q17 -38 26 -30 L12 -3 L15 11 L6 15 L3 3 L1 14 Z');
    shape(c,dark,'M-5 -10 L19 -28 L1 -8 L14 -12 L-6 -5Z');
    line(c,'#4f2730',4,-7,-6,14,-2);
    line(c,'#efb275',1,-7,-7,13,-4);
    line(c,'#773728',6,21,-26,22,-10,12,-8);
    line(c,'#79352a',10,21,-31,30,-42);
    oval(c,'#a34d30',33,-42,7.8,10,.35);
    shape(c,'#e18c53','M39 -45 L42 -39 L40 -39 L37 -33 L34 -33 L37 -42Z');
    shape(c,'#38202a','M24 -37 Q19 -48 28 -53 Q40 -57 43 -45 L35 -46 L31 -41 L29 -43 L29 -38Z');
    line(c,'#ffca76',1.6,29,-53,37,-52,42,-47);
    line(c,'#3b2230',1.7,36,-43,39,-43);
    line(c,'#592637',1.1,36,-37,39,-37);
    line(c,'#ffd993',1,5,10,14,7);
    line(c,'#7c4036',1,8,-4,11,9);
    // Shoulder loop and a braced hand on the line behind the shoulder.
    line(c,'#563128',4,12,-35,25,-25,23,-20);
    line(c,'#f4cd87',2,12,-35,25,-25,23,-20);
    // Place the grip on the same quadratic as the towline. Compute it
    // from the shoulder end so it follows the pitch and bob of the mast.
    const dx=mx-x-14,dy=my-y-neck+2;
    const u=24/Math.hypot(dx,dy), sag=10+sin(t*4+i);
    const grip=14+u*dx, hand=-35+u*dy+2*u*(1-u)*sag;
    line(c,'#66302c',9,16,-28,2,-21,grip,hand);
    line(c,'#bb6441',6,16,-29,2,-22,grip,hand);
    line(c,dark,14,16,-29,10,-24);
    line(c,cloth,9,16,-31,10,-26);
    oval(c,'#e2995c',grip,hand,4,5);
    line(c,'#6d3429',1.4,grip-2,hand,grip+1,hand-1);
    c.restore();
    return [x+14,y+neck-2];
  }
  const river=wash(far,195,375,'#af7662','#e19d67','#987266','#405767','#243949');
  const shade=sheet(480,270);
  const corners=shade.createRadialGradient(250,140,75,242,139,274);
  corners.addColorStop(0,'#270e2300');corners.addColorStop(1,'#1c112580');
  box(shade,corners,0,0,480,270);
  const waves=Array.from({length:580},()=>[rand()*1200,rand(),rand()*tau]);
  return (c,t)=>{
    const a=Math.min(1,Math.max(0,(t-.85)/5.9));
    const r=a*a*(3-2*a), zoom=2.38-1.38*r;
    c.save();
    c.translate(480,270);c.scale(zoom,zoom);
    c.translate(-699+219*r-110*r*(1-r),-368+98*r);
    c.lineCap='round';c.lineJoin='round';
    c.drawImage(far.canvas,-t*10,0);
    box(c,river,0,205,960,170);
    const bx=95-4*t,by=136+1.3*sin(t*2.2);
    oval(c,'#4928359c',bx+216,by+177,197,19);
    c.save();
    c.globalAlpha=.27;
    for(let j=0;j<23;j++){
      const off=sin(4*t-j*.79)*(3+j*.83);
      c.drawImage(boat.canvas,0,167-j*4,428,4,bx+off,by+170+1.86*j,428,2);
    }
    c.restore();
    for(const [start,z,phase] of waves){
      const x=(start+1200-t*(16+z*45))%1200-120;
      const y=207+z*151+2*sin(phase+3*t);
      const glint=Math.abs(x-(550-t*10))<32+z*88;
      box(c,glint?'#fff3b997':phase>3?'#ffc68461':'#33223e4a',x,y,3+z*(16+13*cos(phase+2*t)),.45+z*1.2);
    }
    c.save();c.translate(bx,by);
    // Helmsman leans into a steering oar, not a rowing stroke.
    oval(c,'#42232a',54,78,5,7);
    shape(c,'#7c3a2c','M49 84 L57 83 L67 119 L41 121Z');
    line(c,'#e09e5e',3,46,115,51,86,56,85);
    line(c,'#492430',4,54,88,69,98,83,93+3*sin(t*1.8));
    c.save();c.translate(43,134);c.rotate(.045*sin(1.8*t));
    line(c,'#432333',4,-36,45,48,-48);
    line(c,'#eea961',1,-37,43,48,-49);
    line(c,'#4f2f32',9,-36,45,-24,31);c.restore();
    c.drawImage(boat.canvas,0,0);
    for(let i=0;i<22;i++){
      const f=(t*.73+i*.427)%1;
      box(c,'#ffda949c',365-79*f-6*i,171+f*11+sin(i+t*4),24*(1-f),1.3);
    }
    c.restore();
    c.drawImage(shore.canvas,-speed*t,353);
    for(let i=0;i<3;i++){
      const x=823-i*132,y=395+i*22;
      const mx=bx+332,my=by+9+i*3;
      const [sx,sy]=walker(c,t,i,x,y,mx,my);
      c.beginPath();c.moveTo(mx,my);
      c.quadraticCurveTo((mx+sx)/2,(my+sy)/2+10+sin(t*4+i),sx,sy);
      c.lineWidth=3;c.strokeStyle='#472536';c.stroke();
      c.lineWidth=1.25;c.strokeStyle='#ffd17c';c.stroke();
    }
    c.restore();
    c.drawImage(shade.canvas,0,0,960,540);
  };
}

// East-facing library at the end of the street. All layers are local to the
// shot. The rear wall recedes a little behind the two orders as we crane back.
function celsusSteps(){
  const {sin,cos,PI}=Math;
  let seed=118;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    const c=el.getContext('2d');c.translate(w/2,0);return c;
  }
  const dark='#302839',light='#fff2ce',marble='#edc998',bronze='#a45e36';
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function shape(c,d,col){c.fillStyle=col;c.fill(new Path2D(d));}
  function oval(c,x,y,w,h,col){
    c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fillStyle=col;c.fill();
  }
  function grad(c,x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
  }
  function mould(c,x,y,w,h){
    rect(c,x,y,w,h,'#754738');rect(c,x,y,w,h*.16,light);
    rect(c,x+1,y+h*.25,w-2,h*.54,marble);
    rect(c,x+1,y+h*.59,w-2,h*.11,'#c68554');
  }
  function grain(c,n){
    c.save();c.globalCompositeOperation='source-atop';
    for(let i=0;i<n;i++)rect(c,(rand()-.5)*c.canvas.width,rand()*c.canvas.height,rand()*3,rand()*1.8,rand()<.5?'#fffada38':'#351f332a');
    c.restore();
  }
  function column(c,x,y,h,r,lower){
    c.save();c.translate(x,y);c.scale(r/10,h/174);
    const shaft=grad(c,-10,0,10,0,'#bf8357','#ffedbd','#fff5d7','#e7c392','#9e6850','#6e4741');
    shape(c,'M-8 22L8 22Q10 108 10 158H-10Q-10 108 -8 22',shaft);
    mould(c,-15,166,30,8);mould(c,-12,157,24,9);mould(c,-10,20,20,4);
    rect(c,-10,3,20,17,'#86543b');
    for(const sign of [-1,1]){
      c.save();c.scale(sign,1);
      for(let j=0;j<3;j++){
        c.save();c.translate(3*j,0);
        shape(c,'M0 20Q3 10 -2 6Q5 5 3 13L1 20',j===1?light:marble);c.restore();
      }
      oval(c,10,6,lower?4:3,4,light);oval(c,10,6,2.5,2.5,bronze);oval(c,10,6,1,1,marble);
      c.restore();
    }
    mould(c,-15,0,30,4);c.restore();
  }
  function niche(c,x){
    c.save();c.translate(x,400);
    rect(c,-20,-112,40,111,'#c59069');rect(c,-17,-108,34,106,dark);
    mould(c,-23,-116,46,6);mould(c,-20,-18,40,18);
    const stone=grad(c,-12,0,10,0,'#b78461','#ffe6b0','#e0ae7d','#81513e');
    shape(c,'M-12 -19Q-10 -32 -8 -55L-13 -59L-11 -77L-4 -81L-3 -87H3L4 -81L11 -78L13 -56L9 -51L11 -19Z',stone);
    oval(c,-1,-88,6,8,stone);oval(c,-4,-90,4,3,'#b47d57');
    shape(c,'M-10 -78Q-7 -63 9 -59Q-5 -58 -10 -78M-5 -20L-2 -53L-1 -20M6 -20L3 -48L4 -20','#9e694c');
    shape(c,'M8 -76Q9 -61 -11 -59L-9 -55Q12 -59 8 -76',light);
    c.restore();
  }
  const view=layer(1152,590), wall=layer(560,430), front=layer(580,500);
  rect(view,-576,0,1152,570,grad(view,0,0,0,380,'#305b81','#78b7c5','#f9dea4'));
  for(let i=0;i<70;i++)oval(view,rand()*1160-580,rand()*185+25,rand()*83,rand()*3,'#fff6d927');
  shape(view,'M-576 163L-515 129L-465 174L-414 158L-281 202L100 203L290 162L415 135L524 180L576 145V440H-576Z','#78969a');
  for(let i=-570;i<570;i+=8){
    const h=298+sin(i*.02)*24+rand()*33;
    rect(view,i,h,19,160,'#b27a55');rect(view,i,h,17,8,'#d59c67');
    rect(view,i,h+12,4,8,'#774642');
    rect(view,i,h+36,4,9,'#844b39');
    if(rand()<.21){
      rect(view,i-1,h,3,452-h,'#705044');
      oval(view,i,h,6,25+rand()*43,'#455951');
    }
  }
  // Side roofs frame the court, without specifying the adjoining buildings.
  for(let s of [-1,1]){
    view.save();view.scale(s,1);
    rect(view,338,255,240,215,'#614544');
    for(let j=0;j<5;j++)column(view,360+j*51,266,173,10,false);
    mould(view,326,246,252,23);mould(view,328,437,250,15);view.restore();
  }
  rect(view,-576,452,1152,138,grad(view,0,452,0,565,'#ca9569','#ffe0a1','#ad7962'));
  for(let i=-16;i<=16;i++){
    view.beginPath();view.moveTo(i*36,452);view.lineTo(i*109,590);view.strokeStyle='#815e4b77';view.stroke();
  }
  for(const y of [457,469,488,523])rect(view,-576,y,1152,1,'#774f4480');
  grain(view,4000);
  const pairs=[-210,-80,80,210],doors=[-145,0,145];
  rect(wall,-261,95,522,334,grad(wall,0,113,0,430,'#815344','#dca775','#875744','#bd8c65'));
  for(let i=0;i<17;i++){
    rect(wall,-261,111+i*19,522,1,'#60434465');
    for(let x=-254+27*(i%2);x<260;x+=54)rect(wall,x,111+i*19,1,19,'#96655080');
  }
  for(const x of doors){
    const w=x?24:32,top=x?309:293;
    for(const [y,end] of [[129,194],[254,top-11],[top,428]]){
      rect(wall,x-w-5,y-4,2*w+10,end-y+4,marble);
      rect(wall,x-w,y,2*w,end-y,grad(wall,0,y,0,end,dark,'#66403b'));
      rect(wall,x-w,y,5,end-y,'#945535');mould(wall,x-w-9,y-7,w*2+18,6);
      if(end<428)for(let k=-2;k<=2;k++)rect(wall,x+k*8,y,1,end-y,'#bd946580');
    }
  }
  mould(wall,-264,94,528,10);
  mould(wall,-264,214,528,12);
  for(const x of pairs)niche(wall,x);
  for(const x of pairs){
    for(const u of [x-35,x+35]){
      shape(wall,`M${u-9} 425l31 -176h16l-29 176z`,'#2a243468');
      shape(wall,`M${u-7} 207l19 -104h12l-17 104z`,'#422a3759');
      column(front,u,253,175,11,true);column(front,u,101,105,8,false);
    }
    mould(front,x-53,205,106,20);mould(front,x-56,225,112,29);
    for(let j=-48;j<52;j+=6)rect(front,x+j,231,3,4,'#865644');
  }
  for(const x of [-245,245])mould(front,x-13,94,26,8);
  for(const x of doors){
    const r=x?48:62;
    front.save();front.translate(x,81);mould(front,-r,0,r*2,21);
    for(const [k,col] of [[0,light],[4,bronze],[7,marble],[12,'#bb7950']]){
      const w=r-k;
      shape(front,`M${-w} 0 ${x?'Q0 '+(-55+k*3):'L0 '+(-35+k*1.8)+' L'} ${w} 0Z`,col);
    }
    oval(front,0,-6,4,4,light);front.restore();
  }
  for(let i=0;i<9;i++){
    const w=260+i*2,y=428+i*6;
    rect(front,-w,y,2*w,6,'#ab7654');rect(front,-w,y,2*w,2.5,light);
    for(let k=-4;k<=4;k++)rect(front,k*57+(i%2)*24,y,1,6,'#895a4988');
  }
  grain(front,6600);grain(wall,4100);
  // The birds crouch, spring forward, then bank past the upper windows.
  function bird(c,t,i){
    const a=t-1.2-i*.22,s=Math.max(0,a),side=i%3?1:-1;
    const x=-107+i*31+side*(s*33+11*s*s),base=477-(i%4)*6;
    const lift=s*71+8*sin(s*3), y=base-lift;
    if(y< -60||Math.abs(x)>530)return;
    oval(c,x,base+1,9*Math.exp(-s*2),2,'#38273977');
    c.save();c.translate(x,y);c.scale(side,1);
    c.scale(1+.12*s,1+.12*s);
    const flap=sin(s*(28-i*.64)-.5), wing=Math.min(1,s*13);
    if(!s){
      rect(c,-1,-3,1,3,bronze);rect(c,2,-3,1,3,bronze);
      if(a>-.22)c.translate(0,1.7*sin(-a*14));
    }else c.rotate(-.64+sin(s*2)*.13);
    const tip=wing*(18*flap-3);
    shape(c,`M3 -4 Q0 ${-5+tip} ${-12*wing} ${-5+tip} L-3 -4`,'#343241');
    shape(c,'M0 -5L-10 -3L-11 -5L-3 -6Z','#233042');
    oval(c,0,-4.7,6,3,'#5c6880');oval(c,4,-6,2.7,3.4,'#244b51');
    oval(c,5,-9,2.4,2.4,dark);oval(c,5.6,-9.5,.48,.48,light);
    shape(c,'M6 -9L9 -8L6 -8Z','#bb7346');
    shape(c,`M4 -5 Q0 ${-8+tip*.78} -6 ${-6+tip} L${-9-wing*5} ${-5+tip} Q-3 -1 4 -5`,'#243449');
    shape(c,`M3 -6 Q0 ${-9+tip*.6} -7 ${-6+tip*.86} L-4 ${-5+tip*.64}Z`,'#94a1ac');
    c.restore();
  }
  return (c,t,p)=>{
    const q=p*p*(3-2*p),zoom=2.32-1.41*q;
    c.save();c.translate(480,270);
    function plane(ctx,depth){
      const k=1+(zoom-1)*depth;
      c.save();c.scale(k,k);
      const anchor=-256-136*(1-q)*depth;
      // Keep the skyline beyond the top edge even on the final wide shot.
      c.translate(86*(1-q)*depth,ctx===view?Math.min(anchor,-271/k):anchor);
      c.drawImage(ctx.canvas,-ctx.canvas.width/2,0);
      c.restore();
    }
    rect(c,-480,-270,960,540,'#305b81');
    plane(view,.65);plane(wall,.971);plane(front,1);
    c.scale(zoom,zoom);c.translate(86*(1-q),-256-136*(1-q));
    for(let i=0;i<6;i++)bird(c,t,i);
    c.restore();
    const sun=c.createRadialGradient(40,46,5,40,46,610);
    sun.addColorStop(0,'#ffedba50');sun.addColorStop(1,'#ffd79100');
    rect(c,0,0,960,540,sun);
  };
}

// A view across the starboard rail. The ship rolls against the horizon,
// while the headland moves across the distant shore at a different rate.
function aktePassage(){
  const {sin,cos,PI}=Math;
  let seed=29;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function layer(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function path(c,d,col){c.fillStyle=col;c.fill(new Path2D(d));}
  function line(c,d,col,w=1){c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(d));}
  function wash(c,x,y,u,v,...cols){
    const g=c.createLinearGradient(x,y,u,v);
    cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g;
  }
  const sun='#ffedb9',ink='#262439',rust='#a04b32';
  const sky=layer(1280,600);
  rect(sky,0,0,1280,600,wash(sky,0,20,0,560,'#567689','#f5b782','#ffe5aa','#76adb0','#246c7b','#123449'));
  const glow=sky.createRadialGradient(394,177,19,394,177,188);
  glow.addColorStop(0,'#fff3c1');glow.addColorStop(.18,'#ffd48099');glow.addColorStop(1,'#ffbd6200');
  rect(sky,0,0,1280,320,glow);
  sky.beginPath();sky.arc(394,177,20,0,PI*2);sky.fillStyle='#fffad6';sky.fill();
  for(let i=0;i<52;i++)rect(sky,rand()*1240,rand()*169+35,rand()*164,rand()*2,'#ffe9b540');
  for(let j=0;j<3;j++){
    let d='M0 289';
    for(let x=0;x<=1280;x+=8){
      const y=208+21*j+13*sin(x/81-j)+12*cos(x/117+2*j)+rand()*5;
      d+='L'+x+' '+y;
    }
    path(sky,d+'V290H0Z',['#b48779','#987471','#655969'][j]);
  }
  for(let i=0;i<160;i++){
    const x=rand()*1280,w=8+rand()*24,y=282-rand()*15;
    rect(sky,x,y,w,290-y,'#b38168');rect(sky,x,y,w*.35,290-y,'#edbe89');
    rect(sky,x-1,y-2,w+2,3,'#83504a');
    if(i%5===0)rect(sky,x+w,y-11,2,20,'#544352');
  }
  rect(sky,0,290,1280,310,wash(sky,0,290,0,563,'#ddad84','#4b9197','#216176','#112d44'));
  const cape=layer(760,326);
  path(cape,'M0 312L49 291 92 285 130 264 215 250 254 237 310 248 490 237 550 210 650 222 760 179V312Z','#564451');
  for(let i=0;i<82;i++){
    const x=rand()*730+64,y=283-.092*x+rand()*15;
    cape.save();cape.translate(x,y);cape.scale(.6+rand(),.35+rand()*.7);cape.translate(-x,-y);
    path(cape,`M${x} ${y}l4 -19 7 10 9 -12 2 14 17 -2 -5 15h-36Z`,i%3?'#524849':'#786044');cape.restore();
  }
  function ledge(x,y,w,h){
    rect(cape,x,y,w,h,'#a76a50');rect(cape,x,y,w*.23,h,'#f4c48c');
    rect(cape,x,y,w,2,sun);rect(cape,x,y+h-2,w,2,'#663942');
  }
  // A broad base and an altar-like upper structure, not a known elevation.
  for(let i=0;i<3;i++)ledge(96+6*i,267-9*i,178-i*12,9);
  ledge(137,238,98,12);ledge(143,207,86,31);ledge(134,200,104,9);
  for(let j=0;j<2;j++)ledge(136+82*j,194,18,7);
  for(let i=0;i<3;i++)ledge(330+6*i,252-9*i,98-12*i,10);
  const marble=wash(cape,360,0,399,0,sun,'#ffd897','#cf895c','#714043','#ac6856');
  for(let i=0;i<7;i++){
    rect(cape,359+i*.42,208-26*i,40-i*.84,26,marble);
    rect(cape,359+i*.42,233-26*i,40-i*.84,1,'#58364299');
  }
  ledge(357,46,44,7);ledge(353,40,52,7);
  for(let j=0;j<3;j++)for(let i=0;i<26;i++){
    const x=30*i+rand()*23,y=312-14*j-rand()*9;
    cape.save();cape.translate(x,y);cape.scale(.7+.84*rand(),.6+rand()*.93);cape.rotate(rand()*.38-.19);cape.translate(-x,-y);
    path(cape,`M${x} ${y}l8 -13 22 -6 23 5 11 14Z`,['#564053','#754742','#573748','#443142'][Math.floor(rand()*4)]);
    path(cape,`M${x} ${y}l8 -13 22 -6 -15 15Z`,rand()>.55?'#ce8457':'#945246');cape.restore();
  }
  cape.clearRect(0,312,760,14);
  cape.globalCompositeOperation='source-atop';
  for(let i=0;i<6800;i++)rect(cape,rand()*760,rand()*312,rand()*3,rand()*2,i%2?'#fff6d330':'#231d322e');
  const ripples=Array.from({length:410},()=>[rand(),rand(),rand()*2*PI]);
  function coaster(c,t){
    c.save();c.translate(92+21*t,355+2*sin(2*t));c.rotate(.022*sin(1.7*t));
    line(c,'M-55 -11L0 -107 66 -12M0 -106V0 M-52 -90L47 -78',ink,2);
    const billow=4*sin(2*t);
    path(c,`M-49 -89L44 -78Q${62+billow} -54 42 -30 Q-3 ${-43+billow} -55 -37Q-35 -56 -49 -89`,wash(c,-24,-83,0,-32,'#d98855',sun,'#de9c68'));
    for(let i=-3;i<=3;i++){
      const x=13*i;
      line(c,`M${x} ${-83+x*.12}q${14+billow} 26 0 ${46-x*.07}`,'#ac613580',1.4);
    }
    path(c,'M-78 -29Q-53 -8 53 -14L77 -23 67 -6 48 0H-48Q-70 -4 -78 -29',ink);
    line(c,'M-72 -23Q-47 -4 55 -10L72 -17',rust,4);
    line(c,'M-60 -20L-84 9','#442b39',3);
    path(c,'M-51 -16l2 -11 5 -2 4 13Z',ink);rect(c,-49,-33,5,6,ink);
    path(c,'M75 -9Q72 -3 89 -5L58 1 -102 4 -72 0 48 -1Z','#ffebc590');
    c.restore();
  }
  return (c,t,p)=>{
    const pan=110+83*p,scale=.75+.38*p,shore=313+27*p;
    const pillar=712-157*p,rock=pillar-379*scale;
    c.save();c.translate(480,270+3*sin(t*1.8));c.rotate(.012*sin(t*1.42));c.translate(-480,-270);
    c.drawImage(sky.canvas,-pan,-24);
    c.drawImage(cape.canvas,rock,shore-312*scale,760*scale,326*scale);
    // Break up the reflected sky and headland into moving strips.
    for(let i=0;i<30;i++){
      const y=i*4,dx=sin(i*2+t*2)*(3+i*.25);
      c.globalAlpha=.55*(1-i/30);
      c.drawImage(cape.canvas,0,307-y,760,4,rock+dx,shore+y,760*scale,4.2);
    }
    c.globalAlpha=1;
    for(const [u,v,a] of ripples){
      const depth=v*v,x=u*1030-35+(7+depth*22)*sin(t*.75+a)-pan*.13;
      const y=268+depth*300+depth*5*sin(2*t+a);
      if(y<shore&&x>rock+2*(shore-y))continue;
      const glint=Math.abs(x-394+pan)<(20+depth*125)*(1+.48*sin(a*3+t));
      rect(c,x,y,(.4+.24*cos(a+t*2))*(13+68*depth),1+depth*2,glint?'#ffedaaeb':a<3?'#ffdbaf66':'#08284055');
    }
    for(let i=0;i<12;i++){
      const x=92+21*t+sin(t*2+i)*6;
      rect(c,x-56+i*2,358+i*3,112-i*4,2,i<5?'#251d3380':'#ffde9270');
    }
    coaster(c,t);
    for(let i=0;i<27;i++)rect(c,rock+i*28+8*cos(t*2+i),shore+2*sin(t*2+i),21+6*sin(i+t),2,'#ffeecebd');
    c.restore();
    // Foreground rigging and gunwale stay fixed to the camera boat.
    c.save();c.translate(-104*p,0);
    path(c,'M-10 370Q465 538 1120 446V550H-10Z',wash(c,0,400,0,538,'#ae5835','#612c29','#241f33'));
    line(c,'M-10 370Q465 538 1120 446','#321d2b',21);
    line(c,'M-10 363Q465 531 1120 439','#ecaa62',7);
    line(c,'M-10 396Q465 564 1120 472','#411e28',5);
    line(c,'M203 -20L85 408M238 -20L91 408','#371f29',8);
    line(c,'M200 -20L82 408M235 -20L88 408','#d48148',2);
    for(let j=0;j<9;j++)line(c,`M${76+j*1.7} ${394-j*5}l29 9`,j%2?rust:'#f0aa5d',5);
    for(let j=0;j<14;j++){
      const y=407+8*j;
      line(c,`M-10 ${y}Q465 ${y+156} 1120 ${y+69}`,j%2?'#f69c4628':'#160d2030',1.7);
    }
    c.restore();
  };
}

// Journey films share the prologue dialog, its field pause and modal focus trap.
// No film sets a save key, advances a reading or requires a video download.
const films = (() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const shown=new Set();
  const lang=()=>typeof I18N==='undefined'?'ja':I18N.lang();
  const tr=(ja,en,grc,cop)=>({ja,en,grc,cop}[lang()]||en);
  const title=()=>tr('旅の映像集','Journey films','Εἰκόνες τῆς ὁδοῦ','Ⲛ̄ϩⲓⲕⲱⲛ ⲛ̄ⲧⲉϩⲓⲏ');
  const back=()=>tr('戻る','Back','Ἐπάνοδος','Ⲕⲟⲧⲕ̄');
  const scenes={
    tigris:{
      name:['ティグリス河畔','The Tigris','Ὁ Τίγρης','Ⲡⲓⲉⲣⲟ Ⲡⲧⲓⲅⲣⲓⲥ'],
      lines:[
        ['三世紀中ごろ、メソポタミア。','Mesopotamia, mid-third century.','Μεσοποταμία, περὶ τὰ μέσα τοῦ γʹ αἰῶνος.','Ⲙⲉⲥⲟⲡⲟⲧⲁⲙⲓⲁ, ⲧⲙⲏⲧⲉ ⲙ̄ⲡⲙⲉϩϣⲟⲙⲛ̄ⲧ ⲛ̄ⲁⲓⲱⲛ.'],
        ['アッダーは書を著し、知恵を武器とした。','Addā wrote books. Wisdom was his weapon.','Ὁ Ἀδδᾶς βιβλία ἔγραψεν. Ὅπλον αὐτοῦ ἡ σοφία.','Ⲁ Ⲁⲇⲇⲁ ⲥϩⲁⲓ ⲛ̄ϩⲉⲛϫⲱⲱⲙⲉ. Ⲧⲥⲟⲫⲓⲁ ⲧⲉ ⲡⲉϥϩⲟⲡⲗⲟⲛ.']
      ],
      note:['中期ペルシア語の宣教史断片 M 2 I は、アッダーが書を著し、知恵を武器としたと伝える。対岸の城壁はヴェー・アルダシールで発掘された日干し煉瓦の壁と半円形の塔を参考にした。川筋や舟、時刻は想像による。','The Middle Persian fragment M 2 I describes Addā writing books and taking wisdom as his weapon. Excavations at Veh Ardashir inform the mud-brick wall and its semicircular towers. The river course, boat and time of day are imagined.'],
      links:[['M 2 I, § h.2',SRC.m2.u],['CRAST · Veh Ardashir','https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/']]
    },
    alexandria:{
      name:['アレクサンドリア','Alexandria','Ἀλεξάνδρεια','Ⲣⲁⲕⲟⲧⲉ'],
      lines:[
        ['大港へ入る船の右手に、ファロスの塔が立つ。','To starboard, the Pharos marks the Great Harbour.','Ἐκ δεξιῶν ὁ Φάρος ἐν τῇ εἰσόδῳ τοῦ μεγάλου λιμένος.','Ⲡⲫⲁⲣⲟⲥ ϩⲓ ⲟⲩⲛⲁⲙ ϩⲙ̄ ⲡⲣⲟ ⲙ̄ⲡⲛⲟϭ ⲛ̄ⲗⲓⲙⲏⲛ.'],
        ['アッダーはアレクサンドリアにたどり着いた。','Addā reached Alexandria.','Ὁ Ἀδδᾶς ἦλθεν εἰς Ἀλεξάνδρειαν.','Ⲁ Ⲁⲇⲇⲁ ⲡⲱϩ ⲉⲢⲁⲕⲟⲧⲉ.']
      ],
      note:['M 2 I はアッダーの到達を伝える。港口右手の塔はアレクサンドリア研究センターの調査、帆船と塔の取り合わせは188/189年の当地の貨幣による。船での到着、塔の細部と光は演出。','M 2 I records Addā’s arrival. CEAlex locates the lighthouse to the right on entry. An Alexandrian coin of 188/189 depicts a ship and tower. Arrival by sea, the tower details and light are conjectural.'],
      links:[['M 2 I, § h.2',SRC.m2.u],['CEAlex · Pharos','https://pharos.cealex.org/les-fouilles-archeologiques/'],['RPC IV.4, 3539','https://rpc.ashmus.ox.ac.uk/coins/4.4/3539']]
    },
    memphis:{
      name:['メンフィス','Memphis','Μέμφις','Ⲙⲛ̄ϥⲉ'],
      lines:[
        ['ナイルをさかのぼる。','We sail upstream on the Nile.','Ἀναπλέομεν τὸν Νεῖλον.','Ⲧⲛ̄ⲣ̄ϩⲱⲧ ⲉϩⲣⲁⲓ ϩⲓϫⲙ̄ ⲡⲓⲉⲣⲟ.'],
        ['川の向こうに、王たちの墓が見える。','Across the river, the tombs of kings come into view.','Πέραν τοῦ ποταμοῦ φαίνονται οἱ τάφοι τῶν βασιλέων.','Ⲛ̄ⲧⲁⲫⲟⲥ ⲛ̄ⲛ̄ⲣ̄ⲣⲱⲟⲩ ⲟⲩⲟⲛϩ ⲉⲃⲟⲗ ϩⲓ ⲡⲓⲕⲣⲟ ⲙ̄ⲡⲓⲉⲣⲟ.']
      ],
      note:['ストラボンはバビュロン付近から対岸に見えるピラミッドと、メンフィスの神殿を記した。ゲームより前の記述で、神殿と王墓を同じ画面に収めた構図や三世紀の岸辺は想像による。','Strabo describes pyramids visible across the river near Babylon and temples at Memphis. His account predates the game. The combined view of gateway and royal tombs and the third-century shore are imagined.'],
      links:[['Strabo 17.1.30–33','https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0099.tlg001.perseus-eng4:17.1/']]
    },
    palmyra:{
      name:['パルミラ','Palmyra','Πάλμυρα','Ⲡⲁⲗⲙⲩⲣⲁ'],
      lines:[
        ['ラクダが一頭、また一頭と通り過ぎる。','One by one, the camels pass.','Αἱ κάμηλοι παρέρχονται μία μετὰ μίαν.','Ⲛ̄ϭⲁⲙⲟⲩⲗ ⲙⲟⲟϣⲉ ⲟⲩⲁ ⲙⲛ̄ⲛ̄ⲥⲁ ⲟⲩⲁ.'],
        ['あの塔は、一族の墓だ。','That tower is a family tomb.','Ὁ πύργος ἐκεῖνος τάφος ἐστὶ μιᾶς οἰκίας.','Ⲡⲉⲓⲡⲩⲣⲅⲟⲥ ⲡⲉ ⲡⲧⲁⲫⲟⲥ ⲛ̄ⲟⲩⲅⲉⲛⲟⲥ.']
      ],
      note:['パルミラの「墓の谷」には一族を葬る塔墓が並んだ。手前の塔の段状の基壇とアーチ形の壁龕は、紀元103年にエラハベルと兄弟たちが建てた墓の記録を参考にした。当地の関税碑文には荷を運ぶラクダも登場する。三世紀の隊商と塔を同じ視野に収めた構図、道筋、荷姿や光は想像による。','Family tombs rose above Palmyra’s Valley of the Tombs. The stepped base and arched niche of the nearest tower follow the tomb built by Elahbel and his brothers in 103 CE. The Palmyrene tariff mentions loaded camels. The view combining a third-century caravan and the towers, the route, packs and light are imagined.'],
      links:[['Getty · Valley of the Tombs','https://www.getty.edu/research/exhibitions_events/exhibitions/palmyra/valley_of_tombs.html'],['Gawlikowski (2021) · pp. 39, 160–161, fig. 133','https://fundacja.irsa.com.pl/wp-content/uploads/2021/12/Gawlikowski-Tadmor-Palmyra.pdf#page=162']]
    },
    dendera_hall:{
      name:['デンデラの前室','Dendera · The pronaos','Ὁ πρόναος ἐν Τεντύροις','Ⲡⲣ̄ⲡⲉ ⲛ̄Ⲁⲑⲱⲣ'],
      lines:[
        ['ハトホルが四方を見つめる。','Hathor looks in all four directions.','Ἡ Ἁθὼρ πρὸς τὰ τέσσαρα μέρη βλέπει.','Ⲁⲑⲱⲣ ϭⲱϣⲧ ⲉⲡⲥⲁ ϥⲧⲟⲟⲩ.'],
        ['見上げると、石に刻まれた翼。','Look up. Wings carved in stone.','Ἀνάβλεψον. Πτέρυγες ἐν λίθῳ γεγλυμμέναι.','Ϥⲓ ⲛ̄ⲛⲉⲕⲃⲁⲗ ⲉϩⲣⲁⲓ. Ϩⲉⲛⲧⲛϩ ⲛ̄ⲱⲛⲉ.']
      ],
      note:['デンデラのハトホル神殿では、ローマ時代に完成した前室の柱頭に、牛の耳をもつ女神の顔が四面に刻まれた。中央通路の天井にはハゲワシとコブラが並び、天文図はその両側にある。S. Cauville『Le temple de Dendera』（1990年）29・36頁参照。三世紀の彩色や光は想像による。翼の並びを簡略化し、銘文は省いた。','In the Roman-period pronaos at Dendera, four faces of the cow-eared Hathor look out from each capital. Vultures and cobras run along the central ceiling, with astronomical scenes to either side. See S. Cauville, Le temple de Dendera (1990), pp. 29 and 36. The colours and light in the third century are imagined. The winged figures are simplified and inscriptions omitted.'],
      links:[['S. Cauville Colin · Dendara (2024), §§ 1–7','https://journals.openedition.org/baefe/pdf/12987#page=2'],['Smithsonian · Eliot Elisofon, EEPA 1973-001 (PDF, 63 MB)','https://sirismm.si.edu/EADpdfs/EEPA.1973-001.pdf#page=11001']]
    },
    w_rome:{
      name:['ティベリス川をローマへ','Up the Tiber to Rome','Ἀνὰ τὸν Τίβεριν εἰς Ῥώμην','Ⲉϩⲣⲱⲙⲏ ϩⲓ ⲡⲓⲉⲣⲟ'],
      lines:[
        ['三人が岸から舟を曳く。','Three men tow a boat from the bank.','Τρεῖς ἄνδρες ἕλκουσι τὸ πλοῖον ἀπὸ τῆς ὄχθης.','Ϣⲟⲙⲛⲧ ⲛ̄ⲣⲱⲙⲉ ⲥⲉⲥⲱⲕ ⲙ̄ⲡϫⲟⲓ.'],
        ['流れに逆らい、麦をローマへ。','Against the current, grain for Rome.','Ἀνάγουσι τὸν σῖτον εἰς Ῥώμην.','Ⲥⲉϥⲓ ⲛ̄ⲥⲟⲩⲟ ⲉϩⲣⲱⲙⲏ.']
      ],
      note:['ローマ出土の河神像《ティベリス》（紀元75〜150年ごろか）の台座には、短衣姿の三人が舟を曳き、船上で一人が櫂を持つ姿がある。麦の輸送と船首寄りの曳航用の柱は、4世紀末〜5世紀初めに放棄されたフィウミチーノ1号船の復元を参考にした。浮彫の積荷は特定できない。三世紀の川岸、麦袋の並べ方、綱の長さ、歩調と夕景は想像による。','On the base of the Tiber statue from Rome (possibly AD 75–150), three men in tunics tow a boat while a fourth holds an oar aboard. Grain transport and the forward towing mast draw on the reconstruction of Fiumicino 1, abandoned in the late fourth or early fifth century. The relief does not establish the cargo. The third-century riverbank at dusk, arrangement of grain sacks, rope lengths and gait are imagined.'],
      links:[['Louvre · Le Tibre, Ma 593','https://collections.louvre.fr/ark:/53355/cl010278935'],['Parco archeologico di Ostia antica · Fiumicino 1','https://ostiaantica.cultura.gov.it/i-relitti-di-fiumicino/']]
    },
    w_ephesus:{
      name:['エフェソスの図書館','Library of Ephesus','Ἡ ἐν Ἐφέσῳ βιβλιοθήκη','Ⲡⲙⲁ ⲛ̄ⲛ̄ϫⲱⲱⲙⲉ ϩⲛ̄ Ⲉⲫⲉⲥⲟⲥ'],
      lines:[
        ['九段の階段から、鳩が飛び立つ。','Doves rise from the nine steps.','Περιστεραὶ ἀπὸ τῶν ἐννέα βαθμῶν ἀναπέτονται.','Ϩⲉⲛϭⲣⲟⲟⲙⲡⲉ ⲥⲉϩⲏⲗ ⲉϩⲣⲁⲓ̈.'],
        ['父ケルススの墓の上に、息子が図書館を建てた。','A son built this library over the tomb of his father, Celsus.','Ὁ υἱὸς ὑπὲρ τὸν τοῦ Κέλσου τάφον βιβλιοθήκην ᾠκοδόμησεν.','Ⲁ ⲡϣⲏⲣⲉ ⲕⲱⲧ ⲙ̄ⲡⲙⲁ ⲛ̄ⲛ̄ϫⲱⲱⲙⲉ ϩⲓϫⲙ̄ ⲡⲧⲁⲫⲟⲥ ⲙ̄ⲡⲉϥⲉⲓⲱⲧ ⲕⲉⲗⲥⲟⲥ.']
      ],
      note:['2世紀、アクィラは父ケルススを記念し、その墓室の上に図書館を建てた。大理石の正面は幅21 m、高さ16 m余り。1970〜78年に古材と補材で再建された姿をもとに、九段の階段、上下各八本の柱、中央の三角破風と左右の弧形の破風を描いた。3世紀半ばを想定し、後代の噴水施設は描いていない。像の欠損部、周囲の建物、色、鳩と朝の光は想像で補った。','In the second century Aquila built the library over the burial chamber of his father Celsus in his honour. Its marble front measures 21 m across and over 16 m high. The nine steps, eight columns on each level and triangular pediment between two curved ones follow the façade rebuilt in 1970–78 with ancient and new material. The scene imagines the mid-third century, before the later fountain. Missing parts of statues, neighbouring buildings, colours, doves and morning light are conjectural.'],
      links:[['ÖAW · Celsus Library','https://www.oeaw.ac.at/en/news/preserving-world-cultural-heritage-austrian-researchers-start-conservation-of-the-celsus-library-in-ephesos'],['Open University · Fig. 4','https://www.open.edu/openlearn/mod/oucontent/view.php?extra=longdesc_id9&id=21412&printable=1']]
    },
    w_piraeus:{
      name:['ピレウス入港','Entering Piraeus','Εἴσπλους εἰς Πειραιᾶ','Ⲉϩⲟⲩⲛ ⲉⲡⲉⲓⲣⲁⲓⲉⲩⲥ'],
      lines:[
        ['右手の岬に、白い柱が見える。','A pale column rises on the headland to starboard.','Ἐν δεξιᾷ ἐπὶ τῆς ἄκρας κίων λευκὸς φαίνεται.','Ⲟⲩⲥⲧⲩⲗⲟⲥ ⲛ̄ⲟⲩⲟⲃϣ ϩⲓ ⲧⲉⲛⲟⲩⲛⲁⲙ.'],
        ['この岸にテミストクレスの墓があるという。','They say the tomb of Themistocles lies on this shore.','Ἐνθάδε φασὶ τὸν Θεμιστοκλέους τάφον εἶναι.','Ⲥⲉϫⲱ ⲙ̄ⲙⲟⲥ ϫⲉ ⲡⲧⲁⲫⲟⲥ ⲛ̄ⲑⲉⲙⲓⲥⲧⲟⲕⲗⲏⲥ ϩⲙ̄ ⲡⲉⲓⲙⲁ.']
      ],
      note:['2世紀のパウサニアスはピレウスの三港のうち最大の港のそばに墓があると記す。プルタルコス『テミストクレス伝』32が引く説では、大きな基壇に祭壇のような上部が載る。港口南側のアクテ半島に残る石積みをその墓とみる説を採ったが、比定も埋葬の有無も確定しない。近くの溝のない柱は1952年に七つの柱身材で再建された。3世紀半ばの姿を想像し、柱の位置や頂部、墓の上部、船と遠景を補った。','Pausanias places the tomb by the largest of the three harbours in the second century. Plutarch, Themistocles 32, reports a large base with an altar-like structure. We follow one proposal locating it at the masonry on Akte, south of the entrance. Both the identification and the burial remain uncertain. A nearby unfluted column was reassembled from seven drums in 1952. Its placement and top, the upper part of the tomb, vessels and skyline are imagined for the mid-third century.'],
      links:[['Pausanias 1.1.2','https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0525.tlg001.chs-nagy2018-eng1/section:1.1.2/'],['P. W. Wallace · Fig. 3, Pl. 111, pp. 455, 459–460','https://www.ascsa.edu.gr/uploads/media/hesperia/147386.pdf']]
    },
    redsea_ship:{
      name:['紅海','Red Sea','Ἡ Ἐρυθρὰ θάλασσα','Ⲧⲉⲣⲩⲑⲣⲁ ⲑⲁⲗⲁⲥⲥⲁ'],
      lines:[
        ['風を受けて帆がふくらむ。','The sail fills with wind.','Ὁ ἄνεμος πληροῖ τὸ ἱστίον.','Ⲡⲧⲏⲩ ⲙⲟⲩϩ ⲛ̄ⲟⲩϩⲱⲧ.'],
        ['帆を絞る綱が、木の環を通っている。','The brails run through wooden rings.','Τὰ σχοινία διὰ ξυλίνων κρίκων διέρχεται.','Ⲛ̄ⲛⲟⲩϩ ⲥⲓⲛⲉ ϩⲓⲧⲛ̄ ϩⲉⲛϩⲁⲗⲁⲕ ⲛ̄ϣⲉ.']
      ],
      note:['ミュオス・ホルモス出土の帆布片 T331 には補強帯と木製の環が残る。出土層は一世紀末から二世紀初め。三世紀の船上への応用、綱の配置と沿岸の夕景は復元案。','Sail fragment T331 from Myos Hormos preserves reinforcement and a wooden brail ring. Its deposit dates to the late first or early second century. Its use on a third-century vessel, the rigging layout and coastal sunset are conjectural.'],
      links:[['Whitewright · fig. 6, pp. 152–154','https://eprints.soton.ac.uk/417816/1/Whitewright_2018_HEROM_6.2.1_eerste_proef.pdf#page=16']]
    }
  };
  const css=`
#prologueRoot.isFilm:not(.hidden){display:block;overflow:auto;background:#0a141b}
#prologueRoot.isFilm>:not(.jf){display:none!important}
.jf{position:relative;min-height:100%;color:#fff1d1;background:radial-gradient(ellipse at 42% 35%,#233c42,#09151e 78%);display:grid;align-content:center;justify-items:center;box-sizing:border-box;isolation:isolate}
.jf *{box-sizing:border-box}
.jf button,.jf a{color:inherit;cursor:pointer;touch-action:manipulation}
.jf button{min-height:44px;background:#12232c;border:1px solid #b7955969;padding:6px 13px;border-radius:4px;font:500 14px/1.35 var(--serif,serif)}
.jf button:hover,.jf button:focus-visible{background:#273d41;border-color:#edcb8d}
.jf :focus-visible{outline:2px solid #ffda91;outline-offset:2px}
.jf .jfEnd{color:#11222a;background:#f3ce8a;border-color:#ffdb96;margin-left:auto}
.jf .jfEnd:hover,.jf .jfEnd:focus-visible{background:#ffe6af}
.jf h2{margin:0;font-size:clamp(21px,3.2vw,40px);line-height:1.35;font-weight:500;letter-spacing:.07em}
.jf small{display:block;color:#f7d9a1;letter-spacing:.19em;font:600 12px/1.9 Georgia,serif}
.jf .jfShelf{width:min(960px,92vw,120dvh);padding:14px 0}
.jf .jfShelf header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px}
.jf .jfList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.jf .jfList button{position:relative;padding:0;overflow:hidden;text-align:left;line-height:1.6;font-size:clamp(15px,2.2vw,21px)}
.jf .jfList span{display:flex;align-items:center;padding:9px 14px;gap:12px}
.jf .jfList span::before{content:"▶";color:#efc589;font:12px sans-serif}
.jf .jfList small{margin-left:auto;letter-spacing:.04em}
.jf canvas{width:100%;height:auto;display:block;aspect-ratio:16/9}
.jf .jfPlayer{width:min(100vw,calc((100dvh - 74px) * 1.77778));min-width:min(100vw,300px);position:relative}
.jf .jfScreen{position:relative;overflow:hidden;background:#0a141b}
.jf .jfLabel,.jf .jfCaption{position:absolute;left:0;right:0;text-shadow:0 2px 5px #0009;pointer-events:none}
.jf .jfLabel{top:0;padding:2.7% 4.5% 5%;background:linear-gradient(#03131cd9,transparent)}
.jf .jfCaption{bottom:0;text-align:center;padding:7% 3% 3.2%;margin:0;font:500 clamp(15px,2.18vw,28px)/1.5 var(--serif,serif);background:linear-gradient(transparent,#071219ef);text-wrap:balance}
.jf .jfTrack{background:#bfc8c339;height:3px}
.jf .jfTrack i{display:block;transform-origin:left;height:100%;background:#f8ca85}
.jf #jfRestart{min-width:44px}
.jf .jfTools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 2px max(10px,env(safe-area-inset-bottom))}
.jf .jfTools time{font:14px Georgia,serif;color:#e8cea3;white-space:nowrap}
.jf .jfNote{position:absolute;inset:0;overflow:auto;padding:6% 7%;background:#091920f5;z-index:1;line-height:1.7;font-size:clamp(15px,1.65vw,20px)}
.jf .jfNote a{display:inline-block;margin-right:20px;min-height:42px;text-decoration:underline;text-underline-offset:4px;color:#fbd494}
.jf .jfNote button{display:block;margin:12px 0}
@media(max-width:680px),(max-aspect-ratio:1/1){
 .jf .jfLabel,.jf .jfCaption{position:static;background:none}
 .jf .jfLabel{padding:14px 16px}
 .jf .jfCaption{padding:13px 10px;min-height:5em;font-size:clamp(16px,3vw,21px);display:grid;place-items:center}
 .jf .jfTools{padding:10px 7px max(10px,env(safe-area-inset-bottom));gap:5px}
 .jf .jfTools button{padding:6px 9px;font-size:13px}
 .jf .jfTools time{display:none}
 .jf .jfPlayer{width:100%}
}
@media(max-width:570px){
 .jf .jfShelf{width:min(90vw,395px)}
 .jf .jfList{grid-template-columns:1fr;gap:10px}
 .jf .jfList button{display:grid;grid-template-columns:41% 1fr;align-items:center}
 .jf .jfList span{display:block;padding:3px 9px;font-size:15px;overflow-wrap:anywhere}
 .jf .jfList span::before{display:none}
}
@media(max-height:480px) and (orientation:landscape){
 .jf .jfPlayer{width:min(100vw,calc((100dvh - 59px) * 1.77778));min-width:0}
 .jf .jfLabel,.jf .jfCaption{position:absolute}
 .jf .jfLabel{padding:2% 4%;background:linear-gradient(#03131cd9,transparent)}
 .jf .jfLabel h2{font-size:19px}
 .jf .jfLabel small{font-size:10px}
 .jf .jfCaption{padding:6% 2% 2%;background:linear-gradient(transparent,#071219ef);min-height:0;font-size:15px}
 .jf .jfTools{padding:5px 1px;gap:4px}
 .jf .jfTools button{padding:4px 8px;font-size:13px}
 .jf .jfTools time{display:none}
 .jf .jfShelf{width:min(94vw,185dvh);padding:10px 0}
 .jf .jfList button{display:grid;grid-template-columns:44% 1fr;align-items:center}
 .jf .jfList span{display:block;padding:3px 7px;font-size:14px}
 .jf .jfList span::before{display:none}
}
`;
  let pane=null, leave=null;
  const renderer=id=>id==='w_piraeus'?aktePassage():
    id==='w_ephesus'?celsusSteps():
    id==='w_rome'?tiberTow():
    id==='dendera_hall'?denderaPronaos():
    id==='palmyra'?valleyOfTombs():id==='redsea_ship'?redSea:riverScene(id);
  const duration=id=>id==='tigris'?12:9;
  const clock=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
  function mount(){
    build();
    haltNavigation();
    if(!document.getElementById('jfStyle')){
      const style=document.createElement('style');
      style.id='jfStyle';style.textContent=css;document.head.append(style);
    }
    const prior=document.activeElement, label=root.getAttribute('aria-label');
    const hidden=root.classList.contains('hidden');
    pane=document.createElement('section');
    pane.className='jf';pane.dataset.noI18n='';pane.dataset.noFurigana='';
    pane.addEventListener('keydown',e=>{
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();if(!e.repeat)leave?.();}
    });
    root.append(pane);root.setAttribute('aria-label',title());
    root.classList.add('isFilm');root.classList.remove('hidden');
    root.scrollTop=0;
    return ()=>{
      pane.remove();pane=null;leave=null;
      root.setAttribute('aria-label',label);root.classList.remove('isFilm');
      if(hidden)root.classList.add('hidden');
      if(prior?.isConnected&&!prior.closest('[inert]'))prior.focus({preventScroll:true});
    };
  }
  function focus(el){
    queueMicrotask(()=>{if(el.isConnected)el.focus({preventScroll:true});});
  }
  function gallery(selected){
    if(pane||visible())return;
    const clear=mount();
    leave=clear;
    pane.innerHTML=`<div class="jfShelf"><header><div><small>LATE ANTIQUTY RPG</small><h2>${title()}</h2></div><button type="button">${back()}</button></header><div class="jfList"></div></div>`;
    pane.querySelector('button').onclick=clear;
    for(const [id,scene] of Object.entries(scenes)){
      const item=document.createElement('button');
      item.type='button';item.dataset.film=id;
      item.innerHTML=`<canvas width="416" height="234" aria-hidden="true"></canvas><span>${tr(...scene.name)}<small>${clock(duration(id))}</small></span>`;
      pane.querySelector('.jfList').append(item);
      const c=item.querySelector('canvas').getContext('2d');
      if(c){
        c.scale(416/960,416/960);
        renderer(id)(c,4.8,.53);
      }
      item.onclick=()=>{clear();play(id,()=>gallery(id),true);};
    }
    focus(pane.querySelector('[data-film="'+(selected||'tigris')+'"]'));
  }
  function play(id,done,manual=false){
    if(pane)return;
    const scene=scenes[id];
    if(!scene||(!manual&&reduced.matches)){done();return;}
    const clear=mount(), total=duration(id);
    const label=tr(...scene.name);
    const info=tr('史料','Sources','Πηγαί','Ⲛ̄ⲡⲏⲅⲏ');
    pane.innerHTML=`<div class="jfPlayer" data-playing="${id}">
      <div class="jfScreen">
        <header class="jfLabel"><small>${id==='tigris'?'I   ·   MESOPOTAMIA':'LATE ANTIQUTY RPG'}</small><h2>${label}</h2></header>
        <canvas width="960" height="540" aria-hidden="true"></canvas>
        <p class="jfCaption" aria-live="polite" aria-atomic="true"></p>
      </div>
      <div class="jfTrack"><i></i></div>
      <div class="jfTools">
        <button type="button" id="jfPause"></button>
        <button type="button" id="jfRestart" aria-label="${tr('最初から再生','Replay','Πάλιν','Ⲟⲛ')}">↺</button>
        <button type="button" id="jfInfo">${info}</button>
        <time></time>
        <button type="button" class="jfEnd">${manual?back():tr('スキップ','Skip','Παράλειψον','Ⲥⲓⲛⲉ')}</button>
      </div>
      <aside class="jfNote" hidden><h2>${label} · ${info}</h2>
        <p lang="${lang()==='ja'?'ja':'en'}">${tr(...scene.note)}</p>
        ${scene.links.map(([name,url])=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}
        <button type="button">${back()}</button>
      </aside></div>`;
    const q=s=>pane.querySelector(s),canvas=q('canvas'),c=canvas.getContext('2d',{alpha:false});
    if(!c){clear();done();return;}
    const pause=q('#jfPause'),infoButton=q('#jfInfo'),note=q('aside'),tools=q('.jfTools');
    const heading=q('.jfLabel'),caption=q('.jfCaption'),time=q('time'),progress=q('i');
    let elapsed=0, start=null, raf=0, paused=false, finished=false, line=-1, second=-1;
    let draw;
    function finish(){
      if(finished)return;
      finished=true;cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange',scheduleFrame);
      reduced.removeEventListener?.('change',reduce);
      clear();done();
    }
    function paint(){
      const p=elapsed/total;
      c.save();
      try{
        draw(c,elapsed,p);
        if(id==='tigris'){
          riverTitle(c,elapsed);
          heading.style.opacity=String(Math.min(1,Math.max(0,6.2-elapsed)));
        }
        const fade=Math.max(0,1-elapsed/.46,1-(total-elapsed)/.42);
        if(fade>0){c.globalAlpha=fade;c.fillStyle='#09151d';c.fillRect(0,0,960,540);}
      }finally{c.restore();}
      progress.style.transform='scaleX('+p+')';
      const next=Number(p>=.5);
      if(next!==line){line=next;caption.textContent=tr(...scene.lines[line]);}
      if(second!==Math.floor(elapsed)){second=Math.floor(elapsed);time.textContent=clock(second)+' / '+clock(total);}
    }
    function frame(now){
      if(finished)return;
      if(start===null)start=now-elapsed*1000;
      // Shader compilation on a cold start must not swallow a shot.
      if(now-start-elapsed*1000>120)start=now-(elapsed+.12)*1000;
      const next=(now-start)/1000;
      if(next>=total){finish();return;}
      // 24 fps ceiling, independent of display refresh and game simulation.
      if(Math.floor(next*24)>Math.floor(elapsed*24)){
        elapsed=next;
        try{paint();}catch(error){console.warn('Film playback',error);finish();return;}
      }
      raf=requestAnimationFrame(frame);
    }
    function scheduleFrame(){
      cancelAnimationFrame(raf);start=null;
      pause.textContent=paused?tr('再生','Play','Συνέχισον','Ⲃⲱⲕ ⲉⲧϩⲏ'):tr('一時停止','Pause','Στῆθι','Ⲁϩⲉⲣⲁⲧⲕ̄');
      if(!finished&&!paused&&!document.hidden&&note.hidden)raf=requestAnimationFrame(frame);
    }
    function reduce(){if(reduced.matches){paused=true;scheduleFrame();}}
    function hideNote(){
      note.hidden=true;tools.inert=false;focus(infoButton);scheduleFrame();
    }
    leave=()=>note.hidden?finish():hideNote();
    infoButton.onclick=()=>{
      note.hidden=false;tools.inert=true;note.scrollTop=0;focus(note.querySelector('button'));scheduleFrame();
    };
    note.querySelector('button').onclick=hideNote;
    pause.onclick=()=>{paused=!paused;scheduleFrame();};
    q('#jfRestart').onclick=()=>{elapsed=0;paused=false;paint();scheduleFrame();};
    q('.jfEnd').onclick=finish;
    document.addEventListener('visibilitychange',scheduleFrame);
    reduced.addEventListener?.('change',reduce);
    focus(pause);
    try{draw=renderer(id);paint();scheduleFrame();}
    catch(error){console.warn('Film unavailable',error);finish();}
  }
  function intro(options={}){
    if(pane||visible())return;
    // Quick start, continuing a save, and resuming a prologue page stay instant.
    if(!options.journey||state.prologuePage||reduced.matches){open(options);return;}
    stopCurrentSpeech();stopAmbientBgm();
    play('tigris',()=>open(options));
  }
  function harbour(){
    if(!journey||reduced.matches){close();return;}
    clearTimeout(timer);hush();window.REALISTIC_VOICE?.stop();
    shown.add('alexandria');
    play('alexandria',close);
  }
  function install(){
    const more=document.querySelector('#openingCover .mihrMore');
    if(more){
      const button=document.createElement('button');
      button.type='button';button.className='mihrOption';button.id='jfGallery';
      button.setAttribute('aria-haspopup','dialog');button.dataset.noI18n='';button.dataset.noFurigana='';
      const refresh=()=>{button.textContent='▷  '+title();};
      refresh();window.addEventListener('adda-lang-change',refresh);
      button.onclick=()=>gallery();more.append(button);
    }
    // Keep the existing zone chain, including redirects and refused entries.
    // Map travel switches to the field only after enterZone returns.
    const travel=window.enterZone;
    if(typeof travel!=='function')return;
    window.enterZone=function(zone,x,y,announce){
      const previous=state.zoneId,city=announce?getCurrentZone()?.cityNodeId:null;
      const result=travel.apply(this,arguments);
      const arrived=state.zoneId;
      const id=arrived==='alexandria_polis'?'alexandria':arrived==='palmyra_q_bel'?'palmyra':arrived;
      // All three approach roads also carry Palmyra's cityNodeId.
      // Count the road into town, but never a return from its own quarters.
      const approach=id==='palmyra'&&(city!=='palmyra'||
        ['route_syria','road_via_nova','v15_syrian_crossroads'].includes(previous));
      // Only the two outer doorways reveal the pronaos. Returning from
      // the hall of appearances is not a new discovery.
      const entrance=previous==='dendera_temple'&&arrived==='dendera_hall';
      // Piraeus west pier via Portus or east pier to Ephesus.
      // A return from a house or inn is not a fresh voyage.
      const sailing=previous==='w_piraeus'&&(arrived==='w_rome'||arrived==='w_ephesus');
      // Only the inbound Alexandrian sailing passes Akte in this shot.
      const landfall=arrived==='w_piraeus'&&(previous==='alexandria_polis'||previous==='alexandria');
      if(announce&&previous!==arrived&&(landfall||sailing||entrance||approach||
         (city!==id&&['alexandria','memphis','redsea_ship'].includes(id)))){
        queueMicrotask(()=>{
          if(pane||shown.has(id)||reduced.matches||state.zoneId!==arrived||
             state.currentTab!=='field'||fieldPaused()||document.hidden)return;
          shown.add(id);
          play(id,()=>{if(!fieldPaused())updateAmbientBgm();});
        });
      }
      return result;
    };
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
  return {intro,harbour,active:()=>!!pane,exit:()=>pane?leave?.():close()};
})();
  return {open:films.intro, close:films.exit, SCENES, SRC, setPainting};
})();


