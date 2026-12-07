const { test, expect } = require("@playwright/test");
const { homepage } = require("../../package.json");

test("the Indonesian landing content and social image load without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    const response = await page.goto("/belajar/");
    expect(response.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Belajar bahasa Jerman A1–B2 untuk persiapan Ausbildung"
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", homepage + "belajar/");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const imageResponse = await page.request.get(image.slice(homepage.length));
    expect(imageResponse.ok()).toBe(true);
    expect(imageResponse.headers()["content-type"]).toContain("image/png");
  } finally {
    await context.close();
  }
});

test("CSP allows the learning app with structured data and the search title survives rendering", async ({ page }) => {
  const cspErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("Content Security Policy")) {
      cspErrors.push(message.text());
    }
  });
  await page.goto("/belajar/");
  await expect(page.getByRole("heading", { name: "Mulai perjalananmu." })).toBeVisible();
  await expect(page).toHaveTitle("Belajar Bahasa Jerman A1–B2 untuk Ausbildung | Siap Ausbildung");
  const script = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(script)).toMatchObject({ "@type": "WebApplication", url: homepage + "belajar/" });
  await page.locator('nav [data-page="course"]').first().click();
  await expect(page).not.toHaveTitle(/Belajar Bahasa Jerman A1–B2 untuk Ausbildung/);
  await page.locator('nav [data-page="home"]').first().click();
  await expect(page).toHaveTitle("Belajar Bahasa Jerman A1–B2 untuk Ausbildung | Siap Ausbildung");
  expect(cspErrors).toEqual([]);
});
