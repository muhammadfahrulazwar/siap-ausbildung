(function(){
"use strict";
const source=window.SIAP_SOURCE||{units:[],readings:[],strings:{}};
const strings=source.strings, lessons=window.SIAP_LESSONS||[], levels=["A1","A2","B1","B2"];
const root=document.getElementById("main"), player=document.getElementById("audioPlayer"), playerbox=document.getElementById("playerbox"), status=document.getElementById("audioStatus");
const homeTitle=document.title;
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
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#16232e":"#f8efdf");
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
 const body=error?
  `<section class="card empty"><img src="art/illustration-empty.svg" width="104" alt=""><h2>Gagal memuat materi</h2><p role="alert">Periksa koneksi atau pastikan cache offline aktif. Progres tersimpan tetap tersedia.</p><button type="button" class="primary orange wide" data-retry-supplement="1">Coba lagi</button></section><button type="button" class="secondary" data-go="practice">Kembali ke latihan</button>`:
  `<section class="card">${heading("Sedang memuat…","clock","blue")}<p role="status">Menyiapkan materi. Kamu dapat membuka bagian lain sambil menunggu.</p><div class="loading-placeholder" aria-hidden="true"><div></div><span></span><span></span></div></section>`;
 root.innerHTML=back("practice")+title(error?"Materi belum bisa dimuat":"Memuat materi",label,"Status aplikasi")+
  columns(body,`<section class="card">${heading("Akses offline","cloud")}<p>Materi teks dapat dibuka setelah cache belajar aktif.</p><button type="button" class="secondary" data-open="update">Periksa status aplikasi</button></section>`);
 if(!error)root.setAttribute("aria-busy","true");
 if(state==="idle")loadSupplement(group);
}
const icon=name=>`<span class="icon icon-${name}" aria-hidden="true"></span>`;
const symbol=(name,tone)=>`<span class="symbol ${tone}">${icon(name)}</span>`;
const heading=(text,name,tone="green")=>`<h2 class="headingicon">${symbol(name,tone)}${esc(text)}</h2>`;
const pageArtwork={reading:"book-watercolor",writing:"writing-watercolor",sounds:"sound-watercolor",vocabulary:"cards-watercolor",b2:"city-river",examcenter:"exam-watercolor"};
const title=(t,s="",kicker="")=>pageArtwork[page]?paint(t,s,kicker,pageArtwork[page],"pagehead secondary-paint"):`<div class="pagehead">${kicker?`<p class="kicker">${esc(kicker)}</p>`:""}<h1>${esc(t)}</h1>${s?`<p>${esc(s)}</p>`:""}</div>`;
const notice=(t,tone="blue")=>`<div class="notice ${tone}" role="note">${icon("info")}<span>${esc(t)}</span></div>`;
const back=(p,id="")=>`<button type="button" class="back" data-go="${p}"${id?` data-id="${esc(id)}"`:""}>${icon("back")}Kembali</button>`;
const listen=(t,recordOnly=false,label="Dengar")=>`<button type="button" class="listen secondary" data-audio="${esc(t)}"${recordOnly?' data-record-only="1"':""} aria-label="${esc(label)}">${icon("sound")}${esc(label)}</button>`;
const columns=(primary,rail)=>`<div class="columns"><div class="primarycol">${primary}</div><aside class="rail">${rail}</aside></div>`;
const entry=(page,label,description,name,tone="green",id="",className="entry")=>`<button type="button" class="${className} tone-icon-${tone}" data-open="${page}"${id?` data-id="${esc(id)}"`:""}>${symbol(name,tone)}<span class="grow"><strong>${esc(label)}</strong>${description?`<small>${esc(description)}</small>`:""}</span>${className==="entry"?icon("arrow"):""}</button>`;
const tile=(page,label,description,name,tone,id="")=>entry(page,label,description,name,tone,id,`tile tone-${tone}`);
const hero=(label,summary,kicker,img="study",home=false)=>`<section class="hero ${home?"welcome":"unit"}"><div class="herotext"><p class="kicker">${esc(kicker)}</p><${home?"h1":"h2"}>${esc(label)}</${home?"h1":"h2"}><p>${esc(summary)}</p></div><img alt="" src="art/illustration-${img}.svg"></section>`;
const percent=(value,max)=>max?Math.round(100*value/max):0;
const meter=(value,max,label)=>`<progress aria-label="${esc(label)}" value="${Math.min(value,max)}" max="${max||1}"></progress><div class="meterbar"><span>${value} dari ${max}</span><strong>${percent(value,max)}%</strong></div>`;
const empty=(label,description)=>`<section class="card empty"><img src="art/illustration-empty.svg" width="104" alt=""><h2>${esc(label)}</h2><p>${esc(description)}</p></section>`;
const dashboard=level=>window.SiapUI.dashboard(window.SiapLocalized.units,window.SiapLocalized.lessons,state.scores,level,state.ui.resume);
const art=(name,className="")=>`<img class="${className}" src="art/watercolor/${name}.webp" alt="" decoding="async">`;
const paint=(label,summary,kicker,artwork="city-river",kind="")=>`<section class="paint ${kind}">${art(artwork,"paint-art")}<div class="paint-copy">
 ${kicker?`<p class="kicker">${esc(kicker)}</p>`:""}<h1>${esc(label)}</h1>${summary?`<p>${esc(summary)}</p>`:""}</div></section>`;
const levelNames={A1:["Der Anfang","Awal perjalanan"],A2:["Entdecken","Mulai menjelajah"],B1:["Auf dem Weg","Semakin mandiri"],B2:["Bereit für Deutschland","Siap melangkah"]};
const atlas=(home=false)=>`<div class="atlas${home?" atlas-home":""}" role="group" aria-label="Pilih tahap CEFR">${levels.map(level=>`<button type="button" class="atlas-step" data-stage="${level.toLowerCase()}" ${home?`data-course-level="${level}"`:`data-level="${level}" aria-pressed="${level===state.level}"`}><span class="stage-mark">${level}</span><span class="stage-copy"><strong lang="de">${levelNames[level][0]}</strong><small>${levelNames[level][1]}</small>${!home?`<small class="stage-status">${level===state.level?"✓ Level pilihan":"Tersedia"}</small>`:""}</span></button>`).join("")}</div>`;
const artTile=(route,label,summary,artwork,tone)=>`<button type="button" class="tile art-tile tone-${tone}" data-open="${route}">${art(artwork)}<span class="grow"><strong>${esc(label)}</strong>${summary?`<small>${esc(summary)}</small>`:""}</span>${icon("arrow")}</button>`;
const views={heading,columns,entry,tile,hero,meter,empty,dashboard,icon,symbol,art,paint,atlas};
const scoreText=id=>state.scores[id]?`${state.scores[id].hit}/${state.scores[id].total} benar`:"Belum dilatih";
const tabs=()=>`<div class="levels" role="group" aria-label="Pilih level">${levels.map(l=>`<button class="level" data-level="${l}" aria-pressed="${l===state.level}">${l}</button>`).join("")}</div>`;
const study=SiapStudy.create({views,vocabBack:()=>back(vocabOrigin.page,vocabOrigin.id),root,esc,listen,back,title,notice,tabs,save,go:setPage,rerender:()=>render(false),getState:()=>state});
const localized=window.SiapLocalized.create({views,root,esc,listen,back,title,save,go:setPage,getState:()=>state,record:(id,i,q,ok)=>study.record(id,i,q,ok)});
const practice=window.SiapPractice.create({views,decorate:addContextRail,root,esc,listen,back,title,notice,save,go:setPage,rerender:()=>render(false),mountQuiz,stopAudio,getState:()=>state});
const themeToggle=document.getElementById("themeToggle");
const refreshThemeToggle=()=>{
 const dark=state.ui.theme==="dark"||(state.ui.theme==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
 themeToggle.setAttribute("aria-label",dark?"Gunakan tema terang":"Gunakan tema gelap");
 themeToggle.firstElementChild.className="icon icon-"+(dark?"sun":"moon");
};
function chooseTheme(theme){
 state.ui.theme=theme;applyTheme();refreshThemeToggle();save();
 for(const button of root.querySelectorAll("[data-theme-choice]"))button.setAttribute("aria-pressed",String(button.dataset.themeChoice===theme));
}
themeToggle.addEventListener("click",()=>chooseTheme(themeToggle.firstElementChild.classList.contains("icon-sun")?"light":"dark"));
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",refreshThemeToggle);
refreshThemeToggle();
const courseRoutes=["course","localizedunit","detail","lesson"];
const settingsRoutes=["settings","backup","backup-confirm","update"];
const returnPoints=new Map();
let pendingBackup=null,vocabOrigin={page:"vocabulary",id:""};
function setPage(next,id="",focus=true,returning=false){
 if(next!=="backup-confirm")pendingBackup=null;
 if(next==="vocab"&&page!=="vocab")vocabOrigin={page,id:currentId};
 if(focus&&!returning&&next!==page&&document.activeElement instanceof HTMLElement&&root.contains(document.activeElement)){
  const sourceButton=document.activeElement;
  returnPoints.set(page+":"+currentId,{scroll:window.scrollY,open:sourceButton.dataset.open,id:sourceButton.dataset.id});
 }
 if(next==="localizedunit"&&window.SiapLocalized.units.has(id)){
  const level=id.slice(0,2).toUpperCase();
  if(state.level!==level){state.level=level;save();}
 }
 localized.closeFocus();practice.stopTimer();page=next;currentId=id;stopAudio();
 if(next==="detail"){
  const e=window.SiapLocalized.lessons.get(id),lv=e?.core.cefr;
  if(levels.includes(lv)&&e.unit.lessons.some(l=>l.id===id)){state.ui.resume[lv]=id;state.level=lv;save();}
 }
 render(focus);
 if(returning){
  const point=returnPoints.get(page+":"+currentId);
  if(point){
   const trigger=[...root.querySelectorAll("[data-open]")].find(b=>b.dataset.open===point.open&&b.dataset.id===point.id);
   trigger?.focus({preventScroll:true});window.scrollTo(0,point.scroll);
  }
 }
}
function render(focus=true){
 root.dataset.view=page;
 delete root.dataset.noResults;
 root.removeAttribute("aria-busy");
 const parent=courseRoutes.includes(page)?"course":settingsRoutes.includes(page)?"settings":["home","progress"].includes(page)?page:page==="lernpass"?"progress":"practice";
 const trail=document.getElementById("pageTrail");
 trail.textContent={home:"Beranda",course:"Belajar",practice:"Latihan",progress:"Progres",settings:"Pengaturan"}[parent];
 document.querySelectorAll("nav [data-page]").forEach(b=>{
  if(b.dataset.page===parent)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
 });
 const group=groupFor(page);
 if(group&&supplement.status(group)!=="ready")supplementPage(group);
 else if(page==="home")home();
 else if(page==="lesson")lesson(currentId);
 else if(page==="detail"||page==="localizedunit")localized.render(page,currentId);
 else if(page==="reading")readingList();
 else if(page==="read")reading(currentId);
 else if(page==="writing")writingList();
 else if(page==="write")write(currentId);
 else if(page==="sounds")soundList();
 else if(page==="sound")sound(currentId);
 else if(page==="practice")practiceHub();
 else if(study.supports(page))study.render(page,currentId);
 else if(practice.supports(page))practice.render(page,currentId);
 else if(page==="progress")progress();
 else if(page==="lernpass")lernpass();
 else settings();
 addContextRail();
 for(const p of root.querySelectorAll("progress:not([aria-label])"))p.setAttribute("aria-label","Progres latihan");
 const heading=root.querySelector("h1");document.title=page==="home"||!heading?homeTitle:heading.textContent+" · Siap Ausbildung";
 updateConnectionUI();
 if(focus){root.focus({preventScroll:true});window.scrollTo(0,0);}
}
function passCard(){
 return `<section class="card pass-card"><div><p class="kicker">Paspor belajar</p><h2>Lernpass</h2><p>Lihat stempel unit yang telah kamu capai.</p><button type="button" class="secondary" data-open="lernpass">Buka Lernpass ${icon("arrow")}</button></div>${art("passport-watercolor")}</section>`;
}
function home(){
 const d=dashboard(state.level),a=SiapStudy.stats(state.study);
 const started=!!(state.ui.resume[state.level]||d.done||d.tests||d.summaries.some(({unit})=>unit.lessons.some(l=>state.scores["localized:"+l.id])));
 const resume=started&&d.next?`<section class="card journey-ticket"><div><span class="level-label">${state.level}</span><h2>${esc(d.next.title)}</h2>${meter(d.done,d.total,"Pelajaran mencapai target")}</div>${art("lesson-book")}<button type="button" class="primary orange wide" data-open="detail" data-id="${esc(d.next.id)}" data-resume="1">${d.next.completed?"Ulangi pelajaran":"Lanjut belajar"} ${icon("arrow")}</button></section>`:
  `<section class="card journey-ticket"><div><h2>Pilih level belajar</h2><p>Mulai dari tahap yang sesuai dengan kemampuanmu.</p>${tabs()}</div>${art("lesson-book")}${d.next?`<button type="button" class="primary orange wide" data-open="detail" data-id="${esc(d.next.id)}" data-resume="1">Mulai pelajaran ${icon("arrow")}</button>`:""}<button type="button" class="textlink" data-open="placement">Tes penempatan ${icon("arrow")}</button></section>`;
 const daily=`<section class="card daycard"><div class="headingicon">${symbol("target","orange")}<div><h2>Target harian</h2><small>Jawaban & pengulangan</small></div></div>${meter(a.today,a.goal,"Target aktivitas harian")}<button type="button" class="textlink" data-open="today">Atur target harian ${icon("arrow")}</button></section>`;
 const quick=`<section class="quicktools"><div class="section"><h2>Akses cepat</h2><button type="button" class="textlink" data-open="practice">Semua latihan ${icon("arrow")}</button></div><div class="quick-grid">${
  artTile("course","Materi","","book-watercolor","green")+
  artTile("vocabulary","Kosakata","","cards-watercolor","yellow")+
  artTile("ausbildung","Ausbildung","","work-watercolor","orange")+
  artTile("examcenter","Simulasi ujian","","exam-watercolor","blue")
 }</div></section>`;
 root.innerHTML=`<div id="homeWelcome">${paint(started?"Selamat belajar kembali!":"Mulai perjalananmu.","Belajar bahasa Jerman A1–B2 untuk persiapan Ausbildung.","Dein Weg nach Deutschland","train-window","welcome-paint")}</div>
 <div class="home-bento"><div class="home-main">${resume}${quick}</div><div class="home-side">${daily}${passCard()}</div></div>
 <section class="home-route"><div class="section"><h2>Perjalanan belajarmu</h2><button type="button" class="textlink" data-open="course">Lihat kurikulum ${icon("arrow")}</button></div>${atlas(true)}</section>`;
}
function practiceHub(){
 const a=SiapStudy.stats(state.study);
 const skills=artTile("reading","Bacaan","Teks dan pemahaman","book-watercolor","green")+
  artTile("writing","Menulis","Karangan dan terjemahan","writing-watercolor","yellow")+
  artTile("sounds","Menyimak","Pelafalan dan bunyi","sound-watercolor","blue")+
  artTile("vocabulary","Kosakata","Daftar kata dan flashcard","cards-watercolor","yellow")+
  artTile("ausbildung","Ausbildung","Latihan dunia kerja","work-watercolor","orange")+
  artTile("examcenter","Simulasi ujian","Paket mini A1–B2","exam-watercolor","purple");
 const review=entry("review","Ulangi kosakata",a.due+" kartu jatuh tempo","cards")+
  entry("mistakes","Catatan kesalahan",a.mistakes+" perlu diperkuat","alert","orange")+
  entry("today","Belajar hari ini",a.today+" dari "+a.goal+" aktivitas","clock","blue");
 root.innerHTML=paint("Latihan","Pilih keterampilan atau persiapan yang ingin diperkuat.","Ruang latihan")+columns(
  `<div class="practice-grid">${skills}</div><div class="stack">${entry("b2","Latihan empat keterampilan B2","Paket latihan bebas","layers","blue")}${entry("placement","Tes penempatan level","Kosakata dan tata bahasa A1–B2","target")}</div>`,
  `<section class="card">${heading("Review belajar","refresh")}<div class="stack">${review}</div></section>`);
}
function addContextRail(){
 if(root.querySelector(".columns"))return;
 const head=root.querySelector(".pagehead");
 if(!head)return;
 const rails={
  reading:["Bacaan","book","Gunakan teks, terjemahan, dan pertanyaan untuk melatih pemahaman.","sounds","Latihan menyimak"],
  read:["Pemahaman bacaan","book","Baca teks sebelum menjawab pertanyaan.","reading","Daftar bacaan"],
  writing:["Menulis","pen","Pilih karangan atau terjemahan sesuai level.","reading","Daftar bacaan"],
  write:["Draf tulisan","file","Draf tersimpan di browser ini.","writing","Daftar latihan menulis"],
  sounds:["Pelafalan","ear","Dengarkan perbedaan bunyi sebelum memilih jawaban.","reading","Daftar bacaan"],
  sound:["Rekaman asli","sound","Ketersediaan rekaman bergantung pada jaringan dan cache audio.","sounds","Daftar latihan bunyi"],
  vocab:["Kartu kosakata","cards","Simpan kata untuk mengulangnya dengan flashcard.","review","Ulangi kosakata"],
  review:["Jadwal review","clock","Jadwal mengikuti penilaianmu setelah membalik kartu.","vocabulary","Daftar kosakata"],
  flashcard:["Cara menilai","cards","Ingat jawabannya, lalu pilih tingkat kesulitan setelah kartu dibalik.","review","Kembali ke review"],
  mistakes:["Catatan latihan","list","Jawaban keliru dari latihan objektif dapat diulang ketika waktunya tiba.","today","Target harian"],
  mistake:["Latihan ulang","refresh","Kerjakan kembali soal sebelum melihat pembahasan.","mistakes","Catatan kesalahan"],
  today:["Aktivitas harian","target","Jawaban kuis, pengulangan kartu, dan latihan kesalahan menambah aktivitas.","progress","Lihat progres"],
  lesson:["Kurikulum","book","Buka daftar unit untuk mempelajari materi lengkap.","course","Lihat kurikulum"],
  ausbildung:["Persiapan kerja","bag","Gunakan tugas dan evaluasi mandiri sesuai situasi kerja.","examcenter","Simulasi ujian"],
  job:["Evaluasi mandiri","clipboard","Gunakan rubrik untuk meninjau hasil latihan.","ausbildung","Modul Ausbildung"],
  placement:["Tes penempatan","target","Hasil memberikan saran level belajar.","course","Pilih level"],
  placementquiz:["Tes penempatan","target","Hasil akan muncul setelah semua soal dijawab."],
  examcenter:["Pilih keterampilan","clipboard","Paket mini mencakup empat keterampilan.","b2","Latihan bebas B2"],
  exampack:["Hasil latihan","chart","Sesi objektif dan evaluasi mandiri ditampilkan secara terpisah."],
  examobjective:["Waktu latihan","clock","Timer mulai saat kamu memilih Mulai sesi. Pembahasan tampil setelah pengiriman."],
  examscore:["Pembahasan","list","Tinjau pilihanmu dan jawaban yang benar."],
  examtask:["Evaluasi mandiri","clipboard","Tinjau tugas dengan rubrik yang disediakan."],
  b2:["Empat keterampilan","layers","Pilih membaca, menyimak, menulis, atau berbicara.","examcenter","Simulasi ujian"],
  b2module:["Latihan B2","layers","Baca instruksi setiap tugas sebelum memulai.","b2","Pilih keterampilan"],
  b2task:["Evaluasi mandiri","clipboard","Gunakan rubrik untuk meninjau tugas.","b2","Latihan B2"]
 };
 const context=rails[page];
 if(!context)return;
 const [name,image,summary,target,label]=context;
 const grid=document.createElement("div");grid.className="columns contextual";
 grid.innerHTML=`<div class="primarycol"></div><aside class="rail"><section class="card">${heading(name,image)}<p>${esc(summary)}</p>${target?`<button type="button" class="secondary" data-open="${target}">${esc(label)}</button>`:""}</section></aside>`;
 const commandArea=grid.firstElementChild;
 while(head.nextSibling)commandArea.append(head.nextSibling);
 head.after(grid);
}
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
 root.innerHTML=back("course")+title(l.title,l.level+" · Materi pengantar","Kurikulum")+`<section class="card"><h2>Penjelasan</h2><p>${esc(l.theory)}</p></section><h2>Contoh dan kosakata</h2>${l.examples.map(([de,id])=>`<div class="card item"><div><strong lang="de">${esc(de)}</strong><br><small>${esc(id)}</small></div>${listen(de)}</div>`).join("")}<section class="card"><h2>Mendengarkan</h2><p>Dengarkan kalimat terakhir tanpa melihat transkrip. Ulangi dengan suara keras, lalu periksa.</p>${listen(listening,false,"Putar audio")}<details><summary>Tampilkan transkrip</summary><p lang="de">${esc(listening)}</p></details></section><section class="card"><h2>Berbicara</h2><p>${esc(l.speaking)}</p><p class="muted">Latihan mandiri: tidak ada penilaian pelafalan otomatis.</p></section><section class="card"><h2>Menulis</h2><p>${esc(l.writing)}</p><label for="lessonDraft">Catatan jawaban (tersimpan di perangkat)</label><textarea id="lessonDraft" lang="de" data-draft="lesson:${id}" maxlength="12000">${esc(state.drafts["lesson:"+id]||"")}</textarea>${window.SiapLocalized.germanKeys("lessonDraft",esc,"Catatan jawaban")}</section><section id="quiz"></section>`;
 mountQuiz("lesson:"+id,l.questions);
}
function readingList(){
 const list=readings.filter(r=>r.cefr===state.level);
 root.innerHTML=back("practice")+title("Membaca & mendengarkan","Bacaan Jerman asli dengan glosarium bahasa Indonesia.","Keterampilan bahasa")+`<section class="card"><h2>Level belajar</h2>${tabs()}</section><h2>Bacaan untuk ${state.level}</h2>`+list.map(r=>entry("read",strings["read:"+r.id].title,r.titleIt+" · "+scoreText("read:"+r.id),"book","blue",r.id)).join("")+(!list.length?notice("Materi belum tersedia. Periksa koneksi pertama kali."): "");
}
function reading(id){
 const r=readings.find(x=>x.id===id);if(!r){setPage("reading");return;}const t=strings["read:"+id];
 const questions=(r.questions||[]).filter(q=>q.t==="mcq"||q.t==="truefalse").map(q=>({q:q.q,opts:q.t==="truefalse"?["Richtig (benar)","Falsch (salah)"]:q.opts,a:q.a,why:""}));
 root.innerHTML=back("reading")+title(t.title,r.cefr+" · "+r.titleIt)+`<section class="card">${heading("Hören / Lesen","book","blue")}<p class="muted">Dengarkan setiap kalimat, lalu baca teks dan jawab pertanyaan dalam bahasa Jerman.</p><div class="sentences">${r.sentences.map(s=>`<div class="sentence"><span lang="de">${esc(s)}</span>${listen(s,true)}</div>`).join("")}</div></section><section class="card">${heading("Glosarium","cards")}<div class="glossary">${(r.glossIt||[]).map((g,i)=>`<div class="card item"><div><strong lang="de">${esc(g)}</strong><br><small>${esc(t.gloss?.[i]||"")}</small></div></div>`).join("")}</div><details><summary>Kosakata tambahan</summary>${(r.lexIt||[]).map((g,i)=>`<p><strong lang="de">${esc(g)}</strong> — ${esc(t.lex?.[i]||"")}</p>`).join("")}</details></section><section id="quiz"></section><p class="source">Bacaan dari Deutsch lernen, CC BY-SA 4.0; glosarium diadaptasi ke bahasa Indonesia.</p>`;
 mountQuiz("read:"+id,questions);
}
function writingList(){
 root.innerHTML=back("practice")+title("Schreiben","Tugas menulis dan terjemahan dengan instruksi Indonesia.","Keterampilan bahasa")+`<section class="card"><h2>Level belajar</h2>${tabs()}</section><h2>Latihan menulis ${state.level}</h2>`+writings.filter(w=>w.cefr===state.level).map(w=>entry("write",strings["write:"+w.id].title,w.kind==="compose"?"Karangan":"Terjemahan","pen","purple",w.id)).join("");
}
function write(id){
 const w=writings.find(x=>x.id===id);if(!w){setPage("writing");return;}const t=strings["write:"+id];const key="write:"+id;
 let inner=back("writing")+title(t.title,w.cefr+" · "+w.titleIt)+`<section class="card tone-purple">${heading("Tugas","pen","purple")}<p>${esc(t.brief)}</p><h3>Daftar periksa</h3><ul>${(t.checklist||[]).map(s=>`<li>${esc(s)}</li>`).join("")}</ul></section>`;
 if(w.kind==="compose")inner+=`<section class="card"><label for="composition">Jawabanmu (target asli minimal ${w.minWords} kata)</label><textarea id="composition" lang="de" data-draft="${key}" maxlength="12000">${esc(state.drafts[key]||"")}</textarea>${window.SiapLocalized.germanKeys("composition",esc,"Karangan")}<p id="wordCount" aria-live="polite"></p><p class="muted">Bandingkan sendiri dengan rubrik dan contoh. Aplikasi tidak menilai kualitas karangan secara otomatis.</p><details><summary>Contoh jawaban setelah selesai</summary><p class="model" lang="de">${esc(w.model)}</p></details></section>`;
 else inner+=`<section class="card"><h2>Terjemahkan ke Jerman</h2>${w.items.map((x,i)=>`<div class="card"><label for="trans-${i}">${esc(t.items?.[i]?.q)}</label><input type="text" id="trans-${i}" lang="de" data-draft="${key}:${i}" value="${esc(state.drafts[key+":"+i]||"")}" maxlength="2000" autocomplete="off">${window.SiapLocalized.germanKeys("trans-"+i,esc,"Terjemahan "+(i+1))}<button class="primary orange" data-trans="${i}">Periksa</button><p id="transfb-${i}" role="status"></p></div>`).join("")}<p class="muted">Pemeriksaan hanya mencocokkan contoh jawaban yang tersedia. Kalimat lain yang benar mungkin tidak dikenali.</p></section>`;
 root.innerHTML=inner;updateWordCount();
}
function updateWordCount(){for(const [input,output] of [["composition","wordCount"],["practiceAnswer","examWordCount"]]){const a=document.getElementById(input),b=document.getElementById(output);if(a&&b)b.textContent="Jumlah kata: "+(a.value.trim()?a.value.trim().split(/\s+/).length:0);}}
function soundList(){
 root.innerHTML=back("practice")+title("Aussprache","Latih telinga membedakan bunyi Jerman dengan pasangan kata asli.","Keterampilan bahasa")+notice("Latihan pasangan bunyi menggunakan rekaman asli.")+`<h2>Pilih latihan</h2>`+sounds.map(s=>entry("sound",strings["ph:"+s.id].title,s.cefr+" · "+s.pairs.length+" pasangan","ear","blue",s.id)).join("")+notice("Rekaman minimal pair menggunakan audio asli. Dengarkan dahulu, lalu tirukan; tidak ada penilaian suara otomatis.");
}
function sound(id){
 const s=sounds.find(x=>x.id===id);if(!s){setPage("sounds");return;}const t=strings["ph:"+id];
 root.innerHTML=back("sounds")+title(t.title,s.cefr+" · Pelafalan")+`<section class="card tone-blue">${heading("Dengarkan bunyi","ear","blue")}<p>${esc(t.note)}</p><p>${esc(t.contrast)}</p></section>${s.pairs.map((p,i)=>`<section class="card"><h2>Pasangan ${i+1}</h2><div class="item"><div><strong lang="de">${esc(p.a)}</strong><br><small>${esc(t.pairs?.[i]?.glossA)}</small></div>${listen(p.a,true)}</div><div class="item"><div><strong lang="de">${esc(p.b)}</strong><br><small>${esc(t.pairs?.[i]?.glossB)}</small></div>${listen(p.b,true)}</div><button class="secondary" data-soundquiz="${i}">Tebak bunyi</button><div id="soundquiz-${i}" role="group" aria-label="Tebak bunyi"></div></section>`).join("")}`;
}
function progress(){
 const d=dashboard(state.level),a=SiapStudy.stats(state.study);
 const completed=Object.values(state.scores).filter(s=>s.hit>=Math.ceil(s.total*.7)).length;
 const activity=Object.entries(state.study.days).sort(([a],[b])=>b.localeCompare(a)).flatMap(([day,count])=>{
  const date=new Date(day+"T00:00:00Z");
  return count>0&&Number.isFinite(+date)&&date.toISOString().slice(0,10)===day?[[date,count]]:[];
 }).slice(0,7);
 const dateFormat=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",timeZone:"UTC"});
 const levelRows=levels.map(level=>{
  const summary=dashboard(level);
  const started=summary.summaries.some(({unit})=>[...unit.lessons,unit.test].some(l=>l&&state.scores["localized:"+l.id]));
  return `<div data-stage="${level.toLowerCase()}"><div class="row between"><strong class="stage-chip">${level}</strong><small>${started?`${summary.done}/${summary.total} pelajaran · ${summary.tests}/${summary.testTotal} evaluasi`:"Belum mulai"}</small></div><progress aria-label="Target pelajaran ${level}" value="${summary.done}" max="${summary.total||1}"></progress></div>`;
 }).join("");
 const primary=`<section class="card">${heading("Perkembangan "+state.level,"chart")}<div class="level-metrics">
 <div class="progresscircle"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="53"/><circle class="fill" cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${percent(d.done,d.total)} 100"/></svg><div><strong>${d.total?percent(d.done,d.total)+"%":"—"}</strong><small>Target pelajaran</small></div></div>
 <ul class="metriclist"><li>${icon("book")}<span><b>${d.done}/${d.total}</b> pelajaran</span></li><li>${icon("check")}<span><b>${d.tests}/${d.testTotal}</b> evaluasi</span></li><li>${icon("target")}<span><b>${completed}</b> latihan mencapai target</span></li></ul></div>
 <p>Target latihan objektif minimal 70% benar. Hasil ini tidak memberikan sertifikasi.</p></section>
 <div class="stats"><div class="stat">${symbol("target","orange")}<strong>${a.today}/${a.goal}</strong>Aktivitas hari ini</div><div class="stat">${symbol("cards","green")}<strong>${a.saved}</strong>Kartu tersimpan</div></div>
 <h2>Progres per level</h2><section class="card stack level-rows">${levelRows}</section>
 <section class="card">${heading("Aktivitas terbaru","clock","blue")}${activity.length?`<dl class="status-list">${activity.map(([date,count])=>`<div><dt>${dateFormat.format(date)}</dt><dd>${count} aktivitas</dd></div>`).join("")}</dl>`:"<p>Belum ada aktivitas yang tersimpan.</p>"}</section>
 ${entry("review","Ulangi kosakata",a.due+" kartu jatuh tempo","cards")}${entry("mistakes","Catatan kesalahan",a.mistakes+" perlu diperkuat","alert","orange")}`;
 const rail=passCard()+`<section class="card">${heading("Cadangan progres","cloud","blue")}<p>Unduh cadangan untuk memulihkan progres jika berpindah perangkat.</p><button type="button" class="secondary" data-open="backup">Kelola cadangan</button></section>${entry("settings","Pengaturan tampilan","Tema & akses offline","settings","purple")}`;
 root.innerHTML=paint("Progres belajar","Lihat perkembangan belajar pada perangkat ini.","Perjalananmu")+columns(primary,rail);
}
function lernpass(){
 const stages=levels.map(level=>{
  const {summaries}=dashboard(level);
  return `<section class="card passport-stage" data-stage="${level.toLowerCase()}"><h2><span class="stage-mark">${level}</span> <span lang="de">${levelNames[level][0]}</span></h2><div class="stamp-grid">${summaries.map(({unit,done,test})=>{
   const earned=done===unit.lessons.length&&(!unit.test||test?.passed);
   const started=[...unit.lessons,unit.test].some(lesson=>lesson&&state.scores["localized:"+lesson.id])||unit.lessons.some(lesson=>state.ui.resume[level]===lesson.id);
   return `<button type="button" class="stamp${earned?" earned":""}" data-open="localizedunit" data-id="${esc(unit.id)}">${icon(earned?"check":"book")}<strong>Unit ${Number(unit.id.split("-u")[1])}</strong><small>${earned?"Stempel diraih":started?"Sedang belajar":"Belum mulai"}</small></button>`;
  }).join("")}</div></section>`;
 }).join("");
 root.innerHTML=back("progress")+paint("Lernpass","Raih stempel dengan mencapai target semua pelajaran dan evaluasi pada setiap unit.","Paspor belajar","stamp-watercolor","pass-paint")+`<div class="passport-grid">${stages}</div>`;
}
function settings(){
 const version=esc(document.getElementById("appVersion").textContent);
 const personal=`<section class="card">${heading("Data pribadimu","shield")}<p>Cadangan dapat memuat jawaban dan catatan pribadi. Simpan secara aman dan jangan unggah ke layanan publik.</p></section>`;
 const versionCard=`<section class="card">${heading("Versi aplikasi","info")}<p>Versi terpasang · ${version}</p><button type="button" class="secondary" data-open="update">Periksa pembaruan</button></section>`;
 if(page==="backup"){
  root.innerHTML=back("settings")+title("Cadangan data","Simpan progres dan pulihkan dari berkas JSON.","Pengaturan")+columns(
   `<section class="card">${heading("Unduh cadangan","download","blue")}<p>Ekspor progres, draf, preferensi, dan data belajar dari penyimpanan lokal.</p><button type="button" class="secondary" data-export="1">Unduh cadangan JSON</button></section>
   <section class="card">${heading("Pulihkan cadangan","upload")}<p>Pilih berkas JSON yang valid (maksimal 2 MiB).</p><label for="backup">Pulihkan dari berkas JSON</label><input type="file" id="backup" accept=".json,application/json"><p id="backupStatus" role="status"></p></section>
   <section class="card">${heading("Muat ulang data lokal","refresh")}<p>Muat kembali progres dari penyimpanan lokal.</p><button type="button" class="secondary" data-reload-local="1">Muat ulang data tersimpan</button></section>`,personal);
  return;
 }
 if(page==="backup-confirm"){
  if(!pendingBackup){setPage("backup");return;}
  root.innerHTML=back("backup")+title("Pulihkan data?","Tinjau sebelum mengimpor cadangan JSON.","Cadangan")+columns(
   `<section class="card">${heading("Tinjau cadangan","alert","yellow")}<p>Pemulihan mengganti progres lokal dengan isi cadangan yang valid.</p>${notice("Berkas: "+pendingBackup.name)}<div class="row"><button type="button" class="secondary" data-go="backup">Batal</button><button type="button" class="primary orange" data-restore-backup="1">Pulihkan data</button></div></section>
   <button type="button" class="entry" data-export="1">${symbol("download","blue")}<span>Unduh cadangan saat ini</span></button>`,personal);
  return;
 }
 if(page==="update"){
  root.innerHTML=back("settings")+title("Akses offline & pembaruan","Kelola cache aplikasi dan lihat status jaringan.","Pengaturan")+columns(
   `<section class="card">${heading("Status aplikasi","cloud")}<dl class="status-list"><div><dt>Jaringan</dt><dd id="updateNetwork"></dd></div><div><dt>Cache teks</dt><dd id="offlineStatus" role="status"></dd></div><div><dt>Versi terpasang</dt><dd>${version}</dd></div></dl></section>
   <section class="card">${heading("Pembaruan aplikasi","refresh")}<p>Selesaikan latihan di semua tab sebelum memasang pembaruan. Pemasangan memuat ulang aplikasi.</p><p id="releaseStatus" class="notice blue" role="status" hidden></p><div class="row"><button type="button" class="secondary" data-check-update="1">Periksa pembaruan</button><button type="button" class="primary orange" data-apply-update="1" hidden>Pasang pembaruan</button></div></section>
   <a class="entry" href="../siap-perbarui-v29.html">${symbol("shield","blue")}<span class="grow"><strong>Pemulihan versi</strong><small>Verifikasi file rilis melalui jaringan</small></span>${icon("arrow")}</a>
   ${notice("Rekaman audio perlu dimuat sebelum tersedia offline. Ketersediaan suara perangkat dapat berbeda.")}`,
   `<section class="card">${heading("Pemasangan aplikasi","download")}<p>Di Chrome Android, pilih Instal aplikasi atau Tambahkan ke layar utama jika tersedia.</p></section>`);
  return;
 }
 const themes=[["light","Terang","sun"],["dark","Gelap","moon"],["system","Sistem","monitor"]];
 const primary=`<section class="card">${heading("Tema tampilan","sun","yellow")}<p>Pilih tampilan yang nyaman untuk belajar.</p><div class="theme-options" role="group" aria-label="Tema tampilan">${themes.map(([id,label,name])=>`<button type="button" class="themeitem" data-theme-choice="${id}" aria-pressed="${state.ui.theme===id}">${icon(name)}${label}</button>`).join("")}</div></section>
 <h2>Data dan aplikasi</h2><div class="stack">${entry("today","Target harian","Atur target aktivitas","target","orange")}${entry("backup","Cadangan data","Unduh / pulihkan progres","cloud","blue")}${entry("update","Akses offline & pembaruan","Kelola versi dan cache","refresh")}
 <button type="button" class="entry" data-jump="settingsSources">${symbol("file","purple")}<span class="grow"><strong>Sumber & lisensi</strong><small>Deutsch lernen · MIT / CC BY-SA 4.0</small></span>${icon("arrow")}</button></div>
 ${notice("Progres tersimpan di browser ini. Gunakan satu tab belajar aktif.")}
 <details class="card" id="settingsSources"><summary>Sumber dan lisensi</summary><p>Adaptasi dan materi tambahan Siap Ausbildung. Kursus asli Deutsch lernen karya Andrea Bonacci (kode MIT, konten CC BY-SA 4.0). Penggunaan rekaman dan materi mempertahankan atribusi.</p><a href="../index.html">Buka kursus asli</a> · <a href="https://github.com/AndreaBonn/lerne-deutsch" rel="noopener noreferrer">Repositori sumber</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener noreferrer">Lisensi materi</a><p>Paket latihan mini tidak memberikan sertifikasi resmi.</p><a href="https://www.goethe.de/en/spr/prf/ueb.html" rel="noopener noreferrer">Materi latihan Goethe-Institut</a></details>`;
 root.innerHTML=title("Pengaturan","Sesuaikan tampilan, data dan akses offline.","Preferensi aplikasi")+columns(primary,personal+versionCard);
}
const retryAudio=document.getElementById("retryAudio");
let audioRequest=null;
function audioFailed(message){
 status.textContent=message;
 status.classList.add("bad");
 retryAudio.hidden=false;
}
function stopAudio(){audioRequest=null;retryAudio.hidden=true;status.classList.remove("bad");document.body.classList.remove("audio-open");audioSeq++;player.pause();player.removeAttribute("src");player.load();player.hidden=true;if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl="";}if("speechSynthesis" in window)speechSynthesis.cancel();playerbox.hidden=true;}
async function play(text,recordOnly=false){
 stopAudio();audioRequest={text,recordOnly};const seq=audioSeq;playerbox.hidden=false;document.body.classList.add("audio-open");status.textContent="Menyiapkan audio Jerman...";
 if(window.Recordings?.has(text)){
  try{const path="../"+Recordings.url(Recordings.hash(Recordings.norm(text)));const res=await fetch(path);if(!res.ok)throw Error("audio");const blob=await res.blob();if(seq!==audioSeq)return;audioUrl=URL.createObjectURL(blob);player.src=audioUrl;player.hidden=false;status.textContent="Rekaman Jerman asli";try{await player.play();}catch(_e){status.textContent="Tekan tombol putar pada pemutar audio.";}return;}catch(_e){if(seq!==audioSeq)return;}
 }
 if(recordOnly){audioFailed("Rekaman belum tersedia offline atau gagal dimuat. Sambungkan internet dan coba lagi.");return;}
 if(!("speechSynthesis" in window)){audioFailed("Perangkat tidak mendukung sintesis suara.");return;}
 const voices=speechSynthesis.getVoices();const voice=voices.find(v=>/^de[-_]DE$/i.test(v.lang))||voices.find(v=>/^de(?:[-_]|$)/i.test(v.lang));
 if(!voice){audioFailed("Suara Jerman belum tersedia. Instal atau aktifkan suara bahasa Jerman di pengaturan perangkat.");return;}
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang="de-DE";utterance.voice=voice;utterance.rate=.9;utterance.onerror=()=>{if(seq===audioSeq)audioFailed("Suara perangkat gagal diputar.");};status.textContent="Suara Jerman dari perangkat (bukan rekaman asli).";speechSynthesis.speak(utterance);
}
retryAudio.addEventListener("click",()=>{if(audioRequest)play(audioRequest.text,audioRequest.recordOnly);});
document.getElementById("stopAudio").addEventListener("click",stopAudio);
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();root.focus({preventScroll:true});root.scrollIntoView({block:"start"});});
document.querySelector(".sidebar").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)setPage(b.dataset.page);});
// Keep the active text field and its selection when a character is tapped.
root.addEventListener("pointerdown",e=>{
 const b=e.target.closest("[data-german-char]");
 if(b&&!b.disabled&&document.activeElement?.id===b.dataset.germanTarget)e.preventDefault();
});
root.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(window.SiapLocalized.insertGermanKey(b,root))return;
 if(b.dataset.retrySupplement){const group=groupFor(page);if(group){loadSupplement(group);render(false);}return;}
 if(b.dataset.audio!==undefined){play(b.dataset.audio,b.dataset.recordOnly==="1");return;}
 if(localized.handle(b)||practice.handle(b)||study.handle(b))return;
 if(b.dataset.themeChoice){if(["system","light","dark"].includes(b.dataset.themeChoice))chooseTheme(b.dataset.themeChoice);return;}
 if(b.dataset.checkUpdate){checkUpdate();return;}
 if(b.dataset.applyUpdate){applyUpdate();return;}
 if(levels.includes(b.dataset.courseLevel)){state.level=b.dataset.courseLevel;save();setPage("course");return;}
 if(b.dataset.level){if(levels.includes(b.dataset.level)){state.level=b.dataset.level;save();render(false);root.querySelector(`[data-level="${state.level}"]`)?.focus({preventScroll:true});}return;}
 if(b.dataset.go){setPage(b.dataset.go,b.dataset.id||"",true,b.classList.contains("back"));return;}
 if(b.dataset.open){setPage(b.dataset.open,b.dataset.id||"",true,b.classList.contains("back"));return;}
 if(["localizedQuiz","lessonObjectives","settingsSources","courseSearch"].includes(b.dataset.jump)){const target=document.getElementById(b.dataset.jump);if(target){if(target instanceof HTMLDetailsElement)target.open=true;if(target.id!=="courseSearch")target.setAttribute("tabindex","-1");target.focus({preventScroll:true});target.scrollIntoView({block:"start"});}return;}
 if(b.dataset.repeat){render(false);return;}
 if(b.dataset.trans!==undefined){const w=writings.find(x=>x.id===currentId),i=Number(b.dataset.trans);const val=document.getElementById("trans-"+i)?.value||"",a=w?.items[i]?.a||[];const match=a.find(x=>window.SiapLocalized.answerMatch(x,val,true))??a.find(x=>window.SiapLocalized.answerMatch(x,val));const ok=match!==undefined;const keyboard=ok&&window.SiapLocalized.answerMatch(match,val)==="keyboard";const f=document.getElementById("transfb-"+i);if(f){f.textContent=ok?(keyboard?"Alternatif keyboard diterima. Ejaan rujukan: "+match:"Cocok dengan jawaban contoh."):"Belum cocok dengan contoh. Jawaban rujukan: "+(a[0]||"");f.className=ok?"good":"bad";}return;}
 if(b.dataset.soundquiz!==undefined){
  const i=Number(b.dataset.soundquiz),s=sounds.find(x=>x.id===currentId),p=s?.pairs[i],box=document.getElementById("soundquiz-"+i);if(!p||!box)return;
  const answer=Math.random()<.5?"a":"b";box.innerHTML=`<div class="row"><button data-audio="${esc(p[answer])}" data-record-only="1">Ulang audio</button>${["a","b"].map(k=>`<button data-sound-answer="${k}" data-correct="${answer}" data-pair="${i}" lang="de">${esc(p[k])}</button>`).join("")}</div><p role="status"></p>`;play(p[answer],true);return;
 }
 if(b.dataset.soundAnswer!==undefined){const box=document.getElementById("soundquiz-"+b.dataset.pair);box.querySelector("p").textContent=b.dataset.soundAnswer===b.dataset.correct?"Benar!":"Belum tepat. Dengarkan kedua bunyi lalu coba kembali.";box.querySelectorAll("[data-sound-answer]").forEach(x=>x.disabled=true);return;}
 if(b.dataset.reloadLocal){if(storageOK||window.confirm("Muat ulang data tersimpan? Perubahan yang belum disimpan pada tab ini dapat hilang."))location.reload();return;}
 if(b.dataset.restoreBackup){restoreBackup();return;}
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
  if(!input.isConnected||page!=="backup"||input.files?.[0]!==f)return;
  pendingBackup={name:f.name,next};
  setPage("backup-confirm");
 }catch(_e){if(output?.isConnected&&input.files?.[0]===f){output.textContent="Berkas cadangan tidak valid atau terlalu besar (maksimal 2 MiB).";input.value="";}}
});
function restoreBackup(){
 if(!pendingBackup||page!=="backup-confirm")return;
 const {next}=pendingBackup;
 // Confirmed restore may replace an unreadable or externally changed snapshot.
 let result;
 try{const current=disk.getItem(STORAGE);result=window.SiapUI.storeSnapshot(disk,STORAGE,current,next);}catch(_e){result={ok:false,mode:"quota"};}
 if(result.ok){
  state=next;baseline=result.baseline;storageMode="ready";applyTheme();refreshThemeToggle();
 }else storageMode=result.mode;
 storageWarning();
 setPage("backup");
 document.getElementById("backupStatus").textContent=result.ok?"Cadangan berhasil dipulihkan dan disimpan.":"Pemulihan tidak tersimpan. Progres tab ini dipertahankan.";
}

