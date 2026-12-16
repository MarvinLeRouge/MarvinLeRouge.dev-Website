---
title: Parité des environnements
summary: Docker Compose et reverse proxy Traefik en local comme en production.
order: 4
examples: [MarvinLeRouge.dev-Website, GeoChallenge-Tracker, Triton]
---

## Le même chemin en local et en production

Chaque projet déployé tourne avec Docker Compose derrière un reverse proxy Traefik, en local comme en production. Une requête suit le même chemin dans les deux cas : le proxy, puis le service, avec les mêmes règles de routage.

Le modèle est le même pour tous les projets :

- deux fichiers Compose, un pour le développement et un pour la production ;
- un seul domaine par application, découpé par chemin (le frontend, l'API) ;
- aucun port de l'application ouvert directement : tout passe par le proxy. Seuls les outils de débogage (base de données, serveur de mail de test) exposent un port, et uniquement sur la machine locale ;
- en local, un domaine `<projet>.marvinlerouge.local` en HTTP, en production le domaine public en HTTPS avec des certificats Let's Encrypt.

## Pourquoi

Beaucoup de problèmes ne se voient qu'avec un proxy devant l'application : un routage par chemin mal configuré, un en-tête perdu, une politique de sécurité du contenu (CSP) qui bloque des scripts. Avec la même architecture en local, ils apparaissent pendant le développement et pas après le déploiement.

L'image de production peut aussi tourner en local derrière le même proxy, et les tests de bout en bout peuvent viser cette image avec sa vraie configuration.

## La configuration de production

La configuration de production n'est jamais versionnée. Elle est injectée au déploiement par des fichiers d'environnement propres à chaque projet, sur un modèle commun à tous les projets déployés.

## Comment le vérifier

Les fichiers `docker-compose.yml` et `docker-compose.prod.yml` à la racine d'un dépôt montrent les services, les réseaux et les règles de routage. Le README explique comment lancer l'environnement local.
