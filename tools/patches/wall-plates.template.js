    /*mh-wall-plates*/
    {
      // The recorded scenes of the walls (2026-12-10), made by tools/plates/dendera_mariette.py and plates.py: the
      // tableaux and inscriptions of Dendera that Mariette drew (Dendérah, Planches I, 1870). Each is a record on the floor in
      // front of its wall, at the place his table of plates gives; examining it shows the drawing (temple-photos.js).
      // The walls are drawn cut low in this view, so the drawings are not laid on them. Walls he did not draw have none.
      const P = /*DATA*/;
      for (const p of P) {
        const z = INTERIOR_ZONES[p.zone];
        if (z && !z.furniture.some(f => f.id === p.zone + '_plate_' + p.key)) lore(z, 'plate_' + p.key, p.x, p.y, 'wallpanel', p.title, p.desc, {url: p.page, title: p.cite}, p.period);
      }
    }
    /*mh-wall-plates-end*/
