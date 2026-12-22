---
title: Un indicateur ne vaut que par son périmètre de mesure
summary: Le critère de typage d'Engineering-Radar comptait 2 156 constats sur lui-même. Après avoir exclu les tests et les migrations de ce critère, il en restait 121, sans qu'une seule ligne de code applicatif ait changé.
date: 2026-12-16
category: insight
projects: [Engineering-Radar]
topics: [Qualité logicielle, Analyse statique, Mesure]
technologies: [Python, mypy, Alembic]
sources:
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/132
draft: false
---

## Constat

Engineering-Radar note la qualité de mes dépôts à partir de la sortie d'outils d'analyse reconnus. Début novembre 2026, sur son propre dépôt, le critère de vérification des types affichait 2 156 constats et une note de 5,0 sur 10. Le chiffre semblait alarmant, mais il mesurait autre chose que ce qu'il annonçait : l'essentiel des constats venait des tests et des migrations de base de données, jugés comme du code applicatif. L'audit produisait même un faux positif sur lui-même, mypy confondant le dossier `alembic/` du projet avec le paquet `alembic`.

## Approche

Plutôt que d'ajouter des exclusions au cas par cas dans chaque outil, les zones sont définies une seule fois : les tests (dossiers et conventions de nommage de chaque stack) et les migrations. Chaque critère déclare ensuite les zones qu'il ne juge pas :

- complexité, taille des modules, documentation, duplication et typage excluent les tests et les migrations ;
- le lint garde les tests ;
- les contrôles de sécurité (secrets, analyse statique de sécurité, vulnérabilités, Dockerfile) continuent d'examiner tout le dépôt ;
- la détection de code mort analyse toujours les tests comme appelants, sinon un champ utilisé seulement par un test passerait pour mort, mais n'y signale plus rien.

## Résultat

Sur Engineering-Radar, le critère de typage est passé de 2 156 à 121 constats, et sa note de 5,0 à 8,2. La note globale est passée de 7,79 à 7,93.

Ce n'est pas la correction de 2 035 erreurs de typage : le code applicatif n'a pas changé. C'est la mesure qui est devenue juste.

## Enseignement

Avant de chercher à améliorer un indicateur, il faut vérifier ce qu'il mesure réellement. Un périmètre trop large noie les vrais problèmes dans le bruit, et pousse à corriger ce qui ne compte pas. Le bon périmètre dépend du critère : les tests n'ont pas à être aussi documentés que le code applicatif, mais ils doivent rester aussi sûrs.
