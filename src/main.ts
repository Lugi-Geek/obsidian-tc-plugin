/**
 * ICT-Techniker – Obsidian-Plugin
 * Projektmanagement direkt im Vault: Heute, Tasks, Projekte, Dokumentation, Jour Fixe, Team.
 * Nachfolger der Weboberfläche "Obsidian-Agent", gleiches Vault-Format.
 */
import { App, debounce, Notice, Plugin, PluginSettingTab, Setting, TAbstractFile, TFile, WorkspaceLeaf } from "obsidian";
import { Agent } from "./core/agent";
import { Config, ORDNER_KEYS, standardConfig } from "./core/config";
import { liste as sprachListe, systemSprache, text as ttext } from "./i18n";
import { ObsidianIO } from "./io";
import { AgentView, Seite, SEITEN, VIEW_TYPE } from "./view";

export default class IctTechnikerPlugin extends Plugin {
	cfg!: Config;
	agent!: Agent;
	bereit = false;

	t(k: string, w?: Record<string, unknown>): string { return ttext(this.cfg.sprache, k, w); }

	async onload(): Promise<void> {
		const gespeichert = ((await this.loadData()) || {}) as Partial<Config>;
		this.cfg = Object.assign(standardConfig(gespeichert.sprache || systemSprache()), gespeichert);
		this.agent = new Agent(new ObsidianIO(this.app.vault), this.cfg, () => this.saveData(this.cfg));

		this.registerView(VIEW_TYPE, (leaf) => new AgentView(leaf, this));
		this.addRibbonIcon("briefcase", "ICT-Techniker", () => this.oeffnen("heute"));
		this.befehle();
		this.addSettingTab(new IctSettingTab(this.app, this));

		this.app.workspace.onLayoutReady(async () => {
			try {
				await this.agent.indexAufbauen();
			} catch (e) {
				console.error("[ICT-Techniker]", e);
			}
			this.bereit = true;
			this.ereignisse();
			this.ansichtenAktualisieren();
			if (this.cfg.beim_start_oeffnen) await this.oeffnen("heute");
			await this.zeitplan();
			this.registerInterval(window.setInterval(() => void this.zeitplan(), 60_000));
		});
	}

	onunload(): void { /* Ansichten werden von Obsidian geschlossen */ }

	// --- Index aktuell halten -------------------------------------------------------------------
	private ereignisse(): void {
		const neuZeichnen = debounce(() => this.ansichtenAktualisieren(true), 400, true);
		const index = async (f: TAbstractFile) => {
			if (!(f instanceof TFile) || this.agent.istIgnoriert(f.path)) return;
			try { await this.agent.indexFile(f.path); } catch (e) { console.warn("[ICT-Techniker]", f.path, e); }
			neuZeichnen();
		};
		this.registerEvent(this.app.vault.on("create", index));
		this.registerEvent(this.app.vault.on("modify", index));
		this.registerEvent(this.app.vault.on("delete", (f) => { this.agent.entfernen(f.path); neuZeichnen(); }));
		this.registerEvent(this.app.vault.on("rename", (f, alt) => {
			this.agent.entfernen(alt);
			if (f instanceof TFile) void index(f); else void this.agent.indexAufbauen().then(neuZeichnen);
		}));
	}

	private async zeitplan(): Promise<void> {
		if (!this.cfg.planer_schreiben || !this.agent.geplanterSyncFaellig()) return;
		try {
			await this.agent.sync("geplant");
			this.ansichtenAktualisieren();
		} catch (e) {
			console.warn("[ICT-Techniker] Sync:", e);
		}
	}

