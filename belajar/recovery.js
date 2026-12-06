/* Online recovery for the scoped learning app. */
(function(){
"use strict";
const status=document.getElementById("recoveryStatus");
const check=document.getElementById("recheck"),recover=document.getElementById("recover");
const scope=new URL("./belajar/",location.href);
const script=new URL("sw.js",scope);
const prefix="siap-ausbildung-preview-";
const required=["index.html","app.js","style.css","sw.js"];
let verified=null;

async function read(name){
 const url=new URL(name,scope);
 url.searchParams.set("siap-probe",crypto.randomUUID());
 const response=await fetch(url,{cache:"no-store",redirect:"error",signal:AbortSignal.timeout(10000)});
 // Legacy root workers can return a cached fallback. A unique URL and an
 // exact response URL reject old cache entries, redirects and synthetic replies.
 if(!response.ok||response.url!==url.href)throw Error("Respons jaringan tidak cocok ("+name+").");
 return response;
}

function validRelease(release){
 return Number.isInteger(release?.version)&&release.version>=30&&
  /^[a-f0-9]{12}$/.test(release.fingerprint)&&
  release.cache===prefix+"v"+release.version+"."+release.fingerprint&&
  required.every(name=>/^[a-f0-9]{64}$/.test(release.assets?.[name]));
}

async function verify(){
 verified=null;recover.disabled=true;check.disabled=true;
 status.textContent="Memeriksa file terbaru melalui jaringan…";
 try{
  const release=await (await read("release.json")).json();
  if(!validRelease(release))throw Error("Identitas rilis tidak cocok.");
  const assets=await Promise.all(required.map(async name=>{
   const response=await read(name);
   const body=await response.arrayBuffer();
   const digest=await crypto.subtle.digest("SHA-256",body);
   const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,"0")).join("");
   if(hash!==release.assets[name])throw Error("Isi "+name+" berbeda dari rilis V"+release.version+".");
   return {name,body,type:response.headers.get("Content-Type")};
  }));
  verified={release,assets};recover.disabled=false;
  status.textContent="Versi V"+release.version+" terverifikasi: file jaringan cocok dengan rilis.";
 }catch(error){
  status.textContent="File terbaru belum terkonfirmasi. "+error.message+" Cache dan progres tidak diubah.";
 }finally{check.disabled=false;}
}

function identify(worker){
 if(!worker||worker.scriptURL!==script.href)return Promise.resolve(null);
 return new Promise(resolve=>{
  const channel=new MessageChannel();
  const finish=release=>{clearTimeout(timer);channel.port1.close();resolve(release);};
  const timer=setTimeout(()=>finish(null),400);
  channel.port1.onmessage=event=>finish(event.data);
  try{worker.postMessage({type:"SIAP_RELEASE"},[channel.port2]);}catch(_error){finish(null);}
 });
}

async function activateRelease(release){
 const registration=await navigator.serviceWorker.register(script.href,{scope:scope.href,updateViaCache:"none"});
 if(registration.scope!==scope.href)throw Error("Cakupan aplikasi tidak cocok.");
 if((await identify(registration.active))?.cache!==release.cache&&!registration.installing){
  await registration.update();
 }
 const deadline=Date.now()+20000;
 while(Date.now()<deadline){
  if((await identify(registration.active))?.cache===release.cache)return;
  const waiting=registration.waiting;
  if((await identify(waiting))?.cache===release.cache)waiting.postMessage({type:"SIAP_SKIP_WAITING"});
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 throw Error("Service worker rilis terverifikasi belum aktif.");
}

check.addEventListener("click",verify);
recover.addEventListener("click",async()=>{
 if(!verified)return;
 const {release,assets}=verified;
 recover.disabled=true;check.disabled=true;
 status.textContent="Memasang rilis V"+release.version+" tanpa menghapus progres…";
 try{
  await activateRelease(release);
  // The worker can be current even when an entry in its shell is stale.
  // Rewrite only entries whose network bytes were verified above.
  const shell=await caches.open(release.cache);
  await Promise.all(assets.filter(asset=>asset.name!=="sw.js").map(async asset=>{
   const response=()=>new Response(asset.body,{headers:{"Content-Type":asset.type}});
   await shell.put(new URL(asset.name,scope),response());
   if(asset.name==="index.html")await shell.put(scope,response());
  }));
  const names=await caches.keys();
  await Promise.all(names.filter(name=>{
   if(!name.startsWith(prefix)||name===release.cache)return false;
   const version=Number(name.match(/^siap-ausbildung-preview-v(\d+)/)?.[1]);
   return !Number.isFinite(version)||version<release.version;
  }).map(name=>caches.delete(name)));
  location.replace(scope.href);
 }catch(error){
  status.textContent="Pemulihan belum selesai. "+error.message+" Progres tidak dihapus. Periksa lagi saat online.";
  check.disabled=false;
 }
});
verify();
})();
