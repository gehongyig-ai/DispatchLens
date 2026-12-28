// Only file I/O, presentation and navigation. All semantic decisions are made by validate().
const $ = id => document.getElementById(id);
const by = (root,sel) => root.querySelectorAll(sel);
const make = (tag,txt="",cls="")=>{
  const node=document.createElement(tag);
  node.textContent=txt;
  if(cls) node.className=cls;
  return node;
};
function action(txt,handler,cls) {
  const b=make("button",txt,cls);
  b.onclick=handler;
  return b;
}
const press=(el,on)=>el.setAttribute("aria-pressed",String(on));
const decode = new TextDecoder("utf-8",{ignoreBOM:true});
const encode = new TextEncoder();
const cases=[
 ["split.edi","split.csv",["两箱混装","Mixed cartons"],
  ["00041 分别装在哪两箱，合计发了多少件？","Which two cartons carry 00041 and what is the total?"],
  ["在原文找到含 00041 的 LIN，查看紧随的 QTY，再与清册比对。","Read each LIN containing 00041 and the following QTY. Compare with the CSV tab, then check."]],
 ["pallet.edi","pallet.csv",["多层托盘","Pallets"],
  ["同一商品的千克数和件数能直接相加吗？","Can kilograms and pieces be added for the same item?"],
  ["沿 CPS 的父标识梳理托盘和纸箱。先分别累加 KGM 和 PCE，再核验。","Follow the CPS parent references. Total KGM and PCE separately before checking."]],
 ["split.edi","discrepancy.csv",["清册复核","Manifest review"],
  ["哪些报文数量与清册不同，哪些商品未见？","Which items are short, over or only listed in the manifest?"],
  ["先对比 EDI 与 CSV。核验后点击数量来源，检查不同箱内的同一商品。","Compare EDI and CSV. After checking, follow each quantity to its carton."]],
 ["root-count.edi","pallet.csv",["包装复核","Packing review"],
  ["根 PAC 的托盘数与直接子节点相符吗？","Does the root PAC match the number of direct pallets?"],
  ["先看 CPS+00 后的 PAC。只数父标识为 00 的节点，不重复累计托盘里的箱子。","Inspect PAC after CPS+00. Count only direct children of 00, excluding their cartons."]]
];
let lang=0, sample=0, bytes, csv=null, result=null, rawJSON="", loading=false, problem=null;
let sourceTab="edi", epoch=0, selected=null;
let updateBrief=()=>{};
let clearCartons=()=>{}, drawCartons=()=>{}, traceCarton=()=>{};
let studyReset=()=>{},studyDraw=()=>{},studyBeforeRun=()=>{},studyPreview=null,studyEvidence=null,studyPaint=()=>{};
const t=(zh,en)=>lang?en:zh;
// Theme is a presentation preference for this open page only. No persistence.
let darkTheme=true;
function drawTheme(){
  document.documentElement.dataset.theme=darkTheme?"dark":"light";
  const target=darkTheme?t("浅色","Light"):t("深色","Dark");
  const label=darkTheme?t("切换到浅色外观","Switch to light appearance"):t("切换到深色外观","Switch to dark appearance");
  const b=$("theme"); b.textContent=target; b.setAttribute("aria-label",label); b.title=label;
}

