#!/bin/bash
# =============================================================================
#  ICT-Techniker – Download und Installation des Obsidian-Plugins (macOS)
#
#  Doppelklick im Finder genügt. Oder im Terminal:
#     bash ICT-Techniker-installieren-Mac.command ["/Pfad/zum/Vault"]
#
#  Was passiert:
#   1. Vault wählen (aus Obsidian gelesen, oder Ordner ins Fenster ziehen)
#   2. Plugin laden: liegt ict-techniker-*.zip neben diesem Skript, wird es
#      verwendet (offline). Sonst Download von GitHub (Release, sonst dist/).
#   3. Nach <Vault>/.obsidian/plugins/ict-techniker/ kopieren und aktivieren.
#      Ihre Plugin-Einstellungen (data.json) bleiben erhalten.
#   4. Optional: Hintergrund-Agent (Python) herunterladen.
# =============================================================================
# (kein "set -u": macOS hat bash 3.2)

REPO="Lugi-Geek/obsidian-tc-plugin"
BRANCH="main"
PLUGIN_ID="ict-techniker"
DATEIEN=(main.js manifest.json styles.css)
AGENT_DATEI="Obsidian-Agent-2.0.0-Mac.zip"
OBSIDIAN_JSON="$HOME/Library/Application Support/obsidian/obsidian.json"
SKRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

