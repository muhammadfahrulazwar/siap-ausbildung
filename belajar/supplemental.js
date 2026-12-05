/* Lazy-load supplementary pages and recordings from the same offline shell. */
(function(global){
"use strict";
const groups={
  "reading": [
    "../data/core/readings.js",
    "../data/core/library-a1.js",
    "../data/core/library-a2.js",
    "../data/core/library-b1.js",
    "../data/core/library-b2.js",
    "../localization/id/complete/readings-a1-b2.js",
    "../localization/id/complete/library-a1.js",
    "../localization/id/complete/library-a2.js",
    "../localization/id/complete/library-b1.js",
    "../localization/id/complete/library-b2.js"
  ],
  "writing": [
    "../data/core/writing.js",
    "../localization/id/complete/writing.js"
  ],
  "sounds": [
    "../data/core/phonetics.js",
    "../localization/id/complete/phonetics.js"
  ],
  audioIndex: ["../data/audio-index.js"],
  recordings: ["../assets/js/recordings.js"]
};
function create(loadScript){
 const files=new Map(),runs=new Map(),states=new Map();
 function ensure(path){
  if(files.has(path))return files.get(path);
  const pending=Promise.resolve().then(()=>loadScript(path)).catch(error=>{files.delete(path);throw error;});
  files.set(path,pending);return pending;
 }
 function load(group){
  if(!Object.hasOwn(groups,group))return Promise.reject(Error("Unknown supplement group"));
  if(runs.has(group))return runs.get(group);
  states.set(group,"loading");
  const pending=Promise.allSettled(groups[group].map(ensure)).then(results=>{
   if(results.some(x=>x.status==="rejected")){states.set(group,"error");runs.delete(group);throw Error("Supplement load failed");}
   states.set(group,"ready");
  });
  runs.set(group,pending);return pending;
 }
 return {load,status:group=>states.get(group)||"idle"};
}
global.SiapSupplemental={groups,create};
})(window);
