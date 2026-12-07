const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"allow"});
test("recovery bypasses the learning worker and preserves progress and unrelated caches",async({page})=>{
 test.setTimeout(60000);
 await page.goto("/belajar/");
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});
 await expect(page.locator("#appVersion")).toHaveText(/^V\d+$/);
 await page.locator('[data-level="B2"]').click();
 await page.locator('nav [data-page="settings"]').click();
 await page.getByRole("button",{name:"Gelap",exact:true}).click();
 const before=await page.evaluate(async()=>{
  await caches.open("siap-ausbildung-preview-qa-stale");
  await caches.open("siap-ausbildung-audio-v1");
  await caches.open("qa-unrelated-cache");
  const release=await (await fetch("./release.json")).json();
  const shell=await caches.open(release.cache);
  await shell.put("./app.js",new Response("/* stale app from the active cache */",{
   headers:{"Content-Type":"text/javascript"}
  }));
  const key="siap-ausbildung.preview.v1",saved=JSON.parse(localStorage.getItem(key));
  saved.drafts["qa-draft"]="Mein Entwurf";
  saved.scores["localized:b2-u01-l1"]={hit:2,total:10};
  const snapshot=JSON.stringify(saved);
  localStorage.setItem(key,snapshot);
  return snapshot;
 });
 await page.goto("/siap-perbarui-v29.html");
 await expect(page.locator("#recoveryStatus")).toContainText("terverifikasi:",{timeout:20000});
 expect(await page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(false);
 await page.getByRole("button",{name:"Segarkan aplikasi dan buka versi terbaru"}).click();
 await expect(page.locator('main[data-view="home"] .welcome-paint')).toBeVisible({timeout:20000});
 // A returning learner sees the resume ticket rather than the initial level picker.
 await expect(page.locator(".journey-ticket .level-label")).toHaveText("B2");
 await expect(page.locator("[data-resume]")).toHaveAttribute("data-id","b2-u01-l1");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 const after=await page.evaluate(async()=>({saved:localStorage.getItem("siap-ausbildung.preview.v1"),names:await caches.keys()}));
 expect(after.saved).toBe(before);
 expect(after.names).not.toContain("siap-ausbildung-preview-qa-stale");
 expect(after.names).toContain("siap-ausbildung-audio-v1");
 expect(after.names).toContain("qa-unrelated-cache");
 await page.locator('nav [data-page="course"]').click();
 await expect(page.locator('[data-level="B2"]')).toHaveAttribute("aria-pressed","true");
 await expect(page.locator(".unit-card")).toHaveCount(6);
});
test("recovery refuses to clear cache when latest dashboard cannot be verified",async({page})=>{
 await page.route(url=>url.pathname.endsWith("/belajar/app.js"),route=>route.fulfill({status:200,contentType:"application/javascript",body:"/* stale dashboard */"}));
 await page.goto("/siap-perbarui-v29.html");
 await expect(page.locator("#recoveryStatus")).toContainText("File terbaru belum terkonfirmasi");
 await expect(page.getByRole("button",{name:"Segarkan aplikasi dan buka versi terbaru"})).toBeDisabled();
});
