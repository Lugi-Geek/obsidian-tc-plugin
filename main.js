/* ICT-Techniker – gebaut mit esbuild. Quellcode: https://github.com/Lugi-Geek/obsidian-tc-plugin */
"use strict";var ge=Object.defineProperty;var Me=Object.getOwnPropertyDescriptor;var Le=Object.getOwnPropertyNames;var $e=Object.prototype.hasOwnProperty;var Ie=(d,n)=>{for(var e in n)ge(d,e,{get:n[e],enumerable:!0})},Oe=(d,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of Le(n))!$e.call(d,i)&&i!==e&&ge(d,i,{get:()=>n[i],enumerable:!(t=Me(n,i))||t.enumerable});return d};var Fe=d=>Oe(ge({},"__esModule",{value:!0}),d);var Ke={};Ie(Ke,{default:()=>pe});module.exports=Fe(Ke);var w=require("obsidian");var xe={standard:"de",reihenfolge:["de","en","fr","it","es","ro"],sprachen:{de:{code:"de",name:"Deutsch",html_lang:"de",datumformat:"%d.%m.%Y",wochentage:["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"],ordner:{projekt_ordner:"Projekte",task_ordner:"Tasks",notiz_ordner:"Notizen",vorlagen_ordner:"_Vorlagen",planer_ordner:"Planer",team_ordner:"Team",jourfixe_ordner:"JourFixe"},projekt_praefix:"_Projekt_",pendenzen_ordner:"Pendenzen",jf_praefix:"JF_",planer:{datei:"Heute",archiv:"Archiv",praefix:"Tagesuebersicht_"},struktur:[{rolle:"auftrag",name:"01_Auftrag_und_Vertraege",zweck:"Projektauftrag, Angebote, Vertr\xE4ge, Bestellungen und Nachtr\xE4ge."},{rolle:"stakeholder",name:"02_Stakeholder",zweck:"Auftraggeber, Ansprechpartner, Rollen, Eskalation und Kommunikation."},{rolle:"planung",name:"03_Planung",zweck:"Projektplan, Meilensteine, Ressourcen, Budget und Entscheidungen."},{rolle:"umsetzung",name:"04_Umsetzung",zweck:"Arbeitsergebnisse, Konzepte, technische Dokumentation und Tests."},{rolle:"risiken",name:"05_Risiken_und_Changes",zweck:"Risiken, offene Punkte und \xC4nderungsantr\xE4ge (Changes)."},{rolle:"reporting",name:"06_Reporting",zweck:"Statusberichte, Kennzahlen und Lenkungsausschuss."},{rolle:"protokolle",name:"07_Protokolle",zweck:"Sitzungsprotokolle, Jour Fixe und wichtige Korrespondenz."},{rolle:"abschluss",name:"08_Abschluss",zweck:"Abnahme, \xDCbergabe in den Betrieb und Lessons Learned."}],vorlagen:{task:{label:"Task",datei:"Vorlage_Task.md",dateiname:"Task_{titel_}"},meeting:{label:"Sitzungsprotokoll",datei:"Vorlage_Protokoll.md",dateiname:"{date}_Protokoll_{titel_}"},entscheidung:{label:"Entscheidung",datei:"Vorlage_Entscheidung.md",dateiname:"Entscheidung_{date}_{titel_}"},risiko:{label:"Risiko",datei:"Vorlage_Risiko.md",dateiname:"Risiko_{titel_}"},change:{label:"\xC4nderungsantrag (Change)",datei:"Vorlage_Change.md",dateiname:"Change_{date}_{titel_}"},kontakt:{label:"Stakeholder / Kontakt",datei:"Vorlage_Stakeholder.md",dateiname:"Stakeholder_{titel_}"},report:{label:"Statusbericht",datei:"Vorlage_Statusbericht.md",dateiname:"Statusbericht_{monat}_{titel_}"},abschluss:{label:"Projektabschluss",datei:"Vorlage_Projektabschluss.md",dateiname:"Projektabschluss_{titel_}"},person:{label:"Teammitglied",datei:"Vorlage_Teammitglied.md",dateiname:"{titel}"},jourfixe:{label:"Jour Fixe",datei:"Vorlage_JourFixe.md",dateiname:"JF_{datum}_{serie}"}},t:{nav_heute:"Heute",nav_tasks:"Tasks",nav_projekte:"Projekte",nav_dokumentation:"Dokumentation",nav_vorlage:"Aus Vorlage",nav_jourfixe:"Jour Fixe",nav_team:"Team",nav_suche:"Suche",nav_einstellungen:"Einstellungen",jetzt_aktualisieren:"Jetzt aktualisieren",letzter_sync:"Letzter Sync",noch_kein_sync:"Noch kein Sync",auto_sync:"Auto-Sync t\xE4glich {zeit}",sync_manuell:"manuell",sync_geplant:"geplant",sprache:"Sprache",heute:"heute",ueberfaellig:"\xFCberf\xE4llig",demnaechst:"demn\xE4chst",geplant:"Geplant",ohne_datum:"Ohne Datum",erledigt:"Erledigt",offen:"offen",alle:"\u2013 alle \u2013",filtern:"Filtern",anlegen:"Anlegen",speichern:"Speichern",bis:"bis",titel:"Titel",typ:"Typ",projekt:"Projekt",start:"Start",ende:"Ende",prio:"Prio",prioritaet:"Priorit\xE4t",fortschritt:"Fortschritt",aktion:"Aktion",task:"Task",status:"Status",datum:"Datum",name:"Name",geaendert:"Ge\xE4ndert",beschreibung:"Beschreibung",verantwortlich:"Verantwortlich",faellig:"F\xE4llig",ohne_projekt:"\u2013 ohne Projekt \u2013",in_obsidian_oeffnen:"In Obsidian \xF6ffnen",zuletzt_geaendert:"Zuletzt ge\xE4ndert",name_oder_kuerzel:"Name oder K\xFCrzel",st_offen:"offen",st_in_arbeit:"in Arbeit",st_wartend:"wartend",st_erledigt:"erledigt",pr_hoch:"hoch",pr_mittel:"mittel",pr_niedrig:"niedrig",typ_task:"Task",typ_meeting:"Protokoll",typ_entscheidung:"Entscheidung",typ_risiko:"Risiko",typ_change:"Change",typ_kontakt:"Stakeholder",typ_report:"Statusbericht",typ_abschluss:"Abschluss",typ_person:"Person",typ_jourfixe:"Jour Fixe",typ_projekt:"Projekt",typ_planer:"Planer",typ_notiz:"Notiz",typ_readme:"Readme",typ_vorlage:"Vorlage",datum_platzhalter:"TT.MM.JJJJ",datum_fehler:"Bitte Datum als TT.MM.JJJJ eingeben, z.B. 24.12.2026",kalender_oeffnen:"Kalender \xF6ffnen",keine_tasks:"Keine Tasks",wieder_oeffnen:"Wieder \xF6ffnen",als_erledigt:"Als erledigt markieren",tage_ueber:"{n} T. \xFCber",heute_faellig:"heute f\xE4llig",auf_morgen:"Start/Ende auf morgen verschieben",plus_1_tag:"+1 Tag",neuer_task:"Neuer Task",bsp_task:"z.B. Kick-off vorbereiten",checkliste_zeilen:"Checkliste (eine Zeile pro Punkt)",task_anlegen:"Task anlegen",ordner_im_projekt:"Ordner im Projekt",projektordner_oben:"\u2013 Projektordner (oberste Ebene) \u2013",ordner_live:"Liste wird live aus dem Vault gelesen, auch von Hand angelegte Ordner.",hilfe_tasks:"<b>So erkennt der Agent Tasks:</b> jede Datei <code>Task_*.md</code> (oder mit <code>typ: task</code>) im ganzen Vault. Felder: <code>start</code>, <code>ende</code>, <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code>.",heutige_tasks:"Heutige Tasks",nichts_heute:"F\xFCr heute steht nichts an. \u{1F389}",demnaechst_tage:"Demn\xE4chst ({n} Tage)",nichts_geplant:"Nichts geplant.",bestehende_projekte:"Bestehende Projekte",offene_tasks:"Offene Tasks",struktur:"Struktur",projekte_unvollstaendig:"{n} Projekt(e) ohne alle Standardordner.",alle_ergaenzen:"Alle Projekte erg\xE4nzen",vollstaendig:"vollst\xE4ndig",ergaenzen:"erg\xE4nzen",ergaenzen_hilfe:"Fehlende Ordner und readme-Dateien erg\xE4nzen",dokument:"Dokument",noch_keine_projekte:"Noch keine Projekte.",neues_projekt:"Neues Projekt anlegen",projektname:"Projektname",bsp_projekt:"z.B. Migration M365 \u2013 Muster AG",kunde_optional:"Kunde / Auftraggeber (optional)",projektleitung:"Projektleitung",geplantes_ende:"Geplantes Ende",kurzbeschreibung:"Kurzbeschreibung / Ziel (optional)",projekt_anlegen:"Projekt anlegen",wird_angelegt_unter:"Wird angelegt unter",vault_root:"(Vault-Root)",uebersicht:"\xDCbersicht",p_titel:"Projekt",p_ziele:"Ziele",p_meilensteine:"Meilensteine",p_meilenstein:"Meilenstein",p_termin:"Termin",p_status:"Status",p_struktur:"Struktur",p_offene_tasks:"Offene Tasks (ben\xF6tigt Community-Plugin Dataview)",r_zweck:"Zweck dieses Ordners",r_inhalt:"Inhalt / \xDCbersicht",r_hinweise:"Hinweise",hilfe_dokumentation:"Projektdokumente aus Vorlagen. Mit Projekt landen sie automatisch im passenden Unterordner. Die Vorlagen liegen in {ordner}/ und k\xF6nnen in Obsidian angepasst werden.",neues_dokument:"Neues Dokument",hilfe_aktionspunkte:"Tipp: Aktionspunkte aus Protokollen zus\xE4tzlich als Task anlegen, dann erscheinen sie unter Heute und beim Teammitglied.",vorlage_titel:"Aus Vorlage anlegen",hilfe_vorlage:"Erstellt aus einer Vorlage eine neue Markdown-Datei direkt im gew\xFCnschten Projekt und Ordner. Angeboten werden alle Dateien in {ordner}/, auch eigene.",vorlagen:"Vorlagen",vorlage:"Vorlage",eigene:"eigene",standardordner:"Standardordner",verwenden:"verwenden",bearbeiten:"bearbeiten",neue_notiz_vorlage:"Neue Notiz aus Vorlage",hilfe_eigene_vorlage:"Eigene Vorlage: Markdown-Datei in <code>{ordner}/</code> ablegen. Platzhalter <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> und <code>{{{{projekt}}}}</code> werden ersetzt. Mit <code>zielordner: {beispiel}</code> im Frontmatter bestimmst du den vorgew\xE4hlten Ordner.",ohne_projekt_in:"Ohne Projekt landet die Notiz in {ordner}/.",serie:"Serie",erledigte_zeigen:"erledigte Pendenzen zeigen",naechster_termin:"N\xE4chster Termin",vorbei:"vorbei",in_n_tagen:"in {n} Tagen",kein_termin:"Kein n\xE4chster Termin erfasst",n_offene_pendenzen:"{n} offene Pendenzen",n_sitzungen:"{n} Sitzungen",letzte:"Letzte",moderation:"Moderation",pendenzen:"Pendenzen",n_offen:"{n} offen",keine_pendenzen:"Keine offenen Pendenzen.",sitzungen:"Sitzungen",sitzung:"Sitzung",noch_keine_sitzungen:"Noch keine Sitzungen. Lege rechts die erste an.",neue_pendenz:"Neue Pendenz",pendenz:"Pendenz",bsp_pendenz:"z.B. Offerte einholen",faellig_bis:"F\xE4llig bis",pendenz_anlegen:"Pendenz anlegen",hilfe_pendenzen:"Pendenzen sind normale Tasks (Feld <code>jourfixe</code>). Sie erscheinen auch unter Heute, Tasks und im Team.",zuerst_sitzung:"Lege zuerst eine Sitzung an. Dabei entsteht die Serie.",neue_sitzung:"Neue Sitzung",neue_serie:"+ Neue Serie \u2026",name_neue_serie:"Name der neuen Serie",bsp_serie:"z.B. Projektteam, Lenkungsausschuss",turnus:"Turnus",tu_woechentlich:"w\xF6chentlich",tu_2wochen:"alle 2 Wochen",tu_4wochen:"alle 4 Wochen",tu_monatlich:"monatlich",tu_einmalig:"\u2013 einmalig \u2013",aus_turnus:"(leer = aus Turnus berechnen)",teilnehmende:"Teilnehmende",namen_komma:"Namen, mit Komma getrennt",traktanden_zeilen:"Traktanden (eine Zeile pro Punkt)",bsp_agenda:"Pendenzen durchgehen&#10;Projektstand&#10;Varia",sitzung_anlegen:"Sitzung anlegen",hilfe_sitzung:"Die Sitzungsnotiz enth\xE4lt automatisch die offenen Pendenzen der Serie. Ablage: <code>{ordner}/&lt;Serie&gt;/</code>",jf_pendenz:"Pendenz",jf_keine_pendenzen:"Keine offenen Pendenzen.",jf_pendenzen_durchgehen:"Pendenzen durchgehen",jf_aus_sitzung:"Aus dem Jour Fixe",vertretung:"Vertretung",n_offene_tasks:"{n} offene Tasks",n_weitere:"+ {n} weitere",noch_kein_team:"Noch keine Teammitglieder erfasst.",neues_teammitglied:"Neues Teammitglied",vorname_nachname:"Vorname Nachname",kuerzel:"K\xFCrzel",bsp_kuerzel:"z.B. MMU",rolle:"Rolle",bsp_rolle:"z.B. Projektleiter",team:"Team",standort:"Standort",email:"E-Mail",telefon:"Telefon",skills_komma:"Skills (Komma-getrennt)",bsp_skills:"Scrum, M365, Netzwerk",hilfe_team:"Tasks werden einer Person zugeordnet, wenn im Feld <code>verantwortlich</code> ihr Name oder ihr K\xFCrzel steht (mehrere getrennt mit Komma).",suche_titel:"Suche im ganzen Vault",suche_platzhalter:"Suchbegriffe (alle W\xF6rter m\xFCssen vorkommen)",suchen:"Suchen",n_treffer:"{n} Treffer",keine_treffer:"Keine Treffer.",sprache_waehlen:"Sprache der Oberfl\xE4che und neuer Vorlagen",hilfe_sprache:"In einem Vault ohne Projekte werden auch Ordnernamen und Projektstruktur an die Sprache angepasst. Bestehende Ordner und Notizen werden nie umbenannt.",vault_und_ordner:"Vault und Ordner",speichern_einlesen:"Speichern & einlesen",konfiguration:"Konfiguration",datenbank:"Datenbank",sync_protokoll:"Sync-Protokoll",geplant_offen:"Geplanter Lauf f\xFCr heute steht noch aus.",geplant_erledigt:"Geplanter Lauf f\xFCr heute erledigt.",zeitpunkt:"Zeitpunkt",art:"Art",dateien:"Dateien",cfg_vault_path:"Pfad zum Obsidian-Vault",cfg_projekt_ordner:"Ordner f\xFCr Projekte (leer = Vault-Root)",cfg_task_ordner:"Ordner f\xFCr Tasks ohne Projekt",cfg_notiz_ordner:"Ordner f\xFCr Notizen ohne Projekt",cfg_vorlagen_ordner:"Vorlagen-Ordner",cfg_planer_ordner:"Planer-Ordner (Tages\xFCbersicht + Archiv)",cfg_team_ordner:"Ordner f\xFCr Teammitglieder",cfg_jourfixe_ordner:"Jour-Fixe-Ordner",cfg_task_standard_ordner:"Standard-Ordner f\xFCr Tasks im Projekt (leer = Projektordner)",cfg_sync_zeit:"T\xE4gliche Aktualisierung (HH:MM)",cfg_demnaechst_tage:"\u201EDemn\xE4chst\u201C = n\xE4chste \u2026 Tage",pl_titel:"Tages\xFCbersicht",pl_hinweis:"Automatisch erzeugt vom Obsidian-Agent \u2013 \xC4nderungen in dieser Datei werden \xFCberschrieben.",pl_demnaechst:"Demn\xE4chst \u2013 n\xE4chste {n} Tage",pl_erledigt:"Seit gestern erledigt",m_sync_ok:"Aktualisiert: {dateien} Dateien gelesen, {heute} Tasks heute, {offen} offen ({ms} ms).",m_task_angelegt:"Task angelegt: {pfad}",m_notiz_angelegt:"Notiz angelegt: {pfad}",m_projekt_angelegt:"Projekt angelegt bzw. erg\xE4nzt: {pfad} ({n} Unterordner mit readme-Dateien)",m_projekte_ergaenzt:"{projekte} Projekte erg\xE4nzt, {ordner} Ordner neu angelegt. Bestehende Dateien wurden nicht ver\xE4ndert.",m_sitzung_angelegt:"Sitzung angelegt: {pfad}. Sie enth\xE4lt die offenen Pendenzen der Serie.",m_pendenz_angelegt:"Pendenz angelegt: {pfad}",m_person_angelegt:"Teammitglied angelegt: {pfad}",m_sprache_gesetzt:"Sprache gespeichert.",m_sprache_ordner:"Sprache gespeichert. Ordnernamen und Projektstruktur wurden an die Sprache angepasst.",m_einstellungen_ok:"Einstellungen gespeichert und Vault eingelesen.",m_einstellungen_vault_fehlt:"Gespeichert \u2013 aber der Vault-Ordner existiert nicht: {pfad}",m_vault_setzen:"Vault-Ordner nicht gefunden: {pfad} \u2013 bitte in den Einstellungen setzen.",m_vault_fehlt:"Vault nicht gefunden: {pfad}",m_pfad_ausserhalb:"Pfad liegt ausserhalb des Vaults.",m_projektname_fehlt:"Bitte einen Projektnamen eingeben.",m_titel_fehlt:"Titel fehlt.",m_ende_vor_start:"Enddatum liegt vor dem Startdatum.",m_projekt_fehlt:"Projekt '{projekt}' existiert nicht.",m_ordner_nicht_im_projekt:"Der gew\xE4hlte Ordner liegt nicht im Projekt.",m_ordner_weg:"Ordner '{ordner}' gibt es im Projekt '{projekt}' nicht (mehr). Bitte Seite neu laden.",m_status_ungueltig:"Ung\xFCltiger Status.",m_typ_unbekannt:"Unbekannter Dokumenttyp.",m_vorlage_fehlt:"Vorlage nicht gefunden. Bitte Seite neu laden.",m_name_fehlt:"Name fehlt.",m_person_existiert:"Teammitglied existiert bereits: {pfad}",m_serie_fehlt:"Bitte eine Serie w\xE4hlen oder einen neuen Namen eingeben.",m_serie_waehlen:"Bitte eine Jour-Fixe-Serie w\xE4hlen.",v_beschreibung:"Beschreibung",v_checkliste:"Checkliste",v_notizen:"Notizen",v_protokoll:"Protokoll",v_datum:"Datum",v_projekt:"Projekt",v_teilnehmende:"Teilnehmende",v_traktanden:"Traktanden",v_ergebnisse:"Besprochen / Ergebnisse",v_entscheidungen:"Entscheidungen",v_aktionspunkte:"Aktionspunkte",v_tipp_aktion:"Tipp: F\xFCr jeden Aktionspunkt im Agent einen Task anlegen \u2013 dann erscheint er in der Tages\xFCbersicht.",v_was:"Was",v_wer:"Wer",v_bis:"Bis",v_entscheidung:"Entscheidung",v_kontext:"Ausgangslage",v_kontext_hilfe:"Welche Frage ist zu entscheiden, und warum jetzt?",v_optionen:"Optionen",v_beschluss:"Beschluss",v_begruendung:"Begr\xFCndung",v_konsequenzen:"Konsequenzen",v_risiko:"Risiko",v_ursachen:"Ursachen",v_folgen:"M\xF6gliche Folgen",v_bewertung:"Bewertung",v_wahrscheinlichkeit:"Wahrscheinlichkeit",v_auswirkung:"Auswirkung",v_einstufung:"Einstufung",v_massnahmen:"Massnahmen",v_verlauf:"Verlauf",v_erfasst:"Risiko erfasst",v_change:"\xC4nderungsantrag",v_auswirkungen:"Auswirkungen",v_bereich:"Bereich",v_termine:"Termine",v_kosten:"Kosten",v_umfang:"Umfang",v_entscheid:"Entscheid",v_umsetzung:"Umsetzung",v_feld:"Feld",v_wert:"Wert",v_firma:"Firma",v_rolle:"Rolle",v_telefon:"Telefon",v_email:"E-Mail",v_einfluss:"Einfluss / Interesse",v_erwartungen:"Erwartungen",v_report:"Statusbericht",v_zusammenfassung:"Zusammenfassung",v_status:"Status",v_ampel:"Ampel",v_kommentar:"Kommentar",v_qualitaet:"Qualit\xE4t",v_erreicht:"Erreicht seit dem letzten Bericht",v_naechste_schritte:"N\xE4chste Schritte",v_risiken_probleme:"Risiken / Probleme",v_abschluss:"Projektabschluss",v_zielerreichung:"Zielerreichung",v_offene_punkte:"Offene Punkte",v_lessons:"Lessons Learned",v_uebergabe:"\xDCbergabe in den Betrieb",v_abnahme:"Abnahme",v_name:"Name",v_team:"Team",v_standort:"Standort",v_vertretung:"Vertretung",v_aufgaben:"Aufgaben & Verantwortlichkeiten",v_skills:"Skills / Zertifizierungen",v_abwesenheiten:"Abwesenheiten",v_von:"Von",v_grund:"Grund",v_moderation:"Moderation",v_naechster_termin:"N\xE4chster Termin",v_offene_pendenzen:"Offene Pendenzen (Stand vor der Sitzung)",v_diskussion:"Informationen / Diskussion",v_beschluesse:"Beschl\xFCsse",v_neue_pendenzen:"Neue Pendenzen",v_tipp_pendenz:"Neue Pendenzen im Obsidian-Agent unter Jour Fixe \u2192 Neue Pendenz erfassen. Sie erscheinen dann auch unter Tasks, Heute und im Team."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Beschreibung
{{beschreibung}}

## Checkliste
{{checkliste}}

## Notizen
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Protokoll: {{title}}
**Datum:** {{date}}  **Projekt:** {{projekt}}

## Teilnehmende
-

## Traktanden
1.

## Besprochen / Ergebnisse
-

## Entscheidungen
-

## Aktionspunkte
> Tipp: F\xFCr jeden Aktionspunkt im Agent einen Task anlegen \u2013 dann erscheint er in der Tages\xFCbersicht.

| Was | Wer | Bis |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# Entscheidung: {{title}}

## Ausgangslage
Welche Frage ist zu entscheiden, und warum jetzt?

## Optionen
1.
2.

## Beschluss

## Begr\xFCndung

## Konsequenzen
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Risiko: {{title}}

## Beschreibung

## Ursachen

## M\xF6gliche Folgen

## Bewertung
| Wahrscheinlichkeit | Auswirkung | Einstufung |
|-----|-----|-----|
|     |     |     |

## Massnahmen
- [ ]

## Verlauf
- {{date}} \u2013 Risiko erfasst
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# \xC4nderungsantrag: {{title}}

## Beschreibung

## Begr\xFCndung

## Auswirkungen
| Bereich | Auswirkung |
|-----|-----|
| Termine | |
| Kosten | |
| Umfang | |

## Entscheid

## Umsetzung
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| Feld | Wert |
|------|------|
| Firma | |
| Rolle | |
| Telefon | |
| E-Mail | |
| Einfluss / Interesse | |

## Erwartungen

## Notizen
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Statusbericht: {{title}}

## Zusammenfassung

## Status
| Bereich | Ampel | Kommentar |
|-----|-----|-----|
| Termine | | |
| Kosten | | |
| Umfang | | |
| Qualit\xE4t | | |

## Erreicht seit dem letzten Bericht

## N\xE4chste Schritte

## Risiken / Probleme
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# Projektabschluss: {{title}}

## Zielerreichung

## Offene Punkte
- [ ]

## Lessons Learned
-

## \xDCbergabe in den Betrieb

## Abnahme
| Rolle | Name | Datum |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| Feld | Wert |
|------|------|
| Rolle | {{rolle}} |
| Team | {{team}} |
| E-Mail | {{email}} |
| Telefon | {{telefon}} |
| Standort | {{standort}} |
| Vertretung | {{vertretung}} |

## Aufgaben & Verantwortlichkeiten
-

## Skills / Zertifizierungen
{{skills}}

## Abwesenheiten
| Von | Bis | Grund |
|-----|-----|-------|
|     |     |       |

## Notizen
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Datum:** {{datum}} \xB7 **Moderation:** {{moderation}} \xB7 **N\xE4chster Termin:** {{naechster_termin}}
**Teilnehmende:** {{teilnehmer}}

## Traktanden
{{agenda}}

## Offene Pendenzen (Stand vor der Sitzung)
{{pendenzen}}

## Informationen / Diskussion
-

## Beschl\xFCsse
-

## Neue Pendenzen
> Neue Pendenzen im Obsidian-Agent unter Jour Fixe \u2192 Neue Pendenz erfassen. Sie erscheinen dann auch unter Tasks, Heute und im Team.
`}},en:{code:"en",name:"English",html_lang:"en",datumformat:"%d/%m/%Y",wochentage:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],ordner:{projekt_ordner:"Projects",task_ordner:"Tasks",notiz_ordner:"Notes",vorlagen_ordner:"_Templates",planer_ordner:"Planner",team_ordner:"Team",jourfixe_ordner:"Recurring_Meetings"},projekt_praefix:"_Project_",pendenzen_ordner:"Action_Items",jf_praefix:"RM_",planer:{datei:"Today",archiv:"Archive",praefix:"Daily_Overview_"},struktur:[{rolle:"auftrag",name:"01_Mandate_and_Contracts",zweck:"Project mandate, quotes, contracts, purchase orders and amendments."},{rolle:"stakeholder",name:"02_Stakeholders",zweck:"Sponsor, contacts, roles, escalation and communication."},{rolle:"planung",name:"03_Planning",zweck:"Project plan, milestones, resources, budget and decisions."},{rolle:"umsetzung",name:"04_Execution",zweck:"Deliverables, concepts, technical documentation and tests."},{rolle:"risiken",name:"05_Risks_and_Changes",zweck:"Risks, open issues and change requests."},{rolle:"reporting",name:"06_Reporting",zweck:"Status reports, key figures and steering committee."},{rolle:"protokolle",name:"07_Minutes",zweck:"Meeting minutes, recurring meetings and important correspondence."},{rolle:"abschluss",name:"08_Closure",zweck:"Acceptance, handover to operations and lessons learned."}],vorlagen:{task:{label:"Task",datei:"Template_Task.md",dateiname:"Task_{titel_}"},meeting:{label:"Meeting minutes",datei:"Template_Minutes.md",dateiname:"{date}_Minutes_{titel_}"},entscheidung:{label:"Decision",datei:"Template_Decision.md",dateiname:"Decision_{date}_{titel_}"},risiko:{label:"Risk",datei:"Template_Risk.md",dateiname:"Risk_{titel_}"},change:{label:"Change request",datei:"Template_Change_Request.md",dateiname:"Change_{date}_{titel_}"},kontakt:{label:"Stakeholder / contact",datei:"Template_Stakeholder.md",dateiname:"Stakeholder_{titel_}"},report:{label:"Status report",datei:"Template_Status_Report.md",dateiname:"Status_Report_{monat}_{titel_}"},abschluss:{label:"Project closure",datei:"Template_Project_Closure.md",dateiname:"Project_Closure_{titel_}"},person:{label:"Team member",datei:"Template_Team_Member.md",dateiname:"{titel}"},jourfixe:{label:"Recurring meeting",datei:"Template_Recurring_Meeting.md",dateiname:"RM_{datum}_{serie}"}},t:{nav_heute:"Today",nav_tasks:"Tasks",nav_projekte:"Projects",nav_dokumentation:"Documents",nav_vorlage:"From template",nav_jourfixe:"Recurring meetings",nav_team:"Team",nav_suche:"Search",nav_einstellungen:"Settings",jetzt_aktualisieren:"Refresh now",letzter_sync:"Last sync",noch_kein_sync:"No sync yet",auto_sync:"Auto-sync daily at {zeit}",sync_manuell:"manual",sync_geplant:"scheduled",sprache:"Language",heute:"today",ueberfaellig:"overdue",demnaechst:"upcoming",geplant:"Planned",ohne_datum:"No date",erledigt:"Done",offen:"open",alle:"\u2013 all \u2013",filtern:"Filter",anlegen:"Create",speichern:"Save",bis:"by",titel:"Title",typ:"Type",projekt:"Project",start:"Start",ende:"End",prio:"Prio",prioritaet:"Priority",fortschritt:"Progress",aktion:"Action",task:"Task",status:"Status",datum:"Date",name:"Name",geaendert:"Modified",beschreibung:"Description",verantwortlich:"Owner",faellig:"Due",ohne_projekt:"\u2013 no project \u2013",in_obsidian_oeffnen:"Open in Obsidian",zuletzt_geaendert:"Recently modified",name_oder_kuerzel:"Name or initials",st_offen:"open",st_in_arbeit:"in progress",st_wartend:"waiting",st_erledigt:"done",pr_hoch:"high",pr_mittel:"medium",pr_niedrig:"low",typ_task:"Task",typ_meeting:"Minutes",typ_entscheidung:"Decision",typ_risiko:"Risk",typ_change:"Change",typ_kontakt:"Stakeholder",typ_report:"Status report",typ_abschluss:"Closure",typ_person:"Person",typ_jourfixe:"Recurring meeting",typ_projekt:"Project",typ_planer:"Planner",typ_notiz:"Note",typ_readme:"Readme",typ_vorlage:"Template",datum_platzhalter:"DD/MM/YYYY",datum_fehler:"Please enter the date as DD/MM/YYYY, e.g. 24/12/2026",kalender_oeffnen:"Open calendar",keine_tasks:"No tasks",wieder_oeffnen:"Reopen",als_erledigt:"Mark as done",tage_ueber:"{n} d overdue",heute_faellig:"due today",auf_morgen:"Move start/end to tomorrow",plus_1_tag:"+1 day",neuer_task:"New task",bsp_task:"e.g. Prepare kick-off",checkliste_zeilen:"Checklist (one line per item)",task_anlegen:"Create task",ordner_im_projekt:"Folder in project",projektordner_oben:"\u2013 Project folder (top level) \u2013",ordner_live:"The list is read live from the vault, including folders created by hand.",hilfe_tasks:"<b>How the agent finds tasks:</b> every file <code>Task_*.md</code> (or with <code>typ: task</code>) anywhere in the vault. Fields: <code>start</code>, <code>ende</code> (end), <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code> (owner).",heutige_tasks:"Today's tasks",nichts_heute:"Nothing due today. \u{1F389}",demnaechst_tage:"Upcoming ({n} days)",nichts_geplant:"Nothing planned.",bestehende_projekte:"Existing projects",offene_tasks:"Open tasks",struktur:"Structure",projekte_unvollstaendig:"{n} project(s) without all standard folders.",alle_ergaenzen:"Complete all projects",vollstaendig:"complete",ergaenzen:"complete",ergaenzen_hilfe:"Add missing folders and readme files",dokument:"Document",noch_keine_projekte:"No projects yet.",neues_projekt:"Create new project",projektname:"Project name",bsp_projekt:"e.g. M365 migration \u2013 Sample Ltd",kunde_optional:"Client / sponsor (optional)",projektleitung:"Project manager",geplantes_ende:"Planned end",kurzbeschreibung:"Short description / goal (optional)",projekt_anlegen:"Create project",wird_angelegt_unter:"Will be created in",vault_root:"(vault root)",uebersicht:"overview",p_titel:"Project",p_ziele:"Goals",p_meilensteine:"Milestones",p_meilenstein:"Milestone",p_termin:"Date",p_status:"Status",p_struktur:"Structure",p_offene_tasks:"Open tasks (requires the Dataview community plugin)",r_zweck:"Purpose of this folder",r_inhalt:"Contents / overview",r_hinweise:"Notes",hilfe_dokumentation:"Project documents from templates. With a project they are placed in the matching subfolder automatically. The templates are in {ordner}/ and can be edited in Obsidian.",neues_dokument:"New document",hilfe_aktionspunkte:"Tip: also create action items from minutes as tasks, so they appear under Today and with the team member.",vorlage_titel:"Create from template",hilfe_vorlage:"Creates a new Markdown file from a template directly in the chosen project and folder. All files in {ordner}/ are offered, including your own.",vorlagen:"Templates",vorlage:"Template",eigene:"custom",standardordner:"default folder",verwenden:"use",bearbeiten:"edit",neue_notiz_vorlage:"New note from template",hilfe_eigene_vorlage:"Custom template: place a Markdown file in <code>{ordner}/</code>. The placeholders <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> and <code>{{{{projekt}}}}</code> are replaced. Set <code>zielordner: {beispiel}</code> in the frontmatter to preselect the folder.",ohne_projekt_in:"Without a project the note is placed in {ordner}/.",serie:"Series",erledigte_zeigen:"show completed action items",naechster_termin:"Next meeting",vorbei:"past",in_n_tagen:"in {n} days",kein_termin:"No next meeting set",n_offene_pendenzen:"{n} open action items",n_sitzungen:"{n} meetings",letzte:"Last",moderation:"Chair",pendenzen:"Action items",n_offen:"{n} open",keine_pendenzen:"No open action items.",sitzungen:"Meetings",sitzung:"Meeting",noch_keine_sitzungen:"No meetings yet. Create the first one on the right.",neue_pendenz:"New action item",pendenz:"Action item",bsp_pendenz:"e.g. Request a quote",faellig_bis:"Due by",pendenz_anlegen:"Create action item",hilfe_pendenzen:"Action items are normal tasks (field <code>jourfixe</code>). They also appear under Today, Tasks and Team.",zuerst_sitzung:"Create a meeting first. This creates the series.",neue_sitzung:"New meeting",neue_serie:"+ New series \u2026",name_neue_serie:"Name of the new series",bsp_serie:"e.g. Project team, Steering committee",turnus:"Frequency",tu_woechentlich:"weekly",tu_2wochen:"every 2 weeks",tu_4wochen:"every 4 weeks",tu_monatlich:"monthly",tu_einmalig:"\u2013 one-off \u2013",aus_turnus:"(empty = calculate from frequency)",teilnehmende:"Participants",namen_komma:"Names, separated by commas",traktanden_zeilen:"Agenda (one line per item)",bsp_agenda:"Review action items&#10;Project status&#10;Any other business",sitzung_anlegen:"Create meeting",hilfe_sitzung:"The meeting note automatically lists the open action items of the series. Location: <code>{ordner}/&lt;series&gt;/</code>",jf_pendenz:"Action item",jf_keine_pendenzen:"No open action items.",jf_pendenzen_durchgehen:"Review action items",jf_aus_sitzung:"From the meeting",vertretung:"Deputy",n_offene_tasks:"{n} open tasks",n_weitere:"+ {n} more",noch_kein_team:"No team members yet.",neues_teammitglied:"New team member",vorname_nachname:"First name Last name",kuerzel:"Initials",bsp_kuerzel:"e.g. JSM",rolle:"Role",bsp_rolle:"e.g. Project manager",team:"Team",standort:"Location",email:"Email",telefon:"Phone",skills_komma:"Skills (comma-separated)",bsp_skills:"Scrum, M365, Networking",hilfe_team:"Tasks are assigned to a person when the field <code>verantwortlich</code> contains their name or initials (several separated by commas).",suche_titel:"Search the whole vault",suche_platzhalter:"Search terms (all words must appear)",suchen:"Search",n_treffer:"{n} results",keine_treffer:"No results.",sprache_waehlen:"Language of the interface and of new templates",hilfe_sprache:"In a vault without projects, folder names and the project structure are also switched to the language. Existing folders and notes are never renamed.",vault_und_ordner:"Vault and folders",speichern_einlesen:"Save & read vault",konfiguration:"Configuration",datenbank:"Database",sync_protokoll:"Sync log",geplant_offen:"Today's scheduled run is still pending.",geplant_erledigt:"Today's scheduled run is done.",zeitpunkt:"Time",art:"Type",dateien:"Files",cfg_vault_path:"Path to the Obsidian vault",cfg_projekt_ordner:"Folder for projects (empty = vault root)",cfg_task_ordner:"Folder for tasks without a project",cfg_notiz_ordner:"Folder for notes without a project",cfg_vorlagen_ordner:"Templates folder",cfg_planer_ordner:"Planner folder (daily overview + archive)",cfg_team_ordner:"Folder for team members",cfg_jourfixe_ordner:"Folder for recurring meetings",cfg_task_standard_ordner:"Default folder for tasks in a project (empty = project folder)",cfg_sync_zeit:"Daily refresh (HH:MM)",cfg_demnaechst_tage:"\u201CUpcoming\u201D = next \u2026 days",pl_titel:"Daily overview",pl_hinweis:"Generated automatically by Obsidian-Agent \u2013 changes to this file will be overwritten.",pl_demnaechst:"Upcoming \u2013 next {n} days",pl_erledigt:"Done since yesterday",m_sync_ok:"Refreshed: {dateien} files read, {heute} tasks today, {offen} open ({ms} ms).",m_task_angelegt:"Task created: {pfad}",m_notiz_angelegt:"Note created: {pfad}",m_projekt_angelegt:"Project created or completed: {pfad} ({n} subfolders with readme files)",m_projekte_ergaenzt:"{projekte} projects completed, {ordner} folders created. Existing files were not changed.",m_sitzung_angelegt:"Meeting created: {pfad}. It lists the open action items of the series.",m_pendenz_angelegt:"Action item created: {pfad}",m_person_angelegt:"Team member created: {pfad}",m_sprache_gesetzt:"Language saved.",m_sprache_ordner:"Language saved. Folder names and project structure were switched to the language.",m_einstellungen_ok:"Settings saved and vault read.",m_einstellungen_vault_fehlt:"Saved \u2013 but the vault folder does not exist: {pfad}",m_vault_setzen:"Vault folder not found: {pfad} \u2013 please set it in the settings.",m_vault_fehlt:"Vault not found: {pfad}",m_pfad_ausserhalb:"Path is outside the vault.",m_projektname_fehlt:"Please enter a project name.",m_titel_fehlt:"Title is missing.",m_ende_vor_start:"The end date is before the start date.",m_projekt_fehlt:"Project '{projekt}' does not exist.",m_ordner_nicht_im_projekt:"The selected folder is not inside the project.",m_ordner_weg:"Folder '{ordner}' no longer exists in project '{projekt}'. Please reload the page.",m_status_ungueltig:"Invalid status.",m_typ_unbekannt:"Unknown document type.",m_vorlage_fehlt:"Template not found. Please reload the page.",m_name_fehlt:"Name is missing.",m_person_existiert:"Team member already exists: {pfad}",m_serie_fehlt:"Please choose a series or enter a new name.",m_serie_waehlen:"Please choose a meeting series.",v_beschreibung:"Description",v_checkliste:"Checklist",v_notizen:"Notes",v_protokoll:"Minutes",v_datum:"Date",v_projekt:"Project",v_teilnehmende:"Participants",v_traktanden:"Agenda",v_ergebnisse:"Discussion / results",v_entscheidungen:"Decisions",v_aktionspunkte:"Action items",v_tipp_aktion:"Tip: create a task in the agent for each action item \u2013 it then appears in the daily overview.",v_was:"What",v_wer:"Who",v_bis:"By",v_entscheidung:"Decision",v_kontext:"Context",v_kontext_hilfe:"Which question needs to be decided, and why now?",v_optionen:"Options",v_beschluss:"Decision taken",v_begruendung:"Rationale",v_konsequenzen:"Consequences",v_risiko:"Risk",v_ursachen:"Causes",v_folgen:"Possible consequences",v_bewertung:"Assessment",v_wahrscheinlichkeit:"Probability",v_auswirkung:"Impact",v_einstufung:"Rating",v_massnahmen:"Mitigation",v_verlauf:"History",v_erfasst:"Risk recorded",v_change:"Change request",v_auswirkungen:"Impact",v_bereich:"Area",v_termine:"Schedule",v_kosten:"Cost",v_umfang:"Scope",v_entscheid:"Decision",v_umsetzung:"Implementation",v_feld:"Field",v_wert:"Value",v_firma:"Company",v_rolle:"Role",v_telefon:"Phone",v_email:"Email",v_einfluss:"Influence / interest",v_erwartungen:"Expectations",v_report:"Status report",v_zusammenfassung:"Summary",v_status:"Status",v_ampel:"RAG",v_kommentar:"Comment",v_qualitaet:"Quality",v_erreicht:"Achieved since the last report",v_naechste_schritte:"Next steps",v_risiken_probleme:"Risks / issues",v_abschluss:"Project closure",v_zielerreichung:"Goal achievement",v_offene_punkte:"Open items",v_lessons:"Lessons learned",v_uebergabe:"Handover to operations",v_abnahme:"Acceptance",v_name:"Name",v_team:"Team",v_standort:"Location",v_vertretung:"Deputy",v_aufgaben:"Tasks & responsibilities",v_skills:"Skills / certifications",v_abwesenheiten:"Absences",v_von:"From",v_grund:"Reason",v_moderation:"Chair",v_naechster_termin:"Next meeting",v_offene_pendenzen:"Open action items (before the meeting)",v_diskussion:"Information / discussion",v_beschluesse:"Decisions",v_neue_pendenzen:"New action items",v_tipp_pendenz:"Add new action items in Obsidian-Agent under Recurring meetings \u2192 New action item. They then also appear under Tasks, Today and Team."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Description
{{beschreibung}}

## Checklist
{{checkliste}}

## Notes
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Minutes: {{title}}
**Date:** {{date}}  **Project:** {{projekt}}

## Participants
-

## Agenda
1.

## Discussion / results
-

## Decisions
-

## Action items
> Tip: create a task in the agent for each action item \u2013 it then appears in the daily overview.

| What | Who | By |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# Decision: {{title}}

## Context
Which question needs to be decided, and why now?

## Options
1.
2.

## Decision taken

## Rationale

## Consequences
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Risk: {{title}}

## Description

## Causes

## Possible consequences

## Assessment
| Probability | Impact | Rating |
|-----|-----|-----|
|     |     |     |

## Mitigation
- [ ]

## History
- {{date}} \u2013 Risk recorded
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# Change request: {{title}}

## Description

## Rationale

## Impact
| Area | Impact |
|-----|-----|
| Schedule | |
| Cost | |
| Scope | |

## Decision

## Implementation
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| Field | Value |
|------|------|
| Company | |
| Role | |
| Phone | |
| Email | |
| Influence / interest | |

## Expectations

## Notes
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Status report: {{title}}

## Summary

## Status
| Area | RAG | Comment |
|-----|-----|-----|
| Schedule | | |
| Cost | | |
| Scope | | |
| Quality | | |

## Achieved since the last report

## Next steps

## Risks / issues
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# Project closure: {{title}}

## Goal achievement

## Open items
- [ ]

## Lessons learned
-

## Handover to operations

## Acceptance
| Role | Name | Date |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| Field | Value |
|------|------|
| Role | {{rolle}} |
| Team | {{team}} |
| Email | {{email}} |
| Phone | {{telefon}} |
| Location | {{standort}} |
| Deputy | {{vertretung}} |

## Tasks & responsibilities
-

## Skills / certifications
{{skills}}

## Absences
| From | By | Reason |
|-----|-----|-------|
|     |     |       |

## Notes
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Date:** {{datum}} \xB7 **Chair:** {{moderation}} \xB7 **Next meeting:** {{naechster_termin}}
**Participants:** {{teilnehmer}}

## Agenda
{{agenda}}

## Open action items (before the meeting)
{{pendenzen}}

## Information / discussion
-

## Decisions
-

## New action items
> Add new action items in Obsidian-Agent under Recurring meetings \u2192 New action item. They then also appear under Tasks, Today and Team.
`}},fr:{code:"fr",name:"Fran\xE7ais",html_lang:"fr",datumformat:"%d/%m/%Y",wochentage:["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],ordner:{projekt_ordner:"Projets",task_ordner:"Taches",notiz_ordner:"Notes",vorlagen_ordner:"_Modeles",planer_ordner:"Planning",team_ordner:"Equipe",jourfixe_ordner:"Reunions"},projekt_praefix:"_Projet_",pendenzen_ordner:"Actions",jf_praefix:"REU_",planer:{datei:"Aujourdhui",archiv:"Archives",praefix:"Apercu_du_jour_"},struktur:[{rolle:"auftrag",name:"01_Mandat_et_Contrats",zweck:"Mandat de projet, offres, contrats, commandes et avenants."},{rolle:"stakeholder",name:"02_Parties_prenantes",zweck:"Mandant, interlocuteurs, r\xF4les, escalade et communication."},{rolle:"planung",name:"03_Planification",zweck:"Plan de projet, jalons, ressources, budget et d\xE9cisions."},{rolle:"umsetzung",name:"04_Realisation",zweck:"Livrables, concepts, documentation technique et tests."},{rolle:"risiken",name:"05_Risques_et_Changements",zweck:"Risques, points ouverts et demandes de changement."},{rolle:"reporting",name:"06_Reporting",zweck:"Rapports d'avancement, indicateurs et comit\xE9 de pilotage."},{rolle:"protokolle",name:"07_Proces-verbaux",zweck:"Proc\xE8s-verbaux, r\xE9unions p\xE9riodiques et correspondance importante."},{rolle:"abschluss",name:"08_Cloture",zweck:"R\xE9ception, transfert \xE0 l'exploitation et retours d'exp\xE9rience."}],vorlagen:{task:{label:"T\xE2che",datei:"Modele_Tache.md",dateiname:"Task_{titel_}"},meeting:{label:"Proc\xE8s-verbal",datei:"Modele_Proces-verbal.md",dateiname:"{date}_PV_{titel_}"},entscheidung:{label:"D\xE9cision",datei:"Modele_Decision.md",dateiname:"Decision_{date}_{titel_}"},risiko:{label:"Risque",datei:"Modele_Risque.md",dateiname:"Risque_{titel_}"},change:{label:"Demande de changement",datei:"Modele_Demande_de_changement.md",dateiname:"Changement_{date}_{titel_}"},kontakt:{label:"Partie prenante / contact",datei:"Modele_Partie_prenante.md",dateiname:"Partie_prenante_{titel_}"},report:{label:"Rapport d'avancement",datei:"Modele_Rapport_avancement.md",dateiname:"Rapport_{monat}_{titel_}"},abschluss:{label:"Cl\xF4ture de projet",datei:"Modele_Cloture_projet.md",dateiname:"Cloture_{titel_}"},person:{label:"Membre de l'\xE9quipe",datei:"Modele_Membre_equipe.md",dateiname:"{titel}"},jourfixe:{label:"R\xE9union p\xE9riodique",datei:"Modele_Reunion_periodique.md",dateiname:"REU_{datum}_{serie}"}},t:{nav_heute:"Aujourd'hui",nav_tasks:"T\xE2ches",nav_projekte:"Projets",nav_dokumentation:"Documents",nav_vorlage:"Depuis un mod\xE8le",nav_jourfixe:"R\xE9unions p\xE9riodiques",nav_team:"\xC9quipe",nav_suche:"Recherche",nav_einstellungen:"Param\xE8tres",jetzt_aktualisieren:"Actualiser",letzter_sync:"Derni\xE8re synchro",noch_kein_sync:"Pas encore de synchro",auto_sync:"Synchro auto. chaque jour \xE0 {zeit}",sync_manuell:"manuelle",sync_geplant:"planifi\xE9e",sprache:"Langue",heute:"aujourd'hui",ueberfaellig:"en retard",demnaechst:"\xE0 venir",geplant:"Planifi\xE9es",ohne_datum:"Sans date",erledigt:"Termin\xE9es",offen:"ouvertes",alle:"\u2013 toutes \u2013",filtern:"Filtrer",anlegen:"Cr\xE9er",speichern:"Enregistrer",bis:"d'ici le",titel:"Titre",typ:"Type",projekt:"Projet",start:"D\xE9but",ende:"Fin",prio:"Prio",prioritaet:"Priorit\xE9",fortschritt:"Avancement",aktion:"Action",task:"T\xE2che",status:"Statut",datum:"Date",name:"Nom",geaendert:"Modifi\xE9",beschreibung:"Description",verantwortlich:"Responsable",faellig:"\xC9ch\xE9ance",ohne_projekt:"\u2013 sans projet \u2013",in_obsidian_oeffnen:"Ouvrir dans Obsidian",zuletzt_geaendert:"Modifi\xE9s r\xE9cemment",name_oder_kuerzel:"Nom ou initiales",st_offen:"ouverte",st_in_arbeit:"en cours",st_wartend:"en attente",st_erledigt:"termin\xE9e",pr_hoch:"haute",pr_mittel:"moyenne",pr_niedrig:"basse",typ_task:"T\xE2che",typ_meeting:"PV",typ_entscheidung:"D\xE9cision",typ_risiko:"Risque",typ_change:"Changement",typ_kontakt:"Partie prenante",typ_report:"Rapport",typ_abschluss:"Cl\xF4ture",typ_person:"Personne",typ_jourfixe:"R\xE9union p\xE9riodique",typ_projekt:"Projet",typ_planer:"Planning",typ_notiz:"Note",typ_readme:"Readme",typ_vorlage:"Mod\xE8le",datum_platzhalter:"JJ/MM/AAAA",datum_fehler:"Veuillez saisir la date au format JJ/MM/AAAA, p. ex. 24/12/2026",kalender_oeffnen:"Ouvrir le calendrier",keine_tasks:"Aucune t\xE2che",wieder_oeffnen:"Rouvrir",als_erledigt:"Marquer comme termin\xE9e",tage_ueber:"{n} j de retard",heute_faellig:"\xE9ch\xE9ance aujourd'hui",auf_morgen:"Reporter d\xE9but/fin \xE0 demain",plus_1_tag:"+1 jour",neuer_task:"Nouvelle t\xE2che",bsp_task:"p. ex. Pr\xE9parer le lancement",checkliste_zeilen:"Liste de contr\xF4le (une ligne par point)",task_anlegen:"Cr\xE9er la t\xE2che",ordner_im_projekt:"Dossier dans le projet",projektordner_oben:"\u2013 Dossier du projet (niveau sup\xE9rieur) \u2013",ordner_live:"La liste est lue en direct dans le coffre, y compris les dossiers cr\xE9\xE9s \xE0 la main.",hilfe_tasks:"<b>Comment l'agent reconna\xEEt les t\xE2ches :</b> tout fichier <code>Task_*.md</code> (ou avec <code>typ: task</code>) dans le coffre. Champs : <code>start</code>, <code>ende</code> (fin), <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code> (responsable).",heutige_tasks:"T\xE2ches du jour",nichts_heute:"Rien de pr\xE9vu aujourd'hui. \u{1F389}",demnaechst_tage:"\xC0 venir ({n} jours)",nichts_geplant:"Rien de planifi\xE9.",bestehende_projekte:"Projets existants",offene_tasks:"T\xE2ches ouvertes",struktur:"Structure",projekte_unvollstaendig:"{n} projet(s) sans tous les dossiers standard.",alle_ergaenzen:"Compl\xE9ter tous les projets",vollstaendig:"complet",ergaenzen:"compl\xE9ter",ergaenzen_hilfe:"Ajouter les dossiers et fichiers readme manquants",dokument:"Document",noch_keine_projekte:"Aucun projet pour l'instant.",neues_projekt:"Cr\xE9er un projet",projektname:"Nom du projet",bsp_projekt:"p. ex. Migration M365 \u2013 Exemple SA",kunde_optional:"Client / mandant (facultatif)",projektleitung:"Chef de projet",geplantes_ende:"Fin pr\xE9vue",kurzbeschreibung:"Br\xE8ve description / objectif (facultatif)",projekt_anlegen:"Cr\xE9er le projet",wird_angelegt_unter:"Sera cr\xE9\xE9 dans",vault_root:"(racine du coffre)",uebersicht:"aper\xE7u",p_titel:"Projet",p_ziele:"Objectifs",p_meilensteine:"Jalons",p_meilenstein:"Jalon",p_termin:"Date",p_status:"Statut",p_struktur:"Structure",p_offene_tasks:"T\xE2ches ouvertes (n\xE9cessite le plugin communautaire Dataview)",r_zweck:"But de ce dossier",r_inhalt:"Contenu / aper\xE7u",r_hinweise:"Remarques",hilfe_dokumentation:"Documents de projet \xE0 partir de mod\xE8les. Avec un projet, ils sont plac\xE9s automatiquement dans le bon sous-dossier. Les mod\xE8les se trouvent dans {ordner}/ et peuvent \xEAtre adapt\xE9s dans Obsidian.",neues_dokument:"Nouveau document",hilfe_aktionspunkte:"Astuce : cr\xE9ez aussi une t\xE2che pour chaque action d'un PV ; elle appara\xEEt alors sous Aujourd'hui et chez le membre de l'\xE9quipe.",vorlage_titel:"Cr\xE9er depuis un mod\xE8le",hilfe_vorlage:"Cr\xE9e un nouveau fichier Markdown \xE0 partir d'un mod\xE8le, directement dans le projet et le dossier choisis. Tous les fichiers de {ordner}/ sont propos\xE9s, y compris les v\xF4tres.",vorlagen:"Mod\xE8les",vorlage:"Mod\xE8le",eigene:"personnalis\xE9",standardordner:"dossier par d\xE9faut",verwenden:"utiliser",bearbeiten:"modifier",neue_notiz_vorlage:"Nouvelle note depuis un mod\xE8le",hilfe_eigene_vorlage:"Mod\xE8le personnalis\xE9 : placez un fichier Markdown dans <code>{ordner}/</code>. Les variables <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> et <code>{{{{projekt}}}}</code> sont remplac\xE9es. Avec <code>zielordner: {beispiel}</code> dans le frontmatter, vous d\xE9finissez le dossier pr\xE9s\xE9lectionn\xE9.",ohne_projekt_in:"Sans projet, la note est plac\xE9e dans {ordner}/.",serie:"S\xE9rie",erledigte_zeigen:"afficher les actions termin\xE9es",naechster_termin:"Prochaine r\xE9union",vorbei:"pass\xE9e",in_n_tagen:"dans {n} jours",kein_termin:"Aucune prochaine r\xE9union saisie",n_offene_pendenzen:"{n} actions ouvertes",n_sitzungen:"{n} r\xE9unions",letzte:"Derni\xE8re",moderation:"Animation",pendenzen:"Actions",n_offen:"{n} ouvertes",keine_pendenzen:"Aucune action ouverte.",sitzungen:"R\xE9unions",sitzung:"R\xE9union",noch_keine_sitzungen:"Aucune r\xE9union. Cr\xE9ez la premi\xE8re \xE0 droite.",neue_pendenz:"Nouvelle action",pendenz:"Action",bsp_pendenz:"p. ex. Demander une offre",faellig_bis:"\xC9ch\xE9ance",pendenz_anlegen:"Cr\xE9er l'action",hilfe_pendenzen:"Les actions sont des t\xE2ches normales (champ <code>jourfixe</code>). Elles apparaissent aussi sous Aujourd'hui, T\xE2ches et \xC9quipe.",zuerst_sitzung:"Cr\xE9ez d'abord une r\xE9union ; la s\xE9rie est alors cr\xE9\xE9e.",neue_sitzung:"Nouvelle r\xE9union",neue_serie:"+ Nouvelle s\xE9rie \u2026",name_neue_serie:"Nom de la nouvelle s\xE9rie",bsp_serie:"p. ex. \xC9quipe projet, Comit\xE9 de pilotage",turnus:"Fr\xE9quence",tu_woechentlich:"hebdomadaire",tu_2wochen:"toutes les 2 semaines",tu_4wochen:"toutes les 4 semaines",tu_monatlich:"mensuelle",tu_einmalig:"\u2013 unique \u2013",aus_turnus:"(vide = calcul\xE9 selon la fr\xE9quence)",teilnehmende:"Participants",namen_komma:"Noms s\xE9par\xE9s par des virgules",traktanden_zeilen:"Ordre du jour (une ligne par point)",bsp_agenda:"Revoir les actions&#10;\xC9tat du projet&#10;Divers",sitzung_anlegen:"Cr\xE9er la r\xE9union",hilfe_sitzung:"La note de r\xE9union contient automatiquement les actions ouvertes de la s\xE9rie. Emplacement : <code>{ordner}/&lt;s\xE9rie&gt;/</code>",jf_pendenz:"Action",jf_keine_pendenzen:"Aucune action ouverte.",jf_pendenzen_durchgehen:"Revoir les actions",jf_aus_sitzung:"Issue de la r\xE9union",vertretung:"Suppl\xE9ant",n_offene_tasks:"{n} t\xE2ches ouvertes",n_weitere:"+ {n} autres",noch_kein_team:"Aucun membre d'\xE9quipe saisi.",neues_teammitglied:"Nouveau membre",vorname_nachname:"Pr\xE9nom Nom",kuerzel:"Initiales",bsp_kuerzel:"p. ex. JDU",rolle:"R\xF4le",bsp_rolle:"p. ex. Chef de projet",team:"\xC9quipe",standort:"Site",email:"E-mail",telefon:"T\xE9l\xE9phone",skills_komma:"Comp\xE9tences (s\xE9par\xE9es par des virgules)",bsp_skills:"Scrum, M365, R\xE9seau",hilfe_team:"Une t\xE2che est attribu\xE9e \xE0 une personne lorsque le champ <code>verantwortlich</code> contient son nom ou ses initiales (plusieurs s\xE9par\xE9s par des virgules).",suche_titel:"Recherche dans tout le coffre",suche_platzhalter:"Termes (tous les mots doivent figurer)",suchen:"Rechercher",n_treffer:"{n} r\xE9sultats",keine_treffer:"Aucun r\xE9sultat.",sprache_waehlen:"Langue de l'interface et des nouveaux mod\xE8les",hilfe_sprache:"Dans un coffre sans projets, les noms de dossiers et la structure de projet sont aussi adapt\xE9s \xE0 la langue. Les dossiers et notes existants ne sont jamais renomm\xE9s.",vault_und_ordner:"Coffre et dossiers",speichern_einlesen:"Enregistrer et lire",konfiguration:"Configuration",datenbank:"Base de donn\xE9es",sync_protokoll:"Journal de synchro",geplant_offen:"L'ex\xE9cution planifi\xE9e d'aujourd'hui est en attente.",geplant_erledigt:"L'ex\xE9cution planifi\xE9e d'aujourd'hui est faite.",zeitpunkt:"Moment",art:"Type",dateien:"Fichiers",cfg_vault_path:"Chemin du coffre Obsidian",cfg_projekt_ordner:"Dossier des projets (vide = racine du coffre)",cfg_task_ordner:"Dossier des t\xE2ches sans projet",cfg_notiz_ordner:"Dossier des notes sans projet",cfg_vorlagen_ordner:"Dossier des mod\xE8les",cfg_planer_ordner:"Dossier de planning (aper\xE7u du jour + archives)",cfg_team_ordner:"Dossier des membres de l'\xE9quipe",cfg_jourfixe_ordner:"Dossier des r\xE9unions p\xE9riodiques",cfg_task_standard_ordner:"Dossier par d\xE9faut des t\xE2ches dans un projet (vide = dossier du projet)",cfg_sync_zeit:"Actualisation quotidienne (HH:MM)",cfg_demnaechst_tage:"\xAB \xC0 venir \xBB = \u2026 prochains jours",pl_titel:"Aper\xE7u du jour",pl_hinweis:"G\xE9n\xE9r\xE9 automatiquement par Obsidian-Agent \u2013 les modifications de ce fichier seront \xE9cras\xE9es.",pl_demnaechst:"\xC0 venir \u2013 {n} prochains jours",pl_erledigt:"Termin\xE9es depuis hier",m_sync_ok:"Actualis\xE9 : {dateien} fichiers lus, {heute} t\xE2ches aujourd'hui, {offen} ouvertes ({ms} ms).",m_task_angelegt:"T\xE2che cr\xE9\xE9e : {pfad}",m_notiz_angelegt:"Note cr\xE9\xE9e : {pfad}",m_projekt_angelegt:"Projet cr\xE9\xE9 ou compl\xE9t\xE9 : {pfad} ({n} sous-dossiers avec fichiers readme)",m_projekte_ergaenzt:"{projekte} projets compl\xE9t\xE9s, {ordner} dossiers cr\xE9\xE9s. Les fichiers existants n'ont pas \xE9t\xE9 modifi\xE9s.",m_sitzung_angelegt:"R\xE9union cr\xE9\xE9e : {pfad}. Elle contient les actions ouvertes de la s\xE9rie.",m_pendenz_angelegt:"Action cr\xE9\xE9e : {pfad}",m_person_angelegt:"Membre cr\xE9\xE9 : {pfad}",m_sprache_gesetzt:"Langue enregistr\xE9e.",m_sprache_ordner:"Langue enregistr\xE9e. Les noms de dossiers et la structure de projet ont \xE9t\xE9 adapt\xE9s.",m_einstellungen_ok:"Param\xE8tres enregistr\xE9s et coffre lu.",m_einstellungen_vault_fehlt:"Enregistr\xE9 \u2013 mais le dossier du coffre n'existe pas : {pfad}",m_vault_setzen:"Dossier du coffre introuvable : {pfad} \u2013 veuillez le d\xE9finir dans les param\xE8tres.",m_vault_fehlt:"Coffre introuvable : {pfad}",m_pfad_ausserhalb:"Le chemin est en dehors du coffre.",m_projektname_fehlt:"Veuillez saisir un nom de projet.",m_titel_fehlt:"Le titre manque.",m_ende_vor_start:"La date de fin est ant\xE9rieure \xE0 la date de d\xE9but.",m_projekt_fehlt:"Le projet \xAB {projekt} \xBB n'existe pas.",m_ordner_nicht_im_projekt:"Le dossier choisi ne se trouve pas dans le projet.",m_ordner_weg:"Le dossier \xAB {ordner} \xBB n'existe plus dans le projet \xAB {projekt} \xBB. Veuillez recharger la page.",m_status_ungueltig:"Statut non valide.",m_typ_unbekannt:"Type de document inconnu.",m_vorlage_fehlt:"Mod\xE8le introuvable. Veuillez recharger la page.",m_name_fehlt:"Le nom manque.",m_person_existiert:"Ce membre existe d\xE9j\xE0 : {pfad}",m_serie_fehlt:"Veuillez choisir une s\xE9rie ou saisir un nouveau nom.",m_serie_waehlen:"Veuillez choisir une s\xE9rie de r\xE9unions.",v_beschreibung:"Description",v_checkliste:"Liste de contr\xF4le",v_notizen:"Notes",v_protokoll:"Proc\xE8s-verbal",v_datum:"Date",v_projekt:"Projet",v_teilnehmende:"Participants",v_traktanden:"Ordre du jour",v_ergebnisse:"Discussion / r\xE9sultats",v_entscheidungen:"D\xE9cisions",v_aktionspunkte:"Actions",v_tipp_aktion:"Astuce : cr\xE9ez une t\xE2che dans l'agent pour chaque action ; elle appara\xEEt alors dans l'aper\xE7u du jour.",v_was:"Quoi",v_wer:"Qui",v_bis:"Pour le",v_entscheidung:"D\xE9cision",v_kontext:"Contexte",v_kontext_hilfe:"Quelle question faut-il trancher, et pourquoi maintenant ?",v_optionen:"Options",v_beschluss:"D\xE9cision prise",v_begruendung:"Justification",v_konsequenzen:"Cons\xE9quences",v_risiko:"Risque",v_ursachen:"Causes",v_folgen:"Cons\xE9quences possibles",v_bewertung:"\xC9valuation",v_wahrscheinlichkeit:"Probabilit\xE9",v_auswirkung:"Impact",v_einstufung:"Niveau",v_massnahmen:"Mesures",v_verlauf:"Historique",v_erfasst:"Risque saisi",v_change:"Demande de changement",v_auswirkungen:"Impacts",v_bereich:"Domaine",v_termine:"D\xE9lais",v_kosten:"Co\xFBts",v_umfang:"P\xE9rim\xE8tre",v_entscheid:"D\xE9cision",v_umsetzung:"Mise en \u0153uvre",v_feld:"Champ",v_wert:"Valeur",v_firma:"Entreprise",v_rolle:"R\xF4le",v_telefon:"T\xE9l\xE9phone",v_email:"E-mail",v_einfluss:"Influence / int\xE9r\xEAt",v_erwartungen:"Attentes",v_report:"Rapport d'avancement",v_zusammenfassung:"Synth\xE8se",v_status:"\xC9tat",v_ampel:"Feu",v_kommentar:"Commentaire",v_qualitaet:"Qualit\xE9",v_erreicht:"R\xE9alis\xE9 depuis le dernier rapport",v_naechste_schritte:"Prochaines \xE9tapes",v_risiken_probleme:"Risques / probl\xE8mes",v_abschluss:"Cl\xF4ture de projet",v_zielerreichung:"Atteinte des objectifs",v_offene_punkte:"Points ouverts",v_lessons:"Retours d'exp\xE9rience",v_uebergabe:"Transfert \xE0 l'exploitation",v_abnahme:"R\xE9ception",v_name:"Nom",v_team:"\xC9quipe",v_standort:"Site",v_vertretung:"Suppl\xE9ant",v_aufgaben:"T\xE2ches et responsabilit\xE9s",v_skills:"Comp\xE9tences / certifications",v_abwesenheiten:"Absences",v_von:"Du",v_grund:"Motif",v_moderation:"Animation",v_naechster_termin:"Prochaine r\xE9union",v_offene_pendenzen:"Actions ouvertes (avant la r\xE9union)",v_diskussion:"Informations / discussion",v_beschluesse:"D\xE9cisions",v_neue_pendenzen:"Nouvelles actions",v_tipp_pendenz:"Saisissez les nouvelles actions dans Obsidian-Agent sous R\xE9unions p\xE9riodiques \u2192 Nouvelle action. Elles apparaissent alors aussi sous T\xE2ches, Aujourd'hui et \xC9quipe."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Description
{{beschreibung}}

## Liste de contr\xF4le
{{checkliste}}

## Notes
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Proc\xE8s-verbal: {{title}}
**Date:** {{date}}  **Projet:** {{projekt}}

## Participants
-

## Ordre du jour
1.

## Discussion / r\xE9sultats
-

## D\xE9cisions
-

## Actions
> Astuce : cr\xE9ez une t\xE2che dans l'agent pour chaque action ; elle appara\xEEt alors dans l'aper\xE7u du jour.

| Quoi | Qui | Pour le |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# D\xE9cision: {{title}}

## Contexte
Quelle question faut-il trancher, et pourquoi maintenant ?

## Options
1.
2.

## D\xE9cision prise

## Justification

## Cons\xE9quences
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Risque: {{title}}

## Description

## Causes

## Cons\xE9quences possibles

## \xC9valuation
| Probabilit\xE9 | Impact | Niveau |
|-----|-----|-----|
|     |     |     |

## Mesures
- [ ]

## Historique
- {{date}} \u2013 Risque saisi
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# Demande de changement: {{title}}

## Description

## Justification

## Impacts
| Domaine | Impact |
|-----|-----|
| D\xE9lais | |
| Co\xFBts | |
| P\xE9rim\xE8tre | |

## D\xE9cision

## Mise en \u0153uvre
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| Champ | Valeur |
|------|------|
| Entreprise | |
| R\xF4le | |
| T\xE9l\xE9phone | |
| E-mail | |
| Influence / int\xE9r\xEAt | |

## Attentes

## Notes
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Rapport d'avancement: {{title}}

## Synth\xE8se

## \xC9tat
| Domaine | Feu | Commentaire |
|-----|-----|-----|
| D\xE9lais | | |
| Co\xFBts | | |
| P\xE9rim\xE8tre | | |
| Qualit\xE9 | | |

## R\xE9alis\xE9 depuis le dernier rapport

## Prochaines \xE9tapes

## Risques / probl\xE8mes
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# Cl\xF4ture de projet: {{title}}

## Atteinte des objectifs

## Points ouverts
- [ ]

## Retours d'exp\xE9rience
-

## Transfert \xE0 l'exploitation

## R\xE9ception
| R\xF4le | Nom | Date |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| Champ | Valeur |
|------|------|
| R\xF4le | {{rolle}} |
| \xC9quipe | {{team}} |
| E-mail | {{email}} |
| T\xE9l\xE9phone | {{telefon}} |
| Site | {{standort}} |
| Suppl\xE9ant | {{vertretung}} |

## T\xE2ches et responsabilit\xE9s
-

## Comp\xE9tences / certifications
{{skills}}

## Absences
| Du | Pour le | Motif |
|-----|-----|-------|
|     |     |       |

## Notes
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Date:** {{datum}} \xB7 **Animation:** {{moderation}} \xB7 **Prochaine r\xE9union:** {{naechster_termin}}
**Participants:** {{teilnehmer}}

## Ordre du jour
{{agenda}}

## Actions ouvertes (avant la r\xE9union)
{{pendenzen}}

## Informations / discussion
-

## D\xE9cisions
-

## Nouvelles actions
> Saisissez les nouvelles actions dans Obsidian-Agent sous R\xE9unions p\xE9riodiques \u2192 Nouvelle action. Elles apparaissent alors aussi sous T\xE2ches, Aujourd'hui et \xC9quipe.
`}},it:{code:"it",name:"Italiano",html_lang:"it",datumformat:"%d/%m/%Y",wochentage:["luned\xEC","marted\xEC","mercoled\xEC","gioved\xEC","venerd\xEC","sabato","domenica"],ordner:{projekt_ordner:"Progetti",task_ordner:"Attivita",notiz_ordner:"Note",vorlagen_ordner:"_Modelli",planer_ordner:"Agenda",team_ordner:"Team",jourfixe_ordner:"Riunioni"},projekt_praefix:"_Progetto_",pendenzen_ordner:"Azioni",jf_praefix:"RIU_",planer:{datei:"Oggi",archiv:"Archivio",praefix:"Riepilogo_"},struktur:[{rolle:"auftrag",name:"01_Mandato_e_Contratti",zweck:"Mandato di progetto, offerte, contratti, ordini e aggiunte."},{rolle:"stakeholder",name:"02_Stakeholder",zweck:"Committente, referenti, ruoli, escalation e comunicazione."},{rolle:"planung",name:"03_Pianificazione",zweck:"Piano di progetto, milestone, risorse, budget e decisioni."},{rolle:"umsetzung",name:"04_Esecuzione",zweck:"Risultati, concetti, documentazione tecnica e test."},{rolle:"risiken",name:"05_Rischi_e_Modifiche",zweck:"Rischi, punti aperti e richieste di modifica."},{rolle:"reporting",name:"06_Reporting",zweck:"Rapporti di stato, indicatori e comitato direttivo."},{rolle:"protokolle",name:"07_Verbali",zweck:"Verbali, riunioni periodiche e corrispondenza importante."},{rolle:"abschluss",name:"08_Chiusura",zweck:"Collaudo, passaggio all'esercizio e lezioni apprese."}],vorlagen:{task:{label:"Attivit\xE0",datei:"Modello_Attivita.md",dateiname:"Task_{titel_}"},meeting:{label:"Verbale",datei:"Modello_Verbale.md",dateiname:"{date}_Verbale_{titel_}"},entscheidung:{label:"Decisione",datei:"Modello_Decisione.md",dateiname:"Decisione_{date}_{titel_}"},risiko:{label:"Rischio",datei:"Modello_Rischio.md",dateiname:"Rischio_{titel_}"},change:{label:"Richiesta di modifica",datei:"Modello_Richiesta_modifica.md",dateiname:"Modifica_{date}_{titel_}"},kontakt:{label:"Stakeholder / contatto",datei:"Modello_Stakeholder.md",dateiname:"Stakeholder_{titel_}"},report:{label:"Rapporto di stato",datei:"Modello_Rapporto_stato.md",dateiname:"Rapporto_{monat}_{titel_}"},abschluss:{label:"Chiusura del progetto",datei:"Modello_Chiusura_progetto.md",dateiname:"Chiusura_{titel_}"},person:{label:"Membro del team",datei:"Modello_Membro_team.md",dateiname:"{titel}"},jourfixe:{label:"Riunione periodica",datei:"Modello_Riunione_periodica.md",dateiname:"RIU_{datum}_{serie}"}},t:{nav_heute:"Oggi",nav_tasks:"Attivit\xE0",nav_projekte:"Progetti",nav_dokumentation:"Documenti",nav_vorlage:"Da modello",nav_jourfixe:"Riunioni periodiche",nav_team:"Team",nav_suche:"Ricerca",nav_einstellungen:"Impostazioni",jetzt_aktualisieren:"Aggiorna ora",letzter_sync:"Ultima sincronizzazione",noch_kein_sync:"Nessuna sincronizzazione",auto_sync:"Sincronizzazione automatica ogni giorno alle {zeit}",sync_manuell:"manuale",sync_geplant:"pianificata",sprache:"Lingua",heute:"oggi",ueberfaellig:"scadute",demnaechst:"in arrivo",geplant:"Pianificate",ohne_datum:"Senza data",erledigt:"Completate",offen:"aperte",alle:"\u2013 tutti \u2013",filtern:"Filtra",anlegen:"Crea",speichern:"Salva",bis:"entro il",titel:"Titolo",typ:"Tipo",projekt:"Progetto",start:"Inizio",ende:"Fine",prio:"Prio",prioritaet:"Priorit\xE0",fortschritt:"Avanzamento",aktion:"Azione",task:"Attivit\xE0",status:"Stato",datum:"Data",name:"Nome",geaendert:"Modificato",beschreibung:"Descrizione",verantwortlich:"Responsabile",faellig:"Scadenza",ohne_projekt:"\u2013 senza progetto \u2013",in_obsidian_oeffnen:"Apri in Obsidian",zuletzt_geaendert:"Modificati di recente",name_oder_kuerzel:"Nome o sigla",st_offen:"aperta",st_in_arbeit:"in corso",st_wartend:"in attesa",st_erledigt:"completata",pr_hoch:"alta",pr_mittel:"media",pr_niedrig:"bassa",typ_task:"Attivit\xE0",typ_meeting:"Verbale",typ_entscheidung:"Decisione",typ_risiko:"Rischio",typ_change:"Modifica",typ_kontakt:"Stakeholder",typ_report:"Rapporto",typ_abschluss:"Chiusura",typ_person:"Persona",typ_jourfixe:"Riunione periodica",typ_projekt:"Progetto",typ_planer:"Agenda",typ_notiz:"Nota",typ_readme:"Readme",typ_vorlage:"Modello",datum_platzhalter:"GG/MM/AAAA",datum_fehler:"Inserire la data nel formato GG/MM/AAAA, ad es. 24/12/2026",kalender_oeffnen:"Apri calendario",keine_tasks:"Nessuna attivit\xE0",wieder_oeffnen:"Riapri",als_erledigt:"Segna come completata",tage_ueber:"{n} g di ritardo",heute_faellig:"scade oggi",auf_morgen:"Sposta inizio/fine a domani",plus_1_tag:"+1 giorno",neuer_task:"Nuova attivit\xE0",bsp_task:"ad es. Preparare il kick-off",checkliste_zeilen:"Checklist (una riga per punto)",task_anlegen:"Crea attivit\xE0",ordner_im_projekt:"Cartella nel progetto",projektordner_oben:"\u2013 Cartella del progetto (livello superiore) \u2013",ordner_live:"L'elenco viene letto in tempo reale dal vault, anche le cartelle create a mano.",hilfe_tasks:"<b>Come l'agente riconosce le attivit\xE0:</b> ogni file <code>Task_*.md</code> (o con <code>typ: task</code>) nel vault. Campi: <code>start</code>, <code>ende</code> (fine), <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code> (responsabile).",heutige_tasks:"Attivit\xE0 di oggi",nichts_heute:"Niente in programma oggi. \u{1F389}",demnaechst_tage:"In arrivo ({n} giorni)",nichts_geplant:"Niente di pianificato.",bestehende_projekte:"Progetti esistenti",offene_tasks:"Attivit\xE0 aperte",struktur:"Struttura",projekte_unvollstaendig:"{n} progetto/i senza tutte le cartelle standard.",alle_ergaenzen:"Completa tutti i progetti",vollstaendig:"completo",ergaenzen:"completa",ergaenzen_hilfe:"Aggiungi cartelle e file readme mancanti",dokument:"Documento",noch_keine_projekte:"Ancora nessun progetto.",neues_projekt:"Crea nuovo progetto",projektname:"Nome del progetto",bsp_projekt:"ad es. Migrazione M365 \u2013 Esempio SA",kunde_optional:"Cliente / committente (facoltativo)",projektleitung:"Capoprogetto",geplantes_ende:"Fine prevista",kurzbeschreibung:"Breve descrizione / obiettivo (facoltativo)",projekt_anlegen:"Crea progetto",wird_angelegt_unter:"Verr\xE0 creato in",vault_root:"(radice del vault)",uebersicht:"panoramica",p_titel:"Progetto",p_ziele:"Obiettivi",p_meilensteine:"Milestone",p_meilenstein:"Milestone",p_termin:"Data",p_status:"Stato",p_struktur:"Struttura",p_offene_tasks:"Attivit\xE0 aperte (richiede il plugin della community Dataview)",r_zweck:"Scopo di questa cartella",r_inhalt:"Contenuto / panoramica",r_hinweise:"Note",hilfe_dokumentation:"Documenti di progetto da modelli. Con un progetto vengono salvati automaticamente nella sottocartella giusta. I modelli si trovano in {ordner}/ e possono essere modificati in Obsidian.",neues_dokument:"Nuovo documento",hilfe_aktionspunkte:"Suggerimento: create un'attivit\xE0 anche per ogni azione di un verbale; comparir\xE0 cos\xEC in Oggi e presso il membro del team.",vorlage_titel:"Crea da modello",hilfe_vorlage:"Crea un nuovo file Markdown da un modello direttamente nel progetto e nella cartella scelti. Vengono proposti tutti i file in {ordner}/, anche i vostri.",vorlagen:"Modelli",vorlage:"Modello",eigene:"personalizzato",standardordner:"cartella predefinita",verwenden:"usa",bearbeiten:"modifica",neue_notiz_vorlage:"Nuova nota da modello",hilfe_eigene_vorlage:"Modello personalizzato: salvate un file Markdown in <code>{ordner}/</code>. I segnaposto <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> e <code>{{{{projekt}}}}</code> vengono sostituiti. Con <code>zielordner: {beispiel}</code> nel frontmatter definite la cartella preselezionata.",ohne_projekt_in:"Senza progetto la nota viene salvata in {ordner}/.",serie:"Serie",erledigte_zeigen:"mostra azioni completate",naechster_termin:"Prossima riunione",vorbei:"passata",in_n_tagen:"tra {n} giorni",kein_termin:"Nessuna prossima riunione registrata",n_offene_pendenzen:"{n} azioni aperte",n_sitzungen:"{n} riunioni",letzte:"Ultima",moderation:"Moderazione",pendenzen:"Azioni",n_offen:"{n} aperte",keine_pendenzen:"Nessuna azione aperta.",sitzungen:"Riunioni",sitzung:"Riunione",noch_keine_sitzungen:"Ancora nessuna riunione. Create la prima a destra.",neue_pendenz:"Nuova azione",pendenz:"Azione",bsp_pendenz:"ad es. Richiedere un'offerta",faellig_bis:"Scadenza",pendenz_anlegen:"Crea azione",hilfe_pendenzen:"Le azioni sono normali attivit\xE0 (campo <code>jourfixe</code>). Compaiono anche in Oggi, Attivit\xE0 e Team.",zuerst_sitzung:"Create prima una riunione; cos\xEC nasce la serie.",neue_sitzung:"Nuova riunione",neue_serie:"+ Nuova serie \u2026",name_neue_serie:"Nome della nuova serie",bsp_serie:"ad es. Team di progetto, Comitato direttivo",turnus:"Frequenza",tu_woechentlich:"settimanale",tu_2wochen:"ogni 2 settimane",tu_4wochen:"ogni 4 settimane",tu_monatlich:"mensile",tu_einmalig:"\u2013 una tantum \u2013",aus_turnus:"(vuoto = calcolata dalla frequenza)",teilnehmende:"Partecipanti",namen_komma:"Nomi separati da virgole",traktanden_zeilen:"Ordine del giorno (una riga per punto)",bsp_agenda:"Rivedere le azioni&#10;Stato del progetto&#10;Varie",sitzung_anlegen:"Crea riunione",hilfe_sitzung:"La nota della riunione contiene automaticamente le azioni aperte della serie. Percorso: <code>{ordner}/&lt;serie&gt;/</code>",jf_pendenz:"Azione",jf_keine_pendenzen:"Nessuna azione aperta.",jf_pendenzen_durchgehen:"Rivedere le azioni",jf_aus_sitzung:"Dalla riunione",vertretung:"Sostituto",n_offene_tasks:"{n} attivit\xE0 aperte",n_weitere:"+ altre {n}",noch_kein_team:"Ancora nessun membro del team.",neues_teammitglied:"Nuovo membro del team",vorname_nachname:"Nome Cognome",kuerzel:"Sigla",bsp_kuerzel:"ad es. MRO",rolle:"Ruolo",bsp_rolle:"ad es. Capoprogetto",team:"Team",standort:"Sede",email:"E-mail",telefon:"Telefono",skills_komma:"Competenze (separate da virgole)",bsp_skills:"Scrum, M365, Reti",hilfe_team:"Un'attivit\xE0 viene assegnata a una persona quando il campo <code>verantwortlich</code> contiene il suo nome o la sua sigla (pi\xF9 nomi separati da virgole).",suche_titel:"Ricerca in tutto il vault",suche_platzhalter:"Termini (devono comparire tutte le parole)",suchen:"Cerca",n_treffer:"{n} risultati",keine_treffer:"Nessun risultato.",sprache_waehlen:"Lingua dell'interfaccia e dei nuovi modelli",hilfe_sprache:"In un vault senza progetti anche i nomi delle cartelle e la struttura di progetto vengono adattati alla lingua. Cartelle e note esistenti non vengono mai rinominate.",vault_und_ordner:"Vault e cartelle",speichern_einlesen:"Salva e leggi",konfiguration:"Configurazione",datenbank:"Database",sync_protokoll:"Registro di sincronizzazione",geplant_offen:"L'esecuzione pianificata di oggi \xE8 ancora in sospeso.",geplant_erledigt:"L'esecuzione pianificata di oggi \xE8 stata eseguita.",zeitpunkt:"Momento",art:"Tipo",dateien:"File",cfg_vault_path:"Percorso del vault Obsidian",cfg_projekt_ordner:"Cartella dei progetti (vuoto = radice del vault)",cfg_task_ordner:"Cartella delle attivit\xE0 senza progetto",cfg_notiz_ordner:"Cartella delle note senza progetto",cfg_vorlagen_ordner:"Cartella dei modelli",cfg_planer_ordner:"Cartella agenda (riepilogo + archivio)",cfg_team_ordner:"Cartella dei membri del team",cfg_jourfixe_ordner:"Cartella delle riunioni periodiche",cfg_task_standard_ordner:"Cartella predefinita per le attivit\xE0 nel progetto (vuoto = cartella del progetto)",cfg_sync_zeit:"Aggiornamento giornaliero (HH:MM)",cfg_demnaechst_tage:"\xABIn arrivo\xBB = prossimi \u2026 giorni",pl_titel:"Riepilogo del giorno",pl_hinweis:"Generato automaticamente da Obsidian-Agent \u2013 le modifiche a questo file verranno sovrascritte.",pl_demnaechst:"In arrivo \u2013 prossimi {n} giorni",pl_erledigt:"Completate da ieri",m_sync_ok:"Aggiornato: {dateien} file letti, {heute} attivit\xE0 oggi, {offen} aperte ({ms} ms).",m_task_angelegt:"Attivit\xE0 creata: {pfad}",m_notiz_angelegt:"Nota creata: {pfad}",m_projekt_angelegt:"Progetto creato o completato: {pfad} ({n} sottocartelle con file readme)",m_projekte_ergaenzt:"{projekte} progetti completati, {ordner} cartelle create. I file esistenti non sono stati modificati.",m_sitzung_angelegt:"Riunione creata: {pfad}. Contiene le azioni aperte della serie.",m_pendenz_angelegt:"Azione creata: {pfad}",m_person_angelegt:"Membro del team creato: {pfad}",m_sprache_gesetzt:"Lingua salvata.",m_sprache_ordner:"Lingua salvata. Nomi delle cartelle e struttura di progetto sono stati adattati.",m_einstellungen_ok:"Impostazioni salvate e vault letto.",m_einstellungen_vault_fehlt:"Salvato \u2013 ma la cartella del vault non esiste: {pfad}",m_vault_setzen:"Cartella del vault non trovata: {pfad} \u2013 impostarla nelle impostazioni.",m_vault_fehlt:"Vault non trovato: {pfad}",m_pfad_ausserhalb:"Il percorso \xE8 fuori dal vault.",m_projektname_fehlt:"Inserire il nome del progetto.",m_titel_fehlt:"Manca il titolo.",m_ende_vor_start:"La data di fine precede la data di inizio.",m_projekt_fehlt:"Il progetto \xAB{projekt}\xBB non esiste.",m_ordner_nicht_im_projekt:"La cartella scelta non si trova nel progetto.",m_ordner_weg:"La cartella \xAB{ordner}\xBB non esiste (pi\xF9) nel progetto \xAB{projekt}\xBB. Ricaricare la pagina.",m_status_ungueltig:"Stato non valido.",m_typ_unbekannt:"Tipo di documento sconosciuto.",m_vorlage_fehlt:"Modello non trovato. Ricaricare la pagina.",m_name_fehlt:"Manca il nome.",m_person_existiert:"Il membro del team esiste gi\xE0: {pfad}",m_serie_fehlt:"Scegliere una serie o inserire un nuovo nome.",m_serie_waehlen:"Scegliere una serie di riunioni.",v_beschreibung:"Descrizione",v_checkliste:"Checklist",v_notizen:"Note",v_protokoll:"Verbale",v_datum:"Data",v_projekt:"Progetto",v_teilnehmende:"Partecipanti",v_traktanden:"Ordine del giorno",v_ergebnisse:"Discussione / risultati",v_entscheidungen:"Decisioni",v_aktionspunkte:"Azioni",v_tipp_aktion:"Suggerimento: per ogni azione create un'attivit\xE0 nell'agente; comparir\xE0 cos\xEC nel riepilogo del giorno.",v_was:"Cosa",v_wer:"Chi",v_bis:"Entro",v_entscheidung:"Decisione",v_kontext:"Contesto",v_kontext_hilfe:"Quale questione va decisa, e perch\xE9 ora?",v_optionen:"Opzioni",v_beschluss:"Decisione presa",v_begruendung:"Motivazione",v_konsequenzen:"Conseguenze",v_risiko:"Rischio",v_ursachen:"Cause",v_folgen:"Possibili conseguenze",v_bewertung:"Valutazione",v_wahrscheinlichkeit:"Probabilit\xE0",v_auswirkung:"Impatto",v_einstufung:"Classificazione",v_massnahmen:"Misure",v_verlauf:"Cronologia",v_erfasst:"Rischio registrato",v_change:"Richiesta di modifica",v_auswirkungen:"Impatti",v_bereich:"Ambito",v_termine:"Tempi",v_kosten:"Costi",v_umfang:"Perimetro",v_entscheid:"Decisione",v_umsetzung:"Attuazione",v_feld:"Campo",v_wert:"Valore",v_firma:"Azienda",v_rolle:"Ruolo",v_telefon:"Telefono",v_email:"E-mail",v_einfluss:"Influenza / interesse",v_erwartungen:"Aspettative",v_report:"Rapporto di stato",v_zusammenfassung:"Sintesi",v_status:"Stato",v_ampel:"Semaforo",v_kommentar:"Commento",v_qualitaet:"Qualit\xE0",v_erreicht:"Raggiunto dall'ultimo rapporto",v_naechste_schritte:"Prossimi passi",v_risiken_probleme:"Rischi / problemi",v_abschluss:"Chiusura del progetto",v_zielerreichung:"Raggiungimento degli obiettivi",v_offene_punkte:"Punti aperti",v_lessons:"Lezioni apprese",v_uebergabe:"Passaggio all'esercizio",v_abnahme:"Collaudo",v_name:"Nome",v_team:"Team",v_standort:"Sede",v_vertretung:"Sostituto",v_aufgaben:"Compiti e responsabilit\xE0",v_skills:"Competenze / certificazioni",v_abwesenheiten:"Assenze",v_von:"Dal",v_grund:"Motivo",v_moderation:"Moderazione",v_naechster_termin:"Prossima riunione",v_offene_pendenzen:"Azioni aperte (prima della riunione)",v_diskussion:"Informazioni / discussione",v_beschluesse:"Decisioni",v_neue_pendenzen:"Nuove azioni",v_tipp_pendenz:"Registrate le nuove azioni in Obsidian-Agent sotto Riunioni periodiche \u2192 Nuova azione. Compariranno anche in Attivit\xE0, Oggi e Team."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Descrizione
{{beschreibung}}

## Checklist
{{checkliste}}

## Note
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Verbale: {{title}}
**Data:** {{date}}  **Progetto:** {{projekt}}

## Partecipanti
-

## Ordine del giorno
1.

## Discussione / risultati
-

## Decisioni
-

## Azioni
> Suggerimento: per ogni azione create un'attivit\xE0 nell'agente; comparir\xE0 cos\xEC nel riepilogo del giorno.

| Cosa | Chi | Entro |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# Decisione: {{title}}

## Contesto
Quale questione va decisa, e perch\xE9 ora?

## Opzioni
1.
2.

## Decisione presa

## Motivazione

## Conseguenze
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Rischio: {{title}}

## Descrizione

## Cause

## Possibili conseguenze

## Valutazione
| Probabilit\xE0 | Impatto | Classificazione |
|-----|-----|-----|
|     |     |     |

## Misure
- [ ]

## Cronologia
- {{date}} \u2013 Rischio registrato
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# Richiesta di modifica: {{title}}

## Descrizione

## Motivazione

## Impatti
| Ambito | Impatto |
|-----|-----|
| Tempi | |
| Costi | |
| Perimetro | |

## Decisione

## Attuazione
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| Campo | Valore |
|------|------|
| Azienda | |
| Ruolo | |
| Telefono | |
| E-mail | |
| Influenza / interesse | |

## Aspettative

## Note
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Rapporto di stato: {{title}}

## Sintesi

## Stato
| Ambito | Semaforo | Commento |
|-----|-----|-----|
| Tempi | | |
| Costi | | |
| Perimetro | | |
| Qualit\xE0 | | |

## Raggiunto dall'ultimo rapporto

## Prossimi passi

## Rischi / problemi
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# Chiusura del progetto: {{title}}

## Raggiungimento degli obiettivi

## Punti aperti
- [ ]

## Lezioni apprese
-

## Passaggio all'esercizio

## Collaudo
| Ruolo | Nome | Data |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| Campo | Valore |
|------|------|
| Ruolo | {{rolle}} |
| Team | {{team}} |
| E-mail | {{email}} |
| Telefono | {{telefon}} |
| Sede | {{standort}} |
| Sostituto | {{vertretung}} |

## Compiti e responsabilit\xE0
-

## Competenze / certificazioni
{{skills}}

## Assenze
| Dal | Entro | Motivo |
|-----|-----|-------|
|     |     |       |

## Note
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Data:** {{datum}} \xB7 **Moderazione:** {{moderation}} \xB7 **Prossima riunione:** {{naechster_termin}}
**Partecipanti:** {{teilnehmer}}

## Ordine del giorno
{{agenda}}

## Azioni aperte (prima della riunione)
{{pendenzen}}

## Informazioni / discussione
-

## Decisioni
-

## Nuove azioni
> Registrate le nuove azioni in Obsidian-Agent sotto Riunioni periodiche \u2192 Nuova azione. Compariranno anche in Attivit\xE0, Oggi e Team.
`}},es:{code:"es",name:"Espa\xF1ol",html_lang:"es",datumformat:"%d/%m/%Y",wochentage:["lunes","martes","mi\xE9rcoles","jueves","viernes","s\xE1bado","domingo"],ordner:{projekt_ordner:"Proyectos",task_ordner:"Tareas",notiz_ordner:"Notas",vorlagen_ordner:"_Plantillas",planer_ordner:"Agenda",team_ordner:"Equipo",jourfixe_ordner:"Reuniones"},projekt_praefix:"_Proyecto_",pendenzen_ordner:"Acciones",jf_praefix:"REU_",planer:{datei:"Hoy",archiv:"Archivo",praefix:"Resumen_"},struktur:[{rolle:"auftrag",name:"01_Encargo_y_Contratos",zweck:"Encargo del proyecto, ofertas, contratos, pedidos y anexos."},{rolle:"stakeholder",name:"02_Partes_interesadas",zweck:"Patrocinador, contactos, roles, escalado y comunicaci\xF3n."},{rolle:"planung",name:"03_Planificacion",zweck:"Plan del proyecto, hitos, recursos, presupuesto y decisiones."},{rolle:"umsetzung",name:"04_Ejecucion",zweck:"Entregables, conceptos, documentaci\xF3n t\xE9cnica y pruebas."},{rolle:"risiken",name:"05_Riesgos_y_Cambios",zweck:"Riesgos, puntos abiertos y solicitudes de cambio."},{rolle:"reporting",name:"06_Informes",zweck:"Informes de estado, indicadores y comit\xE9 de direcci\xF3n."},{rolle:"protokolle",name:"07_Actas",zweck:"Actas de reuniones, reuniones peri\xF3dicas y correspondencia importante."},{rolle:"abschluss",name:"08_Cierre",zweck:"Aceptaci\xF3n, traspaso a operaciones y lecciones aprendidas."}],vorlagen:{task:{label:"Tarea",datei:"Plantilla_Tarea.md",dateiname:"Task_{titel_}"},meeting:{label:"Acta de reuni\xF3n",datei:"Plantilla_Acta.md",dateiname:"{date}_Acta_{titel_}"},entscheidung:{label:"Decisi\xF3n",datei:"Plantilla_Decision.md",dateiname:"Decision_{date}_{titel_}"},risiko:{label:"Riesgo",datei:"Plantilla_Riesgo.md",dateiname:"Riesgo_{titel_}"},change:{label:"Solicitud de cambio",datei:"Plantilla_Solicitud_cambio.md",dateiname:"Cambio_{date}_{titel_}"},kontakt:{label:"Parte interesada / contacto",datei:"Plantilla_Parte_interesada.md",dateiname:"Parte_interesada_{titel_}"},report:{label:"Informe de estado",datei:"Plantilla_Informe_estado.md",dateiname:"Informe_{monat}_{titel_}"},abschluss:{label:"Cierre del proyecto",datei:"Plantilla_Cierre_proyecto.md",dateiname:"Cierre_{titel_}"},person:{label:"Miembro del equipo",datei:"Plantilla_Miembro_equipo.md",dateiname:"{titel}"},jourfixe:{label:"Reuni\xF3n peri\xF3dica",datei:"Plantilla_Reunion_periodica.md",dateiname:"REU_{datum}_{serie}"}},t:{nav_heute:"Hoy",nav_tasks:"Tareas",nav_projekte:"Proyectos",nav_dokumentation:"Documentos",nav_vorlage:"Desde plantilla",nav_jourfixe:"Reuniones peri\xF3dicas",nav_team:"Equipo",nav_suche:"B\xFAsqueda",nav_einstellungen:"Ajustes",jetzt_aktualisieren:"Actualizar ahora",letzter_sync:"\xDAltima sincronizaci\xF3n",noch_kein_sync:"Sin sincronizaci\xF3n todav\xEDa",auto_sync:"Sincronizaci\xF3n autom\xE1tica diaria a las {zeit}",sync_manuell:"manual",sync_geplant:"programada",sprache:"Idioma",heute:"hoy",ueberfaellig:"vencidas",demnaechst:"pr\xF3ximas",geplant:"Planificadas",ohne_datum:"Sin fecha",erledigt:"Completadas",offen:"abiertas",alle:"\u2013 todos \u2013",filtern:"Filtrar",anlegen:"Crear",speichern:"Guardar",bis:"hasta",titel:"T\xEDtulo",typ:"Tipo",projekt:"Proyecto",start:"Inicio",ende:"Fin",prio:"Prio",prioritaet:"Prioridad",fortschritt:"Progreso",aktion:"Acci\xF3n",task:"Tarea",status:"Estado",datum:"Fecha",name:"Nombre",geaendert:"Modificado",beschreibung:"Descripci\xF3n",verantwortlich:"Responsable",faellig:"Vence",ohne_projekt:"\u2013 sin proyecto \u2013",in_obsidian_oeffnen:"Abrir en Obsidian",zuletzt_geaendert:"Modificados recientemente",name_oder_kuerzel:"Nombre o iniciales",st_offen:"abierta",st_in_arbeit:"en curso",st_wartend:"en espera",st_erledigt:"completada",pr_hoch:"alta",pr_mittel:"media",pr_niedrig:"baja",typ_task:"Tarea",typ_meeting:"Acta",typ_entscheidung:"Decisi\xF3n",typ_risiko:"Riesgo",typ_change:"Cambio",typ_kontakt:"Parte interesada",typ_report:"Informe",typ_abschluss:"Cierre",typ_person:"Persona",typ_jourfixe:"Reuni\xF3n peri\xF3dica",typ_projekt:"Proyecto",typ_planer:"Agenda",typ_notiz:"Nota",typ_readme:"Readme",typ_vorlage:"Plantilla",datum_platzhalter:"DD/MM/AAAA",datum_fehler:"Introduzca la fecha como DD/MM/AAAA, p. ej. 24/12/2026",kalender_oeffnen:"Abrir calendario",keine_tasks:"No hay tareas",wieder_oeffnen:"Reabrir",als_erledigt:"Marcar como completada",tage_ueber:"{n} d de retraso",heute_faellig:"vence hoy",auf_morgen:"Mover inicio/fin a ma\xF1ana",plus_1_tag:"+1 d\xEDa",neuer_task:"Nueva tarea",bsp_task:"p. ej. Preparar el kick-off",checkliste_zeilen:"Lista de control (una l\xEDnea por punto)",task_anlegen:"Crear tarea",ordner_im_projekt:"Carpeta del proyecto",projektordner_oben:"\u2013 Carpeta del proyecto (nivel superior) \u2013",ordner_live:"La lista se lee en directo de la b\xF3veda, incluidas las carpetas creadas a mano.",hilfe_tasks:"<b>C\xF3mo reconoce el agente las tareas:</b> cualquier archivo <code>Task_*.md</code> (o con <code>typ: task</code>) en la b\xF3veda. Campos: <code>start</code>, <code>ende</code> (fin), <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code> (responsable).",heutige_tasks:"Tareas de hoy",nichts_heute:"Nada pendiente para hoy. \u{1F389}",demnaechst_tage:"Pr\xF3ximas ({n} d\xEDas)",nichts_geplant:"Nada planificado.",bestehende_projekte:"Proyectos existentes",offene_tasks:"Tareas abiertas",struktur:"Estructura",projekte_unvollstaendig:"{n} proyecto(s) sin todas las carpetas est\xE1ndar.",alle_ergaenzen:"Completar todos los proyectos",vollstaendig:"completo",ergaenzen:"completar",ergaenzen_hilfe:"A\xF1adir las carpetas y archivos readme que faltan",dokument:"Documento",noch_keine_projekte:"Todav\xEDa no hay proyectos.",neues_projekt:"Crear proyecto nuevo",projektname:"Nombre del proyecto",bsp_projekt:"p. ej. Migraci\xF3n M365 \u2013 Ejemplo S.A.",kunde_optional:"Cliente / patrocinador (opcional)",projektleitung:"Jefe de proyecto",geplantes_ende:"Fin previsto",kurzbeschreibung:"Breve descripci\xF3n / objetivo (opcional)",projekt_anlegen:"Crear proyecto",wird_angelegt_unter:"Se crear\xE1 en",vault_root:"(ra\xEDz de la b\xF3veda)",uebersicht:"resumen",p_titel:"Proyecto",p_ziele:"Objetivos",p_meilensteine:"Hitos",p_meilenstein:"Hito",p_termin:"Fecha",p_status:"Estado",p_struktur:"Estructura",p_offene_tasks:"Tareas abiertas (requiere el plugin de la comunidad Dataview)",r_zweck:"Finalidad de esta carpeta",r_inhalt:"Contenido / resumen",r_hinweise:"Notas",hilfe_dokumentation:"Documentos del proyecto a partir de plantillas. Con un proyecto se guardan autom\xE1ticamente en la subcarpeta adecuada. Las plantillas est\xE1n en {ordner}/ y se pueden adaptar en Obsidian.",neues_dokument:"Nuevo documento",hilfe_aktionspunkte:"Consejo: cree tambi\xE9n una tarea para cada acci\xF3n de un acta; as\xED aparecer\xE1 en Hoy y en el miembro del equipo.",vorlage_titel:"Crear desde plantilla",hilfe_vorlage:"Crea un nuevo archivo Markdown a partir de una plantilla directamente en el proyecto y la carpeta elegidos. Se ofrecen todos los archivos de {ordner}/, tambi\xE9n los propios.",vorlagen:"Plantillas",vorlage:"Plantilla",eigene:"propia",standardordner:"carpeta predeterminada",verwenden:"usar",bearbeiten:"editar",neue_notiz_vorlage:"Nueva nota desde plantilla",hilfe_eigene_vorlage:"Plantilla propia: guarde un archivo Markdown en <code>{ordner}/</code>. Los marcadores <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> y <code>{{{{projekt}}}}</code> se sustituyen. Con <code>zielordner: {beispiel}</code> en el frontmatter define la carpeta preseleccionada.",ohne_projekt_in:"Sin proyecto, la nota se guarda en {ordner}/.",serie:"Serie",erledigte_zeigen:"mostrar acciones completadas",naechster_termin:"Pr\xF3xima reuni\xF3n",vorbei:"pasada",in_n_tagen:"en {n} d\xEDas",kein_termin:"No hay pr\xF3xima reuni\xF3n registrada",n_offene_pendenzen:"{n} acciones abiertas",n_sitzungen:"{n} reuniones",letzte:"\xDAltima",moderation:"Moderaci\xF3n",pendenzen:"Acciones",n_offen:"{n} abiertas",keine_pendenzen:"No hay acciones abiertas.",sitzungen:"Reuniones",sitzung:"Reuni\xF3n",noch_keine_sitzungen:"Todav\xEDa no hay reuniones. Cree la primera a la derecha.",neue_pendenz:"Nueva acci\xF3n",pendenz:"Acci\xF3n",bsp_pendenz:"p. ej. Pedir una oferta",faellig_bis:"Vence el",pendenz_anlegen:"Crear acci\xF3n",hilfe_pendenzen:"Las acciones son tareas normales (campo <code>jourfixe</code>). Tambi\xE9n aparecen en Hoy, Tareas y Equipo.",zuerst_sitzung:"Cree primero una reuni\xF3n; as\xED se crea la serie.",neue_sitzung:"Nueva reuni\xF3n",neue_serie:"+ Nueva serie \u2026",name_neue_serie:"Nombre de la nueva serie",bsp_serie:"p. ej. Equipo del proyecto, Comit\xE9 de direcci\xF3n",turnus:"Frecuencia",tu_woechentlich:"semanal",tu_2wochen:"cada 2 semanas",tu_4wochen:"cada 4 semanas",tu_monatlich:"mensual",tu_einmalig:"\u2013 \xFAnica \u2013",aus_turnus:"(vac\xEDo = calcular seg\xFAn la frecuencia)",teilnehmende:"Participantes",namen_komma:"Nombres separados por comas",traktanden_zeilen:"Orden del d\xEDa (una l\xEDnea por punto)",bsp_agenda:"Revisar acciones&#10;Estado del proyecto&#10;Varios",sitzung_anlegen:"Crear reuni\xF3n",hilfe_sitzung:"La nota de la reuni\xF3n incluye autom\xE1ticamente las acciones abiertas de la serie. Ubicaci\xF3n: <code>{ordner}/&lt;serie&gt;/</code>",jf_pendenz:"Acci\xF3n",jf_keine_pendenzen:"No hay acciones abiertas.",jf_pendenzen_durchgehen:"Revisar acciones",jf_aus_sitzung:"De la reuni\xF3n",vertretung:"Suplente",n_offene_tasks:"{n} tareas abiertas",n_weitere:"+ {n} m\xE1s",noch_kein_team:"Todav\xEDa no hay miembros del equipo.",neues_teammitglied:"Nuevo miembro del equipo",vorname_nachname:"Nombre Apellido",kuerzel:"Iniciales",bsp_kuerzel:"p. ej. JGL",rolle:"Rol",bsp_rolle:"p. ej. Jefe de proyecto",team:"Equipo",standort:"Sede",email:"Correo electr\xF3nico",telefon:"Tel\xE9fono",skills_komma:"Competencias (separadas por comas)",bsp_skills:"Scrum, M365, Redes",hilfe_team:"Una tarea se asigna a una persona cuando el campo <code>verantwortlich</code> contiene su nombre o sus iniciales (varios separados por comas).",suche_titel:"Buscar en toda la b\xF3veda",suche_platzhalter:"T\xE9rminos (deben aparecer todas las palabras)",suchen:"Buscar",n_treffer:"{n} resultados",keine_treffer:"Sin resultados.",sprache_waehlen:"Idioma de la interfaz y de las nuevas plantillas",hilfe_sprache:"En una b\xF3veda sin proyectos, los nombres de carpeta y la estructura del proyecto tambi\xE9n se adaptan al idioma. Las carpetas y notas existentes nunca se renombran.",vault_und_ordner:"B\xF3veda y carpetas",speichern_einlesen:"Guardar y leer",konfiguration:"Configuraci\xF3n",datenbank:"Base de datos",sync_protokoll:"Registro de sincronizaci\xF3n",geplant_offen:"La ejecuci\xF3n programada de hoy est\xE1 pendiente.",geplant_erledigt:"La ejecuci\xF3n programada de hoy se ha realizado.",zeitpunkt:"Momento",art:"Tipo",dateien:"Archivos",cfg_vault_path:"Ruta de la b\xF3veda de Obsidian",cfg_projekt_ordner:"Carpeta de proyectos (vac\xEDo = ra\xEDz de la b\xF3veda)",cfg_task_ordner:"Carpeta de tareas sin proyecto",cfg_notiz_ordner:"Carpeta de notas sin proyecto",cfg_vorlagen_ordner:"Carpeta de plantillas",cfg_planer_ordner:"Carpeta de agenda (resumen + archivo)",cfg_team_ordner:"Carpeta de miembros del equipo",cfg_jourfixe_ordner:"Carpeta de reuniones peri\xF3dicas",cfg_task_standard_ordner:"Carpeta predeterminada para tareas del proyecto (vac\xEDo = carpeta del proyecto)",cfg_sync_zeit:"Actualizaci\xF3n diaria (HH:MM)",cfg_demnaechst_tage:"\xABPr\xF3ximas\xBB = pr\xF3ximos \u2026 d\xEDas",pl_titel:"Resumen del d\xEDa",pl_hinweis:"Generado autom\xE1ticamente por Obsidian-Agent \u2013 los cambios en este archivo se sobrescribir\xE1n.",pl_demnaechst:"Pr\xF3ximas \u2013 siguientes {n} d\xEDas",pl_erledigt:"Completadas desde ayer",m_sync_ok:"Actualizado: {dateien} archivos le\xEDdos, {heute} tareas hoy, {offen} abiertas ({ms} ms).",m_task_angelegt:"Tarea creada: {pfad}",m_notiz_angelegt:"Nota creada: {pfad}",m_projekt_angelegt:"Proyecto creado o completado: {pfad} ({n} subcarpetas con archivos readme)",m_projekte_ergaenzt:"{projekte} proyectos completados, {ordner} carpetas creadas. Los archivos existentes no se han modificado.",m_sitzung_angelegt:"Reuni\xF3n creada: {pfad}. Incluye las acciones abiertas de la serie.",m_pendenz_angelegt:"Acci\xF3n creada: {pfad}",m_person_angelegt:"Miembro del equipo creado: {pfad}",m_sprache_gesetzt:"Idioma guardado.",m_sprache_ordner:"Idioma guardado. Los nombres de carpeta y la estructura del proyecto se han adaptado.",m_einstellungen_ok:"Ajustes guardados y b\xF3veda le\xEDda.",m_einstellungen_vault_fehlt:"Guardado, pero la carpeta de la b\xF3veda no existe: {pfad}",m_vault_setzen:"No se encuentra la carpeta de la b\xF3veda: {pfad}. Ind\xEDquela en los ajustes.",m_vault_fehlt:"B\xF3veda no encontrada: {pfad}",m_pfad_ausserhalb:"La ruta est\xE1 fuera de la b\xF3veda.",m_projektname_fehlt:"Introduzca un nombre de proyecto.",m_titel_fehlt:"Falta el t\xEDtulo.",m_ende_vor_start:"La fecha de fin es anterior a la de inicio.",m_projekt_fehlt:"El proyecto \xAB{projekt}\xBB no existe.",m_ordner_nicht_im_projekt:"La carpeta elegida no est\xE1 dentro del proyecto.",m_ordner_weg:"La carpeta \xAB{ordner}\xBB ya no existe en el proyecto \xAB{projekt}\xBB. Recargue la p\xE1gina.",m_status_ungueltig:"Estado no v\xE1lido.",m_typ_unbekannt:"Tipo de documento desconocido.",m_vorlage_fehlt:"Plantilla no encontrada. Recargue la p\xE1gina.",m_name_fehlt:"Falta el nombre.",m_person_existiert:"El miembro del equipo ya existe: {pfad}",m_serie_fehlt:"Elija una serie o introduzca un nombre nuevo.",m_serie_waehlen:"Elija una serie de reuniones.",v_beschreibung:"Descripci\xF3n",v_checkliste:"Lista de control",v_notizen:"Notas",v_protokoll:"Acta",v_datum:"Fecha",v_projekt:"Proyecto",v_teilnehmende:"Participantes",v_traktanden:"Orden del d\xEDa",v_ergebnisse:"Debate / resultados",v_entscheidungen:"Decisiones",v_aktionspunkte:"Acciones",v_tipp_aktion:"Consejo: cree una tarea en el agente para cada acci\xF3n; as\xED aparecer\xE1 en el resumen del d\xEDa.",v_was:"Qu\xE9",v_wer:"Qui\xE9n",v_bis:"Hasta",v_entscheidung:"Decisi\xF3n",v_kontext:"Contexto",v_kontext_hilfe:"\xBFQu\xE9 hay que decidir y por qu\xE9 ahora?",v_optionen:"Opciones",v_beschluss:"Decisi\xF3n tomada",v_begruendung:"Justificaci\xF3n",v_konsequenzen:"Consecuencias",v_risiko:"Riesgo",v_ursachen:"Causas",v_folgen:"Posibles consecuencias",v_bewertung:"Evaluaci\xF3n",v_wahrscheinlichkeit:"Probabilidad",v_auswirkung:"Impacto",v_einstufung:"Nivel",v_massnahmen:"Medidas",v_verlauf:"Historial",v_erfasst:"Riesgo registrado",v_change:"Solicitud de cambio",v_auswirkungen:"Impactos",v_bereich:"\xC1rea",v_termine:"Plazos",v_kosten:"Costes",v_umfang:"Alcance",v_entscheid:"Decisi\xF3n",v_umsetzung:"Implementaci\xF3n",v_feld:"Campo",v_wert:"Valor",v_firma:"Empresa",v_rolle:"Rol",v_telefon:"Tel\xE9fono",v_email:"Correo electr\xF3nico",v_einfluss:"Influencia / inter\xE9s",v_erwartungen:"Expectativas",v_report:"Informe de estado",v_zusammenfassung:"Resumen",v_status:"Estado",v_ampel:"Sem\xE1foro",v_kommentar:"Comentario",v_qualitaet:"Calidad",v_erreicht:"Logrado desde el \xFAltimo informe",v_naechste_schritte:"Pr\xF3ximos pasos",v_risiken_probleme:"Riesgos / problemas",v_abschluss:"Cierre del proyecto",v_zielerreichung:"Cumplimiento de objetivos",v_offene_punkte:"Puntos abiertos",v_lessons:"Lecciones aprendidas",v_uebergabe:"Traspaso a operaciones",v_abnahme:"Aceptaci\xF3n",v_name:"Nombre",v_team:"Equipo",v_standort:"Sede",v_vertretung:"Suplente",v_aufgaben:"Tareas y responsabilidades",v_skills:"Competencias / certificaciones",v_abwesenheiten:"Ausencias",v_von:"Desde",v_grund:"Motivo",v_moderation:"Moderaci\xF3n",v_naechster_termin:"Pr\xF3xima reuni\xF3n",v_offene_pendenzen:"Acciones abiertas (antes de la reuni\xF3n)",v_diskussion:"Informaci\xF3n / debate",v_beschluesse:"Acuerdos",v_neue_pendenzen:"Nuevas acciones",v_tipp_pendenz:"Registre las nuevas acciones en Obsidian-Agent en Reuniones peri\xF3dicas \u2192 Nueva acci\xF3n. Aparecer\xE1n tambi\xE9n en Tareas, Hoy y Equipo."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Descripci\xF3n
{{beschreibung}}

## Lista de control
{{checkliste}}

## Notas
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Acta: {{title}}
**Fecha:** {{date}}  **Proyecto:** {{projekt}}

## Participantes
-

## Orden del d\xEDa
1.

## Debate / resultados
-

## Decisiones
-

## Acciones
> Consejo: cree una tarea en el agente para cada acci\xF3n; as\xED aparecer\xE1 en el resumen del d\xEDa.

| Qu\xE9 | Qui\xE9n | Hasta |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# Decisi\xF3n: {{title}}

## Contexto
\xBFQu\xE9 hay que decidir y por qu\xE9 ahora?

## Opciones
1.
2.

## Decisi\xF3n tomada

## Justificaci\xF3n

## Consecuencias
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Riesgo: {{title}}

## Descripci\xF3n

## Causas

## Posibles consecuencias

## Evaluaci\xF3n
| Probabilidad | Impacto | Nivel |
|-----|-----|-----|
|     |     |     |

## Medidas
- [ ]

## Historial
- {{date}} \u2013 Riesgo registrado
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# Solicitud de cambio: {{title}}

## Descripci\xF3n

## Justificaci\xF3n

## Impactos
| \xC1rea | Impacto |
|-----|-----|
| Plazos | |
| Costes | |
| Alcance | |

## Decisi\xF3n

## Implementaci\xF3n
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| Campo | Valor |
|------|------|
| Empresa | |
| Rol | |
| Tel\xE9fono | |
| Correo electr\xF3nico | |
| Influencia / inter\xE9s | |

## Expectativas

## Notas
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Informe de estado: {{title}}

## Resumen

## Estado
| \xC1rea | Sem\xE1foro | Comentario |
|-----|-----|-----|
| Plazos | | |
| Costes | | |
| Alcance | | |
| Calidad | | |

## Logrado desde el \xFAltimo informe

## Pr\xF3ximos pasos

## Riesgos / problemas
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# Cierre del proyecto: {{title}}

## Cumplimiento de objetivos

## Puntos abiertos
- [ ]

## Lecciones aprendidas
-

## Traspaso a operaciones

## Aceptaci\xF3n
| Rol | Nombre | Fecha |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| Campo | Valor |
|------|------|
| Rol | {{rolle}} |
| Equipo | {{team}} |
| Correo electr\xF3nico | {{email}} |
| Tel\xE9fono | {{telefon}} |
| Sede | {{standort}} |
| Suplente | {{vertretung}} |

## Tareas y responsabilidades
-

## Competencias / certificaciones
{{skills}}

## Ausencias
| Desde | Hasta | Motivo |
|-----|-----|-------|
|     |     |       |

## Notas
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Fecha:** {{datum}} \xB7 **Moderaci\xF3n:** {{moderation}} \xB7 **Pr\xF3xima reuni\xF3n:** {{naechster_termin}}
**Participantes:** {{teilnehmer}}

## Orden del d\xEDa
{{agenda}}

## Acciones abiertas (antes de la reuni\xF3n)
{{pendenzen}}

## Informaci\xF3n / debate
-

## Acuerdos
-

## Nuevas acciones
> Registre las nuevas acciones en Obsidian-Agent en Reuniones peri\xF3dicas \u2192 Nueva acci\xF3n. Aparecer\xE1n tambi\xE9n en Tareas, Hoy y Equipo.
`}},ro:{code:"ro",name:"Rom\xE2n\u0103",html_lang:"ro",datumformat:"%d.%m.%Y",wochentage:["luni","mar\u021Bi","miercuri","joi","vineri","s\xE2mb\u0103t\u0103","duminic\u0103"],ordner:{projekt_ordner:"Proiecte",task_ordner:"Sarcini",notiz_ordner:"Notite",vorlagen_ordner:"_Sabloane",planer_ordner:"Planificator",team_ordner:"Echipa",jourfixe_ordner:"Sedinte"},projekt_praefix:"_Proiect_",pendenzen_ordner:"Actiuni",jf_praefix:"SED_",planer:{datei:"Azi",archiv:"Arhiva",praefix:"Rezumat_"},struktur:[{rolle:"auftrag",name:"01_Mandat_si_Contracte",zweck:"Mandatul proiectului, oferte, contracte, comenzi \u0219i acte adi\u021Bionale."},{rolle:"stakeholder",name:"02_Parti_interesate",zweck:"Sponsor, persoane de contact, roluri, escaladare \u0219i comunicare."},{rolle:"planung",name:"03_Planificare",zweck:"Planul proiectului, jaloane, resurse, buget \u0219i decizii."},{rolle:"umsetzung",name:"04_Implementare",zweck:"Livrabile, concepte, documenta\u021Bie tehnic\u0103 \u0219i teste."},{rolle:"risiken",name:"05_Riscuri_si_Modificari",zweck:"Riscuri, puncte deschise \u0219i cereri de modificare."},{rolle:"reporting",name:"06_Raportare",zweck:"Rapoarte de stare, indicatori \u0219i comitet de coordonare."},{rolle:"protokolle",name:"07_Procese-verbale",zweck:"Procese-verbale, \u0219edin\u021Be periodice \u0219i coresponden\u021B\u0103 important\u0103."},{rolle:"abschluss",name:"08_Inchidere",zweck:"Recep\u021Bie, predare c\u0103tre operare \u0219i lec\u021Bii \xEEnv\u0103\u021Bate."}],vorlagen:{task:{label:"Sarcin\u0103",datei:"Sablon_Sarcina.md",dateiname:"Task_{titel_}"},meeting:{label:"Proces-verbal",datei:"Sablon_Proces-verbal.md",dateiname:"{date}_PV_{titel_}"},entscheidung:{label:"Decizie",datei:"Sablon_Decizie.md",dateiname:"Decizie_{date}_{titel_}"},risiko:{label:"Risc",datei:"Sablon_Risc.md",dateiname:"Risc_{titel_}"},change:{label:"Cerere de modificare",datei:"Sablon_Cerere_modificare.md",dateiname:"Modificare_{date}_{titel_}"},kontakt:{label:"Parte interesat\u0103 / contact",datei:"Sablon_Parte_interesata.md",dateiname:"Parte_interesata_{titel_}"},report:{label:"Raport de stare",datei:"Sablon_Raport_stare.md",dateiname:"Raport_{monat}_{titel_}"},abschluss:{label:"\xCEnchiderea proiectului",datei:"Sablon_Inchidere_proiect.md",dateiname:"Inchidere_{titel_}"},person:{label:"Membru al echipei",datei:"Sablon_Membru_echipa.md",dateiname:"{titel}"},jourfixe:{label:"\u0218edin\u021B\u0103 periodic\u0103",datei:"Sablon_Sedinta_periodica.md",dateiname:"SED_{datum}_{serie}"}},t:{nav_heute:"Azi",nav_tasks:"Sarcini",nav_projekte:"Proiecte",nav_dokumentation:"Documente",nav_vorlage:"Din \u0219ablon",nav_jourfixe:"\u0218edin\u021Be periodice",nav_team:"Echip\u0103",nav_suche:"C\u0103utare",nav_einstellungen:"Set\u0103ri",jetzt_aktualisieren:"Actualizeaz\u0103 acum",letzter_sync:"Ultima sincronizare",noch_kein_sync:"Nicio sincronizare \xEEnc\u0103",auto_sync:"Sincronizare automat\u0103 zilnic la {zeit}",sync_manuell:"manual\u0103",sync_geplant:"programat\u0103",sprache:"Limba",heute:"azi",ueberfaellig:"\xEEnt\xE2rziate",demnaechst:"\xEEn cur\xE2nd",geplant:"Planificate",ohne_datum:"F\u0103r\u0103 dat\u0103",erledigt:"Finalizate",offen:"deschise",alle:"\u2013 toate \u2013",filtern:"Filtreaz\u0103",anlegen:"Creeaz\u0103",speichern:"Salveaz\u0103",bis:"p\xE2n\u0103 la",titel:"Titlu",typ:"Tip",projekt:"Proiect",start:"\xCEnceput",ende:"Sf\xE2r\u0219it",prio:"Prio",prioritaet:"Prioritate",fortschritt:"Progres",aktion:"Ac\u021Biune",task:"Sarcin\u0103",status:"Stare",datum:"Dat\u0103",name:"Nume",geaendert:"Modificat",beschreibung:"Descriere",verantwortlich:"Responsabil",faellig:"Termen",ohne_projekt:"\u2013 f\u0103r\u0103 proiect \u2013",in_obsidian_oeffnen:"Deschide \xEEn Obsidian",zuletzt_geaendert:"Modificate recent",name_oder_kuerzel:"Nume sau ini\u021Biale",st_offen:"deschis\u0103",st_in_arbeit:"\xEEn lucru",st_wartend:"\xEEn a\u0219teptare",st_erledigt:"finalizat\u0103",pr_hoch:"ridicat\u0103",pr_mittel:"medie",pr_niedrig:"sc\u0103zut\u0103",typ_task:"Sarcin\u0103",typ_meeting:"Proces-verbal",typ_entscheidung:"Decizie",typ_risiko:"Risc",typ_change:"Modificare",typ_kontakt:"Parte interesat\u0103",typ_report:"Raport",typ_abschluss:"\xCEnchidere",typ_person:"Persoan\u0103",typ_jourfixe:"\u0218edin\u021B\u0103 periodic\u0103",typ_projekt:"Proiect",typ_planer:"Planificator",typ_notiz:"Noti\u021B\u0103",typ_readme:"Readme",typ_vorlage:"\u0218ablon",datum_platzhalter:"ZZ.LL.AAAA",datum_fehler:"Introduce\u021Bi data \xEEn formatul ZZ.LL.AAAA, de ex. 24.12.2026",kalender_oeffnen:"Deschide calendarul",keine_tasks:"Nicio sarcin\u0103",wieder_oeffnen:"Redeschide",als_erledigt:"Marcheaz\u0103 ca finalizat\u0103",tage_ueber:"{n} z \xEEnt\xE2rziere",heute_faellig:"scadent\u0103 azi",auf_morgen:"Mut\u0103 \xEEnceputul/sf\xE2r\u0219itul pe m\xE2ine",plus_1_tag:"+1 zi",neuer_task:"Sarcin\u0103 nou\u0103",bsp_task:"de ex. Preg\u0103tirea kick-off-ului",checkliste_zeilen:"List\u0103 de verificare (un r\xE2nd per punct)",task_anlegen:"Creeaz\u0103 sarcina",ordner_im_projekt:"Dosar \xEEn proiect",projektordner_oben:"\u2013 Dosarul proiectului (nivel superior) \u2013",ordner_live:"Lista este citit\u0103 direct din vault, inclusiv dosarele create manual.",hilfe_tasks:"<b>Cum recunoa\u0219te agentul sarcinile:</b> orice fi\u0219ier <code>Task_*.md</code> (sau cu <code>typ: task</code>) din vault. C\xE2mpuri: <code>start</code>, <code>ende</code> (sf\xE2r\u0219it), <code>status</code> (offen / in_arbeit / wartend / erledigt), <code>prioritaet</code> (hoch / mittel / niedrig), <code>projekt</code>, <code>verantwortlich</code> (responsabil).",heutige_tasks:"Sarcinile de azi",nichts_heute:"Nimic programat pentru azi. \u{1F389}",demnaechst_tage:"\xCEn cur\xE2nd ({n} zile)",nichts_geplant:"Nimic planificat.",bestehende_projekte:"Proiecte existente",offene_tasks:"Sarcini deschise",struktur:"Structur\u0103",projekte_unvollstaendig:"{n} proiect(e) f\u0103r\u0103 toate dosarele standard.",alle_ergaenzen:"Completeaz\u0103 toate proiectele",vollstaendig:"complet",ergaenzen:"completeaz\u0103",ergaenzen_hilfe:"Adaug\u0103 dosarele \u0219i fi\u0219ierele readme lips\u0103",dokument:"Document",noch_keine_projekte:"\xCEnc\u0103 nu exist\u0103 proiecte.",neues_projekt:"Creeaz\u0103 un proiect nou",projektname:"Numele proiectului",bsp_projekt:"de ex. Migrare M365 \u2013 Exemplu SRL",kunde_optional:"Client / sponsor (op\u021Bional)",projektleitung:"Manager de proiect",geplantes_ende:"Sf\xE2r\u0219it planificat",kurzbeschreibung:"Scurt\u0103 descriere / obiectiv (op\u021Bional)",projekt_anlegen:"Creeaz\u0103 proiectul",wird_angelegt_unter:"Va fi creat \xEEn",vault_root:"(r\u0103d\u0103cina vault-ului)",uebersicht:"prezentare",p_titel:"Proiect",p_ziele:"Obiective",p_meilensteine:"Jaloane",p_meilenstein:"Jalon",p_termin:"Dat\u0103",p_status:"Stare",p_struktur:"Structur\u0103",p_offene_tasks:"Sarcini deschise (necesit\u0103 pluginul comunit\u0103\u021Bii Dataview)",r_zweck:"Scopul acestui dosar",r_inhalt:"Con\u021Binut / prezentare",r_hinweise:"Observa\u021Bii",hilfe_dokumentation:"Documente de proiect din \u0219abloane. Cu un proiect, ele ajung automat \xEEn subdosarul potrivit. \u0218abloanele se afl\u0103 \xEEn {ordner}/ \u0219i pot fi adaptate \xEEn Obsidian.",neues_dokument:"Document nou",hilfe_aktionspunkte:"Sfat: crea\u021Bi \u0219i c\xE2te o sarcin\u0103 pentru fiecare ac\u021Biune dintr-un proces-verbal; astfel apare la Azi \u0219i la membrul echipei.",vorlage_titel:"Creeaz\u0103 din \u0219ablon",hilfe_vorlage:"Creeaz\u0103 un fi\u0219ier Markdown nou dintr-un \u0219ablon, direct \xEEn proiectul \u0219i dosarul ales. Sunt oferite toate fi\u0219ierele din {ordner}/, inclusiv cele proprii.",vorlagen:"\u0218abloane",vorlage:"\u0218ablon",eigene:"propriu",standardordner:"dosar implicit",verwenden:"folose\u0219te",bearbeiten:"editeaz\u0103",neue_notiz_vorlage:"Noti\u021B\u0103 nou\u0103 din \u0219ablon",hilfe_eigene_vorlage:"\u0218ablon propriu: salva\u021Bi un fi\u0219ier Markdown \xEEn <code>{ordner}/</code>. Substituentele <code>{{{{title}}}}</code>, <code>{{{{date}}}}</code> \u0219i <code>{{{{projekt}}}}</code> sunt \xEEnlocuite. Cu <code>zielordner: {beispiel}</code> \xEEn frontmatter stabili\u021Bi dosarul preselectat.",ohne_projekt_in:"F\u0103r\u0103 proiect, noti\u021Ba ajunge \xEEn {ordner}/.",serie:"Serie",erledigte_zeigen:"afi\u0219eaz\u0103 ac\u021Biunile finalizate",naechster_termin:"Urm\u0103toarea \u0219edin\u021B\u0103",vorbei:"trecut\u0103",in_n_tagen:"peste {n} zile",kein_termin:"Nicio \u0219edin\u021B\u0103 urm\u0103toare \xEEnregistrat\u0103",n_offene_pendenzen:"{n} ac\u021Biuni deschise",n_sitzungen:"{n} \u0219edin\u021Be",letzte:"Ultima",moderation:"Moderare",pendenzen:"Ac\u021Biuni",n_offen:"{n} deschise",keine_pendenzen:"Nicio ac\u021Biune deschis\u0103.",sitzungen:"\u0218edin\u021Be",sitzung:"\u0218edin\u021B\u0103",noch_keine_sitzungen:"\xCEnc\u0103 nu exist\u0103 \u0219edin\u021Be. Crea\u021Bi prima \xEEn dreapta.",neue_pendenz:"Ac\u021Biune nou\u0103",pendenz:"Ac\u021Biune",bsp_pendenz:"de ex. Solicitarea unei oferte",faellig_bis:"Termen",pendenz_anlegen:"Creeaz\u0103 ac\u021Biunea",hilfe_pendenzen:"Ac\u021Biunile sunt sarcini obi\u0219nuite (c\xE2mpul <code>jourfixe</code>). Apar \u0219i la Azi, Sarcini \u0219i Echip\u0103.",zuerst_sitzung:"Crea\u021Bi mai \xEEnt\xE2i o \u0219edin\u021B\u0103; astfel se creeaz\u0103 seria.",neue_sitzung:"\u0218edin\u021B\u0103 nou\u0103",neue_serie:"+ Serie nou\u0103 \u2026",name_neue_serie:"Numele noii serii",bsp_serie:"de ex. Echipa de proiect, Comitetul de coordonare",turnus:"Frecven\u021B\u0103",tu_woechentlich:"s\u0103pt\u0103m\xE2nal",tu_2wochen:"la 2 s\u0103pt\u0103m\xE2ni",tu_4wochen:"la 4 s\u0103pt\u0103m\xE2ni",tu_monatlich:"lunar",tu_einmalig:"\u2013 o singur\u0103 dat\u0103 \u2013",aus_turnus:"(gol = calculat din frecven\u021B\u0103)",teilnehmende:"Participan\u021Bi",namen_komma:"Nume separate prin virgul\u0103",traktanden_zeilen:"Ordinea de zi (un r\xE2nd per punct)",bsp_agenda:"Revizuirea ac\u021Biunilor&#10;Stadiul proiectului&#10;Diverse",sitzung_anlegen:"Creeaz\u0103 \u0219edin\u021Ba",hilfe_sitzung:"Noti\u021Ba \u0219edin\u021Bei con\u021Bine automat ac\u021Biunile deschise ale seriei. Loca\u021Bie: <code>{ordner}/&lt;serie&gt;/</code>",jf_pendenz:"Ac\u021Biune",jf_keine_pendenzen:"Nicio ac\u021Biune deschis\u0103.",jf_pendenzen_durchgehen:"Revizuirea ac\u021Biunilor",jf_aus_sitzung:"Din \u0219edin\u021B\u0103",vertretung:"\xCEnlocuitor",n_offene_tasks:"{n} sarcini deschise",n_weitere:"+ \xEEnc\u0103 {n}",noch_kein_team:"\xCEnc\u0103 nu exist\u0103 membri ai echipei.",neues_teammitglied:"Membru nou al echipei",vorname_nachname:"Prenume Nume",kuerzel:"Ini\u021Biale",bsp_kuerzel:"de ex. AIP",rolle:"Rol",bsp_rolle:"de ex. Manager de proiect",team:"Echip\u0103",standort:"Loca\u021Bie",email:"E-mail",telefon:"Telefon",skills_komma:"Competen\u021Be (separate prin virgul\u0103)",bsp_skills:"Scrum, M365, Re\u021Bele",hilfe_team:"O sarcin\u0103 este atribuit\u0103 unei persoane c\xE2nd c\xE2mpul <code>verantwortlich</code> con\u021Bine numele sau ini\u021Bialele ei (mai multe separate prin virgul\u0103).",suche_titel:"C\u0103utare \xEEn tot vault-ul",suche_platzhalter:"Termeni (toate cuvintele trebuie s\u0103 apar\u0103)",suchen:"Caut\u0103",n_treffer:"{n} rezultate",keine_treffer:"Niciun rezultat.",sprache_waehlen:"Limba interfe\u021Bei \u0219i a \u0219abloanelor noi",hilfe_sprache:"\xCEntr-un vault f\u0103r\u0103 proiecte, numele dosarelor \u0219i structura proiectului sunt \u0219i ele adaptate limbii. Dosarele \u0219i noti\u021Bele existente nu sunt niciodat\u0103 redenumite.",vault_und_ordner:"Vault \u0219i dosare",speichern_einlesen:"Salveaz\u0103 \u0219i cite\u0219te",konfiguration:"Configura\u021Bie",datenbank:"Baz\u0103 de date",sync_protokoll:"Jurnal de sincronizare",geplant_offen:"Rularea programat\u0103 de azi este \xEEnc\u0103 \xEEn a\u0219teptare.",geplant_erledigt:"Rularea programat\u0103 de azi a fost efectuat\u0103.",zeitpunkt:"Moment",art:"Tip",dateien:"Fi\u0219iere",cfg_vault_path:"Calea c\u0103tre vault-ul Obsidian",cfg_projekt_ordner:"Dosar pentru proiecte (gol = r\u0103d\u0103cina vault-ului)",cfg_task_ordner:"Dosar pentru sarcini f\u0103r\u0103 proiect",cfg_notiz_ordner:"Dosar pentru noti\u021Be f\u0103r\u0103 proiect",cfg_vorlagen_ordner:"Dosar de \u0219abloane",cfg_planer_ordner:"Dosar planificator (rezumat + arhiv\u0103)",cfg_team_ordner:"Dosar pentru membrii echipei",cfg_jourfixe_ordner:"Dosar pentru \u0219edin\u021Be periodice",cfg_task_standard_ordner:"Dosar implicit pentru sarcini \xEEn proiect (gol = dosarul proiectului)",cfg_sync_zeit:"Actualizare zilnic\u0103 (HH:MM)",cfg_demnaechst_tage:"\u201E\xCEn cur\xE2nd\u201D = urm\u0103toarele \u2026 zile",pl_titel:"Rezumatul zilei",pl_hinweis:"Generat automat de Obsidian-Agent \u2013 modific\u0103rile din acest fi\u0219ier vor fi suprascrise.",pl_demnaechst:"\xCEn cur\xE2nd \u2013 urm\u0103toarele {n} zile",pl_erledigt:"Finalizate de ieri",m_sync_ok:"Actualizat: {dateien} fi\u0219iere citite, {heute} sarcini azi, {offen} deschise ({ms} ms).",m_task_angelegt:"Sarcin\u0103 creat\u0103: {pfad}",m_notiz_angelegt:"Noti\u021B\u0103 creat\u0103: {pfad}",m_projekt_angelegt:"Proiect creat sau completat: {pfad} ({n} subdosare cu fi\u0219iere readme)",m_projekte_ergaenzt:"{projekte} proiecte completate, {ordner} dosare create. Fi\u0219ierele existente nu au fost modificate.",m_sitzung_angelegt:"\u0218edin\u021B\u0103 creat\u0103: {pfad}. Con\u021Bine ac\u021Biunile deschise ale seriei.",m_pendenz_angelegt:"Ac\u021Biune creat\u0103: {pfad}",m_person_angelegt:"Membru al echipei creat: {pfad}",m_sprache_gesetzt:"Limba a fost salvat\u0103.",m_sprache_ordner:"Limba a fost salvat\u0103. Numele dosarelor \u0219i structura proiectului au fost adaptate.",m_einstellungen_ok:"Set\u0103rile au fost salvate \u0219i vault-ul a fost citit.",m_einstellungen_vault_fehlt:"Salvat \u2013 dar dosarul vault-ului nu exist\u0103: {pfad}",m_vault_setzen:"Dosarul vault-ului nu a fost g\u0103sit: {pfad} \u2013 seta\u021Bi-l \xEEn Set\u0103ri.",m_vault_fehlt:"Vault-ul nu a fost g\u0103sit: {pfad}",m_pfad_ausserhalb:"Calea se afl\u0103 \xEEn afara vault-ului.",m_projektname_fehlt:"Introduce\u021Bi numele proiectului.",m_titel_fehlt:"Lipse\u0219te titlul.",m_ende_vor_start:"Data de sf\xE2r\u0219it este \xEEnaintea datei de \xEEnceput.",m_projekt_fehlt:"Proiectul \u201E{projekt}\u201D nu exist\u0103.",m_ordner_nicht_im_projekt:"Dosarul ales nu se afl\u0103 \xEEn proiect.",m_ordner_weg:"Dosarul \u201E{ordner}\u201D nu (mai) exist\u0103 \xEEn proiectul \u201E{projekt}\u201D. Re\xEEnc\u0103rca\u021Bi pagina.",m_status_ungueltig:"Stare nevalid\u0103.",m_typ_unbekannt:"Tip de document necunoscut.",m_vorlage_fehlt:"\u0218ablonul nu a fost g\u0103sit. Re\xEEnc\u0103rca\u021Bi pagina.",m_name_fehlt:"Lipse\u0219te numele.",m_person_existiert:"Membrul echipei exist\u0103 deja: {pfad}",m_serie_fehlt:"Alege\u021Bi o serie sau introduce\u021Bi un nume nou.",m_serie_waehlen:"Alege\u021Bi o serie de \u0219edin\u021Be.",v_beschreibung:"Descriere",v_checkliste:"List\u0103 de verificare",v_notizen:"Noti\u021Be",v_protokoll:"Proces-verbal",v_datum:"Dat\u0103",v_projekt:"Proiect",v_teilnehmende:"Participan\u021Bi",v_traktanden:"Ordinea de zi",v_ergebnisse:"Discu\u021Bii / rezultate",v_entscheidungen:"Decizii",v_aktionspunkte:"Ac\u021Biuni",v_tipp_aktion:"Sfat: crea\u021Bi \xEEn agent c\xE2te o sarcin\u0103 pentru fiecare ac\u021Biune; astfel apare \xEEn rezumatul zilei.",v_was:"Ce",v_wer:"Cine",v_bis:"P\xE2n\u0103 la",v_entscheidung:"Decizie",v_kontext:"Context",v_kontext_hilfe:"Ce trebuie decis \u0219i de ce acum?",v_optionen:"Op\u021Biuni",v_beschluss:"Decizia luat\u0103",v_begruendung:"Justificare",v_konsequenzen:"Consecin\u021Be",v_risiko:"Risc",v_ursachen:"Cauze",v_folgen:"Consecin\u021Be posibile",v_bewertung:"Evaluare",v_wahrscheinlichkeit:"Probabilitate",v_auswirkung:"Impact",v_einstufung:"\xCEncadrare",v_massnahmen:"M\u0103suri",v_verlauf:"Istoric",v_erfasst:"Risc \xEEnregistrat",v_change:"Cerere de modificare",v_auswirkungen:"Efecte",v_bereich:"Domeniu",v_termine:"Termene",v_kosten:"Costuri",v_umfang:"Perimetru",v_entscheid:"Decizie",v_umsetzung:"Implementare",v_feld:"C\xE2mp",v_wert:"Valoare",v_firma:"Firm\u0103",v_rolle:"Rol",v_telefon:"Telefon",v_email:"E-mail",v_einfluss:"Influen\u021B\u0103 / interes",v_erwartungen:"A\u0219tept\u0103ri",v_report:"Raport de stare",v_zusammenfassung:"Rezumat",v_status:"Stare",v_ampel:"Semafor",v_kommentar:"Comentariu",v_qualitaet:"Calitate",v_erreicht:"Realizat de la ultimul raport",v_naechste_schritte:"Pa\u0219ii urm\u0103tori",v_risiken_probleme:"Riscuri / probleme",v_abschluss:"\xCEnchiderea proiectului",v_zielerreichung:"Atingerea obiectivelor",v_offene_punkte:"Puncte deschise",v_lessons:"Lec\u021Bii \xEEnv\u0103\u021Bate",v_uebergabe:"Predare c\u0103tre operare",v_abnahme:"Recep\u021Bie",v_name:"Nume",v_team:"Echip\u0103",v_standort:"Loca\u021Bie",v_vertretung:"\xCEnlocuitor",v_aufgaben:"Sarcini \u0219i responsabilit\u0103\u021Bi",v_skills:"Competen\u021Be / certific\u0103ri",v_abwesenheiten:"Absen\u021Be",v_von:"De la",v_grund:"Motiv",v_moderation:"Moderare",v_naechster_termin:"Urm\u0103toarea \u0219edin\u021B\u0103",v_offene_pendenzen:"Ac\u021Biuni deschise (\xEEnainte de \u0219edin\u021B\u0103)",v_diskussion:"Informa\u021Bii / discu\u021Bii",v_beschluesse:"Hot\u0103r\xE2ri",v_neue_pendenzen:"Ac\u021Biuni noi",v_tipp_pendenz:"\xCEnregistra\u021Bi ac\u021Biunile noi \xEEn Obsidian-Agent la \u0218edin\u021Be periodice \u2192 Ac\u021Biune nou\u0103. Ele apar apoi \u0219i la Sarcini, Azi \u0219i Echip\u0103."},vorlagen_text:{task:`---
typ: task
titel: {{title}}
projekt: {{projekt}}
start: {{start}}
ende: {{ende}}
status: offen
prioritaet: {{prioritaet}}
verantwortlich: {{verantwortlich}}
erstellt: {{date}}
tags: [task]
---
# {{title}}

## Descriere
{{beschreibung}}

## List\u0103 de verificare
{{checkliste}}

## Noti\u021Be
`,meeting:`---
typ: meeting
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
teilnehmende:
tags: [meeting]
---
# Proces-verbal: {{title}}
**Dat\u0103:** {{date}}  **Proiect:** {{projekt}}

## Participan\u021Bi
-

## Ordinea de zi
1.

## Discu\u021Bii / rezultate
-

## Decizii
-

## Ac\u021Biuni
> Sfat: crea\u021Bi \xEEn agent c\xE2te o sarcin\u0103 pentru fiecare ac\u021Biune; astfel apare \xEEn rezumatul zilei.

| Ce | Cine | P\xE2n\u0103 la |
|-----|-----|-----|
|     |     |     |
`,entscheidung:`---
typ: entscheidung
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: vorgeschlagen
tags: [entscheidung]
---
# Decizie: {{title}}

## Context
Ce trebuie decis \u0219i de ce acum?

## Op\u021Biuni
1.
2.

## Decizia luat\u0103

## Justificare

## Consecin\u021Be
`,risiko:`---
typ: risiko
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
wahrscheinlichkeit: mittel
auswirkung: mittel
status: offen
verantwortlich:
tags: [risiko]
---
# Risc: {{title}}

## Descriere

## Cauze

## Consecin\u021Be posibile

## Evaluare
| Probabilitate | Impact | \xCEncadrare |
|-----|-----|-----|
|     |     |     |

## M\u0103suri
- [ ]

## Istoric
- {{date}} \u2013 Risc \xEEnregistrat
`,change:`---
typ: change
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
status: beantragt
prioritaet: mittel
tags: [change]
---
# Cerere de modificare: {{title}}

## Descriere

## Justificare

## Efecte
| Domeniu | Impact |
|-----|-----|
| Termene | |
| Costuri | |
| Perimetru | |

## Decizie

## Implementare
`,kontakt:`---
typ: kontakt
titel: {{title}}
projekt: {{projekt}}
firma:
rolle:
telefon:
email:
einfluss:
tags: [kontakt]
---
# {{title}}

| C\xE2mp | Valoare |
|------|------|
| Firm\u0103 | |
| Rol | |
| Telefon | |
| E-mail | |
| Influen\u021B\u0103 / interes | |

## A\u0219tept\u0103ri

## Noti\u021Be
`,report:`---
typ: report
titel: {{title}}
projekt: {{projekt}}
periode:
erstellt: {{date}}
ampel: gruen
tags: [report]
---
# Raport de stare: {{title}}

## Rezumat

## Stare
| Domeniu | Semafor | Comentariu |
|-----|-----|-----|
| Termene | | |
| Costuri | | |
| Perimetru | | |
| Calitate | | |

## Realizat de la ultimul raport

## Pa\u0219ii urm\u0103tori

## Riscuri / probleme
`,abschluss:`---
typ: abschluss
titel: {{title}}
projekt: {{projekt}}
datum: {{date}}
tags: [abschluss]
---
# \xCEnchiderea proiectului: {{title}}

## Atingerea obiectivelor

## Puncte deschise
- [ ]

## Lec\u021Bii \xEEnv\u0103\u021Bate
-

## Predare c\u0103tre operare

## Recep\u021Bie
| Rol | Nume | Dat\u0103 |
|-----|-----|-----|
|     |     |     |
`,person:`---
typ: person
titel: {{title}}
kuerzel: {{kuerzel}}
rolle: {{rolle}}
team: {{team}}
email: {{email}}
telefon: {{telefon}}
standort: {{standort}}
vertretung: {{vertretung}}
skills: {{skills}}
tags: [team]
---
# {{title}}

| C\xE2mp | Valoare |
|------|------|
| Rol | {{rolle}} |
| Echip\u0103 | {{team}} |
| E-mail | {{email}} |
| Telefon | {{telefon}} |
| Loca\u021Bie | {{standort}} |
| \xCEnlocuitor | {{vertretung}} |

## Sarcini \u0219i responsabilit\u0103\u021Bi
-

## Competen\u021Be / certific\u0103ri
{{skills}}

## Absen\u021Be
| De la | P\xE2n\u0103 la | Motiv |
|-----|-----|-------|
|     |     |       |

## Noti\u021Be
`,jourfixe:`---
typ: jourfixe
titel: {{title}}
serie: {{serie}}
datum: {{datum}}
projekt: {{projekt}}
moderation: {{moderation}}
teilnehmer: {{teilnehmer}}
naechster_termin: {{naechster_termin}}
tags: [jourfixe]
---
# {{title}}

**Dat\u0103:** {{datum}} \xB7 **Moderare:** {{moderation}} \xB7 **Urm\u0103toarea \u0219edin\u021B\u0103:** {{naechster_termin}}
**Participan\u021Bi:** {{teilnehmer}}

## Ordinea de zi
{{agenda}}

## Ac\u021Biuni deschise (\xEEnainte de \u0219edin\u021B\u0103)
{{pendenzen}}

## Informa\u021Bii / discu\u021Bii
-

## Hot\u0103r\xE2ri
-

## Ac\u021Biuni noi
> \xCEnregistra\u021Bi ac\u021Biunile noi \xEEn Obsidian-Agent la \u0218edin\u021Be periodice \u2192 Ac\u021Biune nou\u0103. Ele apar apoi \u0219i la Sarcini, Azi \u0219i Echip\u0103.
`}}}};function Pe(d,n){let e=!1,t=d.replace(/\{\{|\}\}|\{(\w+)\}/g,(i,a)=>i==="{{"?"{":i==="}}"?"}":a!==void 0&&a in n?String(n[a]??""):(e=!0,i));return e?d:t}var K=(d,n=2)=>String(d).padStart(n,"0");function ie(d){return`${d.getFullYear()}-${K(d.getMonth()+1)}-${K(d.getDate())}`}function x(){return ie(new Date)}function re(d=!1){let n=new Date,e=`${ie(n)}T${K(n.getHours())}:${K(n.getMinutes())}`;return d?e:`${e}:${K(n.getSeconds())}`}function B(d,n,e){let t=new Date(d,n-1,e);return t.getFullYear()!==d||t.getMonth()!==n-1||t.getDate()!==e?null:ie(t)}function S(d){if(d==null||d==="")return null;let n=String(d).trim().replace(/^[\[\]"' ]+|[\[\]"' ]+$/g,"");if(!n)return null;let e=/^(\d{4})-(\d{2})-(\d{2})/.exec(n.slice(0,10));if(e&&n.slice(0,10).length===10){let t=B(+e[1],+e[2],+e[3]);if(t)return t}if(e=/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(n))return B(+e[3],+e[2],+e[1]);if(e=/^(\d{1,2})\.(\d{1,2})\.(\d{2})$/.exec(n)){let t=+e[3];return B(t<69?2e3+t:1900+t,+e[2],+e[1])}return(e=/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(n))?B(+e[1],+e[2],+e[3]):(e=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(n))?B(+e[3],+e[2],+e[1]):null}function ne(d){let[n,e,t]=d.split("-").map(Number);return new Date(n,e-1,t)}function H(d,n){let e=ne(d);return e.setDate(e.getDate()+n),ie(e)}function ae(d,n){return Math.round((ne(n).getTime()-ne(d).getTime())/864e5)}function se(d){return(ne(d).getDay()+6)%7}function U(d,n){let[e,t,i]=d.split("-");return n.replace(/%([dmYy%])/g,(a,r)=>r==="d"?i:r==="m"?t:r==="Y"?e:r==="y"?e.slice(2):"%")}function T(d,n=!1){let e=String(d??"").replace(/[\\/:*?"<>|#^\[\],;]/g,"").trim();return e=e.replace(/^\.+|\.+$/g,""),e=e.replace(/\s+/g,n?"_":" "),e.slice(0,120)}function W(d,n){for(let[e,t]of Object.entries(n))d=d.split("{{"+e+"}}").join(t==null?"":String(t));return d.replace(/\{\{[a-z_]+\}\}/g,"")}var Se=/---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|(?![\s\S]))/my,Te=/^\s*[-*+] \[([ xX])\]/gm;function Ee(d){Se.lastIndex=0;let n=Se.exec(d);return n?{inhalt:n[1],ende:n[0].length}:null}function G(d){let n=Ee(d);if(!n)return[{},d];let e={};for(let t of n.inhalt.split(/\r?\n/)){if(!t.trim()||t.trimStart().startsWith("#")||!t.includes(":")||" 	-".includes(t[0]))continue;let i=t.indexOf(":"),a=t.slice(0,i),r=t.slice(i+1).trim();r.length>=2&&r[0]===r[r.length-1]&&(r[0]==='"'||r[0]==="'")&&(r=r.slice(1,-1)),e[a.trim().toLowerCase()]=r}return[e,d.slice(n.ende)]}function M(d){let n=d==null?"":String(d);return n.startsWith("[[")||/[:#]\s|^[\[{&*!|>%@`]/.test(n)&&!/^\[.*\]$/.test(n)?JSON.stringify(n):n}var Ve=d=>d.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function O(d,n){let e=Ee(d);if(!e)return`---
`+Object.entries(n).map(([a,r])=>`${a}: ${M(r)}`).join(`
`)+`
---
`+d;let t=e.inhalt.trim()?e.inhalt.replace(/[\r\n]+$/,"").split(`
`):[];for(let[i,a]of Object.entries(n)){let r=`${i}: ${M(a)}`,s=new RegExp(`^${Ve(i)}\\s*:`,"i"),l=t.findIndex(c=>s.test(c));l>=0?t[l]=r:t.push(r)}return`---
`+t.join(`
`)+`
---
`+d.slice(e.ende)}var he=["offen","in_arbeit","wartend","erledigt"],me=new Set(["erledigt","done","abgeschlossen","fertig","x","true","ja","closed","termine","termin\xE9","completato","completado","finalizat"]),Ce={hoch:0,mittel:1,niedrig:2},Y=["hoch","mittel","niedrig"],fe={woechentlich:7,"2wochen":14,"4wochen":28,monatlich:0},ke=["meeting","entscheidung","risiko","change","kontakt","report","abschluss"],oe={meeting:"protokolle",entscheidung:"planung",risiko:"risiken",change:"risiken",kontakt:"stakeholder",report:"reporting",abschluss:"abschluss",jourfixe:"protokolle",task:""};function De(d,n){if(d.status==="erledigt")return"erledigt";let e=S(d.start),t=S(d.ende);return!e&&!t?"ohne_datum":(e=e||t,t=t||e,t<n?"ueberfaellig":e>n?"geplant":"heute")}function Ae(d,n){let e=fe[n];if(e===void 0)return null;if(e)return H(d,e);let[t,i,a]=d.split("-").map(Number),r=i%12+1,s=t+(i===12?1:0);for(let l of[a,30,29,28]){let c=B(s,r,l);if(c)return c}return null}var ve=xe,F=ve.standard,be=ve.reihenfolge;function L(d){let n=(d||F).toLowerCase().slice(0,2);return be.includes(n)||(n=F),ve.sprachen[n]}function le(){return be.map(d=>[d,L(d).name])}function Q(d,n,e){let t=L(d).t[n];return t===void 0&&(t=L(F).t[n]??n),e&&Object.keys(e).length?Pe(t,e):t}function Re(){try{let n=(window.moment?.locale()||navigator.language||"").toLowerCase().slice(0,2);return be.includes(n)?n:F}catch{return F}}var Z=["projekt_ordner","task_ordner","notiz_ordner","vorlagen_ordner","planer_ordner","team_ordner","jourfixe_ordner"];function Ne(d=F){let n=L(d);return{sprache:n.code,projekt_ordner:n.ordner.projekt_ordner,task_ordner:n.ordner.task_ordner,notiz_ordner:n.ordner.notiz_ordner,vorlagen_ordner:n.ordner.vorlagen_ordner,planer_ordner:n.ordner.planer_ordner,team_ordner:n.ordner.team_ordner,jourfixe_ordner:n.ordner.jourfixe_ordner,task_standard_ordner:"",sync_zeit:"04:00",demnaechst_tage:7,projekt_praefix:n.projekt_praefix,projekt_struktur:n.struktur.map(e=>({...e})),planer_schreiben:!0,beim_start_oeffnen:!1,sync_log:[]}}var y=class extends Error{constructor(e,t={}){super(Q("de",e,t));this.schluessel=e;this.werte=t}},Be=new Set([".obsidian",".trash",".git","node_modules"]);function z(...d){return d.filter(n=>n&&n.length).join("/").replace(/\/+/g,"/").replace(/^\/|\/$/g,"")}var X=d=>d.replace(/\.md$/i,""),q=d=>d.split("/").pop()||d,ze=d=>X(q(d)),ce=class{constructor(n,e,t=async()=>{}){this.io=n;this.cfg=e;this.speichern=t;this.tasksIdx=new Map;this.notizenIdx=new Map;this.syncLaeuft=!1;this.altTasks=null}get L(){return L(this.cfg.sprache)}t(n,e){return Q(this.cfg.sprache,n,e)}meldung(n){return n instanceof y?this.t(n.schluessel,n.werte):n instanceof Error?n.message:String(n)}dmy(n){let e=S(n);return e?U(e,this.L.datumformat):""}typLabel(n){return"typ_"+n in this.L.t?this.t("typ_"+n):n}ordner(n){return(this.cfg[n]||"").replace(/^\/+|\/+$/g,"")}innerhalb(n,e){let t=[];for(let a of z(n,e).split("/"))if(!(!a||a===".")){if(a===".."){t.pop();continue}t.push(a)}let i=t.join("/");if(n&&i!==n&&!i.startsWith(n+"/"))throw new y("m_ordner_nicht_im_projekt");return i}vorlagenBauen(){let n=this.L,e={};for(let[t,i]of Object.entries(n.vorlagen))e[t]={...i,text:n.vorlagen_text[t]};return e}async ensureBasics(){for(let e of Z){let t=this.ordner(e);t&&await this.io.mkdirp(t)}let n=this.ordner("vorlagen_ordner");for(let e of Object.values(this.vorlagenBauen())){let t=z(n,e.datei);this.io.exists(t)||await this.io.write(t,e.text)}}async vorlageText(n){let e=this.vorlagenBauen()[n],t=z(this.ordner("vorlagen_ordner"),e.datei);return this.io.exists(t)?this.io.read(t):e.text}unique(n){if(!this.io.exists(n))return n;let e=/^(.*?)(\.[^./]*)?$/.exec(n);for(let t=2;;t++){let i=`${e[1]}_${t}${e[2]||""}`;if(!this.io.exists(i))return i}}async spracheSetzen(n){let e=L(n);if(e.code===this.cfg.sprache)return!1;let t=L(this.cfg.sprache);this.cfg.sprache=e.code;let i=!1;if(!this.projekte().length){for(let a of Z)this.cfg[a]===t.ordner[a]&&(this.cfg[a]=e.ordner[a]);this.cfg.projekt_struktur=e.struktur.map(a=>({...a})),this.cfg.projekt_praefix=e.projekt_praefix,i=!0}return await this.speichern(),i}projektStruktur(){return(this.cfg.projekt_struktur||[]).filter(n=>n.name)}ordnerFuerRolle(n){return this.projektStruktur().find(e=>e.rolle===n)?.name||""}uebersichtDatei(n){return z(n,`${this.cfg.projekt_praefix||"_Projekt_"}${T(q(n),!0)}.md`)}istProjektordner(n){if(this.io.exists(this.uebersichtDatei(n)))return!0;let e=this.projektStruktur()[0];return!!e&&this.io.isFolder(z(n,e.name))}async readmeSchreiben(n,e,t){let i=q(n),a=z(n,`readme_${i}.md`);if(this.io.exists(a))return;let r=i.split(/_(.*)/s),s=(r.length>1&&/^\d+$/.test(r[0])?r[1]:i).replace(/_/g," "),l=e?`# ${s} \u2013 ${e}`:`# ${s}`;await this.io.write(a,`---
typ: readme
projekt: ${M(e)}
ordner: ${M(i)}
erstellt: ${x()}
tags: [readme]
---
${l}

## ${this.t("r_zweck")}
${t||"-"}

## ${this.t("r_inhalt")}
- 

## ${this.t("r_hinweise")}
- 
`)}projekte(){let n=this.ordner("projekt_ordner");if(n&&!this.io.isFolder(n))return[];let e=this.projektStruktur().map(a=>a.name),t=[],i=this.io.folders(n).sort((a,r)=>a.toLowerCase().localeCompare(r.toLowerCase()));for(let a of i){if(a.startsWith(".")||a.startsWith("_"))continue;let r=z(n,a);if(!n&&!this.istProjektordner(r))continue;let s=0;for(let l of this.tasksIdx.values())l.status!=="erledigt"&&l.projekt===a&&s++;t.push({name:a,pfad:r,offen:s,uebersicht:this.uebersichtDatei(r),vollstaendig:e.every(l=>this.io.isFolder(z(r,l)))})}return t}projektUnterordner(n,e=3){let t=z(this.ordner("projekt_ordner"),T(n));if(!n||!this.io.isFolder(t))return[];let i=[],a=(r,s)=>{let l=this.io.folders(z(t,r)).sort((c,o)=>c.toLowerCase().localeCompare(o.toLowerCase()));for(let c of l){if(c.startsWith("."))continue;let o=z(r,c);i.push({pfad:o,name:c,tiefe:s}),s+1<e&&a(o,s+1)}};return a("",0),i}async projekteErgaenzen(){let n=0,e=0;for(let t of this.projekte()){if(t.vollstaendig)continue;let i=this.projektStruktur().filter(a=>!this.io.isFolder(z(t.pfad,a.name)));await this.projektAnlegen(t.name),n++,e+=i.length}return[n,e]}async projektAnlegen(n,e="",t="",i="",a=""){if(await this.ensureBasics(),n=T(n),!n)throw new y("m_projektname_fehlt");let r=z(this.ordner("projekt_ordner"),n);await this.io.mkdirp(r);let s=x(),l=this.projektStruktur();for(let u of l){let _=z(r,u.name);await this.io.mkdirp(_),await this.readmeSchreiben(_,n,u.zweck||"")}let c=this.uebersichtDatei(r),o=`## ${this.t("p_struktur")}
`;if(this.io.exists(c))await this.io.process(c,u=>{let _=l.map(g=>g.name).filter(g=>!u.includes(`/${g}/readme_${g}|`));if(!_.length||!u.includes(o))return u;let f=_.map(g=>`- [[${z(r,g,`readme_${g}`)}|${g}]]
`).join(""),p=u.indexOf(o),h=u.slice(0,p),v=u.slice(p+o.length),m=v.indexOf(`

`);m=m<0?v.length:m+1;let b=(v.slice(0,m)+f).split(`
`).filter(g=>g.trim());if(b.every(g=>g.startsWith("- [["))){let g=P=>P.slice(P.lastIndexOf("|")+1).toLowerCase();b=b.sort((P,C)=>g(P)<g(C)?-1:g(P)>g(C)?1:0)}return h+o+b.join(`
`)+`
`+v.slice(m)});else{let u=l.map(f=>`- [[${z(r,f.name,"readme_"+f.name)}|${f.name}]]`).join(`
`),_=S(a)||"";await this.io.write(c,`---
typ: projekt
titel: ${M(n)}
projekt: ${M(n)}
kunde: ${M(e)}
projektleitung: ${M(i)}
status: aktiv
start: ${s}
ende: ${_}
erstellt: ${s}
tags: [projekt]
---
# ${this.t("p_titel")}: ${n}

${t}

## ${this.t("p_ziele")}
- 

## ${this.t("p_meilensteine")}
| ${this.t("p_meilenstein")} | ${this.t("p_termin")} | ${this.t("p_status")} |
|---|---|---|
| | | |

${o}${u}

## ${this.t("p_offene_tasks")}
\`\`\`dataview
TABLE start, ende, status, prioritaet, verantwortlich
FROM "${r}"
WHERE typ = "task" AND status != "erledigt"
SORT ende ASC
\`\`\`
`)}return r}async taskAnlegen(n){await this.ensureBasics();let e=(n.titel||"").trim();if(!e)throw new y("m_titel_fehlt");let t=n.projekt||"",i=S(n.start)||x(),a=S(n.ende)||i;if(a<i)throw new y("m_ende_vor_start");let r=Y.includes(n.prioritaet||"")?n.prioritaet:"mittel",s;if(n.ordner!==void 0)s=n.ordner,await this.io.mkdirp(s);else if(t){if(s=z(this.ordner("projekt_ordner"),T(t)),!this.io.isFolder(s))throw new y("m_projekt_fehlt",{projekt:t});let u=(n.unterordner||"").trim().replace(/^[/\\]+|[/\\]+$/g,"");if(u){let _=this.innerhalb(s,u);if(_===s)throw new y("m_ordner_nicht_im_projekt");if(!this.io.isFolder(_))throw new y("m_ordner_weg",{ordner:u,projekt:t});s=_}}else s=this.ordner("task_ordner");let l=this.unique(z(s,`Task_${T(e,!0)}.md`)),c=(n.checkliste||"").split(/\r?\n/).filter(u=>u.trim()).map(u=>`- [ ] ${u.trim()}`).join(`
`)||"- [ ] ",o=W(await this.vorlageText("task"),{title:e,date:x(),projekt:t,start:i,ende:a,prioritaet:r,verantwortlich:n.verantwortlich||"",beschreibung:n.beschreibung||"",checkliste:c});return o=O(o,{typ:"task",titel:e,start:i,ende:a,status:"offen",projekt:t,prioritaet:r,verantwortlich:n.verantwortlich||"",...n.extra||{}}),await this.io.write(l,o),await this.indexFile(l),l}async taskStatusSetzen(n,e){if(!he.includes(e))throw new y("m_status_ungueltig");if(!this.io.exists(n))throw new y("m_pfad_ausserhalb");await this.io.process(n,t=>O(t,{status:e,erledigt_am:e==="erledigt"?x():""})),await this.indexFile(n)}async taskVerschieben(n,e){let t=x();await this.io.process(n,i=>{let[a]=G(i),r=S(a.start)||t,s=S(a.ende)||r,l=ae(r,s),c=H(r>t?r:t,e);return O(i,{start:c,ende:H(c,l)})}),await this.indexFile(n)}tasks(n=x(),e=""){let t={heute:[],ueberfaellig:[],geplant:[],ohne_datum:[],erledigt:[]};for(let r of this.tasksIdx.values()){if(e&&r.projekt!==e)continue;let s={...r};s.kategorie=De(s,n);let l=S(s.ende);s.rest_tage=l?ae(n,l):null,t[s.kategorie].push(s)}let i=r=>[Ce[(r.prioritaet||"").toLowerCase()]??1,r.ende||"9999",r.titel.toLowerCase()],a=(r,s)=>{for(let l=0;l<r.length;l++){let c=r[l],o=s[l];if(c<o)return-1;if(c>o)return 1}return 0};for(let r of["heute","ueberfaellig","ohne_datum"])t[r].sort((s,l)=>a(i(s),i(l)));return t.geplant.sort((r,s)=>a([r.start||"9999",...i(r)],[s.start||"9999",...i(s)])),t.erledigt.sort((r,s)=>a([s.erledigt_am||""],[r.erledigt_am||""])),t}demnaechst(n,e=x()){let t=H(e,Number(this.cfg.demnaechst_tage)||7);return n.geplant.filter(i=>(S(i.start)||"9999")<=t)}notizTypen(){let n=this.vorlagenBauen(),e={};for(let t of ke)e[t]={label:n[t].label,ordner:this.ordnerFuerRolle(oe[t])};return e}async notizAnlegen(n,e,t=""){if(await this.ensureBasics(),!ke.includes(n))throw new y("m_typ_unbekannt");if(e=e.trim(),!e)throw new y("m_titel_fehlt");let i=this.vorlagenBauen()[n],a=x(),r;if(t){let o=z(this.ordner("projekt_ordner"),T(t));if(!this.io.isFolder(o))throw new y("m_projekt_fehlt",{projekt:t});r=z(o,this.ordnerFuerRolle(oe[n]))}else r=z(this.ordner("notiz_ordner"),T(i.label.split(" ")[0]));await this.io.mkdirp(r);let s=i.dateiname.replace(/\{(\w+)\}/g,(o,u)=>({date:a,monat:a.slice(0,7),titel:T(e),titel_:T(e,!0)})[u]??o),l=this.unique(z(r,`${s}.md`)),c=W(await this.vorlageText(n),{title:e,date:a,projekt:t});return c=O(c,{typ:n,titel:e,projekt:t}),await this.io.write(l,c),await this.indexFile(l),l}async vorlagenListe(){await this.ensureBasics();let n=this.ordner("vorlagen_ordner"),e=new Map(Object.entries(this.vorlagenBauen()).map(([a,r])=>[r.datei.toLowerCase(),{k:a,v:r}])),t=[],i=this.io.mdFiles(n).sort((a,r)=>q(a).toLowerCase().localeCompare(q(r).toLowerCase()));for(let a of i){let[r]=G(await this.io.read(a)),s=e.get(q(a).toLowerCase()),l=(r.typ||s?.k||"").toLowerCase(),c=r.zielordner||(l?this.ordnerFuerRolle(oe[l]??""):""),o=s?.v.label||ze(a).replace(/^(Vorlage|Template|Modele|Modello|Plantilla|Sablon)[_ -]*/i,"").replace(/_/g," ");t.push({datei:n?a.slice(n.length+1):a,pfad:a,name:o,typ:l,ziel:c,eigen:!s})}return t}async ausVorlageAnlegen(n,e,t="",i=""){if(await this.ensureBasics(),e=e.trim(),!e)throw new y("m_titel_fehlt");let a=this.ordner("vorlagen_ordner"),r;try{r=this.innerhalb(a,n)}catch{throw new y("m_vorlage_fehlt")}if(!this.io.exists(r)||this.io.isFolder(r))throw new y("m_vorlage_fehlt");let s=x(),l;if(t){let h=z(this.ordner("projekt_ordner"),T(t));if(!this.io.isFolder(h))throw new y("m_projekt_fehlt",{projekt:t});if(l=i.trim()?this.innerhalb(h,i.trim().replace(/^[/\\]+|[/\\]+$/g,"")):h,!this.io.isFolder(l))throw new y("m_ordner_weg",{ordner:i,projekt:t})}else l=this.ordner("notiz_ordner"),await this.io.mkdirp(l);let c=await this.io.read(r),[o]=G(c),u=(o.typ||"").toLowerCase(),_=u==="task"?"Task_":"",f=this.unique(z(l,`${_}${T(e,!!_)}.md`));c=W(c,{title:e,date:s,projekt:t,start:s,ende:s,datum:s,prioritaet:"mittel",status:""});let p={titel:e};return t&&(p.projekt=t),u==="task"&&Object.assign(p,{status:"offen",start:s,ende:s}),c=O(c,p),c=c.replace(/^zielordner:.*\n/m,""),await this.io.write(f,c),await this.indexFile(f),f}letzteNotizen(n=15){return[...this.notizenIdx.values()].filter(e=>!["readme","index","planer","vorlage"].includes(e.typ)).sort((e,t)=>e.geaendert<t.geaendert?1:e.geaendert>t.geaendert?-1:0).slice(0,n)}eintraege(n){return[...this.notizenIdx.values()].filter(e=>e.typ===n).sort((e,t)=>e.titel.toLowerCase().localeCompare(t.titel.toLowerCase())).map(e=>({...e.meta,pfad:e.pfad,titel:e.titel,projekt:e.projekt,geaendert:e.geaendert}))}async eintragDatei(n,e,t){await this.ensureBasics();let i=this.ordner(n);return e&&(i=z(i,T(e))),await this.io.mkdirp(i),this.unique(z(i,`${t}.md`))}async eintragSchreiben(n,e,t){let i={};for(let[r,s]of Object.entries(t))i[r]=s==null?"":String(s).trim();"date"in i||(i.date=x());let a=W(await this.vorlageText(n),i);return a=O(a,{typ:n,titel:i.title}),await this.io.write(e,a),await this.indexFile(e),e}async personAnlegen(n){let e=(n.titel||"").trim();if(!e)throw new y("m_name_fehlt");let t=z(this.ordner("team_ordner"),`${T(e)}.md`);if(this.io.exists(t))throw new y("m_person_existiert",{pfad:t});let i=await this.eintragDatei("team_ordner","",T(e)),a={title:e};for(let r of["kuerzel","rolle","team","email","telefon","standort","vertretung","skills"])a[r]=n[r]||"";return this.eintragSchreiben("person",i,a)}team(){let n=this.tasks(),e=[...n.ueberfaellig,...n.heute,...n.geplant,...n.ohne_datum];return this.eintraege("person").map(t=>{let i=new Set([t.titel,String(t.kuerzel||"")].filter(Boolean).map(r=>r.toLowerCase())),a=e.filter(r=>(r.verantwortlich||"").toLowerCase().split(/[,;/&]/).map(s=>s.trim()).some(s=>i.has(s)));return{...t,tasks:a,ueberfaellig:a.filter(r=>r.kategorie==="ueberfaellig").length}})}jfPendenzen(n="",e=!1){let t=this.tasks(),a=["ueberfaellig","heute","geplant","ohne_datum",...e?["erledigt"]:[]].flatMap(s=>t[s]).filter(s=>s.jourfixe);n&&(a=a.filter(s=>s.jourfixe.toLowerCase()===n.toLowerCase()));let r=s=>`${s.status==="erledigt"?1:0}|${s.ende||"9999"}|${s.titel.toLowerCase()}`;return a.sort((s,l)=>r(s)<r(l)?-1:r(s)>r(l)?1:0)}jfSitzungen(n=""){let e=this.eintraege("jourfixe").filter(i=>!n||String(i.serie||"").toLowerCase()===n.toLowerCase()),t=i=>S(i.datum)||"";return e.sort((i,a)=>t(i)<t(a)?1:t(i)>t(a)?-1:0)}jfSerien(){let n=x(),e=new Map,t=this.ordner("jourfixe_ordner");if(this.io.isFolder(t))for(let r of this.io.folders(t))!r.startsWith(".")&&!e.has(r.toLowerCase())&&e.set(r.toLowerCase(),r);let i=this.jfSitzungen(),a=this.jfPendenzen();for(let r of[...i.map(s=>String(s.serie||"")),...a.map(s=>s.jourfixe)])r&&!e.has(r.toLowerCase())&&e.set(r.toLowerCase(),r);return[...e.entries()].sort((r,s)=>r[0]<s[0]?-1:1).map(([r,s])=>{let l=i.filter(_=>String(_.serie||"").toLowerCase()===r),c=a.filter(_=>_.jourfixe.toLowerCase()===r),o=l[0]||null,u=o?S(o.naechster_termin):null;return{name:s,sitzungen:l.length,letzte:o,naechster:u,naechster_in:u?ae(n,u):null,offen:c.length,ueberfaellig:c.filter(_=>_.kategorie==="ueberfaellig").length,projekt:String(o?.projekt||""),teilnehmer:String(o?.teilnehmer||""),moderation:String(o?.moderation||"")}})}async jfSitzungAnlegen(n){let e=T(n.serie||"");if(!e)throw new y("m_serie_fehlt");let t=S(n.datum)||x(),i=S(n.naechster_termin)||Ae(t,n.turnus||""),a=this.jfPendenzen(e),r;if(a.length){let c=[`| ${this.t("jf_pendenz")} | ${this.t("verantwortlich")} | ${this.t("faellig")} | ${this.t("status")} |`,"|---|---|---|---|"];for(let o of a)c.push(`| [[${X(o.pfad)}\\|${o.titel}]] | ${o.verantwortlich||""} | ${this.dmy(o.ende)} | ${this.t("st_"+o.status)} |`);r=c.join(`
`)}else r=this.t("jf_keine_pendenzen");let s=(n.agenda||"").split(/\r?\n/).filter(c=>c.trim()).map((c,o)=>`${o+1}. ${c.trim()}`).join(`
`)||`1. ${this.t("jf_pendenzen_durchgehen")}
2. `,l=await this.eintragDatei("jourfixe_ordner",e,`${this.L.jf_praefix}${t}_${T(e,!0)}`);return this.eintragSchreiben("jourfixe",l,{title:`${this.t("nav_jourfixe")} ${e} ${this.dmy(t)}`,serie:e,datum:t,projekt:n.projekt,moderation:n.moderation,teilnehmer:n.teilnehmer,naechster_termin:i||"",agenda:s,pendenzen:r})}async jfPendenzAnlegen(n){let e=T(n.serie||"");if(!e)throw new y("m_serie_waehlen");let t=n.projekt||"";t&&!this.io.isFolder(z(this.ordner("projekt_ordner"),T(t)))&&(t="");let i=this.jfSitzungen(e),a={jourfixe:e},r=n.beschreibung||"";i.length&&(a.jf_sitzung=`[[${X(i[0].pfad)}]]`,r=(r?r+`

`:"")+`${this.t("jf_aus_sitzung")}: [[${X(i[0].pfad)}|${i[0].titel}]]`);let s=x(),l=S(n.ende);l||(l=this.jfSerien().find(u=>u.name.toLowerCase()===e.toLowerCase())?.naechster||s);let c=S(n.start)||(s<l?s:l);return this.taskAnlegen({titel:n.titel||"",start:c,ende:l,projekt:t,prioritaet:n.prioritaet||"mittel",verantwortlich:n.verantwortlich||"",beschreibung:r,checkliste:n.checkliste||"",ordner:z(this.ordner("jourfixe_ordner"),e,this.L.pendenzen_ordner),extra:a})}suche(n,e="",t=100){let i=n.split(/\s+/).filter(Boolean).map(r=>r.toLowerCase());return i.length?[...this.notizenIdx.values()].filter(r=>(!e||r.typ===e)&&i.every(s=>r.titel.toLowerCase().includes(s)||r.inhalt.toLowerCase().includes(s)||r.pfad.toLowerCase().includes(s))).sort((r,s)=>r.geaendert<s.geaendert?1:-1).slice(0,t).map(r=>{let s=r.inhalt.toLowerCase().indexOf(i[0]),l=s>=0?r.inhalt.slice(Math.max(0,s-80),s+160):r.inhalt.slice(0,200);return{pfad:r.pfad,titel:r.titel,typ:r.typ,projekt:r.projekt,snippet:l.replace(/\n/g," "),score:i.filter(c=>r.titel.toLowerCase().includes(c)).length}}).sort((r,s)=>s.score-r.score):[]}istIgnoriert(n){return!n.toLowerCase().endsWith(".md")||n.split("/").some(e=>Be.has(e))}projektAusPfad(n){let e=this.ordner("projekt_ordner"),t=n.split("/");if(e){if(t.length>2&&t[0]===e)return t[1]}else if(t.length>1&&this.istProjektordner(t[0]))return t[0];return""}entfernen(n){this.tasksIdx.delete(n),this.notizenIdx.delete(n)}async indexFile(n,e=x()){if(this.istIgnoriert(n))return;let t=await this.io.read(n),[i,a]=G(t),r=(i.typ||i.type||"").toLowerCase(),s=q(n).toLowerCase(),l=this.ordner("vorlagen_ordner")||"_Vorlagen",c=n.startsWith(l+"/"),o=i.projekt||this.projektAusPfad(n),u=i.titel||i.title||ze(n),_=new Date(this.io.mtime(n)),f=isNaN(_.getTime())?re():`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}-${String(_.getDate()).padStart(2,"0")}T${String(_.getHours()).padStart(2,"0")}:${String(_.getMinutes()).padStart(2,"0")}:${String(_.getSeconds()).padStart(2,"0")}`;c&&(r="vorlage");let p=this.altTasks?this.altTasks.get(n):this.tasksIdx.get(n);if(this.tasksIdx.delete(n),!c&&(s.startsWith("task_")||r==="task")){r="task",!i.titel&&s.startsWith("task_")&&(u=ze(n).slice(5).replace(/_/g," "));let h=[...a.matchAll(Te)].map(C=>C[1]),v=h.length,m=h.filter(C=>C.toLowerCase()==="x").length,b=(i.status||"").toLowerCase().trim(),g;me.has(b)||me.has((i.erledigt||"").toLowerCase())||!b&&v&&v===m?g="erledigt":he.includes(b)?g=b:g="offen";let P=S(i.erledigt_am)||(g==="erledigt"?e:null);g==="erledigt"?P=p?.erledigt_am||P:P=null,this.tasksIdx.set(n,{pfad:n,titel:u,projekt:o,start:S(i.start),ende:S(i.ende||i.end),status:g,prioritaet:(i.prioritaet||"mittel").toLowerCase(),verantwortlich:i.verantwortlich||"",checks_total:v,checks_done:m,erledigt_am:P,geaendert:f,jourfixe:(i.jourfixe||"").trim()})}if(!r&&!s.startsWith("readme_")&&!s.startsWith("_"))for(let[h,v]of[["team_ordner","person"],["jourfixe_ordner","jourfixe"]]){let m=this.ordner(h);if(m&&n.startsWith(m+"/")){r=v;break}}this.notizenIdx.set(n,{pfad:n,titel:u,typ:r||"notiz",projekt:o,tags:i.tags||"",kategorie:i.kategorie||"",geaendert:f,inhalt:a,meta:i})}async indexAufbauen(){let n=x();this.altTasks=this.tasksIdx,this.tasksIdx=new Map,this.notizenIdx=new Map;let e=0;try{for(let t of this.io.mdFiles(""))if(!this.istIgnoriert(t))try{await this.indexFile(t,n),e++}catch(i){console.warn("[ICT-Techniker]",t,i)}}finally{this.altTasks=null}return e}async planerNotiz(n=x()){let e=this.tasks(n),t=Number(this.cfg.demnaechst_tage)||7,i=this.demnaechst(e,n),a=H(n,-1),r=e.erledigt.filter(_=>(_.erledigt_am||"")>=a),s=_=>{let f=[`- [[${X(_.pfad)}|${_.titel}]]`];return _.projekt&&f.push(`\xB7 ${_.projekt}`),_.ende&&f.push(`\xB7 ${this.t("bis")} ${this.dmy(_.ende)}`),(_.prioritaet||"")==="hoch"&&f.push(`\xB7 \u2757${this.t("pr_hoch")}`),_.checks_total&&f.push(`\xB7 ${_.checks_done}/${_.checks_total} \u2713`),f.join(" ")},l=this.L.wochentage[se(n)],c=["---","typ: planer",`datum: ${n}`,`aktualisiert: ${re(!0)}`,"---",`# ${this.t("pl_titel")} ${l}, ${U(n,this.L.datumformat)}`,`> ${this.t("pl_hinweis")}`,""];for(let[_,f]of[[`\u{1F3AF} ${this.t("heute")} (${e.heute.length})`,e.heute],[`\u26A0\uFE0F ${this.t("ueberfaellig")} (${e.ueberfaellig.length})`,e.ueberfaellig],[`\u{1F4C5} ${this.t("pl_demnaechst",{n:t})} (${i.length})`,i],[`\u2705 ${this.t("pl_erledigt")} (${r.length})`,r]])c.push(`## ${_}`,...f.length?f.map(s):["- \u2013"],"");let o=c.join(`
`),u=this.ordner("planer_ordner");await this.io.mkdirp(z(u,this.L.planer.archiv)),await this.io.write(z(u,`${this.L.planer.datei}.md`),o),await this.io.write(z(u,this.L.planer.archiv,`${this.L.planer.praefix}${n}.md`),o)}async sync(n="manuell"){if(this.syncLaeuft)throw new Error("Sync l\xE4uft bereits");this.syncLaeuft=!0;try{let e=Date.now();await this.ensureBasics();let t=await this.indexAufbauen();this.cfg.planer_schreiben&&await this.planerNotiz();let i=this.tasks(),a={zeitpunkt:re(),art:n,dateien:t,tasks_offen:i.heute.length+i.ueberfaellig.length+i.geplant.length+i.ohne_datum.length,tasks_heute:i.heute.length,tasks_erledigt:i.erledigt.length,dauer_ms:Date.now()-e};return this.cfg.sync_log=[a,...this.cfg.sync_log||[]].slice(0,20),await this.speichern(),a}finally{this.syncLaeuft=!1}}geplanterSyncFaellig(n=new Date){let[e,t]=String(this.cfg.sync_zeit||"04:00").split(":").map(r=>parseInt(r,10)||0),i=new Date(n);i.setHours(e,t,0,0),n<i&&i.setDate(i.getDate()-1);let a=(this.cfg.sync_log||[]).find(r=>r.art==="geplant");return!a||new Date(a.zeitpunkt)<i}};var A=require("obsidian"),de=class{constructor(n){this.vault=n}np(n){return n?(0,A.normalizePath)(n):""}get(n){let e=this.np(n);return e?this.vault.getAbstractFileByPath(e):this.vault.getRoot()}exists(n){return this.get(n)!==null}isFolder(n){return this.get(n)instanceof A.TFolder}file(n){let e=this.get(n);if(!(e instanceof A.TFile))throw new Error(`Datei nicht gefunden: ${n}`);return e}read(n){return this.vault.read(this.file(n))}async write(n,e){let t=this.get(n);if(t instanceof A.TFile){await this.vault.modify(t,e);return}let i=this.np(n).split("/");i.length>1&&await this.mkdirp(i.slice(0,-1).join("/")),await this.vault.create(this.np(n),e)}async process(n,e){await this.vault.process(this.file(n),e)}async mkdirp(n){let e="";for(let t of this.np(n).split("/").filter(Boolean)){e=e?`${e}/${t}`:t;let i=this.vault.getAbstractFileByPath(e);if(!(i instanceof A.TFolder)){if(i)throw new Error(`Kein Ordner: ${e}`);try{await this.vault.createFolder(e)}catch(a){if(!(this.vault.getAbstractFileByPath(e)instanceof A.TFolder))throw a}}}}folders(n){let e=this.get(n);return e instanceof A.TFolder?e.children.filter(t=>t instanceof A.TFolder).map(t=>t.name):[]}mdFiles(n){let e=this.np(n);return this.vault.getMarkdownFiles().map(t=>t.path).filter(t=>!e||t.startsWith(e+"/"))}mtime(n){let e=this.get(n);return e instanceof A.TFile?e.stat.mtime:Date.now()}};var D=require("obsidian");var V="ict-techniker-view",ue=["heute","tasks","projekte","dokumentation","vorlage","jourfixe","team","suche"],He={heute:"nav_heute",tasks:"nav_tasks",projekte:"nav_projekte",dokumentation:"nav_dokumentation",vorlage:"nav_vorlage",jourfixe:"nav_jourfixe",team:"nav_team",suche:"nav_suche"},Je={heute:"target",tasks:"check-square",projekte:"folder-kanban",dokumentation:"file-text",vorlage:"copy-plus",jourfixe:"calendar-clock",team:"users",suche:"search"},J=class extends D.ItemView{constructor(e,t){super(e);this.plugin=t;this.seite="heute";this.filterProjekt="";this.jfSerie="";this.jfErledigte=!1;this.suchbegriff="";this.vorlageGewaehlt="";this.fokus=null;this.ausstehend=!1}get agent(){return this.plugin.agent}t(e,t){return this.agent.t(e,t)}getViewType(){return V}getDisplayText(){return"ICT-Techniker"}getIcon(){return"briefcase"}getState(){return{seite:this.seite,projekt:this.filterProjekt,serie:this.jfSerie}}async setState(e,t){e&&ue.includes(e.seite)&&(this.seite=e.seite),e&&typeof e.projekt=="string"&&(this.filterProjekt=e.projekt),e&&typeof e.serie=="string"&&(this.jfSerie=e.serie),e&&typeof e.fokus=="string"&&(this.fokus=e.fokus),await super.setState(e,t),this.render()}async onOpen(){this.render()}aktualisieren(){let e=document.activeElement;if(e&&this.contentEl.contains(e)&&["INPUT","TEXTAREA","SELECT"].includes(e.tagName)){this.ausstehend||(this.ausstehend=!0,this.contentEl.addEventListener("focusout",()=>{window.setTimeout(()=>{let t=document.activeElement;if(t&&this.contentEl.contains(t)&&["INPUT","TEXTAREA","SELECT"].includes(t.tagName)){this.ausstehend=!1,this.aktualisieren();return}this.ausstehend=!1,this.hatEingaben()||this.render()},50)},{once:!0}));return}this.hatEingaben()||this.render()}hatEingaben(){return Array.from(this.contentEl.querySelectorAll(".ict-form input[type=text], .ict-form input:not([type]), .ict-form textarea")).some(e=>e.value.trim()!==""&&e.value!==e.defaultValue)}zeige(e,t){this.seite=e,this.fokus=t||null,this.render()}render(){let e=this.contentEl,t=e.scrollTop;if(e.empty(),e.addClass("ict-agent"),!this.plugin.bereit){e.createDiv({cls:"ict-muted",text:"\u2026"});return}let i=e.createDiv({cls:"ict-nav"});for(let o of ue){let u=i.createEl("button",{cls:"ict-navbtn"+(o===this.seite?" is-active":"")});(0,D.setIcon)(u.createSpan({cls:"ict-navicon"}),Je[o]),u.createSpan({text:this.t(He[o])}),u.onclick=()=>this.zeige(o)}let a=i.createDiv({cls:"ict-navright"}),r=a.createEl("select",{cls:"dropdown ict-mini",attr:{title:this.t("sprache")}});for(let[o,u]of le())r.createEl("option",{value:o,text:u}).selected=o===this.agent.cfg.sprache;r.onchange=async()=>{let o=await this.agent.spracheSetzen(r.value);new D.Notice(this.t(o?"m_sprache_ordner":"m_sprache_gesetzt")),this.plugin.ansichtenAktualisieren()};let s=a.createEl("button",{cls:"ict-mini",attr:{title:this.letzterSyncText()}});(0,D.setIcon)(s,"refresh-cw"),s.createSpan({text:" "+this.t("jetzt_aktualisieren")}),s.onclick=()=>this.plugin.syncJetzt();let l=a.createEl("button",{cls:"ict-mini clickable-icon",attr:{title:this.t("nav_einstellungen")}});(0,D.setIcon)(l,"settings"),l.onclick=()=>this.plugin.einstellungenOeffnen();let c=e.createDiv({cls:"ict-main"});try{switch(this.seite){case"heute":this.seiteHeute(c);break;case"tasks":this.seiteTasks(c);break;case"projekte":this.seiteProjekte(c);break;case"dokumentation":this.seiteDokumentation(c);break;case"vorlage":this.seiteVorlage(c).catch(o=>{c.createDiv({cls:"ict-flash ict-fehler",text:this.agent.meldung(o)})});break;case"jourfixe":this.seiteJourfixe(c);break;case"team":this.seiteTeam(c);break;case"suche":this.seiteSuche(c);break}}catch(o){c.createDiv({cls:"ict-flash ict-fehler",text:this.agent.meldung(o)}),console.error(o)}if(e.scrollTop=t,this.fokus){let o=this.fokus;this.fokus=null,window.setTimeout(()=>{let u=e.querySelector(`[data-fokus="${o}"]`);u?.scrollIntoView({block:"center"}),u?.querySelector("input,select")?.focus()},30)}}letzterSyncText(){let e=this.agent.cfg.sync_log?.[0];return e?`${this.t("letzter_sync")}: ${e.zeitpunkt.replace("T"," ").slice(0,16)} (${this.t("sync_"+e.art)})`:this.t("noch_kein_sync")}h1(e,t,i){let a=e.createEl("h2",{cls:"ict-h1",text:t});i&&a.createSpan({cls:"ict-muted",text:" \xB7 "+i})}karte(e,t,i=""){let a=e.createDiv({cls:"ict-card "+i});return t&&a.createEl("h3",{text:t}),a}cols(e,t=!1){let i=e.createDiv({cls:"ict-cols"+(t?" wide":"")});return[i.createDiv(),i.createDiv()]}hilfe(e,t,i="ict-small ict-muted"){e.createDiv({cls:i}).append((0,D.sanitizeHTMLToDom)(t))}link(e,t,i,a=!1){let r=e.createEl("a",{cls:"internal-link",href:t,attr:{"data-href":t,title:this.t("in_obsidian_oeffnen")}});return a?r.createEl("b",{text:i}):r.setText(i),r.onclick=s=>{s.preventDefault(),this.app.workspace.openLinkText(t,"",D.Keymap.isModEvent(s))},r.addEventListener("mouseover",s=>this.app.workspace.trigger("hover-link",{event:s,source:V,hoverParent:this,targetEl:r,linktext:t})),r}tag(e,t,i="ict-tag"){e.createSpan({cls:i,text:t})}async aktion(e){try{let t=await e();return t&&new D.Notice(t),this.render(),!0}catch(t){return new D.Notice("\u26A0\uFE0F "+this.agent.meldung(t),6e3),!1}}taskTabelle(e,t,i,a=!1){if(!t.length){e.createEl("p",{cls:"ict-muted",text:i??this.t("keine_tasks")});return}let s=e.createDiv({cls:"ict-tblwrap"}).createEl("table",{cls:"ict-tbl ict-tasktbl"}),l=s.createEl("thead").createEl("tr");for(let o of["","task","projekt","start","ende","prio","fortschritt","aktion"])l.createEl("th",{text:o?this.t(o):""});let c=s.createEl("tbody");for(let o of t){let u=c.createEl("tr",{cls:o.status==="erledigt"?"done":""}),f=u.createEl("td").createEl("button",{cls:"ict-check"+(o.status==="erledigt"?" on":""),text:"\u2713",attr:{title:this.t(o.status==="erledigt"?"wieder_oeffnen":"als_erledigt")}});f.onclick=()=>this.aktion(()=>this.agent.taskStatusSetzen(o.pfad,o.status==="erledigt"?"offen":"erledigt"));let p=u.createEl("td");this.link(p,o.pfad,o.titel),(o.status==="in_arbeit"||o.status==="wartend")&&(p.appendText(" "),this.tag(p,this.t("st_"+o.status))),o.verantwortlich&&p.createDiv({cls:"ict-small ict-muted",text:o.verantwortlich}),o.projekt&&p.createDiv({cls:"ict-small ict-muted ict-nurschmal",text:o.projekt}),u.createEl("td",{text:o.projekt||"\u2013"}),u.createEl("td",{cls:"ict-nowrap",text:this.agent.dmy(o.start)});let h=u.createEl("td",{cls:"ict-nowrap",text:this.agent.dmy(o.ende)});o.kategorie==="ueberfaellig"?this.tag(h,this.t("tage_ueber",{n:-(o.rest_tage??0)}),"ict-badge rot"):o.kategorie==="heute"&&o.rest_tage===0&&this.tag(h,this.t("heute_faellig"),"ict-badge orange");let v=Y.includes(o.prioritaet)?o.prioritaet:"mittel";u.createEl("td").createSpan({cls:"ict-prio "+o.prioritaet,text:this.t("pr_"+v)});let m=u.createEl("td",{cls:"ict-nowrap"});if(o.checks_total){let g=m.createDiv({cls:"ict-bar"});g.createSpan().style.width=`${Math.round(100*o.checks_done/o.checks_total)}%`,m.createSpan({cls:"ict-small",text:`${o.checks_done}/${o.checks_total}`})}let b=u.createEl("td",{cls:"ict-r ict-nowrap"});if(o.status!=="erledigt"){let g=b.createEl("button",{cls:"ict-mini",text:this.t("plus_1_tag"),attr:{title:this.t("auf_morgen")}});if(g.onclick=()=>this.aktion(()=>this.agent.taskVerschieben(o.pfad,1)),!a){let P=b.createEl("select",{cls:"dropdown ict-mini"});for(let C of["offen","in_arbeit","wartend","erledigt"])P.createEl("option",{value:C,text:this.t("st_"+C)}).selected=C===o.status;P.onchange=()=>this.aktion(()=>this.agent.taskStatusSetzen(o.pfad,P.value))}}}}form(e,t,i){let a=e.createDiv({cls:"ict-card ict-form"});return i&&(a.dataset.fokus=i),a.createEl("h3",{text:t}),a}feld(e,t,i,a={}){let r=e.createEl("label",{cls:a.span2?"span2":""});r.createSpan({text:t});let s;return a.zeilen?s=r.createEl("textarea",{attr:{rows:a.zeilen}}):s=r.createEl("input",{type:a.typ||"text"}),s.name=i,a.wert&&(s.value=a.wert,s.defaultValue=a.wert),a.platzhalter&&(s.placeholder=a.platzhalter.replace(/&#10;/g,`
`)),a.pflicht&&(s.required=!0),a.liste&&s instanceof HTMLInputElement&&s.setAttr("list",a.liste),s}auswahl(e,t,i,a,r="",s=!1){let l=e.createEl("label",{cls:s?"span2":""});l.createSpan({text:t});let c=l.createEl("select",{cls:"dropdown"});c.name=i;for(let[o,u]of a)c.createEl("option",{value:o,text:u}).selected=o===r;return c}projektOptionen(e){return[["",e??this.t("ohne_projekt")],...this.agent.projekte().map(t=>[t.name,t.name])]}prioOptionen(){return Y.map(e=>[e,this.t("pr_"+e)])}teamListe(e){let t="ict-team-"+Math.random().toString(36).slice(2,8),i=e.createEl("datalist",{attr:{id:t}});for(let a of this.agent.eintraege("person"))i.createEl("option",{value:a.titel});return t}werte(e){let t={};return e.querySelectorAll("input[name],select[name],textarea[name]").forEach(i=>{t[i.name]=i.value}),t}pruefen(e){for(let t of Array.from(e.querySelectorAll("input[required],textarea[required]")))if(!t.value.trim())return t.focus(),t.addClass("ict-invalid"),!1;return!0}absenden(e,t,i){let a=e.createEl("button",{cls:"mod-cta",text:t}),r=async()=>{if(!this.pruefen(e))return;a.disabled=!0,await this.aktion(()=>i(this.werte(e)))||(a.disabled=!1)};a.onclick=r,e.addEventListener("keydown",s=>{s.key==="Enter"&&s.target.tagName==="INPUT"&&(s.preventDefault(),r())})}ordnerAuswahl(e,t,i,a=!0){let r=e.createEl("label",{cls:a?"span2":""});r.createSpan({text:this.t("ordner_im_projekt")});let s=r.createEl("select",{cls:"dropdown"});s.name="unterordner",r.createDiv({cls:"ict-small ict-muted",text:this.t("ordner_live")});let l="";s.onchange=()=>{l=s.value};let c=(o=!1)=>{if(o&&(l=""),s.empty(),s.createEl("option",{value:"",text:this.t("projektordner_oben")}),!t.value){r.style.display="none";return}r.style.display="";let u=this.agent.projektUnterordner(t.value);for(let p of u)s.createEl("option",{value:p.pfad,text:"\xA0\xA0\xA0".repeat(p.tiefe)+p.name});let _=(this.agent.cfg.task_standard_ordner||"").replace(/^\/+|\/+$/g,""),f=[l,i(),_].find(p=>p&&u.some(h=>h.pfad===p));s.value=f||""};t.addEventListener("change",()=>c()),r.laden=c,r.addClass("ict-ordnerwahl"),c()}taskFormular(e,t=""){let i=this.form(e,this.t("neuer_task"),"task"),a=i.createDiv({cls:"ict-grid2"});this.feld(a,this.t("titel"),"titel",{pflicht:!0,span2:!0,platzhalter:this.t("bsp_task")}),this.feld(a,this.t("start"),"start",{typ:"date",wert:x()}),this.feld(a,this.t("ende"),"ende",{typ:"date",wert:x()});let r=this.auswahl(a,this.t("projekt"),"projekt",this.projektOptionen(),t);this.auswahl(a,this.t("prioritaet"),"prioritaet",this.prioOptionen(),"mittel"),this.ordnerAuswahl(a,r,()=>"");let s=this.teamListe(i);this.feld(a,this.t("verantwortlich"),"verantwortlich",{span2:!0,liste:s,platzhalter:this.t("name_oder_kuerzel")}),this.feld(a,this.t("beschreibung"),"beschreibung",{span2:!0,zeilen:2}),this.feld(a,this.t("checkliste_zeilen"),"checkliste",{span2:!0,zeilen:3}),this.absenden(i,this.t("task_anlegen"),async l=>{let c=await this.agent.taskAnlegen({titel:l.titel,start:l.start,ende:l.ende,projekt:l.projekt,prioritaet:l.prioritaet,verantwortlich:l.verantwortlich,beschreibung:l.beschreibung,checkliste:l.checkliste,unterordner:l.unterordner});return this.t("m_task_angelegt",{pfad:c})})}notizTabelle(e,t){let i=this.agent.letzteNotizen(t),a=e.createDiv({cls:"ict-tblwrap"}).createEl("table",{cls:"ict-tbl"}),r=a.createEl("thead").createEl("tr");for(let l of["titel","typ","projekt","geaendert"])r.createEl("th",{text:this.t(l)});let s=a.createEl("tbody");for(let l of i){let c=s.createEl("tr");this.link(c.createEl("td"),l.pfad,l.titel),this.tag(c.createEl("td"),this.agent.typLabel(l.typ)),c.createEl("td",{text:l.projekt||"\u2013"}),c.createEl("td",{cls:"ict-small ict-nowrap",text:l.geaendert.slice(0,16).replace("T"," ")})}}seiteHeute(e){let t=x(),i=this.agent.L;this.h1(e,this.t("nav_heute"),`${i.wochentage[se(t)]}, ${U(t,i.datumformat)}`);let a=this.agent.tasks(),r=this.agent.demnaechst(a),s=this.agent.projekte(),l=e.createDiv({cls:"ict-kpis"}),c=(f,p,h=!1,v)=>{let m=l.createDiv({cls:"ict-kpi"+(h?" warn":"")+(v?" klick":"")});m.createEl("b",{text:String(f)}),m.createSpan({text:p}),v&&(m.onclick=()=>this.zeige(v))};c(a.heute.length,this.t("heute"),!1,"tasks"),c(a.ueberfaellig.length,this.t("ueberfaellig"),a.ueberfaellig.length>0,"tasks"),c(r.length,this.t("demnaechst"),!1,"tasks"),c(s.length,this.t("nav_projekte"),!1,"projekte"),this.taskTabelle(this.karte(e,"\u{1F3AF} "+this.t("heutige_tasks"),"hl"),a.heute,this.t("nichts_heute"),!0),a.ueberfaellig.length&&this.taskTabelle(this.karte(e,"\u26A0\uFE0F "+je(this.t("ueberfaellig")),"warnbox"),a.ueberfaellig,void 0,!0);let[o,u]=this.cols(e);this.taskTabelle(this.karte(o,"\u{1F4C5} "+this.t("demnaechst_tage",{n:this.agent.cfg.demnaechst_tage})),r,this.t("nichts_geplant"),!0);let _=this.karte(o,this.t("zuletzt_geaendert")).createEl("ul",{cls:"ict-list"});for(let f of this.agent.letzteNotizen(8)){let p=_.createEl("li");this.link(p,f.pfad,f.titel),p.appendText(" "),this.tag(p,this.agent.typLabel(f.typ)),p.createSpan({cls:"ict-muted ict-small",text:" "+(f.projekt||"")})}this.taskFormular(u)}seiteTasks(e){this.h1(e,this.t("nav_tasks"),this.filterProjekt||void 0);let t=e.createDiv({cls:"ict-filter"});t.createSpan({cls:"ict-muted ict-small",text:this.t("projekt")+":"});let i=t.createEl("select",{cls:"dropdown"});for(let[c,o]of this.projektOptionen(this.t("alle")))i.createEl("option",{value:c,text:o}).selected=c===this.filterProjekt;i.onchange=()=>{this.filterProjekt=i.value,this.render()};let a=this.agent.tasks(void 0,this.filterProjekt),[r,s]=this.cols(e,!0);this.taskTabelle(this.karte(r,`\u{1F3AF} ${je(this.t("heute"))} (${a.heute.length})`,"hl"),a.heute),this.taskTabelle(this.karte(r,`\u26A0\uFE0F ${je(this.t("ueberfaellig"))} (${a.ueberfaellig.length})`),a.ueberfaellig),this.taskTabelle(this.karte(r,`\u{1F4C5} ${this.t("geplant")} (${a.geplant.length})`),a.geplant),a.ohne_datum.length&&this.taskTabelle(this.karte(r,`${this.t("ohne_datum")} (${a.ohne_datum.length})`),a.ohne_datum);let l=r.createEl("details",{cls:"ict-card"});l.createEl("summary").createEl("b",{text:`\u2705 ${this.t("erledigt")} (${a.erledigt.length})`}),this.taskTabelle(l,a.erledigt.slice(0,100)),this.taskFormular(s,this.filterProjekt),this.hilfe(this.karte(s),this.t("hilfe_tasks"))}seiteProjekte(e){this.h1(e,this.t("nav_projekte"));let t=this.agent.projekte(),[i,a]=this.cols(e),r=this.karte(i,`${this.t("bestehende_projekte")} (${t.length})`),s=t.filter(p=>!p.vollstaendig);if(s.length){let p=r.createDiv({cls:"ict-hinweis"});p.createSpan({text:this.t("projekte_unvollstaendig",{n:s.length})});let h=p.createEl("button",{cls:"mod-cta ict-mini",text:this.t("alle_ergaenzen")});h.onclick=()=>this.aktion(async()=>{let[v,m]=await this.agent.projekteErgaenzen();return this.t("m_projekte_ergaenzt",{projekte:v,ordner:m})})}if(t.length){let p=r.createDiv({cls:"ict-tblwrap"}).createEl("table",{cls:"ict-tbl"}),h=p.createEl("thead").createEl("tr");for(let m of["projekt","offene_tasks","struktur",""])h.createEl("th",{text:m?this.t(m):""});let v=p.createEl("tbody");for(let m of t){let b=v.createEl("tr"),g=b.createEl("td");this.agent.io.exists(m.uebersicht)?this.link(g,m.uebersicht,m.name,!0):g.createEl("b",{text:m.name}),g.createDiv({cls:"ict-small ict-muted",text:m.pfad});let P=b.createEl("td").createEl("a",{text:String(m.offen),href:"#"});P.onclick=k=>{k.preventDefault(),this.filterProjekt=m.name,this.zeige("tasks")};let C=b.createEl("td");if(m.vollstaendig)this.tag(C,this.t("vollstaendig"),"ict-badge gruen");else{let k=C.createEl("button",{cls:"ict-mini",text:this.t("ergaenzen"),attr:{title:this.t("ergaenzen_hilfe")}});k.onclick=()=>this.aktion(async()=>{let j=await this.agent.projektAnlegen(m.name);return this.t("m_projekt_angelegt",{pfad:j,n:this.agent.projektStruktur().length})})}let ee=b.createEl("td",{cls:"ict-r ict-nowrap"}),te=ee.createEl("button",{cls:"ict-mini",text:"+ "+this.t("dokument")});te.onclick=()=>{this.filterProjekt=m.name,this.zeige("dokumentation","dokument")};let _e=ee.createEl("button",{cls:"ict-mini",text:this.t("nav_tasks")});_e.onclick=()=>{this.filterProjekt=m.name,this.zeige("tasks")}}}else r.createEl("p",{cls:"ict-muted",text:this.t("noch_keine_projekte")});let l=this.form(a,this.t("neues_projekt"),"projekt");this.feld(l,this.t("projektname"),"name",{pflicht:!0,platzhalter:this.t("bsp_projekt")}),this.feld(l,this.t("kunde_optional"),"kunde");let c=l.createDiv({cls:"ict-grid2"}),o=this.teamListe(l);this.feld(c,this.t("projektleitung"),"projektleitung",{liste:o}),this.feld(c,this.t("geplantes_ende"),"ende",{typ:"date"}),this.feld(l,this.t("kurzbeschreibung"),"beschreibung",{zeilen:2}),this.absenden(l,this.t("projekt_anlegen"),async p=>{let h=await this.agent.projektAnlegen(p.name,p.kunde,p.beschreibung,p.projektleitung,p.ende);return this.t("m_projekt_angelegt",{pfad:h,n:this.agent.projektStruktur().length})});let u=l.createDiv({cls:"ict-small ict-muted"});u.appendText(this.t("wird_angelegt_unter")+" "),u.createEl("code",{text:`${this.agent.cfg.projekt_ordner||this.t("vault_root")}/<${this.t("name")}>/`});let _=l.createEl("ul",{cls:"ict-tree ict-small"});_.createEl("li",{text:`${this.agent.cfg.projekt_praefix}<${this.t("name")}>.md `}).createSpan({cls:"ict-muted",text:`(${this.t("uebersicht")})`});for(let p of this.agent.projektStruktur())_.createEl("li",{text:p.name+"/ "}).createSpan({cls:"ict-muted",text:"\u2013 "+p.zweck})}seiteDokumentation(e){this.h1(e,this.t("nav_dokumentation")),e.createEl("p",{cls:"ict-muted",text:this.t("hilfe_dokumentation",{ordner:this.agent.cfg.vorlagen_ordner})});let[t,i]=this.cols(e);this.notizTabelle(this.karte(t,this.t("zuletzt_geaendert")),30);let a=this.form(i,this.t("neues_dokument"),"dokument"),r=Object.entries(this.agent.notizTypen()).map(([s,l])=>[s,l.label+(l.ordner?` \u2192 ${l.ordner}`:"")]);this.auswahl(a,this.t("typ"),"typ",r),this.feld(a,this.t("titel"),"titel",{pflicht:!0}),this.auswahl(a,this.t("projekt"),"projekt",this.projektOptionen(),this.filterProjekt),this.absenden(a,this.t("anlegen"),async s=>{let l=await this.agent.notizAnlegen(s.typ,s.titel,s.projekt);return await this.app.workspace.openLinkText(l,"","tab"),this.t("m_notiz_angelegt",{pfad:l})}),a.createEl("p",{cls:"ict-small ict-muted",text:this.t("hilfe_aktionspunkte")})}async seiteVorlage(e){this.h1(e,this.t("vorlage_titel")),e.createEl("p",{cls:"ict-muted",text:this.t("hilfe_vorlage",{ordner:this.agent.cfg.vorlagen_ordner})});let t=await this.agent.vorlagenListe(),[i,a]=this.cols(e),r=this.karte(i,`${this.t("vorlagen")} (${t.length})`),s=r.createEl("ul",{cls:"ict-vorlagen"}),l=this.form(a,this.t("neue_notiz_vorlage"),"vorlage"),c=t.find(p=>p.datei===this.vorlageGewaehlt)||t[0],o=this.auswahl(l,this.t("vorlage"),"vorlage",t.map(p=>[p.datei,p.name+(p.ziel?` \u2192 ${p.ziel}`:"")]),c?.datei||"");for(let p of t){let h=s.createEl("li");h.createEl("b",{text:p.name}),p.eigen&&(h.appendText(" "),this.tag(h,this.t("eigene"))),h.createSpan({cls:"ict-small ict-muted",text:" "+p.datei+(p.ziel?` \xB7 ${this.t("standardordner")} ${p.ziel}`:"")});let v=h.createSpan({cls:"ict-r ict-nowrap"}),m=v.createEl("button",{cls:"ict-mini",text:this.t("verwenden")});m.onclick=()=>{o.value=p.datei,o.dispatchEvent(new Event("change")),l.querySelector("input[name=titel]")?.focus()};let b=v.createEl("button",{cls:"ict-mini",text:this.t("bearbeiten")});b.onclick=()=>this.app.workspace.openLinkText(p.pfad,"",!1)}let u=this.agent.cfg.projekt_struktur||[];this.hilfe(r,this.t("hilfe_eigene_vorlage",{ordner:this.agent.cfg.vorlagen_ordner,beispiel:u.length>2?u[2].name:"03"}),"ict-small ict-muted ict-mt"),this.notizTabelle(this.karte(i,this.t("zuletzt_geaendert")),12),this.feld(l,this.t("titel"),"titel",{pflicht:!0});let _=this.auswahl(l,this.t("projekt"),"projekt",this.projektOptionen(),this.filterProjekt),f=()=>t.find(p=>p.datei===o.value)?.ziel||"";this.ordnerAuswahl(l,_,f,!1),o.addEventListener("change",()=>{this.vorlageGewaehlt=o.value,l.querySelector(".ict-ordnerwahl")?.laden?.(!0)}),this.absenden(l,this.t("anlegen"),async p=>{let h=await this.agent.ausVorlageAnlegen(p.vorlage,p.titel,p.projekt,p.unterordner);return this.vorlageGewaehlt=p.vorlage,await this.app.workspace.openLinkText(h,"","tab"),this.t("m_notiz_angelegt",{pfad:h})}),l.createEl("p",{cls:"ict-small ict-muted",text:this.t("ohne_projekt_in",{ordner:this.agent.cfg.notiz_ordner})})}seiteJourfixe(e){let t=this.jfSerie;this.h1(e,this.t("nav_jourfixe"),t||void 0);let i=this.agent.jfSerien(),a=e.createDiv({cls:"ict-filter"});a.createSpan({cls:"ict-small ict-muted",text:this.t("serie")+":"});let r=a.createEl("select",{cls:"dropdown"});r.createEl("option",{value:"",text:this.t("alle")});for(let k of i)r.createEl("option",{value:k.name,text:k.name}).selected=k.name===t;r.onchange=()=>{this.jfSerie=r.value,this.render()};let s=a.createEl("label",{cls:"ict-small ict-muted ict-chk"}),l=s.createEl("input",{type:"checkbox"});l.checked=this.jfErledigte,l.onchange=()=>{this.jfErledigte=l.checked,this.render()},s.appendText(" "+this.t("erledigte_zeigen"));let[c,o]=this.cols(e);if(i.length){let k=c.createDiv({cls:"ict-jfgrid"});for(let j of i.filter(E=>!t||E.name===t)){let E=k.createDiv({cls:"ict-card ict-jf"+(j.name===t?" sel":"")}),R=E.createDiv({cls:"kopf"}),$=R.createEl("a",{href:"#"});$.createEl("b",{text:j.name}),$.onclick=N=>{N.preventDefault(),this.jfSerie=j.name,this.render()},j.projekt&&this.tag(R,j.projekt);let I=E.createDiv({cls:"ict-small"});if(j.naechster){I.appendText(this.t("naechster_termin")+": "),I.createEl("b",{text:this.agent.dmy(j.naechster)});let N=j.naechster_in;N!==null&&(N<0?this.tag(I,this.t("vorbei"),"ict-badge rot"):N===0?this.tag(I,this.t("heute"),"ict-badge orange"):N<=2?this.tag(I,this.t("in_n_tagen",{n:N}),"ict-badge orange"):I.createSpan({cls:"ict-muted",text:" "+this.t("in_n_tagen",{n:N})}))}else I.createSpan({cls:"ict-muted",text:this.t("kein_termin")});let ye=E.createDiv({cls:"ict-small",text:this.t("n_offene_pendenzen",{n:j.offen})});if(j.ueberfaellig&&this.tag(ye,`${j.ueberfaellig} ${this.t("ueberfaellig")}`,"ict-badge rot"),ye.appendText(" \xB7 "+this.t("n_sitzungen",{n:j.sitzungen})),j.letzte){let N=E.createDiv({cls:"ict-small ict-muted",text:this.t("letzte")+": "});this.link(N,j.letzte.pfad,this.agent.dmy(j.letzte.datum)||j.letzte.titel),j.moderation&&N.appendText(` \xB7 ${this.t("moderation")} ${j.moderation}`)}}}let u=this.agent.jfPendenzen(t,this.jfErledigte),_=u.filter(k=>k.status!=="erledigt").length,f=this.karte(c,`${this.t("pendenzen")}${t?" \u2013 "+t:""} (${this.t("n_offen",{n:_})})`);if(t||i.length<=1)this.taskTabelle(f,u,this.t("keine_pendenzen"));else{for(let k of i){let j=u.filter(E=>E.jourfixe===k.name);j.length&&(f.createEl("h4",{text:k.name}),this.taskTabelle(f,j))}u.length||f.createEl("p",{cls:"ict-muted",text:this.t("keine_pendenzen")})}let p=this.karte(c,this.t("sitzungen")),h=this.agent.jfSitzungen(t).slice(0,15);if(h.length){let k=p.createDiv({cls:"ict-tblwrap"}).createEl("table",{cls:"ict-tbl"}),j=k.createEl("thead").createEl("tr");for(let R of["datum","sitzung","serie","moderation","naechster_termin"])j.createEl("th",{text:this.t(R)});let E=k.createEl("tbody");for(let R of h){let $=E.createEl("tr");$.createEl("td",{cls:"ict-nowrap",text:this.agent.dmy(R.datum)}),this.link($.createEl("td"),R.pfad,R.titel),$.createEl("td",{text:String(R.serie||"")}),$.createEl("td",{text:String(R.moderation||"")}),$.createEl("td",{text:this.agent.dmy(R.naechster_termin)})}}else p.createEl("p",{cls:"ict-muted",text:this.t("noch_keine_sitzungen")});let v=this.form(o,this.t("neue_pendenz"),"pendenz");if(i.length){let k=v.createDiv({cls:"ict-grid2"});this.feld(k,this.t("pendenz"),"titel",{pflicht:!0,span2:!0,platzhalter:this.t("bsp_pendenz")}),this.auswahl(k,this.t("serie"),"serie",i.map(E=>[E.name,E.name]),t,!0);let j=this.teamListe(v);this.feld(k,this.t("verantwortlich"),"verantwortlich",{liste:j,platzhalter:this.t("name_oder_kuerzel")}),this.feld(k,this.t("faellig_bis"),"ende",{typ:"date"}),this.auswahl(k,this.t("prioritaet"),"prioritaet",this.prioOptionen(),"mittel"),this.auswahl(k,this.t("projekt"),"projekt",this.projektOptionen()),this.feld(k,this.t("beschreibung"),"beschreibung",{span2:!0,zeilen:2}),this.absenden(v,this.t("pendenz_anlegen"),async E=>this.t("m_pendenz_angelegt",{pfad:await this.agent.jfPendenzAnlegen(E)})),this.hilfe(v,this.t("hilfe_pendenzen"))}else v.createEl("p",{cls:"ict-small ict-muted",text:this.t("zuerst_sitzung")});let m=this.form(o,this.t("neue_sitzung"),"sitzung"),b=i.find(k=>k.name===t),g=m.createDiv({cls:"ict-grid2"}),P=this.auswahl(g,this.t("serie"),"serie",[...i.map(k=>[k.name,k.name]),["__neu__",this.t("neue_serie")]],t||(i.length?i[0].name:"__neu__"),!0),ee=this.feld(g,this.t("name_neue_serie"),"serie_neu",{span2:!0,platzhalter:this.t("bsp_serie")}).parentElement,te=()=>{ee.style.display=P.value==="__neu__"?"":"none"};P.onchange=te,te(),this.feld(g,this.t("datum"),"datum",{typ:"date",wert:x()}),this.auswahl(g,this.t("turnus"),"turnus",[...Object.keys(fe).map(k=>[k,this.t("tu_"+k)]),["",this.t("tu_einmalig")]],"woechentlich"),this.feld(g,`${this.t("naechster_termin")} ${this.t("aus_turnus")}`,"naechster_termin",{typ:"date",span2:!0});let _e=this.teamListe(m);this.feld(g,this.t("moderation"),"moderation",{liste:_e,wert:b?.moderation||""}),this.auswahl(g,this.t("projekt"),"projekt",this.projektOptionen(),b?.projekt||""),this.feld(g,this.t("teilnehmende"),"teilnehmer",{span2:!0,wert:b?.teilnehmer||"",platzhalter:this.t("namen_komma")}),this.feld(g,this.t("traktanden_zeilen"),"agenda",{span2:!0,zeilen:4,platzhalter:this.t("bsp_agenda")}),this.absenden(m,this.t("sitzung_anlegen"),async k=>{k.serie==="__neu__"&&(k.serie=k.serie_neu||"");let j=await this.agent.jfSitzungAnlegen(k);return this.jfSerie=j.split("/").slice(-2,-1)[0]||this.jfSerie,await this.app.workspace.openLinkText(j,"","tab"),this.t("m_sitzung_angelegt",{pfad:j})}),this.hilfe(m,this.t("hilfe_sitzung",{ordner:this.agent.cfg.jourfixe_ordner}))}seiteTeam(e){let t=this.agent.team();this.h1(e,this.t("nav_team"),String(t.length));let[i,a]=this.cols(e);if(t.length){let c=i.createDiv({cls:"ict-teamgrid"});for(let o of t){let u=c.createDiv({cls:"ict-card ict-person"}),_=u.createDiv({cls:"kopf"}),f=String(o.kuerzel||"")||o.titel.split(/\s+/).map(b=>b[0]||"").join("");_.createDiv({cls:"ict-avatar",text:f.slice(0,3).toUpperCase()});let p=_.createDiv();this.link(p,o.pfad,o.titel,!0),p.createDiv({cls:"ict-small ict-muted",text:String(o.rolle||"")+(o.team?` \xB7 ${o.team}`:"")});let h=u.createDiv({cls:"ict-small"});if(o.email&&(h.appendText("\u2709 "),h.createEl("a",{href:`mailto:${o.email}`,text:String(o.email)}),h.createEl("br")),o.telefon&&(h.appendText("\u260E "),h.createEl("a",{href:`tel:${o.telefon}`,text:String(o.telefon)}),h.createEl("br")),o.standort&&(h.appendText(`\u2302 ${o.standort}`),h.createEl("br")),o.vertretung&&h.appendText(`${this.t("vertretung")}: ${o.vertretung}`),o.skills){let b=u.createDiv({cls:"ict-small"});for(let g of String(o.skills).replace(/^\[|\]$/g,"").split(","))g.trim()&&(this.tag(b,g.trim()),b.appendText(" "))}let v=u.createDiv({cls:"ict-small ict-ptasks"});v.createEl("b",{text:this.t("n_offene_tasks",{n:o.tasks.length})}),o.ueberfaellig&&this.tag(v,`${o.ueberfaellig} ${this.t("ueberfaellig")}`,"ict-badge rot");let m=v.createEl("ul",{cls:"ict-list"});for(let b of o.tasks.slice(0,5)){let g=m.createEl("li");this.link(g,b.pfad,b.titel),g.createSpan({cls:"ict-muted",text:` ${this.t("bis")} ${this.agent.dmy(b.ende)}`})}o.tasks.length>5&&v.createSpan({cls:"ict-muted",text:this.t("n_weitere",{n:o.tasks.length-5})})}}else this.karte(i,void 0,"ict-muted").setText(this.t("noch_kein_team"));let r=this.form(a,this.t("neues_teammitglied"),"person"),s=r.createDiv({cls:"ict-grid2"});this.feld(s,this.t("name"),"titel",{pflicht:!0,span2:!0,platzhalter:this.t("vorname_nachname")}),this.feld(s,this.t("kuerzel"),"kuerzel",{platzhalter:this.t("bsp_kuerzel")}),this.feld(s,this.t("rolle"),"rolle",{platzhalter:this.t("bsp_rolle")}),this.feld(s,this.t("team"),"team"),this.feld(s,this.t("standort"),"standort"),this.feld(s,this.t("email"),"email",{typ:"email",span2:!0}),this.feld(s,this.t("telefon"),"telefon");let l=this.teamListe(r);this.feld(s,this.t("vertretung"),"vertretung",{liste:l}),this.feld(s,this.t("skills_komma"),"skills",{span2:!0,platzhalter:this.t("bsp_skills")}),this.absenden(r,this.t("anlegen"),async c=>this.t("m_person_angelegt",{pfad:await this.agent.personAnlegen(c)})),this.hilfe(r,this.t("hilfe_team"))}seiteSuche(e){this.h1(e,this.t("suche_titel"));let t=e.createDiv({cls:"ict-filter"}),i=t.createEl("input",{type:"search",cls:"ict-grow",attr:{placeholder:this.t("suche_platzhalter")}});i.value=this.suchbegriff;let a=t.createEl("button",{cls:"mod-cta",text:this.t("suchen")}),r=e.createDiv(),s=()=>{if(this.suchbegriff=i.value.trim(),r.empty(),!this.suchbegriff)return;let l=this.agent.suche(this.suchbegriff),c=this.karte(r,this.t("n_treffer",{n:l.length}));l.length||c.createEl("p",{cls:"ict-muted",text:this.t("keine_treffer")});for(let o of l){let u=c.createDiv({cls:"ict-hit"});this.link(u,o.pfad,o.titel,!0),u.appendText(" "),this.tag(u,this.agent.typLabel(o.typ)),o.projekt&&u.createSpan({cls:"ict-muted ict-small",text:" "+o.projekt}),u.createDiv({cls:"ict-small ict-muted",text:o.pfad}),u.createDiv({cls:"ict-small",text:`\u2026${o.snippet}\u2026`})}};a.onclick=s,i.addEventListener("keydown",l=>{l.key==="Enter"&&s()}),s(),window.setTimeout(()=>i.focus(),20)}};function je(d){return d&&d[0].toUpperCase()+d.slice(1)}var pe=class extends w.Plugin{constructor(){super(...arguments);this.bereit=!1}t(e,t){return Q(this.cfg.sprache,e,t)}async onload(){let e=await this.loadData()||{};this.cfg=Object.assign(Ne(e.sprache||Re()),e),this.agent=new ce(new de(this.app.vault),this.cfg,()=>this.saveData(this.cfg)),this.registerView(V,t=>new J(t,this)),this.addRibbonIcon("briefcase","ICT-Techniker",()=>this.oeffnen("heute")),this.befehle(),this.addSettingTab(new we(this.app,this)),this.app.workspace.onLayoutReady(async()=>{try{await this.agent.indexAufbauen()}catch(t){console.error("[ICT-Techniker]",t)}this.bereit=!0,this.ereignisse(),this.ansichtenAktualisieren(),this.cfg.beim_start_oeffnen&&await this.oeffnen("heute"),await this.zeitplan(),this.registerInterval(window.setInterval(()=>void this.zeitplan(),6e4))})}onunload(){}ereignisse(){let e=(0,w.debounce)(()=>this.ansichtenAktualisieren(!0),400,!0),t=async i=>{if(!(!(i instanceof w.TFile)||this.agent.istIgnoriert(i.path))){try{await this.agent.indexFile(i.path)}catch(a){console.warn("[ICT-Techniker]",i.path,a)}e()}};this.registerEvent(this.app.vault.on("create",t)),this.registerEvent(this.app.vault.on("modify",t)),this.registerEvent(this.app.vault.on("delete",i=>{this.agent.entfernen(i.path),e()})),this.registerEvent(this.app.vault.on("rename",(i,a)=>{this.agent.entfernen(a),i instanceof w.TFile?t(i):this.agent.indexAufbauen().then(e)}))}async zeitplan(){if(!(!this.cfg.planer_schreiben||!this.agent.geplanterSyncFaellig()))try{await this.agent.sync("geplant"),this.ansichtenAktualisieren()}catch(e){console.warn("[ICT-Techniker] Sync:",e)}}ansichtenAktualisieren(e=!1){for(let t of this.app.workspace.getLeavesOfType(V)){let i=t.view;i instanceof J&&(e?i.aktualisieren():i.render())}}async syncJetzt(){try{let e=await this.agent.sync("manuell");new w.Notice(this.t("m_sync_ok",{dateien:e.dateien,heute:e.tasks_heute,offen:e.tasks_offen,ms:e.dauer_ms}))}catch(e){new w.Notice("\u26A0\uFE0F "+this.agent.meldung(e))}this.ansichtenAktualisieren()}async oeffnen(e,t){let{workspace:i}=this.app,a=i.getLeavesOfType(V)[0]??null;a||(a=i.getLeaf("tab"),await a.setViewState({type:V,active:!0,state:{seite:e}})),await i.revealLeaf(a),a.view instanceof J&&a.view.zeige(e,t)}einstellungenOeffnen(){let e=this.app.setting;e?.open(),e?.openTabById(this.manifest.id)}befehle(){let e={heute:"nav_heute",tasks:"nav_tasks",projekte:"nav_projekte",dokumentation:"nav_dokumentation",vorlage:"nav_vorlage",jourfixe:"nav_jourfixe",team:"nav_team",suche:"nav_suche"};for(let a of ue)this.addCommand({id:`oeffnen-${a}`,name:this.t(e[a]),callback:()=>this.oeffnen(a)});let t=[["neuer-task","tasks","task","neuer_task"],["neues-projekt","projekte","projekt","neues_projekt"],["neues-dokument","dokumentation","dokument","neues_dokument"],["aus-vorlage","vorlage","vorlage","neue_notiz_vorlage"],["neue-sitzung","jourfixe","sitzung","neue_sitzung"],["neue-pendenz","jourfixe","pendenz","neue_pendenz"],["neues-teammitglied","team","person","neues_teammitglied"]];for(let[a,r,s,l]of t)this.addCommand({id:a,name:this.t(l),callback:()=>this.oeffnen(r,s)});this.addCommand({id:"sync",name:this.t("jetzt_aktualisieren"),callback:()=>this.syncJetzt()});let i=()=>{let a=this.app.workspace.getActiveFile();return a&&this.agent.tasksIdx.has(a.path)?a:null};this.addCommand({id:"task-erledigt",name:this.t("als_erledigt"),checkCallback:a=>{let r=i();if(!r)return!1;if(!a){let s=this.agent.tasksIdx.get(r.path)?.status==="erledigt"?"offen":"erledigt";this.agent.taskStatusSetzen(r.path,s).then(()=>new w.Notice(`${r.basename}: ${this.t("st_"+s)}`))}return!0}}),this.addCommand({id:"task-morgen",name:this.t("auf_morgen"),checkCallback:a=>{let r=i();return r?(a||this.agent.taskVerschieben(r.path,1).then(()=>new w.Notice(`${r.basename}: ${this.t("plus_1_tag")}`)),!0):!1}})}},we=class extends w.PluginSettingTab{constructor(e,t){super(e,t);this.plugin=t}display(){let{containerEl:e}=this,t=this.plugin,i=(l,c)=>t.t(l,c),a=async()=>{await t.saveData(t.cfg)};e.empty(),new w.Setting(e).setName(i("sprache_waehlen")).setDesc(i("hilfe_sprache")).addDropdown(l=>{for(let[c,o]of le())l.addOption(c,o);l.setValue(t.cfg.sprache).onChange(async c=>{let o=await t.agent.spracheSetzen(c);new w.Notice(i(o?"m_sprache_ordner":"m_sprache_gesetzt")),this.display(),t.ansichtenAktualisieren()})}),new w.Setting(e).setName(i("vault_und_ordner")).setHeading();for(let l of[...Z,"task_standard_ordner"])new w.Setting(e).setName(i("cfg_"+l)).addText(c=>c.setValue(t.cfg[l]||"").setPlaceholder(l==="projekt_ordner"?i("vault_root"):"").onChange(async o=>{t.cfg[l]=o.trim().replace(/^\/+|\/+$/g,""),await a()}));new w.Setting(e).setName(i("pl_titel")).setHeading(),new w.Setting(e).setName(i("cfg_sync_zeit")).setDesc("Plugin: l\xE4uft, solange Obsidian ge\xF6ffnet ist; ein verpasster Lauf wird beim n\xE4chsten Start nachgeholt.").addText(l=>l.setValue(t.cfg.sync_zeit).setPlaceholder("04:00").onChange(async c=>{/^\d{1,2}:\d{2}$/.test(c.trim())&&(t.cfg.sync_zeit=c.trim(),await a())})),new w.Setting(e).setName(i("cfg_demnaechst_tage")).addText(l=>l.setValue(String(t.cfg.demnaechst_tage)).onChange(async c=>{let o=parseInt(c,10);o>0&&(t.cfg.demnaechst_tage=o,await a())})),new w.Setting(e).setName(`${i("pl_titel")} (${t.cfg.planer_ordner}/${t.agent.L.planer.datei}.md)`).setDesc("Aus, wenn ein anderes Programm (z. B. der Obsidian-Agent) die Tages\xFCbersicht schreibt.").addToggle(l=>l.setValue(t.cfg.planer_schreiben).onChange(async c=>{t.cfg.planer_schreiben=c,await a()})),new w.Setting(e).setName(`${i("nav_heute")}: beim Start \xF6ffnen`).addToggle(l=>l.setValue(t.cfg.beim_start_oeffnen).onChange(async c=>{t.cfg.beim_start_oeffnen=c,await a()})),new w.Setting(e).setName(i("speichern_einlesen")).addButton(l=>l.setButtonText(i("jetzt_aktualisieren")).setCta().onClick(async()=>{await t.syncJetzt(),this.display()})),new w.Setting(e).setName(i("struktur")).setHeading();let r=e.createEl("ul",{cls:"ict-settings-struktur"});for(let l of t.agent.projektStruktur()){let c=r.createEl("li");c.createEl("code",{text:l.name}),c.appendText(` \u2013 ${l.zweck}`)}new w.Setting(e).setName(i("sync_protokoll")).setHeading();let s=t.cfg.sync_log||[];if(!s.length)e.createEl("p",{cls:"setting-item-description",text:i("noch_kein_sync")});else{let l=e.createEl("table",{cls:"ict-tbl"}),c=l.createEl("tr");for(let o of["zeitpunkt","art","dateien","offen","heute","erledigt"])c.createEl("th",{text:i(o)});for(let o of s.slice(0,15)){let u=l.createEl("tr");for(let _ of[o.zeitpunkt.replace("T"," "),i("sync_"+o.art),o.dateien,o.tasks_offen,o.tasks_heute,o.tasks_erledigt])u.createEl("td",{text:String(_)})}e.createEl("p",{cls:"setting-item-description",text:i(t.agent.geplanterSyncFaellig()?"geplant_offen":"geplant_erledigt")})}}};
