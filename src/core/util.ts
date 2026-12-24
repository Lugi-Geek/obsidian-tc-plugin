/**
 * Hilfsfunktionen – 1:1 portiert aus agent.py des Obsidian-Agents,
 * damit Plugin und Python-Agent dieselben Dateien identisch lesen und schreiben.
 * Datumswerte sind ISO-Strings (YYYY-MM-DD) in lokaler Zeit.
 */

/** str.format() von Python: {name} ersetzen, {{ und }} maskieren. Fehlender Schlüssel -> Text unverändert. */
export function pyFormat(s: string, werte: Record<string, unknown>): string {
	let fehlt = false;
	const out = s.replace(/\{\{|\}\}|\{(\w+)\}/g, (m, k: string | undefined) => {
		if (m === "{{") return "{";
		if (m === "}}") return "}";
		if (k !== undefined && k in werte) return String(werte[k] ?? "");
		fehlt = true;
		return m;
	});
	return fehlt ? s : out;
}

// ---------------------------------------------------------------------------
// Datum
// ---------------------------------------------------------------------------
const pad = (n: number, l = 2) => String(n).padStart(l, "0");

export function isoVon(d: Date): string {
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function heuteIso(): string {
	return isoVon(new Date());
}

export function jetztIso(minuten = false): string {
	const d = new Date();
	const s = `${isoVon(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
	return minuten ? s : `${s}:${pad(d.getSeconds())}`;
}

function gueltig(j: number, m: number, t: number): string | null {
	const d = new Date(j, m - 1, t);
	if (d.getFullYear() !== j || d.getMonth() !== m - 1 || d.getDate() !== t) return null;
	return isoVon(d);
}

/** parse_date: ISO, TT.MM.JJJJ, TT.MM.JJ, JJJJ/MM/TT, TT/MM/JJJJ -> ISO oder null */
export function parseDate(v: unknown): string | null {
	if (v === null || v === undefined || v === "") return null;
	const s = String(v).trim().replace(/^[\[\]"' ]+|[\[\]"' ]+$/g, "");
	if (!s) return null;
	let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s.slice(0, 10));
	if (m && s.slice(0, 10).length === 10) {
		const r = gueltig(+m[1], +m[2], +m[3]);
		if (r) return r;
	}
	if ((m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s))) return gueltig(+m[3], +m[2], +m[1]);
	if ((m = /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/.exec(s))) {
		const j = +m[3];
		return gueltig(j < 69 ? 2000 + j : 1900 + j, +m[2], +m[1]);
	}
	if ((m = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(s))) return gueltig(+m[1], +m[2], +m[3]);
	if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s))) return gueltig(+m[3], +m[2], +m[1]);
	return null;
}

export function zuDate(iso: string): Date {
	const [j, m, t] = iso.split("-").map(Number);
	return new Date(j, m - 1, t);
}

export function plusTage(iso: string, n: number): string {
	const d = zuDate(iso);
	d.setDate(d.getDate() + n);
	return isoVon(d);
}

export function tageZwischen(von: string, bis: string): number {
	return Math.round((zuDate(bis).getTime() - zuDate(von).getTime()) / 86400000);
}

/** Wochentag wie Python date.weekday(): Montag = 0 */
export function wochentag(iso: string): number {
	return (zuDate(iso).getDay() + 6) % 7;
}

/** strftime-Teilmenge (%d %m %Y %y) für die Datumsformate der Sprachen */
export function strftime(iso: string, fmt: string): string {
	const [j, m, t] = iso.split("-");
	return fmt.replace(/%([dmYy%])/g, (_, c: string) =>
		c === "d" ? t : c === "m" ? m : c === "Y" ? j : c === "y" ? j.slice(2) : "%");
}

// ---------------------------------------------------------------------------
// Namen und Vorlagen
// ---------------------------------------------------------------------------
export function safeName(name: unknown, underscore = false): string {
	let s = String(name ?? "").replace(/[\\/:*?"<>|#^\[\],;]/g, "").trim();
	s = s.replace(/^\.+|\.+$/g, "");
	s = s.replace(/\s+/g, underscore ? "_" : " ");
	return s.slice(0, 120);
}

export function renderVorlage(text: string, werte: Record<string, unknown>): string {
	for (const [k, v] of Object.entries(werte)) {
		text = text.split("{{" + k + "}}").join(v === null || v === undefined ? "" : String(v));
	}
	return text.replace(/\{\{[a-z_]+\}\}/g, "");
}

// ---------------------------------------------------------------------------
// Frontmatter (einfach, zeilenbasiert – wie der Python-Agent)
// ---------------------------------------------------------------------------
const FM_RE = /---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|(?![\s\S]))/my;
export const CHECK_RE = /^\s*[-*+] \[([ xX])\]/gm;

export function fmMatch(text: string): { inhalt: string; ende: number } | null {
	FM_RE.lastIndex = 0;
	const m = FM_RE.exec(text);
	return m ? { inhalt: m[1], ende: m[0].length } : null;
}

export function parseFrontmatter(text: string): [Record<string, string>, string] {
	const m = fmMatch(text);
	if (!m) return [{}, text];
	const data: Record<string, string> = {};
	for (const line of m.inhalt.split(/\r?\n/)) {
		if (!line.trim() || line.trimStart().startsWith("#") || !line.includes(":")) continue;
		if (" \t-".includes(line[0])) continue; // verschachtelte Werte / Listen ignorieren
		const i = line.indexOf(":");
		const k = line.slice(0, i);
		let v = line.slice(i + 1).trim();
		if (v.length >= 2 && v[0] === v[v.length - 1] && (v[0] === '"' || v[0] === "'")) v = v.slice(1, -1);
		data[k.trim().toLowerCase()] = v;
	}
	return [data, text.slice(m.ende)];
}

export function fmValue(v: unknown): string {
	const s = v === null || v === undefined ? "" : String(v);
	if (s.startsWith("[[")) return JSON.stringify(s); // Wiki-Link als Property nur in Anführungszeichen gültig
	if (/[:#]\s|^[\[{&*!|>%@`]/.test(s) && !/^\[.*\]$/.test(s)) return JSON.stringify(s);
	return s;
}

