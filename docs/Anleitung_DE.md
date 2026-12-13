# ◆ ICT-Techniker – Handbuch

**Deutsch** · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [← Startseite](../README.md)

ICT-Techniker ist ein Obsidian-Plugin für das **Projektmanagement direkt im Vault**. Projekte, Tasks, Protokolle, Entscheidungen, Risiken, Jour Fixes und das Team werden als normale Markdown-Dateien abgelegt. Die Ansicht öffnet sich als Tab in Obsidian, auf dem Computer genauso wie auf iPhone, iPad und Android.

- Läuft vollständig lokal. Es werden keine Daten ins Internet übertragen.
- Sie arbeiten jederzeit direkt in den Notizen weiter. Jede Änderung erscheint sofort in der Ansicht.
- Oberfläche, Vorlagen und Ordnernamen in Deutsch, Englisch, Französisch, Italienisch, Spanisch und Rumänisch.

## 1. Installation

Die ausführliche Anleitung für macOS und Windows, inklusive Systemprüfung, Update und Deinstallation, steht in **[INSTALLATION.md](../INSTALLATION.md)**. Kurzfassung:

1. [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip) entpacken.
2. macOS: `ICT-Techniker-installieren-Mac.command` (Rechtsklick → Öffnen) · Windows: `ICT-Techniker-installieren-Windows.bat` doppelklicken.
3. Vault wählen, Obsidian neu laden, unter **Einstellungen → Community-Erweiterungen** ICT-Techniker aktivieren.

## 2. Erste Schritte

1. Links im Menüband auf das **Koffer-Symbol** klicken. Die Ansicht **Heute** öffnet sich.
2. **Einstellungen → ICT-Techniker**: Sprache wählen, Ordnernamen bei Bedarf anpassen.
3. **Team**: Teammitglieder mit Name und Kürzel erfassen.
4. **Projekte**: erstes Projekt anlegen. Es entsteht die Ordnerstruktur unten.
5. **Tasks** anlegen, Projektdokumente unter **Dokumentation** erstellen.
6. Für wiederkehrende Sitzungen eine **Jour Fixe**-Serie anlegen.

## 3. Bereiche der Ansicht

| Bereich | Zweck |
|---|---|
| **Heute** | Kennzahlen, heutige und überfällige Tasks, demnächst Fälliges, zuletzt geänderte Notizen, neuen Task anlegen. |
| **Tasks** | Alle Tasks nach Gruppen, Filter nach Projekt, mit einem Klick erledigt, Status ändern, «+1 Tag» verschieben. |
| **Projekte** | Projekte mit fester Struktur anlegen, unvollständige Projekte ergänzen. |
| **Dokumentation** | Projektdokumente aus Vorlagen. Sie landen automatisch im passenden Projektordner und öffnen sich sofort. |
| **Aus Vorlage** | Neue Notiz aus jeder Vorlage im Vorlagen-Ordner, auch aus eigenen, in einem frei wählbaren Projektordner. |
| **Jour Fixe** | Sitzungsserien mit Turnus, Sitzungsnotizen und Pendenzen. Jede neue Sitzung enthält die offenen Pendenzen. |
| **Team** | Personenkarten mit Rolle, Kontakt, Vertretung und den offenen Tasks jeder Person. |
| **Suche** | Volltextsuche über den ganzen Vault. |

Oben rechts in der Ansicht: Sprache, **Jetzt aktualisieren** und das Zahnrad zu den Einstellungen. Jeder Titel ist ein Link und öffnet die Notiz; mit gedrückter **⌘/Strg**-Taste in einem neuen Tab, beim Überfahren mit der Maus erscheint eine Vorschau.

## 4. Befehle

In der Befehlspalette (**⌘ + P** bzw. **Strg + P**) unter *ICT-Techniker*. Jeder Befehl lässt sich unter **Einstellungen → Tastenkürzel** mit einer eigenen Taste belegen.

