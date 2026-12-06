/* Siap Ausbildung localized lesson controller, MIT. German answer keys from upstream. */
(function(global){
"use strict";
const source=global.SIAP_SOURCE,strings=source.strings,lessons=new Map(),units=new Map();
for(const u of source.units){const items=[...(u.lessons||[]),...(u.test?[u.test]:[])];if(!strings["unit:"+u.id]||!items.every(l=>strings["lesson:"+l.id]?.exercises?.length===l.exercises.length))continue;units.set(u.id,u);for(const l of items)lessons.set(l.id,{core:l,overlay:strings["lesson:"+l.id],unit:u});}
const available=id=>lessons.has(id);
const clean=s=>String(s??"").replace(/<\/p>\s*<p>/gi,"\n\n").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&");
const canonical=s=>String(s??"").normalize("NFC").trim().replace(/[.!?]+$/u,"").replace(/\s+/gu," ").trim();
const norm=s=>canonical(s).toLocaleLowerCase("de-DE");
const textPart=(label,answers)=>({kind:"text",label,answers});
const pickPart=(label,opts,a,multi=false)=>({kind:multi?"multi":"pick",label,opts,answers:multi?a:[a]});
function describe(x,t){
 const d={kind:x.t,prompt:clean(t.q||t.tr||""),explain:clean(t.why),parts:[],audio:"",translation:"",tokens:[],setting:"",self:false};
 switch(x.t){
 case "mcq":d.parts=[pickPart("",t.opts,x.a)];break;
 case "multi":d.parts=[pickPart("",t.opts,x.a,true)];break;
 case "fill":case "trans":
  if(x.dir==="toBase")throw Error("Unadapted target-language answer");
  d.parts=[textPart("Jawaban bahasa Jerman",x.a)];if(t.hint)d.hint=clean(t.hint);break;
 case "order":d.prompt="Susun kalimat Jerman: "+clean(t.tr||t.q);d.tokens=x.tokens;d.parts=[textPart("Tulis susunan kata",x.a)];break;
 case "conj":{
  const forms=global.Verbs.conjugate(x.verb,x.tense||"praes");d.prompt=(d.prompt||"Lengkapi konjugasi")+" · "+x.verb+" ("+(x.tense||"praes")+")";
  d.parts=x.persons.map(i=>textPart(["ich","du","er / sie / es","wir","ihr","sie / Sie"][i],[forms[i]]));break;}
 case "gender":d.parts=x.items.map((v,i)=>pickPart(v.it+" — "+(t.items?.[i]||""),x.opts,x.opts.indexOf(v.a)));break;
 case "match":d.parts=x.pairs.map((v,i)=>pickPart(v.it,t.pairs,i));break;
 case "cloze":d.prompt=clean(t.q)+"\n"+x.text.replace(/\{\{(\d+)\}\}/g,"[$1]");d.translation=clean(t.tr);d.parts=x.gaps.map((a,i)=>textPart("Bagian "+(i+1),a));break;
 case "dialogue":d.setting=clean(t.setting);d.parts=x.lines.flatMap((v,i)=>v.sp==="TY"?[pickPart(clean(t.lines[i].tr),v.choices,v.a)]:[{kind:"line",label:v.it,translation:clean(t.lines[i].tr)}]);break;
 case "listen":d.prompt="Dengarkan, lalu ketik kalimat dalam bahasa Jerman.";d.audio=x.it;d.translation=clean(t.tr);d.parts=[textPart("Kalimat yang kamu dengar",[x.it,...(x.alt||[])])];break;
 case "speak":d.prompt="Dengarkan dan ucapkan kalimat berikut dengan suara keras.";d.audio=x.it;d.translation=clean(t.tr);d.self=true;break;
 default:throw Error("Unsupported localized exercise: "+x.t);
 }
 return d;
}
function grade(part,value){
 if(part.kind==="text")return typeof value==="string"&&value.trim()!==""&&part.answers.some(a=>norm(a)===norm(value));
 if(!Array.isArray(value))return false;const want=[...part.answers].sort((a,b)=>a-b),got=[...value].sort((a,b)=>a-b);
 return got.length===want.length&&got.every((x,i)=>x===want[i]);
}
const answerText=p=>p.kind==="text"?p.answers.join(" / "):p.answers.map(i=>p.opts[i]).join(" · ");
/* A cloze translation is the task context; a dictation translation is feedback. */
const cue=d=>d.kind==="cloze"?d.translation:"";
function feedback(d,values){
 const parts=d.parts.flatMap((p,j)=>{
  if(p.kind==="line")return [];
  const v=values[j],ok=grade(p,v),reference=answerText(p);
  const casing=p.kind==="text"&&ok&&!p.answers.some(a=>canonical(a)===canonical(v));
  const submitted=p.kind==="text"?String(v??""):(Array.isArray(v)?v.map(i=>p.opts[i]).join(" · "):"");
  return [{label:p.label||"Jawaban",ok,reference,submitted,casing}];
 });
 const ok=parts.length>0&&parts.every(p=>p.ok);
 const details=parts.map(p=>p.label+": "+(p.ok?"benar.":"belum tepat. Jawabanmu: "+p.submitted+". Bentuk rujukan: "+p.reference+".")+(p.casing?" Perhatikan kapitalisasi bentuk rujukan: "+p.reference+". Skor tidak dikurangi.":""));
 return {ok,parts,text:[ok?"Benar.":"Belum tepat.",...details,d.explain,d.kind!=="cloze"&&d.translation?"Arti: "+d.translation:""].filter(Boolean).join("\n")};
}

function reviewQuestion(key){
 if(typeof key!=="string")return null;
 const m=/^localized:((?:a1|a2|b1|b2)-u\d{2}-(?:l\d+|test)):(0|[1-9]\d*)$/.exec(key);
 if(!m)return null;
 const l=lessons.get(m[1]),i=Number(m[2]),x=l?.core.exercises[i];
 if(!x||x.t==="speak")return null;
 return {id:m[1],index:i,title:l.overlay.title,desc:describe(x,l.overlay.exercises[i])};
}
function answered(d,values){
 return Array.isArray(values)&&d.parts.every((p,j)=>{
  if(p.kind==="line")return true;
  const v=values[j];if(p.kind==="text")return typeof v==="string"&&v.trim().length>0&&v.length<=1000;
  return Array.isArray(v)&&v.length>0&&(p.kind==="multi"||v.length===1)&&new Set(v).size===v.length&&v.every(k=>Number.isInteger(k)&&k>=0&&k<p.opts.length);
 });
}
function readValues(d,node){
 const values=[];
 for(let j=0;j<d.parts.length;j++){
  const p=d.parts[j];if(p.kind==="line")continue;
  const inputs=[...node.querySelectorAll(`[data-loc-part="${j}"]`)];
  values[j]=p.kind==="text"?inputs[0]?.value:inputs.filter(el=>el.tagName==="SELECT"?el.value!=="":el.checked).map(el=>Number(el.value));
 }
 return answered(d,values)?values:null;
}
function reviewHTML(q,key,esc,listen){return exerciseHTML(q.desc,q.index,esc,listen,key);}
 function shuffle(a){const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]];}return r;}
 function partHTML(p,i,j,esc,listen){
  const key=`loc-${i}-${j}`;
  if(p.kind==="line")return `<div class="loc-dialogue"><b lang="de">${esc(p.label)}</b><p>${esc(p.translation)}</p>${listen(p.label)}</div>`;
  if(p.kind==="text")return `<label for="${key}">${esc(p.label)}</label><input id="${key}" data-loc-part="${j}" type="text" lang="de" autocomplete="off" spellcheck="false" maxlength="1000">`;
  if(p.kind==="multi")return `<fieldset class="loc-options"><legend>${esc(p.label||"Pilih semua jawaban benar")}</legend>${shuffle(p.opts.map((v,k)=>({v,k}))).map(({v,k})=>`<label class="loc-choice"><input type="checkbox" data-loc-part="${j}" value="${k}"> <span>${esc(v)}</span></label>`).join("")}</fieldset>`;
  if(p.label)return `<label for="${key}">${esc(p.label)}</label><select id="${key}" data-loc-part="${j}"><option value="">Pilih jawaban</option>${shuffle(p.opts.map((v,k)=>({v,k}))).map(({v,k})=>`<option value="${k}">${esc(v)}</option>`).join("")}</select>`;
  return `<fieldset class="loc-options"><legend>Pilih satu jawaban</legend>${shuffle(p.opts.map((v,k)=>({v,k}))).map(({v,k})=>`<label class="loc-choice"><input type="radio" name="${key}" data-loc-part="${j}" value="${k}"> <span>${esc(v)}</span></label>`).join("")}</fieldset>`;
 }
 function exerciseHTML(d,i,esc,listen,reviewKey=""){
  if(d.self)return `<article class="card loc-ex speaking" data-loc-ex="${i}"><h3>${i+1}. Berbicara (mandiri)</h3><p>${esc(d.prompt)}</p><p class="word" lang="de">${esc(d.audio)}</p><p>${esc(d.translation)}</p>${listen(d.audio)} <button class="secondary" data-loc-speak="${i}">Sudah berlatih</button><p role="status" class="loc-feedback">Tidak dinilai otomatis.</p></article>`;
  return `<article class="card loc-ex" data-loc-ex="${i}"><h3>${i+1}. ${esc(d.prompt||"Latihan")}</h3>${d.setting?`<p>${esc(d.setting)}</p>`:""}${cue(d)?`<p class="loc-cue"><strong>Arti kalimat:</strong> ${esc(cue(d))}</p>`:""}${d.hint?`<details><summary>Petunjuk</summary><p>${esc(d.hint)}</p></details>`:""}${d.tokens.length?`<p class="muted">Kata tersedia: ${shuffle(d.tokens).map(esc).join(" · ")}</p>`:""}${d.audio?listen(d.audio,false,"Putar audio"):""}${d.parts.map((p,j)=>partHTML(p,i,j,esc,listen)).join("")}<button class="primary orange loc-check" ${reviewKey?`data-study-localized="${esc(reviewKey)}"`:`data-loc-check="${i}"`}>Periksa jawaban</button><p role="status" class="loc-feedback"></p></article>`;
 }

