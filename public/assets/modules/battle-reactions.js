
/* Authored fictional dialogue after debates. */
(() => {
  'use strict';
  const replies = {
    ctesiphon: ['君の言い分は分かった。異なる教えを持つ者の話も、その調子で聞いていくといい。', 'まだ確かめたい話があるな。伝承を一つずつ読み直してから、また聞かせてくれ。'],
    kirkuk: ['名だけで決めつけずに読んでくれたね。私たちの話も、君の手帳に残してほしい。', '人物の名だけでなく、歩んだ土地も並べてみよう。落ち着いたら、もう一度話そう。'],
    dura: ['文字だけでなく、壁の絵にも目を向けてくれたか。その読み方を忘れずにいてほしい。', 'まず、部屋の跡を見直してみよう。建物と絵を一緒に見れば、気づくことがある。'],
    palmyra: ['小さな札を、よく見てくれた。ここに集った人々のことまで考えたのだな。', '柱の大きさだけでは分からぬこともある。この小さな札から、もう一度考えてみよう。'],
    myoshormos: ['日付と行き先を確かめて読めたな。その読み方なら、荷の記録も任せられそうだ。', '港の昔と今は分けて考えたい。書付の日付から、もう一度たどってみよう。'],
    elephantine: ['島と川をよく見ていたな。土地を知ろうとする者の問いなら、私も聞こう。', '島には、まだ見るべきものがある。岸と水の目盛りを、もう一度見ておいで。'],
    panopolis: ['器の働きと、文の比喩を読み分けたね。では、次はどこを調べようか。', 'すぐには答えが出ないものだ。器の働きと書かれた言葉を、順に確かめてみよう。'],
    lycopolis: ['君の使う言葉の意味が見えてきた。意見が違っても、議論は続けられる。', '同じ言葉でも、考えていることは違うかもしれない。まず、言葉の意味から聞き直そう。'],
    kellis: ['神殿と家々の記録を、丁寧に読んでくれた。この村の話を、一つにまとめすぎずに伝えてほしい。', 'その書付は、いつの暮らしを伝えているだろう。年代を確かめたら、また話そう。'],
    narmouthis: ['名が違っても、誰を呼んでいるのか考えたね。書記には大切な読み方だ。', '文字の姿だけでは分からないこともある。その名の隣にある言葉も読んでみよう。'],
    memphis: ['文字と言葉を読み分けたか。古い碑文にも、まだ聞くべきことがあるだろう。', '碑文は急いで読まなくてよい。どの文字で、どの言葉を書いたのか、確かめ直そう。'],
    pelusium: ['なるほど、その区別なら筋が通る。君の結論に至る道も、よく分かった。', '結論の前に、分けて考えたいことが残っている。どこから読み直すか、一緒に決めよう。'],
    alexandria: ['本文の言葉と君の考えを、分けて話してくれたね。次に読む人にも、それが伝わるはずだ。', 'その答えのどこまでが、本文にあるだろう。該当する一節へ戻ってみよう。'],
    marcionite: ['私の立場を、君の教えと混ぜずに聞いてくれた。そのうえでの異論なら聞こう。', 'まず、私が何を区別しているのかを確かめてほしい。それから、互いの考えを話そう。'],
    valentinian: ['象徴の意味を考えながら、言葉にも立ち返ったね。よい対話だった。', '意味を急いで決めなくていい。誰が伝えた文なのか、そこから読み直そう。'],
    stoic: ['最初の印象に流されず、確かめて答えたね。私にも考え直すところがあった。', 'いま確かに言えることから、順に考えてみよう。答えを出すのは、その後でも遅くない。'],
    boss_longinus: ['異論を持ちながら、文章を丁寧に読んだ。君の指摘は、私も読み直してみたい。', '私に賛成する必要はない。だが、異論の根拠となる箇所を、もう一度示してほしい。'],
    boss_dionysius: ['名だけに頼らず、言葉の違いを確かめたね。まだ分からない所も、そのまま大切にしよう。', '著者を考えるなら、文の言い回しも比べてみよう。分からないことを急いで埋めなくてよい。'],
    boss_anatolius: ['答えだけでなく、何を数えたかまで説明できたね。その知識を、次の問いにも役立ててほしい。', '数を覚えるだけでは、見えてこないこともある。何を求める計算なのか、初めから確かめよう。'],
    boss_mani: ['言葉を聞くだけでなく、自ら確かめようとしたな。旅で会う人々の話にも耳を傾けてほしい。', '答えが分からぬ時も、問いを手放す必要はない。読み直してから、もう一度考えよう。'],
    boss_samuel: ['名と役目を、丁寧に読んでくれた。この建物に関わった人々のことも覚えていてほしい。', '名のそばにある文字も見てみよう。役目と年代を確かめれば、別のことに気づくはずだ。'],
    'finale-dionysius': ['あなたは私の名ではなく、書かれたものを根拠に答えた。では、削られた控えを確かめに行こう。', 'まだ問いが残った。読み違えた箇所へ戻りなさい。アルシノエでも、私たちは三日をかけたのだから。'],
    'part3-kartir': ['岩に刻んだ言葉を、よく読んだな。だが、王の判決は変わらない。', '碑文を読み直してから来るがよい。火の祭壇は、まだそこにある。'],
    practice: ['よく考えて答えましたね。その読み方を、次の問いでも試してみましょう。', '分からなかった箇所が見えましたね。そこを読み直してから、もう一度始めましょう。'],
    review: ['立ち止まって読み直したことが、答えにつながりましたね。この先の旅でも忘れないでください。', '急がなくて大丈夫。同じ問いを読み直すたびに、気づくことがあります。もう少し付き合いましょう。'],
    traveller: ['なるほど、君の話には根拠がある。この先の旅でも、よく見て、よく聞いていくといい。', '今日はここまでにしよう。調べ直して話したくなったら、また声をかけてくれ。']
  };
  const shown = new WeakSet();
  const byId = id => document.getElementById(id);
  const esc = s => battleEscape(s);
  function reaction(b = state.battle) {
    if (!b?.finished) return null;
    const p = getOpponentProfile(b), boss = historicalBossForBattle(b);
    const key = p?.id || (b.mode === 'review' ? 'review' : b.mode === 'practice' ? 'practice' : 'traveller');
    const speech = replies[key] ? key : 'traveller';
    const pair = replies[speech];
    const name = p?.name || b.enemyName || '対話の相手';
    const text = b.reactionKind === 'recorded'
      ? 'この話を書き留めていくのですね。私の言葉と、あなたの考えを分けて残してください。'
      : pair[b.outcome === 'loss' ? 1 : 0];
    const readingKey = b.reactionKind === 'recorded' ? 'recorded' : speech + (b.outcome === 'loss' ? ':loss' : ':win');
    return {key, name, text, readingKey, portrait:studyLiveSource(p?.id) || b.enemyPortrait || PORTRAITS.philosopher,
      note:boss ? '史料をもとにした再現対話・台詞は創作です。' : 'ゲーム用の創作台詞です。史料の引用ではありません。'};
  }
  function markup(r) {
    return `<section class="battleReaction" aria-label="対戦相手の言葉"><img class="battleReactionPortrait" src="${esc(r.portrait)}" alt="${esc(r.name)}の創作肖像"><div><p class="battleReactionEyebrow">対論を終えて</p><h3>${esc(r.name)}</h3><blockquote id="battleReactionLine">「${esc(r.text)}」</blockquote><p class="battleReactionNote">${esc(r.note)}</p></div></section>`;
  }
  const originalDetails = window.openBattleDetails;
  window.openBattleDetails = function(mode = 'question') {
    const r = reaction();
    if (mode === 'reaction' && !r) return;
    const result = originalDetails.call(this, mode === 'reaction' ? 'outcome' : mode);
    const modal = byId('battleDetailModal'), body = byId('battleReadingContent');
    byId('battleDetailClose').textContent = mode === 'reaction' ? '結果を見る' : '閉じる';
    if (r && (mode === 'reaction' || mode === 'outcome')) {
      if (mode === 'reaction') {
        modal.dataset.mode = 'reaction';
        byId('battleDetailTitle').textContent = '相手の言葉';
        body.innerHTML = markup(r) + '<button class="battleReactionContinue" type="button" data-action="battle-close-details">結果を見る</button>';
      } else body.innerHTML = markup(r) + body.innerHTML;
      if (state.currentTab === 'battle' && !modal.closest('[inert]')) FIELD_RULES.rewardReading('reaction:' + r.readingKey);
    }
    return result;
  };
  const originalClose = window.closeBattleDetails;
  window.closeBattleDetails = function() {
    if (byId('battleDetailModal')?.dataset.mode === 'reaction') stopCurrentSpeech();
    return originalClose.apply(this, arguments);
  };
  const originalRender = window.renderBattleState;
  window.renderBattleState = function() {
    const result = originalRender.apply(this, arguments), r = reaction();
    if (r) {
      byId('battleSpeakerLine').textContent = r.text;
      byId('battleSpeakerLine').title = r.text;
      byId('opponentSpeechBox').textContent = r.text;
    }
    return result;
  };
  function present(b) {
    if (!b?.finished || b !== state.battle || shown.has(b)) return;
    shown.add(b);
    if (state.currentTab !== 'battle') return;
    const r = reaction(b);
    window.openBattleDetails('reaction');
    battlePopupReturn = byId('battleOutcomeDetailBtn');
    speakDialogue(r.name, r.text, b.voicePersona || 'Orus');
  }
  const originalNext = window.handleNextQuestion;
  window.handleNextQuestion = function() {
    const b = state.battle, pending = b && !b.finished;
    const result = originalNext.apply(this, arguments);
    if (pending) present(b);
    return result;
  };
  const originalItem = window.handleBattleItem;
  window.handleBattleItem = function() {
    const b = state.battle, pending = b && !b.finished;
    const result = originalItem.apply(this, arguments);
    if (pending && b === state.battle && b.finished) {
      b.reactionKind = 'recorded';
      renderBattleState();
      present(b);
    }
    return result;
  };
  window.BATTLE_REACTIONS = {reaction, keys:Object.keys(replies)};
})();