| Befehl | Wirkung |
|---|---|
| Heute, Tasks, Projekte, Dokumentation, Aus Vorlage, Jour Fixe, Team, Suche | öffnet die Ansicht auf dieser Seite |
| Neuer Task, Neues Projekt anlegen, Neues Dokument, Neue Notiz aus Vorlage, Neue Sitzung, Neue Pendenz, Neues Teammitglied | öffnet das passende Formular |
| Als erledigt markieren | hakt die **gerade geöffnete** Task-Notiz ab (oder öffnet sie wieder) |
| Start/Ende auf morgen verschieben | verschiebt die geöffnete Task-Notiz um einen Tag |
| Jetzt aktualisieren | liest den Vault neu ein und schreibt die Tagesübersicht |

## 5. Ordner im Vault

| Ordner | Inhalt |
|---|---|
| `Projekte/` | Ein Unterordner pro Projekt (Struktur siehe unten) |
| `Tasks/` | Tasks ohne Projekt |
| `Notizen/` | Dokumente ohne Projekt |
| `_Vorlagen/` | Vorlagen, in Obsidian anpassbar |
| `Planer/` | Tagesübersicht und Archiv (automatisch) |
| `Team/` | Eine Notiz pro Teammitglied |
| `JourFixe/` | Ein Unterordner pro Serie mit Sitzungen und Pendenzen |

## 6. Projektstruktur

Jedes Projekt erhält eine Übersichtsnotiz `_Projekt_<Name>.md` (Ziele, Meilensteine, offene Tasks) und diese Unterordner, jeweils mit einer `readme`-Datei:

| Ordner | Inhalt |
|---|---|
| `01_Auftrag_und_Vertraege/` | Projektauftrag, Angebote, Verträge, Bestellungen und Nachträge. |
| `02_Stakeholder/` | Auftraggeber, Ansprechpartner, Rollen, Eskalation und Kommunikation. |
| `03_Planung/` | Projektplan, Meilensteine, Ressourcen, Budget und Entscheidungen. |
| `04_Umsetzung/` | Arbeitsergebnisse, Konzepte, technische Dokumentation und Tests. |
| `05_Risiken_und_Changes/` | Risiken, offene Punkte und Änderungsanträge (Changes). |
| `06_Reporting/` | Statusberichte, Kennzahlen und Lenkungsausschuss. |
| `07_Protokolle/` | Sitzungsprotokolle, Jour Fixe und wichtige Korrespondenz. |
| `08_Abschluss/` | Abnahme, Übergabe in den Betrieb und Lessons Learned. |

Mit «Alle Projekte ergänzen» erhalten bestehende Projekte fehlende Ordner. Es wird nie etwas überschrieben.

## 7. Projektdokumente

| Dokument | Ordner | Dateiname |
|---|---|---|
| **Sitzungsprotokoll** | `07_Protokolle/` | `JJJJ-MM-TT_Protokoll_….md` |
| **Entscheidung** | `03_Planung/` | `Entscheidung_JJJJ-MM-TT_….md` |
| **Risiko** | `05_Risiken_und_Changes/` | `Risiko_….md` |
| **Änderungsantrag (Change)** | `05_Risiken_und_Changes/` | `Change_JJJJ-MM-TT_….md` |
| **Stakeholder / Kontakt** | `02_Stakeholder/` | `Stakeholder_….md` |
| **Statusbericht** | `06_Reporting/` | `Statusbericht_JJJJ-MM_….md` |
| **Projektabschluss** | `08_Abschluss/` | `Projektabschluss_….md` |

Aktionspunkte aus Protokollen zusätzlich als Task anlegen, damit sie unter Heute und im Team erscheinen.

## 8. Task-Format

```markdown
---
typ: task
titel: Kick-off vorbereiten
projekt: Migration M365
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # Name oder Kürzel aus dem Team
---
- [ ] Schritt 1
- [x] Schritt 2
```

