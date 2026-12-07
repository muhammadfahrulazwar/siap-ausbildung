import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const p of ["belajar/bridge.js","data/core/a1-01.js","data/core/a1-02.js","data/core/a1-03.js","data/core/a2-01.js","data/core/a2-02.js","data/core/b1-01.js","data/core/b2-01.js","data/core/b2-02.js","data/core/b2-03.js","localization/id/complete/a1-u01.js","localization/id/complete/a1-u02.js","localization/id/complete/a1-u03.js","localization/id/complete/a1-u04.js","localization/id/complete/a1-u05.js","localization/id/complete/a1-u06.js","localization/id/complete/a1-u07.js","localization/id/complete/a1-u10.js","localization/id/complete/a2-u01.js","localization/id/complete/a2-u02.js","localization/id/complete/a2-u03.js","localization/id/complete/a2-u04.js","localization/id/complete/a2-u05.js","localization/id/complete/a2-u06.js","localization/id/complete/a2-u07.js","localization/id/complete/a2-u08.js","localization/id/complete/b1-u01.js","localization/id/complete/b1-u02.js","localization/id/complete/b1-u03.js","localization/id/complete/b1-u04.js","localization/id/complete/b2-u01.js","localization/id/complete/b2-u02.js","localization/id/complete/b2-u03.js","localization/id/complete/b2-u04.js","localization/id/complete/b2-u05.js","localization/id/complete/b2-u06.js","localization/id/complete/a1-u08.js","localization/id/complete/a1-u09.js","assets/js/verbs-data.js","assets/js/verbs.js","belajar/localized.js"])vm.runInContext(fs.readFileSync(new URL("../../"+p,import.meta.url),"utf8"),ctx,{filename:p});
const L=ctx.SiapLocalized;
test("all localized source exercises can be graded against original answer keys",()=>{assert(L.available("a1-u01-test"));let n=0;for(const {core:l,overlay:t} of L.lessons.values())for(let i=0;i<l.exercises.length;i++){const d=L.describe(l.exercises[i],t.exercises[i]);n++;for(const p of d.parts){if(p.kind==="line")continue;assert(p.answers.length);if(p.kind==="text"){assert(L.grade(p,p.answers[0]));assert(!L.grade(p,""));}else{assert(p.answers.every(k=>k>=0&&k<p.opts.length));assert(L.grade(p,p.answers));assert(!L.grade(p,[]));}}}assert.equal(n,1358);assert.equal(L.units.size,28);assert.equal(L.lessons.size,134);assert(L.available("a2-u06-test"));assert(L.available("a1-u10-test"));assert(L.available("a1-u02-test"));});

test("all eight A2 units and assessments are available",()=>{for(let i=1;i<=8;i++){const id="a2-u0"+i;assert(L.units.has(id));assert(L.available(id+"-test"));for(let j=1;j<=4;j++)assert(L.available(id+"-l"+j));}});

test("all four B1 units and assessments are available",()=>{for(let i=1;i<=4;i++){const id="b1-u0"+i;assert(L.units.has(id));assert(L.available(id+"-test"));for(let j=1;j<=4;j++)assert(L.available(id+"-l"+j));}});

test("all six B2 units and assessments are available",()=>{for(let i=1;i<=6;i++){const id="b2-u0"+i;assert(L.units.has(id));assert(L.available(id+"-test"));for(let j=1;j<=3;j++)assert(L.available(id+"-l"+j));}});

