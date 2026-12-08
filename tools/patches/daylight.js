// Daytime only (2026-12-09). A choice beside "time passes", "morning", "noon", "dusk" and "night": the hour runs to and
// fro between mid-morning and mid-afternoon, slowing at the ends, so that the sun moves and the shadows turn but night
// never falls. At the middle of the day the clock runs as fast as in "time passes" (a day of about 24 minutes); one
// swing from morning to afternoon takes about 14 minutes. Coming from night or dusk, the hour eases into the band, as
// the fixed hours do. The light of the hours themselves is the engine's own (n0, s0); nothing else changes.
const MH_DAYTIME = {lo: 7.5, hi: 16.5, th: null, h: null};
function mhDayHour(h, dt) {
  const D = MH_DAYTIME, mid = (D.lo + D.hi) / 2, amp = (D.hi - D.lo) / 2;
  if (!Number.isFinite(h)) h = mid;
  if (!(dt > 0)) dt = 0;
  if (D.th === null || D.h === null || Math.abs(h - D.h) > .05) {           // first frame in this mode, or the hour was set elsewhere
    if (h < D.lo - .02 || h > D.hi + .02) {                                  // outside the band: ease to its nearer edge
      const to = h > D.hi ? D.hi : D.lo;
      h += (to - h) * (1 - Math.exp(-dt * 2));
      D.th = null; D.h = null;
      return h;
    }
    D.th = Math.asin(Math.max(-1, Math.min(1, (h - mid) / amp)));           // join the swing on its way towards the afternoon
  }
  D.th = (D.th + dt * (24 / 1440) / amp) % (Math.PI * 2);
  D.h = mid + amp * Math.sin(D.th);
  return D.h;
}
// end of the daytime
