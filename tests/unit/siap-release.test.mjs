import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import test from "node:test";
import vm from "node:vm";

const root=new URL("../../",import.meta.url);
const read=name=>readFileSync(new URL(name,root));
const release=JSON.parse(read("belajar/release.json"));
const base=new URL("https://example.test/siap-ausbildung/");
const app=new URL("belajar/",base);

test("visible release version and fingerprint match every deployed precache asset",()=>{
 const generator=fileURLToPath(new URL("scripts/siap-release.mjs",root));
 assert.match(execFileSync(process.execPath,[generator],{encoding:"utf8"}),/files verified/);
 assert.match(read("belajar/index.html").toString(),new RegExp('id="appVersion" class="tag">V'+release.version+"</span>"));
});

test("upstream worker leaves localized files and recovery under their own scope",()=>{
 const events={};
 vm.runInNewContext(read("sw.js").toString(),{
  URL,Response,self:{location:new URL("sw.js",base),addEventListener:(key,fn)=>{events[key]=fn;}},
  fetch:async()=>{throw Error("offline");},
  caches:{open:async name=>{
   assert.match(name,/^impara-tedesco-shell-/);
   return {match:async key=>key==="./index.html"?new Response("upstream"):undefined};
  }}
 });
 const dispatch=(path,mode="navigate")=>{
  let response;
  events.fetch({request:{method:"GET",mode,url:new URL(path,base).href},respondWith:value=>{response=value;}});
  return response;
 };
 for(const path of ["belajar","belajar/","belajar/index.html","belajar/app.js?siap-probe=unique","belajar/release.json","siap-perbarui-v29.html"]){
  assert.equal(dispatch(path),undefined,path);
 }
 return dispatch("upstream-route").then(async response=>assert.equal(await response.text(),"upstream"));
});

test("scoped worker rejects a stale precache asset and keeps previous offline and audio caches",async()=>{
 const events={},files=new Map(),names=new Set(["siap-ausbildung-preview-v29","siap-ausbildung-audio-v1","impara-tedesco-shell-v35"]);
 function pathFrom(value){
  return new URL(value.url??value,app).pathname.slice(base.pathname.length);
 }
 function get(name){return new Response(read(name.endsWith("/")?name+"index.html":name));}
 let stale=true;
 vm.runInNewContext(read("belajar/sw.js").toString(),{
  URL,Request,Response,crypto,
  self:{location:new URL("sw.js",app),clients:{claim:async()=>{}},addEventListener:(key,fn)=>{events[key]=fn;}},
  caches:{
   open:async name=>{
    names.add(name);
    return {
     addAll:async requests=>{
      for(const request of requests){
       const path=pathFrom(request);
       files.set(path,stale&&path==="belajar/app.js"?new Response("old app"):get(path));
      }
     },
     match:async path=>files.get(pathFrom(path))?.clone()
    };
   },
   keys:async()=>[...names],
   delete:async name=>names.delete(name)
  }
 });
 const fire=name=>{
  let result;
  events[name]({waitUntil:value=>{result=value;}});
  return result;
 };
 await assert.rejects(fire("install"),/asset mismatch: app\.js/);
 assert(!names.has(release.cache));
 assert(names.has("siap-ausbildung-preview-v29"));
 stale=false;
 await fire("install");
 await fire("activate");
 assert.deepEqual([...names].sort(),[release.cache,"siap-ausbildung-audio-v1","impara-tedesco-shell-v35"].sort());
});

test("recovery verifies unique network URLs and rejects cached URLs and mixed bytes",async()=>{
 async function inspect(mode){
  const handlers={};
  const elements=Object.fromEntries(["recoveryStatus","recheck","recover"].map(id=>[
   id,{addEventListener(type,handler){handlers[id+":"+type]=handler;}}
  ]));
  const requests=[];
  const restored=new Map();
  const names=new Set([release.cache,"siap-ausbildung-preview-v29","siap-ausbildung-audio-v1","upstream"]);
  const location=new URL("siap-perbarui-v29.html",base);
  let destination;
  location.replace=url=>{destination=new URL(url,location).href;};
  const worker={
   scriptURL:new URL("sw.js",app).href,
   postMessage(message,[port]){
    assert.equal(message.type,"SIAP_RELEASE");
    port.postMessage({version:release.version,cache:release.cache});
    port.close();
   }
  };
  vm.runInNewContext(read("belajar/recovery.js").toString(),{
   URL,Response,crypto,AbortSignal,MessageChannel,setTimeout,clearTimeout,location,
   document:{getElementById:id=>elements[id]},
   navigator:{serviceWorker:{register:async (_url,options)=>({scope:options.scope,active:worker})}},
   caches:{
    open:async name=>{
     assert.equal(name,release.cache);
     return {put:async (url,response)=>restored.set(url.href,await response.text())};
    },
    keys:async()=>[...names],
    delete:async name=>names.delete(name)
   },
   fetch:async (url,options)=>{
    assert.equal(options.cache,"no-store");
    assert.equal(options.redirect,"error");
    assert(url.searchParams.has("siap-probe"));
    requests.push(url.href);
    const name=url.pathname.slice(base.pathname.length);
    const body=mode==="mixed"&&name==="belajar/app.js"?"stale":read(name);
    const response=new Response(body);
    Object.defineProperty(response,"url",{value:mode==="cached"?url.origin+url.pathname:url.href});
    return response;
   }
  });
  for(let i=0;elements.recheck.disabled&&i<100;i++)await new Promise(resolve=>setTimeout(resolve,10));
  assert.equal(elements.recheck.disabled,false);
  assert.equal(new Set(requests).size,requests.length);
  if(mode==="live"){
   await handlers["recover:click"]();
   assert.equal(restored.get(app.href),read("belajar/index.html").toString());
   assert.equal(restored.get(new URL("app.js",app).href),read("belajar/app.js").toString());
   assert.equal(restored.get(new URL("style.css",app).href),read("belajar/style.css").toString());
   assert.deepEqual([...names],[release.cache,"siap-ausbildung-audio-v1","upstream"]);
   assert.equal(destination,app.href);
  }
  return elements;
 }
 const good=await inspect("live");
 assert.match(good.recoveryStatus.textContent,/Memasang rilis/);
 for(const mode of ["cached","mixed"]){
  const rejected=await inspect(mode);
  assert.match(rejected.recoveryStatus.textContent,/File terbaru belum terkonfirmasi/);
  assert.equal(rejected.recover.disabled,true);
 }
});
