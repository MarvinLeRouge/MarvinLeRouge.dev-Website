import { z } from 'astro/zod';

/** Editorial categories of the Engineering Log: what the post is, not the kind of PR behind it. */
export const LOG_CATEGORIES = ['activity', 'milestone', 'insight'] as const;

export type LogCategory = (typeof LOG_CATEGORIES)[number];

const text = z.string().trim().min(1);

/**
 * Frontmatter of an Engineering Log post; the body is the Markdown text.
 * `date` is the publication date. Figures hold at the date of the facts, which the body states, and are never refreshed afterwards.
 */
export const logSchema = z.object({
  title: text,
  summary: text,
  date: z.coerce.date(),
  category: z.enum(LOG_CATEGORIES),
  /** GitHub repository names, which also link the post to the matching project sheets. */
  projects: z.array(z.string().regex(/^[\w.-]+$/)).min(1),
  /** Filtering fields, not shown yet. */
  topics: z.array(text).default([]),
  technologies: z.array(text).default([]),
  /** Pull requests, commits or documents the post is based on. */
  sources: z.array(z.url({ protocol: /^https$/ })).min(1),
  /** Drafts are never built in production. */
  draft: z.boolean().default(true),
});
