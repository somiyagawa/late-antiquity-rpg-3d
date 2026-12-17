#!/usr/bin/env bash
# CI only. SwiftShader tests the WebGL 2 pipeline, not hardware speed.
set -euo pipefail
expected=$(jq -er '.modules["mihr3d-engine.js"].hosted_sha256' build-manifest.json)
[[ "$expected" =~ ^[a-f0-9]{64}$ ]]
version=${expected:0:12}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
failed=0
if (($#)); then
  hosts=("$@")
else
  hosts=(https://late-antiquity-rpg-3d.vercel.app https://somiyagawa.github.io/late-antiquity-rpg-3d)
fi
for host in "${hosts[@]}"; do
  current=false
  for attempt in {1..12}; do
    if curl -fsS --compressed --max-time 12 "$host/landscape.html?release=$version" -o "$tmp/html" &&
       grep -Fq "mihr3d-engine.js?v=$version" "$tmp/html" &&
       curl -fsS --compressed --max-time 20 "$host/assets/modules/mihr3d-engine.js?v=$version" -o "$tmp/js" &&
       echo "$expected  $tmp/js" | sha256sum --check --status; then
      current=true
      break
    fi
    sleep 5
  done
  if [[ $current != true ]]; then
    actual=$(sha256sum "$tmp/js" 2>/dev/null | cut -d' ' -f1 || true)
    bytes=$(wc -c <"$tmp/js" 2>/dev/null || true)
    echo "::error::$host does not yet serve engine $version (received ${actual:-none}, ${bytes:-0} bytes)"
    failed=1
    continue
  fi
  # Reuse only the HTTP cache within this host's run. Each scene still
  # gets a new browser profile and a separate WebGL context.
  cache=$(mktemp -d "$tmp/http.XXXXXX")
  for view in pharos porters pamoun syene sphinx dream giza saqqara southcourt eastgate colonnade memphis babylon nileboat mooring quaysteps coptos coptosgate coptosmammisi coptostemenoi coptosriver tebtunis tebtunisdromos tebtunisdeipneteria tebtunishouses tebtunissanctuary tebtuniscemetery crocodilopolis crocodilopolisentry crocodilopolissanctuary crocodilopolispool crocodilopoliscanal soknopaiou soknopaioudromos soknopaioutemenos soknopaioutemples soknopaioutown karanissouth karanisniche karanisnorth karanisaltar dendera denderaprecinct denderagate denderamammisi denderalake denderaisis abydos abydosprecinct abydosseti abydosramesses abydosstores esna esnafacade esnacolumns edfu edfugate edfucourt luxor luxoreast luxorface luxorseated luxorwest tt52court tt52 tt52north tt52ceiling tt69court tt69 qv66 kv2 kv6 habu habucourt ramesseum komombo komombocourt komomboterrace gebelein gebeleinprecinct gebeleinrockshelf gebeleinfoot philae philaeapproach philaekiosk philaeisland philaenorth philaehathor philaebiga philaebigalanding philaeabaton philaelibations philaearensnuphis philaemandulis philaeimhotep elephantine elephantineterrace elephantinenilometer satet satetpronaos satetnilometer nesmeti nesmetipronaos monumentalstair nilusrelief; do
    url="$host/landscape.html?release=$version&check=frame#$view"
    if timeout 40s google-chrome --headless --use-gl=angle --use-angle=swiftshader \
      --user-data-dir="$(mktemp -d "$tmp/profile.XXXXXX")" --disk-cache-dir="$cache" --window-size=1024,768 \
      --dump-dom "$url" >"$tmp/dom" 2>"$tmp/browser.log" &&
      grep -Fq '<output data-status="webgl-ok">' "$tmp/dom" &&
      # Short labels carry a title. Match the pressed state on the same button.
      grep -Eq "<button data-key=\"$view\"[^>]* aria-pressed=\"true\"" "$tmp/dom"; then
      echo "WebGL 2 pixels OK · $version · $url"
    else
      echo "::error::No verified WebGL 2 frame for $url"
      failed=1
    fi
  done
done
exit "$failed"
