/**
 * ICT-Techniker – Kernlogik
 * =========================
 * TypeScript-Port von agent.py des Obsidian-Agents. Die Markdown-Dateien im Vault bleiben die
 * einzige Wahrheit; statt SQLite hält das Plugin einen Index im Speicher, der bei jeder Dateiänderung
 * nachgeführt wird. Dateinamen, Ordner und Frontmatter sind identisch mit dem Python-Agent, beide
 * können denselben Vault gleichzeitig verwenden.
 */
import { hole, Sprache, text as ttext, StrukturEintrag } from "../i18n";
import { Config, OrdnerKey, ORDNER_KEYS, SyncEintrag } from "./config";
import {
	CHECK_RE, ERLEDIGT_WERTE, fmValue, heuteIso, jetztIso, jfNaechster, Kategorie, NOTIZ_TYPEN,
	parseDate, parseFrontmatter, plusTage, PRIO_ORDER, renderVorlage, safeName, setFrontmatter, STUFEN, strftime,
	TASK_STATUS, tageZwischen, taskKategorie, TYP_ROLLE, wochentag,
} from "./util";


/** Zugriff auf den Vault – in Obsidian über app.vault, in den Tests über das Dateisystem. */
export interface VaultIO {
	exists(pfad: string): boolean;
	isFolder(pfad: string): boolean;
	read(pfad: string): Promise<string>;
	/** Neue Datei anlegen oder bestehende überschreiben */
	write(pfad: string, text: string): Promise<void>;
	/** Datei atomar ändern */
	process(pfad: string, fn: (text: string) => string): Promise<void>;
	mkdirp(pfad: string): Promise<void>;
	/** Unterordner (Namen) eines Ordners, "" = Vault-Root */
	folders(pfad: string): string[];
	/** Alle .md-Dateien unterhalb eines Ordners (Pfade relativ zum Vault), "" = ganzer Vault */
	mdFiles(pfad: string): string[];
	mtime(pfad: string): number;
}

export class Fehler extends Error {
	constructor(public schluessel: string, public werte: Record<string, unknown> = {}) {
		super(ttext("de", schluessel, werte));
	}
}

export interface Task {
	pfad: string; titel: string; projekt: string; start: string | null; ende: string | null;
	status: string; prioritaet: string; verantwortlich: string; checks_total: number; checks_done: number;
	erledigt_am: string | null; geaendert: string; jourfixe: string;
	kategorie?: Kategorie; rest_tage?: number | null;
}

export interface Notiz {
	pfad: string; titel: string; typ: string; projekt: string; tags: string; kategorie: string;
	geaendert: string; inhalt: string; meta: Record<string, string>;
}

export type Gruppen = Record<Kategorie, Task[]>;
export interface Projekt { name: string; pfad: string; offen: number; uebersicht: string; vollstaendig: boolean }
export interface Eintrag extends Record<string, unknown> { pfad: string; titel: string; projekt: string; geaendert: string }

const SKIP = new Set([".obsidian", ".trash", ".git", "node_modules"]);

export function pjoin(...teile: (string | undefined | null)[]): string {
	return teile.filter((t) => t && t.length).join("/").replace(/\/+/g, "/").replace(/^\/|\/$/g, "");
}
const ohneMd = (p: string) => p.replace(/\.md$/i, "");
const basename = (p: string) => p.split("/").pop() || p;
const stem = (p: string) => ohneMd(basename(p));

export class Agent {
	tasksIdx = new Map<string, Task>();
	notizenIdx = new Map<string, Notiz>();
	private syncLaeuft = false;

	constructor(public io: VaultIO, public cfg: Config, private speichern: () => Promise<void> = async () => {}) {}

	// --- Sprache ---------------------------------------------------------------
	get L(): Sprache { return hole(this.cfg.sprache); }
	t(schluessel: string, werte?: Record<string, unknown>): string { return ttext(this.cfg.sprache, schluessel, werte); }
	meldung(e: unknown): string {
		if (e instanceof Fehler) return this.t(e.schluessel, e.werte);
		return e instanceof Error ? e.message : String(e);
	}
	dmy(s: unknown): string {
		const d = parseDate(s);
		return d ? strftime(d, this.L.datumformat) : "";
	}
	typLabel(typ: string): string {
		return ("typ_" + typ) in this.L.t ? this.t("typ_" + typ) : typ;
	}

	// --- Pfade -----------------------------------------------------------------
	ordner(key: OrdnerKey): string { return (this.cfg[key] || "").replace(/^\/+|\/+$/g, ""); }

	/** Pfad muss im Ordner liegen (Schutz gegen ../) */
	private innerhalb(basis: string, rel: string): string {
		const teile: string[] = [];
		for (const s of pjoin(basis, rel).split("/")) {
			if (!s || s === ".") continue;
			if (s === "..") { teile.pop(); continue; }
			teile.push(s);
		}
		const p = teile.join("/");
		if (basis && p !== basis && !p.startsWith(basis + "/")) throw new Fehler("m_ordner_nicht_im_projekt");
		return p;
	}

	// --- Grundstruktur -----------------------------------------------------------
	vorlagenBauen(): Record<string, { label: string; datei: string; dateiname: string; text: string }> {
		const L = this.L;
		const out: Record<string, { label: string; datei: string; dateiname: string; text: string }> = {};
		for (const [typ, v] of Object.entries(L.vorlagen)) out[typ] = { ...v, text: L.vorlagen_text[typ] };
		return out;
	}

