/* ============================================================
   Cyrillic in the course's own typefaces (specs/009-lingua-russa).

   Russian explanations are drawn in Manrope and Spectral like every other
   language. Without a Cyrillic subset the browser does not fail: it takes
   the next font in the stack, one glyph at a time, and the page looks like a
   slightly different design. So the test asks the browser which faces it
   actually loaded for Cyrillic text, and only a loaded face counts.
   ============================================================ */
const { test, expect } = require("@playwright/test");

const SAMPLE = "Привет, ученик";

test("Cyrillic text loads the Cyrillic faces of Manrope and Spectral", async ({ page }) => {
  await page.goto("/");
  const faces = await page.evaluate(async (sample) => {
    await Promise.all([
      document.fonts.load("400 16px Manrope", sample),
      document.fonts.load("600 16px Spectral", sample),
      document.fonts.load("700 16px Spectral", sample)
    ]);
    return Array.from(document.fonts)
      .filter(f => /U\+0?400-0?45F/i.test(f.unicodeRange))
      .map(f => ({ family: f.family.replace(/["']/g, ""), weight: f.weight, status: f.status }));
  }, SAMPLE);
  const loaded = faces.filter(f => f.status === "loaded").map(f => `${f.family} ${f.weight}`).sort();
  expect(loaded).toEqual(["Manrope 400 800", "Spectral 600", "Spectral 700"]);
  const checks = await page.evaluate((sample) => [
    document.fonts.check("400 16px Manrope", sample),
    document.fonts.check("600 16px Spectral", sample),
    document.fonts.check("700 16px Spectral", sample)
  ], SAMPLE);
  expect(checks).toEqual([true, true, true]);
});
