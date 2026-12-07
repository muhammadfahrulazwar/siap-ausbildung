const { test, expect } = require("@playwright/test");
test.use({viewport:{width:360,height:800},locale:"id-ID",serviceWorkers:"block"});
test("localized A1 unit renders original exercises and grades a fill exercise",async({page})=>{const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-open="localizedunit"][data-id="a1-u01"]').click();await page.locator('[data-open="detail"][data-id="a1-u01-l1"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(9);const ex=page.locator('[data-loc-ex="3"]');await ex.locator("input").fill("heißt");await ex.getByRole("button",{name:"Periksa jawaban"}).click();await expect(ex.locator(".loc-feedback")).toContainText("Benar.");expect(errors).toEqual([]);});

test("localized A1 unit 2 supports cloze and unit assessment",async({page})=>{const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-open="localizedunit"][data-id="a1-u02"]').click();await page.locator('[data-open="detail"][data-id="a1-u02-l1"]').click();const ex=page.locator('[data-loc-ex="4"]');await expect(ex.locator("input")).toHaveCount(2);await ex.locator("input").nth(0).fill("Ich");await ex.locator("input").nth(1).fill("du");await ex.getByRole("button",{name:"Periksa jawaban"}).click();await expect(ex.locator(".loc-feedback")).toContainText("Benar.");await page.locator('[data-open="localizedunit"][data-id="a1-u02"]').click();await page.locator('[data-open="detail"][data-id="a1-u02-test"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(10);expect(errors).toEqual([]);});

