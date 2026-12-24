# =============================================================================
#  ICT-Techniker – Download und Installation des Obsidian-Plugins (Windows)
#
#  Doppelklick auf "ICT-Techniker-installieren-Windows.bat" genügt. Oder:
#     powershell -ExecutionPolicy Bypass -File ICT-Techniker-installieren-Windows.ps1 [-Vault "C:\Pfad\zum\Vault"]
#
#  Was passiert:
#   1. Vault wählen (aus Obsidian gelesen, oder Ordner auswählen)
#   2. Plugin laden: liegt ict-techniker-*.zip neben diesem Skript, wird es
#      verwendet (offline). Sonst Download von GitHub (Release, sonst dist/).
#   3. Nach <Vault>\.obsidian\plugins\ict-techniker\ kopieren und aktivieren.
#      Ihre Plugin-Einstellungen (data.json) bleiben erhalten.
#   4. Optional: Hintergrund-Agent (Python) herunterladen.
#  Keine Administratorrechte nötig.
# =============================================================================
param([string]$Vault = "")

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"   # macht Invoke-WebRequest in PowerShell 5.1 deutlich schneller
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}

$Repo       = "Lugi-Geek/obsidian-tc-plugin"
$Branch     = "main"
$PluginId   = "ict-techniker"
$Dateien    = @("main.js", "manifest.json", "styles.css")
$AgentDatei = "Obsidian-Agent-Setup-2.0.0-Windows.zip"
$ObsidianJson = Join-Path $env:APPDATA "obsidian\obsidian.json"
$SkriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$Interaktiv = -not $Vault

function Ok($t)     { Write-Host "  OK  " -ForegroundColor Green -NoNewline; Write-Host $t }
function Warnung($t){ Write-Host "  !   " -ForegroundColor Yellow -NoNewline; Write-Host $t }
function Abbruch($t) {
    Write-Host ""; Write-Host "  X   $t" -ForegroundColor Red; Write-Host ""
    if ($Interaktiv) { Read-Host "Enter zum Schliessen" | Out-Null }
    exit 1
}

Write-Host ""
Write-Host "  ICT-Techniker - Obsidian-Plugin installieren" -ForegroundColor Cyan
Write-Host ""

