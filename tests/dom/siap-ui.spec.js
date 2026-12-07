const {test,expect}=require("@playwright/test");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const AXE=readFileSync(join(__dirname,"..","..","node_modules","axe-core","axe.min.js"),"utf8");
test.use({locale:"id-ID",viewport:{width:320,height:740},serviceWorkers:"block"});
test("curriculum first, resume and theme persist",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");
 await expect(page.locator("[data-resume]")).toHaveAttribute("data-id","a1-u01-l1");
 await page.locator('nav [data-page="course"]').click();await expect(page.locator(".unit-card")).toHaveCount(10);
 await page.locator('[data-open="localizedunit"][data-id="a1-u02"]').click();
 await page.locator('[data-open="detail"][data-id="a1-u02-l2"]').click();
 await page.getByRole("button",{name:"Langsung ke latihan"}).click();
 await expect(page.locator("#localizedQuiz")).toBeFocused();
 await page.locator('nav [data-page="settings"]').click();
 await page.getByRole("button",{name:"Gelap",exact:true}).click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await page.reload();
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await expect(page.locator("[data-resume]")).toHaveAttribute("data-id","a1-u02-l2");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.locator('nav [data-page="settings"]').click();
 await page.getByRole("button",{name:"Terang",exact:true}).click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 expect(errors).toEqual([]);
});
for(const width of [320,1440])for(const theme of ["light","dark"])test("Indonesian dashboard accessibility: "+width+"px "+theme,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.addInitScript(AXE);await page.emulateMedia({colorScheme:theme});await page.goto("/belajar/");
 const report=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))};});
 expect(report.passes).toBeGreaterThan(10);expect(report.violations,JSON.stringify(report.violations)).toEqual([]);
});

test("dashboard keeps learning primary and study tools reachable on mobile and desktop",async({page})=>{
 await page.goto("/belajar/");
 await expect(page.locator("main")).toHaveAttribute("data-view","home");
 await expect(page.locator("[data-resume]")).toBeVisible();
 await expect(page.locator("nav button")).toHaveText(["Beranda","Belajar","Latihan","Progres","Pengaturan"]);
 await page.locator('nav [data-page="practice"]').click();
 await expect(page.locator('nav [aria-current="page"]')).toHaveText("Latihan");
 await expect(page.locator("#main .art-tile")).toHaveCount(6);
 await expect(page.locator("#main")).toBeFocused();
 await page.locator('nav [data-page="home"]').click();
 await page.setViewportSize({width:1280,height:800});
 const primary=await page.locator(".journey-ticket").boundingBox(),tools=await page.locator(".daycard").boundingBox();
 expect(primary.x+primary.width).toBeLessThan(tools.x);
 await page.locator('[data-level="A2"]').click();
 await page.locator('nav [data-page="course"]').click();
 await expect(page.locator(".unit-card")).toHaveCount(8);
 await page.locator('nav [data-page="home"]').click();
 await expect(page.locator("[data-resume]")).toHaveAttribute("data-id","a2-u01-l1");
 await page.locator("[data-resume]").click();
 await expect(page.locator("#localizedQuiz")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test("course search, focus, and responsive shell use the same five destinations",async({page},info)=>{
 await page.goto("/belajar/");
 const nav=page.getByRole("navigation",{name:"Navigasi utama"});
 for(const width of [320,390,768,1000,1440]){
  await page.setViewportSize({width,height:900});
  for(const colorScheme of ["light","dark"]){
   await page.emulateMedia({colorScheme});
   await nav.getByRole("button",{name:"Belajar",exact:true}).click();
   await expect(nav.locator('[aria-current="page"]')).toHaveText("Belajar");
   await expect(nav.getByRole("button")).toHaveCount(5);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const navBounds=await nav.boundingBox(),mainBounds=await page.locator("main").boundingBox();
   if(width>=1000)expect(navBounds.x+navBounds.width).toBeLessThan(mainBounds.x);
   else expect(navBounds.y+navBounds.height).toBeCloseTo(900,0);
  }
 }
 const search=page.locator("#courseSearch");
 await search.fill("zzzz tidak ditemukan");
 await expect(page.locator("#courseEmpty")).toBeVisible();
 await expect(page.locator(".unit-card:visible")).toHaveCount(0);
 await search.fill("Kaffee");
 await expect(page.locator(".unit-card:visible").first()).toBeVisible();
 const unit=page.locator(".unit-card:visible").first(),id=await unit.getAttribute("data-id");
 await unit.click();
 await expect(page.locator("main")).toBeFocused();
 await page.getByRole("button",{name:"Kembali",exact:true}).click();
 await expect(search).toHaveValue("Kaffee");
 await expect(page.locator('.unit-card[data-id="'+id+'"]')).toBeFocused();
 await search.fill("");
 await expect(page.locator(".unit-card:visible")).toHaveCount(10);
 // A 640-CSS-pixel viewport exercises reflow at 200% zoom on a 1280px display.
 await page.setViewportSize({width:640,height:450});
 await expect(nav.getByRole("button",{name:"Pengaturan",exact:true})).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(640);
 await info.attach("reflow-at-640-css-pixels",{body:await page.screenshot(),contentType:"image/png"});
});

test("focus mode validates, grades and restores the lesson controls",async({page})=>{
 await page.goto("/belajar/");
 await page.locator("[data-resume]").click();
 const trigger=page.locator(".phrase-sheet [data-loc-focus]");
 await trigger.click();
 const active=page.locator("#localizedQuiz .loc-ex:visible");
 await expect(active).toHaveCount(1);
 const check=active.getByRole("button",{name:"Periksa jawaban"});
 await expect(check).toBeDisabled();
 await active.getByRole("radio").first().check();
 await expect(check).toBeEnabled();
 await check.click();
 await expect(active.locator(".loc-feedback")).toContainText(/Benar|Belum tepat/);
 await active.getByRole("button",{name:"Soal berikutnya"}).click();
 await expect(active).toHaveAttribute("data-loc-ex","1");
 await page.getByRole("button",{name:"Keluar dari mode fokus"}).click();
 const dialog=page.getByRole("dialog",{name:"Keluar dari mode fokus?"});
 await expect(dialog).toBeVisible();
 await dialog.getByRole("button",{name:"Lanjut latihan"}).click();
 await expect(active).toHaveAttribute("data-loc-ex","1");
 await page.getByRole("button",{name:"Keluar dari mode fokus"}).click();
 await dialog.getByRole("button",{name:"Keluar",exact:true}).click();
 await expect(trigger).toBeFocused();
 await expect(page.locator("#localizedQuiz [data-loc-ex='0'] .loc-feedback")).toContainText(/Benar|Belum tepat/);
});
