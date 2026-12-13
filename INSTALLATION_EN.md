# ICT-Techniker: installing and enabling the Obsidian plugin

[Deutsch](INSTALLATION.md) · **English** · [Español](INSTALLATION_ES.md)

ICT-Techniker is a community plugin for Obsidian. It is installed per vault and then turned on in Obsidian's settings. No administrator rights, no Python and no other plugins are needed.

| | |
|---|---|
| Plugin ID | `ict-techniker` |
| Target folder | `<vault>/.obsidian/plugins/ict-techniker/` |
| Required files | `main.js`, `manifest.json`, `styles.css` |

## Contents

1. [Requirements](#1-requirements)
2. [Download the plugin files](#2-download-the-plugin-files)
3. [Find the plugin folder in your vault](#3-find-the-plugin-folder-in-your-vault)
4. [Copy the files](#4-copy-the-files)
5. [Enable the plugin](#5-enable-the-plugin)
6. [Installing on iPhone, iPad and Android](#6-installing-on-iphone-ipad-and-android)
7. [Alternative: install with BRAT](#7-alternative-install-with-brat)
8. [Alternative: install script for macOS and Windows](#8-alternative-install-script-for-macos-and-windows)
9. [Updating](#9-updating)
10. [Uninstalling](#10-uninstalling)
11. [Troubleshooting](#11-troubleshooting)

---

## 1. Requirements

- Obsidian is installed (desktop: macOS, Windows, Linux · mobile: iPhone, iPad, Android).
- A vault exists and has been opened in Obsidian at least once. Only then does the vault contain the `.obsidian` folder.
- **Optional:** the community plugin **Dataview** shows a query of open tasks in project overviews. ICT-Techniker itself does **not** need Dataview.

## 2. Download the plugin files

1. Open the [Releases](https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/latest) page.
2. Under **Assets** of the latest release, download these three files:
   - `main.js`
   - `manifest.json`
   - `styles.css`

These three files are the whole plugin. No `data.json` is shipped: Obsidian creates it the first time your settings are saved.

## 3. Find the plugin folder in your vault

The `.obsidian` folder starts with a dot and is therefore hidden in Finder and Explorer by default.

**Easiest way (all systems):** in Obsidian open **Settings → Community plugins** and click the **folder icon** next to **Installed plugins**. Obsidian opens the `.obsidian/plugins` folder of the current vault. If that section is still locked, do section 5, step 2 first.

**By hand:**

| System | Show hidden folders | Typical path |
|---|---|---|
| macOS | Press `⌘ Cmd` + `⇧ Shift` + `.` in Finder | `~/Documents/<vault>/.obsidian/plugins/` |
| Windows | Explorer → **View** → **Show** → **Hidden items** | `C:\Users\<name>\Documents\<vault>\.obsidian\plugins\` |
| Linux | Press `Ctrl` + `H` in the file manager | `~/<vault>/.obsidian/plugins/` |

If the `plugins` folder does not exist yet, create it.

## 4. Copy the files

1. Inside `.obsidian/plugins/`, create a new folder named **`ict-techniker`**. The name must match the plugin ID exactly.
2. Copy the three files from section 2 into this folder.

Your vault then looks like this:

```
<vault>/
└── .obsidian/
    └── plugins/
        └── ict-techniker/
            ├── main.js
            ├── manifest.json
            └── styles.css
```

Important: put the files directly into `ict-techniker/`, not into another subfolder (for example after unpacking a ZIP).

## 5. Enable the plugin

| | | |
|---|---|---|
| **1. Open settings**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_en.png" width="260" alt="Open settings">](bilder/aktivieren/aktivieren-1-einstellungen_en.png) | **2. Turn on community plugins**<br>[<img src="bilder/aktivieren/aktivieren-2-community_en.png" width="260" alt="Turn on community plugins">](bilder/aktivieren/aktivieren-2-community_en.png) | **3. Enable ICT-Techniker**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_en.png" width="260" alt="Enable ICT-Techniker">](bilder/aktivieren/aktivieren-3-einschalten_en.png) |
| **4. Briefcase icon: open the view**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_en.png" width="260" alt="Briefcase icon: open the view">](bilder/aktivieren/aktivieren-4-ansicht_en.png) | **5. Adjust settings**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_en.png" width="260" alt="Adjust settings">](bilder/aktivieren/aktivieren-5-einstellungen_en.png) | |

**Step 1: open settings.** Click the gear icon at the bottom left or press `Ctrl` + `,` (macOS: `⌘ Cmd` + `,`).

**Step 2: turn on community plugins.** Select **Community plugins** on the left. The first time, click **Turn on community plugins**. In older versions the button is called **Turn off restricted mode**. Confirm the security notice Obsidian shows.

**Step 3: enable ICT-Techniker.** Under **Installed plugins**, switch on the toggle next to **ICT-Techniker**. If the plugin is not listed, click the **Reload plugins** icon (circular arrow) or restart Obsidian.

**Step 4: open the view.** Click the briefcase icon ◆ in the left ribbon. Or open the command palette with `Ctrl` + `P` (macOS: `⌘ Cmd` + `P`) and type "ICT-Techniker".

**Step 5: adjust settings.** Under **Settings → ICT-Techniker** (at the bottom of the left list), choose the language, folders and daily overview. Folders and templates are created in the chosen language.

The Obsidian dialogs are shown simplified in the images.

## 6. Installing on iPhone, iPad and Android

Community plugins also run in Obsidian mobile, but copying files into the hidden `.obsidian` folder on a phone is awkward. These ways work:

- **Sync the vault (recommended):** install and enable the plugin on your computer, then bring the vault to the mobile device with Obsidian Sync, iCloud or another service. With Obsidian Sync, turn on **Installed community plugins** and **Active community plugin list** under **Settings → Sync**. Then turn on community plugins on the mobile device as in section 5.
- **BRAT on the device:** see section 7.
- **Android by hand:** with a file manager that shows hidden folders, copy the three files to `<vault>/.obsidian/plugins/ict-techniker/` and restart Obsidian.

## 7. Alternative: install with BRAT

[BRAT](https://github.com/TfTHacker/obsidian42-brat) is a community plugin that installs other plugins straight from a GitHub repository and keeps them up to date.

1. Under **Settings → Community plugins → Browse**, search for **BRAT**, install and enable it.
2. Open the command palette and run **BRAT: Add a beta plugin for testing**.
3. Enter `Lugi-Geek/obsidian-tc-plugin` as the repository and confirm.
4. BRAT downloads `main.js`, `manifest.json` and `styles.css` from the latest release. Then enable **ICT-Techniker** as in section 5, step 3.

BRAT fetches updates with the command **BRAT: Check for updates to all beta plugins**.

## 8. Alternative: install script for macOS and Windows

The [`install/`](install/) folder contains scripts that do steps 2 to 4 automatically:

| System | File | Start |
|---|---|---|
| macOS | `ICT-Techniker-installieren-Mac.command` | Right-click → **Open** |
| Windows | `ICT-Techniker-installieren-Windows.bat` | Double-click |

The script lists your vaults and you pick one by number. It copies the plugin to `.obsidian/plugins/ict-techniker/`, adds it to the list of enabled plugins and leaves existing settings untouched. With an `ict-techniker-*.zip` next to the script it works offline, otherwise it downloads the release from GitHub.

Then reload Obsidian. If community plugins have never been turned on in this vault, do section 5, step 2 once.

## 9. Updating

- **Manual:** download the three files of the new release and overwrite the old ones in `.obsidian/plugins/ict-techniker/`. Do not delete `data.json`, it holds your settings. Then reload Obsidian or turn the plugin off and on.
- **BRAT:** run **BRAT: Check for updates to all beta plugins**.
- **Script:** run the install script again.

An update does not change your notes.

## 10. Uninstalling

1. Open **Settings → Community plugins**.
2. Switch off the toggle next to **ICT-Techniker**.
3. Click the trash icon **Uninstall**. Or delete the folder `.obsidian/plugins/ict-techniker/`.

All projects, tasks and minutes stay in your vault as Markdown files.

## 11. Troubleshooting

| Problem | Solution |
|---|---|
| ICT-Techniker is not listed under **Installed plugins** | Check that the files are directly in `.obsidian/plugins/ict-techniker/` and that `manifest.json` is there. Then click **Reload plugins** or restart Obsidian. |
| Error "Failed to load plugin" | `main.js` is incomplete or from a different release than `manifest.json`. Download all three files from the same release again. |
| No briefcase icon ◆ in the ribbon | Check that the plugin is enabled. The view can also be opened from the command palette. |
| `.obsidian` folder not visible | Show hidden folders (section 3) or use the folder icon in Obsidian. |
| Plugin on a second device or vault has none of my settings | Expected: settings are per vault. Copy only the three plugin files, never a `data.json` from another vault. |
| A project overview shows a code block instead of a table | That is the optional Dataview query. Install Dataview or ignore the block. |
