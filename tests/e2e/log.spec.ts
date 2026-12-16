import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Needs the published fixture post: see sheet.spec.ts.
test.skip(
  !!process.env.PLAYWRIGHT_BASE_URL && !process.env.E2E_FIXTURES,
  'needs the e2e build with the fixture post',
);

const LOGS = [
  {
    from: '/projets/',
    index: '/journal/',
    other: '/en/log/',
    link: 'Journal',
    title: "Journal d'ingénierie",
    post: 'Publication de test',
    meta: '1 décembre 2026 · Enseignement',
    sheet: '/projets/e2e-fixture/',
    related: 'Publications liées',
  },
  {
    from: '/en/projects/',
    index: '/en/log/',
    other: '/journal/',
    link: 'Log',
    title: 'Engineering Log',
    post: 'Test post',
    meta: 'December 1, 2026 · Insight',
    sheet: '/en/projects/e2e-fixture/',
    related: 'Related posts',
  },
];

for (const { from, index, other, link, title, post, meta, sheet, related } of LOGS) {
  test.describe(`log ${index}`, () => {
    test('is linked from the banner of the inner pages', async ({ page }) => {
      await page.goto(from);

      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page).toHaveURL((url) => url.pathname === index);
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole('link', { name: link, exact: true })).toHaveAttribute(
        'aria-current',
        'page',
      );
      await expect(page.locator('.language-switcher a:not([aria-current])')).toHaveAttribute(
        'href',
        other,
      );
    });

    test('lists the posts with their date and category, and opens them', async ({ page }) => {
      await page.goto(index);

      const card = page.getByRole('listitem').filter({ hasText: post });
      await expect(card.locator('.post-meta')).toHaveText(meta);
      await card.getByRole('link', { name: post }).click();
      await expect(page).toHaveURL((url) => url.pathname === `${index}e2e-fixture/`);
      await expect(page.getByRole('heading', { level: 1, name: post })).toBeVisible();
    });

    test('links a post to the sheets of its projects and to its sources', async ({ page }) => {
      await page.goto(`${index}e2e-fixture/`);

      await expect(
        page.getByRole('link', { name: 'MarvinLeRouge.dev-Website', exact: true }),
      ).toHaveAttribute('href', sheet);
      // No sheet for this project: plain text.
      await expect(page.getByRole('link', { name: 'HiveMind' })).toHaveCount(0);
      await expect(page.locator('.log-post')).toContainText('HiveMind');
      await expect(
        page.getByRole('link', {
          name: 'github.com/MarvinLeRouge/MarvinLeRouge.dev-Website/pull/47',
        }),
      ).toBeVisible();
    });

    test('is listed among the related posts of the project sheet', async ({ page }) => {
      await page.goto(sheet);

      // In the lead dev view, hidden behind its tab: checked through the DOM.
      await expect(page.locator('#view-lead-dev h3', { hasText: related })).toBeAttached();
      const link = page.locator('.related-posts a');
      await expect(link).toHaveText(post);
      await expect(link).toHaveAttribute('href', `${index}e2e-fixture/`);
    });

    for (const path of [index, `${index}e2e-fixture/`])
      test(`has no detectable WCAG 2.2 A or AA violations on ${path}`, async ({ page }) => {
        await page.goto(path);

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();

        expect(results.violations).toEqual([]);
      });
  });
}

test('lists the log pages in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();

  expect(sitemap).toContain('<loc>https://marvinlerouge.dev/journal/</loc>');
  expect(sitemap).toContain('<loc>https://marvinlerouge.dev/en/log/e2e-fixture/</loc>');
});
