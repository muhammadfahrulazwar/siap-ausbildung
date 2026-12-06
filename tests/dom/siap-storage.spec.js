const {test,expect}=require("@playwright/test");
test.use({locale:"id-ID",viewport:{width:360,height:800},serviceWorkers:"block"});
const key="siap-ausbildung.preview.v1";
test("another tab cannot silently overwrite saved progress",async({page,context})=>{
 await page.goto("/belajar/");const second=await context.newPage();await second.goto("/belajar/");
 await page.locator('[data-level="A2"]').click();
 await expect(second.locator("#storageWarning")).toContainText("Progres berubah di tab lain");
 await second.locator('[data-level="B2"]').click();
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).level,key)).toBe("A2");
 await second.locator('nav [data-page="settings"]').click();await second.locator('[data-open="backup"]').click();
 await expect(second.getByRole("button",{name:"Unduh cadangan"})).toBeVisible();
 second.once("dialog",d=>d.accept());
 await second.getByRole("button",{name:"Muat ulang data tersimpan"}).click();
 await expect(second.locator('[data-level="A2"]')).toHaveAttribute("aria-pressed","true");
 await expect(second.locator("#storageWarning")).toBeHidden();
});
test("invalid backup does not erase data; valid backup restores with confirmation",async({page})=>{
 await page.goto("/belajar/");await page.locator('[data-level="B1"]').click();
 await page.locator('nav [data-page="settings"]').click();await page.locator('[data-open="backup"]').click();
 const input=page.locator("#backup");
 await input.setInputFiles({name:"bad.json",mimeType:"application/json",buffer:Buffer.from('{"scores":[],"drafts":{}}')});
 await expect(page.locator("#backupStatus")).toContainText("tidak valid");
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).level,key)).toBe("B1");

 await input.setInputFiles({name:"good.json",mimeType:"application/json",buffer:Buffer.from('{"scores":{},"drafts":{},"level":"A2","ui":{"theme":"dark"}}')});
 await expect(page.getByRole("heading",{name:"Pulihkan data?"})).toBeVisible();
 await expect(page.getByRole("button",{name:"Unduh cadangan saat ini"})).toBeVisible();
 await page.getByRole("button",{name:"Batal",exact:true}).click();
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).level,key)).toBe("B1");
 await input.setInputFiles({name:"good.json",mimeType:"application/json",buffer:Buffer.from('{"scores":{},"drafts":{},"level":"A2","ui":{"theme":"dark"}}')});
 await page.locator("[data-restore-backup]").click();
 await expect(page.locator("#backupStatus")).toContainText("berhasil dipulihkan");
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).level,key)).toBe("A2");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
});
test("unreadable storage is preserved until explicit recovery",async({page})=>{
 await page.addInitScript(k=>{if(!localStorage.getItem(k))localStorage.setItem(k,"{broken");},key);
 await page.goto("/belajar/");await expect(page.locator("#storageWarning")).toContainText("Data lama tidak dapat dibaca");
 await page.locator('[data-level="A2"]').click();
 expect(await page.evaluate(k=>localStorage.getItem(k),key)).toBe("{broken");
 await page.locator('nav [data-page="settings"]').click();await page.locator('[data-open="backup"]').click();
await page.locator("#backup").setInputFiles({name:"recover.json",mimeType:"application/json",buffer:Buffer.from('{"scores":{},"drafts":{},"level":"B1"}')});
 await expect(page.getByRole("heading",{name:"Pulihkan data?"})).toBeVisible();
 await page.locator("[data-restore-backup]").click();
 await expect(page.locator("#backupStatus")).toContainText("berhasil dipulihkan");
 await expect(page.locator("#storageWarning")).toBeHidden();
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).level,key)).toBe("B1");
});
