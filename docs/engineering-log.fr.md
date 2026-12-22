🇫🇷 Version française | [🇬🇧 English version](engineering-log.md)

---

# Journal d'ingénierie

Le journal d'ingénierie est une chronologie datée de publications tirées des projets : réalisations, jalons et enseignements, chacun appuyé sur ses sources. Une seule chronologie pour tous les projets, pas un journal par projet.

## Fichiers

```
src/content/log/
  fr/<slug>.md     version française, publiée sur /journal/<slug>/
  en/<slug>.md     version anglaise, publiée sur /en/log/<slug>/
```

Le même nom de fichier dans `fr/` et `en/` relie les deux versions d'une publication. `example.md` sert de modèle : le copier sous un nouveau slug.

## Format

Le **frontmatter** porte les métadonnées, validées au build. Le **corps Markdown** est la publication.

| Champ                    | Contenu                                                                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`, `summary`       | Titre, et ce qui a été fait ou appris en une ou deux phrases                                                                                               |
| `date`                   | Date de publication, `AAAA-MM-JJ`                                                                                                                          |
| `category`               | `activity` (une réalisation), `milestone` (une étape d'un projet) ou `insight` (un enseignement)                                                           |
| `projects`               | Noms des dépôts GitHub, au moins un : la publication renvoie vers la fiche de chaque projet qui en a une, et la fiche la liste dans ses publications liées |
| `topics`, `technologies` | Champs de filtrage, facultatifs, pas encore affichés                                                                                                       |
| `sources`                | PR, commits ou documents sur lesquels repose la publication, au moins un, en https                                                                         |
| `draft`                  | `true` par défaut                                                                                                                                          |

## Publication

Le journal (`/journal/`, `/en/log/`) liste les publications publiées d'une langue, de la plus récente à la plus ancienne. Le journal et son lien dans le bandeau n'apparaissent qu'une fois une publication publiée dans la langue.

- Une publication est un **brouillon par défaut**, visible avec `npm run dev` uniquement.
- La publier demande un `draft: false` explicite, une fois les faits confirmés par le développeur.
- Les deux versions linguistiques sont publiées ensemble : sinon le build échoue.

## Règles d'écriture

Vérifiées par les tests unitaires : pas de tiret cadratin, guillemets droits uniquement, intertitres du corps à partir du niveau 2.

Vérifiées en relecture :

- chaque fait vient des sources listées, rien n'est inventé ;
- une publication est un document daté : `date` est le jour de sa publication, le texte indique quand les faits ont eu lieu ; les chiffres exacts sont permis, ils valent à la date des faits et ne sont jamais rafraîchis ensuite ;
- aucune information confidentielle ni détail d'infrastructure exploitable (serveur, clés, chemins).