	async ensureBasics(): Promise<void> {
		for (const key of ORDNER_KEYS) {
			const o = this.ordner(key);
			if (o) await this.io.mkdirp(o);
		}
		const vdir = this.ordner("vorlagen_ordner");
		for (const v of Object.values(this.vorlagenBauen())) {
			const f = pjoin(vdir, v.datei);
			if (!this.io.exists(f)) await this.io.write(f, v.text);
		}
	}

	async vorlageText(typ: string): Promise<string> {
		const v = this.vorlagenBauen()[typ];
		const f = pjoin(this.ordner("vorlagen_ordner"), v.datei);
		return this.io.exists(f) ? this.io.read(f) : v.text;
	}

	unique(pfad: string): string {
		if (!this.io.exists(pfad)) return pfad;
		const m = /^(.*?)(\.[^./]*)?$/.exec(pfad)!;
		for (let i = 2; ; i++) {
			const c = `${m[1]}_${i}${m[2] || ""}`;
			if (!this.io.exists(c)) return c;
		}
	}

	/** Sprache wechseln. In einem Vault ohne Projekte werden auch Ordnernamen angepasst. */
	async spracheSetzen(code: string): Promise<boolean> {
		const neu = hole(code);
		if (neu.code === this.cfg.sprache) return false;
		const alt = hole(this.cfg.sprache);
		this.cfg.sprache = neu.code;
		let ordnerNeu = false;
		if (!this.projekte().length) {
			for (const k of ORDNER_KEYS) if (this.cfg[k] === alt.ordner[k]) this.cfg[k] = neu.ordner[k];
			this.cfg.projekt_struktur = neu.struktur.map((s) => ({ ...s }));
			this.cfg.projekt_praefix = neu.projekt_praefix;
			ordnerNeu = true;
		}
		await this.speichern();
		return ordnerNeu;
	}

	// --- Projekte ------------------------------------------------------------------
	projektStruktur(): StrukturEintrag[] { return (this.cfg.projekt_struktur || []).filter((s) => s.name); }

	ordnerFuerRolle(rolle: string): string {
		return this.projektStruktur().find((s) => s.rolle === rolle)?.name || "";
	}

	uebersichtDatei(root: string): string {
		return pjoin(root, `${this.cfg.projekt_praefix || "_Projekt_"}${safeName(basename(root), true)}.md`);
	}

	private istProjektordner(d: string): boolean {
		if (this.io.exists(this.uebersichtDatei(d))) return true;
		const erste = this.projektStruktur()[0];
		return !!erste && this.io.isFolder(pjoin(d, erste.name));
	}

	private async readmeSchreiben(d: string, projekt: string, zweck: string): Promise<void> {
		const name = basename(d);
		const readme = pjoin(d, `readme_${name}.md`);
		if (this.io.exists(readme)) return;
		const teile = name.split(/_(.*)/s);
		const titel = (teile.length > 1 && /^\d+$/.test(teile[0]) ? teile[1] : name).replace(/_/g, " ");
		const kopf = projekt ? `# ${titel} – ${projekt}` : `# ${titel}`;
		await this.io.write(readme,
			`---\ntyp: readme\nprojekt: ${fmValue(projekt)}\nordner: ${fmValue(name)}\n` +
			`erstellt: ${heuteIso()}\ntags: [readme]\n---\n` +
			`${kopf}\n\n## ${this.t("r_zweck")}\n${zweck || "-"}\n\n` +
			`## ${this.t("r_inhalt")}\n- \n\n## ${this.t("r_hinweise")}\n- \n`);
	}

	projekte(): Projekt[] {
		const root = this.ordner("projekt_ordner");
		if (root && !this.io.isFolder(root)) return [];
		const struktur = this.projektStruktur().map((s) => s.name);
		const out: Projekt[] = [];
		const namen = this.io.folders(root).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
		for (const n of namen) {
			if (n.startsWith(".") || n.startsWith("_")) continue;
			const d = pjoin(root, n);
			if (!root && !this.istProjektordner(d)) continue; // Ablage im Vault-Root: nur echte Projektordner
			let offen = 0;
			for (const t of this.tasksIdx.values()) if (t.status !== "erledigt" && t.projekt === n) offen++;
			out.push({ name: n, pfad: d, offen, uebersicht: this.uebersichtDatei(d),
				vollstaendig: struktur.every((o) => this.io.isFolder(pjoin(d, o))) });
		}
		return out;
	}

	projektUnterordner(projekt: string, maxTiefe = 3): { pfad: string; name: string; tiefe: number }[] {
		const root = pjoin(this.ordner("projekt_ordner"), safeName(projekt));
		if (!projekt || !this.io.isFolder(root)) return [];
		const out: { pfad: string; name: string; tiefe: number }[] = [];
		const walk = (rel: string, tiefe: number) => {
			const kinder = this.io.folders(pjoin(root, rel)).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
			for (const k of kinder) {
				if (k.startsWith(".")) continue;
				const p = pjoin(rel, k);
				out.push({ pfad: p, name: k, tiefe });
				if (tiefe + 1 < maxTiefe) walk(p, tiefe + 1);
			}
		};
		walk("", 0);
		return out;
	}

	async projekteErgaenzen(): Promise<[number, number]> {
		let nProj = 0, nOrd = 0;
		for (const p of this.projekte()) {
			if (p.vollstaendig) continue;
			const fehlend = this.projektStruktur().filter((s) => !this.io.isFolder(pjoin(p.pfad, s.name)));
			await this.projektAnlegen(p.name);
			nProj++;
			nOrd += fehlend.length;
		}
		return [nProj, nOrd];
	}