test("B2 wording and feedback agree with the original German keys",()=>{
 const describe=(id,n)=>{
  const {core,overlay}=L.lessons.get(id);
  return L.describe(core.exercises[n-1],overlay.exercises[n-1]);
 };
 const reported=describe("b2-u05-test",1);
 assert.match(reported.prompt,/Konjunktiv I.*tuturan tak langsung.*gaya berita/);
 assert(L.grade(reported.parts[0],"habe"));
 assert(!L.grade(reported.parts[0],"hat"));

 const traffic=describe("b2-u06-test",10);
 assert.match(traffic.prompt,/Meski harus menghadapi lalu lintas, kami tiba tepat waktu/);
 assert(L.grade(traffic.parts[0],"Trotz des Verkehrs sind wir pünktlich angekommen"));

 const unreal=describe("b2-u01-l1",4);
 assert.match(unreal.prompt,/waktu itu.*sudah datang/);
 assert.equal(unreal.parts[0].opts[unreal.parts[0].answers[0]],"Wenn ich das gewusst hätte, wäre ich gekommen.");

 const modals=describe("b2-u01-l2",6);
 assert(L.grade(modals.parts[1],"sollen"));
 assert(L.grade(modals.parts[1],"müssen"));
 assert.match(modals.explain,/sollen.*harapan.*müssen.*keharusan/);

 const minister=describe("b2-u05-l2",11);
 assert.equal(minister.translation,"Menteri menegaskan bahwa ia tidak mengetahui apa pun tentang masalah itu.");
 assert.equal(minister.audio,"Der Minister versicherte, er habe von dem Problem nichts gewusst.");
});


test("localized curriculum has complete source-shaped overlays",()=>{
 const en={},capture={LINGUAI:{addStrings(lang,map){assert.equal(lang,"en");Object.assign(en,map);}}};
 vm.createContext(capture);
 for(const p of ["a1-01","a1-02","a1-03","a2-01","a2-02","b1-01","b2-01","b2-02","b2-03"])vm.runInContext(fs.readFileSync(new URL("../../data/i18n/en/"+p+".js",import.meta.url),"utf8"),capture);
 function compare(a,b,path){
  if(Array.isArray(a)){assert(Array.isArray(b),path);assert.equal(b.length,a.length,path);a.forEach((v,i)=>compare(v,b[i],path+"["+i+"]"));return;}
  if(a&&typeof a==="object"){assert(b&&typeof b==="object"&&!Array.isArray(b),path);assert.deepEqual(Object.keys(b).sort(),Object.keys(a).sort(),path);for(const k of Object.keys(a))compare(a[k],b[k],path+"."+k);return;}
  assert.equal(typeof b,typeof a,path);if(typeof a==="string"&&a.trim())assert(b.trim(),path+" empty");
 }
 const id=ctx.SIAP_SOURCE.strings;
 assert.equal(Object.keys(id).length,162);
 assert.deepEqual(Object.keys(id).sort(),Object.keys(en).sort());
 const reviewed={
 "a1-u01-l3:5":["Kalimatnya salah","Tidak ada bentuk jamak ein/eine; kata benda berdiri sendiri","Die wajib diletakkan sebelum Tassen"],
 "a1-u04-l1:2":["putih","hitam","kuning"],
 "a1-u05-l2:0":["07.30","08.30","08.00"],
 "a1-u05-l4:1":["Saya tidak pernah minum kopi.","Saya selalu minum kopi.","Hari ini saya tidak minum kopi."],
 "a1-u05-test:6":["09.30","10.30","10.00"],
 "a1-u09-l3:1":["Apa yang biasanya kamu lakukan?","Apa yang sedang kamu lakukan?","Apa yang kamu lakukan kemarin?"],
 "a2-u05-l3:2":["Karena Zimmer netral dan gender mengikuti unsur terakhir.","Karena schlafen adalah kata kerja.","Karena berakhiran -er."],
 "a2-u07-test:6":["biasanya","mungkin","sayangnya"],
 "b2-u02-l1:1":["hipotetis kini","terbuka","hipotetis lampau"],
 "b2-u02-l3:1":["Jangan sekali-kali melakukan itu!","Lakukan itu hanya sekali.","Hanya jangan lakukan satu hal itu."]
 };
 const seen=new Set();
 for(const k of Object.keys(id)){
  compare(en[k],id[k],k);
  if(!k.startsWith("lesson:"))continue;
  for(let i=0;i<id[k].exercises.length;i++){
   const a=en[k].exercises[i].opts,b=id[k].exercises[i].opts;
   if(!a||JSON.stringify(a)===JSON.stringify(b))continue;
   const key=k.slice(7)+":"+i;assert.deepEqual(Array.from(b),reviewed[key],key+" option translation/order requires review");seen.add(key);
  }
 }
 assert.deepEqual([...seen].sort(),Object.keys(reviewed).sort());
});

