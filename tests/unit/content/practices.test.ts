import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { practiceSchema } from '../../../src/content/practice-schema';
import {
  practicePath,
  practiceRoutes,
  repoUrl,
  sortedPractices,
} from '../../../src/content/practices';
import { LOCALES } from '../../../src/i18n/locales';

const practice = (id: string, order: number) => ({ id, data: { order } });

const entries = [
  practice('fr/ci', 2),
  practice('en/ci', 2),
  practice('fr/hook', 1),
  practice('en/hook', 1),
];

describe('practice paths', () => {
  it('serves each practice under the practices page of its locale', () => {
    expect(practicePath('fr', 'hook')).toBe('/pratiques/hook/');
    expect(practicePath('en', 'hook')).toBe('/en/practices/hook/');
  });

  it('links a repository of the GitHub account', () => {
    expect(repoUrl('HiveMind')).toBe('https://github.com/MarvinLeRouge/HiveMind');
  });
});

describe('sortedPractices', () => {
  it('lists the practices of a locale in card order', () => {
    expect(sortedPractices(entries, 'fr').map((entry) => entry.id)).toEqual(['fr/hook', 'fr/ci']);
  });
});

describe('practiceRoutes', () => {
  it('builds one route per practice, with the path of each version', () => {
    const [route] = practiceRoutes(entries, 'en');
    expect(route.params).toEqual({ slug: 'hook' });
    expect(route.props.translations).toEqual({ fr: '/pratiques/hook/', en: '/en/practices/hook/' });
  });

  it('refuses a practice without its translation', () => {
    expect(() => practiceRoutes([...entries, practice('fr/alone', 3)], 'fr')).toThrow(
      '"fr/alone" needs its published translation "en/alone"',
    );
  });
});

describe('practiceSchema', () => {
  const valid = { title: 'Blocking CI', summary: 'Tests on every pull request.', order: 2 };
  const issuePaths = (data: unknown) =>
    practiceSchema.safeParse(data).error?.issues.map((issue) => issue.path.join('.')) ?? [];

  it('accepts a practice without related posts by default', () => {
    expect(practiceSchema.parse({ ...valid, examples: ['HiveMind'] }).posts).toEqual([]);
  });

  it('requires at least one example, named like its GitHub repository', () => {
    expect(issuePaths({ ...valid, examples: [] })).toEqual(['examples']);
    expect(issuePaths({ ...valid, examples: ['Hive Mind'] })).toEqual(['examples.0']);
  });

  it('requires a positive whole order', () => {
    expect(issuePaths({ ...valid, examples: ['HiveMind'], order: 0 })).toEqual(['order']);
  });
});

const PRACTICES_DIR = join(import.meta.dirname, '../../../src/content/practices');

const files = LOCALES.flatMap((locale) =>
  readdirSync(join(PRACTICES_DIR, locale))
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      locale,
      file,
      text: readFileSync(join(PRACTICES_DIR, locale, file), 'utf8'),
    })),
);

/** One frontmatter line, the same in every locale for the fields that are not translated. */
const field = (text: string, name: string) => text.match(new RegExp(`^${name}:.*$`, 'm'))?.[0];

describe('practice files', () => {
  it('finds the six practices, each in every locale with the same order, examples and posts', () => {
    const names = (locale: string) =>
      files.filter((entry) => entry.locale === locale).map(({ file }) => file);
    expect(names('fr')).toHaveLength(6);
    expect(names('en')).toEqual(names('fr'));
    for (const { file, text } of files.filter((entry) => entry.locale === 'en')) {
      const fr = files.find((entry) => entry.locale === 'fr' && entry.file === file)?.text ?? '';
      for (const name of ['order', 'examples', 'posts'])
        expect(field(text, name)).toBe(field(fr, name));
    }
  });

  describe.each(files)('$locale/$file', ({ text }) => {
    it('follows the writing rules: no em dash, straight quotes only', () => {
      expect(text).not.toMatch(/[—‘’“”]/);
    });

    it('starts its body headings at level 2, under the page title', () => {
      expect(text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')).not.toMatch(/^# /m);
    });
  });
});
