# ◆ ICT-Techniker

[Deutsch](README.md) · **English** · [Español](README_ES.md)

**Project management right inside Obsidian.**
Projects, tasks, minutes, recurring meetings and your whole team: at a glance, as a tab in Obsidian, and everything stays plain Markdown.

`Obsidian plugin` `macOS` `Windows` `Linux` `iPhone · iPad · Android` `100 % local` `🇩🇪 🇬🇧 🇫🇷 🇮🇹 🇪🇸 🇷🇴`

[![Today: every due task at a glance](bilder/marketing/hero_en.png)](bilder/marketing/hero_en.png)

**[⬇ Install now](INSTALLATION_EN.md)** · [User guide](docs/Guide_EN.md) · [All languages](docs/README.md) · [Changelog](CHANGELOG.md)

---

## The problem

Obsidian is great for thinking and writing. But as soon as several projects, milestones, meetings and action items come together, everything is scattered across dozens of notes. Tasks hide in meeting minutes, due dates in checkboxes, and who does what by when is written down somewhere.

> What is due today, what is overdue, and who is taking care of it?

That question should take ten seconds to answer, not ten minutes.

## The solution

ICT-Techniker adds a lean project management interface directly inside Obsidian. No second tool, no cloud, no data silo: the plugin reads and writes ordinary Markdown files in your vault.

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

## Plugin and background agent

ICT-Techniker has two parts that read and write exactly the same files. The plugin is all most people need.

| | Plugin | Background agent *(optional)* |
|---|:---:|:---:|
| Interface inside Obsidian | ✅ | – |
| Runs on iPhone, iPad, Android | ✅ | – |
| No Python, no software to install | ✅ | – |
| Daily overview while Obsidian is open | ✅ | ✅ |
| Daily overview at 04:00 even when Obsidian is closed | – | ✅ |
| Web interface in the browser (`127.0.0.1:5055`) | – | ✅ |
| Command line (`sync`, `heute`, `projekt`) | – | ✅ |
| Notes stay plain Markdown | ✅ | ✅ |

Web interface of the background agent in the browser:

<p align="center"><a href="bilder/agent/heute.png"><img src="bilder/agent/heute.png" width="620" alt="Hintergrund-Agent"></a></p>

## Ready in 5 minutes

| | macOS | Windows |
|---|---|---|
| **1. Download** | Unzip [`ICT-Techniker-Installer-3.0.0.zip`](dist/ICT-Techniker-Installer-3.0.0.zip) | Unzip [`ICT-Techniker-Installer-3.0.0.zip`](dist/ICT-Techniker-Installer-3.0.0.zip) |
| **2. Run** | `ICT-Techniker-installieren-Mac.command` (right-click → Open) | Double-click `ICT-Techniker-installieren-Windows.bat` |
| **3. Choose vault** | Enter the number, done | Enter the number, done |
| **4. Go** | Reload Obsidian, click the briefcase icon ◆ on the left | Reload Obsidian, click the briefcase icon ◆ on the left |

### Installer

| macOS | Windows |
|---|---|
| [![macOS](bilder/aktivieren/installer-mac_en.png)](bilder/aktivieren/installer-mac_en.png) | [![Windows](bilder/aktivieren/installer-windows_en.png)](bilder/aktivieren/installer-windows_en.png) |

### Enable the plugin in 5 steps

| | | |
|---|---|---|
| **1. Open settings**<br>[<img src="bilder/aktivieren/aktivieren-1-einstellungen_en.png" width="260" alt="Open settings">](bilder/aktivieren/aktivieren-1-einstellungen_en.png) | **2. Turn on community plugins**<br>[<img src="bilder/aktivieren/aktivieren-2-community_en.png" width="260" alt="Turn on community plugins">](bilder/aktivieren/aktivieren-2-community_en.png) | **3. Switch on ICT-Techniker**<br>[<img src="bilder/aktivieren/aktivieren-3-einschalten_en.png" width="260" alt="Switch on ICT-Techniker">](bilder/aktivieren/aktivieren-3-einschalten_en.png) |
| **4. Briefcase icon: open the view**<br>[<img src="bilder/aktivieren/aktivieren-4-ansicht_en.png" width="260" alt="Briefcase icon: open the view">](bilder/aktivieren/aktivieren-4-ansicht_en.png) | **5. Adjust settings**<br>[<img src="bilder/aktivieren/aktivieren-5-einstellungen_en.png" width="260" alt="Adjust settings">](bilder/aktivieren/aktivieren-5-einstellungen_en.png) | |

Every step explained: **[INSTALLATION_EN.md, section 7](INSTALLATION_EN.md#7-enable-the-plugin-and-get-started)**. The Obsidian dialogs are shown simplified.

No admin rights required. Every other way (manual, BRAT, background agent): **[INSTALLATION_EN.md](INSTALLATION_EN.md)**.

## Safe and risk-free

- 🔒 **Your data is yours.** Everything is Markdown in your vault, nothing goes to the internet.
- ✍️ **Nothing is renamed or deleted.** The plugin creates new notes. It only changes existing ones when you trigger it: a task's status and dates, or missing folder links in a project overview. Only the daily overview is rewritten every day.
- 🔁 **Always reversible.** The index is just a mirror and is rebuilt from the vault at startup.
- 👤 **No admin rights.** Installed per vault, even on managed company laptops.
- 🔓 **Open.** Source code under the MIT license, automated tests on every change.

## For developers

```bash
npm install
npm run dev      # watch build
npm run build    # type check + production build (main.js)
npm test         # plugin vs. agent: same actions, same files, six languages
```

Structure, architecture and release process: [CONTRIBUTING.md](CONTRIBUTING.md).

---

**Search less. Get more done.**

*ICT-Techniker: your vault, your projects, your overview.*

<sub>All screenshots show fictitious sample data; inside Obsidian the view uses the colors and fonts of your theme. Obsidian is a trademark of Dynalist Inc.; ICT-Techniker is an independent project. License: [MIT](LICENSE).</sub>
