/* ============================================================
   Counted interface strings in Polish and Spanish.

   A fixed string with a number placeholder ("za {n} dni") is wrong at one
   specific number ("za 1 dni"). Each counted key must be a plural-form object,
   picked by Intl.PluralRules, so it renders the right category at 1, 2, 5, 22
   and 25.
   ============================================================ */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { loadEngine, CORE } from "./_harness.mjs";

function engine(lang) {
  const box = loadEngine({
    files: [...CORE, "assets/js/i18n.js", "data/i18n/ui-it.js", "data/i18n/ui-en.js", "data/i18n/ui-fr.js", "data/i18n/ui-pl.js", "data/i18n/ui-es.js", "data/i18n/ui-ru.js"]
  });
  box.Core.load();
  box.sandbox.I18n.set(lang);
  return box.sandbox.I18n;
}

const PL_CASES = [
  ["lex.inDays", ["za 1 dzień", "za 2 dni", "za 5 dni", "za 22 dni", "za 25 dni"]],
  ["prog.answers", ["1 odpowiedź", "2 odpowiedzi", "5 odpowiedzi", "22 odpowiedzi", "25 odpowiedzi"]],
  ["set.sentences", ["1 zdanie", "2 zdania", "5 zdań", "22 zdania", "25 zdań"]],
  ["anki.exported", ["Zapisano 1 fiszkę.", "Zapisano 2 fiszki.", "Zapisano 5 fiszek.", "Zapisano 22 fiszki.", "Zapisano 25 fiszek."]],
  ["anki.imported", ["Wczytano 1 fiszkę.", "Wczytano 2 fiszki.", "Wczytano 5 fiszek.", "Wczytano 22 fiszki.", "Wczytano 25 fiszek."]],
  ["write.saved", ["zapisane, 1 słowo", "zapisane, 2 słowa", "zapisane, 5 słów", "zapisane, 22 słowa", "zapisane, 25 słów"]]
];
const NUMBERS = [1, 2, 5, 22, 25];

describe("Polish counted strings", () => {
  for (const [key, expected] of PL_CASES) {
    test(`${key} takes the right form at 1, 2, 5, 22, 25`, () => {
      const I18n = engine("pl");
      assert.deepEqual(NUMBERS.map(n => I18n.t(key, { n })), expected);
    });
  }

  test("write.summary does not decline the word count: it is number-neutral", () => {
    const I18n = engine("pl");
    for (const words of NUMBERS) {
      const s = I18n.t("write.summary", { found: 2, total: 3, words, min: 40 });
      assert.match(s, new RegExp(`Liczba słów: ${words}\\b`));
      assert.doesNotMatch(s, /\{\w+\}/, "every placeholder is filled");
    }
  });
});

/* Russian has the Polish four categories with different edges: 21 takes the
   form of 1 (21 урок), 22 the form of 2, 11-14 the form of 5. The test
   compares forms with each other rather than spelling them out, so it pins
   the categories without pinning the wording. */
describe("Russian counted strings", () => {
  for (const [key] of PL_CASES) {
    test(`${key} takes the Russian category at 1, 2, 5, 11, 21, 22`, () => {
      const I18n = engine("ru");
      const at = n => I18n.t(key, { n }).replace(String(n), "#");
      assert.match(I18n.t(key, { n: 1 }), /[а-яё]/i, "the string is Russian");
      assert.notEqual(at(1), at(2));
      assert.notEqual(at(2), at(5));
      assert.equal(at(21), at(1));
      assert.equal(at(22), at(2));
      assert.equal(at(11), at(5));
    });
  }
});

describe("Spanish counted strings", () => {
  test("srs.allResting is singular at 1 and plural at 2 and 5", () => {
    const I18n = engine("es");
    assert.match(I18n.t("srs.allResting", { n: 1 }), /^Tu única tarjeta está descansando\./);
    assert.match(I18n.t("srs.allResting", { n: 2 }), /^Las 2 tarjetas están descansando\./);
    assert.match(I18n.t("srs.allResting", { n: 5 }), /^Las 5 tarjetas están descansando\./);
  });
});

describe("Progress screen counted strings", () => {
  // a bar with one answer read "1 risposte" in every language except Polish
  const ONE = { it: "1 risposta", en: "1 answer", es: "1 respuesta", fr: "1 réponse" };
  const TWO = { it: "2 risposte", en: "2 answers", es: "2 respuestas", fr: "2 réponses" };
  for (const lang of Object.keys(ONE)) {
    test(`prog.answers agrees with the number in ${lang}`, () => {
      const I18n = engine(lang);
      assert.equal(I18n.t("prog.answers", { n: 1 }), ONE[lang]);
      assert.equal(I18n.t("prog.answers", { n: 2 }), TWO[lang]);
    });
  }
});
