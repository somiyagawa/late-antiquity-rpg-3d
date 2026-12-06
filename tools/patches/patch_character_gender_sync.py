#!/usr/bin/env python3
"""Synchronize character gender across portraits, battle/map sprites, 3D models, and voices.

Fixes every mismatch found across all 527 NPCs and 74 opponents:
1. game.js:
   - panopolis (物質加工の学者) & valentinian (ウァレンティノス派の教師) have female study portraits
     and female voices (af/female_scholar), so their 2D battle/map sprites change from male
     ('alchemist_zosimos' / 'greek_philosopher') to female ('oasis_healer').
2. monument-sites.js:
   - site_wail (香料の隊商長 ワーイル) & site_koma_friend (パンを運ぶ友人) have male study portraits,
     male dialogue, and male voices, so their sprites change from female ('oasis_healer') to male
     ('palmyra_noble' / 'pattig').
   - abydos_seti_pilgrim (タイス), naukratis_trader (カリクセネ), athribis_temple_priestess (タシェリトミン)
     are female characters with female speech & female voice clips, so their sprites change from
     male ('pattig') to female ('oasis_healer').
3. people-portraits.js:
   - Give named female characters theodora, eudokia, v13_athanasia, and district_dura_resident
     proper female resident portraits instead of falling back to male greek_philosopher / palmyra_noble.
   - Give town_aila_household (male voice am) a proper male resident portrait ('householder')
     instead of falling back to female oasis_healer.
4. field-rules.js:
   - Make portraitByLook() reliably determine character sex from look.sex, voice pack sceneGroup,
     explicit Japanese name cues, and sprite — and never assign male portraits (pilgrim, potter,
     scribe, stoneworker, roman_centurion) to female characters (or female portraits to male ones).
   - Add syncNpcAppearance() in init() so every NPC's 2D sprite and 3D look.sex match their
     authoritative portrait & voice gender (zero 3D/2D/portrait/voice gender mismatches).
5. mihr3d-engine.js:
   - Honor npc.look.sex BEFORE generating 3D hair/clothing/beard in P0(), and ensure female 3D
     figures never inherit beards.
"""
import sys


