/**
 * Renders the social share image and the iOS home-screen icon into public/.
 * Edit og.html or icon.html, then run:  npm run og
 * Uses Playwright with Chromium (install with `npx playwright install chromium` if missing).
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../../public');

const browser = await chromium.launch();
const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await og.goto(`file://${here}/og.html`);
await og.evaluate(() => document.fonts.ready);
await og.screenshot({ path: `${out}/og.png` });

const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
await icon.goto(`file://${here}/icon.html`);
await icon.screenshot({ path: `${out}/apple-touch-icon.png` });

await browser.close();
console.log('Wrote public/og.png and public/apple-touch-icon.png');
