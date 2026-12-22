---
title: High overall coverage can hide untested files
summary: A file by file coverage review across all my repositories found 70 files below 80%, in parts whose overall coverage was often above 95%.
date: 2026-11-17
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

## Observation

My projects enforce a minimum coverage threshold in CI, measured overall for each part (backend, frontend). On November 16, 2026, I measured coverage file by file across every repository, with the same commands as the CI.

Out of 20 parts measured, overall coverage ranged from 87.6% to 100%, with one exception. Yet 12 of these parts had at least one file below 80%, 70 files in total. In the audit module of Engineering-Radar, covered at 89.4%, several tool connectors were tested at about 35%.

## Why the average is not enough

Overall coverage is an average weighted by line count. A few large, well-tested files are enough to hide small, barely tested ones, often the least used: connectors for a rarely used stack, error cases, entry points.

## What was done

One task per repository brought every file above 80%. When an uncovered file turned out to be unused, it was deleted rather than tested. The overall CI threshold was then raised to 85%.

## Lesson

An overall threshold protects against a general decline, not against blind spots. Looking at the per-file distribution, at least from time to time, shows where the risks really are, and sometimes reveals dead code.