fett() { printf '\033[1m%s\033[0m\n' "$*"; }
ok()   { printf '\033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '\033[33m!\033[0m %s\n' "$*"; }
fehler() { printf '\033[31m✗ %s\033[0m\n' "$*"; echo; read -r -p "Enter zum Schliessen … " _; exit 1; }

echo
fett "◆ ICT-Techniker – Obsidian-Plugin installieren"
echo

# --- 1. Vault wählen ---------------------------------------------------------
VAULT="${1:-}"
if [ -z "$VAULT" ]; then
  VAULTS=()
  if [ -f "$OBSIDIAN_JSON" ]; then
    # obsidian.json mit JavaScript for Automation lesen (auf jedem Mac vorhanden)
    while IFS= read -r zeile; do
      [ -n "$zeile" ] && [ -d "$zeile" ] && VAULTS+=("$zeile")
    done < <(osascript -l JavaScript -e '
      ObjC.import("Foundation");
      function run(argv) {
        var s = $.NSString.stringWithContentsOfFileEncodingError(argv[0], $.NSUTF8StringEncoding, null);
        if (!s) return "";
        var v = JSON.parse(ObjC.unwrap(s)).vaults || {};
        return Object.keys(v).map(function (k) { return v[k].path; }).join("\n");
      }' "$OBSIDIAN_JSON" 2>/dev/null)
  fi
  if [ "${#VAULTS[@]}" -gt 0 ]; then
    echo "Gefundene Vaults:"
    i=1
    for v in "${VAULTS[@]}"; do printf "  %d) %s\n" "$i" "$v"; i=$((i + 1)); done
    echo "  0) anderen Ordner angeben"
    echo
    read -r -p "Nummer wählen [1]: " wahl
    wahl="${wahl:-1}"
    if [[ "$wahl" =~ ^[0-9]+$ ]] && [ "$wahl" -ge 1 ] && [ "$wahl" -le "${#VAULTS[@]}" ]; then
      VAULT="${VAULTS[$((wahl - 1))]}"
    fi
  fi
  if [ -z "$VAULT" ]; then
    echo "Vault-Ordner hier hineinziehen (oder Pfad eingeben) und Enter drücken:"
    read -r VAULT
  fi
fi
# Eingabe säubern: Anführungszeichen, Leerzeichen am Ende, "\ " vom Hineinziehen
VAULT="$(printf '%s' "$VAULT" | sed -e 's/^[[:space:]"'\'']*//' -e 's/[[:space:]"'\'']*$//' -e 's/\\ / /g')"
VAULT="${VAULT/#\~/$HOME}"
[ -d "$VAULT" ] || fehler "Ordner nicht gefunden: $VAULT"
[ -d "$VAULT/.obsidian" ] || warn "In diesem Ordner gibt es noch kein .obsidian – ist das wirklich ein Vault? Es wird trotzdem installiert."
ok "Vault: $VAULT"

# --- 2. Plugin besorgen --------------------------------------------------------
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
QUELLE=""

ZIP="$(ls -t "$SKRIPT_DIR"/ict-techniker-*.zip "$SKRIPT_DIR"/../dist/ict-techniker-*.zip 2>/dev/null | head -1)"
if [ -n "$ZIP" ]; then
  unzip -q -o "$ZIP" -d "$TMP/zip" && for f in "${DATEIEN[@]}"; do
    gefunden="$(find "$TMP/zip" -name "$f" -type f | head -1)"
    [ -n "$gefunden" ] && cp "$gefunden" "$TMP/$f"
  done
  [ -s "$TMP/main.js" ] && QUELLE="lokal: $(basename "$ZIP")"
fi

laden() { # $1 = Basis-URL
  for f in "${DATEIEN[@]}"; do
    curl -fsSL --retry 2 -o "$TMP/$f" "$1/$f" || return 1
  done
  grep -q "\"$PLUGIN_ID\"" "$TMP/manifest.json" && [ -s "$TMP/main.js" ]
}
if [ -z "$QUELLE" ]; then
  echo "Lade von GitHub …"
  if laden "https://github.com/$REPO/releases/latest/download"; then
    QUELLE="GitHub-Release"
  elif laden "https://raw.githubusercontent.com/$REPO/$BRANCH/dist"; then
    QUELLE="GitHub ($BRANCH/dist)"
  else
    fehler "Download fehlgeschlagen. Internetverbindung prüfen oder ict-techniker-*.zip neben dieses Skript legen."
  fi
fi
grep -q "\"$PLUGIN_ID\"" "$TMP/manifest.json" 2>/dev/null || fehler "Heruntergeladene Dateien sind ungültig."
VERSION="$(sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$TMP/manifest.json" | head -1)"
ok "Plugin $VERSION geladen ($QUELLE)"

# --- 3. Installieren und aktivieren --------------------------------------------
ZIEL="$VAULT/.obsidian/plugins/$PLUGIN_ID"
mkdir -p "$ZIEL" || fehler "Kann $ZIEL nicht anlegen."
for f in "${DATEIEN[@]}"; do cp "$TMP/$f" "$ZIEL/$f" || fehler "Kopieren fehlgeschlagen: $f"; done
ok "Installiert nach .obsidian/plugins/$PLUGIN_ID/"

LISTE="$VAULT/.obsidian/community-plugins.json"
osascript -l JavaScript -e '
  ObjC.import("Foundation");
  function run(argv) {
    var datei = argv[0], id = argv[1], liste = [];
    var s = $.NSString.stringWithContentsOfFileEncodingError(datei, $.NSUTF8StringEncoding, null);
    if (s) { try { liste = JSON.parse(ObjC.unwrap(s)); } catch (e) { return "fehler"; } }
    if (liste.indexOf(id) >= 0) return "schon";
    liste.push(id);
    $(JSON.stringify(liste, null, 2)).writeToFileAtomicallyEncodingError(datei, true, $.NSUTF8StringEncoding, null);
    return "neu";
  }' "$LISTE" "$PLUGIN_ID" >/dev/null 2>&1 \
  && ok "In der Liste der Community-Erweiterungen eingetragen" \
  || warn "Bitte in Obsidian unter Einstellungen → Community-Erweiterungen aktivieren."

# --- 4. Optional: Hintergrund-Agent ----------------------------------------------
echo
read -r -p "Auch den Hintergrund-Agent (Tagesübersicht bei geschlossenem Obsidian) herunterladen? [j/N] " agent
if [[ "$agent" =~ ^[jJyY] ]]; then
  AZIEL="$HOME/Downloads/$AGENT_DATEI"
  if curl -fL --progress-bar -o "$AZIEL" "https://raw.githubusercontent.com/$REPO/$BRANCH/companion/releases/$AGENT_DATEI"; then
    ok "Gespeichert: $AZIEL"
    echo "  Entpacken, Obsidian-Agent-*.pkg doppelklicken. Danach im Plugin die Tagesübersicht ausschalten."
    open -R "$AZIEL" 2>/dev/null
  else
    warn "Download des Agents fehlgeschlagen."
  fi
fi

echo
fett "Fertig."
echo "Obsidian neu laden (Befehlspalette → „Ohne Speichern neu laden“ oder Obsidian neu starten)."
echo "Falls Obsidian noch im eingeschränkten Modus ist: Einstellungen → Community-Erweiterungen → einschalten."
echo "Danach öffnet das Koffer-Symbol links die Ansicht „ICT-Techniker“."
echo
[ -z "${1:-}" ] && read -r -p "Enter zum Schliessen … " _
exit 0
