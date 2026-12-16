---
title: CI bloquante
summary: Tests et seuil de couverture par partie (backend, frontend), bloquants sur chaque pull request.
order: 2
examples: [HiveMind, Stamped]
posts: [per-file-coverage, measurement-scope]
---

## Ce qui tourne sur chaque pull request

Chaque pull request déclenche la même CI :

- les **tests**, avec un seuil minimal de couverture pour chaque partie (backend, frontend) et un objectif plus élevé sur le code nouveau ;
- le **lint** et la **vérification des types** ;
- un **audit des dépendances** (pip-audit, npm audit ou composer audit selon la stack).

Un filtre par chemin ne lance que les parties touchées : une modification du frontend ne relance pas les tests du backend.

## Un seul contrôle requis

La branche principale exige un seul contrôle, "CI status". Ce job lit le résultat de tous les autres : il échoue si l'un d'eux échoue, et accepte ceux qui ont été sautés par le filtre.

Ce choix règle deux problèmes rencontrés en route :

- exiger chaque job un par un bloquait les pull requests où un job était sauté, puisqu'il ne rendait jamais de résultat ;
- une pull request qui ne touche que la documentation doit passer. Le workflow tourne donc toujours sur les pull requests, et seuls les jobs lourds sont sautés.

## Homogénéisée par couches

Tous les dépôts ont été alignés sur le même modèle de CI, couche par couche plutôt que dépôt par dépôt : le filtre par chemin sur tous les dépôts, puis l'envoi de la couverture, puis les seuils, puis le job de synthèse, puis la documentation. Chaque couche était terminée et validée partout avant de passer à la suivante, ce qui a fait apparaître les écarts entre dépôts au lieu de les recopier.

Le seuil de couverture a été relevé une fois, après une revue de la couverture fichier par fichier sur tous les dépôts.

## Comment le vérifier

Le fichier `.github/workflows/ci.yml` de chaque dépôt montre les jobs et le job "CI status". Le guide de contribution ou le README indique les seuils de couverture.
