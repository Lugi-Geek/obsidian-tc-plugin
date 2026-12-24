/**
 * Sprachen: Texte, Ordnernamen und Notizvorlagen aller Sprachen stehen in locales.json.
 * Deutsch ist die Master-Sprache: fehlt ein Schlüssel, wird der deutsche Text verwendet.
 */
import daten from "./locales.json";
import { pyFormat } from "../core/util";

export interface StrukturEintrag { rolle: string; name: string; zweck: string }
export interface VorlageInfo { label: string; datei: string; dateiname: string }
export interface Sprache {
	code: string;
	name: string;
	html_lang: string;
	datumformat: string;
	wochentage: string[];
	ordner: Record<string, string>;
	projekt_praefix: string;
	pendenzen_ordner: string;
	jf_praefix: string;
	planer: { datei: string; archiv: string; praefix: string };
	struktur: StrukturEintrag[];
	vorlagen: Record<string, VorlageInfo>;
	vorlagen_text: Record<string, string>;
	t: Record<string, string>;
}

const D = daten as unknown as { standard: string; reihenfolge: string[]; sprachen: Record<string, Sprache> };

export const STANDARD = D.standard;
export const REIHENFOLGE = D.reihenfolge;

export function hole(code?: string | null): Sprache {
	let c = (code || STANDARD).toLowerCase().slice(0, 2);
	if (!REIHENFOLGE.includes(c)) c = STANDARD;
	return D.sprachen[c];
}

export function liste(): [string, string][] {
	return REIHENFOLGE.map((c) => [c, hole(c).name]);
}

export function text(code: string | null | undefined, schluessel: string, werte?: Record<string, unknown>): string {
	let s = hole(code).t[schluessel];
	if (s === undefined) s = hole(STANDARD).t[schluessel] ?? schluessel;
	if (werte && Object.keys(werte).length) return pyFormat(s, werte);
	return s;
}

/** Vorschlag der Systemsprache von Obsidian (moment.locale) */
export function systemSprache(): string {
	try {
		const l = (window as unknown as { moment?: { locale(): string } }).moment?.locale() || navigator.language || "";
		const c = l.toLowerCase().slice(0, 2);
		return REIHENFOLGE.includes(c) ? c : STANDARD;
	} catch {
		return STANDARD;
	}
}
