// Render the social card from scripts/og/card.html with the site's own font.
// Run after `npm install`: node scripts/generate-og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { fileURLToPath } from "node:url";
const card = new URL("./og/card.html", import.meta.url);
const out = fileURLToPath(new URL("../public/og.png", import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(card.href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out });
await browser.close();
console.log("wrote", out);
