// Topic and six-digit ID are UI inputs. All fixture values are produced in MoonBit.
let activeExercise=null;
const exerciseLabels={
  split:["分箱汇总","Split cartons"],
  units:["件与千克","Units"],
  packing:["托盘层级","Pallets"]
};
const exerciseHints={
  split:["同一商品在哪几个箱子里？整票合计与清册相符吗？","Which cartons contain each item? Check the shipment totals against the manifest."],
  units:["同一商品有几种计量单位？按单位分别算出差额。","Which units are used for this item? Find the difference for each unit separately."],
  packing:["根 PAC 声明了几托？直接子节点和它相符吗？","How many pallets does the root PAC declare? Count only direct children."]
};
const exerciseModal=$("exerciseDialog");
$("newExercise").onclick=()=>{
  $("exerciseError").hidden=true;
  $("exerciseCurrent").hidden=sample!==4;
  if(sample===4){
    $("exerciseFiles").textContent=activeExercise.id;
    $("topic").value=activeExercise.topic;
    $("seed").value=activeExercise.seed;
  }
  exerciseModal.showModal();
  $("seed").focus(); $("seed").select();
};
$("exerciseClose").onclick=()=>exerciseModal.close();
$("seed").oninput=()=>{$("exerciseError").hidden=true};
$("exerciseForm").onsubmit=e=>{
  e.preventDefault();
  const task=JSON.parse(createExercise($("seed").value,$("topic").value));
  if(task.error){
    $("exerciseError").hidden=false;$("seed").focus();return;
  }
  exerciseModal.close();
  if(sample===4 && task.id===activeExercise?.id)return;
  if(activeExercise){
    delete examples[cases[4][0]];delete examples[cases[4][1]];
  }
  activeExercise=task;
  const edi=task.id+".edi", list=task.id+".csv";
  const title=exerciseLabels[task.topic].map(name=>name+" "+task.seed);
  cases[4]=[edi,list,title,exerciseHints[task.topic],[
    "先审原文，再填写自测底稿。再次打开「按题号练习」可下载当前题目的 EDI 和 CSV。",
    "Read the source, then complete the worksheet. Reopen Practice by ID to save the EDI and CSV."
  ]];
  examples[edi]=task.edi;examples[list]=task.csv;
  example(4); $("work").focus();
};
function saveExercise(ext){
  if(sample!==4||!activeExercise)return;
  const url=URL.createObjectURL(new Blob([activeExercise[ext]],{type:"application/octet-stream"}));
  const a=make("a");a.href=url;a.download=activeExercise.id+"."+ext;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
$("exerciseEDI").onclick=()=>saveExercise("edi");
$("exerciseCSV").onclick=()=>saveExercise("csv");
