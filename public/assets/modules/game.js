

    // =========================================================================
    // 1. PORTRAITS, RELICS, DEX SPECIES & MOVES
    // =========================================================================
    const PORTRAITS = {"adda": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E", "sasanian": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E", "palmyra": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E", "philosopher": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E", "priest": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E", "alexandriaHero": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E"};

    const HD2D_MAPS = {}; // Retired painted maps are not distributed or decoded.
    const HD2D_SPRITES = {}; // Replaced by a coherent full-proportion character atlas.
    const CHARACTER_ATLAS = "./assets/illustrations/08447d2c5fcbf5316355ae5e848e51504eb77e207e6f6f2f572c18ed367a5224.webp";
/* Interpretive character artwork; these are not portraits preserved from antiquity. */
const CHARACTER_FRAMES = Object.freeze({
 adda:[.075,0,.17,.329], pattig:[.39,0,.20,.329], sasanian_scholar:[.752,0,.145,.329],
 palmyra_noble:[.085,.334,.165,.329], roman_centurion:[.38,.334,.22,.329], greek_philosopher:[.752,.334,.15,.329],
 egyptian_priest:[.09,.668,.16,.332], alchemist_zosimos:[.385,.668,.20,.332], oasis_healer:[.755,.668,.15,.332]
});
const characterPortraitCache = {};
function characterPortraitUrl(key) {
 if(characterPortraitCache[key])return characterPortraitCache[key];
 const sprite=loadedSpriteImgs[key]||loadedSpriteImgs.adda;
 if(!sprite?.image?.complete||!sprite.image.naturalWidth)return '';
 const im=sprite.image,r=sprite.crop,can=document.createElement('canvas');can.width=160;can.height=190;
 const ctx=can.getContext('2d');if(!ctx)return '';
 ctx.fillStyle='#273633';ctx.fillRect(0,0,160,190);
 const sw=r[2]*im.naturalWidth,sh=r[3]*im.naturalHeight,portraitW=sh*.36;
 const sx=r[0]*im.naturalWidth+sw*.5-portraitW*.5,sy=r[1]*im.naturalHeight;
 ctx.drawImage(im,sx,sy,portraitW,portraitW*190/160,0,0,160,190);
 return characterPortraitCache[key]=can.toDataURL('image/webp',.9);
}
function preloadCharacterAtlas(){
 const im=new Image();
 Object.entries(CHARACTER_FRAMES).forEach(([key,crop])=>loadedSpriteImgs[key]={image:im,crop});
 im.onload=()=>{
  const portraits={adda:'adda',sasanian:'sasanian_scholar',palmyra:'palmyra_noble',philosopher:'greek_philosopher',priest:'egyptian_priest',alexandriaHero:'greek_philosopher'};
  Object.entries(portraits).forEach(([key,sprite])=>{const url=characterPortraitUrl(sprite);if(url)PORTRAITS[key]=url;});
  NODES.forEach(node=>{const url=characterPortraitUrl(resolveSpeciesSpriteKey('',node.id,'trainer'));if(url)node.portrait=url;});
  document.querySelectorAll('img[data-portrait]').forEach(img=>{const src=PORTRAITS[img.getAttribute('data-portrait')];if(src)img.src=src;});
  if(state.battle){state.battle.enemyPortrait=(typeof studyLiveSource==='function'&&studyLiveSource(getOpponentProfile(state.battle)?.id))||characterPortraitUrl(resolveSpeciesSpriteKey(state.battle.wildSpeciesId,state.battle.nodeId,'trainer'));}
  if(state.currentTab==='battle'){renderBattleState();initBattleCanvas();}
  if(state.currentTab==='codex')renderCodexView();
  document.dispatchEvent(new Event('characters-ready'));
 };
 im.src=CHARACTER_ATLAS;
}

    const HD2D_BATTLES = {}; // Legacy illustrated arenas removed.

    const loadedMapImgs = {};
    const loadedSpriteImgs = {};

    function preloadHd2dAssets() {
      preloadCharacterAtlas();
      preloadStarterCompanions();
      preloadHistoricalBosses();

    }

    function resolveSpeciesSpriteKey(speciesId, nodeId, role) {
      const starter=starterBySpecies(speciesId);if(starter)return starter.sprite;
      if (role === "healer") return "oasis_healer";
      const profile=OPPONENT_PROFILES[speciesId?SPECIES_OPPONENTS[speciesId]:nodeId];
      if(profile)return profile.sprite;
      if (speciesId === "mar_adda") return "adda";
      if (speciesId === "mar_pattig") return "pattig";
      if (speciesId === "ardahang_codex" || speciesId === "palmyra_trader" || speciesId === "kellis_weaver") return "palmyra_noble";
      if (speciesId === "dura_soldier" || speciesId === "delta_customs" || speciesId === "blemmyes_scout") return "roman_centurion";
      if (speciesId === "panopolis_alchemist") return "alchemist_zosimos";
      if (speciesId === "hermetic_sage" || speciesId === "pappos_thomas") return "greek_philosopher";
      if (speciesId === "serapis_acolyte" || speciesId === "memphis_embalmer" || speciesId === "narmouthis_scribe") return "egyptian_priest";
      if (nodeId === "ctesiphon" || nodeId === "kirkuk") return "sasanian_scholar";
      if (nodeId === "palmyra" || nodeId === "kellis") return "palmyra_noble";
      if (nodeId === "dura" || nodeId === "pelusium" || nodeId === "myoshormos") return "roman_centurion";
      if (nodeId === "panopolis") return "alchemist_zosimos";
      if (nodeId === "lycopolis" || nodeId === "alexandria") return "greek_philosopher";
      if (nodeId === "elephantine" || nodeId === "narmouthis" || nodeId === "memphis") return "egyptian_priest";
      return "sasanian_scholar";
    }

    // 8 Collectible Historical Relics hidden in Reconstructed Landmarks!
    const RELICS_DB = [{"id":"crystal_seal","icon":"▤","name":"西方宣教の記録","city":"クテシフォン","bonus":"ゲーム効果　最大SP +15","desc":"宣教史が伝えるアッダーとパッティーグの活動を読む。記録にある人物関係から旅の背景を確かめる。","sourceKey":"adda"},{"id":"dura_pigment","icon":"▤","name":"ドゥラ壁画の記録","city":"ドゥラ・エウロポス","bonus":"ゲーム効果　図像わざ威力 +15%","desc":"シナゴーグの改築・装飾は244／245年の銘文で年代づけられる。","sourceKey":"synagogue"},{"id":"palmyra_tessera","icon":"▤","name":"テッセラの記録","city":"タドモル(パルミラ)","bonus":"ゲーム効果　光粒子獲得 +25%","desc":"祭祀後の宴会に使われた参加券。ここでは収蔵品の資料を手帳に記録する。","sourceKey":"tessera"},{"id":"pharos_mirror","icon":"▤","name":"ファロスの記録","city":"大アレクサンドリア","bonus":"ゲーム効果　全わざ威力 +10%","desc":"ストラボンなどの古典史料が、ファロス島の高い塔について記述する。","sourceKey":"pharos"},{"id":"memphis_stela","icon":"▤","name":"ロゼッタ碑文の記録","city":"メンフィス","bonus":"ゲーム効果　釈義わざ威力 +15%","desc":"前196年のメンフィス勅令。三文字体系・二言語の碑文資料を読む。","sourceKey":"rosetta"},{"id":"madi_codex_jar","icon":"▤","name":"ケファライアの記録","city":"ナルムティス","bonus":"ゲーム効果　不正解時ダメージ-25%","desc":"400年ごろのコプト語写本が、初期マニ教の教説と伝承を保存する。","sourceKey":"kephalaia"},{"id":"zosimos_alembic","icon":"▤","name":"ゾシモス著作の記録","city":"パノポリス","bonus":"ゲーム効果　戦闘勝利後HP+25回復","desc":"300年ごろの錬金術著作。著者の表象を読み、超自然現象の実証と混同しない。","sourceKey":"zosimos"},{"id":"nilometer_stone","icon":"▤","name":"水位計の記録","city":"エレファンティネ","bonus":"ゲーム効果　獲得経験値 1.35倍","desc":"エレファンティネの神殿とナイルの水位観測施設を調べる。","sourceKey":"elephantine"}];

    const TYPE_ADVANTAGES = {
      "霊知": ["サーサーン王権", "プラトン哲学", "ヘレニズム神学", "錬金・神秘思想"],
      "伝承": ["洗礼・律法", "ローマ軍政", "サーサーン王権", "シリア教会"],
      "図像": ["古代エジプト神殿", "シリア交易", "紅海交易", "ヌビア国境祭祀"],
      "釈義": ["プラトン哲学", "ヘレニズム神学", "コプト書記", "錬金・神秘思想"],
      "詩篇": ["オアシス共同体", "コプト書記", "洗礼・律法", "ヌビア国境祭祀"]
    };

    const MOVES_DB = {"gnosisDialectic":{"id":"gnosisDialectic","name":"論拠を示す","type":"霊知","power":46,"maxPp":15,"desc":"クイズ正解時に使用する学習用の技能。威力や相性はゲーム上の数値。"},"ardahangVision":{"id":"ardahangVision","name":"図像を読む","type":"図像","power":54,"maxPp":8,"desc":"クイズ正解時に使用する学習用の技能。威力や相性はゲーム上の数値。"},"syriacExegesis":{"id":"syriacExegesis","name":"語句を精読","type":"釈義","power":50,"maxPp":8,"desc":"クイズ正解時に使用する学習用の技能。威力や相性はゲーム上の数値。"},"thomasPsalm":{"id":"thomasPsalm","name":"本文を比較","type":"詩篇","power":42,"maxPp":10,"desc":"クイズ正解時に使用する学習用の技能。威力や相性はゲーム上の数値。"},"apostolicTrad":{"id":"apostolicTrad","name":"伝承を検討","type":"伝承","power":52,"maxPp":10,"desc":"クイズ正解時に使用する学習用の技能。威力や相性はゲーム上の数値。"}};

    const DEX_SPECIES = [{"dexNo":1,"id":"mar_adda","name":"アッダー","type":"霊知","baseHp":112,"portrait":"adda","origin":"ヴェー・アルダシール","desc":"宣教史に現れる司教。ゲーム内の容姿・台詞・能力値は創作表現。","moves":["gnosisDialectic","ardahangVision","syriacExegesis","thomasPsalm"],"sourceKey":"adda"},{"dexNo":2,"id":"mar_pattig","name":"教師パッティーグの資料","type":"伝承","baseHp":96,"portrait":"sasanian","origin":"ヴェー・アルダシール","desc":"西方宣教の初期に参加し、帰還したと伝わる教師。同行枠は資料カードを表す。","moves":["apostolicTrad","gnosisDialectic","syriacExegesis","thomasPsalm"],"sourceKey":"adda"},{"dexNo":3,"id":"ardahang_codex","name":"壁画資料","type":"図像","baseHp":94,"portrait":"palmyra","origin":"ドゥラ・エウロポス","desc":"シナゴーグの改築・装飾は244／245年の銘文で年代づけられる。","moves":["ardahangVision","gnosisDialectic","thomasPsalm","apostolicTrad"],"sourceKey":"synagogue"},{"dexNo":4,"id":"kirkuk_ascetic","name":"年代記資料","type":"伝承","baseHp":92,"portrait":"sasanian","origin":"カルハー(キルクーク)","enemyType":"シリア教会","desc":"マニ教の伝播には複数の復元説がある。経由地、時期、人物名の同定を史料ごとに検討する。","moves":["apostolicTrad","syriacExegesis","gnosisDialectic","thomasPsalm"],"sourceKey":"mission"},{"dexNo":5,"id":"elchasaite","name":"宣教史資料","type":"伝承","baseHp":90,"portrait":"adda","origin":"ユーフラテス街道","enemyType":"洗礼・律法","desc":"宣教史が伝えるアッダーとパッティーグの活動を読む。記録にある人物関係から旅の背景を確かめる。","moves":["apostolicTrad","thomasPsalm","gnosisDialectic","syriacExegesis"],"sourceKey":"adda"},{"dexNo":6,"id":"dura_soldier","name":"ドゥラ発掘資料","type":"図像","baseHp":95,"portrait":"sasanian","origin":"ドゥラ・エウロポス","enemyType":"ローマ軍政","desc":"256年ごろの陥落と放棄以前の都市資料。宗教施設の遺構と壁画が残る。","moves":["ardahangVision","apostolicTrad","gnosisDialectic","thomasPsalm"],"sourceKey":"dura"},{"dexNo":7,"id":"palmyra_trader","name":"パルミラ遺物資料","type":"図像","baseHp":98,"portrait":"palmyra","origin":"タドモル(パルミラ)","enemyType":"シリア交易","desc":"祭祀後の宴会に使われた参加券。ここでは収蔵品の資料を手帳に記録する。","moves":["ardahangVision","apostolicTrad","thomasPsalm","gnosisDialectic"],"sourceKey":"tessera"},{"dexNo":8,"id":"delta_customs","name":"ペルシウム遺跡資料","type":"伝承","baseHp":94,"portrait":"sasanian","origin":"ペルシウム湿地","enemyType":"ローマ軍政","desc":"劇場は2〜3世紀に位置づけられる。現在の大城塞は6世紀の遺構。","moves":["syriacExegesis","apostolicTrad","gnosisDialectic","ardahangVision"],"sourceKey":"pelusium"},{"dexNo":9,"id":"hermetic_sage","name":"灯台の古典史料","type":"霊知","baseHp":100,"portrait":"philosopher","origin":"大アレクサンドリア","enemyType":"ヘレニズム神学","desc":"ストラボンなどの古典史料が、ファロス島の高い塔について記述する。","moves":["gnosisDialectic","syriacExegesis","ardahangVision","thomasPsalm"],"sourceKey":"pharos"},{"dexNo":10,"id":"serapis_acolyte","name":"水中発掘資料","type":"図像","baseHp":102,"portrait":"priest","origin":"大アレクサンドリア","enemyType":"古代エジプト神殿","desc":"現代の水中発掘・記録が、灯台周辺の建築資料を検討する基礎となる。","moves":["ardahangVision","thomasPsalm","gnosisDialectic","syriacExegesis"],"sourceKey":"pharosarch"},{"dexNo":11,"id":"memphis_embalmer","name":"メンフィス遺跡資料","type":"伝承","baseHp":98,"portrait":"priest","origin":"メンフィス","enemyType":"古代エジプト神殿","desc":"メンフィスと墓域サッカラの資料。ジェセルの階段ピラミッドは古王国の遺構。","moves":["apostolicTrad","ardahangVision","syriacExegesis","thomasPsalm"],"sourceKey":"memphis"},{"dexNo":12,"id":"narmouthis_scribe","name":"神殿資料","type":"釈義","baseHp":104,"portrait":"priest","origin":"ナルムティス","enemyType":"コプト書記","desc":"レネヌテトとソベクの神殿。中王国の建物にプトレマイオス・ローマ期の増築がある。","moves":["syriacExegesis","gnosisDialectic","thomasPsalm","ardahangVision"],"sourceKey":"madi"},{"dexNo":13,"id":"blemmyes_scout","name":"紅海交易資料","type":"詩篇","baseHp":100,"portrait":"sasanian","origin":"ミュオス・ホルモス〜エレファンティネ","enemyType":"紅海交易","desc":"港の活動は2世紀後半から縮小。3世紀の居住証拠は限られる。","moves":["thomasPsalm","ardahangVision","apostolicTrad","gnosisDialectic"],"sourceKey":"myos"},{"dexNo":14,"id":"pappos_thomas","name":"反マニ教論の資料","type":"釈義","baseHp":110,"portrait":"philosopher","origin":"リュコポリス","enemyType":"プラトン哲学","desc":"ギリシア語の反マニ教論を通して、エジプトの初期宣教を検討する。","moves":["syriacExegesis","thomasPsalm","gnosisDialectic","ardahangVision"],"sourceKey":"alexander"},{"dexNo":15,"id":"panopolis_alchemist","name":"ゾシモスの著作資料","type":"霊知","baseHp":106,"portrait":"philosopher","origin":"パノポリス(アフミーム)","enemyType":"錬金・神秘思想","desc":"300年ごろの錬金術著作。著者の表象を読み、超自然現象の実証と混同しない。","moves":["gnosisDialectic","syriacExegesis","ardahangVision","thomasPsalm"],"sourceKey":"zosimos"},{"dexNo":16,"id":"kellis_weaver","name":"ケリス文書資料","type":"詩篇","baseHp":108,"portrait":"palmyra","origin":"ケリス(ダフラ・オアシス)","enemyType":"オアシス共同体","desc":"4世紀のケリスを扱う比較資料。3世紀の旅程とは年代を区別して読む。","moves":["thomasPsalm","syriacExegesis","gnosisDialectic","ardahangVision"],"sourceKey":"kellis"}];

    // =========================================================================
    // 2. ALL 13 HISTORICAL CITIES & VERIFIED 4-CHOICE QUIZ BATTLES (41 QUESTIONS)
    // =========================================================================
    const SOURCES = {"adda":{"label":"Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)","url":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/","kind":"研究・解説"},"mission":{"label":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","url":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","kind":"研究・解説"},"ctes":{"label":"Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)","url":"https://www.iranicaonline.org/articles/ctesiphon/","kind":"研究・解説"},"taq":{"label":"Edward J. Keall, “Ayvān-e Kesrā”, Encyclopaedia Iranica (1987)","url":"https://www.iranicaonline.org/articles/ayvan-e-kesra-palace-of-kosrow-at-ctesiphon/","kind":"研究・解説"},"dura":{"label":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity","url":"https://duraeuropos.artgallery.yale.edu/","kind":"発掘資料の公開"},"synagogue":{"label":"Yale University Art Gallery, Synagogue","url":"https://duraeuropos.artgallery.yale.edu/Synagogue","kind":"発掘資料の公開"},"church":{"label":"Yale University Art Gallery, Christian Building","url":"https://duraeuropos.artgallery.yale.edu/christian-building","kind":"発掘資料の公開"},"tessera":{"label":"The Metropolitan Museum of Art, Tessera, ca. 1st–2nd century AD","url":"https://www.metmuseum.org/art/collection/search/324430","kind":"収蔵品解説"},"relief":{"label":"The Metropolitan Museum of Art, Funerary relief, ca. 2nd–3rd century CE","url":"https://www.metmuseum.org/art/collection/search/322375","kind":"収蔵品解説"},"myos":{"label":"Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)","url":"https://doi.org/10.1177/03075133241273454","kind":"査読論文"},"elephantine":{"label":"エジプト観光考古省, Elephantine","url":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/","kind":"遺跡公式解説"},"zosimos":{"label":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","url":"https://doi.org/10.1017/CBO9781107050846.008","kind":"史料翻訳・解説"},"alexander":{"label":"Geo Widengren, “Alexander of Lycopolis”, Encyclopaedia Iranica (1985)","url":"https://www.iranicaonline.org/articles/alexander-of-lycopolis/","kind":"研究・解説"},"coptic":{"label":"UCL, Digital Egypt for Universities, Coptic","url":"https://www.ucl.ac.uk/museums-static/digitalegypt/writing/coptic.html","kind":"大学の教材"},"kellis":{"label":"Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)","url":"https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11","kind":"学術書"},"houses":{"label":"Monash University, Ancient Kellis, Houses 1, 2 and 3","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3","kind":"発掘調査解説"},"tutu":{"label":"Monash University, Ancient Kellis, Main Temple","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple","kind":"発掘調査解説"},"madi":{"label":"University of Pisa, Medinet Madi","url":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/","kind":"発掘調査解説"},"kephalaia":{"label":"Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)","url":"https://www.iranicaonline.org/articles/kephalaia/","kind":"研究・解説"},"rosetta":{"label":"British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)","url":"https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf","kind":"収蔵品・碑文解説"},"memphis":{"label":"UNESCO World Heritage Centre, Memphis and its Necropolis","url":"https://whc.unesco.org/en/list/86/","kind":"遺跡解説"},"pelusium":{"label":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","url":"https://4care-skos.mf.no/4care-sites/46/","kind":"研究データベース"},"pharos":{"label":"Centre d’Études Alexandrines, Ancient Sources","url":"https://pharos.cealex.org/documentary-resources/texts/ancient-sources/","kind":"古典史料の解説"},"harbours":{"label":"Centre d’Études Alexandrines, Les Phares antiques","url":"https://pharos.cealex.org/les-phares-antiques/","kind":"遺跡研究"},"pharosarch":{"label":"Centre d’Études Alexandrines, Les fouilles archéologiques","url":"https://pharos.cealex.org/les-fouilles-archeologiques/","kind":"発掘調査解説"}};
    const HISTORICAL_PLACES = {"ctesiphon":{"name":"クテシフォン","period":"3世紀・サーサーン朝","subtitle":"ティグリス河畔の王都","fact":"クテシフォンはサーサーン朝の王都。宣教史はヴェー・アルダシールからのアッダーらの派遣を伝える。","limit":"街区の配置と案内役はゲーム用の構成。マニの聖堂や本人の水晶印章の発見を史実として設定していない。","sources":["ctes","adda","taq"]},"kirkuk":{"name":"カルハー／キルクーク","period":"261／262年の記事","subtitle":"年代記の名をたどる","fact":"キリスト教側の年代記にAddaiの活動記事がある。アッダーとの同一視と宣教年表には検討が伴う。","limit":"訪問順序は確定していない。画面内の文書室は史料案内のための配置。","sources":["mission"]},"dura":{"name":"ドゥラ・エウロポス","period":"244／245〜256年ごろ","subtitle":"壁画が残した都市","fact":"シナゴーグ、キリスト教施設、ミトラ神殿が出土。256年ごろの陥落前の資料を参照する。","limit":"アッダーの訪問は確認できない。建物は資料に即した種類を示す概略模型。","sources":["dura","synagogue","church"]},"palmyra":{"name":"タドモル／パルミラ","period":"1〜3世紀の資料","subtitle":"肖像と宴会のトークン","fact":"葬送浮彫や祭祀宴会のテッセラが、都市社会と宗教生活を伝える。","limit":"ナフシャーの記事はマニ教の宣教伝承。人物比定や年代に議論がある。","sources":["tessera","relief","adda"]},"myoshormos":{"name":"ミュオス・ホルモス","period":"3世紀前半までの資料","subtitle":"紅海交易の変化","fact":"ローマ期の紅海港。2世紀後半から活動が縮小し、3世紀半ばまでに放棄されたと研究される。","limit":"3世紀後半に繁栄する港として描かない。アッダーの上陸港は未確定。","sources":["myos","mission"]},"elephantine":{"name":"エレファンティネ","period":"ローマ期を含む遺跡","subtitle":"ナイルの水位を知る","fact":"ナイルの島にクヌム・サテトの神殿遺構と水位観測施設が残る。","limit":"対岸シエネやフィラエは別地点。画面は島の調査地点をまとめた概略模型。","sources":["elephantine"]},"panopolis":{"name":"パノポリス","period":"300年ごろの著作","subtitle":"ゾシモスの技術と思想","fact":"ゾシモスの著作は、物質の操作と宗教・哲学的な浄化の表象を伝える。","limit":"実在の著者本人との対戦や工房の所在地を確定する設定を置いていない。","sources":["zosimos"]},"lycopolis":{"name":"リュコポリス","period":"300年ごろの史料","subtitle":"反駁書に残る宣教師","fact":"アレクサンドロスのギリシア語反マニ教論は、初期のエジプト宣教を考える史料である。","limit":"学堂や翻訳室の所在地は未確認。人物の肖像と資料室はゲーム上の表現。","sources":["alexander","mission","coptic"]},"kellis":{"name":"ケリス","period":"4世紀の比較資料","subtitle":"手紙に残る暮らし","fact":"ダフラ・オアシスの出土文書は、特に4世紀のマニ教徒の家族・経済・宗教生活を伝える。","limit":"この場面は後代資料の閲覧。アッダーの3世紀の訪問を再現したものではない。","sources":["kellis","houses","tutu"]},"narmouthis":{"name":"ナルムティス","period":"神殿遺構／400年ごろの写本","subtitle":"神殿と写本の時間差","fact":"中王国以来の神殿には後代の増築がある。出土地名を共有するマニ教写本は、別の時代の資料。","limit":"七写本を収めた隠し壺の具体的な発見場面は設定しない。","sources":["madi","kephalaia"]},"memphis":{"name":"メンフィス／サッカラ","period":"古王国・前196年の比較資料","subtitle":"碑文が語る王と神官","fact":"サッカラはメンフィスの墓域。前196年のメンフィス勅令はロゼッタ・ストーンに伝わる。","limit":"メンフィス市街とサッカラを縮約して配置。アッダーによる遺物取得は仮定しない。","sources":["memphis","rosetta"]},"pelusium":{"name":"ペルシウム","period":"2〜3世紀を中心に参照","subtitle":"東デルタの港と劇場","fact":"北西シナイの港湾都市。劇場は2〜3世紀とされ、目立つ城塞は6世紀の遺構。","limit":"6世紀城塞を3世紀の景観に移していない。街区は位置関係を縮約した概略模型。","sources":["pelusium"]},"alexandria":{"name":"アレクサンドリア","period":"ヘレニズム・ローマ期","subtitle":"西方宣教史の到達地","fact":"ファロス島と堤道、海港は都市の特徴。宣教史はアッダーのアレクサンドリア到達を伝える。","limit":"建築の色・高さ・配置には推定がある。灯台の鏡片の発掘や宗教間の大評議会は設定しない。","sources":["pharos","harbours","pharosarch","adda"]}};
    const NODES = [{"id":"ctesiphon","order":1,"badgeName":"クテシフォン 調査印","badgeIcon":"✧","name":"クテシフォン","ancientName":"Weh-Ardaxšihr / Seleucia-Ctesiphon","region":"3世紀・サーサーン朝","lat":33.0937,"lng":44.5807,"routeGroup":"origin","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"サーサーン王権","gymLv":6,"voicePersona":"Charon","opponentName":"クテシフォンの史料案内役","opponentRole":"学習用の案内役","quizTopic":"ティグリス河畔の王都","sourceTitle":"Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)","sourceUrl":"https://www.iranicaonline.org/articles/ctesiphon/","historyDesc":"クテシフォンはサーサーン朝の王都。宣教史はヴェー・アルダシールからのアッダーらの派遣を伝える。","questions":[{"q":"クテシフォンのそばを流れる川は？","choices":["ティグリス川","ナイル川"],"answer":0,"explanation":"クテシフォンはティグリス河畔の都市。セレウキアなどと複合都市圏を形成した。","sourceUrl":"https://www.iranicaonline.org/articles/ctesiphon/","sourceLabel":"Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)","sourceKey":"ctes","category":"入門 · 都市の地理","speech":"根拠を確かめて、答えを選ぼう。","hint":"エジプトではなく、メソポタミアの川です。","id":"ctesiphon-q1","level":1,"nodeId":"ctesiphon"},{"q":"アッダーが広めた教えは？","choices":["マニの教え","ゾシモスの錬金術"],"answer":0,"explanation":"アッダーはマニの弟子。中期イラン語の宣教史に司教として現れる。","sourceUrl":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/","sourceLabel":"Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)","sourceKey":"adda","category":"入門 · 史料を読む","speech":"根拠を確かめて、答えを選ぼう。","hint":"「マニ教」という名前を手がかりにしよう。","id":"ctesiphon-q2","level":1,"nodeId":"ctesiphon"},{"q":"宣教史がアッダーらの到達を伝える都市は？","choices":["アレクサンドリア","ローマ"],"answer":0,"explanation":"宣教史はアッダーらのアレクサンドリア到達を伝える。経由地や日程の全容は不明。","sourceUrl":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/","sourceLabel":"Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)","sourceKey":"adda","category":"入門 · 史料を読む","speech":"根拠を確かめて、答えを選ぼう。","hint":"地中海に面したエジプトの都市です。","id":"ctesiphon-q3","level":1,"nodeId":"ctesiphon"}],"difficulty":1,"stageLabel":"入門"},{"id":"kirkuk","order":2,"badgeName":"カルハー／キルクーク 調査印","badgeIcon":"✧","name":"カルハー／キルクーク","ancientName":"Karḵā ḏ-Bēṯ Slōḵ / Kirkuk","region":"261／262年の記事","lat":35.4669,"lng":44.3997,"routeGroup":"origin","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"シリア教会","gymLv":7,"voicePersona":"Orus","opponentName":"カルハー／キルクークの史料案内役","opponentRole":"学習用の案内役","quizTopic":"年代記の名をたどる","sourceTitle":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","historyDesc":"キリスト教側の年代記にAddaiの活動記事がある。アッダーとの同一視と宣教年表には検討が伴う。","questions":[{"q":"カルハーに対応する現在の都市は？","choices":["キルクーク","アレクサンドリア"],"answer":0,"explanation":"カルハー・ド・ベート・スローフは現在のキルクークに対応する。","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","sourceLabel":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceKey":"mission","category":"入門 · 地名を読む","speech":"根拠を確かめて、答えを選ぼう。","hint":"今いる地点の名前を見返してみよう。","id":"kirkuk-q1","level":1,"nodeId":"kirkuk"},{"q":"年代記を読むとき、出来事の「いつ」を確かめる手がかりは？","choices":["記事に示された年","ゲーム内の歩数"],"answer":0,"explanation":"カルハーのAddaiの記事は、Sundermann（2009）では261／262年に置かれる。人物の同定には検討が伴う。","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","sourceLabel":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceKey":"mission","category":"入門 · 年代と比定","speech":"根拠を確かめて、答えを選ぼう。","hint":"史料の記載とゲーム上の数値を区別します。","id":"kirkuk-q2","level":1,"nodeId":"kirkuk"},{"q":"似た名前の人物が別の史料に登場したら？","choices":["年代や活動内容も確かめる","必ず同じ人物だと決める"],"answer":0,"explanation":"カルハーのAddaiと宣教史のAddāの同定には検討の余地がある。","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","sourceLabel":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceKey":"mission","category":"入門 · 史料批判","speech":"根拠を確かめて、答えを選ぼう。","hint":"名前の一致だけで結論を出せるでしょうか。","id":"kirkuk-q3","level":1,"nodeId":"kirkuk"}],"difficulty":1,"stageLabel":"入門"},{"id":"dura","order":3,"badgeName":"ドゥラ・エウロポス 調査印","badgeIcon":"✧","name":"ドゥラ・エウロポス","ancientName":"Dura-Europos","region":"244／245〜256年ごろ","lat":34.7474,"lng":40.7272,"routeGroup":"origin","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"ローマ軍政","gymLv":9,"voicePersona":"Fenrir","opponentName":"ドゥラ・エウロポスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"壁画が残した都市","sourceTitle":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity","sourceUrl":"https://duraeuropos.artgallery.yale.edu/","historyDesc":"シナゴーグ、キリスト教施設、ミトラ神殿が出土。256年ごろの陥落前の資料を参照する。","questions":[{"q":"ドゥラのシナゴーグの年代を考える手がかりは？","choices":["アラム語の銘文","ゲームの印章","灯台の高さ"],"answer":0,"explanation":"アラム語銘文が改築・装飾の年代を支える。","sourceUrl":"https://duraeuropos.artgallery.yale.edu/Synagogue","sourceLabel":"Yale University Art Gallery, Synagogue","sourceKey":"synagogue","category":"基礎 · 銘文の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"建物に残された文字の資料を選ぼう。","id":"dura-q1","level":2,"nodeId":"dura"},{"q":"ドゥラのキリスト教施設は、何を改造した建物？","choices":["住居","劇場","灯台"],"answer":0,"explanation":"ドゥラでは住居を改造したキリスト教施設と、その洗礼室が発掘された。","sourceUrl":"https://duraeuropos.artgallery.yale.edu/christian-building","sourceLabel":"Yale University Art Gallery, Christian Building","sourceKey":"church","category":"基礎 · 建築と信仰","speech":"根拠を確かめて、答えを選ぼう。","hint":"人々が暮らす建物が集会に使われました。","id":"dura-q2","level":2,"nodeId":"dura"},{"q":"256年ごろのドゥラに起きたことは？","choices":["陥落と放棄","王都への移転","紅海港としての開港"],"answer":0,"explanation":"サーサーン朝による陥落と放棄が、建築・壁画の保存状況にも関わる。","sourceUrl":"https://duraeuropos.artgallery.yale.edu/","sourceLabel":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity","sourceKey":"dura","category":"基礎 · 歴史の転換","speech":"根拠を確かめて、答えを選ぼう。","hint":"現在残る遺構は、都市が使われなくなる前の生活を伝えます。","id":"dura-q3","level":2,"nodeId":"dura"}],"difficulty":2,"stageLabel":"基礎"},{"id":"palmyra","order":4,"badgeName":"タドモル／パルミラ 調査印","badgeIcon":"✧","name":"タドモル／パルミラ","ancientName":"Tadmor / Palmyra (Tedmurtā)","region":"1〜3世紀の資料","lat":34.5624,"lng":38.2672,"routeGroup":"origin","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"シリア交易","gymLv":11,"voicePersona":"Kore","opponentName":"タドモル／パルミラの史料案内役","opponentRole":"学習用の案内役","quizTopic":"肖像と宴会のトークン","sourceTitle":"The Metropolitan Museum of Art, Tessera, ca. 1st–2nd century AD","sourceUrl":"https://www.metmuseum.org/art/collection/search/324430","historyDesc":"葬送浮彫や祭祀宴会のテッセラが、都市社会と宗教生活を伝える。","questions":[{"q":"パルミラのテッセラは、どのような参加券？","choices":["祭祀に伴う宴会","遠洋航海の乗船","ローマ軍の入隊"],"answer":0,"explanation":"多くは型で文様を押した粘土製トークン。祭祀後の宴会への参加と結びつく。","sourceUrl":"https://www.metmuseum.org/art/collection/search/324430","sourceLabel":"The Metropolitan Museum of Art, Tessera, ca. 1st–2nd century AD","sourceKey":"tessera","category":"基礎 · 遺物の用途","speech":"根拠を確かめて、答えを選ぼう。","hint":"食事をともにする場面を考えてみよう。","id":"palmyra-q1","level":2,"nodeId":"palmyra"},{"q":"パルミラの葬送浮彫の銘文に見られる言語は？","choices":["パルミラ・アラム語","コプト語","デモティック・エジプト語"],"answer":0,"explanation":"故人と家族の名、父系の系譜がパルミラ・アラム語で刻まれている。","sourceUrl":"https://www.metmuseum.org/art/collection/search/322375","sourceLabel":"The Metropolitan Museum of Art, Funerary relief, ca. 2nd–3rd century CE","sourceKey":"relief","category":"基礎 · 銘文と言語","speech":"根拠を確かめて、答えを選ぼう。","hint":"都市の名前が言語名にも含まれています。","id":"palmyra-q2","level":2,"nodeId":"palmyra"},{"q":"宗教共同体が伝えた改宗の物語は、どう読む？","choices":["伝承の性格と人物比定を確かめる","宮廷全員の改宗を証明するとみなす","出来事の毎日の記録として使う"],"answer":0,"explanation":"ナフシャーの身分・周辺人物の同定は、宣教伝承を批判的に読む論点である。","sourceUrl":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/","sourceLabel":"Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)","sourceKey":"adda","category":"基礎 · 伝承の読み方","speech":"根拠を確かめて、答えを選ぼう。","hint":"伝承が語る範囲を越えて結論を広げないようにします。","id":"palmyra-q3","level":2,"nodeId":"palmyra"}],"difficulty":2,"stageLabel":"基礎"},{"id":"myoshormos","order":5,"badgeName":"ミュオス・ホルモス 調査印","badgeIcon":"✧","name":"ミュオス・ホルモス","ancientName":"Myos Hormos / Quseir al-Qadim","region":"3世紀前半までの資料","lat":26.153333,"lng":34.244444,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"紅海交易","gymLv":13,"voicePersona":"Fenrir","opponentName":"ミュオス・ホルモスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"紅海交易の変化","sourceTitle":"Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)","sourceUrl":"https://doi.org/10.1177/03075133241273454","historyDesc":"ローマ期の紅海港。2世紀後半から活動が縮小し、3世紀半ばまでに放棄されたと研究される。","questions":[{"q":"ミュオス・ホルモスが面していた海は？","choices":["紅海","地中海","黒海"],"answer":0,"explanation":"クサイル・アル＝カディームに比定される、ローマ期の紅海交易港である。","sourceUrl":"https://doi.org/10.1177/03075133241273454","sourceLabel":"Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)","sourceKey":"myos","category":"基礎 · 港の地理","speech":"根拠を確かめて、答えを選ぼう。","hint":"エジプト東部の海岸にある港です。","id":"myoshormos-q1","level":2,"nodeId":"myoshormos"},{"q":"港の遺構から論じられる3世紀の変化は？","choices":["活動の縮小と世紀半ばまでの放棄","世紀後半の大拡張","同じ規模での途切れない繁栄"],"answer":0,"explanation":"考古資料では2世紀後半以降の縮小が見られ、最後の住居も3世紀半ばまでに放棄された。","sourceUrl":"https://doi.org/10.1177/03075133241273454","sourceLabel":"Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)","sourceKey":"myos","category":"基礎 · 考古資料の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"最後の住居がいつまで使われたかに注目します。","id":"myoshormos-q2","level":2,"nodeId":"myoshormos"},{"q":"「紅海経由説」は何を示している？","choices":["伝播経路に関する研究上の仮説","アッダーの上陸日を記した航海日誌","全ての経由港が確定した旅程"],"answer":0,"explanation":"紅海経由説は研究上の仮説。特定港への上陸を既成事実にはできない。","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","sourceLabel":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceKey":"mission","category":"基礎 · 伝播の仮説","speech":"根拠を確かめて、答えを選ぼう。","hint":"「説」と、直接記録された日付は区別します。","id":"myoshormos-q3","level":2,"nodeId":"myoshormos"}],"difficulty":2,"stageLabel":"基礎"},{"id":"elephantine","order":6,"badgeName":"エレファンティネ 調査印","badgeIcon":"✧","name":"エレファンティネ","ancientName":"Elephantine (Abu / Ⲓⲏⲃ) & Syene / Philae","region":"ローマ期を含む遺跡","lat":24.09,"lng":32.89,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"ヌビア国境祭祀","gymLv":15,"voicePersona":"Charon","opponentName":"エレファンティネの史料案内役","opponentRole":"学習用の案内役","quizTopic":"ナイルの水位を知る","sourceTitle":"エジプト観光考古省, Elephantine","sourceUrl":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/","historyDesc":"ナイルの島にクヌム・サテトの神殿遺構と水位観測施設が残る。","questions":[{"q":"エレファンティネの遺構を地図で示すとき、適切なのは？","choices":["ナイル川の島として示す","紅海の港として示す","ティグリス河畔として示す","島と対岸を一つの遺跡とする"],"answer":0,"explanation":"エレファンティネは現在のアスワン付近にあるナイル川の島。","sourceUrl":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/","sourceLabel":"エジプト観光考古省, Elephantine","sourceKey":"elephantine","category":"応用 · 島の地理","speech":"根拠を確かめて、答えを選ぼう。","hint":"島・対岸・周辺の別の島を区別しよう。","id":"elephantine-q1","level":3,"nodeId":"elephantine"},{"q":"島の神殿資料に合う神々の組み合わせは？","choices":["クヌムとサテト","レネヌテトとソベク","ミトラとアポロン","セラピスとアッティス"],"answer":0,"explanation":"クヌム神殿とサテト神殿の遺構がある。","sourceUrl":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/","sourceLabel":"エジプト観光考古省, Elephantine","sourceKey":"elephantine","category":"応用 · 神殿の資料","speech":"根拠を確かめて、答えを選ぼう。","hint":"各都市に固有の神殿資料を比較します。","id":"elephantine-q2","level":3,"nodeId":"elephantine"},{"q":"ナイロメーターから直接観測するものは？","choices":["ナイルの水位","船の積荷の重量","河川全体の流量","農地の所有面積"],"answer":0,"explanation":"ナイルの水位を観測するための施設。","sourceUrl":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/","sourceLabel":"エジプト観光考古省, Elephantine","sourceKey":"elephantine","category":"応用 · 施設の機能","speech":"根拠を確かめて、答えを選ぼう。","hint":"観測できる量と、そこから推定する量を分けよう。","id":"elephantine-q3","level":3,"nodeId":"elephantine"}],"difficulty":3,"stageLabel":"応用"},{"id":"panopolis","order":7,"badgeName":"パノポリス 調査印","badgeIcon":"✧","name":"パノポリス","ancientName":"Panopolis / Akhmim / ⳉⲙⲓⲙ (Khemmis)","region":"300年ごろの著作","lat":26.567,"lng":31.75,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"錬金・神秘思想","gymLv":17,"voicePersona":"Puck","opponentName":"パノポリスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"ゾシモスの技術と思想","sourceTitle":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","sourceUrl":"https://doi.org/10.1017/CBO9781107050846.008","historyDesc":"ゾシモスの著作は、物質の操作と宗教・哲学的な浄化の表象を伝える。","questions":[{"q":"300年ごろのゾシモスの著作を、3世紀半ばの場面に使うには？","choices":["時期の差を示して比較資料とする","同時代の日記としてそのまま引用する","アッダーの自筆記録とする","二人の面会の証明とする"],"answer":0,"explanation":"ゾシモスは3世紀末から4世紀初めに置かれる錬金術著者。","sourceUrl":"https://doi.org/10.1017/CBO9781107050846.008","sourceLabel":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","sourceKey":"zosimos","category":"応用 · 著者の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"「300年ごろ」と「3世紀半ば」の差を考えよう。","id":"panopolis-q1","level":3,"nodeId":"panopolis"},{"q":"ゾシモスの著作を読む際に捉えるべき二つの側面は？","choices":["物質の操作と霊的な浄化の表象","官僚制度と納税台帳","船舶測量と港湾税率","軍事行動と講和条約"],"answer":0,"explanation":"錬金術の実践と宗教・哲学的な浄化の表象が結びついている。","sourceUrl":"https://doi.org/10.1017/CBO9781107050846.008","sourceLabel":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","sourceKey":"zosimos","category":"応用 · 技術と思想","speech":"根拠を確かめて、答えを選ぼう。","hint":"錬金術の実践が、どのような思想と結びつくかに注目します。","id":"panopolis-q2","level":3,"nodeId":"panopolis"},{"q":"著作中の幻視や変身の表現から、最も慎重に言えることは？","choices":["著者の宗教・錬金術的な表象を検討できる","描かれた変身が実際に起きたと証明できる","工房の所在地を確定できる","アッダーとの面会日を確定できる"],"answer":0,"explanation":"幻視の表現は、ゾシモスの思想と文学的な記述として検討する。","sourceUrl":"https://doi.org/10.1017/CBO9781107050846.008","sourceLabel":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","sourceKey":"zosimos","category":"応用 · 表現の解釈","speech":"根拠を確かめて、答えを選ぼう。","hint":"文学的表現の証拠としての範囲を考えよう。","id":"panopolis-q3","level":3,"nodeId":"panopolis"}],"difficulty":3,"stageLabel":"応用"},{"id":"lycopolis","order":8,"badgeName":"リュコポリス 調査印","badgeIcon":"✧","name":"リュコポリス","ancientName":"Lycopolis / Asyut / ⲥⲓⲟⲟⲩⲧ","region":"300年ごろの史料","lat":27.18,"lng":31.18,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"プラトン哲学","gymLv":19,"voicePersona":"Charon","opponentName":"リュコポリスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"反駁書に残る宣教師","sourceTitle":"Geo Widengren, “Alexander of Lycopolis”, Encyclopaedia Iranica (1985)","sourceUrl":"https://www.iranicaonline.org/articles/alexander-of-lycopolis/","historyDesc":"アレクサンドロスのギリシア語反マニ教論は、初期のエジプト宣教を考える史料である。","questions":[{"q":"アレクサンドロスの反マニ教論は、どの言語の史料？","choices":["ギリシア語","シリア語","ラテン語","コプト語"],"answer":0,"explanation":"300年ごろのエジプトの哲学者とされ、ギリシア語の反駁書で知られる。","sourceUrl":"https://www.iranicaonline.org/articles/alexander-of-lycopolis/","sourceLabel":"Geo Widengren, “Alexander of Lycopolis”, Encyclopaedia Iranica (1985)","sourceKey":"alexander","category":"応用 · 史料の言語","speech":"根拠を確かめて、答えを選ぼう。","hint":"300年ごろのエジプトでは、ギリシア語の哲学的な著述も行われました。","id":"lycopolis-q1","level":3,"nodeId":"lycopolis"},{"q":"パポスをアッダーと同一視する際の扱いとして適切なのは？","choices":["研究上の同定説として検討する","名前が異なるので検討を打ち切る","同一人物と証明済みとして扱う","反駁書をアッダーの自筆とする"],"answer":0,"explanation":"反駁書はパポス、次いでトマスを挙げる。パポスとアッダーの同一視には議論がある。","sourceUrl":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","sourceLabel":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","sourceKey":"mission","category":"応用 · 史料を読む","speech":"根拠を確かめて、答えを選ぼう。","hint":"宣教師の名が記されることと、別史料の人物との同一性は別の論点です。","id":"lycopolis-q2","level":3,"nodeId":"lycopolis"},{"q":"コプト文字とエジプト語の関係として適切なのは？","choices":["エジプト語を、主にギリシア文字と補助文字で書く","ギリシア語をヒエログリフだけで書く","別の言語をデモティックだけで書く","ラテン語をギリシア文字だけで書く"],"answer":0,"explanation":"コプト語はエジプト語の一段階。文字にはギリシア文字とデモティック由来の補助文字が使われる。","sourceUrl":"https://www.ucl.ac.uk/museums-static/digitalegypt/writing/coptic.html","sourceLabel":"UCL, Digital Egypt for Universities, Coptic","sourceKey":"coptic","category":"応用 · 文字と言語","speech":"根拠を確かめて、答えを選ぼう。","hint":"言語と文字体系を別々に考えます。","id":"lycopolis-q3","level":3,"nodeId":"lycopolis"}],"difficulty":3,"stageLabel":"応用"},{"id":"kellis","order":9,"badgeName":"ケリス 調査印","badgeIcon":"✧","name":"ケリス","ancientName":"Kellis / Ismant el-Kharab","region":"4世紀の比較資料","lat":25.515315,"lng":29.096663,"routeGroup":"oasis","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"オアシス共同体","gymLv":20,"voicePersona":"Aoede","opponentName":"ケリスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"手紙に残る暮らし","sourceTitle":"Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)","sourceUrl":"https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11","historyDesc":"ダフラ・オアシスの出土文書は、特に4世紀のマニ教徒の家族・経済・宗教生活を伝える。","questions":[{"q":"ケリスの主要なマニ教書簡群と3世紀の宣教を関連づけるには？","choices":["4世紀の共同体資料として時期を区別する","アッダーの3世紀の自筆書簡とする","3世紀の訪問日を確定する資料とする","同じ宗教なので同時代の資料とする"],"answer":0,"explanation":"ケリスのマニ教徒の社会生活を示す主要文書は4世紀の資料である。","sourceUrl":"https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11","sourceLabel":"Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)","sourceKey":"kellis","category":"応用 · 比較資料の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"書簡群の年代と、初期宣教の年代を確認します。","id":"kellis-q1","level":3,"nodeId":"kellis"},{"q":"イソクラテスの木板冊子の出土文脈として正しいのは？","choices":["ケリスの2号住居","ケリスの3号住居","トゥトゥ神殿の聖所","ナルムティスの神殿"],"answer":0,"explanation":"製本された木板冊子と農事帳簿は2号住居からの出土品として紹介される。","sourceUrl":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3","sourceLabel":"Monash University, Ancient Kellis, Houses 1, 2 and 3","sourceKey":"houses","category":"応用 · 出土文脈","speech":"根拠を確かめて、答えを選ぼう。","hint":"同じ遺跡でも、出土した建物を区別します。","id":"kellis-q2","level":3,"nodeId":"kellis"},{"q":"トゥトゥ神殿と住居文書を比較するときに必要な作業は？","choices":["資料の種類と年代を個別に確認する","同じ集落なので全て同時代とする","神殿があるので全住民が同じ信仰とする","住居文書だけで神殿の建設年を決める"],"answer":0,"explanation":"ケリスにはローマ期のトゥトゥ神殿と住居文書がある。資料ごとの年代と性格を確かめて比較する。","sourceUrl":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple","sourceLabel":"Monash University, Ancient Kellis, Main Temple","sourceKey":"tutu","category":"応用 · 神殿と集落","speech":"根拠を確かめて、答えを選ぼう。","hint":"遺構と文書が語る範囲は同じでしょうか。","id":"kellis-q3","level":3,"nodeId":"kellis"}],"difficulty":3,"stageLabel":"応用"},{"id":"narmouthis","order":10,"badgeName":"ナルムティス 調査印","badgeIcon":"✧","name":"ナルムティス","ancientName":"Narmouthis / Medinet Madi / ⲛⲁⲣⲙⲟⲩϯ","region":"神殿遺構／400年ごろの写本","lat":29.1931,"lng":30.6421,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"コプト書記","gymLv":22,"voicePersona":"Orus","opponentName":"ナルムティスの史料案内役","opponentRole":"学習用の案内役","quizTopic":"神殿と写本の時間差","sourceTitle":"University of Pisa, Medinet Madi","sourceUrl":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/","historyDesc":"中王国以来の神殿には後代の増築がある。出土地名を共有するマニ教写本は、別の時代の資料。","questions":[{"q":"ナルムティスの神殿とマニ教写本を関連づける際、適切なのは？","choices":["共通する地名と資料の制作年代を区別する","神殿の創建時に写本も作られたとする","写本の内容から中王国の神殿を年代づける","全てを3世紀の一つの発見場面にまとめる"],"answer":0,"explanation":"神殿は中王国以来の遺構で、後代の増築を含む。マニ教写本は別時期の資料として扱う。","sourceUrl":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/","sourceLabel":"University of Pisa, Medinet Madi","sourceKey":"madi","category":"史料読解 · 神殿の歴史","speech":"根拠を確かめて、答えを選ぼう。","hint":"出土地名の共通性は、同時代性を保証するでしょうか。","id":"narmouthis-q1","level":4,"nodeId":"narmouthis"},{"q":"400年ごろの『ケファライア』写本が初期の伝承を保存する場合、区別するのは？","choices":["現存写本の年代と伝承の形成・編集の年代","紙葉の大きさだけ","発見年と著者の生年だけ","現代の刊行年と古代の旅程だけ"],"answer":0,"explanation":"写本の制作・流通年代と、そこに保存された初期マニ教の伝承の年代は異なる。","sourceUrl":"https://www.iranicaonline.org/articles/kephalaia/","sourceLabel":"Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)","sourceKey":"kephalaia","category":"史料読解 · 写本の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"現存する物体の年代と、本文内容の成立過程は一致するとは限りません。","id":"narmouthis-q2","level":4,"nodeId":"narmouthis"},{"q":"アッダーと『ケファライア』編纂の関連説を採用する際、適切なのは？","choices":["関連説の根拠と未証明の範囲を示す","編纂者の自筆署名があるとする","写本の制作年をアッダーの活動年とする","西方宣教があったことだけで編纂者を確定する"],"answer":0,"explanation":"アッダーとの関連を論じる説はあるが、編纂者の同定は証明されていない。","sourceUrl":"https://www.iranicaonline.org/articles/kephalaia/","sourceLabel":"Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)","sourceKey":"kephalaia","category":"史料読解 · 著者と編纂","speech":"根拠を確かめて、答えを選ぼう。","hint":"宣教者としての活動と編纂者の同定は異なる問題です。","id":"narmouthis-q3","level":4,"nodeId":"narmouthis"}],"difficulty":4,"stageLabel":"史料読解"},{"id":"memphis","order":11,"badgeName":"メンフィス／サッカラ 調査印","badgeIcon":"✧","name":"メンフィス／サッカラ","ancientName":"Memphis / ⲙⲉⲙϥⲓ (Inebu-hedj)","region":"古王国・前196年の比較資料","lat":29.8494,"lng":31.255,"routeGroup":"south","unlockRequires":[],"portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"古代エジプト神殿","gymLv":23,"voicePersona":"Charon","opponentName":"メンフィス／サッカラの史料案内役","opponentRole":"学習用の案内役","quizTopic":"碑文が語る王と神官","sourceTitle":"UNESCO World Heritage Centre, Memphis and its Necropolis","sourceUrl":"https://whc.unesco.org/en/list/86/","historyDesc":"サッカラはメンフィスの墓域。前196年のメンフィス勅令はロゼッタ・ストーンに伝わる。","questions":[{"q":"メンフィスとサッカラを同じ場面で紹介する際、適切なのは？","choices":["市街と墓域を区別し、古い遺構の年代も示す","市街の全建物をジェセル王の建設とする","墓域を3世紀に新設された都市とする","ピラミッドをローマ皇帝の墓とする"],"answer":0,"explanation":"ジェセル王の階段ピラミッドは、古代メンフィスの墓域サッカラにある。","sourceUrl":"https://whc.unesco.org/en/list/86/","sourceLabel":"UNESCO World Heritage Centre, Memphis and its Necropolis","sourceKey":"memphis","category":"史料読解 · 古い遺構を読む","speech":"根拠を確かめて、答えを選ぼう。","hint":"場所の関係と時期の差の両方を確かめます。","id":"memphis-q1","level":4,"nodeId":"memphis"},{"q":"ロゼッタ・ストーンを「二言語・三文字体系」とする説明は？","choices":["エジプト語を二つの文字体系、ギリシア語を一つで記す","三つの言語を二つの文字体系で記す","デモティックとコプト語とギリシア語を記す","エジプト語とラテン語を三つの文字体系で記す"],"answer":0,"explanation":"二言語・三文字体系で勅令が記される。","sourceUrl":"https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf","sourceLabel":"British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)","sourceKey":"rosetta","category":"史料読解 · 碑文の文字","speech":"根拠を確かめて、答えを選ぼう。","hint":"ヒエログリフとデモティックは、ここでは同じ言語を記す別の文字体系です。","id":"memphis-q2","level":4,"nodeId":"memphis"},{"q":"前196年のメンフィス勅令を3世紀の研究で引用する場合、適切なのは？","choices":["先行する王権・神官関係の比較資料と位置づける","3世紀に制定された新しい勅令とする","3世紀の住民全員の意見調査とする","アッダーが参加した神官会議の議事録とする"],"answer":0,"explanation":"プトレマイオス5世治世、前196年の神官会議の勅令。3世紀の新作碑文ではない。","sourceUrl":"https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf","sourceLabel":"British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)","sourceKey":"rosetta","category":"史料読解 · 年代の区別","speech":"根拠を確かめて、答えを選ぼう。","hint":"本文が述べる時点と、比較対象とする時点を区別します。","id":"memphis-q3","level":4,"nodeId":"memphis"}],"difficulty":4,"stageLabel":"史料読解"},{"id":"pelusium","order":12,"badgeName":"ペルシウム 調査印","badgeIcon":"✧","name":"ペルシウム","ancientName":"Pelusium / Ⲡⲉⲣⲉⲙⲟⲩⲛ","region":"2〜3世紀を中心に参照","lat":31.040445,"lng":32.543345,"routeGroup":"north","unlockRequires":[],"unlockMode":"any","portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"ローマ軍政","gymLv":24,"voicePersona":"Fenrir","opponentName":"ペルシウムの史料案内役","opponentRole":"学習用の案内役","quizTopic":"東デルタの港と劇場","sourceTitle":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","sourceUrl":"https://4care-skos.mf.no/4care-sites/46/","historyDesc":"北西シナイの港湾都市。劇場は2〜3世紀とされ、目立つ城塞は6世紀の遺構。","questions":[{"q":"2〜3世紀と推定される劇場と6世紀の城塞から、3世紀の景観を考えるには？","choices":["両者の年代を分け、3世紀に参照できる遺構を選ぶ","現存する遺構は全て3世紀に存在したとする","城塞に囲まれる遺構は全て6世紀とする","劇場と城塞を同じ年の建設とする"],"answer":0,"explanation":"劇場は2〜3世紀と推定され、現在目立つ城塞は6世紀の遺構です。建物ごとに年代とその根拠を確認し、3世紀の景観に参照できる部分を選びます。","sourceUrl":"https://4care-skos.mf.no/4care-sites/46/","sourceLabel":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","sourceKey":"pelusium","category":"史料読解 · 建築の年代","speech":"根拠を確かめて、答えを選ぼう。","hint":"現状の景観には異なる時期の遺構が重なっています。","id":"pelusium-q1","level":4,"nodeId":"pelusium"},{"q":"ペルシウムの都市研究で用いる遺跡比定は？","choices":["北西シナイのテル・アル＝ファラマ","ダフラのイスマント・エル＝ハラーブ","紅海岸のクサイル・アル＝カディーム","ファイユームのメディネト・マディ"],"answer":0,"explanation":"ペルシウムはテル・アル＝ファラマに対応し、ナイルのペルシウム支流の河口と関係する。","sourceUrl":"https://4care-skos.mf.no/4care-sites/46/","sourceLabel":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","sourceKey":"pelusium","category":"史料読解 · 遺跡の比定","speech":"根拠を確かめて、答えを選ぼう。","hint":"港湾都市の位置と、各遺跡の現在名を照合します。","id":"pelusium-q2","level":4,"nodeId":"pelusium"},{"q":"現代の遺跡写真を3世紀のゲーム背景に用いる際、確認するのは？","choices":["写る建造物の年代と後代の増改築","写真の解像度だけ","遺跡名が同じかどうかだけ","写真に人が写っていないかだけ"],"answer":0,"explanation":"城塞の年代を踏まえ、遺跡の現状をそのまま3世紀に投影しない。","sourceUrl":"https://4care-skos.mf.no/4care-sites/46/","sourceLabel":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","sourceKey":"pelusium","category":"史料読解 · 復元の検討","speech":"根拠を確かめて、答えを選ぼう。","hint":"写真が記録するのは現在残る姿です。","id":"pelusium-q3","level":4,"nodeId":"pelusium"}],"difficulty":4,"stageLabel":"史料読解"},{"id":"alexandria","order":13,"badgeName":"アレクサンドリア 調査印","badgeIcon":"✧","name":"アレクサンドリア","ancientName":"Alexandria ad Aegyptum / Ⲣⲁⲕⲟϯ","region":"ヘレニズム・ローマ期","lat":31.1975,"lng":29.8925,"routeGroup":"south","unlockRequires":[],"unlockMode":"any","portrait":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22190%22%20viewBox%3D%220%200%20160%20190%22%3E%3Crect%20width%3D%22160%22%20height%3D%22190%22%20fill%3D%22%23223330%22%2F%3E%3Cpath%20d%3D%22M80%2039a24%2024%200%201%201%200%2048%2024%2024%200%200%201%200-48M36%20157c2-36%2014-58%2044-58s42%2022%2044%2058%22%20fill%3D%22%23b8ad91%22%2F%3E%3C%2Fsvg%3E","enemyType":"ヘレニズム神学","gymLv":26,"voicePersona":"Charon","opponentName":"アレクサンドリアの史料案内役","opponentRole":"学習用の案内役","quizTopic":"西方宣教史の到達地","sourceTitle":"Centre d’Études Alexandrines, Ancient Sources","sourceUrl":"https://pharos.cealex.org/documentary-resources/texts/ancient-sources/","historyDesc":"ファロス島と堤道、海港は都市の特徴。宣教史はアッダーのアレクサンドリア到達を伝える。","questions":[{"q":"古典史料が記す灯台の機能から、最も直接に支持されるのは？","choices":["航行のための目印だったこと","敵船を鏡で焼いたこと","現代式の回転探照灯があったこと","現在見える海岸線と完全に一致したこと"],"answer":0,"explanation":"古典史料は灯台を航海の目印として記す。鏡を使った兵器の描写は採用しない。","sourceUrl":"https://pharos.cealex.org/les-phares-antiques/","sourceLabel":"Centre d’Études Alexandrines, Les Phares antiques","sourceKey":"harbours","category":"史料読解 · 海と都市","speech":"根拠を確かめて、答えを選ぼう。","hint":"史料が述べる機能と、後世の想像を区別します。","id":"alexandria-q1","level":4,"nodeId":"alexandria"},{"q":"古典史料の港の記述と現代の水中発掘を照合する際、適切なのは？","choices":["記述・遺物・地形の対応と年代を個別に検討する","海中の石材を全て灯台の一部とする","発掘年を建設年とする","ゲーム模型の配置を発掘平面図とする"],"answer":0,"explanation":"古典史料と水中発掘の資料を照合することで、灯台周辺の建築と港の研究が進められる。","sourceUrl":"https://pharos.cealex.org/les-fouilles-archeologiques/","sourceLabel":"Centre d’Études Alexandrines, Les fouilles archéologiques","sourceKey":"pharosarch","category":"史料読解 · 港の構造","speech":"根拠を確かめて、答えを選ぼう。","hint":"異なる種類の証拠が、同じ対象に関わるかを検討します。","id":"alexandria-q2","level":4,"nodeId":"alexandria"},{"q":"宣教史にアレクサンドリア到達が記されることから、何を結論できる？","choices":["到達の伝承はあるが、全経由地・全日程は確定しない","十三地点を番号順に訪れたと確定する","ケリスの4世紀書簡が全旅程を証明する","パッティーグが終生同行したと確定する"],"answer":0,"explanation":"アレクサンドリアへの到達は伝えられるが、全ての経由地と日付が判明するわけではない。","sourceUrl":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/","sourceLabel":"Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)","sourceKey":"adda","category":"史料読解 · 旅の根拠","speech":"根拠を確かめて、答えを選ぼう。","hint":"伝承が明示する到達地と、復元した旅程の範囲を比べます。","id":"alexandria-q3","level":4,"nodeId":"alexandria"}],"difficulty":4,"stageLabel":"史料読解"}];
/*mh-story-order*/;(function(){
  // Story order (2026-12-12): Part 1 in Egypt from Alexandria, Part 2 east to Ctesiphon.
  // Each place takes the level, difficulty and stage label of its new position.
  const ORDER=["alexandria", "memphis", "narmouthis", "kellis", "lycopolis", "panopolis", "elephantine", "myoshormos", "pelusium", "palmyra", "dura", "kirkuk", "ctesiphon"];
  const by={};for(const n of NODES)by[n.id]=n;
  if(ORDER.length!==NODES.length||ORDER.some(id=>!by[id]))return;
  const steps=NODES.slice().sort((p,q)=>p.order-q.order).map(n=>[n.gymLv,n.difficulty,n.stageLabel]);
  NODES.length=0;
  ORDER.forEach((id,i)=>{const n=by[id];n.order=i+1;[n.gymLv,n.difficulty,n.stageLabel]=steps[i];NODES.push(n);});
  // Alexandria is now the first city: four introductory questions (two choices) for its city boss.
  const alex=by.alexandria;
  if(alex&&!alex.questions.some(q=>q.id==='alexandria-intro-1'))alex.questions.push(...[{"q": "アレクサンドリアの町の名は、誰にちなむ？", "choices": ["アレクサンドロス大王", "皇帝アウグストゥス"], "answer": 0, "explanation": "町の名は、この町を建てたアレクサンドロス大王にちなむ。ストラボンは、大王がこの地の利を見て、港に面して町を建てると決めたと書く。", "sourceUrl": "https://websites.uta.edu/hunnicut/reading-list/readings-western-civilization/strabo-description-of-alexandria", "sourceLabel": "Strabo, Geography 17.1（英訳抄、UTA “Readings in Western Civilization”）", "sourceKey": "pharos", "category": "入門 · 町の名", "hint": "町の名前の中に、答えが入っています。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "alexandria-intro-1", "level": 1, "nodeId": "alexandria"}, {"q": "ファロス島の高い塔は、何のための建物？", "choices": ["船を導く灯台", "王の墓所"], "answer": 0, "explanation": "古典史料は、ファロスの塔を航海の目印として記す。灯台を意味する語「ファロス」は、この島の名から生まれた。", "sourceUrl": "https://pharos.cealex.org/les-phares-antiques/", "sourceLabel": "Centre d’Études Alexandrines, Les Phares antiques", "sourceKey": "harbours", "category": "入門 · 港の目印", "hint": "港に入る船の身になって考えよう。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "alexandria-intro-2", "level": 1, "nodeId": "alexandria"}, {"q": "3世紀なかばのアレクサンドリアで、教会を率いた司教は？", "choices": ["ディオニュシオス", "アウグスティヌス"], "answer": 0, "explanation": "ディオニュシオスは247/248年ごろから264/265年ごろまでアレクサンドリアの司教だった。エウセビオス『教会史』7巻が、その書簡を多く伝える。アウグスティヌスは4〜5世紀の北アフリカの人。", "sourceUrl": "https://www.newadvent.org/fathers/250107.htm", "sourceLabel": "Eusebius, Church History 7（NPNF 2/1, A. C. McGiffert 訳）", "sourceKey": "eusebius", "category": "入門 · 町の人", "hint": "エウセビオス『教会史』7巻が、多くの書簡を伝える人です。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "alexandria-intro-3", "level": 1, "nodeId": "alexandria"}, {"q": "宣教史が、アッダーらが着いたと伝えるエジプトの町は？", "choices": ["アレクサンドリア", "テーベ"], "answer": 0, "explanation": "中期イラン語の宣教史は、アッダーらのアレクサンドリア到達を伝える。どの道を通り、いつ着いたかは分からない。", "sourceUrl": "https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/", "sourceLabel": "Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)", "sourceKey": "adda", "category": "入門 · 史料を読む", "hint": "いま立っている町の名前を思い出そう。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "alexandria-intro-4", "level": 1, "nodeId": "alexandria"}]);
  const mem=by.memphis;
  if(mem&&!mem.questions.some(q=>q.id==='memphis-intro-1'))mem.questions.push(...[{"q": "メンフィスで最も重んじられた神は？", "choices": ["プタハ", "アメン"], "answer": 0, "explanation": "メンフィスの主神は工芸の神プタハで、古王国の時代から大きな神殿が捧げられていた。アメンは南のテーベで重んじられた神。", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html", "sourceLabel": "UCL Digital Egypt, Memphis: background information", "category": "入門 · 町の神", "hint": "職人の技と結びついた神です。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "memphis-intro-1", "level": 1, "nodeId": "memphis"}, {"q": "サッカラは、メンフィスにとってどんな場所？", "choices": ["死者を葬る墓域", "船の集まる港"], "answer": 0, "explanation": "サッカラは、市街から西へ離れた砂漠台地にあるメンフィスの墓域。人々は川に近い市街に住み、死者を西の砂漠台地に葬った。", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html", "sourceLabel": "UCL Digital Egypt, Memphis: background information", "category": "入門 · 町と墓域", "hint": "市街から見て、西の砂漠台地にあります。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "memphis-intro-2", "level": 1, "nodeId": "memphis"}, {"q": "アッダーの時代（3世紀）から見て、サッカラにあるジェセル王の階段ピラミッドは？", "choices": ["二千年以上前の記念物", "建てられて間もない建物"], "answer": 0, "explanation": "ジェセル王の階段ピラミッドは古王国第3王朝の遺構で、3世紀には、すでに二千年以上前の記念物だった。", "sourceUrl": "https://whc.unesco.org/en/list/86/", "sourceLabel": "UNESCO World Heritage Centre, Memphis and its Necropolis", "sourceKey": "memphis", "category": "入門 · 年代の区別", "hint": "古王国は、3世紀からどれほど前の時代か考えよう。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "memphis-intro-3", "level": 1, "nodeId": "memphis"}, {"q": "ロゼッタ・ストーンに刻まれた勅令を出したのは？", "choices": ["メンフィスに集まった神官会議", "アレクサンドリアの司教"], "answer": 0, "explanation": "前196年、プトレマイオス5世の治世に、メンフィスに集まった神官会議が出した勅令である。アッダーの時代より四百年以上前の資料なので、3世紀の場面では比較資料として扱う。", "sourceUrl": "https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf", "sourceLabel": "British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)", "sourceKey": "rosetta", "category": "入門 · 碑文を読む", "hint": "この勅令は「メンフィス勅令」とも呼ばれます。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "memphis-intro-4", "level": 1, "nodeId": "memphis"}]);
  const nar=by.narmouthis;
  if(nar&&!nar.questions.some(q=>q.id==='narmouthis-basic-1'))nar.questions.push(...[{"q": "アッダーの時代（3世紀）、ナルムティスの神殿はどんな建物だった？", "choices": ["中王国に建てられ、のちに増築された古い神殿", "3世紀に建てられたばかりの神殿", "マニ教徒が建てた集会所"], "answer": 0, "explanation": "神殿の中核は中王国の建物で、プトレマイオス・ローマ期に増築が加えられた。3世紀には、すでに長い歴史をもつ神殿だった。マニ教の写本は、神殿とは別の時期の資料として扱う。", "sourceUrl": "https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/", "sourceLabel": "University of Pisa, Medinet Madi", "sourceKey": "madi", "category": "基礎 · 神殿の歴史", "hint": "エジプトの神殿は、何百年もかけて建て増しされることが多い。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "narmouthis-basic-1", "level": 2, "nodeId": "narmouthis"}, {"q": "メディネト・マーディ出土とされるマニ教写本が、世に知られたのは？", "choices": ["1929年、カイロの古物市場に現れたとき", "3世紀、アッダーが神殿に納めたとき", "前196年、メンフィスの神官会議のとき"], "answer": 0, "explanation": "コプト語で書かれた大型のパピルス写本は、1929年にカイロの古物市場に現れ、メディネト・マーディの出土とされる。写本が作られたのは400年ごろで、アッダーの時代より百年以上あと。", "sourceUrl": "https://www.iranicaonline.org/articles/kephalaia/", "sourceLabel": "Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)", "sourceKey": "kephalaia", "category": "基礎 · 写本の発見", "hint": "写本が見つかったのは、ずっと後の時代です。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "narmouthis-basic-2", "level": 2, "nodeId": "narmouthis"}, {"q": "クヌムとサテトは、ナルムティスの神々ではない。どこで祀られた神々？", "choices": ["エレファンティネ", "アレクサンドリア", "クテシフォン"], "answer": 0, "explanation": "ナルムティスの神殿はレネヌテトとソベクに捧げられた。クヌムとサテトは、ナイルを上った南の果てエレファンティネの神々。", "sourceUrl": "https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/", "sourceLabel": "University of Pisa, Medinet Madi", "sourceKey": "madi", "category": "基礎 · 町の神々", "hint": "第1部の旅で、ナイルを上った南の果ての町です。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "narmouthis-basic-3", "level": 2, "nodeId": "narmouthis"}, {"q": "マニの教えを論点ごとにまとめた書物で、ナルムティスの写本に含まれるのは？", "choices": ["『ケファライア』", "『エンネアデス』", "『ストロマテイス』"], "answer": 0, "explanation": "『ケファライア』はギリシア語・コプト語で「章」「要点」を意味し、マニの教説を論点ごとにまとめた形をとる。『エンネアデス』はプロティノスの、『ストロマテイス』はアレクサンドリアのクレメンスの著作。", "sourceUrl": "https://www.iranicaonline.org/articles/kephalaia/", "sourceLabel": "Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)", "sourceKey": "kephalaia", "category": "基礎 · 写本を読む", "hint": "書名は「章」「要点」を意味します。", "speech": "根拠を確かめて、答えを選ぼう。", "id": "narmouthis-basic-4", "level": 2, "nodeId": "narmouthis"}]);
  window.MH_STORY={part1:ORDER.slice(0,8),part2:ORDER.slice(8),start:'alexandria'};
})();/*mh-story-order-end*/

    const WILD_EXTRA_QUESTIONS = [];

    // =========================================================================
    // v10: 都市ボスの出題候補を拡充（毎回4問を入れ替えて出題）・誤答肢の調整
    // =========================================================================
    const CITY_QUESTION_BANK = {"ctesiphon": [{"q": "ヴェー・アルダシールを230年ごろに建てた王朝は？", "choices": ["サーサーン朝", "プトレマイオス朝"], "explanation": "アルダシール1世が230年ごろクテシフォンの地に新都市を建て、ヴェー・アルダシールと呼ばれた。シリア語ではコーケーとも呼ばれる。", "hint": "アルダシール1世が開いた王朝です。", "category": "入門 · 都市の成り立ち", "sourceUrl": "https://www.iranicaonline.org/articles/ctesiphon/", "sourceLabel": "Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)", "sourceKey": "ctes"}, {"q": "クテシフォンとティグリス川を挟んで向かい合った都市は？", "choices": ["セレウキア", "パルミラ"], "explanation": "セレウキアは西岸、クテシフォンは東岸に置かれ、両岸にまたがる複合都市圏をなした。", "hint": "セレウコス朝の名を冠する都市です。", "category": "入門 · 都市の地理", "sourceUrl": "https://www.iranicaonline.org/articles/ctesiphon/", "sourceLabel": "Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)", "sourceKey": "ctes"}, {"q": "宣教史で、アッダーとともに西方へ派遣された人物は？", "choices": ["パッティーグ", "ゾシモス"], "explanation": "中期イラン語の宣教史は、アッダーとパッティーグの西方への派遣を伝える。ゾシモスはパノポリスの錬金術著者で、別の時代・文脈の人物。", "hint": "街の「西方宣教の史料」に名前があります。", "category": "入門 · 史料を読む", "sourceUrl": "https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/", "sourceLabel": "Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)", "sourceKey": "adda"}, {"q": "現存する大イーワーン（ターク・イ・カスラー）と一般に結びつけられる王は？", "choices": ["ホスロー1世", "アルダシール1世"], "explanation": "現存する宮殿はホスロー1世（在位531〜579年）期と結びつけて論じられることが多い。3世紀の王宮としては描かない。", "hint": "6世紀の王です。", "category": "入門 · 建物の年代", "sourceUrl": "https://www.iranicaonline.org/articles/ayvan-e-kesra-palace-of-kosrow-at-ctesiphon/", "sourceLabel": "Edward J. Keall, “Ayvān-e Kesrā”, Encyclopaedia Iranica (1987)", "sourceKey": "taq"}, {"q": "現在の川岸を3世紀の地形とみなせない主な理由は？", "choices": ["ティグリス川の河道がのちに変わった", "地震で町全体が別の高台へ移された"], "explanation": "5世紀中葉にティグリス川の流路が変わり、ヴェー・アルダシールは二つに分断された。現代の川岸は古代の地形と一致しない。", "hint": "クテシフォンのそばを流れる川を思い出そう。", "category": "入門 · 地形の変化", "sourceUrl": "https://www.iranicaonline.org/articles/ctesiphon/", "sourceLabel": "Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)", "sourceKey": "ctes"}], "kirkuk": [{"q": "カルハーのAddaiの記事は、何年に置かれる？", "choices": ["261／262年", "361／362年"], "explanation": "Sundermann（2009）は、カルハーのAddaiの記事を261／262年に置く。宣教史のアッダーとの同定には検討が伴う。", "hint": "マニの存命中（276年ごろ没）の出来事です。", "category": "入門 · 年代と比定", "sourceUrl": "https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/", "sourceLabel": "Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)", "sourceKey": "mission"}, {"q": "カルハー（キルクーク）の古い集落の中心となる地形は？", "choices": ["川に接する大きなテル", "海に面した石灰岩の岬"], "explanation": "キルクークの城塞は川に接する大きなテル（遺丘）の上にあり、時代の異なる集落が重なっている。", "hint": "内陸の都市です。", "category": "入門 · 地形を読む", "sourceUrl": "https://podcasts.ox.ac.uk/citadel-kirkuk-reconnaissance-and-assessment-its-archaeological-heritage-arabic", "sourceLabel": "Narmeen A. Muhammadameen, The Citadel of Kirkuk, University of Oxford Podcasts"}, {"q": "キルクークの城塞に残るモスクやミナレットは、いつ以降の建築？", "choices": ["7世紀以降のイスラーム期", "3世紀のサーサーン朝初期"], "explanation": "モスクやミナレットはイスラーム期の建築で、近代の写真に写る家屋や廟の多くはオスマン期のもの。3世紀の景観には置かない。", "hint": "イスラームの成立は7世紀です。", "category": "入門 · 建物の年代", "sourceUrl": "https://podcasts.ox.ac.uk/citadel-kirkuk-reconnaissance-and-assessment-its-archaeological-heritage-arabic", "sourceLabel": "Narmeen A. Muhammadameen, The Citadel of Kirkuk, University of Oxford Podcasts"}, {"q": "カルハーの記事のAddaiと宣教史のアッダーの関係は？", "choices": ["同定には検討の余地がある", "同一人物と証明されている"], "explanation": "名前と時期は近いが、同一人物とする根拠は限られる。Sundermannも同定を慎重に扱う。", "hint": "「似た名前の人物」の扱いを思い出そう。", "category": "入門 · 史料批判", "sourceUrl": "https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/", "sourceLabel": "Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)", "sourceKey": "mission"}, {"q": "キルクークに当たる古代の地名「カルハー」は、どの言語の史料に現れる名？", "choices": ["シリア語", "コプト語"], "explanation": "カルハー・ド・ベート・スローフ（Karḵā ḏ-Bēṯ Slōḵ）はシリア語の地名。シリア語の年代記などに現れる。", "hint": "メソポタミアのキリスト教徒が書いたアラム語の一種です。", "category": "入門 · 地名を読む", "sourceUrl": "https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/", "sourceLabel": "Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)", "sourceKey": "mission"}], "dura": [{"q": "256年ごろドゥラ・エウロポスを陥落させたのは？", "choices": ["サーサーン朝", "パルミラ", "セレウコス朝"], "explanation": "ドゥラはサーサーン朝の攻撃で陥落し、放棄された。その後埋まった建物と壁画が良好に残った。", "hint": "クテシフォンを王都とした王朝です。", "category": "基礎 · 歴史の転換", "sourceUrl": "https://duraeuropos.artgallery.yale.edu/", "sourceLabel": "Yale University Art Gallery, Dura-Europos: Excavating Antiquity", "sourceKey": "dura"}, {"q": "ドゥラ・エウロポスが面する川は？", "choices": ["ユーフラテス川", "ティグリス川", "オロンテス川"], "explanation": "ドゥラはユーフラテス川中流の右岸、崖の上に築かれた都市である。", "hint": "街道「ユーフラテス葦原隊商路」の名がヒント。", "category": "基礎 · 都市の地理", "sourceUrl": "https://www.iranicaonline.org/articles/dura-europos/dura-europos-i-archaeology-and-history/", "sourceLabel": "Pierre Leriche, “Dura Europos i. Archaeology and History”, Encyclopaedia Iranica"}, {"q": "ドゥラのキリスト教集会所が住宅から改修されたのは？", "choices": ["240年ごろ", "180年ごろ", "320年ごろ"], "explanation": "集会所は240年ごろに住宅を改修したもので、外観は周囲の住宅と変わらない。中庭に面して集会室と洗礼室を備える。", "hint": "256年の陥落より少し前です。", "category": "基礎 · 建築と信仰", "sourceUrl": "https://duraeuropos.artgallery.yale.edu/christian-building", "sourceLabel": "Yale University Art Gallery, Christian Building", "sourceKey": "church"}, {"q": "研究上「ブリトル・ウェア」と呼ばれるドゥラの薄手の土器の用途は？", "choices": ["煮炊き", "葡萄酒の輸送", "灯火"], "explanation": "3世紀前半のドゥラでは、ブリトル・ウェアと呼ばれる薄手の煮炊き用土器が使われた。日々の調理の器も町の暮らしを伝える。", "hint": "住居の中庭で見つかる「薄手の煮炊き壺」を調べよう。", "category": "基礎 · 暮らしの資料", "sourceUrl": "https://isaw.nyu.edu/exhibitions/edge-of-empires/trading-at-the-edge-pottery-coins-and-household-objects-at-dura-europos/at_download/file#page=10", "sourceLabel": "S. Heath, “Trading at the Edge”, Edge of Empires (2011), pp. 68–71"}, {"q": "発掘で確認されたドゥラの町並みの特徴は？", "choices": ["矩形の街区と交差する街路", "放射状に広がる街路", "運河で区切られた街区"], "explanation": "ドゥラは整然とした矩形街区と、直交する街路からなる計画都市だった。", "hint": "住居の中庭がある街区を歩いてみよう。", "category": "基礎 · 都市の計画", "sourceUrl": "https://www.iranicaonline.org/articles/dura-europos/dura-europos-i-archaeology-and-history/", "sourceLabel": "Pierre Leriche, “Dura Europos i. Archaeology and History”, Encyclopaedia Iranica"}], "palmyra": [{"q": "パルミラのベル神殿の入口がある位置は？", "choices": ["長辺の西側", "短辺の北側", "短辺の東側"], "explanation": "ベル神殿は矩形の神殿を列柱が囲み、入口を長辺の西側に置く。ギリシア・ローマの神殿としては珍しい配置である。", "hint": "一般的な神殿と違う向きです。", "category": "基礎 · 神殿の建築", "sourceUrl": "https://archeologie.culture.gouv.fr/palmyre/en/temple-bel", "sourceLabel": "French Ministry of Culture, The Temple of Bel", "sourceKey": "op_bel"}, {"q": "パルミラの大列柱道路の平面の特徴は？", "choices": ["途中で二度向きを変える", "全長が一直線に延びる", "円形広場で放射状に分かれる"], "explanation": "大列柱道路は、先にあった建築に合わせて二度方向を変える。全体の折れは街の地図で確かめられる。", "hint": "「列柱通り」の地区で柱の並びを調べよう。", "category": "基礎 · 都市の計画", "sourceUrl": "https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices", "sourceLabel": "フランス文化省, Palmyra: Public and monumental edifices"}, {"q": "列柱の途中から突き出た台に置かれたのは？", "choices": ["顕彰の像", "灯火の器", "日時計"], "explanation": "柱の途中に設けられた像台には、都市に貢献した人物を顕彰する像が置かれた。", "hint": "人を讃えるためのものです。", "category": "基礎 · 都市の建築", "sourceUrl": "https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices", "sourceLabel": "フランス文化省, Palmyra: Public and monumental edifices"}, {"q": "パルミラのアゴラの形として正しいのは？", "choices": ["柱廊に囲まれた矩形", "半円形の階段席", "円形の列柱広場"], "explanation": "アゴラは四辺を屋根付きの柱廊が囲む矩形の広場で、近くに3世紀前半の劇場がある。", "hint": "劇場とは別の公共空間です。", "category": "基礎 · 公共空間", "sourceUrl": "https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices", "sourceLabel": "フランス文化省, Palmyra: Public and monumental edifices"}, {"q": "宣教史で、アッダーらの伝承に名が現れる女性は？", "choices": ["ナフシャー", "ユリア・ドムナ", "クレオパトラ"], "explanation": "宣教史はアッダーの大きな成果としてナフシャーの改宗を伝える。ナフシャーを皇帝の妻の姉妹とする記述が誰を指すか（ゼノビアとの関係など）は研究上の論点である。", "hint": "パルミラの「ナフシャーの伝承」を調べよう。", "category": "基礎 · 伝承の読み方", "sourceUrl": "https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/", "sourceLabel": "Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)", "sourceKey": "adda"}], "myoshormos": [{"q": "ミュオス・ホルモスに比定される遺跡は？", "choices": ["クサイル・アル＝カディーム", "ベレニケ・トログロデュティカ", "テル・アル＝ファラマ"], "explanation": "ミュオス・ホルモスはクサイル・アル＝カディームに比定される。ベレニケ（・トログロデュティカ）は南の別の紅海港、テル・アル＝ファラマはペルシウム。", "hint": "現在のクサイルの町の北にあります。", "category": "基礎 · 遺跡の比定", "sourceUrl": "https://doi.org/10.1177/03075133241273454", "sourceLabel": "Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)", "sourceKey": "myos"}, {"q": "ミュオス・ホルモスの港が利用した海岸地形は？", "choices": ["潟湖", "岩礁の深い入り江", "大河の河口"], "explanation": "港は紅海沿岸の潟湖を利用していた。潟湖は現在では埋まっている。", "hint": "今は陸地になった浅い水域です。", "category": "基礎 · 港の地理", "sourceUrl": "https://onlinelibrary.wiley.com/doi/10.1111/j.1095-9270.2007.00151.x", "sourceLabel": "Lucy Blue, “Locating the Harbour: Myos Hormos/Quseir al-Qadim”, IJNA 36 (2007)"}, {"q": "東側の倉庫・住居群で多く出土したアンフォラ栓が示す荷は？", "choices": ["葡萄酒・油・魚醤", "乳香・没薬・象牙", "穀物・亜麻・パピルス"], "explanation": "東側の住居・倉庫群からは、葡萄酒・油・魚醤のアンフォラ栓が多く見つかった。ただし壺の中身は形だけでは決まらない。", "hint": "「潟湖の荷揚げ場」の封をした輸送壺を調べよう。", "category": "基礎 · 交易の資料", "sourceUrl": "https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf", "sourceLabel": "R. I. Thomas, “Port communities and the Erythraean Sea trade”, BMSAES 18 (2012), pp. 175–179"}, {"q": "ミュオス・ホルモスの港の活動が縮小し始めたのは？", "choices": ["2世紀後半", "前1世紀", "4世紀後半"], "explanation": "考古資料では2世紀後半から活動が縮小し、最後の住居も3世紀中葉までに放棄された。", "hint": "アッダーの時代より少し前です。", "category": "基礎 · 考古資料の年代", "sourceUrl": "https://doi.org/10.1177/03075133241273454", "sourceLabel": "Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)", "sourceKey": "myos"}, {"q": "港で漁撈が行われていたことを示す出土品は？", "choices": ["釣針や網に関わる漁具", "捕鯨に使う大型の銛", "真珠貝を育てる養殖籠"], "explanation": "釣針や網に関わる漁具が調べられ、西側には漁撈の痕跡がある。交易だけでなく、海で食料を得る仕事も港の生活を支えた。", "hint": "「干された漁網」を調べよう。", "category": "基礎 · 港の暮らし", "sourceUrl": "https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf", "sourceLabel": "R. I. Thomas, “Port communities and the Erythraean Sea trade”, BMSAES 18 (2012), pp. 175–179"}], "elephantine": [{"q": "エレファンティネが位置するのは、ナイルのどの急湍の北端？", "choices": ["第1急湍", "第2急湍", "第4急湍", "第6急湍"], "explanation": "エレファンティネは第1急湍の北端にある島で、対岸にはシュエネー（アスワン）がある。", "hint": "エジプトから南へ遡って最初の急湍です。", "category": "応用 · 島の地理", "sourceUrl": "https://paths-erc.eu/sacri-lapides-aegypti/elephantine/", "sourceLabel": "Valeria Parisi, Elephantine, PAThs ERC / Sacri Lapides Aegypti"}, {"q": "エレファンティネと川を挟んで向かい合う町は？", "choices": ["シュエネー", "テーバイ", "コプトス", "メロエ"], "explanation": "東岸のシュエネーは現在のアスワン。島と対岸は別の遺跡として扱う。", "hint": "現在のアスワンです。", "category": "応用 · 島の地理", "sourceUrl": "https://paths-erc.eu/sacri-lapides-aegypti/elephantine/", "sourceLabel": "Valeria Parisi, Elephantine, PAThs ERC / Sacri Lapides Aegypti"}, {"q": "エジプト語名（ꜣbw）とギリシア語名エレファンティネに共通する意味は？", "choices": ["象", "島", "急流", "門"], "explanation": "島の名は、エジプト語（ꜣbw）でもギリシア語訳（エレファンティネ）でも「象」を意味し、象牙交易の重要性を示すと考えられる。", "hint": "ギリシア語名をよく見よう。", "category": "応用 · 地名を読む", "sourceUrl": "https://paths-erc.eu/sacri-lapides-aegypti/elephantine/", "sourceLabel": "Valeria Parisi, Elephantine, PAThs ERC / Sacri Lapides Aegypti"}, {"q": "エレファンティネの神々の三柱に含まれるのは？", "choices": ["アヌケト", "バステト", "セクメト", "ネフティス"], "explanation": "エレファンティネと急湍地域では、クヌム・サテト・アヌケトが三柱として祀られた。", "hint": "クヌム、サテトと並ぶ急湍の女神です。", "category": "応用 · 神殿の資料", "sourceUrl": "https://paths-erc.eu/sacri-lapides-aegypti/elephantine/", "sourceLabel": "Valeria Parisi, Elephantine, PAThs ERC / Sacri Lapides Aegypti"}, {"q": "エレファンティネの外にある比較資料として扱う、上流の神殿の島は？", "choices": ["フィラエ", "エドフ", "デンデラ", "カルナク"], "explanation": "フィラエはエレファンティネより上流の別の島。エドフ・デンデラ・カルナクは島ではない神殿遺跡である。", "hint": "島にある神殿を選ぼう。", "category": "応用 · 比較資料", "sourceUrl": "https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/", "sourceLabel": "エジプト観光考古省, Elephantine", "sourceKey": "elephantine"}], "panopolis": [{"q": "パノポリスの神域で中心的に祀られた神は？", "choices": ["ミン", "プタハ", "クヌム", "ソベク"], "explanation": "パノポリス（アクミーム）ではミンの大きな神域が都市の核だった。ギリシア人はミンをパンと同一視し、それが都市名の由来となった。", "hint": "ギリシアのパンと同一視された神です。", "category": "応用 · 神殿の資料", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/geo/nomeu9.html", "sourceLabel": "UCL Digital Egypt, Upper Egyptian nome 9: Akhmim/Panopolis"}, {"q": "パノポリスの現在の都市名は？", "choices": ["アクミーム", "アシュート", "アスワン", "ソハーグ"], "explanation": "パノポリスは現在のアクミーム。アシュートはリュコポリス、アスワンはシュエネーに当たる。", "hint": "コプト語名 ⳉⲙⲓⲙ に近い名前です。", "category": "応用 · 地名を読む", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/geo/nomeu9.html", "sourceLabel": "UCL Digital Egypt, Upper Egyptian nome 9: Akhmim/Panopolis"}, {"q": "ゾシモスの錬金術著作の原語は？", "choices": ["ギリシア語", "コプト語", "ラテン語", "アラビア語"], "explanation": "ゾシモスはギリシア語で著述した。後にシリア語やアラビア語で伝えられた部分もある。", "hint": "当時のエジプトの学術語です。", "category": "応用 · 著者と言語", "sourceUrl": "https://doi.org/10.1017/CBO9781107050846.008", "sourceLabel": "Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53", "sourceKey": "zosimos"}, {"q": "ゾシモスが活動したとされる時期は？", "choices": ["3世紀末〜4世紀初め", "前3世紀末〜前2世紀初め", "1世紀末〜2世紀初め", "6世紀末〜7世紀初め"], "explanation": "ゾシモスは3世紀末から4世紀初めに置かれる。アッダーの宣教（3世紀後半）とは少し時期が異なる。", "hint": "「300年ごろの著作」と表示されています。", "category": "応用 · 著者の年代", "sourceUrl": "https://doi.org/10.1017/CBO9781107050846.008", "sourceLabel": "Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53", "sourceKey": "zosimos"}, {"q": "コプト語名 ⳉⲙⲓⲙ の最初の文字 ⳉ が特徴となる方言は？", "choices": ["アクミーム方言", "サイード方言", "ボハイラ方言", "ファイユーム方言"], "explanation": "ⳉ（アクミーム方言のヘイ）はアクミーム方言に固有の文字で、/x/を表す。対応する音はボハイラ方言ではϧ、サイード方言ではϣで書かれる。", "hint": "この町の名がそのまま方言名になっています。", "category": "応用 · 文字と方言", "sourceUrl": "https://www.unicode.org/L2/L2004/04053-coptic.pdf", "sourceLabel": "Unicode Technical Committee, L2/04-053: Coptic proposal (2004)"}], "lycopolis": [{"q": "リュコポリスの現在の都市名は？", "choices": ["アシュート", "アクミーム", "ソハーグ", "ミニヤ"], "explanation": "リュコポリスは現在のアシュート。コプト語名は ⲥⲓⲟⲟⲩⲧ。", "hint": "コプト語名 ⲥⲓⲟⲟⲩⲧ に近い名前です。", "category": "応用 · 地名を読む", "sourceUrl": "https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Ancient-City/index.html", "sourceLabel": "Freie Universität Berlin / The Asyut Project, Ancient City"}, {"q": "アシュートで「アシュートの主」として祀られた神は？", "choices": ["ウプウアウト", "ソベク", "トト", "ハトホル"], "explanation": "アシュートの主神は、道を開くイヌ科の神ウプウアウト。ギリシア語の都市名リュコポリス（狼の町）もこの神と結びつく。", "hint": "ギリシア語の都市名は「狼の町」です。", "category": "応用 · 神と都市", "sourceUrl": "https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Ancient-City/index.html", "sourceLabel": "Freie Universität Berlin / The Asyut Project, Ancient City"}, {"q": "アレクサンドロスの反駁書が、最初に来たマニ教徒として挙げる人物は？", "choices": ["パポス", "トマス", "アッダー", "パッティーグ"], "explanation": "反駁書はまずパポス、次いでトマスを挙げる。パポスと宣教史の人物との同定には議論がある。", "hint": "トマスはその次に挙げられます。", "category": "応用 · 史料を読む", "sourceUrl": "https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/", "sourceLabel": "Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)", "sourceKey": "mission"}, {"q": "コプト文字のうち、デモティックに由来する文字は？", "choices": ["ϣ（シャイ）", "ω（オメガ）", "θ（テータ）", "ψ（プシ）"], "explanation": "コプト文字はギリシア文字に、ϣ・ϥ・ϧ・ϩ・ϫ・ϭ・ϯ などデモティック由来の文字を加えたもの。ω・θ・ψはギリシア文字。", "hint": "ギリシア語のアルファベットにない文字です。", "category": "応用 · 文字と言語", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/writing/coptic.html", "sourceLabel": "UCL, Digital Egypt for Universities, Coptic", "sourceKey": "coptic"}, {"q": "アシュートの西に広がり、墓域として使われた石灰岩の山地は？", "choices": ["ゲベル・アシュート・アル＝ガルビー", "ゲベル・バルカル", "ゲベル・シルシラ", "デイル・エル＝バハリ"], "explanation": "ゲベル・アシュート・アル＝ガルビーは高さ200mに及ぶ石灰岩の山で、ファラオ時代から古代末期以後まで墓域として使われた。", "hint": "山の名に都市名が入っています。", "category": "応用 · 都市と墓域", "sourceUrl": "https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Ancient-City/index.html", "sourceLabel": "Freie Universität Berlin / The Asyut Project, Ancient City"}], "kellis": [{"q": "ケリスの遺跡の現在の名は？", "choices": ["イスマント・エル＝ハラーブ", "クサイル・アル＝カディーム", "メディネト・マーディ", "テル・アル＝ファラマ"], "explanation": "ケリスはダフラ・オアシスのイスマント・エル＝ハラーブに当たる。", "hint": "ダフラ・オアシスの遺跡です。", "category": "応用 · 遺跡の比定", "sourceUrl": "https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11", "sourceLabel": "Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)", "sourceKey": "kellis"}, {"q": "ケリスが位置するオアシスは？", "choices": ["ダフラ・オアシス", "シーワ・オアシス", "バハレイヤ・オアシス", "ファイユーム"], "explanation": "ケリスは西方砂漠のダフラ・オアシスにある。ナイル谷とはオアシス路で結ばれていた。", "hint": "世界地図でケリスの近くを確かめよう。", "category": "応用 · オアシスの地理", "sourceUrl": "https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11", "sourceLabel": "Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)", "sourceKey": "kellis"}, {"q": "ケリスの主神トゥトゥの姿として伝わるのは？", "choices": ["スフィンクスの姿", "鰐の頭をもつ男性", "牝牛の角をもつ女性", "トキの頭をもつ男性"], "explanation": "トゥトゥはスフィンクスの姿か人の姿で表され、災いを退ける神とされた。尾がコブラで終わる像もある。", "hint": "獅子の体をもつ姿です。", "category": "応用 · 神殿と信仰", "sourceUrl": "https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple", "sourceLabel": "Monash University, Ancient Kellis, Main Temple", "sourceKey": "tutu"}, {"q": "ケリスの住居の大部屋に使われた屋根は？", "choices": ["木・ヤシ材と泥漆喰の平屋根", "石灰岩の板を渡した石屋根", "瓦を葺いた傾斜のある屋根", "葦と布を張った天幕の覆い"], "explanation": "小部屋には樽形ヴォールト、大部屋には木・ヤシ材と泥漆喰の平屋根が使われた。屋根へ登る階段もあった。", "hint": "住居街区の中庭を調べよう。", "category": "応用 · 住居と暮らし", "sourceUrl": "https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3", "sourceLabel": "Monash University, Ancient Kellis, Houses 1, 2 and 3", "sourceKey": "houses"}, {"q": "ケリス出土のマニ教関係文書に多く使われた言語は？", "choices": ["コプト語とギリシア語", "シリア語とパルティア語", "ラテン語とギリシア語", "中期ペルシア語のみ"], "explanation": "ケリスのマニ教関係文書は主にコプト語とギリシア語で書かれ、シリア語の断片も少数ある。4世紀の共同体の資料である。", "hint": "エジプトの日常の言葉と、ローマ東方の共通語です。", "category": "応用 · 比較資料の言語", "sourceUrl": "https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11", "sourceLabel": "Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)", "sourceKey": "kellis"}], "narmouthis": [{"q": "メディネト・マーディの古い神殿で祀られた神々は？", "choices": ["レネヌテトとソベク", "クヌムとサテト", "プタハとセクメト", "ミンとイシス"], "explanation": "ナルムティスの神殿はレネヌテトとソベクに捧げられた。クヌムとサテトはエレファンティネの神々。", "hint": "収穫の蛇の女神と、鰐の神です。", "category": "史料読解 · 神殿の歴史", "sourceUrl": "https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/", "sourceLabel": "University of Pisa, Medinet Madi", "sourceKey": "madi"}, {"q": "ナルムティスの神殿の中核が建てられた時代は？", "choices": ["中王国", "古王国", "新王国", "プトレマイオス朝"], "explanation": "神殿の中核は中王国の建物で、プトレマイオス・ローマ期に増築が加えられた。", "hint": "アメンエムハト3世・4世の時代です。", "category": "史料読解 · 神殿の歴史", "sourceUrl": "https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/", "sourceLabel": "University of Pisa, Medinet Madi", "sourceKey": "madi"}, {"q": "ナルムティスがある地方は？", "choices": ["ファイユーム", "ダフラ・オアシス", "デルタ東部", "上エジプト南端"], "explanation": "メディネト・マーディはファイユームの南西部にある。", "hint": "世界地図でナルムティスの近くを確かめよう。", "category": "史料読解 · 遺跡の地理", "sourceUrl": "https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/", "sourceLabel": "University of Pisa, Medinet Madi", "sourceKey": "madi"}, {"q": "メディネト・マーディ出土とされるマニ教写本の言語は？", "choices": ["コプト語", "ギリシア語", "シリア語", "中期ペルシア語"], "explanation": "『ケファライア』などを含む大型のパピルス写本はコプト語で書かれている。1929年にカイロの古物市場に現れた。", "hint": "エジプト語の最後の段階です。", "category": "史料読解 · 写本の言語", "sourceUrl": "https://www.iranicaonline.org/articles/kephalaia/", "sourceLabel": "Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)", "sourceKey": "kephalaia"}, {"q": "書名『ケファライア』の意味は？", "choices": ["章・要点", "詩篇", "書簡", "説教"], "explanation": "ケファライアはギリシア語・コプト語で「章」「要約」「主要な論点」を意味する。マニの教説を論点ごとにまとめた形をとる。", "hint": "ギリシア語の「頭（ケファレー）」に由来します。", "category": "史料読解 · 写本を読む", "sourceUrl": "https://www.iranicaonline.org/articles/kephalaia/", "sourceLabel": "Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)", "sourceKey": "kephalaia"}, {"q": "神域の南の参道に並んでいた像は？", "choices": ["スフィンクスや獅子の像", "牡羊をかたどった像の列", "王と王妃の巨像", "鰐をかたどった石像"], "explanation": "神域の南にはスフィンクスや獅子像を伴う参道（ドロモス）が延び、キオスクへと続いていた。", "hint": "「神殿の前庭」の参道を調べよう。", "category": "史料読解 · 参道と神域", "sourceUrl": "https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/", "sourceLabel": "ピサ大学, Medinet Madi（神殿群の発掘報告）"}], "memphis": [{"q": "メンフィスの主神は？", "choices": ["プタハ", "アメン", "ホルス", "ラー"], "explanation": "メンフィスの主神は工芸の神プタハで、古王国の時代から主要な神殿が捧げられていた。", "hint": "工芸と職人の神です。", "category": "史料読解 · 都市と神", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html", "sourceLabel": "UCL Digital Egypt, Memphis: background information"}, {"q": "ジェセル王の階段ピラミッドが属する時代は？", "choices": ["古王国（第3王朝）", "中王国（第12王朝）", "新王国（第18王朝）", "末期王朝（第26王朝）"], "explanation": "ジェセル王の階段ピラミッドは古王国第3王朝の遺構で、サッカラにある。3世紀にはすでに二千年以上前の記念物だった。", "hint": "最初期のピラミッドです。", "category": "史料読解 · 古い遺構を読む", "sourceUrl": "https://whc.unesco.org/en/list/86/", "sourceLabel": "UNESCO World Heritage Centre, Memphis and its Necropolis", "sourceKey": "memphis"}, {"q": "ギリシア語名「メンフィス」のもとになったエジプト語名は？", "choices": ["メン・ネフェル", "イネブ・ヘジ", "ワセト", "アケトアテン"], "explanation": "メンフィスはmn-nfr（メン・ネフェル）に由来する。イネブ・ヘジ（白い壁）はより古い名。ワセトはテーバイ、アケトアテンはアマルナ。", "hint": "コプト語名 ⲙⲉⲙϥⲓ と音が近い名です。", "category": "史料読解 · 地名を読む", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html", "sourceLabel": "UCL Digital Egypt, Memphis: background information"}, {"q": "ロゼッタ・ストーンの勅令が出されたのは、どの王の治世？", "choices": ["プトレマイオス5世", "プトレマイオス1世", "クレオパトラ7世", "アウグストゥス"], "explanation": "前196年、プトレマイオス5世の治世にメンフィスの神官会議が出した勅令である。", "hint": "前196年の王です。", "category": "史料読解 · 碑文の年代", "sourceUrl": "https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf", "sourceLabel": "British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)", "sourceKey": "rosetta"}, {"q": "サッカラの墓域は、メンフィスの市街から見てどこにある？", "choices": ["西方の砂漠台地", "東方の河岸", "市街中央の丘", "デルタの北端"], "explanation": "メンフィスの主な墓域は、市街から西へ離れた砂漠台地のサッカラにある。", "hint": "エジプトでは死者の領域は日の沈む側です。", "category": "史料読解 · 市街と墓域", "sourceUrl": "https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html", "sourceLabel": "UCL Digital Egypt, Memphis: background information"}], "pelusium": [{"q": "ペルシウムが位置したのは、ナイルのどの支流の河口？", "choices": ["ペルシオン支流", "カノーポス支流", "ボルビティネ支流", "セベンニュトス支流"], "explanation": "ペルシウムはデルタの最も東にあたるペルシオン支流の河口に位置した。カノーポス支流は西端でアレクサンドリアに近い。", "hint": "町の名がそのまま支流の名になっています。", "category": "史料読解 · デルタの地理", "sourceUrl": "https://4care-skos.mf.no/4care-sites/46/", "sourceLabel": "DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46", "sourceKey": "pelusium"}, {"q": "ペルシウムの大劇場の推定年代は？", "choices": ["2〜3世紀", "前4世紀", "6世紀", "9世紀"], "explanation": "大劇場は2〜3世紀のものと理解されている。3世紀の景観に参照できる数少ない遺構である。", "hint": "アッダーの時代に近い建物です。", "category": "史料読解 · 建築の年代", "sourceUrl": "https://4care-skos.mf.no/4care-sites/46/", "sourceLabel": "DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46", "sourceKey": "pelusium"}, {"q": "現在目立つペルシウムの赤煉瓦の城塞の年代は？", "choices": ["6世紀", "2世紀", "前6世紀", "12世紀"], "explanation": "城塞は6世紀の遺構で、より古い堆積の上に建てられた可能性がある。3世紀の城壁としては描かない。", "hint": "劇場よりずっと後の時代です。", "category": "史料読解 · 建築の年代", "sourceUrl": "https://4care-skos.mf.no/4care-sites/46/", "sourceLabel": "DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46", "sourceKey": "pelusium"}, {"q": "ペルシウムのコプト語名は？", "choices": ["ⲡⲉⲣⲉⲙⲟⲩⲛ", "ⲣⲁⲕⲟϯ", "ⲙⲉⲙϥⲓ", "ⲥⲓⲟⲟⲩⲧ"], "explanation": "ペルシウムのコプト語名はペレムーン（ⲡⲉⲣⲉⲙⲟⲩⲛ）。ⲣⲁⲕⲟϯはアレクサンドリア、ⲙⲉⲙϥⲓはメンフィス、ⲥⲓⲟⲟⲩⲧはアシュート。", "hint": "地図の地名表示を見比べよう。", "category": "史料読解 · 地名を読む", "sourceUrl": "https://4care-skos.mf.no/4care-sites/46/", "sourceLabel": "DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46", "sourceKey": "pelusium"}, {"q": "ペルシウムが重要な港だった理由として適切なのは？", "choices": ["アジアとの出入口に当たった", "ヌビアとの国境に当たった", "オアシス路の起点だった", "紅海への運河の出口だった"], "explanation": "ペルシウムはアジアへの遠征の出発点であり、外敵の侵入口でもあった。ギリシア・ローマ期にはアレクサンドリアに次ぐ港の一つだった。", "hint": "エジプトの北東の端にあります。", "category": "史料読解 · 都市の役割", "sourceUrl": "https://4care-skos.mf.no/4care-sites/46/", "sourceLabel": "DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46", "sourceKey": "pelusium"}], "alexandria": [{"q": "ファロス島と本土を結んだ堤道の名は？", "choices": ["ヘプタスタディオン", "カノーポス街道", "ドロモス", "ストア"], "explanation": "ヘプタスタディオン（7スタディオン）は島と本土を結び、東西の二つの海港を分けていた。", "hint": "長さの単位スタディオンが入った名です。", "category": "史料読解 · 港の構造", "sourceUrl": "https://pharos.cealex.org/les-phares-antiques/", "sourceLabel": "Centre d’Études Alexandrines, Les Phares antiques", "sourceKey": "harbours"}, {"q": "アレクサンドリアの南側にあった湖港の湖は？", "choices": ["マレオティス湖", "モエリス湖", "マンザラ湖", "ティムサーハ湖"], "explanation": "南側のマレオティス湖の港は、ナイル流域からの物資を海港へつなぐ拠点だった。モエリス湖はファイユームの湖。", "hint": "街の南に広がる湖です。", "category": "史料読解 · 港の構造", "sourceUrl": "https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/", "sourceLabel": "Centre d’Études Alexandrines, The Harbours of Alexandria in Antiquity"}, {"q": "コム・エル＝ディッカで、3世紀の場面に参照するのは？", "choices": ["2〜3世紀の住宅区", "4世紀以後の大浴場", "古代末期の講義室群", "後代の小劇場"], "explanation": "コム・エル＝ディッカの大浴場・講義室・小劇場は主に4世紀以後のもの。3世紀の場面では2〜3世紀の住宅区を参照する。", "hint": "年代がアッダーの時代に近いものを選ぼう。", "category": "史料読解 · 年代の区別", "sourceUrl": "https://www.cambridge.org/core/books/abs/divine-men-and-women-in-the-history-and-society-of-late-hellenism/lecture-halls-at-kom-eldikka-in-alexandria/DF4BF1FB9B79298B33B9DC9ABBE44F0E", "sourceLabel": "Adam Łukaszewicz, “Lecture Halls at Kom el-Dikka in Alexandria”"}, {"q": "ファロスの灯台について記述した古典作家は？", "choices": ["ストラボン", "ヘロドトス", "ホメロス", "トゥキュディデス"], "explanation": "ストラボンはファロス島の塔を記述した。ヘロドトスとトゥキュディデスは灯台の建設以前、ホメロスはファロス島の名を挙げるが灯台は知らない。", "hint": "灯台の完成（前3世紀）より後の著作家です。", "category": "史料読解 · 古典史料", "sourceUrl": "https://pharos.cealex.org/documentary-resources/texts/ancient-sources/", "sourceLabel": "Centre d’Études Alexandrines, Ancient Sources", "sourceKey": "pharos"}, {"q": "宣教史で、アッダーと西方へ向かい、約1年後にマニのもとへ戻ったと伝わる人物は？", "choices": ["パッティーグ", "ディオニュシオス", "オリゲネス", "プロティノス"], "explanation": "教師パッティーグ（パッティキオス）は約1年後にマニのもとへ戻り、その後はアッダーが宣教を率いたと伝えられる。ディオニュシオスとオリゲネスはアレクサンドリアのキリスト教著作家、プロティノスは哲学者。", "hint": "クテシフォンから一緒に派遣された「教師」です。", "category": "史料読解 · 旅の根拠", "sourceUrl": "https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/", "sourceLabel": "Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)", "sourceKey": "adda"}]};
    const QUESTION_DISTRACTOR_REVISIONS = {"ctesiphon-q3": ["カルタゴ"], "kirkuk-q2": ["写本が発見された年"], "kirkuk-q3": ["名前の綴りだけで同一人物とする"], "dura-q1": ["壁画の様式だけ", "出土した貨幣の最古の年"], "dura-q2": ["神殿", "浴場"], "dura-q3": ["ローマ軍による新市街の建設", "パルミラによる併合と再建"], "palmyra-q1": ["神殿の聖域への入場", "隊商の通行税の納付"], "palmyra-q2": ["ナバテア・アラム語", "中期ペルシア語"], "palmyra-q3": ["王妃の改宗を確定した史実として扱う", "パルミラの碑文で裏づけられた記録とする"], "myoshormos-q2": ["3世紀末の再建と港の大規模な拡張", "4世紀まで途切れず続いた交易の最盛期"], "myoshormos-q3": ["宣教史の本文に明記された経路", "港で出土した碑文に残る旅程"], "elephantine-q1": ["シュエネーと同じ東岸の町として示す", "第2急湍の南の島として示す", "島と対岸を一つの遺跡とする"], "panopolis-q1": ["同時代の証言として年代を示さず使う", "4世紀後半の後代資料として除外する", "アッダー一行の見聞録として読む"], "panopolis-q2": ["天体観測の記録と暦の計算法", "医術の処方と薬草の調合の手順", "鉱山の経営と金貨・銀貨の鋳造"], "panopolis-q3": ["描かれた変身が実際に起きたと証明できる", "当時の金の生産量を算出できる", "ゾシモスの生没年を確定できる"], "lycopolis-q2": ["綴りの違いから別人と確定する", "同一人物と証明済みとして扱う", "後代の挿入として本文から除く"], "kellis-q1": ["3世紀後半の宣教初期の書簡として年代づける", "5世紀の修道院共同体の文書として扱う", "アッダー一行の旅の記録として読み込む"], "kellis-q3": ["神殿の年代で住居文書も年代づける", "住居文書の宗教から住民全体の信仰を決める", "出土層の深さだけで年代を決める"], "narmouthis-q2": ["写本の材質と、書写に使われた方言", "写本の発見年と、近代の刊行年", "原著者の生年と、翻訳者の活動年"], "narmouthis-q3": ["序文の記名から編纂者を確定する", "写本の制作年をアッダーの活動年とする", "西方宣教があったことだけで編纂者を確定する"], "memphis-q1": ["サッカラを市街の中心部の神域として描く", "階段ピラミッドを3世紀の新設建築とする", "市街と墓域を同じ時代の一つの遺構とする"], "memphis-q3": ["ローマ期の総督が出した布告の写しとして扱う", "3世紀の神官会議が出した議事録として扱う", "サーサーン朝とローマの和約の文面とする"], "pelusium-q3": ["撮影された季節と、その日の天候", "遺跡名と所在地が一致するかどうか", "遺構の現在の高さと幅の数値"], "alexandria-q2": ["海中の石材を、すべて灯台の部材とみなす", "発掘された年を、その建物の建設年とする", "現代の海岸線を、古代の岸線として使う"], "lycopolis-q3": ["ギリシア語を、デモティックと補助文字で書く", "エジプト語を、ヒエログリフの略体だけで書く", "エジプト語を、ラテン文字と補助記号で書く"], "memphis-q2": ["ギリシア語を二つの文字体系、エジプト語を一つで記す", "三つの言語を、それぞれ別の文字体系で記す", "エジプト語をヒエログリフとコプト文字で記す"], "pelusium-q1": ["現存する遺構は全て3世紀に存在したとする", "城塞に囲まれる遺構は全て6世紀とする", "劇場と城塞を同じ時期に建てた一つの施設とする"], "alexandria-q3": ["十三地点を、番号の順に訪れたことが確定する", "ケリスの4世紀の書簡が、全旅程を証明する", "パッティーグが、終生アッダーに同行したと確定する"]};
    const CITY_BOSS_QUESTION_COUNT = 4;
    // Keep the trusted v9 choices so an unfinished imported battle can resume
    // after distractor revisions. New encounters always use the revised bank.
    const LEGACY_CITY_QUESTION_CHOICES = Object.fromEntries(NODES.flatMap(n => n.questions.map(q => [q.id, {choices:q.choices.slice(),answer:q.answer}])));
    (function extendCityQuestions(){
      for (const n of NODES) {
        for (const q of n.questions) {
          const r = QUESTION_DISTRACTOR_REVISIONS[q.id];
          if (r && r.length === q.choices.length - 1) { const correct = q.choices[q.answer]; q.choices = [correct, ...r]; q.answer = 0; }
        }
        const level = (n.questions[0] && n.questions[0].level) || 1;
        for (const x of (CITY_QUESTION_BANK[n.id] || [])) {
          n.questions.push(Object.assign({}, x, { choices: x.choices.slice(), answer: 0, speech: "", id: n.id + "-q" + (n.questions.length + 1), level, nodeId: n.id }));
        }
      }
    })();
    function cityBossQuestionCount(node) { return Math.min(CITY_BOSS_QUESTION_COUNT, node.questions.length); }
    function pickCityBossQuestions(node) {
      // 間違えた問い → まだ正解していない問い → 正解済みの問い の順に優先し、同じ順位の中は無作為
      const missed = new Set(state.missedQuestions || []), mastered = new Set(state.masteredQuestions || []);
      // 入門の町では level 1、基礎の町では level 2 までの問いを、全部正解するまで先に出す
      const cap = node.difficulty <= 1 ? 1 : node.difficulty <= 2 ? 2 : 0, easyQs = cap ? node.questions.filter(q => q.level <= cap) : [];
      const easy = easyQs.length > 0 && !easyQs.every(q => mastered.has(q.id));
      const rank = (q) => (easy && q.level > cap ? 3 : 0) + (missed.has(q.id) ? 0 : !mastered.has(q.id) ? 1 : 2);
      const ranked = shuffleArray(node.questions).sort((a, b) => rank(a) - rank(b));
      return shuffleArray(ranked.slice(0, cityBossQuestionCount(node)));
    }

    // =========================================================================
    // 3. 16 ARCHITECTURALLY RECONSTRUCTED 2D MAPS (16 x 11 TILES = 800 x 550)
    // =========================================================================
    const OVERWORLD_ZONES = {"ctesiphon":{"id":"ctesiphon","mapKey":"ctesiphon","battleBg":"orient","cityNodeId":"ctesiphon","badgeType":"3世紀・サーサーン朝","title":"13. クテシフォン","sub":"ティグリス両岸と都市の略図","theme":"mesopotamia","wildPool":["kirkuk_ascetic","elchasaite"],"lights":[{"x":13,"y":3.4,"r":120,"color":"255,195,90"},{"x":13,"y":6.4,"r":110,"color":"255,180,80"},{"x":2.5,"y":5.2,"r":95,"color":"190,220,255"}],"hint":"ティグリス川の両岸の複合都市と西岸のヴェー・アルダシールを模式化。河道・囲郭の輪郭は3世紀の実測復元ではありません。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"kirkuk","x":7,"y":8},"left":{"target":"route_euphrates","x":14,"y":4}},"grid":["RRRR^RR~~RRRRRRR","RRWW...~~....##R","RW#L.W.~~.##...R","RW...W.~~.##...R","W......~~......R","<.L...====...L.R","W.GG...~~......R","RW##.W.~~.##.##R","RW...W.~~....##R","RRWWW..~~......R","RRRRRRR~~RRRRRRR"],"landmarks":[{"id":"lm_ctes_seal","x":2,"y":5,"label":"西方宣教の史料","relicId":"crystal_seal","desc":"宣教史が伝えるアッダーとパッティーグの活動を読む。記録にある人物関係から旅の背景を確かめる。","sourceKey":"adda","period":"3世紀・サーサーン朝","model":"courtyard"},{"id":"lm_ctes_round","x":3,"y":2,"label":"複合都市の地理","desc":"ティグリス河畔の複合都市圏。画面内の街区と川幅は探索用に縮約している。","sourceKey":"ctes","period":"3世紀・サーサーン朝","model":"courtyard"},{"id":"lm_ctes_iwan","x":13,"y":5,"label":"宮殿の年代を考える","desc":"ターク・イ・カスラーの建設年代には諸説がある。現存する建物を3世紀の王宮として確定しない。","sourceKey":"taq","period":"3世紀・サーサーン朝","model":"courtyard"}],"npcs":[{"id":"gym_ctes","x":12,"y":4,"role":"gym","nodeId":"ctesiphon","sprite":"sasanian_scholar","voice":"Charon","name":"クテシフォンの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_ctes","x":5,"y":4,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"},{"id":"npc_pattig","x":5,"y":6,"role":"talk","sprite":"pattig","voice":"Orus","name":"教師パッティーグ","look":{"props":["scroll","satchel"]},"line":"アッダー、巻物のこちらの端を持ってくれ。師マニが西へ遣わすのは、教師の私と、司教の君だ。出立の前に、二人で読み合わせよう。","sourceKey":"adda"}],"localMap":{"revision":2,"northUp":true,"note":"ティグリス川の両岸の複合都市と西岸のヴェー・アルダシールを模式化。河道・囲郭の輪郭は3世紀の実測復元ではありません。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["ティグリス両岸","西岸の囲郭都市","住宅・作業街区"]}},"kirkuk":{"id":"kirkuk","mapKey":"kirkuk","battleBg":"orient","cityNodeId":"kirkuk","badgeType":"261／262年の記事","title":"12. カルハー／キルクーク","sub":"テルと河川と都市の略図","theme":"mesopotamia","wildPool":["kirkuk_ascetic","elchasaite"],"lights":[{"x":7.5,"y":1.8,"r":130,"color":"255,210,120"},{"x":13,"y":6.5,"r":100,"color":"255,190,95"}],"hint":"ハーサ川に接するテルという地形を参照。河道の画面上の位置・丘上の街区は仮配置で、3世紀の市街平面は未確定です。 ◇ で資料、★ で問いを確認。","exits":{"down":{"target":"ctesiphon","x":5,"y":1},"left":{"target":"route_euphrates","x":14,"y":2}},"grid":["~~RRRRRRRRRRRRRR","~~...#L..##....R","~~...#...##.##.R","~~...#......##.R","~~.............R","<.=............R","~~...........L.R","~~.G.##..##....R","~~.G...........R","~~.....v.......R","~~RRRRRRRRRRRRRR"],"landmarks":[{"id":"lm_kirkuk_citadel","x":6,"y":1,"label":"年代記のAddai","desc":"マニ教の伝播には複数の復元説がある。経由地、時期、人物名の同定を史料ごとに検討する。","sourceKey":"mission","period":"261／262年の記事","model":"archive"},{"id":"lm_kirkuk_syr","x":13,"y":6,"label":"人物名の比定","desc":"マニ教の伝播には複数の復元説がある。経由地、時期、人物名の同定を史料ごとに検討する。","sourceKey":"mission","period":"261／262年の記事","model":"archive"}],"npcs":[{"id":"gym_kirkuk","x":8,"y":2,"role":"gym","nodeId":"kirkuk","sprite":"sasanian_scholar","voice":"Orus","name":"カルハー／キルクークの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_kirkuk","x":10,"y":6,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"},{"id":"chest_kirkuk","x":14,"y":5,"role":"chest","item":"epistle","amount":2,"name":"調査補給","line":"調査用アイテムを受け取りました。"}],"localMap":{"revision":2,"northUp":true,"note":"ハーサ川に接するテルという地形を参照。河道の画面上の位置・丘上の街区は仮配置で、3世紀の市街平面は未確定です。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["テルと河川","地域比較の住宅"],"uncertain":["河道の位置","3世紀街区全体"]}},"route_euphrates":{"id":"route_euphrates","mapKey":"route_euphrates","battleBg":"orient","cityNodeId":"dura","badgeType":"探索用の接続エリア","title":"第1街道：ユーフラテス葦原隊商路","sub":"調査地点をつなぐ探索エリア","theme":"mesopotamia","wildPool":["elchasaite","dura_soldier","kirkuk_ascetic"],"lights":[{"x":9.5,"y":3.5,"r":120,"color":"255,215,130"}],"hint":"画面内の移動経路はゲーム用の接続です。アッダーの確定した旅程を示していません。","exits":{"right":{"target":"ctesiphon","x":1,"y":5},"left":{"target":"dura","x":13,"y":2}},"grid":["~~~~~~######....","~~~~~~..GGG....#","~~~~~...GGG....>","#.......GGG....#","#..............>","#....GG........#","<....GG...~~~~~~","#.........~~~~~~","#..GGG...~~~~~~~","#..GGG..~~~~~~~~","########~~~~~~~~"],"landmarks":[],"npcs":[{"id":"tr_euph_1","x":8,"y":5,"role":"trainer","range":3,"speciesId":"elchasaite","sprite":"greek_philosopher","lv":6,"voice":"Puck","name":"旅路の案内役","line":"資料を振り返る問いに挑戦しよう。"},{"id":"chest_euph_1","x":3,"y":8,"role":"chest","item":"potion","amount":2,"name":"調査補給","line":"調査用アイテムを受け取りました。"}]},"dura":{"id":"dura","mapKey":"dura","battleBg":"orient","cityNodeId":"dura","badgeType":"244／245〜256年ごろ","title":"11. ドゥラ・エウロポス","sub":"西の防壁と都市の略図","theme":"levant","wildPool":["dura_soldier","elchasaite"],"lights":[{"x":3.2,"y":2.2,"r":85,"color":"255,180,90"},{"x":3.2,"y":5.2,"r":95,"color":"235,140,255"},{"x":3.2,"y":8.2,"r":85,"color":"255,210,120"}],"hint":"西側の防壁・住宅改造の宗教施設、矩形街区、東側のユーフラテス河岸の崖を参照。256年ごろの陥落以前を模式化。 ◇ で資料、★ で問いを確認。","exits":{"right":{"target":"route_euphrates","x":1,"y":6},"left":{"target":"route_syria","x":14,"y":4}},"grid":["WWWWWWWWWWWWWWWW","W#...###..##...W","W#.L...........>","W#...##...##..~~","W....###..##..~~","<.L...........~~","W#...###..#.L.~~","W#............~~","W..L..........~~","W#...###..##..~~","WWWWWWWWWWWWWW~~"],"landmarks":[{"id":"lm_dura_mithras","x":3,"y":2,"label":"宗教施設の発掘","desc":"256年ごろの陥落と放棄以前の都市資料。宗教施設の遺構と壁画が残る。","sourceKey":"dura","period":"244／245〜256年ごろ","model":"courtyard"},{"id":"lm_dura_synagogue","x":2,"y":5,"label":"シナゴーグ壁画","relicId":"dura_pigment","desc":"シナゴーグの改築・装飾は244／245年の銘文で年代づけられる。","sourceKey":"synagogue","period":"244／245〜256年ごろ","model":"courtyard"},{"id":"lm_dura_church","x":3,"y":8,"label":"キリスト教施設","desc":"キリスト教施設は住居を改造した建物。壁画のある洗礼室が発掘された。","sourceKey":"church","period":"244／245〜256年ごろ","model":"courtyard"},{"id":"lm_dura_cliff","x":12,"y":6,"label":"陥落と保存","desc":"256年ごろの陥落と放棄以前の都市資料。宗教施設の遺構と壁画が残る。","sourceKey":"dura","period":"244／245〜256年ごろ","model":"courtyard"}],"npcs":[{"id":"gym_dura","x":7,"y":3,"role":"gym","nodeId":"dura","sprite":"roman_centurion","voice":"Fenrir","name":"ドゥラ・エウロポスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_dura","x":9,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"西側の防壁・住宅改造の宗教施設、矩形街区、東側のユーフラテス河岸の崖を参照。256年ごろの陥落以前を模式化。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["西の防壁","直交街路","東の河岸と崖"]}},"route_syria":{"id":"route_syria","mapKey":"route_desert","battleBg":"orient","cityNodeId":"palmyra","badgeType":"探索用の接続エリア","title":"第2街道：シリア砂漠キャラバン路","sub":"調査地点をつなぐ探索エリア","theme":"desert","wildPool":["palmyra_trader","dura_soldier"],"lights":[{"x":5.5,"y":4.8,"r":120,"color":"120,230,255"}],"hint":"画面内の移動経路はゲーム用の接続です。アッダーの確定した旅程を示していません。","exits":{"right":{"target":"dura","x":1,"y":5},"left":{"target":"palmyra","x":14,"y":5}},"grid":["################","#,SSSS......SSS#","#,SSSS.........#","#..............>","#...~~~........>","#...~~~........#","#..............#","<....SSSS......#","<....SSSS......#","#..............#","################"],"landmarks":[],"npcs":[{"id":"tr_syria_1","x":9,"y":6,"role":"trainer","range":3,"speciesId":"palmyra_trader","sprite":"roman_centurion","lv":9,"voice":"Fenrir","name":"旅路の案内役","line":"資料を振り返る問いに挑戦しよう。"}]},"palmyra":{"id":"palmyra","mapKey":"palmyra","battleBg":"orient","cityNodeId":"palmyra","badgeType":"1〜3世紀の資料","title":"10. タドモル／パルミラ","sub":"列柱道路と都市の略図","theme":"desert","wildPool":["palmyra_trader","hermetic_sage"],"lights":[{"x":8,"y":4.2,"r":130,"color":"255,210,125"},{"x":13.8,"y":4,"r":110,"color":"240,150,255"}],"hint":"列柱道路を主軸に、東側のベル神殿域とオアシスの関係を参照。泉・家屋・各資料地点は模式的な配置です。 ◇ で資料、★ で問いを確認。","exits":{"right":{"target":"route_syria","x":1,"y":7},"down":{"target":"myoshormos","x":5,"y":1},"left":{"target":"pelusium","x":13,"y":4}},"grid":["RRRRRRRRRRRRRRRR","RS##SS###S##SSSR","RS##SS###S##SSSR","RSSSS.SSSSSSSSSR","R.......L....L.R","<..............>","R...........GGGR","RSSSSSSSSSSSGGGR","RS##SSS###SSLGGR","RS##SSS.##SSGGGR","RRRRRRRvRRRRRRRR"],"landmarks":[{"id":"lm_pal_tetra","x":8,"y":4,"label":"葬送肖像の資料","desc":"葬送浮彫に家族像とパルミラ・アラム語の銘文が残る。","sourceKey":"relief","period":"1〜3世紀の資料","model":"archive"},{"id":"lm_pal_bel","x":13,"y":4,"label":"宴会のテッセラ","relicId":"palmyra_tessera","desc":"祭祀後の宴会に使われた参加券。ここでは収蔵品の資料を手帳に記録する。","sourceKey":"tessera","period":"1〜3世紀の資料","model":"archive"},{"id":"lm_pal_efqa","x":12,"y":8,"label":"ナフシャーの伝承","desc":"宣教史が伝えるアッダーとパッティーグの活動を読む。記録にある人物関係から旅の背景を確かめる。","sourceKey":"adda","period":"1〜3世紀の資料","model":"archive"}],"npcs":[{"id":"gym_palmyra","x":5,"y":3,"role":"gym","nodeId":"palmyra","sprite":"palmyra_noble","voice":"Kore","name":"タドモル／パルミラの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_palmyra","x":4,"y":6,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"列柱道路を主軸に、東側のベル神殿域とオアシスの関係を参照。泉・家屋・各資料地点は模式的な配置です。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["列柱道路","東側の神域とオアシス"]}},"myoshormos":{"id":"myoshormos","mapKey":"myoshormos","battleBg":"egypt","cityNodeId":"myoshormos","badgeType":"3世紀前半までの資料","title":"8. ミュオス・ホルモス","sub":"潟湖と都市の略図","theme":"redsea","wildPool":["blemmyes_scout","palmyra_trader"],"lights":[{"x":11.5,"y":5,"r":130,"color":"125,235,255"}],"hint":"紅海岸の浅い潟湖・砂州・内陸への道を参照。3世紀前半の衰退と中葉までの放棄を考慮し、少数の建物で表現。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"palmyra","x":7,"y":9},"down":{"target":"elephantine","x":7,"y":2},"left":{"target":"panopolis","x":14,"y":5}},"grid":["RRRR^RRRR~~~~~~~","RSSS.SSSS~~~~RR~","RS##SS#SS~~~~RR~","RSSSSS#.S~~~~RR~","<.SSSSSS==L=~~~~","RSSSSSSS====~~~~","RSSSSSS.S~~~~RR~","RSS##SSSS~~~~RR~","RSSSSSSSS~~~~RR~","RSSS.SSSS~~~~RR~","RRRRvRRRR~~~~~~~"],"landmarks":[{"id":"lm_myos_pier","x":10,"y":4,"label":"港の縮小と放棄","desc":"港の活動は2世紀後半から縮小。3世紀の居住証拠は限られる。","sourceKey":"myos","period":"3世紀前半までの資料","model":"archive"}],"npcs":[{"id":"gym_myos","x":7,"y":3,"role":"gym","nodeId":"myoshormos","sprite":"roman_centurion","voice":"Fenrir","name":"ミュオス・ホルモスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_myos","x":7,"y":6,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"紅海岸の浅い潟湖・砂州・内陸への道を参照。3世紀前半の衰退と中葉までの放棄を考慮し、少数の建物で表現。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["潟湖","砂州と狭い水路","乾燥した内陸"]}},"elephantine":{"id":"elephantine","mapKey":"elephantine","battleBg":"egypt","cityNodeId":"elephantine","badgeType":"ローマ期を含む遺跡","title":"7. エレファンティネ","sub":"ナイルの島と都市の略図","theme":"egypt_delta","wildPool":["blemmyes_scout","memphis_embalmer"],"lights":[{"x":12.2,"y":5.2,"r":105,"color":"235,145,255"},{"x":7.5,"y":4,"r":120,"color":"255,215,120"}],"hint":"四周のナイル、北側の住宅域、南側のクヌム神域、東の河岸施設を参照。フィラエは別の島として資料上で区別。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"panopolis","x":7,"y":9}},"grid":["~~~~~~~^~~~~~~~~","~~~~~......~~~~~","~~~~.##..##.~~~~","~~~~........~~~~","~~~.#.....#..~~~","~~~..........~~~","~~~..L..L...L~~~","~~~.#.L..L...~~~","~~~~........~~~~","~~~~~~RRRR~~~~~~","~~~~~~~~~~~~~~~~"],"landmarks":[{"id":"lm_ele_nilometer","x":12,"y":6,"label":"ナイロメーター","relicId":"nilometer_stone","desc":"エレファンティネの神殿とナイルの水位観測施設を調べる。","sourceKey":"elephantine","period":"ローマ期を含む遺跡","model":"archive"},{"id":"lm_ele_khnum","x":8,"y":6,"label":"クヌム神殿","desc":"エレファンティネの神殿とナイルの水位観測施設を調べる。","sourceKey":"elephantine","period":"ローマ期を含む遺跡","model":"temple"},{"id":"lm_ele_aramaic","x":5,"y":6,"label":"島と交易","desc":"エレファンティネの神殿とナイルの水位観測施設を調べる。","sourceKey":"elephantine","period":"ローマ期を含む遺跡","model":"archive"},{"id":"lm_ele_philae","x":9,"y":7,"label":"島外の比較資料：フィラエ","desc":"フィラエはエレファンティネから上流に位置する別の島。ここは島外の神殿・碑文を読む比較資料の地点であり、エレファンティネの建物として配置していない。","sourceKey":"elephantine","period":"ローマ期を含む遺跡","model":"archive"},{"id":"lm_ele_arch","x":6,"y":7,"label":"島の地理","desc":"エレファンティネの神殿とナイルの水位観測施設を調べる。","sourceKey":"elephantine","period":"ローマ期を含む遺跡","model":"archive"}],"npcs":[{"id":"gym_elephantine","x":7,"y":3,"role":"gym","nodeId":"elephantine","sprite":"egyptian_priest","voice":"Charon","name":"エレファンティネの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_elephantine","x":11,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"四周のナイル、北側の住宅域、南側のクヌム神域、東の河岸施設を参照。フィラエは別の島として資料上で区別。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["ナイルの島","北の住宅域","南の神域","河岸階段"]}},"panopolis":{"id":"panopolis","mapKey":"panopolis","battleBg":"egypt","cityNodeId":"panopolis","badgeType":"300年ごろの著作","title":"6. パノポリス","sub":"ナイル東岸と都市の略図","theme":"egypt_temple","wildPool":["panopolis_alchemist","pappos_thomas"],"lights":[{"x":12.2,"y":7.3,"r":125,"color":"255,140,55"},{"x":7.5,"y":2.5,"r":115,"color":"255,220,140"}],"hint":"西のナイルと東岸の町、ミン神域とそのアプローチを参照。現代市街下の古代街路を再現したものではありません。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"lycopolis","x":7,"y":9},"right":{"target":"myoshormos","x":2,"y":5},"down":{"target":"elephantine","x":7,"y":2}},"grid":["~~RRRRRR^RRRRRRR","~~..##...#.....R","~~..##.L##..L..R","~~.............R","~~.GG......##..R","~~.GG..........>","~~.............R","~~..##......L..R","~~..##..##.....R","~~.............R","~~RRRRRvRRRRRRRR"],"landmarks":[{"id":"lm_pan_min","x":7,"y":2,"label":"著者と年代","desc":"300年ごろの錬金術著作。著者の表象を読み、超自然現象の実証と混同しない。","sourceKey":"zosimos","period":"300年ごろの著作","model":"archive"},{"id":"lm_pan_linen","x":12,"y":2,"label":"錬金術の表象","desc":"300年ごろの錬金術著作。著者の表象を読み、超自然現象の実証と混同しない。","sourceKey":"zosimos","period":"300年ごろの著作","model":"archive"},{"id":"lm_pan_zosimos","x":12,"y":7,"label":"ゾシモスの著作","relicId":"zosimos_alembic","desc":"300年ごろの錬金術著作。著者の表象を読み、超自然現象の実証と混同しない。","sourceKey":"zosimos","period":"300年ごろの著作","model":"archive"}],"npcs":[{"id":"gym_panopolis","x":10,"y":7,"role":"gym","nodeId":"panopolis","sprite":"oasis_healer","voice":"Puck","name":"パノポリスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_panopolis","x":9,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"西のナイルと東岸の町、ミン神域とそのアプローチを参照。現代市街下の古代街路を再現したものではありません。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["ナイル東岸","神域へのアプローチ"],"uncertain":["市街の平面"]}},"lycopolis":{"id":"lycopolis","mapKey":"lycopolis","battleBg":"egypt","cityNodeId":"lycopolis","badgeType":"300年ごろの史料","title":"5. リュコポリス","sub":"西の岩山と墓域と都市の略図","theme":"egypt_temple","wildPool":["pappos_thomas","narmouthis_scribe","panopolis_alchemist"],"lights":[{"x":8,"y":2.8,"r":130,"color":"210,235,255"},{"x":8,"y":7.8,"r":110,"color":"255,210,130"}],"hint":"西の石灰岩台地・墓域、氾濫原の町、東側のナイルを分けて表現。家屋や学習地点の位置は仮配置。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"narmouthis","x":8,"y":9},"right":{"target":"myoshormos","x":2,"y":5},"down":{"target":"panopolis","x":8,"y":1},"left":{"target":"route_oasis","x":14,"y":4}},"grid":["RRRRRR^RRRRRRR~~","RRRSS..#......~~","RRRSS...L.##..~~","RRRSS.....##..~~","RRRSS.........~~","<...........==.>","RRRSGG#.......~~","RRRSGG#.L.##..~~","RRRSGG....##..~~","RRRSS.........~~","RRRRRRvRRRRRRR~~"],"landmarks":[{"id":"lm_lyco_schole","x":8,"y":2,"label":"アレクサンドロスの反駁書","desc":"ギリシア語の反マニ教論を通して、エジプトの初期宣教を検討する。","sourceKey":"alexander","period":"300年ごろの史料","model":"archive"},{"id":"lm_lyco_l4","x":8,"y":7,"label":"コプト文字の資料","desc":"ギリシア文字とデモティック由来の文字が、エジプト語の表記に用いられる。","sourceKey":"coptic","period":"300年ごろの史料","model":"archive"}],"npcs":[{"id":"gym_lyco","x":7,"y":4,"role":"gym","nodeId":"lycopolis","sprite":"greek_philosopher","voice":"Charon","name":"リュコポリスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_lyco","x":11,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"西の石灰岩台地・墓域、氾濫原の町、東側のナイルを分けて表現。家屋や学習地点の位置は仮配置。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["西の岩山と墓域","氾濫原","ナイル"]}},"route_oasis":{"id":"route_oasis","mapKey":"route_desert","battleBg":"egypt","cityNodeId":"kellis","badgeType":"探索用の接続エリア","title":"第3街道：リビア西方砂漠・大オアシス路","sub":"調査地点をつなぐ探索エリア","theme":"desert","wildPool":["kellis_weaver","blemmyes_scout"],"lights":[{"x":5.5,"y":4.8,"r":125,"color":"110,240,230"}],"hint":"画面内の移動経路はゲーム用の接続です。アッダーの確定した旅程を示していません。","exits":{"right":{"target":"lycopolis","x":1,"y":5},"left":{"target":"kellis","x":14,"y":6}},"grid":["################","#,SSSS......SSS#","#,SSSS.........#","#..............>","#...~~~........>","#...~~~........#","#..............#","<....SSSS......#","<....SSSS......#","#..............#","################"],"landmarks":[],"npcs":[{"id":"tr_oasis_1","x":9,"y":6,"role":"trainer","range":3,"speciesId":"kellis_weaver","sprite":"palmyra_noble","lv":19,"voice":"Kore","name":"旅路の案内役","line":"資料を振り返る問いに挑戦しよう。"},{"id":"chest_oasis_1","x":4,"y":8,"role":"chest","item":"epistle","amount":3,"name":"調査補給","line":"調査用アイテムを受け取りました。"}]},"kellis":{"id":"kellis","mapKey":"kellis","battleBg":"egypt","cityNodeId":"kellis","badgeType":"4世紀の比較資料","title":"4. ケリス","sub":"内陸の集落と都市の略図","theme":"desert","wildPool":["kellis_weaver","pappos_thomas"],"lights":[{"x":2.5,"y":4,"r":110,"color":"255,205,115"},{"x":13,"y":4.2,"r":110,"color":"255,220,150"}],"hint":"内陸オアシスの集落として、大きな水面を撤去。西側の神域、井戸・貯蔵施設、中庭住宅、周辺の栽培地を模式化。 ◇ で資料、★ で問いを確認。","exits":{"right":{"target":"route_oasis","x":1,"y":7}},"grid":["RRRRRRRRRRRRRRRR","RSSSSSSSSSSSSSSR","R.###....##.##.R","R........##....R","R..L.....L..L..R","R.##...........R","R.....##..L##..>","R..............R","RSGGGGGSS##SSSSR","RSGGGGGSSSSSSSSR","RRRRRRRRRRRRRRRR"],"landmarks":[{"id":"lm_kel_tutu","x":3,"y":4,"label":"トゥトゥ神殿","desc":"ローマ期ケリスのトゥトゥ神殿。石造の聖所や列柱を備えていた。","sourceKey":"tutu","period":"4世紀の比較資料","model":"temple"},{"id":"lm_kel_house3","x":9,"y":4,"label":"2号住居の木板冊子","desc":"1〜3号住居の発掘資料。イソクラテスの木板冊子は2号住居から出土した。","sourceKey":"houses","period":"4世紀の比較資料","model":"courtyard"},{"id":"lm_kel_church","x":12,"y":4,"label":"4世紀の共同体","desc":"4世紀のケリスを扱う比較資料。3世紀の旅程とは年代を区別して読む。","sourceKey":"kellis","period":"4世紀の比較資料","model":"courtyard"},{"id":"lm_kel_loom","x":10,"y":6,"label":"住居と出土品","desc":"1〜3号住居の発掘資料。イソクラテスの木板冊子は2号住居から出土した。","sourceKey":"houses","period":"4世紀の比較資料","model":"courtyard"}],"npcs":[{"id":"gym_kellis","x":3,"y":6,"role":"gym","nodeId":"kellis","sprite":"palmyra_noble","voice":"Aoede","name":"ケリスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_kellis","x":8,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"内陸オアシスの集落として、大きな水面を撤去。西側の神域、井戸・貯蔵施設、中庭住宅、周辺の栽培地を模式化。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["内陸の集落","神域と井戸","中庭住宅","栽培地"]}},"narmouthis":{"id":"narmouthis","mapKey":"narmouthis","battleBg":"egypt","cityNodeId":"narmouthis","badgeType":"神殿遺構／400年ごろの写本","title":"3. ナルムティス","sub":"南北の神域・参道と都市の略図","theme":"egypt_delta","wildPool":["narmouthis_scribe","memphis_embalmer"],"lights":[{"x":8.5,"y":2.5,"r":120,"color":"100,240,230"},{"x":3,"y":9,"r":95,"color":"235,140,255"}],"hint":"北の神殿・柱廊側から南へ延びるドロモスを主軸とし、住宅街区をその両側に置く。大きな市内河川は描かない。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"memphis","x":7,"y":9},"down":{"target":"lycopolis","x":6,"y":1}},"grid":["RRRRRR^RRRRRRRRR","R...##...##....R","R...##...L#....R","R......L.......R","R.##......##...R","R.##......##...R","R..............R","R.##......##GGGR","R.........##GGGR","R..L........GGGR","RRRRRRvRRRRRRRRR"],"landmarks":[{"id":"lm_narm_croc","x":9,"y":2,"label":"レネヌテトとソベク","desc":"レネヌテトとソベクの神殿。中王国の建物にプトレマイオス・ローマ期の増築がある。","sourceKey":"madi","period":"神殿遺構／400年ごろの写本","model":"archive"},{"id":"lm_narm_ostraca","x":7,"y":3,"label":"神殿の増築","desc":"レネヌテトとソベクの神殿。中王国の建物にプトレマイオス・ローマ期の増築がある。","sourceKey":"madi","period":"神殿遺構／400年ごろの写本","model":"temple"},{"id":"lm_narm_codices","x":3,"y":9,"label":"ケファライア写本","relicId":"madi_codex_jar","desc":"400年ごろのコプト語写本が、初期マニ教の教説と伝承を保存する。","sourceKey":"kephalaia","period":"神殿遺構／400年ごろの写本","model":"archive"}],"npcs":[{"id":"gym_narm","x":4,"y":3,"role":"gym","nodeId":"narmouthis","sprite":"egyptian_priest","voice":"Orus","name":"ナルムティスの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_narm","x":8,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"北の神殿・柱廊側から南へ延びるドロモスを主軸とし、住宅街区をその両側に置く。大きな市内河川は描かない。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["南北の神域・参道","両側の街区","周辺の耕地"]}},"memphis":{"id":"memphis","mapKey":"memphis","battleBg":"egypt","cityNodeId":"memphis","badgeType":"古王国・前196年の比較資料","title":"2. メンフィス／サッカラ","sub":"西方のサッカラ墓域と都市の略図","theme":"egypt_temple","wildPool":["memphis_embalmer","serapis_acolyte"],"lights":[{"x":4.5,"y":4.5,"r":125,"color":"240,150,255"},{"x":9.5,"y":4.2,"r":120,"color":"255,215,125"}],"hint":"西の砂漠台地のサッカラと、東寄りの河谷のメンフィスを空間的に分離。ピラミッドは既に古い墓域の記念物。 ◇ で資料、★ で問いを確認。","exits":{"up":{"target":"alexandria","x":9,"y":9},"right":{"target":"pelusium","x":10,"y":9},"down":{"target":"narmouthis","x":7,"y":1}},"grid":["RRRRR.^......~~~","RSSSS...##.#.~~~","RSLSS...##.#.~~~","RSSSS........~~~","RSSSS...L.L..~~~","RSSSS.......==.>","RSSSSG....##.~~~","RSSSSGG...##.~~~","RSSSSGG##....~~~","RSSSSG.......~~~","RRRRR.v......~~~"],"landmarks":[{"id":"lm_mem_saqqara","x":2,"y":2,"label":"ジェセルの階段ピラミッド","desc":"メンフィスと墓域サッカラの資料。ジェセルの階段ピラミッドは古王国の遺構。","sourceKey":"memphis","period":"古王国・前196年の比較資料","model":"pyramid"},{"id":"lm_mem_ptah","x":8,"y":4,"label":"ロゼッタ碑文の資料","relicId":"memphis_stela","desc":"前196年のメンフィス勅令。三文字体系・二言語の碑文資料を読む。","sourceKey":"rosetta","period":"古王国・前196年の比較資料","model":"archive"},{"id":"lm_mem_colossus","x":10,"y":4,"label":"メンフィスと墓域","desc":"メンフィスと墓域サッカラの資料。ジェセルの階段ピラミッドは古王国の遺構。","sourceKey":"memphis","period":"古王国・前196年の比較資料","model":"archive"}],"npcs":[{"id":"gym_memphis","x":9,"y":4,"role":"gym","nodeId":"memphis","sprite":"egyptian_priest","voice":"Charon","name":"メンフィス／サッカラの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_memphis","x":6,"y":6,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"西の砂漠台地のサッカラと、東寄りの河谷のメンフィスを空間的に分離。ピラミッドは既に古い墓域の記念物。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["西方のサッカラ墓域","河谷の都市","ナイル"]}},"pelusium":{"id":"pelusium","mapKey":"pelusium","battleBg":"egypt","cityNodeId":"pelusium","badgeType":"2〜3世紀を中心に参照","title":"9. ペルシウム","sub":"北の海と都市の略図","theme":"egypt_delta","wildPool":["delta_customs","serapis_acolyte"],"lights":[{"x":9,"y":2.5,"r":120,"color":"255,200,110"}],"hint":"地中海側の海面とデルタ支流・湿地、低地の港町を分けて表現。河口位置・輪郭は模式化し、6世紀の要塞は置かない。 ◇ で資料、★ で問いを確認。","exits":{"left":{"target":"alexandria","x":14,"y":6},"down":{"target":"memphis","x":12,"y":5},"right":{"target":"palmyra","x":1,"y":5}},"grid":["~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~","~~~............R","~~~~..##..##...R","~~~~...........>","~~~~...........R","~~~~.L.........R","<.==.........#.R","~~~GG.##.....#.R","~~~GG..........R","~~~RRRRRRRvRRRRR"],"landmarks":[{"id":"lm_pel_fort","x":5,"y":6,"label":"2〜3世紀の劇場","desc":"劇場は2〜3世紀に位置づけられる。現在の大城塞は6世紀の遺構。","sourceKey":"pelusium","period":"2〜3世紀を中心に参照","model":"theatre"}],"npcs":[{"id":"gym_pel","x":9,"y":3,"role":"gym","nodeId":"pelusium","sprite":"roman_centurion","voice":"Fenrir","name":"ペルシウムの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_pel","x":11,"y":6,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"}],"localMap":{"revision":2,"northUp":true,"note":"地中海側の海面とデルタ支流・湿地、低地の港町を分けて表現。河口位置・輪郭は模式化し、6世紀の要塞は置かない。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["北の海","デルタ支流と湿地","小劇場"]}},"alexandria":{"id":"alexandria","mapKey":"alexandria","battleBg":"egypt","cityNodeId":"alexandria","badgeType":"ヘレニズム・ローマ期","title":"1. アレクサンドリア","sub":"ファロス島と都市の略図","theme":"alexandria","wildPool":["hermetic_sage","serapis_acolyte"],"lights":[{"x":12.2,"y":0.9,"r":150,"color":"255,235,130"},{"x":2.5,"y":7.2,"r":120,"color":"190,220,255"}],"hint":"北のファロス島と本土の間に二つの海港を置き、堤道で分ける。南のマレオティス湖は海港と別の水域。市街は直交する街路で模式化。 ◇ で資料、★ で問いを確認。","exits":{"right":{"target":"pelusium","x":1,"y":7},"down":{"target":"memphis","x":7,"y":1}},"grid":["~~~SSSSSSSSS~~~~","~~~........L~~~~","~~~~~~=~~~~~~~~~","~~~~~~=~~~~~~~~~",".......L........",".##.#....L......","...............>","..L...##....##..",".##.............","~~~~~~~~~.~~~~~~","~~~~~~~~~v~~~~~~"],"landmarks":[{"id":"lm_alex_pharos","x":11,"y":1,"label":"ファロス大灯台の史料","relicId":"pharos_mirror","desc":"ストラボンなどの古典史料が、ファロス島の高い塔について記述する。","sourceKey":"pharos","period":"ヘレニズム・ローマ期","model":"pharos"},{"id":"lm_alex_canopus","x":7,"y":4,"label":"島とヘプタスタディオン","desc":"ファロス島と本土を結ぶ堤道、東西の港、航行の目印となる灯台を調べる。","sourceKey":"harbours","period":"ヘレニズム・ローマ期","model":"archive"},{"id":"lm_alex_museion","x":9,"y":5,"label":"西方宣教史","desc":"宣教史が伝えるアッダーとパッティーグの活動を読む。記録にある人物関係から旅の背景を確かめる。","sourceKey":"adda","period":"ヘレニズム・ローマ期","model":"archive"},{"id":"lm_alex_serapeum","x":2,"y":7,"label":"水中遺跡の調査","desc":"現代の水中発掘・記録が、灯台周辺の建築資料を検討する基礎となる。","sourceKey":"pharosarch","period":"ヘレニズム・ローマ期","model":"archive"}],"npcs":[{"id":"gym_alex","x":4,"y":7,"role":"gym","nodeId":"alexandria","sprite":"greek_philosopher","voice":"Charon","name":"アレクサンドリアの史料案内役","line":"この土地の資料に基づく3問に挑戦しよう。解答後に出典と解説を確認できます。"},{"id":"heal_alex","x":11,"y":5,"role":"healer","sprite":"oasis_healer","voice":"Aoede","name":"休憩所の案内役","line":"資料カードのHPと技能ポイントを回復しました。回復はゲーム上の仕組みです。"},{"id":"npc_alex_sailor","x":10,"y":8,"role":"talk","sprite":"pattig","voice":"Puck","name":"史料案内","line":"ファロス島と堤道、海港は都市の特徴。宣教史はアッダーのアレクサンドリア到達を伝える。","sourceKey":"pharos"}],"localMap":{"revision":2,"northUp":true,"note":"北のファロス島と本土の間に二つの海港を置き、堤道で分ける。南のマレオティス湖は海港と別の水域。市街は直交する街路で模式化。","limit":"地形と遺構の相対関係を参照した探索用略図。縮尺・街路幅・住宅配置は模式化。出入口の矢印は地域間移動の操作で、実在した門や旅程の証明ではありません。","features":["ファロス島","堤道と東西の海港","南のマレオティス湖","直交街路"]}}};

    const ROUTE_LINES = {"origin":{"color":"#f59e0b","label":"メソポタミア・シリアの関連地点","coords":[[33.0937,44.5807],[34.5624,38.2672]]},"south":{"color":"#fb7185","label":"紅海経由説（仮説・概略）","coords":[[34.5624,38.2672],[29.5267,34.9978],[26.1039,34.2811],[27.18,31.18],[31.1975,29.8925]]},"north":{"color":"#38bdf8","label":"北方陸路説（仮説・概略）","coords":[[34.5624,38.2672],[33.5138,36.2765],[31.5017,34.4668],[31.0417,32.545],[31.1975,29.8925]]},"oasis":{"color":"#34d399","label":"後代のオアシス資料との比較","coords":[[27.18,31.18],[25.85,30.45],[25.5158,29.0956]]}};

    const ANCIENT_RIVERS_GEO = [{"name":"ナイル川","coords":[[32.89,23.5],[32.89,24.09],[32.93,24.45],[32.88,24.98],[32.63,25.7],[32.73,26.17],[32.42,26.13],[32.24,26.05],[31.9,26.3],[31.7,26.55],[31.18,27.18],[30.86,27.8],[30.75,28.35],[31.1,29.05],[31.25,29.85],[31.22,30.04],[31.16,30.18],[30.8,30.6],[30.52,31.02],[30.37,31.43]]},{"name":"ナイル東部支流","coords":[[31.16,30.18],[31.47,30.63],[31.61,31.04],[31.82,31.43]]},{"name":"ペルシオン支流（概略）","reconstructed":true,"coords":[[31.16,30.18],[31.58,30.55],[31.98,30.78],[32.543345,31.040445]]},{"name":"ユーフラテス川","coords":[[38.0,37.5],[37.98,37.03],[38.22,36.72],[38.02,36.4],[38.58,35.95],[39.02,35.95],[39.57,35.78],[40.14,35.33],[40.727,34.747],[41.15,34.45],[42.4,34.04],[42.83,33.64],[43.32,33.42],[43.77,33.35],[44.24,32.66],[44.42,32.48],[44.6,32.0],[45.27,31.32],[46.25,31.03],[47.25,30.9]]},{"name":"ティグリス川","coords":[[42.48,37.5],[42.75,37.05],[43.13,36.34],[43.45,35.92],[43.29,35.45],[43.52,35.03],[43.68,34.6],[43.87,34.2],[44.11,33.85],[44.39,33.34],[44.5807,33.0937],[45.01,32.89],[45.82,32.5],[46.29,32.4],[47.15,31.84],[47.45,31.0]]},{"name":"ハーサ川（概略）","reconstructed":true,"coords":[[44.64,35.68],[44.3997,35.4669],[44.19,35.3]]}];

    const CODEX_ARTICLES = [{"title":"クテシフォン — 3世紀・サーサーン朝","tags":"クテシフォン ティグリス河畔の王都","body":"クテシフォンはサーサーン朝の王都。宣教史はヴェー・アルダシールからのアッダーらの派遣を伝える。 街区の配置と案内役はゲーム用の構成。マニの聖堂や本人の水晶印章の発見を史実として設定していない。","source":"Jens Kröger, “Ctesiphon”, Encyclopaedia Iranica (1993)","url":"https://www.iranicaonline.org/articles/ctesiphon/"},{"title":"カルハー／キルクーク — 261／262年の記事","tags":"カルハー／キルクーク 年代記の名をたどる","body":"キリスト教側の年代記にAddaiの活動記事がある。アッダーとの同一視と宣教年表には検討が伴う。 訪問順序は確定していない。画面内の文書室は史料案内のための配置。","source":"Werner Sundermann, “Manicheism V. Missionary Activity and Technique” (2009)","url":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/"},{"title":"ドゥラ・エウロポス — 244／245〜256年ごろ","tags":"ドゥラ・エウロポス 壁画が残した都市","body":"シナゴーグ、キリスト教施設、ミトラ神殿が出土。256年ごろの陥落前の資料を参照する。 アッダーの訪問は確認できない。建物は資料に即した種類を示す概略模型。","source":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity","url":"https://duraeuropos.artgallery.yale.edu/"},{"title":"タドモル／パルミラ — 1〜3世紀の資料","tags":"タドモル／パルミラ 肖像と宴会のトークン","body":"葬送浮彫や祭祀宴会のテッセラが、都市社会と宗教生活を伝える。 ナフシャーの記事はマニ教の宣教伝承。人物比定や年代に議論がある。","source":"The Metropolitan Museum of Art, Tessera, ca. 1st–2nd century AD","url":"https://www.metmuseum.org/art/collection/search/324430"},{"title":"ミュオス・ホルモス — 3世紀前半までの資料","tags":"ミュオス・ホルモス 紅海交易の変化","body":"ローマ期の紅海港。2世紀後半から活動が縮小し、3世紀半ばまでに放棄されたと研究される。 3世紀後半に繁栄する港として描かない。アッダーの上陸港は未確定。","source":"Brandon McDonald, “The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period”, JEA 110 (2024)","url":"https://doi.org/10.1177/03075133241273454"},{"title":"エレファンティネ — ローマ期を含む遺跡","tags":"エレファンティネ ナイルの水位を知る","body":"ナイルの島にクヌム・サテトの神殿遺構と水位観測施設が残る。 対岸シエネやフィラエは別地点。画面は島の調査地点をまとめた概略模型。","source":"エジプト観光考古省, Elephantine","url":"https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/"},{"title":"パノポリス — 300年ごろの著作","tags":"パノポリス ゾシモスの技術と思想","body":"ゾシモスの著作は、物質の操作と宗教・哲学的な浄化の表象を伝える。 実在の著者本人との対戦や工房の所在地を確定する設定を置いていない。","source":"Stanton J. Linden (ed.), The Alchemy Reader (2003), pp. 50–53","url":"https://doi.org/10.1017/CBO9781107050846.008"},{"title":"リュコポリス — 300年ごろの史料","tags":"リュコポリス 反駁書に残る宣教師","body":"アレクサンドロスのギリシア語反マニ教論は、初期のエジプト宣教を考える史料である。 学堂や翻訳室の所在地は未確認。人物の肖像と資料室はゲーム上の表現。","source":"Geo Widengren, “Alexander of Lycopolis”, Encyclopaedia Iranica (1985)","url":"https://www.iranicaonline.org/articles/alexander-of-lycopolis/"},{"title":"ケリス — 4世紀の比較資料","tags":"ケリス 手紙に残る暮らし","body":"ダフラ・オアシスの出土文書は、特に4世紀のマニ教徒の家族・経済・宗教生活を伝える。 この場面は後代資料の閲覧。アッダーの3世紀の訪問を再現したものではない。","source":"Håkon Fiane Teigen, The Manichaean Church in Kellis (2021)","url":"https://www.jstor.org/content/oa_chapter_monograph/10.1163/j.ctv1v7zbdj.11"},{"title":"ナルムティス — 神殿遺構／400年ごろの写本","tags":"ナルムティス 神殿と写本の時間差","body":"中王国以来の神殿には後代の増築がある。出土地名を共有するマニ教写本は、別の時代の資料。 七写本を収めた隠し壺の具体的な発見場面は設定しない。","source":"University of Pisa, Medinet Madi","url":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/"},{"title":"メンフィス／サッカラ — 古王国・前196年の比較資料","tags":"メンフィス／サッカラ 碑文が語る王と神官","body":"サッカラはメンフィスの墓域。前196年のメンフィス勅令はロゼッタ・ストーンに伝わる。 メンフィス市街とサッカラを縮約して配置。アッダーによる遺物取得は仮定しない。","source":"UNESCO World Heritage Centre, Memphis and its Necropolis","url":"https://whc.unesco.org/en/list/86/"},{"title":"ペルシウム — 2〜3世紀を中心に参照","tags":"ペルシウム 東デルタの港と劇場","body":"北西シナイの港湾都市。劇場は2〜3世紀とされ、目立つ城塞は6世紀の遺構。 6世紀城塞を3世紀の景観に移していない。街区は位置関係を縮約した概略模型。","source":"DEChriM / 4CARE, Tall al-Faramā (Pelousion), site 46","url":"https://4care-skos.mf.no/4care-sites/46/"},{"title":"アレクサンドリア — ヘレニズム・ローマ期","tags":"アレクサンドリア 西方宣教史の到達地","body":"ファロス島と堤道、海港は都市の特徴。宣教史はアッダーのアレクサンドリア到達を伝える。 建築の色・高さ・配置には推定がある。灯台の鏡片の発掘や宗教間の大評議会は設定しない。","source":"Centre d’Études Alexandrines, Ancient Sources","url":"https://pharos.cealex.org/documentary-resources/texts/ancient-sources/"}];

    // =========================================================================
    // 4. OPTIONAL BROWSER READ-ALOUD
    // =========================================================================
    let lastFieldSpeech={speaker:'調査案内',text:'印のある資料を調べてみましょう。',voice:'Orus'};
    let speechGeneration=0;
    function setVoiceIndicator(active){
      voiceSpeakingNow=Boolean(active);
      const el=document.getElementById('voiceActiveIndicator');if(!el)return;
      el.classList.toggle('hidden',!active);el.classList.toggle('inline-flex',!!active);
    }
    function stopCurrentSpeech(){
      speechGeneration++;
      try{window.speechSynthesis?.cancel();}catch{}
      setVoiceIndicator(false);
    }
    function availableJapaneseVoices(){
      try{return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^ja(?:-|$)/i.test(v.lang||''));}catch{return [];}
    }
    function renderBrowserVoiceControls(){
      const select=document.getElementById('browserVoiceSelect');if(!select)return;
      const selected=state.browserVoiceURI||'';select.replaceChildren();
      const auto=document.createElement('option');auto.value='';auto.textContent='端末の日本語音声を自動選択';select.appendChild(auto);
      availableJapaneseVoices().forEach(v=>{const o=document.createElement('option');o.value=v.voiceURI;o.textContent=v.name+(v.localService?'（端末内）':'');select.appendChild(o);});
      select.value=[...select.options].some(o=>o.value===selected)?selected:'';
      document.getElementById('voiceRateInput').value=String(state.voiceRate||1);
      document.getElementById('voiceEngineStatusText').textContent='speechSynthesis' in window?'端末・ブラウザの読み上げを使用します。音声によっては通信が必要です。':'このブラウザでは読み上げを利用できません。すべての台詞は画面で読めます。';
    }
    function saveBrowserVoiceSettings(){
      state.browserVoiceURI=String(document.getElementById('browserVoiceSelect').value||'').slice(0,500);
      const value=Number(document.getElementById('voiceRateInput').value);state.voiceRate=Number.isFinite(value)?Math.min(1.3,Math.max(.7,value)):1;
    }
    function speakDialogue(speaker,rawText,personaOverride){
      if(!state.voiceEnabled||!rawText||!('speechSynthesis' in window))return;
      const cleanText=String(rawText).replace(/[「」『』★👑💎🎨🪙🔥🪨🏺⚗🌊♥⚔✦]/g,'').trim();if(!cleanText)return;
      stopCurrentSpeech();const generation=speechGeneration;
      try{
        const utter=new SpeechSynthesisUtterance(cleanText),voices=availableJapaneseVoices();utter.lang='ja-JP';
        const selected=voices.find(v=>v.voiceURI===state.browserVoiceURI)||voices.find(v=>v.localService)||voices[0];if(selected)utter.voice=selected;
        utter.rate=state.voiceRate||1;utter.pitch=1;
        utter.onstart=()=>{if(generation===speechGeneration)setVoiceIndicator(true);};
        utter.onend=utter.onerror=()=>{if(generation===speechGeneration)setVoiceIndicator(false);};
        window.speechSynthesis.speak(utter);
      }catch{setVoiceIndicator(false);}
    }

    // =========================================================================
    // 5. GAME STATE & HELPERS
    // =========================================================================
    const STORAGE_KEY = "adda_manichaean_adventure_v5";

    function buildMember(speciesId, lv = 5) {
      const sp = DEX_SPECIES.find((s) => s.id === speciesId) || DEX_SPECIES[0];
      const maxHp = sp.baseHp + (lv - 1) * 12;
      return {
        uid: speciesId + "_" + Math.floor(Math.random() * 99999),
        speciesId: sp.id,
        name: sp.name,
        type: sp.type,
        portrait: sp.portrait,
        lv,
        exp: 0,
        nextExp: lv * 40,
        maxHp,
        hp: maxHp,
        moves: sp.moves.map((mId) => ({ id: mId, pp: MOVES_DB[mId].maxPp, maxPp: MOVES_DB[mId].maxPp }))
      };
    }

const STARTER_CHARACTER_ART={"red":"./assets/illustrations/410ab168fef42a73e973ffaf630ce3d8ddb668f3991407ecaa8c97b93670282c.webp","blue":"./assets/illustrations/f1239dbfcc823491fa75913fa57be96773be021caf7ba0cf0e04ed82c56afe5c.webp","green":"./assets/illustrations/1f005d1f52de3057bb5e5e29d1c08f24e6d2108cd5e836dd2754d1afdd0c5272.webp"};
// V9_STARTER_COMPANIONS: three mutually exclusive fictional travel companions.
// They are not the historical Pappos/Thomas mentioned elsewhere in the game.
const STARTER_COMPANIONS = Object.freeze([
 {id:'red',speciesId:'starter_red_pappos',name:'パッポス',label:'赤のパッポス',role:'マニ教信者',color:'#a74e43',portrait:'starter_red',sprite:'starter_red',trait:'正解で先頭のHP ＋8',description:'相手の話をよく聞き、旅の仲間を励ます。赤い上衣をまとったマニ教信者。',type:'詩篇',baseHp:108,moves:['thomasPsalm','apostolicTrad','gnosisDialectic','syriacExegesis']},
 {id:'blue',speciesId:'starter_blue_pappos',name:'パッポス',label:'青のパッポス',role:'哲学者',color:'#416e9a',portrait:'starter_blue',sprite:'starter_blue',trait:'ヒントの消費SPが半分',description:'言葉の意味と論拠を丁寧に確かめる哲学者。ヒントの消費はSP12から6に。序盤の無料ヒントはそのまま。',type:'釈義',baseHp:100,moves:['gnosisDialectic','syriacExegesis','apostolicTrad','thomasPsalm']},
 {id:'green',speciesId:'starter_green_pappos',name:'パッポス',label:'緑のパッポス',role:'科学者',color:'#568361',portrait:'starter_green',sprite:'starter_green',trait:'最大SP ＋10',description:'自然の観察と記録を大切にする、当時の自然研究者。緑の上衣をまとっている。',type:'図像',baseHp:104,moves:['gnosisDialectic','ardahangVision','syriacExegesis','thomasPsalm']}
]);
for(const c of STARTER_COMPANIONS)DEX_SPECIES.push({dexNo:DEX_SPECIES.length+1,id:c.speciesId,name:c.name,type:c.type,baseHp:c.baseHp,portrait:c.portrait,origin:'旅の友・創作人物',desc:c.label+'／'+c.role+'。'+c.description+' この人物、マニによる選択の場面、能力値はゲームのための創作です。史実のパッポスとは別人です。',moves:c.moves.slice(),sourceKey:'mission',starterId:c.id});
function getStarterCompanion(st=state){return STARTER_COMPANIONS.find(c=>c.id===st.starterCompanion)||null;}
function starterBySpecies(speciesId){return STARTER_COMPANIONS.find(c=>c.speciesId===speciesId)||null;}
function needsStarterChoice(){return !getStarterCompanion()&&!state.storyStarted&&!state.stepsTaken&&!state.clearedNodes.length;}
function starterMaxSophia(st=state){return (st.baseMaxSophia||60)+(st.relicsFound.includes('crystal_seal')?15:0)+(st.starterCompanion==='green'?10:0);}
function chooseStarterCompanion(id){
 const choice=STARTER_COMPANIONS.find(c=>c.id===id);if(!choice||getStarterCompanion())return false;
 // A user action chooses exactly one friend. Existing cards are never discarded.
 state.starterCompanion=choice.id;
 state.party=state.party.filter(m=>!starterBySpecies(m.speciesId));
 state.dexCaught=state.dexCaught.filter(s=>!starterBySpecies(s));
 state.dexCaught.push(choice.speciesId);
 if(state.party.length<6)state.party.splice(Math.min(1,state.party.length),0,buildMember(choice.speciesId,5));
 if(choice.id==='green')state.sophia=Math.min(starterMaxSophia(),state.sophia+10);
 renderHUD();renderFieldSidebars();saveState();return true;
}
function normaliseStarterSave(raw,st){
 const choice=STARTER_COMPANIONS.find(c=>c.id===raw.starterCompanion)||null;
 st.starterCompanion=choice?.id||null;
 let retained=false;
 st.party=st.party.filter(m=>{if(!starterBySpecies(m.speciesId))return true;if(!choice||m.speciesId!==choice.speciesId||retained)return false;retained=true;return true;});
 if(!st.party.length)st.party=[buildMember('mar_adda',5)];
 st.dexCaught=st.dexCaught.filter(id=>!starterBySpecies(id)||id===choice?.speciesId);
 for(const m of st.party)if(!st.dexCaught.includes(m.speciesId))st.dexCaught.push(m.speciesId);
 if(choice){
  if(!st.dexCaught.includes(choice.speciesId))st.dexCaught.push(choice.speciesId);
  if(!retained&&st.party.length<6)st.party.splice(Math.min(1,st.party.length),0,buildMember(choice.speciesId,5));
 }
}
function visibleDexSpecies(){const choice=getStarterCompanion();return DEX_SPECIES.filter(s=>!s.starterId||s.id===choice?.speciesId);}
function starterCorrectAnswerSupport(lead){
 if(state.starterCompanion!=='red'||!lead)return '';
 const healing=Math.min(8,lead.maxHp-lead.hp);if(healing<=0)return '';
 lead.hp+=healing;return ' ／ 赤のパッポスが支えた：HP ＋'+healing;
}
function preloadStarterCompanions(){
 for(const c of STARTER_COMPANIONS){const im=new Image();loadedSpriteImgs[c.sprite]={image:im,crop:[0,0,1,1]};im.onload=()=>{const url=characterPortraitUrl(c.sprite);if(url)PORTRAITS[c.portrait]=url;if(activeConversation?.descriptor.starterId===c.id)conversationDrawPortrait();};im.src=STARTER_CHARACTER_ART[c.id];}
}
function starterCompanionDescriptor(speciesId){
 const c=starterBySpecies(speciesId);if(!c)return null;
 return {person:'companion:'+c.speciesId,sceneId:'starter_'+c.id,starterId:c.id,name:c.name,role:c.label+'／'+c.role+'（創作）',sprite:c.sprite,place:'旅の仲間',sourceKey:'mission',opening:''};
}
const STARTER_CONVERSATIONS={
 red:{opening:'呼んでくれてありがとう。少し足を休めようか。僕はパッポス。困った時には、遠慮なく声をかけてくれ。',choices:[{id:'friend',label:'一緒に来てくれて、心強い',reply:'僕もだよ。ひとりでは考えが行き詰まることも、誰かに話すとほどけるからね。',trust:1},{id:'belief',label:'旅で大切にしたいことは？',reply:'伝えたいことがある時ほど、まず相手の話を聞きたい。知らない町の人にも、それぞれの暮らしがあるから。',trust:1},{id:'rest',label:'少し疲れてしまった',reply:'ここでひと息つこう。急いで答えを出さなくてもいい。落ち着いてから、また確かめればいいんだ。',trust:1}],closing:'また歩こう。次の道も、一緒に。'},
 blue:{opening:'私はパッポス。話したいことがあれば聞こう。答えを急がず、何を問うているのか、一緒に考えてみよう。',choices:[{id:'friend',label:'君の考え方を知りたい',reply:'言葉が同じでも、指しているものが違うことがある。だから、何を意味しているのか確かめるところから始めるんだ。',trust:1},{id:'doubt',label:'自分の答えに自信がない',reply:'それなら、根拠を一つずつ並べてみよう。まだ決められない、と言えることも大切だよ。',trust:1},{id:'journey',label:'この旅で何を見たい？',reply:'人がどんな問いを持って暮らしているのか知りたい。書物の中だけでは、気づけないことがあるだろう。',trust:1}],closing:'次の問いも、声に出してみてくれ。'},
 green:{opening:'パッポスだよ。今、見たものを書き留めていたところ。石や水や植物も、よく見ると違いがあるね。',choices:[{id:'friend',label:'一緒に観察してもいい？',reply:'もちろん。同じものを見ても、気づくところは違うからね。君に見えたことも教えてほしい。',trust:1},{id:'notes',label:'何を書き留めているの？',reply:'見た場所と、気づいた形や色を。記憶だけに頼ると、後で確かめたくなった時に困るんだ。',trust:1},{id:'unknown',label:'理由がわからない時は？',reply:'見えたことと、考えた理由を分けておく。まだ確かめていない部分は、そうわかるように残しておこう。',trust:1}],closing:'また何か見つけたら、一緒に確かめよう。'}
};
function openStarterCompanionTalk(){const c=getStarterCompanion();return c?openCompanionTalk(c.speciesId):false;}

for(const c of STARTER_COMPANIONS)PORTRAITS[c.portrait]=STARTER_CHARACTER_ART[c.id];

    function createInitialState() {
      return {
        currentTab: "field",
        starterCompanion: null,
        zoneId: "alexandria",
        px: 10,
        py: 7,
        pDir: "up",
        visitedZones: ["alexandria"],
        storyOrder: 5,
        discoveredLandmarks: [],
        relicsFound: [],
        defeatedTrainers: [],
        openedChests: [],
        selectedNodeId: "ctesiphon",
        clearedNodes: [],
        dexCaught: ["mar_adda", "mar_pattig", "ardahang_codex"],
        party: [
          buildMember("mar_adda", 5),
          buildMember("mar_pattig", 5),
          buildMember("ardahang_codex", 5)
        ],
        baseMaxSophia: 60,
        sophia: 60,
        items: { potion: 5, elixir: 3, epistle: 7 },
        wallet: {aureus:3,dinar:3}, coinRewards:[], houseAccepted:[], houseCompleted:[], roomFinds:[], innWork:null, interiorReturn:null,
        almsCharges: 3,
        lightParticles: 0,
        stepsTaken: 0,
        maniGuidance: null,
        graceSteps: 4,
        totalAnswered: 0,
        totalCorrect: 0,
        currentStreak: 0,
        maxStreak: 0,
        knowledge: 0,
        knowledgePoints: 0,
        readingHistory: [],
        prologuePage: '',
        prologueSeen: false,
        dialogueChoices: [],
        dialogueInstant: false,
        fieldStyle: "3d", fieldStyleVersion: 1,
        voiceEnabled: true,
        voiceVolume: 92,
        browserTtsFallback: false,
        voicePackVersion: 4,
        preferredVoice: "Orus",
        browserVoiceURI: "",
        voiceRate: 1,
        soundEnabled: true,
        bgmEnabled: true,
        bgmTrack: 'auto',
        bgmVolume: 70,
        mapMode: "vector",
        routeFilter: "both",
        battle: null
      };
    }

    let state = createInitialState();

    function getMaxSophia() {
      return starterMaxSophia();
    }

    function getLeadMember() {
      return state.party.find((m) => m.hp > 0) || state.party[0];
    }

    function healEntireParty() {
      state.party.forEach((m) => {
        m.hp = m.maxHp;
        m.moves.forEach((mv) => { mv.pp = mv.maxPp; });
      });
      state.sophia = getMaxSophia();
    }

    // =========================================================================
    // 6. ORIGINAL GAME SOUND DESIGN & MUSIC
    // =========================================================================
    let audioCtx = null;
    let bgmTimer = null;
    // Scheduling phase belongs to the active soundtrack, not to UI renders.
    let voiceSpeakingNow = false;

    function ensureAudio() {
      if (!state.soundEnabled && !state.bgmEnabled) return null;
      try {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === "suspended") audioCtx.resume()?.catch?.(()=>{});
        return audioCtx;
      } catch (e) { return null; }
    }

    // Short original interface accents with a soft low-pass envelope.
    function playPluckedNote(freq, startOffset = 0, dur = 0.42, vol = 0.07, wave = "triangle") {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now);
      sub.type = "sine";
      sub.frequency.setValueAtTime(freq * 0.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 3.8, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.3), now + dur);

      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      sub.start(now);
      osc.stop(now + dur + 0.03);
      sub.stop(now + dur + 0.03);
    }

    function playNotes(freqs, stepSec = 0.075, dur = 0.24, wave = "triangle") {
      if (!state.soundEnabled) return;
      freqs.forEach((f, i) => playPluckedNote(f, i * stepSec, dur, 0.035, wave));
    }

// Music from ancient notation (2026-12-09). Four pieces whose melodies survive in Greek musical notation, played by the
// game's own synthesiser like the other tracks (no recordings are used, so no recording rights are involved):
//  - The Oxyrhynchus hymn (P.Oxy. XV 1786), a Christian hymn on a papyrus of the end of the 3rd century. Only the part
//    whose notes survive is played; a gap of four beats stands for the lost notes in the middle. Notes and rhythm after
//    a modern transcription credited to Garrett Dunahugh (image "Oxyrhynus hymn fragment transcription.png"), which
//    lies a whole tone above the range F-f and the final G given for the hymn in the English Wikipedia article
//    "Oxyrhynchus hymn" (after Pöhlmann & West 2001 and McKinnon 2001); to be checked against Pöhlmann & West.
//  - Mesomedes, Hymn to the Sun (2nd century; the attribution to Mesomedes is not certain). Notes after Pöhlmann & West
//    (2001), barred in 2/4 after Landels (1999), as reproduced in the English Wikipedia article "Mesomedes" (image
//    "Mesomedes Hymn to the Sun.png").
//  - Prayer to Calliope and Apollo (2nd century, attributed to Mesomedes). After Landels (1999), p. 255, as reproduced
//    in the same article (image "Mesomedes Kalliopeia sopha.png").
//  - The Seikilos epitaph (stele from Tralles, 1st or 2nd century). After the transcription in the article "Seikilos
//    epitaph" of the English Wikipedia (LilyPond source).
//  - An instrumental piece of the Berlin papyrus P.Berol. 6870 (lines 20-22), a collection of vocal and instrumental
//    pieces from the Fayum, 2nd-3rd century. Pitches as the signs give them; the rhythm, which the signs leave
//    uncertain, after E. Pöhlmann, Denkmäler altgriechischer Musik (1970), no. 33.
//  - The Hurrian hymn h.6 from Ugarit (about 1400 BC), whose notation (string pairs with numbers) has no agreed reading.
//    It is played twice over, in two readings that differ only in the direction of the strings: string 1 lowest, as
//    was assumed before T. Krispijn's re-reading of the retuning text (1990), and string 1 highest, as after it (A. D.
//    Kilmer: the tuning nid qabli "C-C (ascending)" before 1990, "E-E (descending)" after it). The text of the notation
//    after E. Laroche, Ugaritica V (1968) 487, with the readings of M. Duchesne-Guillemin (1984, figs. 6 and 10) where
//    Laroche has x; the string pairs after the Old Babylonian tuning texts (Duchesne-Guillemin 1984, fig. 2). In both
//    readings the two strings of each pair sound together on the lyre and the number is taken as the number of
//    strokes, which are two of the several published views; the song itself is not played, since nothing tells which
//    note the voice took. These two tracks are not chosen by the scene; they play only when chosen in the menu.
// What is ours and not the sources': the speed, the instruments (a voice-like tone for the song, a plucked string an
// octave below for the lyre, on the longer notes, as heterophony), the lyre alone on every second repeat of the
// Mesomedes hymns and of the Seikilos song, the lower voice on every second repeat of the Oxyrhynchus hymn, the
// length of its gap, the pause before each repeat, the pitch level of the Hurrian lyre, a stroke a beat, and the
// silent beat for the illegible word of its first line. Pitches are kept as transcribed, except the Oxyrhynchus hymn, raised two octaves into the
// range of the game's other tracks.
// Melodies are written as "pitch:length" (MIDI note number, length in units: eighths, or sixteenths where unit is 2),
// "r:n" for a rest, "|" for a bar line. In the arrays a number starts a note, null holds it, -1 is silence.
function mhAncientExpand(src, unit) {
  const out = [];
  for (const tok of src.trim().split(/\s+/)) {
    if (tok === '|') continue;
    const [a, b] = tok.split(':'), n = Math.round(parseFloat(b) * unit);
    if (a === 'r') { for (let i = 0; i < n; i++) out.push(-1); }
    else { out.push(+a); for (let i = 1; i < n; i++) out.push(null); }
  }
  return out;
}
// The Hurrian hymn h.6: each term names a pair of strings of a nine-string lyre; the number after it is read here as
// the number of strokes. "-" stands for the illegible word of the first line (Duchesne-Guillemin reads it eš-gi).
function mhHurrianDyads(strings) {
  const pair = {qablite: [5, 2], irbute: [2, 7], titimisharte: [3, 5], zirte: [4, 6], shahri: [7, 5], shashshate: [1, 6],
    embube: [3, 7], titarqabli: [2, 4], natqabli: [4, 1], kitme: [6, 3]};
  const seq = `qablite 3 irbute 1 qablite 2 - 1 titimisharte 10 | titimisharte 2 zirte 1 shahri 2 shashshate 2 irbute 2 |
    embube 1 shashshate 2 irbute 1 shashshate 1 titarqabli 1 titimisharte 4 | zirte 1 shahri 2 shashshate 4 irbute 1 natqabli 1 shahri 1 |
    shashshate 4 shahri 1 shashshate 2 shahri 1 shashshate 2 irbute 2 | kitme 2 qablite 3 kitme 1 qablite 4 kitme 1 qablite 5 | - 4`;
  const melody = [], upper = [], accent = [], tok = seq.replace(/\|/g, ' ').trim().split(/\s+/);
  for (let k = 0; k < tok.length; k += 2) {
    const n = +tok[k + 1], pr = pair[tok[k]];
    for (let j = 0; j < n; j++) {
      if (!pr) { melody.push(-1); upper.push(-1); accent.push(0); continue; }
      const a = strings[pr[0] - 1], b = strings[pr[1] - 1];
      melody.push(Math.min(a, b)); upper.push(Math.max(a, b)); accent.push(j === 0 ? 1 : 0);
    }
  }
  return {melody, upper, accent, dyad: true};
}
const MH_ANCIENT_TRACKS = (() => {
  const base = {meter: 4, phrase: 8, pulse: 'plucked', pads: false, bass: false, drums: 0, noteBeats: 1, chords: [[57, 64, 69]], ancient: true};
  const T = {
    oxyrhynchus: {title: 'オクシリンコス讃歌', place: 'オクシリンコスとカエサレアの書庫（古代の楽譜から）', bpm: 200, voice: 'flute', wet: .3, cutoff: 2300, passes: ['voice', 'low'],
      description: '3世紀末のパピルス（P.Oxy. XV 1786）に記されたキリスト教の讃歌。旋律の残る部分を、声だけで歌う。',
      melody: mhAncientExpand(`
        69:1 74:1 76:1 74:1 73:1 69:1 71:1 69:3 | 69:2 74:1 76:1 76:2 78:2 78:1 79:1 78:1 78:1 76:2 76:1 69:1 73:1 74:1 76:1 74:1 r:4
        74:1 76:1 78:1 79:1 78:1 78:1 74:1 73:1 76:1 74:1 78:1 76:3
        69:2 74:1 76:1 69:2 73:1 74:1 67:4 69:1 71:1 71:2 69:2 71:1 67:1 69:.5 71:.5 69:1 74:1 76:1 78:1 78:3
        78:1 69:1 69:2 69:1 74:1 73:2 73:1 73:1 73:2 73:1 76:1 76:3 | 78:2 78:1 79:.5 74:.5 78:1 76:1 76:1 74:3
        74:1 74:1 74:1 73:1 69:2 69:1 71:1 69:1 71:2 69:1 71:.5 67:.5 69:1 71:1 71:1 73:1 74:1 76:1 76:3 73:1 74:1 71:2
        74:1 76:1 76:1 74:1 73:1 69:1 71:1 69:3 | 71:1 73:1 74:1 76:.5 74:.5 73:1 69:1 71:1 69:4 r:6`, 2)},
    helios: {title: '太陽への讃歌', place: 'ギリシア・ローマの町（古代の楽譜から）', bpm: 132, voice: 'flute', wet: .18, cutoff: 3000, lyre: true, passes: ['voice', 'lyre'],
      description: '2世紀のキタラ歌手メソメデスの作とされる讃歌。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:1 69:1 | 69:2 69:1 74:1 | 69:2 70:1 69:1 | 67:3 69:2 r:1 67:1 72:1 | 72:2 72:1 72:1 | 74:2 69:1 67:1 | 72:1 74:2 72:2 r:1 72:2
        74:1 72:1 74:1 74:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 72:2 | 76:1 72:1 76:1 74:1 | 72:2 74:1 74:1 | 72:2 76:1 74:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 70:1 67:1 | 69:2 70:1 70:1 | 69:1 r:1 69:1 70:1 | 72:2 69:1 72:1 | 72:2 72:1 72:1 | 72:2 74:1 72:2 r:1 74:2
        72:2 70:1 72:1 | 74:2 76:1 74:1 | 72:1 70:2 70:1 | 69:1 r:1 69:1 70:1 | 72:2 72:1 72:1 | 69:2 65:1 67:1 | 72:3 72:2 r:1 72:1 74:1
        76:2 76:1 76:1 | 76:2 76:1 77:1 | 74:2 77:1 76:2 r:1 70:2 | 72:2 74:1 76:1 | 76:2 74:1 72:1 | 70:2 74:1 69:2 r:1 69:2
        67:2 69:1 70:1 | 72:2 72:1 72:1 | 70:2 70:1 69:2 r:1 72:1 74:1 | 72:2 72:1 74:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 76:1 76:1
        72:2 76:1 76:1 | 72:2 76:1 74:1 | 77:3 76:2 r:1 72:2 | 74:2 76:1 76:1 | 72:2 74:1 70:1 | 67:2 76:1 76:2 r:1 69:1 70:1
        72:2 72:1 72:1 | 69:2 70:1 72:1 | 72:1 74:2 72:2 r:1 74:1 72:1 | 74:2 72:1 72:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 67:1 69:1 | 70:1 72:1 70:1 69:2 r:1 69:1 69:1 | 69:2 69:1 69:1 | 69:2 70:1 69:1 | 70:1 67:1 70:1 72:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 67:1 69:1 | 70:1 72:1 70:1 69:2 r:1 r:4`, 1)},
    calliope: {title: 'カリオペとアポロンへの祈り', place: 'アレクサンドリアの図書館とムーセイオン（古代の楽譜から）', bpm: 120, voice: 'flute', wet: .22, cutoff: 2800, lyre: true, passes: ['voice', 'lyre'],
      description: 'メソメデスの作ともされる2世紀ごろの短い祈りの歌。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:2 70:1 72:1 | 70:2 69:1 67:1 | 69:2 67:2 | 72:1 69:1 69:1 69:1 | 69:2 69:1 64:1 | 65:2 67:2
        65:2 67:1 69:1 | 70:2 72:1 74:1 | 72:2 72:2 | 74:2 77:1 76:1 | 74:2 72:1 70:1 | 69:2 72:1 74:1
        72:2 74:1 76:1 72:1 74:1 | 67:2 69:1 69:3 | r:4`, 1)},
    seikilos: {title: 'セイキロスの墓碑銘', place: 'ギリシア・ローマの町の宿と家（古代の楽譜から）', bpm: 132, voice: 'flute', wet: .17, cutoff: 3000, lyre: true, passes: ['voice', 'lyre'],
      description: '1〜2世紀、小アジアのトラレスの墓碑に刻まれた歌。「生きているあいだは輝け」と歌う。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:1 76:2 76:3 | 73:1 74:1 76:1 74:3 | 73:2 74:1 76:1 74:1 73:1 | 71:1 69:2 71:1 67:2
        69:1 73:1 76:1 74:1 73:1 74:1 | 73:1 69:2 71:1 67:2 | 69:1 73:1 71:1 74:1 76:1 73:1 | 69:1 69:2 69:1 66:1 64:1 | r:6`, 1)},
    berlin: {title: 'ベルリン・パピルス 6870 の器楽曲', place: 'ファイユームの町（古代の楽譜から）', bpm: 168, voice: 'plucked', wet: .22, cutoff: 3000, passes: ['kithara', 'aulos'],
      description: '2〜3世紀、ファイユームから出た楽譜集の器楽曲（20〜22行）。音の高さは記号どおりで、リズムは Pöhlmann（1970）の読み。竪琴で弾き、くり返しは笛になる。',
      melody: mhAncientExpand(`
        66:2 r:2 69:2 r:2 66:1 69:1 | 67:4 66:1 62:1 67:2 64:2 | 62:4 60:1 64:1 62:4
        64:2 66:3 62:1 69:2 | 71:2 69:2 67:1 67:1 69:2 | 66:2 64:2 66:1 62:1 64:2
        69:2 71:2 69:2 r:2 67:1 66:1 | 67:2 r:2 66:1 64:1 66:2 67:2 | 69:2 r:2 | r:4`, 1)},
    hurrian_up: {title: 'フルリ人の讃歌 h.6（上行の読み）', place: 'ウガリトの粘土板、前1400年ごろ（古代の楽譜から・選んだときだけ）', bpm: 80, voice: 'plucked', wet: .3, cutoff: 2600,
      description: '女神ニッカルへの讃歌。弦の番号を低い方から数える1990年以前の読み（調弦ニード・カブリはハからハへの上行）で、記された二本の弦を竪琴で同時に鳴らし、数字を打つ回数とみた。歌の旋律は分からないので入れていない。',
      ...mhHurrianDyads([60, 62, 64, 65, 67, 69, 71, 72, 74])},
    hurrian_down: {title: 'フルリ人の讃歌 h.6（下行の読み）', place: 'ウガリトの粘土板、前1400年ごろ（古代の楽譜から・選んだときだけ）', bpm: 80, voice: 'plucked', wet: .3, cutoff: 2600,
      description: '女神ニッカルへの讃歌。弦の番号を高い方から数える1990年以後の読み（ホからホへの下行）で、記された二本の弦を竪琴で同時に鳴らし、数字を打つ回数とみた。歌の旋律は分からないので入れていない。',
      ...mhHurrianDyads([76, 74, 72, 71, 69, 67, 65, 64, 62])}
  };
  for (const k in T) T[k] = Object.freeze({...base, ...T[k]});
  return T;
})();
// One step of the scheduler: notes fall on the beat; a note lasts until the next note or silence.
function mhAncientArrange(track, t, step, at, note) {
  if (step % 2) return;
  const unit = Math.floor(step / 2), L = t.melody.length, i = unit % L, p = t.melody[i];
  if (!(p > 0)) return;
  let n = 1; while (n < L && t.melody[(i + n) % L] === null) n++;
  const d = 60 / t.bpm, len = d * n, pass = t.passes ? t.passes[Math.floor(unit / L) % t.passes.length] : 'voice';
  if (t.dyad) {
    const v = t.accent[i] ? .03 : .022, ring = Math.min(d * 1.6, 2.2);
    note(track, p, at, ring, v, 'plucked'); note(track, t.upper[i], at + .03, ring, v * .9, 'plucked'); return;
  }
  if (pass === 'kithara') { note(track, p, at, Math.min(len * 1.3, 2), .028, 'plucked'); return; }
  if (pass === 'aulos') { note(track, p, at, len * .95, .024, 'reed'); return; }
  if (pass === 'lyre') { note(track, p - 12, at, Math.min(len * 1.4, 2.2), .026, 'plucked'); return; }
  note(track, p - (pass === 'low' ? 12 : 0), at, len * .96, pass === 'low' ? .03 : .027, t.voice);
  if (t.lyre && n >= 2) note(track, p - 12, at + .02, Math.min(len * 1.2, 1.8), .012, 'plucked');
}
// Where the pieces play when the music follows the scene: the hymn at Oxyrhynchus and in Origen's library at Caesarea,
// the prayer to the Muse in the Library and the Mouseion of Alexandria, the Hymn to the Sun in the Greek and Roman towns
// of the west and Asia Minor, the Seikilos song in their inns and houses, the Berlin piece in the towns of the Fayum
// and their inns and houses. The Hurrian hymn is not given to any scene.
const MH_ANCIENT_PLACES = (() => {
  const m = {}, put = (k, ids) => { for (const id of ids.split(' ')) m[id] = k; };
  put('oxyrhynchus', 'w_oxyrhynchus house_w_oxyrhynchus caes_library_hall caes_library_hexapla caes_library_scribes');
  put('calliope', 'alexandria_mouseion library_alexandria library_rolls library_scribes library_translation library_mathematics library_court library_lecture library_vault mouseion_oikos mouseion_stacks mouseion_scriptorium mouseion_hall');
  return m;
})();
const MH_GREEK_TOWNS = 'w_athens w_rome w_byzantion w_chalcedon w_nicomedia w_nicaea w_pergamon w_smyrna w_ephesus w_halicarnassus w_aphrodisias w_hierapolis w_ankyra w_caesarea_cap w_sinope w_tarsus w_cyrene w_leptis w_carthage'.split(' ');
function mhAncientScene(zone) {
  if (!zone) return null;
  const id = String(zone.id || '');
  if (MH_ANCIENT_PLACES[id]) return MH_ANCIENT_PLACES[id];
  const fayum = ['fayum', 'narmouthis'].includes(id) || ['fayum', 'narmouthis'].includes(zone.parentCity);
  if (fayum && (!zone.indoor || zone.interiorKind === 'inn' || zone.interiorKind === 'house')) return 'berlin';
  const town = MH_GREEK_TOWNS.includes(id) || MH_GREEK_TOWNS.includes(zone.parentCity);
  if (!town) return null;
  if (!zone.indoor) return 'helios';
  return zone.interiorKind === 'inn' || zone.interiorKind === 'house' ? 'seikilos' : null;
}
/*mh-alex-music*/
// Music of Alexandria (2026-12-11; the user: "Alexandria should have music of its own"). A piece written for this game,
// not a reconstruction of ancient music: a reed (like an aulos) or a flute leads, a plucked string (like a kithara)
// breaks open fifths on the root of each bar, a low string holds the root, and a frame drum strikes on the first and
// third beats in the busy parts. The scale is the octave from E to E on the white keys, which the Greek writers on
// harmony call the Dorian octave species; the tune, the harmony on open fifths and the form A B A C are the game's own.
// The second track plays the same tune softly on the string alone, for the houses and inns of the city.
// Melodies are written as "pitch:length" (MIDI note number, length in eighths), "r:n" for a rest, "|" for a bar line.
const MH_ALEX_MUSIC = (() => {
  const SEC = {
    A: `69:2 71:1 72:1 76:3 74:1 | 72:2 71:1 69:1 71:4 | 69:2 71:1 72:1 74:2 76:2 | 77:3 76:1 74:2 72:2 |
        76:2 74:1 72:1 71:2 69:2 | 71:1 72:1 71:1 69:1 65:2 64:2 | 64:2 65:1 67:1 69:3 71:1 | 69:2 65:2 64:4`,
    B: `76:4 79:2 77:2 | 76:3 74:1 72:4 | 74:4 76:2 77:2 | 79:6 r:2 |
        81:3 79:1 77:2 76:2 | 74:3 72:1 71:4 | 72:2 74:2 76:2 74:1 72:1 | 71:2 69:2 r:4`,
    C: `64:1 64:1 65:1 67:1 69:2 67:2 | 65:1 67:1 69:1 71:1 72:2 71:2 | 69:1 71:1 72:1 74:1 76:2 74:1 72:1 | 71:2 69:2 71:4 |
        76:1 76:1 77:1 76:1 74:2 72:2 | 74:1 74:1 76:1 74:1 72:2 71:2 | 72:1 71:1 69:1 67:1 65:2 67:1 65:1 | 64:6 r:2`};
  // the root of each bar (E 40, F 41, G 43, A 45, C 48, D 50); the string sounds root, fifth and octave above it
  const ROOT = {A: [45, 40, 45, 41, 45, 40, 40, 40], B: [48, 45, 50, 43, 41, 43, 48, 45], C: [40, 43, 45, 40, 45, 43, 41, 40]};
  const make = (form) => {
    const melody = [], roots = [], parts = [];
    for (const s of form) { const m = mhAncientExpand(SEC[s], 1); if (m.length !== 64) throw Error('Alexandria music: section ' + s + ' has ' + m.length + ' eighths');
      melody.push(...m); roots.push(...ROOT[s]); for (let i = 0; i < 8; i++) parts.push(s); }
    return {melody, roots, parts};
  };
  const base = {meter: 4, phrase: 8, pulse: 'plucked', pads: false, bass: false, drums: 0, noteBeats: 1, chords: [[40, 47, 52]], alex: true};
  return {
    alexandria: Object.freeze({...base, ...make('ABAC'), title: '大灯台の都', place: 'アレクサンドリアの街と港・大灯台', bpm: 100, voice: 'reed', wet: .2, cutoff: 3200,
      description: 'このゲームのための新作。笛と竪琴と枠太鼓で港の都のにぎわいを描く。古代ギリシアでドーリスと呼ばれたホからホへの音階を借りたが、古代音楽の復元ではない。'}),
    alexandria_home: Object.freeze({...base, ...make('AB'), home: true, title: '港の家の灯', place: 'アレクサンドリアの家と宿', bpm: 84, voice: 'plucked', wet: .24, cutoff: 2600,
      description: '「大灯台の都」と同じ旋律を、竪琴と静かな持続音だけで弾く。このゲームのための新作。'})
  };
})();
// One step of the scheduler (an eighth): the lead, the broken fifths of the string, the low root, the drum.
function mhAlexArrange(track, t, step, at, note, drum, brush) {
  const L = t.melody.length, i = step % L, bar = Math.floor(i / 8), e = i % 8, d = 30 / t.bpm, part = t.parts[bar], root = t.roots[bar], p = t.melody[i];
  if (p > 0) {
    let n = 1; while (n < L && t.melody[(i + n) % L] === null) n++;
    if (t.home) note(track, p - 12, at, Math.min(d * n * 1.5, 2.2), .024, 'plucked');
    else {
      note(track, p, at, d * n * .95, part === 'B' ? .022 : .025, part === 'B' ? 'flute' : t.voice);
      if (part !== 'B' && n >= 2) note(track, p - 12, at + .02, Math.min(d * n * 1.2, 1.6), .011, 'plucked');   // the string follows the long notes
    }
  }
  const arp = [root + 12, root + 19, root + 24, root + 19], slow = t.home || part === 'B';
  if (!slow || e % 2 === 0) note(track, arp[(slow ? e / 2 : e) % 4], at + .005, d * (slow ? 3 : 1.6), e === 0 ? .011 : t.home ? .007 : .008, t.home ? 'felt' : 'plucked');
  if (e === 0) note(track, root, at, d * 7.5, t.home ? .013 : .017, 'bass');
  if ((slow) && e === 0 && bar % 2 === 0) [root + 12, root + 19].forEach((n, k) => note(track, n, at + k * .03, d * 15, t.home ? .007 : .009, 'pad'));
  if (!slow) {   // the frame drum: low strokes on the first and third beats, light ones between
    if (e === 0) drum(track, at, true); else if (e === 4) drum(track, at, false);
    else if (e === 3 || e === 6 || (part === 'C' && (e === 2 || e === 7))) brush(track, at, part === 'C' ? .011 : .009);
  }
}
// Where it plays when the music follows the scene: the city, its quarters and harbour, the Serapeum and the lighthouse;
// the houses and inns have the quiet version. The Mouseion and the Library keep the prayer to Calliope.
const MH_ALEX_PLACES = new Set('alexandria alexandria_polis district_alexandria_harbour v13_alex_bookmarket v13_alex_serapeum pharos_court alexandria_q_rhakotis alexandria_q_brucheion pharos_f1 pharos_f2 pharos_terrace pharos_lantern'.split(' '));
function mhAlexScene(zone) {
  const id = String(zone && zone.id || '');
  if (MH_ALEX_PLACES.has(id)) return 'alexandria';
  if (id.startsWith('alexandria_house_') || id === 'inn_alexandria' || id === 'house_alexandria') return 'alexandria_home';
  return null;
}
// end of the ancient music
// Original soundtrack written for the game; no claim to reconstruct ancient performance.
const SOUNDTRACKS=Object.freeze({
 field:{title:'河畔の朝',place:'メソポタミアの街',bpm:72,noteBeats:1.7,pulseEvery:2,meter:4,phrase:8,voice:'flute',pulse:'plucked',pads:true,bass:true,drums:0,wet:.14,cutoff:3100,
  description:'笛風の旋律と、間を残した撥弦の伴奏。',
  melody:[74,null,69,72,74,null,77,76,72,null,69,null,67,69,72,null,74,77,null,79,77,76,74,null,72,null,69,67,65,null,69,null,74,null,76,77,81,null,79,77,76,74,null,72,69,null,67,null,65,69,72,null,74,72,69,67,65,null,62,null,69,null,null,null],
  chords:[[50,57,65],[53,60,69],[48,55,64],[55,62,69],[50,57,65],[58,65,72],[48,55,64],[50,57,64]]},
 city:{title:'石畳の人々',place:'列柱の街と港',bpm:84,noteBeats:1.3,meter:4,phrase:8,voice:'plucked',pulse:'felt',pads:false,bass:true,drums:1,wet:.12,cutoff:3500,
  description:'弾む撥弦と、控えめな打楽器。',
  melody:[69,72,76,null,74,72,69,null,67,69,72,74,72,null,67,null,65,69,72,null,76,74,72,69,67,null,64,67,69,null,null,null,72,76,79,null,77,76,74,null,72,74,76,72,69,null,67,null,65,67,69,72,74,72,69,67,64,null,67,69,72,null,null,null],
  chords:[[45,52,60],[48,55,64],[53,60,65],[43,50,59],[48,55,64],[50,57,65],[53,60,69],[45,52,60]]},
 river:{title:'ナイルを渡る',place:'ナイル流域',bpm:66,noteBeats:1.7,meter:3,phrase:6,voice:'flute',pulse:'plucked',pads:true,bass:true,drums:0,wet:.19,cutoff:2700,
  description:'三拍の揺れに、長い笛風のフレーズ。',
  melody:[76,null,74,72,null,69,67,null,69,72,null,null,74,null,76,79,null,77,76,null,72,69,null,null,67,69,72,74,null,76,74,null,72,69,null,null,65,null,67,69,null,72,69,null,67,64,null,null],
  chords:[[48,55,64],[45,52,60],[53,60,69],[48,55,64],[43,50,59],[45,52,60],[41,48,57],[48,55,64]]},
 desert:{title:'西方への道',place:'砂漠と街道',bpm:68,noteBeats:1.7,pulseEvery:4,pulseOffset:2,meter:4,phrase:8,voice:'reed',pulse:'plucked',pads:false,bass:true,drums:2,wet:.16,cutoff:2300,
  description:'低い打音と、余白の多い短い旋律。',
  melody:[62,null,null,65,67,null,69,null,67,null,65,null,62,null,null,null,65,null,67,69,72,null,69,null,67,65,null,62,60,null,null,null,62,null,67,null,69,72,null,74,72,null,69,67,65,null,null,null,67,null,65,62,null,60,62,null,65,null,62,null,null,null,null,null],
  chords:[[38,45,53],[38,45,55],[41,48,57],[36,43,52],[38,45,53],[43,50,57],[41,48,55],[38,45,53]]},
 temple:{title:'石柱の静寂',place:'神殿の室内',bpm:54,noteBeats:2.8,pulseEvery:8,pulseOffset:4,meter:4,phrase:8,voice:'flute',pulse:'felt',pads:true,bass:false,drums:0,wet:.27,cutoff:1900,
  description:'低い持続音と、遠く響く静かな旋律。',
  melody:[67,null,null,null,69,null,74,null,72,null,null,null,69,null,null,null,65,null,null,null,67,null,69,null,67,null,null,null,62,null,null,null],
  chords:[[38,45,50],[43,50,57],[41,48,53],[38,45,53]]},
 library:{title:'書記の灯',place:'図書館と資料閲覧',bpm:64,noteBeats:1.3,pulseEvery:2,meter:4,phrase:8,voice:'plucked',pulse:'felt',pads:false,bass:false,drums:0,wet:.17,cutoff:2800,
  description:'小さな撥弦の旋律が交互に応える曲。',
  melody:[72,null,76,null,74,72,null,69,67,null,72,null,69,null,null,null,65,null,69,72,null,74,72,null,67,null,64,67,69,null,null,null,72,76,null,79,76,null,74,null,72,null,69,67,null,69,72,null,65,null,69,72,74,null,72,null,69,null,67,64,null,67,null,null],
  chords:[[48,55,64],[45,52,60],[41,48,57],[43,50,59],[48,55,64],[45,52,60],[41,48,57],[43,50,60]]},
 inn:{title:'夜の中庭',place:'宿と家の中',bpm:60,noteBeats:1.3,meter:3,phrase:6,voice:'felt',pulse:'plucked',pads:true,bass:true,drums:0,wet:.19,cutoff:2100,
  description:'柔らかな打弦風の音で、一日の旅を休む。',
  melody:[69,null,72,74,null,72,69,null,67,65,null,null,67,null,69,72,null,69,67,null,64,65,null,null,69,72,null,76,null,74,72,null,69,67,null,null,65,null,67,69,null,72,69,null,65,62,null,null],
  chords:[[41,48,57],[48,55,64],[43,50,59],[41,48,57],[45,52,60],[48,55,64],[43,50,59],[41,48,57]]},
 atlas:{
  title:'道を描く人',place:'旅の地図',bpm:94,meter:5,phrase:5,voice:'plucked',pulse:'felt',
  pads:false,bass:true,drums:0,wet:.16,cutoff:3300,noteBeats:1.18,pulsePattern:[null,1,null,2,0],
  description:'五拍子の撥弦に、柔らかな打弦が短く答える。',
  melody:[
   69,72,null,71,67, 69,null,74,72,null,
   71,74,76,null,74, 72,null,67,69,null,
   69,72,null,77,76, 74,null,69,71,72,
   67,71,74,null,67, 69,65,null,null,67
  ],
  chords:[[41,48,57],[38,45,53],[43,50,59],[48,55,64],[41,48,57],[38,45,53],[43,50,59],[41,48,57]]
 },
 voyage:{
  title:'横帆に風を',place:'船の甲板',bpm:120,meter:6,phrase:6,voice:'reed',pulse:'plucked',
  pads:true,bass:true,drums:2,wet:.13,cutoff:3600,noteBeats:1.55,pulsePattern:[null,1,2,null,0,1],
  description:'六拍で揺れる撥弦と太鼓に乗って、葦笛風の旋律がひと息に駆け上がる。',
  melody:[
   71,null,74,78,null,76, 74,null,null,69,71,null,
   67,71,null,74,null,71, 69,null,73,76,null,null,
   71,null,74,78,81,null, 79,null,78,74,null,71,
   76,null,74,73,null,69, 71,null,66,71,null,null
  ],
  chords:[[47,54,62],[42,49,57],[43,50,59],[45,52,61],[47,54,62],[43,50,59],[45,52,61],[47,54,62]]
 },
 tomb:{
  title:'岩室のこだま',place:'岩窟の墓室',bpm:52,meter:4,phrase:4,voice:'flute',pulse:'felt',
  pads:true,bass:false,drums:0,wet:.32,cutoff:1750,noteBeats:2.65,pulsePattern:[null,null,1,null],
  description:'低い笛が半音を行き来し、持続音の上に長い間を置く。',
  melody:[
   64,null,null,null, 65,null,64,null,
   59,null,null,62, null,null,null,null,
   67,null,null,65, 64,null,null,null,
   62,null,59,null, 64,null,null,null
  ],
  chords:[[40,47,52],[41,48,52],[40,47,52],[38,45,52],[43,47,55],[41,48,52],[38,45,53],[40,47,52]]
 },
 battle:{title:'問いと応答',place:'史料の論戦',bpm:96,noteBeats:1.1,meter:4,phrase:8,voice:'reed',pulse:'plucked',pads:true,bass:true,drums:3,wet:.12,cutoff:3200,
  description:'低音と打楽器が支える、緊張感のある応酬。',
  melody:[74,null,74,77,76,72,69,null,72,74,77,null,79,77,76,74,72,null,69,72,74,76,77,null,76,74,72,69,67,null,69,null,74,77,81,null,79,77,76,74,72,76,79,null,77,76,74,72,69,72,74,null,76,74,72,69,67,69,72,null,74,null,null,null],
  chords:[[50,57,65],[53,60,69],[48,55,64],[55,62,69],[50,57,65],[58,65,72],[48,55,64],[50,57,64]]},
 victory:{title:'旅路のしるし',place:'調査を終えて',bpm:82,noteBeats:1.7,pulseEvery:2,meter:4,phrase:8,voice:'flute',pulse:'felt',pads:true,bass:true,drums:1,wet:.17,cutoff:3100,
  description:'上向く旋律と柔らかな和音の、小さな祝奏。',
  melody:[72,76,79,null,81,null,79,76,74,null,76,79,76,null,null,null,69,72,76,null,79,77,76,74,72,null,69,67,72,null,null,null],
  chords:[[48,55,64],[53,60,69],[45,52,60],[48,55,64]]},
 /*mh-ancient-tracks*/...MH_ANCIENT_TRACKS/*mh-ancient-tracks-end*/,...MH_ALEX_MUSIC
});
function contextualSoundtrack(){
 if(state.currentTab==='battle')return state.battle?.finished?(state.battle.outcome==='loss'?'inn':'victory'):'battle';
 if(state.currentTab==='map')return 'atlas';
 if(state.currentTab==='codex'||state.currentTab==='chronicle')return 'library';
 const zone=getCurrentZone();
 if(zone.isSeaVoyage)return 'voyage';
 if(zone.interiorKind==='tomb')return 'tomb';
 /*mh-ancient-scene*/const mhAlex=mhAlexScene(zone);if(mhAlex)return mhAlex;const mhAncient=mhAncientScene(zone);if(mhAncient)return mhAncient;/*mh-ancient-scene-end*/
 if(zone.indoor)return zone.interiorKind==='temple'?'temple':zone.interiorKind==='library'?'library':'inn';
 const id=zone.id||state.zoneId;
 if(id.startsWith('route_')||['kellis','myoshormos'].includes(id))return 'desert';
 if(['alexandria','palmyra','dura'].includes(id))return 'city';
 if(['elephantine','panopolis','lycopolis','narmouthis','memphis','pelusium'].includes(id))return 'river';
 return 'field';
}
function chosenSoundtrack(){return Object.prototype.hasOwnProperty.call(SOUNDTRACKS,state.bgmTrack)?state.bgmTrack:contextualSoundtrack();}
function renderSoundtrackControls(){
 const select=document.getElementById('soundtrackSelect'),volume=document.getElementById('musicVolume');
 if(select)select.value=Object.prototype.hasOwnProperty.call(SOUNDTRACKS,state.bgmTrack)?state.bgmTrack:'auto';
 if(volume)volume.value=state.bgmVolume??70;
 const output=document.getElementById('musicVolumeValue');if(output)output.textContent=(state.bgmVolume??70)+'%';
 const status=document.getElementById('soundtrackNow'),track=SOUNDTRACKS[chosenSoundtrack()];
 if(status&&track){const value=(state.bgmEnabled&&(state.bgmVolume??70)>0?'現在の曲':'停止中')+'：'+track.title+' — '+track.description;if(status.textContent!==value)status.textContent=value;}
}
function setSoundtrackChoice(value){state.bgmTrack=Object.prototype.hasOwnProperty.call(SOUNDTRACKS,value)?value:'auto';updateAmbientBgm();renderSoundtrackControls();saveState();}
function setMusicVolume(value){state.bgmVolume=Math.max(0,Math.min(100,Math.round(Number(value)||0)));updateAmbientBgm();renderSoundtrackControls();saveState();}

    // Original music for this game. These arrangements do not reconstruct ancient music.
    const originalSoundtrack=(()=>{
      const midi=n=>440*Math.pow(2,(n-69)/12);
      let run=null,noiseBuffer=null,noiseContext=null;
      function isAllowed(){return state.bgmEnabled&&(state.bgmVolume??70)>0&&!document.hidden&&document.getElementById('prologueModal').classList.contains('hidden')&&document.getElementById('prologueRoot').classList.contains('hidden');}
      function unlockReady(){return navigator.userActivation?!!navigator.userActivation.hasBeenActive:!!audioCtx&&audioCtx.state==='running';}
      function release(v){if(v.done)return;v.done=true;v.owner.voices.delete(v);for(const n of v.nodes){try{n.onended=null;n.disconnect();}catch{}}}
      function graph(ctx,theme){
        const input=ctx.createGain(),filter=ctx.createBiquadFilter(),output=ctx.createGain();
        input.gain.value=1;filter.type='lowpass';filter.frequency.value=theme.cutoff;filter.Q.value=.45;
        output.gain.setValueAtTime(.0001,ctx.currentTime);output.gain.linearRampToValueAtTime(.68*(state.bgmVolume??70)/70,ctx.currentTime+.4);
        input.connect(filter);filter.connect(output);output.connect(ctx.destination);
        const nodes=[input,filter,output];
        if(ctx.createDelay){
          const delay=ctx.createDelay(.8),damp=ctx.createBiquadFilter(),feedback=ctx.createGain(),wet=ctx.createGain();
          delay.delayTime.value=30/theme.bpm;damp.type='lowpass';damp.frequency.value=1350;feedback.gain.value=.17;wet.gain.value=theme.wet;
          filter.connect(delay);delay.connect(damp);damp.connect(wet);wet.connect(output);damp.connect(feedback);feedback.connect(delay);
          nodes.push(delay,damp,feedback,wet);
        }
        return {input,output,nodes};
      }
      function envelope(param,at,duration,volume,attack,releaseTime){
        const tail=Math.min(releaseTime,duration*.55),peak=at+Math.min(attack,duration*.2);
        param.setValueAtTime(.0001,at);param.linearRampToValueAtTime(volume,peak);
        if(at+duration-tail>peak)param.linearRampToValueAtTime(volume*.74,at+duration-tail);
        param.exponentialRampToValueAtTime(.0001,at+duration);
      }
      function note(track,midiNote,at,duration,volume,timbre='plucked'){
        if(track.voices.size>=32)return;
        const ctx=track.ctx,f=midi(midiNote),gain=ctx.createGain(),osc=ctx.createOscillator();
        const nodes=[osc,gain],sources=[osc];
        osc.type=['plucked','reed'].includes(timbre)?'triangle':'sine';osc.frequency.setValueAtTime(f,at);
        // A little second harmonic adds air without the old abrasive sawtooth layer.
        if(timbre==='pad'||timbre==='felt'||timbre==='reed'){
          const upper=ctx.createOscillator(),upperGain=ctx.createGain();upper.type='sine';upper.frequency.setValueAtTime(f*(timbre==='felt'?2.01:2.002),at);upperGain.gain.value=timbre==='reed'?.045:.09;upper.connect(upperGain);upperGain.connect(gain);nodes.push(upper,upperGain);sources.push(upper);
        }
        const attack=timbre==='pad'?.5:timbre==='flute'?.1:timbre==='reed'?.07:.014;
        envelope(gain.gain,at,duration,volume,attack,timbre==='pad'?1.0:.7);
        if(timbre==='plucked'||timbre==='felt'){
          const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=.4;filter.frequency.setValueAtTime(Math.min(7000,f*6),at);filter.frequency.exponentialRampToValueAtTime(Math.max(180,f*1.4),at+duration);osc.connect(filter);filter.connect(gain);nodes.push(filter);
        }else osc.connect(gain);
        gain.connect(track.graph.input);
        const v={nodes,sources,owner:track,done:false};track.voices.add(v);let remaining=sources.length;
        for(const source of sources){source.onended=()=>{if(--remaining===0)release(v);};source.start(at);source.stop(at+duration+.03);}
      }
      function drum(track,at,strong){
        if(track.voices.size>=32)return;
        const ctx=track.ctx,gain=ctx.createGain(),osc=ctx.createOscillator();osc.type='sine';osc.frequency.setValueAtTime(strong?100:76,at);osc.frequency.exponentialRampToValueAtTime(strong?48:55,at+.16);
        envelope(gain.gain,at,.28,strong?.027:.014,.008,.24);osc.connect(gain);gain.connect(track.graph.input);
        const v={nodes:[osc,gain],sources:[osc],owner:track,done:false};track.voices.add(v);osc.onended=()=>release(v);osc.start(at);osc.stop(at+.32);
      }
      function brush(track,at,volume){
        const ctx=track.ctx;if(!ctx.createBuffer||!ctx.createBufferSource||track.voices.size>=32)return;
        if(noiseContext!==ctx){
          noiseContext=ctx;noiseBuffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.07),ctx.sampleRate);const a=noiseBuffer.getChannelData(0);let seed=731;
          for(let i=0;i<a.length;i++){seed=(seed*1664525+1013904223)>>>0;a[i]=(seed/4294967296*2-1)*Math.pow(1-i/a.length,2);}
        }
        const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=noiseBuffer;filter.type='bandpass';filter.frequency.value=2300;filter.Q.value=.6;
        envelope(gain.gain,at,.065,volume,.005,.05);source.connect(filter);filter.connect(gain);gain.connect(track.graph.input);
        const v={nodes:[source,filter,gain],sources:[source],owner:track,done:false};track.voices.add(v);source.onended=()=>release(v);source.start(at);source.stop(at+.08);
      }
      function offbeatChordTone(theme,beat){
        if(theme.pulsePattern)return theme.pulsePattern[beat%theme.pulsePattern.length];
        if(beat%(theme.pulseEvery??1)!==(theme.pulseOffset??0))return null;
        return beat%3;
      }
      function arrange(track,step,at){/*mh-ancient-arrange*/if(SOUNDTRACKS[track.mode]&&SOUNDTRACKS[track.mode].ancient){mhAncientArrange(track,SOUNDTRACKS[track.mode],step,at,note);return;}/*mh-ancient-arrange-end*/if(SOUNDTRACKS[track.mode]&&SOUNDTRACKS[track.mode].alex){mhAlexArrange(track,SOUNDTRACKS[track.mode],step,at,note,drum,brush);return;}
        const t=SOUNDTRACKS[track.mode],beat=Math.floor(step/2),phrase=beat%t.melody.length,half=step%2,barBeat=beat%t.meter,d=60/t.bpm;
        const chord=t.chords[Math.floor(phrase/t.phrase)%t.chords.length];
        const dynamic=phrase<t.melody.length-4?1:.74;
        if(half===0){
          if(t.pads&&beat%t.phrase===0)chord.forEach((n,i)=>note(track,n+12,at+i*.025,d*(t.phrase-.35),.011/(1+i*.15),'pad'));
          const melodic=t.melody[phrase];
          if(melodic!==null)note(track,melodic,at,d*t.noteBeats,dynamic*(track.mode==='temple'?.021:.026),t.voice);
          if(t.bass&&(barBeat===0||(track.mode==='battle'&&barBeat===2)))note(track,chord[0]-12,at,d*2.5,t.drums===3?.026:.019,'bass');
          if(t.drums===3&&(barBeat===0||barBeat===2))drum(track,at,barBeat===0);
          else if(t.drums===2&&barBeat===0)drum(track,at,true);
          else if(t.drums===1&&beat%8===0)drum(track,at,false);
          if(track.mode==='library'&&beat%4===2)note(track,chord[1]+12,at+d*.14,d*1.3,.010,'felt');
          if(track.mode==='victory'&&phrase<8&&melodic!==null)note(track,melodic-12,at+.035,d*1.5,.014,'felt');
        }else{
          const toneIndex=offbeatChordTone(t,beat);
          if(toneIndex!==null)note(track,chord[toneIndex]+12,at,d*.92,t.drums===3?.010:.008,t.pulse);
          if(t.drums===3&&beat%2===1)brush(track,at,.015);
          else if(t.drums===2&&beat%4===2)brush(track,at,.008);
          else if(t.drums===1&&beat%4===3)brush(track,at,.007);
        }
      }
      function stop(){
        if(bgmTimer!==null){clearInterval(bgmTimer);bgmTimer=null;}
        const old=run;run=null;if(!old)return;
        if(old.graph){
          const now=old.ctx.currentTime;old.graph.output.gain.cancelScheduledValues(now);old.graph.output.gain.setTargetAtTime(.0001,now,.012);
          for(const v of old.voices){for(const source of v.sources){try{source.onended=null;source.stop(now+.045);}catch{}}}
          setTimeout(()=>{for(const v of [...old.voices])release(v);for(const n of old.graph.nodes){try{n.disconnect();}catch{}}},65);
        }
      }
      function pump(){
        const track=run;if(!track)return;
        if(!isAllowed()){stop();return;}
        if(track.mode!==chosenSoundtrack()){start(chosenSoundtrack());renderSoundtrackControls();return;}
        if(!unlockReady())return;
        try{
          const ctx=ensureAudio();if(!ctx||ctx.state==='suspended')return;
          if(!track.ctx){track.ctx=ctx;track.graph=graph(ctx,SOUNDTRACKS[track.mode]);track.nextTime=ctx.currentTime+.035;}
          const now=ctx.currentTime,target=(voiceSpeakingNow ? .16 : .68)*(state.bgmVolume??70)/70;
          track.graph.output.gain.setTargetAtTime(target,now,.2);
          if(track.nextTime<now-.5)track.nextTime=now+.035; // Never burst a backlog after a stalled tab.
          let scheduled=0;
          while(track.nextTime<now+.18&&scheduled++<4){arrange(track,track.step++,track.nextTime);track.nextTime+=30/SOUNDTRACKS[track.mode].bpm;}
        }catch(error){stop();}
      }
      function start(mode){
        mode=Object.prototype.hasOwnProperty.call(SOUNDTRACKS,mode)?mode:'field';
        if(!isAllowed()){stop();return;}
        if(run&&run.mode===mode){pump();return;}
        stop();run={mode,ctx:null,graph:null,voices:new Set(),step:0,nextTime:0};bgmTimer=setInterval(pump,125);pump();
      }
      return {start,stop,get status(){return run?{mode:run.mode,voices:run.voices.size,steps:run.step}:null;}};
    })();
    function stopAmbientBgm(){originalSoundtrack.stop();}
    function updateAmbientBgm(){originalSoundtrack.start(chosenSoundtrack());renderSoundtrackControls();}
    window.addEventListener('pagehide',stopAmbientBgm);
    window.addEventListener('pageshow',updateAmbientBgm);


    function sfxStep() { if (state.soundEnabled) playPluckedNote(195 + (state.stepsTaken % 2) * 18, 0, 0.055, 0.012, "sine"); }
    function sfxSelect() { playNotes([440, 554.37], 0.055, 0.16, "triangle"); }
    function sfxEncounter() { playNotes([293.66, 369.99, 440, 587.33, 739.99], 0.055, 0.22, "triangle"); }
    function sfxHealCenter() { playNotes([392.0, 493.88, 587.33, 783.99, 987.77], 0.09, 0.34, "triangle"); }
    function sfxRelic() { playNotes([440, 554.37, 659.25, 880, 1108.73, 1318.5], 0.075, 0.38, "triangle"); }
    function sfxCorrect() { playNotes([440, 554.37, 659.25, 880], 0.065, 0.28, "triangle"); }
    function sfxSuperEffective() { playNotes([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.055, 0.32, "triangle"); }
    function sfxWrong() { playNotes([246.94, 207.65], 0.11, 0.28, "triangle"); }
    function sfxCapture() { playNotes([392, 493.88, 587.33, 783.99, 1046.5], 0.08, 0.34, "triangle"); }
    function sfxVictory() { playNotes([392, 523.25, 659.25, 783.99, 659.25, 1046.5], 0.085, 0.40, "triangle"); }

    // =========================================================================
    // 7. HIGH-DPI HD-2D ARCHITECTURAL OVERWORLD ENGINE (16x11 @ 80px = 1280x880)
    // =========================================================================
    // A map is 16 x 11 tiles, except interiors laid out at true scale from a plan (1 tile = 1.85 m), which may be larger:
    // GRID_W and GRID_H follow the zone being shown (mhGridFor).
    let GRID_W = 16;
    let GRID_H = 11;
    function mhGridFor(z) { const g = z && z.grid; GRID_W = g && g[0] ? g[0].length : 16; GRID_H = g && g.length ? g.length : 11; }
    // A function given a zone works on that zone's size for the length of the call, then the size of the zone shown returns.
    let mhGridDepth = 0;
    function mhOnGrid(fn, k = 0) { return function (...a) { const z = a[k]; if (!z || !z.grid || !z.grid.length) return fn.apply(this, a); const w = GRID_W, h = GRID_H; mhGridDepth++; mhGridFor(z); try { return fn.apply(this, a); } finally { GRID_W = w; GRID_H = h; mhGridDepth--; } }; }
    archaeologicalMainFloor = mhOnGrid(archaeologicalMainFloor); archaeologicalWalkable = mhOnGrid(archaeologicalWalkable);
    findSafeZoneSpawn = mhOnGrid(findSafeZoneSpawn); isBlockedTile = mhOnGrid(isBlockedTile);
    historicalBossPosition = mhOnGrid(historicalBossPosition); guideWalkPath = mhOnGrid(guideWalkPath);
    const TILE = 80;
    let animTick = 0;
    let overworldAnimId = null;
    let alertBubble = null;
    let followerPos = { x: 6, y: 6 };

    // Smooth sub-tile interpolation state + ambient dust particles + hover cursor
    let visualPlayer = { x: 6, y: 5, fromX: 6, fromY: 5, moveStart: 0, moveDur: 135 };
    let visualFollower = { x: 6, y: 6, fromX: 6, fromY: 6, moveStart: 0, moveDur: 145 };
    let footstepPuffs = [];
    let ambientMotes = [];
    let hoverTile = null;
    let queuedWalkTimer = null;
    let arrivalBannerTimer = null;

    const THEME_PALETTES = {
      mesopotamia: { ground: "#dfd0b0", groundDark: "#cbb68d", road: "#c5a87a", roadLine: "#9d7e52", wallTop: "#7c5e42", wallFront: "#543d28", houseTop: "#cfa97e", houseFront: "#9e7449", waterDeep: "#143d7a", waterShallow: "#2563eb", accent: "#0284c7", sunTint: "rgba(255, 218, 148, 0.09)" },
      levant:      { ground: "#e5d4b3", groundDark: "#cfb892", road: "#c9ae84", roadLine: "#9d8058", wallTop: "#846449", wallFront: "#5c422c", houseTop: "#d4ab84", houseFront: "#a1724d", waterDeep: "#154384", waterShallow: "#2563eb", accent: "#b91c1c", sunTint: "rgba(255, 206, 145, 0.10)" },
      desert:      { ground: "#ecd49b", groundDark: "#d8b874", road: "#d3b172", roadLine: "#a78346", wallTop: "#9c7144", wallFront: "#6e4b28", houseTop: "#dcb07a", houseFront: "#aa7946", waterDeep: "#075985", waterShallow: "#0ea5e9", accent: "#c026d3", sunTint: "rgba(255, 210, 125, 0.13)" },
      egypt_delta: { ground: "#e1d5b0", groundDark: "#c9ba8e", road: "#c3b083", roadLine: "#948057", wallTop: "#7d6549", wallFront: "#57442e", houseTop: "#cbb084", houseFront: "#96794f", waterDeep: "#15467a", waterShallow: "#0284c7", accent: "#0d9488", sunTint: "rgba(240, 232, 185, 0.09)" },
      alexandria:  { ground: "#ebe6dc", groundDark: "#d5cdbf", road: "#cfc6b4", roadLine: "#9f9583", wallTop: "#64748b", wallFront: "#3f4d63", houseTop: "#e2e8f0", houseFront: "#94a3b8", waterDeep: "#0c4a6e", waterShallow: "#0284c7", accent: "#4f46e5", sunTint: "rgba(215, 238, 255, 0.10)" },
      egypt_temple:{ ground: "#e9d2a0", groundDark: "#d4b77b", road: "#cca96e", roadLine: "#9d7b44", wallTop: "#8f6838", wallFront: "#634521", houseTop: "#d7b078", houseFront: "#a37943", waterDeep: "#1e3a8a", waterShallow: "#2563eb", accent: "#d97706", sunTint: "rgba(255, 215, 130, 0.11)" },
      redsea:      { ground: "#ecd1a2", groundDark: "#d6b47e", road: "#cea972", roadLine: "#9f7a47", wallTop: "#915b3b", wallFront: "#663c23", houseTop: "#d69f72", houseFront: "#9e673e", waterDeep: "#0369a1", waterShallow: "#06b6d4", accent: "#0ea5e9", sunTint: "rgba(205, 245, 255, 0.10)" }
    };

    const cachedThemeTextures = {};
    function getThemeTextures(themeKey) {
      if (cachedThemeTextures[themeKey]) return cachedThemeTextures[themeKey];
      const pal = THEME_PALETTES[themeKey] || THEME_PALETTES.mesopotamia;

      // Ground Sand / Soil Texture
      const gCan = document.createElement("canvas");
      gCan.width = TILE; gCan.height = TILE;
      const gCtx = gCan.getContext("2d");
      gCtx.fillStyle = pal.ground;
      gCtx.fillRect(0, 0, TILE, TILE);
      gCtx.strokeStyle = pal.groundDark;
      gCtx.lineWidth = 1.2;
      gCtx.globalAlpha = 0.35;
      gCtx.beginPath();
      gCtx.moveTo(6, 22); gCtx.quadraticCurveTo(26, 17, 46, 23);
      gCtx.moveTo(30, 58); gCtx.quadraticCurveTo(52, 53, 72, 60);
      gCtx.stroke();
      gCtx.fillStyle = pal.groundDark;
      [[14, 42, 2.2], [58, 18, 1.8], [66, 44, 2.0], [24, 70, 1.6]].forEach(([x, y, r]) => {
        gCtx.beginPath(); gCtx.arc(x, y, r, 0, Math.PI * 2); gCtx.fill();
      });

      // Dressed Limestone Ashlar Paved Road Texture
      const rCan = document.createElement("canvas");
      rCan.width = TILE; rCan.height = TILE;
      const rCtx = rCan.getContext("2d");
      rCtx.fillStyle = pal.road;
      rCtx.fillRect(0, 0, TILE, TILE);
      rCtx.strokeStyle = pal.roadLine;
      rCtx.globalAlpha = 0.38;
      rCtx.lineWidth = 1.3;
      // Ashlar courses
      rCtx.strokeRect(1, 1, 38, 25);
      rCtx.strokeRect(40, 1, 39, 25);
      rCtx.strokeRect(1, 27, 24, 26);
      rCtx.strokeRect(26, 27, 36, 26);
      rCtx.strokeRect(63, 27, 16, 26);
      rCtx.strokeRect(1, 54, 44, 25);
      rCtx.strokeRect(46, 54, 33, 25);
      rCtx.fillStyle = "rgba(255,255,255,0.16)";
      rCtx.fillRect(3, 3, 34, 4);
      rCtx.fillRect(28, 29, 32, 4);
      rCtx.fillRect(48, 56, 29, 4);

      cachedThemeTextures[themeKey] = { groundCanvas: gCan, roadCanvas: rCan };
      return cachedThemeTextures[themeKey];
    }

// Source-grounded relative urban plans. All screen geometry is deliberately schematic.
const ARCH_PLAN_DATA = {"ctesiphon":{"name":"ヴェー・アルダシール／クテシフォン都市圏","scope":"一部の囲郭・街区は発掘で確認。3世紀全市の復元はできない","period":"サーサーン朝初期。発掘された南西街区の主要系列は3世紀後半〜5世紀","phaseNote":"サーサーン朝初期。発掘された南西街区の主要系列は3世紀後半〜5世紀","orientation":"north-up","basis":"ヴェー・アルダシールの囲郭は亜円形。日干煉瓦の直線区間と張り出した半円形の塔を連ねる。 イタリア隊が調べた南西街区は、囲郭の内側に工房・商店・住宅が集まる区域。","unknowns":["全市の3世紀街路網、個々の宿と民家の位置、当時の河道、宮殿の確定位置・立面。遅い時期の壁厚や密集街区を建都直後へ一律に遡らせない。","東西・西岸という位置関係は現河道との概略関係。3世紀の古河道は未確定。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":3,"y":3,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"west-city","label":"亜円形の西岸都市","x":4,"y":3,"detail":"ヴェー・アルダシールの囲郭形と川を挟む都市圏を参照。輪郭・河道の距離は縮約。","evidence":"observed","sourceKeys":["ctesiphon-1"],"geometry":{"type":"line","points":[[3,1],[6,1],[7,3],[7,8],[6,9],[3,9],[1,7],[1,3],[3,1]]}},{"id":"work-quarter","label":"南西の作業区画","x":3,"y":7,"detail":"幅広い東西道の両側に発掘区があり、初期には井戸や炉を伴う開放空間があった。密集した後期建物は再現しない。","evidence":"observed","sourceKeys":["ctesiphon-1"],"geometry":{"type":"line","points":[[2,6],[6,6]]}},{"id":"river","label":"ティグリスと連絡路","x":8,"y":5,"detail":"河道は概略。画面の連絡路は実在した橋の復元ではない。","evidence":"reconstructed","sourceKeys":["ctesiphon-1"]}],"sources":[{"key":"ctesiphon-1","title":"CRAST, Veh-Ardashir: Italian excavations, stratigraphy and bibliography","url":"https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/"},{"key":"ctesiphon-2","title":"Caitlin Chaves Yates, The Metropolitan Museum’s Excavations at Ctesiphon (2018)","url":"https://www.metmuseum.org/de/essays/the-metropolitan-museums-excavations-at-ctesiphon"}]},"kirkuk":{"name":"カルハー／キルクーク","scope":"地形の参照は可能。3世紀の街路・建築位置は根拠不足","period":"3世紀の市街平面は未確認。現在の城塞に見える街並みは主に後世","phaseNote":"3世紀の市街平面は未確認。現在の城塞に見える街並みは主に後世","orientation":"north-up","basis":"キルクーク城塞のテルはハーサ川の左岸に位置する。 公開された城塞調査の説明は、頂部の後期オスマン期の街区・住宅と、その下に重なる未解明の遺跡を区別している。","unknowns":["3世紀の街路網・城門配置・神域・個々の家屋の平面は、今回確認できた調査資料では復元できない。中世・近世のモスク、市場、城門、教会をそのまま3世紀へ移さない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":10,"y":5,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"tell","label":"ハーサ川東側のテル","x":7,"y":2,"detail":"河川と高まりの位置関係を示す。現存する後期オスマン期街区を3世紀へ移していない。","evidence":"observed","sourceKeys":["kirkuk-1"]},{"id":"unknown-city","label":"市街内部は未復元","x":11,"y":3,"detail":"3世紀の街路・神域・城門の配置は未確認。開いた地面は遺構の存在しなかった空地を意味しない。","evidence":"reconstructed","sourceKeys":["kirkuk-1"],"geometry":{"type":"polygon","points":[[4,1],[14,1],[14,9],[4,9]]}}],"sources":[{"key":"kirkuk-1","title":"Narmeen A. Muhammadameen, The Citadel of Kirkuk: Reconnaissance and assessment of its archaeological heritage (Oxford, 2016)","url":"https://podcasts.ox.ac.uk/citadel-kirkuk-reconnaissance-and-assessment-its-archaeological-heritage-english-translation"},{"key":"kirkuk-2","title":"Kirkuk Citadel, Iraq tentative-list submission to UNESCO (2021)","url":"https://whc.unesco.org/en/tentativelists/6522/"}]},"dura":{"name":"ドゥラ・エウロポス","scope":"都市平面と主要建築の位置関係は発掘図で確認。立面・屋根と生活場面は別途復元","period":"244／245年以後、256年ごろの陥落・埋め立て以前を主な比較断面とする","phaseNote":"244／245年以後、256年ごろの陥落・埋め立て以前を主な比較断面とする","orientation":"north-up","basis":"西に防壁とパルミラ門、北と南に深い谷、東〜北東にユーフラテス河畔の崖がある。 直交街路の格子は真北・真東に一致しない。西の門からの主街路は図上で北東方向へ伸びる。","unknowns":["建築の高さや屋根、各居室の用途、当時の人物配置。陥落直前の防御盛土と、それ以前の使用状態を同時に描かない。 キリスト教建物の改修時期と改修後の住居機能は、2024年にも異なる再検討が公刊されているため、単一の居住・礼拝モデルを確定しない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":12,"y":3,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"wall","label":"斜行する西防壁とパルミラ門","x":4,"y":6,"detail":"発掘図の西壁を段階状に圧縮。門は画面の内側にあり、西端の矢印は地域移動用。","evidence":"observed","sourceKeys":["dura-4"],"geometry":{"type":"line","points":[[1,2],[2,4],[4,6],[6,9]]}},{"id":"street","label":"門から北東へ伸びる主街路","x":7,"y":4,"detail":"現地の直交街路は真北に一致しない。方位角・街区寸法は16×11画面用に縮約。","evidence":"reconstructed","sourceKeys":["dura-4"],"geometry":{"type":"line","points":[[4,6],[4,5],[6,5],[6,4],[8,4],[8,3],[10,3],[10,2]]}},{"id":"religious","label":"西壁沿いの宗教施設","x":3,"y":5,"detail":"北からミトラエウム、シナゴーグ、パルミラ門、キリスト教建物の相対順序を参照。","evidence":"observed","sourceKeys":["dura-2","dura-3","dura-4"],"geometry":{"type":"line","points":[[2,2],[3,5],[4,6],[5,7]]}},{"id":"ravines","label":"北南の谷と東の崖","x":13,"y":6,"detail":"北南の谷と東〜北東のユーフラテス河岸の台地端。対岸への矢印は実在の門ではない。","evidence":"observed","sourceKeys":["dura-1"]}],"sources":[{"key":"dura-1","title":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity","url":"https://duraeuropos.artgallery.yale.edu/"},{"key":"dura-2","title":"Yale University Art Gallery, Synagogue","url":"https://duraeuropos.artgallery.yale.edu/Synagogue"},{"key":"dura-3","title":"Yale University Art Gallery, Mithraeum","url":"https://duraeuropos.artgallery.yale.edu/Mithraeum"},{"key":"dura-4","title":"ISAW / Yale, Edge of Empires (2011), General Plan of Excavations, printed p.11 / PDF p.3","url":"https://isaw.nyu.edu/exhibitions/edge-of-empires/trading-at-the-edge-pottery-coins-and-household-objects-at-dura-europos/at_download/file#page=3"},{"key":"dura-5","title":"Camille Leon Angelo and Joshua Silver, Debating the domus ecclesiae at Dura-Europos (2024)","url":"https://doi.org/10.1017/S1047759424000126"},{"key":"dura-6","title":"David K. Pettegrew, The Christian Building at Dura-Europos: Rethinking the Archaeology of the World’s Oldest House Church (2024)","url":"https://doi.org/10.1086/730388"}]},"palmyra":{"name":"タドモル／パルミラ","scope":"主要な道路・神域・公共建築は発掘と調査で確認。未発掘住宅の室配置は不明","period":"主として3世紀前半〜中葉の都市。四分統治期の軍営・城壁を同時代にしない","phaseNote":"主として3世紀前半〜中葉の都市。四分統治期の軍営・城壁を同時代にしない","orientation":"north-up","basis":"市街はワディの南北に広がり、東にオアシス、西にエフカの泉がある。 ワディの北にある大列柱道路は、先行建築を避けるため二度方向を変える。西には南北方向の横断列柱道路がある。","unknowns":["全家屋の室内・高さ、すべての横町、3世紀各時点の城壁。後世の遺構を多く含む総合図は年代を選別して読む。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":4,"y":2,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"colonnade","label":"屈曲する大列柱道路","x":7,"y":3,"detail":"大列柱道路は二度向きを変える。西部で発掘された3世紀の車道は石灰岩の礫を突き固めたもの。八本の柱を立てた一画には六軒の店が並び、柱の前には石敷きの歩道があった。道の長さと店の配置は縮約し、木の建具や青銅像の姿は推定で補った。","evidence":"reconstructed","sourceKeys":["palmyra-1","palmyra-5","palmyra-6","palmyra-7","palmyra-8","palmyra-9"],"geometry":{"type":"line","points":[[1,4],[5,4],[5,3],[8,3],[8,4],[10,4],[10,5],[14,5]]}},{"id":"cross-street","label":"西の横断列柱道路","x":3,"y":3,"detail":"早い南北方向の列柱道路を大列柱道路と区別。","evidence":"observed","sourceKeys":["palmyra-1"],"geometry":{"type":"line","points":[[3,1],[3,6]]}},{"id":"bel","label":"ベル神殿の囲郭と西入口","x":12,"y":6,"detail":"東側のオアシスの縁にある方形囲郭。神殿は長い西側面から入る。輪郭は縮約。","evidence":"observed","sourceKeys":["palmyra-2"],"geometry":{"type":"polygon","points":[[11,5],[13,5],[13,8],[11,8],[11,5]]}},{"id":"wadi","label":"公共建築の南のワディ","x":7,"y":8,"detail":"乾いた谷筋と、その北側の道路・公共空間を分ける。","evidence":"reconstructed","sourceKeys":["palmyra-1"],"geometry":{"type":"line","points":[[1,7.5],[10,7.5]]}},{"id":"spring","label":"西のエフカの泉","x":1,"y":8,"detail":"泉は西、オアシスは東。宣教伝承の資料台は泉そのものの出土地点ではない。","evidence":"observed","sourceKeys":["palmyra-1"]}],"sources":[{"key":"palmyra-1","title":"Ministère de la Culture / Palmyra, Public and monumental edifices","url":"https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices"},{"key":"palmyra-2","title":"Ministère de la Culture / Palmyra, The Temple of Bel","url":"https://archeologie.culture.gouv.fr/palmyre/en/temple-bel"},{"key":"palmyra-3","title":"UNESCO, General map of the site of Palmyra by Ross Burns, report printed p.29","url":"https://whc.unesco.org/document/158694#page=29"},{"key":"palmyra-5","title":"Michał Gawlikowski, Palmyra Excavations 1996, the octostyle portico","url":"https://pcma.uw.edu.pl/wp-content/uploads/pam/PAM_1996_VIII/370.pdf"},{"key":"palmyra-6","title":"Michał Gawlikowski, Palmyra Excavations 1997, the octostyle portico","url":"https://pcma.uw.edu.pl/wp-content/uploads/pam/PAM_1997_IX/346.pdf"},{"key":"palmyra-7","title":"Marta Żuchowska, Palmyra: Test Trench in the Street of the Great Colonnade, pp. 291–294","url":"https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2003-tom-14/polish_archaeology_in_the_mediterranean-r2003-t14-s291-294.pdf"},{"key":"palmyra-8","title":"Getty Research Institute, Monumental Arch and Tetrapylon","url":"https://www.getty.edu/research/exhibitions_events/exhibitions/palmyra/monumental_arch_tetrapylon.html"},{"key":"palmyra-9","title":"Getty Research Institute, Colonnade Street in Palmyra","url":"https://www.getty.edu/research/exhibitions_events/exhibitions/palmyra/colonnade_street.html"},{"key":"palmyra-4","title":"Michał Gawlikowski, Le sanctuaire d’Allat à Palmyre, PAM Monograph Series 8 (2017), pp.15–16","url":"https://wuw.pl/data/include/cms/Le_sanctuaire_d39Allat__Palmyre_PAM_Monograph_Series_8_2017_lekki.pdf?v=1635330105360"}]},"myoshormos":{"name":"ミュオス・ホルモス：礁台上の集落と西側の潟湖港","scope":"発掘された港湾・集落の位置関係を圧縮した模式図。3世紀の全街路・岸線を復元した図ではない。","period":"港湾施設は前1世紀末〜後3世紀初頭の資料を中心に参照。中世イスラーム期の建物を混在させない。","phaseNote":"港湾施設は前1世紀末〜後3世紀初頭の資料を中心に参照。中世イスラーム期の建物を混在させない。","orientation":"north-up","basis":"中心集落は珊瑚礁の台地上。ローマ期の港湾施設は集落の西、潟湖の東縁にある。 潟湖は集落の背後の西側に広がり、南側の湾・水路を介して海とつながる。","unknowns":["3世紀の操業規模と個々の建物・街路の全体像。早期ローマ期の埠頭を3世紀にも同じ姿で使われた施設と断定できない。","宿と会話人物の配置はゲーム用。港の衰退と放棄を、唯一の原因による出来事として説明しない。","西端へ渡る連絡路はゲーム上の移動用で、古代の橋の復元ではない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":9,"y":2,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"lagoon","label":"集落西側の潟湖・内港","x":3,"y":5,"detail":"ローマ期の港湾施設は集落の西〜南西、潟湖の東縁にあった。","evidence":"observed","sourceKeys":["myoshormos-1"],"geometry":{"type":"polygon","points":[[1,2],[4,2],[4,8],[1,8]]}},{"id":"harbour","label":"造成された港湾施設","x":5,"y":6,"detail":"アンフォラや土・石を用いた地盤造成が発掘された。操業年代と3世紀の規模は区別する。","evidence":"observed","sourceKeys":["myoshormos-1"]},{"id":"reef","label":"珊瑚礁台地の集落","x":9,"y":4,"detail":"礁台上の集落を潟湖と紅海の間に置く。全街路は未復元。","evidence":"reconstructed","sourceKeys":["myoshormos-1","myoshormos-4"],"geometry":{"type":"polygon","points":[[5,1],[12,1],[12,8],[5,8]]}},{"id":"channel","label":"南の湾・水路","x":6,"y":9,"detail":"潟湖は南側の湾・水路を介して海とつながる。岸線は模式的。","evidence":"reconstructed","sourceKeys":["myoshormos-1"]}],"sources":[{"key":"myoshormos-1","title":"Peacock & Blue (eds.), Myos Hormos—Quseir al-Qadim II (2011), ch. 4, pp. 35–37, figs. 4.1–4.2","url":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/MyosHormos-Peacock%26Blue2011.pdf"},{"key":"myoshormos-2","title":"R. Thomas, Port Communities and the Erythraean Sea, BMSAES 18 (2012), fig. 6","url":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf"},{"key":"myoshormos-4","title":"Donald Whitcomb, Quseir al-Qadim and the Location of Myos Hormos (1996), pp. 750–752, Central Building A","url":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/MyosHormos-Whitcomb1996.pdf#page=5"},{"key":"myoshormos-3","title":"University of Southampton: Myos Hormos II 書誌・調査概要","url":"https://eprints.soton.ac.uk/336032/"}]},"elephantine":{"name":"エレファンティネ：島南端の市街と神域","scope":"島南端の古代都市を対象に、神域と中央街路の位置関係を表す。現在の遺跡見学路を古代の道として用いない。","period":"プトレマイオス・ローマ期の神域を参照。古王国〜中王国の層、現代の博物館と見学路、後世の施設は別年代として区別する。","phaseNote":"プトレマイオス・ローマ期の神域を参照。古王国〜中王国の層、現代の博物館と見学路、後世の施設は別年代として区別する。","orientation":"north-up","basis":"クヌム神域は中央の南北街路の東側にある。 サテト神殿はクヌム神殿の北側に位置し、その間の空間へ中央街路から儀礼の道が接続した。","unknowns":["3世紀に地上で見えたすべての住宅の形、屋根・高さ、細い路地の完全な復元。","露出している中王国の住宅や移築・再建部分を、3世紀に同じ姿で存在した建物とは扱わない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":4,"y":4,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"central-street","label":"神域西側の中央街路","x":6,"y":5,"detail":"プトレマイオス・ローマ期の神域と中央南北街路の関係を参照。","evidence":"observed","sourceKeys":["elephantine-2","elephantine-3"],"geometry":{"type":"line","points":[[6,1],[6,9]]}},{"id":"satet","label":"北東のサテト神域","x":10,"y":3,"detail":"クヌム神域より北側。古い層の住宅を3世紀の露出した街並みとして再現していない。","evidence":"observed","sourceKeys":["elephantine-2","elephantine-3"],"geometry":{"type":"polygon","points":[[8,2],[11,2],[11,4],[8,4]]}},{"id":"khnum","label":"クヌム神域","x":9,"y":6,"detail":"中央街路の東にある神域。年代別の建築図を比較し、未確認の上部構造は補わない。","evidence":"observed","sourceKeys":["elephantine-2","elephantine-3"],"geometry":{"type":"polygon","points":[[8,5],[11,5],[11,7],[8,7]]}},{"id":"riverbank","label":"東の河岸・水位観測施設","x":12,"y":5,"detail":"河岸のテラス・階段・ナイロメーターの関係を参照。","evidence":"observed","sourceKeys":["elephantine-2","elephantine-3"]},{"id":"philae-record","label":"フィラエについて読む資料台","x":7,"y":8,"detail":"フィラエは別の島。この位置にフィラエ神殿があったという表示ではない。","evidence":"game","sourceKeys":[]}],"sources":[{"key":"elephantine-1","title":"DAI / Swiss Institute, 47th season (2017–2018), §3a–b","url":"https://swissinst.ch/downloads/Report%20on%20the%2047th%20Season%202017-2018.pdf"},{"key":"elephantine-2","title":"DAI / Swiss Institute, 49th season (2019–2020), figs. 2, 5–7; §3.1","url":"https://swissinst.ch/downloads/Report%20on%20the%2049th%20Season%202019-2020.pdf"},{"key":"elephantine-3","title":"ERC PAThs, Sacri Lapides Aegypti: Elephantine","url":"https://paths-erc.eu/sacri-lapides-aegypti/elephantine/"}]},"panopolis":{"name":"パノポリス／アフミーム：未解明の市街","scope":"ナイル東岸という地理と、確認された神殿断片を手がかりとする場面。3世紀の街路図は確定できない。","period":"新王国の神殿遺構と300年ごろの著作は別の資料。ゾシモスの工房を出土建築として描かない。","phaseNote":"新王国の神殿遺構と300年ごろの著作は別の資料。ゾシモスの工房を出土建築として描かない。","orientation":"north-up","basis":"アフミームはナイルの東岸にあり、古代都市の大部分は現代市街の下に埋まっている。 ラムセス2世期の神殿の一部と巨大彫像が発見されているが、神殿全体や都市全体が露出しているわけではない。","unknowns":["3世紀の街路網、住宅区画、宿、錬金術の工房の正確な位置。","ゾシモスの著作から、本人の家や学派の建物を特定することはできない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":5,"y":3,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"nile","label":"ナイル東岸の市域","x":2,"y":5,"detail":"アフミームはナイル東岸。河岸の線は当時の測量復元ではない。","evidence":"reconstructed","sourceKeys":["panopolis-1"]},{"id":"temple","label":"確認された神殿の一部","x":9,"y":3,"detail":"ラムセス2世期の神殿断片と彫像が調査されている。ここから3世紀全市の区画は復元できない。","evidence":"observed","sourceKeys":["panopolis-1"]},{"id":"unknown","label":"現代市街の下の未解明域","x":12,"y":2,"detail":"街路、住居、ゾシモスの工房の位置は未詳。周囲の空白は未復元で、古代の広場ではない。","evidence":"reconstructed","sourceKeys":["panopolis-1"],"geometry":{"type":"polygon","points":[[4,1],[14,1],[14,9],[4,9]]}}],"sources":[{"key":"panopolis-1","title":"Hagage et al. (2023), Urban sprawl analysis of Akhmim city, Heritage Science 11:174, figs. 1, 6","url":"https://doi.org/10.1186/s40494-023-01008-0"}]},"lycopolis":{"name":"リュコポリス／アシュート：市域と西の墓域","scope":"都市・西方の墓域・河谷の位置関係を示す。詳細な古代街路を確定した復元ではない。","period":"第1中間期・中王国の墓と、後世のキリスト教修道院などを同一時期の市街として混在させない。","phaseNote":"第1中間期・中王国の墓と、後世のキリスト教修道院などを同一時期の市街として混在させない。","orientation":"north-up","basis":"古代市街は氾濫堆積物と現代の建築の下にあり、調査の主な対象は市街の西にあるゲベル・アシュート・アル＝ガルビーの墓域。 西方の岩山に多数の墓と後世の利用痕跡が確認されている。","unknowns":["3世紀の市内街路、神殿・住宅・哲学者の学舎の正確な配置。","反マニ教論の著者名を根拠に、アレクサンドロスの学舎を実在遺構として置かない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":7,"y":2,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"gebel","label":"西方の墓域と岩山","x":2,"y":4,"detail":"調査対象の中心は西方のゲベル・アシュート・アル＝ガルビー。市街の道とは別に扱う。","evidence":"observed","sourceKeys":["lycopolis-1"],"geometry":{"type":"polygon","points":[[1,1],[3,1],[3,9],[1,9]]}},{"id":"town","label":"河谷の市街・未復元域","x":9,"y":6,"detail":"古代市街は氾濫堆積と現代建築の下。通路と学者の会話位置はゲーム上の補完。","evidence":"reconstructed","sourceKeys":["lycopolis-1"]},{"id":"nile","label":"東のナイル側","x":14,"y":4,"detail":"河川と市街・墓域の大きな地理関係のみを示す。岸線は確定していない。","evidence":"reconstructed","sourceKeys":["lycopolis-1"]}],"sources":[{"key":"lycopolis-1","title":"Johannes Gutenberg University Mainz, Asyut project report (2020)","url":"https://press.uni-mainz.de/the-necropolis-of-asyut-as-an-important-element-of-egypts-cultural-memory/"},{"key":"lycopolis-2","title":"Freie Universität Berlin, The Asyut Project: Necropolis","url":"https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Research/Necropolis/index.html"}]},"kellis":{"name":"ケリス：トゥトゥ神域と住区","scope":"発掘された区画と通りの位置関係を参照。後3世紀末〜4世紀の住宅・文書は年代を示して比較する。","period":"教会群の主要な遺構は4世紀以降。3世紀の現役教会として描かない。Area Aの住宅にも年代差がある。","phaseNote":"教会群の主要な遺構は4世紀以降。3世紀の現役教会として描かない。Area Aの住宅にも年代差がある。","orientation":"north-up","basis":"住宅区域Area Aでは東西方向の主要街路が中央に認められる。トゥトゥ神殿の東門への接続は調査者が可能性として述べている。 House 4は神殿外囲壁の入口の真東に位置する。Houses 1–3の入口は南側。","unknowns":["未発掘部分のすべての街路、各住宅の3世紀中葉の正確な使用状況。","Houses 1–3のマニ教文書を、アッダーの同時代の訪問・住人との接触の証拠にはしない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":6,"y":2,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"tutu","label":"西のトゥトゥ神域と東門","x":3,"y":5,"detail":"発掘された神域と東入口を参照。囲郭全体の寸法は縮約。","evidence":"observed","sourceKeys":["kellis-1"],"geometry":{"type":"polygon","points":[[1,3],[5,3],[5,7],[1,7]]}},{"id":"axis","label":"Area A の東西街路","x":9,"y":5,"detail":"街路は発掘で確認。神殿東門へつながった可能性は調査者の推定。","evidence":"reconstructed","sourceKeys":["kellis-1"],"geometry":{"type":"line","points":[[5,5],[14,5]]}},{"id":"houses","label":"東側の住宅区・南入口","x":10,"y":7,"detail":"House 4は東門の東。Houses 1–3の南入口という関係を参照。住宅や文書の年代は3世紀末〜4世紀に分けて読む。","evidence":"observed","sourceKeys":["kellis-1","kellis-2","kellis-4"],"geometry":{"type":"polygon","points":[[7,6],[13,6],[13,8],[7,8]]}},{"id":"later","label":"後代の教会を比較する資料","x":13,"y":1,"detail":"4世紀以後の教会を3世紀の現役建築として立てず、年代比較の資料台とした。","evidence":"game","sourceKeys":[]}],"sources":[{"key":"kellis-1","title":"Monash University, Ancient Kellis: Area A","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a"},{"key":"kellis-2","title":"Monash University, Houses 1, 2 and 3","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3"},{"key":"kellis-4","title":"Bowen, Chandler & Martin, Buried History 41 (2005), pp. 53–55, figures 3–4","url":"https://arts.monash.edu/__data/assets/pdf_file/0008/1787570/buried-history-2005-41.pdf#page=5"},{"key":"kellis-3","title":"Monash University, Area B / C","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-c"}]},"narmouthis":{"name":"ナルムティス：南北の神殿軸と東の神殿C","scope":"ピサ大学調査の神域配置を中心とする。街全体の全建物を復元したものではない。","period":"北の列柱広場はおそらく2世紀の改変。5〜6世紀の教会やディオクレティアヌス期の軍営を、宣教開始時の街へ一律に遡らせない。","phaseNote":"北の列柱広場はおそらく2世紀の改変。5〜6世紀の教会やディオクレティアヌス期の軍営を、宣教開始時の街へ一律に遡らせない。","orientation":"north-up","basis":"中王国の神殿Aに、プトレマイオス期の神殿Bが北側で接する。南北の囲壁門がある。 南の大門の外にはスフィンクスを伴う参道が延びる。北側にはローマ期の列柱付き広場が加えられた。","unknowns":["未発掘の住区と細街路、宿・家人・書庫の正確な位置。","マニ教写本が現代に発見されたことから、3世紀のマニ教図書館の所在地は確定できない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":3,"y":3,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"ab","label":"神殿Aと北に接するB","x":7,"y":4,"detail":"中王国の神殿Aと、その北に接するプトレマイオス期のB。配置を参照した輪郭で、柱間寸法の復元ではない。","evidence":"observed","sourceKeys":["narmouthis-1"],"geometry":{"type":"polygon","points":[[5,2],[9,2],[9,6],[5,6]]}},{"id":"north","label":"北の列柱広場","x":7,"y":1,"detail":"ローマ期、おそらく2世紀に加えられた北側の列柱付き広場。","evidence":"observed","sourceKeys":["narmouthis-1"],"geometry":{"type":"line","points":[[5,1],[9,1]]}},{"id":"c","label":"東側の神殿C","x":12,"y":4,"detail":"A・Bの東にある独立したワニ祭祀の聖域。","evidence":"observed","sourceKeys":["narmouthis-1"],"geometry":{"type":"polygon","points":[[11,3],[13,3],[13,5],[11,5]]}},{"id":"dromos","label":"南門とスフィンクス参道","x":7,"y":8,"detail":"囲壁南門から南へ続く軸線。街全体を均一な格子にはしない。","evidence":"observed","sourceKeys":["narmouthis-1"],"geometry":{"type":"line","points":[[7,6],[7,10]]}},{"id":"codex","label":"400年ごろの写本を読む","x":3,"y":8,"detail":"写本の資料地点は3世紀のマニ教図書館の出土位置ではない。","evidence":"game","sourceKeys":[]}],"sources":[{"key":"narmouthis-1","title":"Università di Pisa, Medinet Madi: 調査・建築報告","url":"https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/"}]},"memphis":{"name":"メンフィス市域と西方墓域","scope":"河谷の市域と西方のサッカラを、縮尺を分けて配置した概念図。連続する一街区ではない。","period":"新王国以前からの遺構を含む広い地域。墓域と都市の資料を同一年代の街並みとして扱わない。","phaseNote":"新王国以前からの遺構を含む広い地域。墓域と都市の資料を同一年代の街並みとして扱わない。","orientation":"north-up","basis":"サッカラは西の砂漠台地、メンフィスの都市遺構は東の河谷に位置する。 都市は河道の変化とともに移動し、確認された神殿区画は全市の3世紀街路図を構成しない。","unknowns":["3世紀の街路網、ナイル河道、中央プタハ神殿の全体形態。","ゲームの渡河地点・宿・家は発掘確認された施設ではない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":9,"y":7,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"saqqara","label":"西方のサッカラ墓域","x":2,"y":3,"detail":"西の砂漠台地の墓域。市域との距離を縮約した別地域で、隣接する同尺度街区ではない。","evidence":"observed","sourceKeys":["memphis-1"],"geometry":{"type":"polygon","points":[[1,1],[4,1],[4,9],[1,9]]}},{"id":"transition","label":"縮尺を分ける未復元の間隔","x":5,"y":5,"detail":"砂地の帯が墓域と河谷の市域を分ける。接続路はゲーム上の移動用。","evidence":"game","sourceKeys":[],"geometry":{"type":"line","points":[[5,1],[6,9]]}},{"id":"temple","label":"河谷の神殿遺構の区画","x":10,"y":4,"detail":"AERAが記録した複数の遺構区画を参照。中央プタハ神殿の形や3世紀の全街路を確定していない。","evidence":"reconstructed","sourceKeys":["memphis-1"],"geometry":{"type":"polygon","points":[[8,3],[12,3],[12,6],[8,6]]}},{"id":"river","label":"東の河川側・河道は未確定","x":14,"y":6,"detail":"当時の河道は変化しており、ゲームの汀線や渡河場所を3世紀の港と扱わない。","evidence":"reconstructed","sourceKeys":["memphis-1"]}],"sources":[{"key":"memphis-1","title":"AERA — Memphis、調査区画と遺産記録","url":"https://aeraweb.org/projects/memphis/"},{"key":"memphis-2","title":"UCL Digital Egypt — Memphis background","url":"https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html"}]},"pelusium":{"name":"ペルシウム：劇場の発掘区画","scope":"2〜3世紀の劇場と東入口の排水路・舗装を中心にする。全市街・当時の汀線は未復元。","period":"劇場は2〜3世紀。後期ローマ・ビザンツ期の城塞と教会はこの場面に置かない。","phaseNote":"劇場は2〜3世紀。後期ローマ・ビザンツ期の城塞と教会はこの場面に置かない。","orientation":"north-up","basis":"劇場区画には東側入口と東西方向の排水路・舗装が確認されている。 北のSector 1、北東のSector 2は別調査区で、遺構の年代は劇場と一律ではない。","unknowns":["市街全体、当時の海岸線、発掘で裏付けられていない市場。","北区画の店舗・住宅は3世紀後半〜4世紀。北東のモザイクは年代幅があり、3世紀中葉の現役施設として建てない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":4,"y":4,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"theatre","label":"2〜3世紀の劇場区画","x":7,"y":8,"detail":"劇場と東側の入口を発掘報告で確認。輪郭は縮約している。","evidence":"observed","sourceKeys":["pelusium-1"],"geometry":{"type":"line","points":[[5,7],[5,8],[6,9],[8,9],[9,8],[9,7]]}},{"id":"drain","label":"東入口の東西排水路・舗装","x":10,"y":6,"detail":"劇場東側の排水路と舗装を参照。画面全幅の道は接続を補ったもの。","evidence":"reconstructed","sourceKeys":["pelusium-1"],"geometry":{"type":"line","points":[[8,6],[13,6]]}},{"id":"north-sector","label":"北のSector 1・年代を分ける","x":7,"y":3,"detail":"3世紀後半〜4世紀の店舗・住宅。3世紀中葉の建物群として実体化せず、調査区の位置を示す。","evidence":"reconstructed","sourceKeys":["pelusium-1"]},{"id":"northeast","label":"Sector 2・モザイクの年代幅","x":10,"y":3,"detail":"北区画より東。モザイクの年代は未確定で、ここでは未復元域として残す。","evidence":"reconstructed","sourceKeys":["pelusium-1"]},{"id":"coast","label":"北の海・潟湖の概略","x":7,"y":1,"detail":"3世紀の汀線を確定した輪郭ではない。","evidence":"reconstructed","sourceKeys":["pelusium-1"]}],"sources":[{"key":"pelusium-1","title":"K. Jakubiak, Pelusium: Tell Farama, PAM 17 (2007), pp.125–135, plans","url":"https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/2007-tom-17/polish_archaeology_in_the_mediterranean-r2007-t17-s125-135.pdf"}]},"alexandria":{"name":"アレクサンドリア：二つの海港と南の湖","scope":"港湾と都市軸の相対関係を示す。方位に対して斜行する実際の街路を圧縮しており、測量図ではない。","period":"ヘレニズム・ローマ期の港湾と街路を比較。各建物には年代差がある。","phaseNote":"ヘレニズム・ローマ期の港湾と街路を比較。各建物には年代差がある。","orientation":"north-up","basis":"北のファロス島と本土をヘプタスタディオンが結び、東の大港と西のエウノストス港を分ける。 都市の南には海港と別のマレオティス湖と湖港がある。都市の街路は交差する主軸をもつ。","unknowns":["キボトスの正確な範囲、3世紀の全住宅区画、ムセイオンと書庫の建物形態。","3世紀末の記念柱や後代のコム・エル＝ディッカの講堂を、宣教開始時の建物としない。","全座標・線長・面積・高さはゲーム用の縮約。確認された要素の表示も、測量位置や立面の完全復元を意味しない。"],"features":[{"id":"game-buildings","label":"旅人の宿・家・会話の場所","x":4,"y":6,"detail":"宿・家人・人物と接続路はゲーム上の補完。発掘された建物・古代の住所として表示していない。","evidence":"game","sourceKeys":[]},{"id":"island","label":"ファロス島と東端の灯台","x":11,"y":1,"detail":"島は本土の北、灯台は島の東端。輪郭と距離は縮約。","evidence":"observed","sourceKeys":["alexandria-1"],"geometry":{"type":"line","points":[[2,1],[11,1]]}},{"id":"causeway","label":"堤道と東西の海港","x":6,"y":3,"detail":"本土とファロス島を結ぶ約1,300メートルの堤道が、東の大港と西のエウノストス港を隔てた。船は堤道の二か所で橋の下を通って両港を行き来できた。","evidence":"observed","sourceKeys":["alexandria-1"],"geometry":{"type":"line","points":[[6,1],[6,4]]}},{"id":"avenues","label":"交差する都市の主軸","x":8,"y":5,"detail":"現地の街路は真北に対して斜行する。画面では角度と幅を圧縮している。","evidence":"reconstructed","sourceKeys":["alexandria-1","alexandria-3","alexandria-4"],"geometry":{"type":"line","points":[[1,5],[14,5]]}},{"id":"lake","label":"南のマレオティス湖","x":6,"y":10,"detail":"北の海港と別の水域。湖港の操作用船着き場は復元された特定施設ではない。","evidence":"reconstructed","sourceKeys":["alexandria-1"]},{"id":"library","label":"史料を読む創作の書庫","x":10,"y":4,"detail":"ムセイオンや王立図書館の3世紀の所在地・建築の復元ではない。","evidence":"game","sourceKeys":[]}],"sources":[{"key":"alexandria-1","title":"CEAlex — Harbours in Antiquity（都市・港湾の研究図）","url":"https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/"},{"key":"alexandria-2","title":"CEAlex — CartAlex、発掘と復元のレイヤー","url":"https://maps.cealex.org/maps/alex/guide/en/"},{"key":"alexandria-3","title":"G. Majcherek (2021), Streets and houses of Roman Alexandria revisited","url":"https://doi.org/10.15184/aqy.2020.242"},{"key":"alexandria-4","title":"Achilles Tatius, Leucippe and Clitophon 5.1","url":"https://www.cyberlibrary.org/en/books/the-greek-romances-of-heliodorus-longus-and-achilles-tatius-com-96781d7e/chapters/18/"}]}};
const ARCH_URBAN_LAYOUTS = {"ctesiphon":{"grid":["RRRRR^RR~~RRRRRR","RUUWW:WW~~UUUUUR","RUULU:UW~~UUUUUR","RWW#U:UW~~UUUUUR","RWLUU:UW~~UUUUUR","<....:..==...L.R","RW:::::W~~UUUUUR","RWFFU:UW~~U#UUUR","RWUFU:FW~~UUUUUR","RWWWW:WU~~UUUUUR","RRRRRRRR~~RRRRRR"],"landmarks":{"lm_ctes_round":{"x":3,"y":2},"lm_ctes_seal":{"x":2,"y":4},"lm_ctes_iwan":{"x":13,"y":5}},"npcHints":{"gym_ctes":[12,4],"heal_ctes":[11,6],"npc_pattig":[4,7]}},"kirkuk":{"grid":["~~RRRRRRRRRRRRRR","~~UUURRRRUUUUUUR","~~UUURRRRUUUUUUR","~~UU..LRRRUUUUUR","~~UU.UUUUUUUUUUR","<=.......U#UUUUR","~~UUUUUU.UUUUUUR","~~UUUUU..UUULUUR","~~UUUUU.U#UUUUUR","~~UUUUU.UUUUUUUR","~~RRRRRvRRRRRRRR"],"landmarks":{"lm_kirkuk_citadel":{"x":6,"y":3},"lm_kirkuk_syr":{"x":12,"y":7}},"npcHints":{"gym_kirkuk":[7,4],"heal_kirkuk":[10,7],"chest_kirkuk":[13,8]}},"dura":{"grid":["RRRRRRRRRRRRRR~~","RRRRRRRRRRRRRR~~","RWL:UUFFUU::::=>","RSW:::UU:::F#U~~","RSWWU::::F:::U~~","RSSL:::U:::UUU~~","<::::U::::::UL~~","RSSSULU:::FFUU~~","RSSSSW::UUU#UU~~","RRRRRRWRRRRRRR~~","RRRRRRRRRRRRRR~~"],"landmarks":{"lm_dura_mithras":{"x":2,"y":2},"lm_dura_synagogue":{"x":3,"y":5},"lm_dura_church":{"x":5,"y":7},"lm_dura_cliff":{"x":13,"y":6}},"npcHints":{"gym_dura":[7,5],"heal_dura":[12,7]}},"palmyra":{"grid":["RRRRRRRRRRRRRRRR","RSS:SSSSSSSSSSSR","RSS:#SLSSSSSSSSR","RSS:S::::SSSSSSR","<:::::SS:::SSSSR","RSS:SSSSSS:FFF:>","RSS:S#SSSSS:.FGR","RUUUUUUUUUUFLFGR","R~LUUUU.UUUFFFGR","R~SSSSS.SSSSSSGR","RRRRRRRvRRRRRRRR"],"landmarks":{"lm_pal_tetra":{"x":6,"y":2},"lm_pal_bel":{"x":12,"y":7},"lm_pal_efqa":{"x":2,"y":8}},"npcHints":{"gym_palmyra":[7,5],"heal_palmyra":[4,6]}},"myoshormos":{"grid":["~~~~~RRR^RRRR~~~","~~~~~UUU.UUUU~~~","~~~~~UUU.#UUU~~~","~~~~~UFF.UUUU~~~","<=======.UUUU~~~","~~~~~:UU.UFFU~~~","~~~~=LUU.UUUU~~~","~~~~~:UU.U#UU~~~","~~~~~UUU.UUUU~~~","~~~~~~~~=~~~~~~~","~~~~~~~~v~~~~~~~"],"landmarks":{"lm_myos_pier":{"x":5,"y":6}},"npcHints":{"gym_myos":[7,5],"heal_myos":[9,7]}},"elephantine":{"grid":["~~~~~~^~~~~~~~~~","~~~~~U:UUUUU~~~~","~~~~~U:UFFFF~~~~","~~~~UU:U:.LFU~~~","~~~~#U::FFFFU~~~","~~~~UU:::FFFL~~~","~~~~LU:U:L.FU~~~","~~~~UU:UFFFFU~~~","~~~~~#:LUUU..~~~","~~~~~U:UUUU~~~~~","~~~~~~~~~~~~~~~~"],"landmarks":{"lm_ele_nilometer":{"x":12,"y":5},"lm_ele_khnum":{"x":9,"y":6},"lm_ele_aramaic":{"x":4,"y":6},"lm_ele_philae":{"x":7,"y":8},"lm_ele_arch":{"x":10,"y":3}},"npcHints":{"gym_elephantine":[7,6],"heal_elephantine":[6,7]}},"panopolis":{"grid":["~~RRRRR^RRRRRRRR","~~UUUUU.UUUUUUUR","~~UUUUU.FFFUUUUR","~~UUU#U.FLUUUUUR","~~UUUU.....ULUUR","~~UUUU.UUU.UUUUR","~~UGGU.UUU.....>","~~UGGU..U#UUUUUR","~~UGGUU.UUULUUUR","~~UUUUU.UUUUUUUR","~~RRRRRvRRRRRRRR"],"landmarks":{"lm_pan_min":{"x":9,"y":3},"lm_pan_linen":{"x":12,"y":4},"lm_pan_zosimos":{"x":11,"y":8}},"npcHints":{"gym_panopolis":[12,7],"heal_panopolis":[8,7]}},"lycopolis":{"grid":["RRRSSR^RRRRRRR~~","RRRSSU.UUUUUUU~~","RRRSSU.#UUUUUU~~","RRRSSU...LUUUU~~","RRRSSUUU.UUUUU~~","<..........====>","RRRSSUUUUUU.UU~~","RRRSGGUU....#U~~","RRRSGGUULUUUUU~~","RRRSSUUU.UUUUU~~","RRRSSRRRvRRRRR~~"],"landmarks":{"lm_lyco_schole":{"x":9,"y":3},"lm_lyco_l4":{"x":8,"y":8}},"npcHints":{"gym_lyco":[10,4],"heal_lyco":[12,6]}},"kellis":{"grid":["RRRRRRRRRRRRRRRR","RSSSSSUUUUUUULUR","RSSSSS#UFFFUFFUR","RFFFFFUUFUFUFFUR","RF...FUUUUUUUUUR","RF.L.::::::::::>","RF...FUFFFUFFFUR","RFFFFFUFLFUFLFUR","RSSSS#UF:FUF:FUR","RSSSSSSSSSSSSSSR","RRRRRRRRRRRRRRRR"],"landmarks":{"lm_kel_tutu":{"x":3,"y":5},"lm_kel_house3":{"x":8,"y":7},"lm_kel_church":{"x":13,"y":1},"lm_kel_loom":{"x":12,"y":7}},"npcHints":{"gym_kellis":[6,6],"heal_kellis":[6,7]}},"narmouthis":{"grid":["RRRRRRR^RRRRRRRR","RSSUUUU:UUUUUSSR","RSSUUFF:FFUUUSSR","RSS#UFF:FFUFFFSR","RSSUUF.L.FU:LFSR","RSSUUF.:.FUFFFSR","RSSUUFF:FFUUUSSR","RSSUUUU:UUUUUSSR","RSSLUUU:UU#UUSSR","RSSSSSS:SSSSSSSR","RRRRRRRvRRRRRRRR"],"landmarks":{"lm_narm_croc":{"x":12,"y":4},"lm_narm_ostraca":{"x":7,"y":4},"lm_narm_codices":{"x":3,"y":8}},"npcHints":{"gym_narm":[4,5],"heal_narm":[10,7]}},"memphis":{"grid":["RRRRRSS^RRRRRR~~","RSSSSSS.UUUUUU~~","RSSSSSS.UUUU#U~~","RSLSSSS.FFFFUU~~","RSSSSSS.FLULUU~~","RS............=>","RSSSSSS.UUFFFU~~","RSSSSSS.U#UUUU~~","RSSSSSS.UUUUUU~~","RSSSSSS.UUUUUU~~","RRRRRSSvRRRRRR~~"],"landmarks":{"lm_mem_saqqara":{"x":2,"y":3},"lm_mem_ptah":{"x":9,"y":4},"lm_mem_colossus":{"x":11,"y":4}},"npcHints":{"gym_memphis":[10,5],"heal_memphis":[8,7]}},"pelusium":{"grid":["~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~","GGGUUUUUUUUUUUUR","GGGUUUUUUUUUUUUR","GGGU#UUUUUUUUUUR","GGGUUUUUUUUUUUUR","<:::::::::.::::>","GGGUUFUUUF.U#UUR","GGGUUFULUF.UUUUR","GGGUUUFFFU.UUUUR","GGGRRRRRRRvRRRRR"],"landmarks":{"lm_pel_fort":{"x":7,"y":8}},"npcHints":{"gym_pel":[8,5],"heal_pel":[11,7]}},"alexandria":{"grid":["~~~~~~~~~~~~~~~~","~~SSSSSSSSSL~~~~","~~~~~~=~~~~~~~~~","~~~~~~=~~~~~~~~~","UFFUUUUL:ULUUFFU",":::::::::::::::>","UUFF#UUU:UUFFUUU","UULUUFFU:UUUUUUU","UUUUUUUU:UUU#UUU","~~~~~~~~~=~~~~~~","~~~~~~~~~v~~~~~~"],"landmarks":{"lm_alex_pharos":{"x":11,"y":1},"lm_alex_canopus":{"x":7,"y":4},"lm_alex_museion":{"x":10,"y":4},"lm_alex_serapeum":{"x":2,"y":7}},"npcHints":{"gym_alex":[5,6],"heal_alex":[11,8],"npc_alex_sailor":[10,8]}}};

function archaeologicalMainFloor(zone){
 const visited=new Set(),components=[];
 for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
  const k=x+','+y;if(visited.has(k)||!archaeologicalWalkable(zone,x,y)||gateDestination(zone,x,y))continue;
  const queue=[{x,y}];visited.add(k);
  for(let i=0;i<queue.length;i++)for(const[dx,dy]of [[0,1],[1,0],[0,-1],[-1,0]]){const xx=queue[i].x+dx,yy=queue[i].y+dy,key=xx+','+yy;if(visited.has(key)||!archaeologicalWalkable(zone,xx,yy)||gateDestination(zone,xx,yy))continue;visited.add(key);queue.push({x:xx,y:yy});}
  components.push(queue);
 }
 return components.sort((a,b)=>b.length-a.length)[0]||[];
}
function archaeologicalWalkable(zone,x,y){
 if(x<0||y<0||x>=GRID_W||y>=GRID_H)return false;
 if('RW#~BCTHMLF'.includes(zone.grid[y][x]))return false;
 return !zone.npcs.some(n=>n.x===x&&n.y===y)&&!zone.furniture?.some(f=>f.x===x&&f.y===y);
}
function archaeologicalReachable(zone){
 const start=findSafeZoneSpawn(zone),seen=new Set([start.x+','+start.y]),queue=[start];
 for(let i=0;i<queue.length;i++)for(const[dx,dy]of [[0,1],[1,0],[0,-1],[-1,0]]){
  const x=queue[i].x+dx,y=queue[i].y+dy,k=x+','+y;
  if(seen.has(k)||!archaeologicalWalkable(zone,x,y))continue;
  seen.add(k);if(!gateDestination(zone,x,y))queue.push({x,y});
 }
 return seen;
}
function archaeologicalSafePosition(zone,x,y){
 if(!zone?.archaeologyRevision)return !isBlockedTile(zone,x,y);
 return archaeologicalWalkable(zone,x,y)&&!gateDestination(zone,x,y)&&archaeologicalReachable(zone).has(x+','+y);
}
function initArchaeologicalUrbanPlans(){
 for(const[id,layout]of Object.entries(ARCH_URBAN_LAYOUTS)){
  const z=OVERWORLD_ZONES[id];if(!z||z.archaeologyRevision===3)continue;
  z.grid=layout.grid.slice();z.archaeologyRevision=3;
  for(const lm of z.landmarks){const at=layout.landmarks[lm.id];if(at){lm.x=at.x;lm.y=at.y;}}
  // Existing record IDs, rewards and content remain stable. Unlocated texts stay reading points.
  const readingOnly=['lm_kirkuk_citadel','lm_kirkuk_syr','lm_pal_tetra','lm_pal_bel','lm_pal_efqa','lm_ele_aramaic','lm_ele_philae','lm_ele_arch','lm_pan_linen','lm_pan_zosimos','lm_lyco_schole','lm_lyco_l4','lm_kel_house3','lm_kel_church','lm_kel_loom','lm_narm_codices','lm_mem_ptah','lm_mem_colossus','lm_alex_canopus','lm_alex_museion','lm_alex_serapeum','lm_ctes_iwan','lm_ctes_seal','lm_ctes_round'];
  for(const l of z.landmarks)if(readingOnly.includes(l.id))l.model='archive';
  const npcs=z.npcs.slice();z.npcs=[];
  for(const n of npcs){
   const hint=layout.npcHints[n.id]||[n.x,n.y],candidates=[],main=archaeologicalMainFloor(z),mainKeys=new Set(main.map(p=>p.x+','+p.y));
   for(let y=1;y<10;y++)for(let x=1;x<15;x++){
    if(!archaeologicalWalkable(z,x,y)||gateDestination(z,x,y)||z.grid[y][x]==='=')continue;
    const free=[[0,1],[1,0],[0,-1],[-1,0]].filter(([dx,dy])=>archaeologicalWalkable(z,x+dx,y+dy)).length;
    if(free<3||!mainKeys.has(x+','+y))continue;
    z.npcs.push({x,y});const remaining=archaeologicalMainFloor(z).length;z.npcs.pop();if(remaining!==main.length-1)continue;
    candidates.push({x,y,score:Math.abs(x-hint[0])+Math.abs(y-hint[1])+(z.grid[y][x]===':'?4:0)});
   }
   const at=candidates.sort((a,b)=>a.score-b.score||a.y-b.y||a.x-b.x)[0];
   if(!at)throw Error('No safe character position: '+n.id);
   n.x=at.x;n.y=at.y;z.npcs.push(n);
  }
  const e=ARCH_PLAN_DATA[id];z.sub=e.name;z.hint=e.scope+' 未復元域とゲーム上の建物は「考古学資料」で区別できます。';
  z.archaeologyCaption=['kirkuk','panopolis','lycopolis','memphis'].includes(id)?'街路未復元 · 地形と調査区画の略図':'遺構の相対配置を参照した略図';
  z.localMap={revision:3,northUp:true,note:e.scope,limit:e.unknowns.join(' '),features:e.features.filter(f=>f.evidence!=='game').map(f=>f.label)};
 }
}

// V9_DISTRICT_WALKS
const DISTRICT_LAYOUTS = [{"id":"district_ctesiphon_crafts","parentCity":"ctesiphon","title":"工房の中庭","sub":"ヴェー・アルダシールの作業区画","hint":"井戸と炉のある開いた作業場。南の道標から街へ戻れます。","anchor":"lm_ctes_round","recordsAt":[[4,3],[12,4],[3,7]],"npcAt":[10,6],"detailProps":[{"id":"district_ctesiphon_crafts_detail_0","kind":"well","x":3.8,"y":3.5,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_1","kind":"oven","x":12,"y":3.6,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_2","kind":"stackedbrick","x":2.4,"y":6.7,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_3","kind":"pottery","x":5.2,"y":2.7,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_4","kind":"basket","x":5.6,"y":3.2,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_5","kind":"drain","x":7.2,"y":4.5,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_6","kind":"bench","x":10.6,"y":2.6,"evidence":"game"},{"id":"district_ctesiphon_crafts_detail_7","kind":"reedmat","x":3,"y":8,"evidence":"game"}],"grid":["RRRRRRRRRRRRRRRR","R.####....####.R","R.####....####.R","R..............R","R..............R","R::::::::::::::R","R.......:......R","R.###...:..###.R","R.###...:..###.R","R.......:......R","RRRRRRRRvRRRRRRR"]},{"id":"district_dura_courts","parentCity":"dura","title":"住居の中庭","sub":"ドゥラ・エウロポスの生活空間","hint":"街路から中庭へ。家の道具を調べ、人の話を聞いてみましょう。","anchor":"lm_dura_synagogue","recordsAt":[[4,2],[12,3],[3,8]],"npcAt":[11,5],"detailProps":[{"id":"district_dura_courts_detail_0","kind":"lamp","x":4,"y":2.4,"evidence":"game"},{"id":"district_dura_courts_detail_1","kind":"pottery","x":12.3,"y":3.1,"evidence":"game"},{"id":"district_dura_courts_detail_2","kind":"basket","x":3.1,"y":7.8,"evidence":"game"},{"id":"district_dura_courts_detail_3","kind":"well","x":4.1,"y":4.3,"evidence":"game"},{"id":"district_dura_courts_detail_4","kind":"bench","x":5.7,"y":4.7,"evidence":"game"},{"id":"district_dura_courts_detail_5","kind":"reedmat","x":10.5,"y":3.3,"evidence":"game"},{"id":"district_dura_courts_detail_6","kind":"amphora","x":12.6,"y":5.6,"evidence":"game"},{"id":"district_dura_courts_detail_7","kind":"crate","x":2.4,"y":6.5,"evidence":"game"}],"grid":["RRRRRRRRRRRRRRRR","R.#####.:.####.R","R.#####.:.####.R","R.#...#.:....#.R","R.#...#.:....#.R","R.#...#.:....#.R","R.......:....#.R","R::::::::::::::R","R.####..:..###.R","R.......:......R","RRRRRRRRvRRRRRRR"]},{"id":"district_palmyra_colonnade","parentCity":"palmyra","title":"列柱通り","sub":"タドモルの往来と店先","hint":"柱の陰を歩き、店先の品と街路のつくりを確かめましょう。","anchor":"lm_pal_tetra","recordsAt":[[3,3],[12,3],[11,8]],"npcAt":[6,6],"detailProps":[{"id":"district_palmyra_colonnade_detail_0","kind":"column","x":2,"y":3.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_1","kind":"column","x":2,"y":6.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_2","kind":"column","x":5,"y":3.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_3","kind":"column","x":5,"y":6.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_4","kind":"column","x":8,"y":3.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_5","kind":"column","x":8,"y":6.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_6","kind":"column","x":11,"y":3.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_7","kind":"column","x":11,"y":6.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_8","kind":"column","x":14,"y":3.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_9","kind":"column","x":14,"y":6.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_10","kind":"amphora","x":3,"y":2.9,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_11","kind":"basket","x":12,"y":2.9,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_12","kind":"bench","x":11,"y":7.7,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_13","kind":"tray","x":6.2,"y":2.8,"evidence":"game"},{"id":"district_palmyra_colonnade_detail_14","kind":"crate","x":13,"y":7.6,"evidence":"game"}],"grid":["RRRRRRRRRRRRRRRR","R####.####.####R","R####.####.####R","R..............R","R..............R","R::::::::::::::R","R.......:......R","R.......:......R","R.####..:.####.R","R.......:......R","RRRRRRRRvRRRRRRR"]},{"id":"district_alexandria_harbour","parentCity":"alexandria","title":"海港の波止場","sub":"アレクサンドリアの二つの海港","hint":"荷揚げ場から、海港と堤道の関係を眺めます。","anchor":"lm_alex_canopus","recordsAt":[[4,4],[11,4],[12,3]],"npcAt":[6,4],"detailProps":[{"id":"district_alexandria_harbour_detail_0","kind":"boat","x":3.9,"y":1.4,"evidence":"game"},{"id":"district_alexandria_harbour_detail_1","kind":"boat","x":11.5,"y":1.5,"evidence":"game"},{"id":"district_alexandria_harbour_detail_2","kind":"rope","x":4,"y":4,"evidence":"game"},{"id":"district_alexandria_harbour_detail_3","kind":"amphora","x":11,"y":4,"evidence":"game"},{"id":"district_alexandria_harbour_detail_4","kind":"net","x":11.7,"y":7.6,"evidence":"game"},{"id":"district_alexandria_harbour_detail_5","kind":"crate","x":3,"y":5.7,"evidence":"game"},{"id":"district_alexandria_harbour_detail_6","kind":"basket","x":5.2,"y":5.8,"evidence":"game"},{"id":"district_alexandria_harbour_detail_7","kind":"bench","x":11,"y":8.2,"evidence":"game"}],"grid":["~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~","~~~::::::::::~~~","~~~.....:....~~~","R::::::::::::::R","R.####..:..###.R","R.####..:..###.R","R.......:......R","R.......:......R","RRRRRRRRvRRRRRRR"]},{"id":"district_myoshormos_quay","parentCity":"myoshormos","title":"潟湖の荷揚げ場","sub":"ミュオス・ホルモスの内港","hint":"西の水面が潟湖。礁台の上を歩いて荷の置き場へ向かいます。","anchor":"lm_myos_port","recordsAt":[[6,3],[12,4],[11,8]],"npcAt":[7,6],"detailProps":[{"id":"district_myoshormos_quay_detail_0","kind":"boat","x":2.8,"y":4.5,"evidence":"game"},{"id":"district_myoshormos_quay_detail_1","kind":"amphora","x":6,"y":2.8,"evidence":"game"},{"id":"district_myoshormos_quay_detail_2","kind":"rope","x":11.7,"y":4,"evidence":"game"},{"id":"district_myoshormos_quay_detail_3","kind":"net","x":10.7,"y":7.7,"evidence":"game"},{"id":"district_myoshormos_quay_detail_4","kind":"crate","x":12,"y":3,"evidence":"game"},{"id":"district_myoshormos_quay_detail_5","kind":"basket","x":6,"y":7.7,"evidence":"game"},{"id":"district_myoshormos_quay_detail_6","kind":"pottery","x":5.7,"y":1.5,"evidence":"game"},{"id":"district_myoshormos_quay_detail_7","kind":"reedmat","x":12,"y":8.5,"evidence":"game"}],"grid":["~~~~~RRRRRRRRRRR","~~~~~###...###.R","~~~~~###...###.R","~~~~~:.........R","~~~~~:.........R","~~~~~::::::::::R","~~~~~:..:..###.R","~~~~.:..:..###.R","~~~~.:..:..###.R","~~~~.:..:......R","~~~~RRRRvRRRRRRR"]},{"id":"district_elephantine_sacred","parentCity":"elephantine","title":"神域の参道","sub":"エレファンティネの街路と河岸","hint":"神域の西の道から河岸へ。古い遺構とローマ期の増築を読み分けます。","anchor":"lm_ele_khnum","recordsAt":[[9,2],[9,6],[13,5]],"npcAt":[6,7],"detailProps":[{"id":"district_elephantine_sacred_detail_0","kind":"column","x":8.8,"y":3.6,"evidence":"game"},{"id":"district_elephantine_sacred_detail_1","kind":"column","x":11.8,"y":3.6,"evidence":"game"},{"id":"district_elephantine_sacred_detail_2","kind":"column","x":8.8,"y":7.6,"evidence":"game"},{"id":"district_elephantine_sacred_detail_3","kind":"column","x":11.8,"y":7.6,"evidence":"game"},{"id":"district_elephantine_sacred_detail_4","kind":"tray","x":9,"y":2,"evidence":"game"},{"id":"district_elephantine_sacred_detail_5","kind":"lamp","x":9,"y":6,"evidence":"game"},{"id":"district_elephantine_sacred_detail_6","kind":"rope","x":13,"y":5,"evidence":"game"},{"id":"district_elephantine_sacred_detail_7","kind":"pottery","x":4,"y":4,"evidence":"game"},{"id":"district_elephantine_sacred_detail_8","kind":"bench","x":3,"y":8.2,"evidence":"game"}],"grid":["RRRRRRRRRRRRRR~~","R.###..:.FFFF.~~","R.###..:.FFFF.~~","R.###..:.FFFF.~~","R......:......~~","R......:::::::~~","R.###..:.FFFF.~~","R.###..:.FFFF.~~","R......:......~~","R......::.....~~","RRRRRRRRvRRRRR~~"]},{"id":"district_kellis_courts","parentCity":"kellis","title":"住居街区の中庭","sub":"ケリスの住居と暮らし","hint":"中庭を抜け、織物と書付を調べます。4世紀の比較資料は年代を表示します。","anchor":"lm_kel_house3","recordsAt":[[3,2],[12,2],[9,5]],"npcAt":[11,5],"detailProps":[{"id":"district_kellis_courts_detail_0","kind":"loom","x":2.67,"y":4.08,"evidence":"game"},{"id":"district_kellis_courts_detail_1","kind":"pottery","x":11.82,"y":1.83,"evidence":"game"},{"id":"district_kellis_courts_detail_2","kind":"basket","x":9,"y":5,"evidence":"game"},{"id":"district_kellis_courts_detail_3","kind":"bed","x":4,"y":2.7,"evidence":"game"},{"id":"district_kellis_courts_detail_4","kind":"pottery","x":12.6,"y":4.2,"evidence":"game"},{"id":"district_kellis_courts_detail_5","kind":"lamp","x":9.5,"y":2.5,"evidence":"game"},{"id":"district_kellis_courts_detail_6","kind":"reedmat","x":3.5,"y":4.7,"evidence":"game"},{"id":"district_kellis_courts_detail_7","kind":"bench","x":6.8,"y":8.7,"evidence":"game"}],"grid":["RRRRRRRRRRRRRRRR","R.####...#####.R","R.#..#...#...#.R","R.#..#...#...#.R","R.#.:#...#.:.#.R","R.#.:#...#.:.#.R","R...:......:...R","R::::::::::::::R","R.......:......R","R.......:......R","RRRRRRRRvRRRRRRR"]},{"id":"district_narmouthis_procession","parentCity":"narmouthis","title":"神殿の前庭","sub":"ナルムティスの南側参道","hint":"南から神殿へ向かう道を歩き、建築の重なりをたどります。","anchor":"lm_narm_ostraca","recordsAt":[[5,7],[11,7],[8,2]],"npcAt":[5,6],"detailProps":[{"id":"district_narmouthis_procession_detail_0","kind":"column","x":3.2,"y":2.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_1","kind":"column","x":3.2,"y":4.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_2","kind":"column","x":3.2,"y":6.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_3","kind":"column","x":12.2,"y":2.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_4","kind":"column","x":12.2,"y":4.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_5","kind":"column","x":12.2,"y":6.8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_6","kind":"tray","x":5,"y":2,"evidence":"game"},{"id":"district_narmouthis_procession_detail_7","kind":"lamp","x":11,"y":2,"evidence":"game"},{"id":"district_narmouthis_procession_detail_8","kind":"pottery","x":12,"y":7,"evidence":"game"},{"id":"district_narmouthis_procession_detail_9","kind":"basket","x":3,"y":8,"evidence":"game"},{"id":"district_narmouthis_procession_detail_10","kind":"bench","x":11.4,"y":8.3,"evidence":"game"}],"grid":["RRRRFFFFFFFFRRRR","R...FFFFFFFF...R","R.F....::....F.R","R.F....::....F.R","R.F....::....F.R","R.F::::::::::F.R","R.F....::....F.R","R......::......R","R......::......R","R......::......R","RRRRRRRRvRRRRRRR"]}];
const DISTRICT_CONTENT = {"district_ctesiphon_crafts":{"records":[{"id":"district_record_ctesiphon_well","title":"作業場の井戸","kind":"well","description":"南西街区の初期層では、井戸を伴う開放空間が確認されている。後の密集した煉瓦住宅とは区別して、水をくむ作業場を表した。井戸枠の高さや道具の配置は復元上の補完。","sourceTitle":"CRAST：Veh-Ardashir、初期作業空間と発掘層序","sourceUrl":"https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/","period":"サーサーン朝初期。調査区の主要層は3世紀後半以降","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_ctesiphon_drain","title":"足もとの排水路","kind":"drain","description":"初期の開放空間には排水路と炉もあった。ここでは細い溝で水の流れを示す。通路や家々がすべて同時に造られたと考えるのではなく、層ごとの変化を読む手がかりになる。","sourceTitle":"CRAST：Veh-Ardashir、初期作業空間と発掘層序","sourceUrl":"https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/","period":"サーサーン朝初期。調査区の主要層は3世紀後半以降","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_ctesiphon_oven","title":"土の炉","kind":"oven","description":"発掘区の初期段階に炉が報告されている。ただし、すべての炉の用途や立面が明らかなわけではない。この小さな炉は作業空間を想像するための模型で、特定の出土炉の完全復元ではない。","sourceTitle":"CRAST：Veh-Ardashir、初期作業空間と発掘層序","sourceUrl":"https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/","period":"サーサーン朝初期。調査区の主要層は3世紀後半以降","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"工房の世話人","sprite":"sasanian_scholar","opening":"ああ、暑い。炉の前にいると、日陰まで遠く感じるよ。旅の人、そこの器でよければ水を飲んでいってくれ。","choices":[{"id":"1","label":"水をいただく","reply":"さあ、どうぞ。底に少し砂が沈んでいるから、ゆっくりな。私もひと口飲んだら仕事に戻るよ。","trust":1},{"id":"2","label":"今日の仕事を聞く","reply":"朝のうちに終えるつもりが、まだこれだ。火を起こすと、途中で放り出せなくてね。","trust":1},{"id":"3","label":"大通りへの道を聞く","reply":"来た門を出れば大通りだよ。溝のところだけ気をつけな。私も荷を抱えて、何度足を取られたことか。","trust":1}],"closing":"さて、そろそろ火を見てこよう。道中、達者でな。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_dura_courts":{"records":[{"id":"district_record_dura_glazedjar","title":"緑釉の卓上壺","kind":"amphora","description":"ドゥラでは緑色の釉薬をかけた土器が出土している。参照した卓上アンフォラは3世紀前半のもの。色や器の種類にも、都市を越える交易と地域の好みが見える。","sourceTitle":"S. Heath, Trading at the Edge, Edge of Empires (2011), pp. 68–71","sourceUrl":"https://isaw.nyu.edu/exhibitions/edge-of-empires/trading-at-the-edge-pottery-coins-and-household-objects-at-dura-europos/at_download/file#page=10","period":"ローマ期ドゥラ、主に3世紀前半〜256年以前","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_dura_cookingpot","title":"薄手の煮炊き壺","kind":"pottery","description":"3世紀前半のドゥラには、研究上ブリトル・ウェアと呼ばれる煮炊き用土器がある。豪華な器だけでなく、日々の調理に使う器も町の暮らしを伝える。","sourceTitle":"S. Heath, Trading at the Edge, Edge of Empires (2011), pp. 68–71","sourceUrl":"https://isaw.nyu.edu/exhibitions/edge-of-empires/trading-at-the-edge-pottery-coins-and-household-objects-at-dura-europos/at_download/file#page=10","period":"ローマ期ドゥラ、主に3世紀前半〜256年以前","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_dura_lamp","title":"小さな土製ランプ","kind":"lamp","description":"165〜256年頃の出土ランプを比較資料とした。実物にはヘルメスの浮彫をもつ例もある。画面では文様を再現せず、器・油受け・灯芯のある基本形を示す。","sourceTitle":"S. Heath, Trading at the Edge, Edge of Empires (2011), pp. 68–71","sourceUrl":"https://isaw.nyu.edu/exhibitions/edge-of-empires/trading-at-the-edge-pottery-coins-and-household-objects-at-dura-europos/at_download/file#page=10","period":"ローマ期ドゥラ、主に3世紀前半〜256年以前","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"中庭の住人","sprite":"palmyra_noble","opening":"あら、旅の人？　ちょうど火を弱めたところよ。そこの日陰なら空いているわ。話をしている間に、煮えすぎなければいいけれど。","choices":[{"id":"1","label":"何を作っているのか聞く","reply":"家の者が帰るまでに、鍋の支度をしているの。お腹をすかせて帰ってくると、みんな急に口数が増えるから。","trust":1},{"id":"2","label":"旅の話をする","reply":"ずいぶん歩いてきたのね。私は市場へ行って戻るだけで一日が終わることもあるわ。遠くの話を聞けて、少し得をした気分。","trust":1},{"id":"3","label":"通りへ戻る道を聞く","reply":"入口はあちらよ。壺をまたぐより、その横を通ってね。欠けさせると、水をくむ器が減ってしまうから。","trust":1}],"closing":"あ、鍋の音が変わった。ちょっと見てくるわね。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_palmyra_colonnade":{"records":[{"id":"district_record_palmyra_columns","title":"列柱と柱脚","kind":"columnbase","description":"市街の大列柱道路は、先にあった建築に応じて二度方向を変える。この地区はその一部分を切り出した場面。全体の折れは街の地図で確認できる。柱の間隔と縮尺は簡略化している。","sourceTitle":"フランス文化省：Palmyra, Public and monumental edifices","sourceUrl":"https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices","period":"ローマ期、主に2〜3世紀の公共建築","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_palmyra_portico","title":"列柱廊の石柱","kind":"column","description":"通りに沿う柱廊は、公共建築や神域を結ぶ市街の一部だった。ここでは柱と日陰で歩く空間を表現した。柱の完全な装飾や上部構造を発掘で確定した姿として描いてはいない。","sourceTitle":"フランス文化省：Palmyra, Public and monumental edifices","sourceUrl":"https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices","period":"ローマ期、主に2〜3世紀の公共建築","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_palmyra_goods","title":"商人の荷かご","kind":"basket","description":"商人のアゴラは列柱道路に近い公共空間の一つ。荷かごは人と品物が行き交う場面のために配置した。このかご自体が、ここで出土した特定の品という意味ではない。","sourceTitle":"フランス文化省：Palmyra, Public and monumental edifices","sourceUrl":"https://archeologie.culture.gouv.fr/palmyre/en/public-and-monumental-edifices","period":"ローマ期、主に2〜3世紀の公共建築","evidence":"game","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"荷を待つ商人","sprite":"palmyra_noble","opening":"まだ来ないな……。ああ、失礼。荷を受け取る約束の相手を待っているんだ。君も柱の陰に入るかい。","choices":[{"id":"1","label":"どんな荷を待っているのか聞く","reply":"器をいくつか。それほど大荷物ではないが、割れずに届くまでは気が抜けない。数が合えば、今日は早く帰れるさ。","trust":1},{"id":"2","label":"相手はいつ来るのか聞く","reply":"それがわかれば、こんな顔で待ってはいないよ。腹を立てても荷は早く着かない。まあ、座っていくといい。","trust":1},{"id":"3","label":"旅の目的を話す","reply":"東へ向かうのか。長い旅になりそうだな。着いたら、どんな町だったか誰かに聞かせてくれ。私も聞いてみたいよ。","trust":1}],"closing":"おっと、今のは知った声だ。そろそろ受け取りに行くよ。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_alexandria_harbour":{"records":[{"id":"district_record_alexandria_causeway","title":"堤道につながる石の岸","kind":"stoneblock","description":"ファロス島と本土を結ぶヘプタスタディオンは、東西の港を分けていた。ここでは岸と堤道の関係を縮めて示す。個々の石積みや3世紀の岸線をそのまま再現したものではない。","sourceTitle":"CEAlex：The Harbours of Alexandria — Antiquity","sourceUrl":"https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/","period":"ヘレニズム・ローマ期の港湾。細部の年代と岸線は未確定","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_alexandria_grain","title":"穀物を運ぶ荷かご","kind":"basket","description":"アレクサンドリアの湖港はナイル流域からの物資を海へつなぐ拠点だった。穀物の荷姿は、その流れを表す演出。このかごの形と配置は、特定の発掘資料の復元ではない。","sourceTitle":"CEAlex：The Harbours of Alexandria — Antiquity","sourceUrl":"https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/","period":"ヘレニズム・ローマ期の港湾。細部の年代と岸線は未確定","evidence":"game","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_alexandria_boat","title":"係留中の小舟","kind":"boat","description":"海港・湖港・運河がつながる都市の水上交通を表した小舟。CEAlexの港湾研究を参照するが、出土した一艘の船体を復元した模型ではない。船着場の細部も推定を含む。","sourceTitle":"CEAlex：The Harbours of Alexandria — Antiquity","sourceUrl":"https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/","period":"ヘレニズム・ローマ期の港湾。細部の年代と岸線は未確定","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"岸辺の船頭","sprite":"greek_philosopher","opening":"ちょっと待って、その綱はまだ引くんだ。……よし、これでいい。旅人さん、何か用かい。","choices":[{"id":"1","label":"どこから来た荷か尋ねる","reply":"湖の方から回ってきた荷だよ。陸へ上げたら、この舟も少し軽くなる。帰りまでひと息つければいいんだが。","trust":1},{"id":"2","label":"仕事をねぎらう","reply":"ありがとう。荷が軽い日は助かるが、そういう日は懐も軽くなる。うまくいかないものだね。","trust":1},{"id":"3","label":"街へ戻る道を聞く","reply":"来た入口へ戻ればいい。今は荷の間を抜けるより、その方が早いよ。向こうの者にも道を空けるよう言っておく。","trust":1}],"closing":"じゃあ、もうひと働きだ。いい旅を。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_myoshormos_quay":{"records":[{"id":"district_record_myoshormos_rigging","title":"帆を扱う綱","kind":"rope","description":"ローマ期の港からは、帆や索具の部品が見つかっている。東側の倉庫・住居複合施設には保管や修理の痕跡がある。ここでは部品の種類を比較し、3世紀中葉の稼働を断定しない。","sourceTitle":"R. I. Thomas, Port communities and the Erythraean Sea trade, BMSAES 18 (2012), pp. 175–179","sourceUrl":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf","period":"主に早期ローマ期〜3世紀初頭の出土資料を比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_myoshormos_net","title":"干された漁網","kind":"net","description":"ミュオス・ホルモスでは釣針や網に関わる漁具が調べられ、西側には漁撈の痕跡がある。交易船だけでなく、海で食料を得る仕事も港の生活を支えた。網の広げ方は演出。","sourceTitle":"R. I. Thomas, Port communities and the Erythraean Sea trade, BMSAES 18 (2012), pp. 175–179","sourceUrl":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf","period":"主に早期ローマ期〜3世紀初頭の出土資料を比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_myoshormos_amphora","title":"封をした輸送壺","kind":"amphora","description":"東側の住居・倉庫群では、葡萄酒・油・魚醤のアンフォラ栓が多く見つかった。壺の中身は形だけで決まらない。ここに並べた荷は、複数の出土資料を参照した模式表現。","sourceTitle":"R. I. Thomas, Port communities and the Erythraean Sea trade, BMSAES 18 (2012), pp. 175–179","sourceUrl":"https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/RedSea/RedSea-Thomas2012.pdf","period":"主に早期ローマ期〜3世紀初頭の出土資料を比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"綱を繕う船員","sprite":"pattig","opening":"ああ、またここが擦れている。……旅の人か。網を踏まなければ、そばに座っていてかまわないよ。","choices":[{"id":"1","label":"綱を繕う仕事を聞く","reply":"悪いところだけ切れば済むと思ったのに、もう一か所見つけてしまった。海へ出てから切れるよりはましだけれどね。","trust":1},{"id":"2","label":"休んでもよいか尋ねる","reply":"どうぞ。私も手を止めたいところだが、ここまで繕ったら最後までやってしまいたい。","trust":1},{"id":"3","label":"砂漠から来たことを話す","reply":"よく歩いてきたな。私は陸を長く歩くと、舟の上より足が疲れるよ。そちらはどうだった？","trust":1}],"closing":"さて、あとひと結び。話していたら、少し気が紛れたよ。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_elephantine_sacred":{"records":[{"id":"district_record_elephantine_threshold","title":"神域へ続く敷居","kind":"threshold","description":"クヌム神域の建築は長い増改築を経ている。扉や列柱の断片を組み合わせた研究でも、建物の全形には課題が残る。この敷居は通行の位置を示す模式表現。","sourceTitle":"DAI / Swiss Institute：49th Season (2019–2020), §2.3, pp. 39–42","sourceUrl":"https://swissinst.ch/downloads/Report%20on%20the%2049th%20Season%202019-2020.pdf#page=40","period":"末期王朝期に始まり、プトレマイオス・ローマ期に増改築された神域","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_elephantine_column","title":"神殿前室の柱","kind":"column","description":"クヌム神殿前室の柱・障壁・扉には、プトレマイオス・ローマ期の装飾資料がある。画面の柱はその建築要素を示す。欠けた部分の文様や銘文は想像で補っていない。","sourceTitle":"DAI / Swiss Institute：49th Season (2019–2020), §2.3, pp. 39–42","sourceUrl":"https://swissinst.ch/downloads/Report%20on%20the%2049th%20Season%202019-2020.pdf#page=40","period":"末期王朝期に始まり、プトレマイオス・ローマ期に増改築された神域","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_elephantine_stone","title":"石材の継ぎ目","kind":"stoneblock","description":"神殿の石材には、造営や装飾の時期を考える手がかりが残る。後に移され再利用された石もあるため、今の置き場所が古代の位置とは限らない。画面は現代の石材置場の再現ではない。","sourceTitle":"DAI / Swiss Institute：49th Season (2019–2020), §2.3, pp. 39–42","sourceUrl":"https://swissinst.ch/downloads/Report%20on%20the%2049th%20Season%202019-2020.pdf#page=40","period":"末期王朝期に始まり、プトレマイオス・ローマ期に増改築された神域","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"神域の世話人","sprite":"egyptian_priest","opening":"よく来られました。今、供物を運ぶ者が通るので、門の前だけ空けておいてください。こちらなら話ができます。","choices":[{"id":"1","label":"挨拶して名乗る","reply":"アッダー殿ですね。私はここの世話をしています。旅の途中でも、こうして名を交わせるのはよいことです。","trust":1},{"id":"2","label":"何をしていたのか聞く","reply":"中庭を整えていました。朝に掃いても、昼にはまた砂が入る。日々の務めは、なかなか終わりがありません。","trust":1},{"id":"3","label":"街へ戻る道を聞く","reply":"来られた門から戻れます。先ほど運び入れた器があるので、そこだけよけてお通りください。","trust":1}],"closing":"では、私も務めに戻ります。クヌムの御加護がありますように。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_kellis_courts":{"records":[{"id":"district_record_kellis_oven","title":"中庭のかまど","kind":"oven","description":"ケリスのHouse 3では中庭の北西隅に炉がある。ここでは住宅の暮らしを考える比較資料として参照する。主な資料は3世紀末〜4世紀で、アッダーが訪れた家を示すものではない。","sourceTitle":"Monash University：Ancient Kellis, Houses 1, 2 and 3","sourceUrl":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3","period":"主に3世紀末〜4世紀の住宅資料との比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_kellis_shelf","title":"白く縁取られた壁棚","kind":"shelf","description":"発掘住宅には棚・壁龕・収納部があり、白い漆喰で縁取る例もある。室内の使い分けを示す比較表現。残された住宅の状態を、すべて3世紀中葉へ遡らせてはいない。","sourceTitle":"Monash University：Ancient Kellis, Houses 1, 2 and 3","sourceUrl":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3","period":"主に3世紀末〜4世紀の住宅資料との比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_kellis_basket","title":"家仕事のかご","kind":"basket","description":"住宅からはかご・織物・履物・家具や織布に関わる品が出土した。ここに置いたかごは生活用品の種類を示す。誰の持ち物だったか、この場所にあったかまではわからない。","sourceTitle":"Monash University：Ancient Kellis, Houses 1, 2 and 3","sourceUrl":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3","period":"主に3世紀末〜4世紀の住宅資料との比較","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"庭仕事をする住人","sprite":"oasis_healer","opening":"あら、お客さん？　少し待って、このかごをどけるわね。今日は片づけるつもりが、かえって物を広げてしまったの。","choices":[{"id":"1","label":"手伝えることがあるか聞く","reply":"ありがとう。でも、何をどこへ戻すつもりだったか、私にもわからなくなってきたの。まず私が思い出さないとね。","trust":1},{"id":"2","label":"中庭で休ませてもらう","reply":"もちろん。片づけている横で悪いけれど。旅の話でも聞かせてくれたら、仕事が少し楽しくなるわ。","trust":1},{"id":"3","label":"帰り道を確認する","reply":"入ってきた入口があちら。あ、そこにもかごを置いたままだった。帰るまでには、ちゃんとどけておくわ。","trust":1}],"closing":"またいらして。その時は、もう少し片づいているはずよ。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}},"district_narmouthis_procession":{"records":[{"id":"district_record_narmouthis_sphinx","title":"参道のスフィンクス","kind":"sphinx","description":"神域の南にはスフィンクスを伴う参道が延びる。歩く向きと神域の入口を結びつける景観である。画面の像は無銘の簡略模型で、特定の彫刻の細部を再現したものではない。","sourceTitle":"ピサ大学：Medinet Madi、神殿群の発掘報告","sourceUrl":"https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/","period":"プトレマイオス・ローマ期。北の列柱広場はおそらく2世紀","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_narmouthis_kiosk","title":"参道のキオスク","kind":"columnbase","description":"南門の外にはスフィンクスを伴う参道が延び、キオスクへと続いていた。ここでは柱脚でその小建築を示す。配置は縮約しており、柱の本数や立面を完全に復元したものではない。","sourceTitle":"ピサ大学：Medinet Madi、神殿群の発掘報告","sourceUrl":"https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/","period":"プトレマイオス・ローマ期。北の列柱広場はおそらく2世紀","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"},{"id":"district_record_narmouthis_gateway","title":"神域の入口","kind":"threshold","description":"神域には日干煉瓦の囲壁があり、北と南に門を設けていた。南の大門から参道が延びる。ここでは入口を敷居の模型で示すが、すべての石材の寸法や高さを確定した復元ではない。","sourceTitle":"ピサ大学：Medinet Madi、神殿群の発掘報告","sourceUrl":"https://egittologia.cfs.unipi.it/it/ricerca/scavi-conclusi/medinet-madi/","period":"プトレマイオス・ローマ期。北の列柱広場はおそらく2世紀","evidence":"reconstructed","placementNote":"資料に基づく模式表現。小物の置き場所・所有者・使用場面はゲーム上の補完。"}],"npc":{"name":"参道を掃く世話人","sprite":"egyptian_priest","opening":"こんにちは。いま掃いた場所に、もう砂が戻ってきた。風にはかなわないね。旅の途中かい。","choices":[{"id":"1","label":"手入れの仕事を聞く","reply":"毎朝、まず道を掃く。昨日と同じことをしているようで、日によって砂のたまる場所が違うんだ。今日は門のそばがひどい。","trust":1},{"id":"2","label":"仕事をねぎらう","reply":"ありがとう。通る人にそう言ってもらえると、もう少し掃いておこうかという気になるよ。","trust":1},{"id":"3","label":"街へ戻る入口を尋ねる","reply":"来た道を戻れば出られるよ。もう少しで掃き終わるから、通るときには道を空けよう。","trust":1}],"closing":"さて、風が弱いうちに片づけてしまおう。よい旅を。","evidence":"game","note":"人物・会話は創作。史料中の発言の引用ではない。"}}};
const DISTRICT_ROOM_LAYOUTS = [{"id":"room_ctesiphon_workshop","parentZone":"district_ctesiphon_crafts","title":"職人の作業室","kind":"workshop","sub":"作業台・道具・炉をめぐる小部屋","door":{"x":10,"y":2},"recordsAt":[[3,2],[12,2],[11,7]],"furniture":[{"x":2,"y":6,"type":"table","label":"仕上げの作業台"},{"x":3,"y":6,"type":"table","label":"道具を並べる台"},{"x":3,"y":7,"type":"stool","label":"作業用の腰掛け"},{"x":5,"y":2,"type":"shelf","label":"道具の棚"},{"x":12,"y":4,"type":"jars","label":"焼き上がった器"},{"x":13,"y":7,"type":"jar","label":"水甕"},{"x":11,"y":5,"type":"screen","label":"作業の仕切り"},{"x":5,"y":8,"type":"lamp","label":"入口の灯明"},{"x":2,"y":8,"type":"jar","label":"材料を入れる甕"}],"grid":["################","#.......#......#","#.......#......#","#.......#......#","#..............#","#..............#","#.......#......#","#.......#......#","#.......#......#","#..............#","########v#######"]},{"id":"room_myoshormos_warehouse","parentZone":"district_myoshormos_quay","title":"港の荷物部屋","kind":"warehouse","sub":"甕の列と荷ほどきの場所","door":{"x":13,"y":6},"recordsAt":[[3,2],[12,2],[12,7]],"furniture":[{"x":2,"y":5,"type":"jars","label":"壁際の荷甕"},{"x":3,"y":5,"type":"jars","label":"積荷の甕"},{"x":4,"y":5,"type":"jars","label":"積荷の甕"},{"x":3,"y":7,"type":"table","label":"荷ほどきの台"},{"x":4,"y":7,"type":"stool","label":"腰掛け"},{"x":12,"y":4,"type":"shelf","label":"荷札を置く棚"},{"x":8,"y":2,"type":"desk","label":"出入りを控える卓"},{"x":8,"y":3,"type":"stool","label":"書記の腰掛け"},{"x":13,"y":8,"type":"lamp","label":"荷置場の灯明"},{"x":5,"y":8,"type":"lamp","label":"戸口の灯明"}],"grid":["################","#.....#........#","#.....#........#","#.....#........#","#.....#........#","#..............#","#.........#....#","#.........#....#","#.........#....#","#..............#","########v#######"]},{"id":"room_kellis_textile","parentZone":"district_kellis_courts","title":"織物を営む家","kind":"dwelling","sub":"寝室・居間・織物の仕事場","door":{"x":9,"y":3},"recordsAt":[[3,2],[11,2],[12,8]],"furniture":[{"x":5,"y":2,"type":"bed","label":"壁際の寝台"},{"x":5,"y":3,"type":"lamp","label":"寝台の灯明"},{"x":3,"y":4,"type":"shelf","label":"布を置く棚"},{"x":10,"y":4,"type":"table","label":"家族の卓"},{"x":11,"y":4,"type":"table","label":"家族の卓"},{"x":10,"y":5,"type":"stool","label":"木の腰掛け"},{"x":12,"y":5,"type":"stool","label":"木の腰掛け"},{"x":3,"y":8,"type":"jar","label":"生活用の水甕"},{"x":5,"y":8,"type":"screen","label":"戸口の仕切り"},{"x":13,"y":7,"type":"jars","label":"貯蔵の甕"}],"grid":["################","#......#.......#","#......#.......#","#......#.......#","#..............#","#..............#","#####.....######","#..............#","#..............#","#..............#","########v#######"]}];
// Optional district walks. These are schematic learning spaces, never claimed as surveyed ancient plans.
function districtEntrance(zone,x,y){return (zone.districtDoors||[]).find(d=>d.x===x&&d.y===y)||null;}
function districtEntranceTarget(zone,x,y){const d=districtEntrance(zone,x,y);return d?{x,y,label:(resolveGameZone(d.target)?.indoor?'入る：':'歩く：')+d.title,shortLabel:d.title}:null;}
function enterDistrictDoor(zone,x,y){
 const d=districtEntrance(zone,x,y),target=d&&resolveGameZone(d.target);if(!target)return false;
 if(target.indoor)state.interiorReturn=interiorReturnPoint(target,{cityId:zone.id,x:state.px,y:state.py,dir:state.pDir});
 enterZone(target.id,8,9,true);return true;
}
function districtSourceCard(lm,zone){
 return {id:lm.id,title:lm.label,description:lm.desc,period:lm.period,evidence:lm.evidenceText,sourceUrl:lm.sourceUrl,sourceTitle:lm.sourceTitle,kind:'暮らしと道具',place:zone.title,cityId:zone.parentCity||zone.cityNodeId,
 nextStep:'調べ終えたら、人物に話しかけるか、南の道標から戻れます。',recorded:state.discoveredLandmarks.includes(lm.id)};
}
function districtFindEntrance(out,anchorId){
 const anchor=out.landmarks.find(l=>l.id===anchorId)||out.landmarks[0]||findSafeZoneSpawn(out);
 const occupied=[...(out.landmarks||[]),...(out.npcs||[]),...(out.specialDoors||[]),...(out.districtDoors||[]),out.houseDoor,out.innDoor].filter(Boolean);
 const points=archaeologicalMainFloor(out).filter(p=>p.x>0&&p.x<15&&p.y>0&&p.y<10&&!gateDestination(out,p.x,p.y)&&!occupied.some(q=>q.x===p.x&&q.y===p.y));
 points.sort((a,b)=>Math.abs(a.x-anchor.x)+Math.abs(a.y-anchor.y)-(Math.abs(b.x-anchor.x)+Math.abs(b.y-anchor.y))||b.y-a.y||a.x-b.x);
 if(!points.length)throw Error('District entrance cannot be placed: '+out.id);
 return points[0];
}
function initDistrictWorld(){
 for(const def of DISTRICT_LAYOUTS){
  if(OVERWORLD_ZONES[def.id])continue;
  const out=OVERWORLD_ZONES[def.parentCity],content=DISTRICT_CONTENT[def.id],entry=districtFindEntrance(out,def.anchor);
  if(!out||!content)throw Error('District content missing: '+def.id);
  const grid=def.grid.map(r=>r.split(''));
  const landmarks=content.records.map((r,i)=>{const[x,y]=def.recordsAt[i];grid[y][x]='L';return {id:def.id+'_record_'+r.id,x,y,label:r.title,desc:r.description,model:'detail',propKind:r.kind,propOffsetY:(def.parentCity==='alexandria'&&r.kind==='boat'?-1.15:0),detailScale:.72,period:r.period,sourceUrl:r.sourceUrl,sourceTitle:r.sourceTitle,
   evidenceText:(r.evidence==='observed'?'発掘・調査資料に基づく解説。':r.evidence==='reconstructed'?'資料を参照した推定・比較。':'ゲーム上の補完。')+' 本地区の寸法・通路・建物と小物の配置は探索用の構成で、3世紀の実測平面や実物の完全復元ではありません。',districtRecord:true};});
  const talkId='district_'+def.parentCity+'_resident',sceneId='district_dialogue_'+def.parentCity,npc=content.npc;
  DIALOGUE_SCENES[sceneId]={opening:npc.opening,choices:npc.choices,closing:npc.closing};
  const detailProps=def.detailProps.map(p=>({...p,scale:['column','well','oven','shelf','loom'].includes(p.kind)?.75:.6}));
  // Tall props have a small solid footing, so they cannot be walked through.
  for(const p of detailProps)if(['column','well','oven','shelf','loom'].includes(p.kind)){
   const x=Math.round(p.x),y=Math.round(p.y);p.x=x;p.y=y;
   if(x>0&&x<15&&y>0&&y<9&&grid[y][x]==='.'&&!(x===def.npcAt[0]&&y===def.npcAt[1]))grid[y][x]='F';
  }
  const z={id:def.id,mapKey:def.id,parentCity:def.parentCity,cityNodeId:def.parentCity,isDistrict:true,badgeType:'街のひと区画',title:def.title,shortTitle:def.title,sub:def.sub,
   hint:def.hint+' 地区内の配置と人物はゲーム用の再構成です。',archaeologyCaption:'資料に着想を得た生活空間 · 配置は模式的',archaeologyRevision:3,theme:out.theme,battleBg:out.battleBg,
   grid:grid.map(r=>r.join('')),landmarks,npcs:[{id:talkId,x:def.npcAt[0],y:def.npcAt[1],role:'talk',name:npc.name,sprite:npc.sprite||'oasis_healer',voice:'Orus',line:npc.opening,dialogueSceneId:sceneId}],detailProps,
   exits:{down:{target:out.id,x:entry.x,y:entry.y}},wildPool:out.wildPool||[],lights:[],localMap:{revision:3,northUp:true,note:'生活空間を探索するための縮約図。個別の家・店・荷置場の測量復元ではありません。',limit:ARCH_PLAN_DATA[def.parentCity]?.unknowns.join(' ')||'',features:landmarks.map(l=>l.label)}};
  OVERWORLD_ZONES[def.id]=z;
  out.districtDoors=out.districtDoors||[];out.districtDoors.push({...entry,target:def.id,title:def.title,label:def.title+'へ歩く'});
 }
 initDistrictRooms();
}
function initDistrictRooms(){
 for(const def of DISTRICT_ROOM_LAYOUTS){
  if(INTERIOR_ZONES[def.id])continue;
  const district=OVERWORLD_ZONES[def.parentZone],content=DISTRICT_CONTENT[def.parentZone],door=def.door;
  const furniture=def.furniture.map((f,i)=>({...f,id:def.id+'_object_'+i}));
  for(const [i,at]of def.recordsAt.entries()){
   const record=content.records[i],lore={id:def.id+'_record_'+record.id,title:record.title,description:record.description,period:record.period,sourceUrl:record.sourceUrl,sourceTitle:record.sourceTitle,kind:'室内で読む生活資料',
    evidence:'本室の形・用途の割り当て・家具の位置はゲーム用の構成です。説明中の出土資料と、この室内が実在したことを区別します。',nextStep:'部屋を歩いてほかの道具を見るか、入口から地区へ戻れます。'};
   furniture.push({id:lore.id,x:at[0],y:at[1],type:record.kind,detailKind:record.kind,label:record.title,lore});
  }
  const room={id:def.id,parentZone:def.parentZone,parentCity:district.parentCity,cityNodeId:district.cityNodeId,indoor:true,isDistrictRoom:true,interiorKind:def.kind,title:def.title,shortTitle:def.title,sub:def.sub,
   hint:'気になる道具を調べてみましょう。入口から、入ってきた地区へ戻れます。室内配置と家具の組み合わせは創作です。',historyNote:'出土資料を比較するための創作の室内です。発掘された特定家屋の平面や3世紀の一時点を完全に復元したものではありません。',badgeType:'家の中',theme:district.theme,
   grid:def.grid.slice(),landmarks:[],furniture,npcs:[],exits:{down:{target:district.id,x:door.x,y:door.y}},wildEncounters:[]};
  INTERIOR_ZONES[def.id]=room;
  district.districtDoors=district.districtDoors||[];district.districtDoors.push({...door,target:def.id,title:def.title,label:def.title+'に入る'});
 }
}
function inspectDistrictRoom(zone,f){
 if(f.lore)return inspectSanctuaryObject(zone,f);
 const words={bed:'布を敷いた木の寝台。家具の置き方はこの部屋のために構成しています。',lamp:'陶製の灯明が、壁際の作業場所を照らしています。',bench:'荷や道具を置く、低い木の台です。',shelf:'道具を床の湿気から離して置くための棚です。',jars:'大きさの違う貯蔵用の甕。内容物は決めつけず、容器の形を見比べます。',jar:'陶器の甕。水や穀物など、用途は文脈と出土資料に照らして考えます。',table:'作業と受け渡しに使う卓です。特定の発掘品の複製ではありません。',stool:'腰を下ろして仕事をするための、小さな木の腰掛けです。',screen:'部屋の中をゆるく分ける編み物の仕切りです。',desk:'書付を置いた卓。文面と配置は学習のための創作です。'};
 setFieldDialogue(f.label,words[f.type]||'暮らしの道具を並べています。印のある道具から、参照した資料を読むことができます。','Orus',true);
 FIELD_RULES.rewardReading('furniture:district:' + (words[f.type] ? f.type : 'overview'));
 return true;
}

// Walkable, illustrative interiors. Layouts and transactions are game fiction.
const INTERIOR_ZONES = Object.create(null);
const COIN_NAMES = {aureus:'アウレウス金貨',dinar:'ディーナール金貨'};
const ROOM_TASKS = ['receipt','manifest','ledger'];
let innOffer = null, innRestTimer = null;
function resolveGameZone(id){return OVERWORLD_ZONES[id]||INTERIOR_ZONES[id];}
function localCoin(city){return ['ctesiphon','kirkuk'].includes(city)?'dinar':'aureus';}
function initInteriorWorld(cities=NODES.map(n=>n.id)){
 for(const city of cities){
  const out=OVERWORLD_ZONES[city];if(!out)continue;
  const start=findSafeZoneSpawn(out),seen=new Set([`${start.x},${start.y}`]),queue=[start];
  for(let i=0;i<queue.length;i++)for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]]){const x=queue[i].x+dx,y=queue[i].y+dy,k=`${x},${y}`;if(!seen.has(k)&&!isBlockedTile(out,x,y)){seen.add(k);queue.push({x,y});}}
  let door=null;
  for(let y=2;y<9&&!door;y++)for(let x=2;x<14;x++)if(out.grid[y][x]==='#'&&!out.landmarks.some(l=>l.x===x&&l.y===y)&&!out.npcs.some(n=>n.x===x&&n.y===y)&&[[0,-1],[1,0],[0,1],[-1,0]].some(([dx,dy])=>seen.has(`${x+dx},${y+dy}`))){door={x,y};break;}
  // In a very open grid an existing civic building becomes the visitable house.
  if(!door)for(const pt of queue){const p=out.npcs.find(n=>n.role==='lore'&&Math.abs(n.x-pt.x)+Math.abs(n.y-pt.y)===1);if(p){door={x:p.x,y:p.y};break;}}
  out.houseDoor=door;
  const host=out.npcs.find(n=>n.role==='healer')||start,candidates=[];
  for(let y=1;y<10;y++)for(let x=1;x<15;x++)if(out.grid[y][x]==='#'&&!(door?.x===x&&door?.y===y)&&!out.landmarks.some(l=>l.x===x&&l.y===y)&&!out.npcs.some(n=>n.x===x&&n.y===y)&&[[0,-1],[1,0],[0,1],[-1,0]].some(([dx,dy])=>seen.has(`${x+dx},${y+dy}`)))candidates.push({x,y});
  out.innDoor=candidates.sort((a,b)=>(Math.abs(a.x-host.x)+Math.abs(a.y-host.y))-(Math.abs(b.x-host.x)+Math.abs(b.y-host.y)))[0]||null;
  for(const kind of ['inn','house']){
   const id=`${kind}_${city}`,rows=Array.from({length:11},(_,y)=>Array.from({length:16},(_,x)=>(!x||x===15||!y||y===10)?'#':'.'));rows[10][8]='v';
   const furniture=kind==='inn'?[
    {x:2,y:2,type:'bed',label:'旅人の寝台'},{x:4,y:2,type:'bed',label:'麻布の寝台'},{x:2,y:5,type:'bed',label:'奥の寝台'},
    {x:10,y:3,type:'counter',label:'宿帳台',task:'ledger'},{x:11,y:3,type:'counter',label:'受付の台'},
    {x:12,y:2,type:'shelf',label:'荷札と控え',task:'manifest'},{x:12,y:6,type:'desk',label:'書付の受取台',task:'receipt'},
    {x:5,y:6,type:'table',label:'共同の卓'},{x:5,y:7,type:'stool',label:'木の腰掛け'},
    {x:3,y:8,type:'jar',label:'水甕'},{x:13,y:7,type:'jars',label:'貯蔵室の甕'},
    {x:6,y:2,type:'lamp',label:'油の灯明'},{x:11,y:8,type:'lamp',label:'入口の灯明'},
    {x:13,y:5,type:'screen',label:'貯蔵室の間仕切り'}
   ]:[
    {x:3,y:2,type:'bed',label:'家人の寝台'},{x:12,y:2,type:'shelf',label:'書簡の保管棚',task:'manifest'},
    {x:11,y:5,type:'desk',label:'写字の卓',task:'ledger'},{x:4,y:5,type:'table',label:'受取書の卓',task:'receipt'},
    {x:4,y:6,type:'stool',label:'木の腰掛け'},{x:2,y:8,type:'jar',label:'水甕'},
    {x:6,y:2,type:'lamp',label:'油の灯明'},{x:12,y:8,type:'jars',label:'貯蔵用の甕'},{x:2,y:4,type:'screen',label:'編み物の間仕切り'}
   ];
   for(const f of furniture)f.id=`${id}_${f.task||f.type+'_'+f.x+'_'+f.y}`;
   INTERIOR_ZONES[id]={id,indoor:true,interiorKind:kind,parentCity:city,cityNodeId:city,title:out.title+'・'+(kind==='inn'?'旅人の宿':'書簡を預かる家'),sub:kind==='inn'?'寝台と共同の卓、書付を扱う受付':'書簡と旅の連絡を扱う家',hint:'室内配置・家人・依頼は、生活道具を用いた創作の学習空間です。下の「出」から街へ戻れます。',badgeType:kind==='inn'?'宿屋':'家の中',theme:out.theme,grid:rows.map(r=>r.join('')),landmarks:[],furniture,npcs:[{id:`${id}_host`,x:kind==='inn'?12:8,y:4,role:kind==='inn'?'innkeeper':'househost',name:kind==='inn'?'宿の主人':'書簡を預かる家人',line:'',voice:'Orus',sprite:'oasis_healer'}],exits:{down:{target:city,x:start.x,y:start.y}},wildEncounters:[]};
  }
 }
}
// Enterable research spaces. Geometry is an interpretation; no ancient floor plan is claimed.
const SANCTUARY_ROOMS={
 kellis:{kind:'temple',title:'トゥトゥ神殿',anchor:'lm_kel_tutu',period:'ローマ期の神殿・3世紀の改修を参照',sourceKey:'tutu',sourceTitle:'Monash University — Ancient Kellis, Main Temple',sourceUrl:'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple',
  note:'トゥトゥ神殿の石造聖所・柱廊・西庭の水盤を参照した学習用の室内です。失われた上部構造、調査対象の位置、色、縮尺は復元案ではなくゲーム用の構成です。4世紀の住居文書とは年代を分けて扱います。',
  spots:[
   {x:8,y:2,type:'naos',title:'神殿の聖所',description:'ケリスの主神殿はトゥトゥ、タプシャイ、ネイトに関わる祭祀の中心でした。石造の聖所、柱廊のある前庭、複数の小祠が発掘されています。'},
   {x:3,y:6,type:'basin',title:'西庭の石の水盤',description:'神殿西庭では、砂岩一石から作られた二つの水盤が確認されています。清めに用いたと考えられますが、用途には解釈が伴います。'},
   {x:12,y:4,type:'relief',title:'ローマ皇帝と神殿装飾',description:'神殿の出土材には、ペルティナクス帝（193年）がタプシャイに供物を捧げる場面が残ります。建築調査は神域の最終的な改修を3世紀に位置づけています。'}]},
 elephantine:{kind:'temple',title:'クヌム神殿',anchor:'lm_ele_khnum',period:'末期王朝〜プトレマイオス・ローマ期の神域',sourceKey:'elephantine',sourceTitle:'Valeria Parisi — Elephantine, PAThs / Sacri Lapides Aegypti',sourceUrl:'https://paths-erc.eu/sacri-lapides-aegypti/elephantine/',
  note:'クヌム神殿の複数時期の建築と神域の研究を参照した学習空間です。この室内の平面・柱・聖所の高さや配置はゲーム用の模式表現で、3世紀の完全復元ではありません。後代の教会は置いていません。',
  spots:[
   {x:8,y:2,type:'naos',title:'クヌム神殿の建築史',description:'神殿は長い時間をかけて改築されました。末期王朝の計画をプトレマイオス朝が拡張し、アウグストゥス期には河岸の大きなテラスが完成しました。'},
   {x:12,y:4,type:'relief',title:'再使用された古い石材',description:'後の神殿の基礎からは新王国時代の浮彫石材も見つかっています。見つかった位置と、最初に置かれた位置を分けて考える必要があります。'},
   {x:3,y:7,type:'scrolls',title:'神域と河岸の記録',description:'神域にはナイロメーターがあり、ローマ期には港に通じる大階段も整備されました。この卓は河岸と神殿の関係を読むための学習上の配置です。'}]},
 narmouthis:{kind:'temple',title:'レネヌテトとソベクの神殿',anchor:'lm_narm_ostraca',period:'中王国の中核とプトレマイオス・ローマ期の増築',sourceKey:'madi',sourceTitle:'University of Pisa — Medinet Madi excavation project',sourceUrl:'https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/',
  note:'二本の柱をもつ広間と三つの祠という発掘資料の特徴を参照しています。室内の縮尺、歩行路、家具の配置はゲーム用です。400年ごろのマニ教写本を3世紀の神殿内に置いた復元ではありません。',
  spots:[
   {x:4,y:2,type:'naos',title:'レネヌテトの神殿',description:'中王国の神殿はアメンエムハト3世によって創建され、穀物と収穫に関わる女神レネヌテトに捧げられました。古い建物は後世の増築の中に残りました。'},
   {x:12,y:2,type:'naos',title:'ソベクとファイユーム',description:'この神殿ではレネヌテトとともに、ファイユームに関わるワニ神ソベクも崇拝されました。後代の地名ナルムティスもレネヌテトの名に由来します。'},
   {x:8,y:7,type:'altar',title:'二本の柱と三つの祠',description:'神殿の中核には二本の柱をもつ広間と、三つの祠を備えた横長の広間があります。プトレマイオス期の中庭群やローマ期の柱廊は別の建築段階です。'}]},
 alexandria:{kind:'library',title:'書庫・読書室',anchor:'lm_alex_museion',period:'3世紀の都市を舞台にした学習用の書庫',sourceKey:'adda',sourceTitle:'Encyclopaedia Iranica — Addā',sourceUrl:'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/',
  note:'本室は史料を読み比べるために設けた創作の書庫・読書室です。王立図書館やムセイオンの3世紀の姿・所在地・蔵書を復元したものではありません。巻物と棚は資料を開くためのゲーム上の表現です。',
  spots:[
   {x:3,y:3,type:'shelf',title:'西方宣教の史料を読む',description:'マニ教の宣教史は、アッダーらの西方派遣とアレクサンドリアまでの活動を伝えます。個々の都市を結ぶ正確な旅行経路は、この記録だけでは確定しません。',sourceKey:'mission',sourceTitle:'Werner Sundermann — Manicheism V, Encyclopaedia Iranica',sourceUrl:'https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/'},
   {x:8,y:5,type:'scrolls',title:'二つの海港と湖の港',description:'ファロス島と本土を結ぶヘプタスタディオンは、東西の海港を分ける重要な構造でした。都市の南にはマレオティス湖の港もありました。',sourceKey:'harbours',sourceTitle:'Centre d’Études Alexandrines — Harbours of Alexandria in Antiquity',sourceUrl:'https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/'},
   {x:11,y:7,type:'desk',title:'史料と復元を分ける',description:'灯台周辺の水中遺跡を調査した記録は、古代の建築と地形を考える手がかりです。出土した石材、後世の記述、現代の復元案は同じ種類の証拠ではありません。',sourceKey:'pharosarch'}]}
};
function initSanctuaryWorld(){
 for(const [city,def]of Object.entries(SANCTUARY_ROOMS)){
  const out=OVERWORLD_ZONES[city],id=`${def.kind}_${city}`,anchor=out.landmarks.find(l=>l.id===def.anchor),start=findSafeZoneSpawn(out);
  if(def.kind==='temple')anchor.period=def.period;
  const seen=new Set([`${start.x},${start.y}`]),queue=[start];
  for(let i=0;i<queue.length;i++)for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]]){const x=queue[i].x+dx,y=queue[i].y+dy,k=`${x},${y}`;if(!seen.has(k)&&!isBlockedTile(out,x,y)){seen.add(k);queue.push({x,y});}}
  const candidates=queue.filter(p=>p.x>0&&p.x<15&&p.y>0&&p.y<10&&!gateDestination(out,p.x,p.y)&&!out.landmarks.some(l=>l.x===p.x&&l.y===p.y)&&![out.innDoor,out.houseDoor].some(d=>d?.x===p.x&&d?.y===p.y));
  candidates.sort((a,b)=>(Math.abs(a.x-anchor.x)+Math.abs(a.y-anchor.y))-(Math.abs(b.x-anchor.x)+Math.abs(b.y-anchor.y))||b.y-a.y||a.x-b.x);
  const entrance=candidates[0];if(!entrance)continue;
  out.specialDoors=[...(out.specialDoors||[]).filter(d=>d.target!==id),{...entrance,kind:def.kind,target:id,title:def.title,label:def.title+'に入る',symbol:def.kind==='temple'?'名所':'書'}];
  const rows=Array.from({length:11},(_,y)=>Array.from({length:16},(_,x)=>(!x||x===15||!y||y===10)?'#':'.'));rows[10][8]='v';
  const furniture=[];
  const add=(x,y,type,label,extra={})=>{if(!furniture.some(f=>f.x===x&&f.y===y))furniture.push({x,y,type,label,id:`${id}_${type}_${x}_${y}`,...extra});};
  if(def.kind==='temple'){
   // The back room opens onto a central walkable aisle, with no blocked inspection points.
   for(let x=2;x<14;x++)if(![7,8,9].includes(x))rows[3][x]='#';
   if(city==='narmouthis'){
    for(const x of [4,8,12])rows[3][x]='.';
    for(const x of [6,10])add(x,5,'column','二本柱の広間');
    add(8,2,'naos','中央の祠');
   }else{
    for(const x of [5,11])for(const y of [5,7])add(x,y,'column','石の柱廊');
    add(8,6,'altar','石の供物台');
   }
   add(2,8,'lamp','入口の灯明');add(13,8,'lamp','入口の灯明');
  }else{
   for(const [x,y]of [[2,2],[3,2],[4,2],[11,2],[12,2],[13,2],[2,5],[13,5]])add(x,y,'shelf','巻物の保管棚');
   for(const [x,y]of [[5,6],[10,4]])add(x,y,'table','読書の卓');
   add(6,6,'stool','木の腰掛け');add(10,5,'stool','木の腰掛け');add(6,3,'lamp','読書台の灯明');add(12,8,'lamp','入口の灯明');
  }
  for(const [i,spot]of def.spots.entries()){
   const source=spot.sourceKey&&SOURCES[spot.sourceKey];
   const lore={id:`${id}_record_${i}`,title:spot.title,description:spot.description,period:spot.period||def.period,evidence:def.note,sourceKey:spot.sourceKey||def.sourceKey,sourceUrl:spot.sourceUrl||source?.url||def.sourceUrl,sourceTitle:spot.sourceTitle||source?.label||def.sourceTitle,kind:def.kind==='temple'?'神殿の調査':'書庫の史料',nextStep:'ほかの調査地点を調べるか、南の入口から街へ戻れます。'};
   add(spot.x,spot.y,spot.type,spot.title,{id:lore.id,lore});
  }
  INTERIOR_ZONES[id]={id,indoor:true,interiorKind:def.kind,parentCity:city,cityNodeId:city,title:out.title+'・'+def.title,shortTitle:def.title,sub:def.period,hint:`${def.title}に入った。三つの調査地点を調べよう。南の入口から街へ戻れます。`,historyNote:def.note,badgeType:def.kind==='temple'?'神殿':'書庫',theme:out.theme,grid:rows.map(r=>r.join('')),landmarks:[],furniture,npcs:[],exits:{down:{target:city,x:start.x,y:start.y}},wildEncounters:[]};
 }
 initDistrictWorld();
}
function inspectSanctuaryObject(zone,f){
 if(f.lore){
  const fresh=!state.roomFinds.includes(f.id);if(fresh)state.roomFinds.push(f.id);
  renderInteriorHud();saveState();sfxSelect();
  if(typeof openDiscoveryCard==='function')openDiscoveryCard({...f.lore,id:f.id,newDiscovery:fresh,recorded:true});
  else setFieldDialogue(f.label,f.lore.description+' '+f.lore.evidence,'Orus',true);
 }else{
  const words={column:'柱の間を通って奥の聖所へ向かえます。高さや彩色、室内の縮尺は学習用の模式表現です。',altar:'低い石の台。特定の供物や祭祀手順を再現したものではありません。',naos:'奥の祠を示す建築模型です。失われた神像や銘文は再現していません。',shelf:'巻物を読むための学習用の棚です。特定の古代図書館の所蔵品を復元したものではありません。'};
  setFieldDialogue(f.label,words[f.type]||'この部屋は史料を読み比べるための学習空間です。印のある三つの調査地点を調べてみましょう。','Orus',true);
  FIELD_RULES.rewardReading('furniture:sanctuary:' + (words[f.type] ? f.type : 'overview'));
 }
 return true;
}

function interiorReturnPoint(room,raw){
 const city=resolveGameZone(room.parentZone||room.parentCity),fallback=findSafeZoneSpawn(city);
 if(raw&&raw.cityId===city.id&&Number.isInteger(raw.x)&&Number.isInteger(raw.y)&&archaeologicalSafePosition(city,raw.x,raw.y))return {cityId:city.id,x:raw.x,y:raw.y,dir:['up','down','left','right'].includes(raw.dir)?raw.dir:'down'};
 return {cityId:city.id,x:fallback.x,y:fallback.y,dir:'down'};
}
function normaliseInteriorSave(raw,st){
 st.wallet={aureus:numberIn(raw.wallet?.aureus,0,999999,3),dinar:numberIn(raw.wallet?.dinar,0,999999,3)};
 st.coinRewards=Array.isArray(raw.coinRewards)?[...new Set(raw.coinRewards)].filter(id=>QUESTION_INDEX[id]):[];
 st.houseAccepted=Array.isArray(raw.houseAccepted)?[...new Set(raw.houseAccepted)].filter(id=>OVERWORLD_ZONES[id]&&NODES.some(n=>n.id===id)):[];
 st.houseCompleted=Array.isArray(raw.houseCompleted)?[...new Set(raw.houseCompleted)].filter(id=>st.houseAccepted.includes(id)):[];
 st.roomFinds=Array.isArray(raw.roomFinds)?[...new Set(raw.roomFinds)].filter(id=>Object.values(INTERIOR_ZONES).some(z=>z.furniture.some(f=>(f.task||f.lore)&&f.id===id))):[];
 st.innWork=raw.innWork&&INTERIOR_ZONES[`inn_${raw.innWork.city}`]?{city:raw.innWork.city,step:numberIn(raw.innWork.step,0,2,0)}:null;
 st.interiorReturn=INTERIOR_ZONES[st.zoneId]?interiorReturnPoint(INTERIOR_ZONES[st.zoneId],raw.interiorReturn):null;
}
function enterInterior(kind,cityId){
  // A paused debate is retained while the player explores an interior.
 const old=getCurrentZone(),city=cityId||old.parentCity||old.cityNodeId||state.selectedNodeId,room=INTERIOR_ZONES[`${kind}_${city}`];if(!room)return;
 if(old.indoor&&old.parentCity===city)state.interiorReturn=interiorReturnPoint(room,state.interiorReturn);
 else state.interiorReturn=interiorReturnPoint(room,old.id===city?{cityId:city,x:state.px,y:state.py,dir:state.pDir}:null);
 document.getElementById('campMenuModal').classList.add('hidden');closeInn(false);state.currentTab='field';
 enterZone(room.id,8,9,true);switchTab('field');
}
function prepareInteriorTransition(target){
 closeInn(false);if(innRestTimer){clearTimeout(innRestTimer);innRestTimer=null;}document.getElementById('interiorRestVeil').classList.add('hidden');
 if(target.indoor){state.interiorReturn=interiorReturnPoint(target,state.interiorReturn);const p=state.interiorReturn;target.exits.down={target:p.cityId,x:p.x,y:p.y};}
 else state.interiorReturn=null;
}
function interiorTarget(zone,x,y){
 const district=districtEntranceTarget(zone,x,y);if(district)return district;
 const special=zone.specialDoors?.find(d=>d.x===x&&d.y===y);if(special)return{x,y,label:special.label,shortLabel:special.title+'の入口'};
 if(zone.innDoor?.x===x&&zone.innDoor?.y===y)return {x,y,label:'宿屋に入る：旅人の宿',shortLabel:'宿屋の入口'};
 if(zone.houseDoor?.x===x&&zone.houseDoor?.y===y)return {x,y,label:'家に入る：書簡を預かる家',shortLabel:'家の入口'};
 const f=zone.furniture?.find(f=>f.x===x&&f.y===y);if(f)return{x,y,label:`${f.type==='bed'&&zone.interiorKind==='inn'?'宿泊を相談':'調べる'}：${f.label}`,shortLabel:f.label};
 return null;
}
function handleInteriorTile(zone,x,y){
 if(enterDistrictDoor(zone,x,y))return true;
 const special=zone.specialDoors?.find(d=>d.x===x&&d.y===y);if(special){enterInterior(special.kind,zone.id);return true;}
 if(zone.innDoor?.x===x&&zone.innDoor?.y===y){enterInterior('inn',zone.id);return true;}
 if(zone.houseDoor?.x===x&&zone.houseDoor?.y===y){enterInterior('house',zone.id);return true;}
 if(!zone.indoor)return false;
 const npc=zone.npcs.find(n=>n.x===x&&n.y===y);
 if(npc){if(npc.role==='innkeeper')openInn();else{
  const city=zone.parentCity;if(!state.houseAccepted.includes(city))state.houseAccepted.push(city);
  const done=state.houseCompleted.includes(city);
  setFieldDialogue(npc.name,done?'書付は揃いました。旅の連絡を引き受けてくださり、ありがとう。':'受取書・書簡の控え・宛先帳の三つを照合してください。卓と棚を調べ、内容を確かめましょう。照合後、共同体の旅費を金貨1枚お渡しします。（創作の依頼）','Orus',true);saveState();renderInteriorHud();
 }return true;}
 const f=zone.furniture.find(f=>f.x===x&&f.y===y);if(!f)return false;
 if(zone.isDistrictRoom)return inspectDistrictRoom(zone,f);
 if(['temple','library'].includes(zone.interiorKind))return inspectSanctuaryObject(zone,f);
 if(zone.interiorKind==='inn'&&f.type==='bed'){openInn();return true;}
 let line={bed:'木の枠の寝台に、薄い敷物と布を置いている。',counter:'宿の出入りに関わる書付を置いた台。',shelf:'書簡や荷札を湿気から離して保管する棚。',desk:'筆記のための卓。書付はこの物語用の創作であり、実在文書の複製ではありません。',table:'旅人が腰を下ろし、書付を確認する共同の卓。',stool:'小さな木の腰掛け。',jar:'生活用の水を保管する陶器の甕。',jars:'貯蔵用の陶器が並ぶ。容器の内容は推定として表現している。',lamp:'陶製の油灯。昼光の届きにくい室内を照らす。',screen:'空間を分ける簡素な間仕切り。'}[f.type]||'生活の道具。';
 if(f.task&&zone.interiorKind==='inn'&&state.innWork?.city===zone.parentCity){
  const next=ROOM_TASKS[state.innWork.step];
  if(f.task===next){state.innWork.step++;if(state.innWork.step===3){const coin=localCoin(zone.parentCity);state.wallet[coin]++;state.innWork=null;line='受取書 → 書簡の控え → 宿帳の照合が済んだ。共同体の旅費として'+COIN_NAMES[coin]+'1枚を受け取った。';sfxSelect();}else line='書付を確認した。次は'+(state.innWork.step===1?'奥の棚にある「荷札と控え」':'受付の「宿帳台」')+'を照合しよう。';}
  else line='まず'+['「書付の受取台」','「荷札と控え」','「宿帳台」'][state.innWork.step]+'を確認しよう。受取書 → 控え → 宿帳の順に照合します。';
 }else if(f.task&&zone.interiorKind==='house'&&state.houseAccepted.includes(zone.parentCity)&&!state.houseCompleted.includes(zone.parentCity)){
  if(!state.roomFinds.includes(f.id))state.roomFinds.push(f.id);
  const found=zone.furniture.filter(p=>p.task&&state.roomFinds.includes(p.id)).length;
  line=['receipt','manifest','ledger'].includes(f.task)?'書付を照合した。':'確認した。';line+=` 確認 ${found}/3。`;
  if(found===3){state.houseCompleted.push(zone.parentCity);const coin=localCoin(zone.parentCity);state.wallet[coin]++;line+='三つの書付が揃い、連絡の準備が整った。共同体の旅費として'+COIN_NAMES[coin]+'1枚を受け取った。（この家の報酬は1回）';}
 }
 if(f.task){const city=OVERWORLD_ZONES[zone.parentCity].title.split('（')[0],clue={receipt:'受取書：\u300c書簡二通。封を解かず、宛先を確かめて渡すこと。\u300d',manifest:`控え：\u300c宛先 ${city}。受取主 ${zone.interiorKind==='inn'?'旅人の宿':'書簡を預かる家人'}。書簡二通。\u300d`,ledger:'帳簿：\u300c書簡二通を受領。通数と宛先を控えに照合する。\u300d'}[f.task];line='【創作の書付】'+clue+' '+line;}
 setFieldDialogue(f.label,line,'Orus',true);
 if(!f.lore) FIELD_RULES.rewardReading(f.task ? 'room-note:' + (f.task==='manifest' ? f.id : f.task) : 'furniture:household:' + f.type);
 renderHUD();renderInteriorHud();saveState();return true;
}
function partyNeedsRest(){return state.sophia<getMaxSophia()||state.party.some(m=>m.hp<m.maxHp||m.moves.some(s=>s.pp<s.maxPp));}
function openInn(){
 const z=getCurrentZone();if(!z.indoor||z.interiorKind!=='inn'||state.currentTab!=='field'||state.battle&&!state.battle.finished)return;
 haltNavigation();const coin=localCoin(z.parentCity);innOffer={zoneId:z.id,coin,price:1};
 const needed=partyNeedsRest(),balance=state.wallet[coin],work=state.innWork?.city===z.parentCity;
 document.getElementById('innTitle').textContent=z.title;
 document.getElementById('innBalance').textContent=`共同体の旅費：${COIN_NAMES[coin]} ${balance}枚`;
 document.getElementById('innRestBtn').textContent=`金貨1枚で全員を休ませる`;
 document.getElementById('innRestBtn').disabled=!needed||balance<1;
 document.getElementById('innStatus').textContent=!needed?'全員のHP・PP・SPは満タンです。宿泊料は不要です。':balance<1?'旅費が足りません。書付の照合を引き受けると金貨1枚を得られます。':'宿泊料：'+COIN_NAMES[coin]+'1枚。現在の仲間全員のHP・技能PP・SPを全回復します。';
 document.getElementById('innWorkBtn').textContent=work?'照合の続きを確認':'書付の照合を引き受ける（報酬1枚）';
 document.getElementById('innModal').classList.remove('hidden');document.getElementById('innCloseBtn').focus();
}
function closeInn(focus=true){innOffer=null;const el=document.getElementById('innModal');el.classList.add('hidden');if(focus)document.getElementById('fieldInvestigateBtn')?.focus();}
function restAtInn(){
 const offer=innOffer,z=getCurrentZone();if(!offer||state.battle&&!state.battle.finished||state.currentTab!=='field'||z.id!==offer.zoneId||!z.indoor||z.interiorKind!=='inn'||!partyNeedsRest())return false;
 if(state.wallet[offer.coin]<offer.price){openInn();return false;}
 innOffer=null;state.wallet[offer.coin]-=offer.price;healEntireParty();sfxHealCenter();closeInn();
 const veil=document.getElementById('interiorRestVeil');veil.classList.remove('hidden');if(innRestTimer)clearTimeout(innRestTimer);innRestTimer=setTimeout(()=>{veil.classList.add('hidden');innRestTimer=null;},1100);
 setFieldDialogue('宿の主人','十分に休息した。仲間全員のHP・技能PP・SPが回復した。共同体の旅費から'+COIN_NAMES[offer.coin]+'1枚を支払った。','Orus',true);renderHUD();renderFieldSidebars();saveState();return true;
}
function beginInnWork(){
 const z=getCurrentZone();if(!z.indoor||z.interiorKind!=='inn'||state.currentTab!=='field'||state.battle&&!state.battle.finished)return;
 if(state.innWork?.city!==z.parentCity)state.innWork={city:z.parentCity,step:0};closeInn();
 setFieldDialogue('書付の照合','受取台（右奥手前） → 控えの棚（右奥） → 宿帳台（受付）の順に書付を調べて照合しましょう。完了で旅費に金貨1枚。繰り返し引き受けられます。（創作の依頼）','Orus',true);renderInteriorHud();saveState();
}
/*mh-headline-sep*/function mhHeadlineSep(sep, other){ const l = typeof I18N !== "undefined" && I18N.lang ? I18N.lang() : "ja"; return l === "ja" ? sep : other; }
window.addEventListener("adda-lang-change", () => { for (const q of document.querySelectorAll(".mhHlSep")) q.textContent = mhHeadlineSep(q.dataset.ja || "", q.dataset.xx || ""); });
function awardQuestionCoin(q){
 if(state.coinRewards.includes(q.id))return '';state.coinRewards.push(q.id);const coin=localCoin(q.nodeId||state.selectedNodeId);state.wallet[coin]++;return ` 初回正解の旅費：${COIN_NAMES[coin]}＋1。`;
}
function rescueParty(){const m=state.party[0];if(m)m.hp=1;}
function renderInteriorHud(){
 const z=getCurrentZone(),coin=localCoin(z.parentCity||z.cityNodeId||state.selectedNodeId),a=document.getElementById('journeyWallet');
 a.textContent=`共同体の旅費　アウレウス ${state.wallet.aureus}枚 ／ ディーナール ${state.wallet.dinar}枚`;
 document.getElementById('walletHelp').textContent=`この土地の宿泊料：${COIN_NAMES[coin]}1枚。初回正解や書付の照合で旅費を補充できます。`;
 if(z.indoor)updateFieldWayfinding();
}
function interiorTaskText(z){
 if(z.isDistrictRoom)return '道具を調べ、暮らしの資料を読む';
 if(['temple','library'].includes(z.interiorKind)){const points=z.furniture.filter(f=>f.lore),done=points.filter(f=>state.roomFinds.includes(f.id)).length;return `史料の調査 ${done}/${points.length} ・ 印のある資料を調べる ・ ${z.libraryWing?'館内案内で次の部屋へ':'南口で街へ'}`;}
 if(z.interiorKind==='inn')return state.innWork?.city===z.parentCity?`書付の照合 ${state.innWork.step}/3 ・ 次は${['受取台','控えの棚','宿帳台'][state.innWork.step]}`:'主人・寝台で宿泊を相談できます';
 return state.houseCompleted.includes(z.parentCity)?'書簡の照合：完了':state.houseAccepted.includes(z.parentCity)?`書簡の照合 ${z.furniture.filter(f=>f.task&&state.roomFinds.includes(f.id)).length}/3 ・ 卓と棚を調べる`:'家人に話しかけ、書簡の依頼を受ける';
}
function drawInterior2d(ctx,zone){
 if(!zone.indoor){for(const [d,label]of [[zone.innDoor,'宿'],[zone.houseDoor,'戸']])if(d){ctx.fillStyle='#4a4838';ctx.fillRect(d.x*TILE+TILE*.2,d.y*TILE+TILE*.2,TILE*.6,TILE*.6);ctx.fillStyle='#eee1b6';ctx.font=`${TILE*.32}px sans-serif`;ctx.textAlign='center';ctx.fillText(label,d.x*TILE+TILE*.5,d.y*TILE+TILE*.62);}return;}for(const f of zone.furniture){const x=f.x*TILE,y=f.y*TILE;ctx.fillStyle=f.type==='bed'?'#a69073':f.type==='jar'||f.type==='jars'?'#a87853':'#76644c';ctx.fillRect(x+TILE*.13,y+TILE*.18,TILE*.74,TILE*.64);ctx.fillStyle='#eee1b6';ctx.font=`${TILE*.32}px sans-serif`;ctx.textAlign='center';ctx.fillText({bed:'寝',lamp:'灯',shelf:'棚',counter:'帳',desk:'書',jar:'甕',jars:'甕',table:'卓',stool:'椅',screen:'仕'}[f.type]||'・',x+TILE*.5,y+TILE*.62);}
}

// Older 16 by 11 city boards are still the authoritative source for record,
// person and debate IDs. Project them onto the walkable streets at runtime.
// Do not edit the source dictionaries used for historical and save validation.
const mhCityLinks=(()=>{
  const id='alexandria_polis',port='district_alexandria_harbour',palace='alexandria_q_brucheion',market='v13_alex_bookmarket';
  const districts=new Map([
    ['alexandria',{at:[437,402],people:[[441,401],[434,403],[428,401],[443,403],[450,401],[425,403]],records:[[433,401],[440,403],[444,401],[418,403],[453,403],[447,403]]}],
    [port,{at:[407,287],people:[[410,284],[402,285]],records:[[399,282],[405,283],[413,283]]}],
    [palace,{at:[522,252],people:[[521,249],[523,254]],records:[[521,256],[523,248]]}],
    [market,{at:[407,352],people:[[406,349],[408,355],[406,358]],records:[[406,354],[408,347],[408,360]]}]
  ]);
  let source,view;
  function field(z){
    if(z?.id!==id)return z;
    if(source===z)return view;
    const city=Object.defineProperties({},Object.getOwnPropertyDescriptors(z));
    city.npcs=z.npcs.slice();city.landmarks=z.landmarks.slice();
    city.districtDoors=z.districtDoors.filter(d=>!districts.has(d.target));
    const key=(x,y)=>x+','+y;
    const used=new Set([...city.npcs,...city.landmarks,...city.districtDoors,...z.furniture,z.spawn].filter(Boolean).map(q=>key(q.x,q.y)));
    for(const {at} of districts.values())used.add(key(...at));
    // Keep new interactions off the centre line of the road and away from
    // existing furniture. Every person needs a free square to talk from.
    const place=([cx,cy])=>{
      const free=(x,y)=>z.grid[y]?.[x]==='.'&&!used.has(key(x,y));
      for(let r=0;r<=12;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
        const x=cx+i,y=cy+j;
        if(!free(x,y)||!(free(x+1,y)||free(x-1,y)||free(x,y+1)||free(x,y-1)))continue;
        used.add(key(x,y));return {x,y};
      }
      throw Error('No free street at '+key(cx,cy));
    };
    for(const [zone,{people,records,at}] of districts){
      const old=resolveGameZone(zone);if(!old)continue;
      for(const [list,spots] of [['npcs',people],['landmarks',records]]){
        for(const [i,p] of (old[list]||[]).entries()){
          if(city[list].some(q=>q.id===p.id))continue;
          city[list].push({...p,...place(spots[i]||at),streetSource:zone});
        }
      }
    }
    const link=(target,at,title)=>{
      if(!resolveGameZone(target)||city.districtDoors.some(d=>d.target===target))return;
      const door=resolveGameZone(port)?.districtDoors?.find(d=>d.target===target);
      city.districtDoors.push({...door,target,...place(at),title:door?.title||title,label:target==='v15_med_ship'?title:(door?.label||title)});
    };
    link('v15_med_ship',[416,283],'海路・ガザのマイウマへ');
    link('inn_alexandria',[435,404],'旅人の宿');
    link('house_alexandria',[428,404],'書簡を預かる家');
    source=z;view=city;return city;
  }
  function arrival(target,from){
    const z=INTERIOR_ZONES[id];
    if(!districts.has(target)||!z?.spawn)return null;
    const city=field(z);
    // Prefer the matching actual doorway on re-entry, then the relevant
    // neighbourhood. An intentional city warp always lands on the avenue.
    const door=city.districtDoors.find(d=>d.target===from);
    let [x,y]=districts.get(target).at;
    if(door){x=door.x;y=door.y}
    if(target==='alexandria'&&districts.has(from)&&from!==target)[x,y]=districts.get(from).at;
    const open=(x,y)=>city.grid[y]?.[x]==='.'&&!city.npcs.some(n=>n.x===x&&n.y===y)&&!city.furniture.some(n=>n.x===x&&n.y===y);
    for(const [dx,dy] of (door?[[0,1],[0,-1],[1,0],[-1,0],[0,0]]:[[0,0],[0,1],[1,0],[0,-1],[-1,0]])){
      if(open(x+dx,y+dy))return {zoneId:id,x:x+dx,y:y+dy};
    }
    return {zoneId:id,x:z.spawn.x,y:z.spawn.y};
  }
  function exits(z){
    if(z.id!==id)return z.exits;
    const routes={};
    for(const [dir,target] of Object.entries({left:'road_libya_coast',up:'w_piraeus',right:'road_delta_west',down:'lake_delta_north'})){
      const door=z.districtDoors.find(d=>d.target===target);
      if(door&&door.spawn)routes[dir]={target,...door.spawn};
    }
    return routes;
  }
  // The small-room painter decorates every tile. For the 870-wide city
  // only visit the current viewport, using the same click transform.
  function plan(ctx,city,camera,size){
    const {offsetX,offsetY,width,height,scale}=camera,t=size*scale;
    const l=Math.max(0,Math.floor(-offsetX/t)),r=Math.min(city.grid[0].length,Math.ceil((width-offsetX)/t));
    const u=Math.max(0,Math.floor(-offsetY/t)),b=Math.min(city.grid.length,Math.ceil((height-offsetY)/t));
    const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
    ctx.save();
    for(let j=u;j<b;j++)for(let i=l;i<r;i++){
      const ch=city.grid[j][i],x=i*size,y=j*size,n=(i*37+j*13+i*j)%7;
      if(ch==='~'){
        rect('#377a88',x,y,size+1,size+1);
        rect('#68a29f',x+4+n*5,y+18+n*6,28,2);
      }else if(ch==='.'){
        rect('#c2a780',x,y,size+1,size+1);
        rect(n<3?'#e9d1aa':'#e1c79f',x+1,y+1,size-2,size-2);
        if(city.grid[j-1]?.[i]==='L')rect('#4633284d',x,y,size,13);
        if(city.grid[j][i-1]==='L')rect('#46332840',x,y,10,size);
      }else{
        rect('#764f3f',x,y,size+1,size+1);
        rect(ch==='#'?'#978374':n<3?'#b46d4c':'#ad6549',x+1,y+1,size-2,size-5);
        if(city.grid[j-1]?.[i]!==ch)rect('#f2d195',x,y,size,5);
        if(city.grid[j][i-1]!==ch)rect('#dab278',x,y,5,size);
      }
    }
    for(const {x,y} of city.furniture)if(x>=l&&x<r&&y>=u&&y<b)
      rect('#836242',x*size+10,y*size+12,size-20,size-21);
    for(const {x,y} of city.districtDoors){
      ctx.save();ctx.translate((x+.5)*size,(y+.5)*size);ctx.rotate(Math.PI/4);
      rect('#175056',-24,-24,48,48);rect('#ffdb83',-16,-16,32,32);ctx.restore();
    }
    ctx.restore();
  }
  return {field,arrival,exits,plan};
})();

    function getCurrentZone() {
      const z = resolveGameZone(state.zoneId) || OVERWORLD_ZONES.ctesiphon;
      if (!mhGridDepth) mhGridFor(z);
      return mhCityLinks.field(z);
    }

    function roundRectPath(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

// Explicit neighboring destinations remain available even on a small screen.
const EXIT_DIRECTIONS={up:{symbol:'↑',label:'北'},right:{symbol:'→',label:'東'},down:{symbol:'↓',label:'南'},left:{symbol:'←',label:'西'}};
function gateDestination(zone,x,y){
 const direction={'^':'up','>':'right','v':'down','<':'left'}[zone.grid[y]?.[x]];
 const exit=direction&&zone.exits[direction];
 return exit&&resolveGameZone(exit.target)?{direction,...exit}:null;
}
function renderTravelExits(zone){
 const label=document.getElementById('travelOrigin');
 const wrap=document.getElementById('travelExitChoices');
 if(!label||!wrap)return;
 label.textContent=zone.title+' から';wrap.innerHTML='';
 for(const direction of ['left','up','right','down']){
  const exit=mhCityLinks.exits(zone)[direction],target=exit&&resolveGameZone(exit.target);if(!target)continue;
  const b=document.createElement('button');b.type='button';b.dataset.action='travel-exit';b.dataset.exitDirection=direction;b.dataset.originZone=zone.id;
  b.className='travelExitChoice';
  const side=document.createElement('span');side.textContent=EXIT_DIRECTIONS[direction].symbol+' '+EXIT_DIRECTIONS[direction].label+'の出口';
  const destination=document.createElement('strong');destination.textContent=target.title;
  b.appendChild(side);b.appendChild(destination);wrap.appendChild(b);
 }
}
function openTravelMenu(){
 haltNavigation();stopCurrentSpeech();renderFieldSidebars();
 document.getElementById('campMenuModal').classList.remove('hidden');
 const section=document.getElementById('travelSection');section.scrollIntoView?.({block:'start',behavior:'auto'});section.focus();
}
function travelThroughExit(direction,origin){
 if(origin!==state.zoneId||!["up","right","down","left"].includes(direction))return;
 const exit=mhCityLinks.exits(getCurrentZone())[direction];if(!exit||!resolveGameZone(exit.target))return;
 haltNavigation();document.getElementById('campMenuModal').classList.add('hidden');
 enterZone(exit.target,exit.x,exit.y,true);switchTab('field');document.getElementById('fieldExitBtn').focus();
}

    function findSafeZoneSpawn(zone) {
      if(zone.renderScale&&zone.spawn&&!isBlockedTile(zone,zone.spawn.x,zone.spawn.y))return {x:zone.spawn.x,y:zone.spawn.y};
      if(zone.archaeologyRevision){const floor=archaeologicalMainFloor(zone),heal=zone.npcs.find(n=>n.role==='healer');return floor.sort((a,b)=>(Math.abs(a.x-(heal?.x||7))+Math.abs(a.y-(heal?.y||5)))-(Math.abs(b.x-(heal?.x||7))+Math.abs(b.y-(heal?.y||5)))||a.y-b.y||a.x-b.x)[0]||{x:4,y:5};}
      const healNpc = (zone.npcs || []).find((n) => n.role === "healer");
      if (healNpc) {
        for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
          if (!isBlockedTile(zone, healNpc.x + dx, healNpc.y + dy)) {
            return { x: healNpc.x + dx, y: healNpc.y + dy };
          }
        }
      }
      for (let r = 0; r < 8; r++) {
        for (let y = 2; y < GRID_H - 2; y++) {
          for (let x = 2; x < GRID_W - 2; x++) {
            if (Math.abs(x - 7) + Math.abs(y - 5) <= r && !isBlockedTile(zone, x, y)) {
              return { x, y };
            }
          }
        }
      }
      return { x: 4, y: 5 };
    }

    function drawHd2dSprite(ctx, spriteKey, cx, footY, targetHeight, opts = {}) {
      const { flipX = false, isMoving = false, flashWhite = false, auraColor = null, poseTilt = 0 } = opts;
      const sprite = loadedSpriteImgs[spriteKey] || loadedSpriteImgs.adda;
      const img = sprite?.image || sprite;
      const crop = sprite?.crop;
      const bob = isMoving ? Math.abs(Math.sin(animTick * 0.42)) * 4.5 : Math.sin(animTick * 0.07) * 1.4;
      const tilt = isMoving ? Math.sin(animTick * 0.42) * 0.045 : 0;

      // Soft feathered ground contact shadow
      const shR = targetHeight * 0.20;
      const shGrad = ctx.createRadialGradient(cx, footY, 2, cx, footY, shR);
      shGrad.addColorStop(0, "rgba(8, 5, 2, 0.58)");
      shGrad.addColorStop(0.65, "rgba(8, 5, 2, 0.25)");
      shGrad.addColorStop(1, "rgba(8, 5, 2, 0)");
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(cx, footY, shR, shR * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Optional perspective sacred ring under character
      if (auraColor) {
        ctx.save();
        ctx.strokeStyle = auraColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, footY, shR * 0.92, shR * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (img && img.complete && img.naturalWidth > 0) {
        const aspect = crop ? (crop[2]*img.naturalWidth)/(crop[3]*img.naturalHeight) : img.naturalWidth / img.naturalHeight;
        const dh = targetHeight;
        const dw = dh * aspect;
        ctx.save();
        ctx.translate(cx, footY - bob);
        if (flipX) ctx.scale(-1, 1);
        if (tilt) ctx.rotate(tilt);
        if (poseTilt) ctx.rotate(poseTilt*(flipX?-1:1));
        if (flashWhite) ctx.globalAlpha = 0.88;
        if(crop) ctx.drawImage(img,crop[0]*img.naturalWidth,crop[1]*img.naturalHeight,crop[2]*img.naturalWidth,crop[3]*img.naturalHeight,-dw/2,-dh,dw,dh);
        else ctx.drawImage(img, -dw / 2, -dh + 4, dw, dh);
        ctx.restore();
      }
    }

    function drawSleekTag(ctx, x, y, text, borderColor, textColor, bgAlpha = 0.86) {
      ctx.font = "600 12.5px 'Noto Serif JP', 'Noto Sans JP', serif";
      const padX = 9;
      const w = ctx.measureText(text).width + padX * 2;
      const h = 22;
      const cx = Math.max(w / 2 + 6, Math.min(1280 - w / 2 - 6, x));
      const cy = Math.max(h / 2 + 6, Math.min(880 - h / 2 - 6, y));
      ctx.fillStyle = `rgba(16, 11, 7, ${bgAlpha})`;
      roundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, 6);
      ctx.fill();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, cx, cy + 0.5);
      ctx.textBaseline = "alphabetic";
    }

// Orthographic diorama: north is -Z, elevation is Y, one grid cell is one world unit.
// Visual profiles describe documented regional building traditions, not exact surveyed plans.
const CITY_VISUAL_PROFILES={
 ctesiphon:{mode:'river',wall:'#b3a084',roof:'#c7b496',earth:'#b6a385',stone:'#c7b89e',accent:'#7b9990',material:3,terrain:'alluvium'},
 kirkuk:{mode:'town',wall:'#b39d7d',roof:'#c3af8f',earth:'#b5a082',stone:'#bcb19a',accent:'#8b7564',material:3,terrain:'alluvium'},
 dura:{mode:'fort',wall:'#c0b49a',roof:'#cdbda0',earth:'#bca98a',stone:'#cfc4ad',accent:'#95877a',material:4,terrain:'cliff'},
 palmyra:{mode:'colonnade',wall:'#c8b796',roof:'#d3c3a4',earth:'#c1ad8b',stone:'#d7c7a9',accent:'#a88970',material:4,terrain:'desert'},
 myoshormos:{mode:'port',wall:'#ae9d80',roof:'#c8b693',earth:'#b7a888',stone:'#bcb19c',accent:'#7e948a',material:4,terrain:'redsea'},
 elephantine:{mode:'island',wall:'#ae9979',roof:'#c6b594',earth:'#b8a483',stone:'#b1a18b',accent:'#819286',material:3,terrain:'granite'},
 panopolis:{mode:'nile',wall:'#b8a183',roof:'#cfba96',earth:'#b9a788',stone:'#c9b99b',accent:'#887b68',material:3,terrain:'alluvium'},
 lycopolis:{mode:'nile',wall:'#b09c7d',roof:'#c4ae8b',earth:'#b6a082',stone:'#c8b69b',accent:'#87947c',material:3,terrain:'limestone'},
 kellis:{mode:'oasis',wall:'#b39a77',roof:'#c5ad88',earth:'#b8a17b',stone:'#c7b38e',accent:'#7e8d68',material:3,terrain:'desert'},
 narmouthis:{mode:'temenos',wall:'#ad9678',roof:'#c7af8d',earth:'#b5a381',stone:'#cdbb9d',accent:'#839178',material:3,terrain:'alluvium'},
 memphis:{mode:'nile',wall:'#b6a082',roof:'#ccb794',earth:'#bbaa89',stone:'#c6b89e',accent:'#7b9282',material:3,terrain:'alluvium'},
 pelusium:{mode:'marshport',wall:'#a79980',roof:'#bfb293',earth:'#a9a28a',stone:'#c4b99f',accent:'#748f87',material:3,terrain:'marsh'},
 alexandria:{mode:'harbor',wall:'#c0b9a7',roof:'#d3c9b2',earth:'#b3af9b',stone:'#d5cdb8',accent:'#719096',material:4,terrain:'limestone'}
};

const legacyDiorama = (() => {
  const canvas = document.getElementById('diorama'), overlay = document.getElementById('worldMarks');
  const ink = overlay.getContext('2d');
  const softwareCanvas = document.getElementById('dioramaSoftware');
  let rendererMode = '', softwareRenderer, groundMesh, lastSoftwareFrame = -Infinity;
  let gl, program, shadowFbo, shadowTex, groundBuffer, actorBuffer, groundCount, failed = false;
  let zoneKey = '', width, height, scale, cx, cz, cy, angle = -.46, targetAngle = -.46, closeView = true;
  let triangles = [], material = 0, markHits = [], last = 0, sceneZone = '', lastFocusX, lastFocusZ;
  const smallScreen=matchMedia('(max-width:850px)').matches,shadowSize=smallScreen?512:1024;
  let cp=.81965,sp=.57287;
  const colors = new Map();
  function rgb(hex) {
    if (!colors.has(hex)) {
      const n = parseInt(hex.replace('#',''),16);
      colors.set(hex, [(n>>16)/255, ((n>>8)&255)/255, (n&255)/255]);
    }
    return colors.get(hex);
  }
  function face(a,b,c,color,shade=1) {
    const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2];
    let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    const norm = Math.hypot(nx,ny,nz)||1; nx/=norm; ny/=norm; nz/=norm;
    const col=rgb(color);
    for (const p of [a,b,c]) triangles.push(...p,nx,ny,nz,col[0]*shade,col[1]*shade,col[2]*shade,material);
  }
  function quad(a,b,c,d,col,shade=1) {face(a,b,c,col,shade);face(a,c,d,col,shade);}
  function box(x,y,z,w,h,d,col) {
    const l=x-w/2,r=x+w/2,n=z-d/2,s=z+d/2,t=y+h;
    quad([l,t,s],[r,t,s],[r,t,n],[l,t,n],col);
    quad([l,y,s],[r,y,s],[r,t,s],[l,t,s],col);
    quad([r,y,n],[l,y,n],[l,t,n],[r,t,n],col);
    quad([r,y,s],[r,y,n],[r,t,n],[r,t,s],col);
    quad([l,y,n],[l,y,s],[l,t,s],[l,t,n],col);
  }
  function cone(x,y,z,r,rt,h,col,segments=8,stretch=1,shift=0) {
/*mh-bld-cone*/if(window.__mh3dMesh&&segments>=7)return MR.cone(x,y,z,r,rt,h,col,segments,stretch,shift);/*mh-bld-cone-end*/    for(let i=0;i<segments;i++) {
      const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments;
      const pt=(rad,ang,level,offset)=>[x+Math.cos(ang)*rad+offset,level,z+Math.sin(ang)*rad*stretch];
      const p=pt(r,a,y,0),q=pt(r,b,y,0),u=pt(rt,a,y+h,shift),v=pt(rt,b,y+h,shift);
      quad(q,p,u,v,col);
      if(rt) face([x+shift,y+h,z],v,u,col);
    }
  }
  function dome(x,y,z,r,h,col) {
/*mh-bld-dome*/if(window.__mh3dMesh)return MR.dome(x,y,z,r,h,col);/*mh-bld-dome-end*/    for(let i=0;i<5;i++){
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10;
      cone(x,y+h*Math.sin(a),z,r*Math.cos(a),r*Math.cos(b),h*(Math.sin(b)-Math.sin(a)),col,12);
    }
  }

  function column(x,z,h,c,y=0) {
/*mh-bld-column*/if(window.__mh3dMesh)return MR.column(x,z,h,c,y);/*mh-bld-column-end*/    box(x,y,z,.25,.08,.25,c);cone(x,y+.08,z,.091,.078,h-.2,c,10);
    cone(x,y+h-.12,z,.08,.13,.08,c);box(x,y+h-.04,z,.26,.06,.26,c);
  }
  function arch(x,z,w,h,d,col) {
/*mh-bld-arch*/if(window.__mh3dMesh)return MR.arch(x,z,w,h,d,col);/*mh-bld-arch-end*/    const r=w*.38, spring=h*.5, roof=h+ .12, front=z+d/2, back=z-d/2;
    for(let i=0;i<14;i++) {
      const a=Math.PI*i/14,b=Math.PI*(i+1)/14;
      const ax=x+r*Math.cos(a),bx=x+r*Math.cos(b),ay=spring+r*Math.sin(a),by=spring+r*Math.sin(b);
      quad([ax,ay,front],[bx,by,front],[bx,roof,front],[ax,roof,front],col,(i%2?.96:1));
      quad([bx,by,back],[ax,ay,back],[ax,roof,back],[bx,roof,back],col);
      quad([ax,ay,back],[bx,by,back],[bx,by,front],[ax,ay,front],'#a7805c');
    }
    for(const sign of [-1,1])box(x+sign*(r+w/2)/2,0,z,w/2-r,roof,d,col);
    box(x,roof,z,w+.06,.08,d+.06,col);
  }
  // Parthenon exterior and east cella. Proportions and column counts follow
  // the Acropolis Restoration Service. World units are independently scaled
  // in the two walkable scenes. +X is east outside and +Z is east inside.
  function greekColumn(x,z,base,height,radius,marble,fluted=true){
    const shaft=height*.91, sides=fluted?(window.__mh3dMesh?40:20):12;
    // The slight swell falls below mid-shaft; the capital has no column base.
    const levels=window.__mh3dMesh?[[0,1],[.35,.975],[1,.795]]:[[0,1],[1,.795]];
    const at=(i,y,r)=>{
      const a=i*2*Math.PI/sides, inset=sides===40&&i%2?.934:1;
      return [x+Math.cos(a)*r*inset,y,z+Math.sin(a)*r*inset];
    };
    for(let i=0;i<sides;i++){
      for(let j=1;j<levels.length;j++){
        const [lo,wide]=levels[j-1],[hi,narrow]=levels[j];
        quad(at(i+1,base+lo*shaft,radius*wide),at(i,base+lo*shaft,radius*wide),at(i,base+hi*shaft,radius*narrow),at(i+1,base+hi*shaft,radius*narrow),marble);
      }
    }
    for(const [lo,hi,rb,rt] of [[.907,.925,.815,.83],[.925,.934,.88,.88],[.934,.963,.88,1.12],[.963,.97,1.12,1.13]]){
      cone(x,base+height*lo,z,radius*rb,radius*rt,height*(hi-lo),marble,12);
    }
    box(x,base+.97*height,z,radius*2.38,.03*height,radius*2.38,marble);
  }
  // Northern, lower Agora and the terraced west approach are compressed onto
  // the same walkable plan. The upper surface and the walkers share one grade.
  function atticStreet(zone) {
    const height=zone.acropolisHeight;
    const point=(x,z,offset=.030)=>[x,height(x,z)+offset,z];
    const rock=['#bba79d','#c6b6aa','#aaa397','#c9b8a5','#b1a297'];
    for(let iz=0;iz<17;iz++)for(let ix=0;ix<33;ix++){
      const x=-.5+ix*.5,z=-.5+iz*.5;
      const cliff=Math.abs(height(x,z)-height(x,z+.5))>.27;
      if(height(x,z)<.002&&height(x+.5,z)<.002&&height(x,z+.5)<.002&&height(x+.5,z+.5)<.002)continue;
      const col=cliff?rock[(ix*7+iz*3)%5]:(x>4.6&&z<5.1?'#c5b9a7':'#baaa8f');
      withMaterial(cliff?9:7,()=>quad(point(x,z+.5),point(x+.5,z+.5),point(x+.5,z),point(x,z),col));
    }
    // Angular fractured limestone under the south circuit, with interrupted
    // bedding and small breaks between blocks instead of a continuous plinth.
    for(let i=0;i<28;i++){
      const x=4.83+i*.288,b=x+.285;
      const edge=t=>5.14+.12*Math.sin(t*1.43)+.048*Math.sin(t*3.60);
      const pt=(t,j)=>{
        const z=edge(t)+[.79,.58,.38,.23,.10][j]+.07*Math.sin(t*4+j*.59);
        return [t,[.086,.29,.58,.88,1.20][j]+.048*Math.sin(t*2+j),z];
      };
      withMaterial(9,()=>{for(let j=0;j<4;j++)quad(pt(x,j),pt(b,j),pt(b,j+1),pt(x,j+1),rock[(i+j*3)%5]);});
    }
    for(let i=0;i<15;i++){
      const x=5.03+i*.557,z=4.76+.11*Math.sin(x*.86);
      for(let row=0;row<2;row++){
        const dx=row?.065:0;
        box(x+dx,1.135+row*.155,z,.550,.149,.23,row?'#b5a493':'#a3907f');
      }
    }
    // Gravel in the Agora, then slabs and the Roman stair on the ascent.
    function road(a,b,width,steps,stone) {
      const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len;
      const rp=(t,side,y)=>point(a[0]+dx*t+nx*side,a[1]+dz*t+nz*side,y);
      for(let j=0;j<steps;j++){
        const t=j/steps,u=(j+1)/steps,parts=stone?[-width/2,(j%2?.16:-.07),width/2]:[-width/2,width/2];
        for(let k=0;k<parts.length-1;k++){
          const pad=stone?.014:0,l=parts[k]+pad,r=parts[k+1]-pad;
          quad(rp(t+.002,l,.054),rp(t+.002,r,.054),rp(u-.001,r,.054),rp(u-.001,l,.054),
            stone?['#d6c9b4','#cbbda7','#e0cfb8'][(j+k)%3]:j%3?'#b59c7e':'#b8a083');
        }
      }
    }
    road([.65,.48],[2.32,2.64],.93,9,false);
    road([2.32,2.64],[3.34,3.28],.93,5,false);
    road([3.34,3.28],[4.94,3.28],.95,11,true);
    road([4.28,3.52],[4.28,5.12],.62,9,true);
    road([4.28,5.12],[13.28,5.12],.62,35,true);
    // A section of the two-storey Stoa of Attalos, east of the lower Agora.
    // Shops open west under the galleries; only the nearest bays fit here.
    const sx=3.03,sz=.18;
    box(sx,.032,sz,.72,.12,2.45,'#c3b49a');
    box(sx+.24,.15,sz,.18,1.22,2.38,'#ccb397');
    for(let tier=0;tier<2;tier++){
      const y=.15+tier*.61;
      for(let j=0;j<7;j++){
        const z=sz-1.11+j*.37;
        cone(sx-.31,y,z,.053,.042,.50,tier?'#dfccb0':'#ddc9ac',10);
        box(sx-.31,y+.50,z,.13,.044,.13,'#e8dbc3');
        if(j<6)box(sx+.142,y+.015,z+.16,.014,.40,.18,'#8d7662');
      }
      box(sx-.045,y+.553,sz,.70,.057,2.46,'#e2cdb0');
    }
    const tile='#a86e51';
    quad([sx-.45,1.365,sz-1.30],[sx-.45,1.365,sz+1.30],[sx,1.52,sz+1.30],[sx,1.52,sz-1.30],tile);
    quad([sx,1.52,sz-1.30],[sx,1.52,sz+1.30],[sx+.45,1.365,sz+1.30],[sx+.45,1.365,sz-1.30],tile);
    // The Propylaia face west, with a visibly broader central intercolumniation.
    const zc=3.28,marble='#e1d6c1',shade='#c2b7a7',cornice='#ece2ce';
    for(const x of [3.83,4.50]){
      const y=height(x,zc)+.05;
      for(const dz of [-.99,-.68,-.38,.38,.68,.99])greekColumn(x,zc+dz,y,.76,.078,marble);
      box(x,y+.76,zc,.19,.15,2.24,cornice);
      box(x,y+.91,zc,.24,.06,2.30,marble);
      const end=x-.12;
      face([end,y+.96,zc+1.15],[end,y+.96,zc-1.15],[end,y+1.22,zc],shade);
    }
    const h1=height(3.83,zc)+1.025,h2=height(4.50,zc)+1.025;
    for(const sign of [-1,1])quad([3.67,h1,zc+sign*1.16],[4.65,h2,zc+sign*1.16],[4.65,h2+.25,zc],[3.67,h1+.25,zc],marble);
  }

  function romanForumStreet(){
    const limestone=['#d7ccb9','#ded4c1','#cec2ac','#e6dcc7'];
    for(let row=0;row<7;row++)for(let j=0;j<9;j++){
      const x=9.55+j*.62+(row%2)*.18,z=6.92+row*.45;
      box(x,.019,z,.609,.023,.440,limestone[(j+row*2)%4]);
    }
    // A dark-paved stretch of the Sacra Via follows the edge of the Forum.
    const x0=10.13,z0=7.5,x1=16.6,z1=9.25,dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len;
    const pt=(t,w,y)=>[x0+dx*t+nx*w,y,z0+dz*t+nz*w];
    for(let i=0;i<20;i++){
      const a=i/20,b=(i+1)/20;
      quad(pt(a,-.42,.052),pt(a,.42,.052),pt(b,.42,.052),pt(b,-.42,.052),'#9b9589');
      for(let j=0;j<3;j++){
        const l=-.41+j*.27,r=l+.26,m=(a+b)/2;
        const color=['#837f78','#777771','#89867e','#757773'][(i*2+j)%4];
        const corners=[pt(a+.003,l+.036,.058),pt(a+.004,r-.038,.058),pt(m,r,.058),pt(b-.003,r-.028,.058),pt(b-.004,l+.03,.058),pt(m,l,.058)];
        const center=pt(m,(r+l)/2,.059);
        for(let k=0;k<6;k++)face(center,corners[k],corners[(k+1)%6],color);
      }
    }
    for(const sign of [-1,1])quad(pt(0,sign*.48,.054),pt(0,sign*.423,.054),pt(1,sign*.423,.054),pt(1,sign*.48,.054),'#d3cab8');
    // South edge of the civic square: a portion of the Basilica Julia's
    // stepped street frontage, kept at the edge of the pedestrian district.
    for(let j=0;j<3;j++)box(12.58,.03+j*.073,10.48+j*.12,5.82,.073,.94-j*.12,limestone[j]);
    for(let i=0;i<10;i++) {
      const x=9.92+i*.59;
      box(x,.25,10.69,.21,.60,.25,'#c0b39d');
      box(x,.27,10.54,.19,.11,.13,limestone[0]);
      box(x,.77,10.55,.24,.07,.16,limestone[1]);
      if(i===9)break;
      for(let k=0;k<8;k++){
        const a=k*Math.PI/8,b=(k+1)*Math.PI/8;
        const vp=(ang,r,z)=>[x+.295+r*Math.cos(ang),.83+r*Math.sin(ang),z];
        quad(vp(a,.206,10.54),vp(b,.206,10.54),vp(b,.283,10.54),vp(a,.283,10.54),limestone[(k+i)%4]);
        quad(vp(a,.206,10.54),vp(b,.206,10.54),vp(b,.206,10.83),vp(a,.206,10.83),'#aa9e8d');
      }
    }
    box(12.57,1.11,10.67,5.53,.12,.34,'#d5cbb5');
    box(12.57,1.23,10.67,5.63,.055,.38,'#e5d7bd');
  }

  function flavianAmphitheatre(){
    // At the east end of the view, the Roman-period perimeter is complete.
    // The street map compresses the distance from the Forum to the valley.
    const cx=19.05,cz=8.05,rx=3.55,rz=2.90,stone='#dacdb6',pale='#eee2c8';
    const bays=80,full=!!window.__mh3dMesh,segments=full?6:4;
    const ring=(angle,inset,y)=>[cx+(rx-inset)*Math.cos(angle),y,cz-(rz-inset)*Math.sin(angle)];
    const band=(inset,lo,hi,color)=>{
      for(let i=0;i<bays;i++){
        const a=i*2*Math.PI/bays,b=(i+1)*2*Math.PI/bays;
        quad(ring(a,inset,lo),ring(b,inset,lo),ring(b,inset,hi),ring(a,inset,hi),color);
        quad(ring(a,inset,hi),ring(b,inset,hi),ring(b,inset+.085,hi),ring(a,inset+.085,hi),pale);
      }
    };
    // Travertine apron, encircling stairs and the line of boundary cippi.
    for(let i=0;i<bays;i++){
      const a=i*Math.PI/40,b=(i+1)*Math.PI/40;
      quad(ring(a,-.40,.049),ring(b,-.40,.049),ring(b,.13,.049),ring(a,.13,.049),i%3===0?'#c2b8a7':'#d7cbb7');
      if(i%3===0){const [x,y,z]=ring(a,-.43,.051);cone(x,y,z,.043,.040,.14,pale,6);}
    }
    band(-.075,.052,.11,'#cbbda5');
    // Three stories of through-arches, a projecting cornice at each order,
    // and a solid attic pierced by small square windows.
    for(let row=0;row<3;row++){
      const floor=.11+row*.43,rise=.134,spring=floor+.205,cap=floor+.365;
      for(let i=0;i<bays;i++){
        const a=i*2*Math.PI/bays,b=(i+1)*2*Math.PI/bays,m=(a+b)/2;
        const p=(t,y,depth=0)=>ring(a+(b-a)*t,depth,y);
        quad(p(0,floor),p(.18,floor),p(.18,spring),p(0,spring),stone);
        quad(p(.82,floor),p(1,floor),p(1,spring),p(.82,spring),stone);
        quad(p(.18,floor),p(.18,floor,.12),p(.18,spring,.12),p(.18,spring),'#ab9c88');
        const curve=(turn,inset)=>p(.50+.32*Math.cos(turn),spring+rise*Math.sin(turn),inset);
        for(let k=0;k<segments;k++){
          const q=k*Math.PI/segments,t=(k+1)*Math.PI/segments;
          const u=curve(q,0),v=curve(t,0),iu=curve(q,.12),iv=curve(t,.12);
          quad(u,v,[v[0],cap,v[2]],[u[0],cap,u[2]],(i+k)%4?stone:'#cebea5');
          quad(u,v,iv,iu,'#af9e87');
        }
        for(const bound of [[0,.18],[.82,1]])quad(p(bound[0],spring),p(bound[1],spring),p(bound[1],cap),p(bound[0],cap),stone);
        const [ox,oy,oz]=ring(a,-.018,floor);
        if(full)cone(ox,oy,oz,.028,.023,.32,stone,6);
        else quad(p(.025,floor,-.018),p(.098,floor,-.018),p(.098,cap,-.018),p(.025,cap,-.018),pale);
        if(i%4===0&&row===0){
          const [tx,ty,tz]=ring(m,.17,.06);box(tx,ty,tz,.09,.025,.09,'#c5ae90');
        }
      }
      band(-.032,cap,floor+.43,pale);
    }
    band(.009,1.40,1.68,stone);
    for(let i=0;i<bays;i+=2){
      const a=(i+.5)*2*Math.PI/bays,u=a-.014,v=a+.014;
      quad(ring(u,.001,1.47),ring(v,.001,1.47),ring(v,.001,1.60),ring(u,.001,1.60),'#695f52');
    }
    band(-.045,1.68,1.73,pale);
    // Concentric seating rises from the sand to the upper rim.
    for(let i=0;i<bays;i++){
      const a=i*2*Math.PI/bays,b=(i+1)*2*Math.PI/bays;
      face([cx,.072,cz],ring(a,1.72,.072),ring(b,1.72,.072),'#c5a878');
      for(let j=0;j<11;j++){
        const dep=1.70-j*.143,h=.23+j*.12;
        quad(ring(a,dep-.143,h),ring(b,dep-.143,h),ring(b,dep,h),ring(a,dep,h),'#d9cbb1');
        quad(ring(a,dep,h-.115),ring(b,dep,h-.115),ring(b,dep,h),ring(a,dep,h),'#ab9c86');
      }
    }
  }

  function romanPalatineFront(){
    // The hollow northern substructures of the Domus Tiberiana rise behind
    // the southern Forum frontage. This is a shortened run of the arcade.
    const base='#aa765f',brick='#b87f64',rim='#c69373';
    const front=(x,z,y,bays,pitch,depth)=>{
      const spring=.75,radius=.264;
      box(x+(bays-1)*pitch/2,y,z+depth,bays*pitch,1.11,.22,'#8e6856');
      for(let i=0;i<=bays;i++)box(x+(i-.5)*pitch,y,z,.20,.78,depth*2,base);
      for(let i=0;i<bays;i++){
        const cx=x+i*pitch;
        const at=(a,r,d)=>[cx+r*Math.cos(a),y+spring+r*Math.sin(a),z+d];
        for(let j=0;j<9;j++){
          const a=j*Math.PI/9,b=(j+1)*Math.PI/9;
          quad(at(a,radius,-.1),at(b,radius,-.1),at(b,radius+.095,-.1),at(a,radius+.095,-.1),j%2?brick:rim);
          quad(at(a,radius,-.10),at(b,radius,-.10),at(b,radius,depth),at(a,radius,depth),'#98634e');
          const q=at(a,radius+.092,-.08),w=at(b,radius+.092,-.08);
          quad(q,w,[w[0],y+1.14,w[2]],[q[0],y+1.14,q[2]],base);
        }
      }
      const mx=x+(bays-1)*pitch/2;
      box(mx,y+1.14,z+depth*.45,bays*pitch+.21,.13,depth*2.1,rim);
      box(mx,y+1.27,z+depth*.47,bays*pitch+.24,.07,depth*2.15,'#d1ae8b');
    };
    front(8.65,12.28,.02,9,.72,.46);
    front(12.29,13.08,1.35,7,.72,.53);
    box(10.95,1.36,13.2,3.54,.45,1.67,'#c6916e');
    box(11.02,1.80,13.2,3.7,.15,1.73,'#a0654e');
  }

  function athensParthenon() {
    const cx=9,cz=2.9,m='#e7ddc6',iv='#f5ecd7',cream='#d6c8ab';
    const shadow='#a29379',blue='#456276',red='#975343',ridge='#e0d6c2';
    const hi=!!window.__mh3dMesh;
    // Three courses of the crepidoma. The stylobate is about 69.5 × 30.9 m.
    for(let i=0;i<3;i++)box(cx,.018+i*.052,cz,8.16-i*.135,.052,3.76-i*.135,i===2?iv:m);
    const L=3.75,W=1.52, floor=.174,shaft=1.19;
    const axis=(i,n,span)=>{const a=-span+(2*span)*i/(n-1);return a+(i===1?-.030:i===n-2?.030:0);};
    for(let i=0;i<17;i++)for(const side of [-1,1])greekColumn(cx+axis(i,17,L),cz+side*W,floor,shaft,.111,m);
    for(let i=1;i<7;i++)for(const end of [-1,1])greekColumn(cx+end*L,cz+axis(i,8,W),floor,shaft,.111,m);
    // The hexastyle porches sit behind, and are visibly separate from, the pteron.
    for(const end of [-1,1])for(let i=0;i<6;i++)greekColumn(cx+end*2.87,cz+axis(i,6,1.04),floor,.99,.087,iv);
    for(const side of [-1,1]){
      box(cx,floor,cz+side*1.08,5.05,1.26,.11,cream);
      box(cx,1.45,cz+side*1.08,5.68,.105,.135,iv);
    }
    for(const end of [-1,1]){
      const doorX=cx+end*2.48;
      for(const side of [-1,1])box(doorX,floor,cz+side*.70,.115,1.25,.76,cream);
      box(doorX,.975,cz,.13,.45,.64,cream);
      box(doorX-end*.045,floor,cz,.045,.80,.64,'#735a40');
      for(const side of [-1,1])box(doorX+end*.065,floor,cz+side*.325,.052,.82,.057,m);
      box(doorX+end*.057,.99,cz,.060,.060,.72,m);
      box(cx+end*2.87,1.16,cz,.19,.29,2.32,m);
      box(cx+end*2.87,1.44,cz,.21,.11,2.30,iv);
    }
    // Perimeter architrave, alternating metopes and three-grooved triglyphs,
    // and the projecting geison. There are 14 + 32 metopes per adjacent pair.
    function entablature(alongX,sign,half,perp,intervals){
      const xyz=(s,offset)=>alongX?[cx+s,cz+sign*(perp+offset)]:[cx+sign*(perp+offset),cz+s];
      const course=(s,y,offset,len,h,depth,col)=>{
        const [xx,zz]=xyz(s,offset);
        box(xx,y,zz,alongX?len:depth,h,alongX?depth:len,col);
      };
      course(0,1.364,0,2*half+.28,.119,.255,m);
      course(0,1.48,.004,2*half+.30,.020,.273,cream);
      course(0,1.5,0,2*half+.265,.119,.238,cream);
      for(let i=0;i<=intervals;i++){
        const s=-half+2*half*i/intervals;
        course(s,1.502,.123,.077,.117,.017,blue);
        if(hi)for(const d of [-.019,0,.019])course(s+d,1.503,.134,.006,.110,.007,'#304d60');
        if(i<intervals){
          const mid=s+half/intervals;
          course(mid,1.505,.124,.132,.103,.012,iv);
          if(hi){ // The changing relief silhouettes are schematic at field scale.
            const [xx,zz]=xyz(mid,.134);
            for(const side of [-1,1]){
              const off=side*.027;
              const h=.062+(i%3)*.006;
              cone(xx+(alongX?off:0),1.519,zz+(alongX?0:off),.012,.016,h,cream,5,1,.009*side);
              cone(xx+(alongX?off:0)+.007*side,1.519+h,zz+(alongX?0:off),.011,.008,.016,m,5);
            }
          }
        }
      }
      course(0,1.62,.009,2*half+.34,.032,.29,m);
      course(0,1.651,.015,2*half+.38,.020,.322,red);
      course(0,1.67,.020,2*half+.43,.056,.356,iv);
    }
    for(const side of [-1,1]){entablature(true,side,L,W,32);entablature(false,side,W,L,14);}
    // Pale marble roof tiles. Half-round cover tiles run down each pitch.
    const roofY=1.728,rise=.389,halfRoof=1.74,east=cx+3.95,west=cx-3.95;
    function crestBeam(x1,y1,z1,x2,y2,z2,dx,dy,col){
      const a=[x1,y1,z1],b=[x2,y2,z2],c=[x2,y2+dy,z2],d=[x1,y1+dy,z1];
      quad(a,b,c,d,col);quad([x1+dx,y1+dy,z1],[x2+dx,y2+dy,z2],c,d,col);
      quad([x2+dx,y2,z2],[x1+dx,y1,z1],[x1+dx,y1+dy,z1],[x2+dx,y2+dy,z2],col);
    }
    for(const side of [-1,1]){
      const eave=cz+side*halfRoof;
      const corners=[[west,roofY,eave],[east,roofY,eave],[east,roofY+rise,cz],[west,roofY+rise,cz]];
      if(side<0)corners.reverse();
      quad(...corners,'#ded2ba');
      for(let i=0;i<=(hi?42:21);i++){
        const x=west+(east-west)*i/(hi?42:21);
        crestBeam(x,roofY+.004,eave,x,roofY+rise+.004,cz,.018,.015,ridge);
      }
      if(hi)for(let k=1;k<9;k++){
        const f=k/9,z=eave+(cz-eave)*f,y=roofY+rise*f+.002;
        quad([west,y,z+.005],[east,y,z+.005],[east,y,z-.005],[west,y,z-.005],'#bdaf97');
      }
    }
    box(cx,roofY+rise,cz,7.96,.027,.071,iv);
    for(const end of [-1,1]){
      const x=cx+end*3.89,front=x+end*.031;
      const triangle=[[x,roofY,cz-halfRoof],[x,roofY,cz+halfRoof],[x,roofY+rise,cz]];
      if(end>0)triangle.reverse();face(...triangle,'#b0a68f');
      for(const side of [-1,1])crestBeam(x-end*.025,roofY,cz+side*halfRoof,x-end*.025,roofY+rise,cz,.084*end,.044,m);
      // Sculpt groups in the plane of the pediment. The east gable opens
      // with Helios's rising team and closes with the horses of Selene;
      // in the west the central pair lean apart. Lost poses are approximated.
      const pt=(u,v,d=0)=>[front+end*d,roofY+.009+v,cz+u];
      function joint(u,v,d,rx,ry,rz,c){
        const n=hi?8:6,rows=hi?4:3;
        const surface=(i,j)=>{
          const a=i*Math.PI*2/n,t=(j/rows-.5)*Math.PI;
          return pt(u+rz*Math.cos(t)*Math.sin(a),v+ry*Math.sin(t),d+rx*Math.cos(t)*Math.cos(a));
        };
        for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
          const q=[surface(i+1,j),surface(i,j),surface(i,j+1),surface(i+1,j+1)];
          if(end<0)q.reverse();
          quad(...q,c);
        }
      }
      function limb(a,b,r,rt,c){
        const du=b[0]-a[0],dv=b[1]-a[1],len=Math.hypot(du,dv)||1;
        const surface=(p,rad,i)=>{
          const t=i*Math.PI/3;
          return pt(p[0]+rad*dv/len*Math.sin(t),p[1]-rad*du/len*Math.sin(t),p[2]+rad*Math.cos(t));
        };
        for(let i=0;i<6;i++){
          const q=[surface(a,r,i+1),surface(a,r,i),surface(b,rt,i),surface(b,rt,i+1)];
          if(end<0)q.reverse();
          quad(...q,c);
        }
      }
      // Dimensions below use each figure's own standing height as the unit.
      function figureAt(u,h,s,pose,reach){
        let hip=[0,.40,0],sternum=[0,.69,.05],head=[0,.87,.06],knees=[[-.12,.25,.03],[.13,.23,.05]],feet=[[-.15,.01,.08],[.17,.01,.13]];
        if(pose==='sit'){hip=[-.06,.22,.01];sternum=[-.13,.48,.02];head=[-.14,.66,.05];knees=[[-.26,.19,.15],[.25,.21,.10]];feet=[[-.29,.01,.20],[.31,.01,.16]];}
        if(pose==='recline'){hip=[0,.13,0];sternum=[-.31,.22,.05];head=[-.51,.38,.05];knees=[[.32,.14,.02],[.42,.075,.07]];feet=[[.66,.02,.03],[.77,.02,.12]];}
        if(pose==='stride'){hip=[-.04,.37,.03];sternum=[-.17,.63,.07];head=[-.18,.82,.09];knees=[[-.25,.18,.06],[.18,.18,.04]];feet=[[-.44,.012,.12],[.35,.01,.03]];}
        const p=([w,v,d])=>[u+w*s*h,v*h,d*h+.016],j=(a,rx,ry,rz,c)=>joint(...p(a),rx*h,ry*h,rz*h,c);
        const bone=(a,b,r,rt,c)=>limb(p(a),p(b),r*h,rt*h,c);
        j(hip,.104,.150,.137,cream);bone(hip,sternum,.121,.151,m);j(sternum,.109,.112,.15,m);j(head,.085,.105,.078,iv);
        for(let side=0;side<2;side++){
          bone(hip,knees[side],.083,.063,cream);bone(knees[side],feet[side],.063,.042,m);
          const sign=side?1:-1,shoulder=[sternum[0]+sign*.12,sternum[1]+.034,.06];
          const elbow=[shoulder[0]+sign*.14,shoulder[1]-(side&&reach?.024:.16),.12];
          const hand=[elbow[0]+sign*(reach?.16:.055),elbow[1]+(side&&reach?.16:-.11),.17];
          bone(shoulder,elbow,.053,.038,m);bone(elbow,hand,.038,.023,iv);
        }
      }
      if(end>0){
        // Central Zeus and the newly born Athena; seated and reclining deities
        // follow the diminishing headroom on either side.
        figureAt(-.13,.395,-1,'sit',true);figureAt(.13,.330,1,'stand',true);
        for(const s of [-1,1]){
          figureAt(s*.39,.262,s,'stride',true);
          figureAt(s*.63,.292,-s,'sit',false);figureAt(s*.84,.245,s,'sit',true);
          figureAt(s*1.09,.242,s,'recline',false);
          for(let j=0;j<2;j++){
            const u=s*(1.34+j*.09),scale=1.0-j*.24;
            limb([u,.009,.005],[u+s*.032,.066*scale,.023],.029*scale,.022*scale,m);
            joint(u+s*.063,.071*scale,.032,.024*scale,.020*scale,.050*scale,iv);
            limb([u+s*.026,.073*scale,.024],[u+s*.017,.111*scale,.023],.01,.002,iv);
          }
        }
      }else{
        for(const s of [-1,1]){
          figureAt(s*.14,.34,-s,'stride',true);
          figureAt(s*.44,.27,s,'stand',true);
          figureAt(s*.66,.292,-s,'sit',false);figureAt(s*.89,.25,s,'sit',true);
          figureAt(s*1.15,.235,s,'recline',false);
          figureAt(s*1.39,.14,s,'recline',false);
        }
      }
      // Openwork silhouette of the floral akroterion above each apex.
      for(let j=-3;j<=3;j++){
        const a=j*.28,w=.013;
        const y=roofY+rise+.034,z=cz;
        const tip=[front,y+.14*Math.cos(a),z+.115*Math.sin(a)];
        face([front,y,z-w],tip,[front,y+.046,z+.031*Math.sin(a)],cream);
        face([front,y+.046,z+.031*Math.sin(a)],tip,[front,y,z+w],iv);
      }
    }
  }
  function athenaParthenos(x,z) {
    const gold='#deae4d',lightGold='#eac76b',darkGold='#a67b35',ivory='#eedcbb';
    const lip='#b3876c',iris='#685943',hair='#99733c',brass='#ae884d',marble='#dfd4bd';
    const hi=!!window.__mh3dMesh;
    const point=(p)=>[x+p[0],p[1],z+p[2]];
    // Keep gold leaf, polished ivory and architectural stone distinct in the
    // PBR path. The software renderer uses their modelled diffuse colours.
    const metal=new Set([gold,lightGold,darkGold,hair,brass,'#a08140']);
    function surface(color){material=hi?(metal.has(color)?11:color===ivory||color==='#e8d1ab'?12:0):0;}
    const Q=(a,b,c,d,color,shade=1)=>{surface(color);quad(point(a),point(b),point(c),point(d),color,shade);};
    const F=(a,b,c,color,shade=1)=>{surface(color);face(point(a),point(b),point(c),color,shade);};
    const B=(a,b,c,w,h,d,col)=>{surface(col);box(x+a,b,z+c,w,h,d,col);};
    const C=(a,b,c,r,rt,h,col,n=12,k=1)=>{surface(col);cone(x+a,b,z+c,r,rt,h,col,n,k);};
    const norm=v=>{const n=Math.hypot(...v)||1;return v.map(a=>a/n);};
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    // Build limbs around their anatomical axis, avoiding the stacked, vertical
    // cylinder profiles that would erase the bent elbows and angled features.
    function rod(a,b,r,rt,col,n=9){
      const axis=norm(b.map((v,i)=>v-a[i])),u=norm(cross(axis,Math.abs(axis[2])<.8?[0,0,1]:[0,1,0])),v=cross(u,axis);
      const rim=(p,s,i)=>p.map((value,k)=>value+s*(Math.cos(i*2*Math.PI/n)*u[k]+Math.sin(i*2*Math.PI/n)*v[k]));
      for(let i=0;i<n;i++)Q(rim(a,r,i+1),rim(a,r,i),rim(b,rt,i),rim(b,rt,i+1),col);
    }
    function orb(xx,yy,zz,rx,ry,rz,col,n=12,rows=6){
      const p=(j,i)=>{const t=-Math.PI/2+j*Math.PI/rows,a=2*Math.PI*i/n;return [xx+rx*Math.cos(t)*Math.cos(a),yy+ry*Math.sin(t),zz+rz*Math.cos(t)*Math.sin(a)];};
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++)Q(p(j,i+1),p(j,i),p(j+1,i),p(j+1,i+1),col);
    }
    function tube(coords,r,col){
      for(let i=1;i<coords.length;i++)rod(coords[i-1],coords[i],Array.isArray(r)?r[i-1]:r,Array.isArray(r)?r[i]:r,col,7);
    }
    function cloth(rings,pleats,col){
      const sides=pleats*(hi?4:2);
      const p=([level,w,d,offset,swing,amp],i)=>{
        const a=2*Math.PI*i/sides,f=1+amp*Math.cos(pleats*a+swing);
        return [offset+w*f*Math.cos(a),level,d*f*Math.sin(a)];
      };
      for(let j=1;j<rings.length;j++)for(let i=0;i<sides;i++)Q(p(rings[j-1],i+1),p(rings[j-1],i),p(rings[j],i),p(rings[j],i+1),col);
    }
    // Open-front cutaway of the east room. The rear and sides keep the
    // two-storey Pi-shaped colonnade behind the image visible from the approach.
    B(0,.017,.65,8.0,.057,8.0,'#bdad8e');
    for(let j=0;j<10;j++)for(let i=0;i<8;i++)
      B(-3.49+i,.075,-2.95+j*.77,.985,.013,.752,((3*i+j)%5===0)?'#d4c7ac':'#dfd2b8');
    const colX=2.78,back=-2.02,upper=1.86;
    B(0,.08,-2.79,7.85,3.88,.17,'#baad92');
    B(0,.095,-2.68,7.82,.25,.12,'#a29780');
    for(const side of [-1,1]){
      B(side*3.88,.08,.60,.15,1.05,6.9,'#c7b99a');
      B(side*3.88,1.11,.60,.19,.09,6.9,'#ddcfaf');
    }
    function tiers(xx,zz){
      greekColumn(x+xx,z+zz,.09,1.69,.187,marble);
      greekColumn(x+xx,z+zz,upper,1.33,.135,marble);
    }
    for(let i=0;i<6;i++)for(const side of [-1,1])tiers(side*colX,back+i*.98);
    for(let i=-1;i<=1;i++)tiers(i*colX/2,back);
    for(const y of [1.78,3.19]){
      const h=y<2?.08:.145;
      for(const side of [-1,1])B(side*colX,y,.43,.43,h,5.31,'#d7c8a9');
      B(0,y,back,5.92,h,.42,marble);
    }
    // The rectangular stepped base bears a compact suggestion of its relief.
    B(0,.09,0,2.09,.13,1.28,marble);
    B(0,.22,0,1.98,.19,1.19,'#b58e50');
    B(0,.408,0,2.055,.055,1.23,'#ede0c4');
    if(hi)for(let i=0;i<15;i++){
      const xx=-.88+i*.126;
      orb(xx,.332,.604,.019,.024,.012,ivory,6,4);
      rod([xx+.012,.309,.604],[xx-.015,.245,.604],.017,.030,darkGold,7);
    }
    // The weight is carried on Athena's right leg while the left foot advances.
    for(const [dx,dz] of [[-.20,.02],[.20,.085]]){
      orb(dx,.50,.11+dz,.128,.05,.225,darkGold);
      orb(dx,.545,.14+dz,.105,.055,.182,ivory);
      for(let k=0;k<3;k++)tube([[dx-.084,.546,.23+dz-k*.038],[dx,.583,.25+dz-k*.037],[dx+.087,.547,.23+dz-k*.038]],.013,gold);
    }
    // The long peplos falls in deep flutes from a girdle and an overfold.
    cloth([[.55,.385,.283,.005,-.48,.10],[.62,.388,.275,.009,-.48,.12],[1.03,.347,.228,.032,-.38,.13],[1.40,.312,.20,.035,-.185,.148],[1.71,.27,.172,.007,.07,.132],[1.85,.253,.173,-.006,.30,.09]],18,gold);
    cloth([[1.59,.311,.201,.017,-.2,.092],[1.72,.308,.213,.009,.012,.106],[1.87,.244,.181,-.007,.16,.07],[2.03,.298,.209,-.004,.2,.063],[2.23,.409,.223,0,-.22,.069],[2.39,.446,.197,0,-.39,.051],[2.45,.317,.160,0,-.4,.04]],15,lightGold);
    cloth([[1.813,.263,.194,-.003,.1,.023],[1.861,.259,.188,-.004,.12,.023]],12,darkGold);
    for(const side of [-1,1])tube([[0,1.826,.207],[side*.055,1.848,.21],[side*.115,1.844,.203],[side*.185,1.837,.141],[side*.25,1.833,.056]],.012,lightGold);
    // The aegis lies on the shoulders, scalloped around its lower edge.
    const edge=[];
    for(let i=0;i<=32;i++){
      const a=2*Math.PI*i/32;
      const y=2.260-.132*Math.max(0,Math.sin(a))+.018*(i%2);
      const out=[Math.cos(a)*.425,y,Math.sin(a)*.238],inner=[Math.cos(a)*.185,2.443,Math.sin(a)*.143];
      if(i)Q(out,edge[i-1].out,edge[i-1].inner,inner,'#c09548');
      edge.push({out,inner});
    }
    for(let i=1;i<=16;i++)tube([edge[i-1].out,edge[i].out],.009,darkGold);
    orb(0,2.203,.244,.078,.097,.043,ivory,14,8);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      tube([[.063*Math.cos(a),2.207+.077*Math.sin(a),.242],[.091*Math.cos(a+.15),2.208+.098*Math.sin(a+.15),.253],[.101*Math.cos(a+.35),2.2+.090*Math.sin(a+.35),.255]],[.011,.010,.004],brass);
    }
    // Right palm supports Nike. Left hand rests on the rim of the upright shield.
    const R=[[-.37,2.39,.015],[-.477,2.291,.043],[-.555,2.056,.081],[-.604,2.029,.102],[-.782,2.073,.208],[-.877,2.078,.214]];
    const L=[[.365,2.394,.015],[.454,2.275,.05],[.502,2.056,.075],[.535,1.968,.092],[.634,1.822,.208],[.724,1.752,.244]];
    for(const arm of [R,L]){
      const radii=[.096,.092,.076,.071,.055,.043];
      for(let i=1;i<arm.length;i++)rod(arm[i-1],arm[i],radii[i-1],radii[i],ivory,12);
      for(let i=1;i<4;i++)orb(...arm[i],radii[i],radii[i],radii[i],ivory,9,5);
      rod(arm[1],arm[1].map((v,j)=>v+(arm[2][j]-v)*.083),.095,.094,lightGold);
    }
    orb(-.909,2.087,.227,.092,.037,.087,ivory);
    for(let j=0;j<4;j++)rod([-.935,2.087,.196+j*.023],[-1.005+j*.009,2.094,.19+j*.027],.016,.011,ivory);
    orb(.739,1.736,.241,.079,.044,.062,ivory);
    for(let j=0;j<4;j++)rod([.708+j*.025,1.730,.259],[.714+j*.024,1.685,.269],.014,.010,ivory);
    // Neck and face modelled as changing cross-sections, including a jaw/chin.
    orb(0,2.474,.003,.100,.134,.097,ivory);
    const faceRings=[[2.488,.047,.074,.067],[2.523,.097,.098,.057],[2.575,.125,.120,.034],[2.636,.145,.126,.017],[2.706,.149,.140,.017],[2.778,.153,.144,.004],[2.849,.137,.120,-.006],[2.887,.084,.077,-.016]];
    for(let j=1;j<faceRings.length;j++)for(let i=0;i<24;i++){
      const p=(s,k)=>{const a=k*Math.PI/12;return [s[1]*Math.cos(a),s[0],s[3]+s[2]*Math.sin(a)];};
      Q(p(faceRings[j-1],i+1),p(faceRings[j-1],i),p(faceRings[j],i),p(faceRings[j],i+1),ivory);
    }
    orb(0,2.646,.152,.026,.061,.025,ivory,12,6);
    orb(0,2.607,.171,.032,.023,.027,'#e8d1ab');
    for(const side of [-1,1]){
      orb(side*.142,2.636,.006,.026,.048,.021,ivory,9,6);
      orb(side*.058,2.674,.149,.032,.012,.008,'#f4e5c7');
      orb(side*.055,2.674,.157,.008,.008,.004,iris,8,4);
      tube([[side*.025,2.675,.159],[side*.051,2.683,.158],[side*.073,2.683,.151],[side*.096,2.674,.142]],.0038,iris);
      tube([[side*.028,2.702,.15],[side*.055,2.712,.151],[side*.081,2.711,.142],[side*.10,2.704,.133]],.0058,hair);
      tube([[side*.143,2.660,-.004],[side*.156,2.55,.004],[side*.142,2.45,.052],[side*.189,2.369,.145],[side*.191,2.31,.190],[side*.154,2.27,.204]],[.042,.033,.037,.029,.021,.009],hair);
      tube([[side*.14,2.68,.023],[side*.16,2.60,.028],[side*.152,2.53,.026],[side*.158,2.457,.069],[side*.194,2.375,.162]],.014,lightGold);
    }
    tube([[-.038,2.571,.147],[-.014,2.577,.162],[0,2.574,.164],[.014,2.577,.162],[.038,2.571,.147]],.005,lip);
    orb(0,2.563,.153,.030,.006,.007,'#d7b398',12,4);
    // Helmet brow, cheek pieces, central sphinx and two flanking crests.
    C(0,2.754,-.006,.160,.181,.046,darkGold,24,.91);
    C(0,2.796,-.01,.184,.171,.105,gold,24,.91);
    C(0,2.901,-.012,.171,.121,.069,gold,24,.92);
    C(0,2.970,-.018,.123,.070,.036,lightGold,18,.93);
    for(const side of [-1,1]){
      orb(side*.142,2.776,.076,.059,.104,.040,lightGold,12,6);
      tube([[side*.142,2.733,.108],[side*.168,2.782,.100],[side*.163,2.816,.100]],[.006,.009,.004],darkGold);
    }
    for(const k of [-1,0,1]){
      const xx=k*.141,y=3.002-Math.abs(k)*.055;
      orb(xx,y+.031,-.015,.049,.041,.082,lightGold);
      rod([xx,y+.045,.024],[xx,y+.09,.06],.027,.029,gold);
      orb(xx,y+.095,.069,.029,.027,.031,lightGold);
      for(const side of [-1,1])F([xx,y+.038,-.004],[xx+side*.066,y+.128,-.093],[xx+side*.033,y+.063,-.100],gold);
      const plume=[[.103,.026],[.088,.10],[.025,.153],[-.052,.172],[-.142,.145],[-.212,.081],[-.254,-.027],[-.245,-.079],[-.196,-.015],[-.146,.040],[-.065,.088],[.010,.102],[.060,.082]];
      for(let j=1;j<plume.length-1;j++){
        for(const sign of [-1,1])F([xx+sign*.015,y+plume[0][1],plume[0][0]],[xx+sign*.015,y+plume[j][1],plume[j][0]],[xx+sign*.015,y+plume[j+1][1],plume[j+1][0]],j%3===0?darkGold:gold);
      }
      for(let j=1;j<plume.length;j++){
        const a=plume[j-1],b=plume[j];
        Q([xx-.015,y+a[1],a[0]],[xx+.015,y+a[1],a[0]],[xx+.015,y+b[1],b[0]],[xx-.015,y+b[1],b[0]],lightGold);
      }
    }
    // Convex bronze-faced shield, concentric chased borders, and coiled snake.
    const shield=[.705,1.103,.239],sx=.501,sy=.623;
    function shieldPoint(rad,a,depth){
      return [shield[0]+sx*rad*Math.cos(a),shield[1]+sy*rad*Math.sin(a),shield[2]+depth-.17*rad*Math.cos(a)];
    }
    const shieldRings=[[0,.16],[.18,.154],[.23,.137],[.27,.148],[.32,.131],[.61,.104],[.84,.055],[.9,.067],[.946,.042],[.974,.062],[1,.045],[1,-.010],[.93,-.015],[0,.092]];
    for(let j=1;j<shieldRings.length;j++)for(let i=0;i<40;i++){
      const a=i*Math.PI/20,b=(i+1)*Math.PI/20,p=shieldRings[j-1],q=shieldRings[j];
      Q(shieldPoint(p[0],a,p[1]),shieldPoint(q[0],a,q[1]),shieldPoint(q[0],b,q[1]),shieldPoint(p[0],b,p[1]),j%3===0?darkGold:gold);
    }
    orb(shield[0],shield[1],shield[2]+.163,.085,.10,.024,brass);
    if(hi)for(let i=0;i<18;i++){
      const a=i*Math.PI/9;
      const p=shieldPoint(.72,a,.083),b=shieldPoint(.63,a+.043,.10),c=shieldPoint(.78,a-.061,.075);
      rod(b,p,.018,.016,lightGold,6);orb(...p,.014,.018,.015,lightGold,7,4);rod(b,c,.014,.006,darkGold,6);
    }
    const coil=[];for(let i=0;i<=38;i++){
      const t=i/38,a=t*3.8*Math.PI,rad=.229*(1-.63*t);
      coil.push([.670+rad*Math.cos(a),.487+t*.65,.005+rad*.58*Math.sin(a)]);
    }
    tube(coil,.052,'#a08140');orb(.67+.088,.488+.65,.012,.060,.053,.080,brass);
    // Pausanias records the spear; its precise angle is reconstructed.
    rod([.484,.47,-.141],[.897,3.03,-.204],.015,.015,'#7f693e',9);
    rod([.897,3.03,-.204],[.907,3.10,-.207],.013,.038,brass,5);
    rod([.907,3.10,-.207],[.93,3.258,-.213],.038,.001,lightGold,5);
    // Winged Nike with separated wings and feather vanes, standing in the palm.
    const nx=-.906,ny=2.115,nz=.227;
    C(nx,ny,nz,.082,.074,.033,darkGold,12,.75);
    C(nx,ny+.033,nz,.064,.040,.158,lightGold,12,.67);
    C(nx,ny+.19,nz,.04,.057,.086,gold,10,.67);
    rod([nx,ny+.275,nz],[nx,ny+.310,nz],.023,.017,ivory);
    orb(nx,ny+.335,nz,.035,.043,.032,ivory,11,6);
    orb(nx,ny+.358,nz-.011,.036,.027,.032,gold,10,5);
    for(const side of [-1,1]){
      tube([[nx+side*.040,ny+.256,nz],[nx+side*.061,ny+.220,nz+.017],[nx+side*.090,ny+.237,nz+.043]],[.014,.012,.008],ivory);
      for(let j=0;j<5;j++){
        const a=[nx+side*.024,ny+.232,nz-.012],b=[nx+side*(.118+j*.012),ny+.411-j*.036,nz-.113],c=[nx+side*(.090+j*.007),ny+.360-j*.034,nz-.139];
        F(a,b,c,j%2?lightGold:gold);F(a,c,b,j%2?gold:lightGold);
      }
    }
  }
  function athensAgoraWeights(x,z) {
    const bench='#c9bd9e',lead='#79817a';
    for(const side of [-1,1])box(x+side*.29,.02,z,.13,.30,.35,bench);
    box(x,.32,z,.91,.09,.48,'#e1d6bd');
    for(let j=0;j<3;j++){
      const w=.16-j*.031;
      box(x-.25+j*.23,.413,z+.06,w,.04-j*.006,w,lead);
      cone(x-.25+j*.23,.453-j*.006,z+.06,w*.27,w*.10,.012,lead,7);
    }
    cone(x+.26,.414,z-.11,.074,.092,.098,'#ad8861',14);
    cone(x+.26,.512,z-.11,.086,.083,.003,'#705c48',14);
  }

  // At the dismantled Great Aten Temple the gypsum beds preserve the
  // footprints of removed walls and offering tables (Amarna Project).
  function nileLintel(x,y,z,width,depth,height,pale,dark){
    box(x,y,z,width,height*.54,depth,dark);
    box(x,y+height*.54,z,width+.06,height*.13,depth+.05,pale);
    for(let j=0;j<3;j++)box(x,y+height*(.67+j*.11),z,width+.04+j*.075,height*.112,depth+.04+j*.065,pale);
  }
  function nileDoor(x,z,width,h,pale,edge,y=0){
    const jamb=width*.18,depth=width*.27;
    for(const side of [-1,1]){
      const lx=x+side*(width-jamb)/2;
      box(lx,y,z,jamb,h*.84,depth,pale);
      box(lx-side*jamb*.40,y,z+depth*.52,jamb*.14,h*.84,depth*.08,edge);
    }
    nileLintel(x,y+h*.84,z,width,depth,h*.16,pale,edge);
  }
  function nilePaving(x,z,w,d,tone){
    box(x,.035,z,w,.024,d,tone);
    for(let i=1;i<5;i++)box(x,.06,z+d*(i/5-.5),w,.002,.013,'#a79572');
  }
  function nileBasin(x,z,width){
    const r=width/2, profile=[[.00,.70],[.07,.80],[.23,.91],[.29,1],[.34,1],[.34,.78],[.19,.68],[.12,.34]];
    const p=(level,i)=>[x+r*level[1]*Math.cos(i*Math.PI/10),level[0]*width,z+r*level[1]*Math.sin(i*Math.PI/10)];
    for(let i=0;i<20;i++)for(let j=1;j<profile.length;j++){
      const a=profile[j-1],b=profile[j];
      quad(p(a,i),p(b,i),p(b,i+1),p(a,i+1),j<=4?'#b4946a':j===5?'#dbc496':'#8e8064');
    }
    cone(x,width*.125,z,.26*width,.26*width,.008,'#738981',20);
  }
  function drawKhargaTemple(x,z){
    // Three successive gates on the approach to the compact sandstone temple.
    const stone='#d1ae7d',shadow='#ac8e67';
    box(x,.006,z-.63,2.68,.10,3.13,'#b3996e');
    box(x,.105,z-1.10,1.90,.86,1.75,stone);
    nileLintel(x,.96,z-1.1,1.91,1.78,.15,stone,shadow);
    box(x,.11,z-.24,1.72,.76,.18,shadow);
    for(const dx of [-.72,-.24,.24,.72]){
      cone(x+dx,.106,z+.05,.095,.079,.65,stone,12);
      cone(x+dx,.756,z+.05,.085,.15,.15,'#c6aa79',12);
    }
    nileLintel(x,.90,z+.04,1.95,.40,.15,stone,shadow);
    for(let j=0;j<3;j++)nileDoor(x,z+.44+j*.56,1.12-j*.09,.66-j*.08,stone,shadow);
    for(const side of [-1,1])box(x+side*.73,.01,z+1.04,.07,.12,1.6,shadow);
  }
  function drawKellisTemple(x,z){
    // Enclosures of mud brick and the sandstone core, viewed at town-map scale.
    box(x,.015,z,2.34,.09,1.58,'#b8996e');
    for(const dz of [-.72,.72])box(x,.095,z+dz,2.32,.36,.105,'#af8963');
    box(x-1.09,.095,z,.12,.46,1.5,'#ac855e');
    box(x-.51,.10,z,.73,.57,.82,'#d5b78b');
    nileLintel(x-.51,.67,z,.78,.88,.10,'#d6bb91','#b69a75');
    for(const dz of [-.28,.28])for(const dx of [-.03,.43,.82]){
      cone(x+dx,.095,z+dz,.056,.05,.38,'#d9c4a1',12);
      cone(x+dx,.475,z+dz,.051,.085,.09,'#c7b087',12);
    }
    for(const dz of [-.28,.28])box(x+.40,.56,z+dz,1.03,.09,.16,'#d8c6a5');
    for(const dz of [-.44,.44])box(x+1.07,.10,z+dz,.10,.56,.57,'#d2b17f');
    nileBasin(x-.84,z+.48,.27);
  }
  function nileTempleInterior(zone){
    const id=zone.id,grid=zone.grid;
    if(!window.__mh3dMesh&&['khnum_temple','komombo_halls','antinoe_court','gebelein_shrine'].includes(id)){
      const h=zone.columnH||3.4;
      for(let z=0;z<grid.length;z++)for(let x=0;x<grid[z].length;x++)if(grid[z][x]==='O'){
        cone(x,.015,z,.42,.40,.15,'#c6b18e',14);
        cone(x,.165,z,.32,.27,h-.66,'#c8b18d',16);
        cone(x,h-.495,z,.27,.45,.35,id==='antinoe_court'?'#c6ae88':'#adac87',16);
        box(x,h-.145,z,.64,.145,.64,'#d8c19f');
      }
    }
    if(id==='esna_hypostyle'){
      // The six astronomical architraves ran between rows of columns. Leave the
      // central ceiling open to the player and expose a strip at either side.
      for(let z=0;z<grid.length;z++)for(let x=0;x<grid[z].length;x++)if(grid[z][x]==='O'){
        const h=zone.columnH||3.7, shaft=h*.70, variant=(x+Math.floor(z/2))%6;
        if(!window.__mh3dMesh){
          cone(x,.015,z,.40,.42,.16,'#c2a580',16);
          cone(x,.175,z,.33,.30,shaft-.165,'#c6a783',16);
        }
        esnaFloralCapital(quad,x,shaft,z,.335,h-shaft-.12,variant);
        box(x,h-.12,z,.66,.12,.66,'#c5a679');
        for(let k=0;k<3;k++)cone(x,shaft-.13+k*.04,z,.326,.326,.025,['#a9684b','#758e7c','#d7ad71'][k],16);
      }
      for(const x of [2,13]){
        box(x,3.70,5,.88,.22,7.20,'#b99877');
        for(const side of [-1,1])box(x+side*.39,3.65,5,.09,.06,7.20,'#557878');
        for(let j=0;j<10;j++)box(x,3.665,1.90+j*.69,.52,.033,.13,j%2?'#c5a460':'#56817f');
      }
    }else if(id==='komombo_halls'){
      for(const x of [5,10]){
        nilePaving(x,5.52,1.12,6.50,'#dacaac');
        for(const z of [4,1.25])nileDoor(x,z,2.34,z===4?2.78:2.15,'#d1b68b','#ac946e');
        for(const side of [-1,1])box(x+side*1.24,.02,1.48,.18,1.87,1.64,'#bda37c');
        box(x,.025,1.06,1.46,.16,.90,'#756c58');
      }
    }else if(id==='khnum_temple'||id==='temple_elephantine'){
      const axial=id==='khnum_temple';
      if(axial){
        // The approach crosses the room from the eastern river terrace.
        for(const z of [4.03,5.97]){box(1.89,.015,z,1.54,1.91,.33,'#ba8d7c');box(1.83,1.93,z,1.73,.23,.46,'#c29b89');}
        box(1.88,2.14,5,1.68,.21,2.28,'#a57c72');
        nilePaving(8.0,5,6.35,.91,'#d1c3a4');
      }else{
        for(const x of [7,9])box(x,.03,2.05,.35,1.86,.52,'#ae8275');
        nileLintel(8,1.89,2.05,2.40,.55,.31,'#b88875','#946e64');
      }
    }else if(id==='temple_kellis'){
      // Two monolithic basins occupied the west court. The outer temenos was
      // built of brick, contrasting with the sanctuary and its stone gateway.
      nileBasin(2.55,6.92,.87);
      for(const x of [1.08,14.08])for(let j=0;j<4;j++)box(x,.015,1.84+j*1.93,.38,1.02,1.88,j%2?'#b39675':'#ae8e68');
      nileDoor(8.0,3.0,2.30,2.10,'#cbb28a','#b39369');
      for(const x of [5,11])nileLintel(x,1.54,6,.74,2.77,.22,'#d9c5a7','#b09876');
      for(const x of [1.4,13.6]){box(x,.02,1.55,1.42,.83,1.07,'#b89a77');nileDoor(x,2.13,1.13,.93,'#d1b792','#ad8d6c');}
    }else if(id==='temple_philae_isis'){
      for(const [x,ys] of [[2,[2,3,4,5,6,7,8,9]],[13,[4,5,6,7,8]]]){
        for(let j=0;j<ys.length;j++){
          const z=ys[j];
          cone(x,.02,z,.27,.22,1.90,'#ccb391',16);
          cone(x,1.92,z,.225,.40,.35,j%2?'#baab87':'#a8a486',16);
          box(x,2.27,z,.62,.12,.62,'#d5c09e');
          if(j)box(x+(x===2?-.45:.45),.02,(ys[j-1]+z)/2,.16,.86,z-ys[j-1],'#bfa783');
        }
        const mid=(ys[0]+ys.at(-1))/2;
        nileLintel(x,2.39,mid,1.13,ys.at(-1)-ys[0]+.68,.25,'#d5bf9a','#aa9475');
      }
    }else if(id==='philae_isis_cella'){
      for(const z of [4.36,2.04])nileDoor(7.48,z,z>3?3.20:2.46,z>3?2.95:2.58,'#d6bc96','#ab9879');
      for(const x of [6.09,8.88])box(x,.015,1.12,.18,1.78,1.40,'#c7ae8d');
      box(7.50,.075,1.34,1.60,.23,.93,'#726b5f');
    }else if(id==='gebelein_shrine'){
      for(const side of [-1,1])for(let layer=0;layer<3;layer++)for(let j=0;j<8;j++){
        const x=7.50+side*(6.55+layer*.075),z=1.52+j*.92+layer%2*.20;
        box(x,layer*.18,z,.51,.176,.89,j%3?'#b28e69':'#c29e77');
      }
      for(const [x,z,h] of [[1.55,3.1,.73],[13.96,4.3,.91],[13.55,2.55,.54]]){
        box(x,.02,z,.72,h,.16,'#c8b797');
        cone(x,h+.02,z,.36,.01,.225,'#c8b797',12,.28);
        for(let j=1;j<4;j++)box(x,h*j/5,z+.087,.50,.012,.015,'#a9775b');
      }
    }else if(id==='antinoe_court'){
      for(const x of [2,13])nileLintel(x,3.40,4.50,.91,7.66,.32,'#d3bd9d','#ae9878');
      for(const z of [1,2])nileLintel(7.50,3.40,z,11.67,.78,.30,'#d6c19d','#ab9477');
    }
  }
  function nileCityPrecinct(zone){
    if(zone.id==='elephantine'){
      // Ptolemaic Satet temple on a raised precinct; granite outcrops belong
      // to the island here. The older Amasis portico lay below this phase.
      for(const [x,z,r] of [[8.00,2.20,.54],[10.97,2.12,.41],[8.18,3.90,.35]]){
        cone(x,.02,z,r,r*.67,.36,'#aa897a',9,.85);
        cone(x,.38,z,r*.69,r*.19,.16,'#b59a88',9,.85);
      }
      box(9.66,.04,2.30,2.79,.39,1.05,'#bb9a79');
      for(const side of [-1,1])box(9.65+side*1.13,.43,2.29,.24,1.22,.85,'#c5ab88');
      box(9.65,.43,1.97,2.43,1.27,.20,'#c1a884');
      nileLintel(9.65,1.65,2.27,2.59,.97,.24,'#d2ba95','#a98d6d');
      for(const x of [8.74,9.34,9.96,10.56]){cone(x,.22,2.94,.104,.088,.74,'#d6bb95',12);cone(x,.96,2.94,.09,.16,.19,'#c4ab88',12);}
      nileLintel(9.65,1.15,2.91,2.28,.49,.20,'#ccb28b','#b69b78');
      for(const side of [-1,1]){
        box(9.15+side*1.22,.04,6.72,.43,1.92,.68,'#aa8477');
        box(9.15+side*1.22,.04,6.42,.47,.19,.82,'#c6a392');
      }
      nileLintel(9.15,1.96,6.72,2.92,.67,.29,'#b89682','#9a756c');
    }else if(zone.id==='panopolis'){
      // Akhmim's Ramesside gate and the standing limestone queen with her pair of tall feathers.
      const x=8.30,z=3.30,limestone='#e7cda4',shadow='#b99874';
      box(9.12,.02,2.24,2.55,.19,.90,'#bba482');
      nileDoor(9.08,2.25,2.62,1.93,'#c6aa88','#aa8e70',.19);
      box(x,.015,z,.61,.14,.55,shadow);
      for(const side of [-1,1]){cone(x+side*.075,.15,z+.025,.077,.072,.54,limestone,12);box(x+side*.075,.15,z+.08,.12,.07,.23,limestone);}
      cone(x,.32,z,.21,.168,.72,limestone,16,.66);
      cone(x,1.04,z,.168,.224,.24,limestone,16,.65);cone(x,1.28,z,.21,.095,.12,limestone,12,.65);
      for(const side of [-1,1])cone(x+side*.218,.66,z,.045,.071,.60,limestone,10);
      cone(x,1.40,z,.108,.139,.13,limestone,14,.89);cone(x,1.53,z,.14,.12,.20,limestone,14,.87);
      for(const side of [-1,1])cone(x+side*.117,1.24,z-.025,.065,.079,.43,shadow,10);
      cone(x,1.74,z,.145,.110,.15,shadow,12);
      for(const side of [-1,1]){
        const fx=x+side*.054;
        cone(fx,1.89,z,.041,.055,.34,limestone,10,.40);
        cone(fx,2.23,z,.055,.015,.15,limestone,10,.40);
      }
      box(x,.20,z-.15,.18,1.57,.13,shadow);
      for(const side of [-1,1]){
        box(x+side*.043,1.620,z+.108,.037,.011,.015,'#705945');
        for(let i=0;i<4;i++)box(x+side*.126,1.25+i*.06,z+.042,.100,.014,.017,'#ab8d70');
        for(let i=0;i<5;i++)box(x+side*.055,1.94+i*.057,z+.019,.073,.009,.012,'#b99b73');
      }
      cone(x+.002,1.550,z+.119,.030,.015,.056,limestone,8);
      box(x,1.502,z+.119,.068,.016,.012,'#a55c43');
      cone(x,1.012,z,.170,.170,.032,'#ad6851',16,.69);
    }
  }

  function amarnaTempleFootings() {
    const sand='#ba9e79', gypsum='#e1d4ad', dust='#d1b78b', impression='#aa987a';
    let seed=4307;
    const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
    function plaster(x,z,w,d) {
      const ring=[];
      for(let i=0;i<12;i++){
        const side=Math.floor(i/3), f=(i%3)/3, chip=rand()*.055;
        const u=side===0?f:side===1?1-chip:side===2?1-f:chip;
        const v=side===0?chip:side===1?f:side===2?1-chip:1-f;
        ring.push([x+(u-.5)*w,.040+rand()*.009,z+(v-.5)*d]);
      }
      for(let i=0;i<ring.length;i++)face([x,.058,z],ring[(i+1)%ring.length],ring[i],gypsum,.93+rand()*.05);
    }
    function mudCourse(x,z,n,alongX){
      for(let j=0;j<n;j++){
        if(rand()<.19)continue;
        const h=.08+rand()*.085;
        taperedBlock(x+(alongX?j*.22:0),.024,z+(alongX?0:j*.22),alongX?.225:.18,h,alongX?.18:.225,.84,sand);
      }
    }
    // Western Long Temple, central interval, and smaller eastern sanctuary.
    plaster(7.22,3.03,2.82,1.44);
    plaster(9.92,3.04,1.10,1.12);
    for(const side of [-1,1]){
      box(7.26,.056,3.04+side*.627,2.66,.009,.050,impression);
      box(9.94,.056,3.04+side*.45,.89,.009,.044,impression);
      for(const x of [6.20,6.89,7.77,8.40]){
        box(x,.057,3.04+side*.42,.064,.012,.40,impression);
      }
    }
    // Group the negative rectangular marks around an uncovered central aisle.
    for(let ix=0;ix<11;ix++)for(const iz of [-2,-1,1,2]){
      if(rand()<.19)continue;
      const x=6.27+ix*.195,z=3.04+iz*.207;
      box(x,.058,z,.112,.010,.106,impression);
      if(rand()>.25)box(x+.003,.068,z,.077,.007,.074,dust);
    }
    for(const z of [1.96,4.12])mudCourse(6.19,z,18,true);
    mudCourse(10.42,2.18,8,false);
    // Scatter exposed stone chips at the edges of sand drifts.
    for(let i=0;i<54;i++){
      const x=5.84+rand()*4.63,z=(i%2?2.24:3.87)+(rand()-.5)*.3;
      cone(x,.026,z,.018+rand()*.039,.009,.021+rand()*.035,i%3?dust:gypsum,5,1.35);
    }
  }

  function amarnaCliffStela() {
    const stone='#d7c7a5', shadow='#b59e7b', faceX=13.49, cz=3;
    const width=1.08, bottom=.32, top=1.93, spring=1.56;
    const outline=[[-width/2,bottom],[width/2,bottom]];
    for(let j=0;j<=20;j++){
      const a=j*Math.PI/20;
      outline.push([width*.5*Math.cos(a),spring+(top-spring)*Math.sin(a)]);
    }
    // The rounded field is hewn into an outcrop. Carry its edges back to
    // the rock face so that the inscription never reads as a freestanding slab.
    for(let j=0;j<outline.length;j++){
      const [z,y]=outline[j], [nz,ny]=outline[(j+1)%outline.length];
      const a=[faceX,y,cz+z],b=[faceX,ny,cz+nz];
      face([faceX,1.15,cz],a,b,stone);
      quad(b,a,[13.99,y,cz+z*1.18],[13.99,ny,cz+nz*1.18],shadow);
    }
    // Worn family groups framing Stela U are continuous with the cliff.
    for(const side of [-1,1]){
      const base=cz+side*.79;
      box(13.59,.022,base,.66,.125,.51,shadow);
      for(let i=0;i<2;i++){
        const z=base+side*(i-.5)*.214, s=i?.84:1;
        box(13.66,.13,z,.50,.57*s,.170*s,stone);
        for(const d of [-.049,.049])cone(13.46,.15,z+d*s,.046*s,.040*s,.236*s,stone,7);
        cone(13.48,.355*s+.05,z,.113*s,.071*s,.209*s,stone,8,.77);
        cone(13.48,.565*s+.05,z,.074*s,.125*s,.201*s,stone,8,1.02);
        cone(13.46,.751*s+.05,z,.052*s,.049*s,.075*s,stone,7);
        cone(13.44,.801*s+.05,z,.066*s,.071*s,.094*s,stone,8,.86);
        cone(13.46,.893*s+.05,z,.071*s,.040*s,.043*s,stone,8,.87);
      }
    }
    // Broken limestone at the foot, beneath the inscription.
    taperedBlock(13.53,.02,cz,.46,.26,.99,.82,shadow);
  }

  // The Pantheon's Egyptian granite shafts are smooth. The arch's shafts
  // have flutes. Both use marble bases, carved capitals and an abacus.
  function romanOrder(x,y,z,h,r,shaft,fluted=false){
    const stone='#e7ddc8', tau=2*Math.PI;
    box(x,y,z,r*2.65,h*.035,r*2.65,stone);
    cone(x,y+h*.035,z,r*1.30,r*.99,h*.055,stone,12);
    if(fluted){
      for(let i=0;i<32;i++){
        const at=(k,rr,yy)=>[x+Math.cos(k*tau/32)*rr,yy,z+Math.sin(k*tau/32)*rr];
        const a=r*(i%2?.89:1),b=r*(i%2?1:.89);
        quad(at(i+1,b,y+h*.09),at(i,a,y+h*.09),at(i,a*.87,y+h*.80),at(i+1,b*.87,y+h*.80),shaft);
      }
    }else cone(x,y+h*.09,z,r,r*.86,h*.71,shaft,16);
    cone(x,y+h*.80,z,r*.89,r*.96,h*.04,stone,12);
    cone(x,y+h*.84,z,r*.94,r*1.34,h*.115,stone,12);
    for(let i=0;i<8;i++){
      const a=i*tau/8,at=(rr,ang,level)=>[x+rr*Math.cos(ang),y+h*level,z+rr*Math.sin(ang)];
      face(at(r*.98,a-.29,.855),at(r*1.33,a,.943),at(r*.98,a+.29,.855),stone,.87);
    }
    box(x,y+h*.955,z,r*2.74,h*.045,r*2.74,stone);
  }

  function romePantheon(){
    const x=5.75,z=5.03,rin=1.24,rs=1.53,ground=.085,spring=ground+rin;
    const stone='#dcd3bd', light='#ede4cf', shadow='#a9957e', bronze='#a28b64';
    const tau=Math.PI*2, at=(r,a,y)=>[x+r*Math.cos(a),y,z+r*Math.sin(a)];
    const sphere=(a,phi,r)=>at(r*Math.cos(phi),a,spring+r*Math.sin(phi));
    const cut=i=>i>=4&&i<10; // Radial teaching section in the south, behind the north portico.
    function band(i,ra,ya,rb,yb,col){
      const a=tau*i/28,b=tau*(i+1)/28;
      quad(at(ra,b,ya),at(ra,a,ya),at(rb,a,yb),at(rb,b,yb),col);
    }
    // Rotunda, floor of polychrome opus sectile, and supports of the drum.
    cone(x,.018,z,rs,rs,ground-.018,'#bda78e',56);
    for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
      if(Math.hypot(j,k) > 3.52)continue;
      const px=x+j*.347,pz=z+k*.347;
      box(px,ground+.001,pz,.338,.004,.338,((j+k)&1)?'#d1c0a6':'#e3d3bb');
      const color=['#985e55','#6f8276','#d7be8e'][Math.abs(j+8*k)%3];
      if((j+k)&1)box(px,ground+.005,pz,.216,.004,.216,color);
      else cone(px,ground+.005,pz,.123,.123,.004,color,16);
    }
    const roofProfile=[[rs,1.89],[1.499,1.89],[1.499,1.933],[1.45,1.933],
      [1.45,1.985],[1.397,1.985],[1.397,2.036],[1.337,2.036],
      [1.337,2.09],[1.276,2.09],[1.276,2.139],[1.205,2.139],
      [1.205,2.19],[1.131,2.19],[1.131,2.24],[1.055,2.24],
      [.93,2.340],[.76,2.433],[.55,2.518],[.258,2.584]];
    for(let i=0;i<28;i++){
      const a=i*tau/28,b=(i+1)*tau/28;
      const door=i===20||i===21;
      if(cut(i))continue;
      if(!door){
        band(i,rs,ground,rs,1.89,'#ba9380');
        for(let j=0;j<22;j++){
          const y=.14+j*.078;
          band(i,rs+.002,y,rs+.002,y+.004,'#c3a28d');
        }
        quad(at(rin,a,ground),at(rin,b,ground),at(rin,b,spring),at(rin,a,spring),i%4===0?'#ab7867':'#c7b79b');
        for(const y of [.61,1.23,1.83])band(i,rs+.018,y,rs+.018,y+.027,stone);
        for(const y of [.76,1.248])band(i,rin-.013,y+.033,rin-.013,y,light);
      }else{
        band(i,rs,1.13,rs,1.89,'#ba9380');
        for(const y of [1.23,1.83])band(i,rs+.018,y,rs+.018,y+.027,stone);
      }
      for(let j=0;j<roofProfile.length-1;j++){
        const [ra,ya]=roofProfile[j],[rb,yb]=roofProfile[j+1];
        band(i,ra,ya,rb,yb,j<15?'#b19b79':i%7===0?'#99825e':bronze);
      }
      // A real hollow soffit. Each coffer has a lip, beveled sides and a
      // flat recessed back. Five rings of 28 taper toward the clear oculus.
      for(let j=0;j<5;j++){
        const lo=.012+j*.214,hi=lo+.214;
        const ring=(f,r)=>[sphere(a+f*(b-a),lo+f*(hi-lo),r),
          sphere(b-f*(b-a),lo+f*(hi-lo),r),sphere(b-f*(b-a),hi-f*(hi-lo),r),
          sphere(a+f*(b-a),hi-f*(hi-lo),r)];
        const shell=ring(0,rin),lip=ring(.105,rin),back=ring(.185,rin+.032);
        for(let k=0;k<4;k++){
          const n=(k+1)%4;
          quad(shell[k],shell[n],lip[n],lip[k],light);
          quad(lip[k],lip[n],back[n],back[k],k%2?shadow:stone);
        }
        quad(back[0],back[1],back[2],back[3],'#c1b6a3');
      }
      quad(sphere(a,1.082,rin),sphere(b,1.082,rin),sphere(b,1.361,rin),sphere(a,1.361,rin),stone);
      band(i,.258,2.584,.258,spring+rin*Math.sin(1.361),shadow);
    }
    for(const i of [4,10]){ // Reveal the thickness of the open display section.
      const angle=i*tau/28,p=(r,y)=>at(r,angle,y),hue='#c3ad91';
      quad(p(rin,ground),p(rs,ground),p(rs,1.89),p(rin,spring),hue);
      const profile=[[rs,1.89],[1.337,2.09],[1.055,2.24],[.76,2.433],[.258,2.584]];
      const lat=[0,.35,.62,.93,1.361];
      for(let j=0;j<4;j++)quad(sphere(angle,lat[j],rin),p(...profile[j]),p(...profile[j+1]),sphere(angle,lat[j+1],rin),hue);
    }
    // Coloured marble screens on the inner wall, arranged around the
    // circular hall. The charcoal recesses sit behind their paired shafts.
    for(let bay=0;bay<8;bay++){
      const a=bay*Math.PI/4;
      if((a>tau*4/28&&a<tau*10/28)||bay===6)continue;
      const l=a-.172,r=a+.172,ra=rin-.017;
      quad(at(ra,l,.11),at(ra,r,.11),at(ra,r,.785),at(ra,l,.785),'#786956');
      for(const t of [l+.013,r-.013]){
        const [xx,,zz]=at(rin-.067,t,.12);
        romanOrder(xx,.10,zz,.691,.033,bay%2?'#aa8a5d':'#a9988c');
      }
      const top=[at(ra-.012,l-.034,.79),at(ra-.012,r+.034,.79),
        at(ra-.012,r+.034,.846),at(ra-.012,l-.034,.846)];
      quad(...top,light);
    }
    // North-facing pronaos. Eight grey shafts face the square, with two
    // ranks of four pink shafts underneath the roof. Five broad entry steps.
    const front=2.51,rear=3.83,w=2.08;
    for(let j=0;j<5;j++)box(x,.018+j*.018,front-.176+j*.039,w+.15-j*.024,.019,.090,stone);
    box(x,.018,(front+rear)/2,w+.08,.09,rear-front+.13,stone);
    for(let j=0;j<8;j++)romanOrder(x+(j-3.5)*.255,.108,front+.05,.94,.052,'#9d9e95');
    for(const dz of [.46,.86])for(const j of [-3.5,-1.5,1.5,3.5])
      romanOrder(x+j*.255,.108,front+dz,.94,.052,'#b28e83');
    // Tall rectangular transitional block between pediment and rotunda.
    box(x,1.047,3.74,2.045,.508,.83,'#c6ad96');
    box(x,1.555,3.74,2.075,.043,.86,stone);
    for(const side of [-1,1])box(x+side*.69,.108,3.75,.65,.94,.78,stone);
    for(const dx of [-.73,.73])box(x+dx,.108,rear-.02,.58,.95,.46,stone);
    for(const side of [-1,1]){
      box(x+side*.323,.109,rear-.278,.085,.69,.09,light);
      box(x+side*.156,.110,rear-.241,.31,.68,.044,'#7d7055');
    }
    box(x,.802,rear-.273,.73,.06,.09,light);
    for(const [y,thick,width] of [[1.048,.044,w],[1.092,.105,w+.045],[1.197,.037,w+.11]])
      box(x,y,(front+rear)/2,width,thick,rear-front+.12,stone);
    const north=front-.081,south=rear+.06,eave=1.234,ridge=1.56,l=x-w*.534,r=x+w*.534;
    face([r,eave,north],[l,eave,north],[x,ridge,north],light);
    face([l,eave,south],[r,eave,south],[x,ridge,south],light);
    quad([l,eave,north],[l,eave,south],[x,ridge,south],[x,ridge,north],'#97815f');
    quad([x,ridge,north],[x,ridge,south],[r,eave,south],[r,eave,north],'#ac9167');
    for(const end of [l,r])quad([end,eave-.016,north-.015],[x,ridge-.016,north-.015],
      [x,ridge+.016,north-.015],[end,eave+.016,north-.015],stone);
  }

  function romeSeveranArch(){
    const x=11,z=7,stone='#ddd4c1',light='#eee3ca',grey='#bbae97',bronze='#8c7350';
    const depth=.66,front=z+depth/2,back=z-depth/2,top=1.60;
    // Three true vaults opening all the way through the marble-clad masonry.
    for(const [cx,r,spring,w] of [[x,.430,.78,1.21],[x-.93,.243,.526,.75],[x+.93,.243,.526,.75]]){
      const left=cx-w/2,right=cx+w/2;
      for(const [a,b] of [[left,cx-r],[cx+r,right]])box((a+b)/2,.028,z,b-a,top-.028,depth,stone);
      const p=(t,rr,zz)=>[cx+rr*Math.cos(t),spring+rr*Math.sin(t),zz];
      for(let j=0;j<16;j++){
        const a=j*Math.PI/16,b=(j+1)*Math.PI/16;
        for(const [zz,s] of [[front,1],[back,-1]]){
          const aa=p(a,r,zz),bb=p(b,r,zz);
          const v=[aa,bb,[bb[0],top,zz],[aa[0],top,zz]];
          if(s>0)v.reverse();
          quad(...v,stone);
          const y=zz+s*.012, vous=[p(a,r,y),p(b,r,y),p(b,r+.061,y),p(a,r+.061,y)];
          if(s>0)vous.reverse();
          quad(...vous,j%2?light:'#d3c8b2');
        }
        quad(p(a,r,back),p(b,r,back),p(b,r,front),p(a,r,front),grey);
      }
      for(const side of [-1,1])box(cx+side*(r+.035),spring-.025,z,.11,.047,depth+.052,light);
    }
    for(const dir of [-1,1]){
      const zz=z+dir*.399;
      for(const dx of [-1.212,-.603,.603,1.212]){
        box(x+dx,.027,zz,.241,.066,.238,grey);
        box(x+dx,.093,zz,.209,.263,.211,stone);
        box(x+dx,.356,zz,.248,.047,.245,light);
        romanOrder(x+dx,.403,zz,1.012,.066,stone,true);
        box(x+dx,1.415,zz,.23,.119,.224,light);
        box(x+dx,1.534,zz,.26,.085,.255,stone);
      }
      for(const dx of [-.923,.923]){
        const zz1=z+dir*.338;
        box(x+dx,.916,zz1,.567,.054,.041,light);
        box(x+dx,.974,zz1,.549,.437,.027,'#c2b7a4');
        box(x+dx,1.411,zz1,.572,.031,.046,light);
      }
    }
    for(const [y,h,w,d,colour] of [[1.586,.051,2.71,1.02,grey],[1.637,.067,2.77,1.04,light],
      [1.704,.402,2.60,.762,stone],[2.106,.047,2.70,.83,light],[2.153,.05,2.75,.86,stone]])
      box(x,y,z,w,h,d,colour);
    // The lost bronze chariot group is attested by Severan coin reverses.
    // The tiny figures indicate its form, without claiming a portrait.
    const plinth=2.203;
    box(x,plinth,z,.92,.036,.405,grey);
    function horse(px,pz,s){
      const floor=plinth+.036;
      for(const dx of [-.033,.033])for(const dz of [-.058,.063])
        cone(px+dx*s,floor,pz+dz*s,.013*s,.017*s,.10*s,bronze,6);
      cone(px,floor+.082*s,pz,.054*s,.061*s,.044*s,bronze,8,1.82);
      cone(px,floor+.126*s,pz,.061*s,.042*s,.046*s,bronze,8,1.65);
      cone(px,floor+.143*s,pz+.058*s,.038*s,.026*s,.075*s,bronze,7,.83);
      cone(px,floor+.195*s,pz+.079*s,.030*s,.023*s,.041*s,bronze,7,1.55);
      for(const offset of [-.012,.012])cone(px+offset*s,floor+.231*s,pz+.069*s,.008*s,.002*s,.024*s,bronze,5);
    }
    for(let k=0;k<6;k++)horse(x+(k-2.5)*.117,z+.080,.94);
    box(x,plinth+.126,z-.095,.272,.123,.152,bronze);
    cone(x,plinth+.236,z-.099,.041,.045,.087,bronze,8);
    cone(x,plinth+.323,z-.099,.03,.022,.048,bronze,8);
    for(const side of [-1,1]){
      horse(x+side*.88,z,1.09);
      cone(x+side*.88,plinth+.204,z,.034,.040,.091,bronze,7);
      cone(x+side*.88,plinth+.295,z,.03,.023,.044,bronze,7);
    }
  }

  function romeRiverCargo(){
    const x=3,z=8, wood='#8f7457';
    for(const sx of [-1,1])for(const sz of [-1,1])
      box(x+sx*.49,.02,z+sz*.30,.085,.14,.085,wood);
    for(let j=0;j<6;j++)box(x,.145,z+(j-2.5)*.145,1.15,.062,.136,wood);
    // Olive-oil amphorae and sacks represent goods arriving from the ports.
    for(const [dx,dz,hue] of [[-.28,-.16,'#bd8462'],[-.33,.12,'#c49370'],[-.04,-.19,'#c7a078']]){
      const xx=x+dx,zz=z+dz;
      cone(xx,.21,zz,.059,.132,.114,hue,14);
      cone(xx,.324,zz,.132,.112,.096,hue,14);
      cone(xx,.420,zz,.112,.042,.065,hue,14);
      cone(xx,.485,zz,.042,.040,.055,hue,12);
      cone(xx,.540,zz,.052,.054,.019,hue,12);
      cone(xx,.559,zz,.037,.036,.002,'#78614f',12);
      for(const dir of [-1,1]){
        const a=[xx+dir*.046,.519,zz],b=[xx+dir*.093,.507,zz],
              c=[xx+dir*.116,.449,zz],d=[xx+dir*.096,.439,zz],
              e=[xx+dir*.077,.493,zz],f=[xx+dir*.044,.500,zz];
        quad(a,b,e,f,hue);quad(b,c,d,e,hue);
      }
    }
    for(const [dx,dz,level] of [[.19,0,0],[.39,.14,0],[.19,.16,.077]]){
      cone(x+dx,.209+level,z+dz,.109,.132,.075,'#bdad8a',10,.72);
      cone(x+dx,.284+level,z+dz,.132,.056,.045,'#c7b591',10,.72);
      cone(x+dx,.329+level,z+dz,.026,.020,.029,'#8e7859',6,.71);
    }
  }

  // The Records Office had small mudbrick rooms in the Central City.
  // Show discontinuous brick footings at the archive stop, at map scale.
  // Reconstructed viewing section of the sacred animal galleries at Tuna el-Gebel.
  // The excavators describe jars filled in layers and exceptional wrapped
  // ibises deposited on the final layer (von den Driesch et al. 2005, p. 228).
  function tunaRock(x,y,z,w,h,d,seed,col){
    // Irregular sections follow the horizontal cut of the limestone beds.
    const pts=[[-.49,-.39],[-.36,-.51],[.40,-.48],[.51,-.30],[.49,.36],[.35,.50],[-.38,.48],[-.51,.28]];
    const ring=(level,scale)=>pts.map(([dx,dz],i)=>{
      const shift=Math.sin(seed*4+i*19+level)*.016;
      return [x+(dx+shift)*w*scale,y+h*level,z+(dz-shift)*d*scale];
    });
    const rings=[ring(0,1),ring(.78,1.02),ring(1,.92)];
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      for(let l=0;l<2;l++)quad(rings[l][j],rings[l][i],rings[l+1][i],rings[l+1][j],col,.95+.05*Math.sin(seed+i));
      face([x,y+h,z],rings[2][j],rings[2][i],col);
    }
  }
  function tunaEntrance(){
    const palette=['#aa8561','#c39c73','#ceb088','#d8bc90'];
    withMaterial(9,()=>{
      for(const side of [-1,1]){
        const x=8+side*1.72;
        tunaRock(x,.015,2.08,2.55,1.18,2.30,side+2,palette[1]);
        tunaRock(x,.97,1.90,2.38,.35,1.94,side+4,palette[2]);
        tunaRock(x+side*1.36,.02,2.03,1.46,.72,2.05,side+5,palette[0]);
        tunaRock(x+side*1.64,.52,1.79,1.06,.34,1.56,side+12,palette[1]);
        tunaRock(8+side*.86,.015,3.05,.40,.50,1.65,side+15,palette[2]);
        tunaRock(8+side*.86,.015,3.80,.37,.24,.77,side+16,palette[3]);
      }
      box(8,.02,2.03,1.45,1.02,.32,'#32271f');
      for(const side of [-1,1])box(8+side*.62,.02,2.47,.26,.98,.65,'#ac8c6b');
      tunaRock(8,.96,2.24,1.85,.34,1.04,10,palette[2]);
      tunaRock(8,1.24,2.00,2.06,.19,.86,11,palette[1]);
      for(let j=0;j<6;j++)box(8,.016,2.65+j*.245,1.32,.012+j*.022,.242,j%2?'#c3a17a':'#b19476');
    });
  }
  function tunaJar(x,y,z,h,seed,open=false){
    const clay=['#ab724e','#be845c','#c9986c','#b78262','#a3694f'][seed%5];
    const r=h*(.41+(seed%3)*.012);
    const profile=[[0,.32],[.13,.55],[.56,1],[.80,.97],[.94,.76],[1,.81]];
    const segments=8,offset=(seed%4)*.19;
    const pt=(height,radius,i)=>[x+r*radius*Math.cos(i*2*Math.PI/segments+offset),y+h*height,z+r*radius*Math.sin(i*2*Math.PI/segments+offset)];
    for(let i=0;i<segments;i++)for(let j=1;j<profile.length;j++){
      const [a,b]=profile[j-1],[c,d]=profile[j];
      quad(pt(a,b,i+1),pt(a,b,i),pt(c,d,i),pt(c,d,i+1),clay,j===4?.90:1);
    }
    if(open){
      for(let i=0;i<segments;i++){
        quad(pt(1,.81,i),pt(1,.68,i),pt(1,.68,i+1),pt(1,.81,i+1),'#d7a77d');
        quad(pt(1,.68,i),pt(.79,.61,i),pt(.79,.61,i+1),pt(1,.68,i+1),'#674936');
        face([x,y+.78*h,z],pt(.79,.61,i+1),pt(.79,.61,i),'#392c25');
      }
    }else{
      const cap=seed%3?'#ba926e':'#d8bd94';
      cone(x,y+h-.008,z,r*.81,r*.64,h*.044,cap,8);
    }
  }
  function tunaBundle(x,y,z,length,yaw,style){
    // The head lies back on the breast. A few surviving long bundles had
    // a carved, gilded bill. Keep its downcurve close to the wrapped body.
    const co=Math.cos(yaw),si=Math.sin(yaw),gold=style===3;
    const place=(u,v,w)=>[x+length*(co*u-si*w),y+length*v,z+length*(si*u+co*w)];
    const linen=['#dfc7a1','#efe0bc','#b89165','#f1dab1'][style];
    const edge=['#aa8660','#b29a73','#896444','#ba9570'][style];
    const outline=[[0,.014],[.13,.069],[.36,.125],[.63,.165],[.78,.155],[.92,.106],[1,.015]];
    const radius=t=>{
      for(let i=1;i<outline.length;i++)if(t<=outline[i][0]){
        const [a,r]=outline[i-1],[b,s]=outline[i];return r+(s-r)*(t-a)/(b-a);
      }return .014;
    };
    const pt=(t,a,pad=0)=>{
      const r=radius(t)+pad;
      return place(t-.5,.048+.09*t+r*(.80+.82*Math.sin(a)),r*Math.cos(a));
    };
    const n=8;
    for(let j=1;j<outline.length;j++)for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
      quad(pt(outline[j-1][0],a),pt(outline[j][0],a),pt(outline[j][0],b),pt(outline[j-1][0],b),linen);
    }
    for(const slope of (style===1||gold?[.042,-.042]:[.039])){
      for(let k=0;k<5;k++)for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
        const ta=.16+k*.162+Math.cos(a)*slope,tb=.16+k*.162+Math.cos(b)*slope;
        quad(pt(ta,a,.004),pt(ta+.023,a,.004),pt(tb+.023,b,.004),pt(tb,b,.004),edge);
      }
    }
    const ring=(u,v,ry,rz)=>Array.from({length:8},(_,i)=>place(u,v+ry*Math.sin(i*Math.PI/4),rz*Math.cos(i*Math.PI/4)));
    function loft(rings,col){
      for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){
        const k=(i+1)%8;quad(rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][k],col);
      }
    }
    loft([ring(.16,.347,.026,.033),ring(.235,.377,.080,.085),ring(.32,.389,.079,.087),ring(.40,.357,.019,.030)],linen);
    // Form the tucked bill as a tapered wedge on the near side of the head.
    const bill=[[.30,.391,.067,.028],[.22,.394,.117,.034],[.14,.358,.148,.029],[.055,.295,.161,.017],[-.015,.231,.148,.003]];
    for(let j=1;j<bill.length;j++){
      const [a,b,c,r]=bill[j-1],[d,e,f,s]=bill[j],col=gold?'#deb45b':'#9f8063';
      quad(place(a,b+r,c),place(d,e+s,f),place(d,e,f+s),place(a,b,c+r),col);
      quad(place(a,b,c+r),place(d,e,f+s),place(d,e-s,f),place(a,b-r,c),col,.84);
    }
  }
  function tunaCatacomb(){
    const rock=['#8e7157','#b0906d','#a38160','#c1a17f'];
    withMaterial(9,()=>{
      box(7.5,-.19,5,65,.17,65,'#40362f');
      box(7.5,-.095,5.4,11.20,.095,7.10,'#b99d7b');
      box(7,-.097,9.06,1.65,.097,3.15,'#b69c7a');
      for(let s=0;s<3;s++){
        const x=4.1+s*3.42;
        tunaRock(x,0,1.38,3.52,1.65,1.55,s+1,rock[s%4]);
        box(x,.08,2.01,3.13,1.45,.25,'#614d3d');
        tunaRock(x,1.62,1.53,3.48,.30,1.31,4+s,rock[(s+1)%4]);
        for(let k=0;k<3;k++)tunaRock(x,.02+k*.17,2.44,3.25,.21,1.10-k*.15,10+s*3+k,rock[(k+s)%4]);
      }
      for(let i=0;i<4;i++){
        const x=2.41+i*3.42;
        tunaRock(x,.02,2.12,.47,1.54,1.42,13+i,rock[1]);
        tunaRock(x,1.32,2.06,.65,.41,1.30,17+i,rock[2]);
      }
      for(const side of [-1,1]){
        const x=7.54+side*5.40;
        for(let j=0;j<3;j++){
          const z=3.52+j*1.72;
          if(j===2){
            // A branch continues beyond the camera cut: its darker inner
            // end and receding jambs reveal the depth of the side galleries.
            box(x+side*1.9,.00,z,.20,1.12,1.68,'#463b32');
            for(const end of [-1,1])tunaRock(x+side*.88,.00,z+end*.78,2.16,1.06,.39,41+end,rock[2]);
            tunaRock(x+side*.83,.99,z,2.12,.29,1.78,46,rock[1]);
          }else tunaRock(x,-.01,z,.85,1.07,1.88,19+j+side,rock[(j+1)%4]);
          tunaRock(x,1.04,z,.91,.32,1.86,25+j+side,rock[j]);
          tunaRock(x-side*.17,.01,z,.89,.23,1.68,29+j,rock[1]);
        }
        for(let j=0;j<3;j++)tunaRock(x-side*.38,.23,2.73+j*1.70,.45,.87,.24,35+j,rock[1]);
      }
      for(let j=0;j<7;j++){
        box(7,.003,8.83+j*.22,1.57,.024+j*.028,.22,j%2?'#b19a7d':'#c3ad90');
      }
      // Discontinuous bedding and small quarry marks in the shadows of the cuts.
      for(let i=0;i<39;i++){
        const x=2.76+i*.245,z=1.95+(i%3)*.006,y=.69+((i*17)%15)*.044;
        quad([x,y,z+.19],[x+.08,y+.05,z+.19],[x+.085,y+.058,z+.19],[x+.005,y+.008,z+.19],'#7c6552');
      }
    });
    let seed=0;
    withMaterial(0,()=>{
      for(let s=0;s<3;s++)for(let tier=0;tier<2;tier++)for(let j=0;j<7-tier;j++){
        const x=2.82+s*3.42+j*.422+tier*.20;
        tunaJar(x,.54+tier*.345,2.34-tier*.055,.46+(j%2)*.025,seed++);
      }
      for(const side of [-1,1])for(let bay=0;bay<3;bay++){
        for(let j=0;j<4;j++){
          const z=2.95+bay*1.71+j*.37;
          tunaJar(7.54+side*(bay===2?5.83:5.04),bay===2?.008:.233,z,.45+(j%2)*.04,seed++);
        }
        for(let j=0;j<3;j++)tunaJar(7.54+side*(bay===2?5.88:5.09),bay===2?.35:.575,3.13+bay*1.71+j*.37,.44,seed++);
      }
      // A partially filled side chamber shows the different closing practices.
      tunaJar(12.05,.006,4.39,.64,seed++,true);
      tunaJar(12.40,.006,4.80,.53,seed++);
      tunaJar(12.22,.006,5.35,.59,seed++,true);
      cone(11.83,.01,4.80,.17,.20,.07,'#b58462',9);
    });
    withMaterial(6,()=>{
      for(let s=0;s<3;s++)for(let j=0;j<4;j++){
        const label=j+s*4;
        tunaBundle(2.96+s*3.42+j*.756,1.29,2.48,.73+.04*(j%3),.18+(j%2)*.19+(j===2?Math.PI:0),label===5||label===10?3:label%3);
      }
      // The foremost layer is shown in section, with a handful of bundles
      // large enough to inspect from the passage without disturbing the pots.
      for(let s=0;s<3;s++)for(let j=0;j<3;j++){
        tunaBundle(3.07+s*3.42+j*1.01,.535,2.85,.87+(j%2)*.055,-.23+j*.17+((j+s)%3===0?Math.PI:0),(s+j)%3);
      }
    });
  }

  function amarnaRecordRooms() {
    const clay=['#bfa17c','#bea583','#c8ac88','#b49b79'];
    const brick=(x,z,w,d,i)=>taperedBlock(x,.021,z,w,.068+(i%3)*.018,d,.87,clay[i%4]);
    for(let i=0;i<8;i++){
      if(i!==3)brick(6.26+i*.23,6.77,.219,.14,i);
      if(i>1 && i!==5)brick(6.26+i*.23,7.62,.219,.14,i+2);
    }
    for(let j=0;j<4;j++){
      brick(6.27,6.92+j*.19,.14,.183,j);
      if(j!==1)brick(7.14,6.92+j*.19,.14,.183,j+1);
      if(j<3)brick(7.89,6.92+j*.19,.14,.183,j+2);
    }
  }

  // Petrie, pl. XXXVIII. The orchestra is roughly one quarter of the
  // auditorium's diameter. Its rows and elevations are schematic at map scale.
  function oxyrhynchusTheatre() {
    const cx=3.76, cz=7.52, outer=1.86, inner=.49;
    const seat='#dcc9a6', riser='#af9676', landing='#c6aa80', facing='#b79977', granite='#a16c57';
    const point=(r,t,h)=>[cx-r*Math.cos(t), h, cz+r*Math.sin(t)];
    const spans=32, rows=10;
    for(let i=0;i<spans;i++){
      const a=(i/spans-.5)*Math.PI*1.055, b=((i+1)/spans-.5)*Math.PI*1.055;
      // Paved orchestra, then the rising seats with a transverse passage.
      face([cx,.055,cz],point(inner,a,.055),point(inner,b,.055),landing);
      for(let j=0;j<rows;j++){
        const r=inner+j*(outer-inner)/rows, R=inner+(j+1)*(outer-inner)/rows;
        const stair=(i+2)%5===0, h=.14+.083*j-(stair?.033:0);
        quad(point(r,a,h),point(R,a,h),point(R,b,h),point(r,b,h),j===5||stair?landing:seat,.96+.035*((i+j)%3)/2);
        quad(point(r,b,h-.12),point(r,a,h-.12),point(r,a,h),point(r,b,h),riser);
        if(j===rows-1){
          quad(point(R,a,.025),point(R,b,.025),point(R,b,h),point(R,a,h),facing);
        }
        if(i===0)quad(point(R,a,.025),point(R,a,h),point(r,a,h),point(r,a,.025),riser);
        if(i===spans-1)quad(point(r,b,.025),point(r,b,h),point(R,b,h),point(R,b,.025),riser);
      }
    }
    // The straight stage faces the curved auditorium. Red granite shafts
    // and limestone elements were recovered in the excavated stage area.
    box(cx+.21,.025,cz,.48,.035,1.09,landing);
    box(cx+.55,.03,cz,.49,.24,1.88,seat);
    for(const offset of [-.86,-.36,.36,.86]){
      box(cx+.77,.27,cz+offset,.09,.50,.15,facing);
    }
    box(cx+.77,.77,cz,.14,.055,1.99,seat);
    for(let k=0;k<8;k++){
      const z=cz+(k-3.5)*.233;
      box(cx+.622,.27,z,.112,.047,.112,seat);
      cone(cx+.622,.317,z,.040,.034,.37,granite,12);
      cone(cx+.622,.687,z,.039,.062,.061,seat,12);
      box(cx+.622,.748,z,.122,.031,.122,seat);
    }
    box(cx+.643,.779,cz,.159,.05,1.84,seat);
    // Paired staircases at the stage ends, shown in cutaway.
    for(const sign of [-1,1]){
      const x=cx+.58, z=cz+sign*1.09;
      cone(x,.02,z,.154,.154,.08,facing,18);
      for(let k=0;k<13;k++){
        const a=k*Math.PI/6.5, b=(k+1)*Math.PI/6.5, h=.11+k*.019;
        const rim=(t,y)=>[x+.145*Math.cos(t),y,z+.145*Math.sin(t)];
        face([x,h,z],rim(b,h),rim(a,h),seat);
        quad(rim(a,.10),rim(a,h),rim(b,h),rim(b,.10),riser);
      }
    }
  }
  function landmark(x,z,lm,zone,stone,trim){
    const type=lm.model||'archive';
    if(lm.id==='lm_narm_ostraca'||lm.id==='w_hermopolis_thoth')return .12;
    if(type==='athensWestAscent'||type==='romeAmphitheatre')return .14;
    if(type==='romePantheon'){withMaterial(0,romePantheon);return .14;}
    if(type==='romeSeveranArch'){withMaterial(0,romeSeveranArch);return .14;}
    if(type==='romeRiverCargo'){withMaterial(0,romeRiverCargo);return .58;}
    if(type==='athensParthenon'){
      const start=triangles.length;
      withMaterial(0,athensParthenon);
      const rise=zone.acropolisHeight(9,2.9);
      for(let i=start+1;i<triangles.length;i+=10)triangles[i]+=rise;
      return .33;
    }
    if(type==='athenaParthenos'){withMaterial(0,()=>athenaParthenos(x,z));return 3.23;}
    if(type==='athensAgoraWeights'){const start=triangles.length;withMaterial(0,()=>athensAgoraWeights(x,z));const h=zone.acropolisHeight(x,z);for(let i=start+1;i<triangles.length;i+=10)triangles[i]+=h;return .53;}
    if(lm.id==='lm_alex_pharos'){box(x,.015,z,.43,.115,.35,'#c7b99a');return .14;}
    if(lm.id==='siwa_oasis_aghurmi'){
      if(!window.__mh3dMesh){
        // At overview scale the outcrop occupies the rocky ground north of the marker.
        const cx=x+.39,cz=z-1.52;
        if(window.Mihr3D?.appendSiwaOverview)window.Mihr3D.appendSiwaOverview(triangles,cx,cz);
        else {
          // The canvas field can run even when the optional 3D engine script fails to load.
          const beds=['#bea27c','#aa8f6e','#cdb28b','#aa8e6d','#cab08a'];
          for(let j=0;j<beds.length;j++){
            const w=3.12-j*.14,d=2.16-j*.10;
            box(cx-j*.018,.015+j*.36,cz,w,.365,d,beds[j]);
          }
          const y=1.82,stone='#d6c09f';
          for(const side of [-1,1])box(cx+side*.37,y,cz-.11,.09,.47,1.18,stone);
          box(cx,y,cz-.68,.80,.47,.09,stone);
          for(const dz of [-.32,.05,.46]){
            for(const side of [-1,1])box(cx+side*.27,y,cz+dz,.24,.47,.08,stone);
            box(cx,y+.40,cz+dz,.38,.07,.08,'#e4d1af');
          }
        }
      }
      // The full-size outcrop is supplied by the native scene in WebGL.
      box(x,.012,z,.68,.17,.46,'#cbbb9d');
      // Three small treads mark the entrance at (10,4), climbing north from the street.
      for(let j=0;j<4;j++)box(x+1,.015,z+.24-j*.19,.72,.07+j*.082,.23,'#ccba9f');
      return .36;
    }
    if(type==='nileSiteRecord')return 1.12;
    if(type==='hibisSanctuary'){
      const first=triangles.length;
      drawKhargaTemple(x,z);
      // The processional approach at Hibis faces east.
      for(let i=first;i<triangles.length;i+=10){
        const dx=triangles[i]-x, dz=triangles[i+2]-z, nx=triangles[i+3];
        triangles[i]=x+dz;triangles[i+2]=z-dx;triangles[i+3]=triangles[i+5];triangles[i+5]=-nx;
      }
      return 1.13;
    }
    if(lm.id==='lm_kel_tutu'){drawKellisTemple(x,z);return .80;}
    if(type==='tunaThothSanctuary'){tunaEntrance();return 1.28;}
    if(type==='amarnaRecordRooms'){amarnaRecordRooms();return .14;}
    if(type==='amarnaTempleFootings'){amarnaTempleFootings();return .27;}
    if(type==='amarnaCliffStela'){amarnaCliffStela();return 1.97;}
    if(type==='oxyrhynchusTheatre'){oxyrhynchusTheatre();return .55;}
    if(type==='detail'){detailProp({id:lm.id,x:x+(lm.propOffsetX||0),y:z+(lm.propOffsetY||0),kind:lm.propKind,scale:lm.detailScale||.85},profile(zone));return .85;}
/*mh-real-desk*/if(window.__mh3dMesh&&!['pharos','pyramid','theatre','temple','courtyard'].includes(type))return MR.desk(x,z);/*mh-real-desk-end*/    box(x,0,z,.98,.08,.96,stone);
    if(window.__field3dActive&&['pharos','pyramid','temple','theatre'].includes(type)){
      // 3D edition: the monument itself stands at true scale in the distance; this tile is a viewing point.
      box(x,.08,z,.7,.1,.5,stone);box(x,.18,z-.1,.46,.66,.12,trim);box(x,.84,z-.1,.54,.06,.18,stone);box(x+.24,.18,z+.12,.16,.3,.16,stone);box(x-.24,.18,z+.12,.16,.3,.16,stone);
      return .95;
    }
    if(type==='pharos'){
      box(x,.08,z,.74,.9,.74,stone);box(x,.98,z,.81,.09,.81,trim);
      cone(x,1.07,z,.35,.29,.67,stone,8);cone(x,1.74,z,.32,.32,.075,trim,8);
      cone(x,1.815,z,.2,.2,.38,stone,12);
      for(const sign of [-1,1])box(x+sign*.205,1.88,z,.015,.17,.10,'#7d775b');
      cone(x,2.195,z,.25,0,.22,trim,12);return 2.42;
    }
    if(type==='pyramid'){
      for(let i=0;i<6;i++)box(x,.08+i*.16,z,.98-i*.13,.16,.98-i*.13,i%2?stone:'#dfc59a');
      return 1.1;
    }
    if(type==='theatre'){
      for(let row=0;row<5;row++)for(let j=0;j<22;j++){
        const a=Math.PI*j/22,b=Math.PI*(j+1)/22,r=.21+row*.068,R=r+.066,h=.08+row*.07;
        const at=(radius,t,y)=>[x+Math.cos(t)*radius,y,z-Math.sin(t)*radius];
        quad(at(r,a,h),at(r,b,h),at(R,b,h),at(R,a,h),stone);
        quad(at(r,a,h-.07),at(r,b,h-.07),at(r,b,h),at(r,a,h),trim);
        quad(at(R,b,0),at(R,a,0),at(R,a,h),at(R,b,h),stone);
      }
      box(x,.08,z+.10,.92,.14,.17,stone);return .55;
    }
    if(type==='temple'&&zone.archaeologyRevision){withMaterial(4,()=>{box(x-.34,.08,z,.15,.30,.78,stone);box(x+.34,.08,z,.15,.30,.78,stone);box(x,.08,z-.31,.55,.30,.15,stone);});return .4;}
    if(type==='temple'){
      const p=profile(zone);
      if(['elephantine','narmouthis','kellis'].includes(zone.id)){
        withMaterial(4,()=>{
          box(x,.08,z-.2,.58,.64,.46,stone);box(x,.72,z-.2,.62,.07,.5,trim);
          for(const sign of [-1,1])taperedBlock(x+sign*.31,.08,z+.29,.30,.62,.23,.88,stone);
          box(x,.59,z+.29,.37,.08,.25,trim);box(x,.10,z-.447,.19,.35,.01,'#756b57');
          for(const sign of [-1,1]){column(x+sign*.30,z-.04,.45,stone,.08);}
        });
        return .85;
      }
      for(const dx of [-.31,0,.31])for(const dz of [-.25,.25])column(x+dx,z+dz,.73,stone,.08);
      box(x,.81,z,1,.1,.87,trim);box(x,.91,z,1.04,.07,.92,stone);
      box(x,.1,z-.28,.54,.64,.1,stone);return 1.05;
    }
    if(type==='courtyard'){
      box(x-.39,.08,z,.18,.55,.85,stone);box(x+.39,.08,z,.18,.55,.85,stone);
      box(x,.08,z-.35,.64,.55,.16,stone);box(x-.24,.08,z+.35,.32,.35,.16,stone);
      box(x+.28,.08,z+.35,.24,.35,.16,stone);
      box(x,.081,z,.38,.008,.35,'#c9ac83');
      for(const dx of [-.39,.39])box(x+dx,.63,z,.22,.05,.9,trim);
      jar(x-.18,.09,z-.11,.55);return .82;
    }
    // Archive marker: a reading table, explicitly a learning device, not an excavated building.
    for(const dx of [-.29,.29])for(const dz of [-.17,.17])box(x+dx,.08,z+dz,.045,.37,.045,'#8d6846');
    box(x,.45,z,.77,.055,.51,'#b98d57');
    box(x-.13,.509,z,.27,.01,.32,'#f1d5a1');box(x+.19,.509,z-.04,.13,.015,.24,'#dcc18c');
    // These blank sheets mark a learning interaction; no invented inscription is shown.
    return .69;
  }
/*mh-real*/
  // ---- Lifelike vessels, street furniture and trees for the 3D field (2026-12-08) --------------------------------
  // The street scenes were set with objects built of a few flat-sided cones and boxes. For the 3D engine
  // (window.__mh3dMesh) they are made here as turned, bent and woven shapes with their own normals: vessels thrown
  // on the wheel, coiled baskets, cloth that sags, ropes that hang, palms with pinnate fronds, trees with limbs and
  // leaves. The flat/2D renderer keeps its light models. Measures are in metres (mt() turns them into tiles).
  // Forms that follow a published type:
  // - Egyptian wine amphora AE 3 ("bitronconique"): long tapering body, ribbed neck, small ear handles, solid spike;
  //   Nile silt or Mareotic clay, reddish brown (Alexandria Amphora Study Centre; Roman Amphorae: a digital resource).
  //   The height used here, 0.86 m, lies within the complete examples (a late one measures 91 cm).
  // - Torpedo jar of Sasanian Mesopotamia: a handleless tube with a pointed base, lined with bitumen (about 1 m).
  // Everything else (storage and water jars, cooking pots, jugs, bowls, baskets, ovens, wells, stalls) gives the
  // general type of the period; sizes are estimates by eye, not measured from particular finds.
  const MR=(()=>{
    const M={zone:null},m=v=>v/1.85,TAU=Math.PI*2;
    const col=c=>typeof c==='string'?rgb(c):c;
    const shade=(c,k)=>{c=col(c);return [c[0]*k,c[1]*k,c[2]*k];};
    const hex=c=>typeof c==='string'?c:'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
    const mixc=(a,b,t)=>{a=col(a);b=col(b);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];};
    const rng=seed=>{let s=(Math.floor(Math.abs(seed)*9973.1)^0x9e3779b9)>>>0||1;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};};
    const hash=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
    const theme=()=>(M.zone&&M.zone.theme)||'';
    const isMeso=()=>/mesopotamia/.test(theme()),isEgypt=()=>/egypt|alexandria|redsea/.test(theme());
    // One triangle with a normal at each corner. The winding is set so that its front is the side the normals face.
    function tri(a,b,c,na,nb,nc,ca,cb,cc){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const gx=uy*vz-uz*vy,gy=uz*vx-ux*vz,gz=ux*vy-uy*vx;
      if(gx*gx+gy*gy+gz*gz<1e-20)return;
      if(gx*(na[0]+nb[0]+nc[0])+gy*(na[1]+nb[1]+nc[1])+gz*(na[2]+nb[2]+nc[2])<0){let t=b;b=c;c=t;t=nb;nb=nc;nc=t;t=cb;cb=cc;cc=t;}
      triangles.push(a[0],a[1],a[2],na[0],na[1],na[2],ca[0],ca[1],ca[2],material,b[0],b[1],b[2],nb[0],nb[1],nb[2],cb[0],cb[1],cb[2],material,c[0],c[1],c[2],nc[0],nc[1],nc[2],cc[0],cc[1],cc[2],material);
    }
    const flat=(a,b,c,color,up)=>{ // a flat triangle; `up` chooses the side when given
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const L=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/L,n[1]/L,n[2]/L];
      if(up&&n[0]*up[0]+n[1]*up[1]+n[2]*up[2]<0)n=[-n[0],-n[1],-n[2]];
      const k=col(color);tri(a,b,c,n,n,n,k,k,k);
    };
    // Move, turn and tilt everything made since `start` about the point (x, y, z): tilt by `roll` towards the heading `yaw`.
    function xf(start,o){
      const cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),cr=Math.cos(o.roll||0),sr=Math.sin(o.roll||0),s=o.s||1,ox=o.x||0,oy=o.y||0,oz=o.z||0;
      const R=(x,y,z)=>{const x1=x*cr-y*sr,y1=x*sr+y*cr;return [x1*cy+z*sy,y1,-x1*sy+z*cy];};
      for(let i=start;i<triangles.length;i+=10){
        const p=R((triangles[i]-ox)*s,(triangles[i+1]-oy)*s,(triangles[i+2]-oz)*s),n=R(triangles[i+3],triangles[i+4],triangles[i+5]);
        triangles[i]=ox+p[0]+(o.dx||0);triangles[i+1]=oy+p[1]+(o.dy||0);triangles[i+2]=oz+p[2]+(o.dz||0);triangles[i+3]=n[0];triangles[i+4]=n[1];triangles[i+5]=n[2];
      }
    }
    // A shape turned about a vertical axis. prof: [radius, height] from the foot upwards (it may run back down an inside).
    // color: a colour or (segment, height, side) => colour. Edges sharper than about 55 degrees stay edges.
    function turn(cx,cy,cz,prof,color,o={}){
      const n=o.n||18,sx=o.sx||1,sz=o.sz||1,wob=o.wob||0,ph=o.phase||0,K=prof.length,i0=o.i0||0,i1=o.i1??n,sn=[];
      for(let k=0;k<K-1;k++){const dr=prof[k+1][0]-prof[k][0],dy=prof[k+1][1]-prof[k][1],L=Math.hypot(dr,dy)||1;sn.push([dy/L,-dr/L]);}
      const vn=(k,side)=>{const a=sn[Math.max(0,k-1)],b=sn[Math.min(K-2,k)];if(a[0]*b[0]+a[1]*b[1]>.55){const L=Math.hypot(a[0]+b[0],a[1]+b[1])||1;return [(a[0]+b[0])/L,(a[1]+b[1])/L];}return sn[side];};
      const pt=(k,i)=>{const th=ph+i*TAU/n,w=1+wob*(Math.sin(th*2+k*1.7+ph*5)+.6*Math.sin(th*3-k*.9+ph*3)),r=prof[k][0]*w;return [cx+Math.cos(th)*r*sx,cy+prof[k][1],cz+Math.sin(th)*r*sz];};
      const nr=(q,i)=>{const th=ph+i*TAU/n,x=Math.cos(th)*q[0]/sx,z=Math.sin(th)*q[0]/sz,L=Math.hypot(x,q[1],z)||1;return [x/L,q[1]/L,z/L];};
      for(let k=0;k<K-1;k++){
        const n0=vn(k,k),n1=vn(k+1,k),ym=(prof[k][1]+prof[k+1][1])/2,fixed=typeof color!=='function'?col(color):null;
        for(let i=i0;i<i1;i++){
          const c=fixed||col(color(k,ym,i)),a=pt(k,i),b=pt(k,i+1),d=pt(k+1,i),e=pt(k+1,i+1),na=nr(n0,i),nb=nr(n0,i+1),nd=nr(n1,i),ne=nr(n1,i+1);
          tri(a,b,e,na,nb,ne,c,c,c);tri(a,e,d,na,ne,nd,c,c,c);
        }
      }
    }
    // A round rod along a path. rad: one radius or one per point; color: a colour or point => colour.
    function tube(pts,rad,color,o={}){
      const n=o.n||7,K=pts.length,R=k=>typeof rad==='number'?rad:rad[Math.min(k,rad.length-1)],rings=[],norms=[],tans=[];let prev=null;
      for(let k=0;k<K;k++){
        const a=pts[Math.max(0,k-1)],b=pts[Math.min(K-1,k+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const L=Math.hypot(t[0],t[1],t[2])||1;t=[t[0]/L,t[1]/L,t[2]/L];
        let u=prev||(Math.abs(t[1])>.9?[1,0,0]:[0,1,0]);const d=u[0]*t[0]+u[1]*t[1]+u[2]*t[2];u=[u[0]-d*t[0],u[1]-d*t[1],u[2]-d*t[2]];const Lu=Math.hypot(u[0],u[1],u[2])||1;u=[u[0]/Lu,u[1]/Lu,u[2]/Lu];prev=u;
        const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],ring=[],nn=[],r=R(k),fl=o.flat||1;
        for(let i=0;i<n;i++){const th=i*TAU/n,c=Math.cos(th),s=Math.sin(th);nn.push([c*u[0]+s*w[0],c*u[1]+s*w[1],c*u[2]+s*w[2]]);ring.push([pts[k][0]+(c*u[0]+s*w[0]*fl)*r,pts[k][1]+(c*u[1]+s*w[1]*fl)*r,pts[k][2]+(c*u[2]+s*w[2]*fl)*r]);}
        rings.push(ring);norms.push(nn);tans.push(t);
      }
      const C=k=>col(typeof color==='function'?color(k):color);
      for(let k=0;k<K-1;k++){const c0=C(k),c1=C(k+1);for(let i=0;i<n;i++){const j=(i+1)%n;
        tri(rings[k][i],rings[k][j],rings[k+1][j],norms[k][i],norms[k][j],norms[k+1][j],c0,c0,c1);tri(rings[k][i],rings[k+1][j],rings[k+1][i],norms[k][i],norms[k+1][j],norms[k+1][i],c0,c1,c1);}}
      if(o.cap!==false)for(const [k,sg] of [[0,-1],[K-1,1]]){const t=tans[k].map(v=>v*sg),c=shade(C(k),o.capShade||.8);for(let i=1;i<n-1;i++)tri(rings[k][0],rings[k][i],rings[k][i+1],t,t,t,c,c,c);}
    }
    // An egg: radii rx, ry, rz; `lump` makes it uneven (a sack, a heap, a loaf); lat0/lat1 cut it (0 = equator, 1 = top).
    function ball(cx,cy,cz,rx,ry,rz,color,o={}){
      const n=o.n||10,rows=o.rows||6,l0=(o.lat0??-1)*Math.PI/2,l1=(o.lat1??1)*Math.PI/2,lump=o.lump||0,sd=o.seed||0,P=[],N=[];
      for(let j=0;j<=rows;j++){const la=l0+(l1-l0)*j/rows,cl=Math.cos(la),sl=Math.sin(la),rp=[],rn=[];
        for(let i=0;i<n;i++){const th=i*TAU/n,k=1+lump*(Math.sin(th*3+la*4+sd)+Math.sin(th*5-la*3+sd*2.3))*.5,x=Math.cos(th)*cl,z=Math.sin(th)*cl;
          rp.push([cx+x*rx*k,cy+sl*ry*k,cz+z*rz*k]);const nx=x/rx,ny=sl/ry,nz=z/rz,L=Math.hypot(nx,ny,nz)||1;rn.push([nx/L,ny/L,nz/L]);}
        P.push(rp);N.push(rn);}
      const C=(j,i)=>col(typeof color==='function'?color(j/rows,i):color);
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const k=(i+1)%n,c=C(j,i);tri(P[j][i],P[j][k],P[j+1][k],N[j][i],N[j][k],N[j+1][k],c,c,c);tri(P[j][i],P[j+1][k],P[j+1][i],N[j][i],N[j+1][k],N[j+1][i],c,c,c);}
    }
    // A sheet through a grid of points P[row][col], seen from both sides: cloth, matting, a sail.
    function sheet(P,color,o={}){
      const J=P.length,I=P[0].length,N=[];
      for(let j=0;j<J;j++){N.push([]);for(let i=0;i<I;i++){
        const a=P[j][Math.max(0,i-1)],b=P[j][Math.min(I-1,i+1)],c=P[Math.max(0,j-1)][i],d=P[Math.min(J-1,j+1)][i];
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let n=[vy*uz-vz*uy,vz*ux-vx*uz,vx*uy-vy*ux];const L=Math.hypot(n[0],n[1],n[2])||1;N[j].push([n[0]/L,n[1]/L,n[2]/L]);}}
      const C=(j,i)=>col(typeof color==='function'?color(j,i):color),neg=v=>[-v[0],-v[1],-v[2]];
      for(let j=0;j<J-1;j++)for(let i=0;i<I-1;i++){
        const c=C(j,i),a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1],na=N[j][i],nb=N[j][i+1],nd=N[j+1][i],ne=N[j+1][i+1];
        tri(a,b,e,na,nb,ne,c,c,c);tri(a,e,d,na,ne,nd,c,c,c);
        if(!o.one){const k=o.back?col(o.back):shade(c,.86);tri(a,b,e,neg(na),neg(nb),neg(ne),k,k,k);tri(a,e,d,neg(na),neg(ne),neg(nd),k,k,k);}
      }
    }
    // Surfaces of the engine's wall shader. Never use 7 (earth) or 2 (paving) for objects here: the engine takes level
    // faces of those two kinds for the ground and raises the terrain to them.
    const K_CLAY=20,K_CLOTH=21,K_FIBRE=22,K_PALM=23,K_BARK=24;
    // ---- Vessels ---------------------------------------------------------------------------------------------------
    // prof: outer profile [radius, height] in metres. mouth: how far one sees into it. handles: [fromHeight, toHeight,
    // reach, thickness]. ribs: [from, to] heights between which the wall is ribbed. inside: colour of the inside.
    const POTS={
      jar:{prof:[[.075,0],[.1,.02],[.165,.12],[.2,.24],[.195,.34],[.15,.43],[.095,.485],[.085,.52],[.1,.545],[.105,.55]],mouth:.1},
      water:{prof:[[.03,0],[.1,.04],[.17,.13],[.2,.26],[.19,.38],[.14,.47],[.08,.52],[.075,.57],[.095,.6]],mouth:.1,stand:true},
      amphoraAE3:{prof:[[.012,0],[.02,.05],[.03,.09],[.07,.2],[.105,.36],[.115,.5],[.105,.6],[.075,.67],[.052,.71],[.045,.725],[.049,.74],[.045,.755],[.049,.77],[.045,.785],[.048,.8],[.05,.835],[.062,.85],[.062,.86]],mouth:.07,handles:[[.8,.69,.04,.009]],lean:true},
      amphora:{prof:[[.02,0],[.035,.06],[.09,.18],[.15,.35],[.16,.5],[.13,.62],[.07,.69],[.05,.73],[.048,.82],[.06,.85],[.065,.86]],mouth:.07,handles:[[.82,.6,.07,.014]],lean:true},
      torpedo:{prof:[[.012,0],[.04,.06],[.08,.2],[.1,.4],[.1,.75],[.095,.88],[.07,.95],[.055,.975],[.063,.99],[.066,1]],mouth:.05,inside:'#15120f',lean:true},
      cookpot:{prof:[[.05,0],[.12,.03],[.15,.09],[.14,.16],[.11,.195],[.115,.212],[.125,.22]],mouth:.12,handles:[[.21,.13,.03,.009]],soot:true},
      jug:{prof:[[.045,0],[.05,.01],[.09,.07],[.1,.13],[.08,.2],[.04,.24],[.035,.28],[.048,.3]],mouth:.04,handles:[[.29,.15,.05,.009]],one:true},
      bowl:{prof:[[.05,0],[.055,.012],[.11,.05],[.14,.085]],inner:[[.132,.082],[.1,.045],[0,.028]]},
      dish:{prof:[[.07,0],[.075,.01],[.15,.03],[.165,.045]],inner:[[.158,.043],[.12,.026],[0,.02]]}
    };
    function vessel(x,y,z,kind,clay,o={}){
      const sh=POTS[kind],s=o.s||1,st=triangles.length,c=col(clay),K=sh.prof.length,rim=sh.prof[K-1],H=rim[1],ph=o.phase??hash(x,z)*TAU;
      const inner=sh.inner||[[rim[0]-.012,H-.004],[Math.max(.012,rim[0]-.022),H-(sh.mouth||.06)],[0,H-(sh.mouth||.06)]];
      const prof=sh.prof.concat(inner).map(([r,h])=>[m(r)*s,m(h)*s]),glazed=c[1]>c[0],dark=sh.inside?col(sh.inside):shade(c,sh.inner?.8:.25);
      withMaterial(glazed?0:K_CLAY,()=>{
        turn(x,y,z,prof,(k,hy)=>{if(k>=K)return dark;const t=hy/(m(H)*s);return shade(c,sh.soot||o.soot?.5+.5*Math.min(1,t*1.7):.88+.14*t);},{n:o.n||(rim[0]*s>.09?18:12),wob:o.wob??(glazed?0:.014),phase:ph});
        for(const [h0,h1,reach,th] of sh.handles||[]){
          const rAt=h=>{for(let k=1;k<K;k++)if(sh.prof[k][1]>=h){const a=sh.prof[k-1],b=sh.prof[k],t=(h-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*t;}return rim[0];};
          for(let side=0;side<(sh.one?1:2);side++){const a=ph+side*Math.PI,ca=Math.cos(a),sa=Math.sin(a),r0=rAt(h0)-.004,r1=rAt(h1)-.004,pts=[];
            for(let i=0;i<=6;i++){const t=i/6,rr=(1-t)*(1-t)*r0+2*t*(1-t)*(Math.max(r0,r1)+reach*1.6)+t*t*r1,hh=(1-t)*(1-t)*h0+2*t*(1-t)*(h0+(h1-h0)*.25+.01)+t*t*h1;pts.push([x+ca*m(rr)*s,y+m(hh)*s,z+sa*m(rr)*s]);}
            tube(pts,m(th)*s,shade(c,.95),{n:6,flat:1.5,cap:false});}
        }
      });
      if(sh.stand&&!o.noStand)withMaterial(K_CLAY,()=>turn(x,y,z,[[.12,0],[.135,.03],[.125,.065],[.1,.07],[.09,.03]].map(([r,h])=>[m(r)*s,m(h)*s]),shade(c,.8),{n:14}));
      if(o.lift)xf(st,{dy:o.lift});
      if(o.tilt)xf(st,{x,y,z,roll:-o.tilt,yaw:o.yaw||0});
      return m(H)*s;
    }
    // A jar of the old model: size 1 was a vessel of 0.55 m. The form follows the size, the place and the country.
    M.jar=(x,y,z,size,clay)=>{
      const h=hash(x*1.37+size,z*2.11),g=hash(z*5.3,x*.77),onGround=y<.06;
      if(size>=1.4){ // transport jars lean, their spikes pushed into the earth
        const kind=isMeso()?'torpedo':isEgypt()?'amphoraAE3':'amphora',s=size*.555/(kind==='torpedo'?1:.86)*.98;
        if(onGround)withMaterial(K_CLAY,()=>ball(x,y,z,m(.16),m(.05),m(.16),'#a8946f',{lat0:0,n:10,rows:3,lump:.08,seed:h*9}));
        vessel(x,y+(onGround?-m(.03):0),z,kind,isMeso()?'#bfae8b':clay,{s,tilt:.12+.14*h,yaw:g*TAU});return;
      }
      if(size>=.95){vessel(x,y,z,h>.62&&onGround?'water':'jar',clay,{s:size*(h>.62&&onGround?.92:1)});return;}
      if(size>=.6){const kind=h<.34?'jug':h<.67?'cookpot':'jar';vessel(x,y,z,kind,clay,{s:kind==='jar'?size:kind==='jug'?size*1.5:size*1.7});return;}
      const kind=h<.3?'bowl':h<.55?'jug':h<.8?'cookpot':'jar';vessel(x,y,z,kind,clay,{s:kind==='jar'?size:kind==='bowl'?size*1.6+.3:size*1.5+.2,n:12});
    };
    M.vessel=vessel;
    // A coiled basket of palm fibre; `fill` is what lies in it: [colour, heap height in m, lumpiness].
    function basket(x,y,z,s,o={}){
      const r0=o.r0||.15,r1=o.r1||.2,H=o.h||.22,coils=o.coils||8,prof=[],c=col(o.color||'#b39a68');
      for(let i=0;i<coils;i++){const t=i/coils,r=r0+(r1-r0)*t;prof.push([r,t*H],[r+.008,(t+.5/coils)*H]);}
      prof.push([r1,H],[r1+.006,H+.008],[r1-.012,H+.004],[r1-.02,H-.03],[0,H-.03]);
      withMaterial(K_FIBRE,()=>{
        turn(x,y,z,prof.map(([r,h])=>[m(r)*s,m(h)*s]),(k,hy,i)=>k>=coils*2+2?shade(c,.45):shade(c,(k%4<2?1:.9)*(o.stripe&&Math.floor(k/2)%3===1?.72:1)),{n:16,wob:.02,phase:hash(x,z)*6});
        if(o.handles)for(const a of [0,Math.PI]){const pts=[];for(let i=0;i<=6;i++){const t=i/6,an=a+(t-.5)*.7;pts.push([x+Math.cos(an)*m(r1+.004)*s,y+m(H+Math.sin(t*Math.PI)*.07)*s,z+Math.sin(an)*m(r1+.004)*s]);}tube(pts,m(.008)*s,shade(c,.85),{n:4,cap:false});}
      });
      if(o.fill){const [fc,fh,fl]=o.fill;withMaterial(o.fillKind??K_CLAY,()=>ball(x,y+m(H-.035)*s,z,m(r1-.018)*s,m(fh)*s,m(r1-.018)*s,fc,{lat0:0,n:12,rows:3,lump:fl||.05,seed:x*7+z}));}
    }
    M.basket=basket;
    const sack=(x,y,z,s,c='#b39f78',seed=0)=>withMaterial(K_CLOTH,()=>{ball(x,y+m(.2)*s,z,m(.19)*s,m(.22)*s,m(.16)*s,c,{n:10,rows:6,lump:.07,seed});turn(x,y+m(.38)*s,z,[[.05,0],[.03,.04],[.06,.1],[.05,.11],[0,.1]].map(([r,h])=>[m(r)*s,m(h)*s]),shade(c,.92),{n:8,wob:.06});});
    const loaf=(x,y,z,s=1,seed=0)=>withMaterial(K_CLAY,()=>ball(x,y+m(.02)*s,z,m(.1)*s,m(.022)*s,m(.1)*s,(t,i)=>shade('#c59c62',.85+.25*t),{n:10,rows:4,lump:.03,seed}));
    // A bread oven of clay (tannur): a beehive with an open top and a stoke hole at the foot, sooted where the smoke goes.
    M.oven=(x,z,s=1,y=.01)=>{
      const c=col('#a8825e'),prof=[[.36,0],[.385,.08],[.375,.42],[.3,.6],[.19,.7],[.165,.725],[.145,.715],[.15,.5],[0,.5]].map(([r,h])=>[m(r)*s,m(h)*s]),n=20;
      withMaterial(K_CLAY,()=>{
        turn(x,y,z,prof,(k,hy,i)=>{if(k>=6)return shade(c,.16);const front=Math.abs(i-n/4)<2.2,t=hy/(m(.72)*s);return shade(c,(.82+.14*t)*(k>=4?.5:1)*(front&&t<.55?.62:1));},{n,wob:.012});
        // the stoke hole and the ash raked out of it
        const a0=TAU/4-.34,a1=TAU/4+.34,R=m(.39)*s;for(let i=0;i<6;i++){const a=a0+(a1-a0)*i/6,b=a0+(a1-a0)*(i+1)/6,ha=m(.2*Math.sin((i/6)*Math.PI)**.6+.02)*s,hb=m(.2*Math.sin(((i+1)/6)*Math.PI)**.6+.02)*s;
          const p=[x+Math.cos(a)*R,y+m(.01),z+Math.sin(a)*R],q=[x+Math.cos(b)*R,y+m(.01),z+Math.sin(b)*R];flat(p,q,[q[0],y+hb,q[2]],'#1b1612',[0,0,1]);flat(p,[q[0],y+hb,q[2]],[p[0],y+ha,p[2]],'#1b1612',[0,0,1]);}
      });
      withMaterial(K_CLAY,()=>ball(x+m(.05)*s,y,z+m(.55)*s,m(.22)*s,m(.05)*s,m(.16)*s,'#77706a',{lat0:0,n:10,rows:3,lump:.12,seed:x}));
    };
    // A well: a ring of stones about the shaft, two forked posts, a beam, the rope and a leather bucket.
    M.well=(x,z,s=1,stone='#b3a184',y=.01)=>{
      withMaterial(4,()=>turn(x,y,z,[[.68,0],[.7,.08],[.66,.52],[.6,.6],[.5,.6],[.46,.56],[.45,.2],[0,.2]].map(([r,h])=>[m(r)*s,m(h)*s]),(k,hy,i)=>k>=6?'#1d2a28':shade(stone,.86+.2*hash(i,k)),{n:18,wob:.02}));
      withMaterial(K_BARK,()=>{for(const sd of [-1,1]){const bx=x+sd*m(.78)*s;tube([[bx,y,z],[bx+sd*m(.02)*s,y+m(.9)*s,z+m(.02)*s],[bx-sd*m(.01)*s,y+m(1.75)*s,z]],[m(.06)*s,m(.05)*s,m(.045)*s],'#6e5a42',{n:7});
          tube([[bx-sd*m(.01)*s,y+m(1.72)*s,z],[bx-sd*m(.01)*s,y+m(1.95)*s,z+m(.1)*s]],m(.03)*s,'#6e5a42',{n:5});tube([[bx-sd*m(.01)*s,y+m(1.72)*s,z],[bx-sd*m(.01)*s,y+m(1.95)*s,z-m(.1)*s]],m(.03)*s,'#6e5a42',{n:5});}
        tube([[x-m(.92)*s,y+m(1.8)*s,z],[x,y+m(1.83)*s,z],[x+m(.92)*s,y+m(1.8)*s,z]],m(.045)*s,'#77634a',{n:7});});
      withMaterial(K_FIBRE,()=>{const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([x+m(.1)*s+m(.34)*s*t*t,y+m(1.83-1.1*t)*s,z+m(.05*Math.sin(t*3))*s]);}tube(pts,m(.012)*s,'#a89468',{n:4,cap:false});
        for(let i=0;i<5;i++){const a0=i*1.3;const ring=[];for(let j=0;j<=8;j++){const a=a0+j*TAU/8;ring.push([x+m(.1)*s+Math.cos(a)*m(.05)*s,y+m(1.83)*s+Math.sin(a)*m(.05)*s,z+m(-.06+i*.03)*s]);}tube(ring,m(.012)*s,'#a89468',{n:4,cap:false});}});
      withMaterial(K_CLOTH,()=>turn(x+m(.44)*s,y+m(.6)*s,z,[[.09,0],[.11,.02],[.125,.2],[.13,.22],[.118,.215],[.105,.05],[0,.05]].map(([r,h])=>[m(r)*s,m(h)*s]),(k)=>k>=4?'#2e241b':'#5f4633',{n:12,wob:.03}));
    };
    // A coil of rope.
    M.rope=(x,z,s=1,y=.02)=>withMaterial(K_FIBRE,()=>{for(let c=0;c<5;c++){const R=m(.36-c*.055)*s,pts=[];for(let j=0;j<=14;j++){const a=j*TAU/14+c;pts.push([x+Math.cos(a)*R,y+m(.025+c*.028)*s,z+Math.sin(a)*R]);}tube(pts,m(.022)*s,k=>k%2?'#a3946e':'#96865f',{n:5,cap:false});}});
    // A reed mat lying on the ground, one corner curled.
    M.mat=(x,z,w,d,y=.022,c='#ad976b')=>withMaterial(K_FIBRE,()=>{const P=[];for(let j=0;j<=10;j++){P.push([]);for(let i=0;i<=8;i++){const u=i/8-.5,v=j/10-.5,curl=Math.max(0,u+v-.62);P[j].push([x+u*w,y+.003*Math.sin(u*17+v*5)+curl*curl*.28,z+v*d]);}}
      sheet(P,(j,i)=>shade(c,j%2?1.06:.84));});
    // A length of cloth hanging from a line or a pole: (x0..x1 along the line, top y, length), with folds.
    const hung=(x0,z0,x1,z1,top,len,c,seed=0)=>withMaterial(K_CLOTH,()=>{const P=[],dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;
      for(let j=0;j<=7;j++){P.push([]);const v=j/7;for(let i=0;i<=8;i++){const u=i/8,f=Math.sin(u*9+seed)*.014*(.3+v)+Math.sin(u*4+seed*2)*.012*v;P[j].push([x0+dx*u+nx*f,top-len*v*(1+.03*Math.sin(u*7+seed)),z0+dz*u+nz*f]);}}
      sheet(P,c);});
    // An awning: cloth from a high edge to a low one, sagging between; stripes along its width.
    const awning=(xa,xb,za,zb,ya,yb,c1,c2,stripes=6)=>withMaterial(K_CLOTH,()=>{const P=[],I=stripes*2,J=6;for(let j=0;j<=J;j++){P.push([]);const v=j/J;for(let i=0;i<=I;i++){const u=i/I,sag=m(.09)*Math.sin(v*Math.PI)*(.55+.45*Math.sin(u*Math.PI))+m(.03)*Math.sin(u*Math.PI)*v;P[j].push([xa+(xb-xa)*u,ya+(yb-ya)*v-sag,za+(zb-za)*v]);}}
      sheet(P,(j,i)=>Math.floor(i/2)%2?c1:c2);});
    const pole=(x,z,h,r=.03,y=0,lean=0,c='#6b5236')=>withMaterial(K_BARK,()=>tube([[x,y,z],[x+lean*.4,y+h*.5,z+lean*.2],[x+lean,y+h,z]],[m(r),m(r*.9),m(r*.8)],c,{n:6}));
    M.pole=pole;M.awning=awning;M.hung=hung;M.sack=sack;M.loaf=loaf;
    // A market stall: four poles, a striped awning, a table on trestles and its goods.
    M.stall=(x,z,w,d,tone,goods,seed=0)=>{
      const top=m(2.15),low=m(1.8),ty=m(.78),r=rng(seed+x*3.3+z*5.1);
      for(const sx of [-1,1])for(const sz of [-1,1])pole(x+sx*w*.47,z+sz*d*.5,sz<0?top:low,.028,0,(r()-.5)*.02);
      awning(x-w*.56,x+w*.56,z-d*.62,z+d*.7,top+m(.02),low-m(.04),tone,'#e3d6b6',6);
      withMaterial(5,()=>{box(x,ty,z,w,m(.045),d*.82,'#7a6448');for(let i=0;i<3;i++)box(x-w*.5+(i+.5)*w/3,ty+m(.045),z,w/3-.006,.002,d*.82,i%2?'#806a4c':'#74603f');
        for(const sx of [-1,1])for(const sz of [-1,1])box(x+sx*w*.4,0,z+sz*d*.3,m(.06),ty,m(.06),'#6b5236');box(x,ty*.35,z-d*.3,w*.8,m(.05),m(.04),'#6b5236');});
      const gy=ty+m(.047);
      if(goods===0){ // fruit, pulses and bread in baskets
        const fills=[['#5b2f1c',.07,.1],['#c79a3e',.05,.03],['#a5542e',.05,.03],['#7d6a3c',.06,.08],['#d8c9a0',.05,.02]];
        for(let i=0;i<4;i++)basket(x-w*.36+i*w*.24,gy,z-d*.05+(i%2?.03:-.03),.62+.12*r(),{fill:fills[(i+Math.floor(r()*5))%5],h:.13,r0:.14,r1:.19,coils:5});
        for(let i=0;i<3;i++)loaf(x-w*.3+i*.07,gy+i*m(.03),z+d*.28,.9,i);
      }else if(goods===1){ // the potter's wares
        const kinds=['jug','bowl','cookpot','jug','dish','bowl'];for(let i=0;i<6;i++)vessel(x-w*.4+i*w*.16,gy,z+(i%2?.06:-.06),kinds[i],['#a06a48','#b0764f','#8d5c40','#b98a62'][i%4],{s:.85+.3*r(),n:12});
        vessel(x-w*.62,0,z+d*.1,'jar',['#9b6746','#a9744e'][Math.floor(r()*2)],{s:.95});
      }else{ // cloth in folded lengths, one piece hung out
        const cs=['#a8483a','#d8c9a4','#56707a','#8a6d3a','#7d3b32','#c7a46c','#3f5b6e'];
        for(let i=0;i<4;i++){const n=2+Math.floor(r()*3);for(let k=0;k<n;k++)withMaterial(K_CLOTH,()=>ball(x-w*.36+i*w*.24,gy+m(.022+k*.04),z+(r()-.5)*.03,m(.15),m(.024),m(.21),cs[(i*2+k+Math.floor(seed))%7],{n:8,rows:4,lump:.03,seed:i+k}));}
        hung(x-w*.5,z+d*.71,x-w*.05,z+d*.71,low-m(.05),m(.75),cs[(Math.floor(seed)+3)%7],seed);
      }
      sack(x+w*.6,0,z-d*.1,.9,'#b39f78',seed);
    };
    // Washing on a line between two poles.
    M.washing=(x,z,w,cols,seed=0)=>{
      const h=m(1.9);pole(x-w/2,z,h,.022,0,-.012);pole(x+w/2,z,h,.022,0,.012);
      const line=u=>[x-w/2+w*u,h-m(.04)-m(.1)*Math.sin(u*Math.PI),z];
      withMaterial(K_FIBRE,()=>tube(Array.from({length:11},(_,i)=>line(i/10)),m(.007),'#8a7a58',{n:4,cap:false}));
      for(let i=0;i<3;i++){const u0=.1+i*.29,u1=u0+.2+.04*hash(seed,i),a=line(u0),b=line(u1);hung(a[0],z,b[0],z,Math.min(a[1],b[1])+m(.01),m(.55+.5*hash(i,seed)),cols[i%cols.length],seed+i*2.1);}
    };
    // ---- Trees -----------------------------------------------------------------------------------------------------
    // Date palm: a ringed trunk under the scars of old leaf bases, a crown of pinnate fronds from upright young ones to
    // hanging old ones, and bunches of dates. H is the height of the trunk in tiles.
    M.palm=(x,z,H,seed=0)=>{
      const r=rng(seed*13.7+x*3.1+z*7.7),lean=(r()-.5)*.9,dir=r()*TAU,bx=Math.cos(dir),bz=Math.sin(dir),K=16,pts=[],rad=[];
      for(let k=0;k<=K;k++){const t=k/K,off=lean*H*.14*t*t;pts.push([x+bx*off,H*t,z+bz*off]);rad.push(m(.19)*(1.18-.3*t+(k===0?.3:k===1?.1:0)+(t>.82?(t-.82)*1.6:0))*(1+.035*Math.sin(k*2.3+seed)));}
      withMaterial(K_PALM,()=>tube(pts,rad,k=>shade('#84705a',.86+.2*hash(k,seed)),{n:10,cap:false}));
      const top=pts[K],cx=top[0],cz=top[2],cy=top[1]+m(.25),nf=28+Math.floor(r()*8);
      withMaterial(8,()=>{
        ball(cx,cy-m(.05),cz,m(.3),m(.42),m(.3),'#7c7350',{n:8,rows:4,lump:.08,seed});
        for(let i=0;i<nf+5;i++){
          const dead=i>=nf,tier=dead?1.15+.1*r():Math.pow(i/nf,.9),az=i*2.39996+r()*.4,el=1.38-1.85*tier+(r()-.5)*.16,L=m(dead?2.3+r()*.6:(2.7+1.2*r())*(.7+.3*Math.sin(Math.min(1,tier)*Math.PI*.9+.2)));
          const g=dead?['#a08f63','#8f7d55'][i%2]:tier<.2?'#8a9c5d':['#63784a','#6d8250','#586e45','#738856'][i%4],ca=Math.cos(az),sa=Math.sin(az),S=11,bend=(dead?.5:.55+1.05*tier)/S,st=[];
          let px=cx+ca*m(.12),py=cy+m(.1),pz=cz+sa*m(.12),th=el;
          for(let s=0;s<=S;s++){st.push([px,py,pz,th]);th-=bend*(.5+1.2*s/S);const step=L/S;px+=ca*Math.cos(th)*step;pz+=sa*Math.cos(th)*step;py+=Math.sin(th)*step;}
          tube(st.map(q=>[q[0],q[1],q[2]]),st.map((q,s)=>m(.03)*(1-.75*s/S)),shade(g,.8),{n:3,cap:false});
          for(let s=1;s<=S;s++)for(let h2=0;h2<2;h2++){ // two leaflets on each side between the stations
            const t=(s-1+(h2+.5)/2)/S,a=st[s-1],b=st[s],u=(h2+.5)/2,q=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u],thq=a[3]+(b[3]-a[3])*u;
            if(t<.1)continue;const ll=m(.5)*(.35+.75*Math.sin(Math.pow(t,.75)*Math.PI))*(dead?.8:1),fw=[ca*Math.cos(thq),Math.sin(thq),sa*Math.cos(thq)],hw=L/S*.22;
            for(const sd of [-1,1]){const lift=dead?-.55:.42-.5*tier-.25*t,ox=-sa*sd,oz=ca*sd,tip=[q[0]+(ox*.86+fw[0]*.5)*ll,q[1]+(lift+fw[1]*.5)*ll,q[2]+(oz*.86+fw[2]*.5)*ll];
              flat([q[0]-fw[0]*hw,q[1]-fw[1]*hw,q[2]-fw[2]*hw],[q[0]+fw[0]*hw,q[1]+fw[1]*hw,q[2]+fw[2]*hw],tip,shade(g,.86+.28*hash(s+i*7,sd+h2)),[0,1,0]);}
          }
        }
        // bunches of dates on arching stalks
        for(let i=0,nb=2+Math.floor(r()*4);i<nb;i++){const az=r()*TAU,ca=Math.cos(az),sa=Math.sin(az),pts2=[];for(let s=0;s<=5;s++){const t=s/5;pts2.push([cx+ca*m(.15+.55*t),cy-m(.1)+m(.3*t-.75*t*t),cz+sa*m(.15+.55*t)]);}
          tube(pts2,m(.018),'#c79a3e',{n:4,cap:false});const e=pts2[5];ball(e[0],e[1]-m(.2),e[2],m(.13),m(.24),m(.13),i%2?'#8a4a23':'#b9812c',{n:7,rows:5,lump:.16,seed:i});}
      });
    };
    // Broad-leaved and fine-leaved trees: a trunk, limbs, and leaf sprays set about the ends of the limbs.
    const TREES={/*mh-regional-trees*/
      cypress:{spire:1,trunk:.5,girth:.2,spread:1.3,rise:7.5,leaf:['#2f4a30','#375236','#2a422c','#3d5a3a'],card:.2,n:800,bark:'#6a5a4a'},
      poplar:{spire:1,trunk:1.7,girth:.2,spread:2.3,rise:6.2,leaf:['#8a9a5c','#9aa86a','#7d9052'],card:.17,n:700,bark:'#b9b3a2'},
      juniper:{spire:2,trunk:.8,girth:.22,spread:2.8,rise:4.6,leaf:['#44583a','#4d6140','#3c5034'],card:.19,n:760,bark:'#7a6a58'},
      cedar:{spire:3,trunk:1.4,girth:.3,spread:4.8,rise:6.6,leaf:['#3a5238','#44603f','#324a34'],card:.2,n:900,bark:'#6a584a'},
      stonepine:{trunk:4.4,girth:.24,spread:3.6,rise:1.3,leaf:['#3f5a34','#4a663a','#375030'],card:.15,n:900,bark:'#8a5f48',limbs:6,flatTop:1},
      pine:{trunk:2.8,girth:.2,spread:2.6,rise:2.6,leaf:['#4a6238','#55703f','#40583a'],card:.14,n:820,bark:'#7a5c48',limbs:5},
      oak:{trunk:1.8,girth:.3,spread:3.2,rise:2.6,leaf:['#48623a','#547040','#3f5834','#5d7846'],card:.15,n:900,bark:'#5e5346',limbs:6},
      plane:{trunk:3.0,girth:.34,spread:4.2,rise:4.0,leaf:['#6f8f4a','#7d9a52','#628244'],card:.2,n:1000,bark:'#b3ab98',limbs:6},
      fig:{trunk:2.2,girth:.4,spread:4.4,rise:3.4,leaf:['#4f6b3a','#5f7a46','#6b8650','#44603a'],card:.17,n:1000,bark:'#8a7a63',limbs:7},
      fruit:{trunk:1.1,girth:.14,spread:2.0,rise:1.8,leaf:['#5f8040','#6d8c48','#587a3c'],card:.12,n:600,bark:'#6c5a48',limbs:5},
/*mh-regional-trees-end*/
      sycamore:{trunk:2.0,girth:.24,spread:3.0,rise:3.0,leaf:['#4f6b3a','#5f7a46','#6b8650','#44603a'],card:.15,n:900,bark:'#8a7a63',limbs:6},
      olive:{trunk:1.3,girth:.2,spread:2.1,rise:2.4,leaf:['#7d8a63','#8a9670','#a3ad8a','#6c7a56'],card:.11,n:820,bark:'#6f6656',limbs:5,twist:1},
      tamarisk:{trunk:1.1,girth:.13,spread:1.7,rise:3.0,leaf:['#7b8460','#8a936d','#6d7755','#96a07c'],card:.18,n:600,bark:'#6a5a44',limbs:5,weep:1},
      acacia:{trunk:2.1,girth:.18,spread:3.2,rise:1.5,leaf:['#66784a','#73844f','#5b6c43'],card:.11,n:820,bark:'#5e5142',limbs:6,flatTop:1}
    };
    M.tree=(x,z,kind,seed=0,s=1)=>{
      const T=TREES[kind]||TREES.sycamore,r=rng(seed*7.7+x*5.3+z*9.1),th=m(T.trunk)*s,ends=[];/*mh-regional-spire*/
      if(T.spire){ // a straight stem with the leaves about it: a column (cypress, poplar), a cone (juniper), tiers (cedar)
        const H=m(T.rise)*s,b0=m(T.trunk)*s,R0=m(T.spread)*s*.5,cone=T.spire>1;
        withMaterial(K_BARK,()=>tube([[x,0,z],[x,b0*.6,z],[x,b0+H*.92,z]],[m(T.girth)*s*1.2,m(T.girth)*s,m(T.girth)*s*.15],k=>shade(T.bark,.88+.05*k),{n:7,cap:false}));
        withMaterial(8,()=>{for(let i=0;i<T.n;i++){
          const t=cone?Math.pow(r(),1.45):r(),a=r()*TAU,prof=T.spire===1?Math.pow(Math.sin(Math.PI*Math.min(1,t*.93+.07)),.55):T.spire===2?(1-t)*.96+.04:((1-t)*.9+.06)*(.55+.45*Math.abs(Math.sin(t*Math.PI*3.5)));
          const rr=R0*prof*(.55+.45*Math.sqrt(r())),nx=Math.cos(a),nz=Math.sin(a),p=[x+nx*rr,b0+H*t,z+nz*rr],c=m(T.card)*s*(.7+.6*r()),g=shade(T.leaf[i%T.leaf.length],.76+.4*r());
          const A=[p[0]+nz*c*.5,p[1],p[2]-nx*c*.5],B=[p[0]-nz*c*.5,p[1]+(r()-.5)*c*.3,p[2]+nx*c*.5],D=cone?[p[0]+nx*c*.95,p[1]-c*.28,p[2]+nz*c*.95]:[p[0]+nx*c*.15,p[1]+c*1.3,p[2]+nz*c*.15];
          flat(A,B,D,g,[nx,.4,nz]);flat(A,[p[0]-nx*c*.2,p[1]-c*(cone?-.3:.5),p[2]-nz*c*.2],B,shade(g,.88),[nx,.4,nz]);
        }});
        return;
      }
/*mh-regional-spire-end*/
      const lx=(r()-.5)*.12*s,lz=(r()-.5)*.12*s,head=[x+lx,th,z+lz];
      withMaterial(K_BARK,()=>{
        tube([[x,0,z],[x+lx*.1,th*.12,z+lz*.1],[x+lx*.3+(T.twist?.03:0),th*.5,z+lz*.3],[x+lx*.8,th*.85,z+lz*.8],head],[m(T.girth)*s*1.5,m(T.girth)*s*1.08,m(T.girth)*s,m(T.girth)*s*.9,m(T.girth)*s*.85],k=>shade(T.bark,.88+.05*k),{n:9,cap:false});
        for(let i=0;i<T.limbs;i++){
          const az=i*TAU/T.limbs+r()*.7,ca=Math.cos(az),sa=Math.sin(az),out=m(T.spread)*s*(.42+.2*r()),up=m(T.rise)*s*(T.flatTop?.75+.1*r():.35+.4*r());
          const mid=[head[0]+ca*out*.5,th+up*.6,head[2]+sa*out*.5],end=[head[0]+ca*out,th+up,head[2]+sa*out];
          tube([head,mid,end],[m(T.girth)*s*.55,m(T.girth)*s*.34,m(T.girth)*s*.16],shade(T.bark,.95),{n:6,cap:false});ends.push(end);
          for(let j=0;j<2;j++){const a2=az+(j?.8:-.8)+r()*.3,e2=[mid[0]+Math.cos(a2)*out*.55,mid[1]+up*(T.flatTop?.42:.3+.3*r()),mid[2]+Math.sin(a2)*out*.55];tube([mid,e2],[m(T.girth)*s*.26,m(T.girth)*s*.1],shade(T.bark,.9),{n:5,cap:false});ends.push(e2);}
        }
        ends.push([head[0],th+m(T.rise)*s*(T.flatTop?.85:1),head[2]]);
      });
      withMaterial(8,()=>{
        const R=m(T.spread)*s*.3,c0=[head[0],th+m(T.rise)*s*.5,head[2]];
        for(let i=0;i<T.n;i++){
          const e=ends[i%ends.length];let a=r()*TAU,b=Math.acos(2*r()-1),rr=R*Math.cbrt(r())*(T.flatTop?1.25:1);
          const p=[e[0]+Math.sin(b)*Math.cos(a)*rr,e[1]+Math.cos(b)*rr*(T.flatTop?.28:.8),e[2]+Math.sin(b)*Math.sin(a)*rr];
          let nx=p[0]-c0[0],ny=p[1]-c0[1]+R*.6,nz=p[2]-c0[2];const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;
          const c=m(T.card)*s*(.7+.6*r()),t1=[-nz,0,nx],tl=Math.hypot(t1[0],t1[2])||1;t1[0]/=tl;t1[2]/=tl;
          const t2=T.weep?[nx*.25,-1,nz*.25]:[ny*t1[2],nz*t1[0]-nx*t1[2],-ny*t1[0]],w=T.weep?.32:1,g=shade(T.leaf[i%T.leaf.length],.82+.36*r());
          const A=[p[0]-t1[0]*c*.5*w,p[1],p[2]-t1[2]*c*.5*w],B=[p[0]+t1[0]*c*.5*w,p[1]+(r()-.5)*c*.3,p[2]+t1[2]*c*.5*w],C=[p[0]+t2[0]*c*(T.weep?1.5:.9)+nx*c*.2,p[1]+t2[1]*c*(T.weep?1.5:.9),p[2]+t2[2]*c*(T.weep?1.5:.9)+nz*c*.2],D=[p[0]-t2[0]*c*.5,p[1]-t2[1]*c*.5,p[2]-t2[2]*c*.5];
          flat(A,B,C,g,[nx,ny,nz]);if(!T.weep)flat(A,D,B,shade(g,.9),[nx,ny,nz]);
        }
      });
    };
    // A wooden chest of planks with battens and rope handles (w, h, d in tiles).
    M.chest=(x,z,w=.58,h=.43,d=.53,y=.025)=>{
      withMaterial(5,()=>{const n=5;for(let i=0;i<n;i++){const c=['#8b7250','#84694a','#917855','#7f6647','#8a7050'][i];box(x-w/2+(i+.5)*w/n,y,z,w/n-.004,h,d,c);box(x-w/2+(i+.5)*w/n,y+h,z,w/n-.006,m(.04),d+.02,hex(shade(c,1.12)));}
        for(const sz of [-1,1])for(const yy of [.06,h-.08])box(x,y+yy,z+sz*(d/2+.006),w+.012,m(.07),.012,'#6b563b');for(const sx of [-1,1])box(x+sx*(w/2-.03),y,z+d/2+.008,m(.07),h,.012,'#6b563b');});
      withMaterial(K_FIBRE,()=>{for(const sx of [-1,1]){const pts=[];for(let i=0;i<=6;i++){const t=i/6;pts.push([x+sx*(w/2+.006+.03*Math.sin(t*Math.PI)),y+h*.62-.05*Math.sin(t*Math.PI),z-.09+.18*t]);}tube(pts,m(.014),'#a3946e',{n:4,cap:false});}});
    };
    // A shallow basketry tray with flat loaves of bread.
    M.tray=(x,z,y=.025,s=1)=>{withMaterial(K_FIBRE,()=>turn(x,y,z,[[.3,0],[.42,.03],[.46,.09],[.45,.1],[.4,.045],[0,.035]].map(([r,h])=>[m(r)*s,m(h)*s]),(k)=>k>=3?'#9c8656':'#b39a68',{n:18,wob:.012}));
      for(let i=0;i<5;i++){const a=i*TAU/5;loaf(x+Math.cos(a)*m(.2)*s,y+m(.04)*s,z+Math.sin(a)*m(.2)*s,1.25*s,i);}loaf(x,y+m(.075)*s,z,1.25*s,7);};
    // The furnishings of the street scenes (detailProp): true when the object has been made here.
    M.prop=(f,p)=>{
      const x=f.x,z=f.y,s=f.scale||1,by=f.baseY||0,st=triangles.length,id=String(f.id||''),clay=id.includes('dura_glazedjar')?'#6d9174':'#ac7752',h=hash(x*3.1,z*1.7);
      if(f.kind==='pottery'){M.jar(x,.025,z,1.1,clay);M.jar(x+.23,.02,z+.18,.58,'#c0966a');if(h>.5)vessel(x-.2,.02,z+.2,'bowl','#b5714a',{s:1.3});}
      else if(f.kind==='amphora'){M.jar(x,.025,z,1.55,clay);M.jar(x-.19,.025,z+.07,1.5,shade(col(clay),.94));M.jar(x+.23,.02,z+.18,.58,'#c0966a');}
      else if(f.kind==='tray')M.tray(x,z);
      else if(f.kind==='basket'){basket(x,.025,z,1.7,{handles:true,stripe:true,fill:h>.5?['#c9b06a',.05,.03]:['#5b2f1c',.08,.1]});basket(x+.3,.025,z+.14,.9,{fill:['#a5542e',.05,.03]});}
      else if(f.kind==='oven')M.oven(x,z,1.4,.02);
      else if(f.kind==='rope')M.rope(x,z,1.1);
      else if(f.kind==='well')M.well(x,z,1.05,p.stone,.02);
      else if(f.kind==='reedmat')M.mat(x,z,.77,.9);
      else if(f.kind==='crate'){M.chest(x,z);if(h>.4)sack(x+.42,.02,z+.1,.9,'#b39f78',h*9);}
      else return false;
      if(s!==1||by)for(let j=st;j<triangles.length;j+=10){triangles[j]=x+(triangles[j]-x)*s;triangles[j+1]=triangles[j+1]*s+by;triangles[j+2]=z+(triangles[j+2]-z)*s;}
      return true;
    };
    M.canopy=(x,y,z,w,d,tone)=>{const st=triangles.length;M.stall(x,z,w,d*.55,tone,1,x+z);if(y>.03)xf(st,{dy:y});};
    // Street life of the city maps (townLife), the same places as before: stalls, ovens and water jars at the doors,
    // washing, animals (handed to the engine, which moves them) and the shade trees of the country.
    M.townLife=(zone,p)=>{
      const th=zone.theme||'',egypt=/egypt|alexandria|redsea/.test(th)||['egypt','alexandria'].includes(p.mode),levant=/levant/.test(th),meso=/mesopotamia/.test(th),desert=/desert|arabia/.test(th)||p.mode==='oasis';
      let s=[...zone.id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
      const taken=new Set([...(zone.landmarks||[]),...(zone.npcs||[]),...(zone.districtDoors||[]),...(zone.specialDoors||[]),zone.innDoor,zone.houseDoor].filter(Boolean).map(q=>q.x+','+q.y));
      const at=(x,y)=>zone.grid[y]?.[x]||'',isHouse=c=>'#BMHC'.includes(c)&&c!=='',free=c=>'.SG'.includes(c)&&c!=='';
      const fronts=[],opens=[],greens=[];
      for(let y=1;y<10;y++)for(let x=1;x<15;x++){
        const c=at(x,y);if(!free(c)||taken.has(x+','+y))continue;
        if(isHouse(at(x,y-1)))fronts.push({x,y});else if(c==='G')greens.push({x,y});else opens.push({x,y});
      }
      const pick=(list)=>list.length?list.splice(Math.floor(rnd()*list.length),1)[0]:null;
      const cloth=egypt?['#c9b48a','#9c4f3a','#ecdfc4','#4f6f7a']:meso?['#7d3b32','#c7a46c','#3f5b6e','#e2d3b4']:['#a8483a','#d8c9a4','#56707a','#8a6d3a'];
      const spots=window.__mhAnimalSpots&&window.__mhAnimalSpots[zone.id],put=(x,z,kind,dir,extra)=>{if(spots)spots.push({x,z,kind,dir,s:m(1),...extra});};
      const byPath=fronts.slice().sort((a,b)=>Math.abs(a.x-7.5)-Math.abs(b.x-7.5)+(rnd()-.5)*3);
      for(let k=0;k<Math.min(3,byPath.length);k++){const f=byPath[k];fronts.splice(fronts.indexOf(f),1);M.stall(f.x,f.y-.18,.84,.44,cloth[k%cloth.length],k%3,k+s%7);}
      for(let k=0;k<Math.min(4,fronts.length);k++){
        const f=pick(fronts);if(!f)break;const x=f.x+(rnd()<.5?-.32:.32),z=f.y-.3;
        if(k%2===0){M.oven(x,z,.8);withMaterial(K_BARK,()=>{for(let i=0;i<5;i++)tube([[x+.2,m(.03+i*.03),z-.1+i*.012],[x+.2+(i%2?.03:-.02),m(.05+i*.03),z+.16]],m(.014),'#6b5a44',{n:4});});}
        else{vessel(x,.01,z,'water','#a06a48',{s:1.05});vessel(x+.17,.01,z+.09,'jug','#b08661',{s:1.1});vessel(x+.02,m(.63),z,'bowl','#b5714a',{s:.75,n:12});}
      }
      for(let k=0;k<Math.min(2,fronts.length);k++){const f=pick(fronts);if(!f)break;M.washing(f.x,f.y-.36,.86,[cloth[k%4],cloth[(k+1)%4],cloth[(k+2)%4]],k+s%5);}
      const nAn=Math.min(opens.length,desert||meso||levant?3:2);
      for(let k=0;k<nAn;k++){const o=pick(opens);if(!o)break;const ax=o.x+(rnd()<.5?-.3:.3),az=o.y+(rnd()<.5?-.28:.28),camel=(desert||meso||zone.id==='palmyra')&&k===0,dir=rnd()<.5?1:-1;
        if(spots)put(ax,az,camel?'camel':'donkey',dir);
        else withMaterial(6,()=>box(ax,0,az,.4,.5,.2,'#8a7d6e'));}
      if(opens.length&&!meso){const o=pick(opens);for(let i=0;i<3;i++)put(o.x-.25+i*.22,o.y+.3-(i%2)*.12,i===1?'goat':'sheep',i%2?1:-1);}
      for(let k=0;k<Math.min(3,greens.length);k++){
        const g=pick(greens);if(!g)break;const x=g.x+(rnd()<.5?-.28:.28),z=g.y+(rnd()<.5?-.28:.28);
        M.tree(x,z,(window.MH_REGION&&window.MH_REGION.gridTree(zone,k+s%11))||(levant?'olive':meso?'tamarisk':desert?'acacia':'sycamore'),k+s%11);
      }
      // Small creatures of a street: hens scratching by a door, a dog in the shade, in Egypt a cat.
      const near=(list,n)=>list.slice(0,n),yards=fronts.length?near(fronts,2):near(opens,1);
      for(const f of yards){const hx=f.x+(rnd()-.5)*.5,hz=f.y-.05+rnd()*.25;for(let i=0;i<3;i++)put(hx+(rnd()-.5)*.35,hz+(rnd()-.5)*.25,'hen',rnd()<.5?1:-1,{yaw:rnd()*TAU,cock:i===0&&rnd()<.5});}
      if(opens.length){const o=pick(opens);put(o.x+(rnd()-.5)*.5,o.y+(rnd()-.5)*.4,'dog',rnd()<.5?1:-1,{yaw:rnd()*TAU,lying:rnd()<.6});}
      if(egypt){const f=fronts[fronts.length-1]||opens[opens.length-1];if(f)put(f.x+.34,f.y-.33,'cat',1,{yaw:rnd()*TAU,sitting:true});}
    };
    // ---- House fittings -----------------------------------------------------------------------------------------
    // A door leaf of upright planks held by two battens, standing in the doorway (shut, ajar or nearly open).
    M.door=(dx,base,front,dw,dh,seed)=>withMaterial(5,()=>{
      const f=seed<.3?1:seed<.75?.52:.2,lw=dw*f,x0=dx-dw/2,np=Math.max(1,Math.round(4*f));
      for(let i=0;i<np;i++)box(x0+(i+.5)*lw/np,base+.03,front+.02,lw/np-.004,dh*.96,.014,['#6a5a44','#5f503c','#716049','#665640'][i%4]);
      for(const yy of [.2,.72])box(x0+lw/2,base+dh*yy,front+.029,lw-.01,m(.09),.008,'#584a37');
      if(f>.9)box(x0+lw*.86,base+dh*.48,front+.034,m(.05),m(.18),.008,'#3f372c'); // the bolt
    });
    // A rounded mud coping along the top of a parapet (cx, cz centre; w, d outer size; y its top).
    const coping=(cx,y,cz,w,d,kind,c)=>withMaterial(kind,()=>{const t=.035,hx=w/2-t,hz=d/2-t,pts=[[cx-hx,y,cz-hz],[cx+hx,y,cz-hz],[cx+hx,y,cz+hz],[cx-hx,y,cz+hz]];
      for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4],n=6,q=[];for(let k=0;k<=n;k++){const u=k/n;q.push([a[0]+(b[0]-a[0])*u,a[1]+.006*Math.sin(u*9+i*2+cx*5),a[2]+(b[2]-a[2])*u]);}tube(q,t*1.08,c,{n:6,cap:true,capShade:1});}});
    // What a mud-brick house carries besides its walls: round beam ends, the door, a rain spout with its stain,
    // soft copings, a bench by the door, now and then a ladder to the roof and bedding on it.
    M.houseExtras=h=>{
      const {x,z,base,seed,col:wc,p,w,d,n,terrace,ud,uz,roofY,front,kind,mud,alex,G,U,par,dw,dh,dx,big,wide,taper}=h,r=rng(seed*91.7+x*3.3+z*7.1),fz=terrace?uz+ud/2:front;
      M.door(dx,base,front,dw,dh,seed);
      if(mud){
        withMaterial(K_BARK,()=>{const k=big?7:4;for(let s=1;s<=n;s++){const top=s>1&&terrace,by=base+G+U*(s-1)-.045,ww=top?w*.975:w,zz=top?fz:front;
          for(let i=0;i<k;i++){const bx=x-ww/2+.1+i*(ww-.2)/(k-1)+(r()-.5)*.02;tube([[bx,by,zz-.03],[bx,by-.004,zz+.06+r()*.035]],m(.05+.018*r()),'#7a6650',{n:7,capShade:.7});}}});
        coping(x,roofY+par+.012,uz,w*.975*taper,ud*taper,kind,p.roof);
        if(terrace)coping(x,base+G+par+.012,z,w*.985,d*.985,kind,p.roof);
        // a spout of half a palm log throws the rain clear of the wall; below it the wall is stained
        const sx=x+w*(r()<.5?-.38:.4),sy=(terrace?base+G:roofY)+.03,sz=terrace?front:fz;
        withMaterial(K_BARK,()=>tube([[sx,sy,sz-.05],[sx,sy-.012,sz+.2]],m(.06),'#6e5a42',{n:6,flat:.55}));
        withMaterial(kind,()=>{for(let i=0;i<5;i++){const u=i/5,wd=.05*(1-u*.5);quad([sx-wd/2,sy-.05-u*.5,sz+.0035],[sx+wd/2,sy-.05-u*.5,sz+.0035],[sx+wd*.4,sy-.05-(u+.2)*.5,sz+.0035],[sx-wd*.4,sy-.05-(u+.2)*.5,sz+.0035],wc,.86+.1*u);}});
        if(seed<=.62&&r()<.6)withMaterial(kind,()=>{const bx=x+w*.25,bw=Math.min(.5,w*.42);box(bx,base,front+.085,bw,m(.4),.15,wc);box(bx,base+m(.4),front+.085,bw+.01,.008,.16,p.roof);});
        if(!alex&&r()<.3){const lx=x+w*.44,top=(terrace?base+G:roofY)+par,ft=front+.3;
          withMaterial(K_BARK,()=>{for(const sd of [-1,1])tube([[lx+sd*.045,base,ft],[lx+sd*.04,top+.12,front+.02]],m(.028),'#6b5236',{n:5});
            const nr=Math.floor((top-base)/m(.32));for(let i=1;i<=nr;i++){const u=i/(nr+1),yy=base+(top+.12-base)*u,zz=ft+(front+.02-ft)*u;tube([[lx-.05,yy,zz],[lx+.05,yy,zz]],m(.018),'#7a6448',{n:4});}});}
        if(r()<.45){const ry=(terrace?base+G:roofY)+.014,jz=terrace?z+ud/2+(d-ud)*.3:uz;M.mat(x-.2*wide,jz,.3,.45,ry,'#b09a6e');withMaterial(K_CLOTH,()=>ball(x-.2*wide,ry+m(.06),jz-.17,m(.2),m(.07),m(.1),'#9c4f3a',{n:8,rows:4,lump:.05,seed}));}
      }
    };
    // The reading table that marks a source to be read: a table of planks on a reed mat, with a roll laid open, a
    // closed roll, a writing tablet and an inkpot. The sheets are blank: no invented text is shown.
    M.desk=(x,z)=>{
      M.mat(x,z,.9,.88,.014,'#a8946b');
      const ty=.43;
      withMaterial(5,()=>{for(const sx of [-1,1])for(const sz of [-1,1])tube([[x+sx*.31,.014,z+sz*.19],[x+sx*.3,ty,z+sz*.18]],[m(.045),m(.035)],'#7d6040',{n:6});
        for(const sz of [-1,1])box(x,ty*.42,z+sz*.185,.6,m(.045),m(.03),'#73583a');for(const sx of [-1,1])box(x+sx*.305,ty*.42,z,m(.03),m(.045),.36,'#73583a');
        for(let i=0;i<3;i++)box(x,ty,z-.17+i*.17,.76,m(.04),.165,['#a98253','#9e784c','#b08a5a'][i]);});
      const top=ty+m(.04)+.002,pap='#e6cf9c';
      withMaterial(K_CLOTH,()=>{const P=[];for(let j=0;j<=1;j++){P.push([]);for(let i=0;i<=8;i++){const u=i/8;P[j].push([x-.27+u*.3,top+.003+.004*Math.sin(u*Math.PI),z-.12+j*.24]);}}sheet(P,pap,{back:'#d9c08a'});
        for(const ex of [-.275,.035])tube([[x+ex,top+.014,z-.125],[x+ex,top+.014,z+.125]],.014,(k)=>pap,{n:8,capShade:.8});
        tube([[x+.13,top+.016,z-.13],[x+.2,top+.016,z+.1]],.016,'#dcc18c',{n:8,capShade:.75});});
      withMaterial(5,()=>{box(x+.27,top,z+.08,.14,.012,.2,'#6b4f33');box(x+.27,top+.012,z+.08,.115,.003,.175,'#2e2a26');});
      vessel(x+.3,top,z-.13,'cookpot','#5a4a3c',{s:.3,n:10,wob:0});
      withMaterial(K_BARK,()=>tube([[x+.2,top+.008,z-.17],[x+.33,top+.03,z-.1]],.004,'#b59b62',{n:4}));
      return .69;
    };
    // The makers above, for the architecture that follows (real-buildings.js).
    M._={tri,flat,xf,turn,tube,ball,sheet,col,shade,hex,rng,hash,m,TAU,K_CLAY,K_CLOTH,K_FIBRE,K_PALM,K_BARK};
    return M;
  })();
/*mh-real-end*/
/*mh-bld*/
  // ---- Architecture for the 3D field (2026-12-08) ------------------------------------------------------------------
  // The buildings of the single towns are put together from a few shared pieces: cones for everything round, columns,
  // arches, domes, vaults, boulders. For the 3D engine these pieces are made here with their own normals, so that a
  // shaft is round and a vault is curved instead of faceted; the flat renderer keeps the old pieces.
  // - cone(): everything of seven or more sides is turned smooth, with as many sides as its size needs.
  // - column(): a plinth, a base with a torus, a shaft with entasis, a necking, an echinus and an abacus.
  // - realColumn() (the great colonnades, 9.5 m): Attic base, plain shaft with entasis, a Corinthian capital with two
  //   rows of acanthus and corner volutes, and the console for a statue. The carving is suggested, not copied from a
  //   particular capital.
  // - Egyptian temple masonry (realF): a torus roll under the cornice and down the corners, and a cavetto cornice.
  // - rock(): boulders with rounded, uneven forms instead of five-sided pyramids.
  (()=>{
    const M=MR,{tri,turn,tube,ball,sheet,col,shade,rng,m,TAU}=M._,K_STONE=13;
    M.cone=(x,y,z,r,rt,h,color,seg,stretch,shift)=>{
      const big=Math.max(r,rt),n=Math.max(seg,big>.25?28:big>.06?18:12),c=col(color),sl=(r-rt)/(h||1e-6),up=[0,1,0];
      const P=(rad,ang,lv,off)=>[x+Math.cos(ang)*rad+off,lv,z+Math.sin(ang)*rad*stretch];
      const N=ang=>{const nx=Math.cos(ang),nz=Math.sin(ang)/stretch,L=Math.hypot(nx,sl,nz)||1;return [nx/L,sl/L,nz/L];};
      for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n,p=P(r,a,y,0),q=P(r,b,y,0),u=P(rt,a,y+h,shift),v=P(rt,b,y+h,shift),na=N(a),nb=N(b);
        tri(q,p,u,nb,na,na,c,c,c);tri(q,u,v,nb,na,nb,c,c,c);
        if(rt)tri([x+shift,y+h,z],v,u,up,up,up,c,c,c);}
      return true;
    };
    M.dome=(x,y,z,r,h,color)=>{const P=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push([r*Math.cos(a),h*Math.sin(a)]);}turn(x,y,z,P,color,{n:28});};
    M.rock=(x,z,seed,stone)=>withMaterial(9,()=>{const R=.32+seed*.16,H=.18+seed*.28,r=rng(seed*77+x*3+z*5);
      ball(x+seed*.03,0,z,R,H*1.15,R*.75,stone,{lat0:-.15,n:14,rows:8,lump:.16,seed:seed*20});
      ball(x+R*.6*(r()-.3),0,z+R*.45*(r()-.5),R*.55,H*.7,R*.5,shade(stone,.93),{lat0:-.15,n:10,rows:6,lump:.2,seed:seed*31+2});});
    M.column=(x,z,h,c,y=0)=>{box(x,y,z,.25,.06,.25,c);
      withMaterial(K_STONE,()=>{turn(x,y+.06,z,[[.105,0],[.118,.012],[.105,.026],[.098,.034],[.094,.04]],c,{n:20});
        const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([.091-.013*t*t+.004*Math.sin(t*Math.PI),.1+(h-.26)*t]);}
        turn(x,y,z,P,c,{n:20});
        turn(x,y,z,[[.078,h-.16],[.086,h-.15],[.08,h-.14],[.085,h-.125],[.105,h-.085],[.125,h-.055],[.128,h-.04]],c,{n:20});});
      box(x,y+h-.04,z,.27,.05,.27,c);};
    M.bigColumn=(x,z,c,ox,oz)=>{const h=m(9.5),r=m(.475),pl=m(.3),bh=m(.36),y0=pl+bh,y1=h-m(1.2);
      box(x,0,z,r*2.75,pl,r*2.75,c);
      withMaterial(K_STONE,()=>{
        turn(x,pl,z,[[r*1.34,0],[r*1.42,bh*.14],[r*1.34,bh*.3],[r*1.2,bh*.36],[r*1.14,bh*.5],[r*1.2,bh*.64],[r*1.27,bh*.74],[r*1.2,bh*.9],[r*1.04,bh]],c,{n:24});
        const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push([r*(1-.14*t*t+.012*Math.sin(t*Math.PI)),y0+(y1-y0)*t]);}
        turn(x,0,z,P,k=>shade(c,.97+.03*((k>>1)%2)),{n:24});
        turn(x,0,z,[[r*.86,y1],[r*.93,y1+m(.03)],[r*.87,y1+m(.07)],[r*.84,y1+m(.1)],[r*.86,y1+m(.5)],[r*.98,y1+m(.85)],[r*1.2,y1+m(1.02)]],c,{n:24});
        for(let tier=0;tier<2;tier++)for(let i=0;i<8;i++){ // two rows of acanthus leaves, their tips turned down
          const a=(i+tier*.5)*TAU/8,ca=Math.cos(a),sa=Math.sin(a),yb=y1+m(.1+tier*.3),lh=m(.44),rr=r*(.87+tier*.02),w=r*.3,G=[];
          for(let j=0;j<=4;j++){const t=j/4,out=rr+r*(.03+.3*t*t*t),yy=yb+lh*t-(j===4?m(.07):0),hw=w*(1-.55*t);
            G.push([[x+ca*out-sa*hw,yy,z+sa*out+ca*hw],[x+ca*(out+r*.03),yy,z+sa*(out+r*.03)],[x+ca*out+sa*hw,yy,z+sa*out-ca*hw]]);}
          sheet(G,shade(c,tier?1:.93));}
        for(let i=0;i<4;i++){const a=(i+.5)*TAU/4,ca=Math.cos(a),sa=Math.sin(a),pts=[]; // the volutes at the corners
          for(let j=0;j<=10;j++){const t=j/10,ang=t*4.4,rad=m(.13)*(1-t*.75),o=r*1.36+Math.cos(ang)*rad-m(.13);pts.push([x+ca*o,y1+m(.86)+Math.sin(ang)*rad,z+sa*o]);}
          tube(pts,m(.035),c,{n:5});}
      });
      box(x,h-m(.17),z,r*2.75,m(.16),r*2.75,c);
      box(x+ox*r*1.15,m(6.2),z+oz*r*1.15,ox?r*1.1:r*1.3,m(.5),oz?r*1.1:r*1.3,c);
      box(x+ox*r*1.25,m(6.05),z+oz*r*1.25,ox?r*.8:r*1.05,m(.15),oz?r*.8:r*1.05,c);
    };
    M.arch=(x,z,w,h,d,color)=>{const r=w*.38,spring=h*.5,roof=h+.12,front=z+d/2,back=z-d/2,n=28,sf=col('#a7805c');
      for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n,ax=x+r*Math.cos(a),bx=x+r*Math.cos(b),ay=spring+r*Math.sin(a),by=spring+r*Math.sin(b);
        quad([ax,ay,front],[bx,by,front],[bx,roof,front],[ax,roof,front],color,(i%2?.97:1));
        quad([bx,by,back],[ax,ay,back],[ax,roof,back],[bx,roof,back],color);
        const na=[-Math.cos(a),-Math.sin(a),0],nb=[-Math.cos(b),-Math.sin(b),0];
        tri([ax,ay,back],[bx,by,back],[bx,by,front],na,nb,nb,sf,sf,sf);tri([ax,ay,back],[bx,by,front],[ax,ay,front],na,nb,na,sf,sf,sf);}
      for(const sign of [-1,1])box(x+sign*(r+w/2)/2,0,z,w/2-r,roof,d,color);
      box(x,roof,z,w+.06,.08,d+.06,color);};
    M.vault=(x,y,z,w,d,h,color)=>withMaterial(6,()=>{const n=18,P=[[],[]];
      for(let i=0;i<=n;i++){const a=Math.PI*i/n,px=x+Math.cos(a)*w*.5,py=y+Math.sin(a)*h;P[0].push([px,py,z-d*.5]);P[1].push([px,py,z+d*.5]);
        if(i){const q=Math.PI*(i-1)/n,qx=x+Math.cos(q)*w*.5,qy=y+Math.sin(q)*h;face([x,y,z+d*.5],[qx,qy,z+d*.5],[px,py,z+d*.5],color);face([x,y,z-d*.5],[px,py,z-d*.5],[qx,qy,z-d*.5],color);}}
      sheet(P,color);});
    // The crown of Egyptian temple masonry: the torus roll and the hollow cornice above it. w: width of the block at
    // the ground, taper: its width at the top as a part of that, H: height of the wall.
    M.cavetto=(x,H,z,w,taper,stone,trim)=>{const hw=w*taper/2,ch=m(.8),tor=m(.1),out=m(.36),ring=[[-1,-1],[1,-1],[1,1],[-1,1]];
      withMaterial(K_STONE,()=>{
        for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4];
          tube([[x+a[0]*hw,H-tor,z+a[1]*hw],[x+b[0]*hw,H-tor,z+b[1]*hw]],tor,trim,{n:8});
          tube([[x+a[0]*w/2,0,z+a[1]*w/2],[x+a[0]*hw,H-tor,z+a[1]*hw]],tor*.8,stone,{n:6});
          const G=[];for(let j=0;j<=7;j++){const t=j/7*Math.PI/2,o=hw+out*(1-Math.cos(t)),yy=H+ch*.84*Math.sin(t);G.push([[x+a[0]*o,yy,z+a[1]*o],[x+b[0]*o,yy,z+b[1]*o]]);}
          sheet(G,(j)=>shade(stone,.94+.012*j));}
      });
      box(x,H+ch*.84,z,2*(hw+out),ch*.16,2*(hw+out),trim);
    };
  })();
/*mh-bld-end*/
/*mh-way*/
  // ---- Ships and roads after the record (2026-12-08) -------------------------------------------------------------
  // For the 3D field (window.__mh3dMesh) the sea-going ships, the harbour boats and the roads between the towns are
  // built here. Measures are in metres in a ship's own frame (+X to the bow, +Y up, +Z to starboard) and are turned
  // into tiles (1 tile = 1.85 m) when the ship is set in the map. The flat/2D renderer keeps its light models.
  //
  // SHIPS. What is recorded, and what is estimated:
  // - Rig: one mast with a loose-footed square sail shortened by brails that run through rings sewn to the sail, and
  //   a small foresail (artemon) on a mast raked over the bow. Brail rings of wood and horn (27-90 mm, two holes),
  //   a deadeye with three holes (214 x 144 x 55 mm), sheaves, and cotton sailcloth strengthened with bands of
  //   webbing set upright, level or both come from Myos Hormos and Berenike, 1st century BC to 3rd century AD
  //   (Whitewright 2007, IJNA 36.2; Whitewright 2018, HEROM 6.2; Wild & Wild 2001, IJNA 30.2). The earliest firmly
  //   dated picture of a lateen/settee sail is of the 2nd century AD, and the square sail stays the usual rig of
  //   pictures into the 7th century (Whitewright, Sailing and Sailing Rigs in the Ancient Mediterranean): the ships
  //   here are square-rigged.
  // - Hull: planks joined edge to edge with pegged mortises and tenons (planks of teak or blackwood from Myos Hormos:
  //   Whitewright 2018). Two side rudders, one on each quarter, each in a protecting "wing"; a deck and a bulwark:
  //   Laurons 2, end of the 2nd century AD, about 15-16 x 5 m (Gassend, Liou & Ximenes 1984, Archaeonautica 4;
  //   Jezegou, Paul & Gassend 2020, Patrimoines du Sud 12). A large freighter: Madrague de Giens, about 40 x 9 m and
  //   400 t (1st century BC; Tchernia, Pomey & Hesnard 1978).
  // - Estimated here: the lines of each hull (a full "round ship" drawn round the deck the map lets one walk on, so
  //   the length and beam follow the map, not a wreck), the height of mast and yard, the number and run of stays,
  //   shrouds, lifts and braces, the goose-necked sternpost (after reliefs, simplified), the anchors, the towed boat,
  //   and every colour. No cabin stands on the after deck, so that the deck stays open to walk on.
  // - The river and harbour boats are a general small planked boat with a short mast and a furled square sail; no
  //   particular find is copied.
  //
  // ROADS. Each road between towns is drawn after its kind (the table ROADS below):
  // - strata: a paved carriageway with kerbs. Only the Via Nova Traiana, whose milestones say that Trajan "opened and
  //   paved" it (aperuit et stravit, CIL III 14149; AD 111-114). Its width here (about 6 m) and the pattern of the
  //   paving are estimates. Its milestones stand in a group, as they still do along the road.
  // - glareata: a metalled road of rammed gravel between kerb stones, about 12 Roman feet (3.6 m) wide, the common
  //   width of a public road in the country; one milestone (a plain column on a square foot, about 1.9 m; the form is
  //   the usual one, the sizes are estimates). Used for the public roads of the Roman provinces. That a given stretch
  //   was metalled is assumed, not recorded.
  // - cleared: the Roman roads of the Eastern Desert of Egypt. Not paved: the surface was cleared of stones, which
  //   were pushed to the edges into windrows, and cairns (mostly about 0.55-0.70 m across) line both sides; no
  //   milestones (Via Hadriana: Sidebotham & Zitterkopf 1997, BIFAO 97; Berenike roads: Sidebotham 1995, Expedition
  //   37.2). The cleared tracks were 9.7 to 30 m wide; here the cleared ground is as wide as the map leaves room
  //   (up to about 9 m).
  // - earth: the roads of the Nile valley and the Tigris plain, a trodden track of river silt (an estimate).
  // - trail: carava
... 635149 bytes omitted ...
1],[4.55,3.52,1.74,1.67],[2.52,7.52,1.73,1.72]]){
   rect(x-w/2,y-h/2,w,h,'#bf9e76');
   rect(x-w/2+.13,y-h/2+.13,w-.26,h-.26,'#d1ba90');
  }
  for(let j=0;j<7;j++)oval(5.43,.76+j*.54,.15,.15,'#aa855e');
  hull(13.54,7.18,.24,.92);
 }else if(landing){
  for(const [x,y,w,d] of [[12.87,2.76,1.43,1.60],[12.93,6.86,1.58,1.35]]){
   rect(x-w/2,y-d/2,w,d,'#a18661');
   for(let j=1;j<8;j++)line(x-w/2,y-d/2+d*j/8,x+w/2,y-d/2+d*j/8,'#826c4e',.023);
  }
  hull(13.91,2.78,.32,1.18);hull(14.20,7.15,.28,1.05);
 }else{
  for(const y of [4.32,4.58])line(3.8,y,11.8,y,'#a5815b',.12);
  oval(4,3,.39,.39,'#a58762');oval(4,3,.26,.26,'#5c594b');
  oval(3,7,.46,.46,'#ae7854');oval(3,7,.15,.15,'#675141');
 }
 ctx.restore();
}

function paintDuraPlan(ctx,zone){
 if(zone.id!=='dura'&&zone.id!=='dura_synagogue_hall')return;
 ctx.save();ctx.scale(TILE,TILE);ctx.translate(.5,.5);
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 const line=(pts,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()};
 if(zone.id==='dura'){
  ctx.save();ctx.translate(-1.55,0);
  for(const s of [-1,1]){
   const z=6+s*.95;rect(1.01,z-.49,2.29,.98,'#b7a080');rect(1.08,z-.42,2.15,.84,'#cebb98');
   for(let j=0;j<6;j++)line([[1.11+j*.40,z-.49],[1.11+j*.40,z-.38]],'#8d785f',.033);
  }
  for(const x of [1.04,2.11,3.24])line([[x,5.54],[x,6.46]],'#a28d72',.08);
  ctx.restore();
  for(const [y1,y2] of [[-.5,1.30],[3.08,10.48]]){
    const pts=Array.from({length:24},(_,i)=>[13.64+Math.cos(i*.69)*.084,y1+(y2-y1)*i/23]);
    for(const [offset,col,w] of [[.51,'#7d8a79',.29],[.33,'#a59173',.19],[.18,'#c4aa83',.15],[0,'#e2cba6',.09]])line(pts.map(([x,y])=>[x+offset,y]),col,w);
  }
 }else{
  rect(.49,.5,.19,9,'#a96c55');rect(.48,4.49,.42,1.08,'#b48b68');rect(.74,4.64,.10,.75,'#71534a');
  rect(.5,1.02,.13,1.61,'#a65d43');for(const z of [.68,9.19])rect(.55,z,4.9,.18,'#b29b81');
 }
 ctx.restore();
}

function paintSceneDetails(ctx,zone){
 if(zone.id==='w_carthage_cothon'||zone.id==='w_carthage_thermae'){
   ctx.save();ctx.scale(TILE,TILE);ctx.lineWidth=.07;
   for(const [d,fill,stroke] of carthageSurveyPlan(zone)){const v=new Path2D(d);if(fill!=='none'){ctx.fillStyle=fill;ctx.fill(v);}ctx.strokeStyle=stroke;ctx.stroke(v);}
   ctx.restore();
 }

 paintDuraPlan(ctx,zone);
 paintTigrisPlan(ctx,zone);
 const S=TILE,city=zone.parentCity||zone.cityNodeId||zone.id,stone=['dura','palmyra','alexandria','elephantine','narmouthis'].includes(city);
 const ink='#65543d',wood='#997a50',pale='#d7c59b',clay='#b17951',rock=stone?'#b9af94':'#ba9c73',accent=['ctesiphon','kirkuk'].includes(city)?'#7c8c78':['kellis','myoshormos'].includes(city)?'#a6714e':'#7a8d88';
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},line=(x,y,a,b,c,w=1)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()},oval=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill()},poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 const pot=(x,y,r=13)=>{oval(x+4,y+5,r,r*.41,'#273a3138');oval(x,y,r,r*.89,'#8d5e41');oval(x-2,y-3,r*.8,r*.75,clay);oval(x,y-r*.59,r*.41,r*.24,'#d4a577');oval(x,y-r*.59,r*.29,r*.14,'#564a34');line(x-r*.46,y-2,x-r*.30,y+5,'#d9ac7b',2)};
 if(zone.id==='alexandria'||zone.id==='district_alexandria_harbour'){
   const city=zone.id==='alexandria', base=city?4.0:3.0;
   const points=city?[[.7,1.5],[2.3,.9],[5.1,.93],[8.5,.72],[11.4,-.20],[12.3,.18],[11.7,1.54],[9.4,1.94],[6.5,1.9],[4.2,2.02],[2.0,1.83]]:[];
   if(city){
     poly(points.map(([x,y])=>[x*S,y*S]),'#c6bb9c');
     const x=11.97*S,y=.55*S;
     rect(x-.28*S,y-.28*S,.56*S,.56*S,'#94856e');rect(x-.21*S,y-.23*S,.42*S,.42*S,'#e5d9bb');
     oval(x,y-.03*S,.13*S,.13*S,'#b2a58e');
   }
   line((city?0:3)*S,base*S,(city?14.4:12.9)*S,base*S,'#a99f82',3);
   const from=city?1.92:0, to=base;
   rect(6.12*S,from*S,.76*S,(to-from)*S,'#c6b899');
   for(const z of city?[2.50,3.48]:[.7,1.52]){
     rect(6.12*S,(z-.13)*S,.76*S,.26*S,'#a9926a');
     line(6.12*S,(z-.13)*S,6.88*S,(z-.13)*S,'#81755d',1.6);
   }
 }
 const props=[...sceneDetails(zone),...(zone.landmarks||[]).filter(l=>l.model==='detail').map(l=>({id:l.id,kind:l.propKind,x:l.x+(l.propOffsetX||0),y:l.y+(l.propOffsetY||0),scale:l.detailScale||.85}))];
 for(const f of props){ctx.save();ctx.translate((f.x+.5)*S,(f.y+.5)*S);const scale=(f.scale||1)*S/80;ctx.scale(scale,scale);oval(5,18,24,8,'#213c3433');
  if(f.kind==='pottery'||f.kind==='amphora'){
   if(f.kind==='pottery'){pot(-8,3,15);pot(14,12,10);}
   else{const glazed=String(f.id||'').includes('dura_glazedjar');oval(1,5,14,22,glazed?'#4e7562':'#966b49');oval(-2,1,10,19,glazed?'#789e7e':'#bd8b5f');rect(-5,-25,10,12,glazed?'#6c9474':'#ac7d53');oval(0,-25,7,3,glazed?'#afc49c':'#dbb382');oval(0,-25,4,1.5,'#5a4f38');for(const sign of [-1,1]){ctx.strokeStyle=glazed?'#92b08b':'#c09968';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(sign*12,-10,5,10,0,0,Math.PI*2);ctx.stroke();}pot(19,16,8);}
  }else if(f.kind==='basket'){
   oval(0,5,21,19,'#8b7650');oval(0,-4,22,13,'#c4ab75');oval(0,-5,17,9,'#776749');for(let j=0;j<5;j++)line(-16,-1+j*4,16,-1+j*4,j%2?'#bfa673':'#9e875b',1.5);for(let j=0;j<7;j++)line(-16+j*5,2,-14+j*4.5,18,'#d0b882',1);
  }else if(f.kind==='loom'){
   for(const x of [-25,25]){rect(x,-35,5,64,'#67553a');line(x+1,-35,x+1,28,'#c4a572',1.5)}rect(-28,-34,61,6,wood);rect(-24,-24,48,39,accent);for(let j=0;j<12;j++)line(-22+j*4,-27,-22+j*4,23,pale,1);for(let j=0;j<9;j++)line(-23,-21+j*4,23,-21+j*4,j%2?'#aa9571':'#596c61',1);for(let j=0;j<6;j++)oval(-20+j*8,25,3,5,clay);rect(-29,29,62,5,wood);
  }else if(f.kind==='oven'){
   oval(2,12,30,18,'#84694d');oval(0,0,29,26,'#b38960');oval(-5,-6,22,19,'#c39c70');oval(0,9,12,12,'#514536');rect(-12,10,24,11,'#433f32');rect(-20,21,40,5,rock);line(-18,-9,-8,-18,'#d7b283',2);
  }else if(f.kind==='lamp'){
   const glow=ctx.createRadialGradient(0,0,2,0,0,36);glow.addColorStop(0,'#f1be5a69');glow.addColorStop(1,'#efb14e00');oval(0,0,36,36,glow);oval(0,7,15,9,clay);oval(0,5,8,5,'#6f543b');poly([[8,4],[21,3],[18,10],[7,12]],'#c59462');oval(18,0,3,7,'#ffe0a0');oval(18,1,1,4,'#fff4ca');
  }else if(f.kind==='rope'){
   for(let j=0;j<5;j++){ctx.strokeStyle=j%2?'#c7b186':'#877759';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,3,21-j*3.3,13-j*1.8,-.2,.1,Math.PI*2);ctx.stroke();}line(17,10,29,18,'#af9872',2);
  }else if(f.kind==='net'){
   poly([[-26,-20],[28,-16],[24,23],[-30,18]],'#a7966b21');for(let j=0;j<8;j++){line(-26+j*7,-20,-30+j*7,18,'#c8b690',1);line(-29,-18+j*5,26,-14+j*5,'#847352',1)}for(const [x,y]of [[-27,-20],[26,-16],[24,23],[-29,18]])oval(x,y,3,3,'#d8c297');
  }else if(f.kind==='crate'){
   rect(-24,-15,51,41,'#6c5a3d');rect(-27,-23,50,40,'#a78b5d');for(let j=0;j<5;j++)line(-25+j*10,-21,-25+j*10,15,'#786442',1.5);for(const y of [-18,10])rect(-28,y,53,5,'#c4a56d');line(-23,-15,20,10,'#6c593c',3);
  }else if(f.kind==='well'){
   oval(2,13,29,18,'#807b64');oval(0,3,30,19,rock);oval(0,2,21,12,'#3e5b54');oval(0,3,14,7,'#264a49');for(let j=0;j<6;j++){const a=Math.PI+j*Math.PI/5;line(Math.cos(a)*22,3+Math.sin(a)*13,Math.cos(a)*29,3+Math.sin(a)*18,'#e0cfab',1)}for(const x of [-29,29])rect(x,-37,4,46,wood);rect(-32,-38,67,5,pale);line(1,-34,1,6,'#c8b280',1.5);rect(-4,-33,10,6,ink);
  }else if(f.kind==='drain'){
   rect(-31,-12,63,26,rock);rect(-28,-7,57,15,'#585c4a');for(let j=0;j<7;j++)rect(-26+j*8,-11,3,25,'#ccb996');line(-30,-12,32,-12,'#e0d3b6',2);
  }else if(f.kind==='reedmat'){
   rect(-29,-31,58,65,'#b39b69');for(let j=0;j<16;j++)line(-28,-29+j*4,28,-29+j*4,j%2?'#d1bb87':'#9b865b',1);for(const x of [-26,26])line(x,-30,x,33,'#e0cea5',2);
  }else if(f.kind==='bench'){
   rect(-29,-3,58,22,'#5f523d');rect(-33,-10,64,18,wood);line(-30,-8,28,-8,pale,2);for(const x of [-25,24])rect(x,6,5,17,ink);
  }else if(f.kind==='column'||f.kind==='columnbase'){
   rect(-24,7,49,20,'#817e68');poly([[-25,7],[17,-3],[30,10],[-12,22]],rock);const h=f.kind==='column'?51:18;rect(-11,4-h,24,h,'#a59e82');rect(-11,4-h,7,h,'#d6cdb0');rect(8,4-h,5,h,'#7f816b');oval(1,4-h,14,7,'#e3d7b8');if(f.kind==='column'){rect(-18,-h-5,37,6,'#c6bc9e');line(-8,4-h,-8,3,'#eee1bd',1);}
  }else if(f.kind==='threshold'||f.kind==='stoneblock'){
   rect(-30,4,60,13,'#817a60');poly([[-31,-9],[22,-14],[31,5],[-27,11]],rock);line(-29,-8,21,-13,'#e1d0ab',2);if(f.kind==='stoneblock'){rect(-23,-23,47,27,'#a89e81');poly([[-23,-23],[17,-29],[25,-22],[-15,-16]],'#c9bd9c');line(-20,-21,-20,2,'#d8c8a4',2);}
  }else if(f.kind==='sphinx'){
   rect(-29,13,59,9,'#8c8166');poly([[-30,10],[22,4],[30,13],[-23,19]],rock);oval(-2,1,24,12,'#b5a484');rect(11,-13,12,22,'#c6b490');oval(17,-16,8,10,'#d3c09b');rect(5,10,25,5,'#caba97');line(-15,-3,1,-4,'#ded0ad',2);
  }else if(f.kind==='horusfalcon'){
   poly([[-20,19],[15,12],[30,18],[-4,28],[-20,25]],'#97846d');
   poly([[-17,18],[-12,9],[-14,-5],[-11,-15],[-15,-18],[-21,-17],[-18,-23],[-13,-25],[-12,-30],[0,-30],[3,-23],[5,-16],[11,-7],[19,5],[25,14],[13,15],[3,10],[2,17],[-3,20],[-6,19],[-5,11],[-9,12],[-10,18]],'#545350');
   poly([[-12,-28],[-15,-41],[-8,-40],[-7,-46],[-3,-49],[0,-47],[1,-42],[2,-29]],'#67635b');
   line(-12,-29,2,-30,'#b4a68c',1.5);oval(-11,-22,2.1,1.3,'#292c2b');
   poly([[-1,-16],[4,-12],[8,-6],[14,2],[21,11],[10,6],[2,-3]],'#736c61');
  }else if(f.kind==='tray'){
   oval(0,3,25,15,'#886745');oval(0,0,25,14,'#c09b66');oval(0,0,21,10,'#9f7b4f');for(const [x,y]of [[-10,-2],[4,4],[11,-3]]){oval(x,y,6,4,'#d9bc81');line(x-3,y,x+3,y,'#ad8e5d',1)}
  }else if(f.kind==='boat'){
   poly([[0,-37],[17,-19],[20,23],[0,40],[-20,23],[-17,-19]],'#493f30');poly([[0,-31],[13,-16],[15,22],[0,33],[-15,22],[-13,-16]],'#a78b5d');for(let j=0;j<6;j++)line(-13,-18+j*8,13,-18+j*8,'#6f6045',2);line(0,-20,0,17,'#d5be8d',3);rect(-26,-24,52,6,'#ddd1ad');
  }else if(f.kind==='palm'){
   line(0,18,0,-12,wood,5);for(let j=0;j<8;j++){const a=j*Math.PI/4;poly([[0,-12],[Math.cos(a)*26-Math.sin(a)*5,-12+Math.sin(a)*17],[Math.cos(a)*36,-7+Math.sin(a)*25],[Math.cos(a)*20+Math.sin(a)*4,-12+Math.sin(a)*14]],j%2?'#7c875c':'#556d50');}
  }else if(f.kind==='shelf'&&String(f.id||'').includes('kellis_shelf')){rect(-29,-32,58,61,'#ddd1b2');rect(-23,-26,46,49,'#776d55');for(const y of [-28,-1,24])rect(-29,y,58,5,'#eee3c8');pot(-11,15,9);pot(10,-11,7);
  }else if(f.kind==='shelf'){rect(-28,-31,56,58,wood);for(const y of [-22,-4,14]){rect(-26,y,52,5,pale);for(let j=0;j<4;j++){rect(-20+j*12,y-12,8,11,'#d8c69a');oval(-16+j*12,y-12,4,2,'#eee0b7');}}}
  else if(f.kind==='bed'){rect(-23,-31,46,62,wood);rect(-20,-28,40,56,pale);rect(-18,-4,36,28,accent);rect(-15,-24,30,12,'#e8ddbd');}
  ctx.restore();
 }
 // District entrances are a walkable waypost, with a clear route emblem rather than a solid gate.
 for(const d of zone.districtDoors||[]){const x=(d.x+.5)*S,y=(d.y+.5)*S;ctx.save();ctx.strokeStyle='#e3d8b2';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+11,22,10,0,0,Math.PI*2);ctx.stroke();rect(x+20,y-25,4,39,wood);rect(x+6,y-28,33,15,'#344d43');ctx.fillStyle='#eee0ba';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('↗',x+23,y-16);ctx.restore();}
}
function paintInteriorAmbience(ctx,zone){
 if(!zone.indoor)return;const S=TILE,W=GRID_W*S,H=GRID_H*S,temple=zone.interiorKind==='temple';ctx.save();
 // Splayed daylight belongs to the illustrative cutaway; no ancient window position is asserted.
 for(const x of temple?[7.8]:[3.5,11.5]){
  const px=x*S,y=S*.72;ctx.fillStyle='#4f5141';ctx.fillRect(px-19,y-20,38,22);ctx.strokeStyle='#bbaa7f';ctx.lineWidth=3;ctx.strokeRect(px-20,y-22,40,24);for(let j=0;j<4;j++){ctx.fillStyle='#9f9067';ctx.fillRect(px-14+j*9,y-20,2,20);}
  const beam=ctx.createLinearGradient(0,S*.8,0,S*4.1);beam.addColorStop(0,'#ffe3a44a');beam.addColorStop(1,'#ffe3a400');ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(px-18,S*.79);ctx.lineTo(px+18,S*.79);ctx.lineTo(px+100,S*4.1);ctx.lineTo(px-48,S*4.1);ctx.closePath();ctx.fill();
 }
 for(const f of zone.furniture||[])if(f.type==='lamp'){
  const x=(f.x+.5)*S,y=(f.y+.35)*S,g=ctx.createRadialGradient(x,y,3,x,y,S*1.35);g.addColorStop(0,'#ffc66a2b');g.addColorStop(.4,'#edb15b13');g.addColorStop(1,'#e9a95a00');ctx.fillStyle=g;ctx.fillRect(x-S*1.35,y-S*1.35,S*2.7,S*2.7);
 }
 ctx.restore();
}

function paintFieldLandmarks(ctx,zone){
 const S=TILE,city=zone.parentCity||zone.cityNodeId||zone.id,stone=['dura','palmyra','alexandria','elephantine'].includes(city)?'#c9bea0':'#c6aa7c',light='#e3d2ac',shade='#8b8065',dark='#625e4b';
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()},line=(x,y,a,b,c,w=1)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()},oval=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill()};
 const block=(x,y,w,h,d=12)=>{poly([[x,y],[x+w,y],[x+w+d,y+d],[x+d,y+d]],light);rect(x+d,y+d,w,h,stone);poly([[x+w,y],[x+w+d,y+d],[x+w+d,y+d+h],[x+w,y+h]],shade);line(x+d,y+d,x+w+d,y+d,light,2);};
 for(const lm of zone.landmarks||[]){if(lm.model==='detail')continue;const x=lm.x*S,y=lm.y*S,m=lm.model||'archive';ctx.save();ctx.beginPath();ctx.ellipse(x+S*.62,y+S*.80,S*.46,S*.20,0,0,Math.PI*2);ctx.fillStyle='#183c3530';ctx.fill();
  if(m==='pharos'){
   // Stacked masses follow the same schematic form as the 3D model, not an exact elevation.
   poly([[x+28,y+42],[x+108,y+81],[x+130,y+56],[x+57,y-42]],'#284d422b');block(x+11,y+30,47,33,13);block(x+17,y-19,35,49,10);block(x+18,y-22,38,6,10);block(x+25,y-48,22,28,7);block(x+22,y-51,27,5,9);
   rect(x+31,y-71,15,24,stone);for(const xx of [32,42])rect(x+xx,y-66,3,13,dark);poly([[x+25,y-72],[x+38,y-86],[x+51,y-72]],light);line(x+30,y-71,x+47,y-71,shade,2);rect(x+29,y+10,8,17,dark);rect(x+25,y+39,13,25,'#53604f');for(let j=0;j<3;j++)line(x+22,y-10+j*13,x+50,y-10+j*13,'#a99d8088');
  }else if(m==='romePantheon'){
   const cx=6.25*S,cz=5.53*S;
   oval(cx,cz,1.54*S,1.54*S,'#b9a384');
   for(let j=0;j<7;j++){const r=(1.47-j*.071)*S;ctx.beginPath();ctx.arc(cx,cz,r,0,Math.PI*2);ctx.lineWidth=.022*S;ctx.strokeStyle='#d3bd94';ctx.stroke();}
   for(let j=0;j<28;j++){const a=j*Math.PI/14;line(cx+Math.cos(a)*.263*S,cz+Math.sin(a)*.263*S,cx+Math.cos(a)*.979*S,cz+Math.sin(a)*.979*S,'#ae946f',1);}
   oval(cx,cz,.259*S,.259*S,'#665e53');
   rect(cx-1.13*S,3*S,2.26*S,1.14*S,'#c7b292');
   for(let j=0;j<8;j++)oval(cx+(j-3.5)*.255*S,3.03*S,.069*S,.069*S,'#7b827d');
   line(cx-1.12*S,2.99*S,cx+1.12*S,2.99*S,'#eee2c9',3);
  }else if(m==='romeSeveranArch'){
   const cx=11.5*S,gy=7.88*S;
   rect(cx-1.32*S,gy-1.62*S,2.64*S,1.62*S,'#ded2b8');
   for(const [dx,r,h] of [[-.93,.243,.53],[0,.43,.78],[.93,.243,.53]]){
    ctx.fillStyle='#655f53';ctx.beginPath();ctx.moveTo(cx+(dx-r)*S,gy);ctx.lineTo(cx+(dx-r)*S,gy-h*S);
    ctx.arc(cx+dx*S,gy-h*S,r*S,Math.PI,Math.PI*2);ctx.lineTo(cx+(dx+r)*S,gy);ctx.fill();
   }
   for(const dx of [-1.212,-.603,.603,1.212])rect(cx+(dx-.049)*S,gy-1.43*S,.098*S,1.08*S,'#b4a791');
   rect(cx-1.37*S,gy-2.04*S,2.74*S,.41*S,'#d2c4a7');
   for(let j=0;j<5;j++)line(cx-1.00*S,gy-(1.97-j*.048)*S,cx+1.00*S,gy-(1.97-j*.048)*S,'#9d8e70',1);
  }else if(m==='romeRiverCargo'){
   rect(x+.02*S,y+.19*S,.98*S,.64*S,'#a28968');
   for(const [dx,dz] of [[.26,.37],[.30,.62],[.53,.4]]){oval(x+dx*S,y+dz*S,.12*S,.13*S,'#bb8c65');oval(x+dx*S,y+(dz-.025)*S,.046*S,.04*S,'#7e674f');}
   for(const dz of [.43,.68])oval(x+.77*S,y+dz*S,.15*S,.096*S,'#c9b798');
  }else if(m==='romeAmphitheatre'){
   const tx=16.05*S,tz=8.83*S;
   for(let k=0;k<4;k++)oval(tx,tz,(1.75-k*.27)*S,(1.38-k*.22)*S,['#cebf9f','#e9dcc1','#bcaf95','#bda273'][k]);
  }else if(m==='athensWestAscent'){
   for(let k=0;k<7;k++)line((3.03+k*.18)*S,3.28*S,(3.03+k*.18)*S,4.15*S,'#c4b49c',3);
   for(const end of [-1,1])for(let j=0;j<3;j++)oval(4.43*S,(3.78+end*(.38+j*.30))*S,.08*S,.08*S,'#efe3c9');
  }else if(m==='athensParthenon'){
   const cx=9.5*S, cy=3.4*S;
   for(let k=0;k<3;k++)rect(cx-(4.08-k*.067)*S,cy-(1.88-k*.067)*S,(8.16-k*.134)*S,(3.76-k*.134)*S,['#ac9e83','#c9ba9d','#ecdfc3'][k]);
   rect(cx-2.51*S,cy-1.08*S,5.02*S,2.16*S,'#b9a98b');
   rect(cx-2.44*S,cy-S,4.88*S,2*S,'#d8c9aa');
   line(cx-1.05*S,cy-S,cx-1.05*S,cy+S,'#93846e',3);
   for(let k=0;k<17;k++)for(const side of [-1,1])oval(cx+(-3.75+k*7.5/16)*S,cy+side*1.52*S,.108*S,.108*S,'#f3e9d2');
   for(let k=1;k<7;k++)for(const end of [-1,1])oval(cx+end*3.75*S,cy+(-1.52+k*3.04/7)*S,.108*S,.108*S,'#f3e9d2');
   for(let k=0;k<6;k++)for(const end of [-1,1])oval(cx+end*2.87*S,cy+(-1.04+k*2.08/5)*S,.084*S,.084*S,'#eee2c7');
  }else if(m==='athenaParthenos'){
   ctx.save();ctx.translate(x+.52*S,y+.72*S);ctx.scale(S/64,S/64);
   rect(-36,5,72,8,'#bba37a');rect(-33,0,67,7,'#e3d4af');
   poly([[-9,-62],[9,-63],[13,-36],[17,1],[-17,1],[-13,-33]],'#c19847');
   for(let i=0;i<7;i++)line(-10+i*3.1,-34,-14+i*4.3,-1,'#efd17c',1.25);
   poly([[-10,-63],[-18,-49],[-28,-51],[-29,-48],[-16,-45],[-7,-58]],'#f3dfbd');
   poly([[9,-62],[15,-50],[22,-35],[25,-36],[20,-51],[15,-66]],'#f0dcb9');
   oval(0,-72,6,8,'#eddaba');oval(0,-79,7,5,'#ce9f42');oval(0,-86,2.6,6,'#bb8a35');
   for(const a of [-1,1])oval(a*5,-83,2,4,'#d9b356');
   oval(0,-58,2.5,3,'#ddccb0');oval(22,-20,14,18,'#a78344');oval(22,-20,12,16,'#e4bd65');oval(22,-20,7,9,'#ba934a');
   poly([[-30,-51],[-26,-51],[-27,-59],[-30,-60]],'#d2a84c');oval(-29,-62,2,2,'#ecdbb7');
   poly([[-29,-59],[-35,-67],[-33,-59]],'#ebcc75');line(17,-1,30,-83,'#96743c',1.8);ctx.restore();
  }else if(m==='athensAgoraWeights'){
   rect(x+.07*S,y+.39*S,.82*S,.24*S,'#d9cbb1');
   for(let i=0;i<3;i++)rect(x+(.16+i*.21)*S,y+.43*S,(.13-i*.02)*S,(.13-i*.02)*S,'#788278');
  }else if(m==='hibisSanctuary'||lm.id==='lm_kel_tutu'){
   const cx=x+S*.5,cy=y+S*.5;
   rect(cx-S*.76,cy-S*.48,S*1.12,S*.94,m==='hibisSanctuary'?'#b79a70':'#a8815f');
   rect(cx-S*.64,cy-S*.33,S*.72,S*.66,'#d4ba91');
   for(let j=0;j<3;j++)for(const side of [-1,1])rect(cx+(.15+j*.25)*S,cy+side*.25*S,S*.08,S*.17,'#e4ceb0');
  }else if(m==='tunaThothSanctuary'){
   const cx=8.50*S,cy=3.10*S;
   for(const side of [-1,1]){
    const xx=cx+side*1.33*S;
    poly([[xx-1.04*S,cy+.48*S],[xx-1.13*S,cy-.37*S],[xx-.62*S,cy-.78*S],[xx+.78*S,cy-.71*S],[xx+1.03*S,cy-.20*S],[xx+.91*S,cy+.46*S]],'#aa8664');
    line(xx-.79*S,cy-.35*S,xx+.70*S,cy-.48*S,'#d3b48b',4);
    rect(cx+(side*.82-.13)*S,cy+.12*S,.26*S,1.0*S,'#c5a981');
   }
   rect(cx-.57*S,cy-.36*S,1.14*S,.55*S,'#46392f');
   rect(cx-.72*S,cy-.57*S,1.44*S,.23*S,'#dac09a');
   for(let j=0;j<6;j++)rect(cx-.61*S,cy+(.22+j*.16)*S,1.22*S,.14*S,j%2?'#d6b995':'#bc9e7c');
  }else if(m==='tunaIbisBurials'){
   for(let j=0;j<7;j++){
    const yy=(9.33+j*.22)*S;
    rect(6.72*S,yy,1.56*S,.22*S,j%2?'#ab9070':'#bea483');line(6.72*S,yy,8.28*S,yy,'#d4b995',1.8);
   }
   const clay=(cx,cy,r,k)=>{
    ctx.fillStyle=['#b77c55','#cb9064','#a76e52'][k%3];ctx.beginPath();
    ctx.moveTo(cx-r*.8,cy-r*.72);ctx.quadraticCurveTo(cx-r*1.39,cy+r*.14,cx-r*.35,cy+r*1.14);
    ctx.quadraticCurveTo(cx,cy+r*1.29,cx+r*.34,cy+r*1.14);ctx.quadraticCurveTo(cx+r*1.39,cy+r*.14,cx+r*.8,cy-r*.72);ctx.fill();
    oval(cx,cy-r*.72,r*.82,r*.28,k%3?'#d2a77e':'#e2c6a0');
   };
   const bird=(cx,cy,k)=>{
    ctx.save();ctx.translate(cx,cy);ctx.rotate((k%3-1)*.12+(k%3===0?Math.PI:0));ctx.scale(S,S);
    ctx.beginPath();ctx.moveTo(-.46,.06);ctx.bezierCurveTo(-.34,-.04,-.02,-.20,.20,-.18);
    ctx.bezierCurveTo(.42,-.18,.47,-.03,.29,.06);ctx.bezierCurveTo(.06,.18,-.34,.10,-.46,.06);
    ctx.fillStyle=k%3===2?'#d3ae82':'#ead1a8';ctx.fill();ctx.save();ctx.clip();
    for(let i=0;i<7;i++){const x=-.43+i*.13;line(x,-.24,x+.17,.18,'#a68a68',.027);if(k%3===1)line(x+.13,-.23,x-.07,.19,'#b49972',.022);}
    ctx.restore();oval(.244,-.14,.092,.066,'#ead0a4');
    ctx.strokeStyle=k%7===1?'#d7ae58':'#9f7d5e';ctx.lineWidth=.038;ctx.beginPath();ctx.moveTo(.24,-.135);ctx.quadraticCurveTo(.14,-.155,.053,-.045);ctx.stroke();ctx.restore();
   };
   for(let s=0;s<3;s++){
    const left=(2.79+s*3.42)*S;
    rect(left,1.91*S,3.30*S,1.61*S,'#8c7159');rect(left+.14*S,2.10*S,3.00*S,1.15*S,'#635040');
    line(left-.02*S,2.03*S,left+3.27*S,1.98*S,'#c1a381',5);
    for(let j=0;j<14;j++)clay(left+(.29+j%7*.44)*S,(2.48+Math.floor(j/7)*.37)*S,.205*S,j+s);
    for(let j=0;j<4;j++)bird(left+(.40+j*.79)*S,2.28*S,j+s);
    for(let j=0;j<3;j++)bird(left+(.55+j*1.06)*S,3.26*S,j+s+6);
   }
   for(const side of [-1,1])for(let bay=0;bay<3;bay++){
    const cx=(8+side*5.03)*S,cy=(3.38+bay*1.70)*S;
    rect(cx-.36*S,cy-.20*S,.72*S,1.63*S,'#84684f');
    for(let j=0;j<6;j++)clay(cx+(j%2-.5)*.29*S,cy+Math.floor(j/2)*.45*S,.182*S,j+bay);
   }
  }else if(m==='tunaBurialVessels'){
   for(let j=0;j<3;j++){
    const xx=(12.75+(j%2)*.34)*S,yy=(4.97+j*.40)*S;
    oval(xx,yy,.22*S,.238*S,'#b87e59');oval(xx,yy-.11*S,.20*S,.13*S,'#d0a17a');oval(xx,yy-.11*S,.143*S,.086*S,j===1?'#cfb08b':'#594636');
   }
  }else if(m==='amarnaRecordRooms'){
   for(const z of [6.77,7.62])for(let i=0;i<8;i++){
    if(i!==3)rect((6.65+i*.23)*S,(z+.43)*S,.215*S,.135*S,'#ae9473');
   }
   for(const xx of [6.27,7.14,7.89])rect((xx+.43)*S,7.29*S,.14*S,.72*S,'#bba180');
  }else if(m==='amarnaTempleFootings'){
   for(const [xx,zz,w,d] of [[5.84,2.30,2.80,1.44],[9.37,2.49,1.10,1.11]]){
    rect((xx+.5)*S,(zz+.5)*S,w*S,d*S,'#dcceaa');
    for(const side of [.08,.88])rect((xx+.55)*S,(zz+.5+d*side)*S,(w-.10)*S,.035*S,'#a28b69');
   }
   for(let j=0;j<11;j++)for(const i of [-2,-1,1,2]){
    if((j-i)%4)rect((6.70+j*.195)*S,(3.51+i*.207)*S,.11*S,.09*S,'#b29e7f');
   }
  }else if(m==='amarnaCliffStela'){
   ctx.fillStyle='#b69c77';ctx.beginPath();ctx.moveTo(x+.46*S,y+.65*S);ctx.lineTo(x+.46*S,y-.035*S);ctx.arc(x+.72*S,y-.035*S,.26*S,Math.PI,Math.PI*2);ctx.lineTo(x+.98*S,y+.65*S);ctx.closePath();ctx.fill();
   for(let j=0;j<8;j++)line(x+.54*S,y+j*.063*S,x+.90*S,y+j*.063*S,'#dfcda7',2);
  }else if(m==='oxyrhynchusTheatre'){
   const cx=4.26*S,cy=8.02*S;
   ctx.fillStyle=stone;ctx.beginPath();ctx.arc(cx,cy,1.86*S,.47*Math.PI,1.53*Math.PI);ctx.closePath();ctx.fill();
   for(let j=0;j<=10;j++){ctx.beginPath();ctx.arc(cx,cy,(.49+j*.137)*S,.47*Math.PI,1.53*Math.PI);ctx.strokeStyle=j===5?dark:shade;ctx.lineWidth=j===5?3:2;ctx.stroke();}
   rect(cx+.31*S,cy-.94*S,.49*S,1.88*S,light);
   for(let j=0;j<8;j++)oval(cx+.62*S,cy+(j-3.5)*.233*S,4,4,'#a16c57');
  }else if(m==='theatre'){
   ctx.save();ctx.translate(x+40,y+55);for(let r=5;r>=1;r--){ctx.beginPath();ctx.ellipse(0,-r*3,r*7,r*6,0,Math.PI,Math.PI*2);ctx.lineTo(r*7,-r*3+8);ctx.ellipse(0,-r*3+8,r*7,r*6,0,0,Math.PI,true);ctx.closePath();ctx.fillStyle=r%2?shade:stone;ctx.fill();ctx.beginPath();ctx.ellipse(0,-r*3,r*7,r*6,0,Math.PI,Math.PI*2);ctx.strokeStyle=light;ctx.lineWidth=2;ctx.stroke();}oval(0,3,13,8,'#b3a079');rect(-33,14,66,6,stone);line(-34,13,34,13,light,2);ctx.restore();
  }else if(m==='courtyard'||m==='temple'){
   rect(x+9,y+14,63,54,'#a78d66');rect(x+17,y+22,46,36,'#b8a27b');poly([[x+13,y+18],[x+30,y+22],[x+33,y+58],[x+13,y+61]],'#705e4244');
   block(x+5,y+3,62,9,6);block(x+5,y+9,9,47,6);block(x+59,y+9,9,47,6);block(x+5,y+56,22,9,6);block(x+47,y+56,20,9,6);
   if(m==='courtyard'){oval(x+30,y+44,10,8,'#926b48');oval(x+30,y+40,5,3,'#5f543c');rect(x+43,y+28,13,21,'#8b7d5c');for(let j=0;j<4;j++)line(x+43,y+31+j*4,x+56,y+31+j*4,'#c2ae80');}
   else{for(const xx of [28,48]){oval(x+xx+3,y+35,8,4,'#5d674d40');rect(x+xx-3,y+22,7,12,stone);oval(x+xx,y+22,5,2,light);}rect(x+27,y+11,25,8,shade);}
  }else if(m==='pyramid'){
   poly([[x+7,y+61],[x+38,y+10],[x+72,y+61],[x+41,y+74]],shade);poly([[x+7,y+61],[x+38,y+10],[x+41,y+74]],stone);for(let j=0;j<5;j++)line(x+13+j*4,y+54-j*8,x+40,y+64-j*10,light,1);
  }else{
   // A reading table, rather than an invented monumental building, marks unlocated archives.
   for(const xx of [15,61])rect(x+xx,y+40,5,26,dark);rect(x+9,y+25,61,29,'#a58a5d');rect(x+9,y+54,61,5,'#6b5a3d');line(x+11,y+27,x+67,y+27,'#d4be8d',2);rect(x+17,y+30,22,19,'#e1d0a4');for(let j=0;j<3;j++)line(x+20,y+34+j*4,x+34,y+34+j*4,'#a89975');rect(x+47,y+34,12,8,'#dfcda0');oval(x+47,y+38,3,5,'#f0e0b8');oval(x+59,y+38,3,5,'#97815c');
  }ctx.restore();
 }
 if(zone.id==='palmyra'){
  const center=x=>x<2.8?4.12+(2.8-x)*.105:x<10.7?4.12-(x-2.8)*.142:3.0+(x-10.7)*.39;
  const along=(xs,offset,color,width)=>{
   ctx.beginPath();xs.forEach((x,i)=>ctx[i?'lineTo':'moveTo']((x+.5)*S,(center(x)+offset+.5)*S));
   ctx.strokeStyle=color;ctx.lineWidth=width*S;ctx.stroke();
  };
  ctx.save();ctx.lineJoin='round';
  along([-.5,2.8,10.7,15.5],0,'#d1b992',1.16);
  for(const side of [-1,1]){
   for(const [start,end] of [[.5,1.5],[3.5,9.5],[12.5,15.5]]){
    const xs=[start,end];along(xs,side*.70,'#ab9275',.17);
    for(let x=start;x<=end;x+=1){
     const y=(center(x)+.5+side*.70)*S,px=(x+.5)*S;
     rect(px-3,y-3,6,6,'#f2dfb7');
     if(side<0&&x+1<=end){rect(px+2,y-.43*S,.68*S,6,'#a78e71');rect(px+.2*S,y-.43*S,.23*S,5,'#705f50');}
    }
   }
  }
  for(const q of [-1.14,-.55,.55,1.14]){
   const x=(10.7+.5-.14*q)*S,y=(3+.5+q)*S;rect(x-5,y-4,11,8,'#807261');rect(x-4,y-5,9,6,'#f1dcb6');
  }
  ctx.restore();
 }
}
function paintFieldCoast(ctx,zone){
 if(zone.indoor)return;const S=TILE,city=zone.parentCity||zone.cityNodeId||zone.id,port=['alexandria','pelusium','myoshormos'].includes(city);
 const stroke=(x,y,a,b,c,w=1)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()};
 ctx.save();
 for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
  const c=zone.grid[y][x];if(c==='~'){
   for(const [dx,dy]of [[0,-1],[-1,0],[1,0],[0,1]]){const a=zone.grid[y+dy]?.[x+dx];if(!a||a==='~'||a==='='||a==='U')continue;
    for(let j=0;j<8;j++){const t=(j+.5)/8,n=Math.sin(x*7+y*11+j*3)*2,px=(x+.5+dx*.5)*S+(dx?0:(t-.5)*S),py=(y+.5+dy*.5)*S+(dy?0:(t-.5)*S);ctx.fillStyle=port?'#a3987b':'#aa9f76';ctx.beginPath();ctx.ellipse(px-dx*(2+n),py-dy*(2+n),dx?5:7,dy?5:7,0,0,Math.PI*2);ctx.fill();stroke(px-dx*9-4*(dy!==0),py-dy*9-3*(dx!==0),px-dx*10+4*(dy!==0),py-dy*10+3*(dx!==0),'#a8cbb285',1.2);
     if(!port&&j%3===0){for(let k=0;k<3;k++)stroke(px+k*2,py,px+k*3-4,py-9-k*3,'#7d80546b',1.2);}
    }
   }
  }
  if(c==='U'){
   // Unknown city fabric remains open, but not digitally featureless.
   const g=ctx.createRadialGradient((x+.3)*S,(y+.4)*S,2,(x+.3)*S,(y+.4)*S,S*.65);g.addColorStop(0,'#806e4d10');g.addColorStop(1,'#806e4d00');ctx.fillStyle=g;ctx.fillRect(x*S,y*S,S,S);
  }
 }
 ctx.restore();
}

// Architecture of the northern sanctuaries. Coordinates are shared by the field
// mesh and the plan. Raised walks are drawn in section to keep the route visible.
function northernTempleScene(id, {box:B, cone:C, quad:Q, fieldFront=false}) {
  const pale='#e1cba8', sand='#c6a57c', shade='#a88a68', mud='#ab7954', granite='#8e7771';
  function masonry(x,z,w,d,h,c,base=.025) {
    B(x,base,z,w,h,d,c);
    const n=Math.min(6,Math.max(1,Math.round(h/.21)));
    for(let row=0;row<n;row++){
      const y=base+row*h/n;
      B(x,y,z+d/2+.003,w,.011,.006,shade);
      for(let seam=.28+(row%2)*.36;seam<w-.05;seam+=.73) B(x-w/2+seam,y,z+d/2+.007,.012,h/n,.008,shade);
    }
  }
  function column(x,z,h,r,stone,kind='bud',base=.026){
    C(x,base,z,r*1.42,r*1.47,h*.06,pale,14);
    C(x,base+h*.06,z,r*1.15,r,h*.68,stone,14);
    for(const t of [.71,.74,.77]) C(x,base+h*t,z,r*1.05,r*1.05,.017,sand,14);
    const lip=kind==='bell'?1.68:kind==='granite'?1.25:1.18;
    C(x,base+h*.77,z,r,lip*r,h*.15,stone,14);
    C(x,base+h*.92,z,lip*r,r*1.13,h*.055,stone,14);
    B(x,base+h*.975,z,r*2.7,h*.045,r*2.7,pale);
  }
  function gate(x,z,w,h,d,c){
    for(const sign of [-1,1])masonry(x+sign*(w*.5-.14),z,.28,d,h,c);
    B(x,h+.025,z,w,.17,d+.05,pale);
    B(x,h+.19,z,w+.12,.10,d+.14,c);
  }
  function oval(x,y,z,rx,ry,rz,c){
    const seg=[0,.60,.93,1,.91,.58,0];
    for(let i=1;i<seg.length;i++) C(x,y+(i-1)*ry/3,z,rx*seg[i-1],rx*seg[i],ry/3,c,10,rz/rx);
  }
  function baboon(x,z,scale) {
    const stone='#aa7964', mane='#96725d',K=scale;
    const body=(u,v,w,rx,ry,rz,c)=>oval(x+u*K,v*K,z+w*K,rx*K,ry*K,rz*K,c);
    B(x,.025,z,.81*K,.18*K,.95*K,'#aa8f71');
    body(0,.17,0,.29,.43,.29,stone);body(0,.55,-.03,.32,.33,.28,mane);
    body(0,.91,.005,.23,.18,.21,mane);body(0,.93,.21,.17,.105,.21,stone);
    for(const side of [-1,1]){
      body(side*.228,.17,.16,.135,.24,.23,stone);
      body(side*.195,.39,.20,.085,.24,.09,stone);
      body(side*.204,.17,.34,.095,.074,.17,stone);
    }
    body(.16,.15,-.23,.19,.063,.30,stone);
  }
  function lion(x,z,y,scale){
    const tone='#c8ab82';
    B(x,y,z,.54*scale,.12*scale,1.04*scale,sand);
    oval(x,y+.12*scale,z-.04*scale,.22*scale,.16*scale,.36*scale,tone);
    oval(x,y+.23*scale,z+.21*scale,.195*scale,.20*scale,.18*scale,tone);
    oval(x,y+.49*scale,z+.22*scale,.136*scale,.127*scale,.15*scale,tone);
    for(const side of [-1,1])B(x+side*.145*scale,y+.13*scale,z+.29*scale,.095*scale,.09*scale,.34*scale,tone);
  }
  function paving(x,z,w,d,base=.024){
    const nx=Math.ceil(w/.8), nz=Math.ceil(d/.95);
    for(let row=0;row<nz;row++)for(let col=0;col<nx;col++)
      B(x-w/2+(col+.5)*w/nx,base,z-d/2+(row+.5)*d/nz,w/nx-.018,.025,d/nz-.018,
        ['#cfba98','#c8b392','#d5c1a1'][(row+2*col)%3]);
  }
  function vault(x,z,w,d,h) {
    // Exposed cross section of fired or sun-dried brick barrel vaulting.
    const spring=.38*h,outer=w/2,inner=outer-.145;
    for(let j=0;j<12;j++){
      const a=j*Math.PI/12,b=(j+1)*Math.PI/12;
      const point=(angle,r,dz)=>[x+Math.cos(angle)*r,spring+Math.sin(angle)*h*.62*r/outer,z+dz];
      const layer=j%3===0?'#ae8663':'#bc9674';
      Q(point(a,outer,d/2),point(b,outer,d/2),point(b,inner,d/2),point(a,inner,d/2),layer);
      Q(point(a,outer,-d/2),point(b,outer,-d/2),point(b,outer,d/2),point(a,outer,d/2),layer);
    }
    for(const side of [-1,1])B(x+side*(outer-.073),.025,z,.146,spring,d,mud);
  }
  function altar(x,z,h){
    B(x,.026,z,.65,.12,.65,pale);B(x,.146,z,.48,h-.20,.48,sand);B(x,h-.054,z,.66,.09,.66,pale);
  }
  switch(id){
    case 'v13_alex_serapeum': {
      // McKenzie, Gibson & Reyes: granite propylon to the east and a court
      // lined on three sides by a double file of grey granite columns.
      const shaft='#89908a',red='#a37267';
      for(const z of [1.21,1.94,8.55,9.28]){
        for(let j=0;j<8;j++){const x=3.03+j*1.38;if(z<2&&x<6)continue;column(x,z,3.84,.2,shaft,'granite');}
        const left=z<2?7.17:3.03;B((left+12.69)/2,3.89,z,12.69-left+.30,.24,.44,pale);
      }
      for(const x of [13.55,14.27])for(const z of [2.68,3.68,6.34,7.34])column(x,z,3.84,.2,shaft,'granite');
      // East stair follows the hill outside the compressed courtyard.
      for(let j=0;j<10;j++)B(14.74+j*.21,-.05-j*.10,5.02,.23,.052,2.42,j%2?pale:sand);
      for(const z of [3.83,6.20]){column(14.73,z,4.6,.26,red,'granite');B(14.73,.026,z,.57,.22,.52,red);}
      B(14.73,4.65,5.02,.6,.32,2.96,pale);
      // North-western temple: model the exterior of its eastern porch. Its
      // inner room plan is incomplete in the excavation; leave it enclosed.
      masonry(2.21,.54,2.81,1.28,.34,pale);
      masonry(1.85,.48,2.38,1.04,1.08,sand,.365);
      for(const z of [.13,.86])column(3.55,z,1.24,.12,shaft,'granite',.365);
      B(2.53,1.63,.50,3.27,.11,1.44,pale);
      for(let j=0;j<4;j++)B(3.75+j*.14,.025,.50,.16,(4-j)*.077,1.23,pale);
      break;
    }
    case 'memphis':
      // The West Hall of Ptah, Petrie's Memphite excavation. Keep its
      // east–west passage open and let the rows read across the plan.
      for(const z of [2.80,3.35])for(const x of [8.08,8.83,9.58,10.33,11.08]){
        column(x,z,1.47,.157,granite,'bud');
      }
      for(const z of [2.80,3.35])B(9.58,1.54,z,3.45,.18,.32,pale);
      // Reveal the branching hall through the cut-down southern edge.
      for(const x of [10,11,12]){
        B(x,.026,6,.91,.112,.78,sand);
        C(x,.138,6,.28,.28,.117,pale,16);
        C(x,.255,6,.215,.21,.25+(x%2)*.18,granite,16);
      }
      for(let j=0;j<3;j++)B(8.03,.025+j*.29,4.10,.87-j*.06,.292,.78-j*.048,sand);
      break;
    case 'w_hermopolis': {
      // Ashmunein's portico was drawn while its columns were still standing.
      // The quartzite baboons are quoted as sculptures of the precinct; their
      // disposition beside this walk is interpretive.
      for(const z of [1.02,1.94]){
        for(const x of [1.83,2.65,3.47,4.29])column(x,z,1.82,.18,sand,'bud');
        B(3.06,1.88,z,3.03,.23,.49,pale);
        B(3.06,2.10,z,3.13,.074,.56,sand);
      }
      for(const x of [2.32,4.48])baboon(x,2.85,.87);
      paving(3.40,3.13,1.11,1.22);
      break;
    }
    case 'narmouthis': {
      // Two separate excavated groups: the Middle Kingdom core with later
      // courts on its axis, and the double-crocodile temple and hatchery.
      for(const side of [-1,1]){
        masonry(7+side*1.53,3.0,.37,2.45,1.38,sand);
        masonry(7+side*1.72,5.12,.31,2.31,.80,sand);
        for(const z of [5.91,4.66])column(7+side*1.11,z,1.10,.14,pale,'bud');
        B(7+side*1.11,1.15,5.28,.34,.13,1.57,pale);
      }
      for(const x of [6.18,7,7.82]){
        masonry(x,1.92,.76,.47,1.28,sand);
        B(x,.18,2.17,.43,.84,.028,'#6b5a45');
        B(x,.99,2.20,.58,.092,.1,pale);
      }
      gate(7,6.0,2.09,1.38,.36,sand);
      // The hatchery is visible through the cut front, across the visitor way.
      vault(12.06,3.08,1.24,1.27,.78);
      B(12.06,.03,3.48,.91,.10,.42,'#b6a686');
      for(let j=0;j<7;j++)oval(11.79+(j%4)*.16,.14,3.41+Math.floor(j/4)*.18,.045,.042,.063,'#e4d8b6');
      for(const x of [11.22,12.73])masonry(x,4.47,.26,1.45,.80,sand);
      break;
    }
    case 'temple_narmouthis':
      for(const x of [4,8,12]){
        masonry(x,1.26,2.21,.34,2.14,sand);
        for(const dx of [-.87,.87])masonry(x+dx,1.86,.27,.93,1.93,sand);
        B(x,1.96,2.24,2.0,.16,.48,pale);
        B(x,2.12,2.24,2.13,.08,.56,sand);
      }
      for(const x of [6,10]){
        column(x,5,2.08,.245,'#bda584','bud');
        B(x,2.14,4.15,.51,.24,2.13,pale);
      }
      break;
    case 'district_narmouthis_procession':
      // The excavation identified a kiosk and files of guardian lions on the
      // processional path in front of the southern court.
      paving(7.65,6.40,1.62,5.67);
      for(const z of [4.06,5.39,6.72,8.05])for(const x of [6.32,8.98])lion(x,z,.024,.77);
      for(const x of [6.20,9.10])for(const z of [2.38,3.49])column(x,z,1.44,.16,pale,'bell');
      for(const x of [6.20,9.10])B(x,1.515,2.94,.42,.15,1.57,pale);
      for(const z of [2.38,3.49])B(7.65,1.515,z,3.32,.15,.38,pale);
      break;
    case 'temple_dime_soknopaios': {
      // Tripartite walk: the older southern sanctuary was converted to a
      // passage, with a paved court separating it from the limestone building.
      paving(7.77,7.28,1.89,4.45);
      for(const x of [6.64,8.91]){
        masonry(x,7.22,.24,3.18,.20,'#a78a6b');
        for(const z of [5.82,8.53])masonry(x,z,.40,.47,1.32,mud);
      }
      for(const x of [4.82,10.76]){
        masonry(x,2.04,.48,2.73,1.61,'#cfb36d');
        masonry(x,2.04,.65,2.81,.35,'#d5c091');
      }
      for(const x of [5.72,9.89])masonry(x,.98,1.60,.39,1.57,'#ccae66');
      for(let j=0;j<5;j++)B(7.82,.025,3.70-j*.22,1.59,.035+j*.024,.22,'#ceb989');
      for(const z of [5.09,6.80,8.51]){masonry(.75,z,.68,1.68,1.44+(z>7?.15:0),mud);masonry(14.24,z,.68,1.68,1.31,mud);}
      break;
    }
    case 'tebtunis_temple':
      // Four stone altars and meeting rooms along the processional avenue
      // complement the two kiosks of the existing architectural reconstruction.
      if(fieldFront){
        for(const z of [5.02,7.91]){
          B(7.5,.024,z,2.97,.065,1.20,pale);
          for(const x of [6.10,8.90])for(const dz of [-.40,.40])column(x,z+dz,1.77,.14,sand,'bell',.09);
          for(const x of [6.10,8.90])B(x,1.92,z,.40,.18,1.28,pale);
          for(const dz of [-.4,.4])B(7.5,1.92,z+dz,3.23,.18,.40,pale);
        }
        gate(7.5,3.38,2.72,2.15,.66,pale);
        for(const x of [3.78,11.22])masonry(x,3.02,4.78,.60,1.42,mud);
      }
      for(const z of [5.79,7.73])for(const x of [5.28,9.72])altar(x,z,.49);
      for(const x of [2.46,12.56]){
        masonry(x,4.83,1.89,.33,1.22,mud);
        for(const side of [-1,1])masonry(x+side*.79,5.18,.30,.64,.86,mud);
      }
      break;
    case 'tebtunis_sanctuary':
      // Recesses and papyrus rolls represent the attested temple library;
      // their position and carpentry are not preserved.
      for(const x of [1.54,2.69,3.84]){
        masonry(x,1.09,1.08,.48,1.62,mud);
        for(const y of [.39,.93]){
          B(x,y,1.345,.77,.43,.035,'#5c4638');B(x,y-.025,1.57,.89,.075,.46,'#84674e');
          for(let j=0;j<4;j++)C(x-.27+j*.185,y+.044,1.49,.062,.060,.20,'#d2b685',8);
        }
      }
      break;
    case 'croc_temple': {
      // Strabo describes a tame crocodile in a pool. The pool's precise
      // form and the continuity of the practice into the third century are unknown.
      if(fieldFront){
        for(const side of [-1,1]){
          const x=7.5+side*2.08;
          for(let j=0;j<5;j++)B(x,.025+j*.42,3.01,2.85-j*.11,.422,1.41-j*.060,sand);
          B(x,2.12,3.01,2.5,.14,1.24,pale);
        }
        B(7.5,1.73,3.04,1.94,.24,.91,pale);
      }
      for(const x of [9.48,12.52]) B(x,.014,6,.13,.11,2.97,pale);
      for(const z of [4.48,7.52]) B(11,.014,z,3.07,.11,.14,pale);
      for(let j=0;j<4;j++)B(10.33+j*.19,.016,7.10,.21,.14-j*.033,.66,'#b9a37d');
      const hide='#697158',dark='#59624f';
      oval(11.42,.02,6.10,.225,.092,.54,hide);oval(11.42,.07,6.56,.16,.061,.22,hide);
      oval(11.42,.055,6.79,.118,.046,.20,dark);
      for(let j=0;j<6;j++)oval(11.43+j*.035,.038,5.74-j*.12,.15-.018*j,.052-.006*j,.15,hide);
      for(const x of [11.29,11.54])for(let j=0;j<7;j++)C(x,.161,5.75+j*.11,.035,0,.046,dark,5);
      break;
    }
    case 'croc_sanctuary':
      // A learning display of the food offered in Strabo's first-hand account.
      masonry(2.09,1.82,1.37,.79,.55,sand);
      for(let j=0;j<3;j++)oval(1.74+j*.16,.59,2.03,.097,.060,.102,'#c39d5e');
      C(2.50,.58,1.91,.080,.118,.20,'#ac7855',12);
      C(2.50,.78,1.91,.118,.055,.10,'#ac7855',12);
      C(2.50,.88,1.91,.055,.07,.044,'#bd8762',12);
      break;
    case 'w_tuna_el_gebel':
      // The geomagnetic survey traced parallel approaches from the valley and
      // their transverse streets. Low kerbs on the section leading to the stairs.
      for(const z of [4.46,5.54])for(let j=0;j<6;j++) {
        if(j===3)continue;
        masonry(10.96+j*.75,z,.72,.18,.14,j%2?sand:shade);
      }
      for(const z of [2.62,3.54])for(let j=0;j<3;j++)masonry(11.32+j*.72,z,.68,.13,.12,mud);
      break;
    case 'w_amarna':
      // The masonry was removed after Akhenaten. At the western approach
      // scars of the massive column bases survive in the gypsum bedding.
      for(const side of [-1,1]){
        const middle=3.04+side*.635;
        B(5.91,.047,middle,.72,.014,.32,'#ded0ae');
        for(let i=0;i<4;i++)for(let row=0;row<2;row++){
          const x=5.66+i*.167,z=middle+(row-.5)*.145;
          B(x,.062,z,.129,.008,.126,'#a8987b');B(x,.070,z,.099,.004,.096,'#c5b494');
        }
      }
      for(let j=0;j<12;j++)B(6.17+j*.21,.039,4.32+(j%3)*.024,.172,.035,.10+(j%2)*.048,'#c6af8c');
      break;
  }
}

function northernTemplePlan(context, zone, tile) {
  const u=x=>(x+.5)*tile, v=(z,y)=>(z+.5-y*.16)*tile;
  function polygon(points, fill) {
    context.beginPath();
    points.forEach(([x,y,z],i)=>i?context.lineTo(u(x),v(z,y)):context.moveTo(u(x),v(z,y)));
    context.closePath();context.fillStyle=fill;context.fill();
  }
  const box=(x,y,z,w,h,d,c)=>{
    const left=x-w/2,right=x+w/2,back=z-d/2,front=z+d/2,top=y+h;
    polygon([[left,y,front],[right,y,front],[right,top,front],[left,top,front]],'#8d775c');
    polygon([[left,top,back],[right,top,back],[right,top,front],[left,top,front]],c);
  };
  const cone=(x,y,z,r,R,h,c,sides=8,stretch=1)=>{
    const ring=(radius,height)=>Array.from({length:sides},(_,i)=>{
      const a=2*Math.PI*i/sides;return [x+Math.cos(a)*radius,height,z+Math.sin(a)*radius*stretch];
    });
    const low=ring(r,y),high=ring(R,y+h);
    for(let i=0;i<sides/2;i++){const j=(i+1)%sides;polygon([low[i],low[j],high[j],high[i]],'#9b856c');}
    polygon(high,c);
  };
  northernTempleScene(zone.id,{box,cone,fieldFront:true,quad:(a,b,c,d,col)=>polygon([a,b,c,d],col)});
}
function northernTempleFootprint(id,x,z){
  return id==='narmouthis' || id==='w_hermopolis' && x<=4 && z<3 ||
    id==='v13_alex_serapeum' || id==='memphis';
}

// Detailed plan view for devices without WebGL. Architecture remains a game reconstruction.
const fieldPlanCache = new Map();
// The pronaos at Esna has several families of layered floral capitals.
// Radii follow the bell and the projecting ridges of individual petals.
function esnaFloralCapital(emit, x, y, z, r, height, variant) {
  const palettes = [
    ['#689588','#2c6373','#c58f54','#e4c899'],
    ['#588a8c','#395e80','#ba7458','#dec08a'],
    ['#72917a','#4d7784','#c99963','#efcf94']
  ];
  const pigments = palettes[variant % palettes.length];
  const levels = [[0,.77],[.09,.84],[.26,.95],[.50,1.31],[.70,1.61],[.88,1.74],[1,1.67]];
  const pt=(t,rad,angle)=>[x+r*rad*Math.cos(angle),y+height*t,z+r*rad*Math.sin(angle)];
  const bellRadius=t=>{
    for(let j=1;j<levels.length;j++)if(t<=levels[j][0]){
      const [a,v]=levels[j-1],[b,w]=levels[j];
      return v+(t-a)*(w-v)/(b-a);
    }
    return levels.at(-1)[1];
  };
  const skin=(t,angle,lift)=>pt(t,bellRadius(t)+lift,angle);
  const span=2*Math.PI;
  for(let i=0;i<24;i++){
    const a=i*span/24,b=(i+1)*span/24;
    for(let j=1;j<levels.length;j++){
      const [t0,r0]=levels[j-1],[t1,r1]=levels[j];
      emit(pt(t0,r0,a),pt(t1,r1,a),pt(t1,r1,b),pt(t0,r0,b),j===1?pigments[2]:pigments[0]);
    }
  }
  for(let layer=0;layer<2;layer++){
    const n=layer?8+(variant%3)*2:6+(variant%2)*2;
    for(let i=0;i<n;i++){
      const a=(i+layer*.48)*span/n,w=span/n*.46,lo=layer?.065:.22,hi=layer?.68:.985;
      const leaf=[[lo,.09],[lo+(hi-lo)*.34,.92],[lo+(hi-lo)*.56,1],[hi-(hi-lo)*.12,.46],[hi,.018]];
      for(let k=1;k<leaf.length;k++){
        const [bt,bw]=leaf[k-1],[tt,tw]=leaf[k],lift=.014+layer*.047;
        for(const side of [-1,1]){
          const q=[skin(bt,a+side*bw*w,lift),skin(tt,a+side*tw*w,lift),skin(tt,a,lift+.065),skin(bt,a,lift+.065)];
          if(side===1)q.reverse();
          emit(...q,side<0?pigments[layer?1:2]:pigments[layer?0:3]);
        }
      }
    }
  }
}

function drawFieldPlanScenery(ctx, zone) {
  const S=TILE, W=GRID_W*S,H=GRID_H*S;
  const city=zone.parentCity||zone.id||state.zoneId;
  const stone=['dura','palmyra','alexandria'].includes(city);
  const indoor=Boolean(zone.indoor),route=!zone.cityNodeId;
  const p=indoor?{ground:'#9c8264',roof:'#c2ad8b',wall:'#75654d',edge:'#ded0ae',water:'#315d61'}:
    stone?{ground:'#b4a68a',roof:'#c5bba0',wall:'#8c8068',edge:'#e7dab8',water:'#356c71'}:
    {ground:'#bd9f73',roof:'#c7ac7b',wall:'#8c704d',edge:'#ead3a0',water:'#356b70'};
  const noise=n=>{const v=Math.sin(n*12.9898+7.23)*43758.5453;return v-Math.floor(v);};
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
  const line=(x,y,a,b,c,width=1)=>{ctx.strokeStyle=c;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()};
  const ellipse=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill()};
  const at=(x,y)=>zone.grid[y]?.[x]||'';
  const rng=(x,y,n)=>noise(x*47+y*157+n*659);
  ctx.save();rect(0,0,W,H,p.ground);
  // Fine grain and worn flagstones give traversable streets their own visual material.
  for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
    const c=at(x,y),px=x*S,py=y*S;
    if(c==='~'){
      const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,p.water);g.addColorStop(1,'#528a87');rect(px,py,S+1,S+1,g);
      for(let n=0;n<12;n++){const a=px+rng(x,y,n+1)*S,b=py+rng(x,y,n+31)*S;line(a,b,Math.min(px+S,a+7+rng(x,y,n+61)*17),b-.8,'#d8e9d419',.9)}
      for(const [dx,dy]of [[0,-1],[-1,0],[1,0],[0,1]])if(at(x+dx,y+dy)&&at(x+dx,y+dy)!=='~'){
        if(dx)rect(px+(dx<0?0:S-6),py,6,S,'#d7bf8e');else rect(px,py+(dy<0?0:S-6),S,6,'#d7bf8e');
      }
      continue;
    }
    rect(px,py,S+1,S+1,indoor?'#a28a6c':c==='S'?'#c9ad7e':p.ground);
    const paved=(indoor&&zone.interiorKind==='temple')||c===':'||(!zone.archaeologyRevision&&stone&&!['#','R','W','G','S'].includes(c));
    if(paved){
      for(let r=0;r<3;r++)for(let k=0;k<3;k++){
        const ox=(r%2)*S/6,xx=px+k*S/3-ox,yy=py+r*S/3;
        ctx.save();ctx.beginPath();ctx.rect(px,py,S,S);ctx.clip();
        rect(xx+1.2,yy+1.2,S/3-2.4,S/3-2.4,indoor?(rng(x+k,y+r,3)>.5?'#a88d6e':'#9c8267'):(rng(x+k,y+r,3)>.5?'#b9ae95':'#b0a58b'));
        line(xx+3,yy+3,xx+S/3-3,yy+3,indoor?'#c2a78452':'#e4d8b15e');ctx.restore();
      }
    }
    for(let n=0;n<38;n++){
      const a=px+rng(x,y,n+100)*S,b=py+rng(x,y,n+200)*S;
      rect(a,b,1+rng(x,y,n+300)*2.5,.6+rng(x,y,n+400),n%3?'#55493613':'#f6e7ba2a');
    }
    if(c==='='&&city==='alexandria'){
      rect(px,py,S,S,'#b7ae93');for(let k=0;k<4;k++){line(px+2,py+7+k*20,px+S-2,py+7+k*20,'#928e7766',1.5);line(px+(k%2?25:51),py+k*20,px+(k%2?25:51),py+(k+1)*20,'#8a8b7560');}
      line(px+3,py,px+3,py+S,'#e2d4af',4);line(px+S-3,py,px+S-3,py+S,'#928b72',4);
    }else if(c==='='){
      rect(px,py+2,S,S-4,'#b5a07b');for(let n=0;n<6;n++)line(px+3,py+8+n*12,px+S-3,py+8+n*12,'#806d4f80',1.5);
      line(px,py+2,px+S,py+2,'#e8d3a5',4);line(px,py+S-3,px+S,py+S-3,'#7b6d52',4);
    }
    if(c==='U'){for(let k=0;k<3;k++)line(px+8+k*24,py+S-9,px+14+k*24,py+S-15,'#746d5436',1);}
    if(c==='G'){
      rect(px+3,py+3,S-6,S-6,'#7c8054');
      for(let r=0;r<5;r++){line(px+8,py+12+r*13,px+S-7,py+12+r*13,'#5e6540',4);for(let k=0;k<7;k++){const a=px+10+k*9,b=py+11+r*13;line(a,b,a-3,b-5,'#a9ad68',2);line(a,b,a+4,b-5,'#90985c',2)}}
    }
  }
  // Outdoor edges are rocky terrain, not a rectangular rim of grid cells.
  for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
    const c=at(x,y),px=x*S,py=y*S;
    // V9 terrain refinement: match the existing 3D terrain, not a universal boulder border.
    const rockyTerrain=city==='elephantine'||(city==='lycopolis'&&x<3)||route;
    if(c==='R'&&!rockyTerrain){
      for(let n=0;n<12;n++){
        const a=px+rng(x,y,n+800)*S,b=py+rng(x,y,n+900)*S,r=1+rng(x,y,n+1000)*3;
        ellipse(a+1,b+1,r,r*.45,'#574e3433');ellipse(a,b,r*.9,r*.4,n%2?'#c9b58c':'#a59473');
      }
      for(let n=0;n<2;n++){const a=px+rng(x,y,n+1400)*S,b=py+rng(x,y,n+1500)*S;line(a,b,a-3,b-4,'#7b7c5840');line(a,b,a+3,b-5,'#8e8a6140');}
    }
    if((c==='R'&&rockyTerrain)||(route&&c==='#')){
      for(let n=0;n<4;n++){
        const a=px+8+rng(x,y,n+800)*55,b=py+12+rng(x,y,n+900)*51,r=15+rng(x,y,n+1000)*20;
        ellipse(a+7,b+12,r*.8,r*.36,'#3d443b32');
        poly([[a-r,b+7],[a-r*.72,b-r*.42],[a+r*.2,b-r*.7],[a+r*.8,b-r*.25],[a+r,b+7],[a+5,b+r*.38]],'#a39171');
        poly([[a-r*.72,b-r*.42],[a+r*.2,b-r*.7],[a+5,b+2],[a-r,b+7]],'#c4b28b');
        poly([[a+5,b+2],[a+r*.2,b-r*.7],[a+r*.8,b-r*.25],[a+r,b+7],[a+5,b+r*.38]],'#82785e');
      }
    }
    if(c==='F'&&zone.id==='w_tuna_galleries'){rect(px,py,S+1,S+1,'#675442');for(let j=0;j<3;j++)line(px+2,py+(j+.33)*S/3,px+S-2,py+(j+.48)*S/3,'#92785b',1.5);}
    if(c==='F'&&!northernTempleFootprint(zone.id,x,y)&&zone.id!=='w_tuna_galleries'&&zone.id!=='w_athens'&&zone.id!=='w_athens_cella'&&!(zone.id==='w_rome'&&((x>=4&&x<=7&&y>=3&&y<=6)||(x>=10&&x<=12&&y===7)))&&zone.id!=='w_oxyrhynchus'&&zone.id!=='w_amarna'){rect(px+7,py+13,S-8,S-10,'#37433835');rect(px+3,py+5,S-6,S-10,p.wall);rect(px+3,py+3,S-6,S-13,p.roof);rect(px+3,py+3,S-6,5,p.edge);for(let k=0;k<3;k++)line(px+8,py+17+k*17,px+S-8,py+17+k*17,'#82775f77');}
    if(c==='W'){
      rect(px+7,py+12,S,S-9,'#273b373d');rect(px,py+5,S,S-12,p.wall);rect(px,py,S,S-18,p.roof);
      for(let r=0;r<4;r++){line(px,py+12+r*13,px+S,py+12+r*13,'#7b715b70');for(let k=0;k<4;k++)line(px+k*24+(r%2)*12,py+r*13,px+k*24+(r%2)*12,py+(r+1)*13,'#8b7b604c')}
      rect(px,py,S,5,p.edge);line(px,py+S-17,px+S,py+S-17,'#e6d0a0',3);
    }
  }
  // Connected house cells share their roofs; only exposed edges have parapets.
  const isHouse=c=>'#BMHC'.includes(c)&&c!=='';
  if(!route)for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
    const c=at(x,y);if(!isHouse(c))continue;const px=x*S,py=y*S;
    if(indoor){
      rect(px,py,S,S,p.roof);
      if(!isHouse(at(x,y-1)))rect(px,py,S,5,p.edge);
      if(!isHouse(at(x-1,y)))rect(px,py,5,S,p.edge);
      if(!isHouse(at(x+1,y)))rect(px+S-5,py,5,S,'#ad9977');
      if(!isHouse(at(x,y+1))){rect(px,py+S-20,S,20,'#645b48');rect(px,py+S-22,S,3,p.edge);}continue;
    }
    const left=isHouse(at(x-1,y)),right=isHouse(at(x+1,y)),top=isHouse(at(x,y-1)),bottom=isHouse(at(x,y+1));
    if(!bottom){rect(px+10,py+S-8,S,18,'#243e373a');rect(px+3,py+S-17,S-3,17,p.wall)}
    if(!right)rect(px+S-2,py+8,13,S-12,'#243e3726');
    rect(px+(left?0:2),py+(top?0:2),S-(left?0:2)-(right?0:2),S-(top?0:2)-(bottom?0:18),p.roof);
    for(let n=0;n<45;n++){const a=px+5+rng(x,y,n+1100)*(S-10),b=py+4+rng(x,y,n+1200)*(S-26);rect(a,b,1+rng(x,y,n+1300)*4,1,'#574a2922')}
    if(!top){rect(px+2,py+2,S-4,7,p.edge);rect(px+2,py+9,S-4,3,'#86734c45')}
    if(!left){rect(px+2,py+4,6,S-(bottom?0:22),p.edge);rect(px+8,py+6,3,S-(bottom?0:26),'#89745136')}
    if(!right)rect(px+S-7,py+4,5,S-(bottom?22:4),'#b19a6d');
    if(!bottom){rect(px+2,py+S-24,S-4,7,p.edge);line(px+5,py+S-6,px+S-3,py+S-6,'#6d614c',1)}
    if(rng(x,y,1400)>.68){rect(px+24,py+23,24,20,'#716346');rect(px+26,py+24,20,16,'#94805b');for(let k=0;k<4;k++)line(px+29+k*5,py+25,px+29+k*5,py+39,'#5c533d',1)}
    if(!bottom&&rng(x,y,1600)>.45){rect(px+25,py+S-16,24,16,'#3d4539');rect(px+23,py+S-19,28,4,'#6f6045');line(px+30,py+S-14,px+30,py+S-1,'#69715a');}
  }
  function palm(x,y,size=1){
    ellipse(x+13*size,y+10*size,30*size,12*size,'#263c3930');line(x,y,x-3*size,y-38*size,'#685c3f',6*size);
    for(let n=0;n<6;n++)line(x-3*size,y-(n*6+3)*size,x+2*size,y-(n*6+5)*size,'#aa9670',2*size);
    for(let n=0;n<8;n++){const a=n*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a),cx=x-3*size,cy=y-38*size;
      poly([[cx,cy],[cx+dx*29*size-dy*6*size,cy+dy*17*size+dx*4*size],[cx+dx*38*size,cy+dy*24*size+7*size],[cx+dx*20*size+dy*4*size,cy+dy*14*size-dx*3*size]],n%2?'#657351':'#7d8553');}
    ellipse(x-2*size,y-37*size,5*size,4*size,'#a19858');
  }
  for(let y=1;y<GRID_H-1;y++)for(let x=1;x<GRID_W-1;x++){
    const c=at(x,y),px=x*S,py=y*S;
    if(c==='T')palm(px+40,py+64,1.15);
    if(c==='G'&&at(x,y-1)!=='G'&&rng(x,y,2000)>.58)palm(px+18,py+22,.7);
    if(c==='L'&&!zone.landmarks?.some(l=>l.x===x&&l.y===y)){
      ellipse(px+44,py+60,26,10,'#263c392f');rect(px+12,py+49,56,12,'#8e8266');rect(px+10,py+45,56,8,'#d1bd94');
      rect(px+26,py+14,25,34,'#a19070');rect(px+23,py+11,31,7,'#dfcca4');rect(px+31,py+20,15,22,'#786d54');
      for(let n=0;n<4;n++)line(px+33,py+24+n*5,px+43,py+24+n*5,'#c4b58c',1);
    }
  }
  paintFieldCoast(ctx,zone);paintFieldLandmarks(ctx,zone);
  northernTemplePlan(ctx,zone,S);
  if(indoor){
    // A woven floor mat anchors the shared seating area without changing collisions.
    const table=(zone.furniture||[]).find(f=>f.type==='table');
    if(table){const x=table.x*S-30,y=table.y*S-10;rect(x,y,140,145,'#674d42');rect(x+5,y+5,130,135,'#915d46');
      for(let n=0;n<8;n++)line(x+10,y+12+n*17,x+130,y+12+n*17,n%2?'#ac845f':'#604a3f',2);
      rect(x+9,y+9,122,3,'#c1a57b');rect(x+9,y+133,122,3,'#c1a57b');}
    // Furniture is painted as objects, not letter tiles. The bounds match collision cells.
    for(const f of zone.furniture||[]){
      if(f.detailKind||['oven','loom','amphora','basket','rope','net','well','crate','reedmat','columnbase','threshold','stoneblock','sphinx','bench'].includes(f.type))continue;
      const x=f.x*S,y=f.y*S;ellipse(x+44,y+65,30,10,'#20333135');
      if(f.type==='column'){
        ellipse(x+47,y+59,28,14,'#1b342b4a');rect(x+15,y+51,50,18,'#8b8671');rect(x+12,y+47,53,12,'#d4c8a4');
        rect(x+25,y+17,28,35,'#aaa48b');rect(x+25,y+17,10,35,'#ded4b6');rect(x+47,y+17,6,35,'#7d816d');
        ellipse(x+39,y+17,18,8,'#e6d8b8');line(x+35,y+25,x+35,y+47,'#b2ad92');line(x+43,y+24,x+43,y+48,'#8c927d');
      }else if(f.type==='altar'){
        rect(x+21,y+39,43,24,'#8e8670');rect(x+16,y+31,52,23,'#c8bc9b');rect(x+13,y+25,55,20,'#dfd1ad');
        line(x+17,y+29,x+64,y+29,'#f0e4c2',2);line(x+17,y+44,x+64,y+44,'#a29472',2);
      }else if(f.type==='naos'){
        rect(x+11,y+55,58,17,'#8d846b');rect(x+8,y+51,61,9,'#d6c9a6');rect(x+21,y+15,39,38,'#657061');
        rect(x+16,y+15,10,41,'#c8bc98');rect(x+54,y+15,10,41,'#b1aa8b');rect(x+12,y+10,55,10,'#e0d3af');rect(x+15,y+5,49,6,'#c2b48f');
      }else if(f.type==='basin'){
        ellipse(x+41,y+48,28,23,'#88856f');ellipse(x+39,y+39,29,22,'#d0c4a2');ellipse(x+39,y+38,23,16,'#7d8f7c');ellipse(x+39,y+38,18,12,'#416c68');
        line(x+28,y+34,x+47,y+34,'#cad9bf88',1.5);line(x+34,y+41,x+50,y+41,'#cad9bf66');
      }else if(f.type==='relief'){
        rect(x+18,y+24,49,40,'#7d806b');poly([[x+13,y+19],[x+57,y+13],[x+64,y+51],[x+18,y+58]],'#c3b897');
        line(x+15,y+20,x+55,y+15,'#e5d8b6',3);line(x+19,y+57,x+62,y+51,'#a39777',2);
        // Uninscribed surface: never invent an ancient text or ritual scene.
      }else if(f.type==='scrolls'){
        rect(x+9,y+31,63,37,'#64543d');rect(x+7,y+20,64,38,'#a78d60');line(x+10,y+23,x+68,y+23,'#d0b688',2);
        for(const [a,b,l]of [[17,31,33],[22,40,34],[39,49,24]]){rect(x+a,y+b,l,7,'#e5d3a3');ellipse(x+a,y+b+3.5,4,5,'#f0e0b7');ellipse(x+a+l,y+b+3.5,3,4,'#9c8660');line(x+a+8,y+b+1,x+a+l-3,y+b+1,'#f5e5be');}
      }else if(f.type==='shelf'){
        rect(x+12,y+9,57,62,'#5b503b');rect(x+16,y+12,49,54,'#786445');rect(x+9,y+7,6,66,'#a68b60');rect(x+65,y+7,6,66,'#8a7653');
        for(let row=0;row<3;row++){const yy=y+16+row*17;rect(x+14,yy+13,52,4,'#b49b6d');for(let k=0;k<3;k++){rect(x+19+k*14,yy+2,9,10,'#d6c6a0');ellipse(x+23+k*14,yy+2,5,3,'#ede0b6');ellipse(x+23+k*14,yy+2,1.5,1.5,'#998863');}}
      }else if(f.type==='bed'){
        rect(x+12,y+11,57,63,'#66523b');rect(x+16,y+10,49,58,'#d5c6a2');rect(x+18,y+30,45,35,'#8d7466');
        rect(x+21,y+14,35,13,'#eee2c4');line(x+20,y+37,x+60,y+37,'#c2a88b',2);for(let k=0;k<5;k++)line(x+20+k*9,y+41,x+20+k*9,y+61,'#66575255');
        rect(x+10,y+8,5,68,'#715b3e');rect(x+66,y+8,5,68,'#715b3e');
      }else if(f.type==='jar'||f.type==='jars'){
        for(const [a,b,r]of f.type==='jars'?[[29,47,18],[54,31,15],[55,62,12]]:[[40,45,25]]){ellipse(x+a,y+b,r,r*.88,'#9d6745');ellipse(x+a-3,y+b-4,r*.72,r*.7,'#bc8357');ellipse(x+a,y+b-r*.6,r*.4,r*.24,'#624b36');ellipse(x+a,y+b-r*.66,r*.45,r*.16,'#d39e6b');}
      }else if(f.type==='lamp'){
        rect(x+30,y+35,22,34,'#6a5c42');ellipse(x+40,y+34,20,10,'#b79258');ellipse(x+40,y+34,13,5,'#66513b');ellipse(x+44,y+29,3,6,'#f0d297');
      }else if(f.type==='screen'){
        rect(x+13,y+13,57,49,'#876c48');for(let n=0;n<7;n++)rect(x+15+n*8,y+13,3,49,'#b49a6b');rect(x+10,y+61,64,6,'#5f523b');
      }else if(f.type==='stool'){
        rect(x+24,y+33,32,29,'#615038');rect(x+21,y+27,38,27,'#a18758');line(x+24,y+34,x+55,y+34,'#c2ac7e');
      }else{
        rect(x+9,y+28,63,40,'#5e513b');rect(x+7,y+17,64,43,'#a3895f');line(x+9,y+21,x+68,y+21,'#cdb98a',3);
        for(let k=0;k<4;k++)line(x+12,y+28+k*8,x+67,y+28+k*8,'#76644855');
        if(['desk','counter','shelf'].includes(f.type)){rect(x+18,y+29,19,23,'#ded0a8');line(x+22,y+35,x+33,y+35,'#9e9476');line(x+22,y+40,x+33,y+40,'#9e9476');ellipse(x+51,y+33,8,5,'#6e5838');rect(x+44,y+33,14,5,'#d8c69d');}
      }
    }
    paintNileTemplePlan(ctx,zone,S);
    if(zone.surveyedCourt) {
      for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
        const code=zone.grid[y][x],cx=(x+.5)*S,cy=(y+.5)*S;
        if(code==='O'){
          if(zone.surveyedCourt==='habu'){
            rect(cx-S*.26,cy-S*.24,S*.52,S*.48,'#a48d6d');
            rect(cx-S*.20,cy-S*.20,S*.40,S*.36,'#dac5a2');
          }else{
            const radius=zone.surveyedCourt==='khonsu'&&y<=4&&(x===6||x===9)?S*.34:S*.26;
            ellipse(cx,cy,radius,radius*.84,'#957e60');
            ellipse(cx,cy-S*.04,radius*.87,radius*.70,'#dbc8a6');
          }
        }
      }
      if(zone.surveyedCourt==='khonsu'||zone.surveyedCourt==='berenike'){
        const y0=zone.surveyedCourt==='khonsu'?5.05:7.0;
        for(let k=0;k<4;k++)line(6.9*S,(y0+k*.12)*S,8.97*S,(y0+k*.12)*S,'#857255',2);
      }
    }
    paintSceneDetails(ctx,zone);paintInteriorAmbience(ctx,zone);
    const light=ctx.createRadialGradient(W*.48,H*.48,40,W*.48,H*.48,W*.62);light.addColorStop(0,'#f4dcaa08');light.addColorStop(.65,'#3935260c');light.addColorStop(1,'#273d3659');rect(0,0,W,H,light);
  }else{
    for(const [door,label]of [[zone.innDoor,'宿'],[zone.houseDoor,'戸'],...(zone.specialDoors||[]).map(d=>[d,d.symbol||'門'])])if(door){
      const x=door.x*S,y=door.y*S;
      if(label==='殿'||label==='書'){
        ellipse(x+45,y+67,31,11,'#203d373d');rect(x+10,y+61,61,12,'#b3a47f');rect(x+7,y+57,61,8,'#daceac');
        rect(x+22,y+23,39,35,'#345047');rect(x+17,y+21,10,38,'#d5c8a5');rect(x+55,y+21,10,38,'#b4ac8a');rect(x+12,y+15,57,10,'#e2d1aa');
        rect(x+27,y+30,28,25,'#203f36');ctx.fillStyle='#f0e5c8';ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText(label,x+41,y+48);continue;
      }
      rect(x+25,y+40,34,38,'#4c4b3b');rect(x+29,y+42,26,32,'#6d6047');for(let n=0;n<4;n++)line(x+31+n*6,y+43,x+31+n*6,y+74,'#3e4337');rect(x+21,y+36,42,6,'#d4bd8b');rect(x+22,y+75,39,5,'#dccba5');
      rect(x+51,y+10,24,25,'#354842');ctx.strokeStyle='#c6b98d';ctx.lineWidth=1;ctx.strokeRect(x+51.5,y+10.5,23,24);ctx.fillStyle='#f0e5c8';ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText(label,x+63,y+29);
    }
    paintSceneDetails(ctx,zone);
    const light=ctx.createLinearGradient(0,0,W,H);light.addColorStop(0,'#f3d89c13');light.addColorStop(1,'#1b414435');rect(0,0,W,H,light);
  }
  ctx.restore();
}
function paintNileTemplePlan(ctx,zone,scale){
  // Keep formal axes, aisles and individual column silhouettes legible on the plan.
  const id=zone.id;
  if(!['esna_hypostyle','komombo_halls','temple_philae_isis','antinoe_court','temple_kellis','khnum_temple','philae_isis_cella','gebelein_shrine','temple_elephantine'].includes(id))return;
  ctx.save();ctx.scale(scale,scale);
  const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  if(id==='komombo_halls'||id==='philae_isis_cella'){
    for(const x of id==='komombo_halls'?[5.5,10.5]:[8]){
      for(const y of [2.2,4.7]){box(x-.91,y,.22,.46,'#af9471');box(x+.69,y,.22,.46,'#af9471');box(x-.70,y+.16,1.4,.065,'#b5a487');}
    }
  }else if(id==='temple_kellis'){
    for(const y of [6.54,7.32]){ctx.fillStyle='#bfa47b';ctx.beginPath();ctx.ellipse(3.40,y,.46,.32,0,0,2*Math.PI);ctx.fill();ctx.fillStyle='#728782';ctx.beginPath();ctx.ellipse(3.40,y,.29,.17,0,0,2*Math.PI);ctx.fill();}
  }else if(id==='khnum_temple'||id==='temple_elephantine'){
    for(const [x,y] of id==='khnum_temple'?[[2.10,4.48],[2.10,6.38]]:[[7.40,2.49],[9.35,2.49]])box(x-.16,y-.24,.35,.50,'#b58775');
  }else if(id==='gebelein_shrine'){
    for(const x of [1.33,14.50])for(let j=0;j<8;j++)box(x,1.49+j*.91,.22,.86,j%2?'#be9776':'#ae8765');
  }else{
    for(let y=0;y<zone.grid.length;y++)for(let x=0;x<zone.grid[y].length;x++)if(zone.grid[y][x]==='O'){
      const cx=x+.5,cy=y+.50;
      ctx.fillStyle=id==='esna_hypostyle'?'#427d7e':'#c6ae85';
      ctx.beginPath();ctx.arc(cx,cy,.31,0,2*Math.PI);ctx.fill();
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;ctx.fillStyle=id==='esna_hypostyle'?(j%2?'#be8e55':'#85a287'):'#ddc79f';
        ctx.beginPath();ctx.ellipse(cx+.185*Math.cos(a),cy+.185*Math.sin(a),.122,.066,a,0,2*Math.PI);ctx.fill();
      }
      box(cx-.10,cy-.10,.20,.20,'#e4c99a');
    }
  }
  ctx.restore();
}

function drawCachedFieldPlan(ctx,zone){
  const key=(zone.id||state.zoneId)+'|v9|'+zone.grid.join('')+'|'+(zone.furniture?.length||0)+'|'+(zone.detailProps?.length||0)+'|'+(zone.districtDoors?.length||0)+'|'+(zone.specialDoors||[]).map(d=>d.target+':'+d.x+','+d.y).join(';');
  let image=fieldPlanCache.get(key);
  // A map larger than 16 x 11 (true scale) is drawn at a reduced size, at most 4096 px a side, and stretched back.
  if(!image){const s=Math.min(1,4096/(GRID_W*TILE),4096/(GRID_H*TILE));image=document.createElement('canvas');image.width=Math.ceil(GRID_W*TILE*s);image.height=Math.ceil(GRID_H*TILE*s);const c=image.getContext('2d');c.scale(s,s);drawFieldPlanScenery(c,zone);if(fieldPlanCache.size>=3)fieldPlanCache.delete(fieldPlanCache.keys().next().value);fieldPlanCache.set(key,image);}
  ctx.drawImage(image,0,0,GRID_W*TILE,GRID_H*TILE);
}
let fieldPlanCamera=null;
function updateFieldPlanCamera(canvas){
  const rect=canvas.getBoundingClientRect(),width=Math.max(1,rect.width),height=Math.max(1,rect.height);
  const dpr=Math.min(width<650?1.5:2,window.devicePixelRatio||1),scale=Math.max(width/(GRID_W*TILE),height/(GRID_H*TILE),state.zoneId==='alexandria_polis'?Math.min(.76,Math.max(.34,width/1800)):0);
  const px=(visualPlayer.x+.5)*TILE,py=(visualPlayer.y+.5)*TILE;
  const offsetX=Math.min(0,Math.max(width-GRID_W*TILE*scale,width*.5-px*scale));
  const bottomSpace=width<650?145:100,topSpace=width<650?80:60;
  const offsetY=Math.min(topSpace,Math.max(Math.min(0,height-GRID_H*TILE*scale-bottomSpace),height*.46-py*scale));
  const bw=Math.max(1,Math.round(width*dpr)),bh=Math.max(1,Math.round(height*dpr));
  if(canvas.width!==bw)canvas.width=bw;if(canvas.height!==bh)canvas.height=bh;
  fieldPlanCamera={width,height,dpr,scale,offsetX,offsetY};return fieldPlanCamera;
}


    function drawOverworld() {
      if(diorama.render()) return;
      const canvas = document.getElementById("overworldCanvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      animTick += 1;
      const now = performance.now();
      const zone = getCurrentZone();
      const pal = THEME_PALETTES[zone.theme] || THEME_PALETTES.mesopotamia;

      const pT = Math.min(1, (now - visualPlayer.moveStart) / visualPlayer.moveDur);
      const easeP = 1 - Math.pow(1 - pT, 2);
      visualPlayer.x = visualPlayer.fromX + (state.px - visualPlayer.fromX) * easeP;
      visualPlayer.y = visualPlayer.fromY + (state.py - visualPlayer.fromY) * easeP;

      const fT = Math.min(1, (now - visualFollower.moveStart) / visualFollower.moveDur);
      const easeF = 1 - Math.pow(1 - fT, 2);
      visualFollower.x = visualFollower.fromX + (followerPos.x - visualFollower.fromX) * easeF;
      visualFollower.y = visualFollower.fromY + (followerPos.y - visualFollower.fromY) * easeF;

      const camera=updateFieldPlanCamera(canvas);
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle=zone.indoor?'#8d775b':'#b39b73';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.save();ctx.setTransform(camera.scale*camera.dpr,0,0,camera.scale*camera.dpr,camera.offsetX*camera.dpr,camera.offsetY*camera.dpr);

      if(zone.id==='alexandria_polis')mhCityLinks.plan(ctx,zone,camera,TILE);else drawCachedFieldPlan(ctx,zone);
      // Quiet destination and discovery markers; meaning is also shown by the nearby action prompt.
      if(zone.id!=='alexandria_polis')for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
        const ch=zone.grid[y][x];if(!'^v<>'.includes(ch))continue;
        const cx=x*TILE+40,cy=y*TILE+44;
        ctx.fillStyle='#172f2be0';roundRectPath(ctx,cx-21,cy-17,42,32,3);ctx.fill();ctx.strokeStyle='#d4c093';ctx.lineWidth=1;ctx.stroke();
        ctx.fillStyle='#eee2c2';ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText((typeof gateCompassLabel==='function'?gateCompassLabel(zone,ch):(ch==='^'?'北':ch==='v'?'南':ch==='<'?'西':'東')),cx,cy+5);
      }
      (zone.landmarks||[]).forEach(lm=>{
        const seen=state.discoveredLandmarks.includes(lm.id),hasRelic=Boolean(lm.relicId&&!state.relicsFound.includes(lm.relicId)),x=lm.x*TILE+40,y=lm.y*TILE+5;
        ctx.fillStyle=seen?'#405c4a':'#172f2be8';ctx.beginPath();ctx.arc(x,y,10,0,Math.PI*2);ctx.fill();ctx.strokeStyle=seen?'#99b291':'#d2bc84';ctx.lineWidth=1;ctx.stroke();
        ctx.fillStyle='#ecdfbd';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText(seen?'✓':hasRelic?'+':'?',x,y+4);
      });

      // LAYER 4: Footstep Dust Puffs
      footstepPuffs = footstepPuffs.filter((p) => p.alpha > 0.03);
      footstepPuffs.forEach((p) => {
        p.r += 0.25;
        p.alpha *= 0.90;
        ctx.fillStyle = `rgba(240, 222, 185, ${p.alpha})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });

      // Furniture and doorways are part of the cached scene.
      // LAYER 5: Depth-Sorted Studio-Painted Alpha-Transparent HD-2D Character Sprites!
      const entities = [];
      zone.npcs.forEach((npc) => {
        if (npc.role === "chest" && state.openedChests.includes(npc.id)) return;
        entities.push({ kind: "npc", y: npc.y, data: npc });
      });
      if (state.party.length > 1) {
        /* Reference cards do not appear as historical travelling companions. */
      }
      if(getStarterCompanion())entities.push({ kind: "follower", y: visualFollower.y });
      entities.push({ kind: "player", y: visualPlayer.y });
      entities.sort((a, b) => a.y - b.y);

      entities.forEach((ent) => {
        if (ent.kind === "npc") {
          const npc = ent.data;
          const nx = npc.x * TILE + 40;
          const footY = npc.y * TILE + 64;

          if (npc.role === "chest") {
            ctx.fillStyle = "rgba(0,0,0,0.45)";
            ctx.beginPath(); ctx.ellipse(nx, footY - 4, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#7c2d12";
            roundRectPath(ctx, nx - 18, footY - 26, 36, 22, 4);
            ctx.fill();
            ctx.strokeStyle = "#fbbf24";
            ctx.lineWidth = 2.2;
            ctx.stroke();
            ctx.fillStyle = "#fde047";
            ctx.fillRect(nx - 4, footY - 18, 8, 7);
            drawSleekTag(ctx, nx, footY - 38, npc.name, "#fbbf24", "#fef3c7", 0.85);
            return;
          }

          const defeated = npc.role === "trainer" && state.defeatedTrainers.includes(npc.id);
          const gymCleared = npc.role === "gym" && state.clearedNodes.includes(npc.nodeId);
          const spKey = npc.sprite || resolveSpeciesSpriteKey(npc.speciesId, npc.nodeId || zone.cityNodeId, npc.role);

          drawHd2dSprite(ctx, spKey, nx, footY, npc.role === "gym" ? 104 : 94, {
            flipX: npc.x > 8,
            isMoving: false,
            auraColor: null
          });

          const iconChar=npc.role==='gym'?(gymCleared?'✓':'◆'):npc.role==='healer'||npc.role==='innkeeper'?'宿':npc.role==='trainer'&&!defeated?'問':'話';
          const iconCol=(gymCleared||defeated)?'#a5b99b':'#d1bd8b';
          const floatY=footY-(npc.role==='gym'?113:103);
          ctx.fillStyle='#18302be8';roundRectPath(ctx,nx-13,floatY-12,26,24,3);ctx.fill();ctx.strokeStyle=iconCol;ctx.lineWidth=1;ctx.stroke();
          ctx.fillStyle='#efe5ca';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(iconChar,nx,floatY);ctx.textBaseline='alphabetic';
        } else if (ent.kind === "follower") {
          const fx = visualFollower.x * TILE + 40;
          const fy = visualFollower.y * TILE + 64;
          const fMoving = (now - visualFollower.moveStart) < visualFollower.moveDur;
          const fSprite = getStarterCompanion()?.sprite || "pattig";
          drawHd2dSprite(ctx, fSprite, fx, fy, 92, {
            flipX: state.pDir === "left",
            isMoving: fMoving
          });
        } else if (ent.kind === "player") {
          const px = visualPlayer.x * TILE + 40;
          const py = visualPlayer.y * TILE + 64;
          const pMoving = (now - visualPlayer.moveStart) < visualPlayer.moveDur;
          const lead = getLeadMember();
          const pSprite = "adda"; // The explorer remains Adda when another card leads a debate.
          drawHd2dSprite(ctx, pSprite, px, py, 100, {
            flipX: state.pDir === "left",
            isMoving: pMoving,
            auraColor: null
          });
        }
      });

      // LAYER 6: Show single sleek target label ONLY on hovered or adjacent target (zero map clutter!)
      const nearTarget = findNearestAdjacentTarget(zone);
      if (hoverTile) {
        const hLm = (zone.landmarks || []).find((l) => l.x === hoverTile.x && l.y === hoverTile.y);
        const hNpc = zone.npcs.find((n) => n.x === hoverTile.x && n.y === hoverTile.y && !(n.role === "chest" && state.openedChests.includes(n.id)));
        if (hLm) drawSleekTag(ctx, hLm.x * TILE + 40, hLm.y * TILE + 18, hLm.label, "#c7b184", "#eee1c1", 0.92);
        else if (hNpc) drawSleekTag(ctx, hNpc.x * TILE + 40, hNpc.y * TILE - 46, hNpc.name, "#c7b184", "#eee1c1", 0.92);
      } else if (nearTarget) {
        drawSleekTag(ctx, nearTarget.x * TILE + 40, nearTarget.y * TILE + 14, nearTarget.shortLabel, "#c7b184", "#eee1c1", 0.90);
      }

      if (hoverTile && hoverTile.x >= 0 && hoverTile.x < GRID_W && hoverTile.y >= 0 && hoverTile.y < GRID_H) {
        const hx = hoverTile.x * TILE + 40;
        const hy = hoverTile.y * TILE + 54;
        ctx.strokeStyle = "rgba(217, 200, 153, 0.85)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(hx, hy, 30, 13, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (alertBubble && Date.now() < alertBubble.until) {
        const bx = alertBubble.x * TILE + 40;
        const by = alertBubble.y * TILE - 36;
        ctx.fillStyle = "#fffbeb";
        roundRectPath(ctx, bx - 15, by - 28, 30, 28, 7);
        ctx.fill();
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = "#dc2626";
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", bx, by - 7);
      }

      ctx.restore();
    }

    function startOverworldLoop() {
      if (overworldAnimId) cancelAnimationFrame(overworldAnimId);
      let lastFrame=0;
      function frame() {
        if (lastFieldSpeech.readingKey) recordVisibleFieldReading();
        if (state.currentTab === "field" && !document.hidden && (!fieldPaused() || (window.__field3dActive && typeof activeConversation!=='undefined' && activeConversation && !['discoveryModal','readerModal','battleDetailModal','campMenuModal'].some(id=>!document.getElementById(id)?.classList.contains('hidden')))) && performance.now()-lastFrame>(window.__field3dActive?5:32)) {lastFrame=performance.now();drawOverworld();}
        overworldAnimId = requestAnimationFrame(frame);
      }
      frame();
    }

    let dialogueStepCounter = 0;
    function recordVisibleFieldReading() {
      const box = document.getElementById('fieldDialogueBoxWrap');
      if (box.classList.contains('hidden')) { lastFieldSpeech.readingKey = null; return; }
      if (document.hidden || state.currentTab !== 'field' || fieldPaused() || document.querySelector('#prologueRoot:not(.hidden)')) return;
      const key = lastFieldSpeech.readingKey;
      lastFieldSpeech.readingKey = null;
      FIELD_RULES.rewardReading(key);
    }
    function setFieldDialogue(speaker, text, voicePersona = "Orus", autoSpeak = false, readingKey = null) {
      const wrap = document.getElementById("fieldDialogueBoxWrap");
      if (wrap) wrap.classList.remove("hidden");
      dialogueStepCounter = 0;
      document.getElementById("fieldSpeakerLabel").textContent = speaker;
      document.getElementById("fieldDialogueText").textContent = text;
      lastFieldSpeech = { speaker, text, voice: voicePersona, readingKey };
      if (autoSpeak) {
        speakDialogue(speaker, text, voicePersona);
      }
    }

    function showCityArrivalBanner(target) {
      const banner = document.getElementById("cityArrivalBanner");
      const subEl = document.getElementById("arrivalSubText");
      const mainEl = document.getElementById("arrivalMainText");
      if (!banner || !subEl || !mainEl) return;
      const node = target.cityNodeId ? NODES.find((n) => n.id === target.cityNodeId) : null;
      subEl.textContent = node ? `${node.ancientName}  ·  ${node.lat.toFixed(2)}°N, ${node.lng.toFixed(2)}°E` : "ITER ORIENTALE · CARAVAN ROUTE";
      mainEl.textContent = target.title;
      banner.classList.remove("opacity-0");
      banner.classList.add("opacity-100");
      if (arrivalBannerTimer) clearTimeout(arrivalBannerTimer);
      arrivalBannerTimer = setTimeout(() => {
        banner.classList.remove("opacity-100");
        banner.classList.add("opacity-0");
      }, 2400);
    }

    function enterZone(zoneId, newX, newY, speakArrival = false) {
      mhWalkView.resume();
      const streetEntry=mhCityLinks.arrival(zoneId,state.zoneId);
      if(streetEntry){
        if(!state.visitedZones.includes(zoneId))state.visitedZones.push(zoneId);
        zoneId=streetEntry.zoneId;newX=streetEntry.x;newY=streetEntry.y;
      }
      haltNavigation();
      if (queuedWalkTimer) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; }
      const target = resolveGameZone(zoneId);
      if (!target) return;
      mhPersist.travel(zoneId);
      prepareInteriorTransition(target);
      state.zoneId = zoneId;
      mhGridFor(target);
      state.px = numberIn(newX,0,GRID_W-1,4);
      state.py = numberIn(newY,0,GRID_H-1,5);
      // Repair legacy coordinates before publishing any current or interpolated visual position.
      if(!archaeologicalSafePosition(target,state.px,state.py)){const pt=findSafeZoneSpawn(target);state.px=pt.x;state.py=pt.y;}
      const followerFloor=[[0,1],[-1,0],[1,0],[0,-1]].map(([dx,dy])=>({x:state.px+dx,y:state.py+dy})).find(pt=>!isBlockedTile(target,pt.x,pt.y)&&!gateDestination(target,pt.x,pt.y));
      followerPos = followerFloor || {x:state.px,y:state.py};
      visualPlayer = { x: state.px, y: state.py, fromX: state.px, fromY: state.py, moveStart: 0, moveDur: 135 };
      visualFollower = { x: followerPos.x, y: followerPos.y, fromX: followerPos.x, fromY: followerPos.y, moveStart: 0, moveDur: 145 };

      if (!state.visitedZones.includes(zoneId)) state.visitedZones.push(zoneId);
      if (target.cityNodeId) state.selectedNodeId = target.cityNodeId;
      state.graceSteps = 3;

      document.getElementById("fieldZoneBadge").textContent = target.badgeType;
      document.getElementById("fieldZoneTitle").textContent = target.title;
      const detailView = {
        w_athens_cella: ['fieldAthenaView', '神像を見上げる', 'plate_w_athens_cella_athena'],
        w_tuna_galleries: ['fieldTunaView', 'トキのミイラを間近で見る', 'plate_w_tuna_galleries_ibises']
      }[target.id];
      const previousView = document.querySelector('[data-field-detail]');
      if (previousView && previousView.id !== detailView?.[0]) previousView.remove();
      if (detailView && !document.getElementById(detailView[0])) {
        const [id, label, key] = detailView;
        const button = document.createElement('button');
        button.type = 'button';
        button.id = id;
        button.dataset.fieldDetail = '';
        button.textContent = label;
        button.style.cssText = 'min-height:44px;padding:8px 10px;border:1px solid #c9ae77;background:#24312eea;color:#fff1ce;font:500 14px/1.4 sans-serif;cursor:pointer';
        button.dataset.galleryAction = 'open';
        button.dataset.galleryKey = key;
        button.setAttribute('aria-haspopup', 'dialog');
        button.setAttribute('aria-controls', 'landmarkGalleryModal');
        document.getElementById('fieldExitBtn').before(button);
      }

      document.getElementById("zoneSignpost").textContent = `${target.title} — ${target.sub}`;
      document.getElementById("zoneHistoricalHint").textContent = target.hint;
      document.getElementById("campExploreDetails").dataset.readingKey = "zone-intro:" + target.id;
      setFieldDialogue(target.title.split("（")[0], `${target.sub}。${target.hint}`, "Orus", speakArrival,
        speakArrival ? 'section:zone-intro:' + target.id : null);
      showCityArrivalBanner(target);
      updateProximityPromptUI();
      const dlgW = document.getElementById('fieldDialogueBoxWrap');
      if (dlgW && !speakArrival) dlgW.classList.add('hidden');

      renderHUD();
      renderFieldSidebars();
      saveState();
    }

    function isBlockedTile(zone, x, y) {
      if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) return true;
      if(zone.furniture?.some(f=>f.x===x&&f.y===y))return true;
      const ch = zone.grid[y][x];
      if (ch === "F" || ch === "R" || ch === "W" || ch === "#" || ch === "~" || ch === "B" || ch === "C" || ch === "T" || ch === "H" || ch === "M" || ch === "L") return true;
      const npc = zone.npcs.find((n) => n.x === x && n.y === y && !(n.role === "chest" && state.openedChests.includes(n.id)));
      return Boolean(npc);
    }

    function checkTrainerLineOfSight(zone) {
      for (const npc of zone.npcs) {
        if (npc.role !== "trainer" || state.defeatedTrainers.includes(npc.id)) continue;
        const dx = state.px - npc.x;
        const dy = state.py - npc.y;
        const dist = Math.abs(dx) + Math.abs(dy);
        if (dist <= (npc.range || 3) && (dx === 0 || dy === 0)) {
          if (queuedWalkTimer) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; }
          alertBubble = { x: npc.x, y: npc.y, until: Date.now() + 750 };
          sfxEncounter();
          setFieldDialogue(npc.name, npc.line, npc.voice || "Fenrir", true);
          triggerFlashAndStartBattle(() => {
            startWildOrTrainerBattle(npc.speciesId, npc.lv || 8, "trainer", npc.name, npc.id, npc.voice);
          });
          return true;
        }
      }
      return false;
    }

    let encounterPending=false;
    function triggerFlashAndStartBattle(cb) {
      if(encounterPending || state.currentTab!=='field')return;
      encounterPending=true;const ticket=++encounterGeneration,origin=state.zoneId;
      const fl = document.getElementById("encounterFlashOverlay");
      if (fl) {
        fl.classList.remove("encounter-flash");
        void fl.offsetWidth;
        fl.classList.add("encounter-flash");
      }
      setTimeout(()=>{if(ticket!==encounterGeneration)return;encounterPending=false;if(state.zoneId===origin&&state.currentTab==="field"&&!document.hidden&&!fieldPaused())cb();},500);
    }

    function movePlayer(dir, inspectTarget=false, pointId=null) {
      if (state.currentTab !== "field" || document.hidden || fieldPaused() || encounterPending) return;
      state.pDir = dir;
      const zone = getCurrentZone();
      const dMap = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
      const delta = dMap[dir];
      if (!delta) return;

      const nx = state.px + delta[0];
      const ny = state.py + delta[1];

      if (nx < 0 && zone.exits.left)  { sfxSelect(); enterZone(zone.exits.left.target, zone.exits.left.x, zone.exits.left.y, true); return; }
      if (nx >= GRID_W && zone.exits.right) { sfxSelect(); enterZone(zone.exits.right.target, zone.exits.right.x, zone.exits.right.y, true); return; }
      if (ny < 0 && zone.exits.up)    { sfxSelect(); enterZone(zone.exits.up.target, zone.exits.up.x, zone.exits.up.y, true); return; }
      if (ny >= GRID_H && zone.exits.down)  { sfxSelect(); enterZone(zone.exits.down.target, zone.exits.down.x, zone.exits.down.y, true); return; }

      if (isBlockedTile(zone, nx, ny)) {
        if (queuedWalkTimer) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; }
        const sourcePoint=(zone.landmarks||[]).some(l=>l.x===nx&&l.y===ny)||(zone.furniture||[]).some(f=>f.lore&&f.x===nx&&f.y===ny);
        if(sourcePoint&&!inspectTarget){updateProximityPromptUI();return;}
        interactWithTile(nx, ny, pointId);
        return;
      }

      const now = performance.now();
      visualFollower = { x: visualFollower.x, y: visualFollower.y, fromX: followerPos.x, fromY: followerPos.y, moveStart: now, moveDur: 145 };
      followerPos = { x: state.px, y: state.py };

      footstepPuffs.push({ x: state.px * TILE + 40, y: state.py * TILE + 66, r: 4, alpha: 0.55 });
      visualPlayer = { x: visualPlayer.x, y: visualPlayer.y, fromX: state.px, fromY: state.py, moveStart: now, moveDur: 135 };
      state.px = nx;
      state.py = ny;
      state.stepsTaken += 1;
      dialogueStepCounter += 1;
      if (dialogueStepCounter >= 2) { const dw = document.getElementById('fieldDialogueBoxWrap'); if (dw) dw.classList.add('hidden'); }
      sfxStep();
      updateProximityPromptUI();

      const stepped = zone.grid[ny][nx];
      if (stepped === "^" && zone.exits.up)    { enterZone(zone.exits.up.target, zone.exits.up.x, zone.exits.up.y, true); return; }
      if (stepped === "v" && zone.exits.down)  { enterZone(zone.exits.down.target, zone.exits.down.x, zone.exits.down.y, true); return; }
      if (stepped === "<" && zone.exits.left)  { enterZone(zone.exits.left.target, zone.exits.left.x, zone.exits.left.y, true); return; }
      if (stepped === ">" && zone.exits.right) { enterZone(zone.exits.right.target, zone.exits.right.x, zone.exits.right.y, true); return; }

      renderHUD();
      if(inspectTarget&&(districtEntrance(zone,nx,ny)||(zone.specialDoors||[]).some(d=>d.x===nx&&d.y===ny)||(zone.landmarks||[]).some(l=>l.x===nx&&l.y===ny)||(zone.furniture||[]).some(f=>f.lore&&f.x===nx&&f.y===ny))){interactWithTile(nx,ny,pointId);return;}
      // V9_EXPLORATION_AT_YOUR_PACE
      // Walking never starts or replaces a debate. Conversations and the menu
      // still offer every opponent; the player chooses when to begin.
      saveState();
    }

    function walkTowardTile(tx, ty, pointId = null) {
      if (state.currentTab !== 'field' || document.hidden || fieldPaused() || encounterPending) return false;
      if (queuedWalkTimer) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; }
      const zone = getCurrentZone();
      const path = guideWalkPath(zone, tx, ty);
      if (!path) { showToast('そこへは歩いて行けません'); updateSimpleFieldAction(); return false; }
      if (path.length === 1) {
        if (pointId || districtEntrance(zone,tx,ty) || zone.specialDoors?.some(d => d.x === tx && d.y === ty)) interactWithTile(tx,ty,pointId);
        else interactInFront();
        return true;
      }
      let index = 1;
      function advance() {
        const from = path[index - 1], next = path[index];
        if (state.currentTab !== 'field' || document.hidden || fieldPaused() || encounterPending ||
            zone !== getCurrentZone() || state.px !== from.x || state.py !== from.y) {
          clearInterval(queuedWalkTimer); queuedWalkTimer = null; updateSimpleFieldAction();
          return;
        }
        const last = ++index === path.length;
        if (last) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; }
        const dir = next.x > from.x ? 'right' : next.x < from.x ? 'left' : next.y > from.y ? 'down' : 'up';
        movePlayer(dir, last, last ? pointId : null);
        updateSimpleFieldAction();
      }
      if (path.length > 2) queuedWalkTimer = setInterval(advance, fieldStepMs()-4);
      advance();
      return true;
    }

    function triggerWildEncounterInCurrentZone() {
      if(state.currentTab!=="field"||fieldPaused()||encounterPending)return;
      const zone = getCurrentZone();
      const pool = zone.wildPool || ["elchasaite"];
      const spId = pool[Math.floor(Math.random() * pool.length)];
      const sp = DEX_SPECIES.find((s) => s.id === spId) || DEX_SPECIES[4];
      const baseLv = Math.max(4, state.clearedNodes.length * 2 + 4);
      sfxEncounter();
      const rival=completeOpponentProfile(SPECIES_OPPONENTS[sp.id]);
      setFieldDialogue(rival?.name||"旅の出会い",rival?.intro||"旅人が問いかけてきた。", "Puck", true);
      triggerFlashAndStartBattle(() => {
        startWildOrTrainerBattle(sp.id, baseLv, "wild", sp.name, null, "Puck");
      });
    }

    function fieldHumanTalkTarget(zone,x,y){
      const npc=(zone.npcs||[]).find(n=>n.x===x&&n.y===y&&n.role!=='chest');
      return npc?{x,y,label:'話す：'+npc.name,shortLabel:npc.name}:null;
    }
    function findNearestAdjacentTarget(zone) {
      const standingPerson=fieldHumanTalkTarget(zone,state.px,state.py);if(standingPerson)return standingPerson;
      const standingDistrict=districtEntranceTarget(zone,state.px,state.py);if(standingDistrict)return standingDistrict;
      const standingDoor=zone.specialDoors?.find(d=>d.x===state.px&&d.y===state.py);
      if(standingDoor)return interiorTarget(zone,state.px,state.py);
      const dMap = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
      const facing = dMap[state.pDir] || [0, -1];
      const checkOrder = [
        [state.px + facing[0], state.py + facing[1]],
        [state.px, state.py - 1],
        [state.px, state.py + 1],
        [state.px - 1, state.py],
        [state.px + 1, state.py],
        [state.px, state.py]
      ];
      for (const [tx, ty] of checkOrder) {
        const person=fieldHumanTalkTarget(zone,tx,ty);if(person)return person;
        const inside=interiorTarget(zone,tx,ty);if(inside)return inside;
        const gate=gateDestination(zone,tx,ty);
        if(gate)return {x:tx,y:ty,label:"移動："+resolveGameZone(gate.target).title,shortLabel:zone.libraryWing?"部屋の出口":"街の出口"};
        const npc = zone.npcs.find((n) => n.x === tx && n.y === ty && !(n.role === "chest" && state.openedChests.includes(n.id)));
        if (npc) {
          const verb = npc.role === "chest" ? "開ける" : "話す";
          return { x: tx, y: ty, label: `${verb}：${npc.name}`, shortLabel: npc.name };
        }
        const lm = (zone.landmarks || []).find((l) => l.x === tx && l.y === ty);
        if (lm) {
          return { x: tx, y: ty, label: `調べる：${lm.label}`, shortLabel: lm.label };
        }
      }
      return null;
    }

    function updateProximityPromptUI() {
      const pill=document.getElementById('proximityPromptPill');
      if(pill)pill.classList.add('hidden');
      updateSimpleFieldAction();
    }
    // A single button shares the same action with Space / gamepad A.
function interactInFront() {simpleFieldAction();}
function interactWithTile(tx, ty, pointId=null) {
      if(state.currentTab!=="field"||fieldPaused()||encounterPending)return;
      const zone = getCurrentZone();
      if (tx < 0 || tx >= GRID_W || ty < 0 || ty >= GRID_H) return;
      const lm = (zone.landmarks || []).find((l) => l.x === tx && l.y === ty);
      // A guide entry identifies the chosen record even when a person stands on its tile.
      if (!lm || pointId !== 'record:' + lm.id) {
        const talkNpc=zone.npcs.find(n=>n.x===tx&&n.y===ty&&n.role!=="chest");
        if(talkNpc&&openNpcConversation(talkNpc,zone))return;
        if(handleInteriorTile(zone,tx,ty))return;
        const gate=gateDestination(zone,tx,ty);
        if(gate){enterZone(gate.target,gate.x,gate.y,true);return;}
      }
      if (lm) {
        const firstDiscovery=!state.discoveredLandmarks.includes(lm.id);
        let extra = "";
        if (!state.discoveredLandmarks.includes(lm.id)) {
          state.discoveredLandmarks.push(lm.id);
          grantPartyExp(25);
          state.lightParticles += 30;
          extra = "（名所発見ボーナス：経験値+25・光粒子+30！）";
        }
        if (lm.relicId && !state.relicsFound.includes(lm.relicId)) {
          state.relicsFound.push(lm.relicId);
          state.sophia = getMaxSophia();
          sfxRelic();
          const rel = RELICS_DB.find((r) => r.id === lm.relicId);
          showToast(`${rel.icon} 調査記録『${rel.name}』（${rel.bonus}）を手に入れた！`);
        } else {
          sfxSelect();
        }
        openDiscoveryCard({...discoveryLandmarkData(lm,zone),newDiscovery:firstDiscovery,recorded:true,reward:firstDiscovery?'発見の報酬　経験値 +25 ／ 光粒子 +30':''});
        renderHUD();
        renderFieldSidebars();
        saveState();
        return;
      }

      const npc = zone.npcs.find((n) => n.x === tx && n.y === ty && !(n.role === "chest" && state.openedChests.includes(n.id)));
      if (npc) {
        if (npc.role === "healer") {
          enterInterior("inn",zone.cityNodeId||zone.id);
        } else if (npc.role === "gym") {
          sfxEncounter();
          setFieldDialogue(npc.name, npc.line, npc.voice || "Charon", true);
          triggerFlashAndStartBattle(() => startNodeBattle(npc.nodeId));
        } else if (npc.role === "trainer") {
          if (state.defeatedTrainers.includes(npc.id)) {
            setFieldDialogue(npc.name, "見事な学識だ。私も聴聞者としてあなたたちの旅路を応援しよう！", npc.voice || "Puck", true);
          } else {
            sfxEncounter();
            setFieldDialogue(npc.name, npc.line, npc.voice || "Fenrir", true);
            triggerFlashAndStartBattle(() => startWildOrTrainerBattle(npc.speciesId, npc.lv || 8, "trainer", npc.name, npc.id, npc.voice));
          }
        } else if (npc.role === "chest") {
          state.openedChests.push(npc.id);
          state.items[npc.item] = (state.items[npc.item] || 0) + npc.amount;
          sfxCapture();
          setFieldDialogue(npc.name, npc.line, "Orus", true);
          renderFieldSidebars();
          showToast(npc.line);
          saveState();
        } else {
          sfxSelect();
          setFieldDialogue(npc.name, npc.line, npc.voice || "Orus", true);
        }
        return;
      }

      const ch = zone.grid[ty][tx];
      if (ch === "H") {
        enterInterior("inn",zone.cityNodeId||zone.id);
      } else if (ch === "M") {
        const gymNpc = zone.npcs.find((n) => n.role === "gym");
        if (gymNpc) {
          sfxEncounter();
          triggerFlashAndStartBattle(() => startNodeBattle(gymNpc.nodeId));
        }
      }
    }

    // =========================================================================
    // 8. SOURCE-BASED DEBATE ENGINE
    // =========================================================================
    function cloneAndShuffleQuestion(q) {
      const idxs = q.choices.map((_,i)=>i);
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = idxs[i]; idxs[i] = idxs[j]; idxs[j] = t;
      }
      return Object.assign({}, q, {
        choices: idxs.map((oldIdx) => q.choices[oldIdx]),
        answer: idxs.indexOf(q.answer)
      });
    }

    function buildQuestionPoolForWild(cityNodeId,speciesId) {
      const boss=historicalBossForSpecies(speciesId);if(boss)return boss.questions.map(cloneAndShuffleQuestion);
      const node = NODES.find((n) => n.id === cityNodeId) || NODES.find(n=>n.order===currentLearningOrder());
      const pool = questionPool(Math.min(node.order,currentLearningOrder()));
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      const pid=SPECIES_OPPONENTS[speciesId]||cityNodeId;
      const themes={marcionite:['dura','kirkuk','alexandria'],valentinian:['alexandria','lycopolis','panopolis'],stoic:['pelusium','lycopolis'],elephantine:['elephantine','memphis','narmouthis'],kellis:['kellis','narmouthis','elephantine'],memphis:['memphis','narmouthis'],narmouthis:['narmouthis','memphis'],pelusium:['pelusium','lycopolis'],lycopolis:['lycopolis','panopolis'],myoshormos:['myoshormos','palmyra']};
      const pref=themes[pid]||[cityNodeId],extra=OPTIONAL_OPPONENT_QUESTIONS[pid]||[];
      return [...extra,...pool.filter(q=>pref.includes(q.nodeId)),...pool.filter(q=>!pref.includes(q.nodeId))].slice(0, 4).map(cloneAndShuffleQuestion);
    }

    function encounterOpponent(kind, zone, sp, enemyLv, customName, voicePersona) {
      return {
        voicePersona: voicePersona || "Puck",
        title: kind === "wild" ? `旅の論戦 — ${zone.title.split("（")[0]}` : "街道の論戦",
        enemyName: customName || sp.name,
        enemyRole: sp.origin + "に関する資料",
        enemyType: sp.enemyType || "洗礼・律法",
        enemyLv,
        enemyPortrait: PORTRAITS[sp.portrait] || PORTRAITS.philosopher
      };
    }

    function practiceOpponent(mode) {
      return {
        voicePersona: "Orus",
        title: mode === "review" ? "間違えた問題を復習" : "進行に合わせた史料クイズ",
        enemyName: "諸国巡歴の学者団",
        enemyRole: "現在の進行に合わせた史料クイズ",
        enemyType: "プラトン哲学",
        enemyLv: 14,
        enemyPortrait: PORTRAITS.philosopher
      };
    }

    function startWildOrTrainerBattle(speciesId, enemyLv, kind, customName, trainerId, voicePersona) {
      const sp = DEX_SPECIES.find((s) => s.id === speciesId) || DEX_SPECIES[4];
      const zone = getCurrentZone();
      const qs = buildQuestionPoolForWild(zone.cityNodeId,speciesId);
      const maxHp = 70 + enemyLv * 5;
      if (state.party.every((m) => m.hp <= 0)) rescueParty();

      if (state.relicsFound.includes("pharos_mirror")&&!historicalBossForSpecies(speciesId)) {
        state.lightParticles += 15;
      }

      state.battle = {
        mode: kind,
        trainerId: trainerId || null,
        wildSpeciesId: sp.id,
        nodeId: zone.cityNodeId,
        encounterZoneId: zone.id,
        ...encounterOpponent(kind, zone, sp, enemyLv, customName, voicePersona),
        enemyMaxHp: maxHp,
        enemyHp: maxHp,
        questions: qs,
        currentIndex: 0,
        selectedMoveIdx: 0,
        activeMenu: "moves",
        answeredCurrent: false,
        hiddenChoiceIndices: [],
        hintShown: false,
        ardahangBoost: false,
        correctInBattle: 0,
        finished: false
      };

      switchTab("battle");
      applyAutoMoveBonus();
      renderBattleState();
      speakCurrentBattleQuestion();
    }

    function startNodeBattle(nodeId) {
      const node = NODES.find((n) => n.id === (nodeId || state.selectedNodeId)) || NODES[0];
      if (state.party.every((m) => m.hp <= 0)) rescueParty();

      const bossQuestions = pickCityBossQuestions(node);
      const maxHp = bossQuestions.length * 52;
      state.battle = {
        mode: "node",
        trainerId: null,
        wildSpeciesId: null,
        nodeId: node.id,
        voicePersona: node.voicePersona || "Charon",
        title: `${node.order}. ${node.name} — ${node.opponentName}`,
        enemyName: node.opponentName,
        enemyRole: node.opponentRole,
        enemyType: node.enemyType,
        enemyLv: node.gymLv,
        enemyPortrait: node.portrait,
        enemyMaxHp: maxHp,
        enemyHp: maxHp,
        questions: bossQuestions.map(cloneAndShuffleQuestion),
        currentIndex: 0,
        selectedMoveIdx: 0,
        activeMenu: "moves",
        answeredCurrent: false,
        hiddenChoiceIndices: [],
        hintShown: false,
        ardahangBoost: false,
        correctInBattle: 0,
        finished: false
      };

      sfxSelect();
      switchTab("battle");
      applyAutoMoveBonus();
      renderBattleState();
      speakCurrentBattleQuestion();
    }

    function startFreePracticeQuiz() {
      const pool = questionPool().slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      const picked = pool.slice(0, 5).map(cloneAndShuffleQuestion);
      if (state.party.every((m) => m.hp <= 0)) rescueParty();

      state.battle = {
        mode: "practice",
        nodeId: null,
        ...practiceOpponent("practice"),
        enemyMaxHp: 220,
        enemyHp: 220,
        questions: picked,
        currentIndex: 0,
        selectedMoveIdx: 0,
        activeMenu: "moves",
        answeredCurrent: false,
        hiddenChoiceIndices: [],
        hintShown: false,
        ardahangBoost: false,
        correctInBattle: 0,
        finished: false
      };

      sfxSelect();
      switchTab("battle");
      applyAutoMoveBonus();
      renderBattleState();
      speakCurrentBattleQuestion();
    }

    function speakCurrentBattleQuestion() {
      const b = state.battle;
      if (!b || b.finished) return;
      const qObj = b.questions[b.currentIndex];
      if (qObj && qObj.speech) {
        speakDialogue("問題の読み上げ",qObj.q+"。"+qObj.choices.map((c,i)=>(i+1)+"。"+c).join("。"),b.voicePersona||"Orus");
      }
    }

    function getActiveMoveObj() {
      const lead = getLeadMember();
      const b = state.battle;
      if (!lead || !b) return MOVES_DB.gnosisDialectic;
      const slot = lead.moves[b.selectedMoveIdx] || lead.moves[0];
      return slot.pp>0?MOVES_DB[slot.id]:(lead.moves.some(m=>m.pp>0)?MOVES_DB[lead.moves.find(m=>m.pp>0).id]:{id:"basic",name:"基礎読解（PP不要）",type:"伝承",power:24});
    }

    function applyAutoMoveBonus() {
      const b = state.battle;
      if (!b || b.answeredCurrent || b.finished) return;
      const mv = getActiveMoveObj();
      const qObj = b.questions[b.currentIndex];
      if (!qObj) return;
      if (mv.id === "ardahangVision" && qObj.choices.length>2 && b.hiddenChoiceIndices.length === 0) {
        const wrongs = qObj.choices.map((_,i)=>i).filter((i) => i !== qObj.answer);
        b.hiddenChoiceIndices = [wrongs[Math.floor(Math.random() * wrongs.length)]];
      } else if (mv.id === "syriacExegesis" && !b.hintShown) {
        b.hintShown = true;
      }
    }

    function hpBarColor(ratio) {
      if (ratio > 0.5) return "bg-emerald-500";
      if (ratio > 0.22) return "bg-amber-400";
      return "bg-rose-600";
    }

    function grantPartyExp(baseAmount) {
      const lead = getLeadMember();
      if (!lead) return false;
      const mult = state.relicsFound.includes("nilometer_stone") ? 1.35 : 1.0;
      lead.exp += Math.round(baseAmount * mult);
      let leveled = false;
      while (lead.exp >= lead.nextExp) {
        lead.exp -= lead.nextExp;
        lead.lv += 1;
        lead.nextExp = lead.lv * 40;
        lead.maxHp += 12;
        lead.hp = lead.maxHp;
        leveled = true;
      }
      return leveled;
    }

    function battleNeedsAllQuestions(b) {
      return !!b && (["node", "practice", "review"].includes(b.mode)||!!historicalBossForBattle(b));
    }
    function battlePassCount(b) { return Math.ceil(b.questions.length * .65); }
    function battleComposureFloor(b) {
      // A required discussion remains open until the last question and the score threshold.
      // This also repairs mid-discussion saves from earlier versions with opponent HP at zero.
      return battleNeedsAllQuestions(b) && !b.finished &&
        (b.currentIndex < b.questions.length - 1 || b.correctInBattle < battlePassCount(b)) ? 1 : 0;
    }
    function battleObjectiveText(b) {
      const target = battlePassCount(b);
      if(cityBossForBattle(b))return `都市ボス・全${b.questions.length}問／${target}問正解で調査印を獲得`;
      if(historicalBossForBattle(b))return `${historicalBossLabel(historicalBossForBattle(b))}・全${b.questions.length}問／${target}問正解で対論記録を獲得`;
      return b.mode === "review" ? `${b.questions.length}問を復習。${target}問正解で完了` :
        battleNeedsAllQuestions(b) ? `全${b.questions.length}問・${target}問正解で調査完了` :
        `論勢を崩す、または${target}問正解で対話完了`;
    }

    function renderBattleState() {
      migrateHistoricalNames();
      if (!state.battle) {
        startNodeBattle(state.selectedNodeId);
        return;
      }
      const b = state.battle;
      b.enemyHp = Math.max(battleComposureFloor(b), b.enemyHp);
      applyOpponentIdentity(b);
      const cityBoss=cityBossForBattle(b);
      if(cityBoss)b.title=`都市ボス ${cityBoss.number} / ${NODES.length} — ${cityBoss.city}`;
      const lead = getLeadMember();
      const qObj = b.questions[b.currentIndex] || b.questions[0];
      updateQuestionProgress();
      queueBattleViewportLayout();
      if(state.currentTab==="battle"&&matchMedia("(prefers-reduced-motion:reduce)").matches)initBattleCanvas();

      const battleView=document.getElementById("viewBattle"),phase=b.finished?"finished":b.answeredCurrent?"feedback":"question";
      if(battleView.dataset.battlePhase!==phase){battleView.dataset.battlePhase=phase;requestAnimationFrame(()=>{if(state.currentTab==="battle")initBattleCanvas();});}
      battleView.dataset.cityBoss=cityBoss?.id||'';
      battleView.dataset.historicalBoss=historicalBossForBattle(b)?.id||'';
      battleView.dataset.battleOutcome = b.finished ? (b.outcome || 'win') : '';
      document.getElementById('battleEpilogueBtn').classList.toggle('hidden', !b.finished || b.outcome !== 'win' || state.clearedNodes.length !== NODES.length);
      if(b.finished)updateAmbientBgm();
      document.getElementById("battleNodeBadge").textContent = b.mode === "node" ? `都市ボス ${cityBossForNode(b.nodeId).number} / ${NODES.length} — ${getNodeById(b.nodeId).name}` : b.title;
      document.getElementById("quizFeedbackPanel").setAttribute("aria-live", "polite");
      document.getElementById("battleOutcomePanel").setAttribute("aria-live", "polite");
      document.getElementById("battleEnemyTypeBadge").textContent = b.enemyType;
      const stageRoles={adda:"アッダー",pattig:"パッティーグ",sasanian_scholar:"サーサーンの学者",palmyra_noble:"パルミラの名望家",roman_centurion:"ローマの軍人",greek_philosopher:"ギリシア語の学者",egyptian_priest:"神域の祭司",alchemist_zosimos:"パノポリスの学者",oasis_healer:"オアシスの療法師"};
      const stageRole=stageRoles[resolveSpeciesSpriteKey(b.wildSpeciesId,b.nodeId,"trainer")];
      document.getElementById("battleEnemyName").textContent=historicalBossShortName(historicalBossForBattle(b))||getOpponentProfile(b)?.name||qObj?.opponentName||stageRole||b.enemyName;
      document.getElementById("battleEnemyName").title=b.enemyName;
      document.getElementById("battleEnemyLvLabel").textContent = canTalkBeforeBattle()?"話す":`Lv.${b.enemyLv}`;
      document.getElementById("battleEnemyRole").textContent = b.enemyRole;
      const enemyImage = document.getElementById("battleEnemyImg");
      const speakerProfile = getOpponentProfile(b);
      const speakerId = !qObj?.opponentName || qObj.opponentName === speakerProfile?.name ? speakerProfile?.id : null;
      const livePortrait = studyLiveSource(speakerId);
      enemyImage.src = livePortrait || qObj?.portrait || b.enemyPortrait;
      enemyImage.alt = (speakerProfile?.name || b.enemyName || '対話相手') + 'の創作肖像';
      enemyImage.toggleAttribute('data-study-face',!!livePortrait);
      if(livePortrait)enemyImage.style.setProperty('--study-face-x',studyPortraitFocus[speakerId]+'%');
      document.getElementById("battleEnemyHpText").textContent = `${b.enemyHp} / ${b.enemyMaxHp}`;
      const opponentControl=document.getElementById('battleOpponentProfileBtn');opponentControl.dataset.action=canTalkBeforeBattle()?'battle-conversation':'opponent-profile';opponentControl.title=canTalkBeforeBattle()?'対戦相手と話す':'立場と史料を読む';opponentControl.setAttribute('aria-label',canTalkBeforeBattle()?`${b.enemyName}と話す`:`${b.enemyName}。論勢 ${b.enemyHp} / ${b.enemyMaxHp}。立場と史料を読む`);
      const eRatio = Math.max(0, b.enemyHp / b.enemyMaxHp);
      const eBar = document.getElementById("battleEnemyHpBar");
      eBar.style.width = `${eRatio * 100}%`;
      eBar.className = `h-full transition-all duration-300 ${hpBarColor(eRatio)}`;

      document.getElementById("battleAllyImg").src = PORTRAITS[lead.portrait] || PORTRAITS.adda;
      document.getElementById("battleAllyName").textContent = lead.name;
      document.getElementById("battleAllyTypeBadge").textContent = lead.type;
      document.getElementById("battleAllyLvText").textContent = `Lv.${lead.lv}`;
      document.getElementById("battlePlayerNousText").textContent = `${lead.hp} / ${lead.maxHp}`;
      const pRatio = Math.max(0, lead.hp / lead.maxHp);
      const pBar = document.getElementById("battlePlayerNousBar");
      pBar.style.width = `${pRatio * 100}%`;
      pBar.className = `h-full transition-all duration-300 ${hpBarColor(pRatio)}`;

      const maxSp = getMaxSophia();
      document.getElementById("battlePlayerSophiaText").textContent = `${state.sophia} / ${maxSp}`;
      document.getElementById("battlePlayerSophiaBar").style.width = `${Math.max(0, (state.sophia / maxSp) * 100)}%`;
      document.getElementById("battleComboBadge").textContent = `連続正解 ${state.currentStreak}`;
      document.getElementById("pokePromptTitle").textContent = "選んだ技能は正解時に発動します。回答に時間制限はありません。";
      document.querySelectorAll('[data-action="poke-menu"]').forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.panel===b.activeMenu)));

      document.getElementById("ardahangBuffBadge").classList.toggle("hidden", !b.ardahangBoost);
      document.getElementById("pokeMovesPanel").classList.toggle("hidden", b.activeMenu !== "moves");
      const skP = document.getElementById("pokeSkillsPanel");
      if (skP) skP.classList.toggle("hidden", b.activeMenu !== "skills");
      document.getElementById("pokeBagPanel").classList.toggle("hidden", b.activeMenu !== "bag");
      document.getElementById("pokePartyPanel").classList.toggle("hidden", b.activeMenu !== "party");

      const movesGrid = document.getElementById("movesGrid");
      movesGrid.innerHTML = "";
      lead.moves.forEach((mSlot, idx) => {
        const mv = MOVES_DB[mSlot.id];
        const superEff = (TYPE_ADVANTAGES[mv.type] || []).includes(b.enemyType);
        const sel = idx === b.selectedMoveIdx;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.action = "select-move";
        btn.dataset.moveIdx = String(idx);
        btn.setAttribute("aria-pressed", String(sel));
        btn.disabled = b.answeredCurrent || b.finished || mSlot.pp <= 0;
        btn.className = `poke-cmd-btn p-2 rounded-xl text-left ${sel ? "ring-2 ring-[#9e2a2b] bg-amber-100" : ""}`;
        btn.innerHTML = `
          <div class="flex items-center justify-between gap-1">
            <span class="battleMoveName">${mv.name}</span>
            <span class="battleMovePP">PP ${mSlot.pp}/${mSlot.maxPp}</span>
          </div>
          <div class="flex items-center justify-between mt-0.5 text-[10px]">
            <span class="battleMovePower">${mv.type}・論証力 ${mv.power}</span>
            ${superEff ? `<span class="battleMoveMatch">有効な論拠</span>` : `<span class="battleMoveMatch">通常</span>`}
          </div>
        `;
        movesGrid.appendChild(btn);
      });

      document.getElementById("battleEpistleCount").textContent = `×${state.items.epistle}`;
      document.getElementById("battlePotionCount").textContent = `×${state.items.potion}`;
      document.getElementById("battleElixirCount").textContent = `×${state.items.elixir}`;

      const swList = document.getElementById("battlePartySwitchList");
      swList.innerHTML = "";
      state.party.forEach((m, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.action = "battle-switch-member";
        btn.dataset.partyIdx = String(idx);
        btn.disabled = idx === 0 || m.hp <= 0 || b.finished;
        btn.className = "poke-cmd-btn w-full p-2 rounded-xl flex items-center justify-between text-xs";
        btn.innerHTML = `
          <div class="text-left">
            <span class="font-bold text-stone-900">${idx === 0 ? "★先頭 " : ""}${m.name}</span>
            <span class="text-[10px] ml-1 px-1.5 py-0.5 rounded bg-stone-800 text-amber-200">${m.type} Lv.${m.lv}</span>
          </div>
          <span class="font-mono font-bold ${m.hp > 0 ? "text-emerald-800" : "text-rose-600"}">HP ${m.hp}/${m.maxHp}</span>
        `;
        swList.appendChild(btn);
      });

      const activeMv = getActiveMoveObj();
      document.getElementById("selectedMoveBadge").textContent = `技能：${activeMv.name}（${activeMv.type}）`;

      const outcomePanel = document.getElementById("battleOutcomePanel");
      const feedbackPanel = document.getElementById("quizFeedbackPanel");
      const choicesGrid = document.getElementById("quizChoicesGrid");
      const hintBox = document.getElementById("quizHintBox");

      if (b.finished) {
        choicesGrid.innerHTML = "";
        feedbackPanel.classList.add("hidden");
        outcomePanel.classList.remove("hidden");
        return;
      }

      outcomePanel.classList.add("hidden");
      document.getElementById("quizModeLabel").textContent =
        cityBossForBattle(b) ? "都市ボスとの論戦" :
        historicalBossForBattle(b) ? historicalBossLabel(historicalBossForBattle(b))+"・"+["人物を知る","議論を読む","史料を見極める"][b.currentIndex] :
        b.mode === "wild" ? "旅先での対話" :
        b.mode === "trainer" ? "街道での論戦" :
        b.mode === "practice" ? "史料読解の演習" : b.mode === "review" ? "問いを振り返る" : "土地の史料を読む";
      const progressBadge = document.getElementById("quizProgressBadge");
      progressBadge.innerHTML = `<b>論点 ${b.currentIndex + 1} / ${b.questions.length}</b><small>正解 ${b.correctInBattle}問</small><small>目標 ${battlePassCount(b)}問</small>`;
      progressBadge.setAttribute('aria-label', `${battleObjectiveText(b)}。現在${b.currentIndex + 1}問目、${b.correctInBattle}問正解`);
      progressBadge.title = battleObjectiveText(b);
      document.getElementById("quizCategoryBadge").textContent = qObj.category;
      document.getElementById("opponentSpeechBox").textContent = opponentSpeech(b,qObj);
      document.getElementById('battleSpeakerLine').textContent = opponentSpeech(b,qObj);
      document.getElementById('battleSpeakerLine').title = opponentSpeech(b,qObj);
      document.getElementById("quizQuestionText").textContent = qObj.q;

      if (b.hintShown) {
        hintBox.classList.remove("hidden");
        hintBox.textContent = qObj.hint;
      } else {
        hintBox.classList.add("hidden");
      }

      document.getElementById("skillFiftyBtn").disabled = b.answeredCurrent || qObj.choices.length<=2 || b.hiddenChoiceIndices.length >= qObj.choices.length-2 || state.sophia < 15;
      document.getElementById("skillHintBtn").disabled = b.answeredCurrent || b.hintShown || state.sophia < hintCost(b);
      document.getElementById("skillArdahangBtn").disabled = b.answeredCurrent || b.ardahangBoost || state.sophia < 20;

      choicesGrid.innerHTML = "";
      const labels = ["A", "B", "C", "D"];
      qObj.choices.forEach((choiceText, idx) => {
        const isHidden = b.hiddenChoiceIndices.includes(idx);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.action = "answer-choice";
        btn.dataset.choiceIdx = String(idx);
        btn.dataset.result = !b.answeredCurrent ? (isHidden ? "eliminated" : "pending") : idx === qObj.answer ? "correct" : idx === b.selectedChoice ? "selected-wrong" : "other";
        btn.setAttribute("aria-label", `${labels[idx]}. ${choiceText}${b.answeredCurrent ? idx === qObj.answer ? "、正解" : idx === b.selectedChoice ? "、選んだ答え。不正解" : "" : isHidden ? "、除外された選択肢" : ""}`);

        let cls = "choice-btn w-full text-left px-2.5 py-2 rounded-xl border-2 flex items-center gap-2 text-xs leading-snug ";
        if (isHidden && !b.answeredCurrent) {
          btn.disabled = true;
          cls += "bg-stone-200/60 border-stone-300 text-stone-400 line-through opacity-55";
        } else if (!b.answeredCurrent) {
          cls += "bg-white/95 border-amber-900/35 text-stone-900 shadow-sm";
        } else {
          btn.disabled = true;
          if (idx === qObj.answer) cls += "bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold shadow";
          else if (idx === b.selectedChoice) cls += "bg-rose-50 border-rose-600 text-rose-950";
          else cls += "bg-white/50 border-stone-300 text-stone-500";
        }
        btn.className = cls;

        const badgeBg = b.answeredCurrent && idx === qObj.answer ? "bg-emerald-600 text-white" :
                        b.answeredCurrent && idx === b.selectedChoice ? "bg-rose-600 text-white" : "bg-stone-800 text-amber-200";
        btn.innerHTML = `
          <span class="w-6 h-6 rounded-md ${badgeBg} font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${b.answeredCurrent && idx===qObj.answer ? "✓" : b.answeredCurrent && idx===b.selectedChoice ? "×" : labels[idx]}</span>
          <span class="leading-relaxed">${choiceText}</span>
        `;
        choicesGrid.appendChild(btn);
      });

      if (b.answeredCurrent) {
        choicesGrid.classList.remove("hidden");
        feedbackPanel.classList.remove("hidden");
        feedbackPanel.dataset.result = b.selectedChoice === qObj.answer ? "correct" : "wrong";
        const isCorrect = b.selectedChoice === qObj.answer;
        feedbackPanel.className = isCorrect
          ? "mt-5 rounded-xl p-4 border-2 border-emerald-600 bg-emerald-50/95 space-y-2.5"
          : "mt-5 rounded-xl p-4 border-2 border-rose-600 bg-rose-50/95 space-y-2.5";

        { const hl = document.getElementById("quizResultHeadline"); const parts = b.lastResultHeadline && b.lastResultPartsFor === b.lastResultHeadline && Array.isArray(b.lastResultParts) ? b.lastResultParts : null; if (parts) { hl.replaceChildren(); for (const [sep, sepX, t] of parts) { if (!t) continue; if (sep && hl.childNodes.length) { const q = document.createElement("span"); q.className = "mhHlSep"; q.dataset.ja = sep; q.dataset.xx = sepX; q.textContent = mhHeadlineSep(sep, sepX); hl.append(q); } const s = document.createElement("span"); s.textContent = t; hl.append(s); } } else hl.textContent = b.lastResultHeadline || ""; }
        document.getElementById("quizResultHeadline").className = isCorrect
          ? "font-serif-jp font-bold text-sm sm:text-base text-emerald-900"
          : "font-serif-jp font-bold text-sm sm:text-base text-rose-900";
        document.getElementById("quizExplanationText").textContent = qObj.explanation;
        const srcA = document.getElementById("quizSourceAnchor");
        srcA.href = qObj.sourceUrl;
        srcA.textContent = `出典: ${qObj.sourceLabel} ↗`;

        const isOver = (b.enemyHp <= 0 && b.mode !== "node" && b.mode !== "practice" && b.mode !== "review") || state.party.every((m) => m.hp <= 0) || b.currentIndex >= b.questions.length - 1;
        document.getElementById("nextQuestionBtn").textContent = isOver ? "論戦の結果を見る" : "次の論点へ";
      } else {
        choicesGrid.classList.remove("hidden");
        feedbackPanel.classList.add("hidden");
      }
    }

    function handleAnswerChoice(choiceIdx) {
      const b = state.battle;
      if (!b || b.answeredCurrent || b.finished) return;
      const current=b.questions[b.currentIndex];
      if(!Number.isInteger(choiceIdx)||choiceIdx<0||choiceIdx>=current.choices.length||b.hiddenChoiceIndices.includes(choiceIdx))return;
      const lead = getLeadMember();
      const qObj = b.questions[b.currentIndex];
      let moveSlot = lead.moves[b.selectedMoveIdx] || lead.moves[0];
      if(!moveSlot.pp)moveSlot=lead.moves.find(m=>m.pp>0);
      const mv = moveSlot?MOVES_DB[moveSlot.id]:{id:"basic",name:"基礎読解",type:"伝承",power:24};
      if(moveSlot)moveSlot.pp-=1;

      b.answeredCurrent = true;
      b.selectedChoice = choiceIdx;
      state.missedQuestions=state.missedQuestions||[];
      if(choiceIdx===qObj.answer){state.missedQuestions=state.missedQuestions.filter(id=>id!==qObj.id);state.masteredQuestions=state.masteredQuestions||[];if(!state.masteredQuestions.includes(qObj.id))state.masteredQuestions.push(qObj.id);}
      else if(!state.missedQuestions.includes(qObj.id))state.missedQuestions.push(qObj.id);
      b.feedbackUntil=performance.now()+450;
      setTimeout(()=>{if(state.battle===b&&b.answeredCurrent)document.getElementById('nextQuestionBtn').disabled=false;},460);
      state.totalAnswered += 1;
      const isCorrect = choiceIdx === qObj.answer;

      if (isCorrect) {
        state.totalCorrect += 1;
        const coinReward=awardQuestionCoin(qObj);
        state.currentStreak += 1;
        if (state.currentStreak > state.maxStreak) state.maxStreak = state.currentStreak;
        b.correctInBattle += 1;

        const isSuper = (TYPE_ADVANTAGES[mv.type] || []).includes(b.enemyType);
        if (isSuper) sfxSuperEffective(); else sfxCorrect();

        let dmg = mv.power + lead.lv * 2;
        if (state.relicsFound.includes("pharos_mirror")) dmg = Math.round(dmg * 1.10);
        if (mv.type === "図像" && state.relicsFound.includes("dura_pigment")) dmg = Math.round(dmg * 1.15);
        if (mv.type === "釈義" && state.relicsFound.includes("memphis_stela")) dmg = Math.round(dmg * 1.15);
        if (isSuper) dmg = Math.round(dmg * 1.45);
        if (b.ardahangBoost) dmg = Math.round(dmg * 1.5);
        b.ardahangBoost = false;

        const previousComposure = b.enemyHp;
        b.enemyHp = Math.max(battleComposureFloor(b), b.enemyHp - dmg);
        const appliedPressure = Math.max(0, previousComposure - b.enemyHp);
        if (mv.id === "thomasPsalm") lead.hp = Math.min(lead.maxHp, lead.hp + 20);
        const companionSupport = starterCorrectAnswerSupport(lead);

        let gainedLight = historicalBossReplay(b)?0:20 + state.currentStreak * 5;
        if (state.relicsFound.includes("palmyra_tessera")) gainedLight = Math.round(gainedLight * 1.25);
        state.lightParticles += gainedLight;
        state.sophia = Math.min(getMaxSophia(), state.sophia + (historicalBossReplay(b)?0:5));
        const lvUp = historicalBossReplay(b)?false:grantPartyExp(30);
        triggerBattleVfx("allyAttack", appliedPressure ? `論勢 −${appliedPressure}` : "論拠を補強", isSuper);

        const pressureText = appliedPressure ? `相手の論勢 −${appliedPressure}` : "論拠を補強した";
        const lvText = lvUp ? ` ／ ${lead.name} Lv.${lead.lv}` : "";
        b.lastResultHeadline = `「${mv.name}」 ${pressureText}${isSuper ? "・有効な論拠" : ""}${lvText}${coinReward}${companionSupport}`;
        b.lastResultParts = [["", "", `「${mv.name}」`], [" ", ": ", pressureText], ["・", " · ", isSuper ? "有効な論拠" : ""], [" ／ ", " / ", lvUp ? `${lead.name} Lv.${lead.lv}` : ""], [" ", " · ", String(coinReward || "").trim()], [" ／ ", " / ", String(companionSupport || "").replace(/^\s*／\s*/, "")]];
        b.lastResultPartsFor = b.lastResultHeadline;
      } else {
        sfxWrong();
        state.currentStreak = 0;
        b.ardahangBoost = false;
        let enemyDmg = qObj.level===1?8:qObj.level===2?14:18+Math.floor(b.enemyLv*.7);
        if (state.relicsFound.includes("madi_codex_jar")) enemyDmg = Math.round(enemyDmg * 0.75);
        lead.hp = Math.max(0, lead.hp - enemyDmg);
        triggerBattleVfx("enemyCounter", `HP −${enemyDmg}`, false);
        b.lastResultHeadline = `反証を受け、${lead.name}のHP −${enemyDmg}。解説で根拠を確かめよう。`;

        if (lead.hp <= 0) {
          const nextAliveIdx = state.party.findIndex((m) => m.hp > 0);
          if (nextAliveIdx > 0) {
            const nextM = state.party.splice(nextAliveIdx, 1)[0];
            state.party.unshift(nextM);
            showToast(`${lead.name}に代わり、${nextM.name}が議論を引き継ぎます`);
          }
        }
      }

      renderHUD();
      renderFieldSidebars();
      renderBattleState();
      scrollQuizTo("correctAnswerText");
      saveState();
    }

    function handleBattleItem(itemType) {
      const b = state.battle;
      if (!b || b.finished) return;
      const lead = getLeadMember();

      if (itemType === "potion") {
        if (state.items.potion <= 0) { showToast("携帯食がありません"); return; }
        if (lead.hp >= lead.maxHp) { showToast("HPは十分です。携帯食は消費しませんでした"); return; }
        state.items.potion -= 1;
        const recovery = Math.min(65, lead.maxHp - lead.hp);
        lead.hp += recovery;
        sfxHealCenter();
        showToast(`${lead.name}のHPが${recovery}回復しました`);
        b.activeMenu = "moves";
      } else if (itemType === "elixir") {
        if (state.items.elixir <= 0) { showToast("休憩券がありません"); return; }
        if (state.sophia >= getMaxSophia() && lead.moves.every(m => m.pp >= m.maxPp)) { showToast("技能とSPは十分です。休憩券は消費しませんでした"); return; }
        state.items.elixir -= 1;
        lead.moves.forEach((m) => { m.pp = m.maxPp; });
        state.sophia = Math.min(getMaxSophia(), state.sophia + 35);
        sfxHealCenter();
        showToast(`${lead.name}の技能回数が回復し、SPを補充しました`);
        b.activeMenu = "moves";
      } else if (itemType === "epistle") {
        if (b.mode !== "wild") {
          showToast("資料収集券は旅先の対話で使えます。この論戦では回答を続けましょう");
          return;
        }
        if (state.items.epistle <= 0) { showToast("資料収集券がありません"); return; }
        state.items.epistle -= 1;
        const hpRatio = b.enemyHp / b.enemyMaxHp;
        const catchChance = hpRatio <= 0.35 ? 0.96 : hpRatio <= 0.68 ? 0.80 : 0.52;

        if (Math.random() <= catchChance) {
          sfxCapture();
          const spId = b.wildSpeciesId || "elchasaite";
          const newAlly = buildMember(spId, b.enemyLv);
          if (!state.dexCaught.includes(spId)) state.dexCaught.push(spId);
          const partyMsg = state.party.length < 6
            ? (state.party.push(newAlly), "同行資料に加わりました。")
            : "同行資料が揃っているため、資料目録に保存しました。";

          b.finished = true;
          b.outcome = 'win';
          const msg = `「${newAlly.name}」の論点を記録しました。${partyMsg} 人物を仲間にしたことや改宗させたことを示すものではありません。`;
          document.getElementById("battleOutcomeTitle").textContent = "新たな資料を手帳に記録した";
          document.getElementById("battleOutcomeDesc").textContent = msg;
          speakDialogue("資料収集", msg, "Orus");
          renderHUD();
          renderFieldSidebars();
          renderBattleState();
          saveState();
          return;
        } else {
          sfxWrong();
          showToast("記録に必要な論点がまだ揃いません。対話を続けると記録しやすくなります");
          b.activeMenu = "moves";
        }
      }
      renderHUD();
      renderFieldSidebars();
      renderBattleState();
      saveState();
    }

    function handleUseSkill(skillType) {
      const b = state.battle;
      if (!b || b.answeredCurrent || b.finished) return;
      const qObj = b.questions[b.currentIndex];

      if (skillType === "fifty" && state.sophia >= 15 && qObj.choices.length>2 && b.hiddenChoiceIndices.length < qObj.choices.length-2) {
        state.sophia -= 15;
        const wrongs = qObj.choices.map((_,i)=>i).filter((i) => i !== qObj.answer).sort(() => Math.random() - 0.5);
        b.hiddenChoiceIndices = wrongs.slice(0, qObj.choices.length-2);
        sfxSelect();
        showToast("選択肢を2つに絞りました");
      } else if (skillType === "hint" && state.sophia >= hintCost(b) && !b.hintShown) {
        state.sophia -= hintCost(b);
        b.hintShown = true;
        sfxSelect();
        showToast("読解の手がかりを開きました");
      } else if (skillType === "ardahang" && state.sophia >= 20 && !b.ardahangBoost) {
        state.sophia -= 20;
        const lead = getLeadMember();
        lead.hp = Math.min(lead.maxHp, lead.hp + 30);
        b.ardahangBoost = true;
        sfxHealCenter();
        showToast("図像資料を検討しました。HPを30回復し、次の論証力が1.5倍になります");
      }
      renderHUD();
      renderBattleState();
      saveState();
    }

    function handleNextQuestion() {
      const b = state.battle;
      if (!b || !b.answeredCurrent || b.finished || (b.feedbackUntil&&performance.now()<b.feedbackUntil)) return;

      const allFainted = state.party.every((m) => m.hp <= 0);
      const enemyDefeated = b.enemyHp <= 0;
      const mayEndEarly = !battleNeedsAllQuestions(b);
      const reachedEnd = b.currentIndex >= b.questions.length - 1;

      if (allFainted || (enemyDefeated && mayEndEarly) || reachedEnd) {
        b.finished = true;
        const passed = !allFainted && ((enemyDefeated && mayEndEarly) || b.correctInBattle >= Math.ceil(b.questions.length * 0.65));
        b.outcome=passed?'win':'loss';
        const titleEl = document.getElementById("battleOutcomeTitle");
        const descEl = document.getElementById("battleOutcomeDesc");

        if (passed) {
          b.enemyHp = 0;
          sfxVictory();
          if(!historicalBossReplay(b))grantPartyExp(48);
          if (state.relicsFound.includes("zosimos_alembic")) {
            const lead = getLeadMember();
            lead.hp = Math.min(lead.maxHp, lead.hp + 25);
          }

          if (b.mode === "node" && b.nodeId) {
            const node = NODES.find((n) => n.id === b.nodeId);
            const firstSeal = !state.clearedNodes.includes(b.nodeId);
            if (firstSeal) {
              state.clearedNodes.push(b.nodeId);
              state.items.epistle += 2;
              state.items.potion += 1;
              state.almsCharges += 1;
              state.lightParticles += 90;
              if (b.nodeId === "lycopolis" && !state.dexCaught.includes("pappos_thomas")) {
                state.dexCaught.push("pappos_thomas");
                if (state.party.length < 6) state.party.push(buildMember("pappos_thomas", 20));
              }
            }
            if (state.clearedNodes.length === NODES.length) {
              titleEl.textContent = "十三の町の旅、その結び";
              descEl.textContent = "13都市のボス論戦を終え、すべての調査印を集めました。旅の結びを読み、各地で出会った史料を振り返りましょう。探索はこの先も続けられます。";
            } else {
              titleEl.textContent = firstSeal ? `都市ボス論戦を達成 — ${node ? node.name : "この土地"}` : `${node ? node.name : "この土地"}の都市ボスと再戦を終えた`;
              descEl.textContent = `${b.correctInBattle} / ${b.questions.length}問正解。${firstSeal?"調査印を獲得。資料収集券2枚と携帯食1つを受け取りました。":"復習を完了しました。"} 次の土地へ進むか、この街の探索を続けられます。`;
            }
            const memory=firstSeal && memories.find(m=>m[0]===state.clearedNodes.length);
            if(memory)descEl.textContent+='　【手記・'+memory[1]+'】'+memory[2];
            speakDialogue("勝利", titleEl.textContent, "Orus");
          } else if (historicalBossForBattle(b)) {
            finishHistoricalBoss(b,titleEl,descEl);
          } else if (b.mode === "trainer") {
            if (b.trainerId && !state.defeatedTrainers.includes(b.trainerId)) state.defeatedTrainers.push(b.trainerId);
            state.items.potion += 1;
            titleEl.textContent = `「${b.enemyName}」との論戦を終えた`;
            descEl.textContent = `${b.correctInBattle}問に正答し、論拠を示しました。携帯食を1つ受け取りました。`;
          } else {
            state.almsCharges += 1;
            titleEl.textContent = b.mode === "review" ? "史料の読み直しを終えた" : "論拠を示し、対話を終えた";
            descEl.textContent = `${b.correctInBattle} / ${b.currentIndex + 1}問正解。経験値と光の粒子を得て、補給回数が1増えました。`;
          }
        } else {
          if(allFainted)rescueParty();
          titleEl.textContent = allFainted ? "いったん議論を離れる" : "残された問いを、もう一度";
          descEl.textContent = `${b.correctInBattle} / ${b.currentIndex + 1}問正解。${allFainted ? "先頭の仲間はHP1で回復しました。宿で休むか、" : ""}解説を読んで、もう一度挑戦できます。ここまでの記録は残ります。`;
        }

        renderHUD();
        renderFieldSidebars();
        renderSelectedNodeDossier();
        renderMapOverlays();
        renderBattleState();
        saveState();
        return;
      }

      b.currentIndex += 1;
      b.selectedChoice=null;b.lastResultHeadline="";b.feedbackUntil=0;
      b.answeredCurrent = false;
      b.hiddenChoiceIndices = [];
      b.hintShown = false;
      applyAutoMoveBonus();
      renderBattleState();
      speakCurrentBattleQuestion();
      scrollQuizTo("quizQuestionText");
      saveState();
    }

    // =========================================================================
    // 9. BATTLE LIGHT CANVAS & GIS WORLD MAP
    // =========================================================================
    let battleProjectiles = [];
    let battleFloatingTexts = [];
    let battleHitState = { enemyFlash: 0, allyFlash: 0 };
    let battleAnimFrame = null;
    function advanceBattleMotion(frames) {
      const step = Math.max(0, Math.min(3, Number(frames) || 0));
      battleHitState.enemyFlash = Math.max(0, battleHitState.enemyFlash - step);
      battleHitState.allyFlash = Math.max(0, battleHitState.allyFlash - step);
      battleProjectiles = battleProjectiles.filter(pr => pr.progress < 1);
      battleProjectiles.forEach(pr => { pr.progress = Math.min(1, pr.progress + .045 * step); });
      battleFloatingTexts = battleFloatingTexts.filter(ft => ft.life > 0);
      battleFloatingTexts.forEach(ft => { ft.y -= .7 * step; ft.life = Math.max(0, ft.life - step); });
    }

    function battleSurfaceSize() {
      const canvas=document.getElementById("lightBattleCanvas");
      const rect=canvas.parentElement.getBoundingClientRect();
      return {width:Math.max(1,Math.floor(rect.width)),height:Math.max(1,Math.floor(rect.height)),dpr:Math.min(matchMedia("(max-width:850px)").matches?1.25:2,window.devicePixelRatio||1)};
    }
    function drawBattleBackdrop(ctx,img,w,h) {
      const iw=img.naturalWidth,ih=img.naturalHeight;
      const scale=Math.max(w/iw,h/ih),sw=w/scale,sh=h/scale;
      ctx.drawImage(img,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,w,h);
    }
    function triggerBattleVfx(kind, textLabel, isSuper = false) {
      const canvas = document.getElementById("lightBattleCanvas");
      const wrap = document.getElementById("battleStageWrap");
      if (!canvas || state.currentTab!=="battle" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const battleAtEffect=state.battle;
      if(window.mihrDiorama&&mihrDiorama.battleFx)mihrDiorama.battleFx(kind,isSuper);
      // An answer always takes priority over the short, non-blocking encounter entrance.
      BATTLE_CINEMATIC.entryStart=performance.now()-2000;
      BATTLE_CINEMATIC.speaker=kind==='allyAttack'?'ally':'enemy';
      const {width:cw,height:ch}=battleSurfaceSize();
      if (kind === "allyAttack") {
        battleProjectiles.push({
          fromAlly: true,
          progress: 0,
          color: isSuper ? "#e6d0ab" : "#d5c8b1",
          isSuper
        });
        setTimeout(() => {
          if(state.battle!==battleAtEffect || state.currentTab!=="battle")return;
          battleHitState.enemyFlash = 22;
          BATTLE_CINEMATIC.impactStart=performance.now();
          battleFloatingTexts.push({ x: cw * 0.74, y: Math.max(100,ch * 0.59), text: textLabel, color: "#fff3dc", life: 48 });
          if (wrap) {
            wrap.classList.remove("stage-shake");
            void wrap.offsetWidth;
            wrap.classList.add("stage-shake");
          }
        }, 210);
      } else if (kind === "enemyCounter") {
        battleProjectiles.push({
          fromAlly: false,
          progress: 0,
          color: "#c08273",
          isSuper: false
        });
        setTimeout(() => {
          if(state.battle!==battleAtEffect || state.currentTab!=="battle")return;
          battleHitState.allyFlash = 22;
          BATTLE_CINEMATIC.impactStart=performance.now();
          battleFloatingTexts.push({ x: cw * 0.26, y: Math.max(100,ch * 0.59), text: textLabel, color: "#f0c6bf", life: 48 });
          if (wrap) {
            wrap.classList.remove("stage-shake");
            void wrap.offsetWidth;
            wrap.classList.add("stage-shake");
          }
        }, 210);
      }
    }

    // Artwork gaze directions, inspected from the embedded three-quarter portraits.
    // -1 = left, +1 = right. Field movement uses its own sprite orientation.
    const BATTLE_SPRITE_FACING = Object.freeze({
      adda: -1, pattig: -1, sasanian_scholar: -1, palmyra_noble: -1,
      roman_centurion: -1, greek_philosopher: -1, egyptian_priest: -1,
      alchemist_zosimos: -1, oasis_healer: -1
    });
    function battleSpriteFlipX(spriteKey, actorX, opponentX) {
      const sourceFacing = BATTLE_SPRITE_FACING[spriteKey] ?? BATTLE_SPRITE_FACING.adda;
      const targetFacing = opponentX >= actorX ? 1 : -1;
      return sourceFacing !== targetFacing;
    }

const BATTLE_SCENERY = {"east":"./assets/illustrations/dbc55fc900ae57dc42ad12ae6ba76defc3ae11772a7428d04f298b9c156bd2c5.webp","egypt":"./assets/illustrations/26c5f7383479a26c792d512bb2334f19657a0720f9d613e73c4f20198883a7f2.webp","kirkuk":"./assets/illustrations/02ef2f7c2e59ceab921192c512f7ebafd27984d814de72e45181a6278eef9c19.webp","dura":"./assets/illustrations/f38b78b1acc2db234d6567356e27015eff17d3d39f8d08f3bcccbc2b6932dfbc.webp","palmyra":"./assets/illustrations/f54e6c7b9ffa9f5f172c84c8f3456fb9eb5113a5151c5099e3189420cb0f9c09.webp","redsea":"./assets/illustrations/48596d92b721c6fab28260db4478f54105c949a3b6aa93c0cfa5551a2dacd42a.webp","kellis":"./assets/illustrations/6e6c76fd3ca7487557a74c50796aca2e8f5813cebff87b586261d72629b18a4a.webp","lycopolis":"./assets/illustrations/ee4736064329f792debd6875fcc979834026e2eb929bfda36fd4b4133081ba85.webp","memphis":"./assets/illustrations/e2868b46b8282e4be25d6197b0ff1b72b1d02823e74a9142220e94ac8c94c99a.webp","nile":"./assets/illustrations/a11453ece6271a3ca07c80a1e0ee34435f35035132cc1007e19f6460f9550703.webp","alexandria":"./assets/illustrations/3f6ec222b8e065cef06c70a1cb4560e0891033e4c3f5da44e7ea209f3d552a3b.webp"};
const CITY_LANDSCAPE = Object.freeze({
  ctesiphon: 'ctesiphon', kirkuk: 'kirkuk', dura: 'dura', palmyra: 'palmyra',
  myoshormos: 'redsea', kellis: 'kellis', elephantine: 'elephantine_khnum',
  narmouthis: 'medinet_madi', pelusium: 'pelusium_theatre',
  panopolis: 'nile', lycopolis: 'lycopolis', memphis: 'memphis', alexandria: 'alexandria'
});
const LANDSCAPE_CAPTIONS = {"kirkuk":["カルハーのテルと河床","平地から小高いテルを見上げる。乾いた河床のそばに土色の家が並ぶ。"],"dura":["ドゥラ・エウロポスの河岸段丘","土色の城壁の向こう、切り立った崖の下をユーフラテス川が流れる。"],"palmyra":["パルミラの列柱街路","石灰岩の列柱と日除けのある店先が、オアシスの山並みへと続く。"],"redsea":["ミュオス・ホルモスの水際","乾燥した山並みを背に、横帆を畳んだ小舟が紅海の浅瀬に休む。"],"kellis":["ダフラ・オアシスの集落","ケリスの日干し煉瓦の家々のそばを、水路がナツメヤシの木立へ延びる。"],"lycopolis":["リュコポリス西方の墓域","耕地の奥に段状の石灰岩の山がそびえ、斜面に古い岩窟墓の入口が見える。"],"memphis":["メンフィスの工房の中庭","日除けの下で石の器を磨く職人と、青緑のファイアンスの器を並べる職人。"],"nile":["パノポリス付近のナイル河岸","川向こうの細長い耕地にヤシが並び、その奥に乾いた台地がかすむ。"],"alexandria":["アレクサンドリアの港","石敷きの波止場から荷船と、湾の向こうのファロス大灯台を望む。"]};
LANDSCAPE_CAPTIONS.ctesiphon = ['ティグリス河畔のヴェー・アルダシール', '朝の川面の向こうに、低い市壁と土色の家々が連なる。'];
const loadedBattleScenery = {};
function regionalImageSource(key) {
  return key === 'ctesiphon' ? document.getElementById('openingDawnImage')?.getAttribute('src') : BATTLE_SCENERY[key];
}
function drawPaintedBattleScenery(ctx, w, h, cityId, zone) {
 const regionalView = zone && !zone.indoor && !zone.isSeaVoyage && !zone.connectingRoute && !zone.id?.startsWith('route_');
 // Panoramas seen across water or from the stands do not have a floor beneath both actors.
 const key = CITY_LANDSCAPE[cityId];
 const hasStageFloor = key && !['ctesiphon', 'elephantine_khnum', 'pelusium_theatre'].includes(key);
 const region = (regionalView && hasStageFloor && regionalImageSource(key) && key) || (zone?.battleBg === 'orient' || cityId === 'ctesiphon' || cityId === 'kirkuk' ? 'east' : 'egypt');
 let im = loadedBattleScenery[region];
 if (!im) {
   im = loadedBattleScenery[region] = new Image();
   im.onload = () => { if (state.currentTab === 'battle') initBattleCanvas(); };
   im.src = regionalImageSource(region);
 }
 if(!im?.complete||!im.naturalWidth)return false;
 ctx.save();
 drawBattleBackdrop(ctx,im,w,h);
 // Regional colour balance is deliberately subtle; it does not turn this evocative set into a surveyed city.
 if(cityId==='dura'){ctx.fillStyle='rgba(60,71,75,.11)';ctx.fillRect(0,0,w,h);}
 if(cityId==='kellis'||cityId==='palmyra'){ctx.fillStyle='rgba(139,105,58,.09)';ctx.fillRect(0,0,w,h);}
 const shade=ctx.createLinearGradient(0,0,0,h);shade.addColorStop(0,'rgba(10,18,21,.38)');shade.addColorStop(.45,'rgba(10,18,21,0)');shade.addColorStop(1,'rgba(10,18,21,.18)');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
 ctx.restore();return true;
}

// Regional architectural vocabulary; a game stage, not a surveyed reconstruction.
const BATTLE_COURTYARDS = Object.freeze({
  river: {sky:'#b9c6c5',haze:'#dfd9c8',wall:'#b7a68c',light:'#d8c9ad',shade:'#776f5f',floor:'#bdb29b',joint:'#998d78',stone:false,palms:false,colonnade:false},
  frontier: {sky:'#b8c4c8',haze:'#dedbd0',wall:'#b5af9e',light:'#d7d0bb',shade:'#77786c',floor:'#bdb8a7',joint:'#969383',stone:true,palms:false,colonnade:false},
  colonnade: {sky:'#bdcbcc',haze:'#e4dfce',wall:'#c6c0ad',light:'#e1dcca',shade:'#85877c',floor:'#c5c1b2',joint:'#9c9e91',stone:true,palms:false,colonnade:true},
  nile: {sky:'#b8c9c9',haze:'#e1ded0',wall:'#b5a58a',light:'#d7cbb1',shade:'#777160',floor:'#beb39b',joint:'#9c927c',stone:false,palms:true,colonnade:false},
  oasis: {sky:'#bbc8ca',haze:'#e1d9c7',wall:'#b19e7f',light:'#d5c3a1',shade:'#786c56',floor:'#c0af8e',joint:'#9b8b71',stone:false,palms:true,colonnade:false}
});
const BATTLE_COURTYARD_REGION = Object.freeze({
  ctesiphon:'river',kirkuk:'river',dura:'frontier',palmyra:'colonnade',alexandria:'colonnade',
  kellis:'oasis',myoshormos:'frontier',elephantine:'nile',panopolis:'nile',lycopolis:'nile',
  narmouthis:'nile',memphis:'nile',pelusium:'nile'
});
function drawBattleCourtyard(ctx,w,h,cityId,zone) {
  if(drawPaintedBattleScenery(ctx,w,h,cityId,zone))return;
  if (!(w>0 && h>0)) return;
  const p=BATTLE_COURTYARDS[BATTLE_COURTYARD_REGION[cityId]||'river'];
  const vx=w*.52, horizon=h*.49, ground=h*.59;
  const poly=(points,color)=>{ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();};
  const rect=(x,y,ww,hh,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,ww,hh);};
  const line=(x1,y1,x2,y2,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
  const noise=n=>{const v=Math.sin(n*12.9898+7.23)*43758.5453;return v-Math.floor(v);};
  const wallTexture=(points,seed)=>{
    ctx.save();ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();
    for(let i=0;i<420;i++){
      const x=noise(i+seed)*w,y=h*(.16+noise(i+seed+1100)*.67);
      rect(x,y,.6+noise(i+seed+2000)*2.2,.45+noise(i+seed+3000)*1.3,i%3===0?'#f3edd62a':'#625b4d19');
    }
    for(let i=0;i<26;i++){
      const x=noise(i+seed+61)*w,y=h*(.2+noise(i+seed+345)*.6);
      line(x,y,x+w*(.004+noise(i+seed+56)*.015),y+(noise(i+seed+9)-.5)*1.4,'#f3edd61c',.7);
    }
    ctx.restore();
  };
  ctx.save();
  const sky=ctx.createLinearGradient(0,0,0,ground);sky.addColorStop(0,p.sky);sky.addColorStop(1,p.haze);rect(0,0,w,h,sky);

  // Flat-roofed distant houses, softened by atmospheric distance.
  ctx.globalAlpha=.42;
  for(let i=0;i<19;i++){
    const x=w*(i/18-.03),bw=w*(.045+noise(i+2)*.025),top=h*(.27+noise(i+24)*.09);
    rect(x,top,bw,ground-top,p.shade);rect(x,top,bw,h*.007,p.light);
    if(i%3===0)rect(x+bw*.62,top+h*.025,bw*.12,h*.028,p.wall);
  }
  ctx.globalAlpha=1;
  if(p.palms){
    // Date palms behind the enclosure; silhouettes are deliberately modest.
    for(const [px,py,scale]of [[.18,.37,.72],[.83,.38,.60],[.9,.39,.48]]){
      const x=w*px,y=h*py,head=y-h*.18*scale;
      line(x,y,x-h*.014*scale,head,'#817d61',Math.max(2,h*.009*scale));
      for(let k=0;k<7;k++){
        const angle=-Math.PI+(k/6)*Math.PI,length=h*.10*scale;
        const endX=x+Math.cos(angle)*length,endY=head+Math.sin(angle)*length*.37+h*.013;
        poly([[x,head],[x+Math.cos(angle)*length*.55,head-h*.018],[endX,endY],[x+Math.cos(angle)*length*.4,head+h*.01]],'#7b8466');
      }
    }
  }

  // A low enclosure closes the view. Rectangular openings and timber lintels
  // avoid importing the later monumental arches of the discarded artwork.
  rect(w*.12,h*.35,w*.76,h*.26,p.wall);
  rect(w*.12,h*.342,w*.76,h*.018,p.light);
  rect(w*.12,ground-h*.024,w*.76,h*.025,p.shade);
  if(p===BATTLE_COURTYARDS.nile){
    rect(w*.12,h*.355,w*.76,h*.11,'#d4c9ad');
    rect(w*.12,h*.465,w*.76,h*.008,'#b8a585');
  }
  const wallRows=p.stone?5:8;
  for(let row=1;row<wallRows;row++){
    const y=h*.35+row*h*.24/wallRows;
    line(w*.12,y,w*.88,y+(noise(row)-.5)*1.3,p.joint,.7);
    for(let col=0;col<12;col++){
      const x=w*(.12+(col+(row%2)*.5)*.066);
      if(x<w*.88)line(x,y-h*.24/wallRows,x,y,p.joint,.6);
    }
  }
  wallTexture([[w*.12,h*.36],[w*.88,h*.36],[w*.88,ground],[w*.12,ground]],2400);
  const doorwayW=Math.min(w*.095,h*.15),doorwayH=h*.18;
  rect(vx-doorwayW/2,h*.41,doorwayW,doorwayH,'#625f50');
  rect(vx-doorwayW/2,h*.405,doorwayW,h*.014,'#82745e');
  rect(vx-doorwayW/2+doorwayW*.10,h*.422,doorwayW*.90,doorwayH*.93,'#74705c');
  rect(vx-doorwayW/2,h*.41,doorwayW*.10,doorwayH,p.shade);
  // One wooden leaf is partly closed inside the shaded entrance.
  rect(vx+doorwayW*.04,h*.424,doorwayW*.40,doorwayH*.90,'#8d8069');
  for(let i=0;i<6;i++){
    const x=vx+doorwayW*(.07+i*.061);
    line(x,h*.428,x+(noise(i+28)-.5)*.7,ground-h*.018,i%2?'#655d4d60':'#c3b39266',.7);
  }
  // A shallow bench and raised threshold sit against the rear enclosure.
  poly([[w*.665,ground-h*.035],[w*.78,ground-h*.035],[w*.79,ground-h*.008],[w*.66,ground-h*.008]],p.light);
  rect(w*.66,ground-h*.008,w*.13,h*.018,p.shade);

  // The open floor remains uncluttered where the speakers stand.
  const earth=ctx.createLinearGradient(0,ground,0,h);earth.addColorStop(0,p.floor);earth.addColorStop(1,p.light);
  rect(0,ground,w,h-ground,earth);
  poly([[0,h*.58],[w*.2,h*.58],[w*.37,h],[0,h]],'#615e5030');
  poly([[w*.88,h*.59],[w,h*.59],[w,h*.79],[w*.74,h*.73]],'#6160522c');
  if(p.stone){
    for(let i=-3;i<=13;i++){
      const bx=w*i/10,intersect=(ground-horizon)/(h-horizon);
      line(vx+(bx-vx)*intersect,ground,bx,h,p.joint,.8);
    }
    for(const t of [.11,.24,.42,.66,.96])line(0,ground+(h-ground)*t*t,w,ground+(h-ground)*t*t,p.joint,.8);
  } else {
    for(let i=0;i<85;i++){
      const x=noise(i+50)*w,y=ground+noise(i+400)*(h-ground),depth=(y-ground)/(h-ground);
      line(x,y,x+(2+noise(i+700)*7)*depth,y,p.joint,.6);
    }
  }

  if(p.colonnade){
    // Trabeated side porticoes: columns support horizontal lintels, no arches.
    for(const side of [-1,1]){
      const sx=t=>side<0?w*t:w*(1-t);
      poly([[sx(0),h*.13],[sx(.26),h*.32],[sx(.26),h*.365],[sx(0),h*.22]],p.shade);
      poly([[sx(0),h*.105],[sx(.26),h*.3],[sx(.26),h*.325],[sx(0),h*.16]],p.light);
      for(const [x,top,base,r]of [[.235,.335,.62,.009],[.16,.27,.72,.014],[.055,.185,.87,.023]]){
        const cx=sx(x),ww=Math.min(w*r,h*r*2.5),yy=h*base,yt=h*top;
        poly([[cx-ww,yy],[cx+ww,yy],[cx-ww-w*.065,yy+h*.055],[cx-ww-w*.11,yy+h*.045]],'#6a685c2d');
        rect(cx-ww*.9,yt,ww*1.8,yy-yt,p.light);
        rect(cx+ww*.25,yt,ww*.65,yy-yt,p.shade);
        rect(cx-ww*1.3,yt,ww*2.6,h*.014,p.wall);
        rect(cx-ww*1.2,yy-h*.012,ww*2.4,h*.018,p.wall);
        line(cx-ww*.5,yt+h*.018,cx-ww*.5,yy-h*.014,'#eee7d24d',.8);
      }
    }
  } else {
    // Flat-roofed flank buildings use converging edges to establish depth.
    poly([[0,h*.17],[w*.195,h*.35],[w*.195,h*.62],[0,h*.82]],p.shade);
    poly([[w,h*.19],[w*.81,h*.35],[w*.81,h*.62],[w,h*.81]],p.wall);
    poly([[0,h*.155],[w*.205,h*.341],[w*.195,h*.365],[0,h*.19]],p.light);
    poly([[w,h*.175],[w*.80,h*.341],[w*.81,h*.365],[w,h*.21]],p.light);
    wallTexture([[0,h*.19],[w*.195,h*.365],[w*.195,h*.62],[0,h*.82]],2700);
    wallTexture([[w,h*.21],[w*.81,h*.365],[w*.81,h*.62],[w,h*.81]],3100);
    for(let k=1;k<=7;k++){
      const t=k/8;
      line(0,h*(.19+.63*t),w*.195,h*(.365+.255*t),'#746c5630',.8);
      line(w,h*(.21+.60*t),w*.81,h*(.365+.255*t),'#746c5630',.8);
      for(let j=1;j<=5;j++){
        const u=(j+(k%2)*.5)/6;
        if(u>=1)continue;
        const leftTop=h*(.19+.175*u),leftBottom=h*(.82-.20*u);
        const rightTop=h*(.21+.155*u),rightBottom=h*(.81-.19*u);
        line(w*.195*u,leftTop+(leftBottom-leftTop)*(t-1/8),w*.195*u,leftTop+(leftBottom-leftTop)*t,'#746c5620',.65);
        line(w*(1-.19*u),rightTop+(rightBottom-rightTop)*(t-1/8),w*(1-.19*u),rightTop+(rightBottom-rightTop)*t,'#746c5620',.65);
      }
    }
    poly([[w*.045,h*.43],[w*.09,h*.455],[w*.09,h*.726],[w*.045,h*.772]],'#635c4c');
    poly([[w*.88,h*.45],[w*.925,h*.42],[w*.925,h*.741],[w*.88,h*.692]],'#7f735b');
    for(let j=1;j<7;j++){
      const x=w*(.88+j*.045/7),top=h*(.45-j*.03/7),base=h*(.692+j*.049/7);
      line(x,top,x,base,j%2?'#4b453940':'#d8bd8f45',.7);
      line(x+.9,top+(base-top)*.2,x+.5,top+(base-top)*.65,'#554c3c44',.5);
    }
    line(w*.04,h*.42,w*.095,h*.451,p.light,h*.012);
    line(w*.875,h*.445,w*.93,h*.41,p.light,h*.012);
    // Exposed timber beam ends and small high vents belong to ordinary houses.
    for(let j=0;j<6;j++){
      const t=(j+.5)/6;
      const x=w*(1-.19*t),y=h*(.24+.145*t);
      rect(x,y,Math.max(2,h*.012),h*.018*(1-t*.5),'#827158');
    }
    poly([[w*.86,h*.40],[w*.88,h*.39],[w*.88,h*.43],[w*.86,h*.44]],'#8c7d63');
    // Uneven surviving plaster, kept quiet enough for the figures to read.
    poly([[w*.956,h*.36],[w,h*.33],[w,h*.55],[w*.98,h*.58],[w*.965,h*.51]],'#ede0bf18');
    if(p===BATTLE_COURTYARDS.oasis){
      // A small timber shade on the rear wall gives the oasis stage its own form.
      const x=w*.23,ww=w*.15,top=h*.405,base=ground;
      rect(x,top,ww,h*.022,'#887557');
      rect(x,top,w*.007,base-top,'#8d7857');rect(x+ww-w*.007,top,w*.007,base-top,'#8d7857');
      poly([[x,top+h*.022],[x+ww,top+h*.022],[x+ww*.94,top+h*.038],[x+w*.005,top+h*.038]],'#73664c');
    }
  }
  // Domestic pottery stays against the side wall, clear of the two speakers.
  const jar=(x,y,r,color)=>{
    ctx.save();ctx.fillStyle='#514e4033';ctx.beginPath();ctx.ellipse(x-r*.7,y+r*.12,r*1.8,r*.32,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x-r*.42,y-r*2.5);
    ctx.bezierCurveTo(x-r*.34,y-r*2.1,x-r*1.25,y-r*2.02,x-r,y-r*.8);
    ctx.bezierCurveTo(x-r*.88,y-r*.12,x-r*.38,y,x,y);
    ctx.bezierCurveTo(x+r*.55,y,x+r*.95,y-r*.25,x+r,y-r*.88);
    ctx.bezierCurveTo(x+r*1.14,y-r*2.05,x+r*.35,y-r*2.12,x+r*.42,y-r*2.5);ctx.closePath();ctx.fill();
    ctx.fillStyle='#bca08370';ctx.beginPath();ctx.ellipse(x-r*.37,y-r*1.35,r*.18,r*.72,-.12,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#65513e';ctx.beginPath();ctx.ellipse(x,y-r*2.5,r*.45,r*.14,0,0,Math.PI*2);ctx.fill();ctx.restore();
  };
  jar(w*.866,h*.79,Math.min(h*.026,w*.021),'#947a60');
  jar(w*.905,h*.825,Math.min(h*.033,w*.027),'#9b7456');
  // A few restrained surface marks avoid a mechanically perfect wall surface.
  ctx.globalAlpha=.18;
  for(let i=0;i<90;i++){
    const x=w*(.21+noise(i+1100)*.58),y=h*(.36+noise(i+1300)*.22);
    if(Math.abs(x-vx)>doorwayW*.6)rect(x,y,Math.max(1,w*.001),Math.max(1,h*.002),p.shade);
  }
  ctx.restore();
}

    const BATTLE_CINEMATIC = { battle: null, entryStart: 0, impactStart: -10000, speaker: null };
    function initBattleCanvas() {
      const canvas = document.getElementById("lightBattleCanvas");
      if (!canvas || state.currentTab!=="battle") return;
      const battle3d=!!(window.mihrDiorama&&mihrDiorama.beginBattle&&mihrDiorama.beginBattle());
      document.getElementById("battleStageWrap")?.classList.toggle("stage3d",battle3d);
      const {width:cssW,height:cssH,dpr}=battleSurfaceSize();
      const reducedMotion=matchMedia("(prefers-reduced-motion:reduce)").matches;
      if(BATTLE_CINEMATIC.battle!==state.battle){BATTLE_CINEMATIC.battle=state.battle;BATTLE_CINEMATIC.entryStart=performance.now();BATTLE_CINEMATIC.impactStart=-10000;battleProjectiles=[];battleFloatingTexts=[];battleHitState={enemyFlash:0,allyFlash:0};}
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      const hudRect=document.querySelectorAll('.battleStatusRail')[0]?.getBoundingClientRect?.(),stageRect=canvas.parentElement.getBoundingClientRect();
      const measuredHudBottom=hudRect&&Number.isFinite(hudRect.bottom-stageRect.top)?hudRect.bottom-stageRect.top:0;

      // Render the static architecture once; animation frames only composite it.
      const courtyardCanvas = document.createElement("canvas");
      courtyardCanvas.width = canvas.width; courtyardCanvas.height = canvas.height;
      const courtyardCtx = courtyardCanvas.getContext("2d");
      const courtyardZone = (state.battle?.mode === 'node' && OVERWORLD_ZONES[state.battle.nodeId]) || getCurrentZone();
      const courtyardCity = courtyardZone?.cityNodeId || state.battle?.nodeId || state.zoneId;
      if (courtyardCtx && !battle3d) {
        courtyardCtx.scale(dpr,dpr);
        drawBattleCourtyard(courtyardCtx,cssW,cssH,courtyardCity,courtyardZone);
      }

      if (battleAnimFrame) cancelAnimationFrame(battleAnimFrame);

      let lastBattleFrameTime = null;
      function drawLoop() {
        if(state.currentTab!=="battle")return;
        if(document.hidden){lastBattleFrameTime=null;battleAnimFrame=requestAnimationFrame(drawLoop);return;}
        const frameNow=performance.now();
        const frameScale=lastBattleFrameTime===null?0:Math.max(0,Math.min(3,(frameNow-lastBattleFrameTime)/(1000/60)));
        lastBattleFrameTime=frameNow;
        advanceBattleMotion(frameScale);
        animTick+=frameScale;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.save();
        ctx.scale(dpr, dpr);
        const w = cssW, h = cssH;
        const b = state.battle;
        const zone = OVERWORLD_ZONES[b?.nodeId]||getCurrentZone();
        const now=performance.now();
        const entry=reducedMotion?1:Math.min(1,Math.max(0,(now-BATTLE_CINEMATIC.entryStart)/1100));
        const entryEase=1-Math.pow(1-entry,3);
        const impact=reducedMotion?0:Math.max(0,1-(now-BATTLE_CINEMATIC.impactStart)/430);
        const activeAction=battleProjectiles.find(pr=>pr.progress<1);
        const pressure=reducedMotion||!activeAction?0:Math.sin(activeAction.progress*Math.PI);
        const cameraZoom=1+(reducedMotion?0:(1-entryEase)*.026+pressure*.012+impact*.009);
        const cameraDrift=activeAction?(activeAction.fromAlly?-1:1)*pressure*Math.min(5,w*.006):0;
        ctx.save();ctx.translate(w*.5+cameraDrift,h*.72);ctx.scale(cameraZoom,cameraZoom);ctx.translate(-w*.5,-h*.72);
        if(battle3d){mihrDiorama.renderBattle();ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.restore();}
        else if(courtyardCtx) ctx.drawImage(courtyardCanvas,0,0,w,h);
        else drawBattleCourtyard(ctx,w,h,courtyardCity,courtyardZone);

        // Face each figure toward the opposing speaker.
        const lead = getLeadMember();
        const allyKey = lead ? resolveSpeciesSpriteKey(lead.speciesId, zone ? zone.cityNodeId : "ctesiphon", "player") : "adda";
        const enemyKey = b ? resolveSpeciesSpriteKey(b.wildSpeciesId, b.nodeId || (zone && zone.cityNodeId), b.mode === "node" ? "gym" : "trainer") : "greek_philosopher";


        const hudBottom = measuredHudBottom>0&&measuredHudBottom<h?measuredHudBottom:(h<=180?82:w<768?(h<280?100:h<320?132:154):165);
        const groundY = h - Math.max(8, Math.min(28, h * 0.06));
        const spriteH = Math.max(1, Math.min(310, groundY - hudBottom - 8));
        const approach = (fromAlly) => {
          if (reducedMotion) return 0;
          const attack = battleProjectiles.find(pr => pr.fromAlly === fromAlly && pr.progress < 1);
          return attack ? Math.sin(attack.progress * Math.PI) * Math.min(34, w * 0.06) : 0;
        };
        const recoil = (frames) => reducedMotion || frames <= 0 ? 0 : Math.sin(Math.min(1,frames / 22) * Math.PI) * Math.min(12,w*.023);
        const entrance=(1-entryEase)*Math.min(w*.13,125);
        const ax = w * 0.26 - entrance + approach(true) - recoil(battleHitState.allyFlash);
        const ex = w * 0.74 + entrance - approach(false) + recoil(battleHitState.enemyFlash);
        const ay = groundY, ey = groundY;

        if(!battle3d)drawHd2dSprite(ctx, allyKey, ax, ay, spriteH, {
          flipX: battleSpriteFlipX(allyKey, ax, ex),
          isMoving: entry<.7&&!reducedMotion,
          poseTilt: reducedMotion?0:approach(true)*.0012-recoil(battleHitState.allyFlash)*.002,
          flashWhite: battleHitState.allyFlash>17
        });

        if(!battle3d)drawHd2dSprite(ctx, enemyKey, ex, ey, spriteH, {
          flipX: battleSpriteFlipX(enemyKey, ex, ax),
          isMoving: entry<.7&&!reducedMotion,
          poseTilt: reducedMotion?0:-approach(false)*.0012+recoil(battleHitState.enemyFlash)*.002,
          flashWhite: battleHitState.enemyFlash>17
        });

        // A step, a grounded dust accent and a response replace the former magic beam.
        if(!battle3d)battleProjectiles.forEach(pr => {
          const progress=pr.progress,actorX=pr.fromAlly?ax:ex,feet=groundY;
          if(progress<.65){
            ctx.save();ctx.globalAlpha=Math.sin(progress/.65*Math.PI)*.28;ctx.fillStyle='#c6b898';
            for(let i=0;i<5;i++){const sign=pr.fromAlly?-1:1;const x=actorX+sign*(spriteH*.10+i*4+progress*20),y=feet-1-Math.sin(progress*Math.PI)*i*1.7;
              ctx.beginPath();ctx.ellipse(x,y,1.5+i*.45,.7+i*.18,0,0,Math.PI*2);ctx.fill();}
            ctx.restore();
          }
        });

        // 6. Crisp Floating Damage / Critical Popups
        battleFloatingTexts.forEach((ft) => {
          ctx.font = "600 22px 'Noto Sans JP', sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = "rgba(0,0,0,0.85)";
          ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
        });

        ctx.restore(); // End the restrained camera move before screen-space captions.
        if(!reducedMotion&&entry<1){
          const fade=Math.min(1,entry*6)*Math.min(1,(1-entry)*4);
          ctx.save();ctx.globalAlpha=fade;ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font="500 "+Math.min(24,w*.052)+"px 'Noto Serif JP',serif";
          ctx.fillStyle='rgba(8,16,17,.70)';ctx.fillRect(w*.5-Math.min(155,w*.38),h*.49-28,Math.min(310,w*.76),56);
          ctx.fillStyle='#f0e5ca';ctx.fillText('言葉を交わす',w*.5,h*.49);
          ctx.restore();
        }
        if(!reducedMotion&&impact>0){
          const label=BATTLE_CINEMATIC.speaker==='ally'?'論拠を示した':'反証を受けた';
          ctx.save();ctx.globalAlpha=Math.min(1,impact*2.5);ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font="500 "+(w<500?14:17)+"px 'Noto Serif JP',serif";
          const labelWidth=ctx.measureText(label).width+36;
          ctx.fillStyle='rgba(10,20,21,.84)';ctx.fillRect((w-labelWidth)/2,h*.57-20,labelWidth,40);
          ctx.fillStyle=BATTLE_CINEMATIC.speaker==='ally'?'#dfd0a8':'#d9b3a6';ctx.fillText(label,w*.5,h*.57);
          ctx.restore();
        }
        // Edge vignette
        const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.35, w * 0.5, h * 0.5, w * 0.65);
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, "rgba(8,5,3,0.42)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);

        ctx.restore();
        if(!reducedMotion)battleAnimFrame = requestAnimationFrame(drawLoop);
      }
      drawLoop();
    }

    let leafletMap = null, tileLayerPhysical = null, tileLayerShaded = null, leafletRouteGroup = null, leafletMarkerGroup = null, worldLandGeo = null;
    function getNodeById(id) { return NODES.find((n) => n.id === id) || NODES[0]; }

    function initLeafletMap() { return null; }
    function renderLeafletOverlays() {}

// Positions locate archaeological places; the atlas does not reconstruct an individual itinerary.
const ATLAS_CITY_CONTEXT={
 ctesiphon:{kind:'mission',label:'クテシフォン',dx:14,dy:24,anchor:'start',note:'宣教史：ヴェー・アルダシールから西方へ派遣。点は都市複合体の代表位置です。'},
 kirkuk:{kind:'mission',label:'カルハー',dx:15,dy:-12,anchor:'start',note:'年代記：261／262年のAddaiの記事。アッダーとの同一視には検討が必要です。'},
 dura:{kind:'comparison',label:'ドゥラ・エウロポス',dx:14,dy:-17,anchor:'start',note:'比較資料：3世紀の都市・宗教建築。アッダーの訪問は確認されていません。'},
 palmyra:{kind:'mission',label:'パルミラ',dx:-15,dy:6,anchor:'end',note:'宣教伝承：宮廷との接触を記す資料。人物比定・年代には議論があります。'},
 myoshormos:{kind:'comparison',label:'ミュオス・ホルモス',dx:17,dy:12,anchor:'start',note:'比較資料：クサイル・アル＝カディームの港。アッダーの上陸港は未確定です。'},
 elephantine:{kind:'comparison',label:'エレファンティネ',dx:17,dy:6,anchor:'start',note:'比較資料：ナイル第1急湍の島と神殿・水位観測施設。'},
 panopolis:{kind:'comparison',label:'パノポリス',dx:17,dy:6,anchor:'start',note:'比較資料：ローマ期の町と、300年ごろのゾシモスの著作。'},
 lycopolis:{kind:'comparison',label:'リュコポリス',dx:-16,dy:2,anchor:'end',note:'比較資料：300年ごろのアレクサンドロスの反マニ教論。'},
 kellis:{kind:'comparison',label:'ケリス',dx:-16,dy:0,anchor:'end',note:'後代比較：ダフラ・オアシス。マニ教徒の生活を伝える文書の多くは4世紀です。'},
 narmouthis:{kind:'comparison',label:'ナルムティス',dx:-16,dy:7,anchor:'end',note:'比較資料：ファイユームの神殿と後代のマニ教写本。'},
 memphis:{kind:'comparison',label:'メンフィス',dx:17,dy:-8,anchor:'start',note:'比較資料：河谷の都市。サッカラ墓域はここから西方に離れています。'},
 pelusium:{kind:'comparison',label:'ペルシウム',dx:17,dy:-12,anchor:'start',note:'比較資料：古代ナイル・ペルシオン支流の河口に位置した港町。'},
 alexandria:{kind:'mission',label:'アレクサンドリア',dx:-16,dy:-16,anchor:'end',note:'宣教史：アッダーの到達を記す都市。出発地からの具体的な経路は未確定です。'}
};
const ATLAS_RELIEF={region:"./assets/illustrations/e993c44cb43b1d071c197345e4048f35e00309efa90a8f0794125d11649730c9.webp",wide:"./assets/illustrations/63d69e25c058c07a6142d340bc40fe94774068ee0c3e54992b40fee6a34cf3ec.webp"};
function atlasTerrainSheet(wide){
 const width=wide?1000:880,height=wide?880:700;
 document.getElementById('d3Svg')?.style.setProperty('--sheet-ratio',width/height);
 return '<image class="atlasTerrain" href="'+ATLAS_RELIEF[wide?'wide':'region']+'" x="0" y="0" width="'+width+'" height="'+height+'" preserveAspectRatio="none" pointer-events="none" aria-hidden="true"/>';
}
function atlasTerrainCredit(){
 const note=document.getElementById('d3StatusNote');
 if(!note||document.getElementById('atlasTerrainSource'))return;
 const credit=document.createElement('p');credit.id='atlasTerrainSource';
 const style=document.createElement('style');
 style.textContent=`
 #viewMap .fixedMapStage{background:#ded9c9}
 #viewMap #d3MapWrap{height:calc(100% - 47px)!important;bottom:47px;container-type:size}
 #viewMap #d3MapWrap #d3Svg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100cqw,calc(100cqh * var(--sheet-ratio,1.257)))!important;height:auto!important;aspect-ratio:var(--sheet-ratio,1.257);background:#e4dece;overflow:hidden!important}
 #viewMap #openAtlasReaderBtn{bottom:3px;right:4px;min-height:38px;padding:6px 10px}
 #atlasTerrainSource{position:absolute;bottom:4px;left:9px;right:112px;margin:0;color:#46534a;font:11px/1.45 sans-serif}
 #atlasTerrainSource a{white-space:nowrap}
 #viewMap .atlasRegion,#readerBody .atlasRegion{fill:#716950;stroke:#e9ddbf;stroke-width:2.8px;paint-order:stroke}
 #viewMap .atlasWaterName,#readerBody .atlasWaterName{fill:#3d686c;stroke:#b9d0c8;stroke-width:2px;paint-order:stroke}
 @media(max-width:760px) and (min-height:500px){
 #viewMap .fixedMapFilters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;align-self:stretch}
 #viewMap .fixedMapFilters button{padding:3px 2px;font-size:11px;white-space:normal}
 #viewMap .fixedMapShell{grid-template-rows:auto auto minmax(140px,min(49vh,calc(83vw + 47px))) minmax(0,1fr)}
 }`;
 document.head.append(style);
 function source(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.textDecoration='underline';return a;}
 credit.append('地形　',source('NOAA ETOPO 2022','https://www.ncei.noaa.gov/products/etopo-global-relief-model'),'　海岸線　',source('Natural Earth','https://www.naturalearthdata.com/downloads/50m-physical-vectors/'));
 credit.title='現代の標高と海岸線による地形図。古代の支流は推定を含みます。';
 note.closest('.fixedMapStage')?.append(credit);
}

function atlasPoint(lon,lat){return [52+(lon-26)*35.7,44+(37.5-lat)*43];}
function loadAndRenderD3VectorMap(){
 const svg=document.getElementById('d3Svg');
 const pt=atlasPoint,path=coords=>coords.map(([x,y],i)=>(i?'L':'M')+pt(x,y).map(v=>v.toFixed(1)).join(' ')).join(' ');
 const sea=[
  [[26,37.5],[35.95,37.5],[35.78,36.8],[35.93,36.3],[35.77,35.62],[35.78,35.14],[35.47,34.55],[35.35,34.1],[35.08,33.5],[34.89,32.8],[34.6,31.84],[34.26,31.3],[33.78,31.14],[33.20,31.1],[32.63,31.18],[32.32,31.28],[31.85,31.5],[31.10,31.59],[30.36,31.45],[29.9,31.2],[28.8,30.87],[27.5,31.1],[26,31.6]],
  [[32.56,29.96],[32.94,29.25],[33.33,28.65],[33.75,28.03],[34.22,27.75],[34.47,28.42],[34.82,29.52],[34.97,29.5],[34.74,28.55],[34.48,27.65],[35.1,26.65],[35.68,25.7],[36.4,24.4],[37.25,23.5],[35.76,23.5],[35.25,24.6],[34.78,25.65],[34.24,26.2],[33.94,27.0],[33.68,27.86],[33.13,28.5],[32.65,29.5]]
 ];
 svg.setAttribute('viewBox','0 0 880 700');svg.setAttribute('role','group');svg.setAttribute('aria-label','エジプト・メソポタミアの関連地点地理図。各都市を選択できます。');
 let html='<title>3世紀の宣教と関連史料の地理図</title><desc>番号は学習順です。宣教史に現れる地点と比較資料の出土地を分け、実証されていない旅程は線で結んでいません。海岸線と河道は位置関係を示す概略です。</desc><rect width="880" height="700" fill="#eee9de"/>';
 sea.forEach(c=>html+='<path d="'+path(c)+'Z" class="atlasSea"/>');
 // Cyprus and the Nile delta are geographical orientation aids, not claimed 3rd-century surveys.
 html+='<path d="'+path([[32.28,34.68],[32.4,35.05],[33.03,35.4],[34.55,35.69],[33.91,35.27],[33.58,34.98],[33.03,34.57]])+'Z" fill="#eee9de" stroke="#b7c2bd"/>';
 html+=atlasTerrainSheet(false);atlasTerrainCredit();
 for(let lat=25;lat<=35;lat+=5){const [x,y]=pt(26,lat);html+=`<path d="M52 ${y}H802" class="atlasGrid"/><text x="23" y="${y+4}" class="atlasCoordinate">${lat}°</text>`;}
 for(let lon=30;lon<=45;lon+=5){const [x,y]=pt(lon,37.5);html+=`<path d="M${x} 44V646" class="atlasGrid"/><text x="${x}" y="31" text-anchor="middle" class="atlasCoordinate">${lon}°E</text>`;}
 for(const r of ANCIENT_RIVERS_GEO)html+='<path data-river="'+r.name+'" d="'+path(r.coords)+'" fill="none" class="atlasRiver'+(r.reconstructed?' atlasRiverApprox':'')+'"/>';
 // Small oasis/basin symbols are geographic locators; no sea is drawn around inland Kellis.
 for(const [lon,lat,rx,ry] of [[29.08,25.5,20,9],[30.57,29.3,15,10]]){const [x,y]=pt(lon,lat);html+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#849078" opacity=".16"/>`;}
 const labels=[['地中海',29.6,34.0,0,'atlasWaterName'],['紅海',35.5,24.9,-56,'atlasWaterName'],['ナイル川',31.35,28.35,-84,'atlasRiverName'],['ユーフラテス川',41.1,34.6,34,'atlasRiverName'],['ティグリス川',43.4,35.2,64,'atlasRiverName'],['シリア',37.5,32.9,0,'atlasRegion'],['メソポタミア',42.0,32.15,0,'atlasRegion'],['エジプト',28.0,28.4,0,'atlasRegion'],['アラビア',40.25,27.8,0,'atlasRegion'],['ダフラ・オアシス',29.1,24.95,0,'atlasMinor'],['ファイユーム',29.8,29.65,0,'atlasMinor']];
 for(const [label,lon,lat,angle,cls]of labels){const [x,y]=pt(lon,lat);html+=`<text transform="translate(${x} ${y}) rotate(${angle})" class="${cls}" text-anchor="middle">${label}</text>`;}
 html+='<g class="atlasNorth" transform="translate(830 56)"><path d="M0 34V0M-5 9L0 0L5 9" fill="none" stroke="#5f665f"/><text y="-9" text-anchor="middle">北</text></g>';
 const filter=state.routeFilter;
 for(const n of NODES){
  const c=ATLAS_CITY_CONTEXT[n.id],[x,y]=pt(n.lng,n.lat),selected=state.selectedNodeId===n.id;
  const emphasized=filter==='both'||(filter==='north'?c.kind==='mission':c.kind==='comparison');
  const fill=c.kind==='mission'?'#9b4338':'#57675d';
  html+=`<g data-city="${n.id}" role="button" tabindex="0" aria-label="${escapeHTML(n.name)}。${cityBossStateText(n.id)}。${escapeHTML(c.note)}" aria-pressed="${selected}" class="atlasCity${emphasized?'':' atlasDeemphasized'}${selected?' atlasSelected':''}"><title>${escapeHTML(n.name)} — ${cityBossStateText(n.id)}／${escapeHTML(n.opponentName)} — ${escapeHTML(c.note)}</title><circle cx="${x}" cy="${y}" r="22" class="atlasHit"/><circle cx="${x}" cy="${y}" r="${selected?10:8}" fill="${fill}" stroke="#eee9de" stroke-width="2"/><text x="${x}" y="${y+3.7}" text-anchor="middle" class="atlasNumber">${n.order}</text><path d="M${x} ${y}l${c.dx*.6} ${c.dy*.6}" stroke="${fill}" stroke-width=".7"/><text x="${x+c.dx}" y="${y+c.dy}" text-anchor="${c.anchor}" class="atlasCityName">${c.label}</text></g>`;
 }
 html+='<g transform="translate(52 673)" class="atlasLegend"><circle r="5" fill="#9b4338"/><text x="13" y="4">宣教史・伝承に現れる地点</text><circle cx="249" r="5" fill="#57675d"/><text x="262" y="4">比較資料の出土地</text><text x="580" y="4">番号＝学習順</text></g>';
 svg.innerHTML=html;
 const choose=e=>{const c=e.target.closest?.('[data-city]');if(c)selectNode(c.dataset.city,true);};
 svg.onclick=choose;
 svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(e);}};
 document.getElementById('d3StatusNote').textContent='地名を選んで資料を読む。小さな画面では地図を横にスクロールできます。';
 for(const [id,key]of [['routeBothBtn','both'],['routeNorthBtn','north'],['routeSouthBtn','south']]){const b=document.getElementById(id);b.setAttribute('aria-pressed',String(key===filter));b.style.outline='';}
 const context=document.getElementById('atlasSiteContext');if(context)context.textContent=ATLAS_CITY_CONTEXT[state.selectedNodeId]?.note||'';
}

    function setMapMode(mode) {
      state.mapMode='vector';
      document.getElementById('leafletMap').classList.add('hidden');
      document.getElementById('d3MapWrap').classList.remove('hidden');
      loadAndRenderD3VectorMap();saveState();
    }

    function setRouteFilter(route) {
      state.routeFilter = route;
      renderMapOverlays();
      saveState();
    }

    function renderMapOverlays() {
      if(typeof L === "undefined"){state.mapMode="vector";document.getElementById("leafletMap").classList.add("hidden");document.getElementById("d3MapWrap").classList.remove("hidden");}
      if (state.mapMode === "vector") loadAndRenderD3VectorMap(); else renderLeafletOverlays();
    }

    // =========================================================================
    // 10. UI RENDERERS
    // =========================================================================
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toastBanner");
      el.textContent = msg;
      el.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add("hidden"), 3800);
    }

    function renderHUD() {
      renderSoundtrackControls();
      migrateHistoricalNames();
      const lead = getLeadMember();
      const zone = getCurrentZone();
      const maxSp = getMaxSophia();
      document.getElementById('fieldLeadName').textContent=lead.name;
      document.getElementById('fieldLeadLevel').textContent='Lv.'+lead.lv;
      const fieldPortrait=document.getElementById('fieldLeadPortrait');
      const fieldPortraitSrc=typeof characterPortraitUrl==='function'&&typeof resolveSpeciesSpriteKey==='function'?characterPortraitUrl(resolveSpeciesSpriteKey(lead.speciesId,state.zoneId,'ally')):null;
      fieldPortrait.src=fieldPortraitSrc||PORTRAITS[lead.portrait]||PORTRAITS.adda;
      fieldPortrait.alt=lead.name;
      document.getElementById("hudRankLabel").textContent = `先頭: ${lead.name} Lv.${lead.lv}（${lead.type}）`;
      document.getElementById("hudNousText").textContent = `${lead.hp}/${lead.maxHp}`;
      document.getElementById("hudNousBar").style.width = `${Math.max(0, (lead.hp / lead.maxHp) * 100)}%`;
      document.getElementById("hudSophiaText").textContent = `${state.sophia}/${maxSp}`;
      document.getElementById("hudSophiaBar").style.width = `${Math.max(0, (state.sophia / maxSp) * 100)}%`;
      document.getElementById("hudClearedCount").textContent = `${state.clearedNodes.length} / ${NODES.length}`;
      document.getElementById("hudRelicCount").textContent = `${state.relicsFound.length} / ${RELICS_DB.length}`;
      document.getElementById("hudDexCount").textContent = `${state.dexCaught.length} / ${visibleDexSpecies().length}`;
      document.getElementById("hudLightCount").textContent = String(state.lightParticles);
      document.getElementById("hudLocationName").textContent = zone.title.replace(/^\d+\.\s*/, "").split("（")[0];
      const here=zone.cityNodeId && NODES.find(n=>n.id===(zone.parentCity||zone.id));
      document.getElementById('localCaption').textContent=zone.archaeologyCaption||(here?'都市 '+String(here.order).padStart(2,'0')+' / 13　·　'+zone.badgeType:zone.badgeType);
      document.getElementById('localName').textContent=zone.indoor?(zone.shortTitle||(zone.interiorKind==='inn'?'旅人の宿':'書簡を預かる家')):zone.title.replace(/^\d+\.\s*|【最終決戦】/g,'').split(/[＆（]/)[0];
      updateFieldWayfinding();
      document.getElementById('campMusic').textContent='創作BGM '+(state.bgmEnabled?'ON':'OFF');
      document.getElementById('campSound').textContent='効果音 '+(state.soundEnabled?'ON':'OFF');
      document.getElementById('campVoice').textContent='読み上げ '+(state.voiceEnabled?'ON':'OFF');
      const objPill = document.getElementById("nextObjectivePill");
      if (objPill) {
        const nextNode = NODES.find((n) => !state.clearedNodes.includes(n.id));
        if (!nextNode) {
          objPill.textContent = "全13都市制覇達成！ 自由に世界を旅しよう";
        } else if (zone.cityNodeId === nextNode.id) {
          objPill.textContent = `★ この街の目的: ${nextNode.opponentName}に勝利しよう！`;
        } else {
          objPill.textContent = `次の目的都市: ${nextNode.order}. ${nextNode.name.split("（")[0]}`;
        }
      }
      document.getElementById("almsChargesText").textContent = String(state.almsCharges);
      document.getElementById("voiceToggleBtn").textContent = state.voiceEnabled ? "音声: ON" : "音声: OFF";
      document.getElementById("soundToggleBtn").textContent = state.soundEnabled ? "♪ 音: ON" : "♪ 音: OFF";
      const bgmBtn = document.getElementById("bgmToggleBtn");
      if (bgmBtn) bgmBtn.textContent = state.bgmEnabled ? "♫ 創作BGM: ON" : "♫ 創作BGM: OFF";
      saveStatus();
      document.getElementById("ethicalTravelNote").textContent = `番号は学習順です。宣教史に現れる地点と比較資料の出土地を分けています。全地点への訪問や具体的な旅程を示す地図ではありません。`;
    }

    document.addEventListener('characters-ready',()=>renderHUD());

    function renderFieldSidebars() {
      renderStarterMenu();
      const zone = getCurrentZone();
      renderTravelExits(zone);
      renderInteriorHud();

      // Current Zone Landmarks Checklist
      const lmWrap = document.getElementById("zoneLandmarksChecklist");
      lmWrap.innerHTML = "";
      const lms = zone.landmarks || [];
      const foundHere = lms.filter((l) => state.discoveredLandmarks.includes(l.id)).length;
      document.getElementById("landmarkProgressBadge").textContent = lms.length > 0 ? `名所 ${foundHere}/${lms.length}` : "街道探索";
      lms.forEach((l) => {
        const seen = state.discoveredLandmarks.includes(l.id);
        const span = document.createElement("span");
        span.className = `text-[10px] px-2 py-0.5 rounded-full font-semibold border ${seen ? "bg-emerald-100 text-emerald-900 border-emerald-500" : "bg-amber-950/10 text-stone-700 border-amber-900/25"}`;
        span.textContent = `${seen ? "✓ " : ""}${l.label}${l.relicId ? "" : ""}`;
        lmWrap.appendChild(span);
      });

      // 13 City Badges
      document.getElementById("badgeCountLabel").textContent = `${state.clearedNodes.length} / ${NODES.length}`;
      const badgeGrid = document.getElementById("badgeCaseGrid");
      badgeGrid.innerHTML = "";
      NODES.forEach((n) => {
        const has = state.clearedNodes.includes(n.id);
        const cell = document.createElement("button");
        cell.type = "button";
        cell.dataset.action = "warp-zone";
        cell.dataset.zoneId = n.id;
        cell.title = `${n.order}. ${n.name} — ${cityBossStateText(n.id)}（クリックで街へ移動）`;
        cell.className = `rounded-lg p-1 text-center border transition ${has ? "bg-amber-500/25 border-amber-400 text-amber-100" : "bg-stone-900/80 border-stone-700 text-stone-400 hover:border-amber-500/50"}`;
        cell.innerHTML = `<div class="text-xs">${has ? "ボス達成" : "未達成"}</div><div class="text-[8.5px] font-bold truncate">${n.order}. ${n.name}</div>`;
        badgeGrid.appendChild(cell);
      });

      // 8 Relics Mini Grid
      document.getElementById("relicCountText").textContent = `${state.relicsFound.length} / ${RELICS_DB.length}`;
      const rGrid = document.getElementById("relicsMiniGrid");
      rGrid.innerHTML = "";
      RELICS_DB.forEach((r) => {
        const got = state.relicsFound.includes(r.id);
        const div = document.createElement("div");
        div.title = `${r.name}（${r.city}）: ${r.bonus}`;
        div.className = `rounded p-1 text-center text-[10px] border ${got ? "bg-purple-900/50 border-purple-400 text-purple-100 font-bold" : "bg-stone-900/60 border-stone-800 text-stone-600"}`;
        div.textContent = got ? r.name : `未発見（${r.city}）`;
        rGrid.appendChild(div);
      });

      // Party List
      const pList = document.getElementById("fieldPartyList");
      pList.innerHTML = "";
      state.party.forEach((m, idx) => {
        const ratio = Math.max(0, m.hp / m.maxHp);
        const row = document.createElement("button");
        row.type = "button";
        row.dataset.action = "make-lead";
        row.dataset.partyIdx = String(idx);
        row.className = `w-full text-left p-2 rounded-xl border flex items-center gap-2 transition ${idx === 0 ? "bg-amber-100/90 border-amber-700 shadow-sm" : "bg-white/75 hover:bg-white border-amber-900/20"}`;
        row.innerHTML = `
          <img src="${PORTRAITS[m.portrait] || PORTRAITS.adda}" alt="${m.name}" class="w-8 h-8 rounded-lg object-cover border border-stone-400 shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-stone-900 truncate">${idx === 0 ? "★ " : ""}${m.name}</span>
              <span class="text-[10px] font-mono font-bold text-stone-700 shrink-0">Lv.${m.lv}</span>
            </div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="text-[9px] px-1.5 rounded bg-stone-800 text-amber-200">${m.type}</span>
              <div class="flex-1 h-1.5 bg-stone-300 rounded-full overflow-hidden">
                <div class="h-full ${hpBarColor(ratio)}" style="width:${ratio * 100}%"></div>
              </div>
              <span class="text-[9px] font-mono text-stone-700">${m.hp}/${m.maxHp}</span>
            </div>
            <div class="w-full h-1 bg-stone-200 rounded-full overflow-hidden mt-1" title="EXP ${m.exp}/${m.nextExp}">
              <div class="h-full bg-sky-600" style="width:${Math.min(100, Math.round((m.exp / m.nextExp) * 100))}%"></div>
            </div>
          </div>
        `;
        pList.appendChild(row);
      });

      document.getElementById("invPotionCount").textContent = `×${state.items.potion}`;
      document.getElementById("invElixirCount").textContent = `×${state.items.elixir}`;
      document.getElementById("invEpistleCount").textContent = `×${state.items.epistle}`;

      // All 16 Reconstructed Zones Selector
      const warpGrid = document.getElementById("warpButtonsGrid");
      warpGrid.innerHTML = "";
      Object.values(OVERWORLD_ZONES).forEach((z) => {
        const cur = state.zoneId === z.id;
        const visited = state.visitedZones.includes(z.id);
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.action = "warp-zone";
        b.dataset.zoneId = z.id;
        b.setAttribute("aria-current",cur?"page":"false");
        b.className = `px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${cur ? "bg-amber-500 text-stone-950 border-stone-900 font-bold" : visited ? "bg-emerald-900 text-emerald-100 border-emerald-600 hover:bg-emerald-800" : "bg-stone-800 text-amber-100 border-stone-600 hover:bg-stone-700"}`;
        b.textContent = z.title.split("（")[0];
        warpGrid.appendChild(b);
      });
    }

    function selectNode(nodeId, panMap = false) {
      state.selectedNodeId = nodeId;
      sfxSelect();
      renderSelectedNodeDossier();
      renderMapOverlays();
      if (panMap && leafletMap && state.mapMode !== "vector") {
        const n = getNodeById(nodeId);
        leafletMap.panTo([n.lat, n.lng], { animate: true, duration: 0.4 });
      }
      saveState();
    }

    function renderSelectedNodeDossier() {
      const node = getNodeById(state.selectedNodeId);
      const cleared = state.clearedNodes.includes(node.id);
      updateLearningLabels();
      document.getElementById("mapCityPicker").value=node.id;
      document.getElementById("nodeRegionBadge").textContent = node.region;
      document.getElementById("nodeCoordsBadge").textContent = `${node.lat.toFixed(2)}°N, ${node.lng.toFixed(2)}°E`;
      document.getElementById("nodeTitle").textContent = `${node.order}. ${node.name}`;
      document.getElementById("nodeAncientNames").textContent = node.ancientName;
      document.getElementById("nodePortraitImg").src = node.portrait;
      document.getElementById("nodeHistoryDesc").textContent = node.historyDesc;
      document.getElementById("atlasSiteContext").textContent = ATLAS_CITY_CONTEXT[node.id]?.note||"";
      document.getElementById("nodeOpponentName").textContent = node.opponentName+" ｜ "+cityBossStateText(node.id);
      document.getElementById("nodeQuizTopic").textContent = node.quizTopic;
      document.getElementById("nodeQuestionCount").textContent = `${cityBossQuestionCount(node)}問・候補${node.questions.length}`;
      const srcLink = document.getElementById("nodeSourceLink");
      srcLink.href = node.sourceUrl;
      srcLink.textContent = `${node.sourceTitle} ↗`;

      document.getElementById("startNodeBattleBtn").textContent = cleared
        ? "都市ボスと再戦する"
        : "都市ボスに挑む";

      const quickList = document.getElementById("nodeQuickList");
      quickList.innerHTML = "";
      NODES.forEach((n) => {
        const isSel = n.id === state.selectedNodeId;
        const nCleared = state.clearedNodes.includes(n.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.action = "select-node";
        btn.dataset.nodeId = n.id;
        btn.setAttribute("aria-current",isSel?"true":"false");
        btn.className = `px-2 py-1 rounded text-[11px] font-medium border ${isSel ? "bg-amber-400 text-stone-950 font-bold border-white" : nCleared ? "bg-emerald-950 text-emerald-200 border-emerald-600/50" : "bg-stone-900 text-amber-200 border-stone-700"}`;
        btn.textContent = `${n.order}.${n.name.split("（")[0]}${nCleared ? " ✓" : ""}`;
        btn.title=cityBossStateText(n.id)+" — "+n.opponentName;
        btn.setAttribute("aria-label",n.name+"。"+cityBossStateText(n.id));
        quickList.appendChild(btn);
      });
    }

    function renderCodexView(query = "") {
      renderDiscoveryJournal(query);
      const q = query.trim().toLowerCase();

      // Relics Grid
      const relGrid = document.getElementById("codexRelicsGrid");
      relGrid.innerHTML = "";
      RELICS_DB.forEach((r) => {
        if (q && !r.name.toLowerCase().includes(q) && !r.city.toLowerCase().includes(q) && !r.desc.toLowerCase().includes(q)) return;
        const got = state.relicsFound.includes(r.id);
        const div = document.createElement("div");
        div.className = `rounded-xl p-3 border ${got ? "bg-purple-50 border-purple-500" : "bg-stone-200/70 border-stone-300 opacity-80"}`;
        div.innerHTML = `
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-stone-900">${r.name}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded font-bold ${got ? "bg-purple-700 text-white" : "bg-stone-400 text-white"}">${got ? "発見済" : r.city}</span>
          </div>
          ${studyFigureMarkup('relic:'+r.id)}
          <div class="text-[11px] font-bold text-purple-900 mt-1">効果: ${r.bonus}</div>
          <p class="text-[11px] text-stone-700 mt-0.5 leading-snug">${r.desc}</p>${sourceLink(r.sourceKey)}
        `;
        relGrid.appendChild(div);
      });

      // Historica Dex
      const dexGrid = document.getElementById("historicaDexGrid");
      dexGrid.innerHTML = "";
      visibleDexSpecies().forEach((sp) => {
        if (q && !sp.name.toLowerCase().includes(q) && !sp.desc.toLowerCase().includes(q) && !sp.origin.toLowerCase().includes(q)) return;
        const caught = state.dexCaught.includes(sp.id);
        const card = document.createElement("div");
        card.className = `rounded-xl p-3 border flex items-start gap-3 ${caught ? "bg-white/90 border-amber-700/40" : "bg-stone-200/70 border-stone-300 opacity-80"}`;
        card.innerHTML = `
          <button type="button" class="studyDexImage" data-study-dex="${escapeHTML(sp.id)}" aria-label="${escapeHTML(sp.name + 'の図を開く')}"><img loading="lazy" src="${studyImageFor('dex-'+sp.id)}" alt="${escapeHTML(studyRowFor('dex-'+sp.id)?.alt || sp.name)}" width="98" height="76"></button>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-stone-900 truncate">No.${String(sp.dexNo).padStart(2, "0")} ${sp.name}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded ${caught ? "bg-emerald-700 text-white" : "bg-stone-400 text-white"} font-bold shrink-0">${caught ? "収集済" : "未収集"}</span>
            </div>
            <div class="text-[10px] text-amber-900 font-semibold mt-0.5">属性: ${sp.type} ｜ 地域: ${sp.origin}</div>
            <p class="text-[11px] text-stone-700 mt-1 leading-snug">${sp.desc}</p>${sourceLink(sp.sourceKey)}
          </div>
        `;
        dexGrid.appendChild(card);
      });

      // Articles
      const grid = document.getElementById("codexEntriesGrid");
      grid.innerHTML = "";
      CODEX_ARTICLES.filter((a) => !q || a.title.toLowerCase().includes(q) || a.tags.toLowerCase().includes(q) || a.body.toLowerCase().includes(q)).forEach((art) => {
        const card = document.createElement("div");
        card.className = "bg-white/85 border border-amber-900/25 rounded-xl p-4 space-y-1.5 shadow-sm";
        card.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-serif-jp font-bold text-sm text-stone-900">${art.title}</h4>
            <a href="${art.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-[#1d4e89] underline shrink-0 font-semibold">${art.source} ↗</a>
          </div>
          ${studyFigureMarkup('article:'+art.title)}
          <p class="text-xs text-stone-800 leading-relaxed">${art.body}</p>
        `;
        grid.appendChild(card);
      });
    }

    function renderChronicleView() {
      document.getElementById("statClearedNodes").textContent = `${state.clearedNodes.length} / ${NODES.length}`;
      const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
      document.getElementById("statAccuracy").textContent = `${acc}% (${state.totalCorrect}/${state.totalAnswered})`;
      document.getElementById("statTotalLight").textContent = String(state.lightParticles);
      document.getElementById("statMaxStreak").textContent = String(state.maxStreak);

      document.getElementById('questLog').innerHTML='<h3>調査手帳</h3>'+memories.filter(m=>m[0]<=state.clearedNodes.length).map(m=>'<p><strong>'+m[1]+'</strong>　'+m[2]+'</p>').join('');
      updateLearningLabels();
      const container = document.getElementById("chronicleNodeCards");
      container.innerHTML = "";
      NODES.forEach((n) => {
        const cleared = state.clearedNodes.includes(n.id);
        const div = document.createElement("div");
        div.className = "bg-white/80 border border-amber-900/25 rounded-xl p-3 flex items-center justify-between gap-3";
        div.innerHTML = `
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-bold text-stone-900 truncate">${n.order}. ${n.name}</div>
            <div class="text-[11px] text-stone-600 truncate">${cityBossStateText(n.id)} — ${n.opponentName}</div>
          </div>
          <button type="button" data-action="warp-zone" data-zone-id="${n.id}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold shrink-0 ${cleared ? "bg-emerald-700 text-white" : "bg-amber-500 text-stone-950"}">
            ${cleared ? "再訪する" : "この街へ行く"}
          </button>
        `;
        container.appendChild(div);
      });
    }

    // =========================================================================
    // 11. TAB SWITCHING & GLOBAL INPUT LISTENERS
    // =========================================================================
    function switchTab(tab) {
      titlePanelReturn=null;
      if(!["field","battle","map","codex","chronicle"].includes(tab))return;
      closeReader(false);
      haltNavigation();stopCurrentSpeech();
      const campM = document.getElementById('campMenuModal');
      if (campM) campM.classList.add('hidden');
      state.currentTab = tab;
      if(tab!=="battle" && battleAnimFrame){cancelAnimationFrame(battleAnimFrame);battleAnimFrame=null;}
      saveState();
      if (state.bgmEnabled) updateAmbientBgm();
      const views = {
        field: document.getElementById("viewField"),
        battle: document.getElementById("viewBattle"),
        map: document.getElementById("viewMap"),
        codex: document.getElementById("viewCodex"),
        chronicle: document.getElementById("viewChronicle")
      };
      const btns = {
        field: document.getElementById("navFieldBtn"),
        battle: document.getElementById("navBattleBtn"),
        map: document.getElementById("navMapBtn"),
        codex: document.getElementById("navCodexBtn"),
        chronicle: document.getElementById("navChronicleBtn")
      };

      Object.keys(views).forEach((k) => {
        btns[k].setAttribute("aria-current",k===tab?"page":"false");
        if (k === tab) {
          views[k].classList.remove("hidden");
          btns[k].className = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-500 text-stone-950 transition";
        } else {
          views[k].classList.add("hidden");
          btns[k].className = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-stone-800 hover:bg-stone-700 text-amber-100 border border-stone-600 transition";
        }
      });

      if (tab === "field") {
        renderFieldSidebars();
        drawOverworld();
      } else if (tab === "battle") {
        setTimeout(() => initBattleCanvas(), 40);
        renderBattleState();
      } else if (tab === "map") {
        renderSelectedNodeDossier();
        if (leafletMap && state.mapMode !== "vector") setTimeout(() => leafletMap.invalidateSize(), 60);
        else if (state.mapMode === "vector") loadAndRenderD3VectorMap();
      } else if (tab === "codex") {
        renderCodexView(document.getElementById("codexSearchInput").value || "");
      } else if (tab === "chronicle") {
        renderChronicleView();
      }
    }


    const memories=[[0, "資料をひらく", "宣教史に記されたアッダー。その人物を手がかりに、都市の遺構と文書を読み進める。年代の違いを確かめながら、自分の調査手帳を作っていこう。"], [1, "最初の調査印", "ひとつの土地の資料を読んだ。伝承に現れる人物と、現存する建物の年代は、別々に確かめる必要がある。"], [6, "六つの調査印", "都市をつなぐ線は研究上の仮説を含む。地図上で結べることと、歴史上の訪問が確認できることを区別して記録した。"], [13, "調査手帳の完成", "十三地点の問題を解き終えた。写本、銘文、建築遺構。それぞれの年代と出土文脈を確かめることが、この旅で得た成果となった。"]];
    function fieldPaused(){return ['prologueRoot','landmarkGalleryModal','starterChoiceModal','battleDetailModal','readerModal','discoveryModal','conversationModal','prologueModal','campMenuModal','voiceSettingsModal','resetConfirmModal','evidenceModal','importModal','innModal'].some(id=>!document.getElementById(id).classList.contains('hidden'));}
// V9_COMPANION_CHOICE_UI
let starterChoiceDraft=null,starterChoiceRequired=false,starterChoiceReturnCamp=false;
function starterChoiceIsOpen(){const el=document.getElementById('starterChoiceModal');return !!el&&!el.classList.contains('hidden');}
function starterPortraitSource(companion){return (typeof STARTER_CHARACTER_ART!=='undefined'&&STARTER_CHARACTER_ART[companion.id])||PORTRAITS[companion.portrait]||companion.portrait||PORTRAITS.philosopher;}
function renderStarterMenu(){
 const b=document.getElementById('starterMenuButton');if(!b)return;
 const c=getStarterCompanion();b.textContent=c?'旅の友：'+c.label:'マニから旅の友を選ぶ';
 const talk=document.getElementById('starterTalkButton');if(talk){talk.classList.toggle('hidden',!c);talk.textContent=c?c.label+'と話す':'パッポスと話す';}
}
function renderStarterChoice(){
 const selected=getStarterCompanion(),draft=STARTER_COMPANIONS.find(c=>c.id===(selected?.id||starterChoiceDraft));
 const choices=document.getElementById('starterChoiceCards');
 choices.innerHTML=STARTER_COMPANIONS.map((c,i)=>{const checked=c.id===draft?.id;return `<button id="starterCard_${c.id}" type="button" role="radio" aria-checked="${checked}" aria-label="${escapeHTML(c.label+'、'+c.role+'。'+c.trait)}" data-action="starter-select" data-starter-id="${c.id}" class="starterCard starterCard_${c.id}${checked?' selected':''}" ${selected?'disabled':''}><span class="starterCardArt"><img src="${starterPortraitSource(c)}" alt="${escapeHTML(c.label+'のイメージ')}" /></span><span class="starterCardWords"><span class="starterColorTag">${['赤','青','緑'][i]}<span aria-hidden="true">${checked?' ✓':''}</span></span><strong>${escapeHTML(c.label.replace(/^[赤青緑]の/,''))}</strong><span class="starterRole">${escapeHTML(c.role)}</span><small class="starterTrait">${escapeHTML(c.trait)}</small></span></button>`;}).join('');
 const detail=document.getElementById('starterChoiceDetail');detail.textContent=draft?draft.description:'三人のうち、一人を選んでください。';
 const confirm=document.getElementById('starterChoiceConfirm');confirm.disabled=!draft;confirm.textContent=selected?'旅へ戻る':'この仲間と旅立つ';
 const close=document.getElementById('starterChoiceClose');close.classList.toggle('hidden',starterChoiceRequired);close.hidden=starterChoiceRequired;
 document.getElementById('starterChoiceTitle').textContent=selected?'あなたの旅の友':'最初の旅の友を選ぶ';
 document.getElementById('starterManiSpeech').textContent=selected?'この旅で頼るのは、互いの異なる知恵だ。よき道連れとともに歩みなさい。':'アッダーよ、三人とも名はパッポス。それぞれ違う知恵をもつ。この三人から、旅をともにする友を一人選びなさい。';
 renderStarterMenu();
}
function openStarterChoice(required=false){
 haltNavigation();stopCurrentSpeech();
 starterChoiceRequired=!!required&&!getStarterCompanion();starterChoiceDraft=getStarterCompanion()?.id||null;
 starterChoiceReturnCamp=!starterChoiceRequired&&!document.getElementById('campMenuModal').classList.contains('hidden');
 document.getElementById('campMenuModal').classList.add('hidden');document.getElementById('prologueModal').classList.add('hidden');
 const art=document.getElementById('openingManiImage'),background=document.getElementById('starterChoiceBackdrop');if(art?.src)background.src=art.src;
 renderStarterChoice();const modal=document.getElementById('starterChoiceModal');modal.classList.remove('hidden');
 document.getElementById('starterChoiceBody').scrollTop=0;
 const target=getStarterCompanion()?document.getElementById('starterChoiceConfirm'):document.getElementById('starterCard_red');target?.focus({preventScroll:true});
}
function selectStarterCandidate(id){
 if(!starterChoiceIsOpen()||getStarterCompanion()||!STARTER_COMPANIONS.some(c=>c.id===id))return false;
 starterChoiceDraft=id;renderStarterChoice();document.getElementById('starterCard_'+id)?.focus({preventScroll:true});sfxSelect();return true;
}
function closeStarterChoice(){
 if(!starterChoiceIsOpen()||starterChoiceRequired&&!getStarterCompanion())return false;
 const back=starterChoiceReturnCamp;starterChoiceRequired=false;starterChoiceReturnCamp=false;
 document.getElementById('starterChoiceModal').classList.add('hidden');
 if(back){document.getElementById('campMenuModal').classList.remove('hidden');document.getElementById('starterMenuButton')?.focus({preventScroll:true});}
 else document.getElementById('navFieldBtn')?.focus({preventScroll:true});
 return true;
}
function confirmStarterChoice(){
 if(!starterChoiceIsOpen())return false;
 if(getStarterCompanion())return closeStarterChoice();
 if(!starterChoiceDraft||!chooseStarterCompanion(starterChoiceDraft))return false;
 const required=starterChoiceRequired;starterChoiceRequired=false;
 closeStarterChoice();renderHUD();renderFieldSidebars();
 if(required)enterJourneyNow();
 return true;
}
function starterChoiceKey(e){
 if(!starterChoiceIsOpen())return false;
 if(e.key==='Escape'){e.preventDefault();closeStarterChoice();return true;}
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&!getStarterCompanion()){
  e.preventDefault();if(e.repeat)return true;
  const active=document.activeElement?.dataset?.starterId,at=STARTER_COMPANIONS.findIndex(c=>c.id===(active||starterChoiceDraft));
  const step=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1,index=at<0?(step>0?0:2):(at+step+3)%3;
  selectStarterCandidate(STARTER_COMPANIONS[index].id);return true;
 }
 return true;
}

    function enterJourneyNow(){
      mhPersist.title(false);
      if(needsStarterChoice()){openStarterChoice(true);return;}
      document.getElementById('prologueModal').classList.add('hidden');
      if(!state.storyStarted){state.storyStarted=true;
        setFieldDialogue('アレクサンドリアの港','262年ごろ、アッダーはアレクサンドリアの港に着いた。右下の「目的地へ歩く」で、最初の史料を訪ねよう。地面や人物をタップしても歩けます。「案内」では好きな行き先を選べます。得た知識を、街の論戦で確かめよう。','Orus',false);
        saveState();
      }
      if(state.bgmEnabled)updateAmbientBgm();
      updateSimpleFieldAction();
    }
function journeyInProgress() {
 return !!(state.storyStarted || state.stepsTaken || state.totalAnswered || state.clearedNodes.length || getStarterCompanion());
}
const opening = (() => {
 const get = id => document.getElementById(id);
 const visible = () => !get('prologueModal').classList.contains('hidden');
 function soundLabel() {
  const button = get('openingSound');
  button.innerHTML = '<span aria-hidden="true">♫</span> 音楽 ' + (state.bgmEnabled ? 'ON' : 'OFF');
  button.setAttribute('aria-pressed', String(state.bgmEnabled));
  button.setAttribute('aria-label', state.bgmEnabled ? 'ゲームの音楽をオフにする' : 'ゲームの音楽をオンにする');
 }
 function finish() {
  if (!visible()) return;
  if (!journeyInProgress() && !state.prologueSeen) {
   state.prologueSeen = true;
   state.prologuePage = '';
   saveState();
  }
  enterJourneyNow();
  if (starterChoiceIsOpen()) return;
  const target = state.currentTab === 'battle' ? get(state.battle?.finished ? 'battleOutcomeTitle' : 'quizQuestionText') :
   get({field:'navFieldBtn', map:'navMapBtn', codex:'navCodexBtn', chronicle:'navChronicleBtn'}[state.currentTab]);
  if (target) {
   if (state.currentTab === 'battle') target.setAttribute('tabindex', '-1');
   target.focus({preventScroll:true});
  }
 }
 function begin(replay = false) {
  if (!visible()) return;
  if (!replay && (journeyInProgress() || state.prologueSeen)) { finish(); return; }
  if (replay) PROLOGUE.open();
  else PROLOGUE.open({journey:true, onDone:finish});
 }
 function showCover() {
  haltNavigation(); stopCurrentSpeech(); stopAmbientBgm(); closeReader(false); titlePanelReturn = null;
  if (typeof closeConversation === 'function') closeConversation(false);
  for (const id of ['campMenuModal','voiceSettingsModal','resetConfirmModal','discoveryModal','innModal']) get(id).classList.add('hidden');
  get('prologueModal').classList.remove('hidden');
  soundLabel(); renderTitleScreen(); get('startJourneyBtn').focus();
 }
 function action(name) {
  if (!visible()) return;
  if (name === 'intro-skip') finish();
  else if (name === 'intro-replay') begin(true);
  else if (name === 'intro-sound') {
   state.bgmEnabled = !state.bgmEnabled; soundLabel(); renderHUD(); saveState();
   if (state.bgmEnabled) ensureAudio();
  }
 }
 function key(event) {
  if (!visible()) return false;
  if (event.key === 'Escape') { event.preventDefault(); if (!event.repeat) finish(); }
  else if (['Enter',' '].includes(event.key) && !event.target.closest?.('button,a,summary')) {
   event.preventDefault(); if (!event.repeat) begin();
  }
  return true;
 }
 function init() {
  get('openingCoverArt').src = get('openingArt').src;
  if (visible()) showCover();
 }
 return {begin, showCover, finish, action, key, init};
})();
function canTalkBeforeBattle(){const b=state.battle;return !!(b&&!b.finished&&!b.answeredCurrent&&b.currentIndex===0);}
function openJourney(){opening.begin();}

// Title, mission journal and optional conclusion share the existing reading window.
const JOURNEY_CHAPTERS=[{title:'エジプトの年月',range:[1,8],lead:'アレクサンドリアに着き、ナイルを上って南の果てエレファンティネへ。紅海の港にも寄り、八つの調査印を集める。'}, {title:'東へ',range:[9,13],lead:'七年ののち、師の身を案じてエジプトを発つ。ペルシウムからパルミラ、ドゥラ、カルハーを経て、クテシフォンへ。'}];
function journeyStage(){const n=NODES.find(n=>!state.clearedNodes.includes(n.id));return n?JOURNEY_CHAPTERS.find(c=>n.order>=c.range[0]&&n.order<=c.range[1]):null;}
function renderTitleScreen(){
 const resume=journeyInProgress();
 document.getElementById('openingQuickStart').classList.toggle('hidden',resume || state.prologueSeen === true);
 document.getElementById('openingReplay').classList.toggle('hidden',!resume && state.prologueSeen !== true);
 document.getElementById('openingSaveCard').classList.toggle('hidden',!resume);
 document.getElementById('openingNewGame').classList.toggle('hidden',!resume);
 const b=state.battle,interrupted=b&&!b.finished;
 document.getElementById('startJourneyBtn').firstElementChild.textContent=resume?(interrupted?'論戦を再開する':'旅をつづける'):(state.prologueSeen ? '旅の友を選ぶ' : state.prologuePage ? '序章のつづきから' : '序章からはじめる');
 document.getElementById('openingSavePlace').textContent=interrupted?`${getNodeById(b.nodeId||state.selectedNodeId).name} · 第${b.currentIndex+1}問`:(getCurrentZone()?.title||'クテシフォン').replace(/^\d+\.\s*/, '');
 document.getElementById('openingSaveProgress').textContent=`調査印 ${state.clearedNodes.length} / 13　·　${journeyStage()?.title||'旅の結び'}`;
 document.getElementById('openingSaveMarks').innerHTML=NODES.map(n=>`<i class="${state.clearedNodes.includes(n.id)?'complete':''}"></i>`).join('');
 if(storageFutureGuard){
  document.getElementById('openingSaveCard').classList.remove('hidden');document.getElementById('openingNewGame').classList.remove('hidden');
  document.getElementById('startJourneyBtn').firstElementChild.textContent='保存せずに体験する';
  document.getElementById('openingSavePlace').textContent='新しい版のセーブデータを保護中';
  document.getElementById('openingSaveProgress').textContent='この版では読み込めません。元の記録は変更しません。';document.getElementById('openingSaveMarks').innerHTML='';
 }
}
function openTitlePanel(kind){
 if(kind==='help'||kind==='credits'){
  document.getElementById('prologueModal').classList.add('hidden');
  openReader(kind==='help'?'journey-help':'credits');titlePanelReturn=kind;return;
 }
 if(kind==='settings'){
  document.getElementById('prologueModal').classList.add('hidden');haltNavigation();renderFieldSidebars();
  document.getElementById('campMenuModal').classList.remove('hidden');document.getElementById('campCloseBtn').innerHTML='タイトルに戻る <span aria-hidden="true">×</span>';document.getElementById('campSettingsDetails').open=true;
  document.getElementById('campSettingsDetails').scrollIntoView({block:'start'});document.getElementById('campCloseBtn').focus();titlePanelReturn=kind;return;
 }
 if(kind==='new'){
  document.getElementById('prologueModal').classList.add('hidden');document.getElementById('resetConfirmModal').classList.remove('hidden');
  document.querySelector('#resetConfirmModal [data-action="cancel-reset"]').focus();titlePanelReturn='reset';
 }
}
function openJourneyJournal(){
 document.getElementById('campMenuModal').classList.add('hidden');
 const n=NODES.find(n=>!state.clearedNodes.includes(n.id)),zone=getCurrentZone(),out=zone.indoor?OVERWORLD_ZONES[zone.parentCity]:zone;
 const first=OVERWORLD_ZONES.alexandria.landmarks[0],steps=[{label:'史料を調べる',detail:'アレクサンドリアの「ファロス大灯台の史料」を調べる。',done:state.discoveredLandmarks.includes(first.id)}, {label:'最初の都市ボス',detail:'この町の都市ボスと対話し、論戦の4問中3問に正解する。時間制限はありません。',done:state.clearedNodes.includes('alexandria')}, {label:'ナイルへの一歩',detail:'街の出口、または地図から次の土地を訪ねる。',done:state.visitedZones.some(id=>OVERWORLD_ZONES[id]&&id!=='alexandria')}];
 const locationMatch=n&&out?.id===n.id;
 const pendingBattle=state.battle&&!state.battle.finished;
 let task=pendingBattle?'中断した論戦を終える':n?(locationMatch?`${n.name}で史料を調べ、論戦に挑む`:`${n.name}の調査へ`):'十三の調査印を集めた。旅の結びへ。';
 const cta=pendingBattle?'<button data-action="switch-tab" data-tab="battle">論戦を再開する</button>':n?(locationMatch?'<button data-action="journey-guide">周辺案内を開く</button>':`<button data-action="journey-place" data-node="${n.id}">地図で場所を確認</button>`):'<button data-action="journey-epilogue">旅の結びを見る</button>';
 document.getElementById('journeyDocument').innerHTML=`<section class="journeyCurrent"><p class="journeyKicker">現在の目的</p><h3>${escapeHTML(task)}</h3><p>${escapeHTML(journeyStage()?.lead||'未発見の史料や室内を、引き続き自由に探索できます。')}</p>${cta}</section>${state.clearedNodes.length<2?`<section class="journeyFirstSteps"><h3>旅立ちの手引き</h3><ol>${steps.map(t=>`<li class="${t.done?'done':''}"><strong>${t.done?'済　':''}${t.label}</strong><p>${t.detail}</p></li>`).join('')}</ol></section>`:''}<div class="journeyChapterList">${JOURNEY_CHAPTERS.map((c,i)=>{const nodes=NODES.filter(n=>n.order>=c.range[0]&&n.order<=c.range[1]);const done=nodes.filter(n=>state.clearedNodes.includes(n.id)).length;return `<section><header><div><p>${['第1部','第2部','第3部'][i]||''}</p><h3>${c.title}</h3></div><span>${done} / ${nodes.length}</span></header><ul>${nodes.map(x=>{const clear=state.clearedNodes.includes(x.id),seen=state.visitedZones.includes(x.id);const z=OVERWORLD_ZONES[x.id],found=z.landmarks.filter(l=>state.discoveredLandmarks.includes(l.id)).length;return `<li><button data-action="journey-place" data-node="${x.id}"><span class="journeyNodeState ${clear?'complete':''}" aria-hidden="true">${clear?'✓':seen?'◦':'—'}</span><span><strong>${escapeHTML(x.name)}</strong><small>${clear?'都市ボス達成':seen?'都市ボス未達成':'未訪問・都市ボス待機'} · 史料 ${found}/${z.landmarks.length}</small></span><span class="journeyNodeAction">地図</span></button></li>`}).join('')}</ul></section>`}).join('')}</div><p class="journeyFinePrint">章立てと都市の順序はゲーム用の構成です。アッダーの実証された旅程を示すものではありません。</p><p class="journeyFinePrint">アッダーが260年代から270年代までエジプトに長く留まる設定は創作です。宣教史が伝えるのはアッダーらのアレクサンドリア到達までで、その後の消息は分かりません。</p>`;
 openReader('journey');
}
function openJourneyEpilogue(){
 if(state.clearedNodes.length<NODES.length){showToast('十三の調査印を集めると、旅の結びが開きます。');return;}
 document.getElementById('campMenuModal').classList.add('hidden');
 const art=document.getElementById('openingArrivalImage').src;
 document.getElementById('journeyEndingDocument').innerHTML=`<div class="journeyEndArt"><img src="${art}" alt="アレクサンドリアの港を表現したイメージ"><div><p>古代末期エジプト・メソポタミア冒険RPG</p><h3>旅の結び</h3></div></div><section class="journeyEndText"><p class="journeyKicker">十三の調査印</p><h3>言葉は、海を越えて。</h3><p>街の声、神殿の石、書記の残した言葉。あなたの旅の手帳には、異なる時代に生きた人々の痕跡が集まりました。</p><p>宣教史は、アッダーらの活動がアレクサンドリアまで及んだと伝えます。その道のりのすべてが明らかなわけではありません。分かることと、まだ分からないこと。その境目もまた、この旅の大切な記録です。</p><div class="journeyEndTotals"><span><b>${state.discoveredLandmarks.length}</b> 発見した史料</span><span><b>${state.roomFinds.length}</b> 室内の調査</span><span><b>${state.totalCorrect}</b> 正答</span></div><p>アッダーの旅に、最後まで同行してくださり、ありがとうございました。</p><div class="journeyEndActions"><button data-action="reader-close">探索をつづける</button><button data-action="journey-journal">旅の記録を読む</button><button data-action="reader-open" data-reader="credits">クレジット</button></div><p class="journeyFinePrint">この結びの文章はゲームのための創作です。宣教の記録は ${sourceLink('mission')} で確認できます。</p></section>`;
 openReader('journey-ending');
}


// Standard-layout controllers can operate the field, dialogue, menus and quiz choices.
function startController(){
  if(!navigator.getGamepads)return;
  let previous=[],previousDir='',repeatAt=0,lastScreen='';
  const visible=el=>el&&!el.disabled&&el.getClientRects().length>0;
  const tap=(scope,sel)=>{const el=scope.querySelector(sel);if(visible(el))el.click();};
  function moveFocus(root,dir){
    const available=[...root.querySelectorAll('button,a[href],input,select,summary')].filter(visible);
    const active=document.activeElement;
    if(!available.includes(active)){available[0]?.focus();return;}
    const center=el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];};
    const [x,y]=center(active),[dx,dy]={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir];
    const options=available.map(el=>{const [a,b]=center(el),along=(a-x)*dx+(b-y)*dy,across=Math.abs((a-x)*dy-(b-y)*dx);
      return {el,score:along>2?along+across*3:Infinity};}).sort((a,b)=>a.score-b.score);
    if(options[0]?.score<Infinity)options[0].el.focus();
  }
  function tick(time){
    requestAnimationFrame(tick);
    if(document.hidden)return;
    let pad;
    try{pad=Array.from(navigator.getGamepads()).find(p=>p&&p.mapping==='standard');}catch{return;}
    if(!pad){previous=[];previousDir='';return;}
    const pressed=pad.buttons.map(b=>b.pressed),edge=i=>pressed[i]&&!previous[i];
    const horizontal=pad.axes[0]||0,vertical=pad.axes[1]||0;
    const dir=pressed[12]?'up':pressed[13]?'down':pressed[14]?'left':pressed[15]?'right':Math.max(Math.abs(horizontal),Math.abs(vertical))<.5?'':Math.abs(horizontal)>Math.abs(vertical)?(horizontal<0?'left':'right'):(vertical<0?'up':'down');
    const modal=['prologueRoot','landmarkGalleryModal','starterChoiceModal','battleDetailModal','readerModal','discoveryModal','conversationModal','innModal','importModal','evidenceModal','prologueModal','voiceSettingsModal','resetConfirmModal','campMenuModal'].map(id=>document.getElementById(id)).find(visible);
    const screen=modal?.id||state.currentTab,root=modal||document.getElementById({battle:'viewBattle',map:'viewMap',chronicle:'viewChronicle',codex:'viewCodex',field:'viewField'}[state.currentTab]);
    const step=dir&&(dir!==previousDir||time>repeatAt);
    if(screen!==lastScreen&&screen!=='field'&&screen!=='prologueRoot'){const first=screen==='conversationModal'?root.querySelector('#conversationTextButton'):screen==='battle'?root.querySelector('[data-action="answer-choice"]'):root.querySelector('button,summary');if(visible(first))first.focus();}
    if(screen==='starterChoiceModal'){
      if(step)moveFocus(root,dir);
      if(edge(0)&&visible(document.activeElement)&&root.contains(document.activeElement)&&document.activeElement.matches('button'))document.activeElement.click();
      if(edge(1)||edge(9))closeStarterChoice();
    }else if(screen==='prologueModal'){
      if(edge(1)||edge(9))opening.finish();
      else if(edge(0)){if(visible(document.activeElement)&&root.contains(document.activeElement)&&document.activeElement.matches('button'))document.activeElement.click();else opening.begin();}
      if(step)moveFocus(root,dir);
    }else if(screen==='prologueRoot'){
      if(step)moveFocus(root,dir);
      if(edge(1)||edge(9))PROLOGUE.close();
      else if(edge(0)&&visible(document.activeElement)&&root.contains(document.activeElement))document.activeElement.click();
    }
    else if(screen==='field'){
      if(step)movePlayer(diorama.direction(dir));
      if(edge(0))interactInFront();
      if(edge(4))diorama.control('lens-left');
      if(edge(5))diorama.control('lens-right');
      {const rx=pad.axes[2]||0,ry=pad.axes[3]||0;if(Math.abs(rx)>.18||Math.abs(ry)>.18)diorama.orbit(Math.abs(rx)>.18?rx:0,Math.abs(ry)>.18?ry:0);if(pressed[6])diorama.control('lens-zoomout');if(pressed[7])diorama.control('lens-zoomin');}
      if(edge(9))document.getElementById('openCampMenuBtn').click();
    }else{
      if(step)moveFocus(root,dir);
      if(edge(0)){
        if(screen==='battle'&&state.battle?.answeredCurrent&&!state.battle.finished)tap(root,'#nextQuestionBtn');
        else if(visible(document.activeElement)&&root.contains(document.activeElement)&&document.activeElement.matches('button,a,summary'))document.activeElement.click();
        else moveFocus(root,'right');
      }
      if(edge(1)||edge(9)){
        if(screen==='conversationModal'){if(activeConversation?.history)conversationHistoryToggle(false);else closeConversation();}else if(modal)tap(root,'#plSkip,[data-gallery-action="close"],[data-action="conversation-close"],[data-action="battle-close-details"],[data-action="reader-close"],[data-action="discovery-close"],[data-action="inn-close"],[data-extra="cancel-import"],[data-action="close-evidence"],[data-action="close-voice-modal"],[data-action="cancel-reset"],[data-action="close-camp-modal"]');
        else document.getElementById('navFieldBtn').click();
      }
    }
    if(step)repeatAt=time+(dir!==previousDir?245:155);
    previousDir=dir;previous=pressed;lastScreen=screen;
  }
  requestAnimationFrame(tick);
}

function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
// An inspected source is a journal entry, not a fabricated recovered antiquity.
// Room API: openDiscoveryCard({id,title,description,period,evidence,sourceKey,
// sourceUrl,sourceTitle,kind,nextStep,newDiscovery,recorded,place}).
// Discovery rewards belong to the field interaction. The same source earns its reading point here.
let discoveryReturnFocus=null,discoveryCurrent=null,discoveryReturnReader=null;
function discoveryLandmarkData(lm,zone){
 if(lm.districtRecord)return districtSourceCard(lm,zone);
 const source=SOURCES[lm.sourceKey],place=HISTORICAL_PLACES[zone.id];
 const sourcePeriod={adda:'3世紀の宣教を伝える史料',taq:'建設年代に諸説あり',synagogue:'244／245年（改築・装飾の銘文）',church:'3世紀（住居を改造した施設）',tutu:'ローマ期の神殿遺構',kephalaia:'400年ごろの写本',rosetta:'前196年のメンフィス勅令'}[lm.sourceKey];
 let evidence=source?source.kind+'に基づく解説。画面内の配置は探索用の表現です。':'都市の資料と、模型の表現を区別して読みます。';
 if(lm.sourceKey==='mission')evidence='宣教の経路・時期・人物名の同定には複数の復元説があります。';
 if(lm.sourceKey==='adda')evidence='宣教史が伝える人物関係を読む資料です。十三地点をめぐる順序はゲーム用の構成です。';
 if(lm.sourceKey==='taq')evidence='建設年代には諸説があります。現存建築を確実な3世紀の王宮とは扱いません。';
 if(lm.sourceKey==='kellis'||lm.sourceKey==='houses')evidence='4世紀の比較資料です。3世紀の旅と同時代の文書とは区別して読みます。';
 if(lm.sourceKey==='kephalaia')evidence='後代の写本が、初期マニ教の教説と伝承を保存しています。写本の年代と伝承の年代は同じではありません。';
 if(lm.sourceKey==='rosetta')evidence='三文字体系・二言語の碑文。3世紀より古い比較資料として読みます。';
 if(lm.sourceKey==='pharosarch')evidence='現代の発掘調査を参照します。ゲーム内で実際の遺物を発見・採集する場面ではありません。';
 return {id:lm.id,title:lm.label,description:lm.desc,period:sourcePeriod||lm.period||place?.period||'出典の年代を参照',evidence,sourceKey:lm.sourceKey,kind:lm.relicId?'調査記録':'遺跡と史料',place:place?.name||zone.title,cityId:zone.id,diagram:lm.sourceKey==='rosetta'?'rosetta':lm.sourceKey==='coptic'?'coptic':null,nextStep:'周囲を歩き、人物や史跡を調べて旅を続けましょう。',recorded:state.discoveredLandmarks.includes(lm.id)};
}
function pattigSourceCard(){
 const id='conversation-companion:mar_pattig';
 return {
  id,studyId:'dex-mar_pattig',title:'教師パッティーグと西方宣教',
  description:'ソグド語の宣教史断片によれば、マニは『生命の宝』とほかの書物を一行に授けた。十二人の教師の一人パッティーグと司教アッダーは、仲間たちと西へ向かった。パッティーグは一年をローマ領で過ごし、二年目に東へ帰ってマニに会った。断片にはアッダーがマニに送った書簡の一部も残る。',
  period:'3世紀の西方宣教を伝えるソグド語の断片',evidence:'写本断片 So 13941 と So 14285 が書物の授与、派遣、帰還を伝える。クテシフォンでの読み合わせ、台詞、容姿はゲームのための創作。',
  place:'西方宣教',kind:'宣教史・人物',sourceKey:'adda',
  sourceUrl:'https://www.manichaeism.de/wp-content/uploads/2024/10/DB-Antholog.-1-Hist..pdf#page=24',
  sourceTitle:'ソグド語宣教史 So 13941 + So 14285（原文・英訳、20頁）',
  sources:[{url:SOURCES.adda.url,title:SOURCES.adda.label}],
  recorded:state.readingHistory.includes('discovery:'+id)||state.dialogueChoices.some(c=>c.person==='companion:mar_pattig'||c.person==='camp:mar_pattig'),
  nextStep:'原文と英訳を開くと、教師と司教の名が記された箇所を読めます。'
 };
}
function discoveryCatalogue(){
 const out=[pattigSourceCard()];
 if (typeof LIGHT_MEAL !== 'undefined' && (state.mealNoteSeen || state.readingHistory.includes('discovery:'+LIGHT_MEAL.NOTE.id))) {
  out.push({...LIGHT_MEAL.NOTE, recorded:true});
 }
 for(const zone of Object.values(OVERWORLD_ZONES))for(const lm of zone.landmarks||[])out.push(discoveryLandmarkData(lm,zone));
 for(const zone of Object.values(INTERIOR_ZONES))for(const f of zone.furniture||[])if(f.lore)out.push({...f.lore,id:f.id,cityId:zone.parentCity,place:HISTORICAL_PLACES[zone.parentCity]?.name||zone.title,recorded:state.roomFinds.includes(f.id)});
 return out;
}
function discoverySafeSource(data){
 const source=SOURCES[data.sourceKey],first=Array.isArray(data.sources)?data.sources[0]:null,url=data.sourceUrl||source?.url||first?.url||'';
 return {url:/^https?:\/\//i.test(url)?url:'',title:data.sourceTitle||source?.label||first?.title||'学術資料を開く',kind:source?.kind||'出典'};
}
function discoveryDiagramMarkup(kind){
 if(kind==='rosetta')return '<div class="writingDiagram" aria-label="ロゼッタ碑文は三文字体系、二言語。ヒエログリフとデモティックがエジプト語、ギリシア文字がギリシア語を記す。"><p>三つの文字体系、二つの言語</p><div><span>ヒエログリフ</span><b>エジプト語</b><span>デモティック</span><b>エジプト語</b><span>ギリシア文字</span><b>ギリシア語</b></div><small>文字体系と言語の対応を示す模式図</small></div>';
 if(kind==='coptic')return '<div class="writingDiagram" aria-label="コプト文字はギリシア文字とデモティック由来の文字を用いてエジプト語を表す。"><p>エジプト語を表す文字</p><div class="copticDiagram"><span>ギリシア文字</span><strong>＋</strong><span>デモティック由来の文字</span><p>コプト文字による<br>エジプト語の表記</p></div><small>文字体系の関係を示す模式図</small></div>';
 return '';
}
function openDiscoveryCard(data){
 if(!data||typeof data.title!=='string')return;
 haltNavigation();stopCurrentSpeech();
 const modal=document.getElementById('discoveryModal');
 if(modal.classList.contains('hidden')){
  discoveryReturnFocus=document.activeElement;discoveryReturnReader=null;
  if(typeof closeReader==='function'&&!document.getElementById('readerModal').classList.contains('hidden')){discoveryReturnReader='codex-discoveries';closeReader(false);}
 }
 discoveryCurrent={...data};
 document.getElementById('fieldDialogueBoxWrap').classList.add('hidden');
 const camera=document.getElementById('fieldCameraTools');if(camera)camera.open=false;
 const set=(id,value)=>document.getElementById(id).textContent=value||'';
 const source=discoverySafeSource(data);
 set('discoveryEyebrow',data.newDiscovery?'新しい発見':'史料を読む');
 set('discoveryPlace',data.place||HISTORICAL_PLACES[getCurrentZone().parentCity||state.zoneId]?.name||getCurrentZone().title);
 set('discoveryKind',data.kind||'史料の記録');set('discoveryTitle',data.title);
 set('discoveryDescription',data.description||data.desc||'');
 set('discoveryPeriod',data.period||'出典の年代を参照');
 set('discoveryEvidence',data.evidence||'この史料の内容と、探索用に再構成した部屋・配置を区別して読みます。');
 set('discoveryStatus',data.recorded===false?'史料の解説':data.newDiscovery?'旅の手帳に記録しました':'旅の手帳に記録済み');
 set('discoverySourceKind',source.kind);
 const link=document.getElementById('discoverySourceLink');link.href=source.url||'#';link.textContent=source.title;link.classList.toggle('hidden',!source.url);
 document.getElementById('discoverySourceMissing').classList.toggle('hidden',!!source.url);
 const otherSources=Array.isArray(data.sources)?data.sources.filter(x=>x&&/^https?:\/\//i.test(x.url||'')&&x.url!==source.url).slice(0,6):[];
 document.getElementById('discoveryOtherSources').innerHTML=otherSources.map(x=>`<a href="${escapeHTML(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(x.title||'出典を開く')}</a>`).join('');
 const diagram=document.getElementById('discoveryDiagram');diagram.innerHTML=discoveryDiagramMarkup(data.diagram);diagram.classList.toggle('hidden',!diagram.innerHTML);
 set('discoveryNextStep',data.nextStep||'ほかの史料や室内の道具も調べてみましょう。');
 document.getElementById('discoveryOnward')?.remove();
 const onward = {
  w_hermopolis_tuna: ['w_hermopolis', 'w_tuna_el_gebel', '西口からトゥナの墓地へ向かう'],
  w_tuna_el_gebel_sanctuary: ['w_tuna_el_gebel', 'w_tuna_galleries', '石段を下りてトキのミイラを見に行く']
 }[data.id];
 if (onward && state.currentTab === 'field' && !discoveryReturnReader && getCurrentZone().id === onward[0]) {
  const zone = getCurrentZone();
  const point = fieldGuidePoints(zone).find(p => p.id === 'district:' + onward[1] ||
   (p.kind === 'exit' && gateDestination(zone,p.x,p.y)?.target === onward[1]));
  if (point) {
   const button = document.createElement('button');
   button.type = 'button';
   button.id = 'discoveryOnward';
   button.textContent = onward[2];
   button.style.cssText = 'grid-column:1/-1;min-height:44px;padding:8px 12px;cursor:pointer';
   button.addEventListener('click', () => {
    closeDiscoveryCard(false);
    const gate = gateDestination(zone,point.x,point.y);
    if (gate?.target === onward[1]) travelThroughExit(gate.direction, zone.id);
    else {
     document.getElementById('fieldInvestigateBtn')?.focus({preventScroll:true});
     walkTowardTile(point.x, point.y, point.id);
    }
   });
   document.getElementById('discoveryJournalBtn').before(button);
  }
 }
 set('discoveryContinueBtn',state.currentTab==='field'?'探索に戻る':'手帳に戻る');
 document.getElementById('discoveryJournalBtn').classList.toggle('hidden',state.currentTab==='codex'||data.recorded===false);
 if(typeof renderDiscoveryReconstruction==='function')renderDiscoveryReconstruction(data);
 modal.classList.remove('hidden');document.getElementById('discoveryTitle').focus();
 document.getElementById('discoveryBody').scrollTop=0;
 const readingId=data.readingId||data.id;
 const earned=readingId&&FIELD_RULES.rewardReading('discovery:'+readingId, false);
 const reward=document.getElementById('discoveryReward');
 reward.textContent=[data.reward,earned?'初読　知識ポイント +1':''].filter(Boolean).join(' ／ ');
 reward.classList.toggle('hidden',!reward.textContent);
}
function closeDiscoveryCard(restoreFocus=true){
 const modal=document.getElementById('discoveryModal');if(!modal||modal.classList.contains('hidden'))return;
 modal.classList.add('hidden');discoveryCurrent=null;haltNavigation();
 if(restoreFocus){
  if(discoveryReturnReader&&typeof openReader==='function')openReader(discoveryReturnReader);
  const fallback=state.currentTab==='field'?document.getElementById('fieldInvestigateBtn'):document.getElementById('navCodexBtn');
  const target=discoveryReturnFocus&&discoveryReturnFocus!==document.body&&discoveryReturnFocus.getClientRects().length?discoveryReturnFocus:fallback;target?.focus?.();
 }
 discoveryReturnFocus=null;discoveryReturnReader=null;
}
function discoveryKey(e){
 const modal=document.getElementById('discoveryModal');if(!modal||modal.classList.contains('hidden'))return false;
 if(e.key==='Escape'){e.preventDefault();if(!e.repeat)closeDiscoveryCard();return true;}
 if(e.key==='Tab'){
  const buttons=[...modal.querySelectorAll('button,a[href]')].filter(el=>!el.disabled&&!el.classList.contains('hidden')&&el.getClientRects().length);
  const i=buttons.indexOf(document.activeElement);
  if(i<0||(e.shiftKey&&i===0)||(!e.shiftKey&&i===buttons.length-1)){e.preventDefault();buttons[e.shiftKey?buttons.length-1:0]?.focus();}
 }
 return true;
}
function renderDiscoveryJournal(query=''){
 const wrap=document.getElementById('discoveryJournalList');if(!wrap)return;
 const all=discoveryCatalogue().filter(x=>x.recorded),q=query.trim().toLowerCase();
 const shown=all.filter(x=>!q||[x.title,x.place,x.description].some(t=>String(t||'').toLowerCase().includes(q)));
 document.getElementById('discoveryJournalCount').textContent=all.length+'件';
 document.getElementById('discoveryJournalEmpty').textContent=all.length?'手帳の項目を選ぶと、解説と出典を読み返せます。':'街の史跡や建物の中で史料を調べると、ここに記録が残ります。';
 wrap.innerHTML=shown.map(x=>`<button type="button" data-action="discovery-open" data-discovery-id="${escapeHTML(x.id)}"><span>${escapeHTML(x.place||x.kind||'調査記録')}</span><strong>${escapeHTML(x.title)}</strong><small>${escapeHTML(x.period||'出典の年代を参照')}</small></button>`).join('');
}

function sourceLink(key){const s=SOURCES[key];return s?`<a class="sourceLink" href="${s.url}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)} ↗</a>`:'';}
let evidenceReturnFocus=null;
const CITY_EVIDENCE={"ctesiphon":{"label":"クテシフォン","period":"サーサーン朝初期・3世紀","confidence":"中：都市複合体と一部の遺構。3世紀の全体平面・河道には不確実性。","visualFeatures":[{"description":"ティグリス川の両岸に広がる複数都市からなる景観。","evidence":"attested","source":0},{"description":"約230年に創建されたヴェー・アルダシールの城壁都市を参照。","evidence":"attested","source":0},{"description":"発掘された居住区と職人区を意識した低層の街区。","evidence":"attested","source":0},{"description":"日干し煉瓦・煉瓦と土色の壁面で描く低層住宅。","evidence":"comparative","source":0}],"avoidedFeatures":["現存ターク・イ・キスラーの巨大イーワーンを確実な3世紀宮殿として再現しない。一般にはホスロー1世期との関係が論じられる。","6世紀に属する可能性の高い豪華な化粧漆喰住宅を3世紀の標準としない。","5世紀に河道が変化したため、現代の川岸を3世紀の測量図と扱わない。"],"modelNote":"河岸と城壁・低層街区を模式化。宮殿の大アーチを都市の象徴として断定的に置かない。","sources":[{"title":"Jens Kröger, Ctesiphon, Encyclopaedia Iranica","url":"https://www.iranicaonline.org/articles/ctesiphon/"}]},"kirkuk":{"label":"カルハー／キルクーク","period":"3世紀の地域都市を示す模式景観","confidence":"低：テルと河川地形は参照可能だが、3世紀の街区・建物平面の直接資料が乏しい。","visualFeatures":[{"description":"ハーサ川に接する大きなテルを中心とした高低差。","evidence":"attested","source":0},{"description":"近代の市街に覆われた重層的な集落という地形的特徴。","evidence":"attested","source":0},{"description":"煉瓦・土壁の低層家屋と小さな中庭を一般的な地域建築として配置。","evidence":"comparative","source":0}],"avoidedFeatures":["現存・近代写真のオスマン期の家屋、モスク、廟、ミナレットを3世紀へ移さない。","後世の城塞の精密な街路や輪郭を3世紀の発掘復元図と呼ばない。"],"modelNote":"丘状の町と河川を主な識別要素にし、建物の配置は推定と明記する。","sources":[{"title":"Narmeen A. Muhammadameen, The Citadel of Kirkuk: Reconnaissance and Assessment of Its Archaeological Heritage (Arabic), University of Oxford Podcasts","url":"https://podcasts.ox.ac.uk/citadel-kirkuk-reconnaissance-and-assessment-its-archaeological-heritage-arabic"}]},"dura":{"label":"ドゥラ・エウロポス","period":"3世紀中葉・256年の包囲以前を参照","confidence":"高：街路・城壁・住宅・宗教建築の発掘資料。ただしゲーム配置は模式化。","visualFeatures":[{"description":"整然とした矩形街区と交差する街路。","evidence":"attested","source":0},{"description":"石材と日干し煉瓦を組み合わせた城壁。","evidence":"attested","source":0},{"description":"中央中庭を囲む住宅群と、北側のローマ軍関連施設。","evidence":"attested","source":0},{"description":"約240年に改修されたキリスト教集会所は住宅と同様の外観。","evidence":"attested","source":1},{"description":"中庭に面する集会室と小さな洗礼室。","evidence":"attested","source":1}],"avoidedFeatures":["大聖堂型の教会、ドーム、十字架の高塔を置かない。","256年以後も無傷で繁栄を続けた都市として断定しない。","隊商都市という古い一般化を確定的な都市機能としない。"],"modelNote":"格子状街路と住宅中庭が主役。防壁の門は必ず通行可能に保つ。","sources":[{"title":"Pierre Leriche, Dura Europos i. Archaeology and History, Encyclopaedia Iranica","url":"https://www.iranicaonline.org/articles/dura-europos/dura-europos-i-archaeology-and-history/"},{"title":"Yale University Art Gallery, Christian Building","url":"https://duraeuropos.artgallery.yale.edu/christian-building"}]},"palmyra":{"label":"タドモル／パルミラ","period":"3世紀前半〜中葉を参照","confidence":"高：列柱道路・神殿・アゴラ・劇場。ただし細部の復元高さは模式。","visualFeatures":[{"description":"柱から突出する像台をもつ列柱道路。","evidence":"attested","source":0},{"description":"四辺を屋根付き柱廊が囲む矩形アゴラ。","evidence":"attested","source":0},{"description":"アゴラの近くに位置する3世紀前半の劇場。","evidence":"attested","source":0},{"description":"東のオアシス端に立つベル神殿と大きな柱廊中庭。","evidence":"attested","source":1},{"description":"ベル神殿は矩形神殿の周囲を列柱が囲み、長辺西側に入口を置く。","evidence":"attested","source":1}],"avoidedFeatures":["中世の山城をローマ期の城塞として置かない。","ディオクレティアヌス期の改修を3世紀中葉の確定した姿として扱わない。","全ての通りを完全な直線格子に統一しない。"],"modelNote":"明るい石灰岩色、柱廊の陰影、砂漠とオアシスの対比。アーチ・劇場・広場を小さく模式化する。","sources":[{"title":"Aarhus University, Palmyrene Civic Culture","url":"https://projects.au.dk/archivearcheology/cultural-heritage-resources/virtual-exhibition-excavating-archives-narratives-from-20th-century-palmyra/excavating-archives-narratives-from-20th-century-palmyra/12"},{"title":"French Ministry of Culture / archaeological project, The Temple of Bel","url":"https://archeologie.culture.gouv.fr/palmyre/en/temple-bel"}]},"myoshormos":{"label":"ミュオス・ホルモス","period":"衰退期の3世紀前半。遅くとも3世紀中葉の放棄を考慮","confidence":"高：潟湖の港と終末年代。建物の立体形・稼働状態は慎重に模式化。","visualFeatures":[{"description":"紅海沿岸の潟湖を利用した港。現在の埋没した潟湖を古代に復して表現。","evidence":"attested","source":0},{"description":"砂州・浅い湾・乾燥した内陸への道をもつ海岸地形。","evidence":"attested","source":0},{"description":"港の繁栄が衰え、低層建物がまばらで一部は空家となった景観。","evidence":"attested","source":1},{"description":"小規模な船着場と倉庫状建物は精密復元ではなく港湾機能の模式表現。","evidence":"comparative","source":0}],"avoidedFeatures":["3世紀を通じて大艦隊や密集街区で繁栄した大港として描かない。","12世紀以後のイスラーム期建築や近代のクサイル城を置かない。","現代の深いマリーナやコンクリート護岸にしない。"],"modelNote":"低い岸辺・穏やかな浅水・風化した少数の建物で、衰退する港を示す。","sources":[{"title":"Lucy Blue (2007), Locating the Harbour: Myos Hormos/Quseir al-Qadim: a Roman and Islamic Port on the Red Sea Coast of Egypt, International Journal of Nautical Archaeology","url":"https://onlinelibrary.wiley.com/doi/10.1111/j.1095-9270.2007.00151.x"},{"title":"Brandon McDonald (2024), The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, The Journal of Egyptian Archaeology 110 (1–2)","url":"https://doi.org/10.1177/03075133241273454"}]},"elephantine":{"label":"エレファンティネ","period":"ローマ期・3世紀を参照","confidence":"高：島・神殿・河岸施設と居住遺構。街区の高さ・屋根は模式化。","visualFeatures":[{"description":"第1急湍の北端、シュエネーに向き合うナイルの島。","evidence":"attested","source":0},{"description":"クヌム神殿とサテト神殿を核とする神域。","evidence":"attested","source":0},{"description":"ナイルの水位を測る河岸のナイロメーターと階段。","evidence":"attested","source":0},{"description":"アウグストゥス期に完成した河岸テラスと、ローマ期の港への階段。","evidence":"attested","source":0},{"description":"神域北方に確認されたプトレマイオス・ローマ期の二階建て住宅群。","evidence":"attested","source":0}],"avoidedFeatures":["6世紀の教会・神殿転用聖堂を3世紀に配置しない。","近代のアスワン施設やイスラーム期のモスクを混ぜない。","所在地不明の復元神殿を確定位置に置かない。"],"modelNote":"水に囲まれた起伏、石の神域、土色の住宅、河岸階段で描き分ける。","sources":[{"title":"Valeria Parisi, Elephantine, PAThs ERC / Sacri Lapides Aegypti","url":"https://paths-erc.eu/sacri-lapides-aegypti/elephantine/"},{"title":"Swiss Institute Cairo, Elephantine excavations","url":"https://www.swissinst.ch/html/elephantine.html"}]},"panopolis":{"label":"パノポリス","period":"ローマ期のアクミーム／パノポリス","confidence":"低〜中：ミン神殿と参道の一部。3世紀市街全体は不明。","visualFeatures":[{"description":"ミンの大きな神域が都市の重要な核となる。","evidence":"attested","source":0},{"description":"残存するプトレマイオス・ローマ期の神殿アプローチを参照する。","evidence":"attested","source":0},{"description":"石造神域と土壁住宅の素材差を用いるが、住宅形態は地域比較。","evidence":"comparative","source":0}],"avoidedFeatures":["現代市街下の未確認の街路を精密な発掘平面として示さない。","錬金術師専用の巨大研究塔やゾシモスの特定研究所を史実として置かない。","後世の大修道院や教会群を3世紀へ移さない。"],"modelNote":"神殿参道を識別要素とし、周辺住宅の配置は推定と表示する。","sources":[{"title":"UCL Digital Egypt, Upper Egyptian nome 9: Akhmim/Panopolis","url":"https://www.ucl.ac.uk/museums-static/digitalegypt/geo/nomeu9.html"}]},"lycopolis":{"label":"リュコポリス","period":"ローマ期のアシュート","confidence":"低〜中：地形と西方墓域。古代市街の建築配置は未確認。","visualFeatures":[{"description":"ナイルの氾濫原の都市と、西側の石灰岩の山地の対比。","evidence":"attested","source":0},{"description":"ゲベル・アシュート・アル＝ガルビーの墓域。","evidence":"attested","source":0},{"description":"西方オアシスへ向かう隊商路とナイル水運が交わる地勢。","evidence":"attested","source":0},{"description":"低層の土壁家屋は地域比較に基づく仮の配置。","evidence":"comparative","source":0}],"avoidedFeatures":["現在の市街下に埋没した神殿・道路を実測済みの平面として再現しない。","後代の修道院・聖人巡礼施設を無条件で3世紀に置かない。"],"modelNote":"背後の岩山と農耕地・河岸で都市の個性を出し、街区は模式図と明示する。","sources":[{"title":"Freie Universität Berlin / The Asyut Project, Ancient City","url":"https://www.geschkult.fu-berlin.de/en/e/theasyutproject/Ancient-City/index.html"}]},"kellis":{"label":"ケリス","period":"ローマ期、特に3世紀の建築相を参照","confidence":"高：住宅とトトゥ神殿。住宅出土文書の多くは3世紀末〜4世紀で、時期差に注意。","visualFeatures":[{"description":"日干し煉瓦の中庭住宅。","evidence":"attested","source":0},{"description":"小部屋の樽形ヴォールトと、大部屋の木・ヤシ材・泥漆喰の平屋根。","evidence":"attested","source":0},{"description":"屋根へ登る階段、壁のニッチ、調理用の炉。","evidence":"attested","source":0},{"description":"トトゥ神殿の石造聖所・柱廊・前庭と日干し煉瓦の周壁。","evidence":"attested","source":1},{"description":"神域西側の井戸と貯蔵施設。","evidence":"attested","source":1}],"avoidedFeatures":["4世紀のマニ教書簡・写本を全て3世紀の同時代文書としない。","後期の教会や聖堂を3世紀の確定建築として置かない。","失われた神殿の上部構造や彩色を断定しない。"],"modelNote":"オアシスの土壁住宅・白い漆喰の部分・小さなヴォールトが特徴。","sources":[{"title":"Monash University, Ancient Kellis: Houses 1, 2 and 3","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-a/houses-1-2-and-3"},{"title":"Monash University, Ancient Kellis: Main Temple","url":"https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple"}]},"narmouthis":{"label":"ナルムティス","period":"ローマ期のメディネト・マーディ","confidence":"高：神殿・ドロモス・ローマ期柱廊。市街の個々の建築年代は区別する。","visualFeatures":[{"description":"レネヌテトとソベクの古い神殿にプトレマイオス・ローマ期の施設が加わる。","evidence":"attested","source":0},{"description":"スフィンクス・獅子像を伴う南北のドロモス。","evidence":"attested","source":0},{"description":"日干し煉瓦の厚い周壁と南北の入口。","evidence":"attested","source":0},{"description":"北側のローマ期の柱廊中庭。","evidence":"attested","source":0},{"description":"参道と交差する街路で区切られた街区。","evidence":"attested","source":0}],"avoidedFeatures":["4〜6世紀の教会群を3世紀の景観として配置しない。","3世紀末の軍事施設を3世紀中葉の確実な建築として混ぜない。","メディネト・マーディ出土の4世紀写本を3世紀の出土状況として語らない。"],"modelNote":"参道・獅子像・厚い土壁・北側柱廊の軸線で識別する。通行路はゲーム用に縮約。","sources":[{"title":"University of Pisa, Medinet Madi excavation project","url":"https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/"}]},"memphis":{"label":"メンフィス／サッカラ","period":"ローマ期の都市と、すでに古いサッカラ墓域","confidence":"中：都市・墓域の地理的区分と遺構。中心神殿の精密な姿は不確実。","visualFeatures":[{"description":"ナイル流路の変遷と結びついた平地の都市。","evidence":"attested","source":0},{"description":"プタハ神の祭祀と工芸活動を都市の主要要素とする。","evidence":"attested","source":0},{"description":"市街から西方へ離れた砂漠台地のサッカラ墓域。","evidence":"attested","source":0},{"description":"既存の古い石造記念物と居住・作業空間を分けて示す。","evidence":"comparative","source":0}],"avoidedFeatures":["ピラミッドを市街中央に置かない。","新王国・末期王朝の宮殿を3世紀の新設建築としない。","プタハ神殿の位置・全体構造を完全に確定した平面として示さない。"],"modelNote":"河谷の町と西の砂漠墓域を背景と前景で分離。段状ピラミッドを置く場合は遠景の古い記念物。","sources":[{"title":"UCL Digital Egypt, Memphis: background information","url":"https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html"}]},"pelusium":{"label":"ペルシウム","period":"劇場を2〜3世紀とする推定年代と、古代デルタの地勢を参照","confidence":"中：劇場の年代は建築比較に基づく推定。都市の多くは後期ローマ・ビザンツ期で、年代を選別して用いる。","visualFeatures":[{"description":"ナイルのペルシオン支流の河口に位置したデルタの港町。","evidence":"attested","source":0},{"description":"建築比較から2〜3世紀と推定される劇場。巨大な円形闘技場とはしない。","evidence":"attested","source":0},{"description":"おそらく3世紀の小浴場。","evidence":"attested","source":0},{"description":"湿地状の基盤に対応する劇場の煉瓦造下部構造。","evidence":"attested","source":1}],"avoidedFeatures":["目立つ赤煉瓦の要塞は6世紀なので3世紀の城壁として複製しない。","5世紀末以後の円堂教会・巡礼施設を置かない。","地球物理調査で提案された街区を、3世紀の確定平面と断定しない。"],"modelNote":"湿ったデルタの低地・煉瓦の小劇場・控えめな港湾要素で描き分ける。","sources":[{"title":"4CARE research project, Pelusium site record","url":"https://4care-skos.mf.no/4care-sites/46/"},{"title":"Polish archaeological mission, Tell Farama (Pelusium): Preliminary Report","url":"https://repozytorium.lectorium.edu.pl/bitstream/handle/item/1112/Tell_farama_Pelusium_Preliminary_report%281%29.pdf?isAllowed=y&sequence=1"}]},"alexandria":{"label":"アレクサンドリア","period":"ローマ期・3世紀の海港都市","confidence":"高：港・道路の基本構造と住宅。海岸線や灯台上部は復元上の不確実性。","visualFeatures":[{"description":"ファロス島と本土を結ぶヘプタスタディオンによって分かれる二つの海港。","evidence":"attested","source":0},{"description":"大通りと交差街路からなる都市の骨格。","evidence":"attested","source":0},{"description":"海港に加え、南側にはマレオティス湖の港。","evidence":"attested","source":0},{"description":"ファロスの灯台を象徴として扱うが、高さ・上部形状は模式。","evidence":"attested","source":0},{"description":"コム・エル＝ディッカの2〜3世紀の住宅区を参照する。","evidence":"attested","source":1}],"avoidedFeatures":["コム・エル＝ディッカの4世紀以後の大浴場・劇場・講義室群を3世紀へ移さない。","現代の海岸線を古代の正確な海岸線として使わない。","カイトベイ要塞・後代のモスクや教会を混ぜない。"],"modelNote":"都市の規模は縮約し、明るい石造柱廊・海面・港の灯台で都市性を表現する。","sources":[{"title":"Centre d’Études Alexandrines, The Harbours of Alexandria in Antiquity","url":"https://www.cealex.org/promotion-and-dissemination/exhibitions/the-harbours-of-alexandria/harbours-antiquity/"},{"title":"Adam Łukaszewicz, Lecture Halls at Kom el-Dikka in Alexandria","url":"https://www.cambridge.org/core/books/abs/divine-men-and-women-in-the-history-and-society-of-late-hellenism/lecture-halls-at-kom-eldikka-in-alexandria/DF4BF1FB9B79298B33B9DC9ABBE44F0E"}]}};
function cityLandscapeMarkup(cityId) {
  const key = CITY_LANDSCAPE[cityId];
  const src = regionalImageSource(key), description = LANDSCAPE_CAPTIONS[key];
  if (!src || !description) return '';
  const [caption, alt] = description;
  return `<figure class="cityLandscape"><img src="${src}" width="1400" height="667" decoding="async" alt="${escapeHTML(alt)}"><figcaption>${escapeHTML(caption)}（想像図）</figcaption></figure>`;
}
function cityEvidenceMarkup(zoneId){
  const city=CITY_EVIDENCE[zoneId];
  if(!city)return '';
  const local=OVERWORLD_ZONES[zoneId]?.localMap;
  const cite=(i)=>{
    const source=city.sources[i];
    return source?` <a class="cityCitation" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer" aria-label="出典：${escapeHTML(source.title)}">［${i+1}］</a>`:'';
  };
  const features=(kind)=>city.visualFeatures.filter(f=>f.evidence===kind).map(f=>`<li>${escapeHTML(f.description)}${cite(f.source)}</li>`).join('');
  const comparative=features('comparative');
  return `<section class="cityEvidence" aria-labelledby="cityEvidenceTitle"><h3 id="cityEvidenceTitle">この街の景観と考古資料</h3>
    <p class="cityEvidencePeriod">参照する時期：${escapeHTML(city.period)}</p>
    ${cityLandscapeMarkup(zoneId)}
    ${archaeologyEntry(zoneId)}
    <p class="cityEvidenceConfidence">復元の確実性　${escapeHTML(city.confidence)}</p>
    ${local?`<p class="cityModelScope"><strong>このマップに反映した地理</strong><br>${escapeHTML(local.note)}<br>${escapeHTML(local.limit)}</p>`:''}
    <h4>資料で確認できる特徴</h4><ul>${features('attested')}</ul>
    ${comparative?`<h4>地域の比較資料による推定</h4><ul>${comparative}</ul>`:''}
    <p class="cityModelScope"><strong>景観づくりの方針</strong><br>${escapeHTML(city.modelNote)}<br>建物の種類・素材・地形を参照した模型です。街路の配置、縮尺、高さ、色はゲーム用の模式表現で、発掘平面の精密な復元ではありません。</p>
    <details class="cityEvidenceDetails" data-reading-key="city-limits:${escapeHTML(zoneId)}"><summary>描写の限界と後代の建築</summary><ul>${city.avoidedFeatures.map(f=>`<li>${escapeHTML(f)}</li>`).join('')}</ul><p>ここで「確認できる」とする特徴も、3世紀のすべての細部が判明していることを意味しません。</p></details>
    <details class="cityEvidenceDetails" data-reading-key="city-sources:${escapeHTML(zoneId)}"><summary>この街の景観に用いた資料（${city.sources.length}件）</summary><ol>${city.sources.map(s=>`<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)}</a></li>`).join('')}</ol></details>
  </section>`;
}

const MISSION_OPENING_EVIDENCE={"sources":[{"title":"Werner Sundermann (2009), Manicheism V. Missionary Activity and Technique, Encyclopaedia Iranica","url":"https://www.iranicaonline.org/articles/manicheism-parent/manicheism-iv-missionary-activity-and-technique/","section":"Missionary Journeys of Mani’s Disciples — Missions to Syria / Missions to Egypt"},{"title":"Werner Sundermann (1983), Addā, Encyclopaedia Iranica I/5, 451–452","url":"https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/"},{"title":"Werner Sundermann (1981), Mitteliranische manichäische Texte kirchengeschichtlichen Inhalts, Berliner Turfantexte XI, text2.5, pp25–26","url":"https://api.pageplace.de/preview/DT0400.9783112729618_A49267688/preview-9783112729618_A49267688.pdf","note":"出版社プレビューのPDF24〜25ページ（冊子25〜26ページ）に本文・ドイツ語訳・補訂と注記。"},{"title":"F.C. Andreas and W.B. Henning (1933), Mitteliranische Manichaica aus Chinesisch-Turkestan II, pp301–302; M2, TITUS digital transliteration","url":"https://titus.uni-frankfurt.de/texte/etcs/iran/miran/manich/mirmankb/mirma003.htm","note":"TITUS University of Frankfurt校訂本文。M2 recto i2–33。"}],"scope":"マニ教宣教史の諸断片は、ヴェー・アルダシールから教師パッティーグ・司教アッダーらをローマ領へ派遣したこと、エジプトまで教えを伝える使命、アレクサンドリアへの到達を伝えます。","limits":"正確な派遣年、逐語的な台詞、会見の姿や場所の細部、13都市の巡回順序は確定していません。アッダー単独をエジプト専任の司教に叙任した場面としては描いていません。","tradition":"根拠は後代に写された教団内の宣教史・聖人伝の断片です。同時代の任命状や会話記録が現存するという意味ではありません。"};
function openingIllustrationEvidence(){
 return `<details class="methodNote" data-reading-key="opening-art-sources"><summary>序章の挿絵に用いた資料</summary>
 <p>ティグリス河畔の遠景には、ヴェー・アルダシールで発掘された日干し煉瓦の市壁と、壁面から半円形に張り出す塔を描きました。朝の光、家々の高さ、河岸からの眺めは想像によるものです。</p>
 <a class="sourceLink" href="https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/" target="_blank" rel="noopener noreferrer">トリノ考古学研究・発掘センター　ヴェー・アルダシールの発掘調査</a>
 <p>人物の衣装はドゥラ・エウロポスの壁画など、同時代の西アジアの作例を参照しました。アッダーやマニの顔立ち、衣の色、会見の様子は物語のための想像です。</p>
 <a class="sourceLink" href="https://duraeuropos.artgallery.yale.edu/Synagogue" target="_blank" rel="noopener noreferrer">イェール大学美術館　ドゥラ・エウロポスのシナゴーグ</a>
 <p>エジプトの書付には繊維の見えるパピルス、葦筆、黒いインクを描きました。書面は架空のもので、実在する文書を転写したものではありません。</p>
 <a class="sourceLink" href="https://apps.lib.umich.edu/files/collections/papyrus/exhibits/writing/media.html" target="_blank" rel="noopener noreferrer">ミシガン大学　ギリシア・ローマ期エジプトの筆記用具</a>
 <p>ファロス大灯台の量感と頂部の像は、ローマ期にアレクサンドリアで発行された貨幣の図像を参照しました。塔の各層の比率や港の細部には復元上の幅があります。</p>
 <a class="sourceLink" href="https://pharos.cealex.org/ressources-documentaires/iconographie-antique/the-coins/" target="_blank" rel="noopener noreferrer">アレクサンドリア研究センター　古代貨幣に描かれた大灯台</a></details>`;
}
function missionOpeningEvidenceMarkup(){
 const e=MISSION_OPENING_EVIDENCE;
 return `<details class="methodNote" data-reading-key="mission-sources"><summary>序章：マニによる派遣の根拠</summary><p>${escapeHTML(e.scope)}</p><p>${escapeHTML(e.limits)}</p><p>${escapeHTML(e.tradition)}</p>${e.sources.map(s=>`<a class="sourceLink" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)}</a>`).join('')}<p>冒頭の宇宙論：光と闇の原初的な分離、混合、光の解放という教説を要約した象徴映像です。古代に描かれた図像の復元ではありません。教説には伝承による細部の相違があります。</p><a class="sourceLink" href="https://www.iranicaonline.org/articles/cosmogony-iii/" target="_blank" rel="noopener noreferrer">Werner Sundermann, Cosmogony and Cosmology iii. In Manicheism (1993)</a></details>`;
}

// Illustrated records and room-specific notes belong to their zone. The historical
// overview and standard room description are shared wherever the notebook repeats them.
function evidenceReadingKey(zone){
 const cityId=zone.parentCity||zone.id,place=HISTORICAL_PLACES[cityId];
 const fieldRecords=!place&&zone.landmarks?.some(l=>studyRowFor(l.id));
 const roomRecords=zone.indoor&&zone.furniture?.some(f=>f.lore&&studyRowFor(f.id));
 if(fieldRecords||roomRecords||(zone.indoor&&zone.historyNote))return 'notebook:local:'+zone.id;
 const overview=place||CITY_EVIDENCE[cityId]?cityId:'route';
 return 'notebook:'+overview+(zone.indoor?':room':'');
}
function migrateEvidenceReadingKey(key){
 if(!key.startsWith('evidence:'))return key;
 // Older outdoor keys only identified the parent city, so credit its main page.
 const id=key.slice('evidence:'.length),zone=resolveGameZone(id);
 return zone?.id===id?evidenceReadingKey(zone):key;
}
function openEvidence(sourceKey){
  const current=getCurrentZone(),evidenceZone=current.parentCity||state.zoneId;
  const place=HISTORICAL_PLACES[evidenceZone];
  const box=document.getElementById('evidenceContent');
  box.innerHTML=place?`<span class="evidencePeriod">${escapeHTML(place.period)}</span><h2 id="evidenceTitle">${escapeHTML(place.name)}</h2><p class="evidenceLead">${escapeHTML(place.fact)}</p><h3>資料からわかること</h3><div class="evidenceRecords">${OVERWORLD_ZONES[evidenceZone].landmarks.map(l=>`<article><strong>${escapeHTML(l.label)}</strong>${studyFigureMarkup(l.id)}<p>${escapeHTML(l.desc)}</p>${sourceLink(l.sourceKey)}</article>`).join('')}</div><h3>年代と復元の範囲</h3><p>${escapeHTML(place.limit)}</p>`:`<h2 id="evidenceTitle">調査地点をつなぐ道</h2><p>この探索エリアはゲーム上の接続です。アッダーの通行を証明する旅程ではありません。</p>${sourceLink('mission')}`;
  if(!place && current.landmarks?.length)box.innerHTML+='<div class="evidenceRecords">'+current.landmarks.filter(l=>studyRowFor(l.id)).map(l=>studyFigureMarkup(l.id)).join('')+'</div>';
  if(current.indoor && current.furniture?.length)box.innerHTML+='<div class="evidenceRecords">'+current.furniture.filter(f=>f.lore && studyRowFor(f.id)).map(f=>studyFigureMarkup(f.id)).join('')+'</div>';
  if(current.indoor)box.innerHTML+=`<h3>この室内の表現</h3><p>${escapeHTML(current.historyNote||"寝台、卓、陶器、灯明などの生活道具を組み合わせたゲーム用の室内です。特定の宿や民家の発掘平面を再現したものではありません。家人・依頼・宿泊料・報酬は創作です。背景となる都市の資料を以下に示します。")}</p>`;
  box.innerHTML+=cityEvidenceMarkup(evidenceZone)+missionOpeningEvidenceMarkup()+openingIllustrationEvidence();
  box.innerHTML+=`<details class="methodNote" data-reading-key="historical-method"><summary>このゲームと史料の関係</summary><p>歴史情報は下記の研究・発掘資料・収蔵品解説に基づきます。史料に記された出来事と、それを研究者がどう解釈するかを区別しています。</p><p>マニによる西方への派遣は宣教史に基づきます。台詞は史料の内容を要約した再構成です。題名の「転生」、案内役の台詞、クイズ対戦、能力値、アイテム、音楽はゲームの創作です。人物像と挿絵は参考イメージです。3D模型は都市ごとの資料を参照した建築類型・素材・地形の表現で、街区・縮尺・高さ・色を精密に復元した図ではありません。</p><p>十三の調査地点は、アッダーの確定した訪問地一覧ではありません。後代の文書は参照年代を示して比較資料として扱います。</p></details><details class="sourceBibliography" data-reading-key="bibliography"><summary>出典一覧（${Object.keys(SOURCES).length}件）</summary>${Object.entries(SOURCES).map(([k,s])=>`<div><span>${escapeHTML(s.kind||"学術文献・発掘資料")}</span>${sourceLink(k)}</div>`).join('')}</details><p class="evidenceVersion">資料確認 2026年11月29日</p>`;
  evidenceReturnFocus=document.activeElement;
  document.getElementById('evidenceModal').classList.remove('hidden');
  document.getElementById('evidenceClose').focus();
  FIELD_RULES.rewardReading(evidenceReadingKey(current));
}
function closeEvidence(){document.getElementById('evidenceModal').classList.add('hidden');evidenceReturnFocus?.focus?.();}
function migrateHistoricalNames(){
  for(const member of [...state.party,...(state.reserve||[])]){const sp=DEX_SPECIES.find(s=>s.id===member.speciesId);if(sp)member.name=sp.name;}
}

// Historical communities and intellectual traditions; individual opponents and dialogue are reconstructed.
const OPPONENT_SOURCES={
 marcion:{title:'M. David Litwa, “Introduction to Marcion”, The Evil Creator (2021), pp.57–66',url:'https://doi.org/10.1093/oso/9780197566428.003.0004'},
 christianAlex:{title:'M. David Litwa, “Valentinian and Marcionite Currents”, Early Christianity in Alexandria (2023), pp.138–149',url:'https://doi.org/10.1017/9781009449571.012'},
 origen:{title:'Mark Edwards, “Origen”, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/origen/'},
 plotinus:{title:'“Plotinus”, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/plotinus/'},
 aristotle:{title:'“Alexander of Aphrodisias”, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/alexander-aphrodisias/'},
 stoic:{title:'“Stoicism”, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/stoicism/'},
 magi:{title:'Muhammad A. Dandamayev, “Magi”, Encyclopaedia Iranica',url:'https://www.iranicaonline.org/articles/magi/'},
 bel:{title:'French Ministry of Culture, The Temple of Bel',url:'https://archeologie.culture.gouv.fr/palmyre/en/temple-bel'},
 tutu:{title:'Monash University, Ancient Kellis: Main Temple',url:'https://www.monash.edu/arts/philosophical-historical-indigenous-studies/ancient-kellis/areas-investigated/area-d/main-temple'}
};
const OPPONENT_PROFILES={
 ctesiphon:{name:'サーサーンの祭司',role:'ゾロアスター教の祭司',sprite:'sasanian_scholar',type:'ゾロアスター教',period:'サーサーン朝初期・3世紀',stance:'祭司の伝承と、王権をめぐる記録を重んじる。',intro:'西から戻った君の教えが、どこから来たのかを聞こう。地名と伝承を正しく語れるか。',lines:['伝承を語るなら、まず土地の名を確かめよう。','師から受け継いだ教えと、その証言を区別できるか。','伝えられた範囲を越えず、答えてほしい。'],sourceKeys:['magi'],scope:'3世紀サーサーン朝のゾロアスター教祭司を参照。特定の祭司の肖像・発言や、アッダーとの面会を復元したものではない。'},
 kirkuk:{name:'シリア語のキリスト教徒',role:'メソポタミアのキリスト教徒',sprite:'pattig',type:'シリア語キリスト教',period:'3世紀のメソポタミアを舞台とする再構成',stance:'共同体の伝承を伝える一方、同名の人物を慎重に見分ける。',intro:'名が似ているだけで、同じ人とは限らない。私たちの伝承と君の記録を比べよう。',lines:['この地の名は、別の言葉ではどう呼ばれるだろう。','いつの出来事なのか、記事の年に目を向けよう。','同じ名に見えても、その人物の歩みを確かめたい。'],sourceKeys:['mission'],scope:'メソポタミアのキリスト教と宣教年代記を背景とする創作人物。後代のネストリオス派などの名称を3世紀へ遡らせていない。'},
 dura:{name:'キリスト教集会の教師',role:'ドゥラのキリスト教集会',sprite:'pattig',type:'キリスト教の伝承',period:'3世紀中葉のドゥラ',stance:'集会の建物と壁画に、信仰を伝える手がかりを求める。',intro:'この街では、違う神々を敬う人々が隣り合って暮らしている。壁に残されたものから、何が読めるだろう。',lines:['文字と絵は、異なる仕方で過去を伝える。','集まる場所は、はじめから大きな聖堂だっただろうか。','街が使われなくなった時を、見落とさずに読もう。'],sourceKeys:['church'],scope:'キリスト教施設と洗礼室の発掘資料を根拠にした人物像。具体的な教派所属や実在の教師名は確定していない。'},
 palmyra:{name:'ベル神殿の神官',role:'パルミラのベル祭祀',sprite:'palmyra_noble',type:'ベル祭祀',period:'ローマ期・1〜3世紀の比較資料',stance:'神殿の祭祀、共同の宴会、家族の記憶を重んじる。',intro:'小さな粘土の札にも、街の祭りの記憶がある。これをただの飾りと見過ごすだろうか。',lines:['祭りに集う人々を、ひとつの遺物から考えてみよう。','人の名と家族の記憶は、どの文字に刻まれたか。','伝えられる物語と、証明できることを分けてほしい。'],sourceKeys:['bel','tessera'],scope:'ベル神殿・祭祀宴会資料に基づく創作の神官。個人の台詞とアッダーとの対話はゲームの再構成。'},
 myoshormos:{name:'紅海交易の書記',role:'港の積荷と記録を扱う書記',sprite:'sasanian_scholar',type:'交易と記録',period:'港が衰退した3世紀前半までを参照',stance:'港の地理と年代を記録から照らし合わせる。',intro:'かつての賑わいを、今も続いていると決めてはいけない。港の記録を読んでみよう。',lines:['船が出ていく海を、まず確かめよう。','最後に人が住んだ時期は、何を教えてくれるか。','推定した航路を、実際の日誌と取り違えないでほしい。'],sourceKeys:['myos'],scope:'港湾遺跡と交易の書記活動をもとにした創作人物。3世紀半ば以降もこの港が繁栄したとは扱わない。'},
 elephantine:{name:'クヌム神殿の神官',role:'クヌムとサテトの神域',sprite:'egyptian_priest',type:'クヌム祭祀',period:'ローマ期のエレファンティネ',stance:'神域の地理と、ナイルの水を観測する営みを守る。',intro:'島と岸をよく見てほしい。水の高さを知ることは、この土地の暮らしにも関わっている。',lines:['川の中の島と、対岸の町を分けて考えよう。','土地ごとの神々を、ひとまとめにしてはいけない。','目盛りが直接示しているものは何だろう。'],sourceKeys:['elephantine'],scope:'島のクヌム・サテト神殿と水位計の資料を参照。神官個人と対話場面は創作。'},
 panopolis:{name:'物質加工の学者',role:'錬金術の技術と文献を読む学者',sprite:'oasis_healer',type:'錬金術と自然哲学',period:'3世紀の場面と300年ごろの比較資料',stance:'器具の働きと、著者が語る浄化の比喩を読み分ける。',intro:'器の中で起こることと、文に託す象徴は同じではない。時代の違う記述も、日付を確かめて読もう。',lines:['後の時代の文章を、そのまま今の証言にできるだろうか。','技術と象徴を、どちらも見失わずに読もう。','記された表象を、現象の実証と同じにしてはいけない。'],sourceKeys:['zosimos'],scope:'創作の学者。ゾシモス本人ではなく、その300年ごろの著作は年代差を示した比較資料として扱う。'},
 lycopolis:{name:'プラトン主義の哲学者',role:'魂と知性を論じる哲学者',sprite:'greek_philosopher',type:'プラトン主義',period:'3世紀の哲学と後代の比較文献',stance:'魂と知性について、概念を分けて論じる。',intro:'魂を語るなら、使う言葉の意味から確かめたい。反対する者の文章も、丁寧に読めるだろうか。',lines:['誰の立場から書かれた文章なのか、まず確かめよう。','批判の言葉から、相手の教えを読み取る難しさを考えたい。','書かれた時期と、語られる出来事の時期は一致するだろうか。'],sourceKeys:['plotinus','alexander'],scope:'3世紀のプラトン主義を参照した創作の哲学者。リュコポリスのアレクサンドロスとの面会や、この地点への実際の訪問を史実とはしない。'},
 kellis:{name:'トトゥ神殿の神官',role:'トトゥ・タプシャイ・ネイトの祭祀',sprite:'egyptian_priest',type:'トトゥ祭祀',period:'ローマ期のケリス',stance:'オアシスの神殿と暮らしを、遺構と文書の両方から捉える。',intro:'神殿と家の文書は、同じ時のものとは限らない。年代を分けて、この村の姿を考えよう。',lines:['村から出た文書も、一つずつ年代を確かめよう。','住民の手紙から、どこまで言えるだろう。','後代の証拠を用いる時には、その隔たりを忘れずに。'],sourceKeys:['tutu','kellis'],scope:'ケリスのトトゥ神殿は発掘資料で確認できる。神官個人は創作で、4世紀のマニ教文書を3世紀の同時代史料とはしていない。'},
 narmouthis:{name:'ヘルムティス神域の書記',role:'レネヌテトとソベクの神殿書記',sprite:'egyptian_priest',type:'神殿の書記',period:'プトレマイオス・ローマ期の神域を参照',stance:'神の名、建物、写本の年代を分けて読む。',intro:'同じ土地から見つかっても、同じ時代のものとは限らない。古い神殿と後の写本を読み分けよう。',lines:['出土地が同じというだけで、同時代と決められるだろうか。','この神域が誰に捧げられたか、確かめてみよう。','写本が写された時と、教えの始まりを分けて考えたい。'],sourceKeys:['madi','kephalaia'],scope:'神殿資料を参照した創作の書記。ヘルムティスはレネヌテトのギリシア語名。後代のコプト語写本は年代を区別した比較資料。'},
 memphis:{name:'メンフィスの神官',role:'神殿と王権の記録を伝える神官',sprite:'egyptian_priest',type:'メンフィスの祭祀',period:'ローマ期と、前196年の比較資料',stance:'古い碑文を受け継ぎ、その言語と時代を確かめる。',intro:'古い王の碑文は、君の時代よりはるかに前のものだ。文字が違えば、言葉も違うと思うだろうか。',lines:['市街と墓域を、同じものにしてはいけない。','文字の種類と言語の数を、分けて数えてみよう。','古い勅令は、今ここで起きた出来事の記録ではない。'],sourceKeys:['memphis','rosetta'],scope:'神官と碑文資料を背景とした創作人物。ロゼッタ・ストーンの勅令は前196年の比較資料で、3世紀の会議ではない。'},
 pelusium:{name:'逍遥学派の読書人',role:'アリストテレスの著作を読む旅人',sprite:'greek_philosopher',type:'アリストテレス哲学',period:'2世紀末〜3世紀の注釈活動を参照',stance:'事物を分類し、原因と年代を区別して論じる。',intro:'同じ街にある建物でも、起源は異なる。ひとつの景観を、何もかも同じ時代にまとめてよいだろうか。',lines:['分類を誤れば、結論も誤る。まず年代を分けよう。','名と場所が、何を指しているのか確かめたい。','見えているものと、そこから推し量ったものを区別しよう。'],sourceKeys:['aristotle','pelusium'],scope:'3世紀にも続いたアリストテレス注釈の伝統を参照した創作の旅人。ペルシウムの学派施設や本人の滞在を確認したものではない。'},
 alexandria:{name:'オリゲネスを読む教師',role:'アレクサンドリアのキリスト教教師',sprite:'pattig',type:'キリスト教の聖書解釈',period:'3世紀の聖書解釈と哲学',stance:'聖書を精読し、比喩と哲学的な議論にも目を向ける。',intro:'文が直接述べることと、読み手が考えることを区別しよう。港の記録から、その読み方を試したい。',lines:['本文が直接支えることは、どこまでだろう。','古い著述と、今の調査記録の違いを確かめよう。','私たちの理解も、伝わる史料の範囲を越えてはいけない。'],sourceKeys:['origen','pharos'],scope:'オリゲネス（約185〜約253年）の著作と思想を参照した創作の教師。オリゲネス本人や特定の門弟との面会ではない。'},
 marcionite:{name:'マルキオン派の教師',role:'キリスト教・マルキオン派',sprite:'sasanian_scholar',type:'マルキオン派',period:'3世紀のアレクサンドリアにも確認される潮流',stance:'世界の創造者と、イエスが示す善なる神を区別する。',intro:'世界を造った者と、イエスが知らせた善なる神は同じなのか。私はその違いを問いたい。',lines:['似た記述にも相違がある。その違いを消さずに読もう。','何が本文にあり、何が後の解釈なのか。','一つの証言から、広すぎる結論を出してはいけない。'],sourceKeys:['christianAlex','marcion'],scope:'マルキオン派の存在は3世紀のアレクサンドリアにも確認される。登場人物の容姿・発言・アッダーとの論戦は創作。'},
 valentinian:{name:'ウァレンティノス派の教師',role:'キリスト教・ウァレンティノス派',sprite:'oasis_healer',type:'ウァレンティノス派',period:'2〜3世紀のアレクサンドリアの潮流',stance:'世界の起源と救済について、聖書を解釈する。',intro:'物語の表面だけでなく、その意味を考えたい。ただし、書かれた言葉を飛び越えないように。',lines:['象徴と、直接の記録を読み分けられるだろうか。','救済を語る文は、誰によって伝えられたのだろう。','意味を考える時にも、本文の根拠を示してほしい。'],sourceKeys:['christianAlex'],scope:'ウァレンティノス派の存在と創造・救済をめぐる議論を参照。派内の思想は一様ではなく、この教師の発言は史料からの逐語引用ではない。'},
 stoic:{name:'ストア哲学の読書人',role:'自然・論理・倫理を学ぶ旅人',sprite:'greek_philosopher',type:'ストア哲学',period:'ローマ帝政期のストア思想を参照',stance:'印象を吟味し、判断を急がずに論拠を確かめる。',intro:'最初の印象だけで決めず、どこまで確かなのかを吟味しよう。',lines:['見たことと、そこから判断したことを分けたい。','確かな根拠から順に考えてみよう。','言葉を正確に用いなければ、議論はすれ違う。'],sourceKeys:['stoic'],scope:'帝政期のストア思想を読む創作の旅人。この街道に特定のストア学派施設が存在したことを示すものではない。'}
};
const OPTIONAL_OPPONENT_QUESTIONS={
 marcionite:[
  {id:'op-marcionite-q1',nodeId:'alexandria',level:2,q:'マルキオンが区別したのは？',choices:['世界の創造者と、イエスが示す善なる神','ティグリス川とナイル川の神官','ベルとトトゥの祭儀'],answer:0,explanation:'マルキオンは創造者を、イエスによって明かされる善なる神と区別した。これはマニ教の宇宙論と同一ではなく、キリスト教内部の聖書解釈をめぐる立場である。',speech:'世界の創造と救いを、同じ働きだと考えてよいだろうか。',hint:'この教師の論点は、イエスが示す神と世界の創造者との関係です。',sourceKey:'op_marcion'},
  {id:'op-marcionite-q2',nodeId:'alexandria',level:3,q:'マルキオンに由来する潮流のアペレスが修正した論点には何がある？',choices:['神の単一性と、イエスの身体の構成','ナイルの水位と収穫税','三位一体のニカイア信条の文言','ベル神殿の建築規則'],answer:0,explanation:'アペレスの断片には、神の単一性やイエスの身体の構成をめぐり、マルキオンの思想を修正する試みが見られる。同じ潮流の内部にも相違があった。',speech:'同じ系譜に連なる者でも、すべての教えが一致するとは限らない。',hint:'神が一であることと、イエスの身体をどう考えるかが手がかりです。',sourceKey:'op_christianAlex'}
 ],
 valentinian:[
  {id:'op-valentinian-q1',nodeId:'alexandria',level:2,q:'ウァレンティノス派の『テオドトス抜粋』が伝える中心的な主題は？',choices:['世界の創造と救済','ナイルの堤防の修理','サーサーン王の軍制'],answer:0,explanation:'クレメンスが抜粋したテオドトスの教説は、アレクサンドリアで知られていたウァレンティノス派の創造と救済の物語を伝える。',speech:'私たちは世界の始まりと、人が救いへ向かう道を考える。',hint:'世界の起源と、人の救いを組み合わせた選択肢です。',sourceKey:'op_christianAlex'},
  {id:'op-valentinian-q2',nodeId:'alexandria',level:3,q:'『テオドトス抜粋』を残した著述家は？',choices:['アレクサンドリアのクレメンス','クテシフォンの王シャープール1世','パノポリスのゾシモス','ローマ皇帝マルクス・アウレリウス'],answer:0,explanation:'アレクサンドリアのクレメンスによる抜粋が、テオドトスらの教説を知るための史料となる。抜粋・編集を経た伝承として読む必要がある。',speech:'一つの教えも、別の著述家が残した文章を通じて伝わることがある。',hint:'エジプトの港湾都市の名を冠する、キリスト教の著述家です。',sourceKey:'op_christianAlex'}
 ],
 stoic:[
  {id:'op-stoic-q1',nodeId:'palmyra',level:1,q:'ストア哲学の三部門は？',choices:['自然学・論理学・倫理学','航海術・測量術・貨幣鋳造'],answer:0,explanation:'ストア派は自然学、論理学、倫理学を相互に関係する哲学の部門として扱った。単なる我慢の作法だけを指す名称ではない。',speech:'自然を知り、正しく論じ、どう生きるかを考える。この三つは結びついている。',hint:'自然、論理、生き方の三つに対応する選択肢です。',sourceKey:'op_stoic'},
  {id:'op-stoic-q2',nodeId:'palmyra',level:2,q:'ストア派がそれ自体で善としたものは？',choices:['徳','富の多さ','名声の高さ'],answer:0,explanation:'ストア派では徳のみが善で、富・健康・名声はそれ自体では善でも悪でもない。ただし健康などを通常の状況で選ぶ価値まで否定したわけではない。',speech:'富が増えれば、それだけでよい人になれるだろうか。',hint:'所有物や他人の評価ではなく、理性的な生き方に関わるものです。',sourceKey:'op_stoic'}
 ]
};
for(const list of Object.values(OPTIONAL_OPPONENT_QUESTIONS))for(const q of list){const key=q.sourceKey.replace(/^op_/,'');q.sourceUrl=OPPONENT_SOURCES[key].url;q.sourceLabel=OPPONENT_SOURCES[key].title;q.category='思想の論戦';}
const SPECIES_OPPONENTS={kirkuk_ascetic:'kirkuk',elchasaite:'kirkuk',dura_soldier:'dura',palmyra_trader:'palmyra',delta_customs:'pelusium',hermetic_sage:'lycopolis',serapis_acolyte:'memphis',memphis_embalmer:'memphis',narmouthis_scribe:'narmouthis',blemmyes_scout:'myoshormos',pappos_thomas:'pelusium',panopolis_alchemist:'panopolis',kellis_weaver:'kellis',alex_marcionite:'marcionite',alex_valentinian:'valentinian',stoic_reader:'stoic'};
// V9_HISTORICAL_BOSSES_DATA_START
const HISTORICAL_BOSSES = [{"id":"boss_longinus","speciesId":"boss_longinus","trainerId":"npc_boss_longinus","name":"カッシオス・ロンギノス","role":"弁論家・プラトン派の哲学者","period":"3世紀／晩年にパルミュラで活動、270年代初めまで","city":"palmyra","intro":"意見が異なることと、相手の書物に価値がないことは別だ。君は言葉の奥まで読めるか。","evidence":"ポルピュリオス『プロティノス伝』19–20は書簡と著作評価を伝える。パルミュラ王権との関係はゾシモス『新しい歴史』1.56.2–3などに見え、Oxford Classical Dictionaryのロンギノス項も晩年のパルミュラでの助言者としての活動を整理する。 ゾシモスは後代の歴史家である。『崇高について』の著者をこの人物と確定しない。","sources":[{"title":"ポルピュリオス『プロティノス伝』19–20","url":"https://adfonteslibrary.org/work-porphyry-life-of-plotinus"},{"title":"ゾシモス『新しい歴史』1.56.2–3","url":"https://www.livius.org/sources/content/zosimus/zosimus-new-history-1/zosimus-new-history-1.56/"},{"title":"Donald Russell, Oxford Classical Dictionary, Cassius Longinus","url":"https://academic.oup.com/edited-volume/61673/chapter-abstract/548510893"}],"questions":[{"id":"op-boss_longinus-q1","nodeId":"palmyra","level":1,"q":"ロンギノスが書簡を送り、プロティノスの著作を求めた相手は？","choices":["ディオニュシオス","ポルピュリオス","マニ"],"answer":1,"hint":"『プロティノス伝』を書いた人物です。","explanation":"ポルピュリオス『プロティノス伝』19には、彼に宛てたロンギノスの書簡が引かれる。","sourceUrl":"https://adfonteslibrary.org/work-porphyry-life-of-plotinus","sourceLabel":"ポルピュリオス『プロティノス伝』19","sourceKey":"op_boss_longinus_0","category":"名士との特別論戦","speech":"まず、人物とその活動を確かめよう。"},{"id":"op-boss_longinus-q2","nodeId":"palmyra","level":2,"q":"ロンギノスはプロティノスの学説すべてに賛成していたか？","choices":["異論を持ちながら、著作を高く評価した","すべてに賛成していた","読む価値がないとして退けた"],"answer":0,"hint":"同意することと、学問的に評価することは別です。","explanation":"書簡では学説への異論と、思考の深さや問題の扱いへの敬意が両立している。","sourceUrl":"https://adfonteslibrary.org/work-porphyry-life-of-plotinus","sourceLabel":"ポルピュリオス『プロティノス伝』19","sourceKey":"op_boss_longinus_0","category":"名士との特別論戦","speech":"次に、伝えられた議論や行動を読んでほしい。"},{"id":"op-boss_longinus-q3","nodeId":"palmyra","level":3,"q":"写本に誤りがあると考えたロンギノスは、何を求めたか？","choices":["書物を捨てること","著者の名前を消すこと","照合するための正確な写し"],"answer":2,"hint":"本文の伝わり方を確かめる方法です。","explanation":"ロンギノスは照合用の写しを求めた。ただしポルピュリオスは続く20章で、その誤写の判断に反論する。","sourceUrl":"https://adfonteslibrary.org/work-porphyry-life-of-plotinus","sourceLabel":"ポルピュリオス『プロティノス伝』19–20","sourceKey":"op_boss_longinus_0","category":"名士との特別論戦","speech":"最後は、史料の細部まで確かめよう。"}],"scene":{"opening":"パルミュラの柱廊で、巻物を手にした学者が立ち止まった。\n\n「ロンギノスだ。ポルピュリオスに書物を求めた時にも、私はすべての学説に賛成したわけではない。異論を持つ者の文章を、君はどう読む？」","choices":[{"id":"letter","label":"ポルピュリオスへの書簡について聞きたい。","reply":"プロティノスの著作を読みたかった。意見が違っても、考え抜かれた仕事には学ぶところがある。賛成か反対かを決める前に、まず相手の言葉を受け取ろう。","trust":1},{"id":"disagreement","label":"異論と敬意は、両立すると思う。","reply":"私もそう考える。相手を高く評価することは、すべてを承認することではない。どの論点に同意せず、どこに価値を認めるのか。それを分けて語ってほしい。","trust":2},{"id":"copies","label":"文章がおかしい時は、何を確かめる？","reply":"写しを照合したい。だが、誤写と見えるところも、著者の考えが難しくて読み取れないだけかもしれない。私の判断にも、君自身の根拠を示して異論を述べてほしい。","trust":1}],"closing":"では、三つの問いを交わそう。書簡を読み、異論の理由を確かめ、本文を見極める。君の根拠を聞かせてくれ。"},"sprite":"boss_longinus","portrait":"boss_longinus","zoneId":"district_palmyra_colonnade","rank":"I","level":11,"accolade":"異論と敬意","type":"プラトン主義","playerType":"伝承","stance":"学説への異論と著作への評価を分け、写本の照合と読解を重んじる。","theme":"書簡と本文批判","preferred":[10,6]},{"id":"boss_dionysius","speciesId":"boss_dionysius","trainerId":"npc_boss_dionysius","name":"アレクサンドリアのディオニュシオス","role":"アレクサンドリアの司教","period":"司教在位247/248–264/265年","city":"alexandria","intro":"同じ名を記した書物でも、同じ人が書いたとは限らない。言葉そのものを比べてみよう。","evidence":"エウセビオス『教会史』7.24–25はディオニュシオスの議論と著作を引用し、7.28.3はその死と司教在位期間を伝える。 同名のローマ司教とは別人。場面はアレクサンドリア司教在位期を参照し、没年後の活動とはしない。","sources":[{"title":"エウセビオス『教会史』7.24–25、7.28.3","url":"https://www.newadvent.org/fathers/250107.htm"},{"title":"John Chapman, Catholic Encyclopedia, Dionysius of Alexandria（年代確認）","url":"https://www.newadvent.org/cathen/05011a.htm"}],"questions":[{"id":"op-boss_dionysius-q1","nodeId":"alexandria","level":1,"q":"ディオニュシオスが司教を務めた都市は？","choices":["アンティオキア","ローマ","アレクサンドリア"],"answer":2,"hint":"この港町を率いたキリスト教の指導者です。","explanation":"彼は3世紀中葉のアレクサンドリア司教。ローマの同名の司教とは別人である。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.27–28","sourceKey":"op_boss_dionysius_0","category":"名士との特別論戦","speech":"まず、人物とその活動を確かめよう。"},{"id":"op-boss_dionysius-q2","nodeId":"alexandria","level":2,"q":"『黙示録』と『ヨハネ福音書』の著者を考える際、彼が比較したものは？","choices":["写本の値段だけ","言い回しや語彙、文章の特徴","読む人の身分だけ"],"answer":1,"hint":"名前だけでなく、文章の特徴を調べました。","explanation":"ディオニュシオスは語彙や文体の違いを根拠に、両書の著者を区別した。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.25.7–27","sourceKey":"op_boss_dionysius_0","category":"名士との特別論戦","speech":"次に、伝えられた議論や行動を読んでほしい。"},{"id":"op-boss_dionysius-q3","nodeId":"alexandria","level":3,"q":"著者を区別した彼は、『黙示録』自体をどう扱ったか？","choices":["書物を尊重し、理解の難しさも認めた","無価値として退けた","自分が書いたと主張した"],"answer":0,"hint":"著者についての判断と、書物への敬意は別です。","explanation":"同一著者とは認めなかったが、書物そのものを退けず、理解を超える意味を認めた。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.25.4–8","sourceKey":"op_boss_dionysius_0","category":"名士との特別論戦","speech":"最後は、史料の細部まで確かめよう。"}],"scene":{"opening":"「同じ名を記す書物でも、同じ人の筆とは限らない。」\n\nアレクサンドリアの司教ディオニュシオスは、二つの文章を静かに並べた。\n\n「名だけで結論を急がず、言葉そのものを比べてみよう。」","choices":[{"id":"city","label":"この街で、どのような務めを担うのですか。","reply":"アレクサンドリアの教会を預かっている。私と同じディオニュシオスという名を持つ者がローマにもいる。名だけで二人を同じ人にしてはいけない。","trust":1},{"id":"style","label":"著者を考える時、文章のどこを見る？","reply":"言い回し、使う語、文章の組み立てだ。『ヨハネ福音書』と『黙示録』を比べると、同じ名だけでは説明できない違いに気づく。","trust":2},{"id":"respect","label":"著者が違うなら、書物の価値も失われる？","reply":"その二つは分けて考えたい。私は『黙示録』を退けようとはしない。理解できないところがある時、自分の理解の限界を認めることも必要だ。","trust":1}],"closing":"文章を尊重しながら、問いを手放さないでほしい。三つの問いで、その読み方を確かめよう。"},"sprite":"boss_dionysius","portrait":"boss_dionysius","zoneId":"alexandria","rank":"II","level":21,"accolade":"言葉を見極める者","type":"聖書解釈","playerType":"釈義","stance":"著者の名だけでなく、語彙と文体を比べて文書を読む。","theme":"ヨハネ文書の読解","preferred":[11,7]},{"id":"boss_anatolius","speciesId":"boss_anatolius","trainerId":"npc_boss_anatolius","name":"アナトリオス","role":"数学者・哲学者／のちのラオディケイア司教","period":"3世紀中葉のアレクサンドリア期","city":"alexandria","intro":"数を学ぶなら、答えだけを覚えてはいけない。何を数え、何のために使うのかを問おう。","evidence":"エウセビオス『教会史』7.32.6–12はアレクサンドリアでの学識と包囲下の救出を、7.32.14–20は復活祭計算と算術の著作を伝える。7.32.21はその後のシリアでの活動を述べる。 救出に協力したエウセビオスと『教会史』著者は別人。後年のラオディケイア司教職とアレクサンドリア期を区別する。引用された復活祭計算のアレクサンドリアでの執筆は確定していない。","sources":[{"title":"エウセビオス『教会史』7.32.6–21","url":"https://www.newadvent.org/fathers/250107.htm"}],"questions":[{"id":"op-boss_anatolius-q1","nodeId":"alexandria","level":1,"q":"エウセビオスがアナトリオスの学問として挙げる組合せは？","choices":["算術・幾何学・天文学","医術・薬草学・解剖学","建築術・造船術・測量術"],"answer":0,"hint":"古代の学問として成立していたものを選びましょう。","explanation":"『教会史』は算術・幾何学・天文学のほか、論理・自然学・弁論の学識を伝える。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.32.6","sourceKey":"op_boss_anatolius_0","category":"名士との特別論戦","speech":"まず、人物とその活動を確かめよう。"},{"id":"op-boss_anatolius-q2","nodeId":"alexandria","level":2,"q":"都市の一部が包囲されたとき、彼の行動として伝えられるのは？","choices":["住民の移動を一律に禁じた","包囲の内側だけで物資を配った","交渉を通して住民の脱出を助けた"],"answer":2,"hint":"救出には、包囲の外側にいた協力者も関わりました。","explanation":"アナトリオスは、のちのラオディケイア司教エウセビオスと協力して住民の救出を進めたとされる。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.32.7–12","sourceKey":"op_boss_anatolius_0","category":"名士との特別論戦","speech":"次に、伝えられた議論や行動を読んでほしい。"},{"id":"op-boss_anatolius-q3","nodeId":"alexandria","level":3,"q":"彼の復活祭計算から引用される周期は、何年か？","choices":["4年","19年","100年"],"answer":1,"hint":"月と太陽の暦を結びつける長い周期です。","explanation":"エウセビオスが引用するアナトリオスの計算では、19年の周期が述べられる。","sourceUrl":"https://www.newadvent.org/fathers/250107.htm","sourceLabel":"エウセビオス『教会史』7.32.14","sourceKey":"op_boss_anatolius_0","category":"名士との特別論戦","speech":"最後は、史料の細部まで確かめよう。"}],"scene":{"opening":"木の書字板に、いくつもの数が記されている。\n\n「アナトリオスだ。算術や幾何学、天文学を学んできた。答えだけを覚えるより、何を数え、何のために用いるのかを考えよう。」","choices":[{"id":"learning","label":"数学と哲学は、どのように結びつく？","reply":"数や形を調べることにも、筋道を立てて考えることが要る。自然を観察し、言葉を定め、推論を確かめる。学問の名が違っても、問い方は互いを支えている。","trust":1},{"id":"rescue","label":"包囲の時、人々を助けたと聞きました。","reply":"外側にいたエウセビオスの協力があった。門の内と外で話をつなぎ、人々が出られる道を探した。ひとりの知恵だけでは、届かないところがある。","trust":2},{"id":"calendar","label":"あなたの暦の計算について読みたい。","reply":"暦では月と太陽の動きを関係づける。日を定める時には、一つの月だけでなく、繰り返し現れる周期を見るのだ。数を並べるだけでなく、何が繰り返されるかを考えてみよう。","trust":1}],"closing":"何を根拠にそう考えるか、君の言葉で答えてほしい。三つの問いを、一緒に考えよう。"},"sprite":"boss_anatolius","portrait":"boss_anatolius","zoneId":"district_alexandria_harbour","rank":"III","level":22,"accolade":"学知と実践","type":"数学と自然哲学","playerType":"霊知","stance":"数理の学識と都市の人々への働きかけを、伝承の年代に注意して読む。","theme":"数理と都市の記憶","preferred":[9,6]}];
const HISTORICAL_BOSS_ART = {"longinus":"./assets/illustrations/bcde70d4ea424b121860a8e43970946f68691bc4fb1ce26ef4045ae99e1e8caf.webp","dionysius":"./assets/illustrations/a38427863a69546851dcbbdc3c4c7467dabb5999dab1e0701bdbae6f3336756c.webp","anatolius":"./assets/illustrations/ee01e5cc4e077b3a362c508193a4de1274f4c81135098ff84d412dc9314efba9.webp"};
// V9_HISTORICAL_BOSSES_DATA_END

// V9_CITY_BOSSES_START
// A boss is a game progression role, not a claim that this person ruled the city.
// Historical communities and evidence remain in OPPONENT_PROFILES.
const CITY_BOSS_THEMES={
 ctesiphon:'王権と宗教の伝承',kirkuk:'シリア語の伝承',dura:'集会所と壁画',palmyra:'神殿と祭祀の宴',myoshormos:'紅海の港と記録',elephantine:'ナイルと島の祭祀',panopolis:'器具と物質加工',lycopolis:'魂と知性の哲学',kellis:'オアシスの神域と家',narmouthis:'神域と写本',memphis:'碑文と言語',pelusium:'都市の地理と原因',alexandria:'アレクサンドリアの聖書解釈'
};
const CITY_BOSS_CHALLENGES={"ctesiphon":"西から戻ってきたのか。ならば、君が誰から何を受け継いだのか、ここで聞かせてもらおう。","kirkuk":"同じ名を呼んでいても、同じ人を語っているとは限らない。君の道と、私たちの伝承を確かめよう。","dura":"言葉を聞き、絵を見て、ここに集う。君には私たちの集いがどう見えるか、四つの問いで聞きたい。","palmyra":"祭りは大きな柱だけに残るものではない。この小さな札から、君は何を読み取る？","myoshormos":"船の名も、積荷も、行き先も、書き間違えれば人を迷わせる。君はこの記録をどう読む？","elephantine":"水の高さを見落とせば、島の暮らしを見誤る。神の名だけでなく、この土地をよく見て答えてほしい。","panopolis":"熱を加えれば、色も形も変わる。だが、目の前の変化と、それに託す意味は分けて考えよう。","lycopolis":"君のいう魂とは、何を指すのか。言葉をそろえずに争っても、同じ問いには届かない。","kellis":"ここで暮らす者には、ここで呼ぶ神の名がある。旅の途中で聞いた名だけで、この村を語らないでほしい。","narmouthis":"一つの神にも、言葉が変われば別の名がある。字の形だけで判断せず、誰を呼ぶ名か確かめよう。","memphis":"古い王の言葉を伝えるには、文字と意味の両方を守らねばならない。この碑文を読み分けられるか。","pelusium":"見えたものを並べるだけでは、理由は分からない。同じものと違うものを分けて、君の考えを聞かせてくれ。","alexandria":"文が述べたことと、君がそこから考えたこと。その二つを分けて話せるなら、最後まで聞こう。"};
function cityBossForNode(id){
 const node=NODES.find(n=>n.id===id);if(!node||!Object.prototype.hasOwnProperty.call(CITY_BOSS_THEMES,id))return null;
 return {id:node.id,number:String(node.order).padStart(2,'0'),order:node.order,name:OPPONENT_PROFILES[id]?.name||node.opponentName,city:node.name,theme:CITY_BOSS_THEMES[id],questionCount:cityBossQuestionCount(node),passCount:Math.ceil(cityBossQuestionCount(node)*.65)};
}
function cityBossForBattle(b){return b?.mode==='node'?cityBossForNode(b.nodeId):null;}
function cityBossStateText(id){return state.clearedNodes.includes(id)?'都市ボス達成':'都市ボス未達成';}
function initCityBosses(){
 for(const n of NODES){
  const bosses=Object.values(OVERWORLD_ZONES).flatMap(z=>z.npcs).filter(p=>p.role==='gym'&&p.nodeId===n.id);
  if(bosses.length!==1)throw Error('Each city needs exactly one campaign boss: '+n.id);
  const npc=bosses[0],profile=OPPONENT_PROFILES[n.id];
  npc.cityBoss=true;n.cityBossTheme=CITY_BOSS_THEMES[n.id];
  if(profile){npc.sprite=profile.sprite;profile.intro=CITY_BOSS_CHALLENGES[n.id];npc.line=profile.intro;}
  if(DIALOGUE_SCENES[n.id])DIALOGUE_SCENES[n.id].closing=CITY_BOSS_CHALLENGES[n.id];
 }
}
function renderCityBossBrief(descriptor){
 const boss=descriptor.npc?.role==='gym'?cityBossForNode(descriptor.npc.nodeId):null;
 const box=conversationElement('conversationBossBrief');box.classList.toggle('hidden',!boss);
 if(!boss){box.textContent='';return null;}
 const complete=state.clearedNodes.includes(boss.id);
 box.innerHTML=`<span class="cityBossCrest" aria-hidden="true"></span><div><strong>都市ボス ${boss.number} / ${NODES.length} <span>${escapeHTML(boss.theme)}</span></strong><small>${complete?'調査印を獲得済み・再戦できます':`全${boss.questionCount}問・${boss.passCount}問正解で調査印を獲得`}</small></div>`;
 return boss;
}
// V9_CITY_BOSSES_END

// V9_EXTRA_HISTORICAL_BOSSES_START
HISTORICAL_BOSSES.push(...[{"id":"boss_mani","speciesId":"boss_mani","trainerId":"npc_boss_mani","name":"マニ","role":"マニ教の創始者・アッダーの師","period":"3世紀／クテシフォンでの活動は初期伝承にも見える","city":"ctesiphon","intro":"旅へ出る前に、私の歩んだ道を確かめよう。覚えた言葉だけでなく、何を根拠に知ったのかも大切にしなさい。","evidence":"ケルン・マニ写本109.14–111はクテシフォンへの来訪と増水による滞留を伝える。同市への配置はこの伝承に基づき、特定の王宮で試問が実施されたとは扱わない。 公開訳は2024年の作業中草稿で、校訂本文はKoenen / Römer（1988）に基づく。現存写本はマニの自筆原稿ではない。 地図上のマニの長髪と二房に分かれた髭は、フランス国立図書館所蔵の水晶印章の中央人物を参照した。額には布を巻いたとする解釈を採った。印章の年代には幅があり、衣服の色と顔立ちは想像による。 回想の場面で、アルタバンの子カルデールが王に師のことを伝え、賢者ゴウンデーシュも同席した問答は、ダブリン（チェスター・ビーティ）本『ケファライア』338章（400〜408頁）の要約による。十二人の教師と七十二人の司教は同337章（390.14–400.23）。刊行版の本文は未確認で、台詞は創作。この町でマニに会う場面は、第2部の時点（273年ごろ）では回想として描く。","sources":[{"title":"ケルン・マニ写本109–111（ギリシア語校訂本文・J. Lieu / S. Lieu訳、M. Vermes改訂、2024年草稿）","url":"https://www.manichaeism.de/wp-content/uploads/2024/10/Cologne-Mani-Codex-25.9.24.pdf"},{"title":"Werner Sundermann, Encyclopaedia Iranica, MANI","url":"https://www.iranicaonline.org/articles/mani-founder-manicheism/"},{"title":"フランス国立図書館所蔵「マニの印章」 inv. 58.1384bis","url":"https://medaillesetantiques.bnf.fr/ws/catalogue/app/collection/record/ark%3A/12148/c33gbgw10"},{"title":"Zsuzsanna Gulácsi, The Prophet’s Seal（印章の額帯の解釈）","url":"https://www.jstor.org/stable/43896125"},{"title":"Ursula Weber, Prosopographie des Sāsānidenreiches im 3. Jh.: Kerdīr, Sohn des Ardawān (2023)","url":"https://www.dr-ursula-weber.de/Prosopographie/web/files/Kerdir_Sohn.pdf"},{"title":"“Kephalaia”, Encyclopaedia Iranica","url":"https://www.iranicaonline.org/articles/kephalaia/"}],"questions":[{"id":"op-boss_mani-q1","nodeId":"ctesiphon","level":1,"q":"クテシフォンのそばを流れ、マニの旅にも関わった川は？","choices":["ナイル川","ティグリス川","ライン川"],"answer":1,"hint":"メソポタミアを流れる大河です。","explanation":"ケルン・マニ写本109–111の増水の場面は、クテシフォンのティグリス川に関わると解される。","sourceUrl":"https://www.manichaeism.de/wp-content/uploads/2024/10/Cologne-Mani-Codex-25.9.24.pdf","sourceLabel":"ケルン・マニ写本109–111、Lieu / Lieu / Vermes訳p.61注2","sourceKey":"op_boss_mani_0","category":"師の試問","speech":"まず、川のある土地を思い浮かべよう。"},{"id":"op-boss_mani-q2","nodeId":"ctesiphon","level":2,"q":"この写本によると、クテシフォンでマニの行程を妨げたのは？","choices":["水位が高かったこと","火山の噴火","砂漠の雪崩"],"answer":0,"hint":"川の状態を思い浮かべてください。","explanation":"写本は、水かさが増してマニが先へ進めずにいたことを伝える。","sourceUrl":"https://www.manichaeism.de/wp-content/uploads/2024/10/Cologne-Mani-Codex-25.9.24.pdf","sourceLabel":"ケルン・マニ写本109.17–110","sourceKey":"op_boss_mani_0","category":"師の試問","speech":"旅を妨げたものを、確かめよう。"},{"id":"op-boss_mani-q3","nodeId":"ctesiphon","level":3,"q":"現存するケルン・マニ写本の本文は、何語か？","choices":["ラテン語","アラビア語","ギリシア語"],"answer":2,"hint":"この地域でも広く使われた、東地中海の言語です。","explanation":"現存本文はギリシア語。マニ自身が書いた自筆原稿ではなく、彼についての伝承を集めた写本である。","sourceUrl":"https://www.manichaeism.de/wp-content/uploads/2024/10/Cologne-Mani-Codex-25.9.24.pdf","sourceLabel":"ケルン・マニ写本、Koenen / Römer版に基づくギリシア語本文と序文","sourceKey":"op_boss_mani_0","category":"師の試問","speech":"伝承がどのように残ったか、考えてみよう。"}],"scene":{"opening":"師はもうこの町にいない。王のいる東のベート・ラパトへ召されたと、町の人は言う。ティグリスの岸に立つと、昔の日がよみがえる。あの日、川から戻ったマニが、あなたを手招きした。\n\n「アッダー、旅を急ぐ前に少し話そう。川の流れも、人の言葉も、よく見て聞かねば道を誤る。出発の支度はできたか。」","choices":[{"id":"river","label":"この川で、足を止めたことがあるのですか。","reply":"水かさが増し、先へ進めなかったことがある。自分の望む速さで、旅が進むとは限らない。待つ間にも、人々に会い、言葉を交わすことはできる。","trust":1},{"id":"listen","label":"伝える前に、相手の言葉を聞きたいです。","reply":"その心を忘れないように。同じ言葉でも、土地が違えば受け止め方は変わる。知らないことに出会ったら、問いを持ち続けなさい。","trust":2},{"id":"court","label":"王の前で問答をしたというのは、本当ですか。","reply":"王のそばに、私の名を申し上げた者がいた。アルタバンの子カルデールだ。王は、私を連れて来るよう彼に命じた。賢者たちとの問答には、インドから来たゴウンデーシュも耳を傾けていた。","trust":1},{"id":"twelve","label":"教師と司教を、なぜその数で選ぶのですか。","reply":"イエスは、自分の十二人と七十二人を選んだ。私の教会も、十二人の教師と七十二人の司教で立つ。言葉が遠くの町まで届くように。","trust":1},{"id":"trial","label":"旅へ出る前に、理解を確かめてください。","reply":"よいだろう。覚えた名だけを並べるのではなく、何が起き、それを何によって知るのかを考えよう。答えを間違えても、もう一度聞き直せばよい。","trust":1}],"closing":"これは相手を退けるための争いではない。旅に持っていく知恵を、三つの問いで確かめよう。"},"zoneId":"ctesiphon","rank":"序","level":3,"accolade":"師に託された問い","type":"マニ教の伝承","playerType":"伝承","stance":"旅の経験と、後世に残された伝承の根拠を区別する。","theme":"旅立ちを確かめる三問","preferred":[7,5],"sprite":"boss_mani","portrait":"boss_mani","encounterLabel":"師の試問","shortName":"マニ"},{"id":"boss_samuel","speciesId":"boss_samuel","trainerId":"npc_boss_samuel","name":"サムエル・バル・イェダヤ","role":"ユダヤ共同体の長老","period":"244/245年頃の銘文に登場","city":"dura","intro":"壁の絵、天井の文字。どちらも、この共同体が残した記憶だ。目の前の資料を、一つずつ読んでみよう。","evidence":"ドゥラ出土のギリシア語銘文IJO 3.86は、イェダヤの子サムエルをユダヤ人の長老と記す。アラム語銘文が建物の増改築を244/245年に位置づける。 244/245年は銘文・増改築の年代で、生没年ではない。「首席ラビ」や反マニ教論争者とは扱わない。サムエル・バル・サファラという別の奉献者と区別する。","sources":[{"title":"ギリシア語天井タイル銘文 IJO 3.86、Posen Library","url":"https://www.posenlibrary.com/entry/greek-inscription-painted-ceiling-tile-dura-europos-syria"},{"title":"Yale University Art Gallery, Dura-Europos: Excavating Antiquity, Synagogue","url":"https://duraeuropos.artgallery.yale.edu/Synagogue"},{"title":"Yale University Art Gallery 1933.255、アラム語銘文の天井タイル","url":"https://artgallery.yale.edu/collections/objects/5707"}],"questions":[{"id":"op-boss_samuel-q1","nodeId":"dura","level":1,"q":"サムエルの名を伝える銘文は、どの建物に関わるか？","choices":["シナゴーグ","円形闘技場","皇帝の凱旋門"],"answer":0,"hint":"ユダヤ共同体の集会・礼拝の場です。","explanation":"ギリシア語の天井銘文は、サムエルを長老として記し、シナゴーグの建設に結びつける。","sourceUrl":"https://www.posenlibrary.com/entry/greek-inscription-painted-ceiling-tile-dura-europos-syria","sourceLabel":"ドゥラ・エウロポスのギリシア語銘文 IJO 3.86","sourceKey":"op_boss_samuel_0","category":"名士との特別論戦","speech":"まず、この共同体の建物を確かめよう。"},{"id":"op-boss_samuel-q2","nodeId":"dura","level":2,"q":"このシナゴーグの天井銘文に使われた言語の組合せは？","choices":["コプト語とラテン語","ギリシア語とアラビア語","アラム語とギリシア語"],"answer":2,"hint":"3世紀のこの都市の言語環境を考えてみましょう。","explanation":"天井タイルにはアラム語とギリシア語の銘文が残る。異なる文字資料をあわせて建物を調べられる。","sourceUrl":"https://duraeuropos.artgallery.yale.edu/Synagogue","sourceLabel":"Yale University Art Gallery, Synagogue（天井タイルの説明）","sourceKey":"op_boss_samuel_0","category":"名士との特別論戦","speech":"次に、記された言葉に目を向けてほしい。"},{"id":"op-boss_samuel-q3","nodeId":"dura","level":3,"q":"アラム語銘文が示す、大きな増改築の時期は？","choices":["紀元前244/245年","紀元244/245年","紀元644/645年"],"answer":1,"hint":"アッダーと同時代の3世紀です。","explanation":"銘文によって増改築は紀元244/245年に位置づけられる。建物はそれ以前の住宅から発展した。","sourceUrl":"https://duraeuropos.artgallery.yale.edu/Synagogue","sourceLabel":"Yale University Art Gallery, Synagogue（建築段階と年代）","sourceKey":"op_boss_samuel_0","category":"名士との特別論戦","speech":"最後は、文字が伝える年月を読もう。"}],"scene":{"opening":"「サムエル、イェダヤの子だ。」\n\n集会所の近くで、長老は手にした書字板を置いた。\n\n「天井の文字も、壁の絵も、この場所を支えた人々の記憶につながっている。君は何に目を留めた？」","choices":[{"id":"assembly","label":"この建物について教えてください。","reply":"ここは、私たちが集まって祈り、言葉を交わす場所だ。ひとりの家だけでは担えないことを、共同体で支えている。","trust":1},{"id":"languages","label":"天井に、違う文字が書かれていますね。","reply":"アラム語を読む者も、ギリシア語を読む者もいる。文字をよく見れば、似たように見える名にも違いがある。急いで一つにまとめてはいけない。","trust":2},{"id":"names","label":"記された人の名を、確かめたいです。","reply":"誰の子で、どのような務めを担った者か。名のそばにある言葉も読んでほしい。書かれていないことまで、私たちの言葉にしてしまわぬようにな。","trust":1}],"closing":"では、建物と文字について三つ問おう。目の前にあるものを、丁寧に確かめてくれ。"},"zoneId":"dura","rank":"IV","level":8,"accolade":"共同体の記憶を読む者","type":"共同体と銘文","playerType":"図像","stance":"天井銘文の名・役職・言語・年代を読み、共同体の建物を考える。","theme":"シナゴーグの文字と記憶","preferred":[4,5],"sprite":"boss_samuel","portrait":"boss_samuel","encounterLabel":"特別論戦","shortName":"サムエル"}]);
HISTORICAL_BOSS_ART.mani="./assets/illustrations/7b17458f33a5f94bad43e43e28432c0574d3fca5d669f1fcf1d503abfe834542.webp";
HISTORICAL_BOSS_ART.samuel="./assets/illustrations/1adef58350a85c5ddb78d256e5569f7bb7c85c809fda457190261b094234935e.webp";
// V9_EXTRA_HISTORICAL_BOSSES_END

// V9_HISTORICAL_BOSSES_RUNTIME_START
function historicalBossShortName(boss){return boss?({boss_longinus:'ロンギノス',boss_dionysius:'ディオニュシオス',boss_anatolius:'アナトリオス',boss_mani:'マニ',boss_samuel:'サムエル'}[boss.id]||boss.name):'';}
function historicalBossLabel(boss){return boss?.encounterLabel||'特別論戦';}
function historicalBossForSpecies(id){return HISTORICAL_BOSSES.find(b=>b.speciesId===id)||null;}
function historicalBossForBattle(b){return b?.mode==='trainer'?historicalBossForSpecies(b.wildSpeciesId):null;}
function historicalBossReplay(b){const boss=historicalBossForBattle(b);return !!boss&&state.defeatedTrainers.includes(boss.trainerId);}
function registerHistoricalBossData(){
 for(const boss of HISTORICAL_BOSSES){
  const keys=boss.sources.map((s,i)=>{const key=boss.id+'_'+i;OPPONENT_SOURCES[key]=s;return key;});
  OPPONENT_PROFILES[boss.id]={name:boss.name,role:boss.role,sprite:boss.sprite,type:boss.type,period:boss.period,stance:boss.stance,intro:boss.intro,lines:boss.questions.map(q=>q.speech),sourceKeys:keys,historicalBoss:true,scope:boss.evidence+' 人物と活動地は史料に基づく。対面・台詞・勝敗・肖像は創作。3世紀の各人の活動期を描き、全員を同じ年に置いた復元ではない。'};
  SPECIES_OPPONENTS[boss.speciesId]=boss.id;
  OPTIONAL_OPPONENT_QUESTIONS[boss.id]=boss.questions;
 }
}
registerHistoricalBossData();
function historicalBossPosition(zone,boss){
 const seed=findSafeZoneSpawn(zone),dirs=[[1,0],[-1,0],[0,1],[0,-1]],flood=skip=>{
  const queue=[seed],seen=new Set([seed.x+','+seed.y]);
  for(let i=0;i<queue.length;i++)for(const[dx,dy]of dirs){const x=queue[i].x+dx,y=queue[i].y+dy,key=x+','+y;if(seen.has(key)||skip&&skip.x===x&&skip.y===y||isBlockedTile(zone,x,y))continue;seen.add(key);queue.push({x,y});}return seen;
 };
 const original=flood(null),occupied=[...zone.npcs,...zone.landmarks,zone.innDoor,zone.houseDoor,...(zone.specialDoors||[]),...(zone.districtDoors||[])].filter(Boolean),candidates=[];
 for(let y=2;y<GRID_H-2;y++)for(let x=2;x<GRID_W-2;x++){
  if(!original.has(x+','+y)||x===seed.x&&y===seed.y||gateDestination(zone,x,y)||!'.U'.includes(zone.grid[y][x]))continue;
  if(occupied.some(o=>Math.abs(o.x-x)+Math.abs(o.y-y)<2))continue;
  if(dirs.filter(([dx,dy])=>!isBlockedTile(zone,x+dx,y+dy)).length<3)continue;
  candidates.push({x,y,score:Math.abs(x-boss.preferred[0])+Math.abs(y-boss.preferred[1])});
 }
 return candidates.sort((a,b)=>a.score-b.score||a.y-b.y||a.x-b.x).find(p=>flood(p).size===original.size-1)||null;
}
function initHistoricalBosses(){
 for(const boss of HISTORICAL_BOSSES){
  DIALOGUE_SCENES[boss.id]=boss.scene;
  const adv=TYPE_ADVANTAGES[boss.playerType];if(adv&&!adv.includes(boss.type))adv.push(boss.type);
  if(!DEX_SPECIES.some(s=>s.id===boss.speciesId))DEX_SPECIES.push({dexNo:DEX_SPECIES.length+1,id:boss.speciesId,name:boss.name+'との対論記録',type:boss.playerType,baseHp:112,portrait:boss.portrait,origin:HISTORICAL_PLACES[boss.city]?.name||boss.city,enemyType:boss.type,desc:historicalBossLabel(boss)+'の初回達成記録。称号「'+boss.accolade+'」。'+boss.stance+' 人物は実在。対面・勝敗・肖像は創作。',moves:['apostolicTrad','gnosisDialectic','syriacExegesis','thomasPsalm'],sourceKey:'op_'+boss.id+'_0'});
  const zone=OVERWORLD_ZONES[boss.zoneId];if(!zone||zone.npcs.some(n=>n.id===boss.trainerId))continue;
  const point=historicalBossPosition(zone,boss);if(!point)throw Error('Historical boss has no safe position: '+boss.id);
  zone.npcs.push({id:boss.trainerId,role:'trainer',...(boss.id==='boss_mani'?{sprite:boss.sprite}:{}),speciesId:boss.speciesId,dialogueSceneId:boss.id,name:boss.id==='boss_mani'?'マニ（回想）':boss.name,line:boss.intro,x:point.x,y:point.y,lv:boss.level,range:0,voice:'Orus',historicalBoss:true});
 }
}
function preloadHistoricalBosses(){
 for(const boss of HISTORICAL_BOSSES){
  if(!HISTORICAL_BOSS_ART[boss.id.replace(/^boss_/,'')])continue;
  const im=new Image();loadedSpriteImgs[boss.sprite]={image:im,crop:[0,0,1,1]};
  im.onload=()=>{const portrait=characterPortraitUrl(boss.sprite);if(portrait)PORTRAITS[boss.portrait]=portrait;if(activeConversation?.descriptor.sceneId===boss.id)conversationDrawPortrait();};
  im.src=HISTORICAL_BOSS_ART[boss.id.replace(/^boss_/,'')];PORTRAITS[boss.portrait]=im.src;
 }
}
function finishHistoricalBoss(b,titleEl,descEl){
 const boss=historicalBossForBattle(b);if(!boss)return false;
 const first=!state.defeatedTrainers.includes(boss.trainerId);
 if(first){state.defeatedTrainers.push(boss.trainerId);if(!state.dexCaught.includes(boss.speciesId))state.dexCaught.push(boss.speciesId);state.items.potion+=1;}
 titleEl.textContent=first?historicalBossLabel(boss)+'を完遂 — '+boss.accolade:boss.name+'との再論を終えた';
 descEl.textContent=`${b.correctInBattle} / ${b.questions.length}問正解。${first?'称号「'+boss.accolade+'」と対論記録を獲得。携帯食を1つ受け取りました。':'対論記録と報酬は取得済みです。'} 人物の立場と史料を読み直すことができます。`;
 return true;
}
// V9_HISTORICAL_BOSSES_RUNTIME_END

function completeOpponentProfile(id){const p=OPPONENT_PROFILES[id];if(!p)return null;return {...p,id,sources:p.sourceKeys.map(k=>OPPONENT_SOURCES[k]||SOURCES[k]).filter(Boolean).map(s=>({title:s.title||s.label,url:s.url}))};}
function getOpponentProfile(b=state.battle){if(!b)return null;const id=(b.mode==='wild'||b.mode==='trainer')?SPECIES_OPPONENTS[b.wildSpeciesId]:b.nodeId;return completeOpponentProfile(id);}
function opponentSpeech(b,q){const p=getOpponentProfile(b);return q.id?.startsWith('op-')?q.speech:p?p.lines[b.currentIndex%p.lines.length]:q.speech;}
function openOpponentProfile(){const p=getOpponentProfile();if(!p)return;openDiscoveryCard({id:'opponent-'+p.id,title:p.name,description:p.stance+'\n\n'+p.intro,period:p.period,evidence:p.scope,sourceUrl:p.sources[0]?.url,sourceTitle:p.sources[0]?.title,sources:p.sources,kind:p.role,recorded:false,place:(NODES.find(n=>n.id===state.battle?.nodeId)||{}).name||'街道の出会い'});}
function applyOpponentIdentity(b){const p=getOpponentProfile(b);if(!p)return;const boss=historicalBossForBattle(b);if(boss){b.title=historicalBossLabel(boss)+' '+boss.rank+' — '+boss.theme;b.enemyLv=boss.level;}b.enemyName=p.name;b.enemyRole=p.role;b.enemyType=p.type;b.enemyPortrait=studyLiveSource(p.id)||(typeof characterPortraitUrl==='function'?characterPortraitUrl(p.sprite)||b.enemyPortrait:b.enemyPortrait);}
function initHistoricalOpponents(){
 for(const n of NODES){const p=OPPONENT_PROFILES[n.id];if(!p)continue;n.opponentName=p.name;n.opponentRole=p.role;n.enemyType=p.type;for(const q of n.questions)q.speech=p.lines[n.questions.indexOf(q)%p.lines.length];}
 for(const [type,ids]of Object.entries({'霊知':['ctesiphon','lycopolis','panopolis','pelusium'],'伝承':['kirkuk','dura','stoic'],'図像':['palmyra','elephantine','kellis','memphis'],'釈義':['narmouthis','alexandria','marcionite','valentinian'],'詩篇':['myoshormos']})){for(const id of ids){const t=OPPONENT_PROFILES[id].type;if(!TYPE_ADVANTAGES[type].includes(t))TYPE_ADVANTAGES[type].push(t);}}
 for(const [id,profile,portrait]of [['alex_marcionite','marcionite','sasanian'],['alex_valentinian','valentinian','philosopher'],['stoic_reader','stoic','philosopher']])if(!DEX_SPECIES.some(s=>s.id===id)){const p=OPPONENT_PROFILES[profile];DEX_SPECIES.push({dexNo:DEX_SPECIES.length+1,id,name:p.name+'の論点',type:profile==='stoic'?'伝承':'釈義',baseHp:102,portrait,origin:profile==='stoic'?'帝政期の哲学':'アレクサンドリア',enemyType:p.type,desc:p.stance+' '+p.scope,moves:['syriacExegesis','apostolicTrad','gnosisDialectic','thomasPsalm'],sourceKey:profile==='stoic'?'op_stoic':'op_christianAlex'});}
 for(const [k,s]of Object.entries(OPPONENT_SOURCES))SOURCES['op_'+k]={label:s.title,url:s.url};
 for(const z of Object.values(OVERWORLD_ZONES))for(const npc of z.npcs){const p=npc.role==='gym'?OPPONENT_PROFILES[npc.nodeId]:npc.role==='trainer'?OPPONENT_PROFILES[SPECIES_OPPONENTS[npc.speciesId]]:null;if(p){npc.name=p.name;npc.line=p.intro;}}
 const sy=OVERWORLD_ZONES.route_syria?.npcs.find(n=>n.id==='tr_syria_1');if(sy){sy.speciesId='stoic_reader';sy.name=OPPONENT_PROFILES.stoic.name;sy.line=OPPONENT_PROFILES.stoic.intro;}
 const z=OVERWORLD_ZONES.alexandria;
 for(const [sid,pid]of [['alex_marcionite','marcionite'],['alex_valentinian','valentinian']]){
  if(!z.wildPool.includes(sid))z.wildPool.push(sid);
  if(z.npcs.some(n=>n.id==='teacher_'+sid))continue;
  const candidates=[];
  for(let y=2;y<GRID_H-2;y++)for(let x=2;x<GRID_W-2;x++){
   if(isBlockedTile(z,x,y)||gateDestination(z,x,y)||!'.U'.includes(z.grid[y][x]))continue;
   const occupied=[...z.npcs,...z.landmarks,z.innDoor,z.houseDoor,...(z.specialDoors||[])].filter(Boolean);
   if(occupied.some(o=>Math.abs(o.x-x)+Math.abs(o.y-y)<2))continue;
   if([[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>!isBlockedTile(z,x+a,y+b)).length<3)continue;
   candidates.push({x,y,score:Math.abs(x-8)+Math.abs(y-6)});
  }
  const at=candidates.sort((a,b)=>a.score-b.score)[0];if(!at)continue;
  const p=OPPONENT_PROFILES[pid];z.npcs.push({id:'teacher_'+sid,role:'trainer',speciesId:sid,name:p.name,line:p.intro,x:at.x,y:at.y,lv:19,range:1,voice:'Orus'});
 }
 initHistoricalBosses();
 initCityBosses();
}

// VN_ENGINE_START
// Authored game dialogue. These are fictional encounters, never historical quotations.
// Historical background is supplied by the existing opponent/source profiles.
const DIALOGUE_SCENES = {
  ctesiphon: {
    opening: '西へ行く旅人か。……その荷の軽さなら、運んでいるのは品物より言葉らしい。君は、誰から何を託された？',
    choices: [
      {id:'tradition', label:'先に、あなたが受け継いできた教えを聞きたい。', reply:'私に先に話せと言うのか。よかろう。だが、長く伝わったというだけで、言葉の意味まで一つに定まるわけではない。君の師の言葉も、同じように丁寧に扱ってほしい。', trust:1, followup:'君は相手の話を待てるようだな。話し終える前に結論を決めない相手なら、私も時間を惜しまない。'},
      {id:'commission', label:'マニの教えを伝えながら、ここまで旅をしてきた。', reply:'務めを隠さないのはよい。ここでは私の考えと異なることもあるだろう。それでも、互いの言葉を確かめることはできる。君が何を知っているのか、聞かせてもらおう。', trust:0, followup:'信じるものが違っても、君が言ったことを勝手に言い換えるつもりはない。君にも同じことを望む。'},
      {id:'uncertainty', label:'託されたことは話せる。でも、まだ知らないことも多い。', reply:'……その答えは覚えておこう。知らぬことまで知っているふりをする者は、旅の初めから荷を重くする。分からぬ時は、そう言えばよい。そこから話を始めよう。', trust:2, followup:'問いに答えられなくても、君の務めが消えるわけではない。答えを探す姿勢まで手放さなければよいのだ。'}
    ],
    closing:'日が暮れるまで、もう少し付き合える。問いを交わすなら、ここで始めよう。'
  },
  kirkuk: {
    opening:'アッダー……その名を聞くと、別の伝承を思い出す者もいるだろう。名前だけで君のことを決めつけるのは、やめておこう。少し座っていくかい。',
    choices:[
      {id:'names',label:'似た名前の人を、どう見分けているの？',reply:'誰が、どの土地で、いつ語られたのかを聞き直すんだ。面倒に思えるだろう。でも、名前を取り違えると、その人の歩いた道まで奪ってしまう。',trust:2,followup:'君のことも、私の知っている物語へ無理に押し込まない。今日ここで交わした言葉として、覚えておくよ。'},
      {id:'introduce',label:'私自身のことを、私の言葉で話したい。',reply:'そうしてくれると助かる。教えの名を聞くより、君が何を大切にしているかを知りたい。私たちの考えが違っても、話を急いで閉じることはない。',trust:1,followup:'まだ同じ結論には届いていないね。それでも、最初より君の問いが分かるようになった。'},
      {id:'road',label:'旅を急いでいる。短く話してもらえる？',reply:'もちろん。旅人には旅人の都合がある。ただ、一つだけ。耳にした名前を、確かめずに次の町へ運ばないでほしい。それだけでも、ずいぶん違うから。',trust:0,followup:'急ぐ日のために、ゆっくり話せる日がある。次に会えたら、今日省いた話をしよう。'}
    ],closing:'話をもう少し確かめるなら、いくつか問いを出してもよいかな。'
  },
  dura:{
    opening:'入口で立ち止まっていたね。ここに集う者の中にも、初めはそうして様子を見ていた人がいる。君は、この部屋の何が気になった？',
    choices:[
      {id:'paintings',label:'壁に描かれたものを、近くで見たい。',reply:'どうぞ。文字だけで届かないことを、絵が伝える場合もある。ただ、見たものが何を意味するかは、急いで決めないでほしい。君にはどう見える？',trust:1,followup:'同じ壁を見ても、気づくところが違う。君の視線をたどると、私も見慣れた絵を見直すことになる。'},
      {id:'gathering',label:'ここに集まる人たちは、何を求めているの？',reply:'私一人が、皆の心の代わりに答えることはできないな。けれど、離れて暮らすより、一緒に言葉を聞きたいと思う人がいる。まず、その人たちの居場所として見てくれるとうれしい。',trust:2,followup:'君は建物だけでなく、そこにいる人を尋ねてくれた。それを、私は大切に受け取ったよ。'},
      {id:'speak',label:'私が伝えに来た教えも、聞いてほしい。',reply:'聞こう。ただし、私たちが最初から同じ考えだとは思わないでほしい。君にも、私にも、譲れない言葉がある。その違いを残したまま話そう。',trust:0,followup:'声を大きくしなくても、君の考えは届いている。今度は、私の疑問にも耳を貸してほしい。'}
    ],closing:'この街と、この部屋のことを、問いながら考えてみよう。'
  },
  palmyra:{
    opening:'その小さな札が気になるのか。大きな柱ばかり眺めて帰る旅人も多いが、君は足元を見るらしい。何だと思う？',
    choices:[
      {id:'banquet',label:'誰かが、宴に集まるためのもの？',reply:'祭祀の宴を考える手がかりになる札だ。小さいからといって、軽い意味しかないわけではない。席を共にすることを、人はよく覚えているものだよ。',trust:1,followup:'君にも、席を空けて待ってくれる人はいるか。旅を続けるなら、その人の顔を忘れないことだ。'},
      {id:'memory',label:'あなたには、どんな思い出があるの？',reply:'私の思い出まで尋ねるとはね。祭りの前は忙しくて、顔を合わせても挨拶が短くなる。ところが宴が始まると、皆が話をやめない。……神殿には、そういう人の時間もある。',trust:2,followup:'さっきの話は、札に書かれていることではない。私の話だ。その違いを覚えていてくれるなら、話した甲斐がある。'},
      {id:'doubt',label:'小さな札だけで、宴のことまで分かるの？',reply:'それだけですべてが分かる、と言ったつもりはない。よい疑問だ。ほかの遺物や文字と合わせて考えなければならない。疑うなら、何を確かめたいのかも示してくれ。',trust:0,followup:'君の疑問は不快ではない。私の説明を、ただ受け売りしないということだからね。'}
    ],closing:'では、街に残る手がかりを一つずつ確かめよう。'
  },
  myoshormos:{
    opening:'港を見に来たのか。にぎわっていた頃の話を求められることが多いが、静かな港にも見るべきものはある。何を探している？',
    choices:[
      {id:'records',label:'船や積荷の記録を見たい。',reply:'記録から始めるのはよい。海の向こうの話は、聞く者の願いで膨らみやすいからな。どこへ向かう船なのか、いつの記録なのか。そこを外さずに読もう。',trust:1,followup:'数字も地名も、書いた者にとっては仕事だった。大きな物語を作る前に、その手元を想像してみてほしい。'},
      {id:'quiet',label:'静かになった港を見るのは、寂しい？',reply:'……寂しい、とだけ言うと、残っているものに悪い気もする。君が立ち止まって見てくれたことは、うれしいよ。昔の賑わいだけが、この港のすべてではない。',trust:2,followup:'旅人が去ったあとも、こちらの暮らしは続く。君の話の中に、その余白を少し残しておいてくれ。'},
      {id:'route',label:'エジプトへの道を、はっきり教えてほしい。',reply:'道の名を挙げることはできる。だが、君が聞いた誰かの旅が本当にそこを通ったのか、それは別の話だ。分からない所まで線でつなぐつもりはない。',trust:0,followup:'曖昧な返事に聞こえるだろうな。それでも、確かでない道を確かだと言うより、君の役に立つと思っている。'}
    ],closing:'港の記録を読めるか、少し試してみよう。'
  },
  elephantine:{
    opening:'川ばかり見ていては、足を踏み外すぞ。ほら、こちらへ。水の高さを確かめるには、立つ場所も大切なのだ。',
    choices:[
      {id:'water',label:'水の高さから、何を読み取るの？',reply:'まずは、水がどこまで来ているかだ。簡単に聞こえるかもしれない。だが、その観察を飛ばして、いきなり意味を語り始める者は多い。目の前の目盛りを一緒に見よう。',trust:2,followup:'今日は私が指さした。次は、君が気づいた変化を教えてくれ。見張る目は、一人分より二人分の方がよい。'},
      {id:'gods',label:'この島の神々について聞かせてほしい。',reply:'クヌムの名だけで、この島の神域を言い尽くせるわけではない。サテトにも目を向けてほしい。土地の神々を、一つの名でまとめないことだ。',trust:1,followup:'違う土地から来た君が、それぞれの名を覚えようとしてくれる。それなら、こちらも君の呼ぶ名を聞こう。'},
      {id:'ownlight',label:'私は、水を見ていると光のことを考える。',reply:'君の目には、そう映るのだな。私はまず、水位と島の暮らしを考える。同じ川に別の問いを持つことはできるだろう。互いの問いを、取り違えないようにしよう。',trust:0,followup:'君の話を聞いてから、川面を見る時間が少し長くなった。私の仕事が変わるわけではないがね。'}
    ],closing:'島と川を見たところで、幾つか問いを交わそう。'
  },
  panopolis:{
    opening:'その器には触らないでくれ。……怒っているのではない。話に夢中になると、私の方が手元を忘れるのでね。君は器具に興味があるのか、それとも言葉の方か。',
    choices:[
      {id:'vessels',label:'まず、器具がどう働くかを知りたい。',reply:'よし。何を入れ、何を変えようとしているのか。器を見る時には、その順で考える。美しい説明ができても、器の働きを説明したことにはならないからな。',trust:2,followup:'君は手元を見てから問いを出す。話だけ先へ進む相手より、私は付き合いやすい。'},
      {id:'symbols',label:'「浄める」という言葉が気になる。',reply:'物について言っているのか、人のあり方をたとえているのか。それを確かめよう。同じ言葉があるからといって、同じ現象を指すとは限らない。',trust:1,followup:'たとえは、見えなかったものを見せることもある。ただし、見えた気分になっただけではないかと、私は時々自分を疑う。'},
      {id:'certainty',label:'結論だけを、先に教えてもらえる？',reply:'短い答えは作れる。だが、それでは君が次の器を見た時に困るだろう。少しだけ待ってくれ。何から結論が出たのかまで、一緒に見てほしい。',trust:0,followup:'待たせてしまったな。私は説明が長くなる。分からなくなったら、途中で止めてくれてかまわない。'}
    ],closing:'さて、言葉と器を取り違えずに考えられるか、試してみよう。'
  },
  lycopolis:{
    opening:'君の教えに、私は賛成しないかもしれない。それでも席を立たずに話せるか。……私は、まだ席を立っていない。',
    choices:[
      {id:'terms',label:'まず、互いの言葉の意味を確かめたい。',reply:'それなら話せる。「魂」と言って、同じものを思い浮かべているとは限らない。違いを見つけても、すぐ欠点と決めず、どこから来る違いなのかを考えよう。',trust:2,followup:'君と話すには、私も言葉を省けない。面倒ではあるが、その面倒を引き受ける価値はある。'},
      {id:'criticism',label:'私の考えの、どこに疑問を持った？',reply:'では、君が言っていないことまで君の説に加えないようにしよう。批判する相手の言葉を丁寧に扱うのも、批判する側の務めだ。',trust:1,followup:'君が逃げずに聞いたから、私も問い直したくなった。反対のままで、分かり合える部分は増やせるらしい。'},
      {id:'defend',label:'簡単に退くつもりはない。私の論拠を聞いて。',reply:'退けと言った覚えはないよ。守りたい考えがあるなら、言葉を尽くすとよい。ただ、強い口調と強い論拠は、同じではないことを忘れずに。',trust:0,followup:'君の熱意は分かった。今は少し息をつこう。急がなければ、見つかる言葉もある。'}
    ],closing:'では、問いを一つずつ置いていこう。'
  },
  kellis:{
    opening:'旅の砂がまだ衣に残っているね。神殿へ来たのか、それとも村の人に用があるのか。どちらにしても、少し日陰に入るといい。',
    choices:[
      {id:'temple',label:'トトゥの神殿を訪ねたい。',reply:'その名だけで話を終えず、タプシャイとネイトにも目を向けてほしい。遠くから来た人が、ここで大切にされている名を覚えて帰るのは、悪くないことだ。',trust:1,followup:'入口を通る時、足を少し緩めていたね。何を信じるかとは別に、他人の大切な場所を歩く作法はある。'},
      {id:'village',label:'神殿のことも、村の暮らしのことも知りたい。',reply:'それなら、神殿だけ見て帰らないことだ。家へ戻れば、人には家の用事がある。祈る時の顔だけで、その人の一日を知ったつもりにはなれないからね。',trust:2,followup:'君が村の人の話を覚えているなら、ここをただの通り道にはしなかったということだ。'},
      {id:'desert',label:'今は、次の道を教えてもらいたい。',reply:'道は案内できる。けれど、休める場所を見つけたら休むことだ。先を急ぐ事情があっても、体が同じ速さでついてくるとは限らない。',trust:0,followup:'また通るなら、顔を見せていくといい。長い話をする時間がなくても、無事だと分かれば十分だ。'}
    ],closing:'神殿と村の手がかりについて、君の考えを聞こう。'
  },
  narmouthis:{
    opening:'少し待って。今の一行を書き終えたい。……よし。何を尋ねに来た？　名前のことなら、呼ぶ言葉によって違って聞こえるかもしれない。',
    choices:[
      {id:'names',label:'レネヌテトとヘルムティスは、別の神なの？',reply:'レネヌテトを、ギリシア語ではヘルムティスと呼ぶ。名の形が違うからといって、すぐに別の存在と数えないことだ。どの言葉で呼ばれているか、確かめてみよう。',trust:1,followup:'君が名前を聞き直すのを、無知だとは思わない。知ったつもりで書き残すより、ずっとよい。'},
      {id:'writing',label:'書き終わるまで待つ。どんな仕事をしていたの？',reply:'待ってくれて助かる。途中で手を離すと、どこまで確かめたか分からなくなるからね。書くことは、言葉を並べるだけの仕事ではないんだ。',trust:2,followup:'君となら、黙っている時間も気まずくない。考えがまとまるまで待ってもらえると、言いにくい疑問も口にできる。'},
      {id:'building',label:'この神殿の話を、短く聞きたい。',reply:'短くするなら、古い中核と後から加わった部分を区別してほしい。同じ場所に立つ建物でも、積み重ねてきた時間は一つではない。',trust:0,followup:'短い説明で済ませた所は、歩いて見直すとよい。言葉を減らすほど、見落としが増えることもある。'}
    ],closing:'名前と建物をよく見たら、こちらの問いにも答えてみてほしい。'
  },
  memphis:{
    opening:'古い文字の前で、黙って立っていたね。読めるものを探していたのか、それとも、読めないことが気になったのか。',
    choices:[
      {id:'scripts',label:'文字が違えば、言葉も違うのだろうか。',reply:'必ずしもそうではない。同じ言語を別の文字で書くこともある。文字の形を数えることと、言語を数えることは分けて考えよう。',trust:1,followup:'君は、見た目の違いだけで線を引かなくなったね。古い文を読む時、その慎重さは頼りになる。'},
      {id:'admit',label:'ほとんど読めない。でも、知りたい。',reply:'それなら、読めない所をそのままにしておくことから始めよう。空白を想像で埋めるより、一文字を確かめる方が遠くへ進める時もある。',trust:2,followup:'最初に「読めない」と言った君を覚えている。分かったことを増やしても、その率直さは失わないでほしい。'},
      {id:'present',label:'今を生きる私たちに、古い碑文は何をくれる？',reply:'その問いには、人によって違う答えがあるだろう。私なら、今と昔を同じだと思わずに済む、と答える。受け継ぐことは、違いを消すことではない。',trust:0,followup:'君の問いは、古いものを守る理由を私にも聞き直させた。いつも読める側にいると、忘れる問いもある。'}
    ],closing:'では、文字と言葉と年代を、混ぜずに読んでみよう。'
  },
  pelusium:{
    opening:'君も港を眺めていたのか。私は、ひとつの眺めをひとつの時代と思い込まないようにしている。……景色を楽しむには、少々面倒な癖だね。',
    choices:[
      {id:'classify',label:'どこから考え始めればいい？',reply:'まず、何と何を比べているのかを決めよう。建物か、地名か、人の記録か。問いの対象を揃えるだけで、すれ違いが減ることもある。',trust:1,followup:'君が問いの形を整えてくれるので、私も答えを急がずに済む。話す相手の仕事は、聞くだけではないのだね。'},
      {id:'challenge',label:'分類を急ぎすぎて、見落とすことはない？',reply:'……あるだろうね。よい指摘だ。分けた箱の方が現物より大切になったら、本末転倒だ。私の分け方がおかしいと思ったら、遠慮なく言ってほしい。',trust:2,followup:'君に異議を言われてから、さっきの見方をもう一度考えた。賛成だけを集める旅にならずに済んだよ。'},
      {id:'impression',label:'私は、まず感じたことを大切にしたい。',reply:'感じたことを捨てる必要はない。ただ、それを他の人にも確かなこととして伝える時には、根拠が要る。感想から問いが生まれることもあるのだから。',trust:0,followup:'君が何に心を動かされたかは、君から聞かなければ分からない。そこまで分類で片づけるつもりはないよ。'}
    ],closing:'港の名と、そこに残るものについて、少し議論してみよう。'
  },
  alexandria:{
    opening:'ずいぶん遠くから来た顔をしている。答えを見つけてきたのか、それとも問いが増えたのか。どちらでも、ここに席はある。',
    choices:[
      {id:'questions',label:'問いの方が、増えた気がする。',reply:'それは、何も得なかったという意味ではないよ。最初には気づけなかった違いが見えるようになったのだろう。いちばん手放せなくなった問いを、一つ聞かせてくれ。',trust:2,followup:'君が旅の初めに何を思っていたか、私は知らない。けれど、今ここで考え込む君の言葉なら、丁寧に聞ける。'},
      {id:'origen',label:'オリゲネスの著作を、どう読んでいるの？',reply:'言葉をよく読み、比喩や議論の仕方にも目を向ける。ただ、私の解釈を、そのまま著者の言葉にしてはいけない。そこは君にも確かめてほしい。',trust:1,followup:'同じ文を挟んで向き合うと、相手の顔だけ見ていた時とは違う話ができる。君との議論も、そうなってきたね。'},
      {id:'mission',label:'私は、教えを伝えるためにここまで来た。',reply:'ならば、語ってほしい。私がすぐに受け入れるとは約束できないけれど、聞かずに退ける約束もしていない。君がこちらの疑問を聞いてくれるなら、話を続けよう。',trust:0,followup:'同じ答えを持ち帰る必要はない。ただ、今日の相手が何を言ったのかは、互いに取り違えずにいたいね。'}
    ],closing:'長い旅のあとに、もうひとつ対話を重ねよう。'
  },
  marcionite:{
    opening:'私の考えを聞きに来たのか。それとも、聞く前から返す言葉を決めているのか。……少し厳しい言い方だった。まず、君の方から話してくれ。',
    choices:[
      {id:'distinction',label:'創造者と善なる神を分ける、その考えを聞きたい。',reply:'私は、世界の創造者と、イエスが知らせた善なる神を区別して考える。似た言葉を使うからといって、君の教えと同じだとまとめられたくはない。違いから話そう。',trust:1,followup:'君は「同じだ」と急がなかった。そのおかげで、私も最初より言葉を選んで話せている。'},
      {id:'disagree',label:'賛成できない所もある。でも、あなたの言葉で理解したい。',reply:'それでよい。賛成してもらう前に、言っていないことを私の説に加えないでほしい。君がそう言ってくれたなら、こちらも君の考えを勝手に決めつけない。',trust:2,followup:'反対だと言われても、今は話を打ち切りたくならない。不思議だね。扱われ方で、聞ける言葉も変わるらしい。'},
      {id:'compare',label:'私の教えとの共通点から探してみたい。',reply:'共通点を探すことはできるだろう。ただ、似ている所を見つけても、違う所を置き去りにしないでくれ。それができるなら、一緒に比べてみよう。',trust:0,followup:'君が橋を架けようとしているのは分かった。こちら側の岸まで削って、つなげようとしないでくれればいい。'}
    ],closing:'では、何を同じとし、何を違うとするのか、問いを交わそう。'
  },
  valentinian:{
    opening:'物語を読み終えたあと、君はすぐに本を閉じるかい。それとも、まだそこに何か残っていると思うだろうか。私は、閉じるのが少し遅い方なんだ。',
    choices:[
      {id:'meaning',label:'書かれたことの奥に、どんな意味を探すの？',reply:'世界がどう始まり、救いをどう語るのか。そうした問いを、本文とともに考える。ただし、同じ系譜に連なる者でも考えは一様ではない。私の答えだけを全員の答えにしないでほしい。',trust:1,followup:'君に尋ねられると、自分だけでは通り過ぎる言葉で足が止まる。それは、悪くない読み方だと思う。'},
      {id:'limits',label:'深く読むほど、本文から離れてしまうことはない？',reply:'その恐れはあるね。だから、どの言葉からその意味を考えたのか、何度でも戻って示したい。私にそれを尋ね続けてくれるなら、君との話は大切になりそうだ。',trust:2,followup:'君が立ち止まらせてくれた場所を、あとで読み返した。問いかけられた言葉は、一人で読む時にも残るものだね。'},
      {id:'plain',label:'まずは、文が直接述べていることを読みたい。',reply:'もちろん。それを飛ばして、奥へ行ったことにはできない。君は表の言葉を確かめて、私はそこから考えた意味を話す。行き来しながら読めばよい。',trust:0,followup:'君と読むと、説明を省けなくなる。慣れた読み方を、誰かに分かる言葉で言い直すのは難しいね。'}
    ],closing:'物語と言葉の意味を、問いながら確かめてみよう。'
  },
  stoic:{
    opening:'何か急いで決めなければならないことでもあるのか。歩幅が大きい。……いや、見ただけで君の心まで分かったつもりになるのは、私の悪い癖だな。',
    choices:[
      {id:'judgement',label:'今、見たことと判断したことを分けたね。',reply:'気づいたか。印象が浮かぶことと、それを確かだと認めることは同じではない。私も気をつけてはいるが、今のように口が先へ出ることがある。',trust:1,followup:'私の言葉の誤りを、君は静かに指摘してくれた。次も、そうしてくれると助かる。'},
      {id:'worry',label:'実は、旅の先が気になっている。',reply:'そうか。ならば、まず何が分かっていて、何がまだ分からないのかを並べてみよう。気がかりを全部消すとは言えないが、ひとつずつ言葉にする相手にはなれる。',trust:2,followup:'君が気にしていたことを覚えている。答えがまだなくても、話を続けてよいのだよ。'},
      {id:'pace',label:'歩きながら考える方が、私には合っている。',reply:'それなら歩こう。落ち着いて考えることと、動かずにいることは同じではない。ただし、道の石には気をつけてくれ。議論の勝ち負けで転ばれては困る。',trust:0,followup:'君の歩幅にも慣れてきた。話す速さは違っても、一緒に考えることはできるらしい。'}
    ],closing:'道すがら、いくつか問いを交わしていこうか。'
  },
  innkeeper:{
    opening:'いらっしゃい。荷はそこへ置いていい。休むのか、少し話してから決めるのか。どちらでも、入口を塞いでいなければかまわないよ。',
    choices:[
      {id:'thanks',label:'迎えてくれてありがとう。少し腰を下ろしたい。',reply:'どうぞ。旅先では、座ってから気づく疲れもある。仲間もいるなら、様子を見ておいで。宿泊の相談は、そのあとでいい。',trust:1,followup:'さっきより肩の力が抜けたね。話をするなら、そのくらいの方が聞き取りやすい。'},
      {id:'work',label:'忙しそうだね。何か手伝えることはある？',reply:'気にかけてくれるのは助かる。書付の照合なら頼めるよ。宿泊の相談から仕事を選んでくれ。話だけで旅費が増えるわけではないが、働いた分はきちんと渡す。',trust:2,followup:'仕事を頼むなら、間違いを隠さない相手がいい。分からない所は、そのまま聞いてくれればいいから。'},
      {id:'price',label:'まず、宿泊料を教えてほしい。',reply:'この宿では、この土地の金貨一枚で仲間全員を休ませる。手持ちを見てから決めていい。相談しただけで、お金を取ったりはしないよ。',trust:0,followup:'遠慮して曖昧にするより、代金は最初に確かめた方がいい。君のそういう聞き方は嫌いではない。'}
    ],closing:'休むか、書付を手伝うか。宿泊の相談で決めよう。'
  },
  resident:{
    opening:'書簡を探しているのかい。ここには、急ぐ便りも、返事を待ち続けている便りもある。君は、誰かに言葉を届ける旅の途中なのかな。',
    choices:[
      {id:'letters',label:'待っている人のことを、考えることはある？',reply:'あるとも。受け取る人の顔は分からなくても、返事を待つ時間なら少し想像できる。だから、名前や行き先を急いで決めつけたくないんだ。',trust:2,followup:'君が手紙を見る目は、さっきより少し慎重になった。その慎重さを、差出人は喜ぶかもしれないね。'},
      {id:'help',label:'照合するものがあれば、見てみたい。',reply:'それなら、部屋の書付を調べてみてほしい。似た記述があっても、同じものと決めずに確かめるんだ。難しい所があれば、もう一度見直せばいい。',trust:1,followup:'答えを急がずに見直せる相手なら、書付を預ける方も安心できるよ。'},
      {id:'message',label:'私にも、伝えたい言葉がある。',reply:'聞かせてもらおう。ただ、伝えたいことと、相手が聞きたいことは違う時もある。返事を受け取る余地は、残しておくといい。',trust:0,followup:'言葉を届けるだけで旅が終わるわけではないのだね。返ってきた言葉を持ち帰るのも、君の仕事なのかもしれない。'}
    ],closing:'部屋の中は見ていってかまわない。書付を調べるなら、そこの机からどうぞ。'
  },
  healer:{
    opening:'旅人、少し足を止めてごらん。仲間の歩く速さは、そろっているかな。休む場所を探しているなら、宿の入口まで案内できる。',
    choices:[
      {id:'party',label:'仲間の様子を、もう一度見てみる。',reply:'そうするといい。自分が歩けるから、皆も歩けるとは限らないからね。宿では、一緒に旅する仲間を全員休ませられるよ。',trust:2,followup:'君が後ろを振り返ったのを見たよ。道の先を見ることと同じくらい、大事なこともある。'},
      {id:'inn',label:'宿はどこにあるの？',reply:'この街の宿へ案内しよう。中へ入るだけなら旅費は要らない。主人と話して、手持ちの金貨を確かめてから休むか決めればいい。',trust:1,followup:'場所を覚えておけば、疲れてから探し回らずに済む。旅の支度は、進むためだけのものではないんだ。'},
      {id:'continue',label:'まだ進めそうだ。もう少し街を見たい。',reply:'分かった。無理だと感じたら戻っておいで。休息は旅の失敗ではない。引き返すと決めるのにも、力が要るからね。',trust:0,followup:'また顔を見せてくれたね。今日は話すだけでもいい。休む必要があるかどうかは、君たちで決めておくれ。'}
    ],closing:'宿へ行くなら案内する。まだ歩くなら、足元に気をつけて。'
  },
  pattig:{
    opening:'アッダー、巻物のこちらの端を持ってくれ。師マニが西へ遣わすのは、教師の私と、司教の君だ。出立の前に、二人で読み合わせよう。',
    choices:[
      {id:'mission',label:'師は私たちにどんな務めを託したの？',reply:'師は私たちをローマの地へ遣わす。エジプトに至るまで教えを届けるのが務めだ。君が巻物を読み、私が聞こう。町に着いたら、今度は私たちが人の話を聞く番だ。',trust:1},
      {id:'unease',label:'「光」を初めて聞く人には、どう話そう？',reply:'光はどこにある、と尋ねられたら、君は何と答える？　私なら、この世界には闇と混じり合った光がある、と話すだろう。そこで一息ついて、相手の問いを待とう。',trust:2},
      {id:'ready',label:'出発の前に、確かめておくことは？',reply:'この町の『西方宣教の史料』を開こう。そこには派遣された者の名と務めがある。君の名のそばに、私の名も見つかるはずだ。',trust:0}
    ],closing:'巻物はここにあるよ、アッダー。どの話からもう一度読もうか。'
  },
  pattig_camp:{
    opening:'アッダー、この灯りをもう少し借りよう。私が東へ帰ったあとも、君が西で聞いた声を師に届けたい。どうすればいいだろう。',
    choices:[
      {id:'mission',label:'師への手紙には、何から書こう。',reply:'町の名を一つ、そこで出会った人を一人。それから、その人が何を尋ねたかを書いておくれ。師にも、その声が聞こえるように。',trust:1},
      {id:'unease',label:'一人で問いに答えられるだろうか。',reply:'私も、初めて人前で巻物を開いたときは手が震えたよ。答えに迷った問いは、そのまま手紙に書こう。東にいても、一緒に考えられる。',trust:2},
      {id:'ready',label:'約束しよう。西から便りを送るよ。',reply:'では、私が師のもとに戻ったら、君の手紙を声に出して読もう。私も知っている人が出てきたら、どんな顔で話す人か、師に教えよう。',trust:0}
    ]
  },
  sailor:{
    opening:'灯台を探していたのか。それとも、船を待っていたのか。初めてこの港に立つ人は、どちらの顔もするものだ。',
    choices:[
      {id:'harbours',label:'この街の港について教えてほしい。',reply:'ファロス島と本土をつなぐ堤道を見てごらん。海の港を考えるなら、その位置を見落とさないことだ。南の湖にも、港の顔がある。',trust:1,followup:'君は一度見ただけで分かった顔をしないね。場所を覚えるには、それくらいがいい。'},
      {id:'arrival',label:'長い旅をして、ようやくここまで来た。',reply:'それなら、少し立ち止まってもいい。着いた途端、次の行き先を考える人もいるが、今日の到着は今日だけだ。君が何を持って来たのか、落ち着いて確かめるといい。',trust:2,followup:'今度は、君がどんな町を見てきたのか聞かせてくれ。私はここにいながら、旅の続きを聞ける。'},
      {id:'busy',label:'人が多いね。静かに話せる場所はある？',reply:'港は落ち着かないだろう。書庫や読書室を探してみるのもいい。この街では、同じものを読んでも違う考えを語る人に会うからね。',trust:0,followup:'君には静かな場所が必要だったんだね。黙るためか、よく話すためか……どちらにしても、見つかるといい。'}
    ],closing:'街を歩いてみるといい。海から見るのとは、また違う顔がある。'
  },
  mani:{
    opening:'アッダー。パッティーグとともに、ローマの地へ向かいなさい。エジプトに至るまで教えを伝えるために。……出発の前に、話しておきたいことはあるか。',
    choices:[
      {id:'entrust',label:'その務めを引き受けます。',reply:'では、行きなさい。君が出会う人々には、それぞれの言葉と暮らしがある。こちらの言葉を届ける時にも、目の前の相手を見失わないように。',trust:1,followup:'君の決意は聞いた。今度は、旅の中で何を聞いたかを私に話してほしい。'},
      {id:'doubt',label:'伝わらなかった時、どうすればよいでしょう。',reply:'一度の言葉で、すべてが伝わるとは限らない。相手が何に戸惑い、何を問い返したのかを聞きなさい。問いを受け取ることも、君の旅に含まれている。',trust:2,followup:'出発する前にその問いを口にしたことを、私は覚えていよう。分からないことを隠したまま、遠くへ行く必要はない。'},
      {id:'light',label:'旅に出る前に、光について考えたい。',reply:'私たちが語る救いは、世界に混じり合った光の解放に関わる。君はそれを、別の教えを聞いてきた人にも伝えることになる。同じ言葉を使っても、同じ意味で届いたとは急いで決めないことだ。',trust:0,followup:'君自身がどのように受け止めたかも、話してよい。借りた言葉を繰り返す時と、自分で問い直す時の違いを、忘れないように。'}
    ],closing:'道の先には、まだ君の知らない人々がいる。パッティーグとともに、西へ向かいなさい。'
  },
  companion:{
    opening:'少し話そうか。道を歩いている間は、言いそびれることもあるから。',
    choices:[
      {id:'memory',label:'今日、心に残ったことを聞かせて。',reply:'私たちが立ち去った後も、あの街ではいつもの暮らしが続いていく。歩きながら、それを考えていた。旅の印だけを数えていると、会った人の顔を忘れてしまいそうでね。',trust:1,followup:'君の覚えている場面も聞きたい。同じ道を歩いても、同じものばかり見ていたわけではないだろう。'},
      {id:'listen',label:'今は、あなたの話を聞きたい。',reply:'……ありがとう。いつも旅の役に立つ話をしなければと思っていた。少し肩に力が入っていたようだ。こうして足を止める時間も、悪くないね。',trust:2,followup:'何も結論を出さずに話せる相手がいるのは、助かる。今度、君が話したくなった時は、私が聞こう。'},
      {id:'next',label:'次に向かう場所を考えよう。',reply:'そうだね。地図を見て、今通れる道から決めよう。気になる場所があるなら、君から言ってほしい。遠回りする理由があってもいい。',trust:0,followup:'行き先を決める前に話してくれてよかった。歩き始めてからでは、言い出しにくいこともあるからね。'}
    ],closing:'また話そう。先を急ぐ日にも、声はかけてくれ。'
  },
  adda:{
    opening:'焚き火のそばで荷を下ろす。今日交わした言葉が、まだ耳に残っている。……何から考え直そう。',
    choices:[
      {id:'voices',label:'会った人たちの声を思い返す。',reply:'同じ問いにも、返ってくる答えは違った。神殿を守る者、文字を書きつぐ者、港で働く者。その一人ひとりに話しかけた時のことを、手帳の余白に書き留める。',trust:1,followup:'覚えているのは、正しく答えた瞬間ばかりではない。言葉に詰まった時、待ってくれた人の表情も残っている。'},
      {id:'uncertain',label:'まだ答えの出ていない問いを書き留める。',reply:'すぐには答えられなかった問いを、一つずつ並べてみる。空白を無理に埋めず、もう一度訪ねたい相手の名を添えた。分からないことにも、次の一歩につながる場所がある。',trust:2,followup:'問いは出発した時より増えた。それでも、どこを確かめればよいかは少し見えてきた。'},
      {id:'depart',label:'明日の旅に向けて、気持ちを整える。',reply:'地図を開き、通ってきた道を指でたどる。遠い街の名だけを見ていた出発の日より、道の途中に思い出せる顔が増えている。地図を畳み、荷の紐を結び直した。',trust:0,followup:'急ぐ気持ちも、立ち止まりたい気持ちもある。明日は、歩き始める前に仲間と話そう。'}
    ],closing:'手帳を閉じる。火が小さく揺れて、また静かになった。'
  },
  guide:{
    opening:'歩きたい場所は決まったかい。それとも、この街に慣れるところから始めようか。',
    choices:[
      {id:'look',label:'ここで、最初に何を見ればいい？',reply:'目に留まった建物からでいい。近づいて案内を読んだら、周りの道や家も見てごらん。一つの場所を知ると、隣にあるものも気になってくる。',trust:1,followup:'戻ってきたら、何を見つけたか教えてくれ。初めて来た人に気づかされることもあるんだ。'},
      {id:'favourite',label:'あなたが好きな場所を教えて。',reply:'人が足を止めて、話し始める場所かな。見事な建物の前とは限らない。旅人とここに住む者が、ちょっと言葉を交わす……今のような場所だ。',trust:2,followup:'案内を頼まれたと思ったら、私の話を聞かれたね。少し意外だったが、うれしかったよ。'},
      {id:'wander',label:'まずは、自分で歩いてみたい。',reply:'それもいい。迷ったら近くの人に声をかけてごらん。通れない門や、入れる建物も、近くまで行けば確かめられる。',trust:0,followup:'自分で歩くと決めたんだったね。今度は、どの道を選んだか聞かせてほしい。'}
    ],closing:'いってらっしゃい。気になることができたら、また声をかけて。'
  },
  scribe:{
    opening:'その巻物を読む前に、少し待ってくれ。ここを書き終えたら……よし。何を探している？',
    choices:[
      {id:'text',label:'読む時に、何を大切にしている？',reply:'今読んでいる文字を、先回りして直さないことだ。分かったつもりで読むと、自分の期待した言葉に変わってしまう。妙に思える箇所ほど、もう一度目を戻す。',trust:1,followup:'君も気になるところを見つけたら教えてくれ。長く見ている私より、先に気づくかもしれない。'},
      {id:'work',label:'書き写す仕事は、疲れない？',reply:'疲れるとも。目も手も休めないわけにはいかない。よく分かる話ほど読み飛ばしそうになるから、そこがまた困る。……仕事そのものの話を聞かれるのは、久しぶりだな。',trust:2,followup:'さっきは少し休むきっかけになった。机に向かっていると、自分では区切りがつかない時がある。'},
      {id:'search',label:'探している文章がある。調べてみたい。',reply:'何についての文章か、まず教えてくれ。題名や人の名が分かれば、それも。似た話を見つけても、君の探しているものと同じかは確かめよう。',trust:0,followup:'急いで見つけたいのは分かる。候補をいくつか残しておこう。早く決めすぎるより、その方があとで助かる。'}
    ],closing:'必要なことは書き留めていくといい。読み終えたら、元の場所へ戻してくれ。'
  },
  merchant:{
    opening:'旅の途中か。欲しい物が決まっているなら聞こう。迷っているなら、少し見ていくといい。',
    choices:[
      {id:'journey',label:'旅人からは、どんな話を聞く？',reply:'道の話、天気の話、家に残した人の話。着いたばかりの時と、出ていく前とでは、同じ人でも話すことが違う。君は、いま何を話したい？',trust:1,followup:'品物の名より、顔を覚えている旅人もいるよ。また来た時に声が変わっていないと、ほっとする。'},
      {id:'care',label:'品物を扱う時、何に気を配っている？',reply:'見たところだけで決めつけないことだな。よく見るし、尋ねもする。こちらが分からないまま、客に分かった顔をするわけにはいかないからね。',trust:2,followup:'売る物のことより、扱い方を聞くんだね。そんなふうに見てくれる客には、こちらも丁寧に答えたくなる。'},
      {id:'browse',label:'今日は、見ているだけでもいい？',reply:'かまわないよ。旅の荷は増やしすぎない方がいい。気になる物があったら聞いてくれ。話をしたからといって、買わなければならないわけじゃない。',trust:0,followup:'まだ見ていたのか。急かすつもりはないよ。手持ちの物で足りるなら、それに越したことはない。'}
    ],closing:'よい旅を。荷も、足取りも、無理のないように。'
  }
};

// Local voices replace the opening and first branch for the 39 recurring-role NPCs.
// The invented personal experiences below are covered by the conversation fiction label.
const DIALOGUE_LOCAL_VOICES = {
  ctesiphon:{
    innkeeper:{opening:'長い旅から着いた顔だね。荷はほどけても、気持ちはまだ忙しそうだ。宿を探しているなら、ここで話を聞こう。',label:'遠くから着いた旅人には、何と声をかける？',reply:'大きなことは言わないよ。「よく来た」くらいだ。遠い土地の話をする人ほど、足元の疲れを忘れることがある。君も、急ぐ前に一度座っていくといい。',followup:'また会えたら、行き先の話より先に「よく戻った」と言いたいね。'},
    resident:{opening:'戸口で立ったままでは話しにくい。中へどうぞ。西から来たと聞いたが、誰かに伝えておきたいことはあるかい。',label:'ここを離れる時、何を覚えておきたい？',reply:'ティグリス川を見た日のことかな。毎日見ていたものほど、離れてから思い出すものだと思う。君にも、この街で覚えておきたい景色ができるといい。',followup:'旅をしてきた人と話すと、私も普段見ているものを見直すよ。'},
    healer:{opening:'まだこの街にいるうちに、荷と体の具合を確かめておこう。長い道を来たのだから。',label:'着いたばかりで、どこを確かめればいい？',reply:'地図と、仲間の様子だね。一人だけ元気でも、皆が同じ調子とは限らない。休むことに決めたら宿へ案内する。話してから決めても遅くはない。',followup:'君は自分の準備だけを聞いたわけではなかったんだね。それなら、仲間にも直接聞いてみよう。'}
  },
  kirkuk:{
    innkeeper:{opening:'ようこそ。名前を聞く前に顔をよく見ておこう。このあたりの話は、似た名が出てくるとすぐに混ざってしまうからね。',label:'旅人の名前は、よく覚えている？',reply:'名だけでは難しいよ。何を話したか、どんな顔で出ていったかと一緒に覚える。君なら……戸口で一度、振り返った人として覚えるかもしれないね。',followup:'次に来たら、名を言う前に少し待っておくれ。こちらから思い出してみたい。'},
    resident:{opening:'手紙を預ける相手を探していたのかい。違うなら、ここで少し話していくといい。人の名を聞くのは好きなんだ。',label:'同じ名前の人を、どう区別する？',reply:'その人が誰と会い、どこへ行ったのかも聞くよ。名前だけで分かったつもりになって、別の人の話をしていたことがある。それからは、少し余計に尋ねるようにしている。',followup:'君の名も、今日の話と一緒に覚えておこう。'},
    healer:{opening:'遠くの道の名を確かめていたのかい。歩き出す前に、この街で一息入れられる場所も覚えておこう。',label:'知らない街で、道を聞くのが苦手だ。',reply:'地名だけでなく、探しているものを言ってみるといい。宿なのか、人なのか、次の道なのか。分かったふりをせず、もう一度聞く方が歩きやすくなる。',followup:'今日ここで話したから、次は私には声をかけやすいだろう。それで一人分、楽になった。'}
  },
  dura:{
    innkeeper:{opening:'街を歩いてきたのかい。見る所が多くて、足が止まらなかっただろう。ここでは荷を下ろしてかまわない。',label:'いろいろな信仰の人が泊まるの？',reply:'この街には、異なる神々を敬う人々がいる。ここで話す時にも、同じ言葉を聞いて同じものを思っているとは限らない。私は、よく分からなければまず尋ねることにしているよ。',followup:'君も誰かの話を持って帰ってきたら、まずその人がどう言ったかを聞かせてほしい。'},
    resident:{opening:'壁の絵が気になったのかい。私は、誰かと同じ絵を見て、その人がどこを見ていたか聞くのが好きだ。',label:'絵を見る時、最初に何を見る？',reply:'人の手や、顔の向きかな。次に、隣に描かれたものを見る。意味がすぐに分からなくても、見えたことなら話せる。君はどこから見る？',followup:'その見方は、私はしていなかった。今度見る時に、思い出すよ。'},
    healer:{opening:'壁画を見て、建物を回って……思ったより歩いた顔だね。宿の場所を案内しようか。',label:'見たい場所が多くて、休み時が分からない。',reply:'気になった場所を手帳に残しておけば、一度に回らなくてもいい。戻る目当てがあった方が、歩いている時も落ち着くだろう。今日はどこが一番気になった？',followup:'その場所は忘れずに書いておこう。休んでから見れば、違う所にも目が向くかもしれない。'}
  },
  palmyra:{
    innkeeper:{opening:'砂を払ったら、こちらへ。旅の荷から、小さな物がころりと落ちることがある。大事な物ほどよく確かめてね。',label:'小さな物にも、旅の思い出が残る？',reply:'残るものだよ。この街の祭祀の宴には、小さな粘土の札が使われる。大きな建物だけでなく、人が手に取る物にも、その街の暮らしは表れる。',followup:'君が思い出す品は、どんな大きさだろう。人に見せるほど立派でなくてもいい。'},
    resident:{opening:'街の浮彫を見てきたかい。顔を見ていると、名だけでは分からない人の存在が近く感じられる。',label:'人を覚えておくなら、名前か、顔か。',reply:'どちらも欲しいね。顔を見ても、その人が誰だったか知らなければ気になる。名を知っていても、どんな表情をした人だったか考えてしまう。……欲張りかな。',followup:'君のことは、今こうして話した声も一緒に覚えておこう。'},
    healer:{opening:'日差しの中を歩いてきたんだね。立ったまま次の道を考える前に、ここで一度足を止めよう。',label:'旅の勢いを止めたくない。',reply:'休んだら勢いが消える、という気がするのかい。次にしたいことを一つ決めてから休むのはどうだろう。それなら、起きてから探し直さずにすむ。',followup:'決めたことは覚えているよ。休んでから、またその話をしよう。'}
  },
  myoshormos:{
    innkeeper:{opening:'静かな港だろう。昔の賑わいを思い浮かべて来たなら、少し驚いたかもしれないね。今日はどこまで歩くつもりだい。',label:'静かになった港を、どう感じている？',reply:'今ある景色を見てもらえたらと思う。昔の話だけを聞いて、今も同じだと思われると、ここにいる私たちの姿が抜けてしまうから。……君には、静けさも覚えて帰ってほしい。',followup:'話を聞いたあと、君が少し黙って海を見ていたのを覚えているよ。'},
    resident:{opening:'古い港の話を聞きに来たのかい。話せることはあるが、昔と今を一緒にしないで聞いてほしい。',label:'昔の話をするのは、寂しくない？',reply:'寂しい時もある。でも、昔を話すことと、今を見ないことは違う。君がここまで来て、今の様子も確かめてくれるなら、話す甲斐はあるよ。',followup:'次に誰かへ伝える時は、君がここで見たものも添えてくれ。'},
    healer:{opening:'港を見に来た旅人だね。ここから先の道を決めるなら、昔の賑わいを頼りにせず、今確かめられることから考えよう。',label:'思い描いた景色と違って、戸惑っている。',reply:'そういうこともあるよ。無理に期待どおりの場所だったことにしなくていい。まず少し落ち着いて、何が違ったのか話してみよう。道を選ぶのは、その後でもできる。',followup:'期待していたことを話してくれたので、何を探していたのか分かったよ。'}
  },
  elephantine:{
    innkeeper:{opening:'島を歩いてきたのかい。川を見ていると、休むつもりで止まったまま、ずいぶん時間が過ぎることがあるね。',label:'この島で、好きな景色は？',reply:'対岸を見てから、足元の島を振り返る時かな。近く見えても、同じ場所ではない。旅人が地図を開いて確かめていると、つい声をかけたくなるよ。',followup:'君が好きだと言った景色も、あとで見てみよう。'},
    resident:{opening:'水の高さを見ていたのかい。この島では、川を見ることと暮らしのことが、あまり遠く離れていない。',label:'川を見る時、何が気になる？',reply:'昨日とどこが違うか、と考える。旅人は初めて見る景色だけれど、ここに住む者は見慣れた景色の変化を探す。君の見方も聞いてみたいな。',followup:'君が最初に気づいた所を聞いて、私ももう一度川を見たくなった。'},
    healer:{opening:'島と対岸を地図で確かめておこう。休む場所を探しているなら、遠くを見渡す前に、ここの宿へ行けるよ。',label:'地図の上では、近く見えたんだけれど。',reply:'紙の上の距離と、歩く時の感じは違うね。まず今いるのが島のどこなのかを確かめよう。行き先が決まっていても、足元の場所が分かると安心できる。',followup:'今度地図を開く時は、君から今いる場所を示してみてくれ。'}
  },
  panopolis:{
    innkeeper:{opening:'何か考えながら歩いていたね。ここへ来る学者も、話の途中で急に黙ることがある。続きを考えていたのかい。',label:'難しい話をする旅人には、どう付き合う？',reply:'分からない言葉が出たら、すぐ聞くよ。聞き返すと、相手も少し考え直すことがある。宿の主人相手だからと、いい加減な説明で済ませてもらっては困るからね。',followup:'君なら、さっきの話を私にどう説明する？　急がず聞くよ。'},
    resident:{opening:'器具を眺めるのが好きなのかい。私は、使い方を知ると形の見え方まで変わるのが面白いと思う。',label:'形だけを見て、分かった気になっていた。',reply:'私もよくあるよ。細い口が付いているだけで、勝手に使い道を考えてしまう。実際にどう働くのかを聞いて、初めて気づくことがある。',followup:'君がどう思ったのかも聞かせてくれ。間違えた予想でも、話してみると面白い。'},
    healer:{opening:'目を細めたままだね。書かれたものをじっと読んでいたのかい。次を読む前に、少し場所を変えよう。',label:'読み終わるまで、休みたくない。',reply:'続きを見失いそうなのかな。今の箇所を覚えておけば、あとから戻れるよ。休む前に一言だけ書き留めておくと、考え直すきっかけにもなる。',followup:'その一言は、今も同じ意味に思えるかい。休んでから読み直した感想も聞きたい。'}
  },
  lycopolis:{
    innkeeper:{opening:'議論の帰りかな。まだ返す言葉を考えている顔だ。部屋の相談でも、話の続きでも、聞こう。',label:'言い返せなかったことが、気になっている。',reply:'言葉は、相手と別れた後に浮かぶこともあるね。今度会った時に聞けばいい。宿の戸をくぐるたびに、今日の結論まで出しておく必要はないよ。',followup:'次に話す言葉を、ここで試してみてもいい。私に分からない所は、遠慮なく聞き返すよ。'},
    resident:{opening:'話し相手を探していたのかい。私は難しい議論には詳しくないが、聞いていて分からない所なら言えるよ。',label:'分からないと言ってもらえると、助かる。',reply:'それなら、気兼ねなく聞ける。分かった顔をされると、話す方も先へ進んでしまうだろう。私が立ち止まったら、一緒に少し戻ってほしい。',followup:'さっきより話が分かってきた。君も、私がどこで迷ったのか分かってくれたようだね。'},
    healer:{opening:'考え事をしながら歩いていると、帰り道を通り過ぎることもある。宿へ行くつもりなら、ここで一度立ち止まろう。',label:'休んでいる間も、考えてしまいそうだ。',reply:'考えることまで無理にやめなくていい。ただ、次に誰へ何を聞くかを一つ決めておくと、同じ所を回り続けずにすむかもしれない。',followup:'聞きたい相手は決まったかい。その人に会う前に、少し体を休めていこう。'}
  },
  kellis:{
    innkeeper:{opening:'砂の道を越えてきたんだね。村に着いたのに、まだ歩く速さが旅のままだ。ここでは少しゆっくりしていい。',label:'旅人が来ると、村の様子は変わる？',reply:'話が一つ増えるね。ここで暮らす者にはいつものことでも、君には初めてのことがある。逆に、君が当たり前に思っている話を、こちらが聞きたくなる。',followup:'今度は、君の「いつもの場所」の話も聞かせてくれ。'},
    resident:{opening:'遠くから来たと聞いたよ。立派な話を用意しなくていい。ここでは、毎日のことから話そう。',label:'何気ない暮らしの話を、聞かせてほしい。',reply:'誰が何を持っていくか、誰へ言葉を預けるか。小さな用事でも、相手の顔を思い浮かべながら決めるよ。旅の話にも、そういう人のつながりがあるだろう。',followup:'君の話に出てきた人を、少し身近に感じるようになった。名前だけでなく、様子まで聞けたからかな。'},
    healer:{opening:'オアシスまでよく来たね。次の行き先を決める前に、この村で休める場所を確かめておこう。',label:'着いた途端、ほっとした。',reply:'それなら、急いで次の旅人の顔に戻らなくてもいい。村を少し歩くか、宿へ入るか。今は、ここに着いた自分の調子から決めてみよう。',followup:'最初に会った時より、足取りがゆっくりになったね。話しかけやすくなったよ。'}
  },
  narmouthis:{
    innkeeper:{opening:'神域を見てきたのかい。古い建物の話を聞いていると、今日がずいぶん短く感じられるね。',label:'古いものを見た後、妙な気持ちになる。',reply:'自分より前からある物に会うと、そう感じることはあるね。けれど、今日そこへ行ったのは君だ。どこが気になったか、君の言葉で聞かせてほしい。',followup:'君が見てきた所を聞いて、私も見慣れたものを確かめ直したくなった。'},
    resident:{opening:'ヘルムティスという名を聞いて来たのかい。レネヌテトのギリシア語の名だよ。名前の違いに、初めは戸惑うかもしれない。',label:'名前が変わると、別の存在に思えてしまう。',reply:'そう見えることもあるね。まず、その名を誰がどの言葉で使っているのかを聞いてみるといい。一つにまとめる前にも、別々だと決める前にも、確かめることがある。',followup:'君は名前を覚えるだけでなく、その使われ方を聞いてくれた。それがうれしいよ。'},
    healer:{opening:'神殿を回っていると、足元を見るのを忘れがちだね。休む場所を探しているなら、こちらで案内しよう。',label:'まだ見落とした場所がありそうだ。',reply:'気になる場所を数え始めると、終わらなくなるね。今日は確かめたことを一つ、手帳に残してから休んではどうだろう。見落としだけで一日を終えなくていい。',followup:'確かめたことを聞かせてくれたので、今日の君の歩みが少し分かったよ。'}
  },
  memphis:{
    innkeeper:{opening:'街を見て、墓域まで気になり始めた顔だね。メンフィスとサッカラを、歩く時まで一つにしないようにね。',label:'地図を見るほど、行きたい場所が増える。',reply:'一日で全部を自分のものにしようとすると、ひとつひとつが薄くなることもあるよ。今日は何を見て、何をあとに残すか。宿で話しながら決めてもいい。',followup:'あとに残した場所があるなら、それはまた歩く楽しみになるね。'},
    resident:{opening:'碑文の文字を見ていたのかい。形の違いばかり気になって、同じ言葉が書かれている場合を見落とすことがあるね。',label:'文字が違えば、言葉も違うと思っていた。',reply:'私も、初めはそう思っていた。けれど文字の種類と、書かれた言語は分けて考える必要がある。今度は形を数えるだけでなく、何語なのかも尋ねてみよう。',followup:'一度思い込んだことを話してくれると、こちらも間違えた時のことを言いやすい。'},
    healer:{opening:'街と墓域、両方を回るつもりかい。どこへ向かうにしても、今の仲間の様子を見てから決めよう。',label:'自分だけ先を急いでいたかもしれない。',reply:'そう気づいたなら、今から声をかけられるよ。何も言わずについて来る相手にも、聞けば話したいことがあるかもしれない。宿へ向かうかどうかも、一緒に考えてみよう。',followup:'仲間と話す時間を取ったんだね。旅の進み方は、速さだけでは決まらないと思うよ。'}
  },
  pelusium:{
    innkeeper:{opening:'道の続きが気になる頃だね。門の方へ目が行っている。でも、まずはここで今夜のことを決めようか。',label:'先の街ばかり考えてしまう。',reply:'目当てがあるのはいいことだよ。ただ、この街で会った人の話も一つ持っていってほしい。君にとって通り道でも、ここで暮らしている人には毎日の場所だからね。',followup:'この話を覚えていてくれたなら、私も旅の途中に少し混ぜてもらえたね。'},
    resident:{opening:'劇場の話を聞いてきたのかい。同じ街の建物でも、いつからあるのかは一つずつ違うんだね。',label:'景色を一度に覚えようとしていた。',reply:'私も、人に説明しようとすると全部まとめて言ってしまう。あとで「あれはいつのことだったか」と迷うんだ。まず気になった建物を一つ選んで話す方が、伝わりやすいかもしれない。',followup:'今日は一つの建物の話から、ずいぶん長く話せたね。'},
    healer:{opening:'次の道へ向かう前に、少し呼び止めたかった。先を見ている時ほど、いま疲れていることに気づきにくいからね。',label:'目的地が近づくと、急ぎたくなる。',reply:'よく分かるよ。あと少し、と思うと歩幅が変わる。それでも、着いてから何をしたいか考えてごらん。その時に話を聞ける余裕も、残しておきたいだろう。',followup:'到着したら誰と話したいのか、君が教えてくれたのを覚えている。'}
  },
  alexandria:{
    innkeeper:{opening:'長い旅の終わりか、それとも始まりか。アレクサンドリアに着いた旅人は、どちらとも言えない顔をすることがあるね。',label:'着いたら、少し気が抜けてしまった。',reply:'荷を下ろしたからこそ気づく疲れもあるよ。すぐ次の務めを考えなくてもいい。今日どこに着いたのか、それだけを確かめる時間を取っておいで。',followup:'最初に戸口へ来た時より、周りを見る余裕ができたようだね。'},
    resident:{opening:'港から来たのかい。海から見た街と、道を歩いて見た街では、ずいぶん印象が違うだろう。',label:'着いた時の景色を、忘れたくない。',reply:'それなら、今のうちに誰かへ話しておくといい。何が見え、何を考えたのか。私は君と同じ道から来たわけではないから、聞く楽しみがある。',followup:'君が話してくれた到着の景色を、私はここで聞いた声と一緒に覚えているよ。'},
    healer:{opening:'港を見上げたまま歩いていなかったかい。ここまで来たのだから、街の人と話せるくらいには休んでいこう。',label:'会ってみたい人が、たくさんいる。',reply:'それはよい到着だね。一度に皆と話そうとせず、まず一人を選んでみるといい。誰の言葉を最初に聞くか、少し迷う時間も楽しんでおいで。',followup:'最初に誰と話したのか、また聞かせてくれ。この街が君にどう見えたか、知りたい。'}
  }
};

function authoredDialogueScene(descriptor){
  const base=DIALOGUE_SCENES[descriptor.sceneId];
  if(!base)return null;
  const zone=descriptor.zone||{};
  const rawCity=zone.parentCity||zone.cityNodeId||zone.id||'';
  const city=String(rawCity).replace(/^(?:inn|house)_/,'');
  const local=DIALOGUE_LOCAL_VOICES[city]?.[descriptor.sceneId];
  if(!local)return base;
  return {...base,opening:local.opening,choices:base.choices.map((choice,index)=>index?choice:{...choice,label:local.label,reply:local.reply,followup:local.followup})};
}
let activeConversation=null,conversationFrame=0,conversationReturnFocus=null;
const conversationLogLimit=60;
function conversationElement(id){return document.getElementById(id);}
function conversationSceneId(npc,zone){
 if(npc.dialogueSceneId&&Object.prototype.hasOwnProperty.call(DIALOGUE_SCENES,npc.dialogueSceneId))return npc.dialogueSceneId;
 if(npc.id==='npc_pattig'||npc.speciesId==='mar_pattig')return 'pattig';
 if(npc.id==='npc_alex_sailor')return 'sailor';
 if(npc.role==='gym'&&OPPONENT_PROFILES[npc.nodeId])return npc.nodeId;
 if(npc.role==='trainer'&&SPECIES_OPPONENTS[npc.speciesId])return SPECIES_OPPONENTS[npc.speciesId];
 if(npc.role==='househost')return 'resident';
 if(['innkeeper','healer'].includes(npc.role))return npc.role;
 return 'resident';
}
function conversationNpcDescriptor(npc,zone){
 if(!npc||npc.role==='chest')return null;
 const sceneId=conversationSceneId(npc,zone),profile=completeOpponentProfile(sceneId);
 return {person:npc.id==='npc_pattig'?'companion:mar_pattig':'npc:'+npc.id,sceneId,npc,zone,
  name:npc.id==='npc_pattig'?'パッティーグ':npc.id==='npc_alex_sailor'?'港の水夫':profile?.name||npc.name,
  role:npc.id==='npc_pattig'?'西方宣教の教師':profile?.role||({healer:'旅人を迎える案内人',innkeeper:'旅人の宿の主人',househost:'書簡を預かる家人',talk:'旅先の出会い'}[npc.role]||'旅先の出会い'),
  sprite:profile?.sprite||npc.sprite||'pattig',profile,
  place:zone.title?.replace(/^\d+\.\s*/, '')||'旅の途中',opening:npc.line||'',sourceKey:npc.sourceKey};
}
function conversationCompanionDescriptor(speciesId){
 const starter=starterCompanionDescriptor(speciesId);if(starter)return starter;
 if(speciesId==='mar_pattig')return {
  person:'camp:mar_pattig',sceneId:'pattig_camp',name:'パッティーグ',role:'西方宣教の教師',
  sprite:'pattig',place:'旅立ちの夜の記憶',sourceKey:'adda',recollection:true,
  recollectionCaption:'パッティーグの東帰とアッダーの書簡を伝える宣教史にもとづく、創作の対話です。'
 };
 if(speciesId==='mar_adda')return {person:'companion:mar_adda',sceneId:'adda',name:'アッダー',role:'心の声',sprite:'adda',place:'旅の記憶',sourceKey:'adda',opening:'ここまでの出会いを振り返る。次に誰の言葉を、どう受け止めるべきだろう。',reflection:true};
 return null;
}
function conversationManiDescriptor(){return {person:'mani',sceneId:'mani',name:'マニ',role:'任命の場面を振り返る',sprite:'boss_mani',place:'出発の記憶',sourceKey:'adda',opening:'西へ向かう旅の前に、あなたは師の言葉を胸に刻む。この対話は宣教伝承に着想を得た創作です。',recollection:true};}
function conversationPersonDescriptor(person){
 if(person==='camp:mar_pattig')return conversationCompanionDescriptor('mar_pattig');
 // Previously the camp repeated the town scene, and both used this save key.
 if(person==='companion:mar_pattig')person='npc:npc_pattig';
 if(person==='mani')return conversationManiDescriptor();
 if(person.startsWith('companion:'))return conversationCompanionDescriptor(person.slice(10));
 if(person.startsWith('opponent:')){const id=person.slice(9);if(!Object.prototype.hasOwnProperty.call(OPPONENT_PROFILES,id))return null;const p=completeOpponentProfile(id);return p?{person,sceneId:id,name:p.name,role:p.role,sprite:p.sprite,profile:p,opening:p.intro,place:'論戦の前に'}:null;}
 if(person.startsWith('npc:'))for(const z of [...Object.values(OVERWORLD_ZONES),...Object.values(INTERIOR_ZONES)]){const n=z.npcs?.find(n=>'npc:'+n.id===person&&n.role!=='chest');if(n)return conversationNpcDescriptor(n,z);}
 return null;
}
function conversationScene(descriptor){
 if(descriptor.starterId&&STARTER_CONVERSATIONS[descriptor.starterId])return STARTER_CONVERSATIONS[descriptor.starterId];
 const scene=typeof authoredDialogueScene==='function'?authoredDialogueScene(descriptor):DIALOGUE_SCENES[descriptor.sceneId];
 if(scene&&Array.isArray(scene.choices)&&scene.choices.length>=2)return scene;
 return {opening:descriptor.opening||'旅の途中で交わす言葉にも、耳を傾けてほしい。',choices:[
  {id:'listen',label:'あなたの話を、詳しく聞かせてください',reply:descriptor.opening||'まず相手の話を聞くところから始めよう。',trust:1},
  {id:'ask',label:'何を大切にしているのですか',reply:descriptor.profile?.stance||'旅人も町の者も、互いに顔を覚えて、言葉を交わせることだ。急ぐ旅でも、それだけは忘れたくない。',trust:2},
  {id:'reflect',label:'自分の考えと比べながら聞きたい',reply:'すぐに同じ考えにならなくてもよい。どこが違うのかを言葉にできれば、次の話ができる。',trust:1}
 ],closing:'あなたの問いを覚えています。続きを、また聞かせてください。'};
}
function normaliseConversationSave(raw,st){
 st.dialogueInstant=raw.dialogueInstant===true;
 const seen=new Set();st.dialogueChoices=[];
 // The expanded world contains more than 1,200 valid topics. Validate against its actual scenes.
 const people=new Map();
 for(const row of Array.isArray(raw.dialogueChoices)?raw.dialogueChoices:[]){
  if(!row||typeof row.person!=='string'||typeof row.choice!=='string'||row.person.length>100||row.choice.length>60)continue;
  if(!people.has(row.person)){
   const d=conversationPersonDescriptor(row.person);
   people.set(row.person,d&&(!d.starterId||d.starterId===st.starterCompanion)
    ? {person:d.person,choices:new Set(conversationScene(d).choices.map(c=>c.id))} : null);
  }
  const person=people.get(row.person);
  if(!person?.choices.has(row.choice))continue;
  const key=person.person+'|'+row.choice;if(seen.has(key))continue;
  seen.add(key);st.dialogueChoices.push({person:person.person,choice:row.choice});
 }
}
function conversationTrust(descriptor){
 const choices=conversationScene(descriptor).choices,seen=new Set((state.dialogueChoices||[]).filter(c=>c.person===descriptor.person).map(c=>c.choice));
 return Math.min(6,choices.reduce((sum,c)=>sum+(seen.has(c.id)?Math.max(0,Math.min(2,Number(c.trust)||0)):0),0));
}
function conversationMaximumTrust(descriptor){return Math.min(6,conversationScene(descriptor).choices.reduce((sum,c)=>sum+Math.max(0,Math.min(2,Number(c.trust)||0)),0));}
function conversationRelationship(value,reflection=false){return reflection?(value>=3?'考えがまとまってきた':value?'旅を振り返る':'思いをたどる'):value>=3?'言葉が通じ合う':value?'互いを知る':'初めての対話';}
function conversationCoverage(){return [...Object.values(OVERWORLD_ZONES),...Object.values(INTERIOR_ZONES)].flatMap(z=>(z.npcs||[]).filter(n=>n.role!=='chest').map(n=>{const d=conversationNpcDescriptor(n,z);return {zone:z.id,id:n.id,role:n.role,person:d.person,scene:d.sceneId,choices:conversationScene(d).choices.length};}));}
function conversationIsOpen(){return !!activeConversation&&!conversationElement('conversationModal').classList.contains('hidden');}
function conversationInstant(){return state.dialogueInstant||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;}
function conversationAppend(speaker,text,kind='speech'){
 if(!activeConversation)return;
 activeConversation.log.push({speaker:String(speaker).slice(0,80),text:String(text).slice(0,500),kind});
 if(activeConversation.log.length>conversationLogLimit)activeConversation.log.splice(0,activeConversation.log.length-conversationLogLimit);
}
function conversationRenderTrust(){
 const a=activeConversation;if(!a)return;
 const value=conversationTrust(a.descriptor),max=conversationMaximumTrust(a.descriptor);
 conversationElement('conversationTrust').textContent=(a.descriptor.reflection?'省察':'信頼')+' '+value+' / '+max;
 conversationElement('conversationRelationship').textContent=conversationRelationship(value,a.descriptor.reflection);
 conversationElement('conversationTrustFill').style.width=(max?value/max*100:0)+'%';
 conversationElement('conversationTrustTrack').setAttribute('aria-label',(a.descriptor.reflection?'省察':'信頼度')+' '+value+'、最大 '+max);
}
function conversationDrawPortrait(){
 if(!activeConversation)return;
 const canvas=conversationElement('conversationPortrait'),ctx=canvas?.getContext('2d');if(!ctx)return;
 const w=canvas.width=560,h=canvas.height=780;ctx.clearRect(0,0,w,h);
 const {sceneId,npc}=activeConversation.descriptor;
 if(sceneId==='mani'||sceneId==='boss_mani'||npc?.id==='npc_mani'){
  const mani=document.getElementById('starterManiPortrait');
  if(mani.complete&&mani.naturalWidth){ctx.drawImage(mani,0,0,w,h);return;}
  if(!mani.complete)mani.addEventListener('load',conversationDrawPortrait,{once:true});
 }
 const sprite=loadedSpriteImgs[activeConversation.descriptor.sprite]||loadedSpriteImgs.pattig||loadedSpriteImgs.adda;
 if(!sprite?.image?.complete||!sprite.image.naturalWidth)return;
 const im=sprite.image,r=sprite.crop;if(!r)return;
 const sw=r[2]*im.naturalWidth,sh=r[3]*im.naturalHeight,dh=h*.94,dw=sw/sh*dh;
 ctx.drawImage(im,r[0]*im.naturalWidth,r[1]*im.naturalHeight,sw,sh,(w-dw)/2,h-dh,dw,dh);
}
function conversationRenderChoices(){
 const a=activeConversation;if(!a)return;
 const box=conversationElement('conversationChoices'),seen=new Set((state.dialogueChoices||[]).filter(c=>c.person===a.descriptor.person).map(c=>c.choice));
 box.classList.toggle('hidden',a.typing||a.phase!=='choices');
 const mainChoices=a.scene.choices.slice(0,a.scene.mainChoiceCount||3);
 box.innerHTML=mainChoices.map((c,i)=>{
  const heard=seen.has(c.id);
  const giftStatus=c.mealGift?(heard?'受け取り済み':LIGHT_MEAL.canReceive(c.mealGift)?'':'持ち物がいっぱい'):'';
  const status=giftStatus||(heard?'会話済み':'');
  return `<button type="button" class="conversationChoice" data-action="conversation-choice" data-choice="${escapeHTML(c.id)}"${giftStatus?' disabled':''}><span class="conversationChoiceNumber" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${escapeHTML(c.label)}</span>${status?`<small>${status}</small>`:''}</button>`;
 }).join('');
 const next=conversationElement('conversationContinue');next.classList.toggle('hidden',a.typing||a.phase!=='reply');
 conversationElement('conversationCue').textContent=a.typing?'タップ / Enter で全文を表示':a.phase==='reply'?'話を続けるには「ほかの話をする」':`返答を選んでください（1〜${mainChoices.length}キーでも選択）`;
 conversationElement('conversationTextButton').setAttribute('aria-label',a.typing?'台詞を全文表示':a.phase==='reply'?'ほかの話をする':'返答の選択肢へ');
}
function conversationFinishTyping(){
 const a=activeConversation;if(!a)return;
 cancelAnimationFrame(conversationFrame);conversationFrame=0;a.typing=false;
 conversationElement('conversationText').textContent=a.fullText;
 if(a.greetingPending){
  a.greetingPending=false;
  if(FIELD_RULES.rewardReading('greeting:'+a.descriptor.person, false))conversationElement('conversationChange').textContent='初めて聞いた話　知識ポイント +1';
 }
 conversationRenderChoices();
}
function conversationSay(text,phase='choices',speaker){
 const a=activeConversation;if(!a)return;
 if(phase==='reply')a.greetingPending=false;
 cancelAnimationFrame(conversationFrame);a.phase=phase;a.fullText=String(text).slice(0,600);a.started=performance.now();a.typing=!conversationInstant();
 conversationElement('conversationFlow').scrollTop=0;
 const name=speaker||a.descriptor.name;
 conversationElement('conversationSpeaker').textContent=name;
 conversationElement('conversationText').textContent=a.typing?'':a.fullText;
 // Screen readers receive one complete sentence, never the typewriter's glyph stream.
 conversationElement('conversationAnnouncement').textContent=name+'。'+a.fullText;
 conversationAppend(name,a.fullText);
 if(!a.typing){conversationFinishTyping();return;}
 conversationRenderChoices();
 const current=a;function tick(now){if(activeConversation!==current||!current.typing)return;const count=Math.floor((now-current.started)/24)+1;conversationElement('conversationText').textContent=Array.from(current.fullText).slice(0,count).join('');if(count>=Array.from(current.fullText).length){conversationFinishTyping();return;}conversationFrame=requestAnimationFrame(tick);}
 conversationFrame=requestAnimationFrame(tick);
}
function conversationServiceFor(descriptor){
 const {npc,zone}=descriptor;if(!npc)return null;
 if(npc.role==='healer')return {label:'宿に案内してもらう',run:()=>enterInterior('inn',zone.cityNodeId||zone.parentCity||zone.id)};
 if(npc.role==='innkeeper')return {label:'宿泊・旅費について相談する',run:()=>openInn()};
 if(npc.role==='househost')return {label:state.houseCompleted.includes(zone.parentCity)?'書付の照合を振り返る':state.houseAccepted.includes(zone.parentCity)?'依頼の続きを確認する':'書付の照合を引き受ける',within:true,run:()=>{
  const city=zone.parentCity;if(!state.houseAccepted.includes(city))state.houseAccepted.push(city);
  const done=state.houseCompleted.includes(city);conversationSay(done?'書付はすべて揃いました。旅の連絡を引き受けてくださり、ありがとう。':'受取書・書簡の控え・宛先帳の三つを照合してください。この部屋の卓と棚を調べ、内容を確かめましょう。照合が済めば、共同体の旅費として金貨1枚をお渡しします。','reply');
  renderInteriorHud();saveState();
 }};
 if(npc.role==='gym')return {label:state.clearedNodes.includes(npc.nodeId)?'都市ボスと再戦する':'都市ボスに挑む — 全4問',run:()=>{sfxEncounter();triggerFlashAndStartBattle(()=>startNodeBattle(npc.nodeId));}};
 const boss=historicalBossForSpecies(npc.speciesId);
 if(boss)return {label:state.defeatedTrainers.includes(boss.trainerId)?'三つの問いを再読する（報酬取得済み）':historicalBossLabel(boss)+(boss.id==='boss_mani'?'を受ける — 全3問':'に挑む — 全3問'),run:()=>{sfxEncounter();triggerFlashAndStartBattle(()=>startWildOrTrainerBattle(boss.speciesId,boss.level,'trainer',boss.name,boss.trainerId,'Orus'));}};
 if(npc.role==='trainer'&&!state.defeatedTrainers.includes(npc.id))return {label:'論戦に進む',run:()=>{sfxEncounter();triggerFlashAndStartBattle(()=>startWildOrTrainerBattle(npc.speciesId,npc.lv||8,'trainer',npc.name,npc.id,npc.voice));}};
 return null;
}
function openConversation(descriptor,options={}){
 if(!descriptor)return false;
 haltNavigation();stopCurrentSpeech();
 conversationReturnFocus=document.activeElement;
 conversationElement('campMenuModal').classList.add('hidden');
 conversationElement('fieldDialogueBoxWrap').classList.add('hidden');
 const scene=conversationScene(descriptor),service=options.service===undefined?conversationServiceFor(descriptor):options.service;
 activeConversation={descriptor,scene,service,phase:'choices',greetingPending:true,typing:false,fullText:'',log:[],history:false};
 conversationElement('conversationModal').classList.remove('hidden');
 conversationElement('conversationMain').classList.remove('hidden');conversationElement('conversationHistory').classList.add('hidden');
 const historicalBoss=HISTORICAL_BOSSES.find(b=>b.id===descriptor.sceneId);
 // Keep full names in the speech and source profile; fit the portrait nameplate.
 conversationElement('conversationName').textContent=historicalBoss?historicalBossShortName(historicalBoss):descriptor.name;
 conversationElement('conversationRole').textContent=historicalBoss?historicalBossLabel(historicalBoss)+' '+historicalBoss.rank+' ｜ '+descriptor.role:descriptor.role;
 const cityBoss=renderCityBossBrief(descriptor);
 if(cityBoss)conversationElement('conversationRole').textContent='都市ボス '+cityBoss.number+' ｜ '+descriptor.role;
 conversationElement('conversationPlace').textContent=descriptor.place;
 conversationElement('conversationCaption').textContent=historicalBoss?(historicalBoss.fictional?'創作の人物／問いと解説は史料に基づく。'+historicalBoss.period:'実在の人物／対面・台詞・肖像は創作。'+historicalBoss.period):descriptor.recollection?(descriptor.recollectionCaption||'任命の記憶をたどる創作の対話'):descriptor.reflection?'アッダーの内面を描く創作の独白':'人物像・会話・信頼度はゲーム用の創作です';
 conversationElement('conversationInstant').setAttribute('aria-pressed',String(!!state.dialogueInstant));
 conversationElement('conversationInstant').textContent=state.dialogueInstant?'全文表示：入':'全文表示：切';
 conversationElement('conversationHistoryBtn').setAttribute('aria-expanded','false');
 conversationElement('conversationHistoryBtn').textContent='履歴';conversationElement('conversationChange').textContent='';conversationElement('conversationFlow').scrollTop=0;
 conversationElement('conversationAction').classList.toggle('hidden',!service);
 conversationElement('conversationAction').textContent=service?.label||'';
 conversationElement('conversationSource').textContent=descriptor.profile?'相手の立場を読む':'背景の史料を読む';
 conversationElement('conversationClose').textContent=options.closeLabel||'会話を終える';
 conversationRenderTrust();conversationDrawPortrait();
 const trust=conversationTrust(descriptor),seen=(state.dialogueChoices||[]).some(c=>c.person===descriptor.person);
 let opening=scene.opening||descriptor.opening;
 if(seen&&!descriptor.reflection&&!descriptor.recollection)opening=trust>=3?(scene.closing||'あなたの問いを覚えています。また言葉を交わしましょう。')+'\n\n'+opening:'また会いましたね。続きを話しましょう。\n\n'+opening;
 if(descriptor.reflection&&trust>=3)opening='話を聞き、問いを重ねるうちに、自分の考えも少しずつ形になってきた。\n\n'+opening;
 conversationSay(opening);conversationElement('conversationTextButton').focus({preventScroll:true});return true;
}
function openNpcConversation(npc,zone=getCurrentZone()){return openConversation(conversationNpcDescriptor(npc,zone));}
function openCompanionTalk(speciesId){if(starterBySpecies(speciesId)&&getStarterCompanion()?.speciesId!==speciesId)return false;return openConversation(conversationCompanionDescriptor(speciesId));}
function openManiConversation(){return openConversation(conversationManiDescriptor());}
function openBattleConversation(){
 const b=state.battle;if(!b||b.finished||b.answeredCurrent||b.currentIndex!==0)return false;
 const profile=getOpponentProfile(b);if(!profile)return false;
 let descriptor;
 if(b.mode==='node')for(const z of Object.values(OVERWORLD_ZONES)){const n=z.npcs.find(n=>n.role==='gym'&&n.nodeId===b.nodeId);if(n){descriptor=conversationNpcDescriptor(n,z);break;}}
 if(b.trainerId)for(const z of Object.values(OVERWORLD_ZONES)){const n=z.npcs.find(n=>n.id===b.trainerId);if(n){descriptor=conversationNpcDescriptor(n,z);break;}}
 descriptor=descriptor||conversationPersonDescriptor('opponent:'+profile.id);
 return openConversation(descriptor,{service:null,closeLabel:'論戦に戻る'});
}
function conversationChoose(id){
 const a=activeConversation;if(!a||a.typing||a.phase!=='choices'||a.history)return false;
 const choice=a.scene.choices.find(c=>c.id===id);if(!choice)return false;
 const prior=conversationTrust(a.descriptor);state.dialogueChoices=state.dialogueChoices||[];
 const repeated=state.dialogueChoices.some(c=>c.person===a.descriptor.person&&c.choice===id);
 if(choice.mealGift && (repeated || !LIGHT_MEAL.canReceive(choice.mealGift)))return false;
 if(!repeated)state.dialogueChoices.push({person:a.descriptor.person,choice:id});
 conversationAppend(a.descriptor.reflection?'自問':'アッダー',choice.label,'choice');
 const value=conversationTrust(a.descriptor),delta=value-prior;
 conversationElement('conversationChange').textContent=delta>0?(a.descriptor.reflection?'省察':'信頼')+' +'+delta:repeated?'以前に交わした話です':'';
 if(choice.mealGift){
  LIGHT_MEAL.give(choice.mealGift,1);
  conversationElement('conversationChange').textContent=LIGHT_MEAL.FOOD[choice.mealGift].portion+'を受け取った';
 }
 conversationRenderTrust();
 const text=choice.reply+(choice.followup&&value>=3?'\n\n'+choice.followup:'');conversationSay(text,'reply');
 sfxSelect();saveState();conversationElement('conversationTextButton').focus({preventScroll:true});return true;
}
function conversationContinue(){
 const a=activeConversation;if(!a)return;
 if(a.typing){conversationFinishTyping();return;}
 if(a.phase==='reply'){
  a.phase='choices';conversationElement('conversationChange').textContent='';conversationRenderChoices();
 }
 if(a.phase==='choices')conversationElement('conversationChoices').querySelector('[data-action="conversation-choice"]')?.focus({preventScroll:true});
}
function conversationHistoryToggle(show){
 const a=activeConversation;if(!a)return;conversationFinishTyping();a.history=show===undefined?!a.history:!!show;
 conversationElement('conversationMain').classList.toggle('hidden',a.history);conversationElement('conversationHistory').classList.toggle('hidden',!a.history);
 conversationElement('conversationHistoryBtn').setAttribute('aria-expanded',String(a.history));
 conversationElement('conversationHistoryBtn').textContent=a.history?'会話へ戻る':'履歴';
 if(a.history){conversationRenderHistory();conversationElement('conversationHistoryTitle').focus({preventScroll:true});}
 else conversationElement('conversationTextButton').focus({preventScroll:true});
}
function conversationRenderHistory(){
 const a=activeConversation;if(!a)return;
 conversationElement('conversationLog').innerHTML=a.log.length?a.log.map(line=>`<article class="conversationLogEntry ${line.kind==='choice'?'isChoice':''}"><h3>${escapeHTML(line.speaker)}</h3><p>${escapeHTML(line.text).replace(/\n/g,'<br>')}</p></article>`).join(''):'<p class="conversationEmpty">履歴を消去しました。ここから先の会話を記録します。</p>';
}
function conversationReadSource(){
 const a=activeConversation;if(!a)return;conversationFinishTyping();const d=a.descriptor,p=d.profile;
 if(d.person==='companion:mar_pattig'||d.person==='camp:mar_pattig'){
  openDiscoveryCard({...pattigSourceCard(),recorded:true,nextStep:'閉じると、パッティーグとの会話に戻ります。'});
  conversationElement('discoveryJournalBtn').classList.add('hidden');
  conversationElement('discoveryContinueBtn').textContent='会話に戻る';return;
 }
 let s=SOURCES[d.sourceKey];if(!s&&d.zone){const z=OVERWORLD_ZONES[d.zone.parentCity||d.zone.cityNodeId||d.zone.id];s=SOURCES[z?.landmarks?.find(l=>SOURCES[l.sourceKey])?.sourceKey];}
 const studyId=p?'opponent-'+p.id:d.person==='mani'?'opponent-boss_mani':d.person.startsWith('companion:')?'dex-'+d.person.slice(10):d.npc?.speciesId?'dex-'+d.npc.speciesId:'';
 const personPortrait=!studyRowFor(studyId)?document.getElementById('conversationPortrait')?.toDataURL('image/webp'):null;
 openDiscoveryCard({id:'conversation-'+d.person,readingId:p?'opponent-'+p.id:undefined,studyId,personPortrait,title:p?p.name+' — 立場と史料':d.name+' — 物語の背景',description:p?p.stance+'\n\n'+p.intro:d.recollection?'マニによる西方宣教とアッダーの活動について、伝承を確認します。対話の具体的な言葉は創作です。':d.reflection?'アッダーの西方宣教をめぐる伝承を読みます。心の声は創作です。':'この人物の会話はゲームのために作られています。背景となる土地や宣教史は、下記の資料と区別しながら読めます。',period:p?.period||'各史料の成立年代を参照',evidence:p?.scope||'人物の口調・個別の行動・信頼度は創作です。出典が対話そのものを記録しているわけではありません。',sourceUrl:p?.sources[0]?.url||s?.url,sourceTitle:p?.sources[0]?.title||s?.label,sources:p?.sources||[],kind:p?.role||'物語と史料',recorded:false,place:d.place,nextStep:'閉じると、進行中の会話に戻ります。'});
 conversationElement('discoveryContinueBtn').textContent='会話に戻る';
}
function closeConversation(focus=true){
 if(!activeConversation)return;cancelAnimationFrame(conversationFrame);conversationFrame=0;stopCurrentSpeech();
 activeConversation=null;conversationElement('conversationModal').classList.add('hidden');
 if(focus&&conversationReturnFocus?.isConnected)conversationReturnFocus.focus({preventScroll:true});
 conversationReturnFocus=null;
}
function conversationAction(action,button){
 if(!action.startsWith('conversation-'))return false;
 if(!conversationIsOpen())return true;
 if(action==='conversation-close')closeConversation();
 else if(action==='conversation-next'||action==='conversation-continue')conversationContinue();
 else if(action==='conversation-choice')conversationChoose(button.dataset.choice);
 else if(action==='conversation-history')conversationHistoryToggle();
 else if(action==='conversation-clear-history'){activeConversation.log=[];conversationRenderHistory();}
 else if(action==='conversation-instant'){state.dialogueInstant=!state.dialogueInstant;conversationElement('conversationInstant').textContent=state.dialogueInstant?'全文表示：入':'全文表示：切';conversationElement('conversationInstant').setAttribute('aria-pressed',String(state.dialogueInstant));if(state.dialogueInstant)conversationFinishTyping();saveState();}
 else if(action==='conversation-source')conversationReadSource();
 else if(action==='conversation-service'){
  const service=activeConversation.service;if(service){if(!service.within)closeConversation(false);service.run();}
 }
 return true;
}
function conversationKey(e){
 if(!conversationIsOpen())return false;
 if(e.key==='Escape'){e.preventDefault();if(activeConversation.history)conversationHistoryToggle(false);else closeConversation();return true;}
 if(e.altKey||e.ctrlKey||e.metaKey||activeConversation.history)return true;
 if(/^[1-9]$/.test(e.key)&&!activeConversation.typing&&activeConversation.phase==='choices'){
  const choices=conversationElement('conversationChoices').querySelectorAll('[data-action="conversation-choice"]');
  const choice=choices[Number(e.key)-1];
  if(choice&&!choice.disabled&&choice.getClientRects().length){
   e.preventDefault();if(!e.repeat)choice.click();
  }
  return true;
 }
 if(e.key==='Enter'||e.key===' '){
  if(e.repeat){e.preventDefault();return true;}
  if(activeConversation.typing){
   e.preventDefault();conversationFinishTyping();
   if(activeConversation.phase==='choices'&&e.target===conversationElement('conversationTextButton'))conversationContinue();
   return true;
  }
  if(!e.target?.closest?.('button,a,input,select,textarea')){e.preventDefault();conversationContinue();}
 }
 return true;
}
document.addEventListener('characters-ready',conversationDrawPortrait);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&activeConversation?.typing)conversationFinishTyping();});
// VN_ENGINE_END

// Learning progression and robust, compact checkpoints.
const SAVE_SCHEMA=3;
const QUESTION_INDEX=Object.fromEntries([...NODES.flatMap(n=>n.questions),...Object.values(OPTIONAL_OPPONENT_QUESTIONS).flat()].map(q=>[q.id,q]));
let storageMessage='',storageReady=false,releaseFieldControls=()=>{},encounterGeneration=0;
function numberIn(n,lo,hi,fallback){return typeof n==='number'&&Number.isFinite(n)?Math.max(lo,Math.min(hi,Math.floor(n))):fallback;}
function currentLearningOrder(){return (NODES.find(n=>!state.clearedNodes.includes(n.id))||NODES[NODES.length-1]).order;}
function questionPool(order=currentLearningOrder()) {return NODES.filter(n=>n.order<=order).flatMap(n=>n.questions);}
function shuffleArray(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function hintCost(b=state.battle){return (b?.questions[b.currentIndex]?.level||1)===1?0:state.starterCompanion==='blue'?6:12;}
function haltNavigation(){releaseFieldControls();if(queuedWalkTimer){clearInterval(queuedWalkTimer);queuedWalkTimer=null;}encounterGeneration++;encounterPending=false;}
function saveStatus(){
 const el=document.getElementById('saveStatus');if(el)el.textContent=storageFutureGuard?FUTURE_SAVE_MESSAGE:[storageNotice,storageMessage||'進行はこのブラウザに自動保存されます'].filter(Boolean).join(' ');
 const resume=document.getElementById('resumeBattleBtn');if(resume)resume.classList.toggle('hidden',!state.battle||state.battle.finished);
 const review=document.getElementById('reviewMistakesBtn');if(review){const count=(state.missedQuestions||[]).length;review.disabled=!count;review.textContent=`間違えた問題を復習（${count}問）`;}
}
function packBattle(b){
 if(!b||b.finished)return null;
 const copy={...b};delete copy.enemyPortrait;delete copy.lastResultHeadline;delete copy.lastResultParts;delete copy.lastResultPartsFor;
 copy.questions=b.questions.map(q=>({id:q.id,choices:q.choices,answer:q.answer}));
 return copy;
}
function packSave(portable=false){
 const copy={...state,persistentPlay:mhPersist.snapshot(),schemaVersion:SAVE_SCHEMA,savedAt:Date.now(),battle:packBattle(state.battle)};
 delete copy.userGeminiKey;delete copy.tryCanvasGeminiProxy;
 return copy;
}
function normaliseBattle(raw,st){
 if(!raw||!['node','wild','trainer','practice','review'].includes(raw.mode)||!Array.isArray(raw.questions)||!raw.questions.length||raw.questions.length>5)return null;
 if(new Set(raw.questions.map(q=>q?.id)).size!==raw.questions.length)return null;
 const qs=[];
 for(const item of raw.questions){const q=QUESTION_INDEX[item?.id];if(!q||!Array.isArray(item.choices))return null;
  const matches=bank=>bank&&item.choices.length===bank.choices.length&&new Set(item.choices).size===bank.choices.length&&item.choices.every(x=>bank.choices.includes(x));
  const legacy=LEGACY_CITY_QUESTION_CHOICES[item.id],trusted=matches(q)?q:matches(legacy)?legacy:null;if(!trusted)return null;
  const answer=item.choices.indexOf(trusted.choices[trusted.answer]);if(item.answer!==answer)return null;qs.push({...q,choices:item.choices.slice(),answer});}
 const node=NODES.find(n=>n.id===raw.nodeId),sp=DEX_SPECIES.find(s=>s.id===raw.wildSpeciesId);
 const boss=historicalBossForSpecies(raw.wildSpeciesId),bossNpc=HISTORICAL_BOSSES.find(b=>b.trainerId===raw.trainerId);
 if((boss||bossNpc)&&(!boss||boss!==bossNpc||raw.mode!=='trainer'||raw.nodeId!==boss.city||qs.length!==3||qs.some((q,i)=>q.id!==boss.questions[i].id)))return null;
 if(raw.mode==='node'){
  if(!node||qs.some(q=>q.nodeId!==node.id))return null;
  const legacyThree=qs.length===3&&qs.every(q=>node.questions.slice(0,3).some(original=>original.id===q.id));
  if(qs.length!==cityBossQuestionCount(node)&&!legacyThree)return null;
 }
 const b={mode:raw.mode,nodeId:node?.id||null,trainerId:null,wildSpeciesId:null,
  enemyMaxHp:numberIn(raw.enemyMaxHp,1,2000,156),enemyHp:0,questions:qs,currentIndex:numberIn(raw.currentIndex,0,qs.length-1,0),selectedMoveIdx:numberIn(raw.selectedMoveIdx,0,st.party[0].moves.length-1,0),activeMenu:['moves','skills','bag','party'].includes(raw.activeMenu)?raw.activeMenu:'moves',answeredCurrent:raw.answeredCurrent===true,hiddenChoiceIndices:[],hintShown:raw.hintShown===true,ardahangBoost:raw.ardahangBoost===true,correctInBattle:numberIn(raw.correctInBattle,0,qs.length,0),finished:false};
 if(raw.mode==='wild'||raw.mode==='trainer'){
  const zones=Object.values(OVERWORLD_ZONES);
  const savedZone=zones.find(z=>z.id===raw.encounterZoneId);
  const isTrainer=n=>n.id===raw.trainerId&&n.role==='trainer';
  const trainerZone=raw.mode==='trainer'&&raw.trainerId?
   (savedZone?.npcs.some(isTrainer)?savedZone:zones.find(z=>z.npcs.some(isTrainer))):null;
  const trainer=trainerZone?.npcs.find(isTrainer);
  const species=sp||DEX_SPECIES.find(s=>s.id===trainer?.speciesId)||DEX_SPECIES[4];
  // Legacy checkpoints only stored the field name in the wild encounter title.
  const zone=savedZone||trainerZone||
   (raw.mode==='wild'&&zones.find(z=>raw.title==='旅の論戦 — '+z.title.split('（')[0]))||
   resolveGameZone(st.zoneId);
  b.encounterZoneId=zone.id;b.nodeId=zone.cityNodeId||node?.id||null;
  b.wildSpeciesId=species.id;b.trainerId=trainer?.id||null;
  Object.assign(b,encounterOpponent(raw.mode,zone,species,numberIn(raw.enemyLv,1,60,trainer?.lv||8),trainer?.name,boss?'Orus':trainer?.voice));
 }else if(raw.mode==='node'){
  Object.assign(b,{title:`${node.order}. ${node.name} — ${node.opponentName}`,enemyName:node.opponentName,enemyRole:node.opponentRole,
   enemyType:node.enemyType,enemyLv:node.gymLv,enemyPortrait:node.portrait,voicePersona:node.voicePersona||'Charon'});
 }else{
  Object.assign(b,practiceOpponent(raw.mode));
 }
 b.enemyHp=numberIn(raw.enemyHp,0,b.enemyMaxHp,b.enemyMaxHp);
 const q=qs[b.currentIndex];b.hiddenChoiceIndices=Array.isArray(raw.hiddenChoiceIndices)?[...new Set(raw.hiddenChoiceIndices)].filter(i=>Number.isInteger(i)&&i>=0&&i<q.choices.length&&i!==q.answer).slice(0,Math.max(0,q.choices.length-2)):[];
 if(b.answeredCurrent){if(!Number.isInteger(raw.selectedChoice)||raw.selectedChoice<0||raw.selectedChoice>=q.choices.length)return null;b.selectedChoice=raw.selectedChoice;b.lastResultHeadline=b.selectedChoice===q.answer?'✓ 正解！ 解説を確認して次へ進もう。':'もう一度、根拠を確認しよう。';}
 applyOpponentIdentity(b);
 return b;
}
function normaliseSave(raw){
 if(!raw||typeof raw!=='object'||!Array.isArray(raw.party)||!raw.party.length)throw Error('save-format');
 if(raw.schemaVersion>SAVE_SCHEMA)throw Error('save-newer');
 const st=createInitialState();
 st.party=raw.party.slice(0,6).flatMap(m=>{
  if(!m||!DEX_SPECIES.some(sp=>sp.id===m.speciesId))return[];
  const fresh=buildMember(m.speciesId,numberIn(m.lv,1,99,5));fresh.hp=numberIn(m.hp,0,fresh.maxHp,fresh.maxHp);fresh.exp=numberIn(m.exp,0,fresh.nextExp-1,0);
  fresh.moves=fresh.moves.map(slot=>({...slot,pp:numberIn(m.moves?.find?.(v=>v.id===slot.id)?.pp,0,slot.maxPp,slot.maxPp)}));return[fresh];});
 if(!st.party.length)throw Error('save-party');
 for(const key of ['stepsTaken','totalAnswered','totalCorrect','currentStreak','maxStreak','lightParticles','almsCharges'])st[key]=numberIn(raw[key],0,999999,st[key]);
 if (typeof raw.maniGuidance?.key === 'string' && raw.maniGuidance.key.length <= 160) {
  st.maniGuidance = {key:raw.maniGuidance.key, step:numberIn(raw.maniGuidance.step,0,st.stepsTaken,0)};
 }
 st.totalCorrect=Math.min(st.totalCorrect,st.totalAnswered);st.currentStreak=Math.min(st.currentStreak,st.totalCorrect);st.maxStreak=Math.max(st.currentStreak,Math.min(st.maxStreak,st.totalCorrect));
 const valid={visitedZones:[...Object.keys(OVERWORLD_ZONES),...Object.keys(INTERIOR_ZONES)],clearedNodes:NODES.map(n=>n.id),dexCaught:DEX_SPECIES.map(s=>s.id),discoveredLandmarks:Object.values(OVERWORLD_ZONES).flatMap(z=>z.landmarks.map(l=>l.id)),relicsFound:RELICS_DB.map(r=>r.id),defeatedTrainers:Object.values(OVERWORLD_ZONES).flatMap(z=>z.npcs.filter(n=>n.role==='trainer').map(n=>n.id)),openedChests:Object.values(OVERWORLD_ZONES).flatMap(z=>z.npcs.filter(n=>n.role==='chest').map(n=>n.id)),missedQuestions:Object.keys(QUESTION_INDEX),masteredQuestions:Object.keys(QUESTION_INDEX)};
 for(const [key,ids]of Object.entries(valid))st[key]=Array.isArray(raw[key])?[...new Set(raw[key])].filter(id=>ids.includes(id)):st[key]||[];
 for(const m of st.party)if(!st.dexCaught.includes(m.speciesId))st.dexCaught.push(m.speciesId);
 for(const key of ['potion','elixir','epistle'])st.items[key]=numberIn(raw.items?.[key],0,999,st.items[key]);
 for(const key of ['soundEnabled','bgmEnabled','voiceEnabled'])if(typeof raw[key]==='boolean')st[key]=raw[key];
 st.bgmTrack=Object.prototype.hasOwnProperty.call(SOUNDTRACKS,raw.bgmTrack)?raw.bgmTrack:'auto';
 st.bgmVolume=numberIn(raw.bgmVolume,0,100,70);
 st.prologueSeen = raw.prologueSeen === true;
 st.prologuePage = !st.prologueSeen && PROLOGUE.SCENES.some(scene => scene.k === raw.prologuePage) ? raw.prologuePage : '';
 st.storyStarted=raw.storyStarted===true||st.stepsTaken>0||st.clearedNodes.length>0;
 st.zoneId=resolveGameZone(raw.zoneId)?raw.zoneId:'alexandria';st.selectedNodeId=NODES.some(n=>n.id===raw.selectedNodeId)?raw.selectedNodeId:resolveGameZone(st.zoneId).cityNodeId||'alexandria';const mhOrd=raw.storyOrder|0,mhCity=resolveGameZone(st.zoneId)?.cityNodeId||st.zoneId;if((mhOrd<3&&mhCity!=='alexandria')||(mhOrd<4&&mhCity==='ctesiphon'&&!st.clearedNodes.length)){st.zoneId='alexandria';st.selectedNodeId='alexandria';raw={...raw,px:10,py:7,pDir:'up',interiorReturn:null};}const mhPol=INTERIOR_ZONES.alexandria_polis;if(mhOrd<5&&st.zoneId==='alexandria'&&mhPol&&mhPol.spawn){st.zoneId='alexandria_polis';st.selectedNodeId='alexandria';raw={...raw,px:mhPol.spawn.x,py:mhPol.spawn.y,pDir:'up',interiorReturn:null};}
 normaliseInteriorSave(raw,st);
 normaliseStarterSave(raw,st);
 normaliseConversationSave(raw,st);
 mhGridFor(resolveGameZone(st.zoneId));st.px=numberIn(raw.px,0,GRID_W-1,4);st.py=numberIn(raw.py,0,GRID_H-1,5);st.pDir=['up','down','left','right'].includes(raw.pDir)?raw.pDir:'up';
 if(!archaeologicalSafePosition(resolveGameZone(st.zoneId),st.px,st.py)){const safe=findSafeZoneSpawn(resolveGameZone(st.zoneId));st.px=safe.x;st.py=safe.y;}
 st.sophia=numberIn(raw.sophia,0,starterMaxSophia(st),60);
 st.fieldStyle=raw.fieldStyleVersion===1&&raw.fieldStyle==='painted'?'painted':'3d';st.fieldStyleVersion=1;st.mapMode='vector';st.routeFilter=['north','south','both'].includes(raw.routeFilter)?raw.routeFilter:'both';
 st.preferredVoice='Orus';st.browserVoiceURI=typeof raw.browserVoiceURI==='string'?raw.browserVoiceURI.slice(0,500):'';st.voiceRate=typeof raw.voiceRate==='number'&&Number.isFinite(raw.voiceRate)?Math.max(.7,Math.min(1.3,raw.voiceRate)):1;
 st.persistentPlay=mhPersist.clean(raw.persistentPlay,st.zoneId);
 st.battle=raw.schemaVersion===SAVE_SCHEMA?normaliseBattle(raw.battle,st):null;st.currentTab=raw.currentTab==='battle'&&st.battle?'battle':'field';
 return st;
}
const SAVE_BACKUP_KEY=STORAGE_KEY+'_backup';
let storageNotice='';
let storageFutureGuard=false,storageResetAuthorised=false;
const FUTURE_SAVE_MESSAGE='新しい版で作られた記録を保護しています。この版では自動保存を停止します。記録を書き出して新しい版で再開するか、タイトルの「新しい旅をはじめる」で初期化してください。';
function isFutureSave(text){
 try{const raw=JSON.parse(text);return !!raw&&typeof raw==='object'&&Number.isInteger(raw.schemaVersion)&&raw.schemaVersion>SAVE_SCHEMA;}catch{return false;}
}
function protectFutureSave(){storageFutureGuard=true;storageReady=false;storageNotice=FUTURE_SAVE_MESSAGE;storageMessage='';}
function unlockFutureSaveForReset(){storageResetAuthorised=true;storageFutureGuard=false;storageNotice='';}

function safeSavedPayload(text){
 const raw=JSON.parse(text),w=GRID_W,h=GRID_H;try{normaliseSave(raw)}finally{GRID_W=w;GRID_H=h}delete raw.userGeminiKey;delete raw.tryCanvasGeminiProxy;return JSON.stringify(raw);
}
function loadSavedState(){
 storageFutureGuard=false;storageResetAuthorised=false;
 let primary,backup;
 try{primary=localStorage.getItem(STORAGE_KEY);backup=localStorage.getItem(SAVE_BACKUP_KEY);}catch{storageMessage='自動保存を利用できません。記録を書き出して保存してください。';return;}
 if(isFutureSave(primary)||isFutureSave(backup)){protectFutureSave();return;}
 for(const [index,text]of [primary,backup].entries()){
  if(!text)continue;
  try{
   const safe=safeSavedPayload(text);state=normaliseSave(JSON.parse(safe));storageReady=true;
   if(index===1){storageNotice='直前の正常な記録から復元しました。';storageMessage=storageNotice;}
   try{localStorage.setItem(index===0?STORAGE_KEY:SAVE_BACKUP_KEY,safe);if(index===1)localStorage.setItem(STORAGE_KEY,safe);}catch{}
   return;
  }catch{}
 }
 if(primary||backup){storageNotice='記録を読み込めませんでした。書き出した記録があれば「記録を読み込む」から復元できます。';storageMessage=storageNotice;}
}
function saveState(){
 try{
  const previous=localStorage.getItem(STORAGE_KEY),backup=localStorage.getItem(SAVE_BACKUP_KEY);
  if(!storageResetAuthorised&&(storageFutureGuard||isFutureSave(previous)||isFutureSave(backup))){protectFutureSave();saveStatus();return;}
  const next=JSON.stringify(packSave());
  if(storageResetAuthorised){
   // Only the confirmed new-game action permits replacing an incompatible checkpoint.
   const future=isFutureSave(previous)?previous:isFutureSave(backup)?backup:null;
   if(future){try{localStorage.setItem(STORAGE_KEY+'_newer',future);}catch{}}
   localStorage.setItem(STORAGE_KEY,next);
   if(isFutureSave(backup))localStorage.removeItem(SAVE_BACKUP_KEY);
   storageFutureGuard=false;storageResetAuthorised=false;
  }else{
   if(previous){try{const safe=safeSavedPayload(previous);if(safe!==next)localStorage.setItem(SAVE_BACKUP_KEY,safe);}catch{}}
   localStorage.setItem(STORAGE_KEY,next);
  }
  storageMessage='自動保存済み';storageReady=true;
 }catch{storageResetAuthorised=false;storageMessage='自動保存を利用できません。記録を書き出して保存してください。';storageReady=false;}
 saveStatus();
}
function exportProgress(){
 let data={game:'adda-historia',...packSave(true)},protectedRecord=false;
 if(storageFutureGuard){
  try{const primary=localStorage.getItem(STORAGE_KEY),backup=localStorage.getItem(SAVE_BACKUP_KEY),text=isFutureSave(primary)?primary:isFutureSave(backup)?backup:null;
   if(text){data={...JSON.parse(text),game:'adda-historia'};delete data.userGeminiKey;delete data.tryCanvasGeminiProxy;protectedRecord=true;}
  }catch{showToast('保存された記録を読み出せません。元の記録は変更していません。');return;}
  if(!protectedRecord){showToast('保護中の記録を読み出せません。ページを開き直してください。');return;}
 }
 const file=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=protectedRecord?'adda-save-newer.json':'adda-save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast(protectedRecord?'新しい版の記録を書き出しました':'進行データを書き出しました');
}
let pendingImport=null;
async function prepareImport(file){
 if(!file)return;
 try{if(file.size>1000000)throw Error();const raw=JSON.parse(await file.text());if(raw.game!=='adda-historia')throw Error();try{pendingImport=normaliseSave(raw)}finally{mhGridFor(getCurrentZone())}
  document.getElementById('importSummary').textContent=`調査印 ${pendingImport.clearedNodes.length} / 13、${getNodeById(pendingImport.selectedNodeId).name}の記録に切り替えます。現在の進行を残す場合は先に書き出してください。`;
  document.getElementById('importModal').classList.remove('hidden');haltNavigation();
 }catch{pendingImport=null;showToast('このファイルは読み込めません。アッダーの進行データを選んでください。');}
 document.getElementById('progressFile').value='';
}
function confirmImport(){
 if(!pendingImport)return;haltNavigation();state=pendingImport;pendingImport=null;mhPersist.adopt();document.getElementById('importModal').classList.add('hidden');
 const resume=state.battle&&state.currentTab==='battle';enterZone(state.zoneId,state.px,state.py,false);renderCodexView('');renderChronicleView();switchTab(resume?'battle':'field');saveState();showToast('進行データを読み込みました');
}
function startReview(){
 const ids=(state.missedQuestions||[]).filter(id=>QUESTION_INDEX[id]);if(!ids.length){showToast('復習する問題はありません');return;}
 startFreePracticeQuiz();state.battle.mode='review';state.battle.title=practiceOpponent('review').title;state.battle.questions=ids.slice(0,5).map(id=>cloneAndShuffleQuestion(QUESTION_INDEX[id]));state.battle.enemyMaxHp=state.battle.questions.length*52;state.battle.enemyHp=state.battle.enemyMaxHp;renderBattleState();saveState();
}
function updateQuestionProgress(){
 const b=state.battle;if(!b)return;const q=b.questions[b.currentIndex];if(!q)return;
 document.getElementById('difficultyPill').textContent=`${['','入門','基礎','応用','史料読解'][q.level]} · ${q.choices.length}択`;
 document.getElementById('questionHintBtn').textContent=b.hintShown?'手がかり':hintCost(b)===0?'ヒント無料':'ヒントSP'+hintCost(b);
 const hintLabel=document.getElementById('companionHintCost');if(hintLabel)hintLabel.textContent='SP '+hintCost(b);
 document.getElementById('questionHintBtn').disabled=b.answeredCurrent||b.finished||(!b.hintShown&&state.sophia<hintCost(b));
 const correct=q.choices[q.answer];document.getElementById('correctAnswerText').textContent=b.answeredCurrent?`正解　${correct}`:'';
 const picked=document.getElementById('selectedAnswerText');if(picked)picked.textContent=b.answeredCurrent&&b.selectedChoice!==q.answer?`あなたの回答　${q.choices[b.selectedChoice]||'—'}`:'';
 document.getElementById('nextQuestionBtn').disabled=!!b.feedbackUntil&&performance.now()<b.feedbackUntil;
 document.getElementById('reviewMissedBtn').classList.toggle('hidden',!b.finished||!(state.missedQuestions||[]).length);
 document.getElementById('quizPolicyNote').textContent=b.mode==='review'?'正解した問題は復習リストから外れます。':`時間制限なし · ${b.questions.length}問中${Math.ceil(b.questions.length*.65)}問正解で達成`;
 document.getElementById('battleResumeBar').classList.toggle('hidden',b.finished);
}
function updateLearningLabels(){
 const node=getNodeById(state.selectedNodeId);document.getElementById('nodeDifficulty').textContent=`${node.stageLabel} · ${node.questions[0].choices.length}択`;
 const next=NODES.find(n=>!state.clearedNodes.includes(n.id));document.getElementById('nextStudyBtn').textContent=next?`次の調査へ　${next.order}. ${next.name}`:'全13地点を達成 · もう一度探索する';
 const pool=questionPool();document.getElementById('practiceScope').textContent=`現在の進行に合わせた${pool.length}問から出題。未習の後半問題は含めません。`;
 saveStatus();
}
function goNextStudy(){const n=NODES.find(n=>!state.clearedNodes.includes(n.id))||NODES[0];const p=findSafeZoneSpawn(OVERWORLD_ZONES[n.id]);enterZone(n.id,p.x,p.y,true);switchTab('field');}
function bindReliability(){
 try{const old=localStorage.getItem(STORAGE_KEY+'_recovery');if(old){const raw=JSON.parse(old);if(raw&&typeof raw==='object'){delete raw.userGeminiKey;delete raw.tryCanvasGeminiProxy;localStorage.setItem(STORAGE_KEY+'_recovery',JSON.stringify(raw));}}}catch{}
 window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(!document.getElementById('voiceSettingsModal').classList.contains('hidden'))renderBrowserVoiceControls();});
 document.getElementById('progressFile').addEventListener('change',e=>prepareImport(e.target.files?.[0]));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){haltNavigation();stopCurrentSpeech();}saveState();updateAmbientBgm();});
 window.addEventListener('pagehide',e=>{haltNavigation();saveState();if(!e.persisted)diorama.retire()});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-extra]');if(!b)return;const a=b.dataset.extra;
  if(a==='export')exportProgress();if(a==='import')document.getElementById('progressFile').click();
  if(a==='cancel-import'){pendingImport=null;document.getElementById('importModal').classList.add('hidden');}
  if(a==='confirm-import')confirmImport();if(a==='review')startReview();if(a==='next-study')goNextStudy();
 });
}
// A tap completes on release. Dragging or a cancelled touch never orders a walk.
function bindCanvasTap(canvas,point){
 let pointer=null;
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button>0||state.currentTab!=='field'||fieldPaused()||encounterPending)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};canvas.setPointerCapture?.(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(pointer&&pointer.id===e.pointerId&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>12)pointer.moved=true;});
 canvas.addEventListener('pointerup',e=>{const start=pointer;pointer=null;if(!start||start.id!==e.pointerId||start.moved)return;const p=point(e);if(!p)return;ensureAudio();walkTowardTile(p.x,p.y);});
 for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{pointer=null;});
 window.addEventListener('blur',()=>{pointer=null;});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pointer=null;});
}
function paintedPoint(e){
 const c=document.getElementById('overworldCanvas'),r=c.getBoundingClientRect(),v=fieldPlanCamera||updateFieldPlanCamera(c);
 const x=(e.clientX-r.left-v.offsetX)/v.scale/TILE,y=(e.clientY-r.top-v.offsetY)/v.scale/TILE;
 if(x<0||y<0||x>=GRID_W||y>=GRID_H)return null;
 return {x:Math.floor(x),y:Math.floor(y)};
}

function scrollQuizTo(id){
 const target=document.getElementById(id);target?.setAttribute('tabindex','-1');target?.focus?.({preventScroll:true});
}

// A single reading window retains original nodes, event handlers and source links.
// ARCHAEOLOGY_UI_START
let archaeologyCity=null,archaeologyFeature=null,archaeologyReturn=null;
const ARCHAEOLOGY_LABELS={observed:'確認された要素',reconstructed:'推定を含む配置',game:'ゲーム上の配置'};
function archaeologyData(cityId){
 if(typeof ARCH_PLAN_DATA!=='undefined'&&Object.prototype.hasOwnProperty.call(ARCH_PLAN_DATA,cityId))return ARCH_PLAN_DATA[cityId];
 if(!Object.prototype.hasOwnProperty.call(CITY_EVIDENCE,cityId))return null;const c=CITY_EVIDENCE[cityId];
 return {name:c.label,period:c.period,orientation:'north-up',scope:c.confidence,basis:c.modelNote,phaseNote:'各建物・史料の年代は一致しません。下の限界と参照資料を併せて確認してください。',unknowns:c.avoidedFeatures,
  features:c.visualFeatures.map((f,i)=>({id:'context-'+i,label:f.description,evidence:f.evidence==='attested'?'observed':'reconstructed',detail:f.description,sourceKeys:['context-'+f.source]})),
  sources:c.sources.map((s,i)=>({...s,key:'context-'+i}))};
}
function archaeologyEntry(cityId,label='考古学的な配置を読む'){
 return archaeologyData(cityId)?`<button type="button" class="archaeologyEntry" data-action="archaeology-open" data-arch-city="${escapeHTML(cityId)}">${escapeHTML(label)}<span aria-hidden="true"> ↗</span></button>`:'';
}
function archaeologySafeSources(plan){return (plan.sources||[]).filter(s=>s&&typeof s.url==='string'&&/^https?:\/\//i.test(s.url)).map(s=>({key:String(s.key||s.url),title:String(s.title||s.label||'参照資料'),url:s.url}));}
function archaeologyFeatures(plan){const rank={observed:0,reconstructed:1,game:2};return (plan.features||[]).filter(f=>f&&typeof f.id==='string').map(f=>({...f,evidence:Object.prototype.hasOwnProperty.call(ARCHAEOLOGY_LABELS,f.evidence)?f.evidence:'reconstructed'})).sort((a,b)=>rank[a.evidence]-rank[b.evidence]);}
function archaeologyTerrainColor(tile){return tile==='U'?'url(#archUnmapped)':tile===':'?'#dfd3b0':tile==='F'?'#8d806c':tile==='~'?'#516d72':tile==='W'?'#998c71':tile==='G'?'#a7ac83':tile==='R'?'#747b68':tile==='S'?'#b6a780':tile==='#'?'#998c71':tile==='='?'#cbb991':'#d0c3a3';}
function archaeologyPlanSVG(cityId,plan,features,selected){
 const zone=OVERWORLD_ZONES[cityId];if(!zone)return '';
 const u=34,ox=22,oy=42,point=(x,y)=>[ox+(x+.5)*u,oy+(y+.5)*u];
 let terrain='';
 // Contiguous terrain runs show the actual playable layout without implying a measured survey grid.
 for(let y=0;y<zone.grid.length;y++){
  const row=zone.grid[y];for(let x=0;x<row.length;){let end=x+1;while(end<row.length&&archaeologyTerrainColor(row[end])===archaeologyTerrainColor(row[x]))end++;
   terrain+=`<rect x="${ox+x*u}" y="${oy+y*u}" width="${(end-x)*u}" height="${u}" fill="${archaeologyTerrainColor(row[x])}"/>`;x=end;
  }
 }
 const geometry=features.map(f=>{
  const g=f.geometry;if(!g||!['line','polygon'].includes(g.type)||!Array.isArray(g.points)||g.points.length<2)return '';
  const pts=g.points.filter(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=-.5&&p[0]<GRID_W&&p[1]>=-.5&&p[1]<GRID_H).map(([x,y])=>point(x,y).join(','));
  if(pts.length<2)return '';const tag=g.type==='polygon'?'polygon':'polyline';
  return `<${tag} class="archGeometry ${f.evidence}" points="${pts.join(' ')}"/>`;
 }).join('');
 const marks=features.map((f,i)=>{
  if(!Number.isFinite(f.x)||!Number.isFinite(f.y)||f.x<0||f.y<0||f.x>=GRID_W||f.y>=GRID_H)return '';
  const [x,y]=point(f.x,f.y),active=f.id===selected;
  return `<g class="archMapFeature ${f.evidence}${active?' isSelected':''}" data-action="archaeology-feature" data-arch-feature="${escapeHTML(f.id)}" role="button" tabindex="0" aria-label="${i+1}、${escapeHTML(f.label)}、${ARCHAEOLOGY_LABELS[f.evidence]}" aria-pressed="${active}"><circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y+4}" text-anchor="middle" aria-hidden="true">${i+1}</text></g>`;
 }).join('');
 return `<svg class="archPlanSVG" viewBox="0 0 620 450" role="group" aria-label="${escapeHTML(plan.name)}。実際の探索マップと考古学的な要素の対応を示す模式図"><title>${escapeHTML(plan.name)} — 探索配置と根拠</title><desc>北を上に表示。番号を選ぶと各要素の根拠と参照資料を読めます。距離・面積・輪郭は縮約され、実測値を表しません。</desc><defs><pattern id="archUnmapped" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#a8ad97"/><path d="M-2 2L2-2M0 10L10 0M8 12L12 8" stroke="#78816c" stroke-width="1" opacity=".45"/></pattern></defs><rect x="0" y="0" width="620" height="450" fill="#ebe0c3"/><text x="22" y="24" class="archPlanCaption">${escapeHTML(plan.name)} / 探索用に縮約した配置</text>${terrain}${geometry}${marks}<g class="archCompass" aria-hidden="true"><path d="M592 84V38m0 0-6 11m6-11 6 11M580 72h24" fill="none"/><text x="592" y="28" text-anchor="middle">北</text><text x="607" y="76">東</text></g><text x="22" y="438" class="archPlanNote">縮尺なし · 街路幅・区画・建物輪郭はゲーム用の模式表現</text></svg>`;
}
function archaeologyFeatureMarkup(plan,feature,index){
 if(!feature)return '<p>この土地では個別地点の配置を確定できません。参照資料と不確実な点を確認してください。</p>';
 const sources=archaeologySafeSources(plan),cited=sources.filter(s=>(feature.sourceKeys||[]).includes(s.key));
 return `<span class="archEvidenceTag ${feature.evidence}">${ARCHAEOLOGY_LABELS[feature.evidence]}</span><h4 id="archSelectedTitle" tabindex="-1">${index+1}. ${escapeHTML(feature.label)}</h4><p>${escapeHTML(feature.detail||feature.label)}</p>${feature.evidence==='game'?'<p class="archFeatureQualification">実在した施設の所在地や、この場所でのアッダーの行動を示すものではありません。</p>':''}${cited.length?`<div class="archFeatureSources">${cited.map(s=>`<a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)} ↗</a>`).join('')}</div>`:feature.evidence!=='game'?'<p class="archFeatureQualification">都市全体の参照資料を、下の出典一覧で確認できます。</p>':''}`;
}
function archaeologyPlanMarkup(cityId){
 const plan=archaeologyData(cityId);if(!plan)return '<p>このエリアは都市間の接続を示すゲーム上の街道です。都市の配置は、周辺案内または地図で都市を選んで確認できます。</p>';
 const features=archaeologyFeatures(plan);if(!features.some(f=>f.id===archaeologyFeature))archaeologyFeature=features[0]?.id||null;
 const selected=features.find(f=>f.id===archaeologyFeature),sources=archaeologySafeSources(plan);
 const cities=(typeof getAtlasSites==='function'?getAtlasSites():NODES).filter(n=>archaeologyData(n.id));
 return `<header class="archPlanHeader"><div><p class="archEyebrow">地形・街路・遺構</p><h3>${escapeHTML(plan.name)}</h3><p>${escapeHTML(plan.period||'各遺構・史料の年代を参照')}</p></div><div class="archPlanTools"><label for="archCitySelect">都市を選ぶ</label><select id="archCitySelect">${cities.map(n=>`<option value="${escapeHTML(n.id)}"${n.id===cityId?' selected':''}>${escapeHTML(CITY_EVIDENCE[n.id]?.label||n.name)}</option>`).join('')}</select>${archaeologyReturn?`<button type="button" data-action="archaeology-return">${archaeologyReturn.evidence?'史料ノートへ戻る':archaeologyReturn.reader==='local-guide'?'周辺案内へ戻る':'土地の記録へ戻る'}</button>`:''}</div></header>
 <p class="archPlanScope">${escapeHTML(plan.scope||plan.basis||'資料を参照した、探索用の模式的な配置です。')}</p>
 <div class="archPlanLegend" aria-label="根拠の区分">${Object.entries(ARCHAEOLOGY_LABELS).map(([key,label])=>`<span class="${key}"><i aria-hidden="true"></i>${label}</span>`).join('')}</div>
 <p class="archLegendNote">区分は要素の存在や相対関係の根拠を示します。記号の座標・線の長さ・建物の輪郭は測量値ではありません。背景は、現在の探索マップの地形と通行区画です。斜線の領域では、街路や個別建物の位置を復元していません。</p>
 <div class="archPlanLayout"><div class="archPlanFigure">${archaeologyPlanSVG(cityId,plan,features,archaeologyFeature)}<p class="archPlanBasis">${escapeHTML(plan.basis||'')}</p><section id="archFeatureDetail" class="archFeatureDetail" aria-live="polite" aria-atomic="true">${archaeologyFeatureMarkup(plan,selected,features.indexOf(selected))}</section></div><section class="archFeatureList" aria-label="要素を選ぶ">${features.map((f,i)=>`<button type="button" data-action="archaeology-feature" data-arch-feature="${escapeHTML(f.id)}" aria-pressed="${f.id===archaeologyFeature}"><b>${String(i+1).padStart(2,'0')}</b><span><strong>${escapeHTML(f.label)}</strong><small class="${f.evidence}">${ARCHAEOLOGY_LABELS[f.evidence]}</small></span></button>`).join('')}</section></div>
 <section class="archPhase"><h4>参照する年代と、残る不確実性</h4>${plan.phaseNote?`<p>${escapeHTML(plan.phaseNote)}</p>`:''}<ul>${(plan.unknowns||[]).map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul></section>
 <section class="archPlanSources"><h4>配置を検討するための参照資料</h4><ol>${sources.map(s=>`<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)} ↗</a></li>`).join('')}</ol></section>`;
}
function openArchaeologyPlan(cityId){
 const id=typeof cityId==='string'&&archaeologyData(cityId)?cityId:state.selectedNodeId;
 if(!archaeologyData(id))return false;
 const already=readerIsOpen()&&readerActive?.node.id==='archaeologyPlanDocument';
 if(!already){
  const evidence=!document.getElementById('evidenceModal').classList.contains('hidden');
  const reader=readerIsOpen()?Object.entries(READER_DOCUMENTS).find(([,d])=>d.id===readerActive?.node.id)?.[0]:null;
  archaeologyReturn=evidence?{evidence:true}:reader&&reader!=='archaeology-plan'?{reader}:null;
  if(evidence)closeEvidence();
 }
 archaeologyCity=id;archaeologyFeature=null;document.getElementById('archaeologyPlanDocument').innerHTML=archaeologyPlanMarkup(id);
 openReader('archaeology-plan');return true;
}
function archaeologySelectFeature(id,focus=false){
 if(!readerIsOpen()||readerActive?.node.id!=='archaeologyPlanDocument')return false;
 const plan=archaeologyData(archaeologyCity),features=plan?archaeologyFeatures(plan):[],f=features.find(x=>x.id===id);if(!f)return false;
 archaeologyFeature=id;document.getElementById('archFeatureDetail').innerHTML=archaeologyFeatureMarkup(plan,f,features.indexOf(f));
 for(const element of document.getElementById('archaeologyPlanDocument').querySelectorAll('[data-arch-feature]')){const chosen=element.dataset.archFeature===id;element.setAttribute('aria-pressed',String(chosen));element.classList.toggle('isSelected',chosen);}
 if(focus)document.getElementById('archSelectedTitle').focus({preventScroll:true});
 rewardReaderPage('archaeology-plan');
 return true;
}
function archaeologyGoBack(){
 const previous=archaeologyReturn;archaeologyReturn=null;closeReader(false);
 if(previous?.evidence)openEvidence();else if(previous?.reader){if(previous.reader==='local-guide')renderLocalGuide();openReader(previous.reader);}
}
function archaeologyAction(action,button){
 if(action==='archaeology-open'){openArchaeologyPlan(button.dataset.archCity||state.selectedNodeId);return true;}
 if(action==='archaeology-feature'){archaeologySelectFeature(button.dataset.archFeature);return true;}
 if(action==='archaeology-return'){archaeologyGoBack();return true;}
 return false;
}
// ARCHAEOLOGY_UI_END

const READER_DOCUMENTS={
 'archaeology-plan':{id:'archaeologyPlanDocument',title:'考古学的な配置',reading:() => archaeologyCity && archaeologyCity + ':' + (archaeologyFeature || 'overview')},
 'credits':{id:'releaseCredits',title:'作品について・制作ノート',reading:true},
 'local-guide':{id:'localGuideDocument',title:'周辺案内'},
 'journey':{id:'journeyDocument',title:'旅の記録',reading:() => journeyStage()?.range[0] || 'complete'},
 'journey-help':{id:'journeyHelpDocument',title:'旅の手引き',reading:true},
 'journey-ending':{id:'journeyEndingDocument',title:'旅の結び',reading:true},
 'map-enlarged':{id:'atlasStageDocument',title:'世界地図を拡大して読む',reading:true},
 'map-city':{id:'mapCityDocument',title:'この土地の記録',reading:() => state.selectedNodeId},
 'map-sources':{id:'mapSourceDocument',title:'地図の根拠と使い方',reading:true},
 'map-tools':{id:'mapToolsDocument',title:'行き先と旅の準備'},
 'codex-discoveries':{id:'codexArchiveDocument',title:'発見の手帳',anchor:'discoveryJournalSection'},
 'codex-relics':{id:'codexArchiveDocument',title:'資料の調査記録',anchor:'codexRelicsSection',reading:true},
 'codex-people':{id:'codexArchiveDocument',title:'人物と史料',anchor:'codexPeopleSection',reading:true},
 'codex-articles':{id:'codexArchiveDocument',title:'史料アーカイブ',anchor:'codexArticlesSection',reading:true},
 'codex-search':{id:'codexArchiveDocument',title:'資料を検索する'},
 'chronicle-memories':{id:'chronicleArchiveDocument',title:'旅の記録',anchor:'questLog',reading:() => 'milestone-' + memories.filter(m => m[0] <= state.clearedNodes.length).length},
 'chronicle-cities':{id:'chronicleArchiveDocument',title:'訪ねた土地',anchor:'chronicleNodeCards'}
};
// V9_SIMPLE_PLAY_START
let fieldPadOpen=false;
function toggleFieldPad(){
 fieldPadOpen=!fieldPadOpen;
 const field=document.getElementById('viewField'),button=document.getElementById('fieldPadToggle');
 if(fieldPadOpen)field.classList.add('padOpen');else{field.classList.remove('padOpen');releaseFieldControls();}
 button.setAttribute('aria-expanded',String(fieldPadOpen));
 button.textContent=fieldPadOpen?'矢印を閉じる':'移動キー';
}
function fieldPrimaryDescriptor(zone=getCurrentZone()){
 if(!document.getElementById('fieldDialogueBoxWrap').classList.contains('hidden'))return {verb:'閉じる',target:'探索をつづける',kind:'close'};
 if(queuedWalkTimer)return {verb:'立ち止まる',target:'移動中',kind:'stop'};
 // On the first step the field button follows the destination named by the opening dialogue.
 const atJourneyStart=zone.id==='ctesiphon'&&state.stepsTaken===0&&!state.discoveredLandmarks.length;
 const nearby=atJourneyStart?null:findNearestAdjacentTarget(zone);
 // The separate exit button handles leaving; arrival should offer the new district's first discovery.
 if(nearby&&!gateDestination(zone,nearby.x,nearby.y)){const split=nearby.label.split('：');return {verb:split[0]||'調べる',target:nearby.shortLabel||split.slice(1).join('：')||nearby.label,kind:'interact',point:nearby};}
 if(zone.id==='alexandria_polis'&&mhAlex.guiding)return {verb:document.documentElement.lang.startsWith('ja')?'地図・依頼':'Map & jobs',target:'J',kind:'streets'};
const next=getFieldObjective(zone).point;
 return next?{verb:'目的地へ歩く',target:next.title,kind:'walk',point:next}:{verb:'周辺を見る',target:'案内をひらく',kind:'guide'};
}
function updateSimpleFieldAction(){
 const action=fieldPrimaryDescriptor(),button=document.getElementById('fieldInvestigateBtn');
 document.getElementById('fieldPrimaryLabel').textContent=action.verb;
 document.getElementById('fieldPrimaryTarget').textContent=action.target;
 button.setAttribute('aria-label',action.verb+'：'+action.target);button.title=action.verb+'：'+action.target;
 const field=document.getElementById('viewField');
 if(partyNeedsRest())field.classList.add('needsRest');else field.classList.remove('needsRest');
}
function followFieldObjective(){
 if(state.currentTab!=='field'||document.hidden||fieldPaused()||encounterPending)return;
 const point=getFieldObjective().point;
 if(!point)return;
 document.getElementById('fieldDialogueBoxWrap').classList.add('hidden');
 stopCurrentSpeech();
 if(!walkTowardTile(point.x,point.y,point.id))openLocalGuide();
}
function simpleFieldAction(){
 if(state.currentTab!=='field'||fieldPaused()||encounterPending)return;
 const action=fieldPrimaryDescriptor();
 if(action.kind==='close'){document.getElementById('fieldDialogueBoxWrap').classList.add('hidden');stopCurrentSpeech();}
 else if(action.kind==='stop')haltNavigation();
 else if(action.kind==='interact')interactWithTile(action.point.x,action.point.y);
 else if(action.kind==='streets')mhAlex.command('j');
else if(action.kind==='walk')followFieldObjective();
 else openLocalGuide();
 updateSimpleFieldAction();
}
function localGuideRecommended(points,objective,zone){
 const chosen=[],push=p=>{if(p&&!chosen.some(q=>q.id===p.id))chosen.push(p)};
 push(objective.point);
 push(points.find(p=>p.id==='person:npc_pattig'&&!p.done));
 for(const p of points.filter(p=>p.id.startsWith('district:')))push(p);
 if(zone.isDistrict)push(points.find(p=>p.kind==='exit'));
 push(points.find(p=>p.id==='door:inn'||p.id.startsWith('person:innkeeper')));
 push(points.find(p=>p.id.startsWith('person:npc_boss_')&&!p.done));
 push(points.find(p=>p.kind==='record'&&!p.done));
 push(points.find(p=>p.kind==='exit'));
 for(const p of points)if(chosen.length<5)push(p);
 return chosen.slice(0,5);
}
// V9_SIMPLE_PLAY_END

let titlePanelReturn=null;
// Local wayfinding uses the same walkable cells and interactions as exploration.
// It neither changes historical layouts nor adds a teleport/shortcut to an objective.
let localGuideSelection=null,localGuideFilter='recommended';
const GUIDE_GROUPS={record:'史料',person:'人物',building:'建物',exit:'出口',object:'道具'};
function fieldGuidePoints(zone=getCurrentZone()){
 const points=[];
 const add=(id,x,y,title,kind,done=false,detail='')=>{if(Number.isInteger(x)&&Number.isInteger(y))points.push({id,x,y,title,kind,done,detail});};
 for(const l of zone.landmarks||[])add('record:'+l.id,l.x,l.y,l.label,'record',state.discoveredLandmarks.includes(l.id),'年代と出典を確認する');
 for(const f of zone.furniture||[])if(f.lore||f.task||f.type==='bed')add('furniture:'+f.id,f.x,f.y,f.label,f.type==='bed'?'building':'record',state.roomFinds.includes(f.id),f.type==='bed'?'宿泊と回復を相談する':f.lore?'室内の調査地点':'書付を照合する');
 for(const d of zone.districtDoors||[]){add('district:'+d.target,d.x,d.y,d.title,'building',false,resolveGameZone(d.target)?.indoor?'部屋の中へ入る':'地区を歩く');if((z=>!!z&&(z.monumentSite||z.templeModel||z.siteEntrance||z.customScene))(resolveGameZone(d.target)))points[points.length-1].site=true;}
 if(!zone.indoor){
  for(const d of zone.specialDoors||[]){add('door:'+d.target,d.x,d.y,d.title,'building',false,d.kind==='temple'?'神殿の中へ入る':'書庫の中へ入る');if(d.kind==='temple')points[points.length-1].site=true;}
  if(zone.innDoor)add('door:inn',zone.innDoor.x,zone.innDoor.y,'旅人の宿','building',false,'宿泊・回復・旅費の仕事');
  if(zone.houseDoor)add('door:house',zone.houseDoor.x,zone.houseDoor.y,'書簡を預かる家','building',false,'家人の依頼と室内探索');
 }
 for(const n of zone.npcs||[]){
  if(n.role==='chest'&&state.openedChests.includes(n.id))continue;
  if(n.role==='chest'){add('object:'+n.id,n.x,n.y,n.name,'object',false,'道具を調べる');continue;}
  if(n.id==='npc_pattig'){
   const seen=state.dialogueChoices.filter(c=>c.person==='companion:mar_pattig');
   const total=DIALOGUE_SCENES.pattig.choices.length;
   const answered=DIALOGUE_SCENES.pattig.choices.filter(choice=>seen.some(c=>c.choice===choice.id)).length;
   add('person:'+n.id,n.x,n.y,n.name,'person',answered===total,'西方への旅支度を話す · '+answered+' / '+total+' 話題');
   continue;
  }
  // A visible person remains in the people index even if an entrance shares its tile.
  const done=n.role==='gym'?state.clearedNodes.includes(zone.cityNodeId):state.defeatedTrainers.includes(n.id);
  add('person:'+n.id,n.x,n.y,(n.role==='gym'?'都市ボス｜':'')+n.name,'person',done,n.historicalBoss?historicalBossLabel(historicalBossForSpecies(n.speciesId))+(done?'・対論記録取得済み':'・全3問／2問正解で達成'):n.role==='gym'?(done?'都市ボス達成・調査印を獲得済み':'都市ボス・全4問／3問正解で達成'):n.role==='healer'?'宿への案内を聞く':n.role==='chest'?'道具を調べる':'話を聞く');
 }
 for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
  const e=gateDestination(zone,x,y);if(!e)continue;
  const target=resolveGameZone(e.target);
  add('exit:'+e.direction,x,y,e.guideLabel?e.guideLabel:zone.libraryWing?'戻る：'+(target.shortTitle||target.title.replace(/^\d+\.\s*/,'')):zone.isDistrictRoom?'地区へ戻る':zone.indoor?'街へ戻る':EXIT_DIRECTIONS[e.direction].label+'口：'+target.title.replace(/^\d+\.\s*/,''),'exit',false,e.guideLabel?target.title:zone.isDistrictRoom?'入ってきた地区へ戻る':zone.indoor?'入ってきた入口の外へ戻る':'次の土地へ進む');
 }
 return points;
}
function getFieldObjective(zone=getCurrentZone()){
 const pts=fieldGuidePoints(zone),city=zone.parentCity||zone.cityNodeId||zone.id;
 if(zone.indoor){
  const unexamined=pts.find(p=>p.kind==='record'&&!p.done);
  const owner=pts.find(p=>p.kind==='person'),exit=pts.find(p=>p.kind==='exit');
  if(zone.isDistrictRoom||['temple','library'].includes(zone.interiorKind)){
   return {text:unexamined?(zone.id==='alexandria_polis'?(document.documentElement.lang.startsWith('ja')?'街の史料を調べる':'Explore city records'):'室内の史料を調べる'):zone.isDistrictRoom?'調査を終えた。地区へ戻る':zone.libraryWing?'調査を終えた。出口へ向かう':'調査を終えた。街へ戻る',point:unexamined||exit};
  }
  if(zone.interiorKind==='inn'){
   const task=state.innWork?.city===city?zone.furniture.find(f=>f.task===ROOM_TASKS[state.innWork.step]):null;
   const point=task?pts.find(p=>p.id==='furniture:'+task.id):owner;
   return {text:interiorTaskText(zone),point:point||exit};
  }
  const point=state.houseCompleted.includes(city)?exit:state.houseAccepted.includes(city)?unexamined:owner;
  return {text:interiorTaskText(zone),point:point||exit};
 }
 const records=pts.filter(p=>p.kind==='record'),read=records.filter(p=>p.done).length;
 if(records.length&&!read)return {text:'まずは「'+records[0].title+'」を調べる',point:records[0]};
 const main=pts.find(p=>p.id==='person:gym_'+city)||pts.find(p=>p.kind==='person'&&p.detail.startsWith('都市ボス'));
 if(main&&!state.clearedNodes.includes(city))return {text:main.title+'に挑む',point:main};
 const unexamined=records.find(p=>!p.done);
 if(unexamined)return {text:'残る史料を読む　'+read+' / '+records.length+' 件',point:unexamined};
 const next=NODES.find(n=>!state.clearedNodes.includes(n.id));
 const preferred=pts.find(p=>p.kind==='exit'&&gateDestination(zone,p.x,p.y)?.target===next?.id)||pts.find(p=>p.kind==='exit');
 return {text:records.length?'この土地の調査を終えた。出口から旅を続ける':'道標と出口を確かめ、次の街へ',point:preferred};
}
function guideWalkPath(zone,tx,ty,sx=state.px,sy=state.py){/*mh-fast-path*/
 if(tx<0||tx>=GRID_W||ty<0||ty>=GRID_H)return null;
 if(tx===sx&&ty===sy)return [{x:sx,y:sy}];
 const W=GRID_W,H=GRID_H,N=W*H,now=performance.now(),S=sy*W+sx;let m=guideWalkPath.memo;
 if(!m||m.zone!==zone||m.grid!==zone.grid||m.S!==S||m.W!==W||m.H!==H||now-m.t>250){
  const seen=new Uint8Array(N),prev=new Int32Array(N).fill(-1),q=new Int32Array(N),hard=zone.renderScale?'~#L':'';let qn=0;seen[S]=1;q[qn++]=S;
  for(let i=0;i<qn;i++){const c=q[i],cx=c%W,cy=(c-cx)/W;
   for(const [dx,dy]of [[0,-1],[0,1],[-1,0],[1,0]]){
    const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(seen[k])continue;
    if(prev[k]<0)prev[k]=c;
    if((hard&&hard.includes(zone.grid[y][x]))||isBlockedTile(zone,x,y)||gateDestination(zone,x,y)||(typeof walkAvoidTile==='function'&&walkAvoidTile(zone,x,y)))continue;
    seen[k]=1;q[qn++]=k;}}
  m=guideWalkPath.memo={zone,grid:zone.grid,S,W,H,t:now,prev};
 }
 const T=ty*W+tx;if(m.prev[T]<0)return null;const path=[];for(let c=T;c!==S;c=m.prev[c])path.push({x:c%W,y:(c-c%W)/W});path.push({x:sx,y:sy});return path.reverse();
}
function mhOldGuideWalkPath(zone,tx,ty,sx=state.px,sy=state.py){
 if(tx<0||tx>=GRID_W||ty<0||ty>=GRID_H)return null;
 if(tx===sx&&ty===sy)return [{x:sx,y:sy}];
 const queue=[{x:sx,y:sy,path:[{x:sx,y:sy}]}],seen=new Set([sx+','+sy]);
 for(let i=0;i<queue.length;i++){
  const current=queue[i];
  for(const [dx,dy]of [[0,-1],[0,1],[-1,0],[1,0]]){
   const x=current.x+dx,y=current.y+dy,key=x+','+y;
   if(x<0||y<0||x>=GRID_W||y>=GRID_H||seen.has(key))continue;
   const path=current.path.concat({x,y});
   if(x===tx&&y===ty)return path;
   if(isBlockedTile(zone,x,y)||gateDestination(zone,x,y)||(typeof walkAvoidTile==='function'&&walkAvoidTile(zone,x,y)))continue;
   seen.add(key);queue.push({x,y,path});
  }
 }
 return null;
}
function guidePointText(p,path){
 const label=p.done?'確認済み':GUIDE_GROUPS[p.kind];
 return label+' · '+(path?path.length<=2?'すぐ近く':(path.length-1)+'歩先':'道がつながっていません');
}
function carthageSurveyPlan(zone){
 const water='#6d9da1',stone='#cbb89a',edge='#b49e7f',cream='#e4d6b7';
 if(zone.id==='w_carthage_cothon'){
   // Half-cell offset aligns each path with the centres of the walking grid.
   const circle=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0z';
   return [[circle(8.5,6.35,4.90),water,edge],['M7.47 10.65h2.06V11h-2.06z',water,water],
    [circle(8.5,6.35,2.55),cream,edge],[circle(8.5,6.35,2.18),'none',edge],
    ['M8 1.15h1v2.74H8z',stone,edge],['M8.18 4.83h.97v1.08h-.97z','#c49070',edge],
    ['M7.85 6.4l.30-.26h.46l.30.26v.45l-.30.28h-.46l-.30-.28z',stone,edge]];
 }
 if(zone.id==='w_carthage_thermae'){
   const paths=[['M5.95 1.45h4.65v6.1H5.95z',cream,edge],['M11.43 1.7h2.06v5.6h-2.06z',water,edge],['M2.66 3.18h2.6v2.6h-2.6z','#c7987b',edge]];
   for(const x of [6.94,9.66])for(const y of [1.74,3.58,5.42,7.26])paths.push(['M'+(x-.15)+' '+(y-.15)+'h.3v.3h-.3z','#8d8b80',edge]);
   return paths;
 }
 return [];
}
function localTerrainPlan(zone,ox,oy,unit){
 const indoor=!!zone.indoor,city=zone.parentCity||zone.id;
 const p=typeof CITY_VISUAL_PROFILES!=='undefined'&&CITY_VISUAL_PROFILES[city];
 const rock=p?.terrain==='granite'||p?.terrain==='cliff'?'#9c9988':'#b7a17d';
 const ground=indoor?'#c6b799':p?.terrain==='floodplain'?'#b8b698':'#d1bf9b';
 const at=(x,y)=>zone.grid[y]?.[x];
 // Fill adjacent cells together (shared shores and courtyards have no tile seams).
 const fill=t=>t==='~'||t==='='?'#6a9698':t==='U'?'#b9afa1':t===':'?'#e5d5ae':
   t==='G'||t==='T'?'#a1ae8b':t==='R'?rock:t==='#'||t==='W'?indoor?'#88775e':'#ad9473':
   'FBMHC'.includes(t)?'#b7a181':ground;
 const start='<g aria-hidden="true" pointer-events="none" transform="translate('+ox+' '+oy+') scale('+unit+')">';
 let base='',details='';
 for(let y=0;y<zone.grid.length;y++){
  const row=zone.grid[y];
  for(let x=0;x<row.length;){
   const color=fill(row[x]);let stop=x+1;while(stop<row.length&&fill(row[stop])===color)stop++;
   base+='<rect x="'+x+'" y="'+y+'" width="'+(stop-x)+'.008" height="1.008" fill="'+color+'"/>';x=stop;
  }
  for(let x=0;x<row.length;x++){
   const t=row[x],seed=(x*13+y*7)%5;
   let mark='';
   if(t==='~'||t==='='){
    // The bank edge follows the same shore cells used by walking and boats.
    for(const [dx,dy,d]of [[-1,0,'M0 0v1'],[1,0,'M1 0v1'],[0,-1,'M0 0h1'],[0,1,'M0 1h1']]){
     const n=at(x+dx,y+dy);if(n&&n!=='~'&&n!=='=')mark+='<path d="'+d+'" stroke="#597e7c" stroke-width=".12"/>';
    }
    if(t==='=')mark+='<path d="M0 .23h1v.54H0z" fill="#b6a17d" stroke="#756a55" stroke-width=".045"/><path d="M.2 .25v.49m.3-.49v.49m.3-.49v.49" stroke="#d7c5a5" stroke-width=".06"/>';
    else if(seed===0)mark+='<path d="M.15 .64q.17-.07 .33-.02t.31-.02" stroke="#9ab9b5" stroke-width=".046" fill="none"/>';
   }else if(t==='R'&&seed<3)mark+='<path d="M.04 .76q.29-.2 .49-.22t.43-.3" stroke="#8e816a" stroke-opacity=".53" stroke-width=".045" fill="none"/>';
   else if(indoor&&t==='O')mark+='<circle cx=".5" cy=".5" r=".32" fill="#99866a"/><circle cx=".5" cy=".48" r=".23" fill="#dac6a3" stroke="#796e5b" stroke-width=".04"/>';
   else if(t==='T'||(t==='G'&&seed===0))mark+='<path d="M.26 .64q-.08-.12 .03-.23q.05-.18 .21-.13q.20-.09 .29.09q.17.13 .01.26q-.24.18-.54.01" fill="#788b70" opacity=".68"/>';
   else if(!indoor&&'BMHC'.includes(t))mark+='<path d="M.08 .20l.70-.08 .09.66-.68.09z" fill="#d6c2a0" stroke="#8d795f" stroke-width=".06"/>';
   else if(t==='U'&&seed===0)mark+='<path d="M.1 .85l.65-.65" stroke="#9a9182" stroke-width=".043"/>';
   if(mark)details+='<g transform="translate('+x+' '+y+')">'+mark+'</g>';
  }
 }

 // Projected height contours from the same digitised sculpture used in the field.
 if(zone.id==='giza_sphinx')details+='<path d="M3.88,6.84 3.25,6.74 2.42,6.80 1.88,6.67 1.82,4.67 1.86,2.67 1.96,2.47 4.00,2.47 4.44,3.00 4.56,3.58 4.86,4.00 5.08,4.08 6.71,3.87 7.71,3.89 8.54,3.69 9.29,3.64 9.67,3.49 9.98,3.62 10.22,4.71 10.18,5.42 9.96,5.77 8.50,5.84 7.42,5.68 5.96,5.68 5.17,5.50 4.57,5.67 4.50,6.25 4.75,6.44 5.50,6.56 5.66,6.71 3.88,6.84zM9.71,3.13 9.04,3.12 8.38,2.87 7.96,2.58 9.21,2.40 11.07,2.54 11.04,2.72 10.64,2.96 9.71,3.13z" fill="#c4a882" stroke="#a6906e" stroke-width=".04"/><path d="M4.00,5.80 3.38,5.61 3.17,5.29 3.07,4.83 3.43,3.92 3.79,3.71 3.50,3.33 3.55,3.12 3.71,3.02 4.25,3.06 4.36,3.38 4.23,3.71 4.75,3.96 5.04,4.30 5.62,4.15 7.38,4.06 8.12,3.82 9.58,3.76 10.09,4.54 9.85,5.58 9.71,5.71 5.25,5.37 4.88,5.55 4.58,5.46 4.29,5.74 4.00,5.80zM2.38,6.72 2.04,6.58 2.04,6.31 2.33,6.27 2.64,6.50 2.64,6.62 2.38,6.72z" fill="#ceb692" stroke="#a6906e" stroke-width=".04"/><path d="M9.08,5.42 8.41,5.21 8.28,5.00 8.41,4.29 8.62,4.06 9.00,3.93 9.58,4.58 9.08,5.42z" fill="#dbc4a2" stroke="#a6906e" stroke-width=".04"/><path d="M9.08,5.39 8.58,5.21 8.36,4.75 8.51,4.21 9.00,3.96 9.58,4.62 9.46,4.86 9.16,5.04 9.08,5.39z" fill="#e7d3b1" stroke="#a6906e" stroke-width=".04"/>';
 for(const [d,fill,stroke] of carthageSurveyPlan(zone))details+='<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".09"/>';
 return start+base+details+'</g>';
}

function mhScaledGuideMap(zone,points,selected,path){
 const K=zone.renderScale,g=zone.renderGrid,w=408,h=304,cell=11,cx=w/2,cy=150,X=x=>cx+(x-state.px)*cell/K,Y=y=>cy+(y-state.py)*cell/K;
 const fill=t=>t==='~'||t==='='?'#6a9698':t==='#'||t==='W'?'#88775e':'LFBMHC'.includes(t)?'#b7a181':'#d6c7a4';
 const c0=Math.floor((state.px-K/2)/K-cx/cell)-1,c1=Math.ceil((state.px-K/2)/K+(w-cx)/cell)+1,r0=Math.floor((state.py-K/2)/K-cy/cell)-1,r1=Math.ceil((state.py-K/2)/K+(h-cy)/cell)+1;
 let base='';
 for(let r=Math.max(0,r0);r<=Math.min(g.length-1,r1);r++){const row=g[r];for(let c=Math.max(0,c0);c<=Math.min(row.length-1,c1);){const col=fill(row[c]);let e=c+1;while(e<=Math.min(row.length-1,c1)&&fill(row[e])===col)e++;
  base+='<rect x="'+X(c*K-.5).toFixed(1)+'" y="'+Y(r*K-.5).toFixed(1)+'" width="'+((e-c)*cell+.3).toFixed(1)+'" height="'+(cell+.3).toFixed(1)+'" fill="'+col+'"/>';c=e;}}
 const line=path?.length>1?'<polyline points="'+path.map(p=>X(p.x).toFixed(1)+','+Y(p.y).toFixed(1)).join(' ')+'" fill="none" stroke="#f5d38e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>':'';
 let marks='';
 for(const p of points){const chosen=p.id===selected?.id,x=X(p.x),y=Y(p.y);if(!chosen&&(x<-10||y<-10||x>w+10||y>h+10))continue;
  const px=Math.max(12,Math.min(w-12,x)),py=Math.max(30,Math.min(h-22,y)),symbol=p.site?'名所':p.kind==='exit'?'門':p.kind==='building'?'入':p.kind==='person'?'人':p.kind==='object'?'箱':p.done?'✓':'◇';
  marks+=`<g role="button" tabindex="0" data-action="guide-select" data-guide-id="${escapeHTML(p.id)}" aria-label="${escapeHTML(p.title)}" aria-pressed="${chosen}" class="guideMapPoint"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${chosen?11:9}" fill="${chosen?'#e4c18a':'#152b2c'}" stroke="${chosen?'#fff3c4':p.done?'#a4b78d':'#c9bf9d'}" stroke-width="${chosen?2:1}"/><text x="${px.toFixed(1)}" y="${(py+4).toFixed(1)}" text-anchor="middle" fill="${chosen?'#102224':'#ece6ce'}" font-size="${symbol.length>1?8:11}" aria-hidden="true">${symbol}</text></g>`;
 }
 return `<svg viewBox="0 0 ${w} ${h}" class="guideMap" role="group" aria-label="${escapeHTML(zone.shortTitle||zone.title)}の探索用略図"><g aria-hidden="true" pointer-events="none">${base}</g><text x="385" y="18" fill="#d8c9a1" font-size="12" text-anchor="end">北</text>${line}${marks}<circle cx="${cx}" cy="${cy}" r="6" fill="#fff7df" stroke="#263432" stroke-width="2" pointer-events="none"/><text x="16" y="302" fill="#b7c5b5" font-size="11">白丸：現在地　金の線：選んだ目的地までの道　1マス40 m</text></svg>`;
}
function localGuideMap(zone,points,selected,path){if(zone.renderScale&&zone.renderGrid)return mhScaledGuideMap(zone,points,selected,path);
 const unit=24,ox=12,oy=28,w=408,h=304,terrain=localTerrainPlan(zone,ox,oy,unit);
 const line=path?.length>1?`<polyline points="${path.map(p=>(ox+p.x*unit+12)+','+(oy+p.y*unit+12)).join(' ')}" fill="none" stroke="#f5d38e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:'';
 let marks='';
 for(const [i,p]of points.entries()){
  const chosen=p.id===selected?.id,cx=ox+p.x*unit+12,cy=oy+p.y*unit+12,symbol=p.site?'名所':p.kind==='exit'?'門':p.kind==='building'?'入':p.kind==='person'?'人':p.kind==='object'?'箱':p.done?'✓':'◇';
  marks+=`<g role="button" tabindex="0" data-action="guide-select" data-guide-id="${escapeHTML(p.id)}" aria-label="${escapeHTML(p.title)}" aria-pressed="${chosen}" class="guideMapPoint"><circle cx="${cx}" cy="${cy}" r="${chosen?11:9}" fill="${chosen?'#e4c18a':'#152b2c'}" stroke="${chosen?'#fff3c4':p.done?'#a4b78d':'#c9bf9d'}" stroke-width="${chosen?2:1}"/><text x="${cx}" y="${cy+4}" text-anchor="middle" fill="${chosen?'#102224':'#ece6ce'}" font-size="${symbol.length>1?8:11}" aria-hidden="true">${symbol}</text></g>`;
 }
 const px=ox+state.px*unit+12,py=oy+state.py*unit+12;
 return `<svg viewBox="0 0 ${w} ${h}" class="guideMap" role="group" aria-label="${escapeHTML(zone.shortTitle||zone.title)}の探索用略図"><text x="385" y="18" fill="#d8c9a1" font-size="12" text-anchor="end">北</text>${terrain}${line}${marks}<circle cx="${px}" cy="${py}" r="6" fill="#fff7df" stroke="#263432" stroke-width="2" pointer-events="none"/><text x="16" y="302" fill="#b7c5b5" font-size="11">白丸：現在地　金の線：選んだ目的地までの道</text></svg>`;
}
function renderLocalGuide(){
 const zone=getCurrentZone(),points=fieldGuidePoints(zone),objective=getFieldObjective(zone);
 if(!points.some(p=>p.id===localGuideSelection))localGuideSelection=objective.point?.id||points[0]?.id||null;
 const selected=points.find(p=>p.id===localGuideSelection),path=selected?guideWalkPath(zone,selected.x,selected.y):null;
 const shown=localGuideFilter==='recommended'?localGuideRecommended(points,objective,zone):points.filter(p=>localGuideFilter==='all'||(localGuideFilter==='places'?['building','exit','object'].includes(p.kind):p.kind===localGuideFilter));
 const completed=points.filter(p=>p.kind==='record'&&p.done).length,total=points.filter(p=>p.kind==='record').length;
 const city=zone.parentCity||zone.cityNodeId||zone.id;
 document.getElementById('localGuideDocument').innerHTML=`<div class="guideIntro"><p>${escapeHTML(zone.shortTitle||zone.title.replace(/^\d+\.\s*/,''))}</p><h3>${escapeHTML(objective.text)}</h3><span>${total?'調査 '+completed+' / '+total+' 件':'街道の案内'} · 行き先を選んで歩く</span></div><div class="guideLayout"><section class="guidePlan" aria-label="目的地と周辺の略図"><div class="guideSelected" role="status"><span>${selected?escapeHTML(GUIDE_GROUPS[selected.kind]):'目的地'}</span><h4>${selected?escapeHTML(selected.title):'目的地はありません'}</h4><p>${selected?escapeHTML(guidePointText(selected,path)):''}</p><button type="button" data-action="guide-walk" ${!selected||!path?'disabled':''}>${path&&path.length<=2?(selected?.kind==='person'?'話しかける':selected?.kind==='building'||selected?.kind==='exit'?'ここへ進む':'ここを調べる'):'ここへ歩く'}</button></div>${localGuideMap(zone,points,selected,path)}<details class="guideEvidence" data-reading-key="guide-evidence"><summary>年代・復元の根拠を読む</summary><p class="guideScope">歩ける道と調査地点を示す探索用の略図です。遺跡の測量図ではありません。</p>${archaeologyEntry(city)}</details></section><section class="guideDestinations" aria-label="目的地一覧">${zone.isDistrict?'<p class="guideDistrictHint">この地区の探索は自由です。出口から街に戻れます。</p>':zone.districtDoors?.length?'<p class="guideDistrictHint">街の中から、別の地区へも歩いて入れます。</p>':''}<div class="guideFilters" role="group" aria-label="案内の種類">${[['recommended','おすすめ'],['person','人物'],['places','建物・出口'],['all','すべて']].map(([key,label])=>`<button type="button" data-action="guide-filter" data-guide-filter="${key}" aria-pressed="${localGuideFilter===key}">${label}</button>`).join('')}</div><div class="guidePointList">${shown.length?shown.map(p=>{const route=guideWalkPath(zone,p.x,p.y);return `<button type="button" data-action="guide-select" data-guide-id="${escapeHTML(p.id)}" aria-pressed="${p.id===localGuideSelection}"><span class="guidePointSymbol" aria-hidden="true">${p.kind==='record'?(p.done?'✓':'◇'):p.kind==='person'?'話':p.kind==='exit'?'門':p.kind==='object'?'箱':p.id.startsWith('district:')?'道':'入'}</span><span><strong>${escapeHTML(p.title)}</strong><small>${escapeHTML(guidePointText(p,route))}</small></span></button>`;}).join(''):'<p class="guideEmpty">この種類の目的地はありません。</p>'}</div></section></div>`;
 window.TEMPLE_PHOTOS?.addGuide(document.getElementById('localGuideDocument'),zone);
}
function openLocalGuide(){
 if(state.currentTab!=='field')return;
 localGuideSelection=null;localGuideFilter='recommended';
 document.getElementById('fieldCameraTools').open=false;
 renderLocalGuide();openReader('local-guide');
}
function walkLocalGuide(){
 const zone=getCurrentZone(),point=fieldGuidePoints(zone).find(p=>p.id===localGuideSelection);
 if(!point||!guideWalkPath(zone,point.x,point.y))return;
 closeReader(false);document.getElementById('fieldDialogueBoxWrap').classList.add('hidden');
 document.getElementById('fieldGuideBtn').focus({preventScroll:true});
 walkTowardTile(point.x,point.y,point.id);
}
// Mani's words are part of the story. They point to the same records and people as the field guide.
function maniDirection(zone, point) {
 if (zone.indoor) return null;
 const next = NODES.find(node => !state.clearedNodes.includes(node.id));
 const part1 = window.MH_STORY?.part1 || [];
 if (!state.finale?.completed && part1.length && part1.every(id => state.clearedNodes.includes(id))) return {key:'finale', text:'アッダー、エジプトの八つの調査印がそろったね。旅のメニューから第1部の終章を開いてごらん。アレクサンドリアで、君の証言を待つ人がいる。'};
 if (!next) return null;
 if (zone.id === zone.cityNodeId && point && !point.done) {
  if (point.kind === 'record') {
   const text = point.id === 'record:lm_ctes_seal'
    ? 'アッダー、私の声が届くか。「西方宣教の史料」を調べてごらん。私が君を西へ送ったわけを思い出すだろう。'
    : 'アッダー、「'+point.title+'」をよく見てごらん。君はそこに何を見つけるだろう。';
   return {key:zone.id+'/'+point.id, text};
  }
  if (point.kind === 'person' && point.title.startsWith('都市ボス｜')) {
   const name = point.title.replace(/^都市ボス｜/, '');
   return {key:zone.id+'/'+point.id, text:'アッダー、'+name+'を訪ねなさい。旅で得た知識を、自分の言葉で伝えてごらん。'};
  }
 }
 if (zone.id === next.id) return null;
 return {key:'city/'+next.id, text:'アッダー、次の調査印は'+next.name+'にある。地図を開いて、そこまでの道をたどってごらん。'};
}

const maniWhispers = (() => {
 let objective = null, activeKey = '', expires = 0, quietSince = null, lastState = null;
 const panel = () => document.getElementById('maniWhisper');

 function hide() {
  if (!activeKey) return;
  activeKey = '';
  panel().hidden = true;
  if (window.REALISTIC_VOICE?.mode === 'mani-guidance') window.REALISTIC_VOICE.stop();
 }

 function check() {
  const now = performance.now(), voice = window.REALISTIC_VOICE;
  if (lastState !== state) { hide(); quietSince = null; lastState = state; }
  if (!state.storyStarted || state.currentTab !== 'field' || document.hidden ||
      fieldPaused() || encounterPending || queuedWalkTimer ||
      document.querySelector('#mealPop:not(.hidden), #toastBanner:not(.hidden)') ||
      !document.getElementById('fieldDialogueBoxWrap').classList.contains('hidden') ||
      (voice?.mode && voice.mode !== 'mani-guidance') || window.speechSynthesis?.speaking) {
   hide(); quietSince = null; return;
  }
  if (quietSince === null) quietSince = now;
  const previous = state.maniGuidance;
  const steps = state.stepsTaken - (previous?.step ?? 0);
  const quiet = now - quietSince;
  const due = quiet >= 1200 && (steps >= (previous ? 28 : 4) || quiet >= (previous ? 55000 : 14000));
  if (!activeKey && !due) return;
  const tip = maniDirection(getCurrentZone(), objective);
  if (activeKey && (!tip || tip.key !== activeKey || (now >= expires && voice?.mode !== 'mani-guidance'))) hide();
  if (!due || !tip || activeKey || tip.key === previous?.key) return;
  activeKey = tip.key;
  document.getElementById('maniWhisperText').textContent = tip.text;
  panel().hidden = false;
  expires = now + 14000;
  quietSince = now;
  state.maniGuidance = {key:tip.key, step:state.stepsTaken};
  saveState();
  if (state.voiceEnabled && voice?.hasClip(tip.text, 'マニ', 'mani')) {
   window.speakDialogue('マニ', tip.text, null, {mode:'mani-guidance', sceneId:'mani'});
  }
 }

 function init() {
  document.getElementById('maniWhisperPortrait').src = document.getElementById('starterManiPortrait').src;
  document.addEventListener('visibilitychange', check);
  setInterval(check, 450);
 }
 return {init, setObjective(point) { objective = point; }};
})();

function updateFieldWayfinding(){
 const heading=document.getElementById('localName');if(heading){heading.title=heading.textContent;heading.setAttribute('aria-label',heading.textContent);}
 const zone=getCurrentZone(),button=document.getElementById('fieldExitBtn');
 if(button){button.textContent=zone.id==='alexandria_polis'?'街を出る':zone.isDistrictRoom?'地区へ戻る':zone.indoor?'建物を出る':zone.isDistrict?'街へ戻る':'街を出る';button.setAttribute('aria-label',zone.id==='alexandria_polis'?'街の出口と行き先を選ぶ':zone.isDistrictRoom?'建物を出て地区へ戻る':zone.indoor?'建物を出て街へ戻る':zone.isDistrict?'地区の出口から街へ戻る':'街の出口と行き先を選ぶ');}
 const objective=getFieldObjective(zone);
 maniWhispers.setObjective(objective.point); mhWalkView.objective(zone.id,objective.point);
 document.getElementById('localTask').textContent=objective.text;
 const goal=document.getElementById('fieldObjectiveBtn');
 goal.disabled=!objective.point;
 goal.title=objective.point?'目的地へ歩く：'+objective.point.title:objective.text;
 updateSimpleFieldAction();
}

let readerActive=null,readerReturnFocus=null;
function readerIsOpen(){return !document.getElementById('readerModal').classList.contains('hidden');}
function closeReader(restoreFocus=true){
 const modal=document.getElementById('readerModal');if(!modal)return;
 if(readerActive){const r=readerActive;if(r.before?.parentNode===r.home)r.home.insertBefore(r.node,r.before);else r.home.appendChild(r.node);readerActive=null;}
 modal.classList.add('hidden');
 if(restoreFocus&&readerReturnFocus?.getClientRects?.().length)readerReturnFocus.focus();
 readerReturnFocus=null;
 if(restoreFocus&&titlePanelReturn){titlePanelReturn=null;opening.showCover();}
}
function rewardReaderPage(key){
 const def = READER_DOCUMENTS[key];
 const section = document.getElementById(def.anchor || def.id);
 if (!def.reading || !section?.childElementCount || (def.anchor && !section.querySelector('p'))) return;
 const page = typeof def.reading === 'function' ? def.reading() : def.reading;
 if (page) FIELD_RULES.rewardReading('reader:' + key + (page === true ? '' : ':' + page));
}

function openReader(key){
 const def=READER_DOCUMENTS[key];if(!def)return;
 const node=document.getElementById(def.id);if(!node)return;
 const focus=document.activeElement;closeReader(false);haltNavigation();stopCurrentSpeech();
 readerReturnFocus=focus;readerActive={node,home:node.parentNode,before:node.nextSibling};
 const body=document.getElementById('readerBody');body.appendChild(node);body.scrollTop=0;
 document.getElementById('readerTitle').textContent=def.title;
 document.getElementById('readerModal').classList.remove('hidden');
 document.getElementById('readerCloseBtn').focus({preventScroll:true});
 if(!def.anchor)requestAnimationFrame(()=>{if(readerActive?.node===node)body.scrollTop=0;});
 if(def.anchor){const target=document.getElementById(def.anchor);target?.scrollIntoView?.({block:'start',behavior:'auto'});}
 if(key==='codex-search')document.getElementById('codexSearchInput').focus();
 rewardReaderPage(key);
}
function readerKey(e){
 if(!readerIsOpen())return false;
 if(e.key==='Escape'){e.preventDefault();closeReader();return true;}
 if(e.key==='Tab'){
  const a=[...document.getElementById('readerModal').querySelectorAll('button,a,input,select,summary,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);
  const i=a.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1]?.focus();}
  else if(!e.shiftKey&&(i<0||i===a.length-1)){e.preventDefault();a[0]?.focus();}
 }
 return true;
}

let battlePopupReturn=null,battleViewportQueued=false;
function battleEscape(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function openBattleDetails(mode='question'){
 const b=state.battle;if(!b)return;
 const modal=document.getElementById('battleDetailModal'),body=document.getElementById('battleReadingContent'),commands=document.getElementById('battleCommands');
 const q=b.questions[b.currentIndex]||b.questions[0];
 if(modal.classList.contains('hidden'))battlePopupReturn=document.activeElement;
 modal.dataset.mode=mode;commands.hidden=mode!=='commands';commands.style.display=mode==='commands'?'block':'none';commands.classList.toggle('hidden',mode!=='commands');commands.open=true;
 body.classList.toggle('hidden',mode==='commands');
 const title={commands:'旅の技と道具',question:'問題と選択肢',explanation:'解説と出典',hint:'史料を読む手がかり',outcome:'論戦の記録'}[mode]||'史料を読む';
 document.getElementById('battleDetailTitle').textContent=title;
 if(mode!=='commands'){
  const question='<p class="battlePopupObjective">'+battleEscape(battleObjectiveText(b))+'。時間制限はありません。</p><h3>'+battleEscape(q.q)+'</h3>';
  const source=typeof q.sourceUrl==='string'&&/^https?:\/\//.test(q.sourceUrl)?'<a href="'+battleEscape(q.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+battleEscape(q.sourceLabel||'出典を開く')+'</a>':'';
  if(mode==='hint')body.innerHTML=question+'<p>'+battleEscape(b.hintShown?q.hint:'問題の「ヒント」から手がかりを確認できます。')+'</p>';
  else if(mode==='explanation')body.innerHTML=question+(b.selectedChoice!==q.answer?'<p>あなたの回答：'+battleEscape(q.choices[b.selectedChoice]||'—')+'</p>':'')+'<p><strong>正解：'+battleEscape(q.choices[q.answer])+'</strong></p><p>'+battleEscape(q.explanation)+'</p>'+source;
  else if(mode==='outcome')body.innerHTML='<h3>'+battleEscape(document.getElementById('battleOutcomeTitle').textContent)+'</h3><p>'+battleEscape(document.getElementById('battleOutcomeDesc').textContent)+'</p><button type="button" data-action="retry-battle">もう一度挑む</button>';
  else body.innerHTML=question+'<div class="battleFullChoices">'+q.choices.map((text,index)=>'<button type="button" class="battleFullChoice" data-action="answer-choice" data-choice-idx="'+index+'" '+(b.answeredCurrent||b.finished||b.hiddenChoiceIndices.includes(index)?'disabled':'')+'><b>'+['A','B','C','D'][index]+'</b><span>'+battleEscape(text)+'</span></button>').join('')+'</div>'+(b.hintShown?'<p><strong>手がかり</strong><br>'+battleEscape(q.hint)+'</p>':'')+'<button type="button" data-action="replay-battle-voice">問題を読み上げる</button>';
 }
 modal.classList.remove('hidden');haltNavigation();document.getElementById('battleDetailBody').scrollTop=0;document.getElementById('battleDetailClose').focus({preventScroll:true});
 const reading = mode === 'question' || (mode === 'explanation' && b.answeredCurrent && q.explanation)
   || (mode === 'hint' && b.hintShown && q.hint);
 if (q.id && reading) FIELD_RULES.rewardReading('quiz:' + q.id + ':' + mode);
}
function closeBattleDetails(){
 const modal=document.getElementById('battleDetailModal');if(!modal)return;modal.classList.add('hidden');
 if(battlePopupReturn&&battlePopupReturn.isConnected!==false)battlePopupReturn.focus?.({preventScroll:true});battlePopupReturn=null;
}
function battlePopupKey(e){
 const modal=document.getElementById('battleDetailModal');if(!modal||modal.classList.contains('hidden'))return false;
 if(e.key==='Escape'){e.preventDefault();closeBattleDetails();return true;}
 if(e.key==='Tab'){
  const items=[...modal.querySelectorAll('button,a[href],summary,[tabindex="0"]')].filter(el=>!el.disabled&&!el.closest('.hidden')&&el.getClientRects().length);
  if(!items.length){e.preventDefault();return true;}
  const first=items[0],last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus({preventScroll:true});}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus({preventScroll:true});}
 }
 return true;
}
function queueBattleViewportLayout(){
 if(battleViewportQueued)return;battleViewportQueued=true;
 requestAnimationFrame(()=>{battleViewportQueued=false;syncBattleViewport();});
}
function syncBattleViewport(){
 const view=document.getElementById('viewBattle');if(!view||state.currentTab!=='battle')return;
 view.scrollTop=0;document.getElementById('battleDeck').scrollTop=0;document.getElementById('quizCard').scrollTop=0;
 document.querySelectorAll('#quizChoicesGrid .choice-btn').forEach(btn=>{
  const text=btn.querySelector('span:last-child');const truncated=!!text&&text.scrollHeight>text.clientHeight+6;
  btn.dataset.truncated=String(truncated);
  if(truncated)btn.title='全文を確認して回答する';else btn.removeAttribute('title');
 });
 const canvas=document.getElementById('lightBattleCanvas'),size=battleSurfaceSize();
 if(canvas.width!==Math.round(size.width*size.dpr)||canvas.height!==Math.round(size.height*size.dpr))initBattleCanvas();
}
function initBattleFixedViewport(){
 if(typeof ResizeObserver!=='undefined'){
  const observer=new ResizeObserver(queueBattleViewportLayout);observer.observe(document.getElementById('viewBattle'));observer.observe(document.getElementById('battleStageWrap'));
 }
 window.addEventListener('resize',queueBattleViewportLayout);
}

    function bindEvents() {
      document.addEventListener('toggle', event => {
        const detail = event.target;
        if (detail.open && detail.dataset.readingKey && !document.hidden && detail.getClientRects().length
          && detail.closest('[role="dialog"]:not(.hidden)') && !detail.closest('[inert]')) {
          FIELD_RULES.rewardReading('section:' + detail.dataset.readingKey);
        }
      }, true);
      document.addEventListener('keydown',e=>{const point=e.target.closest?.('.archMapFeature');if(point&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();archaeologySelectFeature(point.dataset.archFeature,true);}});
      document.addEventListener('change',e=>{if(e.target.id==='archCitySelect')openArchaeologyPlan(e.target.value);});
      document.addEventListener('keydown',e=>{const p=e.target.closest?.('.guideMapPoint');if(p&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();localGuideSelection=p.dataset.guideId;renderLocalGuide();document.querySelector('#localGuideDocument [data-action="guide-walk"]')?.focus();}});

      document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn || btn.disabled) return;
        const action = btn.dataset.action;
        if (!action) return;
        if(archaeologyAction(action,btn))return;
        if(conversationAction(action,btn))return;
        if(action==='talk-companion'){document.getElementById('campMenuModal').classList.add('hidden');openCompanionTalk(btn.dataset.species);return;}
        if(action==='talk-mani'){document.getElementById('campMenuModal').classList.add('hidden');openManiConversation();return;}
        if(action==='battle-conversation'){if(canTalkBeforeBattle())openBattleConversation();return;}
        if(action.startsWith('title-')){openTitlePanel(action.slice(6));return;}
        if(action==='journey-journal'){openJourneyJournal();return;}
        if(action==='journey-epilogue'){openJourneyEpilogue();return;}
        if(action==='journey-place'){closeReader(false);switchTab('map');selectNode(btn.dataset.node,true);return;}
        if(action==='journey-guide'){closeReader(false);switchTab('field');if(typeof openLocalGuide==='function')openLocalGuide();return;}
        if(action==='starter-open'){openStarterChoice(needsStarterChoice());return;}
        if(action==='starter-select'){selectStarterCandidate(btn.dataset.starterId);return;}
        if(action==='starter-confirm'){confirmStarterChoice();return;}
        if(action==='starter-close'){closeStarterChoice();return;}
        if(action==='talk-starter-companion'){if(getStarterCompanion())openStarterCompanionTalk();else openStarterChoice(needsStarterChoice());return;}
        if(action==='guide-open'){openLocalGuide();return;}
        if(action==='field-pad-toggle'){toggleFieldPad();return;}
        if(action==='guide-select'){
          if(!readerIsOpen()||readerActive?.node.id!=='localGuideDocument'||!fieldGuidePoints().some(p=>p.id===btn.dataset.guideId))return;
          localGuideSelection=btn.dataset.guideId;renderLocalGuide();document.querySelector('#localGuideDocument [data-action="guide-walk"]')?.focus();return;
        }
        if(action==='guide-filter'){
          if(!['recommended','all','record','person','places'].includes(btn.dataset.guideFilter))return;
          localGuideFilter=btn.dataset.guideFilter;renderLocalGuide();document.querySelector('#localGuideDocument [data-guide-filter="'+localGuideFilter+'"]')?.focus();return;
        }
        if(action==='guide-walk'){walkLocalGuide();return;}
        if(action==='reader-open'){openReader(btn.dataset.reader);return;}
        if(action==='reader-close'){closeReader();return;}
        if(readerIsOpen()&&['reset-progress','open-prologue','open-camp-modal','open-voice-modal','select-node'].includes(action))closeReader(false);
        ensureAudio();
        if(action==='battle-open-details'){openBattleDetails(btn.dataset.mode||'question');return;}
        if(action==='battle-close-details'){if(btn.id==='battleDetailModal'&&e.target!==btn)return;closeBattleDetails();return;}
        if(action==='answer-choice'&&btn.closest('#quizChoicesGrid')&&btn.dataset.truncated==='true'){openBattleDetails('question');return;}
        if((action==='answer-choice'||action==='retry-battle')&&btn.closest('#battleDetailModal'))closeBattleDetails();
        if(action==='use-skill'&&btn.dataset.skill==='hint'&&state.battle?.hintShown){openBattleDetails('hint');return;}
        if(["open-camp-modal","open-voice-modal","open-evidence","open-prologue","reset-progress"].includes(action))haltNavigation();
        if(action==="opponent-profile"){if(canTalkBeforeBattle())openBattleConversation();else if(typeof openDiscoveryCard==='function')openOpponentProfile();return;}

        if(action==="camp-jump"){
          const allowed=['travelSection','campExploreDetails','campSuppliesDetails','campCollectionsDetails','campSettingsDetails','campSaveDetails'];
          const id=btn.dataset.section;if(!allowed.includes(id))return;
          const target=document.getElementById(id);if(!target)return;
          if(target.tagName==='DETAILS')target.open=true;
          target.setAttribute('tabindex','-1');
          document.querySelectorAll('[data-action="camp-jump"]').forEach(el=>el.setAttribute('aria-current',el===btn?'true':'false'));
          target.scrollIntoView?.({block:'start',behavior:'auto'});target.focus();sfxSelect();return;
        }
        if(action==='discovery-close'){closeDiscoveryCard();return;}
        if(action==='discovery-journal'){closeDiscoveryCard(false);switchTab('codex');if(typeof openReader==='function')openReader('codex-discoveries');else document.getElementById('discoveryJournalHeading').focus();return;}
        if(action==='discovery-open'){const item=discoveryCatalogue().find(x=>x.id===btn.dataset.discoveryId&&x.recorded);if(item)openDiscoveryCard({...item,newDiscovery:false});return;}
        if(action==="inn-close"){closeInn();return;}
        if(action==="inn-rest"){restAtInn();return;}
        if(action==="inn-work"){beginInnWork();return;}
        if(action==="replay-prologue"){PROLOGUE.open();return;}
        if(action.startsWith("intro-")){opening.action(action);return;}
        if(action==="open-exit-menu"){if(state.zoneId==="alexandria_polis")openTravelMenu();else if(getCurrentZone().indoor)travelThroughExit('down',state.zoneId);else if(getCurrentZone().isDistrict)travelThroughExit('down',state.zoneId);else openTravelMenu();return;}
        if(action==="travel-exit"){travelThroughExit(btn.dataset.exitDirection,btn.dataset.originZone);return;}
        if(action==="open-evidence"){openEvidence();return;}
        if(action==="close-evidence"){closeEvidence();return;}
        if(action.startsWith("lens-")){diorama.control(action);return;}
        if (action === "open-camp-modal") {
          document.getElementById("campCloseBtn").innerHTML='ゲームに戻る <span aria-hidden="true">×</span>';
          renderFieldSidebars();
          document.getElementById("campMenuModal").classList.remove("hidden");
          document.getElementById("campCloseBtn").focus();
          sfxSelect();
        } else if (action === "close-camp-modal") {
          document.getElementById("campMenuModal").classList.add("hidden");
          if(titlePanelReturn){titlePanelReturn=null;opening.showCover();}else document.getElementById("openCampMenuBtn").focus();
          sfxSelect();
        } else if (action === "close-dialogue" || action === "dismiss-or-advance-dialogue") {
          document.getElementById("fieldDialogueBoxWrap").classList.add("hidden");
          stopCurrentSpeech();
          updateSimpleFieldAction();
        } else if (action === "close-prologue") {
          openJourney();
          
        } else if (action === "open-prologue") {
          document.getElementById("campMenuModal").classList.add("hidden");
          opening.showCover();mhPersist.title(true);
        } else if (action === "switch-tab") {
          sfxSelect();
          switchTab(btn.dataset.tab || "field");
        } else if (action === "toggle-voice") {
          state.voiceEnabled = !state.voiceEnabled;
          if (!state.voiceEnabled) stopCurrentSpeech();
          else speakDialogue("音声案内", "セリフの音声読み上げを有効にしました。", state.preferredVoice);
          renderHUD();
          saveState();
        } else if (action === "open-voice-modal") {
          renderBrowserVoiceControls();document.getElementById('voiceSettingsModal').classList.remove('hidden');document.getElementById('browserVoiceSelect').focus();
        } else if (action === "close-voice-modal") {
          stopCurrentSpeech();document.getElementById('voiceSettingsModal').classList.add('hidden');document.getElementById('openCampMenuBtn').focus();
        } else if (action === "save-voice-modal") {
          saveBrowserVoiceSettings();stopCurrentSpeech();document.getElementById('voiceSettingsModal').classList.add('hidden');saveState();showToast('読み上げ設定を保存しました');
        } else if (action === "test-voice") {
          saveBrowserVoiceSettings();state.voiceEnabled=true;renderHUD();speakDialogue('アッダー','史料と年代を確かめながら、古代の都市を探索しましょう。');
        } else if (action === "replay-field-voice") {
          state.voiceEnabled = true;
          renderHUD();
          speakDialogue(lastFieldSpeech.speaker, lastFieldSpeech.text, lastFieldSpeech.voice);
        } else if (action === "replay-battle-voice") {
          state.voiceEnabled = true;
          renderHUD();
          speakCurrentBattleQuestion();
        } else if (action === "music-preview") {
          state.bgmEnabled=true;if((state.bgmVolume??70)===0)state.bgmVolume=70;
          ensureAudio();stopAmbientBgm();updateAmbientBgm();renderHUD();saveState();
        } else if (action === "toggle-bgm") {
          state.bgmEnabled = !state.bgmEnabled;
          ensureAudio();
          updateAmbientBgm();
          renderHUD();
          saveState();
          showToast(state.bgmEnabled ? "♫ ゲームのオリジナル音楽を再生します" : "創作BGMを停止しました");
        } else if (action === "toggle-sound") {
          state.soundEnabled = !state.soundEnabled;
          renderHUD();
          saveState();
          if (state.soundEnabled) sfxSelect();
        } else if (action === "move-dir") {
          /* handled smoothly by pointerdown hold engine */
        } else if (action === "field-objective") {
          followFieldObjective();
        } else if (action === "field-interact") {
          interactInFront();
        } else if (action === "field-wild-test") {
          triggerWildEncounterInCurrentZone();
        } else if (action === "visit-healer") {
          enterInterior("inn");
        } else if (action === "toggle-warp-panel") {
          document.getElementById("warpPanelBox").classList.toggle("hidden");
        } else if (action === "warp-zone") {
          const zId = btn.dataset.zoneId;
          if (zId && OVERWORLD_ZONES[zId]) {
            sfxSelect();
            const pt = findSafeZoneSpawn(OVERWORLD_ZONES[zId]);
            enterZone(zId, pt.x, pt.y, true);
            switchTab("field");
          }
        } else if (action === "warp-selected-city") {
          if (OVERWORLD_ZONES[state.selectedNodeId]) {
            sfxSelect();
            const pt = findSafeZoneSpawn(OVERWORLD_ZONES[state.selectedNodeId]);
            enterZone(state.selectedNodeId, pt.x, pt.y, true);
            switchTab("field");
          }
        } else if (action === "make-lead") {
          const idx = parseInt(btn.dataset.partyIdx || "0", 10);
          if (idx > 0 && state.party[idx]) {
            const chosen = state.party.splice(idx, 1)[0];
            state.party.unshift(chosen);
            sfxSelect();
            renderHUD();
            renderFieldSidebars();
            showToast(`『${chosen.name}』を先頭にしました！`);
            saveState();
          }
        } else if (action === "use-field-potion") {
          const lead = getLeadMember();
          if (state.items.potion <= 0) { showToast("携帯食がありません。宿駅で回復しましょう！"); return; }
          if (lead.hp >= lead.maxHp) { showToast(`${lead.name}のHPは満タンです。`); return; }
          state.items.potion -= 1;
          lead.hp = Math.min(lead.maxHp, lead.hp + 65);
          sfxHealCenter();
          renderHUD();
          renderFieldSidebars();
          showToast(`${lead.name}のHPを回復しました！`);
          saveState();
        } else if (action === "use-field-elixir") {
          const lead = getLeadMember();
          if (state.items.elixir <= 0) { showToast("休憩券がありません。"); return; }
          state.items.elixir -= 1;
          lead.moves.forEach((m) => { m.pp = m.maxPp; });
          state.sophia = getMaxSophia();
          sfxHealCenter();
          renderHUD();
          renderFieldSidebars();
          showToast(`${lead.name}のわざPPを全回復しました！`);
          saveState();
        } else if (action === "poke-menu") {
          if (state.battle) {
            state.battle.activeMenu = btn.dataset.panel || "moves";
            sfxSelect();
            renderBattleState();
          }
        } else if (action === "select-move") {
          if (state.battle && !state.battle.answeredCurrent) {
            state.battle.selectedMoveIdx = parseInt(btn.dataset.moveIdx || "0", 10);
            sfxSelect();
            applyAutoMoveBonus();
            renderBattleState();
          }
        } else if (action === "battle-item") {
          handleBattleItem(btn.dataset.item || "");
        } else if (action === "battle-switch-member") {
          const idx = parseInt(btn.dataset.partyIdx || "0", 10);
          if (state.battle && idx > 0 && state.party[idx] && state.party[idx].hp > 0) {
            const chosen = state.party.splice(idx, 1)[0];
            state.party.unshift(chosen);
            state.battle.selectedMoveIdx = 0;
            state.battle.activeMenu = "moves";
            sfxSelect();
            showToast(`ゆけっ！『${chosen.name}』！`);
            renderHUD();
            renderFieldSidebars();
            renderBattleState();
          }
        } else if (action === "flee-battle") {
          stopCurrentSpeech();
          switchTab("field");
          showToast("論戦を中断しました。続きはメニューから再開できます。");
        } else if (action === "set-map-mode") {
          setMapMode(btn.dataset.mode || "physical");
        } else if (action === "set-route-filter") {
          setRouteFilter(btn.dataset.route || "both");
        } else if (action === "select-node") {
          if (btn.dataset.nodeId) selectNode(btn.dataset.nodeId, true);
        } else if (action === "start-battle") {
          startNodeBattle(state.selectedNodeId);
        } else if (action === "retry-battle") {
          const previous = state.battle;
          if (previous && !previous.finished) return;
          if (previous && ["wild", "trainer", "review"].includes(previous.mode)) {
            // Retry the same encounter even after visiting another city. Do not
            // reuse its finished flags, summary, rewards or recording reaction.
            if (state.party.every((member) => member.hp <= 0)) rescueParty();
            state.battle = {
              mode: previous.mode, nodeId: previous.nodeId, encounterZoneId: previous.encounterZoneId,
              trainerId: previous.trainerId || null, wildSpeciesId: previous.wildSpeciesId || null,
              voicePersona: previous.voicePersona, title: previous.title,
              enemyName: previous.enemyName, enemyRole: previous.enemyRole,
              enemyType: previous.enemyType, enemyLv: previous.enemyLv,
              enemyPortrait: previous.enemyPortrait,
              enemyMaxHp: previous.enemyMaxHp, enemyHp: previous.enemyMaxHp,
              questions: previous.questions.map(cloneAndShuffleQuestion),
              currentIndex: 0, selectedMoveIdx: 0, activeMenu: "moves",
              answeredCurrent: false, hiddenChoiceIndices: [], hintShown: false,
              ardahangBoost: false, correctInBattle: 0, finished: false
            };
            sfxSelect();
            switchTab("battle");
            applyAutoMoveBonus();
            renderBattleState();
            speakCurrentBattleQuestion();
            saveState();
          } else if (previous && previous.mode === "practice") startFreePracticeQuiz();
          else startNodeBattle(previous && previous.nodeId ? previous.nodeId : state.selectedNodeId);
        } else if (action === "start-free-quiz") {
          startFreePracticeQuiz();
        } else if (action === "take-alms") {
          if (state.almsCharges <= 0) { showToast("補給回数がありません。宿屋の宿泊は金貨1枚です。書付の照合で旅費を補充できます。"); return; }
          state.almsCharges -= 1;
          healEntireParty();
          sfxHealCenter();
          renderHUD();
          renderFieldSidebars();
          showToast("携帯の補給を1回分使い、全員のHP・PP・SPを回復しました。");
          saveState();
        } else if (action === "answer-choice") {
          handleAnswerChoice(parseInt(btn.dataset.choiceIdx || "0", 10));
        } else if (action === "use-skill") {
          handleUseSkill(btn.dataset.skill || "");
          if(btn.dataset.skill==='hint'&&state.battle?.hintShown)openBattleDetails('hint');
        } else if (action === "next-question") {
          handleNextQuestion();
        } else if (action === "reset-progress") {
          document.getElementById("resetConfirmModal").classList.remove("hidden");
        } else if (action === "cancel-reset") {
          document.getElementById("resetConfirmModal").classList.add("hidden");
          if(titlePanelReturn){titlePanelReturn=null;opening.showCover();}
        } else if (action === "confirm-reset") {
          document.getElementById("resetConfirmModal").classList.add("hidden");
          unlockFutureSaveForReset();
          state = createInitialState();
          mhPersist.adopt();saveState();
          INTERIOR_ZONES.alexandria_polis?.spawn ? enterZone("alexandria_polis", INTERIOR_ZONES.alexandria_polis.spawn.x, INTERIOR_ZONES.alexandria_polis.spawn.y, false) : enterZone("alexandria", 10, 7, false);
          renderSelectedNodeDossier();
          renderMapOverlays();
          renderChronicleView();
          switchTab("field");
          titlePanelReturn=null;opening.showCover();opening.begin();
        }
      });

      const owCanvas = document.getElementById("overworldCanvas");
      if (owCanvas) {
        owCanvas.addEventListener("pointermove", (e) => {
          const point=paintedPoint(e);
          if(!point){hoverTile=null;return;}
          const tx=point.x,ty=point.y;
          hoverTile = { x: tx, y: ty };
          const badge = document.getElementById("tileHoverBadge");
          if (!badge) return;
          const zone = getCurrentZone();
          const lm = (zone.landmarks || []).find((l) => l.x === tx && l.y === ty);
          const npc = zone.npcs.find((n) => n.x === tx && n.y === ty && !(n.role === "chest" && state.openedChests.includes(n.id)));
          const ch = zone.grid[ty][tx];
          if (lm) badge.textContent = `クリックで史跡調査: ${lm.label}`;
          else if (npc) badge.textContent = `クリックで対話・試問: ${npc.name}`;
          else if (ch === "H") badge.textContent = "クリックで宿屋に入る";
          else if (ch === "^" || ch === "v" || ch === "<" || ch === ">") badge.textContent = "クリックで隣接都市・街道へ移動";
          else badge.textContent = `クリックで自動歩行 (${tx}, ${ty})`;
        });
        owCanvas.addEventListener("pointerleave", () => { hoverTile = null; });
        bindCanvasTap(owCanvas,paintedPoint);
      }

      const soundtrackSelect=document.getElementById('soundtrackSelect');
      for(const [id,track] of Object.entries(SOUNDTRACKS)){
        soundtrackSelect.add(new Option(track.title+' — '+track.place,id));
      }
      soundtrackSelect.addEventListener('change',e=>setSoundtrackChoice(e.target.value));
      document.getElementById('musicVolume').addEventListener('input',e=>setMusicVolume(e.target.value));
      const searchInput = document.getElementById("codexSearchInput");
      if (searchInput) searchInput.addEventListener("input", () => renderCodexView(searchInput.value));

      // Continuous Hold-to-Walk Gamepad & Keyboard Engine (Zero Key-Mashing Needed!)
      const activeMoveDirs = [];
      let holdMoveInterval = null;

      releaseFieldControls=()=>{mhAlex.stop();mhWalkView.manual(false);mhWalkView.sprint(false);activeMoveDirs.length=0;if(holdMoveInterval){clearInterval(holdMoveInterval);holdMoveInterval=null;}};
      function startHoldMove(dir) {
        if (!dir || state.currentTab!=="field" || document.hidden || fieldPaused()) return;
        if(queuedWalkTimer){clearInterval(queuedWalkTimer);queuedWalkTimer=null;}
        if(mhAlex.hold(dir))return;
if (!activeMoveDirs.includes(dir)) activeMoveDirs.unshift(dir);
        mhWalkView.manual(true);
        if (!holdMoveInterval) {
          movePlayer(diorama.direction(activeMoveDirs[0]));
          const advanceHold=()=>{
            if (activeMoveDirs.length === 0 || state.currentTab !== "field" || document.hidden || fieldPaused()) {
              holdMoveInterval=null;mhWalkView.manual(false);mhWalkView.sprint(false);
              return;
            }
            movePlayer(diorama.direction(activeMoveDirs[0]));
            if(activeMoveDirs.length&&state.currentTab==="field"&&!fieldPaused())holdMoveInterval=setTimeout(advanceHold,fieldStepMs());
            else {holdMoveInterval=null;mhWalkView.manual(false);}
          };
          holdMoveInterval=setTimeout(advanceHold,fieldStepMs());
        }
      }

      function stopHoldMove(dir) {mhAlex.release(dir);
        const idx = activeMoveDirs.indexOf(dir);
        if (idx >= 0) activeMoveDirs.splice(idx, 1);
        if(activeMoveDirs.length===0)mhWalkView.manual(false);
        if (activeMoveDirs.length === 0 && holdMoveInterval) {
          clearInterval(holdMoveInterval);
          holdMoveInterval = null;
        }
      }

      document.querySelectorAll('button[data-action="move-dir"]').forEach((dBtn) => {
        const dir = dBtn.dataset.dir;
        dBtn.addEventListener("pointerdown", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if(ev.isPrimary===false)return;
          dBtn.setPointerCapture?.(ev.pointerId);
          ensureAudio();
          startHoldMove(dir);
        });
        ["pointerup", "pointercancel", "lostpointercapture"].forEach((evName) => {
          dBtn.addEventListener(evName, () => stopHoldMove(dir));
        });
      });

      const keyToDir = {
        ArrowUp: "up", w: "up", W: "up",
        ArrowDown: "down", s: "down", S: "down",
        ArrowLeft: "left", a: "left", A: "left",
        ArrowRight: "right", d: "right", D: "right"
      };

      window.addEventListener("keydown", (e) => {
        if(e.key==='Escape'&&e.repeat){e.preventDefault();return;}
        if(typeof landmarkGalleryKey==='function'&&landmarkGalleryKey(e))return;
        if(starterChoiceKey(e))return;
        if(opening.key(e))return;
        if(!document.getElementById('voiceSettingsModal').classList.contains('hidden')){
          if(e.key==='Escape'){e.preventDefault();stopCurrentSpeech();document.getElementById('voiceSettingsModal').classList.add('hidden');document.getElementById('openCampMenuBtn').focus();}
          if(e.key==='Tab'){const a=[...document.getElementById('voiceSettingsModal').querySelectorAll('button,select')].filter(x=>!x.disabled&&x.getClientRects().length);const i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1]?.focus();}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0]?.focus();}}
          return;
        }
        if(battlePopupKey(e))return;
        if(readerKey(e))return;
        if(discoveryKey(e))return;
        if(conversationKey(e))return;
        if(!document.getElementById('innModal').classList.contains('hidden')){
          if(e.key==='Escape'){e.preventDefault();closeInn();}
          if(e.key==='Tab'){const a=[...document.getElementById('innModal').querySelectorAll('button,a,summary')].filter(x=>!x.disabled&&x.getClientRects().length);const i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1]?.focus();}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0]?.focus();}}
          return;
        }
        if(e.key==='Escape'){
          for(const id of ['importModal','resetConfirmModal','voiceSettingsModal','evidenceModal','campMenuModal']){
            const el=document.getElementById(id);if(!el.classList.contains('hidden')){e.preventDefault();el.classList.add('hidden');haltNavigation();if(id==='importModal')pendingImport=null;if(titlePanelReturn){titlePanelReturn=null;opening.showCover();}return;}
          }
        }
        if(e.target.closest?.('button,a,summary')&&['Enter',' '].includes(e.key))return;

        if(!document.getElementById('evidenceModal').classList.contains('hidden')){
          if(e.key==='Escape'){e.preventDefault();closeEvidence();}
          if(e.key==='Tab'){const a=[...document.getElementById('evidenceModal').querySelectorAll('button,a,summary')].filter(x=>x.getClientRects().length);const i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1]?.focus();}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0]?.focus();}}
          return;
        }
        if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
        if(state.currentTab==='field'&&!fieldPaused()&&['q','e'].includes(e.key.toLowerCase())){if(!e.repeat)diorama.control(e.key.toLowerCase()==='q'?'lens-left':'lens-right');return;}
        if (e.key === "Escape" || e.key === "m" || e.key === "M") {
          const camp = document.getElementById("campMenuModal");
          if (camp && !camp.classList.contains("hidden")) { camp.classList.add("hidden"); return; }
          if (state.currentTab === "field" && document.getElementById("prologueModal").classList.contains("hidden")) {
            renderFieldSidebars();
            camp.classList.remove("hidden");
            return;
          }
        }

        if (!document.getElementById("prologueModal").classList.contains("hidden")) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openJourney();
            sfxSelect();
          }
          return;
        }

        const modalOpen = !document.getElementById("resetConfirmModal").classList.contains("hidden") ||
                          !document.getElementById("voiceSettingsModal").classList.contains("hidden") ||
                          !document.getElementById("campMenuModal").classList.contains("hidden");
        if (modalOpen || !document.getElementById("importModal").classList.contains("hidden")) return;
        if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "SELECT")) return;

        if (state.currentTab === "field") {
          if(!e.repeat&&mhAlex.command(e.key.toLowerCase())){e.preventDefault();return;}
if(e.key==='Shift'){if(!fieldPaused())mhWalkView.sprint(true);return;}
          if(e.key.toLowerCase()==='v'&&window.__field3dActive&&!fieldPaused()){e.preventDefault();if(!e.repeat)mhWalkView.set(!mhWalkView.enabled);return;}
          const d = keyToDir[e.key];
          if (d) {
            e.preventDefault();
            if (!e.repeat) startHoldMove(d);
          } else if (e.key === " " || e.key === "Enter" || e.key === "z" || e.key === "Z" || (mhWalkView.active()&&e.key.toLowerCase()==="f")) {
            e.preventDefault();
            if(!e.repeat)interactInFront();
          }
        } else if (state.currentTab === "battle" && state.battle && !state.battle.finished) {
          if (!state.battle.answeredCurrent && ["1", "2", "3", "4"].includes(e.key)) {
            const idx = parseInt(e.key, 10) - 1;
            if (!state.battle.hiddenChoiceIndices.includes(idx)) handleAnswerChoice(idx);
          } else if (state.battle.answeredCurrent && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleNextQuestion();
          }
        }
      });

      window.addEventListener("keyup", (e) => {
        if(e.key==="Shift")mhWalkView.sprint(false);
        const d = keyToDir[e.key];
        if (d) stopHoldMove(d);
      });
      window.addEventListener("blur", () => { haltNavigation();saveState(); });

      window.addEventListener("resize", () => {
        if (state.currentTab === "map" && state.mapMode === "vector") loadAndRenderD3VectorMap();
        else if (state.currentTab === "battle") initBattleCanvas();
      });

      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
      }
    }

    // =========================================================================
    // 12. BOOTSTRAP
    // =========================================================================
    function initializeGame() {
      preloadHd2dAssets();
      document.querySelectorAll("img[data-portrait]").forEach((img) => {
        const key = img.getAttribute("data-portrait");
        if (key && PORTRAITS[key]) img.src = PORTRAITS[key];
      });
      initArchaeologicalUrbanPlans();initInteriorWorld();initSanctuaryWorld();
      if(typeof initRegionExpansionWorld==='function')initRegionExpansionWorld();
      if(typeof initSeaVoyageWorld==='function')initSeaVoyageWorld();
      initHistoricalOpponents();
      if(typeof initTownsfolkWorld==='function')initTownsfolkWorld();
      if(typeof initNarrativeEraWorld==='function')initNarrativeEraWorld();
      if(typeof initFinaleWorld==='function')initFinaleWorld();if(typeof initPart3World==='function')initPart3World();
      if(typeof initLibraryExpansionWorld==='function')initLibraryExpansionWorld();
      if(typeof initTempleExpansionWorld==='function')initTempleExpansionWorld();
      if(typeof initConnectingRoutesWorld==='function')initConnectingRoutesWorld();
      if(typeof initMonumentSitesWorld==='function')initMonumentSitesWorld();/*mh-papyrus-init*/if(typeof initLibraryScrollsWorld==='function')initLibraryScrollsWorld();/*mh-papyrus-init-end*/
      if(typeof initCityQuartersWorld==='function')initCityQuartersWorld();
      if(typeof initMapGeographyWorld==='function')initMapGeographyWorld();
      if(typeof initLearningDialoguesWorld==='function')initLearningDialoguesWorld();
      if(typeof initSectOpponentsWorld==='function')initSectOpponentsWorld();
      if(typeof initWorldExpansionWorld==='function')initWorldExpansionWorld();
      if(typeof initFieldRulesWorld==='function')initFieldRulesWorld();
      if(typeof initLightMealWorld==='function')initLightMealWorld();
      document.getElementById('battleOpponentProfileBtn').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(typeof openDiscoveryCard==='function')openOpponentProfile();}});
      loadSavedState();
      mhPersist.adopt();
      const resumeAtBoot=!!state.battle&&state.currentTab==="battle", continuePlay=mhPersist.auto();
      bindEvents();
      initBattleFixedViewport();
      bindReliability();
      document.getElementById("battleCommands").open=false;
      document.getElementById("mapCityPicker").innerHTML=NODES.map(n=>`<option value="${n.id}">${n.order}. ${n.name} — ${n.stageLabel}</option>`).join("");
      document.getElementById("mapCityPicker").addEventListener("change",e=>selectNode(e.target.value,true));
      {const P=INTERIOR_ZONES.alexandria_polis;if(P&&P.spawn&&state.zoneId==="alexandria"&&state.px===10&&state.py===7&&!state.clearedNodes.length){state.zoneId="alexandria_polis";state.px=P.spawn.x;state.py=P.spawn.y;state.selectedNodeId="alexandria";}}enterZone(state.zoneId || "alexandria", state.px ?? 10, state.py ?? 7, false);
      renderSelectedNodeDossier();
      setMapMode(state.mapMode || "physical");
      renderCodexView("");
      renderChronicleView();
      document.getElementById('prologueModal').classList.remove('hidden');
      switchTab(resumeAtBoot?"battle":"field");
      updateLearningLabels();
      startOverworldLoop();
      maniWhispers.init();
      opening.init();
      mhPersist.init();
      if(continuePlay)opening.finish();
      startController();
    }
    window.addEventListener("DOMContentLoaded", () => {
      try {
        initializeGame();
        window.journeyBoot.ready();
      } catch (error) {
        window.journeyBoot.fail();
        throw error;
      }
    }, {once:true});
  

