/* ============================================================
   languages.mjs — the explanation languages, read from the engine.

   assets/js/i18n.js is the only place a language is declared: the switcher
   reads it in the browser, and scripts and tests read it through here.
   A hand-written copy of the list does not fail when a language is added
   to the engine; it silently counts the new language as absent.

   ALL       every declared language, hidden ones included: content gates
             and per-unit stages run on them from the first batch.
   RELEASED  the languages a student can pick: whole-course gates
             (`check:porting --all`) require them complete.
   ============================================================ */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "js", "i18n.js");

/**
 * Runs an i18n.js in a sandbox and returns its language lists.
 *
 * @param {string} path Path of the engine file to read.
 * @returns {{all: string[], released: string[], locales: object, isHidden: (code: string) => boolean}}
 */
export function readLanguages(path = ENGINE) {
  const sandbox = { console, Intl, document: { documentElement: { setAttribute() {} }, querySelectorAll: () => [] } };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(path, "utf8"), sandbox, { filename: "i18n.js" });
  const engine = sandbox.I18n;
  /* A test fixture may stub the engine with LOCALE only: no declared languages then. */
  const declared = Array.from(engine.ALL_LANGS || engine.LANGS || []);
  const hidden = new Set(declared.filter(l => l.hidden).map(l => l.code));
  const all = declared.map(l => l.code);
  return {
    all,
    released: all.filter(code => !hidden.has(code)),
    locales: { ...engine.LOCALE },
    isHidden: code => hidden.has(code)
  };
}

const real = readLanguages();

export const ALL = real.all;
export const RELEASED = real.released;
export const LOCALES = real.locales;
export const isHidden = real.isHidden;
