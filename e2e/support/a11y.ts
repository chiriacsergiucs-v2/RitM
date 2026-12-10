// Browser checks shared by e2e/a11y.spec.ts and e2e/layout.spec.ts (WP-072; ui-tests.md §4 A-05, A-07, A-10, A-11):
// keyboard-only movement with the focus ring checked at every stop, pointer target sizes (WCAG 2.2 SC 2.5.8), page
// overflow, navigation labels at 200 % text, and sign-in by emailed code against the local stack (M-mail).
import { expect, type Locator, type Page } from '@playwright/test';

export const MAILPIT = process.env.RITM_MAILPIT_URL ?? '';

async function codeFor(email: string): Promise<string> {
  for (let attempt = 0; attempt < 75; attempt += 1) {
    const found = (await (
      await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
    ).json()) as { messages: { ID: string }[] };
    const id = found.messages[0]?.ID;
    if (id) {
      const message = (await (await fetch(`${MAILPIT}/api/v1/message/${id}`)).json()) as { Text: string };
      const code = /\b(\d{6,10})\b/.exec(message.Text)?.[1];
      if (code) return code;
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('no code email arrived in the mail catcher');
}

/** The focused element (or the option box that draws its ring, CMP-016) shows a visible outline (A-07). */
export async function expectFocusVisible(page: Page): Promise<void> {
  const state = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement) return 'none';
    for (let node: Element | null = el, depth = 0; node && depth < 3; node = node.parentElement, depth += 1) {
      const style = getComputedStyle(node);
      if (style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) >= 2) return 'visible';
    }
    return `no ring on ${el.tagName.toLowerCase()} type=${el.getAttribute('type') ?? ''} name=${el.getAttribute('aria-label') ?? el.getAttribute('name') ?? ''} class=${el.className} parent=${el.parentElement?.className ?? ''} "${(el.textContent ?? '').trim().slice(0, 40)}"`;
  });
  if (state !== 'none') expect(state).toBe('visible');
}

/** Presses Tab until `target` has focus, checking the focus ring at every stop (T-192: focus always visible). */
export async function tabTo(page: Page, target: Locator, max = 150): Promise<void> {
  const handle = await target.elementHandle();
  if (!handle) throw new Error('tabTo: the target is not in the page');
  for (let i = 0; i < max; i += 1) {
    if (await handle.evaluate((el) => el === document.activeElement || el.contains(document.activeElement))) {
      await expectFocusVisible(page);
      return;
    }
    await page.keyboard.press('Tab');
    await expectFocusVisible(page);
  }
  throw new Error(`tabTo: not reached with ${max} Tab presses`);
}

/** Tab to a control and press Enter. */
export async function activate(page: Page, target: Locator): Promise<void> {
  await tabTo(page, target);
  await page.keyboard.press('Enter');
}

/** Tab to a text field and type into it. */
export async function typeInto(page: Page, field: Locator, text: string): Promise<void> {
  await tabTo(page, field);
  await page.keyboard.type(text);
}

/** Tab into a radio group, then Space and the arrow keys until `option` is checked (WAI-ARIA radio group pattern). */
export async function chooseByKeyboard(page: Page, group: Locator, option: string): Promise<void> {
  await tabTo(page, group);
  const radio = group.getByRole('radio', { name: option, exact: true });
  await page.keyboard.press('Space');
  for (let i = 0; i < 10 && !(await radio.isChecked()); i += 1) await page.keyboard.press('ArrowDown');
  await expect(radio).toBeChecked();
}

/** Sign in by emailed code with the keyboard only. */
export async function signInByKeyboard(page: Page, email: string): Promise<void> {
  await expect(page.getByRole('heading', { level: 1, name: 'Intră în cont sau creează unul' })).toBeVisible();
  await typeInto(page, page.getByLabel('Adresa de e-mail'), email);
  await activate(page, page.getByRole('button', { name: 'Trimite codul' }));
  await expect(page.getByText(`Am trimis un e-mail la ${email}.`, { exact: false })).toBeVisible();
  await typeInto(page, page.getByLabel('Codul primit pe e-mail'), await codeFor(email));
  await activate(page, page.getByRole('button', { name: 'Intră în cont' }));
}

/** Interactive elements smaller than 24 × 24 CSS px (WCAG 2.2 SC 2.5.8, T-196), with the criterion's exceptions. */
export async function smallTargets(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const MIN = 24;
    const found: string[] = [];
    const selector =
      'a[href], button, input, select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="menuitem"], [role="tab"]';
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      const style = getComputedStyle(el);
      let box = el.getBoundingClientRect();
      if (style.display === 'none' || style.visibility === 'hidden' || box.width === 0 || box.height === 0) continue;
      // Off-screen until focused (the skip link) or clipped to 1 px (a visually hidden native control).
      if (box.bottom <= 0 || box.right <= 0 || box.left >= window.innerWidth) continue;
      const hidden = style.opacity === '0' || (box.width <= 1 && box.height <= 1);
      // A native control inside its label: the label is the target the person presses.
      const label = el.closest('label');
      if (label && (el.tagName === 'INPUT' || hidden)) box = label.getBoundingClientRect();
      else if (hidden) continue;
      // Inline exception: a link inside a sentence.
      const parentText = (el.parentElement?.textContent ?? '').trim().length;
      if (el.tagName === 'A' && style.display === 'inline' && parentText > (el.textContent ?? '').trim().length)
        continue;
      if (box.width < MIN || box.height < MIN) {
        const name = (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 40);
        found.push(`${el.tagName.toLowerCase()} "${name}" ${Math.round(box.width)}×${Math.round(box.height)}`);
      }
    }
    return found;
  });
}

/** Horizontal page overflow in CSS px (≤ 0 means none). */
export function overflow(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

/** At 200 % text size, every navigation label is fully shown: it may wrap, never be cut (UI-D29, A-11). */
export async function clippedNavLabels(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('nav a')]
      .filter((a) => a.scrollWidth > a.clientWidth + 1 || a.scrollHeight > a.clientHeight + 1)
      .map((a) => (a.textContent ?? '').trim()),
  );
}
