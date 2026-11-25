/* The porting target: the snapshot of the Italian course (porting-target.json)
   plus what only this course has (own-target.json: the PFL pseudo-level, its
   modules, extra items, and interference counts of languages the Italian
   course never had). An own entry never shadows an upstream one in silence. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Loads the merged target.
 *
 * @param {string} root Repository root.
 * @param {{levels: object[]}} course The loaded course, to tell which own levels exist.
 * @returns {{target: object, ownLevels: object}}
 */
export function loadTarget(root, course) {
  const target = JSON.parse(readFileSync(join(root, 'scripts/porting-target.json'), 'utf8'));
  const ownPath = join(root, 'scripts/own-target.json');
  const own = existsSync(ownPath) ? JSON.parse(readFileSync(ownPath, 'utf8')) : { levels: {}, units: {} };
  const ownLevels = own.levels || {};
  for (const [code, level] of Object.entries(ownLevels)) {
    if (course.levels.some(item => item.code === code) || Object.values(own.units || {}).some(unit => unit.level === code)) {
      target.levels[code] = level;
    }
  }
  target.units = target.units || {};
  for (const [id, unit] of Object.entries(own.units || {})) {
    /* An own unit must never shadow an upstream one in silence. */
    if (target.units[id]) throw new Error(`own-target.json redefines upstream unit ${id}`);
    target.units[id] = unit;
  }
  /* Own secondary modules (library-pfl) follow the same rule as own units. */
  target.secondary = target.secondary || {};
  const upstreamSecondary = new Set(Object.keys(target.secondary));
  for (const [key, count] of Object.entries(own.secondary || {})) {
    if (key in target.secondary) throw new Error(`own-target.json redefines upstream secondary ${key}`);
    target.secondary[key] = count;
  }
  /* Own items appended to an upstream module add to its count; a key upstream
     does not count would be a module of its own, not an addition. */
  target.extra = {};
  for (const [key, count] of Object.entries(own.extra || {})) {
    if (!upstreamSecondary.has(key)) throw new Error(`own-target.json extra ${key} has no upstream count`);
    target.extra[key] = count;
  }
  /* Interference targets of languages the Italian course never had (ru). */
  const upstreamInterference = target.secondary.interference || {};
  for (const [lang, count] of Object.entries(own.interference || {})) {
    if (lang in upstreamInterference) throw new Error(`own-target.json redefines upstream interference ${lang}`);
    target.secondary.interference = { ...target.secondary.interference, [lang]: count };
  }
  return { target, ownLevels };
}
