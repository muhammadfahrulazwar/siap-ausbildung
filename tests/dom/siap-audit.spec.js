const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"block"});
for(const [level,unitCount,mainCount,exerciseCount] of [["A1",10,40,498],["A2",8,32,405],["B1",4,16,203],["B2",6,18,252]])test("all "+level+" curriculum pages render with original exercise totals",async({page})=>{
 test.setTimeout(120000);
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-level="'+level+'"]').click();
 await expect(page.locator(".unit-card")).toHaveCount(unitCount);
 const units=await page.locator('.unit-card[data-open="localizedunit"]').evaluateAll(bs=>bs.map(b=>b.dataset.id));
 let lessons=0,tests=0,exercises=0;
 for(const id of units){
  await page.locator('.unit-card[data-id="'+id+'"]').click();
  const ids=await page.locator('[data-open="detail"]').evaluateAll(bs=>bs.map(b=>b.dataset.id));
  expect(ids.filter(id=>id.endsWith("-test"))).toHaveLength(1);
  for(const lid of ids){
   await page.locator('[data-open="detail"][data-id="'+lid+'"]').click();
   await expect(page.locator("#localizedQuiz")).toBeVisible();
   const count=await page.locator("#localizedQuiz .loc-ex").count();expect(count).toBeGreaterThan(0);
   exercises+=count;if(lid.endsWith("-test"))tests++;else lessons++;
   // Focus Mode has a separate heading in the hidden toolbar. Require exactly one accessible page title.
   await expect(page.getByRole("heading",{level:1})).toHaveCount(1);
   await expect(page.getByRole("heading",{level:1})).toBeVisible();
   await page.locator('[data-open="localizedunit"][data-id="'+id+'"]').click();
  }
  await page.getByRole("button",{name:"Belajar",exact:true}).click();
 }
 expect(lessons).toBe(mainCount);expect(tests).toBe(unitCount);expect(exercises).toBe(exerciseCount);expect(errors).toEqual([]);
});
test("all vocational and exam pages render in mobile browser",async({page})=>{
 test.setTimeout(120000);const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");await page.locator('#main [data-open="ausbildung"]').click();
 const jobs=await page.locator("[data-job-summary]").evaluateAll(xs=>xs.map(x=>x.dataset.jobSummary));expect(jobs).toHaveLength(18);
 for(const id of jobs){await page.locator('[data-open="job"][data-id="'+id+'"]').click();await expect(page.locator("#quiz [data-question]")).toHaveCount(4);await expect(page.locator("#practiceAnswer")).toBeVisible();await page.getByRole("button",{name:"Kembali",exact:false}).click();}
 await page.locator('nav [data-page="practice"]').click();await page.locator('#main [data-open="examcenter"]').click();
 const packs=await page.locator("[data-exam-pack]").evaluateAll(xs=>xs.map(x=>x.dataset.examPack));expect(packs).toHaveLength(5);
 for(const id of packs){await page.locator('[data-exam-pack="'+id+'"]').getByRole("button",{name:"Buka paket"}).click();
  for(const k of ["reading","listening","writing","speaking"]){await page.locator('[data-exam-skill="'+id+":"+k+'"]').getByRole("button",{name:"Buka"}).click();
   if(k==="reading"||k==="listening")await expect(page.locator("[data-exam-start]")).toBeVisible();else await expect(page.locator("#practiceAnswer")).toBeVisible();
   await page.getByRole("button",{name:"Kembali",exact:false}).click();
  }
  await page.getByRole("button",{name:"Kembali",exact:false}).click();
 }
 expect(errors).toEqual([]);
});
