// Responsive and theme layout on the production build (WP-072; QG-16, QG-17; ui-tests.md §6 B5, §7): every route at
// the FLOW 05 widths 390 and 1280 px, in the light and the dark theme, has an h1, no horizontal page scroll and the
// theme's page background. Signed out every route is visited (most show sign-in); with the local stack the same pass
// runs signed in, where it also checks T-196 target sizes (24 × 24 CSS px) on every route. T-195 (320 px) is
// e2e/a11y-routes.spec.ts.
import { expect, test, type Page } from '@playwright/test';
import { MAILPIT, overflow, signInByKeyboard, smallTargets } from './support/a11y.ts';
import { ROUTE_PATHS } from './support/routes.ts';

const WIDTHS = [390, 1280] as const;
const THEMES = ['light', 'dark'] as const;
const BACKGROUND = { light: 'rgb(246, 247, 245)', dark: 'rgb(18, 21, 20)' } as const;

async function visitAll(page: Page, signedIn: boolean): Promise<string[]> {
  const problems: string[] = [];
  for (const theme of THEMES) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ROUTE_PATHS) {
        await page.goto(path.replace(/^\//, ''));
        await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
        const where = `${path} ${width} px ${theme}`;
        const over = await overflow(page);
        if (over > 0) problems.push(`${where}: ${over} px horizontal overflow`);
        const background = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
        if (background !== BACKGROUND[theme]) problems.push(`${where}: background ${background}`);
        if (signedIn) for (const small of await smallTargets(page)) problems.push(`${where}: target ${small}`);
      }
    }
  }
  return problems;
}

test('T-194 B5 every route signed out at 390 and 1280 px, light and dark: h1, no horizontal scroll, theme background', async ({
  page,
}) => {
  test.setTimeout(240_000);
  expect(await visitAll(page, false)).toEqual([]);
});

test.describe('signed in (local stack)', () => {
  test.skip(!MAILPIT, 'needs the local stack: run through scripts/with-local-stack.mjs (CI S5)');

  test('T-194 T-196 every route signed in at 390 and 1280 px, light and dark: no horizontal scroll, targets ≥ 24 px', async ({
    page,
  }) => {
    test.setTimeout(480_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('');
    await signInByKeyboard(page, `layout-${Date.now().toString(36)}@example.test`);
    await expect(page).toHaveURL(/\/RitM\/jurnal$/);
    expect(await visitAll(page, true)).toEqual([]);
  });
});
