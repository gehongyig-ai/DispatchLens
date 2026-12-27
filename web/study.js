// Optional worksheet UI: no semantic grading in JS. It invokes the independent
// MoonBit module only after the learner explicitly submits their own evidence.
let studyReport=null,studyJSON='',studySubmitted=null,studyPick=null,studyCounter=0;
const studyLabels=new Map();
const sb=(zh,en,fn,cls='')=>{const n=action(t(zh,en),fn,cls);n.type='button';studyLabels.set(n,[zh,en]);return n};
const sl=(tag,zh,en,cls='')=>{const n=make(tag,t(zh,en),cls);studyLabels.set(n,[zh,en]);return n};
const studyRows=()=>[...$('studyRows').children];
const fieldOf=(row,name)=>row.querySelector(`[data-field="${name}"]`);
function studyNote(zh='',en=''){
 const feedback=$('studyFeedback');studyLabels.set(feedback,[zh,en]);feedback.textContent=t(zh,en);
}
$('studyDetails').addEventListener('input',()=>studyNote());
$('studyDetails').addEventListener('change',()=>studyNote());
function studySelect(options){const n=make('select');for(const [v,z,e] of options){const o=sl('option',z,e);o.value=v;n.append(o)}return n}
function studyField(row,name,z,e,{select=null,placeholder='',max=120,decimal=false}={}){
  const label=make('label');const text=sl('span',z,e);const n=select?studySelect(select):make('input');
  if(!select){n.type='text';n.autocomplete='off';n.placeholder=placeholder;n.maxLength=max;if(decimal)n.inputMode='decimal'}
  n.dataset.field=name;label.append(text,n);row.querySelector('.study-grid').append(label);return n;
}
const studyOutcomes=[['','请选择…','Select…'],['MATCH','相符','Match'],['SHORT','缺发','Short'],['OVER','超发','Over'],['MISSING','未见','Missing'],['UNLISTED','清册未列','Unlisted'],['OBSERVED','仅报文','Observed']];
function addStudyRow(kind){
 if(studyRows().length>=20){studyNote('一次最多练习20项。','Up to 20 items per exercise.');return}
 if(kind==='block'&&studyRows().some(r=>r.dataset.kind==='block')){studyNote('本练习只记录一个阻塞问题。','Record one blocking issue.');return}
 studyNote();
 const row=make('section','','study-row');row.dataset.kind=kind;row.dataset.index=String(++studyCounter);
 const title=make('div','','study-rowhead');title.append(sl('strong',kind==='item'?'商品预判':kind==='entity'?'包装数量':'阻塞问题',kind==='item'?'Item claim':kind==='entity'?'Packing count':'Blocking issue'),sb('移除','Remove',()=>{if(studyPick===row)endStudyPick(false);row.remove();studyNote();studyDraw()},'study-remove'));
 row.append(title,make('div','','study-grid'));$('studyRows').append(row);
 if(kind==='item'){
   studyField(row,'scheme','类型','Scheme',{select:[['SA','SA','SA'],['BP','BP','BP'],['EN','EN','EN']]});
   studyField(row,'item','商品号','Item',{placeholder:'00041',max:35});
   studyField(row,'unit','单位','Unit',{select:[['PCE','PCE 件','PCE'],['KGM','KGM 千克','KGM']]});
   studyField(row,'advised','报文实发','Advised',{placeholder:'0.000',decimal:true,max:25});
   const outcome=studyField(row,'outcome','核对结论','Result',{select:studyOutcomes});
   outcome.addEventListener('change',()=>studyAdaptRow(row));
   studyField(row,'delta','差额','Delta',{placeholder:'-2 / +1',decimal:true,max:25});
   studyField(row,'segments','原文段号','EDI segments',{placeholder:'10,16',max:800});
   studyField(row,'row','清册行号','CSV row',{placeholder:'2',max:6});
 } else if(kind==='entity'){
   studyField(row,'type','包装单位','Packing type',{select:[['CT','CT 纸箱','CT cartons'],['PX','PX 托盘','PX pallets']]});
   studyField(row,'count','实体包装数','Physical count',{placeholder:'不含根汇总',max:20,decimal:true});
   studyField(row,'segments','原文段号','EDI segments',{placeholder:'8,14',max:800});
 } else {
   studyField(row,'code','错误码','Issue code',{placeholder:'ROOT_COUNT',max:70});studyField(row,'segments','原文段号','EDI segment',{placeholder:'6',max:6});
 }
 const pick=sb('拾取原文 ↓','Pick source ↓',()=>beginStudyPick(row),'study-pick');pick.setAttribute('aria-pressed','false');row.append(pick);
 studyDraw();return row;
}
function validSegmentText(v){if(!v.trim())return [];const pieces=v.split(/[\s,，]+/).filter(Boolean);if(!pieces.every(x=>/^\d{1,5}$/.test(x)&&Number(x)>0&&Number(x)<=20001))throw Error('segment');return [...new Set(pieces.map(Number))].sort((a,b)=>a-b)}
function setStudySource(row,src){
 const kind=row.dataset.kind;if(src.row){if(kind!=='item'){studyNote('包装与阻塞项仅拾取EDI段。','Packing and blockers use EDI segments only.');return}const field=fieldOf(row,'row');field.value=field.value===String(src.row)?'':String(src.row)}
 else if(src.segment){const field=fieldOf(row,'segments');if(kind==='block')field.value=field.value===String(src.segment)?'':String(src.segment);else{let nums;try{nums=validSegmentText(field.value)}catch{studyNote('请先修正手动段号格式。','Correct the manually entered segment IDs first.');return}field.value=(nums.includes(src.segment)?nums.filter(n=>n!==src.segment):[...nums,src.segment].sort((a,b)=>a-b)).join(',')}}
 studyNote();studyPaint();
}
function studyPickRefs(row){if(!row)return [];let segments=[];try{segments=validSegmentText(fieldOf(row,'segments')?.value??'')}catch{}const list=segments.map(n=>'#'+n);const r=fieldOf(row,'row')?.value;if(r)list.push('CSV '+r);return list}
function studyBeginPreview(){
 if(!bytes||result||studyPreview!==null)return;
 // Imported EDI may have release characters, nonstandard separators or no line
 // breaks. Use only the parser's original spans here, never a business report.
 try{const refs=previewSources(bytes);studyPreview=Array.isArray(refs)?refs:[]}
 catch{studyPreview=[]}
 studyEvidence=src=>{if(!studyPick){studyNote('先点击一项的「拾取原文」。','Choose Pick source on a worksheet row first.');return}setStudySource(studyPick,src)};
}
function beginStudyPick(row){
 if(!bytes||result)return;
 if(studyPick===row){endStudyPick(true);return}
 studyBeginPreview();
 if(row.dataset.kind!=='item'||csv===null)sourceTab='edi';
 else if(!studyPreview?.length)sourceTab='csv';
 studyNote();drawRaw();
 if(!$('raw').querySelector('button')){
   endStudyPick(false);
   studyNote('当前原文无法分段或分行，请检查输入或手填证据编号。','No selectable segments or rows. Check the input or enter the evidence numbers manually.');
   return;
 }
 studyPick=row;studyPaint();
 if(matchMedia('(max-width:820px)').matches){$('evidence').scrollIntoView({block:'start'});const first=$('raw').querySelector('button[tabindex="0"]')??$('raw');first.focus({preventScroll:true})}
 else $('raw').querySelector('button[tabindex="0"]')?.focus({preventScroll:true});
}
function endStudyPick(focus){const old=studyPick;studyPick=null;studyPaint();if(focus&&old?.isConnected){const btn=old.querySelector('.study-pick');btn.focus({preventScroll:true});btn.scrollIntoView({block:'center',inline:'nearest'})}}
studyPaint=()=>{
 for(const row of studyRows()){const b=row.querySelector('.study-pick');press(b,studyPick===row);row.classList.toggle('picking',studyPick===row)}
 $('studyPickBar').hidden=!studyPick||!!result;
 $('studyPickInfo').textContent=studyPick?t('拾取中 · ','Picking · ')+(studyPickRefs(studyPick).join(' · ')||t('点击原文段或行','Select a source segment or row')):'';
 const refs=new Set(studyPickRefs(studyPick));for(const b of $('raw').querySelectorAll('button[data-row],button[data-segment]')){const ref=b.dataset.row?'CSV '+b.dataset.row:'#'+b.dataset.segment;b.classList.toggle('study-picked',!result&&refs.has(ref))}
};
$('studyPickDone').onclick=()=>endStudyPick(true);
$('raw').addEventListener('keydown',e=>{if(e.key==='Escape'&&studyPick){e.preventDefault();endStudyPick(true)}});
$('studyDetails').addEventListener('toggle',()=>{
 if(result)return;
 if($('studyDetails').open&&bytes){studyBeginPreview();if(studyRows().length===0)addStudyRow(sample===3?'block':'item');drawRaw();studyPaint()}
 else {endStudyPick(false);studyPreview=null;studyEvidence=null;drawRaw()}
});
$('showedi').addEventListener('click',()=>studyPaint());$('showcsv').addEventListener('click',()=>studyPaint());
function clearStudyDraft(close=true){
 studyReport=null;studyJSON='';studySubmitted=null;studyPick=null;studyPreview=null;studyEvidence=null;studyCounter=0;$('studyRows').replaceChildren();$('studyShipment').value='';$('studyOverall').value='';$('studyScope').value='practice';studyNote();$('studyResults').hidden=true;$('studyResults').replaceChildren();$('studyPickBar').hidden=true;
 if(close)$('studyDetails').open=false; else if($('studyDetails').open){studyBeginPreview();addStudyRow(sample===3?'block':'item');drawRaw()}
}
// Only a new input or an explicit clear invalidates the learner's draft.
// A folded draft is never handed to the grader by the main check button.
studyReset=()=>clearStudyDraft();
studyBeforeRun=()=>{
 endStudyPick(false);studyPreview=null;studyEvidence=null;studyNote();
 studyReport=null;studyJSON='';
};
$('studyAddItem').onclick=()=>addStudyRow('item');$('studyAddEntity').onclick=()=>addStudyRow('entity');$('studyAddBlock').onclick=()=>addStudyRow('block');$('studyClear').onclick=()=>clearStudyDraft(false);
function normalizedNumber(s,allowNegative=false){const v=s.trim();if(!/^[+-]?\d+(?:\.\d{1,3})?$/.test(v)||v.length>24||(!allowNegative&&v.startsWith('-')))throw Error('number');const [whole,frac='']=v.replace(/^[+-]/,'').split('.');if(BigInt(whole)*1000n+BigInt(frac.padEnd(3,'0'))>9223372036854775807n)throw Error('number');return v}
function collectStudy(){
 const overall=$('studyOverall').value,scope=$('studyScope').value,shipment=$('studyShipment').value.trim();
 if(!overall){$('studyOverall').focus();throw Error('overall')}
 const draft={schema:'dispatchlens-claims/1',scope,overall,entities:[],items:[],blocker:null};
 const seen=new Set();
 for(const row of studyRows()){
  const v=f=>fieldOf(row,f)?.value??'';const focus=f=>fieldOf(row,f)?.focus();const kind=row.dataset.kind;
  let segments;try{segments=validSegmentText(v('segments'))}catch{focus('segments');throw Error('segment')}
  if(kind==='item'){
   if(!/^[A-Z0-9.-]{1,35}$/.test(shipment)){$('studyShipment').focus();throw Error('shipment')}
   if(!/^[A-Z0-9.-]{1,35}$/.test(v('item').trim())){focus('item');throw Error('item')}
   if(!v('outcome')){focus('outcome');throw Error('outcome')}
   const key=`${shipment}/${v('scheme')}:${v('item').trim()}/${v('unit')}`;if(seen.has(key)){focus('item');throw Error('duplicate')}seen.add(key);
   let advised,delta;try{advised=normalizedNumber(v('advised'))}catch{focus('advised');throw Error('number')}
   try{delta=v('delta').trim()?normalizedNumber(v('delta'),true):null}catch{focus('delta');throw Error('number')}
   if(fieldOf(row,'delta').required&&delta===null){focus('delta');throw Error('delta')}
   const raw=v('row').trim();if(raw&&(!/^\d{1,5}$/.test(raw)||Number(raw)<1||Number(raw)>20001)){focus('row');throw Error('row')}
   draft.items.push({key,advised,outcome:v('outcome'),delta,segments,csv_row:raw?Number(raw):null})
  }else if(kind==='entity'){
   const type=v('type');if(seen.has(type)){focus('type');throw Error('duplicate')}seen.add(type);if(!/^\d{1,15}$/.test(v('count').trim())){focus('count');throw Error('number')};draft.entities.push({type,count:v('count').trim(),segments});
  }else{if(!/^[A-Z][A-Z0-9_]{0,69}$/.test(v('code'))||segments.length!==1){focus('code');throw Error('blocker')};draft.blocker={code:v('code'),segment:segments[0]}}
 }
 if(!draft.entities.length&&!draft.items.length&&!draft.blocker)throw Error('empty');
 return draft;
}
const studyErrors={overall:['请选择整单预判。','Choose overall judgement.'],shipment:['按原文BGM填写批次标识。','Enter the BGM shipment ID.'],item:['请输入商品号，保留前导零。','Enter the item ID; preserve leading zeroes.'],outcome:['请选择核对结论。','Choose the result.'],number:['请输入有效的十进制数值，最多三位小数。','Enter an exact decimal with up to three fractional places.'],delta:['请填写差额。','Enter the delta.'],row:['清册行号须为正整数。','CSV row must be a positive integer.'],segment:['段号格式应为正整数，以逗号分隔。','Enter positive segment IDs separated by commas.'],duplicate:['同一商品或包装单位已重复。','Duplicate item or packing unit.'],blocker:['填写错误码及一个原文段号。','Enter an issue code and one EDI segment.'],empty:['至少添加一条预判。','Add at least one claim.']};
function runStudy(){
 if(!bytes||loading||result)return;
 let draft;try{draft=collectStudy()}catch(e){const msg=studyErrors[e.message]??studyErrors.empty;studyNote(...msg);return}
 studySubmitted=JSON.stringify(draft);
 checkAndReview();
}
function checkAndReview(){
 checkNow();
 if(!result){studySubmitted=null;return}
 if(studySubmitted===null)return;
 try{studyJSON=assessWorksheet(rawJSON,studySubmitted);studyReport=JSON.parse(studyJSON)}
 catch{studyReport={error:'UNAVAILABLE'};studyJSON=''}
 studyDraw();
}
$('studyRun').onclick=runStudy;
$('run').onclick=()=>{
 if(!result&&$('studyDetails').open&&studyRows().length)runStudy();
 else checkAndReview();
};
function reviseStudy(){
 studyReport=null;studyJSON='';studySubmitted=null;studyNote();
 rawJSON='';result=null;selected=null;sourceTab='edi';
 $('studyDetails').open=true;studyBeginPreview();draw();
 $('studyDetails').querySelector('summary').focus({preventScroll:true});
 $('studyDetails').scrollIntoView({block:'start'});
}
function reviewDownload(){if(!studyReport||studyReport.error||!studyJSON)return;const url=URL.createObjectURL(new Blob([studyJSON+'\n'],{type:'application/json'}));const link=make('a');link.download='DispatchLens-review.json';link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)}
const gradeNames={exact:['准确','Exact'],partial_evidence:['证据不全','Evidence incomplete'],wrong_evidence:['证据错绑','Wrong evidence'],wrong_value:['判断有误','Wrong value'],missed_discrepancy:['漏报差异','Omitted discrepancy'],unassessed_item:['未核对商品','Item not assessed']};
const misconceptionNames={ROOT_PAC_DOUBLE_COUNT:['可能重复计根汇总','Possible root double-count'],CROSS_UNIT_ADDITION:['可能跨单位相加','Possible mixed units'],PARTIAL_CARTON_OMISSION:['可能漏计分箱','Possible omitted carton'],DELTA_SIGN_REVERSED:['差额方向相反','Delta sign reversed'],MANIFEST_ONLY_MISSED:['漏查清册未见项','Manifest-only item missed'],EVIDENCE_MISMATCH:['证据不匹配','Evidence mismatch']};
function valueSummary(x){if(x==null)return '—';if(typeof x==='string'||typeof x==='number')return words[x]?.[lang]??String(x);if('advised'in x)return `${x.advised} · ${words[x.outcome]?.[lang]??x.outcome} · Δ ${x.delta??'—'}`;if('actual'in x)return `${x.actual} · ${words[x.outcome]?.[lang]??x.outcome} · Δ ${x.delta??'—'}`;if('count'in x)return x.count;if('code'in x)return x.code;return '—'}
function studyAdaptRow(row){
 if(row.dataset.kind!=='item')return;
 const sel=fieldOf(row,'outcome');
 for(const o of sel.options)o.disabled=!!o.value&&(csv===null?o.value!=='OBSERVED':o.value==='OBSERVED');
 if(sel.selectedOptions[0]?.disabled)sel.value='';
 const d=fieldOf(row,'delta'),label=d.parentElement.querySelector('span');
 d.disabled=csv===null||['OBSERVED','UNLISTED'].includes(sel.value);
 if(d.disabled)d.value='';
 d.required=['MATCH','SHORT','OVER','MISSING'].includes(sel.value);
 const names=d.disabled?['差额（不适用）','Delta (not applicable)']:d.required?['差额（必填）','Delta (required)']:['差额','Delta'];
 studyLabels.set(label,names);label.textContent=names[lang];
 const csvRow=fieldOf(row,'row');csvRow.disabled=csv===null;if(csvRow.disabled)csvRow.value='';
}
studyDraw=()=>{
 const scope=$('studyScope');scope.querySelector('[value=reconciliation]').disabled=csv===null;if(csv===null&&scope.value==='reconciliation')scope.value='practice';for(const row of studyRows())studyAdaptRow(row);
 for(const [node,labels] of studyLabels){if(!node.isConnected)studyLabels.delete(node);else node.textContent=labels[lang]}
 const view=$('studyResults');
 const hasDraft=studyRows().length>0||$('studyShipment').value||$('studyOverall').value;
 view.hidden=!result||!(studyReport||hasDraft);view.replaceChildren();if(view.hidden)return;
 const head=make('div','','study-resulthead');
 const title=make('h3',studyReport?t('预判复盘','Worksheet review'):t('底稿已保留，尚未提交','Draft retained, not submitted'));
 title.id='studyResultTitle';head.append(title);
 if(!studyReport){head.append(sb('继续填写','Resume draft',reviseStudy));view.append(head);return}
 head.append(sb('修改重测','Revise',reviseStudy));
 if(!studyReport.error)head.append(sb('导出底稿','Export review',reviewDownload));
 view.append(head);
 if(studyReport.error==='UNAVAILABLE'){view.append(make('p',t('复盘未完成，底稿已保留。请重试。','Review could not finish. Your draft is retained. Please retry.')));return}
 if(studyReport.error){const label=studyReport.error==='REPORT_INTEGRITY'?t('原核验报告一致性检查未通过，不能确认复盘结果。请重新导入原始单证并核验。','Source report consistency check failed. Reload the original files and run the check again.'):t('底稿格式有误，请修改重测。','Invalid worksheet format. Revise and retry.');view.append(make('p',label));return}
 const verdict=studyReport.verdict;const vnames={verified:['完整差异核对通过','All discrepancy claims verified'],verified_subset:['已声明练习项通过','Selected practice items verified'],needs_correction:['需要复盘','Review needed'],not_assessable:['本报文无法完整评估','Cannot fully assess this message']};const exact=studyReport.checks.filter(g=>g.grade==='exact').length;
 if(verdict==='not_assessable'){
   const reason=result.truncated?t('诊断已截断，不能评分。','Diagnostics were truncated.'):
     result.business!=='passed'?t('先排除报文阻塞问题，再核对数量。','Resolve the blocking issue before checking quantities.'):
     ['unknown','unsupported'].includes(result.reconciliation)?t('请先检查清册格式和批次。','Check the manifest format and shipment ID.'):
     studyRows().some(r=>r.dataset.kind==='entity'&&!Object.hasOwn(result.entities,fieldOf(r,'type').value))?t('报文没有该类实体包装，无法用 PAC 段取证。','No physical PAC of the claimed type is present.'):
     t('请检查是否已提供清册、选择正确的核对范围并符合底稿上限。','Check the manifest, review scope and worksheet limits.');
   view.append(make('p',t('无法评分。','Not assessable. ')+reason,'study-verdict not_assessable'));
 }else view.append(make('p',t(...(vnames[verdict]??['待核对','Review']))+` · ${exact}/${studyReport.checks.length} `+t('项准确',' exact'),`study-verdict ${verdict}`));
 const list=make('details','','study-review-list');list.open=verdict==='needs_correction'&&matchMedia('(max-width:820px)').matches;const sum=make('summary',t('逐项复盘与原文证据','Detailed review and evidence'));list.append(sum);
 const hints=make('div','','study-hints');const causes=[...new Set(studyReport.checks.map(g=>g.misconception).filter(Boolean))];
 for(const cause of causes){const label=misconceptionNames[cause]??[cause,cause];const b=sb(...label,()=>{list.open=true;const row=[...list.querySelectorAll('.study-grade')].find(g=>g.dataset.cause===cause);if(row){row.focus({preventScroll:true});row.scrollIntoView({block:'nearest'})}},'study-hint');hints.append(b)}
 if(hints.childElementCount)view.append(hints);
 for(const g of studyReport.checks){const row=make('article','','study-grade');row.tabIndex=-1;if(g.misconception)row.dataset.cause=g.misconception;const title=make('div','','study-grade-title');const target=g.target==='overall'?t('整单结论','Overall'):g.target==='blocker'?t('阻塞问题','Blocking issue'):g.target.startsWith('entities:')?g.target.replace('entities:',t('包装 ','Packing ')):g.target.replace('item:','');title.append(make('strong',target),make('span',gradeNames[g.grade]?.[lang]??g.grade,g.grade==='exact'?'study-correct':'study-wrong'));row.append(title,make('p',t('我的判断：','My claim: ')+valueSummary(g.claimed)+'   '+t('正确依据：','Reference: ')+valueSummary(g.expected)));
 if(g.misconception)row.append(make('b',misconceptionNames[g.misconception]?.[lang]??g.misconception,'study-wrong'));row.append(make('p',g[lang?'en':'zh']??''));
 const refs=make('div','','tags');for(const n of g.expected_segments??[]){const span=result.segments.find(s=>s.segment===n);if(span)refs.append(pointer(span))}if(g.expected_csv_row)refs.append(pointer({row:g.expected_csv_row}));row.append(refs);list.append(row)}
 view.append(list);
};