function create(ctx){
 const {views,root,esc,listen,back,title,save,go,getState,record}=ctx;
 let active=null,results=new Map(),spoken=new Set();
 const button=(page,id,label,primary=false)=>`<button class="${primary?"primary":"secondary"}" data-open="${page}" data-id="${esc(id)}">${esc(label)}</button>`;
 const score=id=>getState().scores["localized:"+id];
 function unitPage(id){
  const u=units.get(id);if(!u){go("course");return;}
  const {heading,columns,hero,meter,entry,icon}=views;
  const t=strings["unit:"+id],lv=u.lessons[0].cefr,no=Number(id.split("-u")[1]);
  const summary=views.dashboard(lv).summaries.find(x=>x.unit.id===id);
  const complete=summary?.done||0;
  const isPassed=l=>{const s=score(l.id);return s&&s.hit>=Math.ceil(s.total*.7);};
  const next=u.lessons.find(l=>!isPassed(l));
  const lessonRows=u.lessons.map((l,i)=>{
   const s=score(l.id),passed=isPassed(l),current=next===l;
   return `<button type="button" class="entry${current?" selected":""}" data-open="detail" data-id="${esc(l.id)}"><span class="num${passed?" done":current?" current":""}">${passed?icon("check"):current?icon("play"):i+1}</span><span class="grow"><strong>${esc(strings["lesson:"+l.id].title)}</strong><small>${s?`${passed?"Target tercapai · ":""}${s.hit}/${s.total} benar`:"Belum dilatih"}</small></span>${icon("arrow")}</button>`;
  }).join("");
  const assessment=u.test?`<section class="card tone-yellow">${heading("Evaluasi akhir unit","trophy","yellow")}<p>Kerjakan tanpa membuka catatan. Latihan berbicara dievaluasi sendiri dan tidak dihitung dalam skor objektif.</p><button type="button" class="primary orange" data-open="detail" data-id="${esc(u.test.id)}">Mulai evaluasi</button></section>`:"";
  root.innerHTML=back("course")+title(t.title,lv+" · Unit "+no,"Unit pembelajaran")+columns(
   hero("Belajar · "+t.title,t.grammarNote,lv+" · Unit "+no)+`<section class="card">${heading("Progres unit","chart")}${meter(complete,u.lessons.length,"Pelajaran mencapai target")}</section><h2>Daftar pelajaran</h2><div class="stack">${lessonRows}</div>${assessment}`,
   `<section class="card">${heading("Yang akan dipelajari","bulb","yellow")}<p>${esc(t.grammarNote)}</p></section>${entry("vocab","Kosakata unit","Dengarkan dan simpan kata ke kartu review","cards","green",u.lessons[0].id)}`);
 }
 function lessonPage(id){
  const data=lessons.get(id);if(!data){go("course");return;}
  const {core:l,overlay:t,unit:u}=data;active={id,descs:l.exercises.map((x,i)=>describe(x,t.exercises[i]))};results=new Map();spoken=new Set();
  const rows=(arr,tr)=>arr.map((v,i)=>`<article class="card item"><div><strong lang="de">${esc(v.it)}</strong><br><small>${esc(typeof tr[i]==="string"?tr[i]:tr[i]?.tr||"")}</small>${v.plural?`<br><small lang="de">${esc(v.plural)}</small>`:""}${tr[i]?.note?`<p class="small">${esc(clean(tr[i].note))}</p>`:""}</div>${listen(v.it)}</article>`).join("");
  const {heading,columns,entry,icon}=views;
  const assessment=u.test?.id===id;
  const table=t.grammar?.table;
  const tableHTML=table?`<div class="loc-table-wrap" tabindex="0" role="region" aria-label="Tabel tata bahasa, dapat digulir"><table class="loc-table"><caption>Tabel bentuk dan contoh</caption><thead><tr>${table.head.map(h=>`<th scope="col">${esc(clean(h))}</th>`).join("")}</tr></thead><tbody>${table.rows.map(row=>`<tr>${row.map(v=>`<td>${esc(clean(v))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:"";
  const objectives=`<section class="card" id="lessonObjectives">${heading(assessment?"Tes pemahaman":"Tujuan belajar",assessment?"trophy":"target",assessment?"yellow":"green")}<ul>${t.objectives.map(x=>`<li>${esc(clean(x))}</li>`).join("")}</ul></section>`;
  const theory=t.theory.map(b=>`<section class="card tone-yellow">${heading(b.h?clean(b.h):"Penjelasan","bulb","yellow")}${[b.p,b.contrast,b.trap,b.tip].filter(Boolean).map(v=>`<p class="contenttext">${esc(clean(v))}</p>`).join("")}${b.list?`<ul>${b.list.map(v=>`<li>${esc(clean(v))}</li>`).join("")}</ul>`:""}</section>`).join("");
  const grammar=t.grammar?`<section class="card">${heading(t.grammar.title,"list")}<p>${esc(clean(t.grammar.note))}</p>${tableHTML}</section><h2>Contoh</h2><div class="stack">${rows(l.grammar.examples,t.grammar.examples)}</div>`:"";
  const vocab=l.vocab?.length?`<section class="card"><div class="section"><h2>Kosakata penting</h2>${button("vocab",l.id,"Simpan ke flashcard")}</div><div class="glossary">${rows(l.vocab,t.vocab)}</div></section>`:"";
  const dialogue=l.dialogue?`<section class="card">${heading("Contoh percakapan","chat","blue")}<div class="dialogue">${rows(l.dialogue.lines,t.dialogue)}</div></section>`:"";
  const culture=t.culture?`<section class="card"><h2>${esc(t.culture.title)}</h2><p class="model">${esc(clean(t.culture.text))}</p></section>`:"";
  const jump=`<button type="button" class="primary orange wide" data-jump="localizedQuiz">Langsung ke latihan ${icon("arrow")}</button>`;
  const exercises=`<section id="localizedQuiz" class="stack" aria-labelledby="exerciseHeading"><h2 id="exerciseHeading">Latihan</h2><p class="muted">Jawaban ketik dicocokkan dengan bentuk rujukan tanpa membedakan kapitalisasi. Alternatif yang benar mungkin tidak dikenali. Pelafalan dinilai secara mandiri.</p>${active.descs.map((d,i)=>exerciseHTML(d,i,esc,listen)).join("")}</section><div id="localizedResult" role="status"></div><p class="source">Deutsch lernen, Andrea Bonacci · adaptasi Indonesia CC BY-SA 4.0.</p>`;
  const rail=`<section class="card">${heading("Isi pelajaran","list")}<div class="stack"><button type="button" class="entry" data-jump="lessonObjectives">${icon("target")} Tujuan & teori</button>${vocab?entry("vocab","Kosakata","Dengar dan simpan kata","cards","green",l.id):""}<button type="button" class="primary orange wide" data-jump="localizedQuiz">Mulai latihan</button></div></section>`;
  const position=u.lessons.findIndex(x=>x.id===id);
  root.innerHTML=`<button type="button" class="back" data-open="localizedunit" data-id="${esc(u.id)}">${icon("back")}Kembali ke unit</button>`+
   title(t.title,l.cefr+" · "+strings["unit:"+u.id].title+(position>=0?" · Pelajaran "+(position+1)+" dari "+u.lessons.length:""),assessment?"Evaluasi akhir unit":"Materi belajar")+
   columns(objectives+jump+theory+grammar+vocab+dialogue+culture+exercises,rail);

 }
 function check(i,b){
  if(!active||results.has(i))return;const d=active.descs[i],node=b.closest("[data-loc-ex]");if(!d||d.self||!node)return;
  const values=readValues(d,node);
  if(!values){node.querySelector(".loc-feedback").textContent="Lengkapi semua jawaban terlebih dahulu.";return;}
  const report=feedback(d,values),ok=report.ok;results.set(i,ok);
  for(const input of node.querySelectorAll("input,select")){
   input.disabled=true;
   if(!input.matches('input[type="radio"], input[type="checkbox"]'))continue;
   const part=d.parts[Number(input.dataset.locPart)];
   const correct=part.answers.includes(Number(input.value));
   if(!correct&&!input.checked)continue;
   const label=input.closest("label"),badge=root.ownerDocument.createElement("small");
   badge.className=correct?"good":"bad";
   badge.textContent=correct?"Jawaban benar":"Belum tepat";
   label.classList.add(correct?"correct":"wrong");
   label.append(badge);
  }
  b.disabled=true;
  const f=node.querySelector(".loc-feedback");f.classList.toggle("good",ok);f.classList.toggle("bad",!ok);f.textContent=report.text;
  node.dataset.feedback=ok?"correct":"incorrect";
  record("localized:"+active.id,i,null,ok);
  finish();
 }
 function finish(){
  const total=active.descs.filter(d=>!d.self).length,hit=[...results.values()].filter(Boolean).length;
  if(results.size!==total)return;const s=getState(),key="localized:"+active.id,old=s.scores[key];if(!old||old.total!==total||hit>old.hit){s.scores[key]={hit,total};save();}
  const u=lessons.get(active.id).unit;
  root.querySelector("#localizedResult").innerHTML=`<section class="card scorehero"><h2>${hit}/${total} jawaban objektif benar</h2><progress value="${hit}" max="${total||1}" aria-label="Skor objektif"></progress><p>${hit>=Math.ceil(total*.7)?"Target latihan objektif tercapai.":"Ulangi bagian yang masih sulit."}</p><p>Latihan berbicara: ${spoken.size}/${active.descs.filter(d=>d.self).length} ditandai (evaluasi mandiri).</p>${button("detail",active.id,"Ulangi pelajaran")} ${button("localizedunit",u.id,"Kembali ke unit",true)} ${button("mistakes","","Catatan kesalahan")}</section>`;
 }
 function handle(b){if(b.dataset.locCheck!==undefined){check(Number(b.dataset.locCheck),b);return true;}if(b.dataset.locSpeak!==undefined){const i=Number(b.dataset.locSpeak);if(active?.descs[i]?.self){spoken.add(i);b.disabled=true;b.textContent="Sudah berlatih ✓";b.closest("[data-loc-ex]").querySelector(".loc-feedback").textContent="Latihan mandiri ditandai. Tidak memengaruhi nilai objektif.";finish();}return true;}return false;}
 return {render:(page,id)=>page==="localizedunit"?unitPage(id):lessonPage(id||"a1-u01-l1"),handle};
}
global.SiapLocalized={available,units,lessons,describe,grade,cue,feedback,reviewQuestion,answered,readValues,reviewHTML,create};
})(window);
