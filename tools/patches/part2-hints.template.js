    /*mh-part2-hints*/
    {
      // ===== 2026-12-15 (31): the town maps of Part 2 tell where their true-scale maps begin. The doors were already there,
      // but the hints of the towns did not name them; the town of Dura is said to show the living town before 256.
      const P2H = [
        ['pelusium', '町の南寄りにある「劇場と水の聖所の町へ」の印から、劇場のまわりの町並みを実寸（1マス2 m）で歩けます。'],
        ['palmyra', '町の南寄りにある「列柱道路と劇場とアゴラへ」の印から、列柱道路と劇場とアゴラを実寸（1マス2 m）で歩けます。'],
        ['dura', 'この町の地図は、256年より前の生きた町の姿です。アッダーが通る272〜273年の廃墟は、町の西寄りにある「廃墟の西の城壁へ」の印から実寸で歩けます。'],
        ['kirkuk', 'この町の地図は、テルの上の町です。西の門のそばにある「テルのふもとと川辺へ」の印から、ハーサ川の岸と下の町を実寸で歩けます。']];
      window.mhPart2HintsLate = () => {
        for (const [id, text] of P2H) { const z = OVERWORLD_ZONES[id] || INTERIOR_ZONES[id]; if (z && typeof z.hint === 'string' && !z.hint.includes(text)) z.hint += ' ' + text; } };
      { const prev = window.initWorldExpansionWorld;
        if (typeof prev === 'function' && !prev.__mhPart2Hints) {
          const f = function () { const r = prev.apply(this, arguments); try { window.mhPart2HintsLate(); } catch (err) { console.error(err); } return r; };
          f.__mhPart2Hints = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
        } else if (typeof prev !== 'function') window.mhPart2HintsLate(); }
    }
    /*mh-part2-hints-end*/