test("every localized answer part accepts each reference and rejects an unrelated answer",()=>{
 let exercises=0,parts=0;
 for(const {core:l,overlay:t} of L.lessons.values())for(let i=0;i<l.exercises.length;i++){
  const d=L.describe(l.exercises[i],t.exercises[i]);exercises++;
  for(const p of d.parts){if(p.kind==="line")continue;parts++;
   if(p.kind==="text"){
    assert(p.answers.every(a=>typeof a==="string"&&a.trim()),l.id+":"+i);
    for(const a of p.answers)assert(L.grade(p,a),l.id+":"+i);
    assert(!L.grade(p,"__siap_invalid_answer_987__"),l.id+":"+i);
   }else{
    const bad=p.opts.findIndex((_,i)=>!p.answers.includes(i));if(bad!==-1)assert(!L.grade(p,[bad]),l.id+":"+i);
    assert(!L.grade(p,[...p.answers,-1]),l.id+":"+i);
   }
  }
 }
 assert.equal(exercises,1358);assert(parts>1358);
});
test("cloze cues are visible before grading and dictation translations are not",()=>{
 const l=L.lessons.get("a1-u02-l1"),d=L.describe(l.core.exercises[4],l.overlay.exercises[4]);
 assert.equal(L.cue(d),"Hai! Nama saya Paolo. Siapa namamu?");
 assert(d.prompt.includes("[1]")&&d.prompt.includes("[2]"));
 const result=L.feedback(d,["ich","er"]);
 assert.equal(result.ok,false);assert.equal(result.parts[0].ok,true);assert.equal(result.parts[0].casing,true);
 assert.equal(result.parts[1].ok,false);assert.match(result.text,/Bagian 2: belum tepat/);assert.match(result.text,/Bentuk rujukan: du/);assert.match(result.text,/kapitalisasi/i);
 const a=L.lessons.get("a1-u01-l1"),listen=L.describe(a.core.exercises[7],a.overlay.exercises[7]);
 assert.equal(L.cue(listen),"");assert(L.feedback(listen,[listen.audio]).text.includes(listen.translation));
});

vm.runInContext(fs.readFileSync(new URL("../../belajar/study.js",import.meta.url),"utf8"),ctx);
const S=ctx.SiapStudy;
test("all objective localized exercises are reviewable using original descriptors",()=>{
 const s=S.empty(),now=1e12,types=new Set();let total=0,self=0;
 for(const {core:l,overlay:t} of L.lessons.values())for(let i=0;i<l.exercises.length;i++){
  const key="localized:"+l.id+":"+i,d=L.describe(l.exercises[i],t.exercises[i]),q=L.reviewQuestion(key);
  if(d.self){assert.equal(q,null);self++;continue;}
  total++;types.add(d.kind);assert(q);assert.equal(q.desc.kind,d.kind);
  const v=d.parts.map(p=>p.kind==="line"?null:p.kind==="text"?p.answers[0]:Array.from(p.answers));
  assert(L.answered(q.desc,v));assert(L.feedback(q.desc,v).ok);
  S.recordAnswer(s,"localized:"+l.id,i,null,false,now);
  assert.equal(s.mistakes[key].kind,"localized");assert.equal(S.revisit(s,key,v,now),null);
  assert.equal(S.revisit(s,key,[],now+600000),null);assert.equal(s.mistakes[key].streak,0);
  assert.equal(S.revisit(s,key,v,now+600000),true);
  assert.equal(S.revisit(s,key,v,now+600001),null);
  assert.equal(S.revisit(s,key,v,now+600000+86400000),true);
  assert.equal(s.mistakes[key].streak,2);
 }
 assert.equal(total+self,1358);assert.equal(types.size,11);assert(Object.keys(s.mistakes).length<=400);
});
test("localized mistakes restore from validated source references and retain old quiz backups",()=>{
 const key="localized:a1-u02-l1:4",s=S.empty(),now=1e12;
 S.recordAnswer(s,"localized:a1-u02-l1",4,null,false,now);
 S.recordAnswer(s,"localized:a1-u02-l1",4,null,true,now+1);
 assert.equal(s.mistakes[key].streak,0);
 const old={q:"Question",opts:["A","B"],a:0,why:"Explanation",wrong:2,streak:1,due:now};
 const raw=JSON.parse(JSON.stringify(s));raw.mistakes["lesson:a1:0"]=old;
 raw.mistakes["localized:a1-u01-l1:0"]=old;
 raw.mistakes["localized:a1-u01-l1:8"]={kind:"localized",wrong:2,streak:0,due:now};
 raw.mistakes["localized:fake:0"]={kind:"localized",wrong:1,due:now};
 const out=S.restore(raw);
 assert.equal(out.mistakes[key].kind,"localized");assert.equal(out.mistakes["localized:a1-u01-l1:0"].kind,"localized");
 assert.equal(out.mistakes["localized:a1-u01-l1:0"].wrong,2);
 assert.equal(out.mistakes["lesson:a1:0"].q,"Question");
 assert(!out.mistakes["localized:fake:0"]);assert(!out.mistakes["localized:a1-u01-l1:8"]);
 assert.equal(S.revisit(out,key,["Ich","er"],now+600000),false);
 assert.equal(out.mistakes[key].wrong,2);
});

