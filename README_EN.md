# ◆ ICT-Techniker

[Deutsch](README.md) · **English** · [Español](README_ES.md)

**Obsidian community plugin for project management.**
Projects, tasks, minutes, recurring meetings and your whole team: at a glance, as a tab in Obsidian, and everything stays plain Markdown.

`Obsidian community plugin` `ID: ict-techniker` `macOS` `Windows` `Linux` `iPhone · iPad · Android` `100 % local` `🇩🇪 🇬🇧 🇫🇷 🇮🇹 🇪🇸 🇷🇴`

[![Today: every due task at a glance](bilder/marketing/hero_en.png)](bilder/marketing/hero_en.png)

**[Install as a plugin](INSTALLATION_EN.md)** · [User guide](docs/Guide_EN.md) · [All languages](docs/README.md)

---

## The problem

Obsidian is great for thinking and writing. But as soon as several projects, milestones, meetings and action items come together, everything is scattered across dozens of notes. Tasks hide in meeting minutes, due dates in checkboxes, and who does what by when is written down somewhere.

> What is due today, what is overdue, and who is taking care of it?

That question should take ten seconds to answer, not ten minutes.

## The solution

ICT-Techniker is a community plugin for Obsidian. It adds a lean project management interface directly inside Obsidian. No second tool, no cloud, no data silo: the plugin reads and writes ordinary Markdown files in your vault.

| | |
|---|---|
| 🎯 **Everything at a glance** | Today, overdue, coming up: for all projects and people, in one tab. |
| 📝 **Markdown stays the source of truth** | Every note is a file in your vault. Edits in a note show up in the overview instantly. |
| ⚡ **One click instead of ten** | Tick off, push to tomorrow, change status, create a project with its complete folder structure. |
| 📱 **Everywhere** | Runs on Mac, Windows and Linux, on iPhone, iPad and Android. |
| 🔒 **100 % local** | No data leaves your device. No account, no server. |
| 🌍 **Six languages** | German, English, French, Italian, Spanish and Romanian, including templates and folder names. |

## Features

### 🎯 Today: start the day with clarity

Today's tasks, overdue items and everything coming up in the next days, with priority, progress and owner. One click ticks a task off, another moves it to tomorrow. Create new tasks right there.

[![Today](bilder/marketing/feature_heute_en.png)](bilder/marketing/feature_heute_en.png)

### ✅ Tasks: all work, one place

All tasks grouped into Today, Overdue, Planned, No date and Done, filterable by project. Status via dropdown, progress from checkboxes, stored in any folder of the project.

[![Tasks](bilder/plugin/tasks_light_en.png)](bilder/plugin/tasks_light_en.png)

### 📁 Projects: structure from minute one

One click and every project gets the same clean filing system, from contract to closure:

`01_Mandate_and_Contracts` · `02_Stakeholders` · `03_Planning` · `04_Execution` · `05_Risks_and_Changes` · `06_Reporting` · `07_Minutes` · `08_Closure`

Plus a project overview with goals, milestones and open tasks. Older projects get missing folders with one click.

[![Projects](bilder/marketing/feature_projekte_en.png)](bilder/marketing/feature_projekte_en.png)

### 📄 Documentation: the right template in the right place

Meeting minutes, decision, risk, change request, stakeholder, status report and project closure. Each document lands in the matching project folder with a consistent outline. Your own templates are welcome too, with a preselected target folder.

[![](bilder/marketing/feature_dokumentation_en.png)](bilder/marketing/feature_dokumentation_en.png)

### 🗓️ Jour Fixe: no action item gets lost

Recurring meeting series with interval and next date. Every new meeting note automatically lists all open action items of the series. Action items are normal tasks and also show up under Today and with the team member.

[![Jour Fixe](bilder/marketing/feature_jourfixe_en.png)](bilder/marketing/feature_jourfixe_en.png)

### 👥 Team: who does what by when

Person cards with role, contact and deputy, plus each person's open and overdue tasks. Assignment works simply by name or initials.

[![Team](bilder/marketing/feature_team_en.png)](bilder/marketing/feature_team_en.png)

### 🌍 Your language, your team

Switch the interface with one click. Templates and folder names are created in the chosen language. Because field names stay the same in every language, the plugin reads any vault, even in mixed teams.

