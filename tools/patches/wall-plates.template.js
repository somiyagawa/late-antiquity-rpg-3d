    /*mh-wall-plates*/
    {
      // The recorded scenes of the walls (2026-12-10), made by tools/plates/dendera_mariette.py: the tableaux of the
      // hypostyle hall of Dendera that Mariette drew (Dendérah, Planches I, 1870). Each is a record on the floor in
      // front of its wall, at the place his table of plates gives; examining it shows the drawing (temple-photos.js).
      // The walls are drawn cut low in this view, so the drawings are not laid on them. Walls he did not draw have none.
      const P = /*DATA*/;
      const hall = INTERIOR_ZONES.dendera_hall;
      if (hall) for (const p of P) if (!hall.furniture.some(f => f.id === 'dendera_hall_plate_' + p.key))
        lore(hall, 'plate_' + p.key, p.x, p.y, 'wallpanel', p.title, p.text + 'マリエット『デンデラ』図版第1巻（1870年）第' + p.plate + '図の線画で、調べると図を見られる。', {url: p.page, title: 'Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. ' + p.plate}, 'ローマ時代（1世紀）の浮彫・1870年の図');
    }
    /*mh-wall-plates-end*/
