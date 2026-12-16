---
title: Workflow Git
summary: Branche principale protégée, une tâche par branche et par pull request, Conventional Commits, changelog généré.
order: 5
examples: [MarvinLeRouge.dev-Website, HiveMind]
---

## Une tâche, une branche, une pull request

Le travail est découpé dans une roadmap versionnée avec le code (`docs/roadmap.md`, en anglais et en français). Chaque tâche a un identifiant, par exemple `FEAT-028`, que l'on retrouve dans le nom de la branche et dans le titre de la pull request. Une tâche donne une branche et une pull request, pas plus.

Le lien entre une ligne de la roadmap, sa branche, sa pull request et ses commits reste ainsi lisible des mois plus tard.

## Une branche principale protégée

Personne ne pousse directement sur la branche principale. Toute modification passe par une pull request, qui ne peut être fusionnée que lorsque la CI est verte.

## Des commits lisibles

Les messages suivent les Conventional Commits (`feat`, `fix`, `chore`...), avec en plus la liste des fichiers modifiés et de ce qui a changé dans chacun. Le changelog est généré à partir de ces messages et tenu à jour à chaque commit, sans rédaction à part.

## Les chantiers sur plusieurs dépôts

Quand un changement touche tous les dépôts (une version de runtime, un modèle de CI), il suit un plan unique, avec une branche et une pull request par dépôt. Après chaque dépôt, le plan est mis à jour avec ce qui a été fait et ce qui a surpris, et les dépôts suivants en profitent.

## Comment le vérifier

La roadmap, l'historique des commits, le changelog et les pull requests fusionnées de chaque dépôt sont publics.