test("German keyboard alternatives are directional, limited to reference characters, and preserve strict exercises",()=>{
 const m=L.answerMatch;
 for(const [reference,submitted] of [["heiße","heisse"],["heißt","heisst"],["heißen","heissen"],["Mädchen","Maedchen"],["schön","schoen"],["müssen","muessen"],["Grüße","Grü sse".replace(" ","")],["Grüße","Gruesse"],["Übung","Uebung"]]){
  assert.equal(m(reference,submitted),"keyboard",reference);
  assert.equal(m(reference,submitted,true),"",reference+" strict");
  assert.equal(m(reference,reference,true),"exact");
 }
 for(const [reference,submitted] of [["heiße","heise"],["heißt","heist"],["schön","schon"],["Mädchen","Madchen"],["müssen","mussen"],["reisen","reißen"],["Masse","Maße"],["heissen","heißen"],["schon","schön"],["schön","schoenn"],["heißen",""]])assert.equal(m(reference,submitted),"",reference+" vs "+submitted);
 assert.equal(m("grün","gru\u0308n"),"exact");
 assert.equal(m("Straße","STRAẞE"),"exact");
 assert.equal(m("  grüßen. ","GRUESSEN!"),"keyboard");
 const dictation=L.describe({t:"listen",it:"Ich heiße Anna."},{tr:"Nama saya Anna."});
 assert(dictation.parts[0].strict);
 assert(!L.grade(dictation.parts[0],"Ich heisse Anna."));
 assert(L.grade(dictation.parts[0],"Ich heiße Anna."));
 const spelling=L.describe({t:"fill",a:["schön"]},{q:"Tulis ejaan yang tepat."});
 assert(spelling.parts[0].strict);
 assert(!L.grade(spelling.parts[0],"schoen"));
});

test("the six heißen conjugation fields accept keyboard equivalents with German reference feedback",()=>{
 const lesson=L.lessons.get("a1-u01-l1");
 const d=L.describe(lesson.core.exercises[2],lesson.overlay.exercises[2]);
 assert.equal(d.kind,"conj");
 assert.equal(d.parts.length,6);
 const values=["heisse","heisst","heisst","heissen","heisst","heissen"];
 const result=L.feedback(d,values);
 assert(result.ok);
 assert(result.parts.every(p=>p.keyboard&&!p.casing));
 assert.match(result.text,/Alternatif keyboard diterima/);
 assert.match(result.text,/Ejaan rujukan: heiße/);
 assert(!L.feedback(d,["heise","heist","heist","heisen","heist","heisen"]).ok);
 const exact=L.feedback(d,d.parts.map(p=>p.answers[0]));
 assert(exact.ok&&exact.parts.every(p=>!p.keyboard));
});
