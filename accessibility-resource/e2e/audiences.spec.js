// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Homepage and navigation route visitors by audience, and no link leads to an
 * unfinished page without saying so first.
 */

const HOME_URL = '/accessibility-hub/';

const audiences = [
  { nav: 'People & Caregivers', heading: 'People with disabilities and caregivers', path: /\/people-and-caregivers\/?$/ },
  { nav: 'Developers & Designers', heading: 'Developers and designers', path: /\/developers-and-designers\/?$/ },
  { nav: 'Contribute', heading: 'Contributors', path: /\/contributors\/?$/ },
];

test.describe('Audience entry points', () => {
  test('homepage offers one entry point per audience', async ({ page }) => {
    await page.goto(HOME_URL);
    await expect(page.getByRole('heading', { level: 1, name: 'Accessibility Hub' })).toBeVisible();
    for (const audience of audiences) {
      await expect(page.getByRole('heading', { level: 3, name: audience.heading })).toBeVisible();
    }
  });

  for (const audience of audiences) {
    test(`homepage card leads to the ${audience.heading} page`, async ({ page }) => {
      await page.goto(HOME_URL);
      await page.getByRole('main').getByRole('link', { name: audience.heading, exact: true }).click();
      await expect(page).toHaveURL(audience.path);
      await expect(page.getByRole('heading', { level: 1, name: audience.heading })).toBeVisible();
    });

    test(`navbar "${audience.nav}" leads to its audience page`, async ({ page }) => {
      await page.goto(HOME_URL);
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: audience.nav }).click();
      await expect(page).toHaveURL(audience.path);
    });
  }
});

test.describe('Unfinished pages are labelled', () => {
  test('a draft page shows a notice above its content', async ({ page }) => {
    await page.goto('/accessibility-hub/docs/hot-topics/color-contrast/');
    await expect(page.getByRole('note').filter({ hasText: 'This page is not finished' })).toBeVisible();
  });

  test('a published page shows no notice', async ({ page }) => {
    await page.goto('/accessibility-hub/docs/hot-topics/aria-roles/');
    await expect(page.locator('.doc-status-notice')).toHaveCount(0);
  });

  test('links to draft pages say so in the link text', async ({ page }) => {
    await page.goto('/accessibility-hub/people-and-caregivers/');
    await expect(page.getByRole('link', { name: /^Hearing\s+Draft$/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Screen readers', exact: true })).toBeVisible();
  });
});
