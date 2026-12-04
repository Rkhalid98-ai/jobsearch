/**
 * End-to-end check of the waitlist against `npm run cf:dev` (site + Pages Functions + local D1).
 *
 *   npm run db:migrate:local && npm run cf:dev     # terminal 1
 *   node tests/e2e/flow.mjs                        # terminal 2
 *
 * Uses the preinstalled Playwright (require('playwright')). BASE overrides the URL.
 * Exits non-zero on the first failed check. Screenshots go to tests/e2e/output/.
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const BASE = process.env.BASE ?? 'http://127.0.0.1:8788';
const OUT = new URL('./output/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();
const errors = [];

async function newPage(options) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return page;
}

/* ---------- Phone: the main conversion path ---------- */
{
  const page = await newPage({ ...devices['iPhone 13'] });
  const unique = `e2e-${Date.now()}@gmail.com`;
  const visit = page.waitForRequest((r) => r.url().endsWith('/api/visit'), { timeout: 5000 }).catch(() => null);
  await page.goto(`${BASE}/?utm_source=TikTok&utm_campaign=e2e&ref=tester`);
  const visitRequest = await visit;
  const visitStatus = (await visitRequest?.response())?.status();
  check(visitStatus === 204, `landing is counted once (POST /api/visit → ${visitStatus ?? 'not sent'})`);
  const visitBody = JSON.parse(visitRequest?.postData() ?? '{}');
  check(visitBody.attribution?.utm_source === 'TikTok', 'visit count carries the link tags');

  const widths = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  check(widths[0] === widths[1], `no sideways scrolling on a phone (${widths[0]} vs ${widths[1]}px)`);

  const email = page.locator('#hero-email');
  const error = page.locator('#hero-error');

  // Example dashboard animates once it's on screen (below the fold on phones).
  const before = Number(await page.locator('[data-count]').textContent());
  await page.locator('[data-demo]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(4500);
  const after = Number(await page.locator('[data-count]').textContent());
  check(after > before, `example dashboard advances when visible (${before} → ${after})`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  // Sticky bar is off while the hero form is on screen, on after scrolling past it.
  const bar = page.locator('[data-mobile-cta]');
  check(await bar.evaluate((el) => el.classList.contains('is-off')), 'sticky bar hidden on load');
  await page.locator('#how-it-works').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  check(!(await bar.evaluate((el) => el.classList.contains('is-off'))), 'sticky bar shows mid-page');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  // Invalid email: inline error, field marked invalid, nothing sent.
  await email.fill('not-an-email');
  await page.locator('[data-waitlist="hero"] [data-join] button[type="submit"]').click();
  check(await error.isVisible(), 'invalid email shows an inline error');
  check((await email.getAttribute('aria-invalid')) === 'true', 'invalid email sets aria-invalid');

  // Typo hint: gmial.com → gmail.com, one tap to fix.
  await email.fill(unique.replace('gmail', 'gmial'));
  await email.blur();
  const fix = page.locator('#hero-error .wl-fix');
  check(await fix.isVisible(), 'typo hint offers gmail.com');
  await fix.click();
  check((await email.inputValue()) === unique, 'typo hint fixes the address');

  // Join.
  await page.waitForTimeout(600);
  await page.locator('[data-waitlist="hero"] [data-join] button[type="submit"]').click();
  const done = page.locator('[data-waitlist="hero"] [data-done]');
  await done.waitFor({ state: 'visible', timeout: 5000 });
  check(await done.isVisible(), 'success panel appears');
  check((await page.locator('[data-waitlist="hero"] [data-email-echo]').textContent()) === unique, 'success echoes the email');
  await page.screenshot({ path: `${OUT}phone-joined.png` });

  // Optional profile step.
  await page.locator('#hero-role').fill('Product designer');
  await page.locator('[data-waitlist="hero"] .wl-chip', { hasText: 'Senior' }).click();
  await page.locator('[data-waitlist="hero"] .wl-chip', { hasText: 'In the next 3 months' }).click();
  await page.locator('[data-waitlist="hero"] [data-profile] button[type="submit"]').click();
  const thanks = page.locator('[data-waitlist="hero"] [data-thanks]');
  await thanks.waitFor({ state: 'visible', timeout: 5000 });
  check(await thanks.isVisible(), 'profile answers saved');

  // The closing form now shows the joined state, and the sticky bar stays off.
  check(await page.locator('[data-waitlist="closing"] [data-done]').isVisible(), 'closing form switches to joined');
  await page.locator('#how-it-works').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  check(await bar.evaluate((el) => el.classList.contains('is-off')), 'sticky bar stays off after joining');
  await page.context().close();
}

/* ---------- Reduced motion: the dashboard holds still ---------- */
{
  const page = await newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(BASE);
  const before = await page.locator('[data-count]').textContent();
  await page.waitForTimeout(4500);
  check((await page.locator('[data-count]').textContent()) === before, 'reduced motion: dashboard does not animate');
  await page.context().close();
}

/* ---------- Screenshots for design review ---------- */
for (const [name, options] of [
  ['desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }],
  ['phone', { ...devices['iPhone 13'] }],
]) {
  const page = await newPage({ ...options, reducedMotion: 'reduce' });
  await page.goto(BASE);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${OUT}${name}-fold.png` });
  await page.screenshot({ path: `${OUT}${name}-full.png`, fullPage: true });
  await page.context().close();
}

check(errors.length === 0, `no console errors${errors.length ? `: ${errors.join(' | ')}` : ''}`);
await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
