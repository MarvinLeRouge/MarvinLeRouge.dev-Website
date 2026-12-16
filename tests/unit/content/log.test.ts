import { describe, expect, it } from 'vitest';
import {
  logIndexPath,
  logIndexRoutes,
  postPath,
  postRoutes,
  postsAbout,
  repoName,
  visiblePosts,
} from '../../../src/content/log';

const post = (id: string, date: string, projects = ['Alpha'], draft = false) => ({
  id,
  data: { date: new Date(date), projects, draft },
});

const entries = [
  post('fr/old', '2026-10-01'),
  post('en/old', '2026-10-01'),
  post('fr/new', '2026-12-01', ['Alpha', 'Beta']),
  post('en/new', '2026-12-01', ['Alpha', 'Beta']),
  post('fr/draft', '2026-12-10', ['Beta'], true),
];

describe('log paths', () => {
  it('serves the log under each locale home', () => {
    expect(logIndexPath('fr')).toBe('/journal/');
    expect(logIndexPath('en')).toBe('/en/log/');
    expect(postPath('en', 'new')).toBe('/en/log/new/');
  });
});

describe('visiblePosts', () => {
  it('lists the posts of a locale, newest first, drafts only on request', () => {
    expect(visiblePosts(entries, 'fr', false).map((entry) => entry.id)).toEqual([
      'fr/new',
      'fr/old',
    ]);
    expect(visiblePosts(entries, 'fr', true)[0].id).toBe('fr/draft');
  });
});

describe('postRoutes', () => {
  it('builds one route per post, with the path of each language version', () => {
    const routes = postRoutes(entries, 'en', false);
    expect(routes.map((route) => route.params.slug)).toEqual(['new', 'old']);
    expect(routes[0].props.translations).toEqual({ fr: '/journal/new/', en: '/en/log/new/' });
  });

  it('fails the build when a published post lacks its translation', () => {
    expect(() => postRoutes([post('fr/solo', '2026-12-01')], 'fr', false)).toThrow(
      /fr\/solo.*en\/solo/,
    );
  });
});

describe('logIndexRoutes', () => {
  it('builds the index only once the locale has a visible post', () => {
    expect(logIndexRoutes(entries, 'fr', false)).toHaveLength(1);
    expect(logIndexRoutes([post('fr/draft', '2026-12-10', ['Beta'], true)], 'fr', false)).toEqual(
      [],
    );
  });
});

describe('related posts', () => {
  it('reads the repository name from its GitHub URL', () => {
    expect(repoName('https://github.com/MarvinLeRouge/Engineering-Radar')).toBe(
      'Engineering-Radar',
    );
  });

  it('finds the visible posts about a project', () => {
    expect(postsAbout(entries, 'fr', 'Beta', false).map((entry) => entry.id)).toEqual(['fr/new']);
    expect(postsAbout(entries, 'fr', 'Gamma', false)).toEqual([]);
  });
});
