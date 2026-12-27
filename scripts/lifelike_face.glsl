#include <color_fragment>
  float mhGloss = 0., mhFur = 0., mhFurH = 0.;
  if (mhFv.w > 1.5) {
    float X = mhFv.x, Y = mhFv.y, x = abs(X), fr = clamp(mhFv.z, 0., 1.);
    float piece = step(3.5, mhFv.w), curly = step(2.5, mhFv.w) * (1. - piece);
    if (piece > .5) Y = (mhLP.y + .028) / .0475;
    float age = floor(mhGv.z * .5 + .01) / 20., trait = mod(mhGv.z + .02, 2.) - .02;
    float px = max(length(fwidth(mhLP)) / .0475, .0005), aa = .004 + px * .6;
    float near = 1. - smoothstep(.012, .055, px);
    vec3 sk = diffuseColor.rgb;
    if (piece < .5) {
      float pore = mh_noise(vec2(X, Y) * 58.), mott = mh_fbm(vec2(X + 3., Y) * 4.3);
      sk *= 1. + (mott - .5) * .15 + (pore - .5) * .09 * near;
      mhGloss = .20 + .12 * mhG1(x, 0., .2) * fr;
    }
    if (piece < .5 && fr > .01) {
      // Lips
      float seam = .52 + .010 * mhG1(x, .085, .05) + .003 * mhG1(x, .255, .07);
      float k = max(0., 1. - x * x / .078);
      float top = seam + .066 * pow(k, .8) + .012 * mhG1(x, .075, .04) - .010 * mhG1(x, 0., .03);
      float low = seam - .084 * pow(k, .62);
      float lip = smoothstep(-aa - .008, aa + .008, min(top - Y, Y - low)) * step(x, .279) * fr;
      vec3 lc = sk * vec3(.90, .62, .58) * (Y > seam ? .88 : 1.04) * (1. + .16 * (mh_noise(vec2(X * 64., Y * 7.)) - .5) * near);
      sk = mix(sk, lc, lip * .85);
      sk *= 1. - .74 * fr * mhLine(Y - seam, .0095, px) * smoothstep(.295, .22, x);
      sk *= 1. - .16 * fr * mhG1(x, 0., .17) * mhG1(Y, .385, .035);
      mhGloss = max(mhGloss, lip * .24);
      // Lines that come with age: brow, corners of the eyes, cheeks.
      if (age > .3) {
        float a = smoothstep(.30, 1., age), wr = 0.;
        for (int i = 0; i < 3; i++) wr += mhLine(Y - 1.80 - .115 * float(i) - .020 * cos(X * 5. + float(i)) - .012 * mh_noise(vec2(X * 9., float(i) * 5.)), .014, px) * smoothstep(.62, .30, x) * (.55 + .7 * mh_noise(vec2(X * 6. + 3., float(i) * 3.)));
        float an = atan(Y - 1.30, x - .56);
        wr += .34 * mhLine(sin(an * 7.), .22, px * 6.) * smoothstep(.62, .68, x) * smoothstep(.86, .74, x) * smoothstep(.17, .08, abs(Y - 1.29));
        wr += 1.15 * mhLine(x - .205 - .42 * (.84 - Y) - .010 * mh_noise(vec2(Y * 14., 2.)), .021, px) * smoothstep(.40, .52, Y) * smoothstep(.88, .78, Y);
        wr += .8 * mhLine(Y - 1.165 - .6 * (x - .40) * (x - .40), .016, px) * mhG1(x, .39, .16);
        wr *= a * fr;
        sk *= 1. - .31 * min(wr, 1.);
        mhFurH = -.55 * min(wr, 1.);
      }
      // Nostrils
      float e = length(vec2((x - .098 - (Y - .79) * .5) / .048, (Y - .788) / .020));
      sk *= 1. - .72 * fr * smoothstep(1.35, .55, e);
      // Eyes: sclera, iris and pupil behind two lids
      float u = (x - .405) / .187, w = max(0., 1. - u * u), blink = mhGv.w;
      float mid = 1.290 + .017 * u, hi0 = mid + .068 * pow(w, .62), lo = mid - .043 * pow(w, .8);
      float hi = mix(hi0, lo + .004, blink);
      float inside = smoothstep(-aa * .7, aa * .7, min(hi - Y, Y - lo)) * step(abs(u), 1.) * fr;
      float d = length(vec2(x - .402, Y - 1.303));
      float ang = atan(Y - 1.309, x - .402);
      vec3 eye = vec3(.43, .36, .31) * (1. - .42 * smoothstep(.45, 1., abs(u)));
      vec3 iris = vec3(.085, .038, .015) * (.55 + 1.1 * mh_noise(vec2(ang * 5., d * 30.))) * (1. - .7 * smoothstep(.060, .083, d));
      eye = mix(eye, iris, smoothstep(.087 + aa, .087 - aa, d));
      eye = mix(eye, vec3(.003), smoothstep(.034 + aa, .034 - aa, d));
      eye *= .42 + .58 * smoothstep(0., .060, hi - Y);
      float gl = length(vec2(X - sign(X) * .402 + .026, Y - 1.337));
      eye += .75 * smoothstep(.017 + px * .4, .004, gl) * near;
      float lidx = smoothstep(1.16, .92, abs(u)) * fr;
      sk *= 1. - .36 * lidx * mhLine(Y - hi0 - .044 - .012 * w, .013, px) * (1. - .6 * blink);
      sk = mix(sk, eye, inside);
      sk = mix(sk, vec3(.012, .007, .005), lidx * .92 * mhLine(Y - hi - .003, .0095 + .005 * smoothstep(-.5, .9, u), px));
      sk *= 1. - lidx * .36 * mhLine(Y - lo + .002, .007, px);
      mhGloss = max(mhGloss * (1. - inside), inside * .85);
      // Brows, hair by hair
      float arch = 1.522 + .058 * mhG1(x, .52, .24) - .060 * mhG1(x, .82, .13) + .012 * mhG1(x, .14, .10);
      float bw = mix(.044, .018, smoothstep(.35, .78, x)) * mix(1., .66, step(1.1, trait));
      float bn = mh_noise(vec2((x - (Y - arch) * .9) * 46., (Y - arch) * 9. + sign(X) * 7.));
      float bm = smoothstep(1.5, .25, abs(Y - arch) / bw) * smoothstep(.11, .20, x) * smoothstep(.83, .66, x);
      float br = mix(bm * .85, smoothstep(.30, .72, bm + (bn - .5) * .75), near) * fr;
      sk = mix(sk, mhHv * .85 + sk * .06, br * .88);
    }
    // Hair and beard: strands, or locks where the hair curls.
    float hc = max(clamp(mhGv.x, 0., 1.), piece), bc = clamp(mhGv.y, 0., 1.) * (1. - piece);
    if (hc + bc > .004) {
      float th = atan(mhLP.x, mhLP.z + .004);
      vec2 s = vec2(th * 30. + 1.7 * mh_noise(vec2(th * 5., Y * 2.6)), Y * 2.3);
      float broad = mh_noise(s * vec2(.32, .8) + 3.1), n = broad;
      if (curly > .5) {
        vec2 q = vec2(th * 6.8, Y * 5.6); q += .55 * vec2(mh_noise(q * 1.7), mh_noise(q * 1.7 + 8.3));
        vec2 ce = floor(q), f = q - ce; float md = 9.; vec2 mv = vec2(0.);
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
          vec2 o = vec2(float(i), float(j)), v = o + vec2(mh_hash12(ce + o), mh_hash12(ce + o + 4.7)) * .8 - f; float dd = dot(v, v);
          if (dd < md) { md = dd; mv = v; }
        }
        float r = sqrt(md), ta = atan(mv.y, mv.x);
        float coil = .5 + .5 * sin(r * 21. + ta);
        n = mix(broad, clamp(1.08 - r * 1.05, 0., 1.) * (.62 + .38 * coil), .9 * (1. - smoothstep(.03, .10, px)));
      } else n = mix(broad, broad * .40 + .34 * mh_noise(s) + .26 * mh_noise(s * vec2(2.6, 1.7) + 9.), near);
      float hb = hc > .985 ? 1. : smoothstep(.36, .64, hc + (n - .5) * 1.1 * hc * (1. - hc) * 4.);
      vec2 b2 = vec2(X * 44. * (1. + .25 * (.6 - Y)) + th * 6., Y * 8.);
      float bnn = mix(.5, mh_noise(b2) * .6 + mh_noise(b2 * vec2(2.1, 1.8) + 5.) * .4, near);
      float dense = min(trait, 1.);
      float bb = smoothstep(.30, .70, bc + (bnn - .5) * 1.0 * bc * (1. - bc) * 4.) * mix(dense, 1., (bnn - .3) * step(dense, .9));
      sk = mix(sk, mhHv * (.50 + 1.05 * bnn), clamp(bb, 0., 1.) * mix(.86, .98, dense));
      sk = mix(sk, mhHv * (.38 + 1.30 * n), hb);
      mhFur = max(hb, bb); mhFurH = mix(mhFurH, mix(bnn, n, hb), mhFur);
      mhGloss = mix(mhGloss, .26, mhFur);
    }
    diffuseColor.rgb = sk;
  }
