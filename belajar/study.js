/* Siap Ausbildung, MIT; uses the upstream FSRS-6 scheduler unchanged. */
(function(global){
"use strict";
const levels=["A1","A2","B1","B2"],units=levels.flatMap(level=>global.SIAP_COURSES?.[level]||[]);
const courseLessons=new Map(),cards=new Map();
for(const u of units)for(const l of u.lessons){courseLessons.set(l.id,{...l,unit:u});l.vocab.forEach((v,i)=>cards.set(l.id+":"+i,{...v,key:l.id+":"+i,level:u.level,lesson:l.id}));}
const DAY=86400000;
const keyOK=k=>typeof k==="string"&&/^[a-z0-9:-]{1,160}$/.test(k);
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
const finite=(v,min,max)=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max;
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const safeText=(v,max)=>typeof v==="string"?v.slice(0,max):"";
const dayKey=(t=Date.now())=>{const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
const empty=()=>({deck:{},mistakes:{},days:{},goal:10,lastLesson:""});
const localizedQuestion=key=>global.SiapLocalized?.reviewQuestion(key)||null;
const legacyQuestion=q=>q&&typeof q.q==="string"&&Array.isArray(q.opts)&&q.opts.length>=2&&q.opts.length<=12&&q.opts.every(o=>typeof o==="string")&&integer(q.a,0,q.opts.length-1);
const legacyFields=q=>({q:safeText(q.q,2000),opts:q.opts.map(o=>safeText(o,800)),a:q.a,why:safeText(q.why,2400)});
const scheduleFields=(v,now)=>({wrong:integer(v.wrong,1,1e8)?v.wrong:1,streak:integer(v.streak,0,2)?v.streak:0,due:finite(v.due,0,8.64e15)?v.due:now});
function validSchedule(s){
 if(!s||!["learning","review","relearning"].includes(s.st)||!finite(s.s,.001,1e9)||!finite(s.d,1,10)||!finite(s.last,0,8.64e15)||!finite(s.due,s.last,8.64e15))return false;
 return s.st==="review"?s.step===null:s.st==="learning"?integer(s.step,0,1):s.step===0;
}
function restore(raw){
 const x=obj(raw),out=empty(),now=Date.now();
 if([5,10,20,30].includes(x.goal))out.goal=x.goal;
 if(courseLessons.has(x.lastLesson))out.lastLesson=x.lastLesson;
 for(const [k,v] of Object.entries(obj(x.deck))){if(!cards.has(k)||!v||typeof v!=="object")continue;
 const times=integer(v.times,0,1e8)?v.times:0;
 out.deck[k]=validSchedule(v.schedule)?{schedule:{st:v.schedule.st,step:v.schedule.step,s:v.schedule.s,d:v.schedule.d,due:v.schedule.due,last:v.schedule.last},times}: {schedule:null,times:0};}
 for(const [k,v] of Object.entries(obj(x.mistakes)).slice(0,400)){
  if(!keyOK(k)||!v||typeof v!=="object")continue;
  const ref=localizedQuestion(k);
  if(ref&&(v.kind==="localized"||legacyQuestion(v)))out.mistakes[k]={kind:"localized",...scheduleFields(v,now)};
  else if(!k.startsWith("localized:")&&legacyQuestion(v))out.mistakes[k]={...legacyFields(v),...scheduleFields(v,now)};
 }
 for(const [k,v] of Object.entries(obj(x.days)).sort(([a],[b])=>b.localeCompare(a)).slice(0,90))if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&integer(v,0,1e7))out.days[k]=v;
 return out;
}
function add(s,key){if(!cards.has(key)||Object.hasOwn(s.deck,key))return false;s.deck[key]={schedule:null,times:0};return true;}
function due(s,now=Date.now()){return Object.keys(s.deck).filter(k=>cards.has(k)&&(!s.deck[k].schedule||s.deck[k].schedule.due<=now)).sort((a,b)=>(s.deck[a].schedule?.due||0)-(s.deck[b].schedule?.due||0));}
function tick(s,now=Date.now()){const k=dayKey(now);s.days[k]=Math.min(1e7,(s.days[k]||0)+1);for(const d of Object.keys(s.days).sort().slice(0,-90))delete s.days[d];}
function rate(s,k,g,now=Date.now()){
 if(!cards.has(k)||!Object.hasOwn(s.deck,k)||!integer(g,1,4))return false;
 const old=s.deck[k];if(old.schedule&&old.schedule.due>now)return false;
 const t=Math.max(now,old.schedule?.last||0);
 const next=global.Fsrs.powtorz(old.schedule,g,t);
 if(!validSchedule(next))throw Error("FSRS schedule invalid");
 s.deck[k]={schedule:next,times:Math.min(1e8,old.times+1)};tick(s,t);return true;
}
function recordAnswer(s,id,i,q,correct,now=Date.now()){
 tick(s,now);const key=id+":"+i;if(!keyOK(key))return;
 const ref=localizedQuestion(key);
 if(!ref&&(key.startsWith("localized:")||!legacyQuestion(q)))return;
 const old=s.mistakes[key];
 if(correct){if(old&&old.streak<2&&old.due<=now){old.streak++;old.due=now+DAY;}return;}
 if(!old&&Object.keys(s.mistakes).length>=400){const keys=Object.keys(s.mistakes).sort((a,b)=>s.mistakes[b].streak-s.mistakes[a].streak||s.mistakes[a].due-s.mistakes[b].due);delete s.mistakes[keys[0]];}
 const question=ref?{kind:"localized"}:legacyFields(q);
 s.mistakes[key]={...question,wrong:Math.min(1e8,(old?.wrong||0)+1),streak:0,due:now+10*60000};
}
function revisit(s,key,answer,now=Date.now()){
 const m=s.mistakes[key];if(!m||m.streak>=2||m.due>now)return null;
 let ok;
 if(m.kind==="localized"){
  const ref=localizedQuestion(key);if(!ref||!global.SiapLocalized.answered(ref.desc,answer))return null;
  ok=global.SiapLocalized.feedback(ref.desc,answer).ok;
 }else{if(!integer(answer,0,m.opts.length-1))return null;ok=answer===m.a;}
 tick(s,now);m.streak=ok?Math.min(2,m.streak+1):0;if(!ok)m.wrong=Math.min(1e8,m.wrong+1);m.due=now+(ok?DAY:10*60000);return ok;
}
function stats(s,now=Date.now()){return {saved:Object.keys(s.deck).length,due:due(s,now).length,mistakes:Object.values(s.mistakes).filter(m=>m.streak<2).length,mistakesDue:Object.values(s.mistakes).filter(m=>m.streak<2&&m.due<=now).length,today:s.days[dayKey(now)]||0,goal:s.goal,total:cards.size};}
function create(ctx){
 const {views,vocabBack,root,esc,listen,back,title,tabs,save,go,rerender}=ctx;
 const state=()=>ctx.getState(),s=()=>state().study;
 let queue=[],revealed=false,reviewed=0,sessionSize=0,query="",mistakeFeedback=null,reviewDirection="de";
 const dateLabel=t=>new Date(t).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"});
 const link=(page,label,cls="secondary",id="")=>`<button class="${cls}" data-open="${page}"${id?` data-id="${esc(id)}"`:""}>${esc(label)}</button>`;
 const flash=(key)=>`<button class="secondary study-add" data-study-add="${esc(key)}" ${Object.hasOwn(s().deck,key)?"disabled":""}>${Object.hasOwn(s().deck,key)?"Tersimpan":"+ Kartu"}</button>`;
 const summary=()=>{const a=stats(s());return `<div class="study-overview"><div class="study-head"><div><span class="study-kicker">TARGET HARI INI</span><h2>${a.today} / ${a.goal} aktivitas</h2></div><span class="study-pill">${a.today>=a.goal?"Tercapai":"Belajar rutin"}</span></div><progress aria-label="Target aktivitas harian" value="${Math.min(a.today,a.goal)}" max="${a.goal}"></progress><div class="study-actions">${link("today","Belajar hari ini","primary")}${link("review",`Ulangi · ${a.due}`)}</div><div class="study-actions">${link("course","Kurikulum & kosakata")}${link("mistakes",`Kesalahan · ${a.mistakes}`)}</div></div>`;};
 function renderCourse(vocabulary=false){
  const {heading,entry,hero,columns,meter,empty,icon,dashboard}=views;
  const lv=state().level,list=units.filter(u=>u.level===lv),d=dashboard(lv);
  const sourceLevel=global.SIAP_SOURCE.strings["level:"+lv];
  const search=`<section class="card course-search">${heading("Cari materi","search","blue")}<label for="courseSearch">Judul pelajaran atau kosakata</label><input id="courseSearch" type="search" placeholder="Misalnya Bahnhof atau stasiun" value="${esc(query)}"></section>`;
  const levelsCard=`<section class="card levelcard"><div class="section"><h2>Level belajar</h2><button type="button" class="textlink mobile-search" data-jump="courseSearch">${icon("search")}Cari materi</button></div>${tabs()}</section>`;
  const intro=(global.SIAP_LESSONS||[]).filter(l=>l.level===lv);
  const introHTML=`<details class="card"><summary>Materi pengantar ${lv} · ${intro.length} topik ringkas</summary><div class="stack">${intro.map(l=>entry("lesson",l.title,"Materi pengantar","book","blue",l.id)).join("")}</div></details>`;
  const items=list.map(u=>{
   const summary=d.summaries.find(x=>x.unit.id===u.id),unitNo=Number(u.id.split("-u")[1]);
   const selected=summary?.unit.lessons.some(l=>l.id===d.next?.id);
   const unitEntry=vocabulary||!summary?"":`<button type="button" class="entry unit-card${selected?" selected":""}" data-open="localizedunit" data-id="${esc(u.id)}"><span class="num">${unitNo}</span><span class="grow"><strong>${esc(global.SIAP_SOURCE.strings["unit:"+u.id].title)}</strong><small>${summary.done}/${summary.unit.lessons.length} pelajaran mencapai target · ${summary.test?.passed?"Evaluasi tercapai":"Evaluasi akhir unit"}</small></span>${icon("arrow")}</button>`;
   const lessonEntries=u.lessons.map(l=>{
    const n=l.vocab.filter((_,i)=>Object.hasOwn(s().deck,l.id+":"+i)).length;
    return `<div class="course-lesson" data-course-lesson="${esc(l.id)}">${entry("vocab",l.title,n+"/"+l.vocab.length+" kartu disimpan","cards","green",l.id)}</div>`;
   }).join("");
   const words=`<details class="course-words${vocabulary?" card":""}"${vocabulary?"":" hidden"}><summary>${vocabulary?esc(u.title):"Kosakata unit "+unitNo}</summary><div class="stack">${lessonEntries}</div></details>`;
   return `<article class="course-unit" data-unit="${esc(u.id)}">${unitEntry}${words}</article>`;
  }).join("");
  const context=`<section class="card">${heading("Progres level","chart")}${meter(d.done,d.total,"Pelajaran mencapai target")}${link("progress","Lihat progres")}</section>`;
  const body=(vocabulary?"":hero(sourceLevel?.name||lv,sourceLevel?.desc?.split(". ")[0]||"",lv+" · "+d.summaries.length+" unit · "+d.total+" pelajaran"))+levelsCard+
   `<h2>${vocabulary?"Daftar kosakata":"Daftar unit "+lv}</h2><div class="stack" id="courseList">${items}</div><div id="courseEmpty" hidden>${empty("Tidak ada hasil pencarian","Coba kata lain atau pilih level berbeda.")}<button type="button" class="secondary wide" data-course-clear="1">Lihat seluruh ${vocabulary?"kosakata":"unit"}</button></div>`+
   (vocabulary?"":introHTML+entry("vocabulary","Kosakata","Daftar kata sesuai level","cards"));
  root.innerHTML=title((vocabulary?"Kosakata ":"Kurikulum ")+lv,vocabulary?"Pilih daftar kata yang ingin disimpan atau didengarkan.":"Pilih unit dan pelajaran yang ingin dipelajari.",vocabulary?"Ruang latihan":"Jalur belajar")+
   columns(body,context+search+entry("placement","Tes penempatan","Belum yakin memilih level?","target","purple"));
  filter(query);
 }
 function filter(value){
  query=String(value||"").slice(0,160);
  const needle=query.trim().toLocaleLowerCase("id-ID"),vocabulary=root.dataset.view==="vocabulary";
  for(const el of root.querySelectorAll("[data-course-lesson]")){
   const l=courseLessons.get(el.dataset.courseLesson);
   el.hidden=!!needle&&![l.title,l.deTitle,...l.vocab.flatMap(v=>[v.de,v.id])].join(" ").toLocaleLowerCase("id-ID").includes(needle);
  }
  let count=0;
  for(const unit of root.querySelectorAll(".course-unit")){
   const words=unit.querySelector(".course-words");
   const title=unit.querySelector("strong")?.textContent||"";
   const wordMatch=!!words.querySelector(".course-lesson:not([hidden])");
   unit.hidden=!!needle&&!title.toLocaleLowerCase("id-ID").includes(needle)&&!wordMatch;
   if(!unit.hidden)count++;
   words.hidden=!vocabulary&&!(needle&&wordMatch);
   if(needle&&wordMatch)words.open=true;
  }
  const empty=root.querySelector("#courseEmpty");
  if(empty){
   empty.hidden=count!==0;
   root.dataset.noResults=String(count===0);
  }
 }
 function renderVocab(id){
  const l=courseLessons.get(id);if(!l){go("vocabulary");return;}
  s().lastLesson=id;save();
  const n=l.vocab.filter((_,i)=>Object.hasOwn(s().deck,id+":"+i)).length;
  root.innerHTML=vocabBack()+title(l.title,l.unit.level+" · "+l.unit.title)+`<section class="card"><h2 lang="de">${esc(l.deTitle)}</h2><p>${n}/${l.vocab.length} kosakata tersimpan sebagai kartu.</p><div class="study-actions"><button class="primary" data-study-all="${id}" ${n===l.vocab.length?"disabled":""}>${n===l.vocab.length?"Semua tersimpan":"Simpan semua kartu"}</button>${link("review","Mulai ulangi")}</div></section>`+l.vocab.map((v,i)=>`<article class="card vocab-row"><div><strong lang="de">${esc(v.de)}</strong><p>${esc(v.id)}</p>${v.plural?`<small>Bentuk jamak: <span lang="de">${esc(v.plural)}</span></small>`:""}${v.example?`<p lang="de" class="small">${esc(v.example)}</p>`:""}</div><div class="row">${listen(v.de)}${flash(id+":"+i)}</div></article>`).join("")+`<section class="card"><h2>Materi asli</h2><p>Untuk teori, dialog dan latihan asli, buka pelajaran sumber. Bahasa penjelasan masih mengikuti pengaturan kursus asli, dan progresnya terpisah.</p>${global.SiapLocalized?.available(id)?link("detail","Pelajaran Indonesia","primary",id):""}<a class="button secondary" href="../index.html#/lezione?id=${esc(id)}">Buka pelajaran asli</a></section><p class="source">Deutsch lernen, Andrea Bonacci. Adaptasi kosakata CC BY-SA 4.0.</p>`;
 }
 function renderReview(){
  const a=stats(s()),next=Object.values(s().deck).map(d=>d.schedule?.due).filter(t=>t>Date.now()).sort((a,b)=>a-b)[0];
  if(!a.saved){
   root.innerHTML=back("practice")+title("Belum ada kartu review","Simpan kosakata dari daftar pelajaran.","Review belajar")+views.empty("Mulai kartu pertamamu","Pilih kosakata, simpan sebagai kartu, lalu ulangi dengan flashcard.")+link("vocabulary","Buka kosakata","primary orange wide");
   return;
  }
  root.innerHTML=back("practice")+title("Ulangi kosakata","Jadwal mengikuti penilaianmu sendiri.","Review belajar")+views.hero("Ingat lebih lama","Balik kartu dan nilai seberapa baik kamu mengingatnya.","Flashcard")+`<div class="stats"><div class="stat"><strong>${a.saved}</strong>Kartu tersimpan</div><div class="stat"><strong>${a.due}</strong>Siap diulang</div></div><section class="card"><h2>Latihan aktif</h2><p>Ingat arti atau kata Jerman sebelum membalik kartu. Pilih tingkat kesulitan sesuai ingatanmu.</p><div class="study-actions"><button class="primary" data-study-start="de" ${!a.due?"disabled":""}>Jerman → Indonesia</button><button class="secondary" data-study-start="id" ${!a.due?"disabled":""}>Indonesia → Jerman</button></div>${!a.due?`<p class="muted">${a.saved?`Tidak ada kartu jatuh tempo.${next?` Berikutnya: ${esc(dateLabel(next))}.`:""}`:"Simpan kosakata dari daftar pelajaran untuk memulai."}</p>`:""}</section>${link("vocabulary","Tambah kosakata")}`;
 }
 function renderCard(){
  while(queue.length&&!Object.hasOwn(s().deck,queue[0]))queue.shift();
  if(!queue.length){root.innerHTML=back("review")+title("Sesi selesai")+`<section class="hero scorehero"><h2>${reviewed} kartu dilatih</h2><p>Jadwal berikutnya tersimpan. Kamu tidak perlu menebak kapan harus mengulang.</p>${link("review","Kembali ke pengulangan","primary")}</section>`;return;}
  const c=cards.get(queue[0]);if(!c){queue.shift();renderCard();return;}
  const isDe=reviewDirection==="de";
  root.innerHTML=back("review")+title("Flashcard",`${reviewed+1} / ${sessionSize} · ${c.level}`)+`<progress value="${reviewed}" max="${sessionSize||1}"></progress><section class="card flash-face"><small>${isDe?"Apa artinya?":"Apa bahasa Jermannya?"}</small><h2 ${isDe?'lang="de"':""}>${esc(isDe?c.de:c.id)}</h2>${isDe?listen(c.de):""}${revealed?`<div class="flash-answer"><small>Jawaban</small><h2 ${!isDe?'lang="de"':""}>${esc(isDe?c.id:c.de)}</h2>${!isDe?listen(c.de):""}${c.plural?`<p>Bentuk jamak: ${esc(c.plural)}</p>`:""}</div>`:'<button class="primary orange wide" data-study-reveal="1">Tampilkan jawaban</button>'}</section>${revealed?`<p class="muted">Seberapa baik kamu mengingat?</p><div class="study-grades">${[[1,"Lupa"],[2,"Sulit"],[3,"Ingat"],[4,"Mudah"]].map(([g,label])=>`<button class="${g===3?"primary":"secondary"}" data-study-grade="${g}">${label}</button>`).join("")}</div>`:""}`;
 }
 function renderMistakes(){
  const entries=Object.entries(s().mistakes).filter(([,v])=>v.streak<2).sort((a,b)=>a[1].due-b[1].due),now=Date.now(),done=Object.values(s().mistakes).filter(m=>m.streak===2).length;
  root.innerHTML=back("practice")+title("Catatan kesalahan","Kesalahan dari seluruh latihan objektif pelajaran Indonesia dan kuis pilihan tunggal dicatat otomatis. Berbicara mandiri tidak dinilai otomatis.")+`<div class="stats"><div class="stat"><strong>${entries.length}</strong>Perlu diperkuat</div><div class="stat"><strong>${done}</strong>Dikuasai ulang</div></div>${entries.length?"":views.empty("Belum ada kesalahan aktif","Kerjakan latihan untuk membangun catatan.")}${entries.map(([key,m])=>`<article class="card item"><div><b>${esc(m.kind==="localized"?(localizedQuestion(key)?.title||"Pelajaran")+" · Latihan "+((localizedQuestion(key)?.index??0)+1):m.q)}</b><br><small>${m.wrong} kali salah · ${m.streak}/2 benar berurutan</small><br><small>${m.due<=now?"Siap diulang":"Berikutnya "+esc(dateLabel(m.due))}</small></div><button data-open="mistake" data-id="${esc(key)}" ${m.due>now?"disabled":""}>Ulangi</button></article>`).join("")}<p class="muted">Kesalahan diulang setelah 10 menit; jawaban benar berikutnya dijadwalkan satu hari kemudian. Dua jawaban benar berurutan menandai materi dikuasai ulang.</p>`;
 }
 function renderMistake(key){
  const m=s().mistakes[key];if(!m){go("mistakes");return;}
  if(m.kind==="localized"){
   const ref=localizedQuestion(key);if(!ref){go("mistakes");return;}
   if(mistakeFeedback?.key===key){
    root.innerHTML=back("mistakes")+title(mistakeFeedback.ok?"Benar!":"Belum tepat",ref.title)+`<section class="card"><p class="loc-feedback" role="status">${esc(mistakeFeedback.text)}</p><p>${m.streak===2?"Dikuasai ulang.":"Dijadwalkan kembali: "+esc(dateLabel(m.due))}</p>${link("mistakes","Kembali ke catatan","primary")}</section>`;return;
   }
   if(m.due>Date.now()||m.streak>=2){go("mistakes");return;}
   root.innerHTML=back("mistakes")+title("Perbaiki kesalahan",ref.title)+global.SiapLocalized.reviewHTML(ref,key,esc,listen);return;
  }
  if(mistakeFeedback?.key===key){root.innerHTML=back("mistakes")+title(mistakeFeedback.ok?"Benar!":"Belum tepat")+`<section class="card"><p>${esc(m.q)}</p><h2>Jawaban: ${esc(m.opts[m.a])}</h2><p>${esc(m.why)}</p><p>${m.streak===2?"Dikuasai ulang.":"Dijadwalkan kembali: "+esc(dateLabel(m.due))}</p>${link("mistakes","Kembali ke catatan","primary")}</section>`;return;}
  if(m.due>Date.now()||m.streak>=2){go("mistakes");return;}
  const opts=m.opts.map((text,i)=>({text,i}));for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
  root.innerHTML=back("mistakes")+title("Perbaiki kesalahan")+`<section class="card"><h2>${esc(m.q)}</h2><div class="stack">${opts.map(o=>`<button class="option" data-study-mistake="${esc(key)}" data-study-choice="${o.i}">${esc(o.text)}</button>`).join("")}</div></section>`;
 }
 function renderToday(){
  const a=stats(s()),next=courseLessons.get(s().lastLesson),first=units.find(u=>u.level===state().level)?.lessons[0];
  root.innerHTML=back("practice")+title("Belajar hari ini","Kebiasaan kecil setiap hari lebih baik daripada mengejar angka level.")+summary()+`<section class="card"><h2>Atur target harian</h2><p>Target dihitung dari jawaban kuis, pengulangan kartu dan latihan kesalahan.</p><div class="row">${[5,10,20,30].map(n=>`<button class="${n===a.goal?"primary":"secondary"}" data-study-goal="${n}" aria-pressed="${n===a.goal}">${n}</button>`).join("")}</div></section><section class="card"><h2>Langkah berikutnya</h2>${a.mistakesDue?link("mistakes",`Perbaiki ${a.mistakesDue} kesalahan`,"primary"):""}${a.due?link("review",`Ulangi ${a.due} kartu`,"primary"):""}<p>${next?"Lanjutkan: "+esc(next.title):"Mulai dengan daftar kosakata "+state().level+"."}</p>${next||first?link("vocab","Lanjutkan kosakata","secondary",(next||first).id):""}</section>`;
 }
 function render(page,id){if(page!=="mistake")mistakeFeedback=null;if(page==="course"||page==="vocabulary")renderCourse(page==="vocabulary");else if(page==="vocab")renderVocab(id);else if(page==="review")renderReview();else if(page==="flashcard")renderCard();else if(page==="mistakes")renderMistakes();else if(page==="mistake")renderMistake(id);else if(page==="today")renderToday();}
 function handle(b){
  const d=b.dataset;
  if(d.courseClear){const input=root.querySelector("#courseSearch");input.value="";filter("");input.focus();return true;}
  if(d.studyAdd){if(add(s(),d.studyAdd)){save();rerender();}return true;}
  if(d.studyAll){const l=courseLessons.get(d.studyAll);if(l){l.vocab.forEach((_,i)=>add(s(),l.id+":"+i));save();rerender();}return true;}
  if(d.studyStart){queue=due(s()).slice(0,20);reviewed=0;sessionSize=queue.length;revealed=false;reviewDirection=d.studyStart==="id"?"id":"de";go("flashcard");return true;}
  if(d.studyReveal){revealed=true;rerender();root.querySelector("[data-study-grade]")?.focus({preventScroll:true});return true;}
  if(d.studyGrade){if(revealed&&queue.length){if(rate(s(),queue[0],Number(d.studyGrade))){save();reviewed++;}queue.shift();revealed=false;rerender();root.focus({preventScroll:true});}return true;}
  if(d.studyGoal){const n=Number(d.studyGoal);if([5,10,20,30].includes(n)){s().goal=n;save();rerender();}return true;}
  if(d.studyLocalized){
   const key=d.studyLocalized,ref=localizedQuestion(key),node=b.closest("[data-loc-ex]");
   if(!ref||!node)return true;
   const values=global.SiapLocalized.readValues(ref.desc,node);
   if(!values){node.querySelector(".loc-feedback").textContent="Lengkapi semua jawaban terlebih dahulu.";return true;}
   const ok=revisit(s(),key,values);
   if(ok!==null){save();mistakeFeedback={key,ok,text:global.SiapLocalized.feedback(ref.desc,values).text};rerender();}return true;
  }
  if(d.studyMistake){const ok=revisit(s(),d.studyMistake,Number(d.studyChoice));if(ok!==null){save();mistakeFeedback={key:d.studyMistake,ok};rerender();}return true;}
  return false;
 }
 return {supports:p=>["course","vocabulary","vocab","review","flashcard","mistakes","mistake","today"].includes(p),render,handle,summary,filter,record:(id,i,q,correct)=>{recordAnswer(s(),id,i,q,correct);save();}};
}
global.SiapStudy={empty,restore,add,due,rate,recordAnswer,revisit,stats,create,courseLessons,cards};
})(window);
