/**
 * Rauchtest: führt tests/ops.json in allen sechs Sprachen mit der Kernlogik des Plugins aus
 * (Projekte, Tasks, Dokumente, Jour Fixe, Pendenzen, Team, Statuswechsel, Tagesübersicht)
 * und prüft das Ergebnis. Danach wird derselbe Vault frisch eingelesen und muss dasselbe ergeben.
 */
import esbuild from "esbuild";
import { execFileSync } from "child_process";
import fs from "fs"; import os from "os"; import path from "path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const build = path.join(root, "tests", ".build", "ts_driver.cjs");
await esbuild.build({ entryPoints: [path.join(root, "tests", "ts_driver.ts")], bundle: true, platform: "node", format: "cjs", outfile: build, logLevel: "warning" });
const sprachen = JSON.parse(fs.readFileSync(path.join(root, "src/i18n/locales.json"), "utf8")).reihenfolge;
let fehler = 0;
const pruefe = (name, ok, info = "") => { if (ok) console.log(`  ✓ ${name}`); else { fehler++; console.log(`  ✗ ${name} ${info}`); } };
for (const sp of sprachen) {
	console.log(`Sprache ${sp}`);
	const v = fs.mkdtempSync(path.join(os.tmpdir(), "ict-"));
	const r = JSON.parse(execFileSync("node", [build, v, sp], { encoding: "utf8" }));
	const alle = Object.values(r.tasks).flat();
	pruefe("2 Projekte, vollständig", r.projekte.length === 2 && r.projekte.every((p) => p.vollstaendig));
	pruefe("6 Tasks inkl. 2 Pendenzen", alle.length === 6 && alle.filter((t) => t.jourfixe).length === 2, JSON.stringify(alle.map((t) => t.titel)));
	pruefe("1 Task erledigt, 1 in Arbeit", r.tasks.erledigt.length === 1 && alle.filter((t) => t.status === "in_arbeit").length === 1);
	pruefe("Überfällige Pendenz erkannt", r.tasks.ueberfaellig.some((t) => t.titel === "DNS prüfen"));
	pruefe("Team mit Zuordnung", r.team.length === 2 && r.team.every((p) => p.tasks.length > 0));
	pruefe("2 Jour-Fixe-Serien", r.serien.length === 2 && r.serien.find((s) => s.name === "Projektteam")?.sitzungen === 2);
	pruefe("Suche findet Kick-off", r.suche.length >= 2);
	pruefe("Tagesübersicht geschrieben", fs.readdirSync(v, { recursive: true }).some((f) => String(f).endsWith(".md") && fs.readFileSync(path.join(v, String(f)), "utf8").startsWith("---\ntyp: planer")));
	const neu = JSON.parse(execFileSync("node", [build, v, sp, "lesen"], { encoding: "utf8" }));
	pruefe("Neu eingelesen: gleiches Ergebnis", JSON.stringify(neu.tasks) === JSON.stringify(r.tasks) && JSON.stringify(neu.team) === JSON.stringify(r.team));
	fs.rmSync(v, { recursive: true, force: true });
}
console.log(fehler ? `\n${fehler} Fehler` : "\nAlle Tests bestanden.");
process.exit(fehler ? 1 : 0);
