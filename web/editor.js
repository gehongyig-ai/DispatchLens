// Independent expected plan. No source lines or actual quantities enter this form.
{
 const dialog=$("planEditor"),list=$("editRows"),alertBox=$("editError");
 let original="",ticket=0;
 const rows=()=>Array.from(list.children,r=>Array.from(r.querySelectorAll("[data-col]"),f=>f.value));
 const dirty=()=>dialog.open&&JSON.stringify(rows())!==original;
 function resetError(){
   alertBox.hidden=true;alertBox.textContent="";
   for(const el of list.querySelectorAll('[aria-invalid]'))el.removeAttribute("aria-invalid");
 }
 function fail(message,n,field){
   alertBox.textContent=message;alertBox.hidden=false;
   const row=list.children[n-2];
   if(row){
     const target=field||Array.from(row.querySelectorAll('[data-col]')).find(f=>!f.value)||row.querySelector('textarea');
     target.setAttribute("aria-invalid","true");target.focus();
   }else alertBox.focus();
 }
 function renumber(){
   Array.from(list.children).forEach((row,i)=>{
     row.firstChild.textContent=t("计划行 ","CSV row ")+(i+2);
     const remove=row.querySelector(".plan-remove");
     remove.disabled=list.childElementCount===1;
     remove.setAttribute("aria-label",t("移除计划行 ","Remove CSV row ")+(i+2));
   });
   $("editAdd").disabled=list.childElementCount>=100;
   $("editAdd").textContent=list.childElementCount>=100?t("已满 100 行","100 row limit"):t("＋ 添加一行","+ Add row");
 }
 function addRow(data=["","","","",""]){
   const row=make("fieldset","","plan-entry");row.append(make("legend"));
   const specs=[
    ["cps","箱节点 CPS","Carton CPS"],["scheme","标识类型","Scheme",["SA","BP","EN"]],
    ["item","商品号","Item ID"],["unit","单位","Unit",["PCE","KGM"]],["quantity","预期数量","Expected qty"]
   ];
   specs.forEach(([key,z,e,choices],i)=>{
     const label=make("label",t(z,e));
     // A one-row textarea retains pasted line breaks so they cannot silently merge IDs.
     const field=make(choices?"select":"textarea");
     if(choices){
       const blank=make("option",t("请选择","Select"));blank.value="";field.append(blank);
       for(const v of choices){
         const label=v==="PCE"?t("PCE 件","PCE pcs"):v==="KGM"?t("KGM 千克","KGM kg"):v;
         const option=make("option",label);option.value=v;field.append(option);
       }
     }else{
       field.rows=1;field.spellcheck=false;field.autocomplete="off";field.wrap="off";
       if(key==="quantity")field.inputMode="decimal";
     }
     field.dataset.col=key;field.value=data[i];label.append(field);row.append(label);
   });
   row.append(action(t("移除","Remove"),()=>{
     const target=row.nextElementSibling||row.previousElementSibling;
     if(!target)return;
     row.remove();resetError();renumber();target.querySelector("textarea").focus();
   },"plan-remove"));
   list.append(row);return row;
 }
 $("ctEdit").onclick=()=>{
   if(!result||planReading||$("ctEdit").disabled)return;
   ticket=planEpoch;list.replaceChildren();resetError();
   $("editBatch").textContent=t("批次 ","Shipment ")+result.shipment;
   if(manualRows)manualRows.forEach(v=>addRow(v));else addRow();
   renumber();original=JSON.stringify(rows());
   dialog.showModal();list.querySelector("textarea").focus();
 };
 list.addEventListener("focusin",e=>{
   if(e.target.matches("select,textarea"))e.target.scrollIntoView({block:"nearest"});
 });
 list.addEventListener("input",resetError);
 $("editAdd").onclick=()=>{
   resetError();const row=addRow();renumber();row.querySelector("textarea").focus();
 };
 function cancel(){
   if(!dirty()||window.confirm(t("放弃未应用的编辑？原计划保持不变。","Discard unapplied changes and keep the previous plan?")))dialog.close();
 }
 $("editCancel").onclick=cancel;
 dialog.addEventListener("cancel",e=>{e.preventDefault();cancel()});
 dialog.addEventListener("close",()=>{
   if(dialog.open)return;
   list.replaceChildren();original="";resetError();$("editBatch").textContent="";
 });
 window.addEventListener("beforeunload",e=>{
   if(dirty()){e.preventDefault();e.returnValue=true}
 });
 $("editApply").onclick=()=>{
   resetError();
   if(!dialog.open||!result||ticket!==planEpoch||planReading){dialog.close();return}
   const entries=rows(),csv=["shipment,cps,scheme,item,unit,quantity"];
   for(const [i,values] of entries.entries()){
     const cells=[result.shipment,...values];
     // Protect the unquoted file boundary and block spreadsheet formula prefixes.
     // MoonBit alone validates IDs, quantities, units, parents and duplicates.
     const bad=cells.findIndex(v=>/[,"\x00-\x1f\x7f]/.test(v)||/^[=+@-]/.test(v));
     if(bad!==-1){
       fail("CSV · "+(i+2)+t(" 行含分隔符、换行或不安全的开头字符。"," contains a delimiter, line break or unsafe initial character."),
         i+2,list.children[i].querySelectorAll("[data-col]")[bad-1]);return;
     }
     csv.push(cells.join(","));
   }
   const source=csv.join("\n")+"\n";
   let checked;
   try{checked=readPlan(source)}catch{
     fail(t("核对未完成，计划未应用。","Check interrupted. Plan not applied."));return;
   }
   const r=checked.report,d=r.issue;
   if(d||!["passed","failed"].includes(r.status)||!r.rows?.length){
     const refs=[d?.first_row,d?.plan_row].filter(Boolean).join(", ");
     const msg=d?d.code+" · "+(refs?t("计划行 ","CSV row ")+refs+" · ":"")+t(d.zh,d.en):
       t("未生成可核对的计划。","No comparable plan.");
     const focus={PLAN_UNIT:"unit",PLAN_QUANTITY:"quantity",PLAN_CPS:"cps",PLAN_DUPLICATE:"item"}[d?.code];
     fail(msg,d?.plan_row,list.children[d?.plan_row-2]?.querySelector('[data-col="'+focus+'"]'));
     return;
   }
   dialog.close();
   comparePlan(source,t("手填计划","Manual plan"),checked,entries);
   $("ctCSV").focus();
 };
 $("ctCSV").onclick=()=>{
   if(!manualRows||!planRaw||!result||dialog.open||planReading)return;
   const link=make("a"),url=URL.createObjectURL(new Blob([planSource],{type:"text/csv;charset=utf-8"}));
   link.download="DispatchLens-plan.csv";link.href=url;document.body.append(link);
   link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
 };
}
