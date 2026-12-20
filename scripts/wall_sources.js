  // Only identified faces from this publication are projected. A plate can
  // include other pieces that remain available in the reader alone.
  function wallSource(record, english, comparison = false) {
    const tr = (ja, en) => english ? en : ja;
    if (comparison) return tr('比較資料 · この壁との対応は未確認', 'Comparison · not identified with this wall');
    const match = /^(dendera_hall|karnak_hypostyle|luxor_colonnade)_plate_(.+)$/.exec(record || '');
    if (!match) return '';
    const [,site,key] = match;
    if (site === 'dendera_hall') {
      if (key === 'C_lintel')
        return tr('現地の記録図 · 供物の間から入口を見上げる。第34図の上半を左、下半を右に接続。',
                  'Recorded here · Look up at the entrance from inside the Hall of Offerings. Plate 34 joins upper half on the left to lower half on the right.');
      if (/^(A_screen_(r[123]|l1)|A_north_return|B_(right|entr_[rl])|C_(entr_r|back_[rl])|D_back|E_(left|right|back))$/.test(key))
        return tr('現地の記録図 · 対応する部分を本編の壁面に使用', 'Recorded here · matching portions used on the wall');
    }
    if (site === 'karnak_hypostyle' && /^K_north_[ab]$/.test(key))
      return tr('北外壁の記録図 · 壁面内の位置と高さは推定', 'North exterior wall · position and height on the wall are estimated');
    return tr('比較資料 · 本編の壁面には未使用', 'Reference only · not projected onto the wall');
  }
