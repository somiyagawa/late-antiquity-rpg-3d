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
  # Two independent lanes overlap network waits within the ten-minute job.
  # Browser profiles stay fresh. Only the HTTP cache is reused per lane.
  views=(
    pharos pharosgate porters pamoun syene sphinx dream giza saqqara
    southcourt eastgate colonnade memphis babylon nileboat mooring quaysteps
    coptos coptosgate coptosmammisi coptostemenoi coptosriver tebtunis tebtunisdromos tebtunisdeipneteria
    tebtunishouses tebtunissanctuary tebtuniscemetery crocodilopolis crocodilopolisentry crocodilopolissanctuary crocodilopolispool crocodilopoliscanal
    soknopaiou soknopaioudromos soknopaioutemenos soknopaioutemples soknopaioutown karanissouth karanisniche karanisnorth
    karanisaltar dendera denderaprecinct denderagate denderamammisi denderalake denderaisis abydos
    abydosprecinct abydosseti abydosramesses abydosstores esna esnafacade esnacolumns edfu
    edfugate edfucourt luxor luxoreast luxorface luxorseated luxorwest tt52court
    tt52 tt52north tt52ceiling tt52mouth tt52banquet tt52trio tt52harp tt100court tt100mouth tt100section tt100cast tt100end tt100water tt100 tt69court tt69 qv66 kv2 kv6
    amunsouth amunnorth amunleft amunright amundyad amunwest amunwestwhite amunwestred
    amunsanctuary amundouble amunerased amunlintel amunseated amunflowers amuncensers amunnatron amunpellets amuncattle amunincense amunbowls amunnaos amunreturn amunportal amunmilk amungranite amunredink amunsand amunwater amunnemset amunrebus amuncloth amunkamutef amunpile amunvestibule amunherd amunnorthdoor amunloaf amunbread amunpour amunring
    habu habucourt habupiers habuking habuyear8 habuyear8base habusecond habuterrace habumin habumindetail habuoffer habuoffernames habubull habubullcloth habubullking habustandards habustandardsqueen habuancestors habubirds habubirdscut habubirdsflight habulibation habulibationkings habulibationshrine habusokar habusokartray habusokarthrone habukhnum habukhnumcup habukhnumgods habuhenu habuhenuking habuhenubark habumarch habumarchpole habumarchking habulotus habulotusbud habulotushorus habulotusking habubarks habubarksgods habubarksnames habubarksking ramesseum komombo komombocourt komomboterrace gebelein gebeleinprecinct
    gebeleinrockshelf gebeleinfoot philae philaeapproach philaekiosk philaeisland philaenorth philaehathor
    philaebiga philaebigalanding philaeabaton philaelibations philaearensnuphis philaemandulis philaeimhotep elephantine
    elephantineterrace elephantinenilometer satet satetpronaos satetnilometer nesmeti nesmetipronaos monumentalstair
    nilusrelief
  )
  # Each Habu view otherwise downloads and decodes the same wall paintings.
  batches=()
  for ((i=0; i<${#views[@]}; i++)); do
    batch=${views[i]}
    if [[ $batch == habu* ]]; then
      for ((n=1; n<5 && i+1<${#views[@]}; n++)); do
        [[ ${views[i+1]} == habu* ]] || break
        batch+=",${views[++i]}"
      done
    fi
    batches+=("$batch")
  done
  draw_views() {
    local lane=$1 work="$tmp/$1" i view url batch extra name names limit drawn retried=false result=0
    mkdir -p "$work/http"
    for ((i=lane; i<${#batches[@]}; i+=2)); do
      batch=${batches[i]}
      view=${batch%%,*}
      extra=''
      limit=40
      # A grouped check loads all the reliefs, then reads back up to five frames.
      if [[ $batch == *,* ]]; then extra="&angles=$batch"; limit=60; fi
      url="$host/landscape.html?release=$version&check=frame$extra#$view"
      # A cold court can fail before Chrome produces a DOM. Allow a single
      # fresh attempt per lane, keeping every frame and selection check.
      drawn=false
      while true; do
        if timeout "${limit}s" google-chrome --headless --use-gl=angle --use-angle=swiftshader \
          --user-data-dir="$(mktemp -d "$work/profile.XXXXXX")" --disk-cache-dir="$work/http" --window-size=1024,768 \
          --dump-dom "$url" >"$work/dom" 2>"$work/browser.log" &&
          grep -Fq '<output data-status="webgl-ok">' "$work/dom" &&
          # Short labels carry a title. Match the pressed state on the same button.
          grep -Eq "<button data-key=\"$view\"[^>]* aria-pressed=\"true\"" "$work/dom"; then
          drawn=true
          break
        fi
        if [[ $view != habu* || $retried == true ]]; then break; fi
        retried=true
        echo "::warning::Retrying WebGL 2 with a fresh profile for $url"
      done
      if [[ $drawn == true ]]; then
        IFS=, read -ra names <<<"$batch"
        for name in "${names[@]}"; do
          if [[ -n $extra ]] && ! grep -Eq "data-verified=\"([^\"]*,)?$name(,|\")" "$work/dom"; then
            echo "::error::No verified WebGL 2 frame for ${url%#*}#$name"
            result=1
          else
            echo "WebGL 2 pixels OK · $version · ${url%#*}#$name"
          fi
        done
      else
        echo "::error::No verified WebGL 2 frame for $url"
        result=1
      fi
    done
    return "$result"
  }
  workers=()
  for lane in 0 1; do
    draw_views "$lane" &
    workers+=("$!")
  done
  for worker in "${workers[@]}"; do
    wait "$worker" || failed=1
  done
  rm -rf "$tmp/0" "$tmp/1"
done
exit "$failed"
