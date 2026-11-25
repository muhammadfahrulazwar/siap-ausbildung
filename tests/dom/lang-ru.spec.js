/* ============================================================
   Russian, the hidden sixth language (specs/009-lingua-russa).

   While Russian is hidden it is reachable only through a saved profile:
   that is how it is worked on, and it must then render as a whole language
   (lang attribute, menu strings, Cyrillic that fits the rail on a phone).
   A first visit from a Russian browser must NOT land in it, because the
   lessons are still being written; it opens in the default language.
   ============================================================ */
const { test, expect } = require("@playwright/test");

async function ready(page) {
  await page.waitForFunction(() => window.App && window.Router);
  await page.waitForFunction(() => window.Router.current.route !== null);
}

async function seedRussianProfile(page) {
  await page.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    localStorage.setItem("linguai.tedesco.v1", JSON.stringify({ schema: 2, onboarded: true, settings: { lang: "ru" } }));
    sessionStorage.setItem("seeded", "1");
  });
}

test.describe("a saved Russian profile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("renders the interface in Russian and the menu fits a phone", async ({ page }) => {
    await seedRussianProfile(page);
    await page.goto("/index.html");
    await ready(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "ru-RU");
    const expected = await page.evaluate(() => [window.I18n.t("nav.path"), window.I18n.t("nav.review")]);
    expect(expected[0]).toMatch(/[а-яё]/i);
    await page.locator("#railToggle").click();
    await expect(page.locator('.rail__item[data-route="percorso"] [data-i18n="nav.path"]')).toHaveText(expected[0]);
    await expect(page.locator('.rail__item[data-route="ripasso"] [data-i18n="nav.review"]')).toHaveText(expected[1]);
    const overflowing = await page.evaluate(() => Array.from(document.querySelectorAll(".rail__item, .rail__group-title"))
      .filter(el => el.offsetParent !== null && el.scrollWidth > el.clientWidth + 1)
      .map(el => el.textContent.trim()));
    expect(overflowing).toEqual([]);
    expect(await page.evaluate(() => window.I18n.missing())).toEqual([]);
  });
});

test.describe("a first visit from a Russian browser", () => {
  test.use({ locale: "ru-RU" });

  test("opens in the default language while Russian is hidden", async ({ page }) => {
    await page.goto("/index.html");
    await ready(page);
    expect(await page.evaluate(() => window.I18n.lang)).toBe("it");
  });
});
