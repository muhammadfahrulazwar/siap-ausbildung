import fs from "node:fs";
import vm from "node:vm";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const ctx={};ctx.window=ctx;vm.createContext(ctx);
const run=path=>vm.runInContext(fs.readFileSync(resolve(root,path),"utf8"),ctx,{filename:path});
run("belajar/bridge.js");
for(const part of ["a1-01","a1-02","a1-03","a2-01","a2-02","b1-01","b2-01","b2-02","b2-03"])run("data/core/"+part+".js");
for(const file of fs.readdirSync(resolve(root,"localization/id/complete")).filter(x=>/^(a1|a2|b1|b2)-u\d\d\.js$/.test(x)).sort())run("localization/id/complete/"+file);
run("belajar/practice-data.js");run("assets/js/verbs-data.js");run("assets/js/verbs.js");run("belajar/localized.js");
const L=ctx.SiapLocalized,records=[];
const record=(id,level,kind,source,translation,reference)=>records.push({id,level,kind,source,translation,reference,status:"UNREVIEWED",reviewer:"",findings:"",suggestedCorrection:""});
for(const [id,{core:l,overlay:t}] of L.lessons){
 record(id,l.cefr,"lesson-context",{title:l.title,grammar:l.grammar,dialogue:l.dialogue,culture:l.culture},Object.fromEntries(Object.entries(t).filter(([k])=>k!=="exercises"&&k!=="vocab")),null);
 for(let i=0;i<l.exercises.length;i++){const x=l.exercises[i],d=L.describe(x,t.exercises[i]);record(id+":exercise:"+i,l.cefr,x.t,x,t.exercises[i],d.parts.filter(p=>p.kind!=="line").map(p=>({label:p.label,answers:p.kind==="text"?p.answers:p.answers.map(j=>p.opts[j])})));}
 for(let i=0;i<(l.vocab||[]).length;i++)record(id+":vocab:"+i,l.cefr,"vocab",l.vocab[i],t.vocab[i],null);
}
const D=ctx.SIAP_PRACTICE_DATA;
for(const t of D.scenarios)record("job:"+t.id,t.level,"vocational-module",t.model,t,t.questions.map(q=>q.opts[q.a]));
for(const p of D.examPacks)for(const k of ["reading","listening","writing","speaking"])record("exam:"+p.id+":"+k,p.level,"exam-module",p[k].texts||p[k].model,p[k],p[k].questions?.map(q=>q.opts[q.a])||null);
const counts={lessons:L.lessons.size,units:L.units.size,exercises:records.filter(r=>r.id.includes(":exercise:")).length,vocabulary:records.filter(r=>r.kind==="vocab").length,vocational:D.scenarios.length,examSkills:D.examPacks.length*4};
if(counts.lessons!==134||counts.units!==28||counts.exercises!==1358||counts.vocational!==18||counts.examSkills!==20)throw Error("Review inventory incomplete");
if(new Set(records.map(r=>r.id)).size!==records.length)throw Error("duplicate review IDs");
const dir=resolve(root,"reports");fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(resolve(dir,"siap-linguistic-review.json"),JSON.stringify({status:"UNREVIEWED",counts,instructions:"Independent bilingual reviewer must verify accuracy, idiomatic German and Indonesian, difficulty, reference alignment, examples and accepted alternatives. All records start UNREVIEWED.",records},null,2));
console.log("SIAP_REVIEW_INVENTORY "+JSON.stringify(counts));