	async projektAnlegen(name: string, kunde = "", beschreibung = "", projektleitung = "", ende = ""): Promise<string> {
		await this.ensureBasics();
		name = safeName(name);
		if (!name) throw new Fehler("m_projektname_fehlt");
		const root = pjoin(this.ordner("projekt_ordner"), name);
		await this.io.mkdirp(root);
		const heute = heuteIso();
		const struktur = this.projektStruktur();
		for (const s of struktur) {
			const d = pjoin(root, s.name);
			await this.io.mkdirp(d);
			await this.readmeSchreiben(d, name, s.zweck || "");
		}
		const uebersicht = this.uebersichtDatei(root);
		const kopfStruktur = `## ${this.t("p_struktur")}\n`;
		if (this.io.exists(uebersicht)) { // neue Standardordner in der Übersicht nachtragen
			await this.io.process(uebersicht, (text) => {
				const fehlend = struktur.map((s) => s.name).filter((o) => !text.includes(`/${o}/readme_${o}|`));
				if (!fehlend.length || !text.includes(kopfStruktur)) return text;
				const neu = fehlend.map((o) => `- [[${pjoin(root, o, `readme_${o}`)}|${o}]]\n`).join("");
				const i = text.indexOf(kopfStruktur);
				const kopf = text.slice(0, i);
				const rest = text.slice(i + kopfStruktur.length);
				let blockEnde = rest.indexOf("\n\n");
				blockEnde = blockEnde < 0 ? rest.length : blockEnde + 1;
				let zeilen = (rest.slice(0, blockEnde) + neu).split("\n").filter((z) => z.trim());
				if (zeilen.every((z) => z.startsWith("- [["))) {
					const k = (z: string) => z.slice(z.lastIndexOf("|") + 1).toLowerCase();
					zeilen = zeilen.sort((a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0));
				}
				return kopf + kopfStruktur + zeilen.join("\n") + "\n" + rest.slice(blockEnde);
			});
		} else {
			const links = struktur.map((s) => `- [[${pjoin(root, s.name, "readme_" + s.name)}|${s.name}]]`).join("\n");
			const endeD = parseDate(ende) || "";
			await this.io.write(uebersicht,
				`---\ntyp: projekt\ntitel: ${fmValue(name)}\nprojekt: ${fmValue(name)}\n` +
				`kunde: ${fmValue(kunde)}\nprojektleitung: ${fmValue(projektleitung)}\n` +
				`status: aktiv\nstart: ${heute}\nende: ${endeD}\nerstellt: ${heute}\ntags: [projekt]\n---\n` +
				`# ${this.t("p_titel")}: ${name}\n\n${beschreibung}\n\n` +
				`## ${this.t("p_ziele")}\n- \n\n` +
				`## ${this.t("p_meilensteine")}\n| ${this.t("p_meilenstein")} | ${this.t("p_termin")} | ` +
				`${this.t("p_status")} |\n|---|---|---|\n| | | |\n\n` +
				`${kopfStruktur}${links}\n\n` +
				`## ${this.t("p_offene_tasks")}\n` +
				"```dataview\nTABLE start, ende, status, prioritaet, verantwortlich\n" +
				`FROM "${root}"\nWHERE typ = "task" AND status != "erledigt"\nSORT ende ASC\n` + "```\n");
		}
		return root;
	}

	// --- Tasks -------------------------------------------------------------------
	async taskAnlegen(o: {
		titel: string; start?: string; ende?: string; projekt?: string; prioritaet?: string;
		verantwortlich?: string; beschreibung?: string; checkliste?: string;
		ordner?: string; extra?: Record<string, string>; unterordner?: string;
	}): Promise<string> {
		await this.ensureBasics();
		const titel = (o.titel || "").trim();
		if (!titel) throw new Fehler("m_titel_fehlt");
		const projekt = o.projekt || "";
		const startD = parseDate(o.start) || heuteIso();
		const endeD = parseDate(o.ende) || startD;
		if (endeD < startD) throw new Fehler("m_ende_vor_start");
		const prioritaet = STUFEN.includes(o.prioritaet || "") ? o.prioritaet! : "mittel";
		let ziel: string;
		if (o.ordner !== undefined) {
			ziel = o.ordner;
			await this.io.mkdirp(ziel);
		} else if (projekt) {
			ziel = pjoin(this.ordner("projekt_ordner"), safeName(projekt));
			if (!this.io.isFolder(ziel)) throw new Fehler("m_projekt_fehlt", { projekt });
			const uo = (o.unterordner || "").trim().replace(/^[/\\]+|[/\\]+$/g, "");
			if (uo) {
				const z = this.innerhalb(ziel, uo);
				if (z === ziel) throw new Fehler("m_ordner_nicht_im_projekt");
				if (!this.io.isFolder(z)) throw new Fehler("m_ordner_weg", { ordner: uo, projekt });
				ziel = z;
			}
		} else {
			ziel = this.ordner("task_ordner");
		}
		const datei = this.unique(pjoin(ziel, `Task_${safeName(titel, true)}.md`));
		const checks = (o.checkliste || "").split(/\r?\n/).filter((z) => z.trim()).map((z) => `- [ ] ${z.trim()}`).join("\n") || "- [ ] ";
		let text = renderVorlage(await this.vorlageText("task"), {
			title: titel, date: heuteIso(), projekt, start: startD, ende: endeD, prioritaet,
			verantwortlich: o.verantwortlich || "", beschreibung: o.beschreibung || "", checkliste: checks,
		});
		// Pflichtfelder absichern, auch wenn die Vorlage in Obsidian verändert wurde
		text = setFrontmatter(text, { typ: "task", titel, start: startD, ende: endeD, status: "offen", projekt,
			prioritaet, verantwortlich: o.verantwortlich || "", ...(o.extra || {}) });
		await this.io.write(datei, text);
		await this.indexFile(datei);
		return datei;
	}

