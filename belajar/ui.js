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
const BACKUP_LIMIT=2*1024*1024;
const plain=x=>!!x&&typeof x==="object"&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null);
function validBackup(raw){
 if(!plain(raw)||!plain(raw.scores)||!plain(raw.drafts))return false;
 if(Object.keys(raw.scores).length>1000||Object.keys(raw.drafts).length>500)return false;
 for(const k of ["study","practice","ui"])if(Object.hasOwn(raw,k)&&!plain(raw[k]))return false;
 return true;
}
function openStorage(storage,key,decode,initial){
 let state=initial(),baseline=null,mode="ready";
 try{baseline=storage.getItem(key);if(baseline!==null){const raw=JSON.parse(baseline);if(!validBackup(raw))throw Error("invalid");state=decode(raw);}}
 catch(_e){mode="recover";}
 return {state,mode,baseline};
}
function storeSnapshot(storage,key,baseline,state){
 try{
  if(storage.getItem(key)!==baseline)return {ok:false,mode:"conflict"};
  const value=JSON.stringify(state);
  if(new TextEncoder().encode(value).length>BACKUP_LIMIT)return {ok:false,mode:"quota"};
  storage.setItem(key,value);return {ok:true,baseline:value,mode:"ready"};
 }catch(_e){return {ok:false,mode:"quota"};}
}
global.SiapUI={restoreUI,dashboard,validBackup,openStorage,storeSnapshot,BACKUP_LIMIT};
})(window);
