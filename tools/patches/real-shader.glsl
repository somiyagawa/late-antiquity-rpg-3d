/*mh-real-kinds*/  if (k > 19.5) {
    // Surfaces of the street furniture (2026-12-08): 20 earthenware, 21 cloth, 22 basketry and rope, 23 palm trunk, 24 bark.
    float fy = fwidth(vWPos.y), fp = max(fwidth(plane.x), fwidth(plane.y));
    if (k < 20.5) {
      // Unglazed earthenware: the ridges left by the wheel, an uneven slip.
      float ridge = sin(vWPos.y * 380. + mh_noise(plane * 5.) * 2.) * (1. - smoothstep(.003, .012, fy)) * step(abs(n.y), .8);
      float slip = mh_noise(vec2(plane.x * 2.6, vWPos.y * 6.));
      base = diffuseColor.rgb * (.92 + .045 * ridge + .15 * (slip - .5) + .04 * fleck);
      mhHeight = ridge * .4 + mh_noise(plane * 60.) * .6; mhBump = .004; mhRough = .86;
    } else if (k < 21.5) {
      // Woven cloth: the weave close to, soft tone further off.
      float weave = sin(plane.x * 520.) * sin(plane.y * 520.) * (1. - smoothstep(.002, .009, fp));
      float fold = mh_noise(plane * vec2(7., 2.5));
      base = diffuseColor.rgb * (.94 + .05 * weave + .1 * (fold - .5) + .05 * (weather - .5));
      mhHeight = weave * .5 + .5; mhBump = .002; mhRough = .95;
    } else if (k < 22.5) {
      // Palm fibre: coils on a basket, a plaited weave on a mat, the lay of a rope.
      float lod = 1. - smoothstep(.004, .016, max(fy, fp));
      float coil = top ? sin(plane.x * 150.) * sin(plane.y * 150.) : sin(vWPos.y * 290.);
      float strand = sin(plane.x * 330. + coil * 1.5);
      base = diffuseColor.rgb * (.9 + (.1 * coil + .05 * strand) * lod + .1 * (weather - .5));
      mhHeight = (coil * .5 + .5 + strand * .15) * lod; mhBump = .008; mhRough = .93;
    } else if (k < 23.5) {
      // The trunk of a date palm: rows of old leaf bases.
      float lod = 1. - smoothstep(.006, .024, max(fy, fp));
      vec2 q = vec2(plane.x * 34., vWPos.y * 22.); q.x += mod(floor(q.y), 2.) * .5;
      vec2 t = fract(q) - .5;
      float scar = smoothstep(.5, .1, abs(t.x) + abs(t.y) * .9) * lod;
      base = diffuseColor.rgb * (.74 + .34 * scar + .14 * (weather - .5));
      mhHeight = scar; mhBump = .03; mhRough = .97;
    } else {
      // Bark and rough-hewn poles: furrows along the grain.
      float lod = 1. - smoothstep(.004, .02, fp);
      float furrow = sin(plane.x * 120. + mh_noise(plane * vec2(9., 1.4)) * 6.) * lod;
      base = diffuseColor.rgb * (.86 + .09 * furrow + .16 * (weather - .5));
      mhHeight = furrow * .5 + .5; mhBump = .012; mhRough = .95;
    }
  } else
/*mh-real-kinds-end*/
