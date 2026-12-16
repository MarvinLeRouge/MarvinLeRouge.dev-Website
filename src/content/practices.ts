import { GITHUB_URL } from '../i18n/identity';
import { LOCALES, PRACTICES_PATHS, type Locale } from '../i18n/locales';
import { assertTranslated, sheetLocale, sheetSlug } from './projects';

/** The part of a practice entry these helpers need. Entry ids are `<locale>/<slug>`, like the sheets. */
interface PracticeEntry {
  readonly id: string;
  readonly data: { readonly order: number };
}

/** Public URL of a practice page. */
export function practicePath(locale: Locale, slug: string): string {
  return `${PRACTICES_PATHS[locale]}${slug}/`;
}

/** URL of a repository of the GitHub account. */
export function repoUrl(repo: string): string {
  return `${GITHUB_URL}/${repo}`;
}

/** Practices of a locale, in card order. */
export function sortedPractices<Entry extends PracticeEntry>(
  entries: readonly Entry[],
  locale: Locale,
): Entry[] {
  return entries
    .filter((entry) => sheetLocale(entry.id) === locale)
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** Static routes of the practice pages of a locale, every practice being translated. */
export function practiceRoutes<Entry extends PracticeEntry>(
  entries: readonly Entry[],
  locale: Locale,
) {
  assertTranslated(entries.map(({ id }) => ({ id, data: { draft: false } })));
  return sortedPractices(entries, locale).map((practice) => {
    const slug = sheetSlug(practice.id);
    const translations = Object.fromEntries(
      LOCALES.map((other) => [other, practicePath(other, slug)]),
    ) as Record<Locale, string>;
    return { params: { slug }, props: { practice, translations } };
  });
}