	ansichtenAktualisieren(sanft = false): void {
		for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
			const v = leaf.view;
			if (v instanceof AgentView) { if (sanft) v.aktualisieren(); else v.render(); }
		}
	}

	async syncJetzt(): Promise<void> {
		try {
			const s = await this.agent.sync("manuell");
			new Notice(this.t("m_sync_ok", { dateien: s.dateien, heute: s.tasks_heute, offen: s.tasks_offen, ms: s.dauer_ms }));
		} catch (e) {
			new Notice("⚠️ " + this.agent.meldung(e));
		}
		this.ansichtenAktualisieren();
	}

	async oeffnen(seite: Seite, fokus?: string): Promise<void> {
		const { workspace } = this.app;
		let leaf: WorkspaceLeaf | null = workspace.getLeavesOfType(VIEW_TYPE)[0] ?? null;
		if (!leaf) {
			leaf = workspace.getLeaf("tab");
			await leaf.setViewState({ type: VIEW_TYPE, active: true, state: { seite } });
		}
		await workspace.revealLeaf(leaf);
		if (leaf.view instanceof AgentView) leaf.view.zeige(seite, fokus);
	}

	einstellungenOeffnen(): void {
		const s = (this.app as unknown as { setting?: { open(): void; openTabById(id: string): void } }).setting;
		s?.open();
		s?.openTabById(this.manifest.id);
	}

	// --- Befehle -------------------------------------------------------------------------------
	private befehle(): void {
		const nav: Record<Seite, string> = { heute: "nav_heute", tasks: "nav_tasks", projekte: "nav_projekte",
			dokumentation: "nav_dokumentation", vorlage: "nav_vorlage", jourfixe: "nav_jourfixe", team: "nav_team", suche: "nav_suche" };
		for (const s of SEITEN) {
			this.addCommand({ id: `oeffnen-${s}`, name: this.t(nav[s]),
				callback: () => this.oeffnen(s) });
		}
		const neu: [string, Seite, string, string][] = [
			["neuer-task", "tasks", "task", "neuer_task"],
			["neues-projekt", "projekte", "projekt", "neues_projekt"],
			["neues-dokument", "dokumentation", "dokument", "neues_dokument"],
			["aus-vorlage", "vorlage", "vorlage", "neue_notiz_vorlage"],
			["neue-sitzung", "jourfixe", "sitzung", "neue_sitzung"],
			["neue-pendenz", "jourfixe", "pendenz", "neue_pendenz"],
			["neues-teammitglied", "team", "person", "neues_teammitglied"],
		];
		for (const [id, seite, fokus, key] of neu) {
			this.addCommand({ id, name: this.t(key), callback: () => this.oeffnen(seite, fokus) });
		}
		this.addCommand({ id: "sync", name: this.t("jetzt_aktualisieren"), callback: () => this.syncJetzt() });

		const aktuellerTask = () => {
			const f = this.app.workspace.getActiveFile();
			return f && this.agent.tasksIdx.has(f.path) ? f : null;
		};
		this.addCommand({
			id: "task-erledigt", name: this.t("als_erledigt"),
			checkCallback: (pruefen) => {
				const f = aktuellerTask();
				if (!f) return false;
				if (!pruefen) {
					const st = this.agent.tasksIdx.get(f.path)?.status === "erledigt" ? "offen" : "erledigt";
					void this.agent.taskStatusSetzen(f.path, st).then(() => new Notice(`${f.basename}: ${this.t("st_" + st)}`));
				}
				return true;
			},
		});
		this.addCommand({
			id: "task-morgen", name: this.t("auf_morgen"),
			checkCallback: (pruefen) => {
				const f = aktuellerTask();
				if (!f) return false;
				if (!pruefen) void this.agent.taskVerschieben(f.path, 1).then(() => new Notice(`${f.basename}: ${this.t("plus_1_tag")}`));
				return true;
			},
		});
	}
}

// ---------------------------------------------------------------------------------------------
class IctSettingTab extends PluginSettingTab {
	constructor(app: App, private plugin: IctTechnikerPlugin) { super(app, plugin); }

