/* Scope: /belajar/ only; no interference with the upstream course. */
const VERSION = 35;
const CACHE = "siap-ausbildung-preview-v35.9e2c829dfd45";
const SHELL_FINGERPRINT = "9e2c829dfd45";
const AUDIO = "siap-ausbildung-audio-v1";
const PRECACHE = [
  "./art/watercolor/book-watercolor.webp",
  "./art/watercolor/cards-watercolor.webp",
  "./art/watercolor/city-river.webp",
  "./art/watercolor/exam-watercolor.webp",
  "./art/watercolor/landscape.webp",
  "./art/watercolor/lesson-book.webp",
  "./art/watercolor/lesson-street.webp",
  "./art/watercolor/paper.webp",
  "./art/watercolor/passport-watercolor.webp",
  "./art/watercolor/sound-watercolor.webp",
  "./art/watercolor/stamp-watercolor.webp",
  "./art/watercolor/train-window.webp",
  "./art/watercolor/work-watercolor.webp",
  "./art/watercolor/writing-watercolor.webp",
  "./",
  "./index.html",
  "./release.json",
  "./style.css",
  "./bridge.js",
  "./lessons.js",
  "./app.js",
  "./supplemental.js",
  "./ui.js",
  "../assets/js/fsrs.js",
  "./course-a1.js",
  "./course-a2.js",
  "./course-b1.js",
  "./course-b2.js",
  "./study.js",
  "./practice-data.js",
  "./practice.js",
  "./manifest.webmanifest",
  "../assets/icons/icon-192.png",
  "./art/logo-book-de.svg",
  "./art/illustration-journey.svg",
  "./art/illustration-study.svg",
  "./art/illustration-empty.svg",
  "./art/icon-alert.svg",
  "./art/icon-arrow.svg",
  "./art/icon-back.svg",
  "./art/icon-bag.svg",
  "./art/icon-book.svg",
  "./art/icon-bookmark.svg",
  "./art/icon-bulb.svg",
  "./art/icon-cards.svg",
  "./art/icon-chart.svg",
  "./art/icon-chat.svg",
  "./art/icon-check.svg",
  "./art/icon-chevron.svg",
  "./art/icon-clipboard.svg",
  "./art/icon-clock.svg",
  "./art/icon-close.svg",
  "./art/icon-cloud.svg",
  "./art/icon-download.svg",
  "./art/icon-ear.svg",
  "./art/icon-file.svg",
  "./art/icon-home.svg",
  "./art/icon-info.svg",
  "./art/icon-layers.svg",
  "./art/icon-list.svg",
  "./art/icon-mic.svg",
  "./art/icon-monitor.svg",
  "./art/icon-moon.svg",
  "./art/icon-pen.svg",
  "./art/icon-play.svg",
  "./art/icon-refresh.svg",
  "./art/icon-search.svg",
  "./art/icon-settings.svg",
  "./art/icon-shield.svg",
  "./art/icon-sound.svg",
  "./art/icon-sun.svg",
  "./art/icon-target.svg",
  "./art/icon-trophy.svg",
  "./art/icon-upload.svg",
  "./art/icon-wifi.svg",
  "../data/core/a1-01.js",
  "../data/core/a1-02.js",
  "../data/core/a1-03.js",
  "../data/core/a2-01.js",
  "../data/core/a2-02.js",
  "../data/core/b1-01.js",
  "../data/core/b2-01.js",
  "../data/core/b2-02.js",
  "../data/core/b2-03.js",
  "../data/core/readings.js",
  "../data/core/library-a1.js",
  "../data/core/library-a2.js",
  "../data/core/library-b1.js",
  "../data/core/library-b2.js",
  "../data/core/writing.js",
  "../data/core/phonetics.js",
  "../localization/id/complete/curriculum-index.js",
  "../localization/id/complete/readings-a1-b2.js",
  "../localization/id/complete/library-a1.js",
  "../localization/id/complete/library-a2.js",
  "../localization/id/complete/library-b1.js",
  "../localization/id/complete/library-b2.js",
  "../localization/id/complete/writing.js",
  "../localization/id/complete/phonetics.js",
  "../localization/id/complete/a1-u01.js",
  "../localization/id/complete/a1-u02.js",
  "../localization/id/complete/a1-u03.js",
  "../localization/id/complete/a1-u04.js",
  "../localization/id/complete/a1-u05.js",
  "../localization/id/complete/a1-u06.js",
  "../localization/id/complete/a1-u07.js",
  "../localization/id/complete/a1-u10.js",
  "../localization/id/complete/a2-u01.js",
  "../localization/id/complete/a2-u02.js",
  "../localization/id/complete/a2-u03.js",
  "../localization/id/complete/a2-u04.js",
  "../localization/id/complete/a2-u05.js",
  "../localization/id/complete/a2-u06.js",
  "../localization/id/complete/a2-u07.js",
  "../localization/id/complete/a2-u08.js",
  "../localization/id/complete/b1-u01.js",
  "../localization/id/complete/b1-u02.js",
  "../localization/id/complete/b1-u03.js",
  "../localization/id/complete/b1-u04.js",
  "../localization/id/complete/b2-u01.js",
  "../localization/id/complete/b2-u02.js",
  "../localization/id/complete/b2-u03.js",
  "../localization/id/complete/b2-u04.js",
  "../localization/id/complete/b2-u05.js",
  "../localization/id/complete/b2-u06.js",
  "../localization/id/complete/a1-u08.js",
  "../localization/id/complete/a1-u09.js",
  "../assets/js/verbs-data.js",
  "../assets/js/verbs.js",
  "./localized.js",
  "../data/audio-index.js",
  "../assets/js/recordings.js",
  "../assets/icons/icon-512.png",
  "../assets/icons/icon-maskable-512.png"
];
async function installShell(){
 const cache=await caches.open(CACHE);
 try{
  await cache.addAll(PRECACHE.map(path=>new Request(new URL(path,self.location.href),{cache:"reload",redirect:"error"})));
  const manifest=await (await cache.match("./release.json")).json();
  if(manifest.version!==VERSION||manifest.fingerprint!==SHELL_FINGERPRINT)throw Error("Siap release mismatch");
  await Promise.all(PRECACHE.filter(path=>path!=="./release.json").map(async path=>{
   const name=path==="./"?"index.html":path.replace(/^\.\//,"");
   const response=await cache.match(path);
   const digest=await crypto.subtle.digest("SHA-256",await response.arrayBuffer());
   const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,"0")).join("");
   if(hash!==manifest.assets[name])throw Error("Siap release asset mismatch: "+name);
  }));
 }catch(error){
  await caches.delete(CACHE);
  throw error;
 }
}
self.addEventListener("install",event=>{event.waitUntil(installShell());});
self.addEventListener("message",event=>{
 if(event.data?.type==="SIAP_SKIP_WAITING")event.waitUntil(self.skipWaiting());
 if(event.data?.type==="SIAP_RELEASE")event.ports[0]?.postMessage({version:VERSION,cache:CACHE});
});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("siap-ausbildung-preview-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
 const r=event.request, u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==self.location.origin||r.headers.has("range"))return;
 if(r.mode==="navigate"&&u.pathname.startsWith(new URL("./",self.location.href).pathname)){
  event.respondWith(caches.open(CACHE).then(async c=>(await c.match("./index.html"))||fetch(r)));return;
 }
 const isAudio=/\/audio\/[0-9a-f]{2}\/[0-9a-f]{16}\.mp3$/.test(u.pathname);
 const shell=PRECACHE.some(path=>new URL(path,self.location.href).href===u.href);
 if(!isAudio&&!shell)return;
 const cacheName=isAudio?AUDIO:CACHE;
 event.respondWith(caches.open(cacheName).then(async c=>{
  const cached=await c.match(r);if(cached)return cached;
  const response=await fetch(r);
  if(isAudio&&response.ok&&response.status===200){try{await c.put(r,response.clone());}catch(_e){/* storage quota: playback still works */}}
  return response;
 }));
});
