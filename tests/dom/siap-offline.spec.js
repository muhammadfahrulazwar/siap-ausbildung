const {test,expect}=require("@playwright/test");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const vm=require("node:vm");
const ROOT=join(__dirname,"..","..");
const source=readFileSync(join(ROOT,"belajar","sw.js"),"utf8");
const shell=vm.runInNewContext(source+"\n;({name:CACHE,paths:PRECACHE})",{self:{addEventListener(){}}});
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"allow"});
test("Indonesian PWA installs scoped shell and opens lessons and exams offline",async({page,context})=>{
 test.setTimeout(60000);
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
 await page.locator('nav [data-page="settings"]').click();await page.locator('[data-open="update"]').first().click();
 await expect(page.locator("#offlineStatus")).toContainText("Cache teks aktif.");
 const cached=await page.evaluate(async ({name,paths})=>{
  const names=await caches.keys();if(!names.includes(name))return {active:false,missing:paths};
  const c=await caches.open(name),scope=new URL("sw.js",location.href);
  const missing=[];for(const path of paths)if(!await c.match(new URL(path,scope)))missing.push(path);
  return {active:true,missing};
 },shell);
 expect(cached.active).toBe(true);
 expect(cached.missing).toEqual([]);
 await context.setOffline(true);
 try{
  await page.reload();
  await expect(page.locator("#connectionStatus")).toHaveText("Offline");
  await page.locator('nav [data-page="course"]').click();await page.locator('[data-level="B2"]').click();
  await expect(page.locator(".unit-card")).toHaveCount(6);
  await page.locator('[data-open="localizedunit"][data-id="b2-u06"]').click();
  await page.locator('[data-open="detail"][data-id="b2-u06-test"]').click();
  await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(12);
  await page.locator('nav [data-page="practice"]').click();
  await page.locator('#main [data-open="examcenter"]').click();
  await expect(page.locator("[data-exam-pack]")).toHaveCount(5);
  for(const [view,target] of [["reading","read"],["writing","write"],["sounds","sound"]]){
   await page.locator('nav [data-page="practice"]').click();await page.locator('#main [data-open="'+view+'"]').click();
   await expect(page.locator('[data-open="'+target+'"]').first()).toBeVisible();
  }
  await page.locator('nav [data-page="settings"]').click();await page.locator('[data-open="update"]').first().click();
  await expect(page.getByRole("button",{name:"Periksa pembaruan"})).toBeDisabled();
  expect(errors).toEqual([]);
 }finally{await context.setOffline(false);}
});

test("PWA explicit update waits, replaces old shell, preserves progress and reloads",async({browser},info)=>{
 test.setTimeout(90000);
 const {serwer}=await import("../../scripts/serve.mjs");
 const first="siap-ausbildung-preview-qa-before",second="siap-ausbildung-preview-qa-after",bad="siap-ausbildung-preview-qa-invalid";
 let current=first;
 const server=serwer({podmiany:{"/belajar/sw.js":()=>{
  const worker=source.replace(/const CACHE = "[^"]+";/,`const CACHE = "${current}";`);
  return current===bad?worker.replace(/const SHELL_FINGERPRINT = "[^"]+";/,'const SHELL_FINGERPRINT = "000000000000";'):worker;
 }}});
 await new Promise(resolve=>server.listen(0,resolve));
 const context=await browser.newContext({serviceWorkers:"allow",locale:"id-ID",viewport:{width:360,height:800}});
 try{
  const page=await context.newPage(),url="http://localhost:"+server.address().port+"/belajar/";
  await page.goto(url);await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
  await page.locator('[data-level="B2"]').click();
  await page.locator('nav [data-page="settings"]').click();
  await page.getByRole("button",{name:"Gelap",exact:true}).click();
  await page.locator('[data-open="update"]').first().click();
  await expect(page.getByRole("button",{name:"Pasang pembaruan"})).toBeHidden();
  expect(await page.evaluate(()=>caches.keys())).toContain(first);
  const other=await context.newPage();await other.goto(url);
  await other.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
  await other.evaluate(()=>{window.__qaOtherTab=true;});
  current=bad;
  await page.getByRole("button",{name:"Periksa pembaruan"}).click();
  await expect(page.locator("#releaseStatus")).toContainText("Pemasangan pembaruan gagal",{timeout:30000});
  await expect(page.getByRole("button",{name:"Pasang pembaruan"})).toBeHidden();
  await expect(page.locator("#offlineStatus")).toHaveText("Cache teks aktif.");
  expect(await page.evaluate(()=>caches.keys())).toContain(first);
  expect(await page.evaluate(()=>caches.keys())).not.toContain(bad);
  await info.attach("58-update-failed-dark",{body:await page.screenshot(),contentType:"image/png"});
  current=second;
  await page.getByRole("button",{name:"Periksa pembaruan"}).click();
  await expect(page.getByRole("button",{name:"Pasang pembaruan"})).toBeVisible({timeout:30000});
  expect(await page.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting)).toBe(true);
  await info.attach("42-update-waiting-dark",{body:await page.screenshot(),contentType:"image/png"});
  expect(await page.evaluate(()=>caches.keys())).toContain(first);
  await page.evaluate(()=>{window.__qaBeforeUpdate=true;});
  await page.getByRole("button",{name:"Pasang pembaruan"}).click();
  await page.waitForFunction(()=>window.__qaBeforeUpdate===undefined,null,{timeout:30000});
  await page.waitForFunction(async({first,second})=>{const keys=await caches.keys();return keys.includes(second)&&!keys.includes(first);},{first,second},{timeout:30000});
  await expect(page.locator('[data-level="B2"]')).toHaveAttribute("aria-pressed","true");
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await expect(other.locator("#updateWarning")).toBeVisible();
  expect(await other.evaluate(()=>window.__qaOtherTab)).toBe(true);
  await other.reload();await expect(other.locator("#updateWarning")).toBeHidden();
  await context.setOffline(true);
  await page.reload();await page.locator('nav [data-page="course"]').click();await expect(page.locator(".unit-card")).toHaveCount(6);
 }finally{await context.close();await new Promise(resolve=>server.close(resolve));}
});
