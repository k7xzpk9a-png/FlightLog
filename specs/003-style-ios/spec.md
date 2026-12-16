# Feature Specification: Interface style iOS

**Feature Branch**: `003-style-ios`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Observer les interfaces type iOS/macOS et appliquer ce style à la PWA. Une interface belle, ergonomique, simple à utiliser, style iOS."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Apparence native iOS (Priority: P1)

Le pilote ouvre l'app installée sur son iPhone. Elle ressemble à une app Apple (Réglages, Santé) :
- grands titres en haut de chaque onglet ;
- fond gris groupé, contenu en listes à coins arrondis, lignes séparées par de fins traits ;
- typographie système, couleurs système (bleu iOS pour l'action, vert, orange, rouge pour les statuts) ;
- barre d'onglets translucide avec des icônes au trait, l'onglet actif en bleu.

**Why this priority**: Demande principale.

**Independent Test**: Ouvrir chaque onglet sur iPhone (ou à 375 px) : aucun élément ne garde l'ancien style sombre bleu ardoise ; les listes sont groupées et arrondies.

**Acceptance Scenarios**:

1. **Given** l'iPhone en mode clair, **Then** l'app s'affiche en clair (fond gris clair, cartes blanches).
2. **Given** l'iPhone en mode sombre, **Then** l'app s'affiche en sombre (fond noir, cartes gris foncé).
3. **Given** l'onglet Carnet, **Then** les vols forment une liste groupée : lignes jointives, séparateurs, chevron « › » à droite.
4. **Given** la barre d'onglets, **Then** chaque onglet a une icône au trait (pas d'emoji) et un libellé ; l'actif est bleu.

---

### User Story 2 - Commandes ergonomiques (Priority: P1)

Les commandes suivent les conventions iOS :
- sélecteurs de période en « segmented control » (piste grise, pastille blanche sous l'option choisie) ;
- boutons : principal plein bleu, secondaire teinté, destructif rouge ;
- formulaire de vol en champs groupés, saisie facile au pouce ;
- pages secondaires (Nouveau vol, Détail) avec barre de navigation : retour « ‹ » bleu à gauche, titre centré, action à droite ;
- retour visuel au toucher (ligne qui s'assombrit), sans halo bleu au tap.

**Why this priority**: Ergonomie demandée ; s'appuie sur US1.

**Independent Test**: Dans Bilans, changer de période : la pastille blanche se déplace sur l'option choisie. Dans Nouveau vol, la barre du haut montre « ‹ Annuler », « Nouveau vol » centré, « Enregistrer » bleu.

**Acceptance Scenarios**:

1. **Given** un élément touchable, **Then** sa zone fait au moins 44 px de haut.
2. **Given** un toucher sur une ligne de liste, **Then** la ligne s'assombrit pendant l'appui.
3. **Given** la navigation au clavier, **Then** le focus reste visible.
4. **Given** le bouton Supprimer d'un vol, **Then** il est rouge et demande toujours confirmation.

---

### User Story 3 - Lisibilité des chiffres (Priority: P2)

Totaux, heures et tableaux restent lisibles en clair comme en sombre : chiffres alignés, contraste suffisant, statuts des échéances signalés par couleur et par texte.

**Why this priority**: Le cœur de l'app est la lecture d'heures.

**Independent Test**: Bilans en clair puis en sombre : le texte secondaire et les valeurs restent lisibles (contraste AA).

**Acceptance Scenarios**:

1. **Given** les tuiles de totaux, **Then** les valeurs sont en gras, chiffres à chasse fixe.
2. **Given** une échéance expirée, **Then** son point est rouge et le texte dit « expiré ».

### Edge Cases

- Navigateur sans `backdrop-filter` : barre d'onglets opaque, lisible.
- Écran large (tablette, ordinateur) : contenu centré, largeur max conservée.
- Encoche / Dynamic Island et barre d'accueil : marges de sécurité respectées.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: L'interface MUST suivre automatiquement le mode clair ou sombre du système.
- **FR-002**: Les couleurs, la typographie et les espacements MUST reprendre ceux des apps iOS (couleurs système, police système, listes groupées en retrait).
- **FR-003**: Les listes (vols, échéances, réglages, détail) MUST s'afficher en groupes arrondis aux lignes jointives séparées.
- **FR-004**: La barre d'onglets MUST utiliser des icônes au trait et un fond translucide.
- **FR-005**: Les pages secondaires MUST avoir une barre de navigation iOS (retour à gauche, titre centré, action à droite).
- **FR-006**: Les zones touchables MUST mesurer au moins 44 px ; le focus clavier MUST rester visible.
- **FR-007**: Aucune fonction existante ne MUST changer de comportement (restyle seulement).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100 % des écrans (Accueil, Carnet, Échéances, Bilans, Réglages, Nouveau vol, Détail) adoptent le style en clair et en sombre.
- **SC-002**: 0 emoji restant comme icône de navigation.
- **SC-003**: Contraste texte ≥ 4,5:1 pour le texte courant, en clair et en sombre.
- **SC-004**: Aucune régression : saisir, modifier, supprimer un vol et filtrer un bilan fonctionnent comme avant.

## Assumptions

- Le style vise iOS 17/18 (pas Liquid Glass) ; macOS n'est pas une cible distincte, le même style s'affiche au centre sur grand écran.
- Police système uniquement, aucune police téléchargée.
- Le bouton flottant « + » est conservé, restylé en bouton iOS rond bleu : c'est l'accès le plus rapide à la saisie.
- Les emoji décoratifs des états vides restent.
