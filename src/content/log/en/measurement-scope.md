---
title: A metric is only as good as its measurement scope
summary: The type-checking criterion of Engineering-Radar reported 2,156 findings on its own repository. Once tests and migrations were excluded from that criterion, 121 remained, without a single line of application code changing.
date: 2026-12-16
category: insight
projects: [Engineering-Radar]
topics: [Software quality, Static analysis, Measurement]
technologies: [Python, mypy, Alembic]
sources:
  - https://github.com/MarvinLeRouge/Engineering-Radar/pull/132
draft: false
---

## Observation

Engineering-Radar scores the quality of my repositories from the output of recognized analysis tools. In early November 2026, on its own repository, the type-checking criterion showed 2,156 findings and a score of 5.0 out of 10. The figure looked alarming, but it measured something else than it claimed: most findings came from tests and database migrations, judged as application code. The audit even raised a false positive on itself, mypy mistaking the project's `alembic/` folder for the `alembic` package.

## Approach

Instead of adding exclusions tool by tool, the zones are defined once: tests (folders and naming conventions of each stack) and migrations. Each criterion then declares the zones it does not judge:

- complexity, module size, documentation, duplication and type checking exclude tests and migrations;
- linting keeps the tests;
- security checks (secrets, security static analysis, vulnerabilities, Dockerfile) still examine the whole repository;
- dead code detection still reads the tests as callers, otherwise a field only used by a test would look dead, but reports nothing inside them.

## Result

On Engineering-Radar, the type-checking criterion went from 2,156 to 121 findings, and its score from 5.0 to 8.2. The overall score went from 7.79 to 7.93.

This is not the fix of 2,035 typing errors: the application code did not change. The measurement became accurate.

## Lesson

Before trying to improve a metric, check what it actually measures. A scope that is too wide drowns the real problems in noise, and pushes toward fixing what does not matter. The right scope depends on the criterion: tests do not need to be as documented as application code, but they must stay as safe.
