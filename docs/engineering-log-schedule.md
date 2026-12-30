[🇫🇷 Version française](engineering-log-schedule.fr.md) | 🇬🇧 English version

---

# Engineering Log publication schedule

One post per week, on Tuesday. The facts of weeks 1 to 6 were confirmed by the developer on 2026-12-22; those of week 8 are confirmed before its publication.

| Week | Publication date | Task     | Post (slug)                | Category  | Projects                                                                                           |
| ---- | ---------------- | -------- | -------------------------- | --------- | -------------------------------------------------------------------------------------------------- |
| 1    | 2026-12-29       | FEAT-032 | `supply-chain-hardening`   | milestone | Engineering-Radar, GeoChallenge-Tracker, HexaRot, HiveMind, JobFlow, Stamped, Summit-Stats, Triton |
| 2    | 2027-01-05       | FEAT-033 | `docker-rebuild`           | insight   | Engineering-Radar                                                                                  |
| 3    | 2027-01-12       | FEAT-034 | `single-required-check`    | insight   | GeoChallenge-Tracker, HexaRot, HiveMind, JobFlow, Stamped, Summit-Stats, Triton                    |
| 4    | 2027-01-19       | FEAT-035 | `fixable-cves`             | insight   | Engineering-Radar                                                                                  |
| 5    | 2027-01-26       | FEAT-036 | `error-tracking-privacy`   | insight   | HexaRot                                                                                            |
| 6    | 2027-02-02       | FEAT-037 | `audit-calibration`        | milestone | Engineering-Radar, HiveMind                                                                        |
| 8    | 2027-02-16       | FEAT-038 | `graduated-severity-score` | insight   | Engineering-Radar                                                                                  |

## Why this order

- Engineering-Radar posts every other week (weeks 2, 4, 6), so the log does not read as one project's log.
- `fixable-cves` links to `docker-rebuild`: it must be published after it, or the link check fails.
- The milestone across every repository opens the series, the most recent milestone closes it.
- Week 7 stays free for a post on another project: `graduated-severity-score` (Engineering-Radar) goes in week 8, after `fixable-cves`, which it builds on.

## Publishing a post

On the publication day, one task per post (see [Engineering Log](engineering-log.md) for the format):

1. Branch `feat/0NN-<slug>-post` from an up-to-date `main`.
2. Copy the draft into `src/content/log/fr/` and `src/content/log/en/`, set `draft: false` and `date` to the publication day.
3. Tick the task in both roadmaps, then commit, push and merge the same day. If the merge slips, set `date` to the actual merge day.
4. Update the week's line below.

The drafts are kept outside the repository until their publication.

## Status

| Week | Status                                           |
| ---- | ------------------------------------------------ |
| 1    | published on 2026-12-30 (planned for 2026-12-29) |
| 2    | scheduled                                        |
| 3    | scheduled                                        |
| 4    | scheduled                                        |
| 5    | scheduled                                        |
| 6    | scheduled                                        |
| 8    | scheduled                                        |
