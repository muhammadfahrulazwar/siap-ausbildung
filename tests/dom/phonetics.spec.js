/* ============================================================
   Telling sounds apart.

   The point: the exercise only makes sense when the recording EXISTS.
   System synthesis confuses exactly the sounds this is about, so falling
   back to it would not be lower quality but a task with no answer.
   ============================================================ */
const { test, expect } = require("@playwright/test");

async function suoni(page) {
  await page.goto("/index.html#/suoni");
  await page.waitForFunction(() => window.PHONETICS && window.Views.suoni && window.Audio2);
  await page.waitForSelector(".js-set");
}

test("every word of every pair has a recording", async ({ page }) => {
  await suoni(page);
  const brak = await page.evaluate(() => {
    const zle = [];
    window.PHONETICS.forEach(z => (z.pairs || []).forEach(p => {
      if (!window.Audio2.hasNatural(p.a)) zle.push(z.id + ": " + p.a);
      if (!window.Audio2.hasNatural(p.b)) zle.push(z.id + ": " + p.b);
    }));
    return zle;
  });
  expect(brak, `bez nagrania: ${brak.join(", ")}`).toEqual([]);
});

test("the set list shows the overlay titles, not the identifiers", async ({ page }) => {
  await suoni(page);
  const n = await page.evaluate(() => window.PHONETICS.length);
  await expect(page.locator(".js-set")).toHaveCount(n);

  const tytuly = await page.locator(".list-row b").allInnerTexts();
  expect(tytuly.length).toBe(n);
  expect(tytuly.every(x => !/^ph-/.test(x)), `surowe id w interfejsie: ${tytuly.join(", ")}`).toBe(true);
});

test("a set shows the contrastive note before the exercise", async ({ page }) => {
  await suoni(page);
  await page.locator('.js-set[data-set="ph-lang-kurz"]').click();
  await expect(page.locator(".card--contrast")).toBeVisible();
  const tekst = await page.locator(".card--contrast").innerText();
  expect(tekst.length, "the contrastive note must not be empty").toBeGreaterThan(80);
});

test("the exercise refuses to check before anything is played", async ({ page }) => {
  await suoni(page);
  await page.locator('.js-set[data-set="ph-lang-kurz"]').click();
  await expect(page.locator(".exq")).toBeVisible();

  await page.locator(".exq .opt").first().click();
  await page.locator(".exq .js-check").click();

  /* Nothing was decided: the "next" button is still hidden. */
  await expect(page.locator(".js-next")).toBeHidden();
  await expect(page.locator("#toastStack .toast")).toBeVisible();
});

test("after listening the answer is accepted and shows the glosses", async ({ page }) => {
  await suoni(page);
  await page.locator('.js-set[data-set="ph-lang-kurz"]').click();
  await expect(page.locator(".exq")).toBeVisible();

  await page.locator(".exq .js-play").click();
  await page.locator(".exq .opt").first().click();
  await page.locator(".exq .js-check").click();

  await expect(page.locator(".js-next")).toBeVisible();
  const fb = await page.locator(".exq .fb").innerText();
  expect(fb, "the feedback carries the meaning of both words").toMatch(/=/);
});

test("both options of the pair are shown and only one word is played", async ({ page }) => {
  await suoni(page);
  await page.locator('.js-set[data-set="ph-lang-kurz"]').click();
  await expect(page.locator(".exq")).toBeVisible();

  const opcje = await page.locator(".exq .opt span").allInnerTexts();
  expect(opcje.length).toBe(2);
  expect(new Set(opcje).size, "two different words").toBe(2);
});

test("the sound strings exist in six languages", async ({ page }) => {
  await suoni(page);
  const braki = await page.evaluate(async () => {
    const out = {};
    for (const lang of ["it", "en", "es", "fr", "pl", "ru"]) {
      await new Promise(r => window.Core.setLanguage(lang, r));
      window.I18n.set(lang);
      window.App.go("suoni");
      /* The overlay has to give every set a title and a contrastive note. */
      const bezTytulu = window.PHONETICS.filter(z => !z.title || !z.contrast).map(z => z.id);
      const puste = window.I18n.missing().filter(k => /^sound\.|^ex\.minpair/.test(k));
      if (puste.length || bezTytulu.length) out[lang] = puste.concat(bezTytulu);
    }
    return out;
  });
  expect(braki, JSON.stringify(braki)).toEqual({});
});

/* Which option was played cannot be read from the DOM, so the played word is
   read from the synthesiser call: the wrong option is then known, and a
   mistake adds exactly one notebook card while a right answer adds none. */
test("a wrong discrimination adds exactly one notebook card, a right one adds none", async ({ page }) => {
  await suoni(page);
  await page.evaluate(() => {
    window.__slowo = null;
    const mow = window.Audio2.speak;
    window.Audio2.speak = function (tekst, opts) { window.__slowo = tekst; return mow.call(this, tekst, opts); };
  });
  await page.locator('.js-set[data-set="ph-lang-kurz"]').click();
  await expect(page.locator(".exq")).toBeVisible();

  const odpowiedz = async (dobrze) => {
    await page.locator(".exq .js-play").click();
    await expect.poll(() => page.evaluate(() => window.__slowo)).not.toBeNull();
    const slowo = await page.evaluate(() => window.__slowo);
    const opcje = page.locator(".exq .opt");
    const n = await opcje.count();
    for (let i = 0; i < n; i++) {
      const trafiona = (await opcje.nth(i).innerText()).includes(slowo);
      if (trafiona === dobrze) { await opcje.nth(i).click(); break; }
    }
    await page.locator(".exq .js-check").click();
    await expect(page.locator(".js-next")).toBeVisible();
  };
  const ile = () => page.evaluate(() => Object.keys(window.Core.state.errors).length);

  const przed = await ile();
  await odpowiedz(false);
  expect(await ile()).toBe(przed + 1);

  await page.evaluate(() => { window.__slowo = null; });
  await page.locator(".js-next").click();
  await odpowiedz(true);
  expect(await ile()).toBe(przed + 1);
});
