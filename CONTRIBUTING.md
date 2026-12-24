# Mitwirken · Contributing

Danke, dass Sie ICT-Techniker verbessern möchten. Fehler und Wünsche bitte als [Issue](https://github.com/Lugi-Geek/obsidian-tc-plugin/issues) melden, Änderungen als Pull Request.

## Aufbau

```
manifest.json        Plugin-Steckbrief für Obsidian (ID ict-techniker)
versions.json        Mindestversion von Obsidian je Plugin-Version
styles.css           Aussehen der Ansicht
src/
  main.ts            Plugin: Befehle, Einstellungen, Zeitplan, Index aktuell halten
  view.ts            Ansicht mit allen Seiten (Heute, Tasks, Projekte, …)
  io.ts              Vault-Zugriff über die Obsidian-API
  core/agent.ts      Kernlogik: Projekte, Tasks, Dokumente, Jour Fixe, Team, Suche
  core/util.ts       Frontmatter, Datum, Vorlagen
  core/config.ts     Einstellungen
  i18n/locales.json  Texte, Ordnernamen und Notizvorlagen in sechs Sprachen
tests/               Rauchtest der Kernlogik in allen Sprachen
install/             Installationsskripte für macOS und Windows
docs/                Handbücher, Marketing-Texte
bilder/              Screenshots, Marketing-Bilder, Bildanleitung
```

`main.js` wird beim Bauen erzeugt und gehört nicht ins Repository, sondern in den Release.

## Entwickeln

Voraussetzung: Node.js 18 oder neuer.

```bash
npm install
npm run dev        # baut main.js bei jeder Änderung neu
```

Zum Ausprobieren den Repository-Ordner (oder einen Symlink darauf) als `<Test-Vault>/.obsidian/plugins/ict-techniker` einbinden und nach jedem Build Obsidian neu laden. Bitte einen eigenen Test-Vault verwenden, nicht den Arbeits-Vault.

| Befehl | Zweck |
|---|---|
| `npm run build` | Typprüfung und Produktions-Build (`main.js`) |
| `npm test` | Rauchtest: Projekte, Tasks, Dokumente, Jour Fixe und Team in allen sechs Sprachen |

## Regeln

- **Texte** nur in `src/i18n/locales.json` ändern. Deutsch (`de`) ist die Master-Sprache; fehlende Schlüssel fallen auf Deutsch zurück.
- **Vault-Format beibehalten.** Ordner, Dateinamen und Frontmatter-Felder bleiben kompatibel zum Obsidian-Agent, damit bestehende Vaults weiter funktionieren.
- **Nichts löschen oder umbenennen.** Das Plugin legt Dateien an und ändert bestehende nur auf ausdrücklichen Klick.
- **Keine Netzwerkzugriffe** im Plugin.

## Release

1. `npm version <patch|minor|major>` (passt `package.json`, `manifest.json` und `versions.json` an).
2. `CHANGELOG.md` ergänzen, Commit und Tag pushen: `git push && git push --tags`.
3. Der Workflow `.github/workflows/release.yml` baut, testet und legt einen Release-Entwurf mit `main.js`, `manifest.json` und `styles.css` an.
4. Release-Text aus [docs/MARKETING.md](docs/MARKETING.md) übernehmen und veröffentlichen.

Ohne GitHub Actions: `npm run build` und die drei Dateien von Hand an einen Release auf GitHub anhängen. Der Tag muss genau der `version` in `manifest.json` entsprechen (z. B. `3.0.0`, ohne `v`).