const reEscape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function setFrontmatter(text: string, values: Record<string, unknown>): string {
	const m = fmMatch(text);
	if (!m) {
		const block = Object.entries(values).map(([k, v]) => `${k}: ${fmValue(v)}`);
		return "---\n" + block.join("\n") + "\n---\n" + text;
	}
	const block = m.inhalt.trim() ? m.inhalt.replace(/[\r\n]+$/, "").split("\n") : [];
	for (const [k, v] of Object.entries(values)) {
		const line = `${k}: ${fmValue(v)}`;
		const re = new RegExp(`^${reEscape(k)}\\s*:`, "i");
		const i = block.findIndex((z) => re.test(z));
		if (i >= 0) block[i] = line;
		else block.push(line);
	}
	return "---\n" + block.join("\n") + "\n---\n" + text.slice(m.ende);
}

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------
export const TASK_STATUS = ["offen", "in_arbeit", "wartend", "erledigt"] as const;
export const ERLEDIGT_WERTE = new Set(["erledigt", "done", "abgeschlossen", "fertig", "x", "true", "ja", "closed",
	"termine", "terminé", "completato", "completado", "finalizat"]);
export const PRIO_ORDER: Record<string, number> = { hoch: 0, mittel: 1, niedrig: 2 };
export const STUFEN = ["hoch", "mittel", "niedrig"];
export const JF_TURNUS: Record<string, number> = { woechentlich: 7, "2wochen": 14, "4wochen": 28, monatlich: 0 };
export const NOTIZ_TYPEN = ["meeting", "entscheidung", "risiko", "change", "kontakt", "report", "abschluss"];
export const TYP_ROLLE: Record<string, string> = {
	meeting: "protokolle", entscheidung: "planung", risiko: "risiken", change: "risiken",
	kontakt: "stakeholder", report: "reporting", abschluss: "abschluss", jourfixe: "protokolle", task: "",
};

export type Kategorie = "heute" | "ueberfaellig" | "geplant" | "ohne_datum" | "erledigt";

export function taskKategorie(t: { status?: string | null; start?: string | null; ende?: string | null }, heute: string): Kategorie {
	if (t.status === "erledigt") return "erledigt";
	let start = parseDate(t.start);
	let ende = parseDate(t.ende);
	if (!start && !ende) return "ohne_datum";
	start = start || ende;
	ende = ende || start;
	if (ende! < heute) return "ueberfaellig";
	if (start! > heute) return "geplant";
	return "heute";
}

/** Nächster Jour-Fixe-Termin aus Turnus */
export function jfNaechster(datum: string, turnus: string): string | null {
	const tage = JF_TURNUS[turnus];
	if (tage === undefined) return null;
	if (tage) return plusTage(datum, tage);
	const [j0, m0, t0] = datum.split("-").map(Number);
	const m = (m0 % 12) + 1;
	const j = j0 + (m0 === 12 ? 1 : 0);
	for (const t of [t0, 30, 29, 28]) {
		const r = gueltig(j, m, t);
		if (r) return r;
	}
	return null;
}
