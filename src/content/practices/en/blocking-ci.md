---
title: Blocking CI
summary: Tests and a coverage threshold per part (backend, frontend), blocking on every pull request.
order: 2
examples: [HiveMind, Stamped]
posts: [per-file-coverage, measurement-scope]
---

## What runs on every pull request

Every pull request triggers the same CI:

- the **tests**, with a minimum coverage threshold for each part (backend, frontend) and a higher target on new code;
- **lint** and **type checking**;
- a **dependency audit** (pip-audit, npm audit or composer audit depending on the stack).

A path filter only runs the parts that changed: a frontend change does not rerun the backend tests.

## A single required check

The main branch requires a single check, "CI status". This job reads the result of all the others: it fails when one of them fails, and accepts those skipped by the filter.

This choice solves two problems met along the way:

- requiring each job one by one blocked the pull requests where a job was skipped, since it never reported a result;
- a pull request that only touches the documentation must pass. The workflow therefore always runs on pull requests, and only the heavy jobs are skipped.

## Aligned layer by layer

Every repository was aligned on the same CI model, layer by layer rather than repository by repository: the path filter on every repository, then the coverage upload, then the thresholds, then the summary job, then the documentation. Each layer was finished and validated everywhere before moving to the next one, which brought the gaps between repositories to light instead of copying them.

The coverage threshold was raised once, after a file by file coverage review across every repository.

## How to check it

The `.github/workflows/ci.yml` file of each repository shows the jobs and the "CI status" job. The contributing guide or the README states the coverage thresholds.
