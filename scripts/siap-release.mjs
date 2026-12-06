/* Generate and verify the static Indonesian release manifest. */
import {createHash} from "node:crypto";
import {readFileSync,writeFileSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";

const app=resolve(dirname(fileURLToPath(import.meta.url)),"../belajar");
const worker=resolve(app,"sw.js");
const manifest=resolve(app,"release.json");
const source=readFileSync(worker,"utf8");
const {version,paths}=vm.runInNewContext(source+"\n;({version:VERSION,paths:PRECACHE})",{self:{addEventListener(){}}});
const hash=bytes=>createHash("sha256").update(bytes).digest("hex");
const assets={};
for(const name of [...new Set(paths
 .map(path=>path==="./"?"index.html":path.replace(/^\.\//,""))
 .filter(path=>path!=="release.json"))].sort()){
 assets[name]=hash(readFileSync(resolve(app,name)));
}
const cachePattern=/const CACHE = "siap-ausbildung-preview-v\d+\.[a-z0-9]+";/;
const fingerprintPattern=/const SHELL_FINGERPRINT = "[a-z0-9]+";/;
if(!cachePattern.test(source)||!fingerprintPattern.test(source))throw Error("Siap release markers are missing.");
const normalized=source.replace(cachePattern,"const CACHE = \"\";").replace(fingerprintPattern,"const SHELL_FINGERPRINT = \"\";");
const fingerprint=hash(JSON.stringify(assets)+"\n"+normalized).slice(0,12);
const cache="siap-ausbildung-preview-v"+version+"."+fingerprint;
const updated=source.replace(cachePattern,`const CACHE = "${cache}";`)
 .replace(fingerprintPattern,`const SHELL_FINGERPRINT = "${fingerprint}";`);
assets["sw.js"]=hash(updated);
const release=JSON.stringify({version,fingerprint,cache,assets},null,2)+"\n";
const html=readFileSync(resolve(app,"index.html"),"utf8");
if(!html.includes('id="appVersion" class="tag">V'+version+'</span>'))throw Error("Dashboard version does not match worker version.");
if(process.argv.includes("--write")){
 writeFileSync(worker,updated);
 writeFileSync(manifest,release);
}else if(updated!==source||readFileSync(manifest,"utf8")!==release){
 throw Error("Siap release data is stale. Run node scripts/siap-release.mjs --write.");
}
console.log(`Siap V${version} ${fingerprint}: ${Object.keys(assets).length} files verified.`);
