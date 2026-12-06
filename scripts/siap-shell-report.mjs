import {readFileSync,statSync} from "node:fs";
import {resolve,relative} from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url)),dir=resolve(root,"belajar");
const source=readFileSync(resolve(dir,"sw.js"),"utf8");
const shell=vm.runInNewContext(source+"\n;({name:CACHE,paths:PRECACHE})",{self:{addEventListener(){}}});
const html=readFileSync(resolve(dir,"index.html"),"utf8");
const paths=new Map(shell.paths.map(path=>[path,resolve(dir,path==="./"?"index.html":path)]));
// The canonical URL is crawler metadata and is never fetched as a shell asset.
const links=Array.from(html.matchAll(/<link\b[^>]*>/g),m=>m[0])
 .filter(tag=>!/\brel="canonical"/i.test(tag))
 .flatMap(tag=>Array.from(tag.matchAll(/\bhref="([^"]+)"/g),m=>m[1]));
const required=["./index.html",...Array.from(html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g),m=>m[1]),...links];
const extra={};vm.runInNewContext(readFileSync(resolve(dir,"supplemental.js"),"utf8"),{window:extra});
const lazy=Object.values(extra.SiapSupplemental.groups).flat();
const initial=new Set(required.map(path=>resolve(dir,path)));
for(const path of lazy)if(initial.has(resolve(dir,path)))throw Error("Lazy asset still eager: "+path);
required.push(...lazy);
const cached=new Set(paths.values());
for(const path of required)if(!cached.has(resolve(dir,path)))throw Error("Not in Indonesian shell: "+path);
const files=[...cached].map(path=>({path:relative(root,path),bytes:statSync(path).size})).sort((a,b)=>b.bytes-a.bytes);
const bytes=files.reduce((n,x)=>n+x.bytes,0);
console.log(JSON.stringify({cache:shell.name,requests:shell.paths.length,uniqueFiles:files.length,rawBytes:bytes,initialResources:initial.size,lazyResources:lazy.length,lazyRawBytes:lazy.reduce((n,path)=>n+statSync(resolve(dir,path)).size,0),largest:files.slice(0,10),note:"Uncompressed repository bytes; not network transfer or device latency. Audio recordings are excluded from shell."},null,2));
