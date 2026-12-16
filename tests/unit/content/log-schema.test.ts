import { describe, expect, it } from 'vitest';
import { LOG_CATEGORIES, logSchema } from '../../../src/content/log-schema';

const validPost = {
  title: 'Aligning the runtimes',
  summary: 'What changed, in one or two sentences.',
  date: '2026-11-20',
  category: 'milestone',
  projects: ['HiveMind', 'Engineering-Radar'],
  sources: ['https://github.com/MarvinLeRouge/HiveMind/pull/169'],
};

const issuePaths = (post: unknown) =>
  logSchema.safeParse(post).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('logSchema', () => {
  it('accepts a complete post, as a draft without topics or technologies by default', () => {
    const parsed = logSchema.parse(validPost);
    expect(parsed).toMatchObject({ draft: true, topics: [], technologies: [] });
    expect(parsed.date).toEqual(new Date('2026-11-20'));
  });

  it('keeps the filtering fields', () => {
    const post = { ...validPost, topics: ['Maintenance'], technologies: ['Node.js'] };
    expect(logSchema.parse(post)).toMatchObject({
      topics: ['Maintenance'],
      technologies: ['Node.js'],
    });
  });

  it('offers the three editorial categories only', () => {
    expect(LOG_CATEGORIES).toEqual(['activity', 'milestone', 'insight']);
    expect(issuePaths({ ...validPost, category: 'feature' })).toEqual(['category']);
  });

  it('requires at least one project, named like its GitHub repository', () => {
    expect(issuePaths({ ...validPost, projects: [] })).toEqual(['projects']);
    expect(issuePaths({ ...validPost, projects: ['Hive Mind'] })).toEqual(['projects.0']);
  });

  it('requires at least one https source', () => {
    expect(issuePaths({ ...validPost, sources: [] })).toEqual(['sources']);
    expect(issuePaths({ ...validPost, sources: ['http://github.com/x'] })).toEqual(['sources.0']);
  });

  it('rejects an invalid date', () => {
    expect(issuePaths({ ...validPost, date: 'soon' })).toEqual(['date']);
  });
});
