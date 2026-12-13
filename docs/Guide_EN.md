# ◆ ICT-Techniker – User guide

[Deutsch](Anleitung_DE.md) · **English** · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [← Home](../README_EN.md)

ICT-Techniker is an Obsidian plugin for **project management right inside your vault**. Projects, tasks, minutes, decisions, risks, recurring meetings and the team are stored as ordinary Markdown files. The view opens as a tab in Obsidian, on your computer as well as on iPhone, iPad and Android.

- Runs entirely locally. No data is sent to the internet.
- You can keep working directly in your notes at any time. Every change shows up in the view instantly.
- Interface, templates and folder names in German, English, French, Italian, Spanish and Romanian.

## 1. Installation

The detailed guide for macOS and Windows, including system check, updating and uninstalling, is in **[INSTALLATION_EN.md](../INSTALLATION_EN.md)**. In short:

1. Unzip [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip).
2. macOS: `ICT-Techniker-installieren-Mac.command` (right-click → Open) · Windows: double-click `ICT-Techniker-installieren-Windows.bat`.
3. Choose your vault, reload Obsidian, enable ICT-Techniker under **Settings → Community plugins**.

## 2. Getting started

1. Click the **briefcase icon** in the left ribbon. The **Today** view opens.
2. **Settings → ICT-Techniker**: choose the language, adjust folder names if needed.
3. **Team**: add team members with name and initials.
4. **Projects**: create your first project. The folder structure below is created.
5. Create **tasks** and project documents under **Documents**.
6. For regular meetings, create a **Recurring meetings** series.

## 3. Areas of the view

| Area | Purpose |
|---|---|
| **Today** | Key figures, today's and overdue tasks, coming up, recently changed notes, create a new task. |
| **Tasks** | All tasks by group, filter by project, done with one click, change status, move by "+1 day". |
| **Projects** | Create projects with a fixed structure, complete projects with missing folders. |
| **Documents** | Project documents from templates. They land in the matching project folder and open right away. |
| **From template** | New note from any template in the templates folder, including your own, in any project folder. |
| **Recurring meetings** | Meeting series with interval, meeting notes and action items. Each new meeting lists the open action items. |
| **Team** | Person cards with role, contact, deputy and each person's open tasks. |
| **Search** | Full-text search across the whole vault. |

Top right in the view: language, **Refresh now** and the gear for the settings. Every title is a link that opens the note; hold **⌘/Ctrl** to open it in a new tab, hover for a preview.

## 4. Commands

In the command palette (**⌘ + P** or **Ctrl + P**) under *ICT-Techniker*. You can assign a hotkey to every command under **Settings → Hotkeys**.

| Command | Effect |
|---|---|
| Today, Tasks, Projects, Documents, From template, Recurring meetings, Team, Search | opens the view on that page |
| New task, Create new project, New document, New note from template, New meeting, New action item, New team member | opens the matching form |
| Mark as done | ticks off the **currently open** task note (or reopens it) |
| Move start/end to tomorrow | moves the open task note by one day |
| Refresh now | rereads the vault and writes the daily overview |

## 5. Folders in the vault

| Folder | Contents |
|---|---|
| `Projects/` | One subfolder per project (structure below) |
| `Tasks/` | Tasks without a project |
| `Notes/` | Documents without a project |
| `_Templates/` | Templates, editable in Obsidian |
| `Planner/` | Daily overview and archive (automatic) |
| `Team/` | One note per team member |
| `Recurring_Meetings/` | One subfolder per series with meetings and action items |

## 6. Project structure

Each project gets an overview note `_Project_<Name>.md` (goals, milestones, open tasks) and these subfolders, each with a `readme` file:

| Folder | Contents |
|---|---|
| `01_Mandate_and_Contracts/` | Project mandate, quotes, contracts, purchase orders and amendments. |
| `02_Stakeholders/` | Sponsor, contacts, roles, escalation and communication. |
| `03_Planning/` | Project plan, milestones, resources, budget and decisions. |
| `04_Execution/` | Deliverables, concepts, technical documentation and tests. |
| `05_Risks_and_Changes/` | Risks, open issues and change requests. |
| `06_Reporting/` | Status reports, key figures and steering committee. |
| `07_Minutes/` | Meeting minutes, recurring meetings and important correspondence. |
| `08_Closure/` | Acceptance, handover to operations and lessons learned. |

