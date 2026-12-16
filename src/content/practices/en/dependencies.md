---
title: Dependencies
summary: Dependabot on every repository, GitHub Actions pinned by hash, grouped updates.
order: 3
examples: [HiveMind, Engineering-Radar]
posts: [runtime-alignment]
---

## Updates

Dependabot is active on every repository, for the application dependencies, the Docker images and the GitHub Actions. Its proposals are grouped:

- the minor and patch versions of one ecosystem come in a single pull request;
- each major version comes on its own, as it is the one that needs the release notes read;
- all GitHub Actions are grouped in a single pull request.

A major version that cannot pass yet (for example a TypeScript version the tooling does not support) is ignored in the configuration, with a comment saying why. It does not sit as an open pull request, piling up conflicts.

## Actions pinned by hash

Each GitHub Action is referenced by the full hash of its commit, followed by its version as a comment. A tag can be moved to other code, a hash cannot: if the repository of an action is compromised, the CI keeps running the reviewed code. Dependabot updates the hash and the comment together.

## Locked versions

Each repository commits its lockfile (`uv.lock`, `package-lock.json`, `composer.lock`), and the CI installs exactly those versions. A dependency audit runs on every pull request.

## Aligned runtimes

Every Python repository is on the same Python version with uv, and every Node repository on the same Node LTS version. These alignments run as a single piece of work across every repository, with one branch per repository.

## How to check it

The `.github/dependabot.yml` file of each repository shows the groups and the ignored versions. The files in `.github/workflows/` show the pinned actions.
