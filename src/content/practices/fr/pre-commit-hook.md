---
title: Hook pre-commit
summary: Lint, formatage, vérification des types et détection de secrets avant chaque commit.
order: 1
examples: [GeoChallenge-Tracker, HiveMind]
---

## Ce qui tourne

Avant chaque commit, un hook vérifie les fichiers modifiés, partie par partie (backend, frontend) :

- **formatage** : le code est reformaté automatiquement, il n'y a plus de discussion de style en revue ;
- **lint** : les erreurs courantes et les mauvaises pratiques du langage sont bloquées ;
- **vérification des types** : une erreur de type bloque le commit, sans attendre la CI ;
- **détection de secrets** : gitleaks analyse les changements indexés et bloque le commit s'il y trouve une clé, un jeton ou un mot de passe.

Sur la plupart des dépôts, le même hook ajoute aussi la ligne du commit au changelog.

## Pourquoi avant le commit

Une erreur trouvée en local coûte quelques secondes. La même erreur trouvée par la CI coûte un aller-retour de plusieurs minutes, et un commit de correction en plus dans l'historique.

Pour les secrets, l'enjeu est autre : un secret poussé sur un dépôt public est compromis, même s'il est supprimé juste après. Le seul endroit sûr pour l'arrêter est la machine du développeur, avant qu'il entre dans l'historique Git.

## Le même hook partout

Les dépôts Python utilisent le framework pre-commit, les dépôts Node utilisent Husky. Les vérifications sont les mêmes, seuls les outils changent selon la stack.

La détection de secrets a été ajoutée à tous les dépôts en une seule passe, avec la même configuration partout. Le hook échoue si gitleaks n'est pas installé : il ne laisse jamais passer un commit sans vérification.

## Comment le vérifier

Dans un dépôt, le fichier `.pre-commit-config.yaml` ou le dossier `.husky/` liste les vérifications. Le guide de contribution liste les outils à installer, gitleaks compris.