test("A2 final units render lessons and grade a German answer",async({page})=>{const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-level="A2"]').click();await expect(page.locator('[data-open="localizedunit"]')).toHaveCount(8);await page.locator('[data-open="localizedunit"][data-id="a2-u07"]').click();await page.locator('[data-open="detail"][data-id="a2-u07-l1"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(10);const ex=page.locator('[data-loc-ex="4"]');await ex.locator("input").fill("dir");await ex.getByRole("button",{name:"Periksa jawaban"}).click();await expect(ex.locator(".loc-feedback")).toContainText("Benar.");await page.locator('[data-open="localizedunit"][data-id="a2-u07"]').click();await page.locator('[data-open="detail"][data-id="a2-u07-test"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(10);await page.getByRole("button",{name:"Belajar",exact:true}).click();await page.locator('[data-open="localizedunit"][data-id="a2-u08"]').click();await page.locator('[data-open="detail"][data-id="a2-u08-test"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(12);expect(errors).toEqual([]);});

test("B1 lessons and assessments are accessible and preserve German grading",async({page})=>{const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-level="B1"]').click();await expect(page.locator('[data-open="localizedunit"]')).toHaveCount(4);await page.locator('[data-open="localizedunit"][data-id="b1-u03"]').click();await page.locator('[data-open="detail"][data-id="b1-u03-l1"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(10);const ex=page.locator('[data-loc-ex="3"]');await ex.locator("input").fill("wird");await ex.getByRole("button",{name:"Periksa jawaban"}).click();await expect(ex.locator(".loc-feedback")).toContainText("Benar.");await page.getByRole("button",{name:"Belajar",exact:true}).click();await page.locator('[data-open="localizedunit"][data-id="b1-u04"]').click();await page.locator('[data-open="detail"][data-id="b1-u04-test"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(12);expect(errors).toEqual([]);});

test("B2 lessons and final assessment are accessible and grade German answers",async({page})=>{const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();await page.locator('[data-level="B2"]').click();await expect(page.locator('[data-open="localizedunit"]')).toHaveCount(6);await page.locator('[data-open="localizedunit"][data-id="b2-u03"]').click();await page.locator('[data-open="detail"][data-id="b2-u03-l1"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(10);const ex=page.locator('[data-loc-ex="3"]');await ex.locator("input").fill("worden");await ex.getByRole("button",{name:"Periksa jawaban"}).click();await expect(ex.locator(".loc-feedback")).toContainText("Benar.");await page.getByRole("button",{name:"Belajar",exact:true}).click();await page.locator('[data-open="localizedunit"][data-id="b2-u06"]').click();await page.locator('[data-open="detail"][data-id="b2-u06-test"]').click();await expect(page.locator("#localizedQuiz .loc-ex")).toHaveCount(12);expect(errors).toEqual([]);});

test("cloze context and per-part feedback support learning without changing scoring",async({page})=>{
 await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();
 await page.locator('[data-open="localizedunit"][data-id="a1-u02"]').click();
 await page.locator('[data-open="detail"][data-id="a1-u02-l1"]').click();
 const ex=page.locator('[data-loc-ex="4"]');
 await expect(ex.locator(".loc-cue")).toContainText("Hai! Nama saya Paolo. Siapa namamu?");
 await ex.locator("input").nth(0).fill("ich");
 await ex.locator("input").nth(1).fill("er");
 await ex.getByRole("button",{name:"Periksa jawaban"}).click();
 await expect(ex.locator(".loc-feedback")).toContainText("Bagian 1: benar.");
 await expect(ex.locator(".loc-feedback")).toContainText("kapitalisasi");
 await expect(ex.locator(".loc-feedback")).toContainText("Bagian 2: belum tepat");
 await expect(ex.locator(".loc-feedback")).toContainText("Bentuk rujukan: du");
});

test("wrong cloze is scheduled and can be reviewed in its original format",async({page})=>{
 await page.clock.install({time:new Date("2026-12-06T00:00:00Z")});
 await page.goto("/belajar/");await page.locator('nav [data-page="course"]').click();
 await page.locator('[data-open="localizedunit"][data-id="a1-u02"]').click();
 await page.locator('[data-open="detail"][data-id="a1-u02-l1"]').click();
 const ex=page.locator('[data-loc-ex="4"]');
 await ex.locator("input").nth(0).fill("Ich");await ex.locator("input").nth(1).fill("er");
 await ex.getByRole("button",{name:"Periksa jawaban"}).click();
 await page.locator('nav [data-page="practice"]').click();
 await page.locator('[data-open="mistakes"]').click();
 const btn=page.locator('[data-open="mistake"][data-id="localized:a1-u02-l1:4"]');
 await expect(btn).toBeDisabled();await page.clock.fastForward(601000);
 await page.locator('nav [data-page="practice"]').click();
 await page.locator('[data-open="mistakes"]').click();
 await btn.click();
 const review=page.locator('[data-loc-ex="4"]');
 await expect(review.locator(".loc-cue")).toBeVisible();
 await review.locator("input").nth(0).fill("Ich");await review.locator("input").nth(1).fill("du");
 await review.getByRole("button",{name:"Periksa jawaban"}).click();
 await expect(page.locator(".loc-feedback")).toContainText("Benar.");
 await page.getByRole("button",{name:"Kembali ke catatan"}).click();
 await expect(btn).toBeDisabled();await expect(btn.locator("..")).toContainText("1/2 benar berurutan");
});

for(const width of [320,1280])test("German character keys reproduce heißen feedback and keep field selection at "+width+"px",async({page})=>{
 await page.setViewportSize({width,height:800});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/belajar/");
 await page.locator('nav [data-page="course"]').click();
 await page.locator('[data-open="localizedunit"][data-id="a1-u01"]').click();
 await page.locator('[data-open="detail"][data-id="a1-u01-l1"]').click();
 const ex=page.locator('[data-loc-ex="2"]'),fields=ex.locator('input[type="text"]');
 await expect(fields).toHaveCount(6);
 await expect(ex.locator(".german-key")).toHaveCount(48);
 const first=fields.nth(0),firstKeys=ex.getByRole("group",{name:"Karakter bahasa Jerman untuk ich",exact:true});
 await first.fill("heise");
 await first.evaluate(el=>{el.focus();el.setSelectionRange(3,4);});
 await firstKeys.getByRole("button",{name:"Sisipkan ß",exact:true}).click();
 await expect(first).toHaveValue("heiße");
 await expect(first).toBeFocused();
 await expect(fields.nth(1)).toHaveValue("");
 const dimensions=await firstKeys.locator("button").evaluateAll(keys=>keys.map(key=>({width:key.getBoundingClientRect().width,height:key.getBoundingClientRect().height})));
 expect(dimensions.every(d=>d.width>=44&&d.height>=44)).toBe(true);
 for(const [i,value] of ["heisst","heißt","heissen","heißt","heissen"].entries())await fields.nth(i+1).fill(value);
 const keyboardKey=ex.getByRole("group",{name:"Karakter bahasa Jerman untuk du",exact:true}).getByRole("button",{name:"Sisipkan ß",exact:true});
 await fields.nth(1).fill("heit");
 await fields.nth(1).evaluate(el=>{el.focus();el.setSelectionRange(3,3);});
 await keyboardKey.focus();
 await page.keyboard.press("Enter");
 await expect(fields.nth(1)).toHaveValue("heißt");
 await expect(fields.nth(1)).toBeFocused();
 await ex.getByRole("button",{name:"Periksa jawaban"}).click();
 await expect(ex.locator(".loc-feedback")).toContainText("Benar.");
 await expect(ex.locator(".loc-feedback")).toContainText("Alternatif keyboard diterima");
 await expect(firstKeys.getByRole("button",{name:"Sisipkan ß",exact:true})).toBeDisabled();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(errors).toEqual([]);
});

test("German character keys save practice drafts without adding an external keyboard",async({page})=>{
 await page.goto("/belajar/");
 await page.locator('nav [data-page="practice"]').click();
 await page.locator('#main [data-open="ausbildung"]').click();
 await page.locator('[data-open="job"][data-id="cv"]').click();
 const field=page.locator("#practiceAnswer");
 await field.fill("Grue");
 await field.evaluate(el=>{el.focus();el.setSelectionRange(2,4);});
 await page.locator('[data-german-target="practiceAnswer"][data-german-char="ü"]').click();
 await page.locator('[data-german-target="practiceAnswer"][data-german-char="ß"]').click();
 await field.press("End");
 await field.press("e");
 await expect(field).toHaveValue("Grüße");
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("siap-ausbildung.preview.v1")).drafts["practice:job:cv"]);
 expect(saved).toBe("Grüße");
});
