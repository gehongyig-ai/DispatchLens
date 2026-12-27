// Presentation-only theme, state preservation, contrast and actual screenshots.
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {readFileSync,mkdirSync}=require("node:fs");
const {resolve,join}=require("node:path");
const {pathToFileURL}=require("node:url");
const shotDir=process.env.THEME_SCREENSHOTS;
if(shotDir) mkdirSync(shotDir,{recursive:true});
const path=pathToFileURL(resolve("DispatchLens.html")).href;
const errors=[],requests=[];
async function suite(){
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({offline:true,acceptDownloads:true,viewport:{width:1280,height:800}});
  const page=await context.newPage(); page.setDefaultTimeout(8000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  context.on("request",r=>{if(!r.url().startsWith("file:")&&!r.url().startsWith("blob:"))requests.push(r.url())});
  const click=s=>page.locator(s).click();
  const theme=()=>page.locator("html").getAttribute("data-theme");
  const choose=async i=>{await page.locator("#cases button").nth(i).click();await click("#run");await page.evaluate(()=>scrollTo(0,0))};
  const shot=async name=>{if(shotDir){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:join(shotDir,name+".png"),animations:"disabled"})}};
  async function download(){
   const [d]=await Promise.all([page.waitForEvent("download"),click("#download")]);
   return readFileSync(await d.path());
  }
  async function contrast(label){
   const ratios=await page.evaluate(()=>{
    const selects={
      "action":"#run","theme switch":"#theme","selected case":"#cases button[aria-pressed=true]",
      "heading":"#name","secondary":"#batch","normal quantity":"#summary tr[data-outcome] td:nth-child(3)",
      "short delta":"#summary tr[data-outcome=SHORT] td:nth-child(5)",
      "over delta":"#summary tr[data-outcome=OVER] td:nth-child(5)",
      "missing result":"#summary .MISSING","source":"#raw button code","active evidence":"#raw .active code",
      "selected trace":"#summary .chosen","status":"#layers .failed"
    };
    const rgb=s=>s.match(/[\d.]+/g).map(Number);
    const lin=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)};
    const lum=a=>.2126*lin(a[0])+.7152*lin(a[1])+.0722*lin(a[2]);
    const bg=el=>{for(let p=el;p;p=p.parentElement){
      const co=rgb(getComputedStyle(p).backgroundColor);
      if(co.length===3||co[3]===1)return co;
    }return [255,255,255]};
    return Object.entries(selects).map(([name,s])=>{
      const el=document.querySelector(s);if(!el)throw Error("Missing contrast target "+name);
      const fg=rgb(getComputedStyle(el).color), back=bg(el);
      const a=lum(fg), b=lum(back);
      return {name,ratio:+((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2)};
    });
   });
   const min=Math.min(...ratios.map(r=>r.ratio));
   assert.ok(min>=4.5,label+" contrast under 4.5: "+JSON.stringify(ratios));
   console.log("PASS "+label+" 13 sampled text/button contrast pairs; minimum "+min+":1",JSON.stringify(ratios));
  }
  await page.goto(path);assert.equal(await theme(),"dark");
  const neutral=await page.evaluate(()=>[document.body,document.querySelector("main"),document.querySelector("aside"),document.querySelector("#evidence")].map(el=>getComputedStyle(el).backgroundColor));
  assert.deepEqual(neutral,["rgb(23, 23, 23)","rgb(32, 32, 32)","rgb(24, 24, 24)","rgb(23, 23, 23)"]);
  await choose(2);
  await contrast("Graphite");
  const before=await download();
  const selection=()=>page.evaluate(()=>[document.querySelector("#position").innerText,
    document.querySelector("#summary").innerText,document.querySelector("#raw .active")?.getAttribute("data-segment"),
    document.querySelector("#cases button[aria-pressed=true] strong")?.innerText,document.querySelector("#raw").scrollTop]);
  const snapshot=await selection();
  await click("#theme");assert.equal(await theme(),"light");assert.equal(await page.locator("#download").isEnabled(),true);
  assert.deepEqual(await selection(),snapshot,"theme does not reset evidence, result, case or scroll");
  await contrast("Paper");
  assert.deepEqual(await download(),before,"identical report bytes after theme switch");
  await shot("0.4.0-light-toggle-1280");
  await click("#theme");assert.equal(await theme(),"dark");
  await page.reload();assert.equal(await theme(),"dark","no persisted theme choice");
  for(const [w,h] of [[1440,900],[1280,800],[390,844]]){
   await page.setViewportSize({width:w,height:h});
   await choose(0);
   assert.match(await page.locator("#notice").innerText(),/清册相符/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"No document overflow");
   await shot("0.4.0-graphite-"+w+"-match");
   await choose(2);
   assert.match(await page.locator("#notice").innerText(),/清册有差异/);
   assert.equal(await page.locator("#summary tr[data-outcome]").count(),3);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"No document overflow");
   await shot("0.4.0-graphite-"+w+"-compare");
   if(w===1280){
    const rects=await page.evaluate(()=>[...document.querySelectorAll("#summary tr[data-outcome]")].map(e=>[Math.round(e.getBoundingClientRect().top),Math.round(e.getBoundingClientRect().bottom)]));
    assert.ok(rects.every(r=>r[0]>56&&r[1]<760));console.log("PASS 1280 rows",JSON.stringify(rects));
    await choose(3);assert.match(await page.locator("#issues").innerText(),/ROOT_COUNT/);
    await shot("0.4.0-graphite-1280-root-error");
   }
   if(w===390){
    const touch=await page.evaluate(()=>["#run","#download","#theme","#language","#import","#rules","#cases button","#toRaw","#toWork","#raw button"].map(s=>[s,Math.round(document.querySelector(s).getBoundingClientRect().height)]));
    assert.ok(touch.every(x=>x[1]>=40),"Mobile touch targets: "+JSON.stringify(touch));
    console.log("PASS mobile critical controls at least 40px",JSON.stringify(touch));
    const old=await download();await click("#theme");assert.equal(await theme(),"light");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(await download(),old);await click("#theme");
   }
   console.log("PASS "+w+"×"+h+" matched and mismatch states, responsive width");
  }
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  console.log("PASS same report download and navigation state across theme changes; no persistence, external requests, JS/CSP errors");
 } finally {await browser.close()}
}
suite().catch(e=>{console.error(e);process.exitCode=1});
