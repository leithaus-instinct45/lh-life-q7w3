/* Leithaus: entry points from iOS Shortcuts.
   Fragment only, so it works on a static host with no rewrites and can never 404:
     #add/note/<text>
     #add/task/<text>
     #add/expense/<text>
     #add/content/<text>            and optional  &url=<link>
   Each one opens the right screen with the field filled in. Nothing is saved
   until he taps the save button in the app. */
(function(){
const D=function(s){try{return decodeURIComponent(String(s==null?'':s).replace(/\+/g,' '))}catch(e){return String(s==null?'':s)}};
const SCREEN={note:'notes',task:'tasks',expense:'money',content:'content'};
const ARD='٠١٢٣٤٥٦٧٨٩';
let PENDING=null,busy=false;

function parse(){
 const raw=String(location.hash||'');
 if(raw.length<4)return null;
 const parts=raw.slice(1).split('&');
 const m=String(parts[0]||'').match(/^add\/(note|task|expense|content)(?:\/([\s\S]*))?$/);
 if(!m)return null;
 const q={};
 parts.slice(1).forEach(function(p){const i=p.indexOf('=');if(i>0)q[p.slice(0,i)]=D(p.slice(i+1))});
 return {type:m[1],text:D(m[2]||''),url:q.url||q.u||''};
}
function dropHash(){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){try{location.hash=''}catch(_){}}}
function enDigits(t){return String(t==null?'':t).replace(/[٠-٩]/g,function(c){return String(ARD.indexOf(c))})}
function amountOf(t){
 const s=enDigits(t).replace(/[٬\s]/g,'').replace(/،/g,',');
 const m=s.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:[.,]\d{1,2})?/);
 if(!m)return null;
 const v=Number(m[0].replace(/,/g,''));
 return isFinite(v)&&v>0?v:null;
}
function labelOf(t){
 const s=enDigits(t).replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:[.,]\d{1,2})?/,' ')
  .replace(/^[\s،,.\-]+|[\s،,.\-]+$/g,'').replace(/\s+/g,' ');
 return s;
}
function openNote(text,url){
 if(typeof window.lhNoteNew!=='function')return false;
 window.lhNoteNew(url?(text?text+'\n'+url:url):text);
 return true;
}
function openTask(text){
 if(typeof sheet!=='function'||typeof ins!=='function')return false;
 const p=(typeof window.lhParseTask==='function'&&window.lhParseTask(text))||{};
 const AREAS=[['life','حياة'],['work','شغل'],['content','محتوى'],['study','دراسة'],['worship','عبادة']];
 sheet('مهمة جديدة',[
  {name:'title',label:'المهمة',req:1,val:(p.title||String(text==null?'':text))},
  {name:'area',label:'المجال',type:'select',opts:AREAS},
  {name:'due_date',label:'الموعد',type:'date',val:(p.due_date||today())},
  {name:'notes',label:'وصف'}
 ],async function(o){
  o.position=0;
  if(p.due_time)o.due_time=p.due_time;
  if(p.priority)o.priority=p.priority;
  if(p.repeat_rule)o.repeat_rule=p.repeat_rule;
  await ins('tasks',o);
  if(window.lhTasksReload)window.lhTasksReload();
 });
 const a=document.querySelector('#sf select[name="area"]');
 if(a)a.value=p.area||'life';
 return true;
}
function openExpense(text){
 if(typeof sheet!=='function'||typeof ins!=='function')return false;
 const amt=amountOf(text);
 const lab=labelOf(text)||String(text||'').trim();
 sheet('حركة جديدة',[
  {name:'kind',label:'النوع',type:'select',opts:[['income','دخل'],['expense','مصروف'],['receivable','مستحق']]},
  {name:'amount',label:'المبلغ (ج)',type:'number',step:'0.01',req:1,val:amt==null?'':amt},
  {name:'label',label:'البيان',val:lab}
 ],async function(o){
  o.amount=Number(o.amount);
  await ins('money_entries',o);
  if(typeof money==='function'){try{money()}catch(e){}}
 });
 const sel=document.querySelector('#sf select[name="kind"]');
 if(sel)sel.value='expense';
 return true;
}
function openContent(text,url){
 if(typeof sheet!=='function'||typeof ins!=='function')return false;
 sheet('محتوى جديد',[
  {name:'title',label:'العنوان',req:1,val:text},
  {name:'channel',label:'القناة',type:'select',opts:[['Instagram','Instagram'],['Facebook','Facebook'],['LinkedIn','LinkedIn'],['TikTok','TikTok']]},
  {name:'status',label:'الحالة',type:'select',opts:[['idea','فكرة'],['draft','مسودة'],['ready','جاهز'],['posted','اتنشر']]},
  {name:'publish_on',label:'تاريخ النشر',type:'date'},
  {name:'notes',label:'الرابط أو ملاحظة',val:url||''}
 ],async function(o){
  if(!o.publish_on)delete o.publish_on;
  await ins('content_items',o);
  if(typeof cItems==='function'){try{cItems()}catch(e){}}
 });
 return true;
}
/* empty-text route: open the sheet with an empty field, cursor in it and ready */
function focusField(type,text){
 if(String(text==null?'':text).trim())return;
 function pick(){
  let el=null;
  if(type==='note'){const ws=document.querySelectorAll('.nwrap');const w=ws[ws.length-1];el=w?w.querySelector('.nbd'):null}
  else if(type==='expense'){el=document.querySelector('#sf input[name="amount"]')}
  else{el=document.querySelector('#sf input[name="title"]')}
  if(!el)return;
  try{el.focus();if(el.setSelectionRange){try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}}catch(e){}
 }
 setTimeout(pick,220);setTimeout(pick,750);
}
function apply(r){
 let ok=false;
 if(r.type==='note')ok=openNote(r.text,r.url);
 else if(r.type==='task')ok=openTask(r.text);
 else if(r.type==='expense')ok=openExpense(r.text);
 else if(r.type==='content')ok=openContent(r.text,r.url);
 if(ok)focusField(r.type,r.text);
 return ok;
}
function handle(){
 if(!PENDING||busy)return;
 if(typeof S==='undefined'||!S)return;
 busy=true;
 const r=PENDING;
 if(typeof go==='function'){try{go(SCREEN[r.type]||'daily')}catch(e){}}
 let n=0;
 const t=setInterval(function(){
  n++;
  let ok=false;
  try{ok=apply(r)}catch(e){ok=false}
  if(ok||n>20){clearInterval(t);if(ok){PENDING=null;try{sessionStorage.removeItem('lhPend')}catch(e){}}busy=false}
 },150);
}
function pick(){
 const r=parse();
 if(!r)return;
 PENDING=r;
 try{sessionStorage.setItem('lhPend',JSON.stringify({type:r.type,text:r.text,url:r.url,at:Date.now()}))}catch(e){}
 dropHash();
 handle();
}
/* a version update can reload the page under us; finish a route that never landed */
function resume(){
 try{
  const s=sessionStorage.getItem('lhPend');
  if(!s)return;
  const r=JSON.parse(s);
  if(!r||!SCREEN[r.type]||!(Date.now()-(r.at||0)<60000)){sessionStorage.removeItem('lhPend');return}
  PENDING={type:r.type,text:String(r.text==null?'':r.text),url:String(r.url==null?'':r.url)};
  handle();
 }catch(e){}
}
window.lhShortcut=function(type,text,url){
 if(!SCREEN[type])return false;
 PENDING={type:type,text:String(text==null?'':text),url:String(url==null?'':url)};
 handle();
 return true;
};
window.addEventListener('hashchange',pick);
window.addEventListener('pageshow',function(){if(parse())pick()});
document.addEventListener('visibilitychange',function(){if(document.hidden)return;if(parse())pick();else handle()});
setInterval(function(){if(PENDING)handle()},900);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){if(parse())pick();else resume()});
else{if(parse())pick();else resume()}
})();
