/* Siap Ausbildung UI state helpers (MIT). */
(function(global){
"use strict";
const themes=["system","light","dark"],levels=["A1","A2","B1","B2"];
function restoreUI(raw,lessons){
 const x=raw&&typeof raw==="object"?raw:{},resume={};
 for(const l of levels){const id=x.resume?.[l],entry=typeof id==="string"&&lessons.get(id);if(entry&&id.startsWith(l.toLowerCase()+"-")&&entry.unit.lessons.some(v=>v.id===id))resume[l]=id;}
 return {theme:themes.includes(x.theme)?x.theme:"system",resume};
}
function dashboard(units,lessons,scores,level,resume){
 const list=[...units.values()].filter(u=>u.id.startsWith(level.toLowerCase()+"-"));
 const result=id=>{const e=lessons.get(id),n=e?.core.exercises.filter(x=>x.t!=="speak").length,s=scores?.["localized:"+id];return n>0&&s?.total===n&&Number.isInteger(s.hit)&&s.hit>=0&&s.hit<=n?{hit:s.hit,total:n,passed:s.hit>=Math.ceil(n*.7)}:null;};
 const summaries=list.map(u=>({unit:u,done:u.lessons.filter(l=>result(l.id)?.passed).length,test:u.test?result(u.test.id):null}));
 const main=list.flatMap(u=>u.lessons),done=main.filter(l=>result(l.id)?.passed).length,tests=summaries.filter(x=>x.test?.passed).length;
 const last=main.find(l=>l.id===resume?.[level]),next=last&&!result(last.id)?.passed?last:main.find(l=>!result(l.id)?.passed)||last||main[0];
 return {summaries,done,total:main.length,tests,testTotal:list.filter(u=>u.test).length,next:next?{id:next.id,title:lessons.get(next.id)?.overlay.title||next.id,completed:!!result(next.id)?.passed}:null};
}
global.SiapUI={restoreUI,dashboard};
})(window);
