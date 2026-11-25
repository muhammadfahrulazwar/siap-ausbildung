/* ============================================================
   No horizontal overflow at 280 px (WCAG 1.4.10) on the two screens that
   used to widen the page: the lesson (the vocabulary grid had a 268 px
   minimum column) and the privacy notice (the e-mail address did not wrap).
   Measured in Italian and in Russian, whose words are longer.
   ============================================================ */
const { test, expect } = require("@playwright/test");

const ROUTES = ["#/lezione?id=a1-u01-l1", "#/privacy"];

for (const locale of ["it-IT", "ru-RU"]) {
  test.describe(`at 280 px in ${locale}`, () => {
    test.use({ locale, viewport: { width: 280, height: 800 } });
    for (const hash of ROUTES) {
      test(`${hash} does not scroll sideways`, async ({ page }) => {
        await page.goto("/index.html" + hash);
        await page.waitForFunction(() => window.Router && window.Router.current && window.Router.current.route !== null);
        const route = await page.evaluate(() => window.Router.current.route);
        expect(route, "the intended screen was drawn, not a fallback").toBe(hash.slice(2).split("?")[0]);
        await page.waitForTimeout(300);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${hash} overflows by ${over}px`).toBe(0);
      });
    }
  });
}