- **Heute**: Start ≤ heute ≤ Ende · **Überfällig**: Ende < heute · **Geplant**: Start > heute.
- Fehlt `status`, gilt ein Task als erledigt, wenn alle Checkboxen abgehakt sind.
- Die Feldnamen im Frontmatter sind in allen Sprachen gleich. So kann ICT-Techniker jeden Vault lesen, auch nach einem Sprachwechsel.

## 9. Tagesübersicht

Täglich zur eingestellten Zeit (Standard 04:00) schreibt das Plugin die Tagesübersicht nach `Planer/Heute.md`, zusätzlich ein Archiv pro Tag unter `Planer/Archiv/`. So sehen Sie die Übersicht auch als Notiz und auf dem Handy. Das Plugin arbeitet, solange Obsidian geöffnet ist; war Obsidian zur eingestellten Zeit geschlossen, wird der Lauf beim nächsten Start nachgeholt. **Jetzt aktualisieren** schreibt die Übersicht sofort.

Soll die Übersicht auch bei geschlossenem Obsidian entstehen, übernimmt das der Hintergrund-Agent (Abschnitt 13).

## 10. Sprache wechseln

Oben rechts in der Ansicht oder unter **Einstellungen → ICT-Techniker**. Die Oberfläche wechselt sofort. Neue Vorlagen werden in der gewählten Sprache angelegt. In einem Vault ohne Projekte werden auch Ordnernamen und Projektstruktur angepasst. Bestehende Ordner und Notizen werden nie umbenannt. Die Namen der Befehle wechseln nach einem Neustart von Obsidian.

## 11. Vorlagen anpassen

Alle Vorlagen liegen im Vorlagen-Ordner des Vaults und können in Obsidian bearbeitet werden. Platzhalter: `{{title}}`, `{{date}}`, `{{projekt}}`. Mit `zielordner: 03_…` im Frontmatter einer eigenen Vorlage bestimmen Sie den vorgewählten Ordner. Gelöschte Standardvorlagen werden beim nächsten Sync neu angelegt.

## 12. Optional: Dataview

Die Projektübersichten enthalten eine Dataview-Abfrage der offenen Tasks. Dafür das Community-Plugin **Dataview** in Obsidian aktivieren. Für ICT-Techniker selbst ist es nicht nötig.

## 13. Optional: Hintergrund-Agent

Der Hintergrund-Agent (Python) schreibt die Tagesübersicht auch dann, wenn Obsidian geschlossen ist, und bietet dieselbe Oberfläche im Browser unter `http://127.0.0.1:5055`. Er nutzt exakt dieselben Dateien wie das Plugin. Läuft der Agent, im Plugin den Schalter **Tagesübersicht** ausschalten. Installation: [INSTALLATION.md, Abschnitt 8](../INSTALLATION.md#8-optional-hintergrund-agent).

Kommandozeile des Agents: `python agent.py sync` · `python agent.py heute` · `python agent.py projekt "Name"` · `python agent.py info`

## 14. Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| Neue Notizen fehlen in der Ansicht | **Jetzt aktualisieren** klicken. Dateiname `Task_…` bzw. Feld `typ:` prüfen. |
| Task erscheint nicht beim Teammitglied | Im Feld `verantwortlich` den vollen Namen oder das Kürzel aus dem Team verwenden; mehrere mit Komma trennen. |
| Projekt fehlt in der Liste | Projektordner muss direkt im Projekte-Ordner liegen und darf nicht mit `_` oder `.` beginnen. |
| Formular reagiert nicht | Pflichtfeld (rot umrandet) ausfüllen. Fehlermeldungen erscheinen oben rechts. |
| Tagesübersicht wird doppelt geschrieben | Plugin und Agent laufen beide: im Plugin **Tagesübersicht** ausschalten. |

Probleme bei der Installation: [INSTALLATION.md, Abschnitt 11](../INSTALLATION.md#11-hilfe-bei-problemen).

---
**Deutsch** · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [Alle Sprachen](README.md)
