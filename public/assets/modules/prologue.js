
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
      "text": "262年ごろ、アッダーの船はファロスの灯を目指してアレクサンドリアに入る。旅の仲間を一人選んだら、「目的地へ」で最初の史料へ向かおう。まずナイルを上り、エジプトの町々で人と語って、八つの調査印を集めよう。",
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
  const ROUTE = [['クテシフォン', 33.09, 44.58, 'l', 22], ['カルハー', 35.47, 44.4, 'l', -10], ['ドゥラ', 34.75, 40.73, 'r', -12], ['パルミラ', 34.55, 38.27, 'l', -12], ['アエラ', 29.53, 35.0, 'r', 0], ['ミュオス・ホルモス', 26.15, 34.24, 'r', 0], ['エレファンティネ', 24.09, 32.89, 'r', 6], ['パノポリス', 26.57, 31.75, 'r', 14], ['リュコポリス', 27.18, 31.18, 'r', -6], ['ケリス', 25.52, 29.1, 'l', 0], ['ナルムティス', 29.19, 30.64, 'l', 8], ['メンフィス', 29.85, 31.25, 'r', 4], ['ペルシウム', 31.04, 32.54, 'r', 4], ['アレクサンドリア', 31.2, 29.9, 'l', -14]];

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
  function visible() { return !!root && !root.classList.contains('hidden'); }
  function updateControls() {
    control('plPrev').disabled = idx === 0;
    control('plPause').textContent = autoAdvance ? '自動送り ON' : '自動送り OFF';
    control('plPause').setAttribute('aria-pressed', String(autoAdvance));
    const voiced = !!state.voiceEnabled;
    control('plVoice').textContent = voiced ? '声 ON' : '声 OFF';
    control('plVoice').setAttribute('aria-pressed', String(voiced));
    const last = idx === SCENES.length - 1;
    control('plNext').textContent = last ? (journey ? '旅の友を選ぶ' : '戻る') : '次へ';
    control('plSkip').hidden = last;
    control('plSkip').textContent = journey ? '序章を飛ばす' : '閉じる';
  }
  function build() {
    if (root) return;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    root = document.getElementById('prologueRoot');
    root.innerHTML = `<div class="plPlate" id="plPlate"><img class="plPicture" id="plPicture" alt="" /><svg id="plSvg" viewBox="376 8 980 644" preserveAspectRatio="xMidYMid meet" role="img" aria-label="クテシフォンからアレクサンドリアまで、ゲームで訪ねる十三の町" hidden><g id="plStage"></g></svg></div>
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
    const showMap = scene.k === 'mission';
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
  function next() { if (idx === SCENES.length - 1) close(); else go(idx + 1); }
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
  return {open, close, SCENES, SRC, setPainting};
})();


