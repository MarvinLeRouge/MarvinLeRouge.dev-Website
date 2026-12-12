import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  { from: '/projets/', page: '/pratiques/', other: '/en/practices/', link: 'Pratiques' },
  { from: '/en/projects/', page: '/en/practices/', other: '/pratiques/', link: 'Practices' },
];

for (const { from, page: path, other, link } of PAGES) {
  test.describe(`practices page ${path}`, () => {
    test('is linked from the banner of the inner pages', async ({ page }) => {
      await page.goto(from);

      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(page.getByRole('heading', { level: 1, name: link })).toBeVisible();
      await expect(page.getByRole('link', { name: link, exact: true })).toHaveAttribute(
        'aria-current',
        'page',
      );
    });

    test('lists the practices, each with an example repository', async ({ page }) => {
      await page.goto(path);

      const cards = page.locator('.practice-card');
      await expect(cards).toHaveCount(6);
      for (const card of await cards.all())
        await expect(card.getByRole('link')).toHaveAttribute(
          'href',
          /^https:\/\/github\.com\/MarvinLeRouge\//,
        );
    });

    test('switches language to the other version', async ({ page }) => {
      await page.goto(path);

      const switcher = page.locator('.language-switcher a:not([aria-current])');
      await expect(switcher).toHaveAttribute('href', other);
    });

    test('has no detectable WCAG 2.2 A or AA violations', async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
}

test('lists both versions in the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();

  expect(sitemap).toContain('<loc>https://marvinlerouge.dev/pratiques/</loc>');
  expect(sitemap).toContain('<loc>https://marvinlerouge.dev/en/practices/</loc>');
});
