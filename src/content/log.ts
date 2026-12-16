import { homePath, LOCALES, type Locale } from '../i18n/locales';
import { assertTranslated, sheetLocale, sheetSlug, translationOf } from './projects';

/** Translated URL segment of the log, under each locale's home. */
const LOG_SEGMENT: Readonly<Record<Locale, string>> = { fr: 'journal', en: 'log' };

/** The part of a log entry these helpers need. Entry ids are `<locale>/<slug>`, like the sheets. */
interface PostEntry {
  readonly id: string;
  readonly data: {
    readonly date: Date;
    readonly projects: readonly string[];
    readonly draft: boolean;
  };
}

/** Public URL of the log index of a locale. */
export function logIndexPath(locale: Locale): string {
  return `${homePath(locale)}${LOG_SEGMENT[locale]}/`;
}

/** Public URL of a post. */
export function postPath(locale: Locale, slug: string): string {
  return `${logIndexPath(locale)}${slug}/`;
}

/** Posts of a locale, newest first, drafts included only on request (development). */
export function visiblePosts<Entry extends PostEntry>(
  entries: readonly Entry[],
  locale: Locale,
  includeDrafts: boolean,
): Entry[] {
  return entries
    .filter((entry) => sheetLocale(entry.id) === locale && (includeDrafts || !entry.data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

/** Static routes of the posts of a locale, with the path of each version when translated. */
export function postRoutes<Entry extends PostEntry>(
  entries: readonly Entry[],
  locale: Locale,
  includeDrafts: boolean,
) {
  assertTranslated(entries);
  const visible = entries.filter((entry) => includeDrafts || !entry.data.draft);
  return visiblePosts(visible, locale, true).map((post) => {
    const slug = sheetSlug(post.id);
    const translated = LOCALES.every((other) => translationOf(visible, post, other));
    const translations = translated
      ? (Object.fromEntries(LOCALES.map((other) => [other, postPath(other, slug)])) as Record<
          Locale,
          string
        >)
      : undefined;
    return { params: { slug }, props: { post, translations } };
  });
}

/** Static route of the log index of a locale: it only exists once the locale has a visible post. */
export function logIndexRoutes(
  entries: readonly PostEntry[],
  locale: Locale,
  includeDrafts: boolean,
): { params: { index: undefined } }[] {
  return visiblePosts(entries, locale, includeDrafts).length > 0
    ? [{ params: { index: undefined } }]
    : [];
}

/** Repository name of a GitHub URL, as used in the `projects` field of the posts. */
export function repoName(url: string): string {
  return new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? '';
}

/** Visible posts of a locale about a project, newest first. */
export function postsAbout<Entry extends PostEntry>(
  entries: readonly Entry[],
  locale: Locale,
  project: string,
  includeDrafts: boolean,
): Entry[] {
  return visiblePosts(entries, locale, includeDrafts).filter((entry) =>
    entry.data.projects.includes(project),
  );
}
