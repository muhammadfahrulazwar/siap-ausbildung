const {test,expect,devices}=require("@playwright/test");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const AXE=readFileSync(join(__dirname,"..","..","node_modules","axe-core","axe.min.js"),"utf8");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"block"});
async function inspect(page,name,info){
 const result=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),width:innerWidth,scrollWidth:document.documentElement.scrollWidth};});
 await info.attach(name+"-axe",{body:JSON.stringify(result,null,2),contentType:"application/json"});
 await info.attach(name+"-screen",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
 expect(result.passes).toBeGreaterThan(10);
 expect(result.violations,JSON.stringify(result.violations)).toEqual([]);
 expect(result.scrollWidth).toBeLessThanOrEqual(result.width);
}
for(const theme of ["light","dark"])test("accessibility across learning, preparation and exam surfaces: "+theme,async({page},info)=>{
 test.setTimeout(120000);
 await page.addInitScript(AXE);await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});await page.goto("/belajar/");
 await page.locator('nav [data-page="course"]').click();await page.locator('[data-open="localizedunit"][data-id="a1-u01"]').click();
 await page.locator('[data-open="detail"][data-id="a1-u01-l1"]').click();
 await inspect(page,theme+"-lesson",info);
 await page.getByRole("button",{name:"Langsung ke latihan"}).click();
 await expect(page.locator("#localizedQuiz")).toBeFocused();
 await page.locator('nav [data-page="practice"]').click();
 await page.locator('#main [data-open="ausbildung"]').click();
 await page.locator('[data-open="job"][data-id="cv"]').click();
 await inspect(page,theme+"-cv",info);
 await page.locator('nav [data-page="practice"]').click();
 await page.locator('#main [data-open="examcenter"]').click();
 await page.locator('[data-exam-pack="a1-start"]').getByRole("button",{name:"Buka paket"}).click();
 await page.locator('[data-exam-skill="a1-start:reading"]').getByRole("button",{name:"Buka"}).click();
 await page.getByRole("button",{name:"Mulai sesi"}).click();
 await inspect(page,theme+"-exam",info);
 await page.getByRole("button",{name:"Kirim jawaban"}).click();
 await page.getByRole("region",{name:"Kirim jawaban?"}).getByRole("button",{name:"Kirim jawaban"}).click();
 await inspect(page,theme+"-exam-result",info);
 await page.locator('nav [data-page="settings"]').click();
 await inspect(page,theme+"-settings",info);
});
test("keyboard skip link and landscape navigation",async({page},info)=>{
 await page.goto("/belajar/");await page.keyboard.press("Tab");
 await expect(page.getByRole("link",{name:"Langsung ke konten"})).toBeFocused();
 await page.keyboard.press("Enter");await expect(page.locator("#main")).toBeFocused();
 await page.setViewportSize({width:740,height:360});
 await page.locator('[data-level="B2"]').click();await page.locator('nav [data-page="course"]').click();await expect(page.locator(".unit-card")).toHaveCount(6);await page.locator('nav [data-page="home"]').click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await info.attach("landscape-dashboard",{body:await page.screenshot(),contentType:"image/png"});
 await page.locator("[data-resume]").click();await expect(page.locator("#main")).toBeFocused();
 await page.getByRole("button",{name:"Langsung ke latihan"}).focus();await page.keyboard.press("Enter");await expect(page.locator("#localizedQuiz")).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("Android-like constrained network and CPU performance report",async({browser,baseURL},info)=>{
 test.setTimeout(180000);
 const context=await browser.newContext({...devices["Pixel 5"],locale:"id-ID",serviceWorkers:"allow"});
 try{
  const page=await context.newPage(),cdp=await context.newCDPSession(page);
  await cdp.send("Network.enable");await cdp.send("Network.setCacheDisabled",{cacheDisabled:true});
  await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:75000,connectionType:"cellular3g"});
  await cdp.send("Emulation.setCPUThrottlingRate",{rate:4});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  const start=Date.now();await page.goto(baseURL+"/belajar/",{waitUntil:"domcontentloaded",timeout:120000});
  await expect(page.locator("[data-resume]")).toBeVisible({timeout:30000});const coldMs=Date.now()-start;
  const nav=await page.evaluate(()=>{const n=performance.getEntriesByType("navigation")[0];return {domContentLoadedMs:Math.round(n.domContentLoadedEventEnd),responseEndMs:Math.round(n.responseEnd),resourceEntries:performance.getEntriesByType("resource").length};});
  const cacheStart=Date.now();await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:120000});const cacheMs=Date.now()-cacheStart;
  await cdp.send("Network.emulateNetworkConditions",{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  const warm=Date.now();await page.reload({waitUntil:"domcontentloaded",timeout:30000});await expect(page.locator("[data-resume]")).toBeVisible();const offlineMs=Date.now()-warm;
  const change=Date.now();await page.locator('[data-level="B2"]').click();await page.locator('nav [data-page="course"]').click();await expect(page.locator(".unit-card")).toHaveCount(6);await page.locator('nav [data-page="home"]').click();const levelSwitchMs=Date.now()-change;
  const lesson=Date.now();await page.locator("[data-resume]").click();await expect(page.locator("#localizedQuiz")).toBeVisible();const lessonOpenMs=Date.now()-lesson;
  const metrics={device:"Pixel 5 emulation, Chromium on CI runner, not physical Android",network:{latencyMs:150,downloadBytesPerSecond:200000,uploadBytesPerSecond:75000},cpuThrottle:4,coldMs,cacheWaitAfterColdMs:cacheMs,offlineMs,levelSwitchMs,lessonOpenMs,navigation:nav};
  console.log("SIAP_MOBILE_METRICS "+JSON.stringify(metrics));
  await info.attach("mobile-performance",{body:JSON.stringify(metrics,null,2),contentType:"application/json"});
  await info.attach("mobile-offline-lesson",{body:await page.screenshot(),contentType:"image/png"});
  expect(errors).toEqual([]);
  // Generous lab guardrails; actual timings are evidence, not real-device guarantees.
  expect(coldMs).toBeLessThan(90000);expect(offlineMs).toBeLessThan(15000);expect(levelSwitchMs).toBeLessThan(5000);expect(lessonOpenMs).toBeLessThan(5000);
 }finally{await context.close();}
});
