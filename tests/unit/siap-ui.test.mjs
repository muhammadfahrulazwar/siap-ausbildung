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

test("backup shape rejects arrays, primitives and oversized dictionaries",()=>{
 const good=vm.runInContext("({scores:{},drafts:{},study:{},ui:{}})",ctx);assert(U.validBackup(good));
 for(const raw of ["null","[]","({scores:[],drafts:{}})","({scores:{},drafts:'x'})","({scores:{},drafts:{},ui:[]})","({scores:Object.fromEntries(Array.from({length:1001},(_,i)=>['x'+i,{}])),drafts:{}})"])assert.equal(U.validBackup(vm.runInContext(raw,ctx)),false);
});
test("storage snapshots preserve corrupt or externally changed data and report quota failures",()=>{
 ctx.TextEncoder=TextEncoder;
 const initial=()=>({scores:{},drafts:{}}),decode=x=>x,key="progress";let value=null,fail=false;
 const disk={getItem:()=>value,setItem:(_k,v)=>{if(fail)throw Error("quota");value=v;}};
 let opened=U.openStorage(disk,key,decode,initial);assert.equal(opened.mode,"ready");
 const r=U.storeSnapshot(disk,key,opened.baseline,{scores:{},drafts:{note:"new"}});assert(r.ok);
 const previous=value;value='{"scores":{},"drafts":{"note":"other tab"}}';
 assert.equal(U.storeSnapshot(disk,key,previous,initial()).mode,"conflict");assert(value.includes("other tab"));
 value="{broken";opened=U.openStorage(disk,key,decode,initial);assert.equal(opened.mode,"recover");assert.equal(value,"{broken");
 fail=true;assert.equal(U.storeSnapshot(disk,key,opened.baseline,initial()).mode,"quota");assert.equal(value,"{broken");
 fail=false;assert.equal(U.storeSnapshot(disk,key,value,{drafts:{note:"x".repeat(U.BACKUP_LIMIT)},scores:{}}).mode,"quota");
 assert.equal(value,"{broken");
});
