---
title: Environment parity
summary: Docker Compose and a Traefik reverse proxy, locally as in production.
order: 4
examples: [MarvinLeRouge.dev-Website, GeoChallenge-Tracker, Triton]
---

## The same path locally and in production

Each deployed project runs with Docker Compose behind a Traefik reverse proxy, locally as in production. A request follows the same path in both cases: the proxy, then the service, with the same routing rules.

The model is the same for every project:

- two Compose files, one for development and one for production;
- a single domain per application, split by path (the frontend, the API);
- no application port opened directly: everything goes through the proxy. Only the debugging tools (database, test mail server) expose a port, and only on the local machine;
- locally, a `<project>.marvinlerouge.local` domain over HTTP, in production the public domain over HTTPS with Let's Encrypt certificates.

## Why

Many problems only show with a proxy in front of the application: a wrong path routing, a lost header, a content security policy (CSP) blocking scripts. With the same architecture locally, they show up during development and not after the deployment.

The production image can also run locally behind the same proxy, and the end-to-end tests can target that image with its real configuration.

## Production configuration

The production configuration is never committed. It is injected at deployment by environment files specific to each project, on a model shared by every deployed project.

## How to check it

The `docker-compose.yml` and `docker-compose.prod.yml` files at the root of a repository show the services, the networks and the routing rules. The README explains how to start the local environment.
