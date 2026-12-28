// Optional evidence view. The MoonBit entry point owns all plan decisions.
let planEpoch=0,planSource="",planName="",planRaw="",planResult=null,planError=null;
let planOpen=false,planReading=false,planLine=0,planPage=0;
const perPage=40;
let manualRows=null;
function forgetPlan(){
  manualRows=null;planEpoch++;planSource="";planName="";planRaw="";planResult=null;
  planError=null;planReading=false;planLine=0;planPage=0;$("planFile").value="";
}
clearCartons=()=>{
  if($("planEditor").open)$("planEditor").close();
  forgetPlan();planOpen=false;
};
function readPlan(source){
  const raw=validateCartons(bytes,source,true,"json");
  return {raw,report:JSON.parse(raw)};
}
function comparePlan(source,name,checked=null,entries=null){
  forgetPlan();planSource=source;planName=name;
  try{
    const {raw,report}=checked??readPlan(source);
    planResult=report;planRaw=raw;manualRows=entries;
  }catch{
    planError=["逐箱核对未完成，不能判断。","Carton comparison could not finish."];
  }
  drawCartons();
}
$("cartonOpen").onclick=()=>{planOpen=!planOpen;drawCartons()};
$("pickPlan").onclick=()=>$("planFile").click();
$("ctClear").onclick=()=>{forgetPlan();drawCartons();$("pickPlan").focus()};
$("ctSwap").onclick=()=>comparePlan(demoPlans[0],"split-cartons.csv");
$("ctMatch").onclick=()=>comparePlan(demoPlans[1],"split-cartons-match.csv");
$("planFile").onchange=async()=>{
  const file=$("planFile").files[0];if(!file||!result)return;
  forgetPlan();const ticket=planEpoch;
  planName=file.name;planReading=true;drawCartons();
  try{
    if(file.size>262144)throw Error("size");
    const source=new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(await file.arrayBuffer());
    if(ticket===planEpoch)comparePlan(source,file.name);
  }catch{
    if(ticket!==planEpoch)return;
    planReading=false;
    planError=["无法读取，请使用不超过 256 KiB 的 UTF-8 计划。","Use a UTF-8 plan of at most 256 KiB."];
    drawCartons();
  }
};
$("ctExport").onclick=()=>{
  if(!planRaw||!result)return;
  const link=make("a");link.download="DispatchLens-cartons.json";
  const url=URL.createObjectURL(new Blob([planRaw+"\n"],{type:"application/json"}));
  link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
};
$("ctNext").onclick=()=>{planPage++;planLine=0;drawCartons()};
$("ctPrev").onclick=()=>{planPage--;planLine=0;drawCartons()};
function planPointer(n,src){
  const b=action(t("计划 ","Plan ")+n,()=>{
    planLine=n;
    if(src)locate({...src,planRow:n});
    showPlanLine();$("ctProof").focus({preventScroll:true});
    $("ctProof").scrollIntoView({block:"nearest"});
  },"locator ct-ref");
  b.dataset.planRow=n;
  return b;
}
function showPlanLine(){
  const box=$("ctProof");box.hidden=!planLine;box.textContent="";
  if(!planLine)return;
  const records=planSource.split(/\r?\n/);
  box.textContent=planName+" · "+t("计划第 "+planLine+" 行","plan row "+planLine)+"\n"+
    (planLine>1?records[0]+"\n":"")+(records[planLine-1]||"∅");
}
traceCarton=src=>{
  if(!planOpen)return;
  for(const el of by($("ctRows"),".ct-selected"))el.classList.remove("ct-selected");
  // A CPS can contain many items. A plan-only key has no QTY to point to.
  // Use the explicit CSV row in that case. A bare CPS selects no item.
  const ref=src?.planRow && src.planRow===planLine
    ? '[data-plan-row="'+planLine+'"]'
    : '.tags [data-segment="'+src?.segment+'"]';
  const marked=src?.segment?$("ctRows").querySelector(ref)?.closest("tr"):null;
  if(planLine && !marked?.querySelector('[data-plan-row="'+planLine+'"]') && !planResult?.issue){
    planLine=0;showPlanLine();
  }
  if(src?.segment){
    if(marked){marked.classList.add("ct-selected");reveal(marked,$("ctRows"))}
  }
};
drawCartons=()=>{
  updateBrief();
  const open=$("cartonOpen"), panel=$("cartonPanel"), state=$("cartonState");
  const r=planResult,blocked=!result||result.business!=="passed"||result.syntax!=="passed"||result.envelope!=="passed";
  const labels={
    passed:["逐箱相符","Cartons match"],failed:["逐箱有差异","Carton mismatch"],
    unknown:["逐箱无法判定","Ambiguous plan"],unsupported:["逐箱超出范围","Plan unsupported"],
    not_checked:["逐箱未完成","Cartons not checked"]
  };
  const label=planReading?t("正在读计划","Reading plan"):planError?t("计划读取失败","Plan error"):
    r?t(...labels[r.status]):t("未核对各箱","Cartons not checked");
  open.textContent=t("逐箱计划","Carton plan")+" · "+(r?label.replace(/^逐箱/,""):label);
  const prior=$("layers").querySelector("#ctLayer");if(prior)prior.remove();
  if(result && !blocked && (r||planError||planReading)){
    const layer=make("span",t("逐箱","Cartons"));layer.id="ctLayer";
    layer.append(tag(r?.status??"not_checked"));$("layers").append(layer);
  }
  open.className=planError?"failed":r?.status??"";
  open.hidden=blocked;open.setAttribute("aria-expanded",String(planOpen&&!blocked));
  panel.hidden=blocked||!planOpen;
  $("ctRows").replaceChildren();$("ctError").replaceChildren();$("ctProof").textContent="";
  $("ctError").hidden=true;$("ctProof").hidden=true;$("ctPage").hidden=true;
  $("ctExport").disabled=!planRaw;
  $("ctEdit").disabled=blocked||planReading;
  $("ctCSV").hidden=!manualRows||blocked;
  if(manualRows)planName=t("手填计划","Manual plan");
  if(panel.hidden)return;
  state.textContent=label;state.className="tag "+(r?.status??"");
  $("ctSwap").hidden=$("ctMatch").hidden=sample!==0&&sample!==2;
  $("ctClear").disabled=!planName;
  $("ctHint").textContent=planName?planName+" · "+t("差额 = 报文 − 计划。CPS 仅为报文内标识。","Delta = advised − planned. CPS IDs are message-local."):
    t("只用合成计划，按叶箱 CT 核对。表头 ","Synthetic plans only. Leaf CT cartons. Header ")+"shipment,cps,scheme,item,unit,quantity";
  if(manualRows)$("ctHint").append(t(" 仅本页有效，换单前请导出计划 CSV。"," Only on this page. Save the CSV before switching files."));
  if(planError||r?.issue){
    const el=$("ctError");el.hidden=false;
    if(planError){el.textContent=planError[lang];return}
    const issue=r.issue;
    el.append(make("strong",issue.code)," "+t(issue.zh,issue.en)+" ");
    if(issue.source)el.append(pointer(issue.source));
    if(issue.first_row)el.append(planPointer(issue.first_row));
    if(issue.plan_row)el.append(planPointer(issue.plan_row));
    showPlanLine();return;
  }
  if(!r)return;
  const table=make("table"),th=make("tr");
  for(const col of (lang?["CPS","Item / Unit","EDI","Plan","Delta","Result","Trace"]:["CPS","商品 / 单位","报文","计划","差额","结果","证据"]))th.append(make("th",col));
  table.append(th);
  for(const x of r.rows.slice(planPage*perPage,(planPage+1)*perPage)){
    const tr=make("tr"),box=make("td"),id=pointer(x.cps_source);
    id.textContent=x.cps;id.title="CPS #"+x.cps_source.segment;box.append(id);tr.append(box);
    tr.dataset.outcome=x.outcome;
    for(const val of [x.key.split("/").slice(1).join(" "),x.actual,x.expected??"—",x.delta??"—"])tr.append(make("td",val));
    const outcome=make("td"),links=make("td"),nav=make("div","","tags");
    const wordsCT={MATCH:["相符","Match"],OVER:["多于计划","Over"],SHORT:["少于计划","Short"],MISSING:["箱内未见","Missing"],UNLISTED:["计划未列","Unlisted"]};
    outcome.append(make("span",t(...wordsCT[x.outcome]),"tag "+x.outcome));
    for(const l of x.lines)nav.append(pointer(l.qty));
    if(x.plan_row)nav.append(planPointer(x.plan_row,x.lines[0]?.qty??x.cps_source));
    links.append(nav);tr.append(outcome,links);table.append(tr);
  }
  $("ctRows").append(table);$("ctRows").scrollTop=0;
  const pages=Math.ceil(r.rows.length/perPage);
  $("ctPage").hidden=pages<2;$("ctPrev").disabled=!planPage;$("ctNext").disabled=planPage+1>=pages;
  $("ctIndex").textContent=(planPage+1)+" / "+pages;
  showPlanLine();traceCarton(selected);
};
drawCartons();
