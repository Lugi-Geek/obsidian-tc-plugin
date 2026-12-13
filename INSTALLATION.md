# ICT-Techniker: Installation und Aktivierung als Obsidian-Plugin

**Deutsch** · [English](INSTALLATION_EN.md) · [Español](INSTALLATION_ES.md)

ICT-Techniker ist ein Community-Plugin für Obsidian. Es wird pro Vault installiert und danach in den Obsidian-Einstellungen eingeschaltet. Administratorrechte, Python oder weitere Plugins sind nicht nötig.

| | |
|---|---|
| Plugin-ID | `ict-techniker` |
| Zielordner | `<Vault>/.obsidian/plugins/ict-techniker/` |
| Benötigte Dateien | `main.js`, `manifest.json`, `styles.css` |

## Inhalt

1. [Voraussetzungen](#1-voraussetzungen)
2. [Plugin-Dateien herunterladen](#2-plugin-dateien-herunterladen)
3. [Plugin-Ordner im Vault finden](#3-plugin-ordner-im-vault-finden)
4. [Dateien kopieren](#4-dateien-kopieren)
5. [Plugin aktivieren](#5-plugin-aktivieren)
6. [Installation auf iPhone, iPad und Android](#6-installation-auf-iphone-ipad-und-android)
7. [Alternative: Installation mit BRAT](#7-alternative-installation-mit-brat)
8. [Alternative: Installationsskript für macOS und Windows](#8-alternative-installationsskript-für-macos-und-windows)
9. [Update](#9-update)
10. [Deinstallation](#10-deinstallation)
11. [Hilfe bei Problemen](#11-hilfe-bei-problemen)

---

## 1. Voraussetzungen

- Obsidian ist installiert (Desktop: macOS, Windows, Linux · Mobil: iPhone, iPad, Android).
- Ein Vault ist angelegt und wurde mindestens einmal in Obsidian geöffnet. Erst dann gibt es den Ordner `.obsidian` im Vault.
- **Optional:** Das Community-Plugin **Dataview** zeigt in den Projektübersichten eine Abfrage der offenen Tasks an. Für ICT-Techniker selbst ist Dataview **nicht** nötig.

## 2. Plugin-Dateien herunterladen

1. Die Seite [Releases](https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/latest) öffnen.
2. Beim neuesten Release unter **Assets** diese drei Dateien herunterladen:
   - `main.js`
   - `manifest.json`
   - `styles.css`

Nur diese drei Dateien gehören zum Plugin. Eine Datei `data.json` wird **nicht** mitgeliefert: Obsidian legt sie beim ersten Speichern der Einstellungen selbst an.

## 3. Plugin-Ordner im Vault finden

Der Ordner `.obsidian` beginnt mit einem Punkt und ist deshalb in Finder und Explorer standardmässig ausgeblendet.

**Einfachster Weg (alle Systeme):** In Obsidian **Einstellungen → Community-Plugins** öffnen und neben **Installierte Plugins** auf das **Ordner-Symbol** klicken. Obsidian öffnet dann direkt den Ordner `.obsidian/plugins` des aktuellen Vaults. Ist der Bereich noch gesperrt, zuerst Abschnitt 5, Schritt 2 ausführen.

**Von Hand:**

| System | Ausgeblendete Ordner anzeigen | Typischer Pfad |
|---|---|---|
| macOS | Im Finder `⌘ Cmd` + `⇧ Shift` + `.` drücken | `~/Documents/<Vault>/.obsidian/plugins/` |
| Windows | Explorer → **Ansicht** → **Einblenden** → **Ausgeblendete Elemente** | `C:\Users\<Name>\Documents\<Vault>\.obsidian\plugins\` |
| Linux | Im Dateimanager `Strg` + `H` | `~/<Vault>/.obsidian/plugins/` |

Gibt es den Ordner `plugins` noch nicht, einfach anlegen.

## 4. Dateien kopieren

1. Im Ordner `.obsidian/plugins/` einen neuen Ordner mit dem Namen **`ict-techniker`** anlegen. Der Name muss genau der Plugin-ID entsprechen.
2. Die drei Dateien aus Abschnitt 2 in diesen Ordner kopieren.

Danach sieht der Vault so aus:

```
<Vault>/
└── .obsidian/
    └── plugins/
        └── ict-techniker/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

Wichtig: Die Dateien direkt in `ict-techniker/` ablegen, nicht in einen weiteren Unterordner (zum Beispiel nach dem Entpacken eines ZIP).

## 5. Plugin aktivieren

| | | |
|---|---|---|
| **1. Einstellungen öffnen**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_de.png" width="260" alt="Einstellungen öffnen">](bilder/aktivieren/aktivieren-1-einstellungen_de.png) | **2. Community-Plugins aktivieren**<br>[<img src="bilder/aktivieren/aktivieren-2-community_de.png" width="260" alt="Community-Plugins aktivieren">](bilder/aktivieren/aktivieren-2-community_de.png) | **3. ICT-Techniker einschalten**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_de.png" width="260" alt="ICT-Techniker einschalten">](bilder/aktivieren/aktivieren-3-einschalten_de.png) |
| **4. Koffer-Symbol: Ansicht öffnen**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_de.png" width="260" alt="Koffer-Symbol: Ansicht öffnen">](bilder/aktivieren/aktivieren-4-ansicht_de.png) | **5. Einstellungen anpassen**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_de.png" width="260" alt="Einstellungen anpassen">](bilder/aktivieren/aktivieren-5-einstellungen_de.png) | |

**Schritt 1: Einstellungen öffnen.** Unten links auf das Zahnrad klicken oder `Strg` + `,` (macOS: `⌘ Cmd` + `,`) drücken.

**Schritt 2: Community-Plugins aktivieren.** Links **Community-Plugins** wählen (je nach Obsidian-Version auch „Community-Erweiterungen"). Beim ersten Mal auf **Community-Plugins aktivieren** klicken. In älteren Versionen heisst die Schaltfläche **Eingeschränkten Modus deaktivieren**. Obsidian zeigt dazu einen Sicherheitshinweis, den Sie bestätigen.

**Schritt 3: ICT-Techniker einschalten.** Unter **Installierte Plugins** neben **ICT-Techniker** den Schalter einschalten. Erscheint das Plugin nicht, auf das Symbol **Plugins neu laden** (kreisförmiger Pfeil) klicken oder Obsidian neu starten.

**Schritt 4: Ansicht öffnen.** In der linken Seitenleiste auf das Koffer-Symbol ◆ klicken. Alternativ die Befehlspalette mit `Strg` + `P` (macOS: `⌘ Cmd` + `P`) öffnen und „ICT-Techniker" eingeben.

**Schritt 5: Einstellungen anpassen.** Unter **Einstellungen → ICT-Techniker** (ganz unten in der linken Liste) Sprache, Ordner und die Tagesübersicht festlegen. Ordner und Vorlagen entstehen in der gewählten Sprache.

Die Obsidian-Dialoge sind auf den Bildern vereinfacht dargestellt.

## 6. Installation auf iPhone, iPad und Android

Community-Plugins laufen auch in Obsidian Mobile. Das Kopieren in den versteckten Ordner `.obsidian` ist auf dem Handy aber umständlich. Diese Wege funktionieren:

- **Vault synchronisieren (empfohlen):** Das Plugin am Computer installieren und aktivieren, dann den Vault mit Obsidian Sync, iCloud oder einem anderen Dienst auf das Mobilgerät bringen. Bei Obsidian Sync unter **Einstellungen → Sync** die Optionen für **Installierte Community-Plugins** und **Aktive Community-Plugin-Liste** einschalten. Danach auf dem Mobilgerät wie in Abschnitt 5 die Community-Plugins aktivieren.
- **BRAT direkt auf dem Gerät:** siehe Abschnitt 7.
- **Android von Hand:** Mit einem Dateimanager, der versteckte Ordner anzeigt, die drei Dateien nach `<Vault>/.obsidian/plugins/ict-techniker/` kopieren und Obsidian neu starten.

## 7. Alternative: Installation mit BRAT

[BRAT](https://github.com/TfTHacker/obsidian42-brat) ist ein Community-Plugin, das andere Plugins direkt aus einem GitHub-Repository installiert und aktuell hält.

1. Unter **Einstellungen → Community-Plugins → Durchsuchen** nach **BRAT** suchen, installieren und einschalten.
2. Befehlspalette öffnen und **BRAT: Add a beta plugin for testing** ausführen.
3. Als Repository `Lugi-Geek/obsidian-tc-plugin` eingeben und bestätigen.
4. BRAT lädt `main.js`, `manifest.json` und `styles.css` aus dem neuesten Release. Danach **ICT-Techniker** wie in Abschnitt 5, Schritt 3 einschalten.

Updates holt BRAT über den Befehl **BRAT: Check for updates to all beta plugins**.

## 8. Alternative: Installationsskript für macOS und Windows

Im Ordner [`install/`](install/) liegen Skripte, die die Schritte 2 bis 4 automatisch erledigen:

| System | Datei | Start |
|---|---|---|
| macOS | `ICT-Techniker-installieren-Mac.command` | Rechtsklick → **Öffnen** |
| Windows | `ICT-Techniker-installieren-Windows.bat` | Doppelklick |

Das Skript listet Ihre Vaults auf, Sie wählen einen per Nummer. Es kopiert das Plugin nach `.obsidian/plugins/ict-techniker/`, trägt es in die Liste der aktiven Plugins ein und lässt vorhandene Einstellungen unverändert. Liegt eine Datei `ict-techniker-*.zip` neben dem Skript, wird ohne Internet installiert, sonst wird das Release von GitHub geladen.

Danach Obsidian neu laden. Falls die Community-Plugins im Vault noch nie aktiviert waren, Abschnitt 5, Schritt 2 einmal ausführen.

## 9. Update

- **Manuell:** Die drei Dateien des neuen Releases herunterladen und die alten Dateien in `.obsidian/plugins/ict-techniker/` überschreiben. Die Datei `data.json` nicht löschen, sie enthält Ihre Einstellungen. Danach Obsidian neu laden oder das Plugin aus- und wieder einschalten.
- **BRAT:** Befehl **BRAT: Check for updates to all beta plugins** ausführen.
- **Skript:** Das Installationsskript erneut ausführen.

Ihre Notizen werden bei einem Update nicht verändert.

## 10. Deinstallation

1. **Einstellungen → Community-Plugins** öffnen.
2. Bei **ICT-Techniker** den Schalter ausschalten.
3. Auf das Papierkorb-Symbol **Deinstallieren** klicken. Alternativ den Ordner `.obsidian/plugins/ict-techniker/` löschen.

Alle Projekte, Tasks und Protokolle bleiben als Markdown-Dateien im Vault erhalten.

## 11. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| ICT-Techniker erscheint nicht unter **Installierte Plugins** | Prüfen, ob die Dateien direkt in `.obsidian/plugins/ict-techniker/` liegen und `manifest.json` dabei ist. Dann auf **Plugins neu laden** klicken oder Obsidian neu starten. |
| Fehlermeldung „Failed to load plugin" | `main.js` ist unvollständig oder stammt aus einem anderen Release als `manifest.json`. Alle drei Dateien aus demselben Release erneut herunterladen. |
| Kein Koffer-Symbol ◆ in der Seitenleiste | Prüfen, ob das Plugin eingeschaltet ist. Die Ansicht lässt sich auch über die Befehlspalette öffnen. |
| Ordner `.obsidian` nicht sichtbar | Ausgeblendete Ordner anzeigen (Abschnitt 3) oder das Ordner-Symbol in Obsidian verwenden. |
| Plugin auf einem zweiten Gerät oder Vault ohne meine Einstellungen | Erwartetes Verhalten: Einstellungen gelten pro Vault. Nur die drei Plugin-Dateien kopieren, keine `data.json` aus einem anderen Vault übernehmen. |
| Projektübersicht zeigt einen Codeblock statt einer Tabelle | Das ist die optionale Dataview-Abfrage. Dataview installieren oder den Block ignorieren. |
