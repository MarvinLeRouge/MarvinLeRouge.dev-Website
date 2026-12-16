import { z } from 'astro/zod';

const text = z.string().trim().min(1);

/**
 * Frontmatter of a practice page; the body is the Markdown text.
 * Like the permanent pages of the site, it quotes stable facts only, never figures that age.
 */
export const practiceSchema = z.object({
  title: text,
  /** Short text of the card on the practices page, also the description of the page. */
  summary: text,
  /** Position of the card on the practices page. */
  order: z.number().int().positive(),
  /** GitHub repositories of the account that show the practice, the first one on the card. */
  examples: z.array(z.string().regex(/^[\w.-]+$/)).min(1),
  /** Slugs of the Engineering Log posts about the practice, listed when visible. */
  posts: z.array(z.string().regex(/^[\w-]+$/)).default([]),
});