# --- 1. Vault wählen ---------------------------------------------------------
if (-not $Vault) {
    $vaults = @()
    if (Test-Path $ObsidianJson) {
        try {
            $j = Get-Content $ObsidianJson -Raw -Encoding UTF8 | ConvertFrom-Json
            foreach ($p in $j.vaults.PSObject.Properties) {
                if ($p.Value.path -and (Test-Path $p.Value.path)) { $vaults += $p.Value.path }
            }
        } catch { }
    }
    if ($vaults.Count -gt 0) {
        Write-Host "Gefundene Vaults:"
        for ($i = 0; $i -lt $vaults.Count; $i++) { Write-Host ("  {0}) {1}" -f ($i + 1), $vaults[$i]) }
        Write-Host "  0) anderen Ordner auswählen"
        Write-Host ""
        $wahl = Read-Host "Nummer wählen [1]"
        if (-not $wahl) { $wahl = "1" }
        $n = 0
        if ([int]::TryParse($wahl, [ref]$n) -and $n -ge 1 -and $n -le $vaults.Count) { $Vault = $vaults[$n - 1] }
    }
    if (-not $Vault) {
        try {
            Add-Type -AssemblyName System.Windows.Forms
            $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
            $dlg.Description = "Obsidian-Vault auswählen"
            if ($dlg.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { $Vault = $dlg.SelectedPath }
        } catch { }
    }
    if (-not $Vault) { $Vault = Read-Host "Pfad zum Vault-Ordner" }
}
$Vault = $Vault.Trim().Trim('"').Trim("'").TrimEnd('\')
if (-not (Test-Path $Vault -PathType Container)) { Abbruch "Ordner nicht gefunden: $Vault" }
if (-not (Test-Path (Join-Path $Vault ".obsidian"))) {
    Warnung "In diesem Ordner gibt es noch kein .obsidian - ist das wirklich ein Vault? Es wird trotzdem installiert."
}
Ok "Vault: $Vault"

# --- 2. Plugin besorgen --------------------------------------------------------
$Tmp = Join-Path ([IO.Path]::GetTempPath()) ("ict-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $Tmp | Out-Null
$Quelle = ""
try {
    $zip = @(Get-ChildItem -Path @("$SkriptDir\ict-techniker-*.zip", "$SkriptDir\..\dist\ict-techniker-*.zip") -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending) | Select-Object -First 1
    if ($zip) {
        Expand-Archive -Path $zip.FullName -DestinationPath "$Tmp\zip" -Force
        foreach ($f in $Dateien) {
            $g = Get-ChildItem -Path "$Tmp\zip" -Recurse -Filter $f -File | Select-Object -First 1
            if ($g) { Copy-Item $g.FullName "$Tmp\$f" -Force }
        }
        if ((Test-Path "$Tmp\main.js") -and (Test-Path "$Tmp\manifest.json")) { $Quelle = "lokal: " + $zip.Name }
    }

    function Laden([string]$basis) {
        try {
            foreach ($f in $Dateien) { Invoke-WebRequest -Uri "$basis/$f" -OutFile "$Tmp\$f" -UseBasicParsing }
            return ((Get-Content "$Tmp\manifest.json" -Raw) -match "`"$PluginId`"") -and ((Get-Item "$Tmp\main.js").Length -gt 0)
        } catch { return $false }
    }
    if (-not $Quelle) {
        Write-Host "Lade von GitHub ..."
        if (Laden "https://github.com/$Repo/releases/latest/download") { $Quelle = "GitHub-Release" }
        elseif (Laden "https://raw.githubusercontent.com/$Repo/$Branch/dist") { $Quelle = "GitHub ($Branch/dist)" }
        else { Abbruch "Download fehlgeschlagen. Internetverbindung prüfen oder ict-techniker-*.zip neben dieses Skript legen." }
    }
    $manifest = Get-Content "$Tmp\manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($manifest.id -ne $PluginId) { Abbruch "Heruntergeladene Dateien sind ungültig." }
    Ok ("Plugin {0} geladen ({1})" -f $manifest.version, $Quelle)

    # --- 3. Installieren und aktivieren --------------------------------------------
    $Ziel = Join-Path $Vault ".obsidian\plugins\$PluginId"
    New-Item -ItemType Directory -Path $Ziel -Force | Out-Null
    foreach ($f in $Dateien) { Copy-Item "$Tmp\$f" (Join-Path $Ziel $f) -Force }
    Ok "Installiert nach .obsidian\plugins\$PluginId\"

    $Liste = Join-Path $Vault ".obsidian\community-plugins.json"
    try {
        $ids = @()
        # ForEach-Object entpackt das Array (PowerShell 5.1 liefert es sonst verschachtelt)
        if (Test-Path $Liste) { $ids = @(Get-Content $Liste -Raw -Encoding UTF8 | ConvertFrom-Json | ForEach-Object { $_ }) }
        if ($ids -notcontains $PluginId) {
            $ids += $PluginId
            $json = "[`n" + (($ids | ForEach-Object { '  "' + $_ + '"' }) -join ",`n") + "`n]"
            [IO.File]::WriteAllText($Liste, $json, (New-Object Text.UTF8Encoding($false)))
        }
        Ok "In der Liste der Community-Erweiterungen eingetragen"
    } catch {
        Warnung "Bitte in Obsidian unter Einstellungen > Community-Erweiterungen aktivieren."
    }
} finally {
    Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue
}

# --- 4. Optional: Hintergrund-Agent ----------------------------------------------
Write-Host ""
$agent = Read-Host "Auch den Hintergrund-Agent (Tagesübersicht bei geschlossenem Obsidian) herunterladen? [j/N]"
if ($agent -match '^[jJyY]') {
    $downloads = Join-Path $env:USERPROFILE "Downloads"
    $AZiel = Join-Path $downloads $AgentDatei
    try {
        Invoke-WebRequest -Uri "https://raw.githubusercontent.com/$Repo/$Branch/companion/releases/$AgentDatei" -OutFile $AZiel -UseBasicParsing
        Ok "Gespeichert: $AZiel"
        Write-Host "      Entpacken, Obsidian-Agent-Setup-*.exe starten. Danach im Plugin die Tagesübersicht ausschalten."
        Start-Process explorer.exe "/select,`"$AZiel`""
    } catch {
        Warnung "Download des Agents fehlgeschlagen."
    }
}

Write-Host ""
Write-Host "  Fertig." -ForegroundColor Green
Write-Host "  Obsidian neu laden (Befehlspalette > 'Ohne Speichern neu laden' oder Obsidian neu starten)."
Write-Host "  Falls Obsidian noch im eingeschränkten Modus ist: Einstellungen > Community-Erweiterungen > einschalten."
Write-Host "  Danach öffnet das Koffer-Symbol links die Ansicht 'ICT-Techniker'."
Write-Host ""
if ($Interaktiv) { Read-Host "Enter zum Schliessen" | Out-Null }
