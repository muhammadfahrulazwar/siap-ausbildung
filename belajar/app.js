(function(){
"use strict";
const source=window.SIAP_SOURCE||{units:[],readings:[],strings:{}};
const strings=source.strings, lessons=window.SIAP_LESSONS||[], levels=["A1","A2","B1","B2"];
const root=document.getElementById("main"), player=document.getElementById("audioPlayer"), playerbox=document.getElementById("playerbox"), status=document.getElementById("audioStatus");
const STORAGE="siap-ausbildung.preview.v1";
const esc=v=>String(v??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);
const validId=s=>typeof s==="string"&&/^[a-z0-9:-]{1,100}$/.test(s);
const initial=()=>({scores:{},drafts:{},level:"A1",study:SiapStudy.empty(),practice:window.SiapPractice.empty(),ui:window.SiapUI.restoreUI(null,window.SiapLocalized.lessons)});
function validateState(raw){
 const result=initial();
 if(!raw||typeof raw!=="object")return result;
 if(levels.includes(raw.level))result.level=raw.level;
 result.study=SiapStudy.restore(raw.study);
 result.practice=window.SiapPractice.restore(raw.practice);
 result.ui=window.SiapUI.restoreUI(raw.ui,window.SiapLocalized.lessons);
 for(const [key,val] of Object.entries(raw.scores||{}))if(validId(key)&&val&&Number.isInteger(val.hit)&&Number.isInteger(val.total)&&val.total>0&&val.total<100&&val.hit>=0&&val.hit<=val.total)result.scores[key]={hit:val.hit,total:val.total};
 for(const [key,val] of Object.entries(raw.drafts||{}))if(validId(key)&&typeof val==="string"&&val.length<=12000)result.drafts[key]=val;
 return result;
}
const disk={getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v)};
const persistence=window.SiapUI.openStorage(disk,STORAGE,validateState,initial);
let state=persistence.state,baseline=persistence.baseline,storageMode=persistence.mode,storageOK=storageMode==="ready";
const storageMessages={recover:"Data lama tidak dapat dibaca atau penyimpanan tidak tersedia. Data lama tidak akan ditimpa otomatis.",conflict:"Progres berubah di tab lain. Perubahan tab ini belum disimpan. Ekspor cadangan sebelum memuat ulang.",quota:"Penyimpanan penuh atau gagal. Perubahan tab ini belum disimpan. Unduh cadangan sebelum menutup aplikasi."};
function storageWarning(){
 storageOK=storageMode==="ready";
 const warning=document.getElementById("storageWarning");
 if(warning){warning.hidden=storageOK;warning.textContent=storageMessages[storageMode]||"";}
 const apply=root.querySelector("[data-apply-update]");if(apply&&!storageOK)apply.disabled=true;
}
function save(){
 if(storageMode==="conflict"||storageMode==="recover"){storageWarning();return;}
 const result=window.SiapUI.storeSnapshot(disk,STORAGE,baseline,state);
 storageMode=result.mode;if(result.ok)baseline=result.baseline;storageWarning();
}
window.addEventListener("storage",e=>{if(e.key===STORAGE||e.key===null){if(e.newValue!==baseline){storageMode="conflict";storageWarning();}}});
function applyTheme(){
 const theme=state.ui.theme;
 if(theme==="system")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",theme);
 const dark=theme==="dark"||(theme==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#101913":"#f5f6f1");
}
applyTheme();window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyTheme);
storageWarning();
let page="home",currentId="",audioUrl="",audioSeq=0,quizSerial=0;
let readings=[],writings=[],sounds=[];
const supplement=window.SiapSupplemental.create(path=>new Promise((resolve,reject)=>{
 const script=document.createElement("script");script.src=path;script.async=false;
 script.onload=()=>resolve();script.onerror=()=>{script.remove();reject(Error("Gagal memuat "+path));};
 document.head.appendChild(script);
}));
const groupFor=page=>({reading:"reading",read:"reading",writing:"writing",write:"writing",sounds:"sounds",sound:"sounds"})[page];
function loadSupplement(group){
 if(supplement.status(group)==="loading"||supplement.status(group)==="ready")return;
 supplement.load(group).then(()=>{
  if(group==="reading")readings=source.readings.filter(r=>levels.includes(r.cefr)&&strings["read:"+r.id]);
  if(group==="writing")writings=(window.WRITING||[]).filter(r=>levels.includes(r.cefr)&&strings["write:"+r.id]);
  if(group==="sounds")sounds=(window.PHONETICS||[]).filter(r=>strings["ph:"+r.id]);
  if(groupFor(page)===group)render(false);
 },()=>{if(groupFor(page)===group)render(false);});
}
function supplementPage(group){
 const state=supplement.status(group),label={reading:"Bacaan",writing:"Menulis",sounds:"Bunyi"}[group];
 const error=state==="error";
 root.innerHTML=title(label,error?"Materi belum berhasil dimuat.":"Memuat materi tambahan…")+
 (error?'<section class="card"><p role="alert">Periksa koneksi atau pastikan cache offline aktif. Jika masalah berlanjut, muat ulang aplikasi.</p><button class="primary" data-retry-supplement="1">Coba lagi</button></section>':'<p role="status">Menyiapkan materi. Kamu dapat membuka bagian lain sambil menunggu.</p>');
 if(state==="idle")loadSupplement(group);
}
const title=(t,s="")=>`<h1>${esc(t)}</h1>${s?`<p class="muted">${esc(s)}</p>`:""}`;
const notice=t=>`<div class="notice" role="note">${esc(t)}</div>`;
const back=(p)=>`<button class="back secondary" data-go="${p}">← Kembali</button>`;
const listen=(t,recordOnly=false,label="Dengar")=>`<button type="button" class="listen secondary" data-audio="${esc(t)}"${recordOnly?' data-record-only="1"':""} aria-label="${esc(label)}">${esc(label)}</button>`;
const scoreText=id=>state.scores[id]?`${state.scores[id].hit}/${state.scores[id].total} benar`:"Belum dilatih";
const tabs=()=>`<div class="levels" role="group" aria-label="Pilih level">${levels.map(l=>`<button class="level" data-level="${l}" aria-pressed="${l===state.level}">${l}</button>`).join("")}</div>`;
const study=SiapStudy.create({root,esc,listen,back,title,notice,tabs,save,go:setPage,rerender:()=>render(false),getState:()=>state});
const localized=window.SiapLocalized.create({root,esc,listen,back,title,save,go:setPage,getState:()=>state,record:(id,i,q,ok)=>study.record(id,i,q,ok)});
const practice=window.SiapPractice.create({root,esc,listen,back,title,notice,save,go:setPage,rerender:()=>render(false),mountQuiz,stopAudio,getState:()=>state});
function setPage(next,id="",focus=true){
 practice.stopTimer();page=next;currentId=id;stopAudio();
 if(next==="detail"){
  const e=window.SiapLocalized.lessons.get(id),lv=e?.core.cefr;
  if(levels.includes(lv)&&e.unit.lessons.some(l=>l.id===id)){state.ui.resume[lv]=id;state.level=lv;save();}
 }
 render(focus);
}
function render(focus=true){
 root.dataset.view=page;
 document.querySelectorAll("nav [data-page]").forEach(b=>{const selected=b.dataset.page===(page==="lesson"||page==="detail"||page==="localizedunit"||study.supports(page)||practice.supports(page)?"home":page==="read"?"reading":page==="write"?"writing":page==="sound"?"sounds":page);if(selected)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
 const group=groupFor(page);
 if(group&&supplement.status(group)!=="ready")supplementPage(group);else if(page==="home")home();else if(page==="lesson")lesson(currentId);else if(page==="detail"||page==="localizedunit")localized.render(page,currentId);else if(page==="reading")readingList();else if(page==="read")reading(currentId);else if(page==="writing")writingList();else if(page==="write")write(currentId);else if(page==="sounds")soundList();else if(page==="sound")sound(currentId);else if(study.supports(page))study.render(page,currentId);else if(practice.supports(page))practice.render(page,currentId);else progress();
 for(const p of root.querySelectorAll("progress:not([aria-label])"))p.setAttribute("aria-label","Progres latihan");
 const heading=root.querySelector("h1");document.title=heading?heading.textContent+" · Siap Ausbildung":"Siap Ausbildung · Belajar bahasa Jerman";
 updateConnectionUI();
 if(focus){root.focus({preventScroll:true});window.scrollTo(0,0);}
}
function home(){
 const ls=lessons.filter(l=>l.level===state.level),lv=strings["level:"+state.level],d=window.SiapUI.dashboard(window.SiapLocalized.units,window.SiapLocalized.lessons,state.scores,state.level,state.ui.resume);
 const units=d.summaries.map(({unit:u,done,test})=>`<article class="card unit-card"><div class="unit-card-heading"><span class="unit-number"><small>Unit</small>${esc(u.id.split("-u")[1])}</span><div><h3>${esc(strings["unit:"+u.id].title)}</h3><p class="muted small">${done}/${u.lessons.length} pelajaran mencapai target · ${test?.passed?"Evaluasi tercapai":test?"Evaluasi belum mencapai target":"Evaluasi belum dikerjakan"}</p></div></div><progress aria-label="Progres pelajaran unit" value="${done}" max="${u.lessons.length}"></progress><button class="secondary" data-open="localizedunit" data-id="${esc(u.id)}">Buka unit <span aria-hidden="true">→</span></button></article>`).join("");
 root.innerHTML=title("Belajar bahasa Jerman","Pilih levelmu dan belajar langkah demi langkah.")+`<div class="home-level-heading"><strong>Pilih level belajar</strong><small>A1–B2</small></div>`+tabs()+
 `<div class="home-layout"><div class="home-primary"><section class="hero dashboard-hero"><div class="dashboard-top"><div><span class="eyebrow">LEVEL ${state.level}</span><h2>${esc(lv?.name||state.level)}</h2><p>${esc(lv?.desc||"")}</p></div><div class="level-emblem" aria-hidden="true">${state.level}</div></div>${d.next?`<div class="resume-card"><small>${d.next.completed?"Ulangi pelajaran":"Pelajaran berikutnya"}</small><strong>${esc(d.next.title)}</strong><button class="primary" data-open="detail" data-id="${esc(d.next.id)}" data-resume="1">${d.next.completed?"Ulangi pelajaran":"Lanjut belajar"}</button></div>`:""}<div class="dashboard-metrics"><div><strong>${d.done}/${d.total}</strong><small>Pelajaran mencapai target</small></div><div><strong>${d.tests}/${d.testTotal}</strong><small>Evaluasi mencapai target</small></div></div><progress aria-label="Progres pelajaran utama" value="${d.done}" max="${d.total||1}"></progress><p class="home-target small">Target latihan objektif: 70% benar. Bukan sertifikasi level.</p></section>`+
 `<button class="secondary home-tool-jump wide" data-jump="homeTools">Alat belajar & persiapan <span aria-hidden="true">↓</span></button><section class="home-units" aria-labelledby="units-title"><div class="section-heading"><h2 id="units-title">Unit pembelajaran ${state.level}</h2><span class="tag">${d.summaries.length} unit</span></div><div class="unit-grid">${units}</div></section></div><aside class="home-tools" id="homeTools" aria-label="Alat belajar dan persiapan" tabindex="-1">`+
 study.summary()+practice.summary()+`<details class="card"><summary>Materi pengantar ${state.level} · ${ls.length} topik ringkas</summary><p class="muted small">Gunakan sebagai pengenalan atau pengulangan cepat. Kurikulum lengkap ada di daftar unit.</p>${ls.map(l=>`<article class="card item"><div><strong>${esc(l.title)}</strong><br><small>${esc(scoreText("lesson:"+l.id))}</small></div><button class="primary" data-open="lesson" data-id="${esc(l.id)}">Mulai</button></article>`).join("")}</details><section class="card"><h2>Kursus asli lengkap</h2><p>Kursus sumber dengan pengantar Inggris dan bahasa lain tersedia terpisah. Progres tidak tersinkron.</p><a class="button secondary" href="../index.html">Buka kursus asli</a></section></aside></div>`;
}
function normalize(s){return String(s??"").normalize("NFC").trim().toLocaleLowerCase("de-DE").replace(/[.!?]+$/u,"").replace(/\s+/g," ").trim();}
function shuffledOptions(opts){
 const order=opts.map((x,i)=>({text:x,index:i}));
 for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}return order;
}
function mountQuiz(id,questions){
 const node=document.getElementById("quiz");if(!node||!questions.length)return;
 const run=++quizSerial,answers=new Map();
 node.innerHTML=`<h2>Latihan pemahaman</h2><p class="muted">Pilih satu jawaban untuk setiap soal. Jawaban diperiksa setelah dipilih.</p>${questions.map((q,i)=>`<div class="card" data-question="${i}"><h3>${i+1}. ${esc(q.q)}</h3><div class="stack">${shuffledOptions(q.opts).map(o=>`<button class="option" data-q="${i}" data-choice="${o.index}">${esc(o.text)}</button>`).join("")}</div><p class="feedback" role="status" id="fb-${i}"></p></div>`).join("")}<div id="quizResult" role="status"></div>`;
 node.addEventListener("click",e=>{
  const b=e.target.closest("[data-choice]");if(!b||run!==quizSerial)return;
  const i=Number(b.dataset.q),choice=Number(b.dataset.choice),q=questions[i];if(!q||answers.has(i))return;
  answers.set(i,choice===q.a);study.record(id,i,q,choice===q.a);
  const card=b.closest("[data-question]");for(const x of card.querySelectorAll("button")){x.disabled=true;if(Number(x.dataset.choice)===q.a)x.classList.add("correct");else if(x===b)x.classList.add("wrong");}
  const f=card.querySelector(".feedback");f.classList.add(choice===q.a?"good":"bad");f.textContent=(choice===q.a?"Benar. ":"Belum tepat. Jawaban: "+q.opts[q.a]+". ")+(q.why||"");
  if(answers.size===questions.length){const hit=[...answers.values()].filter(Boolean).length;const old=state.scores[id];if(!old||old.total!==questions.length||hit>old.hit){state.scores[id]={hit,total:questions.length};save();}document.getElementById("quizResult").innerHTML=`<section class="card"><h2>${hit}/${questions.length} benar</h2><p>${hit>=Math.ceil(questions.length*.7)?"Target latihan tercapai.":"Ulangi bagian yang masih sulit."}</p><button data-repeat="1" class="primary">Ulangi latihan</button></section>`;}
 });
}
function lesson(id){
 const l=lessons.find(x=>x.id===id);if(!l){setPage("home");return;}
 const listening=l.examples[l.examples.length-1][0];
 root.innerHTML=back("home")+title(l.title,l.level+" · Materi pengantar")+`<section class="card"><h2>Penjelasan</h2><p>${esc(l.theory)}</p></section><h2>Contoh dan kosakata</h2>${l.examples.map(([de,id])=>`<div class="card item"><div><strong lang="de">${esc(de)}</strong><br><small>${esc(id)}</small></div>${listen(de)}</div>`).join("")}<section class="card"><h2>Mendengarkan</h2><p>Dengarkan kalimat terakhir tanpa melihat transkrip. Ulangi dengan suara keras, lalu periksa.</p>${listen(listening,false,"Putar audio")}<details><summary>Tampilkan transkrip</summary><p lang="de">${esc(listening)}</p></details></section><section class="card"><h2>Berbicara</h2><p>${esc(l.speaking)}</p><p class="muted">Latihan mandiri: tidak ada penilaian pelafalan otomatis.</p></section><section class="card"><h2>Menulis</h2><p>${esc(l.writing)}</p><label for="lessonDraft">Catatan jawaban (tersimpan di perangkat)</label><textarea id="lessonDraft" data-draft="lesson:${id}" maxlength="12000">${esc(state.drafts["lesson:"+id]||"")}</textarea></section><section id="quiz"></section>`;
 mountQuiz("lesson:"+id,l.questions);
}
function readingList(){
 const list=readings.filter(r=>r.cefr===state.level);
 root.innerHTML=title("Membaca & mendengarkan","Bacaan Jerman asli dengan glosarium bahasa Indonesia.")+tabs()+list.map(r=>`<article class="card item"><div><strong>${esc(strings["read:"+r.id].title)}</strong><br><small>${esc(r.titleIt)} · ${esc(scoreText("read:"+r.id))}</small></div><button data-open="read" data-id="${r.id}" class="primary">Buka</button></article>`).join("")+(!list.length?notice("Materi belum tersedia. Periksa koneksi pertama kali."): "");
}
function reading(id){
 const r=readings.find(x=>x.id===id);if(!r){setPage("reading");return;}const t=strings["read:"+id];
 const questions=(r.questions||[]).filter(q=>q.t==="mcq"||q.t==="truefalse").map(q=>({q:q.q,opts:q.t==="truefalse"?["Richtig (benar)","Falsch (salah)"]:q.opts,a:q.a,why:""}));
 root.innerHTML=back("reading")+title(t.title,r.cefr+" · "+r.titleIt)+`<section class="card"><h2>Hören / Lesen</h2><p class="muted">Dengarkan setiap kalimat, lalu baca teks dan jawab pertanyaan dalam bahasa Jerman.</p><div class="sentences">${r.sentences.map(s=>`<div class="sentence"><span lang="de">${esc(s)}</span>${listen(s,true)}</div>`).join("")}</div></section><section class="card"><h2>Glosarium</h2>${(r.glossIt||[]).map((g,i)=>`<p><strong lang="de">${esc(g)}</strong> — ${esc(t.gloss?.[i]||"")}</p>`).join("")}<details><summary>Kosakata tambahan</summary>${(r.lexIt||[]).map((g,i)=>`<p><strong lang="de">${esc(g)}</strong> — ${esc(t.lex?.[i]||"")}</p>`).join("")}</details></section><section id="quiz"></section><p class="source">Bacaan dari Deutsch lernen, CC BY-SA 4.0; glosarium diadaptasi ke bahasa Indonesia.</p>`;
 mountQuiz("read:"+id,questions);
}
function writingList(){
 root.innerHTML=title("Schreiben","Tugas menulis dan terjemahan dengan instruksi Indonesia.")+tabs()+writings.filter(w=>w.cefr===state.level).map(w=>`<article class="card item"><div><strong>${esc(strings["write:"+w.id].title)}</strong><br><small>${w.kind==="compose"?"Karangan":"Terjemahan"}</small></div><button class="primary" data-open="write" data-id="${w.id}">Buka</button></article>`).join("");
}
function write(id){
 const w=writings.find(x=>x.id===id);if(!w){setPage("writing");return;}const t=strings["write:"+id];const key="write:"+id;
 let inner=back("writing")+title(t.title,w.cefr+" · "+w.titleIt)+`<section class="card"><p>${esc(t.brief)}</p><h2>Daftar periksa</h2><ul>${(t.checklist||[]).map(s=>`<li>${esc(s)}</li>`).join("")}</ul></section>`;
 if(w.kind==="compose")inner+=`<section class="card"><label for="composition">Jawabanmu (target asli minimal ${w.minWords} kata)</label><textarea id="composition" data-draft="${key}" maxlength="12000">${esc(state.drafts[key]||"")}</textarea><p id="wordCount" aria-live="polite"></p><p class="muted">Bandingkan sendiri dengan rubrik dan contoh. Aplikasi tidak menilai kualitas karangan secara otomatis.</p><details><summary>Contoh jawaban setelah selesai</summary><p class="model" lang="de">${esc(w.model)}</p></details></section>`;
 else inner+=`<section class="card"><h2>Terjemahkan ke Jerman</h2>${w.items.map((x,i)=>`<div class="card"><label for="trans-${i}">${esc(t.items?.[i]?.q)}</label><input type="text" id="trans-${i}" data-draft="${key}:${i}" value="${esc(state.drafts[key+":"+i]||"")}" maxlength="2000" autocomplete="off"><button class="secondary" data-trans="${i}">Periksa</button><p id="transfb-${i}" role="status"></p></div>`).join("")}<p class="muted">Pemeriksaan hanya mencocokkan contoh jawaban yang tersedia. Kalimat lain yang benar mungkin tidak dikenali.</p></section>`;
 root.innerHTML=inner;updateWordCount();
}
function updateWordCount(){for(const [input,output] of [["composition","wordCount"],["practiceAnswer","examWordCount"]]){const a=document.getElementById(input),b=document.getElementById(output);if(a&&b)b.textContent="Jumlah kata: "+(a.value.trim()?a.value.trim().split(/\s+/).length:0);}}
function soundList(){
 root.innerHTML=title("Aussprache","Latih telinga membedakan bunyi Jerman dengan pasangan kata asli.")+sounds.map(s=>`<article class="card item"><div><strong>${esc(strings["ph:"+s.id].title)}</strong><br><small>${s.cefr} · ${s.pairs.length} pasangan</small></div><button class="primary" data-open="sound" data-id="${s.id}">Latihan</button></article>`).join("")+notice("Rekaman minimal pair menggunakan audio asli. Dengarkan dahulu, lalu tirukan; tidak ada penilaian suara otomatis.");
}
function sound(id){
 const s=sounds.find(x=>x.id===id);if(!s){setPage("sounds");return;}const t=strings["ph:"+id];
 root.innerHTML=back("sounds")+title(t.title,s.cefr+" · Pelafalan")+`<section class="card"><p>${esc(t.note)}</p><p>${esc(t.contrast)}</p></section>${s.pairs.map((p,i)=>`<section class="card"><h2>Pasangan ${i+1}</h2><div class="item"><div><strong lang="de">${esc(p.a)}</strong><br><small>${esc(t.pairs?.[i]?.glossA)}</small></div>${listen(p.a,true)}</div><div class="item"><div><strong lang="de">${esc(p.b)}</strong><br><small>${esc(t.pairs?.[i]?.glossB)}</small></div>${listen(p.b,true)}</div><button class="secondary" data-soundquiz="${i}">Tebak bunyi</button><div id="soundquiz-${i}" role="group" aria-label="Tebak bunyi"></div></section>`).join("")}`;
}
function progress(){
 const entries=Object.entries(state.scores),completed=entries.filter(([,s])=>s.hit>=Math.ceil(s.total*.7)).length;
 root.innerHTML=title("Progres belajar","Data tersimpan di browser ini.")+(!storageOK?notice(storageMessages[storageMode]+" Cadangan JSON tersedia di bawah."):"")+`<div class="stats"><div class="stat"><strong>${entries.length}</strong>Latihan dikerjakan</div><div class="stat"><strong>${completed}</strong>Target 70% tercapai</div></div><section class="card"><h2>Cadangan progres</h2><p>Unduh data pribadi secara lokal. Cadangan dapat memuat jawaban dan catatan pribadi; simpan secara aman dan jangan unggah ke layanan publik. Gunakan satu tab belajar aktif. Tidak ada akun atau sinkronisasi.</p><button class="secondary" data-export="1">Unduh cadangan</button> <button class="secondary" data-reload-local="1">Muat ulang data tersimpan</button><p><label for="backup">Pulihkan dari berkas JSON</label></p><input type="file" id="backup" accept=".json,application/json"><p id="backupStatus" role="status"></p></section><section class="card"><h2>Tampilan</h2><p>Pilih tema. Preferensi tersimpan bersama progres pada perangkat.</p><div class="theme-options" role="group" aria-label="Tema tampilan">${[["system","Sistem"],["light","Terang"],["dark","Gelap"]].map(([id,label])=>`<button class="secondary" data-theme-choice="${id}" aria-pressed="${state.ui.theme===id}">${label}</button>`).join("")}</div></section><section class="card"><h2>Pemasangan dan akses offline</h2><p>Buka melalui Chrome Android, lalu pilih Instal aplikasi atau Tambahkan ke layar utama jika tersedia. Materi teks tersedia offline setelah cache aktif; rekaman audio perlu dimuat terlebih dahulu. Suara perangkat tidak dijamin tersedia offline.</p><p id="offlineStatus" role="status"></p><div class="row"><button class="secondary" data-check-update="1">Periksa pembaruan</button><button class="primary" data-apply-update="1" hidden>Pasang pembaruan</button></div><p class="muted small">Pemasangan pembaruan memuat ulang aplikasi. Selesaikan latihan yang sedang berlangsung di semua tab terlebih dahulu.</p></section><section class="card"><h2>Persiapan ujian A1–B2</h2><p>Paket latihan mini bukan simulasi sertifikasi resmi. Gunakan materi resmi Goethe untuk format ujian yang sesuai.</p><a href="https://www.goethe.de/en/spr/prf/ueb.html" rel="noopener noreferrer">Materi latihan Goethe-Institut</a></section><section class="card"><h2>Sumber dan lisensi</h2><p>Adaptasi dan materi tambahan Siap Ausbildung. Kursus asli Deutsch lernen karya Andrea Bonacci (kode MIT, konten CC BY-SA 4.0). Penggunaan rekaman dan materi mempertahankan atribusi.</p><a href="https://github.com/AndreaBonn/lerne-deutsch" rel="noopener noreferrer">Repository sumber</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener noreferrer">Lisensi materi</a></section>`;
}
function stopAudio(){document.body.classList.remove("audio-open");audioSeq++;player.pause();player.removeAttribute("src");player.load();player.hidden=true;if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl="";}if("speechSynthesis" in window)speechSynthesis.cancel();playerbox.hidden=true;}
async function play(text,recordOnly=false){
 stopAudio();const seq=audioSeq;playerbox.hidden=false;document.body.classList.add("audio-open");status.textContent="Menyiapkan audio Jerman...";
 if(window.Recordings?.has(text)){
  try{const path="../"+Recordings.url(Recordings.hash(Recordings.norm(text)));const res=await fetch(path);if(!res.ok)throw Error("audio");const blob=await res.blob();if(seq!==audioSeq)return;audioUrl=URL.createObjectURL(blob);player.src=audioUrl;player.hidden=false;status.textContent="Rekaman Jerman asli";try{await player.play();}catch(_e){status.textContent="Tekan tombol putar pada pemutar audio.";}return;}catch(_e){if(seq!==audioSeq)return;}
 }
 if(recordOnly){status.textContent="Rekaman belum tersedia offline atau gagal dimuat. Sambungkan internet dan coba lagi.";return;}
 if(!("speechSynthesis" in window)){status.textContent="Perangkat tidak mendukung sintesis suara.";return;}
 const voices=speechSynthesis.getVoices();const voice=voices.find(v=>/^de[-_]DE$/i.test(v.lang))||voices.find(v=>/^de(?:[-_]|$)/i.test(v.lang));
 if(!voice){status.textContent="Suara Jerman belum tersedia. Instal atau aktifkan suara bahasa Jerman di pengaturan perangkat.";return;}
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang="de-DE";utterance.voice=voice;utterance.rate=.9;utterance.onerror=()=>{if(seq===audioSeq)status.textContent="Suara perangkat gagal diputar.";};status.textContent="Suara Jerman dari perangkat (bukan rekaman asli).";speechSynthesis.speak(utterance);
}
document.getElementById("stopAudio").addEventListener("click",stopAudio);
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();root.focus({preventScroll:true});root.scrollIntoView({block:"start"});});
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)setPage(b.dataset.page);});
root.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.retrySupplement){const group=groupFor(page);if(group){loadSupplement(group);render(false);}return;}
 if(b.dataset.audio!==undefined){play(b.dataset.audio,b.dataset.recordOnly==="1");return;}
 if(localized.handle(b)||practice.handle(b)||study.handle(b))return;
 if(b.dataset.themeChoice){if(["system","light","dark"].includes(b.dataset.themeChoice)){state.ui.theme=b.dataset.themeChoice;applyTheme();save();for(const btn of root.querySelectorAll("[data-theme-choice]"))btn.setAttribute("aria-pressed",String(btn.dataset.themeChoice===state.ui.theme));}return;}
 if(b.dataset.checkUpdate){checkUpdate();return;}
 if(b.dataset.applyUpdate){applyUpdate();return;}
 if(b.dataset.level){if(levels.includes(b.dataset.level)){state.level=b.dataset.level;save();render(false);root.querySelector(`[data-level="${state.level}"]`)?.focus({preventScroll:true});}return;}
 if(b.dataset.go){setPage(b.dataset.go);return;}
 if(b.dataset.open){setPage(b.dataset.open,b.dataset.id||"");return;}
 if(["localizedQuiz","homeTools"].includes(b.dataset.jump)){const target=document.getElementById(b.dataset.jump);if(target){target.setAttribute("tabindex","-1");target.focus({preventScroll:true});target.scrollIntoView({block:"start"});}return;}
 if(b.dataset.repeat){render(false);return;}
 if(b.dataset.trans!==undefined){const w=writings.find(x=>x.id===currentId),i=Number(b.dataset.trans);const val=document.getElementById("trans-"+i)?.value||"",a=w?.items[i]?.a||[];const ok=a.some(x=>normalize(x)===normalize(val));const f=document.getElementById("transfb-"+i);if(f){f.textContent=ok?"Cocok dengan jawaban contoh.":"Belum cocok dengan contoh. Jawaban rujukan: "+(a[0]||"");f.className=ok?"good":"bad";}return;}
 if(b.dataset.soundquiz!==undefined){
  const i=Number(b.dataset.soundquiz),s=sounds.find(x=>x.id===currentId),p=s?.pairs[i],box=document.getElementById("soundquiz-"+i);if(!p||!box)return;
  const answer=Math.random()<.5?"a":"b";box.innerHTML=`<div class="row"><button data-audio="${esc(p[answer])}" data-record-only="1">Ulang audio</button>${["a","b"].map(k=>`<button data-sound-answer="${k}" data-correct="${answer}" data-pair="${i}" lang="de">${esc(p[k])}</button>`).join("")}</div><p role="status"></p>`;play(p[answer],true);return;
 }
 if(b.dataset.soundAnswer!==undefined){const box=document.getElementById("soundquiz-"+b.dataset.pair);box.querySelector("p").textContent=b.dataset.soundAnswer===b.dataset.correct?"Benar!":"Belum tepat. Dengarkan kedua bunyi lalu coba kembali.";box.querySelectorAll("[data-sound-answer]").forEach(x=>x.disabled=true);return;}
 if(b.dataset.reloadLocal){if(storageOK||window.confirm("Muat ulang data tersimpan? Perubahan yang belum disimpan pada tab ini dapat hilang."))location.reload();return;}
 if(b.dataset.export){const u=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="siap-ausbildung-cadangan.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
});
root.addEventListener("input",e=>{if(e.target.id==="courseSearch"){study.filter(e.target.value);return;}const key=e.target.dataset.draft;if(validId(key)){state.drafts[key]=e.target.value.slice(0,12000);save();updateWordCount();}});
root.addEventListener("change",async e=>{
 if(e.target.id!=="backup")return;
 const f=e.target.files?.[0],input=e.target,output=document.getElementById("backupStatus");if(!f)return;
 try{
  if(f.size>window.SiapUI.BACKUP_LIMIT)throw Error("large");
  const raw=JSON.parse(await f.text());if(!window.SiapUI.validBackup(raw))throw Error("invalid");
  const next=validateState(raw);
  if(!input.isConnected||page!=="progress")return;
  if(!window.confirm("Ganti progres tersimpan pada perangkat ini dengan isi cadangan? Ekspor progres saat ini dahulu bila diperlukan.")){input.value="";return;}
  // An explicit confirmed restore is the only path that may replace unreadable or externally changed data.
  let result;
  try{const current=disk.getItem(STORAGE);result=window.SiapUI.storeSnapshot(disk,STORAGE,current,next);}catch(_e){result={ok:false,mode:"quota"};}
  if(!result.ok){storageMode=result.mode;storageWarning();output.textContent="Pemulihan tidak tersimpan. Progres tab ini dipertahankan.";input.value="";return;}
  state=next;baseline=result.baseline;storageMode="ready";storageWarning();applyTheme();render(false);
  document.getElementById("backupStatus").textContent="Cadangan berhasil dipulihkan dan disimpan.";
 }catch(_e){if(output?.isConnected){output.textContent="Berkas cadangan tidak valid atau terlalu besar (maksimal 2 MiB).";input.value="";}}
});
const learningWorkerURL=new URL("./sw.js",location.href).href;
const learningControls=()=>navigator.serviceWorker?.controller?.scriptURL===learningWorkerURL;
let registration=null,cacheError=false,checking=false,updateMessage="",updateRequested=false,controllerSeen=learningControls(),externalUpdate=false;
function updateConnectionUI(){
 const connection=document.getElementById("connectionStatus");
 if(connection)connection.textContent=navigator.onLine?"Online":"Offline";
 const o=document.getElementById("offlineStatus"),check=root.querySelector("[data-check-update]"),apply=root.querySelector("[data-apply-update]");
 const ready=learningControls(),waiting=!!registration?.waiting;
 const coverage=ready?"Cache teks aktif.":cacheError?"Cache belum berhasil dipasang.":navigator.serviceWorker?.controller?"Worker kursus asli masih mengontrol halaman.":"Cache belum terkonfirmasi.";
 if(o)o.textContent=coverage+" "+(waiting?"Pembaruan siap dipasang.":updateMessage);
 if(check)check.disabled=!registration||checking||!navigator.onLine;
 if(apply){apply.hidden=!waiting;apply.disabled=!storageOK||externalUpdate;}
 const warning=document.getElementById("updateWarning");if(warning)warning.hidden=!externalUpdate;
}
function watchRegistration(reg){
 registration=reg;
 const watch=worker=>{
  if(!worker)return;
  cacheError=false;
  let installed=false;
  worker.addEventListener("statechange",()=>{
   if(worker.state==="installed"||worker.state==="activating"||worker.state==="activated")installed=true;
   if(worker.state==="redundant"&&!installed){
    cacheError=true;
    updateMessage="Pemasangan pembaruan gagal. Coba lagi saat online.";
   }
   updateConnectionUI();
  });
 };
 watch(reg.installing);reg.addEventListener("updatefound",()=>{watch(reg.installing);updateConnectionUI();});
 updateConnectionUI();
}
async function checkUpdate(){
 if(!registration||checking||!navigator.onLine)return;checking=true;cacheError=false;updateMessage="Memeriksa pembaruan…";updateConnectionUI();
 try{await registration.update();if(!cacheError)updateMessage=registration.installing?"Pembaruan sedang diunduh.":registration.waiting?"":"Tidak ada pembaruan yang terdeteksi.";}catch(_e){updateMessage="Pemeriksaan gagal. Coba kembali saat online.";}finally{checking=false;updateConnectionUI();}
}
function applyUpdate(){
 if(!registration?.waiting||updateRequested||externalUpdate)return;
 if(!storageOK){updateMessage="Ekspor cadangan dan pulihkan penyimpanan sebelum memasang pembaruan.";updateConnectionUI();return;}
 updateRequested=true;registration.waiting.postMessage({type:"SIAP_SKIP_WAITING"});
}
window.addEventListener("online",updateConnectionUI);window.addEventListener("offline",updateConnectionUI);
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(updateRequested&&storageOK){location.reload();return;}
  if(controllerSeen){externalUpdate=true;updateMessage="Versi baru aktif. Selesaikan sesi, ekspor cadangan jika diperlukan, lalu muat ulang.";}
  controllerSeen=learningControls();updateConnectionUI();
 });
 navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(watchRegistration).catch(()=>{cacheError=true;updateConnectionUI();});
}
// On initial load keep the natural tab order; only user navigation moves focus.
render(false);
})();
