// UI-only acceptance checks; no MoonBit/business rule reimplementation.
// Use an already-installed Playwright and Chromium. Screenshots are opt-in.
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {readFileSync,mkdirSync}=require("node:fs");
const {createHash}=require("node:crypto");
const {resolve,join}=require("node:path");
const {pathToFileURL}=require("node:url");
const digest=(s,encoding="hex")=>createHash("sha256").update(s).digest(encoding);
const core=readFileSync("dist/validator.js","utf8");
const html=readFileSync("DispatchLens.html","utf8");
const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
const style=html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
assert.equal(digest(core),"7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605","0.2.0 MoonBit core remains byte-identical");
assert.ok(script?.startsWith(core+"\n{\nconst validate = "), "exact compiled ESM, not reimplemented");
assert.ok(html.includes("sha256-"+digest(script,"base64"))&&html.includes("sha256-"+digest(style,"base64")),"CSP inline hashes match");
assert.ok(html.includes("connect-src 'none'"));
const errors=[],requests=[];
const shotDir=process.env.UX_SCREENSHOTS;
if(shotDir)mkdirSync(shotDir,{recursive:true});
const path=pathToFileURL(resolve("DispatchLens.html")).href;
async function shot(page,name){
  if(shotDir)await page.screenshot({path:join(shotDir,name+".png"),animations:"disabled"});
}
async function suite(){
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context=await browser.newContext({offline:true,viewport:{width:1280,height:800}});
    const page=await context.newPage();
    page.setDefaultTimeout(8000);
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    context.on("request",r=>{if(!r.url().startsWith("file:")&&!r.url().startsWith("blob:"))requests.push(r.url())});
    const click=s=>page.locator(s).click();
    const active=()=>page.evaluate(()=>({id:document.activeElement.id,segment:document.activeElement.dataset.segment,row:document.activeElement.dataset.row,klass:document.activeElement.className}));
    const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
    const choose=async i=>{await page.locator("#cases button").nth(i).click();await click("#run")};
    await page.goto(path);
    await shot(page,"v03-desktop-start");
    await page.keyboard.press("Tab");
    assert.equal((await active()).klass,"skip");
    await page.keyboard.press("Enter");
    assert.equal((await active()).id,"work","skip link moves keyboard to the main review area");
    await page.locator("#cases button").nth(2).focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#cases button").nth(2).getAttribute("aria-pressed"),"true");
    await page.locator("#run").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#summary tr[data-outcome]").count(),3);
    assert.ok(await noOverflow(),"desktop page does not overflow horizontally");
    const desktop=await page.evaluate(()=>{
      const rows=[...document.querySelectorAll("#summary tr[data-outcome]")].map(el=>{
        const r=el.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right)}
      });
      const box=document.querySelector("#work").getBoundingClientRect();
      return {rows,work:{top:box.top,bottom:box.bottom,left:box.left,right:box.right},
        issuesBottom:Math.round(document.querySelector("#issues").getBoundingClientRect().bottom),
        treeTop:Math.round(document.querySelector("#tree").getBoundingClientRect().top)}
    });
    assert.ok(desktop.rows.every(r=>r.top>=desktop.work.top&&r.bottom<=desktop.work.bottom),"all discrepancy rows visible at 1280x800");
    assert.ok(desktop.issuesBottom<=desktop.work.bottom && desktop.treeTop<desktop.work.bottom,"diagnostics and packing section start inside the viewport");
    await shot(page,"v03-desktop-compare");
    console.log("PASS 1280x800: all discrepancy rows visible; keyboard skip and case/check actions",JSON.stringify(desktop));
    const rove=page.locator("#raw button[tabindex='0']");
    assert.equal(await rove.count(),1);
    await rove.focus();
    await page.keyboard.press("Home");
    assert.equal((await active()).segment,"1");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active()).segment,"2");
    await page.keyboard.press("End");
    const last=String(await page.locator("#raw button").count());
    assert.equal((await active()).segment,last);
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#raw .active").getAttribute("data-segment"),last);
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(()=>!document.activeElement.matches("#raw button")),"roving source cursor does not trap Tab");
    await page.locator("#rules").focus();
    await page.keyboard.press("Enter");
    assert.ok(await page.locator("#docs").evaluate(el=>el.open));
    await page.keyboard.press("Escape");
    assert.ok(!(await page.locator("#docs").evaluate(el=>el.open)));
    assert.equal((await active()).id,"rules","modal returns focus to its opener");
    console.log("PASS keyboard source navigation Home/End/arrows, Enter trace, Tab exit and modal focus");
    await page.setViewportSize({width:390,height:844});
    await page.locator("#cases button").nth(0).click();
    assert.ok(await noOverflow(),"390px start no document overflow");
    await page.evaluate(()=>scrollTo(0,0));
    await shot(page,"v03-mobile-start");
    await choose(2);
    assert.ok(await noOverflow(),"390px result no document overflow");
    await page.evaluate(()=>scrollTo(0,0));
    await shot(page,"v03-mobile-compare");
    const rows=await page.evaluate(()=>[...document.querySelectorAll("#summary tr[data-outcome]")].map(el=>{
      const r=el.getBoundingClientRect(); return {left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)};
    }));
    assert.ok(rows.every(r=>r.left>=0&&r.right<=390&&r.width>0),"390px table rows fit the screen");
    await click("#summary [data-row='4']");
    assert.equal((await active()).row,"4","mobile result→CSV moves focus to evidence");
    assert.match(await page.locator("#raw .active").innerText(),/00093/);
    await click("#raw [data-row='4']");
    assert.ok(await page.evaluate(()=>document.activeElement.matches("#summary [data-row='4']")),"mobile CSV→result moves focus back to trace button");
    await click("#toRaw");
    assert.equal((await active()).id,"raw");
    await click("#toWork");
    assert.equal((await active()).id,"work");
    assert.ok(await noOverflow());
    await click("#language");
    await page.locator("#cases button").nth(1).click();
    await click("#run");
    assert.ok(await noOverflow(),"English 390px also fits");
    await click("#language");
    await page.locator("#cases button").nth(3).click();
    await click("#run");
    assert.ok(await page.locator("#left").isHidden(),"no partial packing tree for unresolved root");
    assert.match(await page.locator("#issues").innerText(),/ROOT_COUNT/);
    assert.deepEqual(errors,[]);
    assert.deepEqual(requests,[]);
    console.log("PASS 390x844 Chinese & English, no horizontal overflow, bidirectional source focus, failed-root safe state",JSON.stringify(rows));
    console.log("PASS offline browser: zero external requests, no JS/CSP errors");
  } finally {await browser.close()}
}
suite().catch(e=>{console.error(e);process.exitCode=1});
