const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"block"});
const supplemental=/\/(?:data\/core|localization\/id\/complete)\/(?:readings(?:-a1-b2)?|library-[ab][12]|writing|phonetics)\.js$/;
test("supplement data is not fetched on the dashboard; all three pages load on demand without duplicates",async({page})=>{
 const requests=[],errors=[];page.on("request",r=>{const path=new URL(r.url()).pathname;if(supplemental.test(path))requests.push(path);});page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");await expect(page.locator(".unit-card")).toHaveCount(10);expect(requests).toEqual([]);
 for(const [label,heading,target,expected] of [["Bacaan","Membaca & mendengarkan","read",10],["Menulis","Schreiben","write",12],["Bunyi","Aussprache","sound",14]]){
  await page.getByRole("button",{name:label,exact:true}).click();
  await expect(page.getByRole("heading",{name:heading,exact:true})).toBeVisible();
  await expect(page.locator('[data-open="'+target+'"]').first()).toBeVisible();
  expect(requests.length).toBe(expected);
  await page.locator('[data-open="'+target+'"]').first().click();
  await expect(page.getByRole("button",{name:"Kembali",exact:false})).toBeVisible();
  await page.getByRole("button",{name:label,exact:true}).click();
  await expect(page.locator('[data-open="'+target+'"]').first()).toBeVisible();
  expect(requests.length).toBe(expected);
 }
 expect(new Set(requests).size).toBe(14);expect(errors).toEqual([]);
});
test("failed supplemental request can be retried without losing or duplicating loaded data",async({page})=>{
 let failures=0;await page.route("**/data/core/readings.js",route=>{if(failures++===0)return route.abort();return route.continue();});
 await page.goto("/belajar/");await page.getByRole("button",{name:"Bacaan",exact:true}).click();
 await expect(page.getByRole("button",{name:"Coba lagi"})).toBeVisible();
 await page.getByRole("button",{name:"Coba lagi"}).click();
 await expect(page.locator('[data-open="read"]').first()).toBeVisible();expect(failures).toBe(2);
 const ids=await page.locator('[data-open="read"]').evaluateAll(xs=>xs.map(x=>x.dataset.id));expect(new Set(ids).size).toBe(ids.length);
});
test("switching away during load does not overwrite the active page",async({page})=>{
 let release;const gate=new Promise(resolve=>{release=resolve;});
 await page.route("**/data/core/readings.js",async route=>{await gate;await route.continue();});
 try{
  await page.goto("/belajar/");await page.getByRole("button",{name:"Bacaan",exact:true}).click();
  await expect(page.getByText("Menyiapkan materi. Kamu dapat membuka bagian lain sambil menunggu.")).toBeVisible();
  await page.getByRole("button",{name:"Belajar",exact:true}).click();await expect(page.locator(".unit-card")).toHaveCount(10);
  release();await expect.poll(()=>page.evaluate(()=>window.SIAP_SOURCE.readings.length)).toBeGreaterThan(0);
  await expect(page.locator(".unit-card")).toHaveCount(10);
  await page.getByRole("button",{name:"Bacaan",exact:true}).click();await expect(page.locator('[data-open="read"]').first()).toBeVisible();
 }finally{release();}
});
