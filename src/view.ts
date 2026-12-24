/**
 * ICT-Techniker – Ansicht in Obsidian
 * Entspricht den Seiten der bisherigen Weboberfläche (Heute, Tasks, Projekte, Dokumentation,
 * Aus Vorlage, Jour Fixe, Team, Suche) – jetzt als Tab direkt in Obsidian.
 */
import { ItemView, Keymap, Notice, sanitizeHTMLToDom, setIcon, WorkspaceLeaf } from "obsidian";
import type IctTechnikerPlugin from "./main";
import { Agent, Task } from "./core/agent";
import { liste as sprachListe } from "./i18n";
import { heuteIso, JF_TURNUS, STUFEN, strftime, wochentag } from "./core/util";

export const VIEW_TYPE = "ict-techniker-view";

export const SEITEN = ["heute", "tasks", "projekte", "dokumentation", "vorlage", "jourfixe", "team", "suche"] as const;
export type Seite = typeof SEITEN[number];
const NAV_KEY: Record<Seite, string> = {
	heute: "nav_heute", tasks: "nav_tasks", projekte: "nav_projekte", dokumentation: "nav_dokumentation",
	vorlage: "nav_vorlage", jourfixe: "nav_jourfixe", team: "nav_team", suche: "nav_suche",
};
const ICON: Record<Seite, string> = {
	heute: "target", tasks: "check-square", projekte: "folder-kanban", dokumentation: "file-text",
	vorlage: "copy-plus", jourfixe: "calendar-clock", team: "users", suche: "search",
};

type El = HTMLElement;
type Formular = Record<string, string>;

export class AgentView extends ItemView {
	seite: Seite = "heute";
	filterProjekt = "";
	jfSerie = "";
	jfErledigte = false;
	suchbegriff = "";
	vorlageGewaehlt = "";
	private fokus: string | null = null;

	constructor(leaf: WorkspaceLeaf, private plugin: IctTechnikerPlugin) {
		super(leaf);
	}

	get agent(): Agent { return this.plugin.agent; }
	t(k: string, w?: Record<string, unknown>): string { return this.agent.t(k, w); }

	getViewType(): string { return VIEW_TYPE; }
	getDisplayText(): string { return "ICT-Techniker"; }
	getIcon(): string { return "briefcase"; }

	getState(): Record<string, unknown> { return { seite: this.seite, projekt: this.filterProjekt, serie: this.jfSerie }; }
	async setState(state: Record<string, unknown>, result: unknown): Promise<void> {
		if (state && SEITEN.includes(state.seite as Seite)) this.seite = state.seite as Seite;
		if (state && typeof state.projekt === "string") this.filterProjekt = state.projekt;
		if (state && typeof state.serie === "string") this.jfSerie = state.serie;
		if (state && typeof state.fokus === "string") this.fokus = state.fokus;
		await super.setState(state, result as never);
		this.render();
	}

	async onOpen(): Promise<void> { this.render(); }

	private ausstehend = false;

	/** Neu zeichnen nach Änderungen im Vault – nicht während im Formular getippt wird. */
	aktualisieren(): void {
		const a = document.activeElement;
		if (a && this.contentEl.contains(a) && ["INPUT", "TEXTAREA", "SELECT"].includes(a.tagName)) {
			if (!this.ausstehend) {
				this.ausstehend = true;
				this.contentEl.addEventListener("focusout", () => {
					window.setTimeout(() => {
						const b = document.activeElement;
						if (b && this.contentEl.contains(b) && ["INPUT", "TEXTAREA", "SELECT"].includes(b.tagName)) {
							this.ausstehend = false;
							this.aktualisieren();
							return;
						}
						this.ausstehend = false;
						if (!this.hatEingaben()) this.render();
					}, 50);
				}, { once: true });
			}
			return;
		}
		if (!this.hatEingaben()) this.render();
	}

	/** Ungespeicherte Eingaben in einem Formular? Dann nicht neu zeichnen. */
	private hatEingaben(): boolean {
		return Array.from(this.contentEl.querySelectorAll<HTMLInputElement>(".ict-form input[type=text], .ict-form input:not([type]), .ict-form textarea"))
			.some((e) => e.value.trim() !== "" && e.value !== e.defaultValue);
	}

	zeige(seite: Seite, fokus?: string): void {
		this.seite = seite;
		this.fokus = fokus || null;
		this.render();
	}

	// ------------------------------------------------------------------------------------------
	render(): void {
		const root = this.contentEl;
		const scroll = root.scrollTop;
		root.empty();
		root.addClass("ict-agent");
		if (!this.plugin.bereit) {
			root.createDiv({ cls: "ict-muted", text: "…" });
			return;
		}
		const nav = root.createDiv({ cls: "ict-nav" });
		for (const s of SEITEN) {
			const b = nav.createEl("button", { cls: "ict-navbtn" + (s === this.seite ? " is-active" : "") });
			setIcon(b.createSpan({ cls: "ict-navicon" }), ICON[s]);
			b.createSpan({ text: this.t(NAV_KEY[s]) });
			b.onclick = () => this.zeige(s);
		}
		const rechts = nav.createDiv({ cls: "ict-navright" });
		const sp = rechts.createEl("select", { cls: "dropdown ict-mini", attr: { title: this.t("sprache") } });
		for (const [c, n] of sprachListe()) sp.createEl("option", { value: c, text: n }).selected = c === this.agent.cfg.sprache;
		sp.onchange = async () => {
			const ordner = await this.agent.spracheSetzen(sp.value);
			new Notice(this.t(ordner ? "m_sprache_ordner" : "m_sprache_gesetzt"));
			this.plugin.ansichtenAktualisieren();
		};
		const sync = rechts.createEl("button", { cls: "ict-mini", attr: { title: this.letzterSyncText() } });
		setIcon(sync, "refresh-cw");
		sync.createSpan({ text: " " + this.t("jetzt_aktualisieren") });
		sync.onclick = () => this.plugin.syncJetzt();
		const zahn = rechts.createEl("button", { cls: "ict-mini clickable-icon", attr: { title: this.t("nav_einstellungen") } });
		setIcon(zahn, "settings");
		zahn.onclick = () => this.plugin.einstellungenOeffnen();

		const main = root.createDiv({ cls: "ict-main" });
		try {
			switch (this.seite) {
				case "heute": this.seiteHeute(main); break;
				case "tasks": this.seiteTasks(main); break;
				case "projekte": this.seiteProjekte(main); break;
				case "dokumentation": this.seiteDokumentation(main); break;
				case "vorlage": this.seiteVorlage(main).catch((e) => {
					main.createDiv({ cls: "ict-flash ict-fehler", text: this.agent.meldung(e) });
				}); break;
				case "jourfixe": this.seiteJourfixe(main); break;
				case "team": this.seiteTeam(main); break;
				case "suche": this.seiteSuche(main); break;
			}
		} catch (e) {
			main.createDiv({ cls: "ict-flash ict-fehler", text: this.agent.meldung(e) });
			console.error(e);
		}
		root.scrollTop = scroll;
		if (this.fokus) {
			const f = this.fokus;
			this.fokus = null;
			window.setTimeout(() => {
				const el = root.querySelector<HTMLElement>(`[data-fokus="${f}"]`);
				el?.scrollIntoView({ block: "center" });
				el?.querySelector<HTMLInputElement>("input,select")?.focus();
			}, 30);
		}
	}

