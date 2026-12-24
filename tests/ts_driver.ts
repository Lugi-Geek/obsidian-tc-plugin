/**
 * Führt tests/ops.json mit der TypeScript-Kernlogik des Plugins aus (Dateisystem statt Obsidian-API).
 * Aufruf: node tests/.build/ts_driver.cjs <vault> <sprache> [nurLesen]
 */
import * as fs from "fs";
import * as path from "path";
import { Agent, VaultIO } from "../src/core/agent";
import { standardConfig } from "../src/core/config";
import { plusTage, heuteIso } from "../src/core/util";

class NodeIO implements VaultIO {
	constructor(private root: string) {}
	private a(p: string) { return path.join(this.root, p); }
	exists(p: string) { return fs.existsSync(this.a(p)); }
	isFolder(p: string) { return fs.existsSync(this.a(p)) && fs.statSync(this.a(p)).isDirectory(); }
	async read(p: string) { return fs.readFileSync(this.a(p), "utf8"); }
	async write(p: string, t: string) { fs.mkdirSync(path.dirname(this.a(p)), { recursive: true }); fs.writeFileSync(this.a(p), t, "utf8"); }
	async process(p: string, fn: (t: string) => string) { fs.writeFileSync(this.a(p), fn(fs.readFileSync(this.a(p), "utf8")), "utf8"); }
	async mkdirp(p: string) { fs.mkdirSync(this.a(p), { recursive: true }); }
	folders(p: string) { return this.isFolder(p) ? fs.readdirSync(this.a(p), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : []; }
	mdFiles(p: string) {
		const out: string[] = [];
		const walk = (rel: string) => {
			for (const d of fs.readdirSync(this.a(rel), { withFileTypes: true })) {
				const r = rel ? `${rel}/${d.name}` : d.name;
				if (d.isDirectory()) { if (d.name !== ".obsidian") walk(r); }
				else if (d.name.endsWith(".md")) out.push(r);
			}
		};
		if (this.isFolder(p)) walk(p);
		return out;
	}
	mtime(p: string) { return fs.statSync(this.a(p)).mtimeMs; }
}

async function main() {
	const [vault, sprache, modus] = process.argv.slice(2);
	const cfg = standardConfig(sprache);
	const A = new Agent(new NodeIO(vault), cfg);
	const D = (v: string) => (/^-?\d+$/.test(v) ? plusTage(heuteIso(), Number(v)) : v);
	const pfade: Record<string, string> = {};
	if (modus === "lesen") await A.indexAufbauen();
	else {
		const ops = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "ops.json"), "utf8")) as [string, Record<string, string>][];
		for (const [op, d0] of ops) {
			const d: Record<string, string> = {};
			for (const [k, v] of Object.entries(d0)) d[k] = ["start", "ende", "datum"].includes(k) ? D(String(v)) : String(v);
			if (d.unterordner?.startsWith("@")) d.unterordner = A.ordnerFuerRolle(d.unterordner.slice(1));
			if (op === "projekt") await A.projektAnlegen(d.name, d.kunde, d.beschreibung, d.projektleitung, d.ende);
			else if (op === "person") await A.personAnlegen(d);
			else if (op === "task") pfade[d.titel] = await A.taskAnlegen({ ...d } as never);
			else if (op === "notiz") await A.notizAnlegen(d.typ, d.titel, d.projekt || "");
			else if (op === "sitzung") await A.jfSitzungAnlegen(d);
			else if (op === "pendenz") await A.jfPendenzAnlegen(d);
			else if (op === "vorlage") await A.ausVorlageAnlegen(A.L.vorlagen.risiko.datei, d.titel, d.projekt, A.ordnerFuerRolle("risiken"));
			else if (op === "status") await A.taskStatusSetzen(pfade[d.titel], d.status);
			else if (op === "verschieben") await A.taskVerschieben(pfade[d.titel], Number(d.tage));
			else if (op === "sync") await A.sync("manuell");
		}
	}
	const g = A.tasks();
	const pick = (t: Record<string, unknown>) => Object.fromEntries(["pfad", "titel", "projekt", "start", "ende", "status", "prioritaet",
		"verantwortlich", "checks_total", "checks_done", "erledigt_am", "jourfixe", "kategorie"].map((k) => [k, t[k] ?? null]));
	const sortiert = (o: unknown): unknown => Array.isArray(o) ? o.map(sortiert) : o && typeof o === "object"
		? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sortiert((o as Record<string, unknown>)[k])])) : o;
	console.log(JSON.stringify(sortiert({
		tasks: Object.fromEntries(Object.entries(g).map(([k, v]) => [k, v.map((t) => pick(t as never))])),
		projekte: A.projekte().map((p) => ({ name: p.name, pfad: p.pfad, offen: p.offen, vollstaendig: p.vollstaendig })),
		team: A.team().map((p) => ({ titel: p.titel, tasks: p.tasks.map((t) => t.pfad), ueberfaellig: p.ueberfaellig })),
		serien: A.jfSerien().map((s) => ({ name: s.name, sitzungen: s.sitzungen, naechster: s.naechster, offen: s.offen,
			ueberfaellig: s.ueberfaellig, projekt: s.projekt, teilnehmer: s.teilnehmer, moderation: s.moderation })),
		// Die Tagesübersicht entsteht nach dem Einlesen; beim reinen Lesen ist sie schon da -> nicht vergleichen
		suche: A.suche("Kick-off").filter((x) => x.typ !== "planer").map((x) => x.pfad).sort(),
		unterordner: A.projektUnterordner("Migration M365 – Muster AG"),
	})));
}
main().catch((e) => { console.error(e); process.exit(1); });
