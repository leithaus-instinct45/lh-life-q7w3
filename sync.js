/* Leithaus offline-first data layer: local replica + outbox, syncs with Supabase */
(function(){
const BASE=['tasks','habits','habit_logs','prayer_log','water_log','health_log','notes','clients','content_items','money_entries','learning_items','settings','adhkar_log','custom_adhkar','links','events','journal_days','day_reasons','categories','task_activity','time_logs','subscriptions'];
let LASTERR='';const T={},LOADED={};let OB=[],wv=0,flushing=false,pulling=false,lastSync=0,failed=[];
const RESERVED=['select','order','limit','offset','on_conflict'];
/* ---- IndexedDB kv ---- */
let idb=null;
const idbReady=new Promise(res=>{try{const r=indexedDB.open('lh-sync',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{idb=r.result;res()};r.onerror=()=>res()}catch(e){res()}});
function kvGet(k){return new Promise(res=>{if(!idb)return res(null);try{const q=idb.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result??null);q.onerror=()=>res(null)}catch(e){res(null)}})}
const pend={};function kvSet(k,v){if(!idb)return;clearTimeout(pend[k]);pend[k]=setTimeout(()=>{try{idb.transaction('kv','readwrite').objectStore('kv').put(v,k)}catch(e){}},50)}
function who(){try{return (JSON.parse(localStorage.getItem('lhSess'))||{}).email||''}catch(e){return ''}}
const ready=(async()=>{await idbReady;const owner=await kvGet('owner');if(owner&&owner!==who()){/* different user: wipe */for(const t of BASE)kvSet('t:'+t,[]);kvSet('ob',[]);}
 else{OB=(await kvGet('ob'))||[];failed=(await kvGet('failed'))||[];for(const t of BASE){T[t]=(await kvGet('t:'+t))||[];LOADED[t]=1}}
 for(const t of BASE)if(!T[t])T[t]=[];kvSet('owner',who());lastSync=(await kvGet('last'))||0;badge()})();
function saveT(t){kvSet('t:'+t,T[t])}function saveOB(){kvSet('ob',OB);kvSet('failed',failed);badge()}
/* ---- query engine ---- */
const isTs=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT/.test(v);
function cmp(a,b){if(isTs(a)&&isTs(b)){return Date.parse(a)-Date.parse(b)}const na=Number(a),nb=Number(b);if(a!==''&&b!==''&&!isNaN(na)&&!isNaN(nb))return na-nb;return String(a)<String(b)?-1:String(a)>String(b)?1:0}
function pass(row,col,spec){const i=spec.indexOf('.');const op=spec.slice(0,i),val=decodeURIComponent(spec.slice(i+1));const v=row[col];
 if(val==='null'){return op==='eq'?v==null:op==='neq'?v!=null:true}
 if(v==null)return op==='neq';
 if(op==='eq')return typeof v==='boolean'?String(v)===val:cmp(v,val)===0;
 if(op==='neq')return typeof v==='boolean'?String(v)!==val:cmp(v,val)!==0;
 if(op==='gt')return cmp(v,val)>0;if(op==='gte')return cmp(v,val)>=0;if(op==='lt')return cmp(v,val)<0;if(op==='lte')return cmp(v,val)<=0;return true}
function parse(path){const [t,q]=path.split('?');const p={};(q||'').split('&').filter(Boolean).forEach(s=>{const i=s.indexOf('=');p[s.slice(0,i)]=s.slice(i+1)});return {t,p}}
function query(t,p){let r=(T[t]||[]).filter(row=>Object.keys(p).every(k=>RESERVED.includes(k)||pass(row,k,p[k])));
 if(p.order){const ks=p.order.split(',').map(s=>{const a=s.split('.');return {c:a[0],d:a[1]==='desc'?-1:1,nl:a.includes('nullsfirst')?-1:a.includes('nullslast')?1:(a[1]==='desc'?-1:1)}});
  r=r.slice().sort((x,y)=>{for(const k of ks){const a=x[k.c],b=y[k.c];if(a==null&&b==null)continue;if(a==null)return k.nl;if(b==null)return -k.nl;const c=cmp(a,b);if(c)return c*k.d}return 0})}
 if(p.limit)r=r.slice(0,Number(p.limit));
 if(p.select&&p.select!=='*'){const cols=p.select.split(',');r=r.map(x=>{const o={};cols.forEach(c=>o[c]=x[c]);return o})}
 else r=r.map(x=>Object.assign({},x));return r}
/* ---- writes ---- */
const uid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16)});
const nowIso=()=>new Date().toISOString();
const DEF={tasks:['created_at'],clients:['created_at'],habits:['created_at'],custom_adhkar:['created_at'],water_log:['logged_at']};
function withDef(t,b){const o=Object.assign({},b);(DEF[t]||[]).forEach(c=>{if(o[c]==null)o[c]=nowIso()});return o}
function find(t,id){return (T[t]||(T[t]=[])).find(x=>x.id===id)}
function queueMerge(t,id,body){const op=OB.find(o=>o.t===t&&o.lid===id&&(o.op==='insert'||o.op==='upsert'));if(op){Object.assign(op.body,body);return true}return false}
function write(method,path,body,extra){const {t,p}=parse(path);if(!T[t])T[t]=[];wv++;
 if(method==='POST'){const rows=Array.isArray(body)?body:[body];const out=[];
  for(const b0 of rows){const b=withDef(t,b0);
   if(p.on_conflict){const keys=p.on_conflict.split(',').filter(k=>k!=='user_id');const ex=T[t].find(r=>keys.every(k=>String(r[k])===String(b[k])));
    if(ex){Object.assign(ex,b);if(!queueMerge(t,ex.id,b))OB.push({t,op:'upsert',oc:p.on_conflict,body:Object.assign({},b),lid:ex.id,at:Date.now()});out.push(ex)}
    else{const id=uid();const row=Object.assign({id,created_at:nowIso()},b);T[t].push(row);OB.push({t,op:'upsert',oc:p.on_conflict,body:Object.assign({},b),lid:id,at:Date.now()});out.push(row)}}
   else{const id=b.id||uid();const row=Object.assign({created_at:nowIso()},b,{id});T[t].push(row);OB.push({t,op:'insert',body:Object.assign({},b,{id}),lid:id,at:Date.now()});out.push(row)}}
  saveT(t);saveOB();kick();return out.map(x=>Object.assign({},x))}
 const m=/id=eq\.(.+)$/.exec(p.id?'id='+p.id:'');let ids=[];
 if(m){ids=[decodeURIComponent(m[1])]}
 else{const skip={select:1,on_conflict:1,order:1,limit:1,offset:1,columns:1};const eqs={};let ok=true,any=false;
  Object.keys(p).forEach(function(k){if(skip[k])return;any=true;const mm=/^eq\.(.*)$/.exec(String(p[k]));if(mm)eqs[k]=decodeURIComponent(mm[1]);else ok=false});
  if(!ok||!any)throw new Error('unsupported local write');
  ids=(T[t]||[]).filter(function(r){return Object.keys(eqs).every(function(k){return String(r[k])===String(eqs[k])})}).map(function(r){return r.id});
  if(!ids.length)return[]}
 if(method==='PATCH'){const out=[];ids.forEach(function(id){const row=find(t,id);if(row)Object.assign(row,body);if(!queueMerge(t,id,body))OB.push({t,op:'patch',id,body:Object.assign({},body),at:Date.now()});if(row)out.push(Object.assign({},row))});saveT(t);saveOB();kick();return out}
 if(method==='DELETE'){ids.forEach(function(id){T[t]=T[t].filter(x=>x.id!==id);const had=OB.some(o=>o.t===t&&o.lid===id&&(o.op==='insert'));OB=OB.filter(o=>!(o.t===t&&(o.lid===id||o.id===id)&&o.op!=='delete'));if(!had)OB.push({t,op:'delete',id,at:Date.now()})});saveT(t);saveOB();kick();return[]}
 throw new Error('unsupported method')}
