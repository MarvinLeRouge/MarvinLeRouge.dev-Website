---
title: Git workflow
summary: Protected main branch, one task per branch and per pull request, Conventional Commits, generated changelog.
order: 5
examples: [MarvinLeRouge.dev-Website, HiveMind]
---

## One task, one branch, one pull request

The work is split in a roadmap committed with the code (`docs/roadmap.md`, in English and French). Each task has an ID, for example `FEAT-028`, found again in the branch name and in the pull request title. One task gives one branch and one pull request, no more.

The link between a roadmap line, its branch, its pull request and its commits thus stays readable months later.

## A protected main branch

Nobody pushes directly to the main branch. Every change goes through a pull request, which can only be merged once the CI is green.

## Readable commits

Messages follow Conventional Commits (`feat`, `fix`, `chore`...), plus the list of the changed files and what changed in each. The changelog is generated from these messages and kept up to date at every commit, without separate writing.

## Work across repositories

When a change touches every repository (a runtime version, a CI model), it follows a single plan, with one branch and one pull request per repository. After each repository, the plan is updated with what was done and what was surprising, and the next repositories benefit from it.

## How to check it

The roadmap, the commit history, the changelog and the merged pull requests of each repository are public.
