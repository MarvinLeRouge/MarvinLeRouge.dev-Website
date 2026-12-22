---
title: Une couverture globale élevée peut cacher des fichiers non testés
summary: Une revue de couverture fichier par fichier sur tous mes dépôts a trouvé 70 fichiers sous 80 %, dans des parties dont la couverture globale dépassait souvent 95 %.
date: 2026-11-17
category: insight
projects:
  - Engineering-Radar
  - GeoChallenge-Tracker
  - HexaRot
  - HiveMind
  - JobFlow
  - Summit-Stats
  - Triton
  - geo_data
topics: [Tests, Qualité logicielle, CI]
technologies: [pytest, Vitest, Jest, Pest]
sources:
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/184
  - https://github.com/MarvinLeRouge/HiveMind/pull/158
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/266
  - https://github.com/MarvinLeRouge/HexaRot/pull/315
  - https://github.com/MarvinLeRouge/JobFlow/pull/85
draft: false
---

## Constat

Mes projets imposent un seuil de couverture minimal en CI, mesuré globalement pour chaque partie (backend, frontend). Le 16 novembre 2026, j'ai mesuré la couverture fichier par fichier sur tous les dépôts, avec les mêmes commandes et le même périmètre que la CI.

Sur 20 parties mesurées, la couverture globale allait de 87,6 % à 100 %, à une exception près. Pourtant, 12 de ces parties comptaient au moins un fichier sous 80 %, soit 70 fichiers au total. Dans le module d'audit d'Engineering-Radar, couvert à 89,4 %, plusieurs connecteurs d'outils étaient testés à environ 35 %.

## Pourquoi la moyenne ne suffit pas

La couverture globale est une moyenne pondérée par le nombre de lignes. Quelques gros fichiers très bien testés suffisent à masquer de petits fichiers presque pas testés, souvent ceux qui servent le moins souvent : connecteurs d'une stack peu utilisée, cas d'erreur, points d'entrée.

## Ce que la revue a trouvé

Les 70 fichiers ne relevaient pas tous du même problème :

- **du code testé seulement hors de la CI bloquante.** Les connecteurs d'outils d'Engineering-Radar n'étaient exercés que par des tests lents, qui lancent les vrais outils et ne bloquent pas une pull request. Leur logique de lecture des résultats n'avait donc aucun filet sur les pull requests ;
- **des branches oubliées** dans des fichiers par ailleurs couverts à 100 % en lignes : une valeur par défaut, un état d'erreur, un cas limite ;
- **des points d'entrée** qui ne font que démarrer l'application (`main.ts`, `index.ts`) et que les tests unitaires n'exécutent jamais ;
- **du code mort** : un composable jamais importé, une page qu'aucune route ne servait plus, des méthodes de dépôt sans appelant, un fichier local oublié ;
- **des artefacts de mesure** : sur les contrôleurs NestJS, la compilation des décorateurs TypeScript ajoute une branche que les tests ne peuvent pas atteindre.

## Ce qui a été fait

Une tâche par dépôt, avec une règle : tester le comportement, pas seulement exécuter des lignes.

- **Engineering-Radar** : une fixture remplace l'appel aux vrais outils par des sorties réelles enregistrées une fois. Les 12 connecteurs sont passés à 100 % dans la suite bloquante, et la couverture du module de 89,4 % à 97,1 %, sans toucher au code de production. Les nouveaux tests ont fait apparaître des cas d'erreur mal gérés, corrigés dans une tâche à part.
- **HiveMind** : 23 fichiers sous 80 % au départ. Le frontend est passé de 87,6 % à 99,5 % en lignes, et de 75,2 % à 88,3 % en branches.
- **Les autres dépôts** : quelques fichiers chacun, souvent une ou deux branches.

Quand un fichier non couvert s'est révélé inutilisé, il a été supprimé plutôt que testé. Les points d'entrée ont été exclus de la mesure, chacun avec un commentaire qui dit pourquoi.

Une fois les écarts comblés, le seuil global de la CI est passé de 80 % à 85 % sur tous les dépôts.

## Ce qui reste sous 80 %, et pourquoi

Quelques fichiers sont restés sous le seuil, par décision : les contrôleurs NestJS et leur branche de compilation, une valeur de repli impossible à atteindre, des imports de routes chargées à la demande dont les gardes sont déjà testées. Chaque cas est écrit dans la pull request de son dépôt. Accepter un écart en le documentant vaut mieux qu'un test écrit seulement pour faire monter un chiffre.

## Enseignement

Un seuil global protège contre une baisse générale, pas contre les angles morts. Regarder la répartition par fichier, au moins de temps en temps, montre où se trouvent réellement les risques. Elle révèle aussi du code mort, et du code que seule une suite non bloquante protège.
