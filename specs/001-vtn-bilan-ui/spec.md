# Feature Specification: VTN, EC225/H225 et bilans enrichis

**Feature Branch**: `001-vtn-bilan-ui`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Améliorer l'interface de la PWA Carnet de vol. Enregistrer également les heures de vol VTN. EC 225 = EC225/H225. Dans le bilan, obtenir plus d'informations sur les heures effectuées, les types, etc."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Saisir les heures VTN (Priority: P1)

Le pilote saisit, pour un vol, le temps passé en VTN (vol tactique de nuit), comme il saisit déjà Sil ou IFR. Il retrouve ces heures sur le détail du vol et dans les bilans.

**Why this priority**: Demande explicite ; sans ce champ, les heures VTN ne sont pas tracées du tout.

**Independent Test**: Créer un vol avec 1,2 h VTN, l'ouvrir : la puce « VTN 1 h 12 » s'affiche ; le bilan Carrière montre le total VTN.

**Acceptance Scenarios**:

1. **Given** le formulaire « Nouveau vol », **When** le pilote saisit 1.2 dans VTN et enregistre, **Then** le vol stocke 1,2 h VTN et le détail affiche « VTN 1 h 12 ».
2. **Given** un vol existant sans VTN, **When** il est modifié pour ajouter 0.5 VTN, **Then** la valeur est conservée et visible en édition.
3. **Given** des vols avec VTN, **When** le pilote ouvre Bilans, **Then** le total VTN de la période est affiché.
4. **Given** un vol avec VTN, **Then** le total Jour + Nuit du vol n'est pas modifié (VTN est une catégorie superposée, comme Sil/IFR).

---

### User Story 2 - EC225 et H225 regroupés (Priority: P1)

Le type de machine EC225 et H225 désigne le même appareil. Tous les vols saisis « EC225 », « EC 225 », « H225 » ou « EC225 / H225 » apparaissent sous un seul type « EC225/H225 ».

**Why this priority**: Aujourd'hui les vols migrés (« EC225 ») et ceux saisis via le menu (« EC225 / H225 ») sont comptés séparément : bilans et échéance PU sont faux.

**Independent Test**: Avec un vol « EC225 » importé et un vol saisi via le menu, le bilan « Par machine » montre une seule ligne « EC225/H225 ».

**Acceptance Scenarios**:

1. **Given** des vols stockés « EC225 », **When** l'app démarre ou un JSON est importé, **Then** leur type devient « EC225/H225 ».
2. **Given** une date PU enregistrée pour « EC225 », **When** l'app démarre, **Then** la date PU est conservée sous « EC225/H225 ».
3. **Given** le menu Machine du formulaire, **Then** l'option affichée est « EC225/H225 ».

---

### User Story 3 - Bilans détaillés (Priority: P2)

Dans Bilans, pour la période choisie (Mois, Année, 12DM, Carrière) et le filtre « Pilote seulement », le pilote voit :
- les totaux : heures totales, Jour, Nuit, Sil, IFR, VTN, nombre de vols, moyenne par vol ;
- par type de machine : Jour, Nuit, Sil, IFR, VTN, total, nombre de vols ;
- par fonction à bord (PIL, EP, PCE…) : heures et vols ;
- par année : vols, Jour, Nuit, total et cumul ;
- en Carrière, les paliers d'heures franchis (100, 250, 500, 750, 1000, 1500… h) avec leur date, et le prochain palier avec les heures restantes.

**Why this priority**: Demande explicite « plus d'informations sur les heures et les types » ; s'appuie sur US1 et US2.

**Independent Test**: Sur les données migrées (701 vols), le tableau par machine affiche NH90, EC225/H225, EC120, AS555 avec Jour/Nuit/Sil/IFR ; le total des lignes égale « Heures totales ».

**Acceptance Scenarios**:

1. **Given** la période Carrière, **Then** la somme des totaux par machine égale le total général.
2. **Given** le filtre « Pilote seulement » désactivé, **Then** le tableau par fonction montre aussi PCE, APE, OBS…
3. **Given** une période sans vol, **Then** chaque section affiche « Aucune donnée. » sans erreur.
4. **Given** la période Carrière, **Then** le palier 1000 h apparaît avec sa date de franchissement.
5. **Given** une colonne entièrement à zéro (ex. ME), **Then** elle n'est pas affichée.

---