	async taskStatusSetzen(pfad: string, status: string): Promise<void> {
		if (!(TASK_STATUS as readonly string[]).includes(status)) throw new Fehler("m_status_ungueltig");
		if (!this.io.exists(pfad)) throw new Fehler("m_pfad_ausserhalb");
		await this.io.process(pfad, (text) =>
			setFrontmatter(text, { status, erledigt_am: status === "erledigt" ? heuteIso() : "" }));
		await this.indexFile(pfad);
	}

	/** Start/Ende um n Tage verschieben (z.B. 'auf morgen') */
	async taskVerschieben(pfad: string, tage: number): Promise<void> {
		const heute = heuteIso();
		await this.io.process(pfad, (text) => {
			const [fm] = parseFrontmatter(text);
			const start = parseDate(fm.start) || heute;
			const ende = parseDate(fm.ende) || start;
			const dauer = tageZwischen(start, ende);
			const neuStart = plusTage(start > heute ? start : heute, tage);
			return setFrontmatter(text, { start: neuStart, ende: plusTage(neuStart, dauer) });
		});
		await this.indexFile(pfad);
	}

	tasks(heute: string = heuteIso(), projekt = ""): Gruppen {
		const g: Gruppen = { heute: [], ueberfaellig: [], geplant: [], ohne_datum: [], erledigt: [] };
		for (const r of this.tasksIdx.values()) {
			if (projekt && r.projekt !== projekt) continue;
			const t: Task = { ...r };
			t.kategorie = taskKategorie(t, heute);
			const e = parseDate(t.ende);
			t.rest_tage = e ? tageZwischen(heute, e) : null;
			g[t.kategorie].push(t);
		}
		const key = (t: Task): [number, string, string] =>
			[PRIO_ORDER[(t.prioritaet || "").toLowerCase()] ?? 1, t.ende || "9999", t.titel.toLowerCase()];
		const cmp = (a: unknown[], b: unknown[]): number => {
			for (let i = 0; i < a.length; i++) {
				const x = a[i] as string | number, y = b[i] as string | number;
				if (x < y) return -1;
				if (x > y) return 1;
			}
			return 0;
		};
		for (const k of ["heute", "ueberfaellig", "ohne_datum"] as const) g[k].sort((a, b) => cmp(key(a), key(b)));
		g.geplant.sort((a, b) => cmp([a.start || "9999", ...key(a)], [b.start || "9999", ...key(b)]));
		g.erledigt.sort((a, b) => cmp([b.erledigt_am || ""], [a.erledigt_am || ""]));
		return g;
	}

	demnaechst(g: Gruppen, heute = heuteIso()): Task[] {
		const grenze = plusTage(heute, Number(this.cfg.demnaechst_tage) || 7);
		return g.geplant.filter((t) => (parseDate(t.start) || "9999") <= grenze);
	}

	// --- Projektdokumente aus Vorlagen --------------------------------------------------
	notizTypen(): Record<string, { label: string; ordner: string }> {
		const V = this.vorlagenBauen();
		const out: Record<string, { label: string; ordner: string }> = {};
		for (const k of NOTIZ_TYPEN) out[k] = { label: V[k].label, ordner: this.ordnerFuerRolle(TYP_ROLLE[k]) };
		return out;
	}

	async notizAnlegen(typ: string, titel: string, projekt = ""): Promise<string> {
		await this.ensureBasics();
		if (!NOTIZ_TYPEN.includes(typ)) throw new Fehler("m_typ_unbekannt");
		titel = titel.trim();
		if (!titel) throw new Fehler("m_titel_fehlt");
		const v = this.vorlagenBauen()[typ];
		const heute = heuteIso();
		let ziel: string;
		if (projekt) {
			const root = pjoin(this.ordner("projekt_ordner"), safeName(projekt));
			if (!this.io.isFolder(root)) throw new Fehler("m_projekt_fehlt", { projekt });
			ziel = pjoin(root, this.ordnerFuerRolle(TYP_ROLLE[typ]));
		} else {
			ziel = pjoin(this.ordner("notiz_ordner"), safeName(v.label.split(" ")[0]));
		}
		await this.io.mkdirp(ziel);
		const name = v.dateiname.replace(/\{(\w+)\}/g, (m, k: string) => ({
			date: heute, monat: heute.slice(0, 7), titel: safeName(titel), titel_: safeName(titel, true),
		} as Record<string, string>)[k] ?? m);
		const datei = this.unique(pjoin(ziel, `${name}.md`));
		let text = renderVorlage(await this.vorlageText(typ), { title: titel, date: heute, projekt });
		text = setFrontmatter(text, { typ, titel, projekt });
		await this.io.write(datei, text);
		await this.indexFile(datei);
		return datei;
	}

