import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LOCALES } from '../../../src/i18n/locales';

const LOG_DIR = join(import.meta.dirname, '../../../src/content/log');

const posts = LOCALES.flatMap((locale) =>
  readdirSync(join(LOG_DIR, locale))
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      name: `${locale}/${file}`,
      text: readFileSync(join(LOG_DIR, locale, file), 'utf8'),
    })),
);

/** Markdown body, after the frontmatter, without fenced code blocks (where `#` starts comments). */
const body = (text: string) =>
  text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '');

describe('log post files', () => {
  it('finds the posts, each in every locale', () => {
    const names = (locale: string) =>
      posts.filter(({ name }) => name.startsWith(`${locale}/`)).map(({ name }) => name.slice(3));
    expect(posts.length).toBeGreaterThan(0);
    expect(names('en')).toEqual(names('fr'));
  });

  describe.each(posts)('$name', ({ text }) => {
    it('follows the writing rules: no em dash, straight quotes only', () => {
      expect(text).not.toMatch(/[—‘’“”]/);
    });

    it('starts its body headings at level 2, under the post title', () => {
      expect(body(text)).not.toMatch(/^# /m);
    });
  });
});