/* ---- network ---- */
async function net(method,path,body,prefer){const tk=await token();const r=await fetch(SB+'/rest/v1/'+path,{method,headers:{apikey:KEY,Authorization:'Bearer '+tk,'Content-Type':'application/json',Prefer:prefer||'return=minimal'},body:body?JSON.stringify(body):undefined});return r}
async function flush(){if(flushing||!navigator.onLine||!(typeof S!=="undefined"&&S))return;await ready;flushing=true;
 try{while(OB.length){const o=OB[0];let r;
   try{if(o.op==='insert')r=await net('POST',o.t,o.body);
    else if(o.op==='upsert')r=await net('POST',o.t+'?on_conflict='+o.oc,o.body,'resolution=merge-duplicates,return=representation');
    else if(o.op==='patch')r=await net('PATCH',o.t+'?id=eq.'+o.id,o.body);
    else r=await net('DELETE',o.t+'?id=eq.'+o.id)}catch(e){break}
   if(r.status===401||r.status===403&&false){break}
   if(r.ok&&o.op==='upsert'){try{const j=await r.json();const nr=Array.isArray(j)?j[0]:null;if(nr&&nr.id&&nr.id!==o.lid){const rows=T[o.t]||[];const row=rows.find(function(x){return x.id===o.lid});if(row)row.id=nr.id;OB.forEach(function(q){if(q.t===o.t&&q.lid===o.lid)q.lid=nr.id});saveT(o.t);saveOB()}}catch(e){}}
   if(r.ok||r.status===404||r.status===409){OB.shift()}
   else if(r.status>=500||r.status===429||r.status===408){break}
   else{let m='';try{m=(await r.json()).message}catch(e){}failed.push({t:o.t,op:o.op,status:r.status,msg:m,at:Date.now()});failed=failed.slice(-20);OB.shift();if(typeof toast==='function')toast('تعذر حفظ عنصر: '+(m||r.status),1)}
   saveOB()}
 }finally{flushing=false;saveOB()}
 if(!OB.length)pull()}
