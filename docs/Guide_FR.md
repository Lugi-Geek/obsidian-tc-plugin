# ◆ ICT-Techniker – Guide d'utilisation

[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · **Français** · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [← Accueil](../README_EN.md)

ICT-Techniker est un plugin Obsidian pour la **gestion de projet directement dans votre coffre**. Projets, tâches, procès-verbaux, décisions, risques, réunions périodiques et équipe sont enregistrés sous forme de fichiers Markdown ordinaires. La vue s'ouvre comme un onglet dans Obsidian, sur l'ordinateur comme sur iPhone, iPad et Android.

- Fonctionne entièrement en local. Aucune donnée n'est envoyée sur Internet.
- Vous pouvez à tout moment continuer à travailler directement dans vos notes. Chaque modification apparaît aussitôt dans la vue.
- Interface, modèles et noms de dossiers en allemand, anglais, français, italien, espagnol et roumain.

## 1. Installation

Le guide détaillé pour macOS et Windows, avec vérification du système, mise à jour et désinstallation, se trouve dans **[INSTALLATION_EN.md](../INSTALLATION_EN.md)** (anglais) et **[INSTALLATION.md](../INSTALLATION.md)** (allemand). En bref :

1. Décompressez [`ICT-Techniker-Installer-3.0.0.zip`](../dist/ICT-Techniker-Installer-3.0.0.zip).
2. macOS : `ICT-Techniker-installieren-Mac.command` (clic droit → Ouvrir) · Windows : double-cliquez sur `ICT-Techniker-installieren-Windows.bat`.
3. Choisissez votre coffre, rechargez Obsidian, activez ICT-Techniker sous **Paramètres → Plugins communautaires**.

## 2. Premiers pas

1. Cliquez sur l'**icône de mallette** dans le ruban de gauche. La vue **Aujourd'hui** s'ouvre.
2. **Paramètres → ICT-Techniker** : choisissez la langue, adaptez les noms de dossiers si nécessaire.
3. **Équipe** : saisissez les membres avec nom et initiales.
4. **Projets** : créez un premier projet. La structure de dossiers ci-dessous est créée.
5. Créez des **tâches** et des documents de projet sous **Documents**.
6. Pour les réunions régulières, créez une série de **Réunions périodiques**.

## 3. Zones de la vue

| Zone | Rôle |
|---|---|
| **Aujourd'hui** | Indicateurs, tâches du jour et en retard, à venir, notes modifiées récemment, nouvelle tâche. |
| **Tâches** | Toutes les tâches par groupe, filtre par projet, terminées en un clic, changement de statut, report « +1 jour ». |
| **Projets** | Créer des projets à structure fixe, compléter les projets incomplets. |
| **Documents** | Documents de projet à partir de modèles. Ils arrivent dans le bon dossier du projet et s'ouvrent aussitôt. |
| **Depuis un modèle** | Nouvelle note à partir de n'importe quel modèle du dossier des modèles, y compris les vôtres, dans le dossier de projet de votre choix. |
| **Réunions périodiques** | Séries de réunions avec périodicité, notes de séance et actions. Chaque nouvelle séance reprend les actions ouvertes. |
| **Équipe** | Fiches de personnes avec rôle, contact, suppléance et tâches ouvertes de chacun. |
| **Recherche** | Recherche plein texte dans tout le coffre. |

En haut à droite de la vue : langue, **Actualiser** et la roue dentée vers les paramètres. Chaque titre est un lien qui ouvre la note ; avec **⌘/Ctrl** dans un nouvel onglet, un aperçu s'affiche au survol.

## 4. Commandes

Dans la palette de commandes (**⌘ + P** ou **Ctrl + P**) sous *ICT-Techniker*. Chaque commande peut recevoir un raccourci sous **Paramètres → Raccourcis clavier**.

| Commande | Effet |
|---|---|
| Aujourd'hui, Tâches, Projets, Documents, Depuis un modèle, Réunions périodiques, Équipe, Recherche | ouvre la vue sur cette page |
| Nouvelle tâche, Créer un projet, Nouveau document, Nouvelle note depuis un modèle, Nouvelle réunion, Nouvelle action, Nouveau membre | ouvre le formulaire correspondant |
| Marquer comme terminée | coche la note de tâche **actuellement ouverte** (ou la rouvre) |
| Reporter début/fin à demain | décale d'un jour la note de tâche ouverte |
| Actualiser | relit le coffre et écrit l'aperçu du jour |

## 5. Dossiers du coffre

| Dossier | Contenu |
|---|---|
| `Projets/` | Un sous-dossier par projet (structure ci-dessous) |
| `Taches/` | Tâches sans projet |
| `Notes/` | Documents sans projet |
| `_Modeles/` | Modèles, modifiables dans Obsidian |
| `Planning/` | Aperçu du jour et archives (automatique) |
| `Equipe/` | Une note par membre de l'équipe |
| `Reunions/` | Un sous-dossier par série avec réunions et actions |

## 6. Structure d'un projet

Chaque projet reçoit une note d'aperçu `_Projet_<Nom>.md` (objectifs, jalons, tâches ouvertes) et ces sous-dossiers, chacun avec un fichier `readme` :

| Dossier | Contenu |
|---|---|
| `01_Mandat_et_Contrats/` | Mandat de projet, offres, contrats, commandes et avenants. |
| `02_Parties_prenantes/` | Mandant, interlocuteurs, rôles, escalade et communication. |
| `03_Planification/` | Plan de projet, jalons, ressources, budget et décisions. |
| `04_Realisation/` | Livrables, concepts, documentation technique et tests. |
| `05_Risques_et_Changements/` | Risques, points ouverts et demandes de changement. |
| `06_Reporting/` | Rapports d'avancement, indicateurs et comité de pilotage. |
| `07_Proces-verbaux/` | Procès-verbaux, réunions périodiques et correspondance importante. |
| `08_Cloture/` | Réception, transfert à l'exploitation et retours d'expérience. |

« Compléter tous les projets » ajoute les dossiers manquants aux projets existants. Rien n'est jamais écrasé.

## 7. Documents de projet

| Document | Dossier | Nom de fichier |
|---|---|---|
| **Procès-verbal** | `07_Proces-verbaux/` | `YYYY-MM-DD_PV_….md` |
| **Décision** | `03_Planification/` | `Decision_YYYY-MM-DD_….md` |
| **Risque** | `05_Risques_et_Changements/` | `Risque_….md` |
| **Demande de changement** | `05_Risques_et_Changements/` | `Changement_YYYY-MM-DD_….md` |
| **Partie prenante / contact** | `02_Parties_prenantes/` | `Partie_prenante_….md` |
| **Rapport d'avancement** | `06_Reporting/` | `Rapport_YYYY-MM_….md` |
| **Clôture de projet** | `08_Cloture/` | `Cloture_….md` |

Créez aussi une tâche pour chaque action d'un procès-verbal afin qu'elle apparaisse sous Aujourd'hui et dans l'équipe.

## 8. Format des tâches

```markdown
---
typ: task
titel: Préparer le lancement
projekt: Migration M365
start: 2026-11-18
ende: 2026-11-20
status: offen            # offen | in_arbeit | wartend | erledigt
prioritaet: hoch         # hoch | mittel | niedrig
verantwortlich: AM       # nom ou initiales d'un membre de l'équipe
---
- [ ] Étape 1
- [x] Étape 2
```

- **Aujourd'hui** : début ≤ aujourd'hui ≤ fin · **En retard** : fin < aujourd'hui · **Planifiée** : début > aujourd'hui.
- Sans `status`, une tâche est considérée comme terminée lorsque toutes les cases sont cochées.
- Les noms des champs du frontmatter (`typ`, `titel`, `ende` = fin, `verantwortlich` = responsable …) sont identiques dans toutes les langues. ICT-Techniker peut ainsi lire n'importe quel coffre, même après un changement de langue.

## 9. Aperçu du jour

Chaque jour à l'heure réglée (par défaut 04:00), le plugin écrit l'aperçu du jour dans `Planning/Aujourdhui.md`, ainsi qu'une archive par jour sous `Planning/Archives/`. Vous voyez donc l'aperçu aussi comme note et sur votre téléphone. Le plugin travaille tant qu'Obsidian est ouvert ; si Obsidian était fermé à cette heure-là, l'exécution est rattrapée au démarrage suivant. **Actualiser** écrit l'aperçu immédiatement.

Pour que l'aperçu soit créé même quand Obsidian est fermé, l'agent d'arrière-plan s'en charge (section 13).

## 10. Changer de langue

En haut à droite de la vue ou sous **Paramètres → ICT-Techniker**. L'interface change immédiatement. Les nouveaux modèles sont créés dans la langue choisie. Dans un coffre sans projets, les noms de dossiers et la structure de projet sont aussi adaptés. Les dossiers et notes existants ne sont jamais renommés. Les noms des commandes changent après un redémarrage d'Obsidian.

## 11. Adapter les modèles

Tous les modèles se trouvent dans le dossier des modèles du coffre et peuvent être modifiés dans Obsidian. Variables : `{{title}}`, `{{date}}`, `{{projekt}}`. Avec `zielordner: 03_…` dans le frontmatter d'un modèle personnalisé, vous définissez le dossier présélectionné. Les modèles standard supprimés sont recréés à la synchro suivante.

## 12. Facultatif : Dataview

Les aperçus de projet contiennent une requête Dataview des tâches ouvertes. Activez pour cela le plugin communautaire **Dataview** dans Obsidian. ICT-Techniker lui-même n'en a pas besoin.

## 13. Facultatif : agent d'arrière-plan

L'agent d'arrière-plan (Python) écrit l'aperçu du jour même quand Obsidian est fermé et propose la même interface dans le navigateur à l'adresse `http://127.0.0.1:5055`. Il utilise exactement les mêmes fichiers que le plugin. Quand l'agent tourne, désactivez **Aperçu du jour** dans le plugin. Installation : [INSTALLATION_EN.md, section 8](../INSTALLATION_EN.md#8-optional-background-agent).

Ligne de commande de l'agent : `python agent.py sync` · `python agent.py heute` (aujourd'hui) · `python agent.py projekt "Nom"` · `python agent.py info`

## 14. Dépannage

| Problème | Solution |
|---|---|
| De nouvelles notes manquent dans la vue | Cliquez sur **Actualiser**. Vérifiez le nom de fichier `Task_…` ou le champ `typ:`. |
| Une tâche n'apparaît pas chez un membre | Utilisez dans `verantwortlich` le nom complet ou les initiales de l'équipe ; séparez plusieurs noms par des virgules. |
| Un projet manque dans la liste | Le dossier du projet doit se trouver directement dans le dossier des projets et ne pas commencer par `_` ou `.`. |
| Le formulaire ne réagit pas | Remplissez le champ obligatoire (bordure rouge). Les messages d'erreur s'affichent en haut à droite. |
| L'aperçu du jour est écrit deux fois | Le plugin et l'agent le font tous deux : désactivez **Aperçu du jour** dans le plugin. |

Problèmes d'installation : [INSTALLATION_EN.md, section 11](../INSTALLATION_EN.md#11-troubleshooting).

---
[Deutsch](Anleitung_DE.md) · [English](Guide_EN.md) · **Français** · [Italiano](Guida_IT.md) · [Español](Guia_ES.md) · [Română](Ghid_RO.md) · [Toutes les langues](README.md)
