---
title: Aligning the runtimes of all my projects
summary: In ten days, every Python repository moved to Python 3.14 with uv, then seven Node repositories moved to Node 26 LTS, from a single plan and with one branch per repository.
date: 2026-12-16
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
topics: [Maintenance, Dependencies, CI]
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

## Starting point

Each project had moved at its own pace, and its versions with it. On the Python side, the repositories ran 3.11, 3.12 or 3.13, with pip and a requirements file for some, uv for others, and one repository with no lockfile at all. On the Node side, there were versions 20, 22 and 24, including a version 20 that reached its end of life in April 2026.

The cause was shared: no Python repository had Dependabot. Without automatic updates, drift was bound to happen, and fixing it without fixing that cause would only have reset the clock.

## Target

- Python 3.14 everywhere, managed with uv, with a lockfile always committed and a single version declaration, read by the CI.
- Node 26 everywhere: the initial target was Node 24, revised when Node 26 became LTS at the end of October 2026, which pushed the next migration back by several months.
- Dependabot on every repository, so that the alignment holds over time.

## Method

One plan document per wave, with the target, the starting state of each repository and a shared checklist. Then one task per repository, on its own branch and pull request, validated by the CI and, for deployed applications, by a successful deployment.

After each repository, the surprises met along the way were added to the checklist before moving on to the next one. A few examples:

- the Node 26 Docker images no longer ship corepack, which has to be installed explicitly in the projects that use it;
- a search for `FROM node:` misses an image declared in `docker-compose.yml`, and documentation still saying "Node.js 18+": the search was widened;
- installing dependencies in an Alpine container, on a folder mounted from the host, replaces the native binaries with their musl build and breaks the pre-commit hooks run on the host;
- the Node 26 TypeScript preset does not enable strict mode: it is now declared explicitly.

## Result

The Python wave ran from November 10 to 13, 2026, the Node wave on November 20, 2026. Every repository now declares the same version, in a single place, and Dependabot suggests the next updates. The next migration will start from a common baseline instead of as many situations as repositories.
