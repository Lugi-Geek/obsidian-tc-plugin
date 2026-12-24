import { hole, StrukturEintrag, STANDARD } from "../i18n";

export const ORDNER_KEYS = ["projekt_ordner", "task_ordner", "notiz_ordner", "vorlagen_ordner",
	"planer_ordner", "team_ordner", "jourfixe_ordner"] as const;
export type OrdnerKey = typeof ORDNER_KEYS[number];

export interface SyncEintrag {
	zeitpunkt: string; art: string; dateien: number; tasks_offen: number;
	tasks_heute: number; tasks_erledigt: number; dauer_ms: number;
}

/** Gleiche Schlüssel wie config.json des Python-Agents (ohne vault_path/db_path/port). */
export interface Config {
	sprache: string;
	projekt_ordner: string; task_ordner: string; notiz_ordner: string; vorlagen_ordner: string;
	planer_ordner: string; team_ordner: string; jourfixe_ordner: string;
	task_standard_ordner: string;
	sync_zeit: string;
	demnaechst_tage: number;
	projekt_praefix: string;
	projekt_struktur: StrukturEintrag[];
	/** Plugin: Tagesübersicht (Heute.md + Archiv) schreiben. Aus, wenn der Python-Agent das übernimmt. */
	planer_schreiben: boolean;
	/** Plugin: Ansicht beim Start öffnen */
	beim_start_oeffnen: boolean;
	sync_log: SyncEintrag[];
}

export function standardConfig(sprache: string = STANDARD): Config {
	const L = hole(sprache);
	return {
		sprache: L.code,
		projekt_ordner: L.ordner.projekt_ordner, task_ordner: L.ordner.task_ordner,
		notiz_ordner: L.ordner.notiz_ordner, vorlagen_ordner: L.ordner.vorlagen_ordner,
		planer_ordner: L.ordner.planer_ordner, team_ordner: L.ordner.team_ordner,
		jourfixe_ordner: L.ordner.jourfixe_ordner,
		task_standard_ordner: "",
		sync_zeit: "04:00",
		demnaechst_tage: 7,
		projekt_praefix: L.projekt_praefix,
		projekt_struktur: L.struktur.map((s) => ({ ...s })),
		planer_schreiben: true,
		beim_start_oeffnen: false,
		sync_log: [],
	};
}
