/* The human stage of check_porting.mjs: a person (or a declared clean-context
   reader, with the reviewer still pending) read a sample of an advanced unit.

   `human` reads <id>-human.md, written when the course was ported in its first
   five languages. `human-<lang>` reads <id>-human-<lang>.md: a language added
   later (specs/009-lingua-russa, D4) needs its own sample, and its file always
   names a reviewer, because the author of that language is a model. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const ADVANCED_LEVELS = ['B2', 'C1', 'C2'];
const HUMAN_STAGE = /^human-([a-z]{2})$/;

/** The language of a `human-<lang>` stage, or null for any other stage. */
export function humanStageLanguage(stage) {
  return HUMAN_STAGE.exec(stage)?.[1] ?? null;
}

/**
 * Errors of the human review of one unit or module.
 *
 * @param {object} args
 * @param {string} args.root Repository root.
 * @param {string} args.id Unit or module id.
 * @param {string} args.level Level code of the unit (modules pass C1 when advanced).
 * @param {object} [args.ownLevel] own-target.json level entry, for pseudo-levels.
 * @param {string|null} [args.lang] Language of a `human-<lang>` stage.
 * @returns {string[]}
 */
export function humanErrors({ root, id, level, ownLevel, lang = null }) {
  if (!ADVANCED_LEVELS.includes(level) && !ownLevel?.human) return [];
  const name = lang ? `${id}-human-${lang}.md` : `${id}-human.md`;
  const label = lang ? `${id} (${lang})` : id;
  const path = join(root, 'specs/german-course/reviews', name);
  if (!existsSync(path)) return [`Missing human review: ${label}`];
  const content = readFileSync(path, 'utf8');
  const errors = /^ESITO:[ \t]*\S[^\r\n]*$/m.test(content) ? [] : [`Missing ESITO: result for ${label}`];
  if ((lang || ownLevel?.human) && !/^REVISORE:[ \t]*\S/m.test(content)) errors.push(`Missing REVISORE: result for ${label}`);
  return errors;
}