	/** Alle .md-Dateien im Vorlagen-Ordner (auch eigene), mit vorgeschlagenem Zielordner. */
	async vorlagenListe(): Promise<{ datei: string; pfad: string; name: string; typ: string; ziel: string; eigen: boolean }[]> {
		await this.ensureBasics();
		const vdir = this.ordner("vorlagen_ordner");
		const bekannt = new Map(Object.entries(this.vorlagenBauen()).map(([k, v]) => [v.datei.toLowerCase(), { k, v }]));
		const out = [];
		const files = this.io.mdFiles(vdir).sort((a, b) => basename(a).toLowerCase().localeCompare(basename(b).toLowerCase()));
		for (const f of files) {
			const [fm] = parseFrontmatter(await this.io.read(f));
			const b = bekannt.get(basename(f).toLowerCase());
			const typ = (fm.typ || b?.k || "").toLowerCase();
			const ziel = fm.zielordner || (typ ? this.ordnerFuerRolle(TYP_ROLLE[typ] ?? "") : "");
			const name = b?.v.label || stem(f).replace(/^(Vorlage|Template|Modele|Modello|Plantilla|Sablon)[_ -]*/i, "").replace(/_/g, " ");
			out.push({ datei: vdir ? f.slice(vdir.length + 1) : f, pfad: f, name, typ, ziel, eigen: !b });
		}
		return out;
	}

	async ausVorlageAnlegen(datei: string, titel: string, projekt = "", unterordner = ""): Promise<string> {
		await this.ensureBasics();
		titel = titel.trim();
		if (!titel) throw new Fehler("m_titel_fehlt");
		const vdir = this.ordner("vorlagen_ordner");
		let vorlage: string;
		try { vorlage = this.innerhalb(vdir, datei); } catch { throw new Fehler("m_vorlage_fehlt"); }
		if (!this.io.exists(vorlage) || this.io.isFolder(vorlage)) throw new Fehler("m_vorlage_fehlt");
		const heute = heuteIso();
		let ziel: string;
		if (projekt) {
			const root = pjoin(this.ordner("projekt_ordner"), safeName(projekt));
			if (!this.io.isFolder(root)) throw new Fehler("m_projekt_fehlt", { projekt });
			ziel = unterordner.trim() ? this.innerhalb(root, unterordner.trim().replace(/^[/\\]+|[/\\]+$/g, "")) : root;
			if (!this.io.isFolder(ziel)) throw new Fehler("m_ordner_weg", { ordner: unterordner, projekt });
		} else {
			ziel = this.ordner("notiz_ordner");
			await this.io.mkdirp(ziel);
		}
		let text = await this.io.read(vorlage);
		const [fm] = parseFrontmatter(text);
		const typ = (fm.typ || "").toLowerCase();
		const praefix = typ === "task" ? "Task_" : "";
		const neu = this.unique(pjoin(ziel, `${praefix}${safeName(titel, !!praefix)}.md`));
		text = renderVorlage(text, { title: titel, date: heute, projekt, start: heute, ende: heute,
			datum: heute, prioritaet: "mittel", status: "" });
		const werte: Record<string, string> = { titel };
		if (projekt) werte.projekt = projekt;
		if (typ === "task") Object.assign(werte, { status: "offen", start: heute, ende: heute });
		text = setFrontmatter(text, werte);
		text = text.replace(/^zielordner:.*\n/m, ""); // Vorlagen-Hilfsfeld nicht übernehmen
		await this.io.write(neu, text);
		await this.indexFile(neu);
		return neu;
	}

	letzteNotizen(limit = 15): Notiz[] {
		return [...this.notizenIdx.values()]
			.filter((n) => !["readme", "index", "planer", "vorlage"].includes(n.typ))
			.sort((a, b) => (a.geaendert < b.geaendert ? 1 : a.geaendert > b.geaendert ? -1 : 0))
			.slice(0, limit);
	}

	// --- Team --------------------------------------------------------------------------
	eintraege(typ: string): Eintrag[] {
		return [...this.notizenIdx.values()].filter((n) => n.typ === typ)
			.sort((a, b) => a.titel.toLowerCase().localeCompare(b.titel.toLowerCase()))
			.map((n) => ({ ...n.meta, pfad: n.pfad, titel: n.titel, projekt: n.projekt, geaendert: n.geaendert }));
	}

	private async eintragDatei(key: OrdnerKey, unterordner: string, dateiname: string): Promise<string> {
		await this.ensureBasics();
		let ziel = this.ordner(key);
		if (unterordner) ziel = pjoin(ziel, safeName(unterordner));
		await this.io.mkdirp(ziel);
		return this.unique(pjoin(ziel, `${dateiname}.md`));
	}

	private async eintragSchreiben(typ: string, datei: string, w: Record<string, unknown>): Promise<string> {
		const werte: Record<string, string> = {};
		for (const [k, v] of Object.entries(w)) werte[k] = v === null || v === undefined ? "" : String(v).trim();
		if (!("date" in werte)) werte.date = heuteIso();
		let text = renderVorlage(await this.vorlageText(typ), werte);
		text = setFrontmatter(text, { typ, titel: werte.title });
		await this.io.write(datei, text);
		await this.indexFile(datei);
		return datei;
	}

	async personAnlegen(d: Record<string, string>): Promise<string> {
		const name = (d.titel || "").trim();
		if (!name) throw new Fehler("m_name_fehlt");
		const vorhanden = pjoin(this.ordner("team_ordner"), `${safeName(name)}.md`);
		if (this.io.exists(vorhanden)) throw new Fehler("m_person_existiert", { pfad: vorhanden });
		const datei = await this.eintragDatei("team_ordner", "", safeName(name));
		const w: Record<string, string> = { title: name };
		for (const k of ["kuerzel", "rolle", "team", "email", "telefon", "standort", "vertretung", "skills"]) w[k] = d[k] || "";
		return this.eintragSchreiben("person", datei, w);
	}

