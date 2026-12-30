🇫🇷 Version française | [🇬🇧 English version](engineering-log-schedule.md)

---

# Calendrier de publication du journal d'ingénierie

Une publication par semaine, le mardi. Les faits des semaines 1 à 6 ont été confirmés par le développeur le 2026-12-22 ; ceux de la semaine 8 sont confirmés avant sa publication.

| Semaine | Date de publication | Tâche    | Publication (slug)         | Catégorie    | Projets                                                                                            |
| ------- | ------------------- | -------- | -------------------------- | ------------ | -------------------------------------------------------------------------------------------------- |
| 1       | 2026-12-29          | FEAT-032 | `supply-chain-hardening`   | jalon        | Engineering-Radar, GeoChallenge-Tracker, HexaRot, HiveMind, JobFlow, Stamped, Summit-Stats, Triton |
| 2       | 2027-01-05          | FEAT-033 | `docker-rebuild`           | enseignement | Engineering-Radar                                                                                  |
| 3       | 2027-01-12          | FEAT-034 | `single-required-check`    | enseignement | GeoChallenge-Tracker, HexaRot, HiveMind, JobFlow, Stamped, Summit-Stats, Triton                    |
| 4       | 2027-01-19          | FEAT-035 | `fixable-cves`             | enseignement | Engineering-Radar                                                                                  |
| 5       | 2027-01-26          | FEAT-036 | `error-tracking-privacy`   | enseignement | HexaRot                                                                                            |
| 6       | 2027-02-02          | FEAT-037 | `audit-calibration`        | jalon        | Engineering-Radar, HiveMind                                                                        |
| 8       | 2027-02-16          | FEAT-038 | `graduated-severity-score` | enseignement | Engineering-Radar                                                                                  |

## Pourquoi cet ordre

- Engineering-Radar une semaine sur deux (semaines 2, 4 et 6), pour que le journal ne ressemble pas à celui d'un seul projet.
- `fixable-cves` renvoie vers `docker-rebuild` : il doit être publié après, sinon la vérification des liens échoue.
- Le jalon qui couvre tous les dépôts ouvre la série, le jalon le plus récent la clôt.
- La semaine 7 reste libre pour une publication sur un autre projet : `graduated-severity-score` (Engineering-Radar) passe en semaine 8, après `fixable-cves`, sur lequel il s'appuie.

## Publier une publication

Le jour de publication, une tâche par publication (voir [Journal d'ingénierie](engineering-log.fr.md) pour le format) :

1. Branche `feat/0NN-<slug>-post` depuis `main` à jour.
2. Copier le brouillon dans `src/content/log/fr/` et `src/content/log/en/`, passer `draft: false` et `date` au jour de publication.
3. Cocher la tâche dans les deux feuilles de route, puis commiter, pousser et fusionner le jour même. Si la fusion glisse, mettre `date` au jour réel de la fusion.
4. Mettre à jour la ligne de la semaine ci-dessous.

Les brouillons restent hors du dépôt jusqu'à leur publication.

## Suivi

| Semaine | Statut                                       |
| ------- | -------------------------------------------- |
| 1       | publiée le 2026-12-30 (prévue le 2026-12-29) |
| 2       | planifiée                                    |
| 3       | planifiée                                    |
| 4       | planifiée                                    |
| 5       | planifiée                                    |
| 6       | planifiée                                    |
| 8       | planifiée                                    |
