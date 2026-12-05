import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const name of ["practice-data.js","practice.js"])vm.runInContext(fs.readFileSync(new URL("../../belajar/"+name,import.meta.url),"utf8"),ctx,{filename:name});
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
 for(const t of D.scenarios){ui.render("job",t.id);assert(root.innerHTML.includes('data-draft="practice:job:'+t.id+'"'));assert(root.innerHTML.includes('id="quiz"'));assert(root.innerHTML.includes("Makna dan struktur:"));}
 assert.equal(calls.length,18);assert(calls.every(([id,n])=>id.startsWith("jobquiz:")&&n===4));
});