	/** Teammitglieder inkl. offener Tasks (Zuordnung über 'verantwortlich': Name oder Kürzel) */
	team(): (Eintrag & { tasks: Task[]; ueberfaellig: number })[] {
		const g = this.tasks();
		const offen = [...g.ueberfaellig, ...g.heute, ...g.geplant, ...g.ohne_datum];
		return this.eintraege("person").map((p) => {
			const schluessel = new Set([p.titel, String(p.kuerzel || "")].filter(Boolean).map((x) => x.toLowerCase()));
			const tasks = offen.filter((t) => (t.verantwortlich || "").toLowerCase().split(/[,;/&]/)
				.map((x) => x.trim()).some((x) => schluessel.has(x)));
			return { ...p, tasks, ueberfaellig: tasks.filter((t) => t.kategorie === "ueberfaellig").length };
		});
	}

	// --- Jour Fixe -----------------------------------------------------------------------
	jfPendenzen(serie = "", alle = false): Task[] {
		const g = this.tasks();
		const gruppen: Kategorie[] = ["ueberfaellig", "heute", "geplant", "ohne_datum", ...(alle ? ["erledigt" as Kategorie] : [])];
		let out = gruppen.flatMap((k) => g[k]).filter((t) => t.jourfixe);
		if (serie) out = out.filter((t) => t.jourfixe.toLowerCase() === serie.toLowerCase());
		const k = (t: Task) => `${t.status === "erledigt" ? 1 : 0}|${t.ende || "9999"}|${t.titel.toLowerCase()}`;
		return out.sort((a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0));
	}

	jfSitzungen(serie = ""): Eintrag[] {
		const s = this.eintraege("jourfixe")
			.filter((e) => !serie || String(e.serie || "").toLowerCase() === serie.toLowerCase());
		const k = (e: Eintrag) => parseDate(e.datum) || "";
		return s.sort((a, b) => (k(a) < k(b) ? 1 : k(a) > k(b) ? -1 : 0));
	}

	jfSerien() {
		const heute = heuteIso();
		const namen = new Map<string, string>();
		const jdir = this.ordner("jourfixe_ordner");
		if (this.io.isFolder(jdir)) for (const d of this.io.folders(jdir)) if (!d.startsWith(".") && !namen.has(d.toLowerCase())) namen.set(d.toLowerCase(), d);
		const sitzungen = this.jfSitzungen();
		const pendenzen = this.jfPendenzen();
		for (const x of [...sitzungen.map((e) => String(e.serie || "")), ...pendenzen.map((t) => t.jourfixe)]) {
			if (x && !namen.has(x.toLowerCase())) namen.set(x.toLowerCase(), x);
		}
		return [...namen.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([key, name]) => {
			const ss = sitzungen.filter((e) => String(e.serie || "").toLowerCase() === key);
			const pp = pendenzen.filter((t) => t.jourfixe.toLowerCase() === key);
			const letzte = ss[0] || null;
			const naechster = letzte ? parseDate(letzte.naechster_termin) : null;
			return {
				name, sitzungen: ss.length, letzte, naechster,
				naechster_in: naechster ? tageZwischen(heute, naechster) : null,
				offen: pp.length, ueberfaellig: pp.filter((t) => t.kategorie === "ueberfaellig").length,
				projekt: String(letzte?.projekt || ""), teilnehmer: String(letzte?.teilnehmer || ""),
				moderation: String(letzte?.moderation || ""),
			};
		});
	}

	async jfSitzungAnlegen(d: Record<string, string>): Promise<string> {
		const serie = safeName(d.serie || "");
		if (!serie) throw new Fehler("m_serie_fehlt");
		const datum = parseDate(d.datum) || heuteIso();
		const naechster = parseDate(d.naechster_termin) || jfNaechster(datum, d.turnus || "");
		const offen = this.jfPendenzen(serie);
		let pendenzen: string;
		if (offen.length) {
			const zeilen = [`| ${this.t("jf_pendenz")} | ${this.t("verantwortlich")} | ${this.t("faellig")} | ${this.t("status")} |`, "|---|---|---|---|"];
			for (const t of offen) zeilen.push(`| [[${ohneMd(t.pfad)}\\|${t.titel}]] | ${t.verantwortlich || ""} | ${this.dmy(t.ende)} | ${this.t("st_" + t.status)} |`);
			pendenzen = zeilen.join("\n");
		} else {
			pendenzen = this.t("jf_keine_pendenzen");
		}
		const agenda = (d.agenda || "").split(/\r?\n/).filter((z) => z.trim()).map((z, i) => `${i + 1}. ${z.trim()}`).join("\n")
			|| `1. ${this.t("jf_pendenzen_durchgehen")}\n2. `;
		const datei = await this.eintragDatei("jourfixe_ordner", serie, `${this.L.jf_praefix}${datum}_${safeName(serie, true)}`);
		return this.eintragSchreiben("jourfixe", datei, {
			title: `${this.t("nav_jourfixe")} ${serie} ${this.dmy(datum)}`, serie, datum, projekt: d.projekt,
			moderation: d.moderation, teilnehmer: d.teilnehmer, naechster_termin: naechster || "",
			agenda, pendenzen,
		});
	}

