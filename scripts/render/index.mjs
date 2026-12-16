// Draws docs/images: one landscape slide (4:3) and one story (9:16) for each version.
// Usage: npm run render [-- <version> ...]   Set CHROME_PATH to use an installed Chrome.
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { page } from "./page.mjs";
import { versions } from "./versions.mjs";

const OUT = new URL("../../docs/images/", import.meta.url);
const FORMATS = {
  presentation: { width: 1600, height: 1200, scale: 1.5, story: false },
  story: { width: 1080, height: 1920, scale: 1, story: true },
};

const asked = process.argv.slice(2);
const unknown = asked.filter((name) => !(name in versions));
if (unknown.length) throw new Error(`Unknown version: ${unknown.join(", ")}. Known: ${Object.keys(versions).join(", ")}`);

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
try {
  for (const name of asked.length ? asked : Object.keys(versions)) {
    for (const [format, { width, height, scale, story }] of Object.entries(FORMATS)) {
      const tab = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
      const errors = [];
      tab.on("pageerror", (error) => errors.push(error));
      await tab.setContent(page(versions[name], story));
      await tab.evaluate(() => document.fonts.ready);
      if (errors.length) throw errors[0];
      await tab.screenshot({ path: fileURLToPath(new URL(`${format}-${name}.png`, OUT)) });
      await tab.close();
      console.log(`docs/images/${format}-${name}.png`);
    }
  }
} finally {
  await browser.close();
}