	display(): void {
		const { containerEl } = this;
		const p = this.plugin;
		const t = (k: string, w?: Record<string, unknown>) => p.t(k, w);
		const speichern = async () => { await p.saveData(p.cfg); };
		containerEl.empty();

		new Setting(containerEl).setName(t("sprache_waehlen")).setDesc(t("hilfe_sprache")).addDropdown((d) => {
			for (const [c, n] of sprachListe()) d.addOption(c, n);
			d.setValue(p.cfg.sprache).onChange(async (v) => {
				const ordner = await p.agent.spracheSetzen(v);
				new Notice(t(ordner ? "m_sprache_ordner" : "m_sprache_gesetzt"));
				this.display();
				p.ansichtenAktualisieren();
			});
		});

		new Setting(containerEl).setName(t("vault_und_ordner")).setHeading();
		for (const k of [...ORDNER_KEYS, "task_standard_ordner"] as const) {
			new Setting(containerEl).setName(t("cfg_" + k)).addText((x) => x.setValue(p.cfg[k] || "")
				.setPlaceholder(k === "projekt_ordner" ? t("vault_root") : "")
				.onChange(async (v) => { p.cfg[k] = v.trim().replace(/^\/+|\/+$/g, ""); await speichern(); }));
		}

		new Setting(containerEl).setName(t("pl_titel")).setHeading();
		new Setting(containerEl).setName(t("cfg_sync_zeit"))
			.setDesc("Plugin: läuft, solange Obsidian geöffnet ist; ein verpasster Lauf wird beim nächsten Start nachgeholt.")
			.addText((x) => x.setValue(p.cfg.sync_zeit).setPlaceholder("04:00").onChange(async (v) => {
				if (/^\d{1,2}:\d{2}$/.test(v.trim())) { p.cfg.sync_zeit = v.trim(); await speichern(); }
			}));
		new Setting(containerEl).setName(t("cfg_demnaechst_tage")).addText((x) => x.setValue(String(p.cfg.demnaechst_tage))
			.onChange(async (v) => { const n = parseInt(v, 10); if (n > 0) { p.cfg.demnaechst_tage = n; await speichern(); } }));
		new Setting(containerEl).setName(`${t("pl_titel")} (${p.cfg.planer_ordner}/${p.agent.L.planer.datei}.md)`)
			.setDesc("Aus, wenn ein anderes Programm (z. B. der Obsidian-Agent) die Tagesübersicht schreibt.")
			.addToggle((x) => x.setValue(p.cfg.planer_schreiben).onChange(async (v) => { p.cfg.planer_schreiben = v; await speichern(); }));
		new Setting(containerEl).setName(`${t("nav_heute")}: beim Start öffnen`)
			.addToggle((x) => x.setValue(p.cfg.beim_start_oeffnen).onChange(async (v) => { p.cfg.beim_start_oeffnen = v; await speichern(); }));
		new Setting(containerEl).setName(t("speichern_einlesen")).addButton((b) => b.setButtonText(t("jetzt_aktualisieren")).setCta()
			.onClick(async () => { await p.syncJetzt(); this.display(); }));

		new Setting(containerEl).setName(t("struktur")).setHeading();
		const ul = containerEl.createEl("ul", { cls: "ict-settings-struktur" });
		for (const s of p.agent.projektStruktur()) {
			const li = ul.createEl("li");
			li.createEl("code", { text: s.name });
			li.appendText(` – ${s.zweck}`);
		}

		new Setting(containerEl).setName(t("sync_protokoll")).setHeading();
		const log = p.cfg.sync_log || [];
		if (!log.length) containerEl.createEl("p", { cls: "setting-item-description", text: t("noch_kein_sync") });
		else {
			const tbl = containerEl.createEl("table", { cls: "ict-tbl" });
			const hr = tbl.createEl("tr");
			for (const k of ["zeitpunkt", "art", "dateien", "offen", "heute", "erledigt"]) hr.createEl("th", { text: t(k) });
			for (const s of log.slice(0, 15)) {
				const tr = tbl.createEl("tr");
				for (const v of [s.zeitpunkt.replace("T", " "), t("sync_" + s.art), s.dateien, s.tasks_offen, s.tasks_heute, s.tasks_erledigt]) tr.createEl("td", { text: String(v) });
			}
			containerEl.createEl("p", { cls: "setting-item-description",
				text: t(p.agent.geplanterSyncFaellig() ? "geplant_offen" : "geplant_erledigt") });
		}
	}
}