	async jfPendenzAnlegen(d: Record<string, string>): Promise<string> {
		const serie = safeName(d.serie || "");
		if (!serie) throw new Fehler("m_serie_waehlen");
		let projekt = d.projekt || "";
		if (projekt && !this.io.isFolder(pjoin(this.ordner("projekt_ordner"), safeName(projekt)))) projekt = "";
		const sitzung = this.jfSitzungen(serie);
		const extra: Record<string, string> = { jourfixe: serie };
		let beschreibung = d.beschreibung || "";
		if (sitzung.length) {
			extra.jf_sitzung = `[[${ohneMd(sitzung[0].pfad)}]]`;
			beschreibung = (beschreibung ? beschreibung + "\n\n" : "") +
				`${this.t("jf_aus_sitzung")}: [[${ohneMd(sitzung[0].pfad)}|${sitzung[0].titel}]]`;
		}
		const heute = heuteIso();
		let ende = parseDate(d.ende);
		if (!ende) { // ohne Fälligkeit: bis zum nächsten Termin der Serie
			const info = this.jfSerien().find((s) => s.name.toLowerCase() === serie.toLowerCase());
			ende = info?.naechster || heute;
		}
		const start = parseDate(d.start) || (heute < ende ? heute : ende);
		return this.taskAnlegen({
			titel: d.titel || "", start, ende, projekt, prioritaet: d.prioritaet || "mittel",
			verantwortlich: d.verantwortlich || "", beschreibung, checkliste: d.checkliste || "",
			ordner: pjoin(this.ordner("jourfixe_ordner"), serie, this.L.pendenzen_ordner), extra,
		});
	}

	// --- Suche -----------------------------------------------------------------------------
	suche(q: string, typ = "", limit = 100) {
		const woerter = q.split(/\s+/).filter(Boolean).map((w) => w.toLowerCase());
		if (!woerter.length) return [];
		const treffer = [...this.notizenIdx.values()]
			.filter((n) => (!typ || n.typ === typ) && woerter.every((w) =>
				n.titel.toLowerCase().includes(w) || n.inhalt.toLowerCase().includes(w) || n.pfad.toLowerCase().includes(w)))
			.sort((a, b) => (a.geaendert < b.geaendert ? 1 : -1)).slice(0, limit)
			.map((n) => {
				const pos = n.inhalt.toLowerCase().indexOf(woerter[0]);
				const snippet = pos >= 0 ? n.inhalt.slice(Math.max(0, pos - 80), pos + 160) : n.inhalt.slice(0, 200);
				return { pfad: n.pfad, titel: n.titel, typ: n.typ, projekt: n.projekt, snippet: snippet.replace(/\n/g, " "),
					score: woerter.filter((w) => n.titel.toLowerCase().includes(w)).length };
			});
		return treffer.sort((a, b) => b.score - a.score);
	}

	// --- Index -----------------------------------------------------------------------------
	istIgnoriert(pfad: string): boolean {
		return !pfad.toLowerCase().endsWith(".md") || pfad.split("/").some((p) => SKIP.has(p));
	}

	private projektAusPfad(rel: string): string {
		const po = this.ordner("projekt_ordner");
		const parts = rel.split("/");
		if (po) {
			if (parts.length > 2 && parts[0] === po) return parts[1];
		} else if (parts.length > 1 && this.istProjektordner(parts[0])) {
			return parts[0];
		}
		return "";
	}

	entfernen(pfad: string): void {
		this.tasksIdx.delete(pfad);
		this.notizenIdx.delete(pfad);
	}

