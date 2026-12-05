const { test, expect } = require("@playwright/test");

test.use({ locale: "id-ID", viewport: { width: 360, height: 800 } });

test("recording scripts load on first playback and a cached recording plays offline", async ({ page, context }) => {
  const scripts = [];
  page.on("request", request => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith("/audio-index.js") || path.endsWith("/recordings.js")) scripts.push(path);
  });

  async function playPair() {
    await page.getByRole("button", { name: "Bunyi", exact: true }).click();
    await page.locator('[data-open="sound"][data-id="ph-lang-kurz"]').click();
    await page.locator('[data-audio="Staat"]').click();
    await expect(page.locator("#audioStatus")).toHaveText("Rekaman Jerman asli");
    await expect.poll(() => page.locator("#audioPlayer").evaluate(player => player.currentTime)).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Tutup audio" }).click();
  }

  await page.goto("/belajar/");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  expect(scripts).toEqual([]);
  await playPair();
  await playPair();
  expect(scripts).toEqual(["/data/audio-index.js", "/assets/js/recordings.js"]);

  await context.setOffline(true);
  try {
    await page.reload();
    await expect(page.locator("#connectionStatus")).toHaveText("Offline");
    await playPair();
  } finally {
    await context.setOffline(false);
  }
});

test.describe("recording index recovery", () => {
  test.use({ serviceWorkers: "block" });

  test("a failed index uses German synthesis and the next playback retries the index", async ({ page }) => {
    let requests = 0;
    await page.route("**/data/audio-index.js", route => ++requests === 1 ? route.abort() : route.continue());
    await page.addInitScript(() => {
      Object.defineProperty(window, "speechSynthesis", {
        value: {
          cancel() {},
          getVoices: () => [{ lang: "de-DE" }],
          speak: utterance => { window.__siapSpoken = { text: utterance.text, lang: utterance.lang }; }
        }
      });
      window.SpeechSynthesisUtterance = class {
        constructor(text) { this.text = text; }
      };
    });
    await page.goto("/belajar/");
    await page.locator("[data-resume]").click();
    const greeting = page.locator('[data-audio="Guten Tag"]').first();
    await greeting.click();
    await expect(page.locator("#audioStatus")).toContainText("Suara Jerman dari perangkat");
    expect(await page.evaluate(() => window.__siapSpoken)).toEqual({ text: "Guten Tag", lang: "de-DE" });
    await page.getByRole("button", { name: "Tutup audio" }).click();

    await greeting.click();
    await expect(page.locator("#audioStatus")).toHaveText("Rekaman Jerman asli");
    expect(requests).toBe(2);
  });
});
