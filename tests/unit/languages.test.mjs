/* ============================================================
   scripts/languages.mjs — the single list of explanation languages
   for scripts and tests.

   Eight copies of ["it", "en", "es", "fr", "pl"] lived in scripts and
   tests. A copy that misses a new language does not fail: it counts the
   language as absent, which reads like zero errors. The list now comes
   from the engine (assets/js/i18n.js), the same place the switcher reads.
   ============================================================ */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readLanguages, ALL, RELEASED, LOCALES, isHidden } from "../../scripts/languages.mjs";

function fakeEngine(body) {
  const dir = mkdtempSync(join(tmpdir(), "langs-"));
  const path = join(dir, "i18n.js");
  writeFileSync(path, `(function (global) { ${body} })(window);`);
  return path;
}

describe("languages.mjs", () => {
  test("a hidden language is in ALL but not in RELEASED", () => {
    const path = fakeEngine(`
      var all = [{ code: "it" }, { code: "xx", hidden: true }];
      global.I18n = { ALL_LANGS: all, LANGS: all.filter(function (l) { return !l.hidden; }),
        LOCALE: { it: "it-IT", xx: "xx-XX" } };`);
    const langs = readLanguages(path);
    assert.deepEqual(langs.all, ["it", "xx"]);
    assert.deepEqual(langs.released, ["it"]);
    assert.equal(langs.isHidden("xx"), true);
    assert.equal(langs.isHidden("it"), false);
    assert.equal(langs.locales.xx, "xx-XX");
  });

  test("an engine without ALL_LANGS falls back to LANGS", () => {
    const path = fakeEngine(`global.I18n = { LANGS: [{ code: "it" }, { code: "pl" }], LOCALE: {} };`);
    const langs = readLanguages(path);
    assert.deepEqual(langs.all, ["it", "pl"]);
    assert.deepEqual(langs.released, ["it", "pl"]);
  });

  test("the real engine: Italian first, the six released languages", () => {
    assert.equal(ALL[0], "it");
    assert.deepEqual(RELEASED, ["it", "en", "es", "fr", "pl", "ru"]);
    assert.equal(isHidden("pl"), false);
    assert.equal(LOCALES.pl, "pl-PL");
  });

  test("the real engine: Russian is declared and released", () => {
    assert.deepEqual(ALL, ["it", "en", "es", "fr", "pl", "ru"]);
    assert.equal(isHidden("ru"), false);
    assert.equal(LOCALES.ru, "ru-RU");
  });
});
