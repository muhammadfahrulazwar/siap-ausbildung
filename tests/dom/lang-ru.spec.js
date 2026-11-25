/* ============================================================
   Russian, the sixth language (specs/009-lingua-russa).

   A saved profile must render it as a whole language (lang attribute, menu
   strings, Cyrillic that fits the rail on a phone), and a first visit from
   a Russian browser lands in it.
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

  test("opens in Russian now that Russian is released", async ({ page }) => {
    await page.goto("/index.html");
    await ready(page);
    expect(await page.evaluate(() => window.I18n.lang)).toBe("ru");
    await expect(page.locator("html")).toHaveAttribute("lang", "ru-RU");
  });
});
