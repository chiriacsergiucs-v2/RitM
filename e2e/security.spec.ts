// T-188 (TH-026, RISK-007; WP-071) browser half, S5 on the production build: a foreign page that frames the app gets the
// refusal, never the sign-in form, the journal or a consent control; the same URL at the top level opens the app. The
// in-app frame check is the default while OD-3 has not picked a header-capable host (ADR-018; the header half is G-080).
// The foreign page is served by Playwright on its own origin, so the frame is cross-origin as an attacker's would be.
import { expect, test } from '@playwright/test';

const FOREIGN = 'http://foreign.example.test/';

for (const path of ['', 'autentificare', 'invitatie', 'conexiuni']) {
  test(`T-188 /${path} inside a foreign frame shows only the refusal`, async ({ page, baseURL }) => {
    const target = new URL(path, baseURL).href;
    await page.route(FOREIGN, (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><title>x</title><iframe title="framed" src="${target}" width="390" height="700"></iframe>`,
      }),
    );
    await page.goto(FOREIGN);
    const frame = page.frameLocator('iframe[title="framed"]');
    await expect(
      frame.getByRole('heading', { level: 1, name: 'Ritm nu se deschide în interiorul altei pagini.' }),
    ).toBeVisible();
    await expect(frame.getByRole('textbox')).toHaveCount(0);
    await expect(frame.getByRole('button')).toHaveCount(0);
    await expect(frame.getByRole('link')).toHaveCount(0);
    await expect(frame.getByRole('navigation')).toHaveCount(0);
  });
}

test('T-188 control: the same build at the top level opens the sign-in form', async ({ page }) => {
  await page.goto('autentificare');
  await expect(page.getByRole('heading', { level: 1, name: 'Intră în cont sau creează unul' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Ritm nu se deschide în interiorul altei pagini.' })).toHaveCount(0);
});
