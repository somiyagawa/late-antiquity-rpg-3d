/*mh-way-kinds*/  if (k > 39.5) {
    // Surfaces of ships and roads (2026-12-08): 41 / 42 planking laid along x / z, 43 sailcloth, 44 paving stones,
    // 45 the metalling of a gravel road, 46 cordage.
    if (k < 42.5) {
      // Planks about 22 cm wide with caulked seams and butt joints; on the sides of a hull the strakes run level.
      vec2 q = top ? (k < 41.5 ? plane : plane.yx) : plane;
      float wd = top ? 8.4 : 7.2;
      float row = floor(q.y * wd), fr = fract(q.y * wd);
      float along = q.x * .5 + mh_hash12(vec2(row, 3.)) * 7.;
      float lod = 1. - smoothstep(.12, .45, fwidth(q.y) * wd);
      float seam = (1. - smoothstep(.03, .09, min(fr, 1. - fr))) * lod;
      float butt = (1. - smoothstep(.004, .012, min(fract(along), 1. - fract(along)))) * lod;
      float tone = mh_hash12(vec2(row, floor(along)));
      float grain = sin(q.y * 160. + mh_noise(q * vec2(1.4, 9.)) * 5.);
      base = diffuseColor.rgb * (.88 + .16 * tone * lod + .045 * grain * lod + .12 * (weather - .5));
      base = mix(base, base * .5, max(seam, butt) * .8);
      mhHeight = 1. - max(seam, butt); mhBump = .01; mhRough = .8;
    } else if (k < 43.5) {
      // Sailcloth strengthened by bands of webbing, upright and level, with a brail ring where the bands cross.
      vec2 g = plane * 1.85 / vec2(1.05, .95);
      vec2 f = abs(fract(g) - .5);
      float lod = 1. - smoothstep(.02, .09, max(fwidth(g.x), fwidth(g.y)));
      float band = max(smoothstep(.44, .46, f.x), smoothstep(.435, .458, f.y));
      vec2 hq = (fract(g + .5) - .5) * vec2(1.05, .95);
      float d = length(hq);
      float ring = (smoothstep(.075, .062, d) - smoothstep(.042, .03, d)) * lod;
      float weave = sin(plane.x * 700.) * sin(plane.y * 700.) * (1. - smoothstep(.001, .006, max(fwidth(plane.x), fwidth(plane.y))));
      base = diffuseColor.rgb * (.95 + .04 * weave + .09 * (weather - .5) + .05 * mh_noise(plane * vec2(1.3, 6.)));
      base *= 1. - .17 * band * (.45 + .55 * lod);
      base = mix(base, vec3(.2, .16, .12), ring * .85);
      mhHeight = band * .6 + weave * .2; mhBump = .003; mhRough = .95;
    } else if (k < 44.5) {
      // Paving of large stones fitted edge to edge, worn smooth, the joints packed with earth.
      vec2 q = plane * 1.85 / .78, ci = floor(q), cf = fract(q), id = ci;
      float d1 = 9., d2 = 9.;
      for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
        vec2 o = vec2(float(a), float(b));
        vec2 pt = o + vec2(mh_hash12(ci + o), mh_hash12(ci + o + 17.3)) * .8 + .1;
        float dd = length(pt - cf);
        if (dd < d1) { d2 = d1; d1 = dd; id = ci + o; } else if (dd < d2) d2 = dd;
      }
      float lod = 1. - smoothstep(.2, .7, max(fwidth(q.x), fwidth(q.y)));
      float joint = top ? (1. - smoothstep(.03, .1, d2 - d1)) * lod : 0.;
      float stone = mh_hash12(id + 5.1);
      base = diffuseColor.rgb * (.84 + .24 * stone * lod + .1 * (weather - .5) + .05 * mh_noise(plane * 11.));
      base = mix(base, diffuseColor.rgb * .46, joint);
      mhHeight = (1. - joint) * (.7 + .3 * mh_noise(plane * 9.)); mhBump = .02; mhRough = .8;
    } else if (k < 45.5) {
      // Metalling: gravel and small stones rammed hard.
      vec2 q = plane * 1.85 / .075, ci = floor(q), cf = fract(q), id = ci;
      float d1 = 9.;
      for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
        vec2 o = vec2(float(a), float(b));
        vec2 pt = o + vec2(mh_hash12(ci + o), mh_hash12(ci + o + 9.7)) * .9 + .05;
        float dd = length(pt - cf);
        if (dd < d1) { d1 = dd; id = ci + o; }
      }
      float lod = 1. - smoothstep(.25, .9, max(fwidth(q.x), fwidth(q.y)));
      float peb = smoothstep(.62, .25, d1) * lod, tone = mh_hash12(id + 2.7);
      float worn = mh_noise(plane * 1.1);
      base = diffuseColor.rgb * (.84 + (.3 * tone - .1) * peb + .16 * (worn - .5) + .1 * (weather - .5));
      mhHeight = peb; mhBump = .012; mhRough = 1.;
    } else {
      // Cordage: no relief, since a rope is only a few pixels wide.
      base = diffuseColor.rgb * (.92 + .12 * (weather - .5)); mhBump = 0.; mhRough = 1.;
    }
  } else
/*mh-way-kinds-end*/