| Deutsch · light | English · dark | Phone |
|---|---|---|
| [![Deutsch · light](bilder/plugin/heute_light_de.png)](bilder/plugin/heute_light_de.png) | [![English · dark](bilder/plugin/heute_dark_en.png)](bilder/plugin/heute_dark_en.png) | <img src="bilder/plugin/mobile_dark_en.png" width="180" alt="Phone"> |

### And also

- 🔍 Full-text search across the whole vault
- 📲 Daily overview as a note (`Planner/Today.md`) with a daily archive, readable on your phone
- ⌨️ Command palette: new task, new project, new meeting, new action item, task done, +1 day
- 👀 Hover preview on every link
- 📊 Optional Dataview queries in every project overview

## Plugin at a glance

| | |
|---|---|
| Type | Obsidian community plugin (third-party plugin) |
| Plugin ID | `ict-techniker` |
| Plugin folder | `<vault>/.obsidian/plugins/ict-techniker/` |
| Files | `main.js`, `manifest.json`, `styles.css` |
| Platforms | Obsidian desktop (macOS, Windows, Linux) and Obsidian mobile (iPhone, iPad, Android) |
| Dependencies | none. No Python, no administrator rights, no other plugins required. |
| Optional | [Dataview](https://github.com/blacksmithgu/obsidian-dataview) for the queries in project overviews. ICT-Techniker works fully without it. |
| Settings | stored per vault in `.obsidian/plugins/ict-techniker/data.json` |

The background agent (Python, web interface at `127.0.0.1:5055`) is a separate, optional project. The plugin does not need it.

## Install as a plugin

Like any community plugin, ICT-Techniker goes into the folder `.obsidian/plugins/ict-techniker/` of your vault and is then turned on in Obsidian.

**Short version (manual):**

1. Download the three files `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/Lugi-Geek/obsidian-tc-plugin/releases/latest).
2. In your vault, create the folder `.obsidian/plugins/ict-techniker/` and copy the three files into it.
3. Reload Obsidian, turn on community plugins under **Settings → Community plugins** and enable **ICT-Techniker**.
4. Click the briefcase icon ◆ in the left ribbon.

Other ways (BRAT, install script for macOS and Windows, mobile devices), updating and uninstalling: **[INSTALLATION_EN.md](INSTALLATION_EN.md)**.

## Enable the plugin

| | | |
|---|---|---|
| **1. Open settings**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_en.png" width="260" alt="Open settings">](bilder/aktivieren/aktivieren-1-einstellungen_en.png) | **2. Turn on community plugins**<br>[<img src="bilder/aktivieren/aktivieren-2-community_en.png" width="260" alt="Turn on community plugins">](bilder/aktivieren/aktivieren-2-community_en.png) | **3. Enable ICT-Techniker**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_en.png" width="260" alt="Enable ICT-Techniker">](bilder/aktivieren/aktivieren-3-einschalten_en.png) |
| **4. Briefcase icon: open the view**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_en.png" width="260" alt="Briefcase icon: open the view">](bilder/aktivieren/aktivieren-4-ansicht_en.png) | **5. Adjust settings**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_en.png" width="260" alt="Adjust settings">](bilder/aktivieren/aktivieren-5-einstellungen_en.png) | |

Step by step: [INSTALLATION_EN.md, section 5](INSTALLATION_EN.md#5-enable-the-plugin). The Obsidian dialogs are shown simplified.

## Privacy and safety

- **Local.** All data lives as Markdown in your vault. The plugin makes no network connections and needs no account.
- **Nothing is renamed or deleted.** The plugin creates new notes. It only changes existing ones when you trigger it: status and date of a task, or missing folder links in a project overview. Only the daily overview is rewritten every day.
- **Always reversible.** The index is only a mirror and is rebuilt from the vault at startup. If you disable or remove the plugin, all notes stay as they are.
- **No personal data in the package.** A release contains only `main.js`, `manifest.json` and `styles.css`. Your settings (`data.json`) stay in your vault.
- **Open.** Source code under the MIT license.

---

<sub>All screenshots show fictitious sample data; inside Obsidian the view uses your theme's colours and fonts. Obsidian is a trademark of Dynalist Inc.; ICT-Techniker is an independent project. License: [MIT](LICENSE).</sub>
