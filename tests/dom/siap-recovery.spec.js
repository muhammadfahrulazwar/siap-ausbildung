const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"allow"});
test("recovery bypasses the learning worker and preserves progress and unrelated caches",async({page})=>{
 test.setTimeout(60000);
 await page.goto("/belajar/");
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
 await page.locator('[data-level="B2"]').click();
 await page.getByRole("button",{name:"Progres",exact:true}).click();
 await page.getByRole("button",{name:"Gelap",exact:true}).click();
 const before=await page.evaluate(async()=>{
  await caches.open("siap-ausbildung-preview-qa-stale");
  await caches.open("siap-ausbildung-audio-v1");
  await caches.open("qa-unrelated-cache");
  return localStorage.getItem("siap-ausbildung.preview.v1");
 });
 await page.goto("/siap-perbarui-v29.html");
 await expect(page.locator("#recoveryStatus")).toContainText("terverifikasi:",{timeout:20000});
 expect(await page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(false);
 await page.getByRole("button",{name:"Segarkan aplikasi dan buka versi terbaru"}).click();
 await expect(page.locator(".home-layout")).toBeVisible({timeout:20000});
 await expect(page.locator('[data-level="B2"]')).toHaveAttribute("aria-pressed","true");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 const after=await page.evaluate(async()=>({saved:localStorage.getItem("siap-ausbildung.preview.v1"),names:await caches.keys()}));
 expect(after.saved).toBe(before);
 expect(after.names).not.toContain("siap-ausbildung-preview-qa-stale");
 expect(after.names).toContain("siap-ausbildung-audio-v1");
 expect(after.names).toContain("qa-unrelated-cache");
});
test("recovery refuses to clear cache when latest dashboard cannot be verified",async({page})=>{
 await page.route("**/belajar/app.js",route=>route.fulfill({status:200,contentType:"application/javascript",body:"/* stale dashboard */"}));
 await page.goto("/siap-perbarui-v29.html");
 await expect(page.locator("#recoveryStatus")).toContainText("File terbaru belum terkonfirmasi");
 await expect(page.getByRole("button",{name:"Segarkan aplikasi dan buka versi terbaru"})).toBeDisabled();
});
