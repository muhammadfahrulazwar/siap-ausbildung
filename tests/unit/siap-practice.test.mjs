import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const name of ["bridge.js","practice-data.js","practice.js","localized.js"])vm.runInContext(fs.readFileSync(new URL("../../belajar/"+name,import.meta.url),"utf8"),ctx,{filename:name});
const P=ctx.SiapPractice,D=ctx.SIAP_PRACTICE_DATA;
test("placement coverage and conservative recommendation",()=>{assert.equal(Object.values(D.placement).flat().length,24);assert.equal(P.evaluate({}).level,"A1");assert.equal(P.recommend({A1:5,A2:4,B1:6,B2:6}),"A2");const a={};for(const l of Object.keys(D.placement))for(let i=0;i<6;i++)a[l+":"+i]=0;assert.equal(P.evaluate(a).level,"B2");});
test("practice backup validates score ranges and rubric keys",()=>{assert.equal(P.restore({placement:{scores:{A1:9}}}).placement,null);const s=P.restore({checks:{"job:interview":[true,1,false,true,true],fake:[true]}});assert.equal(s.checks["job:interview"].filter(Boolean).length,2);assert(!s.checks.fake);});
test("exam and scenarios contain substantive tasks",()=>{assert.equal(D.scenarios.length,18);for(const k of ["reading","listening"]){assert.equal(D.exam[k].texts.length,2);assert.equal(D.exam[k].questions.length,6);}for(const k of ["writing","speaking"])assert.equal(D.exam[k].tasks.length,2);for(const q of [...Object.values(D.placement).flat(),...D.exam.reading.questions,...D.exam.listening.questions]){assert.equal(new Set(q.opts).size,3);assert(q.opts[q.a]&&q.why);}});

test("Ausbildung tracks cover all scenarios with substantive bilingual tasks and 72 objective questions",()=>{
 assert.equal(D.jobTracks.length,4);
 assert.equal(new Set(D.jobTracks.map(t=>t.id)).size,4);
 assert.equal(new Set(D.scenarios.map(t=>t.id)).size,18);
 assert.equal(D.scenarios.reduce((n,t)=>n+t.questions.length,0),72);
 for(const g of D.jobTracks)assert(D.scenarios.some(t=>t.track===g.id));
 for(const t of D.scenarios){
  assert(D.jobTracks.some(g=>g.id===t.track));
  assert.equal(t.lines.length,4);assert(t.lines.every(p=>p.length===2&&p.every(v=>typeof v==="string"&&v.trim())));
  assert.equal(t.checks.length,4);assert.equal(t.questions.length,4);assert(t.model.length>80&&t.meaning.length>60&&t.task.length>40);
  assert(t.tips.length>=2&&t.tips.every(v=>v.trim()));
  for(const q of t.questions){assert.equal(q.opts.length,3);assert.equal(new Set(q.opts).size,3);assert(Number.isInteger(q.a)&&q.opts[q.a]&&q.why);}
 }
 for(const id of ["cv","cover-letter","interview","contract","office"])assert(D.scenarios.some(t=>t.id===id));
});
test("job progress requires a matching quiz score and all four self-checks; old backups still restore",()=>{
 const t=D.scenarios.find(t=>t.id==="cv"),s={practice:P.empty(),scores:{}};
 assert.equal(P.jobProgress(s,t).complete,false);
 s.practice.checks["job:cv"]=[true,true,true,true];assert.equal(P.jobProgress(s,t).complete,false);
 s.scores["jobquiz:cv"]={hit:3,total:4};assert.equal(P.jobProgress(s,t).complete,true);
 s.scores["jobquiz:cv"]={hit:2,total:4};assert.equal(P.jobProgress(s,t).complete,false);
 s.scores["jobquiz:cv"]={hit:3,total:5};assert.equal(P.jobProgress(s,t).hit,null);
 s.scores["jobquiz:cv"]={hit:4,total:4};s.practice.checks["job:cv"]=[true,true,true,false];assert.equal(P.jobProgress(s,t).complete,false);
 assert.equal(P.restore({checks:{"job:cv":[true,true,1,false],"job:interview":[true],unknown:[true]}}).checks["job:cv"].filter(Boolean).length,2);
});
test("all vocational pages render and mount their own quiz",()=>{
 const root={innerHTML:""},state={practice:P.empty(),scores:{},drafts:{}},calls=[];
 const ui=P.create({root,esc:String,listen:()=>"<button>Dengar</button>",back:()=>"",title:String,notice:String,save:()=>{},go:()=>{throw Error("unexpected navigation")},rerender:()=>{},mountQuiz:(id,qs)=>calls.push([id,qs.length]),getState:()=>state});
 ui.render("ausbildung");assert.equal((root.innerHTML.match(/data-job-summary=/g)||[]).length,18);
 for(const t of D.scenarios){ui.render("job",t.id);assert(root.innerHTML.includes('data-draft="practice:job:'+t.id+'"'));assert(root.innerHTML.includes('id="quiz"'));assert(root.innerHTML.includes("Makna dan struktur:"));assert.equal((root.innerHTML.match(/data-german-target="practiceAnswer"/g)||[]).length,8);assert(root.innerHTML.includes('data-german-char="ß"'));}
 assert.equal(calls.length,18);assert(calls.every(([id,n])=>id.startsWith("jobquiz:")&&n===4));
});