async function pull(){if(pulling||!navigator.onLine||!(typeof S!=="undefined"&&S)||OB.length||flushing)return;await ready;pulling=true;const v=wv;let changed=false;
 try{const names=Object.keys(T);const res={};
  for(const t of names){let all=[],off=0;for(;;){const r=await net('GET',t+'?select=*&limit=1000&offset='+off,null,'return=representation');if(r.status===404){all=null;break}if(!r.ok)throw new Error('pull '+r.status);const j=await r.json();all=all.concat(j);if(j.length<1000)break;off+=1000}if(all)res[t]=all}
  if(v!==wv||OB.length)return;
  for(const t in res){if(JSON.stringify(res[t])!==JSON.stringify(T[t])){T[t]=res[t];saveT(t);changed=true}}
  lastSync=Date.now();kvSet('last',lastSync);badge();
  if(changed&&typeof refreshAll==='function'){const a=document.activeElement;if(!(a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT')))refreshAll()}
 }catch(e){LASTERR=String(e&&e.message||e)}finally{pulling=false}}
function kick(){setTimeout(flush,0)}
/* ---- entry point replacing db() ---- */
window.SYNC=async function(method,path,body,extra){await ready;const {t,p}=parse(path);
 if(!T[t]){T[t]=[];if(navigator.onLine)await pullTable(t)}
 if(method==='GET'&&navigator.onLine&&typeof S!=='undefined'&&S&&!FRESH[t]&&!(T[t]&&T[t].length))await prime(t);
 if(method==='GET'){if(navigator.onLine&&!pulling&&Date.now()-lastSync>20000)setTimeout(()=>{flush().then(pull)},0);return query(t,p)}
 return write(method,path,body,extra)};
/* read path only: an empty local table is never served as the answer while the server has not been asked.
   The first GET on such a table waits for one shared, paged read of it (all callers share it), so a cold
   device cannot answer "nothing" before the data has arrived. Skipped if a write happened meanwhile. */
const FRESH={},PT={};
function prime(t){if(FRESH[t])return Promise.resolve();if(PT[t])return PT[t];const v=wv;
 return PT[t]=(async()=>{try{let all=[],off=0;for(let i=0;i<20;i++){const r=await net('GET',t+'?select=*&limit=1000&offset='+off,null,'return=representation');if(!r.ok)return;const j=await r.json();all=all.concat(j);if(j.length<1000)break;off+=1000}
  if(v===wv&&!OB.length){T[t]=all;saveT(t);FRESH[t]=1}}catch(e){}finally{delete PT[t]}})()}
ready.then(()=>{if(navigator.onLine&&typeof S!=='undefined'&&S)['prayer_log','adhkar_log','habits','habit_logs','tasks','clients','custom_adhkar','settings'].forEach(t=>{if(!(T[t]&&T[t].length))prime(t)})});
async function pullTable(t){try{const r=await net('GET',t+'?select=*&limit=1000','','return=representation');if(r.ok)T[t]=await r.json();else delete T[t];if(!T[t])T[t]=[];saveT(t)}catch(e){T[t]=T[t]||[]}}
/* ---- status pill ---- */
let pill;function badge(){if(!document.body)return;if(!pill){pill=document.createElement('div');pill.id='syncpill';pill.style.cssText='position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 140px);left:10px;z-index:40;font:600 11px Alexandria,sans-serif;padding:4px 11px;border-radius:99px;background:#2A1C19;border:1px solid #4a3a36;color:#F6F0F0;display:none;pointer-events:auto;cursor:pointer';pill.onclick=function(){try{flush()}catch(e){}};document.body.appendChild(pill)}
 const n=OB.length;if(!n){pill.style.display='none';return}
 /* «مش متزامن» تظهر لما محاولة تفشل فعلاً أو حاجة مستنية بقالها وقت، مش مع كل كتابة */
 const waited=OB.length&&OB[0]&&OB[0].at?(Date.now()-OB[0].at):0;
 const stuck=navigator.onLine&&!flushing&&(failed.length>0||waited>20000);
 pill.style.display='block';
 pill.style.background=!navigator.onLine?'#2A1C19':(stuck?'#9C1112':'#2A1C19');
 pill.textContent=!navigator.onLine?('محفوظ على الجهاز · '+n+' بانتظار النت'):(stuck?('مش متزامن · '+n+' · اضغط للمحاولة'):('جاري المزامنة '+n))}
window.LHSYNC={status:()=>({err:LASTERR,pulling,flushing,pending:OB.length,failed,lastSync,online:navigator.onLine,rows:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v.length]))}),flush,pull,reset:async()=>{OB=[];saveOB();for(const t in T){T[t]=[];saveT(t)}}};
addEventListener('online',()=>{badge();flush()});addEventListener('offline',badge);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){flush()}});
setInterval(()=>{if(!document.hidden)flush()},60000);
setInterval(function(){try{badge()}catch(e){}},5000);
addEventListener('DOMContentLoaded',()=>{badge();setTimeout(flush,800)});
})();