const learningWorkerURL=new URL("./sw.js",location.href).href;
const learningControls=()=>navigator.serviceWorker?.controller?.scriptURL===learningWorkerURL;
let registration=null,cacheError=false,checking=false,updateMessage="",updateRequested=false,controllerSeen=learningControls(),externalUpdate=false;
function updateConnectionUI(){
 const connection=document.getElementById("connectionStatus");
 if(connection){
  connection.textContent=navigator.onLine?"Online":"Offline";
  connection.classList.toggle("offline",!navigator.onLine);
 }
 const online=document.getElementById("updateNetwork");if(online)online.textContent=navigator.onLine?"Online":"Offline";
 const welcome=document.getElementById("homeWelcome");
 if(welcome){
  let banner=welcome.querySelector("#homeOffline");
  if(!navigator.onLine){
   if(!banner){banner=document.createElement("p");banner.id="homeOffline";banner.className="notice yellow";banner.setAttribute("role","status");welcome.prepend(banner);}
   banner.textContent=learningControls()?"Kamu sedang offline. Materi teks tersedia dari cache.":"Kamu sedang offline. Cache belajar belum terkonfirmasi.";
  }else banner?.remove();
 }
 const o=document.getElementById("offlineStatus"),check=root.querySelector("[data-check-update]"),apply=root.querySelector("[data-apply-update]");
 const ready=learningControls(),waiting=!!registration?.waiting;
 const coverage=ready?"Cache teks aktif.":cacheError?"Cache belum berhasil dipasang.":navigator.serviceWorker?.controller?"Worker kursus asli masih mengontrol halaman.":"Cache belum terkonfirmasi.";
 if(o)o.textContent=coverage;
 const releaseStatus=document.getElementById("releaseStatus");
 if(releaseStatus){
  releaseStatus.textContent=!storageOK&&waiting?"Penyimpanan bermasalah. Unduh cadangan sebelum memasang pembaruan.":waiting?"Pembaruan siap dipasang.":updateMessage;
  releaseStatus.classList.toggle("red",cacheError||!storageOK);
  releaseStatus.hidden=!releaseStatus.textContent;
  const heading=root.querySelector("h1");
  if(heading&&page==="update"){
   heading.textContent=cacheError?"Pembaruan belum berhasil":"Akses offline & pembaruan";
   document.title=heading.textContent+" · Siap Ausbildung";
  }
 }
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
