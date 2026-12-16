---
title: Dépendances
summary: Dependabot sur chaque dépôt, actions GitHub épinglées par empreinte, mises à jour groupées.
order: 3
examples: [HiveMind, Engineering-Radar]
posts: [runtime-alignment]
---

## Les mises à jour

Dependabot est actif sur chaque dépôt, pour les dépendances de l'application, les images Docker et les actions GitHub. Ses propositions sont groupées :

- les versions mineures et correctives d'un même écosystème arrivent dans une seule pull request ;
- chaque version majeure arrive seule, car c'est elle qui demande une lecture des notes de version ;
- toutes les actions GitHub sont regroupées dans une seule pull request.

Une version majeure qui ne peut pas encore passer (par exemple une version de TypeScript que l'outillage ne supporte pas) est ignorée dans la configuration, avec un commentaire qui dit pourquoi. Elle ne reste pas en pull request ouverte, à accumuler les conflits.

## Les actions épinglées par empreinte

Chaque action GitHub est référencée par l'empreinte complète de son commit, suivie de sa version en commentaire. Un tag peut être déplacé vers un autre code, une empreinte non : si le dépôt d'une action est compromis, la CI continue d'exécuter le code vérifié. Dependabot met à jour l'empreinte et le commentaire ensemble.

## Les versions verrouillées

Chaque dépôt versionne son fichier de verrouillage (`uv.lock`, `package-lock.json`, `composer.lock`), et la CI installe exactement ces versions. Un audit des dépendances tourne sur chaque pull request.

## Les runtimes alignés

Tous les dépôts Python sont sur la même version de Python avec uv, et tous les dépôts Node sur la même version LTS de Node. Ces alignements sont menés comme un seul chantier sur tous les dépôts, avec une branche par dépôt.

## Comment le vérifier

Le fichier `.github/dependabot.yml` de chaque dépôt montre les groupes et les versions ignorées. Les fichiers de `.github/workflows/` montrent les actions épinglées.
