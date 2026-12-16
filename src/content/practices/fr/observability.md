---
title: Observabilité
summary: Suivi des erreurs sans données personnelles, sur une référence commune reprise par chaque projet.
order: 6
examples: [HexaRot, Engineering-Radar]
---

## Le suivi des erreurs

Les applications qui en sont équipées remontent leurs erreurs non gérées à Sentry, côté serveur et côté navigateur. Les règles viennent d'une référence commune, établie sur HexaRot à partir d'une première intégration sur Engineering-Radar. Chaque nouveau projet part de cette référence.

## Les règles

- **Désactivé par défaut** : sans adresse de projet Sentry dans l'environnement, rien n'est envoyé. Le développement local et la CI ne remontent donc rien, sans autre réglage.
- **La pile d'appels, rien d'autre** : corps de requête, en-têtes, cookies, paramètres d'URL, informations sur l'utilisateur et propriétés des composants sont exclus. Des filtres suppriment en plus ce qui passerait quand même, et chacun a son test unitaire.
- **Seules les vraies erreurs** : une erreur attendue (validation, authentification, limite de requêtes) n'est pas une erreur à suivre. Seules les erreurs non gérées remontent.
- **Pas de traçage ni d'enregistrement de session**, tant qu'aucun besoin concret ne le justifie.

## Les bloqueurs de publicité

Les bloqueurs de publicité et la protection contre le pistage des navigateurs bloquent les envois directs vers Sentry. Les erreurs du navigateur passent donc par le backend de l'application, qui les relaie : elles arrivent même chez les utilisateurs qui bloquent le pistage.

## Comment le vérifier

La documentation d'exploitation de HexaRot décrit l'intégration, et ses fichiers d'initialisation de Sentry, côté backend et côté frontend, montrent les options de confidentialité.
