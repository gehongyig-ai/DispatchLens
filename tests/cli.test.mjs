import { test, after } from "node:test";
import assert from "node:assert/strict";
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {check} from "../dist/validator.js";

const load = path => readFileSync("examples/"+path, "utf8");
const a=load("split.edi"), b=load("pallet.edi"), manifest=load("split.csv");
mkdirSync("_build",{recursive:true});
const tmp=mkdtempSync("_build/cli-test-");
after(()=>rmSync(tmp,{recursive:true,force:true}));
function invoke(args) {
  const p=spawnSync(process.execPath,["bin/dispatchlens.mjs",...args],{encoding:"utf8",timeout:8000});
  assert.ifError(p.error);
  return p;
}
function run(edi, csv, status="passed") {
  const input=tmp+"/in.edi", list=tmp+"/exp.csv";
  writeFileSync(input,edi);
  const args=["--json",input];
  if (csv!==undefined) {writeFileSync(list,csv); args.push(list)}
  const p=invoke(args);
  assert.equal(p.stderr,"");
  const r=JSON.parse(p.stdout);
  assert.equal(r.status,status,p.stdout.slice(-500));
  assert.equal(p.status,status==="passed"?0:status==="failed"?1:2);
  assert.equal(r.upstream_rules,"not_checked");
  assert.deepEqual(readFileSync(input),Buffer.from(edi));
  if (csv!==undefined) assert.deepEqual(readFileSync(list),Buffer.from(csv));
  return r;
}
function replace(s,t,delta=0) {
  assert.ok(a.includes(s));
  return a.replace(s,t).replace("UNT+16+","UNT+"+(16+delta)+"+");
}
test("two cartons, mixed and split items with preserved zeros",()=>{
  const r=run(a,manifest);
  assert.equal(r.reconciliation,"passed");
  assert.deepEqual(r.entities,{CT:2});
  assert.deepEqual(r.packages.map(x=>x.id),["001","002","003"]);
  assert.deepEqual(r.totals.map(x=>[x.key,x.actual]),[["SYN-A01/SA:00041/PCE","18"],["SYN-A01/SA:00052/PCE","3"]]);
  assert.deepEqual(r.totals[0].rows.map(s=>s.segment),[10,16]);
  assert.equal(r.lines.length,3);
});
test("nested pallets, exact fractional quantity and distinct units",()=>{
  const r=run(b,load("pallet.csv"));
  assert.deepEqual(r.entities,{PX:2,CT:3});
  assert.deepEqual(r.totals.map(x=>x.actual),["4.5","6"]);
});
test("decimal comma selected by UNA",()=>{
  const r=run(b.replace(":+.",":+,").replaceAll(/(\d)\./g,"$1,"),load("pallet.csv"));
  assert.equal(r.totals[0].actual,"4.5");
});
test("CRLF spans slice the original bytes",()=>{
  const raw=a.replaceAll("\n","\r\n"), r=run(raw);
  const s=r.lines[0].qty;
  assert.equal(raw.slice(s.start,s.end),"QTY+12:11:PCE'");
  assert.equal(s.segment,10);
  assert.equal(r.reconciliation,"not_requested");
});
test("different schemes never merge",()=>assert.equal(run(a.replace("00041:SA","00041:BP")).totals.length,3));
test("custom element delimiter and UNOB",()=>assert.equal(run(a.replaceAll("+","*").replace("UNOA","UNOB")).lines.length,3));
test("explicitly absent optional UNA",()=>assert.equal(run(a.slice(a.indexOf("UNB"))).messages,1));
test("zero padding in counts and quantities",()=>{
  const r=run(a.replace("12:11","12:0011").replace("PAC+2","PAC+02"),manifest);
  assert.equal(r.lines[0].raw_quantity,"0011");
});
const bad=[
 ["bad UNT",a.replace("UNT+16","UNT+17"),"E_MESSAGE_COUNT","failed"],
 ["bad UNZ",a.replace("UNZ+1","UNZ+2"),"E_INTERCHANGE_COUNT","failed"],
 ["bad reference",a.replace("16+MSG-A","16+MSG-B"),"E_MESSAGE_REFERENCE","failed"],
 ["second message",a.replace("UNZ+1", "UNH+B+ORDERS:D:96A:UN'UNT+2+B'UNZ+2"),"MESSAGE_SCOPE"],
 ["unsupported syntax",a.replace("UNOA","UNOC"),"S_CHARSET_UNSUPPORTED"],
 ["version",a.replace("96A","01B"),"MESSAGE_TYPE"],
 ["orphan",a.replace("002+001","002+099"),"CPS_ORPHAN","failed"],
 ["self parent",a.replace("002+001","002+002"),"CPS_CYCLE","failed"],
 ["two node cycle",a.replace("002+001","002+003").replace("003+001","003+002"),"CPS_CYCLE","failed"],
 ["duplicate",a.replace("003+001","002+001"),"CPS_DUPLICATE","failed"],
 ["conflict",a.replace("003+001","002+002"),"CPS_CONFLICT","failed"],
 ["forward",a.replace("002+001","002+003").replace("PAC+2","PAC+1"),"CPS_FORWARD"],
 ["second root",a.replace("003+001","003"),"ROOT_SCOPE"],
 ["bad root count",a.replace("PAC+2","PAC+3"),"ROOT_COUNT","failed"],
 ["bad root type",a.replace("2++CT","2++PX"),"ROOT_TYPE","failed"],
 ["zero packages",a.replace("PAC+2","PAC+0"),"PAC_COUNT","failed"],
 ["unrecognized packaging",a.replace("++CT","++XX"),"PAC_TYPE"],
 ["multiple physical units",a.replace("PAC+1","PAC+3"),"ENTITY_COUNT"],
 ["missing PAC",replace("PAC+1++CT'","",-1),"PAC_MISSING"],
 ["package quantity",replace("LIN+1","QTY+12:88:PCE'LIN+1",1),"PAC_QTY"],
 ["repeated PAC",replace("LIN+1","PAC+1++CT'LIN+1",1),"PAC_REPEAT"],
 ["nonleaf line",replace("CPS+002","LIN+9++A:SA'QTY+12:1:PCE'CPS+002",2),"NONLEAF_LIN"],
 ["no CPS",replace("CPS+001'","",-1),"NO_CPS"],
 ["duplicate line",a.replace("LIN+2","LIN+1"),"LIN_REPEAT","unknown"],
 ["missing quantity",replace("QTY+12:11:PCE'","",-1),"QTY_MISSING","unknown"],
 ["repeated quantity",replace("LIN+2","QTY+12:8:PCE'LIN+2",1),"QTY_REPEAT","unknown"],
 ["unknown component",a.replace("00041:SA","00041:SA:FOO"),"LIN_FIELDS"],
 ["unknown unit",a.replace("PCE","XYZ"),"QTY_UNIT"],
 ["missing unit",a.replace(":PCE",""),"QTY_UNIT"],
 ["fractional pieces",a.replace(":11:",":1.5:"),"QTY_PIECES"],
 ...["11","21","52","59"].map(q=>["qualifier "+q,a.replace("QTY+12","QTY+"+q),"QTY_QUALIFIER"]),
 ...["DGS","SGP","LOC","PCI","ZZZ"].map(t=>[t+" interrupts LIN",replace("QTY+12",t+"+1'QTY+12",1),"SEGMENT_SCOPE"]),
 ...["0","-1","1,5","1.2345","1E3","9999999999999999"].map(n=>["bad number "+n,a.replace(":11:",":"+n+":"),"QTY_NUMBER"]),
 ["sum overflow",replace("LIN+1",Array.from({length:10},(_,i)=>"LIN+"+(i+10)+"++X:SA'QTY+12:999999999999999:PCE'").join("")+"LIN+1",20),"SUM_OVERFLOW"]
];
for (const [label,edi,code,status="unsupported"] of bad) test(label,()=>{
  const r=run(edi,manifest,status);
  assert.equal(r.issues[0].code,code);
  assert.equal(r.reconciliation,"not_checked");
  assert.deepEqual(r.totals,[]);
  assert.ok(r.issues[0].source.end<=edi.length);
});
test("parse failure cannot pass through",()=>{
  const r=run(a.trim().slice(0,-1),manifest,"failed");
  assert.equal(r.syntax,"failed");
  assert.equal(r.business,"not_checked");
});
test("short, excess and missing",()=>{
  const r=run(a,load("discrepancy.csv"),"failed");
  assert.deepEqual(r.issues.map(x=>x.code),["SHORT","OVER","MISSING"]);
  assert.equal(r.issues[2].row,4);
  assert.equal(r.issues[2].source,undefined);
});
test("unlisted item",()=>assert.equal(run(a.replace("00052","00062"),manifest,"failed").issues[0].code,"UNLISTED"));
for(const [csv,code,status] of [
  ["","CSV_HEADER","unsupported"],
  [manifest.replace("PCE,18","PCE,18,extra"),"CSV_FIELDS","unsupported"],
  [manifest.replace("SYN-A01","WRONG"),"CSV_SHIPMENT","unknown"],
  [manifest+"SYN-A01,SA,00052,PCE,1\n","CSV_DUPLICATE","unknown"],
  [manifest.replace(",18",",0"),"CSV_QUANTITY","unsupported"]
]) test(code,()=>assert.equal(run(a,csv,status).issues[0].code,code));
test("stable CLI and library results",()=>{
 const raw=new TextEncoder().encode(a);
 assert.equal(check(raw,manifest,true,"json"),JSON.stringify(run(a,manifest)));
 assert.deepEqual(raw,new TextEncoder().encode(a));
});
test("conservation property across 17 distinct splits",()=>{
 for(let n=1;n<18;n++){
  const s=a.replace(":11:",":"+n+":").replace(":7:PCE'\nUNT",":"+(18-n)+":PCE'\nUNT");
  const r=JSON.parse(check(new TextEncoder().encode(s),manifest,true,"json"));
  assert.equal(r.reconciliation,"passed");
 }
});
test("human reports",()=>{
 assert.match(invoke(["--zh","examples/split.edi","examples/discrepancy.csv"]).stdout,/缺发/);
 assert.match(invoke(["--en","examples/split.edi"]).stdout,/Shipment/);
});
test("invalid file and usage never emit bogus JSON",()=>{
 for(const [args,code] of [[["--json","examples/no-file"],3],[["--json"],64]]){
  const p=invoke(args); assert.equal(p.status,code); assert.equal(p.stdout,"");
 }
});

