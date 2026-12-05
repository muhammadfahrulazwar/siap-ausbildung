(function(){
"use strict";
const source=window.SIAP_SOURCE||{units:[],readings:[],strings:{}};
const strings=source.strings, lessons=window.SIAP_LESSONS||[], levels=["A1","A2","B1","B2"];
const root=document.getElementById("main"), player=document.getElementById("audioPlayer"), playerbox=document.getElementById("playerbox"), status=document.getElementById("audioStatus");
const STORAGE="siap-ausbildung.preview.v1";
const esc=v=>String(v??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);
const plain=v=>String(v??"").replace(/<[^>]*>/g,"");
const validId=s=>typeof s==="string"&&/^[a-z0-9:-]{1,100}$/.test(s);
const initial=()=>({scores:{},drafts:{},level:"A1",study:SiapStudy.empty(),practice:window.SiapPractice.empty()});
function validateState(raw){
 const result=initial();
 if(!raw||typeof raw!=="object")return result;
 if(levels.includes(raw.level))result.level=raw.level;
 result.study=SiapStudy.restore(raw.study);
 result.practice=window.SiapPractice.restore(raw.practice);
 for(const [key,val] of Object.entries(raw.scores||{}))if(validId(key)&&val&&Number.isInteger(val.hit)&&Number.isInteger(val.total)&&val.total>0&&val.total<100&&val.hit>=0&&val.hit<=val.total)result.scores[key]={hit:val.hit,total:val.total};
 for(const [key,val] of Object.entries(raw.drafts||{}))if(validId(key)&&typeof val==="string"&&val.length<=12000)result.drafts[key]=val;
 return result;
}
let storageOK=true,state=initial();
try{state=validateState(JSON.parse(localStorage.getItem(STORAGE)||"null"));}catch(_e){storageOK=false;}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(state));storageOK=true;}catch(_e){storageOK=false;}}
let page="home",currentId="",audioUrl="",audioSeq=0,quizSerial=0;
const readings=source.readings.filter(r=>levels.includes(r.cefr)&&strings["read:"+r.id]);
const writings=(window.WRITING||[]).filter(r=>levels.includes(r.cefr)&&strings["write:"+r.id]);
const sounds=(window.PHONETICS||[]).filter(r=>strings["ph:"+r.id]);
const title=(t,s="")=>`<h1>${esc(t)}</h1>${s?`<p class="muted">${esc(s)}</p>`:""}`;
const notice=t=>`<div class="notice" role="note">${esc(t)}</div>`;
const back=(p)=>`<button class="back secondary" data-go="${p}">← Kembali</button>`;
const listen=(t,recordOnly=false,label="Dengar")=>`<button type="button" class="listen secondary" data-audio="${esc(t)}"${recordOnly?' data-record-only="1"':""} aria-label="${esc(label)}">${esc(label)}</button>`;
const scoreText=id=>state.scores[id]?`${state.scores[id].hit}/${state.scores[id].total} benar`:"Belum dilatih";
const tabs=()=>`<div class="levels" role="group" aria-label="Pilih level">${levels.map(l=>`<button class="level" data-level="${l}" aria-pressed="${l===state.level}">${l}</button>`).join("")}</div>`;
const study=SiapStudy.create({root,esc,listen,back,title,notice,tabs,save,go:setPage,rerender:()=>render(false),getState:()=>state});
const practice=window.SiapPractice.create({root,esc,listen,back,title,notice,save,go:setPage,rerender:()=>render(false),mountQuiz,getState:()=>state});
function setPage(next,id="",focus=true){practice.stopTimer();page=next;currentId=id;stopAudio();render(focus);}
function render(focus=true){
 document.querySelectorAll("nav [data-page]").forEach(b=>{const selected=b.dataset.page===(page==="lesson"||page==="detail"||study.supports(page)||practice.supports(page)?"home":page==="read"?"reading":page==="write"?"writing":page==="sound"?"sounds":page);if(selected)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
 if(page==="home")home();else if(page==="lesson")lesson(currentId);else if(page==="detail")detail();else if(page==="reading")readingList();else if(page==="read")reading(currentId);else if(page==="writing")writingList();else if(page==="write")write(currentId);else if(page==="sounds")soundList();else if(page==="sound")sound(currentId);else if(study.supports(page))study.render(page,currentId);else if(practice.supports(page))practice.render(page,currentId);else progress();
 if(focus){root.focus({preventScroll:true});window.scrollTo(0,0);}
}
function home(){
 const ls=lessons.filter(l=>l.level===state.level);const done=ls.filter(l=>state.scores["lesson:"+l.id]?.hit>=Math.ceil(l.questions.length*.7)).length;
 const lv=strings["level:"+state.level];
 root.innerHTML=title("Belajar bahasa Jerman","A1–B2 · Siap Ausbildung")+study.summary()+practice.summary()+tabs()+`<section class="hero"><h2>${esc(lv?.name||state.level)}</h2><p>${esc(lv?.desc||"")}</p><p>${done}/${ls.length} latihan pengantar tuntas (minimal 70%).</p><progress value="${done}" max="${ls.length||1}"></progress></section><h2>Materi pengantar ${state.level}</h2><p class="muted small">Pratinjau: teori dan latihan lengkap belum seluruhnya diterjemahkan.</p>${ls.map(l=>`<article class="card item"><div><strong>${esc(l.title)}</strong><br><small>${esc(scoreText("lesson:"+l.id))}</small></div><button class="primary" data-open="lesson" data-id="${l.id}">Mulai</button></article>`).join("")}${state.level==="A1"?'<article class="card"><h2>Pelajaran asli: sapaan dan kopi</h2><p>Terjemahan rinci dari pelajaran pertama Deutsch lernen, dengan contoh dan dialog asli.</p><button class="primary" data-open="detail">Buka pelajaran</button></article>':""}<section class="card"><h2>Kursus asli lengkap</h2><p>Seluruh pelajaran dan fitur asli (bahasa pengantar Inggris dan bahasa lain) tetap tersedia secara terpisah. Progres tidak tersinkron ke pratinjau.</p><a class="button secondary" href="../index.html">Buka kursus asli</a></section>`;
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
  if(answers.size===questions.length){const hit=[...answers.values()].filter(Boolean).length;const old=state.scores[id];if(!old||old.total!==questions.length||hit>old.hit){state.scores[id]={hit,total:questions.length};save();}document.getElementById("quizResult").innerHTML=`<section class="card"><h2>${hit}/${questions.length} benar</h2><p>${hit>=Math.ceil(questions.length*.7)?"Target latihan pengantar tercapai.":"Ulangi bagian yang masih sulit."}</p><button data-repeat="1" class="primary">Ulangi latihan</button></section>`;}
 });
}
function lesson(id){
 const l=lessons.find(x=>x.id===id);if(!l){setPage("home");return;}
 const listening=l.examples[l.examples.length-1][0];
 root.innerHTML=back("home")+title(l.title,l.level+" · Materi pengantar")+`<section class="card"><h2>Penjelasan</h2><p>${esc(l.theory)}</p></section><h2>Contoh dan kosakata</h2>${l.examples.map(([de,id])=>`<div class="card item"><div><strong lang="de">${esc(de)}</strong><br><small>${esc(id)}</small></div>${listen(de)}</div>`).join("")}<section class="card"><h2>Mendengarkan</h2><p>Dengarkan kalimat terakhir tanpa melihat transkrip. Ulangi dengan suara keras, lalu periksa.</p>${listen(listening,false,"Putar audio")}<details><summary>Tampilkan transkrip</summary><p lang="de">${esc(listening)}</p></details></section><section class="card"><h2>Berbicara</h2><p>${esc(l.speaking)}</p><p class="muted">Latihan mandiri: tidak ada penilaian pelafalan otomatis.</p></section><section class="card"><h2>Menulis</h2><p>${esc(l.writing)}</p><label for="lessonDraft">Catatan jawaban (tersimpan di perangkat)</label><textarea id="lessonDraft" data-draft="lesson:${id}" maxlength="12000">${esc(state.drafts["lesson:"+id]||"")}</textarea></section><section id="quiz"></section>`;
 mountQuiz("lesson:"+id,l.questions);
}
function detail(){
 const original=source.units.flatMap(u=>u.lessons||[]).find(l=>l.id==="a1-u01-l1");const t=strings["lesson:a1-u01-l1"];
 if(!original||!t){root.innerHTML=back("home")+notice("Materi belum dapat dimuat.");return;}
 const vocab=(original.vocab||[]).map((v,i)=>[v.it,t.vocab?.[i]||""]);
 const examples=(original.grammar?.examples||[]).map((v,i)=>[v.it,t.grammar?.examples?.[i]?.tr||""]);
 const dialogues=(original.dialogue?.lines||[]).map((v,i)=>[v.it,t.dialogue?.[i]||""]);
 const rows=list=>list.map(([de,id])=>`<article class="card item"><div><strong lang="de">${esc(de)}</strong><br><small>${esc(id)}</small></div>${listen(de)}</article>`).join("");
 const q=(original.exercises||[]).map((x,i)=>({core:x,overlay:t.exercises?.[i]})).filter(x=>x.core.t==="mcq"&&x.overlay?.opts).map(x=>({q:plain(x.overlay.q),opts:x.overlay.opts,a:x.core.a,why:plain(x.overlay.why)}));
 root.innerHTML=back("home")+title(t.title,"A1 · Adaptasi pelajaran asli")+`<section class="card"><h2>Tujuan</h2><ul>${(t.objectives||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>${(t.theory||[]).map(b=>`<section class="card">${b.h?`<h2>${esc(b.h)}</h2>`:""}${[b.p,b.contrast,b.trap,b.tip].filter(Boolean).map(x=>`<p>${esc(plain(x))}</p>`).join("")}${b.list?`<ul>${b.list.map(x=>`<li>${esc(plain(x))}</li>`).join("")}</ul>`:""}</section>`).join("")}<section class="card"><h2>${esc(t.grammar?.title)}</h2><p>${esc(plain(t.grammar?.note))}</p>${(t.grammar?.table?.rows||[]).map(r=>`<p lang="de">${r.map(x=>esc(plain(x))).join(" · ")}</p>`).join("")}</section><h2>Contoh</h2>${rows(examples)}<h2>Kosakata</h2>${rows(vocab)}<h2>Dialog</h2>${rows(dialogues)}<section class="card"><h2>${esc(t.culture?.title)}</h2><p>${esc(plain(t.culture?.text).replace(/\\s+/g," "))}</p></section><section id="quiz"></section><p class="source">Deutsch lernen — Andrea Bonacci, CC BY-SA 4.0. Latihan lengkap pelajaran ini tersedia pada kursus asli.</p><a class="button secondary" href="../index.html#/lezione?id=a1-u01-l1">Buka latihan lengkap (kursus asli)</a>`;
 mountQuiz("lesson:a1-original",q);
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
function updateWordCount(){const a=document.getElementById("composition"),b=document.getElementById("wordCount");if(a&&b)b.textContent="Jumlah kata: "+(a.value.trim()?a.value.trim().split(/\s+/).length:0);}
function soundList(){
 root.innerHTML=title("Aussprache","Latih telinga membedakan bunyi Jerman dengan pasangan kata asli.")+sounds.map(s=>`<article class="card item"><div><strong>${esc(strings["ph:"+s.id].title)}</strong><br><small>${s.cefr} · ${s.pairs.length} pasangan</small></div><button class="primary" data-open="sound" data-id="${s.id}">Latihan</button></article>`).join("")+notice("Rekaman minimal pair menggunakan audio asli. Dengarkan dahulu, lalu tirukan; tidak ada penilaian suara otomatis.");
}
function sound(id){
 const s=sounds.find(x=>x.id===id);if(!s){setPage("sounds");return;}const t=strings["ph:"+id];
 root.innerHTML=back("sounds")+title(t.title,s.cefr+" · Pelafalan")+`<section class="card"><p>${esc(t.note)}</p><p>${esc(t.contrast)}</p></section>${s.pairs.map((p,i)=>`<section class="card"><h2>Pasangan ${i+1}</h2><div class="item"><div><strong lang="de">${esc(p.a)}</strong><br><small>${esc(t.pairs?.[i]?.glossA)}</small></div>${listen(p.a,true)}</div><div class="item"><div><strong lang="de">${esc(p.b)}</strong><br><small>${esc(t.pairs?.[i]?.glossB)}</small></div>${listen(p.b,true)}</div><button class="secondary" data-soundquiz="${i}">Tebak bunyi</button><div id="soundquiz-${i}" role="group" aria-label="Tebak bunyi"></div></section>`).join("")}`;
}
function progress(){
 const entries=Object.entries(state.scores),completed=entries.filter(([,s])=>s.hit>=Math.ceil(s.total*.7)).length;
 root.innerHTML=title("Progres belajar","Data tersimpan di browser ini.")+(!storageOK?notice("Penyimpanan tidak tersedia. Ekspor cadangan agar data tidak hilang."):"")+`<div class="stats"><div class="stat"><strong>${entries.length}</strong>Latihan dikerjakan</div><div class="stat"><strong>${completed}</strong>Target 70% tercapai</div></div><section class="card"><h2>Cadangan progres</h2><p>Unduh data pribadi secara lokal. Jangan hapus data situs sebelum membuat cadangan. Tidak ada akun atau sinkronisasi.</p><button class="secondary" data-export="1">Unduh cadangan</button><p><label for="backup">Pulihkan dari berkas JSON</label></p><input type="file" id="backup" accept=".json,application/json"><p id="backupStatus" role="status"></p></section><section class="card"><h2>Pemasangan Android</h2><p>Buka halaman melalui Chrome, pilih menu titik tiga, lalu Instal aplikasi atau Tambahkan ke layar utama. Materi teks tersedia offline setelah cache selesai; rekaman audio hanya tersedia offline setelah pernah dimuat. Suara sistem bergantung pada perangkat.</p><p id="offlineStatus" role="status">${navigator.serviceWorker?.controller?"Cache aplikasi aktif.":"Status cache belum terkonfirmasi."}</p></section><section class="card"><h2>Ujian B2</h2><p>Pratinjau ini bukan simulasi sertifikasi resmi. Gunakan materi resmi Goethe untuk persiapan Lesen, Hören, Schreiben, Sprechen.</p><a href="https://www.goethe.de/en/spr/prf/ueb.html" rel="noopener noreferrer">Materi latihan Goethe-Institut</a></section><section class="card"><h2>Sumber dan lisensi</h2><p>Adaptasi dan materi tambahan Siap Ausbildung. Kursus asli Deutsch lernen karya Andrea Bonacci (kode MIT, konten CC BY-SA 4.0). Penggunaan rekaman dan materi mempertahankan atribusi.</p><a href="https://github.com/AndreaBonn/lerne-deutsch" rel="noopener noreferrer">Repository sumber</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener noreferrer">Lisensi materi</a></section>`;
}
function stopAudio(){audioSeq++;player.pause();player.removeAttribute("src");player.load();player.hidden=true;if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl="";}if("speechSynthesis" in window)speechSynthesis.cancel();playerbox.hidden=true;}
async function play(text,recordOnly=false){
 stopAudio();const seq=audioSeq;playerbox.hidden=false;status.textContent="Menyiapkan audio Jerman...";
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
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)setPage(b.dataset.page);});
root.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.audio!==undefined){play(b.dataset.audio,b.dataset.recordOnly==="1");return;}
 if(practice.handle(b)||study.handle(b))return;
 if(b.dataset.level){state.level=b.dataset.level;save();render(false);return;}
 if(b.dataset.go){setPage(b.dataset.go);return;}
 if(b.dataset.open){setPage(b.dataset.open,b.dataset.id||"");return;}
 if(b.dataset.repeat){render(false);return;}
 if(b.dataset.trans!==undefined){const w=writings.find(x=>x.id===currentId),i=Number(b.dataset.trans);const val=document.getElementById("trans-"+i)?.value||"",a=w?.items[i]?.a||[];const ok=a.some(x=>normalize(x)===normalize(val));const f=document.getElementById("transfb-"+i);if(f){f.textContent=ok?"Cocok dengan jawaban contoh.":"Belum cocok dengan contoh. Jawaban rujukan: "+(a[0]||"");f.className=ok?"good":"bad";}return;}
 if(b.dataset.soundquiz!==undefined){
  const i=Number(b.dataset.soundquiz),s=sounds.find(x=>x.id===currentId),p=s?.pairs[i],box=document.getElementById("soundquiz-"+i);if(!p||!box)return;
  const answer=Math.random()<.5?"a":"b";box.innerHTML=`<div class="row"><button data-audio="${esc(p[answer])}" data-record-only="1">Ulang audio</button>${["a","b"].map(k=>`<button data-sound-answer="${k}" data-correct="${answer}" data-pair="${i}" lang="de">${esc(p[k])}</button>`).join("")}</div><p role="status"></p>`;play(p[answer],true);return;
 }
 if(b.dataset.soundAnswer!==undefined){const box=document.getElementById("soundquiz-"+b.dataset.pair);box.querySelector("p").textContent=b.dataset.soundAnswer===b.dataset.correct?"Benar!":"Belum tepat. Dengarkan kedua bunyi lalu coba kembali.";box.querySelectorAll("[data-sound-answer]").forEach(x=>x.disabled=true);return;}
 if(b.dataset.export){const u=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="siap-ausbildung-cadangan.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
});
root.addEventListener("input",e=>{if(e.target.id==="courseSearch"){study.filter(e.target.value);return;}const key=e.target.dataset.draft;if(validId(key)){state.drafts[key]=e.target.value.slice(0,12000);save();updateWordCount();}});
root.addEventListener("change",async e=>{if(e.target.id!=="backup")return;const f=e.target.files?.[0],s=document.getElementById("backupStatus");if(!f)return;try{if(f.size>2*1024*1024)throw Error("large");const raw=JSON.parse(await f.text());if(!raw||typeof raw!=="object"||!raw.scores||!raw.drafts)throw Error("invalid");if(!window.confirm("Ganti progres pratinjau pada perangkat ini dengan isi cadangan?"))return;state=validateState(raw);save();render(false);}catch(_e){s.textContent="Berkas cadangan tidak valid."; }});
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{const o=document.getElementById("offlineStatus");if(o)o.textContent="Pemasangan cache gagal; gunakan koneksi internet.";});
render();
})();
