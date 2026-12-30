---
title: Durcir la chaîne d'approvisionnement de tous mes dépôts
summary: En deux jours, toutes les actions GitHub de mes dépôts ont été épinglées par empreinte de commit, et un hook de détection de secrets a été ajouté au pre-commit de chacun.
date: 2026-12-30
category: milestone
projects:
  [
    Engineering-Radar,
    GeoChallenge-Tracker,
    HexaRot,
    HiveMind,
    JobFlow,
    Stamped,
    Summit-Stats,
    Triton,
  ]
topics: [Sécurité, CI, Dépendances]
technologies: [GitHub Actions, Dependabot, gitleaks, pre-commit, Husky]
sources:
  - https://github.com/MarvinLeRouge/Summit-Stats/pull/187
  - https://github.com/MarvinLeRouge/HiveMind/pull/166
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/191
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/276
  - https://github.com/MarvinLeRouge/HexaRot/pull/328
  - https://github.com/MarvinLeRouge/JobFlow/pull/86
  - https://github.com/MarvinLeRouge/Stamped/pull/98
  - https://github.com/MarvinLeRouge/Triton/pull/112
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/244
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/194
  - https://github.com/MarvinLeRouge/HexaRot/pull/333
  - https://github.com/MarvinLeRouge/HiveMind/pull/171
  - https://github.com/MarvinLeRouge/JobFlow/pull/89
  - https://github.com/MarvinLeRouge/Stamped/pull/102
  - https://github.com/MarvinLeRouge/Summit-Stats/pull/197
  - https://github.com/MarvinLeRouge/Triton/pull/117
draft: false
---

## Point de départ

Deux risques restaient ouverts sur la plupart de mes dépôts :

- **les actions GitHub étaient référencées par tag** (`actions/checkout@v4`). Un tag peut être déplacé vers un autre code : si le dépôt d'une action est compromis, la CI exécute le nouveau code sans que rien ne change de mon côté. Seul Engineering-Radar épinglait déjà ses actions par empreinte. Plusieurs dépôts avaient aussi des actions en retard de une à trois versions majeures, et deux d'entre eux ne les faisaient pas surveiller par Dependabot : Summit-Stats n'avait pas d'entrée pour les actions, HiveMind n'avait pas de configuration Dependabot du tout ;
- **seuls ce site et GeoChallenge-Tracker détectaient les secrets avant le commit.** Sur les autres, une clé commitée par erreur partait sur GitHub, où elle devait être considérée comme compromise.

## Les actions épinglées par empreinte

Le 20 novembre 2026, chaque dépôt a reçu sa pull request :

- chaque action passe à la dernière version de sa version majeure actuelle, référencée par l'empreinte complète de son commit, avec la version en commentaire (`@<empreinte> # v7.0.1`) ;
- les notes de version de chaque version majeure franchie sont lues avant la mise à jour. Sur Summit-Stats, le plus en retard, 33 références à 12 actions ont changé. La plupart des versions majeures ne faisaient que passer l'action sur un runtime Node plus récent, mais certaines retiraient des options : chacune a été cherchée dans les workflows avant la mise à jour ;
- Dependabot regroupe désormais toutes les actions dans une seule pull request hebdomadaire, et met à jour l'empreinte et le commentaire ensemble.

Les workflows qui ne tournent que sur la branche principale (changelog, build et déploiement) ne passent pas par la CI d'une pull request. Pour eux, la preuve est venue après la fusion : la première exécution de chacun a été suivie jusqu'au bout.

## La détection de secrets

Le 21 novembre 2026, gitleaks a rejoint le hook pre-commit de chaque dépôt, avec la même règle que sur GeoChallenge-Tracker : le hook analyse les changements indexés, masque les valeurs trouvées dans sa sortie, et échoue si gitleaks n'est pas installé, plutôt que de laisser passer le commit sans analyse. Les dépôts qui utilisent le framework pre-commit l'ajoutent en tête de leur configuration, ceux qui utilisent Husky aux premières lignes de leur hook. Le guide de contribution de chaque dépôt liste gitleaks dans les prérequis, en anglais et en français.

Le hook a tourné sur son propre commit dans chaque dépôt, sans rien trouver.

La détection se fait avant le commit, pas dans la CI. C'est un choix : un secret arrêté sur le poste n'entre jamais dans l'historique, alors qu'une analyse en CI ne le verrait qu'une fois poussé, quand il est déjà à considérer comme compromis.

## Méthode

Un plan unique décrivait la cible et une liste de contrôle par dépôt. Après chaque dépôt, une ligne de résultat était ajoutée au plan, avec ce qui avait surpris. Les dépôts les plus en retard sont passés en premier, et leurs leçons ont servi aux suivants.

## Résultat

Toutes les actions GitHub de mes dépôts sont épinglées par empreinte et suivies par Dependabot, et chaque dépôt bloque un secret avant qu'il entre dans l'historique Git. Après la fusion, la CI, le changelog et les déploiements sont restés verts sur la branche principale de chaque dépôt.
