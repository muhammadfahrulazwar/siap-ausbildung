const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"allow"});
test("Indonesian PWA installs scoped shell and opens lessons and exams offline",async({page,context})=>{
 test.setTimeout(60000);
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
 await page.getByRole("button",{name:"Progres",exact:true}).click();
 await expect(page.locator("#offlineStatus")).toContainText("Cache teks aktif.");
 const cache=await page.evaluate(async()=>{const names=await caches.keys(),key=names.find(n=>n==="siap-ausbildung-preview-v24");if(!key)return false;const c=await caches.open(key);return !!await c.match(new URL("ui.js",location.href));});
 expect(cache).toBe(true);
 await context.setOffline(true);
 try{
  await page.reload();
  await expect(page.locator("#connectionStatus")).toHaveText("Offline");
  await page.locator('[data-level="B2"]').click();
  await expect(page.locator(".unit-card")).toHaveCount(6);
  await page.locator('[data-open="localizedunit"][data-id="b2-u06"]').click();
  await page.locator('[data-open="detail"][data-id="b2-u06-test"]').click();
  await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(12);
  await page.getByRole("button",{name:"Belajar",exact:true}).click();
  await page.getByRole("button",{name:"Simulasi ujian A1–B2"}).click();
  await expect(page.locator("[data-exam-pack]")).toHaveCount(5);
  await page.getByRole("button",{name:"Progres",exact:true}).click();
  await expect(page.getByRole("button",{name:"Periksa pembaruan"})).toBeDisabled();
  expect(errors).toEqual([]);
 }finally{await context.setOffline(false);}
});