	private letzterSyncText(): string {
		const s = this.agent.cfg.sync_log?.[0];
		return s ? `${this.t("letzter_sync")}: ${s.zeitpunkt.replace("T", " ").slice(0, 16)} (${this.t("sync_" + s.art)})`
			: this.t("noch_kein_sync");
	}

	// --- Bausteine ----------------------------------------------------------------------------
	private h1(p: El, text: string, zusatz?: string): void {
		const h = p.createEl("h2", { cls: "ict-h1", text });
		if (zusatz) h.createSpan({ cls: "ict-muted", text: " · " + zusatz });
	}

	private karte(p: El, titel?: string, cls = ""): El {
		const c = p.createDiv({ cls: "ict-card " + cls });
		if (titel) c.createEl("h3", { text: titel });
		return c;
	}

	private cols(p: El, wide = false): [El, El] {
		const c = p.createDiv({ cls: "ict-cols" + (wide ? " wide" : "") });
		return [c.createDiv(), c.createDiv()];
	}

	private hilfe(p: El, html: string, cls = "ict-small ict-muted"): void {
		const d = p.createDiv({ cls });
		d.append(sanitizeHTMLToDom(html));
	}

	/** Link, der die Notiz in Obsidian öffnet */
	private link(p: El, pfad: string, text: string, fett = false): El {
		const a = p.createEl("a", { cls: "internal-link", href: pfad, attr: { "data-href": pfad, title: this.t("in_obsidian_oeffnen") } });
		if (fett) a.createEl("b", { text }); else a.setText(text);
		a.onclick = (e) => {
			e.preventDefault();
			void this.app.workspace.openLinkText(pfad, "", Keymap.isModEvent(e));
		};
		a.addEventListener("mouseover", (e) => this.app.workspace.trigger("hover-link", {
			event: e, source: VIEW_TYPE, hoverParent: this, targetEl: a, linktext: pfad,
		}));
		return a;
	}

	private tag(p: El, text: string, cls = "ict-tag"): void { p.createSpan({ cls, text }); }

	private async aktion(fn: () => Promise<string | void>): Promise<boolean> {
		try {
			const msg = await fn();
			if (msg) new Notice(msg);
			this.render();
			return true;
		} catch (e) {
			new Notice("⚠️ " + this.agent.meldung(e), 6000);
			return false;
		}
	}

	private taskTabelle(p: El, liste: Task[], leer?: string, kompakt = false): void {
		if (!liste.length) { p.createEl("p", { cls: "ict-muted", text: leer ?? this.t("keine_tasks") }); return; }
		const wrap = p.createDiv({ cls: "ict-tblwrap" });
		const tbl = wrap.createEl("table", { cls: "ict-tbl ict-tasktbl" });
		const hr = tbl.createEl("thead").createEl("tr");
		for (const k of ["", "task", "projekt", "start", "ende", "prio", "fortschritt", "aktion"]) hr.createEl("th", { text: k ? this.t(k) : "" });
		const tb = tbl.createEl("tbody");
		for (const x of liste) {
			const tr = tb.createEl("tr", { cls: x.status === "erledigt" ? "done" : "" });
			const c0 = tr.createEl("td");
			const chk = c0.createEl("button", { cls: "ict-check" + (x.status === "erledigt" ? " on" : ""), text: "✓",
				attr: { title: this.t(x.status === "erledigt" ? "wieder_oeffnen" : "als_erledigt") } });
			chk.onclick = () => this.aktion(() => this.agent.taskStatusSetzen(x.pfad, x.status === "erledigt" ? "offen" : "erledigt"));
			const c1 = tr.createEl("td");
			this.link(c1, x.pfad, x.titel);
			if (x.status === "in_arbeit" || x.status === "wartend") { c1.appendText(" "); this.tag(c1, this.t("st_" + x.status)); }
			if (x.verantwortlich) c1.createDiv({ cls: "ict-small ict-muted", text: x.verantwortlich });
			if (x.projekt) c1.createDiv({ cls: "ict-small ict-muted ict-nurschmal", text: x.projekt });
			tr.createEl("td", { text: x.projekt || "–" });
			tr.createEl("td", { cls: "ict-nowrap", text: this.agent.dmy(x.start) });
			const ce = tr.createEl("td", { cls: "ict-nowrap", text: this.agent.dmy(x.ende) });
			if (x.kategorie === "ueberfaellig") this.tag(ce, this.t("tage_ueber", { n: -(x.rest_tage ?? 0) }), "ict-badge rot");
			else if (x.kategorie === "heute" && x.rest_tage === 0) this.tag(ce, this.t("heute_faellig"), "ict-badge orange");
			const pr = STUFEN.includes(x.prioritaet) ? x.prioritaet : "mittel";
			tr.createEl("td").createSpan({ cls: "ict-prio " + x.prioritaet, text: this.t("pr_" + pr) });
			const cf = tr.createEl("td", { cls: "ict-nowrap" });
			if (x.checks_total) {
				const bar = cf.createDiv({ cls: "ict-bar" });
				bar.createSpan().style.width = `${Math.round((100 * x.checks_done) / x.checks_total)}%`;
				cf.createSpan({ cls: "ict-small", text: `${x.checks_done}/${x.checks_total}` });
			}
			const ca = tr.createEl("td", { cls: "ict-r ict-nowrap" });
			if (x.status !== "erledigt") {
				const b = ca.createEl("button", { cls: "ict-mini", text: this.t("plus_1_tag"), attr: { title: this.t("auf_morgen") } });
				b.onclick = () => this.aktion(() => this.agent.taskVerschieben(x.pfad, 1));
				if (!kompakt) {
					const s = ca.createEl("select", { cls: "dropdown ict-mini" });
					for (const st of ["offen", "in_arbeit", "wartend", "erledigt"]) s.createEl("option", { value: st, text: this.t("st_" + st) }).selected = st === x.status;
					s.onchange = () => this.aktion(() => this.agent.taskStatusSetzen(x.pfad, s.value));
				}
			}
		}
	}

