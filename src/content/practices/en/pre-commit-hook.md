---
title: Pre-commit hook
summary: Lint, formatting, type checking and secret detection before every commit.
order: 1
examples: [GeoChallenge-Tracker, HiveMind]
---

## What runs

Before every commit, a hook checks the changed files, part by part (backend, frontend):

- **formatting**: the code is reformatted automatically, so style is never discussed in review;
- **lint**: common errors and bad practices of the language are blocked;
- **type checking**: a type error blocks the commit, without waiting for the CI;
- **secret detection**: gitleaks scans the staged changes and blocks the commit when it finds a key, a token or a password.

On most repositories, the same hook also adds the commit line to the changelog.

## Why before the commit

An error found locally costs a few seconds. The same error found by the CI costs a round trip of several minutes, and one more fix commit in the history.

Secrets are a different matter: a secret pushed to a public repository is compromised, even if it is deleted right after. The only safe place to stop it is the developer's machine, before it enters the Git history.

## The same hook everywhere

Python repositories use the pre-commit framework, Node repositories use Husky. The checks are the same, only the tools change with the stack.

Secret detection was added to every repository in a single pass, with the same configuration everywhere. The hook fails when gitleaks is not installed: it never lets a commit through unchecked.

## How to check it

In a repository, the `.pre-commit-config.yaml` file or the `.husky/` folder lists the checks. The contributing guide lists the tools to install, gitleaks included.
