import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  {
    from: '/projets/',
    page: '/pratiques/',
    other: '/en/practices/',
    link: 'Pratiques',
    practice: {
      title: 'CI bloquante',
      path: '/pratiques/blocking-ci/',
      back: 'Toutes les pratiques',
    },
  },
  {
    from: '/en/projects/',
    page: '/en/practices/',
    other: '/pratiques/',
    link: 'Practices',
    practice: { title: 'Blocking CI', path: '/en/practices/blocking-ci/', back: 'All practices' },
  },
];

for (const { from, page: path, other, link, practice } of PAGES) {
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
        await expect(card.locator('.example a')).toHaveAttribute(
          'href',
          /^https:\/\/github\.com\/MarvinLeRouge\//,
        );
    });

    test('leads from each card to the page of its practice, and back', async ({ page }) => {
      await page.goto(path);

      await page.getByRole('link', { name: practice.title, exact: true }).click();
      await expect(page).toHaveURL((url) => url.pathname === practice.path);
      await expect(page.getByRole('heading', { level: 1, name: practice.title })).toBeVisible();
      await expect(page.getByRole('link', { name: 'HiveMind', exact: true })).toHaveAttribute(
        'href',
        'https://github.com/MarvinLeRouge/HiveMind',
      );

      await page.getByRole('link', { name: practice.back }).click();
      await expect(page).toHaveURL((url) => url.pathname === path);
    });

    test('switches language to the other version', async ({ page }) => {
      await page.goto(path);

      const switcher = page.locator('.language-switcher a:not([aria-current])');
      await expect(switcher).toHaveAttribute('href', other);
    });

    for (const target of [path, practice.path])
      test(`has no detectable WCAG 2.2 A or AA violations on ${target}`, async ({ page }) => {
        await page.goto(target);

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
