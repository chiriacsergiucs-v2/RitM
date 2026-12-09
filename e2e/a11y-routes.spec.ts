// T-195 (QG-16, QG-17; WCAG 2.2 SC 1.4.10): no horizontal scroll at 320 CSS px on every route, in light and dark.
// T-191 (the rules-engine accessibility scan) is not here yet: no rules engine with an allowlisted licence is
// adopted (axe-core is MPL-2.0, outside the licence allowlist; see the FLOW 11 report).
import { expect, test } from '@playwright/test';
import { ROUTE_PATHS } from './support/routes.ts';

for (const theme of ['light', 'dark'] as const) {
  for (const path of ROUTE_PATHS) {
    test(`T-195 ${path} at 320 px (${theme}): no horizontal page scroll`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path.replace(/^\//, ''));
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
