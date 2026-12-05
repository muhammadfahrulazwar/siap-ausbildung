import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../../belajar/supplemental.js",import.meta.url),"utf8"),ctx);
const S=ctx.SiapSupplemental;
test("supplement loader deduplicates concurrent requests, preserves successful files and retries only failures",async()=>{
 const calls=[];let fail=true;const first=S.groups.reading[0];
 const loader=S.create(async path=>{calls.push(path);if(path===first&&fail)throw Error("offline");});
 const p=loader.load("reading");assert.equal(loader.load("reading"),p);
 await assert.rejects(p,/Supplement load failed/);assert.equal(loader.status("reading"),"error");assert.equal(calls.length,10);
 fail=false;await loader.load("reading");assert.equal(loader.status("reading"),"ready");assert.equal(calls.length,11);assert.equal(calls[10],first);
 await loader.load("reading");assert.equal(calls.length,11);
 await Promise.all([loader.load("writing"),loader.load("sounds")]);assert.equal(calls.length,15);
 await assert.rejects(loader.load("invalid"),/Unknown supplement/);
});