def replace_once(text, old, new, label):
    if new in text and old not in text:
        print(f"  [skip-already] {label}")
        return text
    c = text.count(old)
    if c != 1:
        sys.exit(f"ERROR: anchor '{label}' matched {c} times (expected 1)")
    print(f"  [patched] {label}")
    return text.replace(old, new, 1)


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: patch_character_gender_sync.py <in.html> <out.html>")
    src_path, out_path = sys.argv[1], sys.argv[2]
    with open(src_path, "r", encoding="utf-8") as f:
        s = f.read()

    # 1. game.js — female battle/map sprites for panopolis & valentinian
    s = replace_once(
        s,
        "panopolis:{name:'物質加工の学者',role:'錬金術の技術と文献を読む学者',sprite:'alchemist_zosimos',",
        "panopolis:{name:'物質加工の学者',role:'錬金術の技術と文献を読む学者',sprite:'oasis_healer',",
        "game.js OPPONENT_PROFILES.panopolis",
    )
    s = replace_once(
        s,
        '"id":"gym_panopolis","x":10,"y":7,"role":"gym","nodeId":"panopolis","sprite":"alchemist_zosimos",',
        '"id":"gym_panopolis","x":10,"y":7,"role":"gym","nodeId":"panopolis","sprite":"oasis_healer",',
        "game.js OVERWORLD_ZONES.panopolis gym_panopolis",
    )
    s = replace_once(
        s,
        "valentinian:{name:'ウァレンティノス派の教師',role:'キリスト教・ウァレンティノス派',sprite:'greek_philosopher',",
        "valentinian:{name:'ウァレンティノス派の教師',role:'キリスト教・ウァレンティノス派',sprite:'oasis_healer',",
        "game.js OPPONENT_PROFILES.valentinian",
    )

    # 2. monument-sites.js — fix male challengers using oasis_healer & female talk NPCs using pattig
    s = replace_once(
        s,
        "id: 'site_wail', name: '香料の隊商長 ワーイル', role: 'ペトラの隊商を率いる長（創作の人物）', sprite: 'oasis_healer',",
        "id: 'site_wail', name: '香料の隊商長 ワーイル', role: 'ペトラの隊商を率いる長（創作の人物）', sprite: 'palmyra_noble',",
        "monument-sites.js site_wail",
    )
    s = replace_once(
        s,
        "id: 'site_koma_friend', name: 'パンを運ぶ友人', role: '『アントニオス伝』8に登場する名のない友人（台詞は創作）', sprite: 'oasis_healer',",
        "id: 'site_koma_friend', name: 'パンを運ぶ友人', role: '『アントニオス伝』8に登場する名のない友人（台詞は創作）', sprite: 'pattig',",
        "monument-sites.js site_koma_friend",
    )
    s = replace_once(
        s,
        "talk: [['pilgrim', 'オシリスの祭りに来た巡礼 タイス', 'pattig',",
        "talk: [['pilgrim', 'オシリスの祭りに来た巡礼 タイス', 'oasis_healer',",
        "monument-sites.js abydos_seti_pilgrim",
    )
    s = replace_once(
        s,
        "talk: [['trader', '河港の商人 カリクセネ', 'pattig',",
        "talk: [['trader', '河港の商人 カリクセネ', 'oasis_healer',",
        "monument-sites.js naukratis_trader",
    )
    s = replace_once(
        s,
        "talk: [['priestess', '女神の歌い手 タシェリトミン', 'pattig',",
        "talk: [['priestess', '女神の歌い手 タシェリトミン', 'oasis_healer',",
        "monument-sites.js athribis_temple_priestess",
    )

    # 3. people-portraits.js — fix null fallbacks for named female characters & male town_aila_household
    s = replace_once(
        s,
        "sarapion:'scribe',theodora:null,didymos:'scribe',demetria:'vendor',petros:'student',",
        "sarapion:'scribe',theodora:'inkmaker',didymos:'scribe',demetria:'vendor',petros:'student',",
        "people-portraits.js theodora",
    )
    s = replace_once(
        s,
        "leon:'student',ammonios:'scribe',eudokia:null,philoxenos:'scribe',sara:'weaver',",
        "leon:'student',ammonios:'scribe',eudokia:'miller',philoxenos:'scribe',sara:'weaver',",
        "people-portraits.js eudokia",
    )
    s = replace_once(
        s,
        "v13_athanasia:null,v13_apion:'sailor',v13_thermouthis:'gardener',",
        "v13_athanasia:'inkmaker',v13_apion:'sailor',v13_thermouthis:'gardener',",
        "people-portraits.js v13_athanasia",
    )
    s = replace_once(
        s,
        "town_kirkuk_host:'householder',town_dura_neighbour:'householder',",
        "town_kirkuk_host:'householder',town_dura_neighbour:'householder',town_aila_household:'householder',",
        "people-portraits.js town_aila_household",
    )

    # 4. field-rules.js — add district_dura_resident to PORTRAIT_FOR + gender-accurate portraitByLook() + universal descriptor guard + 2D/3D appearance sync
    s = replace_once(
        s,
        "npc_sect_valentinian: {sprite: 'greek_philosopher'}, npc_sect_essene_elder: {res: 'householder'}, npc_sect_essene_newcomer: {res: 'stoneworker'}",
        "npc_sect_valentinian: {sprite: 'greek_philosopher'}, npc_sect_essene_elder: {res: 'householder'}, npc_sect_essene_newcomer: {res: 'stoneworker'}, district_dura_resident: {res: 'miller'}",
        "field-rules.js PORTRAIT_FOR district_dura_resident",
    )
    old_pbl = """  function portraitByLook(npc) {
    const label = String(npc.id || '') + ' ' + String(npc.name || ''), f = npc.look && npc.look.sex === 'f';
    if (/神官|祭司|priest/.test(label)) return null;
    if (/巡礼|参詣|pilgrim/.test(label)) return f ? {res: 'basketweaver'} : {res: 'pilgrim'};
    if (/舟|船|渡し|水夫|sailor|ferry|boat/.test(label)) return f ? {res: 'boatwoman'} : {res: 'sailor'};
    if (/石|煉瓦|職人|mason|carver/.test(label)) return {res: 'stoneworker'};
    if (/書記|写字|朗読|速記|scribe|clerk/.test(label)) return f ? {res: 'inkmaker'} : {res: 'scribe'};
    if (/商|交易|merchant|vendor/.test(label)) return f ? {res: 'vendor'} : {res: 'potter'};
    if (/門衛|兵|guard|soldier/.test(label)) return {sprite: 'roman_centurion'};
    if (/学ぶ|学生|若い|student/.test(label)) return f ? {res: 'inkmaker'} : {res: 'student'};
    if (f) return {res: ['weaver', 'miller', 'gardener', 'innkeeper'][Math.abs(hash(npc.id)) % 4]};
    return null;
  }"""

    new_pbl = """  const RES_SEX = {scribe:'m',weaver:'f',sailor:'m',vendor:'f',baker:'m',gardener:'f',student:'m',innkeeper:'f',potter:'m',stoneworker:'m',basketweaver:'f',miller:'f',boatwoman:'f',pilgrim:'m',inkmaker:'f',householder:'m'};
  const STUDY_FEMALE = new Set(['panopolis','valentinian','site_isidora','site_theodora','site_caes_keeper','site_dendera_singer','w_montanist','w_thomas_reader']);
  function npcSex(npc, d) {
    if (!npc) return 'm';
    if (npc.look && (npc.look.sex === 'f' || npc.look.sex === 'm')) return npc.look.sex;
    const pid = d && d.profile && d.profile.id;
    if (pid && typeof studyLiveSource === 'function' && studyLiveSource(pid)) return STUDY_FEMALE.has(pid) ? 'f' : 'm';
    const sg = window.REALISTIC_VOICE_PACK && window.REALISTIC_VOICE_PACK.sceneGroup;
    const g = (sg && ((d && d.sceneId && sg[d.sceneId]) || sg[npc.id])) || '';
    if (g === 'af' || g === 'ef' || g === 'yf') return 'f';
    if (g === 'am' || g === 'em' || g === 'ym') return 'm';
    const label = String(npc.id || '') + ' ' + String(npc.name || '');
    if (/の女|女性|の娘|の妻|女神の歌い手|priestess/.test(label)) return 'f';
    if (/の男|男性|若者|青年|老人|農夫|船頭(?!女)|水夫/.test(label)) return 'm';
    if (d && d.residentPortrait && RES_SEX[d.residentPortrait]) return RES_SEX[d.residentPortrait];
    return npc.sprite === 'oasis_healer' ? 'f' : 'm';
  }
  function portraitByLook(npc, d) {
    const label = String(npc.id || '') + ' ' + String(npc.name || ''), f = npcSex(npc, d) === 'f';
    if (!f && /神官|祭司|\\bpriest\\b/.test(label)) return null;
    if (f && /女神の歌い手|priestess/.test(label)) return {res: 'weaver'};
    if (/巡礼|参詣|祭りの客|pilgrim/.test(label)) return f ? {res: 'basketweaver'} : {res: 'pilgrim'};
    if (/舟|船|渡し|水夫|sailor|ferry|boat/.test(label)) return f ? {res: 'boatwoman'} : {res: 'sailor'};
    if (/陶工|陶器|potter(?!y)/.test(label)) return f ? {res: 'weaver'} : {res: 'potter'};
    if (/石|煉瓦|職人|mason|carver|scraper/.test(label)) return f ? {res: 'weaver'} : {res: 'stoneworker'};
    if (/書記|写字|朗読|速記|scribe|clerk|copyist/.test(label)) return f ? {res: 'inkmaker'} : {res: 'scribe'};
    if (/商|交易|果物売り|売り|merchant|vendor|trader/.test(label)) return f ? {res: 'vendor'} : {res: 'potter'};
    if (/門衛|兵|guard|soldier/.test(label)) return f ? {res: 'miller'} : {sprite: 'roman_centurion'};
    if (/学ぶ|学生|若い|若者|student|carrier/.test(label)) return f ? {res: 'inkmaker'} : {res: 'student'};
    if (/農夫|畑|庭|園|farmer|gardener/.test(label)) return f ? {res: 'gardener'} : {res: 'householder'};
    if (f) return {res: ['weaver', 'miller', 'gardener', 'innkeeper'][Math.abs(hash(npc.id)) % 4]};
    if (npc.sprite === 'oasis_healer' || /荷役|荷運び|隊商|旅人|縫う|水路|caravan|porter|walker|mender|household/.test(label)) {
      return {res: ['householder', 'potter', 'pilgrim', 'scribe'][Math.abs(hash(npc.id)) % 4]};
    }
    return null;
  }"""
    s = replace_once(s, old_pbl, new_pbl, "field-rules.js portraitByLook")

    old_desc = """    // portraits
    const prevDesc = conversationNpcDescriptor;
    conversationNpcDescriptor = function (npc) {
      const d = prevDesc.apply(this, arguments);
      if (!d || !npc || d.residentPortrait || npc.historicalBoss || npc.role === 'gym' || npc.role === 'trainer') return d;
      const pick = PORTRAIT_FOR[npc.id] || ((npc.monumentPerson || npc.learning || /^npc_/.test(npc.id)) ? portraitByLook(npc) : null);
      if (!pick) return d;
      if (pick.res) return {...d, residentPortrait: pick.res};
      if (pick.sprite) return {...d, sprite: pick.sprite};
      return d;
    };"""

    new_desc = """    // portraits
    const prevDesc = conversationNpcDescriptor;
    conversationNpcDescriptor = function (npc) {
      const d = prevDesc.apply(this, arguments);
      if (!d || !npc || npc.historicalBoss || npc.role === 'gym' || npc.role === 'trainer' || npc.role === 'healer') return d;
      const sex = npcSex(npc, d);
      const curResSex = d.residentPortrait ? RES_SEX[d.residentPortrait] : null;
      if (d.residentPortrait && curResSex === sex) return d;
      const curSpSex = (d.sprite || npc.sprite) === 'oasis_healer' ? 'f' : 'm';
      const needsFix = curResSex !== sex || (!d.residentPortrait && curSpSex !== sex);
      const pick = PORTRAIT_FOR[npc.id] || ((needsFix || npc.monumentPerson || npc.learning || /^(?:npc_|v15_)/.test(npc.id)) ? portraitByLook(npc, d) : null);
      if (!pick) return d;
      if (pick.res) return {...d, residentPortrait: pick.res};
      if (pick.sprite) return {...d, sprite: pick.sprite};
      return d;
    };"""
    s = replace_once(s, old_desc, new_desc, "field-rules.js conversationNpcDescriptor")

    old_init_end = """    install(); ready = true;
    window.FIELD_RULES_REPORT = {moved, quotes: Object.keys(QUOTES).length};"""

    new_init_end = """    install();
    // Sync every NPC's 2D map sprite and 3D look.sex with their authoritative portrait & voice gender.
    const bespokeLooks = {
      gym_panopolis: {sex: 'f', skin: '#a47552', hair: '#251a12', hairStyle: 'bun', beard: 'none', tunic: '#cfc5b0', len: 'ankle', belt: '#5a4632', head: 'none', mantle: {style: 'shawl', color: '#7a5c44'}, props: ['flask', 'satchel']},
      teacher_alex_valentinian: {sex: 'f', skin: '#b08262', hair: '#241a14', hairStyle: 'bun', beard: 'none', tunic: '#e6dfd0', len: 'ankle', belt: '#8c6b50', head: 'none', mantle: {style: 'palla', color: '#6b3354'}, props: ['scroll']}
    };
    const allZones = [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)];
    for (const z of allZones) {
      for (const npc of (z.npcs || [])) {
        if (!npc || npc.role === 'chest' || npc.historicalBoss) continue;
        if (bespokeLooks[npc.id] && !npc.look) npc.look = bespokeLooks[npc.id];
        let d = null;
        try { d = conversationNpcDescriptor(npc, z); } catch (e) {}
        const sex = npcSex(npc, d);
        if (sex === 'f') {
          if (npc.sprite && npc.sprite !== 'oasis_healer' && npc.sprite !== 'starter_blue') npc.sprite = 'oasis_healer';
          else if (!npc.sprite && npc.role !== 'gym' && npc.role !== 'trainer') npc.sprite = 'oasis_healer';
        } else if (npc.sprite === 'oasis_healer') {
          npc.sprite = /隊商|商|市|caravan|trader|market/.test(String(npc.id || '') + String(npc.name || '')) ? 'palmyra_noble' : 'pattig';
        }
        if (!npc.look) npc.look = {sex};
        else if (!npc.look.sex) npc.look.sex = sex;
      }
    }
    ready = true;
    window.FIELD_RULES_REPORT = {moved, quotes: Object.keys(QUOTES).length};"""
    s = replace_once(s, old_init_end, new_init_end, "field-rules.js syncNpcAppearance")

    # 5. mihr3d-engine.js — honor npc.look.sex before building 3D figure & never put beard on female figures
    s = replace_once(
        s,
        'let h=e?.name||"",f=MM.some(m=>h.includes(m))?"f":SM.some(m=>h.includes(m))?"m":null;',
        'let h=e?.name||"",f=e?.look?.sex||(MM.some(m=>h.includes(m))?"f":SM.some(m=>h.includes(m))?"m":null);',
        "mihr3d-engine.js P0 sex priority",
    )
    s = replace_once(
        s,
        'e&&e.look&&Object.assign(c,JSON.parse(JSON.stringify(e.look))),c.height=',
        'e&&e.look&&Object.assign(c,JSON.parse(JSON.stringify(e.look))),c.sex==="f"&&(c.beard="none"),c.height=',
        "mihr3d-engine.js P0 female beard guard",
    )

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(s)
    print(f"Patched character gender sync -> {out_path} ({len(s):,} chars)")


if __name__ == "__main__":
    main()