const words={
 passed:["通过","Passed"],failed:["未通过","Failed"],unsupported:["超出范围","Unsupported"],
 unknown:["无法判定","Unknown"],not_requested:["未提供","Not supplied"],not_checked:["未检查","Not checked"],
 MATCH:["相符","Match"],OBSERVED:["仅报文","Advised"],SHORT:["少于清册","Short"],OVER:["多于清册","Over"],
 MISSING:["报文未见","Missing"],UNLISTED:["未列","Unlisted"]
};
const tag=status=>make("span",words[status][lang],"tag "+status);
const zhText=[...by(document,"[data-en]")].map(e=>[e,e.textContent]);
const sourceMap=new Map(), rawNodes=new Map();
function example(i) {
  epoch++; sample=i; loading=false; problem=null;
  $("edi").value=""; $("csv").value="";
  if (i<0) {bytes=null; csv=null}
  else {
    bytes=encode.encode(examples[cases[i][0]]);
    csv=examples[cases[i][1]];
  }
  reset();
}
function reset() {
  $("work").scrollTop=0; $("tree").scrollTop=0; $("summary").scrollTop=0; $("issues").scrollTop=0;
  selected=null; rawJSON=""; result=null; sourceTab="edi";
  clearCartons();studyReset();
  draw();
}
async function readFiles(changeEDI) {
  const ticket=++epoch;
  if(changeEDI) $("csv").value="";
  const input=$("edi").files[0], list=$("csv").files[0];
  bytes=null; csv=null; problem=null; loading=true;
  reset();
  try{
    if(input?.size>1048576 || list?.size>262144) throw Error("SIZE");
    const raw=input ? new Uint8Array(await input.arrayBuffer()) : null;
    const data=list ? new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(await list.arrayBuffer()) : null;
    if(ticket!==epoch) return;
    bytes=raw; csv=data;
  } catch(e) {
    if(ticket!==epoch) return;
    problem=e.message==="SIZE" ? ["超过文件大小上限。","File exceeds the size limit."] :
       ["无法读取文件。请检查文件和 CSV 的 UTF-8 编码。","Cannot read file. Check the file and CSV UTF-8 encoding."];
  }
  if(ticket===epoch){loading=false;draw()}
}
function checkNow() {
  if(!bytes || loading) return;
  studyBeforeRun();
  problem=null;
  try {
    rawJSON=validate(bytes,csv??"",csv!==null,"json");
    result=JSON.parse(rawJSON);
  }catch{
    result=null;rawJSON="";problem=["核验未完成，无法生成报告。","Check could not finish. No report available."];
  }
  $("work").scrollTop=0; $("summary").scrollTop=0; $("summary").scrollLeft=0; $("issues").scrollTop=0;
  sourceTab="edi";
  const issue=result?.issues[0];
  selected=issue?.source ?? (issue?.row?{row:issue.row}:result?.packages[0]?.cps);
  draw();
}
function writeJSON(){
  if(!result) return;
  const url=URL.createObjectURL(new Blob([rawJSON+"\n"],{type:"application/json"}));
  const link=make("a"); link.download="DispatchLens-report.json";
  link.href=url; document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
function draw(){
  document.documentElement.lang=lang?"en":"zh-CN";
  for(const [e,zh] of zhText) e.textContent=lang?e.dataset.en:zh;
  $("language").textContent=t("English","中文");
  drawTheme();
  $("pending").hidden=!!result;
  $("name").textContent=sample<0?t("本地文件","Local files"):cases[sample][2][lang];
  $("caseid").textContent=sample<0?"EDI":"ABCDE"[sample];
  press($("import"),sample<0);
  $("manifestPreview").replaceChildren();
  press($("newExercise"),sample===4);
  cases.slice(0,4).forEach((c,i)=>{
    let b=$("cases").children[i];
    if(!b){
      b=action("",()=>example(i));
      b.append(make("span","ABCD"[i]),make("strong"));
      $("cases").append(b);
    }
    b.lastChild.textContent=c[2][lang];press(b,sample===i);
  });
  $("files").hidden=sample>=0;
  $("clear").disabled=!$("csv").files.length;
  $("run").disabled=loading || !bytes; $("preview").hidden=csv===null;
  $("preview").textContent=sourceTab==="edi"?t("查看 CSV ↗","Show CSV ↗"):t("返回 EDI ↗","Show EDI ↗");
  $("download").disabled=!result;
  $("run").textContent=result?t("重新核验","Recheck"):t("开始核验","Run check");
  $("notice").replaceChildren();
  $("layers").hidden=!result;
  $("layers").replaceChildren();
  $("section").textContent=result?t("包装层级","Packing tree"):t("核对任务","Exercise");
  $("batch").textContent=result?.shipment || "";
  $("task").hidden=!!result;
  $("tree").hidden=!result;
  $("tree").replaceChildren();
  sourceMap.clear();
  if(result) {
    const state=tag(result.status);
    if(result.status==="failed" && result.business==="passed" && result.totals.length)state.textContent=t("清册有差异","Manifest mismatch");
    if(result.status==="passed" && result.reconciliation==="not_requested") state.textContent=t("未核对清册","No manifest compared");
    if(result.status==="passed" && result.reconciliation==="passed")state.textContent=t("整票清册相符","Shipment totals match");
    if(result.reconciliation==="not_requested" && result.status==="passed")state.className="tag";
    $("notice").append(state);
    for(const [key,z,e] of [["syntax","语法","Syntax"],["envelope","封套","Envelope"],
      ["business","教学规则","Profile"],["reconciliation","清册","Manifest"],
      ["upstream_rules","上游业务规则","Upstream rules"]]){
      const line=make("span",t(z,e));line.append(tag(result[key]));$("layers").append(line);
    }
    drawTree();
  } else {
    const status=make("span",problem?problem[lang]:loading?t("正在读取…","Reading…"):t("未检查","Not checked"),"tag"+(problem?" failed":""));
    $("notice").append(status);
    $("inputSheet").hidden=csv===null;
    $("listname").textContent=sample>=0?cases[sample][1]:$("csv").files[0]?.name??"";
    $("manifestPreview").textContent=csv??"";
    $("manifestPreview").scrollLeft=0;
    $("manifestPreview").scrollTop=0;
    $("prompt").textContent=sample>=0?cases[sample][3][lang]:t("导入一份合成发货通知","Open a synthetic despatch advice");
    $("guide").textContent=sample>=0?cases[sample][4][lang]:t("可附加同一批次的 CSV 清册。未提供时只检查报文内部一致性。","Optionally select a matching CSV. Without it only internal checks run.");
    $("treefoot").textContent=sample>=0?t("合成案例","Synthetic case"):t("合成数据","Synthetic files");
  }
  $("left").hidden=!!result && !result.packages.length;
  drawTotals();drawIssues();drawRaw();studyDraw();drawCartons();
  if(selected) locate(selected);
  studyPaint();
}
function drawTree(){
  const tree=$("tree");
  const counts=Object.entries(result.entities).map(([k,n])=>n+" "+k).join(" · ");
  $("treefoot").textContent=counts?counts+"  /  "+result.lines.length+t(" 条商品行"," lines"):
    t("未生成完整包装树","No complete packing tree");
  if(!result.packages.length){
    const box=make("div","","pad");
    const d=result.issues[0];
    box.append(make("b",d?.code||"—"),make("p",d?.[lang?"en":"zh"]||""));
    if(d?.source) box.append(pointer(d.source));
    tree.append(box);return;
  }
  // Navigation index built solely from the core's parent links and source spans.
  const children=new Map(), lines=new Map();
  const group=(map,key,value)=>{if(!map.has(key)) map.set(key,[]);map.get(key).push(value)};
  for(const p of result.packages) group(children,p.parent,p);
  for(const e of result.lines) group(lines,e.cps,e);
  function branch(depth,leaf,name,info,left,right){
    const row=make("div","","branch d"+Math.min(depth,6)+(leaf?" leaf":""));
    const a=action(name,()=>follow(left)), b=action(info,()=>follow(right));
    if(!leaf) a.prepend($("cube").content.cloneNode(true));
    a.dataset.segment=left.segment; b.dataset.segment=right.segment;
    a.title="#"+left.segment; b.title="#"+right.segment;
    row.append(a,b);tree.append(row);
    sourceMap.set(left.segment,{row,button:a});sourceMap.set(right.segment,{row,button:b});
  }
  const stack=[...(children.get("")||[])].reverse();
  while(stack.length){
    const p=stack.pop();
    branch(p.depth,false,"CPS "+p.id+(p.parent?" ← "+p.parent:t(" 汇总"," Summary")),
      "PAC "+p.count+" × "+p.package_type,p.cps,p.pac);
    for(const e of lines.get(p.id)||[]){
      const [,item,unit]=e.key.split("/");
      branch(p.depth+1,true,"LIN "+e.line+" · "+item,e.raw_quantity+" "+unit,e.lin,e.qty);
    }
    const next=children.get(p.id)||[];
    for(let i=next.length-1;i>=0;i--) stack.push(next[i]);
  }
}
function pointer(src) {
  const b=action(src.row?"CSV "+src.row:src.segment?"#"+src.segment:"["+src.start+","+src.end+")",()=>follow(src),"locator");
  if(src.row)b.dataset.row=src.row;else if(src.segment)b.dataset.segment=src.segment;
  return b;
}
function drawTotals(){
  $("goods").hidden=!result;
  const panel=$("summary");panel.replaceChildren();
  if(!result) return;
  if(!result.totals.length) {
    panel.append(make("p",t("未生成可核对的汇总，请先查看诊断。","Totals unavailable. Review diagnostics first."),"pad"));return;
  }
  const table=make("table"),head=make("tr");
  for(const h of (lang?["Item","Unit","Advised","Expected","Delta","Result","Trace"]:
      ["商品","单位","报文数量","清册数量","差额","结果","来源"])) head.append(make("th",h));
  table.append(head);
  for(const total of result.totals){
    const [,item,unit]=total.key.split("/");
    const tr=make("tr");tr.dataset.outcome=total.outcome;
    for(const text of [item,unit,total.actual,total.expected??"—",total.delta??"—"])tr.append(make("td",text));
    const status=make("td"),links=make("td"),nav=make("div","","tags");
    status.append(tag(total.outcome));
    for(const s of total.rows) nav.append(pointer(s));
    if(total.csv_row) nav.append(pointer({row:total.csv_row}));
    links.append(nav);tr.append(status,links);table.append(tr);
    tr.onclick=e=>{if(!e.target.closest("button"))nav.querySelector("button")?.click()};
  }
  panel.append(table);
}
function drawIssues(){
  const p=$("issues");p.replaceChildren();p.hidden=!result?.issues.length;
  if(p.hidden)return;
  const title=make("h3",result.totals.length?t("差异与依据","Diagnostics"):t("检查依据","Diagnostics"),"bar");
  if(result.totals.length)title.append(make("small",t("缺发与超发均以清册为准","Compared against the manifest")));
  p.append(title);
  for(const d of result.issues){
    const line=make("article");
    let wording=d[lang?"en":"zh"];
    const total=d.row?result.totals.find(x=>x.csv_row===d.row):null;
    if(total && ["SHORT","OVER","MISSING"].includes(d.code)){
      const [,item,unit]=total.key.split("/");
      const delta=total.delta?.replace(/^[+-]/,"");
      const label=d.code==="SHORT"?t("相对清册缺 ","Short by "):d.code==="OVER"?t("相对清册多 ","Over by "):t("报文未见，清册列有 ","Missing from message, expected ");
      wording=item+" · "+label+delta+" "+unit;
    }
    line.append(make("code",d.code),make("span",wording));
    const links=make("div","","issue-links");
    if(d.source)links.append(pointer(d.source));
    if(d.row)links.append(pointer({row:d.row}));
    if(links.childElementCount)line.append(links);
    p.append(line);
  }
  if(result.truncated)p.append(make("p",t("已达诊断上限，另有问题未列出。","Diagnostic limit reached. Additional issues omitted."),"pad"));
}
function drawRaw(){
  rawNodes.clear();
  const p=$("raw");p.replaceChildren();p.scrollTop=0;p.scrollLeft=0;
  press($("showedi"),sourceTab==="edi");press($("showcsv"),sourceTab==="csv");
  $("showcsv").disabled=csv===null;
  const tab=sourceTab==="edi"?0:1;
  $("filename").textContent=sample<0?($(sourceTab).files[0]?.name??"—"):cases[sample][tab];
  $("kind").textContent=tab?t("清册行","Row"):(result?.segments.length||studyPreview?.length)?t("段号","Segment"):t("原始输入","Raw input");
  const pos=$("position");pos.textContent=sourceTab==="edi"? (bytes?.length??0)+" bytes · "+t("原始输入","Input"):t("清册原文","Manifest");
  function line(text,number,src) {
    const b=action("",()=>{if(!result&&studyEvidence){studyEvidence(src);return;}follow(src,true)});
    b.tabIndex=rawNodes.size ? -1 : 0;
    const code=make("code");
    if(src.segment)code.append(make("b",text.slice(0,3)),text.slice(3));
    else code.textContent=text;
    b.append(make("span",String(number).padStart(2,"0")),code);
    if(src.row)b.dataset.row=src.row;else b.dataset.segment=src.segment;
    rawNodes.set(src.row||src.segment,b);p.append(b);
  }
  if(sourceTab==="csv" && csv!==null) {
    if(!result&&!studyPreview) {p.append(make("pre",csv));return}
    // Never create more than 20,000 DOM rows from an invalid input full of newlines.
    if((csv.match(/\n/g)||[]).length>20000) {p.append(make("pre",csv));return}
    csv.replace(/\r?\n$/,"").split(/\r?\n/).forEach((text,i)=>line(text,i+1,{row:i+1}));
  } else if(result?.segments.length||studyPreview?.length) {
    const spans=result?.segments??studyPreview;
    const offset=spans[0].start;
    if(offset) {
      const una=make("div","","source-note");
      una.append(make("span","·"),make("code",decode.decode(bytes.subarray(0,offset)).trimEnd()));
      p.append(una);
    }
    for(const s of spans)line(decode.decode(bytes.subarray(s.start,s.end)),s.segment,s);
  } else {
    p.append(make("pre",bytes?decode.decode(bytes):t("等待输入","Waiting for input")));
  }
}
function reveal(el,box){
  if(!el)return;
  const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();
  if(a.top<b.top||a.bottom>b.bottom)box.scrollTop+=a.top-b.top-box.clientHeight/3;
}
// Roving tab stop keeps large segment lists navigable without trapping Tab.
function cursor(node){
  if(!node)return;
  const last=$("raw").querySelector('button[tabindex="0"]');
  if(last)last.tabIndex=-1;
  node.tabIndex=0;
}
$("raw").onkeydown=e=>{
  if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return;
  if(!rawNodes.size||!e.target.matches("button"))return;
  const n=Number(e.target.dataset.segment??e.target.dataset.row);
  const index={ArrowUp:n-1,ArrowDown:n+1,Home:1,End:rawNodes.size}[e.key];
  e.preventDefault();
  const next=rawNodes.get(index);
  if(next){cursor(next);next.focus()}
};
function follow(src,fromRaw=false){
  locate(src);
  const ref=$("summary").querySelector(".chosen");
  if(ref) reveal(ref,$("summary"));
  const target=fromRaw?sourceMap.get(src.segment)?.button??ref:rawNodes.get(src.row??src.segment)??$("raw");
  if(target && matchMedia("(max-width:820px)").matches){
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"center",inline:"nearest"});
  }
}
function locate(src){
  traceCarton(src);
  selected=src;
  const tab=src.row?"csv":"edi";
  if(sourceTab!==tab){sourceTab=tab;drawRaw()}
  for(const e of by(document,"#raw .active,#raw .related,#tree .active,#tree .related,#tree .chosen,#summary .related,#summary .chosen"))e.classList.remove("active","related","chosen");
  for(const e of by($("raw"),"code mark"))e.parentElement.textContent=e.parentElement.textContent;
  const line=rawNodes.get(src.row??src.segment);
  if(line) {cursor(line);line.classList.add("active");reveal(line,$("raw"))}
  if(src.row){
    if(!line && csv!==null){
      const rows=csv.split(/\r?\n/);
      $("raw").replaceChildren(make("pre",rows.slice(Math.max(0,src.row-3),src.row-1).join("\n")),make("mark",rows[src.row-1]||"∅"));
    }
    $("position").textContent="CSV · "+t("第 ","row ")+src.row+t(" 行","");
  }else{
    $("position").textContent=(src.segment?"#"+src.segment+" · ":"")+"bytes ["+src.start+", "+src.end+")";
    const target=sourceMap.get(src.segment);
    if(target) {
      target.row.classList.add("active");target.button.classList.add("chosen");
      reveal(target.row,$("tree"));
    }
    const original=result?.segments[src.segment-1];
    if(!line || (original && (original.start!==src.start || original.end!==src.end))){
      const start=original?.start??Math.max(0,src.start-100), end=original?.end??Math.min(bytes.length,src.end+100);
      const part=(a,b)=>decode.decode(bytes.subarray(a,b));
      const node=line?.querySelector("code")??$("raw").querySelector("pre");
      if(node)node.replaceChildren(part(start,src.start),make("mark",part(src.start,src.end)||"∅"),part(src.end,end));
    }
  }
  if(src.segment||src.row){
    const attr=src.row?"data-row":"data-segment";
    for(const ref of by($("summary"),"["+attr+"='"+(src.row??src.segment)+"']")){
      ref.classList.add("chosen");ref.closest("tr").classList.add("related");
      for(const other of by(ref.parentElement,"button[data-segment]")){
        const n=Number(other.dataset.segment);
        if(n===src.segment)continue;
        sourceMap.get(n)?.row.classList.add("related");
        if(sourceTab==="edi")rawNodes.get(n)?.classList.add("related");
      }
    }
  }
}
$("toRaw").onclick=()=>{$("raw").focus();$("evidence").scrollIntoView({block:"start"})};
$("toWork").onclick=()=>{$("work").focus();$("work").scrollIntoView({block:"start"})};
$("rules").onclick=()=>$("docs").showModal();
$("import").onclick=()=>{if(sample!==-1)example(-1);$("edi").focus()};
$("edi").onchange=()=>readFiles(true);
$("csv").onchange=()=>readFiles(false);
$("clear").onclick=()=>{$("csv").value="";readFiles(false)};
$("run").onclick=checkNow; $("preview").onclick=()=>{sourceTab=sourceTab==="edi"?"csv":"edi";draw();$("raw").focus()};
$("download").onclick=writeJSON;
$("language").onclick=()=>{lang=1-lang;draw()};
$("theme").onclick=()=>{darkTheme=!darkTheme;drawTheme()};
$("showedi").onclick=()=>{sourceTab="edi";selected=null;draw()};
$("showcsv").onclick=()=>{sourceTab="csv";selected=null;draw()};
example(0);

