---
title: High overall coverage can hide untested files
summary: A file by file coverage review across all my repositories found 70 files below 80%, in parts whose overall coverage was often above 95%.
date: 2026-12-22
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
topics: [Testing, Software quality, CI]
technologies: [pytest, Vitest, Jest, Pest]
sources:
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/184
  - https://github.com/MarvinLeRouge/HiveMind/pull/158
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/266
  - https://github.com/MarvinLeRouge/HexaRot/pull/315
  - https://github.com/MarvinLeRouge/JobFlow/pull/85
draft: false
---

## Finding

My projects enforce a minimum coverage threshold in CI, measured globally for each part (backend, frontend). On November 16, 2026, I measured coverage file by file across every repository, with the same commands and scope as the CI.

Across 20 measured parts, overall coverage ranged from 87.6% to 100%, with one exception. Yet 12 of these parts had at least one file below 80%, 70 files in total. In the Engineering-Radar audit module, covered at 89.4%, several tool connectors were tested at around 35%.

## Why the average is not enough

Overall coverage is an average weighted by line count. A few large, well-tested files are enough to hide small, barely tested ones, often those used least: connectors for a rarely used stack, error cases, entry points.

## What the review found

The 70 files did not all share the same problem:

- **code tested only outside the blocking CI.** The Engineering-Radar tool connectors were only exercised by slow tests, which run the real tools and do not block a pull request. Their result-parsing logic therefore had no safety net on pull requests;
- **forgotten branches** in files otherwise covered at 100% in lines: a default value, an error state, an edge case;
- **entry points** that only start the application (`main.ts`, `index.ts`) and that unit tests never run;
- **dead code**: a composable never imported, a page no route served any more, repository methods with no caller, a forgotten local file;
- **measurement artifacts**: on NestJS controllers, the compilation of TypeScript decorators adds a branch that tests cannot reach.

## What was done

One task per repository, with one rule: test the behavior, not just run lines.

- **Engineering-Radar**: a fixture replaces the call to the real tools with real outputs recorded once. The 12 connectors went to 100% in the blocking suite, and the module coverage from 89.4% to 97.1%, without touching production code. The new tests revealed badly handled error cases, fixed in a separate task.
- **HiveMind**: 23 files below 80% at the start. The frontend went from 87.6% to 99.5% in lines, and from 75.2% to 88.3% in branches.
- **The other repositories**: a few files each, often one or two branches.

When an uncovered file turned out to be unused, it was deleted rather than tested. Entry points were excluded from the measurement, each with a comment saying why.

Once the gaps were closed, the global CI threshold went from 80% to 85% on every repository.

## What stays below 80%, and why

A few files stayed below the threshold, by decision: the NestJS controllers and their compilation branch, an unreachable fallback value, lazy route imports whose guards are already tested. Each case is written down in the pull request of its repository. Accepting a gap and documenting it is better than a test written only to raise a figure.

## Lesson

A global threshold protects against a general drop, not against blind spots. Looking at the per-file breakdown, at least from time to time, shows where the risks really are. It also reveals dead code, and code that only a non-blocking suite protects.