test("extra UNB data is out of scope",()=>assert.equal(run(a.replace("DL-A01'","DL-A01+X'"),manifest,"unsupported").issues[0].code,"UNB_SCOPE"));
test("invalid second leaf cannot expose partial data",()=>{
 const r=run(a.replace("12:7:PCE","12:7:XX"),manifest,"unsupported");
 assert.deepEqual(r.lines,[]); assert.deepEqual(r.entities,{});
});
test("manifest unit mismatch is never a subtraction across units",()=>{
 const r=run(a,manifest.replace("PCE,18","KGM,18"),"failed");
 assert.deepEqual(r.issues.map(x=>x.code),["UNLISTED","MISSING"]);
});
test("network APIs absent from CLI and generated module",()=>{
 for(const file of ["bin/dispatchlens.mjs","dist/validator.js"]){
  assert.doesNotMatch(readFileSync(file,"utf8"),/fetch\s*\(|WebSocket|XMLHttpRequest|node:(net|http|https|tls|dgram|dns|child_process)/);
 }
});
test("budget violation is an operational error",()=>{
 writeFileSync(tmp+"/large",Buffer.alloc(1048577));
 const p=invoke(["--json",tmp+"/large"]);
 assert.equal(p.status,3); assert.equal(p.stdout,""); assert.match(p.stderr,/SIZE_LIMIT/);
});
test("upstream envelope diagnostics saturation propagates to top-level flag",()=>{
 const r=run(a.replace("UNH+", "ZZZ+1'".repeat(65)+"UNH+"),manifest,"failed");
 assert.equal(r.issues.length,40);
 assert.equal(r.issues.at(-1).code,"R_DIAGNOSTICS");
 assert.equal(r.truncated,true);
 assert.equal(r.envelope,"failed");
 assert.equal(r.business,"not_checked");
});
test("signed deltas, CSV row and direct source references",()=>{
 const r=run(a,load("discrepancy.csv"),"failed");
 assert.deepEqual(r.totals.map(t=>t.delta),["-2","+1","-1.25"]);
 assert.deepEqual(r.totals.map(t=>t.csv_row),[2,3,4]);
 assert.equal(r.segments.length,18);
 for(const s of r.lines) assert.deepEqual(r.segments[s.qty.segment-1],s.qty);
});
test("no subtraction for an unlisted key",()=>{
 const r=run(a.replace("00041","00111"),manifest,"failed");
 assert.equal(r.totals[0].delta,undefined);
 assert.equal(r.totals[0].csv_row,undefined);
});
test("root count classroom exercise",()=>{
 const r=run(load("root-count.edi"),load("pallet.csv"),"failed");
 assert.equal(r.issues[0].code,"ROOT_COUNT");
 assert.equal(r.issues[0].source.segment,6);
 assert.equal(r.reconciliation,"not_checked");
});
for(const [value,code,fragment] of [
 ["ABC:XYZ","UNB_DATE","ABC"],["26:09","UNB_DATE","26"],["261227:09","UNB_TIME","09"],
 ["261227:A112","UNB_TIME","A112"],["261227:2360","UNB_TIME","2360"],["261227:2400","UNB_TIME","2400"]
]) test("UNB "+value,()=>{
 const s=a.replace("261227:1100",value),r=run(s,manifest,"failed");
 assert.equal(r.envelope,"failed"); assert.equal(r.business,"not_checked");
 assert.equal(r.reconciliation,"not_checked"); assert.equal(r.issues[0].code,code);
 const loc=r.issues[0].source; assert.equal(s.slice(loc.start,loc.end),fragment);
});
for(const id of ["DEMOSELLER","DEMOBUYER"]) test("UNB party 35/36 "+id,()=>{
 run(a.replace(id,"Z".repeat(35)),manifest);
 const r=run(a.replace(id,"Z".repeat(36)),manifest,"failed");
 assert.equal(r.issues[0].code,"UNB_PARTY_LENGTH");
 assert.equal(r.envelope,"failed");
});
test("require DTM",()=>assert.equal(run(replace("DTM+137:20261227:102'","",-1),manifest,"failed").issues[0].code,"DTM_MISSING"));
test("DTM 137, leap days and invalid dates",()=>{
 for(const d of ["20000229","20240229","20261231"]) run(a.replace("20261227",d),manifest);
 for(const d of ["19000229","20260229","20260431","20260012","20261312","00000101","20260500","0123"])
  assert.equal(run(a.replace("20261227",d),manifest,"failed").issues[0].code,"DTM_DATE");
});
test("line leading zeros cannot bypass duplicate check",()=>{
 const r=run(a.replace("LIN+2","LIN+01"),manifest,"unknown");
 assert.equal(r.issues[0].code,"LIN_REPEAT");
});
for(const [tag,code] of [
 ["ZZZ+"+"A".repeat(4092)+"'","R_SEGMENT_BYTES"],
 ["ZZZ"+"+A".repeat(33)+"'","R_ELEMENTS"],
 ["ZZZ+A"+":A".repeat(16)+"'","R_COMPONENTS"]
]) test("parser budget "+code,()=>{
 const r=run(replace("LIN+1",tag+"LIN+1",1),manifest,"unsupported");
 assert.equal(r.issues[0].code,code);assert.equal(r.business,"not_checked");
});
test("exact signed delta beyond JS safe integer in scaled domain",()=>{
 const x=a.replace("12:11:PCE","12:900719925474099:PCE");
 const r=run(x,manifest.replace(",18",",900719925474105"),"failed");
 assert.equal(r.totals[0].delta,"+1");
});