	// Formular-Helfer --------------------------------------------------------------------------
	private form(p: El, titel: string, fokus?: string): El {
		const f = p.createDiv({ cls: "ict-card ict-form" });
		if (fokus) f.dataset.fokus = fokus;
		f.createEl("h3", { text: titel });
		return f;
	}

	private feld(p: El, label: string, name: string, o: { typ?: string; wert?: string; platzhalter?: string;
		pflicht?: boolean; span2?: boolean; liste?: string; zeilen?: number } = {}): HTMLInputElement | HTMLTextAreaElement {
		const l = p.createEl("label", { cls: o.span2 ? "span2" : "" });
		l.createSpan({ text: label });
		let el: HTMLInputElement | HTMLTextAreaElement;
		if (o.zeilen) el = l.createEl("textarea", { attr: { rows: o.zeilen } });
		else el = l.createEl("input", { type: o.typ || "text" });
		el.name = name;
		if (o.wert) { el.value = o.wert; el.defaultValue = o.wert; }
		if (o.platzhalter) el.placeholder = o.platzhalter.replace(/&#10;/g, "\n");
		if (o.pflicht) el.required = true;
		if (o.liste && el instanceof HTMLInputElement) el.setAttr("list", o.liste);
		return el;
	}

	private auswahl(p: El, label: string, name: string, optionen: [string, string][], gewaehlt = "", span2 = false): HTMLSelectElement {
		const l = p.createEl("label", { cls: span2 ? "span2" : "" });
		l.createSpan({ text: label });
		const s = l.createEl("select", { cls: "dropdown" });
		s.name = name;
		for (const [v, t] of optionen) s.createEl("option", { value: v, text: t }).selected = v === gewaehlt;
		return s;
	}

	private projektOptionen(leer?: string): [string, string][] {
		return [["", leer ?? this.t("ohne_projekt")], ...this.agent.projekte().map((p) => [p.name, p.name] as [string, string])];
	}

	private prioOptionen(): [string, string][] { return STUFEN.map((s) => [s, this.t("pr_" + s)]); }

	private teamListe(p: El): string {
		const id = "ict-team-" + Math.random().toString(36).slice(2, 8);
		const dl = p.createEl("datalist", { attr: { id } });
		for (const n of this.agent.eintraege("person")) dl.createEl("option", { value: n.titel });
		return id;
	}

	private werte(f: El): Formular {
		const w: Formular = {};
		f.querySelectorAll<HTMLInputElement>("input[name],select[name],textarea[name]").forEach((e) => { w[e.name] = e.value; });
		return w;
	}

	private pruefen(f: El): boolean {
		for (const e of Array.from(f.querySelectorAll<HTMLInputElement>("input[required],textarea[required]"))) {
			if (!e.value.trim()) { e.focus(); e.addClass("ict-invalid"); return false; }
		}
		return true;
	}

	private absenden(f: El, text: string, fn: (w: Formular) => Promise<string>): void {
		const b = f.createEl("button", { cls: "mod-cta", text });
		const los = async () => {
			if (!this.pruefen(f)) return;
			b.disabled = true;
			const ok = await this.aktion(() => fn(this.werte(f)));
			if (!ok) b.disabled = false;
		};
		b.onclick = los;
		f.addEventListener("keydown", (e) => {
			if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") { e.preventDefault(); void los(); }
		});
	}

	/** "Ordner im Projekt": Unterordner des gewählten Projekts, live aus dem Vault */
	private ordnerAuswahl(p: El, projektSel: HTMLSelectElement, standard: () => string, span2 = true): void {
		const l = p.createEl("label", { cls: span2 ? "span2" : "" });
		l.createSpan({ text: this.t("ordner_im_projekt") });
		const s = l.createEl("select", { cls: "dropdown" });
		s.name = "unterordner";
		l.createDiv({ cls: "ict-small ict-muted", text: this.t("ordner_live") });
		let merk = "";
		s.onchange = () => { merk = s.value; };
		const laden = (reset = false) => {
			if (reset) merk = "";
			s.empty();
			s.createEl("option", { value: "", text: this.t("projektordner_oben") });
			if (!projektSel.value) { l.style.display = "none"; return; }
			l.style.display = "";
			const ordner = this.agent.projektUnterordner(projektSel.value);
			for (const o of ordner) s.createEl("option", { value: o.pfad, text: "   ".repeat(o.tiefe) + o.name });
			const std = (this.agent.cfg.task_standard_ordner || "").replace(/^\/+|\/+$/g, "");
			const wunsch = [merk, standard(), std].find((v) => v && ordner.some((o) => o.pfad === v));
			s.value = wunsch || "";
		};
		projektSel.addEventListener("change", () => laden());
		(l as El & { laden?: (r: boolean) => void }).laden = laden;
		l.addClass("ict-ordnerwahl");
		laden();
	}

	private taskFormular(p: El, projekt = ""): void {
		const f = this.form(p, this.t("neuer_task"), "task");
		const g = f.createDiv({ cls: "ict-grid2" });
		this.feld(g, this.t("titel"), "titel", { pflicht: true, span2: true, platzhalter: this.t("bsp_task") });
		this.feld(g, this.t("start"), "start", { typ: "date", wert: heuteIso() });
		this.feld(g, this.t("ende"), "ende", { typ: "date", wert: heuteIso() });
		const ps = this.auswahl(g, this.t("projekt"), "projekt", this.projektOptionen(), projekt);
		this.auswahl(g, this.t("prioritaet"), "prioritaet", this.prioOptionen(), "mittel");
		this.ordnerAuswahl(g, ps, () => "");
		const tl = this.teamListe(f);
		this.feld(g, this.t("verantwortlich"), "verantwortlich", { span2: true, liste: tl, platzhalter: this.t("name_oder_kuerzel") });
		this.feld(g, this.t("beschreibung"), "beschreibung", { span2: true, zeilen: 2 });
		this.feld(g, this.t("checkliste_zeilen"), "checkliste", { span2: true, zeilen: 3 });
		this.absenden(f, this.t("task_anlegen"), async (w) => {
			const p2 = await this.agent.taskAnlegen({ titel: w.titel, start: w.start, ende: w.ende, projekt: w.projekt,
				prioritaet: w.prioritaet, verantwortlich: w.verantwortlich, beschreibung: w.beschreibung,
				checkliste: w.checkliste, unterordner: w.unterordner });
			return this.t("m_task_angelegt", { pfad: p2 });
		});
	}

	private notizTabelle(p: El, limit: number): void {
		const notizen = this.agent.letzteNotizen(limit);
		const tbl = p.createDiv({ cls: "ict-tblwrap" }).createEl("table", { cls: "ict-tbl" });
		const hr = tbl.createEl("thead").createEl("tr");
		for (const k of ["titel", "typ", "projekt", "geaendert"]) hr.createEl("th", { text: this.t(k) });
		const tb = tbl.createEl("tbody");
		for (const n of notizen) {
			const tr = tb.createEl("tr");
			this.link(tr.createEl("td"), n.pfad, n.titel);
			this.tag(tr.createEl("td"), this.agent.typLabel(n.typ));
			tr.createEl("td", { text: n.projekt || "–" });
			tr.createEl("td", { cls: "ict-small ict-nowrap", text: n.geaendert.slice(0, 16).replace("T", " ") });
		}
	}

	// --- Heute ---------------------------------------------------------------------------------
	private seiteHeute(m: El): void {
		const heute = heuteIso();
		const L = this.agent.L;
		this.h1(m, this.t("nav_heute"), `${L.wochentage[wochentag(heute)]}, ${strftime(heute, L.datumformat)}`);
		const g = this.agent.tasks();
		const bald = this.agent.demnaechst(g);
		const projekte = this.agent.projekte();
		const kpis = m.createDiv({ cls: "ict-kpis" });
		const kpi = (n: number, label: string, warn = false, ziel?: Seite) => {
			const k = kpis.createDiv({ cls: "ict-kpi" + (warn ? " warn" : "") + (ziel ? " klick" : "") });
			k.createEl("b", { text: String(n) });
			k.createSpan({ text: label });
			if (ziel) k.onclick = () => this.zeige(ziel);
		};
		kpi(g.heute.length, this.t("heute"), false, "tasks");
		kpi(g.ueberfaellig.length, this.t("ueberfaellig"), g.ueberfaellig.length > 0, "tasks");
		kpi(bald.length, this.t("demnaechst"), false, "tasks");
		kpi(projekte.length, this.t("nav_projekte"), false, "projekte");

		this.taskTabelle(this.karte(m, "🎯 " + this.t("heutige_tasks"), "hl"), g.heute, this.t("nichts_heute"), true);
		if (g.ueberfaellig.length) this.taskTabelle(this.karte(m, "⚠️ " + gross(this.t("ueberfaellig")), "warnbox"), g.ueberfaellig, undefined, true);
		const [a, b] = this.cols(m);
		this.taskTabelle(this.karte(a, "📅 " + this.t("demnaechst_tage", { n: this.agent.cfg.demnaechst_tage })), bald, this.t("nichts_geplant"), true);
		const z = this.karte(a, this.t("zuletzt_geaendert")).createEl("ul", { cls: "ict-list" });
		for (const n of this.agent.letzteNotizen(8)) {
			const li = z.createEl("li");
			this.link(li, n.pfad, n.titel);
			li.appendText(" ");
			this.tag(li, this.agent.typLabel(n.typ));
			li.createSpan({ cls: "ict-muted ict-small", text: " " + (n.projekt || "") });
		}
		this.taskFormular(b);
	}

	// --- Tasks ---------------------------------------------------------------------------------
	private seiteTasks(m: El): void {
		this.h1(m, this.t("nav_tasks"), this.filterProjekt || undefined);
		const fl = m.createDiv({ cls: "ict-filter" });
		fl.createSpan({ cls: "ict-muted ict-small", text: this.t("projekt") + ":" });
		const s = fl.createEl("select", { cls: "dropdown" });
		for (const [v, t] of this.projektOptionen(this.t("alle"))) s.createEl("option", { value: v, text: t }).selected = v === this.filterProjekt;
		s.onchange = () => { this.filterProjekt = s.value; this.render(); };
		const g = this.agent.tasks(undefined, this.filterProjekt);
		const [a, b] = this.cols(m, true);
		this.taskTabelle(this.karte(a, `🎯 ${gross(this.t("heute"))} (${g.heute.length})`, "hl"), g.heute);
		this.taskTabelle(this.karte(a, `⚠️ ${gross(this.t("ueberfaellig"))} (${g.ueberfaellig.length})`), g.ueberfaellig);
		this.taskTabelle(this.karte(a, `📅 ${this.t("geplant")} (${g.geplant.length})`), g.geplant);
		if (g.ohne_datum.length) this.taskTabelle(this.karte(a, `${this.t("ohne_datum")} (${g.ohne_datum.length})`), g.ohne_datum);
		const d = a.createEl("details", { cls: "ict-card" });
		d.createEl("summary").createEl("b", { text: `✅ ${this.t("erledigt")} (${g.erledigt.length})` });
		this.taskTabelle(d, g.erledigt.slice(0, 100));
		this.taskFormular(b, this.filterProjekt);
		this.hilfe(this.karte(b), this.t("hilfe_tasks"));
	}

	// --- Projekte ------------------------------------------------------------------------------
	private seiteProjekte(m: El): void {
		this.h1(m, this.t("nav_projekte"));
		const projekte = this.agent.projekte();
		const [a, b] = this.cols(m);
		const c = this.karte(a, `${this.t("bestehende_projekte")} (${projekte.length})`);
		const unv = projekte.filter((p) => !p.vollstaendig);
		if (unv.length) {
			const h = c.createDiv({ cls: "ict-hinweis" });
			h.createSpan({ text: this.t("projekte_unvollstaendig", { n: unv.length }) });
			const btn = h.createEl("button", { cls: "mod-cta ict-mini", text: this.t("alle_ergaenzen") });
			btn.onclick = () => this.aktion(async () => {
				const [np, no] = await this.agent.projekteErgaenzen();
				return this.t("m_projekte_ergaenzt", { projekte: np, ordner: no });
			});
		}
		if (projekte.length) {
			const tbl = c.createDiv({ cls: "ict-tblwrap" }).createEl("table", { cls: "ict-tbl" });
			const hr = tbl.createEl("thead").createEl("tr");
			for (const k of ["projekt", "offene_tasks", "struktur", ""]) hr.createEl("th", { text: k ? this.t(k) : "" });
			const tb = tbl.createEl("tbody");
			for (const p of projekte) {
				const tr = tb.createEl("tr");
				const c1 = tr.createEl("td");
				if (this.agent.io.exists(p.uebersicht)) this.link(c1, p.uebersicht, p.name, true);
				else c1.createEl("b", { text: p.name });
				c1.createDiv({ cls: "ict-small ict-muted", text: p.pfad });
				const c2 = tr.createEl("td").createEl("a", { text: String(p.offen), href: "#" });
				c2.onclick = (e) => { e.preventDefault(); this.filterProjekt = p.name; this.zeige("tasks"); };
				const c3 = tr.createEl("td");
				if (p.vollstaendig) this.tag(c3, this.t("vollstaendig"), "ict-badge gruen");
				else {
					const e = c3.createEl("button", { cls: "ict-mini", text: this.t("ergaenzen"), attr: { title: this.t("ergaenzen_hilfe") } });
					e.onclick = () => this.aktion(async () => {
						const r = await this.agent.projektAnlegen(p.name);
						return this.t("m_projekt_angelegt", { pfad: r, n: this.agent.projektStruktur().length });
					});
				}
				const c4 = tr.createEl("td", { cls: "ict-r ict-nowrap" });
				const d = c4.createEl("button", { cls: "ict-mini", text: "+ " + this.t("dokument") });
				d.onclick = () => { this.filterProjekt = p.name; this.zeige("dokumentation", "dokument"); };
				const t = c4.createEl("button", { cls: "ict-mini", text: this.t("nav_tasks") });
				t.onclick = () => { this.filterProjekt = p.name; this.zeige("tasks"); };
			}
		} else c.createEl("p", { cls: "ict-muted", text: this.t("noch_keine_projekte") });

		const f = this.form(b, this.t("neues_projekt"), "projekt");
		this.feld(f, this.t("projektname"), "name", { pflicht: true, platzhalter: this.t("bsp_projekt") });
		this.feld(f, this.t("kunde_optional"), "kunde");
		const g = f.createDiv({ cls: "ict-grid2" });
		const tl = this.teamListe(f);
		this.feld(g, this.t("projektleitung"), "projektleitung", { liste: tl });
		this.feld(g, this.t("geplantes_ende"), "ende", { typ: "date" });
		this.feld(f, this.t("kurzbeschreibung"), "beschreibung", { zeilen: 2 });
		this.absenden(f, this.t("projekt_anlegen"), async (w) => {
			const r = await this.agent.projektAnlegen(w.name, w.kunde, w.beschreibung, w.projektleitung, w.ende);
			return this.t("m_projekt_angelegt", { pfad: r, n: this.agent.projektStruktur().length });
		});
		const info = f.createDiv({ cls: "ict-small ict-muted" });
		info.appendText(this.t("wird_angelegt_unter") + " ");
		info.createEl("code", { text: `${this.agent.cfg.projekt_ordner || this.t("vault_root")}/<${this.t("name")}>/` });
		const ul = f.createEl("ul", { cls: "ict-tree ict-small" });
		const li0 = ul.createEl("li", { text: `${this.agent.cfg.projekt_praefix}<${this.t("name")}>.md ` });
		li0.createSpan({ cls: "ict-muted", text: `(${this.t("uebersicht")})` });
		for (const s of this.agent.projektStruktur()) {
			const li = ul.createEl("li", { text: s.name + "/ " });
			li.createSpan({ cls: "ict-muted", text: "– " + s.zweck });
		}
	}

	// --- Dokumentation -------------------------------------------------------------------------
	private seiteDokumentation(m: El): void {
		this.h1(m, this.t("nav_dokumentation"));
		m.createEl("p", { cls: "ict-muted", text: this.t("hilfe_dokumentation", { ordner: this.agent.cfg.vorlagen_ordner }) });
		const [a, b] = this.cols(m);
		this.notizTabelle(this.karte(a, this.t("zuletzt_geaendert")), 30);
		const f = this.form(b, this.t("neues_dokument"), "dokument");
		const typen = Object.entries(this.agent.notizTypen()).map(([k, v]) => [k, v.label + (v.ordner ? ` → ${v.ordner}` : "")] as [string, string]);
		this.auswahl(f, this.t("typ"), "typ", typen);
		this.feld(f, this.t("titel"), "titel", { pflicht: true });
		this.auswahl(f, this.t("projekt"), "projekt", this.projektOptionen(), this.filterProjekt);
		this.absenden(f, this.t("anlegen"), async (w) => {
			const p = await this.agent.notizAnlegen(w.typ, w.titel, w.projekt);
			await this.app.workspace.openLinkText(p, "", "tab");
			return this.t("m_notiz_angelegt", { pfad: p });
		});
		f.createEl("p", { cls: "ict-small ict-muted", text: this.t("hilfe_aktionspunkte") });
	}

	// --- Aus Vorlage ---------------------------------------------------------------------------
	private async seiteVorlage(m: El): Promise<void> {
		this.h1(m, this.t("vorlage_titel"));
		m.createEl("p", { cls: "ict-muted", text: this.t("hilfe_vorlage", { ordner: this.agent.cfg.vorlagen_ordner }) });
		const vorlagen = await this.agent.vorlagenListe();
		const [a, b] = this.cols(m);
		const c = this.karte(a, `${this.t("vorlagen")} (${vorlagen.length})`);
		const ul = c.createEl("ul", { cls: "ict-vorlagen" });
		const f = this.form(b, this.t("neue_notiz_vorlage"), "vorlage");
		const akt = vorlagen.find((v) => v.datei === this.vorlageGewaehlt) || vorlagen[0];
		const vs = this.auswahl(f, this.t("vorlage"), "vorlage",
			vorlagen.map((v) => [v.datei, v.name + (v.ziel ? ` → ${v.ziel}` : "")] as [string, string]), akt?.datei || "");
		for (const v of vorlagen) {
			const li = ul.createEl("li");
			li.createEl("b", { text: v.name });
			if (v.eigen) { li.appendText(" "); this.tag(li, this.t("eigene")); }
			li.createSpan({ cls: "ict-small ict-muted", text: " " + v.datei + (v.ziel ? ` · ${this.t("standardordner")} ${v.ziel}` : "") });
			const r = li.createSpan({ cls: "ict-r ict-nowrap" });
			const use = r.createEl("button", { cls: "ict-mini", text: this.t("verwenden") });
			use.onclick = () => { vs.value = v.datei; vs.dispatchEvent(new Event("change")); f.querySelector<HTMLInputElement>("input[name=titel]")?.focus(); };
			const edit = r.createEl("button", { cls: "ict-mini", text: this.t("bearbeiten") });
			edit.onclick = () => this.app.workspace.openLinkText(v.pfad, "", false);
		}
		const struktur = this.agent.cfg.projekt_struktur || [];
		this.hilfe(c, this.t("hilfe_eigene_vorlage", { ordner: this.agent.cfg.vorlagen_ordner,
			beispiel: struktur.length > 2 ? struktur[2].name : "03" }), "ict-small ict-muted ict-mt");
		this.notizTabelle(this.karte(a, this.t("zuletzt_geaendert")), 12);

		this.feld(f, this.t("titel"), "titel", { pflicht: true });
		const ps = this.auswahl(f, this.t("projekt"), "projekt", this.projektOptionen(), this.filterProjekt);
		const ziel = () => vorlagen.find((v) => v.datei === vs.value)?.ziel || "";
		this.ordnerAuswahl(f, ps, ziel, false);
		vs.addEventListener("change", () => {
			this.vorlageGewaehlt = vs.value;
			(f.querySelector(".ict-ordnerwahl") as El & { laden?: (r: boolean) => void })?.laden?.(true);
		});
		this.absenden(f, this.t("anlegen"), async (w) => {
			const p = await this.agent.ausVorlageAnlegen(w.vorlage, w.titel, w.projekt, w.unterordner);
			this.vorlageGewaehlt = w.vorlage;
			await this.app.workspace.openLinkText(p, "", "tab");
			return this.t("m_notiz_angelegt", { pfad: p });
		});
		f.createEl("p", { cls: "ict-small ict-muted", text: this.t("ohne_projekt_in", { ordner: this.agent.cfg.notiz_ordner }) });
	}

	// --- Jour Fixe -----------------------------------------------------------------------------
	private seiteJourfixe(m: El): void {
		const serie = this.jfSerie;
		this.h1(m, this.t("nav_jourfixe"), serie || undefined);
		const serien = this.agent.jfSerien();
		const fl = m.createDiv({ cls: "ict-filter" });
		fl.createSpan({ cls: "ict-small ict-muted", text: this.t("serie") + ":" });
		const s = fl.createEl("select", { cls: "dropdown" });
		s.createEl("option", { value: "", text: this.t("alle") });
		for (const x of serien) s.createEl("option", { value: x.name, text: x.name }).selected = x.name === serie;
		s.onchange = () => { this.jfSerie = s.value; this.render(); };
		const cl = fl.createEl("label", { cls: "ict-small ict-muted ict-chk" });
		const cb = cl.createEl("input", { type: "checkbox" });
		cb.checked = this.jfErledigte;
		cb.onchange = () => { this.jfErledigte = cb.checked; this.render(); };
		cl.appendText(" " + this.t("erledigte_zeigen"));

		const [a, b] = this.cols(m);
		if (serien.length) {
			const grid = a.createDiv({ cls: "ict-jfgrid" });
			for (const x of serien.filter((x) => !serie || x.name === serie)) {
				const k = grid.createDiv({ cls: "ict-card ict-jf" + (x.name === serie ? " sel" : "") });
				const kopf = k.createDiv({ cls: "kopf" });
				const n = kopf.createEl("a", { href: "#" });
				n.createEl("b", { text: x.name });
				n.onclick = (e) => { e.preventDefault(); this.jfSerie = x.name; this.render(); };
				if (x.projekt) this.tag(kopf, x.projekt);
				const z1 = k.createDiv({ cls: "ict-small" });
				if (x.naechster) {
					z1.appendText(this.t("naechster_termin") + ": ");
					z1.createEl("b", { text: this.agent.dmy(x.naechster) });
					const d = x.naechster_in;
					if (d !== null) {
						if (d < 0) this.tag(z1, this.t("vorbei"), "ict-badge rot");
						else if (d === 0) this.tag(z1, this.t("heute"), "ict-badge orange");
						else if (d <= 2) this.tag(z1, this.t("in_n_tagen", { n: d }), "ict-badge orange");
						else z1.createSpan({ cls: "ict-muted", text: " " + this.t("in_n_tagen", { n: d }) });
					}
				} else z1.createSpan({ cls: "ict-muted", text: this.t("kein_termin") });
				const z2 = k.createDiv({ cls: "ict-small", text: this.t("n_offene_pendenzen", { n: x.offen }) });
				if (x.ueberfaellig) this.tag(z2, `${x.ueberfaellig} ${this.t("ueberfaellig")}`, "ict-badge rot");
				z2.appendText(" · " + this.t("n_sitzungen", { n: x.sitzungen }));
				if (x.letzte) {
					const z3 = k.createDiv({ cls: "ict-small ict-muted", text: this.t("letzte") + ": " });
					this.link(z3, x.letzte.pfad, this.agent.dmy(x.letzte.datum) || x.letzte.titel);
					if (x.moderation) z3.appendText(` · ${this.t("moderation")} ${x.moderation}`);
				}
			}
		}
		const pendenzen = this.agent.jfPendenzen(serie, this.jfErledigte);
		const nOffen = pendenzen.filter((t) => t.status !== "erledigt").length;
		const pc = this.karte(a, `${this.t("pendenzen")}${serie ? " – " + serie : ""} (${this.t("n_offen", { n: nOffen })})`);
		if (serie || serien.length <= 1) this.taskTabelle(pc, pendenzen, this.t("keine_pendenzen"));
		else {
			for (const x of serien) {
				const pp = pendenzen.filter((t) => t.jourfixe === x.name);
				if (pp.length) { pc.createEl("h4", { text: x.name }); this.taskTabelle(pc, pp); }
			}
			if (!pendenzen.length) pc.createEl("p", { cls: "ict-muted", text: this.t("keine_pendenzen") });
		}
		const sc = this.karte(a, this.t("sitzungen"));
		const sitzungen = this.agent.jfSitzungen(serie).slice(0, 15);
		if (sitzungen.length) {
			const tbl = sc.createDiv({ cls: "ict-tblwrap" }).createEl("table", { cls: "ict-tbl" });
			const hr = tbl.createEl("thead").createEl("tr");
			for (const k of ["datum", "sitzung", "serie", "moderation", "naechster_termin"]) hr.createEl("th", { text: this.t(k) });
			const tb = tbl.createEl("tbody");
			for (const e of sitzungen) {
				const tr = tb.createEl("tr");
				tr.createEl("td", { cls: "ict-nowrap", text: this.agent.dmy(e.datum) });
				this.link(tr.createEl("td"), e.pfad, e.titel);
				tr.createEl("td", { text: String(e.serie || "") });
				tr.createEl("td", { text: String(e.moderation || "") });
				tr.createEl("td", { text: this.agent.dmy(e.naechster_termin) });
			}
		} else sc.createEl("p", { cls: "ict-muted", text: this.t("noch_keine_sitzungen") });

		// Neue Pendenz
		const fp = this.form(b, this.t("neue_pendenz"), "pendenz");
		if (serien.length) {
			const g = fp.createDiv({ cls: "ict-grid2" });
			this.feld(g, this.t("pendenz"), "titel", { pflicht: true, span2: true, platzhalter: this.t("bsp_pendenz") });
			this.auswahl(g, this.t("serie"), "serie", serien.map((x) => [x.name, x.name]), serie, true);
			const tl = this.teamListe(fp);
			this.feld(g, this.t("verantwortlich"), "verantwortlich", { liste: tl, platzhalter: this.t("name_oder_kuerzel") });
			this.feld(g, this.t("faellig_bis"), "ende", { typ: "date" });
			this.auswahl(g, this.t("prioritaet"), "prioritaet", this.prioOptionen(), "mittel");
			this.auswahl(g, this.t("projekt"), "projekt", this.projektOptionen());
			this.feld(g, this.t("beschreibung"), "beschreibung", { span2: true, zeilen: 2 });
			this.absenden(fp, this.t("pendenz_anlegen"), async (w) =>
				this.t("m_pendenz_angelegt", { pfad: await this.agent.jfPendenzAnlegen(w) }));
			this.hilfe(fp, this.t("hilfe_pendenzen"));
		} else fp.createEl("p", { cls: "ict-small ict-muted", text: this.t("zuerst_sitzung") });

		// Neue Sitzung
		const fs = this.form(b, this.t("neue_sitzung"), "sitzung");
		const akt = serien.find((x) => x.name === serie);
		const g = fs.createDiv({ cls: "ict-grid2" });
		const ss = this.auswahl(g, this.t("serie"), "serie",
			[...serien.map((x) => [x.name, x.name] as [string, string]), ["__neu__", this.t("neue_serie")]],
			serie || (serien.length ? serien[0].name : "__neu__"), true);
		const neu = this.feld(g, this.t("name_neue_serie"), "serie_neu", { span2: true, platzhalter: this.t("bsp_serie") });
		const neuL = neu.parentElement!;
		const umschalten = () => { neuL.style.display = ss.value === "__neu__" ? "" : "none"; };
		ss.onchange = umschalten;
		umschalten();
		this.feld(g, this.t("datum"), "datum", { typ: "date", wert: heuteIso() });
		this.auswahl(g, this.t("turnus"), "turnus",
			[...Object.keys(JF_TURNUS).map((x) => [x, this.t("tu_" + x)] as [string, string]), ["", this.t("tu_einmalig")]], "woechentlich");
		this.feld(g, `${this.t("naechster_termin")} ${this.t("aus_turnus")}`, "naechster_termin", { typ: "date", span2: true });
		const tl2 = this.teamListe(fs);
		this.feld(g, this.t("moderation"), "moderation", { liste: tl2, wert: akt?.moderation || "" });
		this.auswahl(g, this.t("projekt"), "projekt", this.projektOptionen(), akt?.projekt || "");
		this.feld(g, this.t("teilnehmende"), "teilnehmer", { span2: true, wert: akt?.teilnehmer || "", platzhalter: this.t("namen_komma") });
		this.feld(g, this.t("traktanden_zeilen"), "agenda", { span2: true, zeilen: 4, platzhalter: this.t("bsp_agenda") });
		this.absenden(fs, this.t("sitzung_anlegen"), async (w) => {
			if (w.serie === "__neu__") w.serie = w.serie_neu || "";
			const p = await this.agent.jfSitzungAnlegen(w);
			this.jfSerie = p.split("/").slice(-2, -1)[0] || this.jfSerie;
			await this.app.workspace.openLinkText(p, "", "tab");
			return this.t("m_sitzung_angelegt", { pfad: p });
		});
		this.hilfe(fs, this.t("hilfe_sitzung", { ordner: this.agent.cfg.jourfixe_ordner }));
	}

	// --- Team ----------------------------------------------------------------------------------
	private seiteTeam(m: El): void {
		const team = this.agent.team();
		this.h1(m, this.t("nav_team"), String(team.length));
		const [a, b] = this.cols(m);
		if (team.length) {
			const grid = a.createDiv({ cls: "ict-teamgrid" });
			for (const p of team) {
				const k = grid.createDiv({ cls: "ict-card ict-person" });
				const kopf = k.createDiv({ cls: "kopf" });
				const kz = String(p.kuerzel || "") || p.titel.split(/\s+/).map((w) => w[0] || "").join("");
				kopf.createDiv({ cls: "ict-avatar", text: kz.slice(0, 3).toUpperCase() });
				const n = kopf.createDiv();
				this.link(n, p.pfad, p.titel, true);
				n.createDiv({ cls: "ict-small ict-muted", text: String(p.rolle || "") + (p.team ? ` · ${p.team}` : "") });
				const kt = k.createDiv({ cls: "ict-small" });
				if (p.email) { kt.appendText("✉ "); kt.createEl("a", { href: `mailto:${p.email}`, text: String(p.email) }); kt.createEl("br"); }
				if (p.telefon) { kt.appendText("☎ "); kt.createEl("a", { href: `tel:${p.telefon}`, text: String(p.telefon) }); kt.createEl("br"); }
				if (p.standort) { kt.appendText(`⌂ ${p.standort}`); kt.createEl("br"); }
				if (p.vertretung) kt.appendText(`${this.t("vertretung")}: ${p.vertretung}`);
				if (p.skills) {
					const sk = k.createDiv({ cls: "ict-small" });
					for (const x of String(p.skills).replace(/^\[|\]$/g, "").split(",")) if (x.trim()) { this.tag(sk, x.trim()); sk.appendText(" "); }
				}
				const tk = k.createDiv({ cls: "ict-small ict-ptasks" });
				tk.createEl("b", { text: this.t("n_offene_tasks", { n: p.tasks.length }) });
				if (p.ueberfaellig) this.tag(tk, `${p.ueberfaellig} ${this.t("ueberfaellig")}`, "ict-badge rot");
				const ul = tk.createEl("ul", { cls: "ict-list" });
				for (const x of p.tasks.slice(0, 5)) {
					const li = ul.createEl("li");
					this.link(li, x.pfad, x.titel);
					li.createSpan({ cls: "ict-muted", text: ` ${this.t("bis")} ${this.agent.dmy(x.ende)}` });
				}
				if (p.tasks.length > 5) tk.createSpan({ cls: "ict-muted", text: this.t("n_weitere", { n: p.tasks.length - 5 }) });
			}
		} else this.karte(a, undefined, "ict-muted").setText(this.t("noch_kein_team"));

		const f = this.form(b, this.t("neues_teammitglied"), "person");
		const g = f.createDiv({ cls: "ict-grid2" });
		this.feld(g, this.t("name"), "titel", { pflicht: true, span2: true, platzhalter: this.t("vorname_nachname") });
		this.feld(g, this.t("kuerzel"), "kuerzel", { platzhalter: this.t("bsp_kuerzel") });
		this.feld(g, this.t("rolle"), "rolle", { platzhalter: this.t("bsp_rolle") });
		this.feld(g, this.t("team"), "team");
		this.feld(g, this.t("standort"), "standort");
		this.feld(g, this.t("email"), "email", { typ: "email", span2: true });
		this.feld(g, this.t("telefon"), "telefon");
		const tl = this.teamListe(f);
		this.feld(g, this.t("vertretung"), "vertretung", { liste: tl });
		this.feld(g, this.t("skills_komma"), "skills", { span2: true, platzhalter: this.t("bsp_skills") });
		this.absenden(f, this.t("anlegen"), async (w) => this.t("m_person_angelegt", { pfad: await this.agent.personAnlegen(w) }));
		this.hilfe(f, this.t("hilfe_team"));
	}

	// --- Suche ---------------------------------------------------------------------------------
	private seiteSuche(m: El): void {
		this.h1(m, this.t("suche_titel"));
		const fl = m.createDiv({ cls: "ict-filter" });
		const inp = fl.createEl("input", { type: "search", cls: "ict-grow", attr: { placeholder: this.t("suche_platzhalter") } });
		inp.value = this.suchbegriff;
		const b = fl.createEl("button", { cls: "mod-cta", text: this.t("suchen") });
		const erg = m.createDiv();
		const suchen = () => {
			this.suchbegriff = inp.value.trim();
			erg.empty();
			if (!this.suchbegriff) return;
			const treffer = this.agent.suche(this.suchbegriff);
			const c = this.karte(erg, this.t("n_treffer", { n: treffer.length }));
			if (!treffer.length) c.createEl("p", { cls: "ict-muted", text: this.t("keine_treffer") });
			for (const x of treffer) {
				const h = c.createDiv({ cls: "ict-hit" });
				this.link(h, x.pfad, x.titel, true);
				h.appendText(" ");
				this.tag(h, this.agent.typLabel(x.typ));
				if (x.projekt) h.createSpan({ cls: "ict-muted ict-small", text: " " + x.projekt });
				h.createDiv({ cls: "ict-small ict-muted", text: x.pfad });
				h.createDiv({ cls: "ict-small", text: `…${x.snippet}…` });
			}
		};
		b.onclick = suchen;
		inp.addEventListener("keydown", (e) => { if (e.key === "Enter") suchen(); });
		suchen();
		window.setTimeout(() => inp.focus(), 20);
	}
}

function gross(s: string): string { return s ? s[0].toUpperCase() + s.slice(1) : s; }
