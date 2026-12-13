# ◆ ICT-Techniker – Guida

[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · **Italiano** · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [← Home](../README_EN.md)

ICT-Techniker è un plugin di Obsidian per la **gestione dei progetti direttamente nel vault**. Progetti, attività, verbali, decisioni, rischi, riunioni periodiche e team vengono salvati come normali file Markdown. La vista si apre come scheda in Obsidian, sul computer come su iPhone, iPad e Android.

- Funziona interamente in locale. Nessun dato viene inviato in Internet.
- Potete continuare a lavorare direttamente nelle note in qualsiasi momento. Ogni modifica compare subito nella vista.
- Interfaccia, modelli e nomi delle cartelle in tedesco, inglese, francese, italiano, spagnolo e rumeno.

## 1. Installazione

La guida dettagliata per macOS e Windows, con verifica del sistema, aggiornamento e disinstallazione, si trova in **[INSTALLATION_EN.md](../INSTALLATION_EN.md)** (inglese) e **[INSTALLATION.md](../INSTALLATION.md)** (tedesco). In breve:

1. Estrarre [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip).
2. macOS: `ICT-Techniker-installieren-Mac.command` (clic destro → Apri) · Windows: doppio clic su `ICT-Techniker-installieren-Windows.bat`.
3. Scegliere il vault, ricaricare Obsidian, attivare ICT-Techniker in **Impostazioni → Plugin della community**.

## 2. Primi passi

1. Fare clic sull'**icona della valigetta** nella barra laterale sinistra. Si apre la vista **Oggi**.
2. **Impostazioni → ICT-Techniker**: scegliere la lingua, adattare i nomi delle cartelle se necessario.
3. **Team**: registrare i membri con nome e sigla.
4. **Progetti**: creare il primo progetto. Viene creata la struttura di cartelle qui sotto.
5. Creare **attività** e documenti di progetto in **Documenti**.
6. Per le riunioni regolari creare una serie di **Riunioni periodiche**.

## 3. Aree della vista

| Area | Scopo |
|---|---|
| **Oggi** | Indicatori, attività di oggi e scadute, in arrivo, note modificate di recente, nuova attività. |
| **Attività** | Tutte le attività per gruppo, filtro per progetto, completate con un clic, cambio di stato, rinvio «+1 giorno». |
| **Progetti** | Creare progetti con struttura fissa, completare i progetti incompleti. |
| **Documenti** | Documenti di progetto da modelli. Finiscono nella cartella giusta del progetto e si aprono subito. |
| **Da modello** | Nuova nota da qualsiasi modello della cartella dei modelli, anche personale, in una cartella di progetto a scelta. |
| **Riunioni periodiche** | Serie di riunioni con periodicità, note di seduta e azioni. Ogni nuova seduta riporta le azioni aperte. |
| **Team** | Schede delle persone con ruolo, contatto, sostituto e attività aperte di ciascuno. |
| **Ricerca** | Ricerca a testo completo in tutto il vault. |

In alto a destra nella vista: lingua, **Aggiorna ora** e l'ingranaggio per le impostazioni. Ogni titolo è un link che apre la nota; con **⌘/Ctrl** in una nuova scheda, passando il mouse compare un'anteprima.

## 4. Comandi

Nella tavolozza dei comandi (**⌘ + P** o **Ctrl + P**) sotto *ICT-Techniker*. A ogni comando si può assegnare un tasto in **Impostazioni → Tasti di scelta rapida**.

| Comando | Effetto |
|---|---|
| Oggi, Attività, Progetti, Documenti, Da modello, Riunioni periodiche, Team, Ricerca | apre la vista su questa pagina |
| Nuova attività, Crea nuovo progetto, Nuovo documento, Nuova nota da modello, Nuova riunione, Nuova azione, Nuovo membro del team | apre il modulo corrispondente |
| Segna come completata | spunta la nota di attività **attualmente aperta** (o la riapre) |
| Sposta inizio/fine a domani | sposta di un giorno la nota di attività aperta |
| Aggiorna ora | rilegge il vault e scrive il riepilogo del giorno |

## 5. Cartelle nel vault

| Cartella | Contenuto |
|---|---|
| `Progetti/` | Una sottocartella per progetto (struttura qui sotto) |
| `Attivita/` | Attività senza progetto |
| `Note/` | Documenti senza progetto |
| `_Modelli/` | Modelli, modificabili in Obsidian |
| `Agenda/` | Riepilogo del giorno e archivio (automatico) |
| `Team/` | Una nota per membro del team |
| `Riunioni/` | Una sottocartella per serie con riunioni e azioni |

## 6. Struttura del progetto

Ogni progetto riceve una nota di panoramica `_Progetto_<Nome>.md` (obiettivi, milestone, attività aperte) e queste sottocartelle, ciascuna con un file `readme`:

| Cartella | Contenuto |
|---|---|
| `01_Mandato_e_Contratti/` | Mandato di progetto, offerte, contratti, ordini e aggiunte. |
| `02_Stakeholder/` | Committente, referenti, ruoli, escalation e comunicazione. |
| `03_Pianificazione/` | Piano di progetto, milestone, risorse, budget e decisioni. |
| `04_Esecuzione/` | Risultati, concetti, documentazione tecnica e test. |
| `05_Rischi_e_Modifiche/` | Rischi, punti aperti e richieste di modifica. |
| `06_Reporting/` | Rapporti di stato, indicatori e comitato direttivo. |
| `07_Verbali/` | Verbali, riunioni periodiche e corrispondenza importante. |
| `08_Chiusura/` | Collaudo, passaggio all'esercizio e lezioni apprese. |

«Completa tutti i progetti» aggiunge le cartelle mancanti ai progetti esistenti. Non viene mai sovrascritto nulla.

## 7. Documenti di progetto

| Documento | Cartella | Nome file |
|---|---|---|
| **Verbale** | `07_Verbali/` | `YYYY-MM-DD_Verbale_….md` |
| **Decisione** | `03_Pianificazione/` | `Decisione_YYYY-MM-DD_….md` |
| **Rischio** | `05_Rischi_e_Modifiche/` | `Rischio_….md` |
| **Richiesta di modifica** | `05_Rischi_e_Modifiche/` | `Modifica_YYYY-MM-DD_….md` |
| **Stakeholder / contatto** | `02_Stakeholder/` | `Stakeholder_….md` |
| **Rapporto di stato** | `06_Reporting/` | `Rapporto_YYYY-MM_….md` |
| **Chiusura del progetto** | `08_Chiusura/` | `Chiusura_….md` |

Create anche un'attività per ogni azione di un verbale, così compare in Oggi e nel team.

## 8. Formato delle attività

```markdown
---
typ: task
titel: Preparare il kick-off
projekt: Migrazione M365
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # nome o sigla di un membro del team
---
- [ ] Passo 1
- [x] Passo 2
```

- **Oggi**: inizio ≤ oggi ≤ fine · **Scaduta**: fine < oggi · **Pianificata**: inizio > oggi.
- Senza `status`, un'attività è considerata completata quando tutte le caselle sono spuntate.
- I nomi dei campi del frontmatter (`typ`, `titel`, `ende` = fine, `verantwortlich` = responsabile …) sono uguali in tutte le lingue. Così ICT-Techniker legge qualsiasi vault, anche dopo un cambio di lingua.

## 9. Riepilogo del giorno

Ogni giorno all'ora impostata (predefinita 04:00) il plugin scrive il riepilogo del giorno in `Agenda/Oggi.md`, più un archivio giornaliero in `Agenda/Archivio/`. Il riepilogo è quindi visibile anche come nota e sul telefono. Il plugin lavora finché Obsidian è aperto; se a quell'ora Obsidian era chiuso, l'esecuzione viene recuperata all'avvio successivo. **Aggiorna ora** scrive subito il riepilogo.

Se il riepilogo deve essere creato anche con Obsidian chiuso, se ne occupa l'agente in background (sezione 13).

## 10. Cambiare lingua

In alto a destra nella vista oppure in **Impostazioni → ICT-Techniker**. L'interfaccia cambia subito. I nuovi modelli vengono creati nella lingua scelta. In un vault senza progetti vengono adattati anche i nomi delle cartelle e la struttura di progetto. Cartelle e note esistenti non vengono mai rinominate. I nomi dei comandi cambiano dopo il riavvio di Obsidian.

## 11. Personalizzare i modelli

Tutti i modelli si trovano nella cartella dei modelli del vault e si possono modificare in Obsidian. Segnaposto: `{{title}}`, `{{date}}`, `{{projekt}}`. Con `zielordner: 03_…` nel frontmatter di un modello personalizzato definite la cartella preselezionata. I modelli standard eliminati vengono ricreati alla sincronizzazione successiva.

## 12. Facoltativo: Dataview

Le panoramiche dei progetti contengono una query Dataview delle attività aperte. Per usarla attivare in Obsidian il plugin della community **Dataview**. ICT-Techniker stesso non ne ha bisogno.

## 13. Facoltativo: agente in background

L'agente in background (Python) scrive il riepilogo del giorno anche quando Obsidian è chiuso e offre la stessa interfaccia nel browser su `http://127.0.0.1:5055`. Usa esattamente gli stessi file del plugin. Quando l'agente è attivo, disattivare **Riepilogo del giorno** nel plugin. Installazione: [INSTALLATION_EN.md, sezione 8](../INSTALLATION_EN.md#8-optional-background-agent).

Riga di comando dell'agente: `python agent.py sync` · `python agent.py heute` (oggi) · `python agent.py projekt "Nome"` · `python agent.py info`

## 14. Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| Nuove note mancano nella vista | Fare clic su **Aggiorna ora**. Verificare il nome file `Task_…` o il campo `typ:`. |
| L'attività non compare presso un membro | In `verantwortlich` usare il nome completo o la sigla del team; separare più nomi con virgole. |
| Un progetto manca nell'elenco | La cartella del progetto deve trovarsi direttamente nella cartella dei progetti e non iniziare con `_` o `.`. |
| Il modulo non reagisce | Compilare il campo obbligatorio (bordo rosso). I messaggi di errore compaiono in alto a destra. |
| Il riepilogo viene scritto due volte | Lo scrivono sia il plugin sia l'agente: disattivare **Riepilogo del giorno** nel plugin. |

Problemi di installazione: [INSTALLATION_EN.md, sezione 11](../INSTALLATION_EN.md#11-troubleshooting).

---
[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · **Italiano** · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [Tutte le lingue](README.md)