“Complete all projects” adds missing folders to existing projects. Nothing is ever overwritten.

## 7. Project documents

| Document | Folder | File name |
|---|---|---|
| **Meeting minutes** | `07_Minutes/` | `YYYY-MM-DD_Minutes_….md` |
| **Decision** | `03_Planning/` | `Decision_YYYY-MM-DD_….md` |
| **Risk** | `05_Risks_and_Changes/` | `Risk_….md` |
| **Change request** | `05_Risks_and_Changes/` | `Change_YYYY-MM-DD_….md` |
| **Stakeholder / contact** | `02_Stakeholders/` | `Stakeholder_….md` |
| **Status report** | `06_Reporting/` | `Status_Report_YYYY-MM_….md` |
| **Project closure** | `08_Closure/` | `Project_Closure_….md` |

Also create action items from minutes as tasks so they appear under Today and in the team view.

## 8. Task format

```markdown
---
typ: task
titel: Prepare kick-off
projekt: M365 migration
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # name or initials from the team
---
- [ ] Step 1
- [x] Step 2
```

- **Today**: start ≤ today ≤ end · **Overdue**: end < today · **Planned**: start > today.
- If `status` is missing, a task counts as done when all checkboxes are ticked.
- The frontmatter field names (`typ`, `titel`, `ende` = end, `verantwortlich` = owner …) are the same in all languages. This lets ICT-Techniker read every vault, even after a language change.

## 9. Daily overview

Every day at the configured time (default 04:00) the plugin writes the daily overview to `Planner/Today.md`, plus an archive per day under `Planner/Archive/`. You can therefore see the overview as a note and on your phone too. The plugin works while Obsidian is open; if Obsidian was closed at that time, the run is caught up at the next start. **Refresh now** writes the overview immediately.

If the overview should also be created while Obsidian is closed, the background agent takes care of it (section 13).

## 10. Changing the language

Top right in the view or under **Settings → ICT-Techniker**. The interface switches immediately. New templates are created in the chosen language. In a vault without projects, folder names and the project structure are switched as well. Existing folders and notes are never renamed. Command names change after restarting Obsidian.

## 11. Customising templates

All templates are in the vault's templates folder and can be edited in Obsidian. Placeholders: `{{title}}`, `{{date}}`, `{{projekt}}`. Set `zielordner: 03_…` in the frontmatter of a custom template to preselect its folder. Deleted standard templates are recreated at the next sync.

## 12. Optional: Dataview

The project overviews contain a Dataview query of the open tasks. Enable the **Dataview** community plugin in Obsidian for it. ICT-Techniker itself does not need it.

## 13. Optional: background agent

The background agent (Python) writes the daily overview even when Obsidian is closed and offers the same interface in the browser at `http://127.0.0.1:5055`. It uses exactly the same files as the plugin. While the agent runs, switch off **Daily overview** in the plugin. Installation: [INSTALLATION_EN.md, section 8](../INSTALLATION_EN.md#8-optional-background-agent).

Agent command line: `python agent.py sync` · `python agent.py heute` (today) · `python agent.py projekt "Name"` · `python agent.py info`

## 14. Troubleshooting

| Problem | Solution |
|---|---|
| New notes missing in the view | Click **Refresh now**. Check the file name `Task_…` or the `typ:` field. |
| Task does not appear with a team member | Use the full name or the initials from the team in `verantwortlich`; separate several with commas. |
| Project missing from the list | The project folder must sit directly in the projects folder and must not start with `_` or `.`. |
| Form does not react | Fill in the required field (red border). Error messages appear at the top right. |
| Daily overview written twice | Plugin and agent both run it: switch off **Daily overview** in the plugin. |

Installation problems: [INSTALLATION_EN.md, section 11](../INSTALLATION_EN.md#11-troubleshooting).

---
[Deutsch](Anleitung_DE.md) · **English** · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [All languages](README.md)
