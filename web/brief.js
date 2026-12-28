// A read-only projection of the current MoonBit reports. No new reconciliation,
// quantities, file names, raw uploads or worksheet answers enter this view.
{
 const panel=$("brief"),paper=$("paper"),all=$("briefAll"),trigger=$("briefButton");
 const app=document.querySelector(".app");
 const stateNames={
   passed:"通过 / Passed",failed:"未通过 / Failed",unsupported:"超出范围 / Unsupported",
   unknown:"无法判定 / Unknown",not_requested:"未提供 / Not supplied",not_checked:"未检查 / Not checked"
 };
 const reasons={MATCH:"相符",SHORT:"少于预期",OVER:"多于预期",MISSING:"报文未见",UNLISTED:"未列入",OBSERVED:"仅报文"};
 function pair(zh,en){
   const el=make("span",zh);el.append(make("small",en));return el;
 }
 function location(s){
   if(!s)return "";
   return (s.segment?"#"+s.segment+" ":"")+"["+s.start+","+s.end+")";
 }
 function diagnostic(issue,ct=false){
   const el=make("div","","br-issue");
   const refs=[location(issue.source),issue.row?"M"+issue.row:null,
     ct&&issue.first_row?"P"+issue.first_row:null,ct&&issue.plan_row?"P"+issue.plan_row:null].filter(Boolean);
   el.append(make("b",issue.code+"  "+refs.join(" · ")),pair(issue.zh,issue.en));return el;
 }
 function flag(label,value){
   const el=make("div");
   el.append(make("span",label),make("b",stateNames[value]??stateNames.not_checked));return el;
 }
 function table(rows,ct){
   const grid=make("table"),head=make("thead"),tr=make("tr"),body=make("tbody");
   const labels=[["商品 · 单位","Item · Unit"],["包装节点","CPS"],["报文","Advised"],
     ct?["计划","Plan"]:["清册","Manifest"],["差额","Delta"],["结论","Result"],["证据","Sources"]];
   for(const [zh,en] of labels){const h=make("th");h.scope="col";h.append(pair(zh,en));tr.append(h)}
   head.append(tr);grid.append(head,body);
   for(const r of rows){
     const line=make("tr");line.dataset.outcome=r.outcome;
     const [,item,unit]=r.key.split("/");
     const key=make("td",item);key.append(make("small",unit));
     const status=make("td",ct&&r.outcome==="MISSING"?"箱内未见":reasons[r.outcome]??"—");status.append(make("small",r.outcome));
     const refs=ct?r.lines.map(l=>l.qty):r.rows;
     const pointers=refs.slice(0,6).map(s=>"#"+s.segment);
     if(refs.length>6)pointers.push("… "+refs.length+" QTY");
     if(ct&&!refs.length&&r.cps_source)pointers.push("CPS #"+r.cps_source.segment);
     if(ct&&r.plan_row)pointers.push("P"+r.plan_row);
     if(!ct&&r.csv_row)pointers.push("M"+r.csv_row);
     line.append(key,make("td",ct?r.cps:"—"),make("td",r.actual),make("td",r.expected??"—"),
       make("td",r.delta??"—"),status,make("td",pointers.join("  ")||"—"));
     body.append(line);
   }
   return grid;
 }
 function part(ct,doc,plan){
   const section=make("section");section.dataset.part=ct?"cartons":"shipment";
   const blocked=doc.business!=="passed"||doc.syntax!=="passed"||doc.envelope!=="passed";
   const failedIO=ct&&!!planError;
   const state=ct?(blocked||failedIO?"not_checked":plan?.status??"not_requested"):doc.reconciliation;
   const items=ct?(blocked||failedIO?[]:plan?.rows??[]):doc.totals;
   const title=make("h3",ct?"03   逐箱计划 / Carton plan":"02   整票清册 / Shipment manifest");
   const label=stateNames[state]??stateNames.not_checked;
   title.append(make("span",label));section.append(title);
   if(ct&&plan?.issue&&!blocked&&!failedIO)section.append(diagnostic(plan.issue,true));
   if(!ct)for(const d of doc.issues){
     if(d.layer==="manifest"&&!reasons[d.code])section.append(diagnostic(d));
   }
   if(blocked)section.append(pair("报文阻塞，未核对数量。","Source blocked. Quantities not compared."));
   else if(failedIO)section.append(pair("计划读取失败，未核对各箱。","Plan read failed. Cartons not compared."));
   else if(state==="not_requested")section.append(ct?
     pair("未提供逐箱计划，无法判断各箱是否相符。","No carton plan supplied. No carton comparison."):
     pair("未提供整票清册，整票数量没有比较基准。","No manifest supplied. Shipment totals have no baseline."));
   else if(!items.length)section.append(pair("无法完成核对，请查看诊断。","Comparison unavailable. Review the diagnostic."));
   const shown=all.checked?items:items.filter(x=>x.outcome!=="MATCH"&&x.outcome!=="OBSERVED");
   if(shown.length){
     section.setAttribute("aria-label",title.textContent);
     section.append(table(shown,ct));
   }else if(state==="passed"&&items.length){
     section.append(pair("已核对项目均相符，已省略相符行。","All compared items match. Matched rows omitted."));
   }
   if(items.length)section.append(make("p","列出 / Shown  "+shown.length+" / "+items.length,"br-count"));
   return section;
 }
 function renderBrief(){
   const doc=result,plan=planResult;
   paper.replaceChildren();
   const cap=make("div","DispatchLens    /    0.6.3","br-top");
   cap.append(make("span","DESADV   D.96A   ·   DL-D96A/1   ·   DL-CT/1"));
   const title=make("h2","核对简报");title.append(make("span","Review brief"));
   paper.append(cap,title);
   if(!doc||loading||planReading||problem||$("planEditor").open){
     paper.append(pair("当前没有可打印的核验结果。","No current result is available."));
   }else{
     const intro=make("div","","br-id");
     intro.append(make("b","批次 / Shipment    "+(doc.shipment||"—")),
       make("span",all.checked?"全部明细 / All rows":"仅异常 / Exceptions only"));
     paper.append(intro,make("h3","01   报文结构 / Message checks"));
     const flags=make("div","","br-flags");
     for(const [k,name] of [["syntax","语法 / Syntax"],["envelope","封套 / Envelope"],
       ["business","教学规则 / Profile"],["upstream_rules","上游规则 / Upstream"]])flags.append(flag(name,doc[k]));
     paper.append(flags);
     for(const d of doc.issues)if(d.layer!=="manifest")paper.append(diagnostic(d));
     if(doc.truncated)paper.append(make("p","诊断已截断，仅列出可用结果。 / Diagnostics truncated. Only available results are shown.","br-issue"));
     paper.append(part(false,doc,plan),part(true,doc,plan));
     const note=make("div","","br-key");
     note.append(pair("差额为报文减清册或计划。— 表示无依据或不适用。CPS 仅指本报文节点。",
       "Delta = advised − manifest or plan. A dash means unavailable or not applicable. CPS is message-local."),
       pair("# 为 EDI 段号，M 为清册行，P 为计划行。[起点,终点) 为字节范围。每项最多列出 6 个数量段，完整证据见 JSON。",
       "# EDI segment · M manifest row · P plan row · [start,end) bytes. Up to six QTY references per item. See JSON for all sources."));
     paper.append(note);
   }
   paper.append(make("p","仅供合成数据实训，不证明实物相符或申报合规。 / Training only. No physical or customs verification.","br-foot"));
 }
 function dismiss(){
   panel.hidden=true;app.inert=false;paper.replaceChildren();all.checked=false;
   if(!trigger.hidden&&!trigger.disabled)trigger.focus({preventScroll:true});
 }
 updateBrief=()=>{
   trigger.hidden=!result;trigger.disabled=!result||loading||planReading||!!problem;
   if(!panel.hidden)dismiss();else paper.replaceChildren();
 };
 trigger.onclick=()=>{
   if(trigger.disabled)return;
   all.checked=false;renderBrief();panel.hidden=false;app.inert=true;
   panel.scrollTop=0;$("briefPrint").focus({preventScroll:true});
 };
 $("briefClose").onclick=dismiss;
 all.onchange=()=>{renderBrief();panel.scrollTop=0};
 panel.addEventListener("keydown",e=>{
   if(e.key==="Escape"){e.preventDefault();dismiss()}
   if(e.key==="Tab"){
     const first=all;
     let last=$("briefClose");
     // On narrow screens the evidence columns require horizontal scrolling.
     for(const section of paper.querySelectorAll("section")){
       const overflow=section.scrollWidth>section.clientWidth;
       section.tabIndex=overflow?0:-1;
       if(overflow)last=section;
     }
     if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
     if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
   }
 });
 $("briefPrint").onclick=()=>{if(!trigger.disabled){renderBrief();window.print()}};
 window.addEventListener("beforeprint",renderBrief);
 window.addEventListener("afterprint",()=>{if(panel.hidden)paper.replaceChildren()});
 updateBrief();
}
