import { normalizePath, TFile, TFolder, Vault } from "obsidian";
import type { VaultIO } from "./core/agent";

/** Vault-Zugriff über die Obsidian-API – funktioniert auf Desktop und Mobile. */
export class ObsidianIO implements VaultIO {
	constructor(private vault: Vault) {}

	private np(p: string): string { return p ? normalizePath(p) : ""; }

	private get(p: string) {
		const n = this.np(p);
		return n ? this.vault.getAbstractFileByPath(n) : this.vault.getRoot();
	}

	exists(p: string): boolean { return this.get(p) !== null; }

	isFolder(p: string): boolean { return this.get(p) instanceof TFolder; }

	private file(p: string): TFile {
		const f = this.get(p);
		if (!(f instanceof TFile)) throw new Error(`Datei nicht gefunden: ${p}`);
		return f;
	}

	read(p: string): Promise<string> { return this.vault.read(this.file(p)); }

	async write(p: string, text: string): Promise<void> {
		const f = this.get(p);
		if (f instanceof TFile) { await this.vault.modify(f, text); return; }
		const teile = this.np(p).split("/");
		if (teile.length > 1) await this.mkdirp(teile.slice(0, -1).join("/"));
		await this.vault.create(this.np(p), text);
	}

	async process(p: string, fn: (text: string) => string): Promise<void> {
		await this.vault.process(this.file(p), fn);
	}

	async mkdirp(p: string): Promise<void> {
		let akt = "";
		for (const s of this.np(p).split("/").filter(Boolean)) {
			akt = akt ? `${akt}/${s}` : s;
			const f = this.vault.getAbstractFileByPath(akt);
			if (f instanceof TFolder) continue;
			if (f) throw new Error(`Kein Ordner: ${akt}`);
			try {
				await this.vault.createFolder(akt);
			} catch (e) {
				if (!(this.vault.getAbstractFileByPath(akt) instanceof TFolder)) throw e;
			}
		}
	}

	folders(p: string): string[] {
		const f = this.get(p);
		if (!(f instanceof TFolder)) return [];
		return f.children.filter((c) => c instanceof TFolder).map((c) => c.name);
	}

	mdFiles(p: string): string[] {
		const pre = this.np(p);
		return this.vault.getMarkdownFiles().map((f) => f.path).filter((x) => !pre || x.startsWith(pre + "/"));
	}

	mtime(p: string): number {
		const f = this.get(p);
		return f instanceof TFile ? f.stat.mtime : Date.now();
	}
}
