import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../../belajar/ui.js",import.meta.url),"utf8"),ctx);
const U=ctx.SiapUI,l1={id:"a1-u01-l1",exercises:[{t:"fill"},{t:"mcq"},{t:"speak"}]},l2={id:"a1-u01-l2",exercises:[{t:"fill"}]},testLesson={id:"a1-u01-test",exercises:[{t:"fill"}]},unit={id:"a1-u01",lessons:[l1,l2],test:testLesson},units=new Map([[unit.id,unit]]),lessons=new Map([l1,l2,testLesson].map(l=>[l.id,{core:l,unit,overlay:{title:l.id}}]));
test("UI restore rejects unknown themes, wrong levels and assessment resume",()=>{
 const v=U.restoreUI({theme:"dark",resume:{A1:l2.id,A2:l1.id,B1:"missing"}},lessons);
 assert.equal(v.theme,"dark");assert.deepEqual(Object.keys(v.resume),["A1"]);assert.equal(v.resume.A1,l2.id);
 assert.equal(U.restoreUI({theme:"invalid",resume:{A1:testLesson.id}},lessons).theme,"system");
 assert.equal(Object.keys(U.restoreUI({resume:{A1:testLesson.id}},lessons).resume).length,0);
});
test("dashboard counts validated objective scores, separates assessments and recommends next lesson",()=>{
 let d=U.dashboard(units,lessons,{},"A1",{});assert.equal(d.total,2);assert.equal(d.done,0);assert.equal(d.next.id,l1.id);
 d=U.dashboard(units,lessons,{},"A1",{A1:l2.id});assert.equal(d.next.id,l2.id);
 const scores={["localized:"+l1.id]:{hit:2,total:2},["localized:"+testLesson.id]:{hit:1,total:1},"lesson:intro":{hit:3,total:3}};
 d=U.dashboard(units,lessons,scores,"A1",{A1:l1.id});assert.equal(d.done,1);assert.equal(d.tests,1);assert.equal(d.next.id,l2.id);
 scores["localized:"+l2.id]={hit:1,total:2};assert.equal(U.dashboard(units,lessons,scores,"A1",{}).done,1);
 scores["localized:"+l2.id]={hit:1,total:1};d=U.dashboard(units,lessons,scores,"A1",{});assert.equal(d.done,2);assert.equal(d.next.completed,true);
});
