import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const p of ["belajar/bridge.js","data/core/a1-01.js","data/core/a1-02.js","data/core/a1-03.js","localization/id/complete/a1-u01.js","localization/id/complete/a1-u02.js","localization/id/complete/a1-u03.js","localization/id/complete/a1-u04.js","localization/id/complete/a1-u05.js","localization/id/complete/a1-u06.js","localization/id/complete/a1-u07.js","localization/id/complete/a1-u10.js","localization/id/complete/a1-u08.js","localization/id/complete/a1-u09.js","assets/js/verbs-data.js","assets/js/verbs.js","belajar/localized.js"])vm.runInContext(fs.readFileSync(new URL("../../"+p,import.meta.url),"utf8"),ctx,{filename:p});
const L=ctx.SiapLocalized;
test("all localized source exercises can be graded against original answer keys",()=>{assert(L.available("a1-u01-test"));let n=0;for(const {core:l,overlay:t} of L.lessons.values())for(let i=0;i<l.exercises.length;i++){const d=L.describe(l.exercises[i],t.exercises[i]);n++;for(const p of d.parts){if(p.kind==="line")continue;assert(p.answers.length);if(p.kind==="text"){assert(L.grade(p,p.answers[0]));assert(!L.grade(p,""));}else{assert(p.answers.every(k=>k>=0&&k<p.opts.length));assert(L.grade(p,p.answers));assert(!L.grade(p,[]));}}}assert.equal(n,498);assert.equal(L.units.size,10);assert.equal(L.lessons.size,50);assert(L.available("a1-u10-test"));assert(L.available("a1-u02-test"));});
