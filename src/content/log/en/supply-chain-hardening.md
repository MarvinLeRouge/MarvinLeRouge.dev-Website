---
title: Hardening the supply chain of all my repositories
summary: In two days, every GitHub Action of my repositories was pinned by commit hash, and a secret detection hook was added to the pre-commit of each one.
date: 2026-12-30
category: milestone
projects:
  [
    Engineering-Radar,
    GeoChallenge-Tracker,
    HexaRot,
    HiveMind,
    JobFlow,
    Stamped,
    Summit-Stats,
    Triton,
  ]
topics: [Security, CI, Dependencies]
technologies: [GitHub Actions, Dependabot, gitleaks, pre-commit, Husky]
sources:
  - https://github.com/MarvinLeRouge/Summit-Stats/pull/187
  - https://github.com/MarvinLeRouge/HiveMind/pull/166
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/191
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/276
  - https://github.com/MarvinLeRouge/HexaRot/pull/328
  - https://github.com/MarvinLeRouge/JobFlow/pull/86
  - https://github.com/MarvinLeRouge/Stamped/pull/98
  - https://github.com/MarvinLeRouge/Triton/pull/112
  - https://github.com/MarvinLeRouge/GeoChallenge-Tracker/pull/244
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/194
  - https://github.com/MarvinLeRouge/HexaRot/pull/333
  - https://github.com/MarvinLeRouge/HiveMind/pull/171
  - https://github.com/MarvinLeRouge/JobFlow/pull/89
  - https://github.com/MarvinLeRouge/Stamped/pull/102
  - https://github.com/MarvinLeRouge/Summit-Stats/pull/197
  - https://github.com/MarvinLeRouge/Triton/pull/117
draft: false
---

## Starting point

Two risks were still open on most of my repositories:

- **GitHub Actions were referenced by tag** (`actions/checkout@v4`). A tag can be moved to other code: if an action's repository is compromised, the CI runs the new code without anything changing on my side. Only Engineering-Radar already pinned its actions by hash. Several repositories also had actions one to three major versions behind, and two of them did not have Dependabot watch them: Summit-Stats had no entry for actions, HiveMind had no Dependabot configuration at all;
- **only this site and GeoChallenge-Tracker detected secrets before the commit.** On the others, a key committed by mistake went to GitHub, where it had to be treated as compromised.

## Actions pinned by hash

On November 20, 2026, every repository got its pull request:

- every action moves to the latest release of its current major version, referenced by the full hash of its commit, with the version as a comment (`@<hash> # v7.0.1`);
- the release notes of every major version crossed are read before the update. On Summit-Stats, the furthest behind, 33 references to 12 actions changed. Most major versions only moved the action to a newer Node runtime, but some removed options: each one was searched for in the workflows before the update;
- Dependabot now groups all actions in a single weekly pull request, and updates the hash and the comment together.

Workflows that only run on the main branch (changelog, build and deploy) do not go through a pull request's CI. For them, the proof came after the merge: the first run of each was followed to the end.

## Secret detection

On November 21, 2026, gitleaks joined the pre-commit hook of every repository, with the same rule as on GeoChallenge-Tracker: the hook scans the staged changes, masks the values it finds in its output, and fails if gitleaks is not installed, instead of letting the commit through unscanned. Repositories using the pre-commit framework add it at the top of their configuration, those using Husky in the first lines of their hook. Each repository's contributing guide lists gitleaks among the prerequisites, in English and French.

The hook ran on its own commit in every repository and found nothing.

Detection happens before the commit, not in CI. This is a choice: a secret stopped on the workstation never enters the history, while a CI scan would only see it once pushed, when it already has to be treated as compromised.

## Method

A single plan described the target and a checklist per repository. After each repository, a result line was added to the plan, with what had been surprising. The repositories furthest behind went first, and their lessons served the next ones.

## Result

Every GitHub Action in my repositories is pinned by hash and watched by Dependabot, and every repository blocks a secret before it enters the Git history. After the merge, CI, changelog and deployments stayed green on the main branch of every repository.
