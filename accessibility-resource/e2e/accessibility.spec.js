// @ts-check
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Accessibility audit (axe-core) on key pages, in the light and dark themes.
 *
 * This check is blocking: any WCAG A or AA violation that axe can detect on
 * one of these pages fails the pull request. Automated checks find only part
 * of the problems, so a pass here is a floor, not proof of accessibility.
 *
 * To cover another page, add it to KEY_PAGES.
 */

const BASE = '/accessibility-hub';

const KEY_PAGES = [
  { name: 'Home', path: '/' },
  { name: 'Welcome', path: '/docs/' },
  { name: 'Hot Topics', path: '/hot-topics/' },
  { name: 'For Users', path: '/docs/for-users/' },
  { name: 'For Developers', path: '/docs/for-developers/' },
  { name: 'Resources', path: '/docs/resources/' },
  { name: 'Article', path: '/docs/for-developers/accessible-web-dev-checklist/' },
  { name: 'Contribute', path: '/docs/contribute/' },
  { name: 'Article with a diagram', path: '/docs/for-developers/accessibility-tests-in-ci/' },
];

const THEMES = ['light', 'dark'];

/**
 * Contrast failures that existed when this check was added (December 2026).
 * These elements are left out of the scan so the check can block new problems
 * today. Everything else on the same page is still checked.
 *
 * Remove an entry as soon as its element is fixed. Do not add entries to get a
 * pull request through: fix the page instead.
 */
const KNOWN_FAILURES = {
  // Empty: the dark theme failures on the homepage and Hot Topics are fixed.
  // Entry format: 'dark /some-page/': ['css selector of the failing element'].
};

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** One readable line per failing element, for the test output. */
function describeViolations(violations) {
  return violations
    .flatMap((v) =>
      v.nodes.map(
        (n) => `[${v.id}] ${v.help}\n    ${n.target.join(' ')}\n    ${n.failureSummary?.split('\n').slice(1).join(' ').trim() ?? ''}`,
      ),
    )
    .join('\n');
}

// The audit result does not depend on the browser, so it runs once.
test.skip(({ browserName }) => browserName !== 'chromium', 'axe runs in Chromium only');

for (const theme of THEMES) {
  test.describe(`Accessibility audit, ${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      // Docusaurus reads the chosen theme from localStorage before first paint.
      await page.addInitScript((t) => window.localStorage.setItem('theme', t), theme);
      // Colors that are mid-transition give false contrast results.
      await page.emulateMedia({ reducedMotion: 'reduce' });
    });

    for (const { name, path } of KEY_PAGES) {
      test(`${name} (${path}) has no WCAG A or AA violations`, async ({ page }) => {
        const response = await page.goto(BASE + path, { waitUntil: 'networkidle' });
        expect(response?.status(), `${path} should load`).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.addStyleTag({
          content: '*, *::before, *::after { transition: none !important; animation: none !important; }',
        });

        let axe = new AxeBuilder({ page }).withTags(WCAG_TAGS);
        for (const selector of KNOWN_FAILURES[`${theme} ${path}`] ?? []) {
          await expect(page.locator(selector).first(), `known failure "${selector}" no longer exists, remove it from KNOWN_FAILURES`).toBeAttached();
          axe = axe.exclude(selector);
        }
        const { violations } = await axe.analyze();

        expect(violations, `\n${describeViolations(violations)}\n`).toEqual([]);
      });
    }
  });
}

// A standalone HTML page in static/, outside the Docusaurus shell. It has one
// fixed light design, so it is checked once and not per theme.
test('AI-readiness dashboard (/ai-readiness/) has no WCAG A or AA violations', async ({ page }) => {
  const response = await page.goto(`${BASE}/ai-readiness/`, { waitUntil: 'networkidle' });
  expect(response?.status(), '/ai-readiness/ should load').toBe(200);
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(violations, `\n${describeViolations(violations)}\n`).toEqual([]);
});
