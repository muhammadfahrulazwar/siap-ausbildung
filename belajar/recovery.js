/* Online-only recovery entry point outside the /belajar/ service-worker scope. */
(function(){
"use strict";
const status=document.getElementById("recoveryStatus");
const check=document.getElementById("recheck"),recover=document.getElementById("recover");
const scope=new URL("./belajar/",location.href);
const prefix="siap-ausbildung-preview-";
let verified=false;
async function read(name){
 const response=await fetch(new URL(name,scope),{cache:"reload"});
 if(!response.ok)throw Error("HTTP "+response.status+" ("+name+")");
 return response.text();
}
async function verify(){
 verified=false;recover.disabled=true;check.disabled=true;
 status.textContent="Memeriksa file terbaru melalui jaringan…";
 try{
  const [app,css,sw]=await Promise.all([read("app.js"),read("style.css"),read("sw.js")]);
  const version=Number(sw.match(/const CACHE = "siap-ausbildung-preview-v(\d+)";/)?.[1]);
  if(!Number.isInteger(version)||version<29||!app.includes('class="home-layout"')||!css.includes('.home-layout')){
   status.textContent="File terbaru belum terkonfirmasi di server. Cache belum diubah. Periksa lagi ketika koneksi atau publikasi sudah pulih.";
   return;
  }
  verified=true;recover.disabled=false;
  status.textContent="Versi "+version+" terverifikasi: dashboard baru tersedia di server. Kamu dapat memulihkan cache aplikasi.";
 }catch(_error){
  status.textContent="File server tidak dapat diperiksa. Cache dan progres tidak diubah. Periksa koneksi lalu coba lagi.";
 }finally{check.disabled=false;}
}
check.addEventListener("click",verify);
recover.addEventListener("click",async()=>{
 if(!verified)return;
 recover.disabled=true;check.disabled=true;
 status.textContent="Memulihkan cache aplikasi tanpa menghapus progres…";
 try{
  if("serviceWorker" in navigator){
   const registrations=await navigator.serviceWorker.getRegistrations();
   for(const registration of registrations){
    if(registration.scope===scope.href)await registration.unregister();
   }
  }
  if("caches" in window){
   const names=await caches.keys();
   await Promise.all(names.filter(name=>name.startsWith(prefix)).map(name=>caches.delete(name)));
  }
  location.replace(scope.href);
 }catch(_error){
  status.textContent="Pemulihan belum selesai. Progres tidak dihapus. Tutup tab belajar lainnya dan periksa lagi.";
  check.disabled=false;
 }
});
verify();
})();