### User Story 4 - Saisie plus rapide et plus sûre (Priority: P3)

Le formulaire de vol est plus rapide sur téléphone : machine, n° machine et fonction pré-remplis depuis le dernier vol ; « 1:30 » ou « 1h30 » compris comme 1 h 30 ; conversion affichée sous chaque champ d'heures ; un double appui sur Enregistrer ne crée pas de doublon ; après enregistrement, le détail du vol s'ouvre ; les dates « aujourd'hui » suivent l'heure locale.

**Why this priority**: « Améliorer l'interface » ; gains rapides relevés par l'audit, faible coût.

**Independent Test**: Ouvrir « Nouveau vol » après un vol NH90/PIL : machine et fonction sont pré-remplies ; saisir « 1:30 » en Jour affiche « 1 h 30 ».

**Acceptance Scenarios**:

1. **Given** un dernier vol NH90 n° 1455 en PIL, **When** on ouvre « Nouveau vol », **Then** Machine = NH90, N° = 1455, Fonction = PIL, date = aujourd'hui (heure locale).
2. **Given** le champ Jour, **When** on saisit « 1:30 », « 1h30 » ou « 1,5 », **Then** la valeur enregistrée est 1,5 h.
3. **Given** un double appui rapide sur Enregistrer, **Then** un seul vol est créé.
4. **Given** le bilan 12DM le 16/12, **Then** la dernière barre correspond à décembre et contient les vols de décembre.

### Edge Cases

- Vol ancien sans champ `hoursVTN` : traité comme 0.
- Import d'un JSON ancien contenant « EC225 » : normalisé à l'import.
- Les deux clés PU (« EC225 » et « EC225/H225 ») existent : la date la plus récente est conservée.
- Saisie d'heures invalide (« abc ») : 0, comme aujourd'hui.
- Minutes > 59 (« 1:75 ») : rejeté, valeur 0.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Le système MUST permettre de saisir, modifier et afficher des heures VTN par vol (décimal ou h:min).
- **FR-002**: Les heures VTN MUST NOT être ajoutées au total Jour + Nuit.
- **FR-003**: Le système MUST normaliser « EC225 », « EC 225 », « H225 », « EC225 / H225 » en « EC225/H225 » au chargement, à l'import et à l'enregistrement.
- **FR-003b**: « AS555 » et « AS532 » MUST être normalisés en « AS555 Fennec » et « AS532 Puma » de la même façon.
- **FR-004**: Les dates PU par machine MUST suivre la normalisation du type.
- **FR-005**: Bilans MUST afficher totaux étendus, répartition par machine, par fonction, par année, et paliers (Carrière), selon la période et le filtre pilote.
- **FR-006**: Les colonnes/lignes entièrement nulles MUST être masquées.
- **FR-007**: Le formulaire MUST pré-remplir machine, n° et fonction depuis le dernier vol pour un nouveau vol.
- **FR-008**: Les champs d'heures MUST accepter « h:mm », « hhmm » et décimal (virgule ou point) et afficher la conversion.
- **FR-009**: Enregistrer MUST être protégé contre le double appui.
- **FR-010**: Les dates « aujourd'hui » et les regroupements mensuels MUST utiliser l'heure locale.

### Key Entities

- **Vol** : ajoute `hoursVTN` (heures décimales, défaut 0). `machineType` prend la valeur canonique.
- **Échéances** : clés `test-pu::<machine>` suivent la valeur canonique.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un vol avec VTN se saisit en moins de 30 s depuis l'accueil.
- **SC-002**: 0 vol EC225 compté hors de « EC225/H225 » dans les bilans.
- **SC-003**: Sur les données migrées, somme par machine = total général (écart 0).
- **SC-004**: Un double appui sur Enregistrer crée exactement 1 vol.

## Assumptions

- VTN = vol tactique de nuit, heures décimales superposées à Nuit, comme dans la feuille formulaire du xlsx (colonne VTN).
- Pas d'échéance d'activité VTN ajoutée (non demandée).
- Même regroupement, validé le 2026-12-16 : « AS555 » → « AS555 Fennec », « AS532 » → « AS532 Puma » (libellés du menu).
- Les données migrées n'ont pas de VTN historique ; pas de re-migration du xlsx.
- Le classement « top coéquipiers » et « n° de cellule » est reporté : données incohérentes (`pilotName` vs `crewName`, n° « 1573.0 »).
