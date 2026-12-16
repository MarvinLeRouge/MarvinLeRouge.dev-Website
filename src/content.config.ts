import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { logSchema } from './content/log-schema';
import { practiceSchema } from './content/practice-schema';
import { projectSchema } from './content/project-schema';

/** Published sheet and post used by the e2e tests, built only by `npm run build:e2e`. */
const E2E_FIXTURE = '{fr,en}/e2e-fixture.md';
const PATTERN =
  process.env.E2E_FIXTURES === '1' ? '{fr,en}/*.md' : ['{fr,en}/*.md', `!${E2E_FIXTURE}`];

/** Project sheets, one Markdown file per locale: `src/content/projects/<locale>/<slug>.md`. */
const projects = defineCollection({
  loader: glob({ pattern: PATTERN, base: './src/content/projects' }),
  schema: ({ image }) => projectSchema(image()),
});

/** Engineering Log posts, one Markdown file per locale: `src/content/log/<locale>/<slug>.md`. */
const log = defineCollection({
  loader: glob({ pattern: PATTERN, base: './src/content/log' }),
  schema: logSchema,
});

/** Practice pages, one Markdown file per locale: `src/content/practices/<locale>/<slug>.md`. */
const practices = defineCollection({
  loader: glob({ pattern: '{fr,en}/*.md', base: './src/content/practices' }),
  schema: practiceSchema,
});

export const collections = { projects, log, practices };
