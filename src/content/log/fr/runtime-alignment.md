---
title: Aligner les runtimes de tous mes projets
summary: En dix jours, tous les dépôts Python sont passés à Python 3.14 avec uv, puis sept dépôts Node à Node 26 LTS, avec un plan unique et une branche par dépôt.
date: 2026-11-20
category: milestone
projects:
  - Engineering-Radar
  - GeoChallenge-Tracker
  - HiveMind
  - HexaRot
  - JobFlow
  - Summit-Stats
  - Stamped
  - Triton
  - geo_data
topics: [Maintenance, Dépendances, CI]
technologies: [Python, uv, Node.js, Docker, GitHub Actions, Dependabot]
sources:
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/158
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/217
  - https://github.com/MarvinLeRouge/JobFlow/pull/78
  - https://github.com/MarvinLeRouge/Triton/pull/76
  - https://github.com/MarvinLeRouge/Stamped/pull/71
  - https://github.com/MarvinLeRouge/geo_data/pull/3
  - https://github.com/MarvinLeRouge/HiveMind/pull/162
  - https://github.com/MarvinLeRouge/Summit-Stats/pull/186
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/275
  - https://github.com/MarvinLeRouge/Stamped/pull/93
  - https://github.com/MarvinLeRouge/HexaRot/pull/326
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/189
  - https://github.com/MarvinLeRouge/Triton/pull/111
draft: false
---

## Point de départ

Chaque projet avait avancé à son rythme, et ses versions avec lui. Côté Python, les dépôts tournaient sur 3.11, 3.12 ou 3.13, avec pip et un fichier de dépendances pour certains, uv pour d'autres, et un dépôt sans aucun fichier de verrouillage. Côté Node, on trouvait les versions 20, 22 et 24, dont une version 20 arrivée en fin de vie en avril 2026.

La cause était commune : aucun dépôt Python n'avait Dependabot. Sans mises à jour automatiques, la dérive était inévitable, et la corriger sans traiter cette cause aurait seulement remis le compteur à zéro.

## Cible

- Python 3.14 partout, géré par uv, avec un fichier de verrouillage toujours versionné et une seule déclaration de version, lue par la CI.
- Node 26 partout : la cible initiale était Node 24, revue quand Node 26 est devenu LTS fin octobre 2026, ce qui reportait la prochaine migration de plusieurs mois.
- Dependabot sur chaque dépôt, pour que l'alignement tienne dans le temps.

## Méthode

Un seul document de plan par vague, avec la cible, l'état de départ de chaque dépôt et une liste de vérifications commune. Puis une tâche par dépôt, sur sa propre branche et sa propre pull request, validée par la CI et, pour les applications déployées, par un déploiement réussi.

Après chaque dépôt, les surprises rencontrées étaient ajoutées à la liste de vérifications avant de passer au suivant. Quelques exemples :

- les images Docker de Node 26 ne fournissent plus corepack, qu'il faut installer explicitement dans les projets qui l'utilisent ;
- une recherche sur `FROM node:` ne trouve pas une image déclarée dans `docker-compose.yml`, ni une documentation qui annonce encore "Node.js 18+" : la recherche a été élargie ;
- installer les dépendances dans un conteneur Alpine, sur un dossier monté depuis la machine hôte, remplace les binaires natifs par leur version musl et casse les hooks de pre-commit lancés sur l'hôte ;
- le preset TypeScript de Node 26 n'active pas le mode strict : il est désormais déclaré explicitement.

## Résultat

La vague Python s'est déroulée du 10 au 13 novembre 2026, la vague Node le 20 novembre 2026. Chaque dépôt déclare maintenant la même version, à un seul endroit, et Dependabot propose les mises à jour suivantes. La prochaine migration partira d'une base commune plutôt que d'autant de situations que de dépôts.
