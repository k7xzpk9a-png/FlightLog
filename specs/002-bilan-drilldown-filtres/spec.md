# Feature Specification: Récap au clic et filtres des bilans

**Feature Branch**: `002-bilan-drilldown-filtres`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Quand je clique sur un mois, une année, une journée, il me donne le récap des vols qui ont eu lieu, leurs totaux par type. Je veux également pouvoir filtrer facilement : combien j'ai fait de SIL en NH90 par exemple."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Récap d'une journée, d'un mois ou d'une année (Priority: P1)

Dans Bilans, le pilote touche une barre du graphique d'activité : un jour (vue Mois), un mois (vues Année et 12DM) ou une année (vue Carrière). Il peut aussi toucher une ligne du tableau « Par année ». Sous le graphique s'affiche le récap de cette journée, de ce mois ou de cette année :
- le titre (ex. « mars 2025 »), le nombre de vols et le total d'heures ;
- les totaux par type de machine (Jour, Nuit, Sil, IFR, VTN…) ;
- la liste des vols, chacun ouvrant son détail.

**Why this priority**: Demande principale.

**Independent Test**: Vue Carrière, toucher la barre 2025 : le récap affiche 2025, ses vols, et une ligne par type dont la somme égale le total de la barre.

**Acceptance Scenarios**:

1. **Given** la vue Année, **When** le pilote touche la barre « mars », **Then** le récap « mars 2026 » liste uniquement les vols de mars 2026 avec leurs totaux par type.
2. **Given** un récap affiché, **When** le pilote touche la même barre, **Then** le récap se ferme.
3. **Given** un récap affiché, **When** le pilote change de période, **Then** le récap se ferme.
4. **Given** une barre sans vol, **When** il la touche, **Then** le récap indique « Aucun vol. ».
5. **Given** la liste du récap, **When** il touche un vol, **Then** le détail du vol s'ouvre.

---

### User Story 2 - Filtrer par machine et par catégorie d'heures (Priority: P1)

En haut des Bilans, deux sélecteurs : **Machine** (Toutes, NH90, EC225/H225…, seulement les types présents) et **Heures** (Total, Jour, Nuit, Sil, IFR, VTN…, seulement les catégories renseignées). Les filtres s'appliquent à tout le bilan : totaux, graphique, tableaux, récap au clic.
- Avec Machine = NH90, toutes les sections ne comptent que les vols NH90.
- Avec Heures = Sil, le graphique montre les heures Sil, et seuls les vols ayant des heures Sil sont comptés et listés.

**Why this priority**: Demande explicite (« combien de SIL en NH90 »).

**Independent Test**: Carrière, Machine = NH90, Heures = Sil : la tuile « Sil » donne le total Sil NH90, égal à la cellule Sil de la ligne NH90 du tableau sans filtre.

**Acceptance Scenarios**:

1. **Given** Machine = NH90 et Heures = Sil, **Then** une tuile en tête affiche « Sil · NH90 » avec le total et le nombre de vols.
2. **Given** des filtres actifs, **When** le pilote touche une barre, **Then** le récap respecte les filtres.
3. **Given** des filtres actifs, **When** il quitte puis revient dans Bilans, **Then** les filtres sont conservés pendant la session.
4. **Given** Heures = Sil, **Then** la barre d'un mois vaut la somme des heures Sil du mois.

### Edge Cases

- Filtre machine dont aucun vol n'est dans la période : sections « Aucune donnée. ».
- Vue Mois : ~30 barres ; chaque barre reste touchable sur toute la hauteur du graphique.
- « Pilote seulement » continue de s'appliquer en plus des filtres.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Chaque barre du graphique et chaque ligne du tableau « Par année » MUST être sélectionnable et afficher le récap de son intervalle (jour, mois ou année).
- **FR-002**: Le récap MUST afficher le titre de l'intervalle, le nombre de vols, le total d'heures, les totaux par type et la liste des vols (lien vers le détail).
- **FR-003**: Toucher à nouveau l'élément sélectionné, ou changer de période, MUST fermer le récap.
- **FR-004**: Le système MUST offrir un filtre Machine et un filtre Catégorie d'heures, appliqués à toutes les sections et au récap.
- **FR-005**: Avec une catégorie choisie, le graphique MUST afficher les heures de cette catégorie et seuls les vols ayant cette catégorie MUST être comptés.
- **FR-006**: Les options des filtres MUST se limiter aux machines et catégories présentes dans le carnet.
- **FR-007**: L'élément sélectionné MUST être signalé visuellement et aux lecteurs d'écran.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: « Combien de Sil en NH90 » s'obtient en 2 choix de filtre, sans calcul manuel.
- **SC-002**: Le récap d'un mois s'ouvre en 1 toucher.
- **SC-003**: Sur les données migrées, somme des types du récap = valeur de la barre (écart 0).

## Assumptions

- Les filtres sont conservés pendant la session, pas entre deux lancements de l'app.
- Pas de navigation vers les mois ou années précédents dans les vues Mois et Année (hors périmètre ; la vue Carrière couvre l'historique par année).
- Pas de filtre par fonction : le filtre « Pilote seulement » existe déjà.
