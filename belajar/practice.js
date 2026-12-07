/* Siap Ausbildung practice controller, MIT. */
(function(global){
"use strict";
const D=global.SIAP_PRACTICE_DATA,levels=["A1","A2","B1","B2"];
const tasks=new Map([...D.scenarios.map(t=>["job:"+t.id,t]),...["writing","speaking"].flatMap(k=>D.exam[k].tasks.map(t=>["b2:"+t.id,t]))]);
const objectiveKinds=["reading","listening"],openKinds=["writing","speaking"];
const skillNames={reading:"Lesen · Membaca",listening:"Hören · Menyimak",writing:"Schreiben · Menulis",speaking:"Sprechen · Berbicara"};
const packs=new Map(D.examPacks.map(p=>[p.id,p]));
const examModules=new Map(D.examPacks.flatMap(p=>[...objectiveKinds,...openKinds].map(kind=>[p.id+":"+kind,{pack:p,kind,module:p[kind]}])));
for(const [key,m] of examModules)if(openKinds.includes(m.kind))tasks.set("exam:"+key,m.module);
const empty=()=>({placement:null,checks:{},examResults:{}});
function gradeExam(questions,answers){
 const valid=questions.map((q,i)=>Number.isInteger(answers?.[i])&&answers[i]>=0&&answers[i]<q.opts.length?answers[i]:null);
 return {hit:questions.reduce((n,q,i)=>n+(valid[i]===q.a?1:0),0),answered:valid.filter(a=>a!==null).length,total:questions.length,answers:valid};
}
// Shuffle presentation only; answers and backup references stay canonical.
function shuffledIndices(length,random=Math.random){
 const indices=Array.from({length},(_,i)=>i);
 for(let i=indices.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]];}
 return indices;
}
function remainingSeconds(deadline,now){return Math.max(0,Math.ceil((deadline-now)/1000));}
function clockText(seconds){return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");}
function validResult(raw,m){
 if(!raw||!Array.isArray(raw.answers)||raw.answers.length!==m.questions.length)return null;
 if(!raw.answers.every((a,i)=>a===null||(Number.isInteger(a)&&a>=0&&a<m.questions[i].opts.length)))return null;
 if(!Number.isInteger(raw.elapsed)||raw.elapsed<0||raw.elapsed>m.seconds||typeof raw.timedOut!=="boolean")return null;
 if(raw.timedOut&&raw.elapsed!==m.seconds)return null;
 return {answers:Array.from(raw.answers),elapsed:raw.elapsed,timedOut:raw.timedOut,at:Number.isFinite(raw.at)&&raw.at>=0&&raw.at<=8.64e15?raw.at:0};
}
function examProgress(state,pack){
 const results=Object.fromEntries(objectiveKinds.map(k=>{
  const m=pack[k],v=validResult(state?.practice?.examResults?.[pack.id+":"+k],m);
  return [k,v?{...gradeExam(m.questions,v.answers),timedOut:v.timedOut,elapsed:v.elapsed}:null];
 }));
 const checks=Object.fromEntries(openKinds.map(k=>[k,pack[k].checks.filter((_,i)=>state?.practice?.checks?.["exam:"+pack.id+":"+k]?.[i]===true).length]));
 return {results,checks,objectiveDone:objectiveKinds.filter(k=>results[k]!==null).length,openReviewed:openKinds.filter(k=>checks[k]===pack[k].checks.length).length};
}
function recommend(scores){const idx=levels.findIndex(l=>!Number.isInteger(scores?.[l])||scores[l]<5);return idx<0?"B2":levels[idx];}
function restore(raw){const r=empty(),x=raw&&typeof raw==="object"?raw:{};
 if(levels.every(l=>Number.isInteger(x.placement?.scores?.[l])&&x.placement.scores[l]>=0&&x.placement.scores[l]<=D.placement[l].length))r.placement={scores:Object.fromEntries(levels.map(l=>[l,x.placement.scores[l]])),at:Number.isFinite(x.placement.at)&&x.placement.at>=0&&x.placement.at<=8.64e15?x.placement.at:0};
 for(const [key,t] of tasks){const arr=x.checks?.[key];if(Array.isArray(arr))r.checks[key]=t.checks.map((_,i)=>arr[i]===true);}
 for(const [key,m] of examModules){if(!objectiveKinds.includes(m.kind))continue;const v=validResult(x.examResults?.[key],m.module);if(v)r.examResults[key]=v;}
 return r;
}
function evaluate(answers){const scores={};for(const l of levels){const list=D.placement[l];scores[l]=list.reduce((n,q,i)=>n+(answers?.[l+":"+i]===q.a?1:0),0);}return {scores,level:recommend(scores)};}
function jobProgress(state,t){
 const raw=state?.scores?.["jobquiz:"+t.id],total=t.questions.length;
 const hit=raw?.total===total&&Number.isInteger(raw.hit)&&raw.hit>=0&&raw.hit<=total?raw.hit:null;
 const checks=t.checks.filter((_,i)=>state?.practice?.checks?.["job:"+t.id]?.[i]===true).length;
 const quizPassed=hit!==null&&hit>=Math.ceil(total*.7),selfChecked=checks===t.checks.length;
 return {hit,total,checks,checkTotal:t.checks.length,quizPassed,selfChecked,complete:quizPassed&&selfChecked};
}
function create(ctx){
 const {views}=ctx;
 const {root,esc,listen,back,title,notice,save,go,rerender,mountQuiz,stopAudio}=ctx;
 const state=()=>ctx.getState(),p=()=>state().practice;
 let attempt=null,quizIndex=0,order=[],timer=null,examRun=null,examReviewScroll=0;
 const all=levels.flatMap(l=>D.placement[l].map((q,i)=>({q,key:l+":"+i,l})));
 const button=(page,label,id="",primary=false)=>`<button class="${label.startsWith("← ")? "back":primary?"primary":"secondary"}" data-open="${page}"${id?` data-id="${esc(id)}"`:""}>${esc(label)}</button>`;
 function summary(){return `<section class="card"><h2>Persiapan & evaluasi</h2><div class="stack">${button("placement","Tes penempatan level")}${button("ausbildung","Latihan Ausbildung")}${button("examcenter","Simulasi ujian A1–B2")}${button("b2","Latihan empat keterampilan B2")}</div></section>`;}
 function placementHome(){attempt=null;const last=p().placement;root.innerHTML=back("practice")+title("Tes penempatan",`${all.length} soal singkat · A1–B2`,"Pilih level awal")+(views?.hero("Mulai dari level yang sesuai","Jawab pertanyaan kosakata dan tata bahasa sesuai kemampuanmu.","A1–B2")||"")+notice("Tes ini menilai sebagian kosakata dan tata bahasa. Tidak mengukur seluruh keterampilan CEFR dan tidak menghasilkan sertifikat.")+`<section class="card"><h2>Cara kerja</h2><p>Jawab tanpa kamus. Kamu mendapat saran level pertama yang belum mencapai 5 dari 6 jawaban benar. Jika semua level mencapai ambang, lanjutkan latihan B2; ini tidak membuktikan kelulusan B2.</p><p>Jika keluar sebelum selesai, sesi tes tidak disimpan.</p><button class="primary orange wide" data-practice-start="1">Mulai tes</button></section>${last?`<section class="card"><h2>Hasil terakhir</h2>${scoreRows(last.scores)}<p>Saran: ${recommend(last.scores)}</p><button data-practice-apply="${recommend(last.scores)}" class="primary">Gunakan saran level</button></section>`:""}`;}
 function scoreRows(scores){return levels.map(l=>`<p><b>${l}</b> · ${scores[l]} / ${D.placement[l].length}<progress value="${scores[l]}" max="${D.placement[l].length}"></progress></p>`).join("");}
 function placeQuiz(){
  if(!attempt){go("placement");return;}
  if(quizIndex>=all.length){const {scores,level}=evaluate(attempt);p().placement={scores,at:Date.now()};save();attempt=null;root.innerHTML=back("placement")+title("Hasil penempatan","Rekomendasi level belajar","Tes penempatan")+`<section class="hero scorehero"><h2>Mulai dari ${level}</h2><p>${levels.every(l=>scores[l]>=5)?"Semua ambang latihan tercapai. Perkuat keterampilan B2 dengan latihan membaca, menyimak, menulis dan berbicara.":"Ini adalah saran titik awal belajar, bukan sertifikasi kemampuan."}</p></section><section class="card">${scoreRows(scores)}<button class="primary" data-practice-apply="${level}">Gunakan level ${level}</button></section>`;return;}
  const {q,l}=all[quizIndex];
  root.innerHTML=back("placement")+title("Tes penempatan",`${quizIndex+1}/${all.length} · ${l}`)+`<progress value="${quizIndex}" max="${all.length}"></progress><section class="card"><h2>${esc(q.q)}</h2><div class="stack">${order.map(i=>`<button class="option" data-practice-answer="${i}">${esc(q.opts[i])}</button>`).join("")}</div></section><p class="muted">Hasil diperlihatkan setelah seluruh soal selesai.</p>`;
 }
 function nextOrder(){order=all[quizIndex]?.q.opts.map((_,i)=>i)||[];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}}
 function jobs(){
 const all=D.scenarios.map(t=>jobProgress(state(),t)),done=all.filter(r=>r.complete).length,quizDone=all.filter(r=>r.quizPassed).length;
 root.innerHTML=back("practice")+title("Latihan Ausbildung",`${D.scenarios.length} modul · ${D.jobTracks.length} jalur praktik bahasa Jerman`,"Persiapan kerja")+(views?.hero("Siap untuk dunia kerja","Latih bahasa Jerman untuk situasi Ausbildung.","Persiapan kerja","journey")||"")+notice("Materi bahasa dan contoh fiktif, bukan panduan hukum, visa atau jaminan penerimaan kerja.")+`<section class="card"><h2>Progres persiapanmu</h2><p>${done}/${all.length} modul mencapai target latihan (kuis minimal 70% dan semua aspek evaluasi mandiri ditandai).</p><progress aria-label="Progres modul Ausbildung" value="${done}" max="${all.length}"></progress><p>${quizDone}/${all.length} kuis mencapai target. Evaluasi mandiri bukan sertifikasi kemampuan.</p></section>`+
 D.jobTracks.map(g=>{
  const ts=D.scenarios.filter(t=>t.track===g.id),n=ts.filter(t=>jobProgress(state(),t).complete).length;
  return `<section class="card"><h2>${esc(g.title)}</h2><p>${esc(g.desc)}</p><p class="muted small">${n}/${ts.length} modul mencapai target latihan</p><div class="stack">${ts.map(t=>{
   const r=jobProgress(state(),t);
   return `<article class="card item" data-job-summary="${esc(t.id)}"><div><b>${esc(t.title)}</b><br><small>${esc(t.level)} · ${r.hit===null?"Kuis belum selesai":r.hit+"/"+r.total+" benar"} · evaluasi ${r.checks}/${r.checkTotal}${r.complete?" · Target tercapai":""}</small></div>${button("job","Buka",t.id,true)}</article>`;
  }).join("")}</div></section>`;
 }).join("");
}
 function checkUI(key,t){const done=p().checks[key]||[];return `<section class="card"><h2>Evaluasi mandiri</h2><p class="muted">Tandai hanya bagian yang benar-benar kamu penuhi. Ini bukan nilai ujian.</p><div class="stack">${t.checks.map((v,i)=>`<button class="option" data-practice-check="${esc(key)}" data-practice-index="${i}" aria-pressed="${done[i]===true}">${done[i]===true?"✓ ":"○ "}${esc(v)}</button>`).join("")}</div><p>${done.filter(Boolean).length}/${t.checks.length} aspek ditandai.</p></section>`;}
 function answerBox(key,label){const draft="practice:"+key;return `<section class="card"><label for="practiceAnswer">${esc(label)}</label><textarea id="practiceAnswer" data-draft="${esc(draft)}" maxlength="12000" lang="de">${esc(state().drafts[draft]||"")}</textarea>${global.SiapLocalized.germanKeys("practiceAnswer",esc,label)}<p class="muted small">Catatan disimpan hanya di perangkat ini.</p></section>`;}
 function job(id){const t=tasks.get("job:"+id);if(!t){go("ausbildung");return;}const key="job:"+id,r=jobProgress(state(),t);
 root.innerHTML=back("ausbildung")+title(t.title,t.level,"Latihan Ausbildung")+`<section class="card tone-orange"><h2>Situasi</h2><p>${esc(t.brief)}</p><h2>Hal yang perlu diperhatikan</h2><ul>${t.tips.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></section><h2>Ungkapan praktis</h2>${t.lines.map(([de,tr])=>`<article class="card item"><div><b lang="de">${esc(de)}</b><br><small>${esc(tr)}</small></div>${listen(de)}</article>`).join("")}<section class="card"><h2>Tugas latihan</h2><p>${esc(t.task)}</p></section>`+answerBox(key,"Tulis jawabanmu atau catatan latihan")+`<section class="card"><details><summary>Contoh jawaban atau teks latihan</summary><p class="model" lang="de">${esc(t.model)}</p>${listen(t.model)}<p><strong>Makna dan struktur:</strong> ${esc(t.meaning)}</p></details></section>`+checkUI(key,t)+`<section class="card"><h2>Kuis pemahaman</h2><p>Target ${Math.ceil(r.total*.7)} dari ${r.total} jawaban benar. Skor terbaik: ${r.hit===null?"belum ada":r.hit+"/"+r.total}.</p><p class="muted">Kuis hanya menilai pertanyaan objektif. Teks dan percakapan dinilai mandiri.</p></section><section id="quiz"></section>`;
 mountQuiz("jobquiz:"+id,t.questions);
}
 function b2home(){
  const skills=[["reading","book","blue"],["listening","ear","green"],["writing","pen","purple"],["speaking","mic","orange"]];
  const options=skills.map(([kind,image,tone])=>{
   const module=D.exam[kind];
   const detail=module.questions?module.questions.length+" soal":"Evaluasi mandiri";
   return views.tile("b2module",module.title,detail,image,tone,kind);
  }).join("");
  root.innerHTML=back("practice")+title("Latihan B2","Paket mini empat keterampilan","Latihan bebas")+
   notice("Latihan ini orisinal dan tidak resmi. Belum mencakup keseluruhan format atau durasi ujian sertifikasi.")+
   `<div class="grid2">${options}</div><section class="card"><h2>Materi ujian resmi</h2><p>Gunakan latihan resmi untuk format dan evaluasi yang sesuai dengan penyelenggara ujian pilihanmu.</p><a href="https://www.goethe.de/en/spr/prf/ueb.html">Goethe-Institut</a></section>`;
 }
 function b2module(k){const m=D.exam[k];if(!m){go("b2");return;}root.innerHTML=back("b2")+title(m.title,m.intro);
 if(k==="reading"||k==="listening"){root.innerHTML+=m.texts.map(t=>`<section class="card"><h2 lang="de">${esc(t.title)}</h2>${k==="reading"?`<p lang="de">${esc(t.body)}</p>`:`${listen(t.body,false,"Putar audio")}<details><summary>Transkrip — setelah mengerjakan</summary><p lang="de">${esc(t.body)}</p></details>`}</section>`).join("")+'<section id="quiz"></section>';mountQuiz("b2:"+k,m.questions);}
 else root.innerHTML+=m.tasks.map(t=>`<article class="card item"><div><b>${esc(t.title)}</b><br><small>${(p().checks["b2:"+t.id]||[]).filter(Boolean).length}/${t.checks.length} aspek ditandai</small></div>${button("b2task","Mulai",t.id,true)}</article>`).join("");
 }
 function stopTimer(){if(timer!==null){global.clearInterval(timer);timer=null;}examRun=null;}
 function examCenter(){
  root.innerHTML=back("practice")+title("Simulasi ujian",`${D.examPacks.length} paket simulasi mini · A1–B2`,"Persiapan ujian")+
   notice("Latihan orisinal untuk membangun keterampilan. Bukan simulasi lengkap, soal resmi, skala penilaian resmi, atau bukti kelulusan CEFR.")+
   `<h2>Pilih paket</h2>`+
   D.examPacks.map(pack=>{
    const r=examProgress(state(),pack);
    return `<article class="card item" data-exam-pack="${esc(pack.id)}">${views?.symbol("clipboard","purple")||""}<div class="grow"><b>${esc(pack.level)} · ${esc(pack.title)}</b><br><small>${r.objectiveDone}/2 sesi objektif dikirim · ${r.openReviewed}/2 rubrik lengkap</small></div>${button("exampack","Buka paket",pack.id,true)}</article>`;
   }).join("")+`<section class="card"><h2>Cara menggunakan</h2><p>Lesen dan Hören memiliki batas waktu latihan; jawaban dapat diubah sebelum dikirim, lalu pembahasan ditampilkan. Schreiben dan Sprechen memakai timer latihan, contoh, dan rubrik mandiri. Pilih paket sesuai levelmu.</p><p>Audio menyimak memakai suara Jerman dari perangkat bila tidak ada rekaman. Periksa suara sebelum mulai; jika tidak tersedia, tunda latihan Hören.</p></section>`+`<section class="card"><h2>Latihan bebas dan sumber resmi</h2><p>Gunakan paket B2 awal untuk latihan dengan umpan balik langsung. Untuk persiapan ujian tertentu, periksa format dan soal contoh pada penyelenggara ujian.</p>${button("b2","Latihan bebas B2")}<p><a href="https://www.goethe.de/en/spr/prf/ueb.html">Goethe-Institut — latihan ujian</a></p></section>`;
 }
 function examPack(id){
  const pack=packs.get(id);if(!pack){go("examcenter");return;}
  const progress=examProgress(state(),pack);
  root.innerHTML=back("examcenter")+title(pack.title,pack.level+" · simulasi mini")+
   [...objectiveKinds,...openKinds].map(kind=>{
    const key=id+":"+kind,m=pack[kind],objective=objectiveKinds.includes(kind),r=progress.results[kind];
    const description=objective?(r?r.hit+"/"+r.total+" benar · hasil terakhir":"Belum mengirim jawaban"):(progress.checks[kind]+"/"+m.checks.length+" aspek ditandai");
    return `<article class="card item" data-exam-skill="${esc(key)}">${views?.symbol({reading:"book",listening:"ear",writing:"pen",speaking:"mic"}[kind],{reading:"blue",listening:"green",writing:"purple",speaking:"orange"}[kind])||""}<div class="grow"><b>${esc(skillNames[kind])}</b><br><small>${esc(description)} · ${Math.round(m.seconds/60)} menit latihan</small></div>${button(objective?"examobjective":"examtask","Buka",key,true)}</article>`;
   }).join("")+notice("Hasil tiap keterampilan ditampilkan secara terpisah. Rubrik menulis dan berbicara bukan skor objektif dan tidak digabung menjadi nilai kelulusan.");
 }
 function examObjective(key){
  const m=examModules.get(key);if(!m||!objectiveKinds.includes(m.kind)){go("examcenter");return;}
  const last=validResult(p().examResults[key],m.module),score=last&&gradeExam(m.module.questions,last.answers);
  root.innerHTML=button("exampack","← Kembali",m.pack.id)+title("Siap mulai sesi "+skillNames[m.kind]+"?",m.pack.level+" · "+m.pack.title,"Simulasi ujian")+
   `<section class="card"><h2>Waktu latihan</h2><p>${clockText(m.module.seconds)} (menit:detik) · ${m.module.questions.length} soal pilihan tunggal. Timer dimulai saat kamu memilih Mulai sesi.</p></section>
   <section class="card"><h2>Sebelum memulai</h2><ul><li>Pilih atau ubah jawaban hingga dikirim. Soal kosong bernilai nol.</li><li>Saat waktu habis, jawaban yang ada otomatis dikirim.</li><li>Keluar atau memuat ulang membatalkan sesi aktif. Hasil terakhir tetap tersimpan.</li></ul>${m.kind==="listening"?`<p>Periksa suara Jerman sebelum mulai. Audio dapat diputar ulang tanpa transkrip selama sesi.</p>${listen("Guten Tag. Können Sie mich gut hören?",false,"Coba audio Jerman")}`:""}</section>
   <button class="primary orange wide" data-exam-start="${esc(key)}">${m.kind==="listening"?"Mulai setelah audio terdengar":"Mulai sesi"}</button>`+
   (last?`<section class="card"><h2>Hasil terakhir</h2><p>${score.hit}/${score.total} benar · ${score.answered} dijawab</p>${button("examscore","Lihat pembahasan terakhir",key,true)}</section>`:"");

 }
 function startExam(key){
  const m=examModules.get(key);if(!m||!objectiveKinds.includes(m.kind))return;
  stopTimer();stopAudio?.();
  const started=Date.now(),deadline=started+m.module.seconds*1000;
  examRun={key,m,started,deadline,answers:m.module.questions.map(()=>null),orders:m.module.questions.map(q=>shuffledIndices(q.opts.length))};
  const block=(t,i)=>`<section class="card"><h2 lang="de">${esc(t.title)}</h2>${m.kind==="reading"?`<p lang="de">${esc(t.body)}</p>`:listen(t.body,false,"Putar audio "+(i+1))}</section>`+
   m.module.questions.map((q,j)=>q.textIndex===i?`<section class="card" data-exam-question="${j}"><h3 lang="de">${j+1}. ${esc(q.q)}</h3><div class="stack" role="group" aria-label="Soal ${j+1}">${examRun.orders[j].map(k=>`<button class="option" lang="de" data-exam-answer="${k}" data-exam-index="${j}" aria-pressed="false">${esc(q.opts[k])}</button>`).join("")}</div></section>`:"").join("");
  root.innerHTML=button("exampack","← Keluar dari sesi",m.pack.id)+title(skillNames[m.kind],m.pack.level+" · "+m.pack.title)+
   `<section class="card tone-orange timer-card"><h2>Sisa waktu</h2><p id="examTimer" role="timer" aria-label="Sisa waktu simulasi" class="flash-face">${clockText(m.module.seconds)}</p><p id="examAnswered" role="status">0/${m.module.questions.length} dijawab</p><p>Jawaban dan pembahasan baru muncul setelah dikirim.</p></section>`+
   m.module.texts.map(block).join("")+`<section class="card"><button class="primary orange wide" data-exam-submit="1">Kirim jawaban</button></section>`;
  ctx.decorate?.();
  const node=root.querySelector("#examTimer");
  root.focus?.({preventScroll:true});
  global.scrollTo?.(0,0);
  timer=global.setInterval(()=>{
   if(!examRun||!node?.isConnected){stopTimer();return;}
   const left=remainingSeconds(examRun.deadline,Date.now());node.textContent=clockText(left);
   if(left===0)finishExam(true);
  },250);
 }
 function finishExam(expired){
  if(!examRun)return;
  const {key,m,started,deadline,answers}=examRun,now=Date.now();
  const timedOut=expired||now>=deadline;
  const elapsed=timedOut?m.module.seconds:Math.max(0,Math.min(m.module.seconds,Math.floor((now-started)/1000)));
  const v=validResult({answers,elapsed,timedOut,at:now},m.module);
  stopTimer();stopAudio?.();if(!v)return;
  p().examResults[key]=v;save();go("examscore",key);
 }
 function examScore(key){
  const m=examModules.get(key);if(!m||!objectiveKinds.includes(m.kind)){go("examcenter");return;}
  const last=validResult(p().examResults[key],m.module);if(!last){go("examobjective",key);return;}
  const score=gradeExam(m.module.questions,last.answers);
  root.innerHTML=button("exampack","← Kembali ke paket",m.pack.id)+title("Hasil "+skillNames[m.kind],m.pack.level)+
   `<section class="hero scorehero"><h2>${score.hit}/${score.total} benar</h2><p>${score.answered}/${score.total} dijawab · ${last.timedOut?"Waktu habis, jawaban dikirim otomatis.":"Dikirim dalam "+clockText(last.elapsed)+ " (menit:detik)."}</p><progress aria-label="Skor latihan" value="${score.hit}" max="${score.total}"></progress><p>Skor latihan ini bukan nilai resmi ujian.</p>${button("examobjective","Ulangi simulasi",key,true)}</section>`+
   (m.kind==="listening"?m.module.texts.map(t=>`<section class="card"><details><summary>Transkrip · ${esc(t.title)}</summary><p lang="de">${esc(t.body)}</p></details></section>`).join(""):"")+
   m.module.questions.map((q,i)=>{
    const choice=score.answers[i],ok=choice===q.a;
    return `<section class="card" data-exam-review="${i}"><h3 lang="de">${i+1}. ${esc(q.q)}</h3><p class="${ok?"good":"bad"}">${ok?"Benar":choice===null?"Tidak dijawab":"Belum tepat"}</p><p>Jawabanmu: ${choice===null?"—":esc(q.opts[choice])}</p><p>Rujukan: <b lang="de">${esc(q.opts[q.a])}</b></p><p>${esc(q.why)}</p></section>`;
   }).join("");
 }
 function examTask(key){
  const m=examModules.get(key);if(!m||!openKinds.includes(m.kind)){go("examcenter");return;}
  const t=m.module,draftKey="exam:"+key,isSpeak=m.kind==="speaking",initialWords=(state().drafts["practice:"+draftKey]||"").trim().split(/\s+/).filter(Boolean).length;
  root.innerHTML=button("exampack","← Kembali",m.pack.id)+title(t.title,m.pack.level+" · "+skillNames[m.kind])+
   `<section class="card ${isSpeak?"tone-orange":"tone-purple"}"><h2>Aufgabe</h2><p lang="de">${esc(t.prompt)}</p><p>${esc(t.hint)}</p></section><section class="card"><h2>Timer latihan</h2><p id="practiceTimer" class="flash-face" role="timer" aria-label="Sisa waktu praktik">${clockText(t.seconds)}</p><button class="primary" data-practice-timer="start" data-practice-seconds="${t.seconds}">Mulai timer</button> <button class="secondary" data-practice-timer="stop">Hentikan</button><p class="muted">Timer adalah panduan latihan; tulisan atau catatan tidak dihapus ketika waktu habis.</p></section>`+
   answerBox(draftKey,isSpeak?"Kata kunci presentasi atau diskusi":"Tulis jawaban bahasa Jerman")+
   (isSpeak?notice("Berbicaralah sendiri atau bersama partner. Suara tidak direkam atau dinilai otomatis."):`<p id="examWordCount" role="status">Jumlah kata: ${initialWords}</p>`)+
   `<section class="card"><details><summary>Contoh jawaban atau kerangka — buka setelah berlatih</summary><p lang="de" class="model">${esc(t.model)}</p></details></section>`+checkUI(draftKey,t);
 }
 function b2task(id){const t=tasks.get("b2:"+id);if(!t){go("b2");return;}const isSpeak=D.exam.speaking.tasks.some(a=>a.id===id),key="b2:"+id;
 root.innerHTML=back("b2")+title(t.title,isSpeak?"Sprechen":"Schreiben")+`<section class="card ${isSpeak?"tone-orange":"tone-purple"}"><h2>Aufgabe</h2><p lang="de">${esc(t.prompt)}</p><p>${esc(t.hint)}</p></section>${isSpeak?'<section class="card"><h2>Timer latihan</h2><p id="practiceTimer" class="flash-face" role="timer">03:00</p><button class="primary" data-practice-timer="start">Mulai 3 menit</button> <button class="secondary" data-practice-timer="stop">Hentikan</button></section>':""}`+answerBox(key,isSpeak?"Kata kunci dan catatan presentasi":"Tulis teks bahasa Jerman")+`<section class="card"><details><summary>${isSpeak?"Contoh kerangka / ungkapan":"Contoh jawaban"}</summary><p class="model" lang="de">${esc(t.model)}</p></details></section>`+checkUI(key,t);}
 function render(page,id){stopTimer();if(page==="placement")placementHome();else if(page==="placementquiz")placeQuiz();else if(page==="ausbildung")jobs();else if(page==="job")job(id);else if(page==="b2")b2home();else if(page==="b2module")b2module(id);else if(page==="b2task")b2task(id);else if(page==="examcenter")examCenter();else if(page==="exampack")examPack(id);else if(page==="examobjective")examObjective(id);else if(page==="examscore")examScore(id);else if(page==="examtask")examTask(id);}
 function handle(b){const d=b.dataset;
 if(d.examStart){startExam(d.examStart);return true;}
 if(d.examAnswer!==undefined){
  if(!examRun)return true;
  if(Date.now()>=examRun.deadline){finishExam(true);return true;}
  const i=Number(d.examIndex),a=Number(d.examAnswer),q=examRun.m.module.questions[i];
  if(!Number.isInteger(i)||!q||!Number.isInteger(a)||a<0||a>=q.opts.length)return true;
  examRun.answers[i]=a;
  const group=b.closest("[data-exam-question]");
  for(const opt of group?.querySelectorAll("[data-exam-answer]")||[])opt.setAttribute("aria-pressed",String(Number(opt.dataset.examAnswer)===a));
  const counter=root.querySelector("#examAnswered");if(counter)counter.textContent=examRun.answers.filter(x=>x!==null).length+"/"+examRun.answers.length+" dijawab";
  return true;
 }
 if(d.examSubmit){
  if(!examRun)return true;
  if(Date.now()>=examRun.deadline){finishExam(true);return true;}
  const total=examRun.answers.length,answered=examRun.answers.filter(x=>x!==null).length;
  const session=root.ownerDocument.createElement("div");
  session.id="examSession";session.hidden=true;examReviewScroll=global.scrollY;
  session.append(...root.childNodes);
  root.append(session);
  const review=root.ownerDocument.createElement("section");
  review.id="examReview";review.setAttribute("aria-labelledby","examReviewTitle");
  review.innerHTML=`<button type="button" class="back" data-exam-resume="1">${views.icon("back")}Kembali</button>
   <div class="pagehead"><p class="kicker">Sesi latihan</p><h1 id="examReviewTitle">Kirim jawaban?</h1><p>${esc(examRun.m.pack.level+" · "+examRun.m.pack.title)}</p></div>`+
   views.columns(
    `<section class="card">${views.heading("Periksa jawabanmu","clipboard","blue")}<div class="row between"><h2>${answered} dari ${total} dijawab</h2><span class="tag">${total-answered} kosong</span></div>
    ${views.meter(answered,total,"Jawaban terisi")}
    ${notice("Setelah dikirim, jawaban tidak dapat diubah pada sesi ini.","yellow")}
    <div class="row"><button type="button" class="secondary" data-exam-resume="1">Kembali ke soal</button><button type="button" class="primary orange" data-exam-confirm="1">Kirim jawaban</button></div></section>`,
    `<section class="card">${views.heading("Waktu sesi","clock","orange")}<p>Timer tetap berjalan. Saat waktu habis, jawaban yang sudah dipilih dikirim otomatis.</p></section>`);
  root.append(review);root.focus({preventScroll:true});global.scrollTo(0,0);return true;
 }
 if(d.examResume){
  const session=root.querySelector("#examSession");
  if(session){
   root.replaceChildren(...session.childNodes);
   root.querySelector("[data-exam-submit]")?.focus({preventScroll:true});
   global.scrollTo(0,examReviewScroll);
  }
  return true;
 }
 if(d.examConfirm){finishExam(false);return true;}
 if(d.practiceStart){attempt={};quizIndex=0;nextOrder();go("placementquiz");return true;}
 if(d.practiceAnswer!==undefined){if(attempt&&quizIndex<all.length){const i=Number(d.practiceAnswer),a=all[quizIndex];if(Number.isInteger(i)&&i>=0&&i<a.q.opts.length){attempt[a.key]=i;quizIndex++;nextOrder();rerender();root.focus?.({preventScroll:true});}}return true;}
 if(d.practiceApply){if(levels.includes(d.practiceApply)){state().level=d.practiceApply;save();go("home");}return true;}
 if(d.practiceCheck){const t=tasks.get(d.practiceCheck),i=Number(d.practiceIndex);if(t&&Number.isInteger(i)&&i>=0&&i<t.checks.length){const a=p().checks[d.practiceCheck]||t.checks.map(()=>false);a[i]=!a[i];p().checks[d.practiceCheck]=a;save();b.setAttribute("aria-pressed",String(a[i]));b.textContent=(a[i]?"✓ ":"○ ")+t.checks[i];const footer=b.closest("section")?.lastElementChild;if(footer)footer.textContent=a.filter(Boolean).length+"/"+t.checks.length+" aspek ditandai.";}return true;}
 if(d.practiceTimer){stopTimer();const node=root.querySelector("#practiceTimer");if(d.practiceTimer==="start"&&node){const requested=Number(d.practiceSeconds),duration=Number.isInteger(requested)&&requested>=60&&requested<=3600?requested:180;const end=Date.now()+duration*1000;node.textContent=clockText(duration);timer=global.setInterval(()=>{if(!node.isConnected){stopTimer();return;}const seconds=remainingSeconds(end,Date.now());node.textContent=seconds?clockText(seconds):"Selesai";if(!seconds)stopTimer();},250);}return true;}
 return false;}
 return {supports:page=>["placement","placementquiz","ausbildung","job","b2","b2module","b2task","examcenter","exampack","examobjective","examscore","examtask"].includes(page),render,handle,summary,stopTimer};
}
global.SiapPractice={empty,restore,recommend,evaluate,jobProgress,gradeExam,examProgress,remainingSeconds,shuffledIndices,create};
})(window);
