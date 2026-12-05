/* Siap Ausbildung practice controller, MIT. */
(function(global){
"use strict";
const D=global.SIAP_PRACTICE_DATA,levels=["A1","A2","B1","B2"];
const tasks=new Map([...D.scenarios.map(t=>["job:"+t.id,t]),...["writing","speaking"].flatMap(k=>D.exam[k].tasks.map(t=>["b2:"+t.id,t]))]);
const empty=()=>({placement:null,checks:{}});
function recommend(scores){const idx=levels.findIndex(l=>!Number.isInteger(scores?.[l])||scores[l]<5);return idx<0?"B2":levels[idx];}
function restore(raw){const r=empty(),x=raw&&typeof raw==="object"?raw:{};
 if(levels.every(l=>Number.isInteger(x.placement?.scores?.[l])&&x.placement.scores[l]>=0&&x.placement.scores[l]<=D.placement[l].length))r.placement={scores:Object.fromEntries(levels.map(l=>[l,x.placement.scores[l]])),at:Number.isFinite(x.placement.at)&&x.placement.at>=0&&x.placement.at<=8.64e15?x.placement.at:0};
 for(const [key,t] of tasks){const arr=x.checks?.[key];if(Array.isArray(arr))r.checks[key]=t.checks.map((_,i)=>arr[i]===true);}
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
 const {root,esc,listen,back,title,notice,save,go,rerender,mountQuiz}=ctx;
 const state=()=>ctx.getState(),p=()=>state().practice;
 let attempt=null,quizIndex=0,order=[],timer=null;
 const all=levels.flatMap(l=>D.placement[l].map((q,i)=>({q,key:l+":"+i,l})));
 const button=(page,label,id="",primary=false)=>`<button class="${primary?"primary":"secondary"}" data-open="${page}"${id?` data-id="${esc(id)}"`:""}>${esc(label)}</button>`;
 function summary(){return `<section class="card"><h2>Persiapan & evaluasi</h2><div class="stack">${button("placement","Tes penempatan level")}${button("ausbildung","Latihan Ausbildung")}${button("b2","Latihan empat keterampilan B2")}</div></section>`;}
 function placementHome(){attempt=null;const last=p().placement;root.innerHTML=back("home")+title("Tes penempatan","24 soal singkat · 6 soal per level A1–B2")+notice("Tes ini menilai sebagian kosakata dan tata bahasa. Tidak mengukur seluruh keterampilan CEFR dan tidak menghasilkan sertifikat.")+`<section class="card"><h2>Cara kerja</h2><p>Jawab tanpa kamus. Kamu mendapat saran level pertama yang belum mencapai 5 dari 6 jawaban benar. Jika semua level mencapai ambang, lanjutkan latihan B2; ini tidak membuktikan kelulusan B2.</p><p>Jika keluar sebelum selesai, sesi tes tidak disimpan.</p><button class="primary" data-practice-start="1">Mulai tes</button></section>${last?`<section class="card"><h2>Hasil terakhir</h2>${scoreRows(last.scores)}<p>Saran: ${recommend(last.scores)}</p><button data-practice-apply="${recommend(last.scores)}" class="primary">Gunakan saran level</button></section>`:""}`;}
 function scoreRows(scores){return levels.map(l=>`<p><b>${l}</b> · ${scores[l]} / ${D.placement[l].length}<progress value="${scores[l]}" max="${D.placement[l].length}"></progress></p>`).join("");}
 function placeQuiz(){
  if(!attempt){go("placement");return;}
  if(quizIndex>=all.length){const {scores,level}=evaluate(attempt);p().placement={scores,at:Date.now()};save();attempt=null;root.innerHTML=back("placement")+title("Hasil diagnostik")+`<section class="hero"><h2>Mulai dari ${level}</h2><p>${levels.every(l=>scores[l]>=5)?"Semua ambang latihan tercapai. Perkuat keterampilan B2 dengan latihan membaca, menyimak, menulis dan berbicara.":"Ini adalah saran titik awal belajar, bukan sertifikasi kemampuan."}</p></section><section class="card">${scoreRows(scores)}<button class="primary" data-practice-apply="${level}">Gunakan level ${level}</button></section>`;return;}
  const {q,l}=all[quizIndex];
  root.innerHTML=back("placement")+title("Tes penempatan",`${quizIndex+1}/${all.length} · ${l}`)+`<progress value="${quizIndex}" max="${all.length}"></progress><section class="card"><h2>${esc(q.q)}</h2><div class="stack">${order.map(i=>`<button class="option" data-practice-answer="${i}">${esc(q.opts[i])}</button>`).join("")}</div></section><p class="muted">Hasil diperlihatkan setelah seluruh soal selesai.</p>`;
 }
 function nextOrder(){order=all[quizIndex]?.q.opts.map((_,i)=>i)||[];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}}
 function jobs(){
 const all=D.scenarios.map(t=>jobProgress(state(),t)),done=all.filter(r=>r.complete).length,quizDone=all.filter(r=>r.quizPassed).length;
 root.innerHTML=back("home")+title("Ausbildung Preparation Center","18 modul · 4 jalur praktik bahasa Jerman")+notice("Materi bahasa dan contoh fiktif, bukan panduan hukum, visa atau jaminan penerimaan kerja.")+`<section class="hero"><h2>Progres persiapanmu</h2><p>${done}/${all.length} modul mencapai target latihan (kuis minimal 70% dan semua aspek evaluasi mandiri ditandai).</p><progress aria-label="Progres modul Ausbildung" value="${done}" max="${all.length}"></progress><p>${quizDone}/${all.length} kuis mencapai target. Evaluasi mandiri bukan sertifikasi kemampuan.</p></section>`+
 D.jobTracks.map(g=>{
  const ts=D.scenarios.filter(t=>t.track===g.id),n=ts.filter(t=>jobProgress(state(),t).complete).length;
  return `<section class="card"><h2>${esc(g.title)}</h2><p>${esc(g.desc)}</p><p class="muted small">${n}/${ts.length} modul mencapai target latihan</p><div class="stack">${ts.map(t=>{
   const r=jobProgress(state(),t);
   return `<article class="item" data-job-summary="${esc(t.id)}"><div><b>${esc(t.title)}</b><br><small>${esc(t.level)} · ${r.hit===null?"Kuis belum selesai":r.hit+"/"+r.total+" benar"} · evaluasi ${r.checks}/${r.checkTotal}${r.complete?" · Target tercapai":""}</small></div>${button("job","Buka",t.id,true)}</article>`;
  }).join("")}</div></section>`;
 }).join("");
}
 function checkUI(key,t){const done=p().checks[key]||[];return `<section class="card"><h2>Evaluasi mandiri</h2><p class="muted">Tandai hanya bagian yang benar-benar kamu penuhi. Ini bukan nilai ujian.</p><div class="stack">${t.checks.map((v,i)=>`<button class="option" data-practice-check="${esc(key)}" data-practice-index="${i}" aria-pressed="${done[i]===true}">${done[i]===true?"✓ ":"○ "}${esc(v)}</button>`).join("")}</div><p>${done.filter(Boolean).length}/${t.checks.length} aspek ditandai.</p></section>`;}
 function answerBox(key,label){const draft="practice:"+key;return `<section class="card"><label for="practiceAnswer">${esc(label)}</label><textarea id="practiceAnswer" data-draft="${esc(draft)}" maxlength="12000" lang="de">${esc(state().drafts[draft]||"")}</textarea><p class="muted small">Catatan disimpan hanya di perangkat ini.</p></section>`;}
 function job(id){const t=tasks.get("job:"+id);if(!t){go("ausbildung");return;}const key="job:"+id,r=jobProgress(state(),t);
 root.innerHTML=back("ausbildung")+title(t.title,t.level)+`<section class="card"><p>${esc(t.brief)}</p><h2>Hal yang perlu diperhatikan</h2><ul>${t.tips.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></section><h2>Ungkapan praktis</h2>${t.lines.map(([de,tr])=>`<article class="card item"><div><b lang="de">${esc(de)}</b><br><small>${esc(tr)}</small></div>${listen(de)}</article>`).join("")}<section class="card"><h2>Tugas latihan</h2><p>${esc(t.task)}</p></section>`+answerBox(key,"Tulis jawabanmu atau catatan latihan")+`<section class="card"><details><summary>Contoh jawaban atau teks latihan</summary><p class="model" style="white-space:pre-wrap" lang="de">${esc(t.model)}</p>${listen(t.model)}<p><strong>Makna dan struktur:</strong> ${esc(t.meaning)}</p></details></section>`+checkUI(key,t)+`<section class="card"><h2>Kuis pemahaman</h2><p>Target ${Math.ceil(r.total*.7)} dari ${r.total} jawaban benar. Skor terbaik: ${r.hit===null?"belum ada":r.hit+"/"+r.total}.</p><p class="muted">Kuis hanya menilai pertanyaan objektif. Teks dan percakapan dinilai mandiri.</p></section><section id="quiz"></section>`;
 mountQuiz("jobquiz:"+id,t.questions);
}
 function b2home(){root.innerHTML=back("home")+title("Latihan B2","Paket mini empat keterampilan")+notice("Latihan ini orisinal dan tidak resmi. Belum mencakup keseluruhan format atau durasi ujian sertifikasi.")+["reading","listening","writing","speaking"].map(k=>`<article class="card item"><div><b>${esc(D.exam[k].title)}</b><br><small>${k==="reading"||k==="listening"?"2 teks · 6 soal":"2 tugas · rubrik mandiri"}</small></div>${button("b2module","Buka",k,true)}</article>`).join("")+`<section class="card"><h2>Materi ujian resmi</h2><p>Gunakan latihan resmi untuk format dan evaluasi yang sesuai dengan penyelenggara ujian pilihanmu.</p><a href="https://www.goethe.de/en/spr/prf/ueb.html">Goethe-Institut</a></section>`;}
 function b2module(k){const m=D.exam[k];if(!m){go("b2");return;}root.innerHTML=back("b2")+title(m.title,m.intro);
 if(k==="reading"||k==="listening"){root.innerHTML+=m.texts.map(t=>`<section class="card"><h2 lang="de">${esc(t.title)}</h2>${k==="reading"?`<p lang="de">${esc(t.body)}</p>`:`${listen(t.body,false,"Putar audio")}<details><summary>Transkrip — setelah mengerjakan</summary><p lang="de">${esc(t.body)}</p></details>`}</section>`).join("")+'<section id="quiz"></section>';mountQuiz("b2:"+k,m.questions);}
 else root.innerHTML+=m.tasks.map(t=>`<article class="card item"><div><b>${esc(t.title)}</b><br><small>${(p().checks["b2:"+t.id]||[]).filter(Boolean).length}/${t.checks.length} aspek ditandai</small></div>${button("b2task","Mulai",t.id,true)}</article>`).join("");
 }
 function stopTimer(){if(timer!==null){global.clearInterval(timer);timer=null;}}
 function b2task(id){const t=tasks.get("b2:"+id);if(!t){go("b2");return;}const isSpeak=D.exam.speaking.tasks.some(a=>a.id===id),key="b2:"+id;
 root.innerHTML=back("b2")+title(t.title,isSpeak?"Sprechen":"Schreiben")+`<section class="card"><h2>Aufgabe</h2><p lang="de">${esc(t.prompt)}</p><p>${esc(t.hint)}</p></section>${isSpeak?'<section class="card"><h2>Timer latihan</h2><p id="practiceTimer" class="flash-face" role="timer">03:00</p><button class="primary" data-practice-timer="start">Mulai 3 menit</button> <button class="secondary" data-practice-timer="stop">Hentikan</button></section>':""}`+answerBox(key,isSpeak?"Kata kunci dan catatan presentasi":"Tulis teks bahasa Jerman")+`<section class="card"><details><summary>${isSpeak?"Contoh kerangka / ungkapan":"Contoh jawaban"}</summary><p class="model" lang="de">${esc(t.model)}</p></details></section>`+checkUI(key,t);}
 function render(page,id){stopTimer();if(page==="placement")placementHome();else if(page==="placementquiz")placeQuiz();else if(page==="ausbildung")jobs();else if(page==="job")job(id);else if(page==="b2")b2home();else if(page==="b2module")b2module(id);else if(page==="b2task")b2task(id);}
 function handle(b){const d=b.dataset;
 if(d.practiceStart){attempt={};quizIndex=0;nextOrder();go("placementquiz");return true;}
 if(d.practiceAnswer!==undefined){if(attempt&&quizIndex<all.length){const i=Number(d.practiceAnswer),a=all[quizIndex];if(Number.isInteger(i)&&i>=0&&i<a.q.opts.length){attempt[a.key]=i;quizIndex++;nextOrder();rerender();}}return true;}
 if(d.practiceApply){if(levels.includes(d.practiceApply)){state().level=d.practiceApply;save();go("home");}return true;}
 if(d.practiceCheck){const t=tasks.get(d.practiceCheck),i=Number(d.practiceIndex);if(t&&Number.isInteger(i)&&i>=0&&i<t.checks.length){const a=p().checks[d.practiceCheck]||t.checks.map(()=>false);a[i]=!a[i];p().checks[d.practiceCheck]=a;save();b.setAttribute("aria-pressed",String(a[i]));b.textContent=(a[i]?"✓ ":"○ ")+t.checks[i];const footer=b.closest("section")?.lastElementChild;if(footer)footer.textContent=a.filter(Boolean).length+"/"+t.checks.length+" aspek ditandai.";}return true;}
 if(d.practiceTimer){stopTimer();const node=root.querySelector("#practiceTimer");if(d.practiceTimer==="start"&&node){const end=Date.now()+180000;node.textContent="03:00";timer=global.setInterval(()=>{if(!node.isConnected){stopTimer();return;}const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));node.textContent=seconds?`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`:"Selesai";if(!seconds)stopTimer();},250);}return true;}
 return false;}
 return {supports:page=>["placement","placementquiz","ausbildung","job","b2","b2module","b2task"].includes(page),render,handle,summary,stopTimer};
}
global.SiapPractice={empty,restore,recommend,evaluate,jobProgress,create};
})(window);