test("five timed packs span A1–B2, cover all four skills and preserve balanced choices",()=>{
 assert.equal(D.examPacks.length,5);assert.equal(new Set(D.examPacks.map(p=>p.id)).size,5);
 assert.deepEqual(Array.from(new Set(D.examPacks.map(p=>p.level))),["A1","A2","B1","B2"]);
 let n=0;for(const p of D.examPacks){
  for(const k of ["reading","listening"]){const m=p[k];assert(m.seconds>=480);assert.equal(m.texts.length,2);assert.equal(m.questions.length,6);
   for(const [i,q] of m.questions.entries()){assert.equal(q.textIndex,Math.floor(i/3));assert.equal(new Set(q.opts).size,3);assert(q.opts[q.a]&&q.why);n++;}
   for(let a=0;a<3;a++)assert.equal(m.questions.filter(q=>q.a===a).length,2);
  }
  for(const k of ["writing","speaking"]){const t=p[k];assert(t.seconds>=60&&t.seconds<=3600);assert.equal(t.checks.length,5);assert(t.prompt&&t.model&&t.hint);}
 }
 assert.equal(n,60);
});
test("exam grading counts only valid answers and scores blanks as zero",()=>{
 const m=D.examPacks[0].reading,correct=m.questions.map(q=>q.a);
 const full=P.gradeExam(m.questions,correct);assert.equal(full.hit,6);assert.equal(full.answered,6);assert.equal(full.total,6);
 const partial=P.gradeExam(m.questions,[correct[0],null,-1,99,"1",undefined]);assert.equal(partial.hit,1);assert.equal(partial.answered,1);
 assert.equal(P.remainingSeconds(5000,3999),2);assert.equal(P.remainingSeconds(5000,4999),1);assert.equal(P.remainingSeconds(5000,5000),0);assert.equal(P.remainingSeconds(5000,9000),0);
});
test("exam backups validate references, choices and durations and keep rubric separate",()=>{
 const p=D.examPacks[0],key=p.id+":reading",answers=p.reading.questions.map(q=>q.a);
 const raw={examResults:{[key]:{answers,elapsed:42,timedOut:false,at:1},[p.id+":listening"]:{answers:[99,0,0,0,0,0],elapsed:1,timedOut:false,at:1},[p.id+":writing"]:{answers,elapsed:1,timedOut:false,at:1},fake:{answers,elapsed:1,timedOut:false,at:1}},checks:{["exam:"+p.id+":writing"]:[true,true,1,false,true]}};
 const restored=P.restore(raw);assert.equal(Object.keys(restored.examResults).length,1);
 const progress=P.examProgress({practice:restored},p);assert.equal(progress.objectiveDone,1);assert.equal(progress.results.reading.hit,6);assert.equal(progress.results.listening,null);assert.equal(progress.checks.writing,3);assert.equal(progress.openReviewed,0);
 raw.examResults[key].timedOut=true;assert.equal(Object.keys(P.restore(raw).examResults).length,0);
 raw.examResults[key].elapsed=p.reading.seconds;assert.equal(Object.keys(P.restore(raw).examResults).length,1);
 raw.examResults[key].elapsed=p.reading.seconds+1;assert.equal(Object.keys(P.restore(raw).examResults).length,0);
 assert.equal(Object.keys(P.restore({}).examResults).length,0);
});
test("all exam packs, introduction pages, and open task pages render without exposing answers before start",()=>{
 const root={innerHTML:""},state={practice:P.empty(),scores:{},drafts:{}},ui=P.create({root,esc:String,listen:()=>"<button>Audio</button>",back:()=>"",title:String,notice:String,save:()=>{},go:()=>{throw Error("unexpected navigation")},rerender:()=>{},mountQuiz:()=>{throw Error("unexpected quiz")},getState:()=>state});
 ui.render("examcenter");assert.equal((root.innerHTML.match(/data-exam-pack=/g)||[]).length,5);
 for(const p of D.examPacks){
  ui.render("exampack",p.id);assert.equal((root.innerHTML.match(/data-exam-skill=/g)||[]).length,4);
  for(const k of ["reading","listening"]){ui.render("examobjective",p.id+":"+k);assert(root.innerHTML.includes("data-exam-start"));assert(!root.innerHTML.includes(p[k].texts[0].body));assert(!root.innerHTML.includes("data-exam-review"));}
  for(const k of ["writing","speaking"]){ui.render("examtask",p.id+":"+k);assert(root.innerHTML.includes('data-draft="practice:exam:'+p.id+":"+k+'"'));assert(root.innerHTML.includes("data-practice-seconds"));assert.equal((root.innerHTML.match(/data-german-target="practiceAnswer"/g)||[]).length,8);assert(root.innerHTML.includes('data-german-char="ü"'));}
 }
});

test("exam presentation shuffle preserves every canonical answer index",()=>{
 for(let n=2;n<=12;n++){
  const out=P.shuffledIndices(n,()=>0);
  assert.equal(out.length,n);assert.deepEqual(Array.from(out).sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i));
  assert.notEqual(out.join(","),Array.from({length:n},(_,i)=>i).join(","));
 }
 assert.equal(P.shuffledIndices(3,()=>.999).join(","),"0,1,2");
 const m=D.examPacks[0].reading,order=P.shuffledIndices(3,()=>0);
 assert.equal(P.gradeExam(m.questions,m.questions.map(q=>order[order.indexOf(q.a)])).hit,6);
});