// 0.3.3: display-only, quantized pointer glint; no inline styles or storage.
const glassMotionOff=matchMedia('(prefers-reduced-motion:reduce), (prefers-reduced-transparency:reduce), (prefers-contrast:more), (forced-colors:active)');
const glintControls=document.querySelectorAll('.tools, aside, #evidence .switch');
function clearGlassGlint(root){for(const el of root.querySelectorAll('[data-glint]'))delete el.dataset.glint}
for(const group of glintControls){
  group.addEventListener('pointermove',event=>{
    const btn=event.target.closest('button:not(:disabled)');
    if(event.pointerType!=='mouse'||glassMotionOff.matches||!btn){clearGlassGlint(group);return}
    const rect=btn.getBoundingClientRect(); if(!rect.width)return;
    const x=(event.clientX-rect.left)/rect.width, zone=x<1/3?'w':x>2/3?'e':'c';
    for(const el of group.querySelectorAll('[data-glint]'))if(el!==btn)delete el.dataset.glint;
    if(btn.dataset.glint!==zone)btn.dataset.glint=zone;
  },{passive:true});
  group.addEventListener('pointerleave',()=>clearGlassGlint(group),{passive:true});
}
glassMotionOff.addEventListener('change',()=>{for(const group of glintControls)clearGlassGlint(group)});
