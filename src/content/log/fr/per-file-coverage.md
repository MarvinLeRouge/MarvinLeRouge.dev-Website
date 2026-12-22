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

Mes projets imposent un seuil de couverture minimal en CI, mesuré globalement pour chaque partie (backend, frontend). Le 16 novembre 2026, j'ai mesuré la couverture fichier par fichier sur tous les dépôts, avec les mêmes commandes que la CI.

Sur 20 parties mesurées, la couverture globale allait de 87,6 % à 100 %, à une exception près. Pourtant, 12 de ces parties comptaient au moins un fichier sous 80 %, soit 70 fichiers au total. Dans le module d'audit d'Engineering-Radar, couvert à 89,4 %, plusieurs connecteurs d'outils étaient testés à environ 35 %.

## Pourquoi la moyenne ne suffit pas

La couverture globale est une moyenne pondérée par le nombre de lignes. Quelques gros fichiers très bien testés suffisent à masquer de petits fichiers presque pas testés, souvent ceux qui servent le moins souvent : connecteurs d'une stack peu utilisée, cas d'erreur, points d'entrée.

## Ce qui a été fait

Une tâche par dépôt a ramené chaque fichier au-dessus de 80 %. Quand un fichier non couvert s'est révélé inutilisé, il a été supprimé plutôt que testé. Le seuil global de la CI a ensuite été relevé à 85 %.

## Enseignement

Un seuil global protège contre une baisse générale, pas contre les angles morts. Regarder la répartition par fichier, au moins de temps en temps, montre où se trouvent réellement les risques, et révèle parfois du code mort.
