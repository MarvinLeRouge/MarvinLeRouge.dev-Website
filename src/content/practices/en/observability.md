---
title: Observability
summary: Error tracking without personal data, on a shared reference reused by every project.
order: 6
examples: [HexaRot, Engineering-Radar]
---

## Error tracking

The applications equipped with it report their unhandled errors to Sentry, on the server and in the browser. The rules come from a shared reference, set on HexaRot from a first integration on Engineering-Radar. Each new project starts from this reference.

## The rules

- **Off by default**: without a Sentry project address in the environment, nothing is sent. Local development and the CI therefore report nothing, without any other setting.
- **The stack trace, nothing else**: request bodies, headers, cookies, URL parameters, user information and component properties are left out. Filters also remove whatever would still get through, and each one has its unit test.
- **Real errors only**: an expected error (validation, authentication, rate limiting) is not an error to track. Only unhandled errors are reported.
- **No tracing or session recording**, as long as no concrete need calls for it.

## Ad blockers

Ad blockers and the tracking protection of browsers block direct requests to Sentry. Browser errors therefore go through the application backend, which relays them: they arrive even from users who block tracking.

## How to check it

The operations documentation of HexaRot describes the integration, and its Sentry initialization files, on the backend and the frontend, show the privacy options.