	async indexFile(rel: string, heute: string = heuteIso()): Promise<void> {
		if (this.istIgnoriert(rel)) return;
		const text = await this.io.read(rel);
		const [fm, body] = parseFrontmatter(text);
		let typ = (fm.typ || fm.type || "").toLowerCase();
		const nameL = basename(rel).toLowerCase();
		const vorlagen = this.ordner("vorlagen_ordner") || "_Vorlagen";
		const istVorlage = rel.startsWith(vorlagen + "/");
		const projekt = fm.projekt || this.projektAusPfad(rel);
		let titel = fm.titel || fm.title || stem(rel);
		const d = new Date(this.io.mtime(rel));
		const geaendert = isNaN(d.getTime()) ? jetztIso() :
			`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T` +
			`${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
		if (istVorlage) typ = "vorlage";

		const alt = this.altTasks ? this.altTasks.get(rel) : this.tasksIdx.get(rel);
		this.tasksIdx.delete(rel);
		if (!istVorlage && (nameL.startsWith("task_") || typ === "task")) {
			typ = "task";
			if (!fm.titel && nameL.startsWith("task_")) titel = stem(rel).slice(5).replace(/_/g, " ");
			const checks = [...body.matchAll(CHECK_RE)].map((m) => m[1]);
			const total = checks.length, done = checks.filter((c) => c.toLowerCase() === "x").length;
			const raw = (fm.status || "").toLowerCase().trim();
			let status: string;
			if (ERLEDIGT_WERTE.has(raw) || ERLEDIGT_WERTE.has((fm.erledigt || "").toLowerCase())) status = "erledigt";
			else if (!raw && total && total === done) status = "erledigt";
			else if ((TASK_STATUS as readonly string[]).includes(raw)) status = raw;
			else status = "offen";
			let erledigtAm = parseDate(fm.erledigt_am) || (status === "erledigt" ? heute : null);
			if (status === "erledigt") erledigtAm = alt?.erledigt_am || erledigtAm;
			else erledigtAm = null;
			this.tasksIdx.set(rel, {
				pfad: rel, titel, projekt, start: parseDate(fm.start), ende: parseDate(fm.ende || fm.end), status,
				prioritaet: (fm.prioritaet || "mittel").toLowerCase(), verantwortlich: fm.verantwortlich || "",
				checks_total: total, checks_done: done, erledigt_am: erledigtAm, geaendert, jourfixe: (fm.jourfixe || "").trim(),
			});
		}

		if (!typ && !nameL.startsWith("readme_") && !nameL.startsWith("_")) {
			for (const [key, t] of [["team_ordner", "person"], ["jourfixe_ordner", "jourfixe"]] as [OrdnerKey, string][]) {
				const o = this.ordner(key);
				if (o && rel.startsWith(o + "/")) { typ = t; break; }
			}
		}
		this.notizenIdx.set(rel, { pfad: rel, titel, typ: typ || "notiz", projekt, tags: fm.tags || "",
			kategorie: fm.kategorie || "", geaendert, inhalt: body, meta: fm });
	}

	/** Beim Neuaufbau bleiben erledigt_am-Werte erhalten (wie COALESCE im Python-Agent). */
	private altTasks: Map<string, Task> | null = null;

	async indexAufbauen(): Promise<number> {
		const heute = heuteIso();
		this.altTasks = this.tasksIdx;
		this.tasksIdx = new Map();
		this.notizenIdx = new Map();
		let n = 0;
		try {
			for (const p of this.io.mdFiles("")) {
				if (this.istIgnoriert(p)) continue;
				try { await this.indexFile(p, heute); n++; } catch (e) { console.warn("[ICT-Techniker]", p, e); }
			}
		} finally {
			this.altTasks = null;
		}
		return n;
	}

	// --- Tagesübersicht ----------------------------------------------------------------------
	async planerNotiz(heute: string = heuteIso()): Promise<void> {
		const g = this.tasks(heute);
		const nTage = Number(this.cfg.demnaechst_tage) || 7;
		const bald = this.demnaechst(g, heute);
		const gestern = plusTage(heute, -1);
		const erledigt = g.erledigt.filter((t) => (t.erledigt_am || "") >= gestern);
		const zeile = (t: Task) => {
			const teile = [`- [[${ohneMd(t.pfad)}|${t.titel}]]`];
			if (t.projekt) teile.push(`· ${t.projekt}`);
			if (t.ende) teile.push(`· ${this.t("bis")} ${this.dmy(t.ende)}`);
			if ((t.prioritaet || "") === "hoch") teile.push(`· ❗${this.t("pr_hoch")}`);
			if (t.checks_total) teile.push(`· ${t.checks_done}/${t.checks_total} ✓`);
			return teile.join(" ");
		};
		const wt = this.L.wochentage[wochentag(heute)];
		const z = ["---", "typ: planer", `datum: ${heute}`, `aktualisiert: ${jetztIso(true)}`, "---",
			`# ${this.t("pl_titel")} ${wt}, ${strftime(heute, this.L.datumformat)}`, `> ${this.t("pl_hinweis")}`, ""];
		for (const [titel, liste] of [
			[`🎯 ${this.t("heute")} (${g.heute.length})`, g.heute],
			[`⚠️ ${this.t("ueberfaellig")} (${g.ueberfaellig.length})`, g.ueberfaellig],
			[`📅 ${this.t("pl_demnaechst", { n: nTage })} (${bald.length})`, bald],
			[`✅ ${this.t("pl_erledigt")} (${erledigt.length})`, erledigt],
		] as [string, Task[]][]) {
			z.push(`## ${titel}`, ...(liste.length ? liste.map(zeile) : ["- –"]), "");
		}
		const inhalt = z.join("\n");
		const pdir = this.ordner("planer_ordner");
		await this.io.mkdirp(pjoin(pdir, this.L.planer.archiv));
		await this.io.write(pjoin(pdir, `${this.L.planer.datei}.md`), inhalt);
		await this.io.write(pjoin(pdir, this.L.planer.archiv, `${this.L.planer.praefix}${heute}.md`), inhalt);
	}

	async sync(art = "manuell"): Promise<SyncEintrag> {
		if (this.syncLaeuft) throw new Error("Sync läuft bereits");
		this.syncLaeuft = true;
		try {
			const t0 = Date.now();
			await this.ensureBasics();
			const dateien = await this.indexAufbauen();
			if (this.cfg.planer_schreiben) await this.planerNotiz();
			const g = this.tasks();
			const s: SyncEintrag = {
				zeitpunkt: jetztIso(), art, dateien,
				tasks_offen: g.heute.length + g.ueberfaellig.length + g.geplant.length + g.ohne_datum.length,
				tasks_heute: g.heute.length, tasks_erledigt: g.erledigt.length, dauer_ms: Date.now() - t0,
			};
			this.cfg.sync_log = [s, ...(this.cfg.sync_log || [])].slice(0, 20);
			await this.speichern();
			return s;
		} finally {
			this.syncLaeuft = false;
		}
	}

	geplanterSyncFaellig(jetzt = new Date()): boolean {
		const [h, m] = String(this.cfg.sync_zeit || "04:00").split(":").map((x) => parseInt(x, 10) || 0);
		const slot = new Date(jetzt);
		slot.setHours(h, m, 0, 0);
		if (jetzt < slot) slot.setDate(slot.getDate() - 1);
		const last = (this.cfg.sync_log || []).find((s) => s.art === "geplant");
		return !last || new Date(last.zeitpunkt) < slot;
	}
}
