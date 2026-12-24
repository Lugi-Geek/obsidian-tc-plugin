# Installationsskripte · Install scripts

| Datei | System | Start |
|---|---|---|
| `ICT-Techniker-installieren-Mac.command` | macOS | Rechtsklick → Öffnen · right-click → Open |
| `ICT-Techniker-installieren-Windows.bat` | Windows | Doppelklick · double-click |
| `ICT-Techniker-installieren-Windows.ps1` | Windows | wird von der `.bat` gestartet · started by the `.bat` |

Die Skripte lesen die Vaults aus Obsidian, kopieren das Plugin nach `<Vault>/.obsidian/plugins/ict-techniker/`, aktivieren es und behalten vorhandene Einstellungen. Liegt `ict-techniker-*.zip` daneben (wie im Paket [`https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/download/3.0.0/ICT-Techniker-Installer-3.0.0.zip`](https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/download/3.0.0/ICT-Techniker-Installer-3.0.0.zip)), wird ohne Internet installiert, sonst von GitHub geladen.

The scripts read your vaults from Obsidian, copy the plugin to `<vault>/.obsidian/plugins/ict-techniker/`, enable it and keep existing settings. With `ict-techniker-*.zip` next to them they work offline, otherwise they download from GitHub.

Anleitung · Guide: [../INSTALLATION.md](../INSTALLATION.md) · [../INSTALLATION_EN.md](../INSTALLATION_EN.md)
