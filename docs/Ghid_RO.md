# ◆ ICT-Techniker – Ghid de utilizare

[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · **Română** · [← Acasă](../README_EN.md)

ICT-Techniker este un plugin Obsidian pentru **managementul proiectelor direct în vault**. Proiectele, sarcinile, procesele-verbale, deciziile, riscurile, ședințele periodice și echipa sunt salvate ca fișiere Markdown obișnuite. Vizualizarea se deschide ca filă în Obsidian, atât pe computer, cât și pe iPhone, iPad și Android.

- Rulează complet local. Nu se trimit date pe internet.
- Puteți continua oricând să lucrați direct în notițe. Orice modificare apare imediat în vizualizare.
- Interfață, șabloane și nume de dosare în germană, engleză, franceză, italiană, spaniolă și română.

## 1. Instalare

Ghidul detaliat pentru macOS și Windows, cu verificarea sistemului, actualizare și dezinstalare, se află în **[INSTALLATION_EN.md](../INSTALLATION_EN.md)** (engleză) și **[INSTALLATION.md](../INSTALLATION.md)** (germană). Pe scurt:

1. Dezarhivați [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip).
2. macOS: `ICT-Techniker-installieren-Mac.command` (clic dreapta → Deschide) · Windows: dublu clic pe `ICT-Techniker-installieren-Windows.bat`.
3. Alegeți vault-ul, reîncărcați Obsidian și activați ICT-Techniker în **Setări → Pluginuri ale comunității**.

## 2. Primii pași

1. Faceți clic pe **pictograma servietei** din bara din stânga. Se deschide vizualizarea **Azi**.
2. **Setări → ICT-Techniker**: alegeți limba și, dacă e nevoie, adaptați numele dosarelor.
3. **Echipă**: înregistrați membrii cu nume și inițiale.
4. **Proiecte**: creați primul proiect. Se creează structura de dosare de mai jos.
5. Creați **sarcini** și documente de proiect în **Documente**.
6. Pentru ședințele regulate, creați o serie de **Ședințe periodice**.

## 3. Zonele vizualizării

| Zonă | Rol |
|---|---|
| **Azi** | Indicatori, sarcinile de azi și cele întârziate, ce urmează, notițe modificate recent, sarcină nouă. |
| **Sarcini** | Toate sarcinile pe grupe, filtru pe proiect, finalizate cu un clic, schimbarea stării, amânare „+1 zi”. |
| **Proiecte** | Crearea proiectelor cu structură fixă, completarea proiectelor incomplete. |
| **Documente** | Documente de proiect din șabloane. Ajung în dosarul potrivit al proiectului și se deschid imediat. |
| **Din șablon** | Notiță nouă din orice șablon din dosarul de șabloane, inclusiv proprii, în orice dosar de proiect. |
| **Ședințe periodice** | Serii de ședințe cu periodicitate, notițe de ședință și acțiuni. Fiecare ședință nouă preia acțiunile deschise. |
| **Echipă** | Fișe de persoane cu rol, contact, înlocuitor și sarcinile deschise ale fiecăruia. |
| **Căutare** | Căutare în text complet în tot vault-ul. |

În dreapta sus în vizualizare: limba, **Actualizează acum** și rotița pentru setări. Fiecare titlu este un link care deschide notița; cu **⌘/Ctrl** într-o filă nouă, la trecerea mouse-ului apare o previzualizare.

## 4. Comenzi

În paleta de comenzi (**⌘ + P** sau **Ctrl + P**) sub *ICT-Techniker*. Fiecărei comenzi i se poate atribui o tastă în **Setări → Taste rapide**.

| Comandă | Efect |
|---|---|
| Azi, Sarcini, Proiecte, Documente, Din șablon, Ședințe periodice, Echipă, Căutare | deschide vizualizarea pe această pagină |
| Sarcină nouă, Creează un proiect nou, Document nou, Notiță nouă din șablon, Ședință nouă, Acțiune nouă, Membru nou al echipei | deschide formularul corespunzător |
| Marchează ca finalizată | bifează notița de sarcină **deschisă în acel moment** (sau o redeschide) |
| Mută începutul/sfârșitul pe mâine | amână cu o zi notița de sarcină deschisă |
| Actualizează acum | recitește vault-ul și scrie rezumatul zilei |

## 5. Dosare în vault

| Dosar | Conținut |
|---|---|
| `Proiecte/` | Un subdosar pentru fiecare proiect (structura mai jos) |
| `Sarcini/` | Sarcini fără proiect |
| `Notite/` | Documente fără proiect |
| `_Sabloane/` | Șabloane, editabile în Obsidian |
| `Planificator/` | Rezumatul zilei și arhiva (automat) |
| `Echipa/` | O notiță pentru fiecare membru |
| `Sedinte/` | Un subdosar pentru fiecare serie, cu ședințe și acțiuni |

## 6. Structura proiectului

Fiecare proiect primește o notiță de prezentare `_Proiect_<Nume>.md` (obiective, jaloane, sarcini deschise) și aceste subdosare, fiecare cu un fișier `readme`:

| Dosar | Conținut |
|---|---|
| `01_Mandat_si_Contracte/` | Mandatul proiectului, oferte, contracte, comenzi și acte adiționale. |
| `02_Parti_interesate/` | Sponsor, persoane de contact, roluri, escaladare și comunicare. |
| `03_Planificare/` | Planul proiectului, jaloane, resurse, buget și decizii. |
| `04_Implementare/` | Livrabile, concepte, documentație tehnică și teste. |
| `05_Riscuri_si_Modificari/` | Riscuri, puncte deschise și cereri de modificare. |
| `06_Raportare/` | Rapoarte de stare, indicatori și comitet de coordonare. |
| `07_Procese-verbale/` | Procese-verbale, ședințe periodice și corespondență importantă. |
| `08_Inchidere/` | Recepție, predare către operare și lecții învățate. |

„Completează toate proiectele” adaugă dosarele lipsă la proiectele existente. Nu se suprascrie niciodată nimic.

## 7. Documente de proiect

| Document | Dosar | Nume fișier |
|---|---|---|
| **Proces-verbal** | `07_Procese-verbale/` | `YYYY-MM-DD_PV_….md` |
| **Decizie** | `03_Planificare/` | `Decizie_YYYY-MM-DD_….md` |
| **Risc** | `05_Riscuri_si_Modificari/` | `Risc_….md` |
| **Cerere de modificare** | `05_Riscuri_si_Modificari/` | `Modificare_YYYY-MM-DD_….md` |
| **Parte interesată / contact** | `02_Parti_interesate/` | `Parte_interesata_….md` |
| **Raport de stare** | `06_Raportare/` | `Raport_YYYY-MM_….md` |
| **Închiderea proiectului** | `08_Inchidere/` | `Inchidere_….md` |

Creați și câte o sarcină pentru fiecare acțiune dintr-un proces-verbal, ca să apară la Azi și în echipă.

## 8. Formatul sarcinilor

```markdown
---
typ: task
titel: Pregătirea kick-off-ului
projekt: Migrare M365
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # numele sau inițialele unui membru al echipei
---
- [ ] Pasul 1
- [x] Pasul 2
```

- **Azi**: început ≤ azi ≤ sfârșit · **Întârziată**: sfârșit < azi · **Planificată**: început > azi.
- Dacă lipsește `status`, o sarcină este considerată finalizată când toate căsuțele sunt bifate.
- Numele câmpurilor din frontmatter (`typ`, `titel`, `ende` = sfârșit, `verantwortlich` = responsabil …) sunt aceleași în toate limbile. Astfel ICT-Techniker poate citi orice vault, chiar și după schimbarea limbii.

## 9. Rezumatul zilei

În fiecare zi la ora setată (implicit 04:00), pluginul scrie rezumatul zilei în `Planificator/Azi.md`, plus o arhivă pe zi în `Planificator/Arhiva/`. Astfel vedeți rezumatul și ca notiță, și pe telefon. Pluginul lucrează cât timp Obsidian este deschis; dacă Obsidian era închis la ora respectivă, rularea este recuperată la următoarea pornire. **Actualizează acum** scrie rezumatul imediat.

Dacă rezumatul trebuie creat și când Obsidian este închis, se ocupă de aceasta agentul de fundal (secțiunea 13).

## 10. Schimbarea limbii

În dreapta sus în vizualizare sau în **Setări → ICT-Techniker**. Interfața se schimbă imediat. Șabloanele noi sunt create în limba aleasă. Într-un vault fără proiecte se adaptează și numele dosarelor și structura proiectului. Dosarele și notițele existente nu sunt niciodată redenumite. Numele comenzilor se schimbă după repornirea Obsidian.

## 11. Adaptarea șabloanelor

Toate șabloanele se află în dosarul de șabloane al vault-ului și pot fi editate în Obsidian. Substituenți: `{{title}}`, `{{date}}`, `{{projekt}}`. Cu `zielordner: 03_…` în frontmatter-ul unui șablon propriu stabiliți dosarul preselectat. Șabloanele standard șterse sunt recreate la următoarea sincronizare.

## 12. Opțional: Dataview

Prezentările de proiect conțin o interogare Dataview a sarcinilor deschise. Pentru aceasta, activați în Obsidian pluginul comunității **Dataview**. ICT-Techniker în sine nu are nevoie de el.

## 13. Opțional: agentul de fundal

Agentul de fundal (Python) scrie rezumatul zilei chiar și când Obsidian este închis și oferă aceeași interfață în browser la `http://127.0.0.1:5055`. Folosește exact aceleași fișiere ca pluginul. Cât timp agentul rulează, dezactivați **Rezumatul zilei** în plugin. Instalare: [INSTALLATION_EN.md, secțiunea 8](../INSTALLATION_EN.md#8-optional-background-agent).

Linia de comandă a agentului: `python agent.py sync` · `python agent.py heute` (azi) · `python agent.py projekt "Nume"` · `python agent.py info`

## 14. Rezolvarea problemelor

| Problemă | Soluție |
|---|---|
| Lipsesc notițe noi din vizualizare | Faceți clic pe **Actualizează acum**. Verificați numele fișierului `Task_…` sau câmpul `typ:`. |
| O sarcină nu apare la un membru | În `verantwortlich` folosiți numele complet sau inițialele din echipă; separați mai mulți cu virgulă. |
| Un proiect lipsește din listă | Dosarul proiectului trebuie să fie direct în dosarul de proiecte și să nu înceapă cu `_` sau `.`. |
| Formularul nu reacționează | Completați câmpul obligatoriu (chenar roșu). Mesajele de eroare apar în dreapta sus. |
| Rezumatul zilei este scris de două ori | Îl scriu și pluginul, și agentul: dezactivați **Rezumatul zilei** în plugin. |

Probleme de instalare: [INSTALLATION_EN.md, secțiunea 11](../INSTALLATION_EN.md#11-troubleshooting).

---
[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · [Français](Guide_FR.md) · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · **Română** · [Toate limbile](README.md)
