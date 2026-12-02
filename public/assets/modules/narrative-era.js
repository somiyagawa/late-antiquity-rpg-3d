
/* V13: Mar Addā is the protagonist again and the story is set in his own time, the mid-third century.
 * This module replaces the V12 fifth-century narrative layer. Its opponents, places and dialogue are
 * the base game's third-century material; saves written under V12 are migrated on load.
 */
const NARRATIVE_ERA = Object.freeze({
  protagonist: 'アッダー', period: '3世紀中葉', span: '240年代〜270年代',
  subtitle: '光の使徒アッダー ─ 紀元後三世紀の物語',
  missionDates: 'H. H. シェーダーは、マニによる西方への派遣を244年から261／262年の間に位置づけました。これより早い241年ごろとする年代づけには問題が残るとされます。正確な派遣年は確定していません（W. Sundermann, “Addā,” Encyclopaedia Iranica）。',
  sourceTitle: 'Werner Sundermann, “Addā,” Encyclopaedia Iranica I/5',
  sourceUrl: 'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/'
});

let narrativeEraReady = false;
function initNarrativeEraWorld() {
  if (narrativeEraReady) return;
  narrativeEraReady = true;
  SOURCES.narrative_era = {label: NARRATIVE_ERA.sourceTitle, url: NARRATIVE_ERA.sourceUrl, kind: '西方宣教の年代'};

  // Saves from the fifth-century edition carry the renamed protagonist; restore historical names.
  const originalSave = normaliseSave;
  normaliseSave = function(raw) {
    const st = originalSave(raw);
    st.narrativeEra = 13;
    for (const m of [...st.party, ...(st.reserve || [])]) { const sp = DEX_SPECIES.find(s => s.id === m.speciesId); if (sp) m.name = sp.name; }
    return st;
  };
  const originalInitial = createInitialState;
  createInitialState = function() { const st = originalInitial(); st.narrativeEra = 13; return st; };
  migrateHistoricalNames();

  // The mission chronology is shown with the opening evidence.
  const originalOpening = missionOpeningEvidenceMarkup;
  missionOpeningEvidenceMarkup = function() {
    return originalOpening().replace('</details>', `<p>${escapeHTML(NARRATIVE_ERA.missionDates)}</p><a class="sourceLink" href="${escapeHTML(NARRATIVE_ERA.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(NARRATIVE_ERA.sourceTitle)}</a></details>`);
  };
  window.narrativeEraConfig = NARRATIVE_ERA;
}

