// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Site shell: every page sits inside the shared layout and names itself.
 *
 * Guards against three regressions:
 *  - a custom page rendered without the layout (no navigation bar, skip link or footer),
 *  - the site name falling back to a placeholder such as "Home",
 *  - a section landing page without a main heading.
 *
 * Section landing pages are generated, so run the generators and `npm run build`
 * before this suite (the deploy workflow does both).
 */

const BASE = '/accessibility-hub';
const SITE_NAME = 'A11YHub';

const pages = [
  { path: '/', heading: 'Accessibility Hub' },
  { path: '/hot-topics/', heading: 'Hot Topics in Accessibility & AI' },
  { path: '/docs/', heading: 'Site Overview' },
  { path: '/docs/about/', heading: 'About' },
  { path: '/docs/for-users/', heading: 'For Users' },
  { path: '/docs/for-developers/', heading: 'For Developers' },
  { path: '/docs/resources/', heading: 'Resources' },
];

for (const { path, heading } of pages) {
  test.describe(`shell on ${path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + path);
    });

    test('has the navigation bar, footer and one main landmark', async ({ page }) => {
      await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
      await expect(page.getByRole('main')).toHaveCount(1);
    });

    test('skip link is the first stop for keyboard users', async ({ page }) => {
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
    });

    test('page title ends with the site name', async ({ page }) => {
      await expect(page).toHaveTitle(new RegExp(`\\| ${SITE_NAME}$`));
    });

    test('has exactly one main heading', async ({ page }) => {
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    });
  });
}

test('navbar brand shows the site name once', async ({ page }) => {
  await page.goto(BASE + '/');
  await expect(page.locator('.navbar__brand')).toHaveAccessibleName(SITE_NAME);
});

test('About in the navigation bar opens the About section', async ({ page }) => {
  await page.goto(BASE + '/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/about\/?$/);
});
