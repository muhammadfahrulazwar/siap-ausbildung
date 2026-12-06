/* Render the Siap Ausbildung social card with the existing course artwork. */
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const art = readFileSync(new URL("../belajar/art/illustration-journey.svg", import.meta.url));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html>
<html lang="id">
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #faf7f0; color: #132b36; font: 26px Arial, sans-serif; }
  main { display: grid; grid-template-columns: 55% 45%; align-items: center; height: 630px;
         padding: 64px; border-bottom: 18px solid #d66b2d; }
  h1 { margin: 0 0 24px; font-size: 76px; line-height: 1.02; letter-spacing: -2px; }
  p { margin: 0; line-height: 1.35; }
  .brand { margin-bottom: 24px; color: #235747; font-weight: bold; }
  img { width: 100%; display: block; }
</style>
<main>
  <div>
    <p class="brand">Siap Ausbildung</p>
    <h1>Belajar bahasa<br>Jerman A1–B2</h1>
    <p>Persiapan Ausbildung dengan<br>materi berbahasa Indonesia.</p>
  </div>
  <img src="data:image/svg+xml;base64,${art.toString("base64")}" alt="">
</main>
</html>`, { waitUntil: "load" });
  await page.screenshot({ path: new URL("../assets/og/siap-ausbildung.png", import.meta.url).pathname });
} finally {
  await browser.close();
}
