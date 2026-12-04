/* اليوم v46: أربع مناطق بس — اللي بعده، شريط واحد، ٣ مهام، سطر واحد */
(function(){
const ARn=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const nx=$('#nx'),strip=$('#strip'),tl3=$('#tl3'),foot=$('#dfoot');
if(!nx&&!strip)return;
const SV={moon:'<path d="M20 14.5A8 8 0 019.5 4 7 7 0 1020 14.5z"/>',drop:'<path d="M12 3s6 6.5 6 10.5a6 6 0 11-12 0C6 9.5 12 3 12 3z"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',tasks:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12l3 3 5-6"/>',work:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',book:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4z"/><path d="M8 4v13"/>',ar:'<path d="M9 6l6 6-6 6"/>'};
const svg=(k,w)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:'+(w||16)+'px;height:'+(w||16)+'px">'+SV[k]+'</svg>';
const CSS=`
#daily .dhead{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin:0 2px 13px}
#daily .dhead small{display:block;color:var(--mist);font-size:11.5px}
#daily .dhead h1{margin:5px 0 0;font-size:18px;font-weight:600;letter-spacing:-.2px}
#daily .nxc{position:relative;background:var(--card);border:1px solid #241a17;border-radius:18px;padding:15px 18px 14px;overflow:hidden}
#daily .nxc:before{content:"";position:absolute;inset-inline-start:0;top:0;bottom:0;width:3px;background:linear-gradient(#FD361B,#FE9003)}
#daily .nxk{font-size:11.5px;font-weight:600;color:#FE7A2B;margin-bottom:8px}
#daily .nxt{display:block;font-size:20px;font-weight:700;line-height:1.45}
#daily .nxm{display:flex;align-items:center;gap:7px;margin-top:9px;flex-wrap:wrap}
#daily .nxp{font-size:11.5px;color:#d9c9be;background:#1d1512;border:1px solid #3a2a26;border-radius:9px;padding:4px 8px}
#daily .nxp.acc{color:#FE7A2B;border-color:rgba(253,54,27,.3);background:rgba(253,54,27,.09)}
#daily .nxa{display:flex;gap:9px;margin-top:13px}
#daily .nxd{flex:1;border:0;border-radius:13px;padding:12px 0;font:inherit;font-size:13.5px;font-weight:600;color:#fff;background:linear-gradient(135deg,#FD361B,#FE9003);cursor:pointer}
#daily .nxo{flex:1;border:1px solid #3a2a26;background:none;border-radius:13px;padding:12px 0;font:inherit;font-size:13.5px;color:var(--snow);cursor:pointer}
#daily #strip{display:flex;gap:7px;margin-top:10px}
#daily .dchip{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;background:var(--card);border:1px solid #241a17;border-radius:12px;padding:9px 4px;font-size:10.5px;color:#d9c9be;font-family:inherit;cursor:pointer;white-space:nowrap;overflow:hidden}
#daily .dchip svg{width:15px;height:15px;flex:none;color:var(--mist)}
#daily .dchip b{font-weight:600;color:var(--snow)}
#daily .dchip.hot b,#daily .dchip.hot svg{color:#FF6A4D}
#daily .dsec{display:flex;align-items:center;justify-content:space-between;margin:17px 2px 8px}
#daily .dsec h2{font-size:14.5px;font-weight:600;color:var(--snow)}
#daily .dsec .tall{background:none;border:0;color:#FE7A2B;font:inherit;font-size:11.5px;cursor:pointer;padding:0}
#daily .trow{display:flex;align-items:center;gap:11px;background:var(--card);border:1px solid #241a17;border-radius:14px;padding:11px 14px;margin-bottom:8px;cursor:pointer}
#daily .trow .bx{width:22px;height:22px;border-radius:7px;border:1.6px solid #4a3a34;flex:none;display:grid;place-items:center;color:transparent;font-size:12px}
#daily .trow .tx{flex:1;min-width:0}
#daily .trow .ti{display:block;font-size:13.5px;font-weight:600;line-height:1.5}
#daily .trow .sub{display:flex;align-items:center;gap:7px;margin-top:3px;font-size:11px;color:var(--mist)}
#daily .trow .late{font-size:10px;padding:1px 6px;border-radius:6px;background:rgba(253,54,27,.13);color:#FF6A4D;border:1px solid rgba(253,54,27,.22)}
#daily #dfoot{margin-top:14px}
#daily .frow{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid #241a17;border-radius:14px;padding:11px 14px;cursor:pointer}
#daily .frow .ic{color:#FE7A2B;flex:none;display:flex}
#daily .frow .k{font-size:10.5px;color:var(--mist)}
#daily .frow .v{font-size:12.5px;font-weight:600;margin-top:2px;line-height:1.5;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}
#daily .frow .ar{margin-inline-start:auto;color:#5d4f49;flex:none;display:flex}
#daily .dempty{background:var(--card);border:1px solid #241a17;border-radius:14px;padding:14px;color:var(--mist);font-size:12.5px;line-height:1.7}
@media (max-width:480px){
 #daily .dhead h1{font-size:16.5px}
 #daily .nxt{font-size:18px}
 #daily #strip{display:grid;grid-template-columns:1fr 1fr;gap:7px}
 #daily .dchip{padding:8px 4px}
}`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');
const ARe=a=>(AREAS.find(x=>x[0]===a)||[0,a||''])[1];
const dayISO=()=>{try{if(typeof today==='function')return today()}catch(e){}const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dlab(s){if(!s)return '';const t=dayISO();if(s===t)return 'النهارده';const d=new Date(s+'T00:00:00');const n=new Date();n.setDate(n.getDate()+1);const tm=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');if(s===tm)return 'بكرة';try{return d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})}catch(e){return s}}
let OPEN=[];
const isOver=t=>t.due_date&&t.due_date<dayISO();
function prayer(){const pr=document.getElementById('pr');const e=pr?pr.querySelector('.nx'):null;if(!e)return null;
 const s=e.querySelector('span'),b=e.querySelector('b');const name=s?s.textContent.trim():'',time=b?b.textContent.trim():'';
 const arTime=time.replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 if(!/^\d{1,2}:\d{2}$/.test(time))return {name:name||'الصلاة',time:'',mins:null};
 const p=time.split(':').map(Number);const now=new Date();let df=p[0]*60+p[1]-(now.getHours()*60+now.getMinutes());if(df<0)df+=1440;
 return {name:name,time:arTime,mins:df}}
const leftTxt=m=>m==null?'':(m>=60?('باقي '+ARn(Math.floor(m/60))+' س '+ARn(m%60)+' د'):('باقي '+ARn(m)+' د'));
function waterN(){const wn=document.getElementById('wn');return wn?(Number(String(wn.textContent).trim())||0):0}
function habitsN(){try{if(typeof HB!=='undefined'&&HB&&HB.length&&typeof hDone==='function'){return {d:HB.filter(h=>hDone(h,dayISO())).length,t:HB.length}}}catch(e){}return null}
function paintNX(t){
 if(!nx)return;
 nx.style.display='none';nx.innerHTML='';
}
function clockTick(){const e=document.getElementById('dclock');if(!e)return;const d=new Date();let hh=d.getHours()%12;if(hh===0)hh=12;const mm=String(d.getMinutes()).padStart(2,'0');e.textContent=ARn(hh)+':'+ARn(mm)+' '+(d.getHours()<12?'ص':'م')}
try{clockTick();setInterval(clockTick,20000)}catch(e){}
function paintStrip(){
 if(!strip)return;
 const p=prayer(),w=waterN(),h=habitsN(),ov=OPEN.filter(isOver).length;
 strip.innerHTML=
  '<button class="dchip" type="button" id="dcp">'+svg('moon')+'<b>'+esc(p?p.name:'الصلاة')+'</b><span>'+(p&&p.mins!=null?leftTxt(p.mins):'')+'</span></button>'
  +'<button class="dchip" type="button" id="dcw">'+svg('drop')+'<b dir="ltr">'+ARn(w)+'/٨</b></button>'
  +'<button class="dchip" type="button" id="dch">'+svg('heart')+'<b dir="ltr">'+(h?ARn(h.d)+'/'+ARn(h.t):'—')+'</b></button>'
  +'<button class="dchip'+(ov?' hot':'')+'" type="button" id="dco">'+svg('tasks')+'<b>'+ARn(ov)+'</b><span>متأخرة</span></button>';
 const a=$('#dcp');if(a)a.onclick=()=>go('worship');
 const b=$('#dcw');if(b)b.onclick=waterSheet;
 const c=$('#dch');if(c)c.onclick=()=>go('habits');
 const d=$('#dco');if(d)d.onclick=()=>go('tasks');
}
function paintTasks(){
 if(!tl3)return;
 const list=OPEN.slice(0,3);
 tl3.innerHTML=list.map(t=>'<div class="trow" data-id="'+t.id+'"><div class="bx">✓</div><div class="tx"><b class="ti">'+esc(t.title)+'</b>'
  +'<span class="sub">'+esc(ARe(t.area))+(t.due_date?' · '+esc(dlab(t.due_date)):'')+(isOver(t)?' <i class="late">متأخرة</i>':'')+'</span></div></div>').join('')
  ||'<div class="dempty">مفيش مهام مفتوحة. دوس + واكتب اللي في دماغك.</div>';
 $$('#tl3 .trow').forEach(el=>el.onclick=async()=>{const t=OPEN.find(x=>x.id===el.dataset.id);if(!t)return;
  try{await upd('tasks',t.id,{status:'done',done_at:new Date().toISOString()});paint();if(window.dTasks)dTasks()}catch(x){toast(x.message,1)}});
}
async function paintFoot(){
 if(!foot)return;
 const work=OPEN.filter(t=>t.area==='work');
 const wt=work.find(t=>t.due_date===dayISO()||isOver(t))||work[0]||null;
 let jr=null;try{const r=await sel('journal_days','select=day,body&order=day.desc&limit=1');jr=r&&r[0]?r[0]:null}catch(e){}
 const jToday=jr&&jr.day===dayISO()&&(jr.body||'').trim();
 const jAny=jr&&(jr.body||'').trim();
 let html='';
 if(wt&&(wt.due_date===dayISO()||isOver(wt)))html=footRow('work','الشغل · أهم حاجة النهارده',wt.title,'work');
 else if(jToday)html=footRow('book','آخر يوميات',jToday,'journal');
 else if(wt)html=footRow('work','الشغل · أهم حاجة النهارده',wt.title,'work');
 else if(jAny)html=footRow('book','آخر يوميات',jAny,'journal');
 foot.innerHTML=html;
 const r=foot.querySelector('.frow');if(r)r.onclick=()=>go(r.dataset.go);
}
function footRow(ic,k,v,to){
 return '<div class="frow" data-go="'+to+'"><span class="ic">'+svg(ic,18)+'</span><div style="flex:1;min-width:0"><div class="k">'+esc(k)+'</div><div class="v">'+esc(String(v).replace(/\s+/g,' '))+'</div></div><span class="ar">'+svg('ar',16)+'</span></div>';
}
function navSync(){
 if(typeof window.navPaint!=='function')return;
 const p=prayer(),h=habitsN();
 window.navPaint({overdue:OPEN.filter(isOver).length,water:waterN(),waterTarget:8,prayer:p,habits:h});
}
async function paint(){
 let r=[];try{r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=200')}catch(e){r=[]}
 OPEN=r.filter(t=>t.status!=='done'&&!t.wont_do_at);
 OPEN.sort((x,y)=>(isOver(y)?1:0)-(isOver(x)?1:0)||(y.pinned?1:0)-(x.pinned?1:0)||(x.pinned?(x.pin_order||0)-(y.pin_order||0):0)||(x.due_date||'9999').localeCompare(y.due_date||'9999'));
 paintNX(OPEN[0]);paintTasks();paintStrip();navSync();
 try{await paintFoot()}catch(e){}
}
window.paintToday=paint;
const tall=$('#tall');if(tall)tall.onclick=()=>go('tasks');
function waterSheet(){
 if(document.getElementById('wsh'))return;
 const w=document.createElement('div');w.className='capwrap';w.id='wsh';
 w.innerHTML='<div class="cap"><h3>الميّه <span id="wsn"></span></h3>'
  +'<div class="caprow"><button class="capmic" type="button" id="wsm">− كوباية</button><button class="capgo" type="button" id="wsp">+ كوباية</button></div>'
  +'<div class="capnote">الهدف ٨ كوبايات في اليوم.</div></div>';
 document.body.appendChild(w);
 const cnt=()=>{const el=document.getElementById('wsn');if(el)el.textContent=ARn(waterN())+'/٨'};
 cnt();
 w.addEventListener('click',e=>{if(e.target===w)w.remove()});
 document.getElementById('wsp').onclick=()=>{const b=document.getElementById('wp');if(b)b.click();setTimeout(()=>{cnt();paintStrip();navSync()},700)};
 document.getElementById('wsm').onclick=()=>{const b=document.getElementById('wm');if(b)b.click();setTimeout(()=>{cnt();paintStrip();navSync()},700)};
}
function wrap(n){const f=window[n];if(typeof f!=='function')return;window[n]=async function(){const r=await f.apply(this,arguments);paintStrip();navSync();return r}}
['dPrayer','dWater'].forEach(wrap);
if(typeof window.refreshAll==='function'){const orf=window.refreshAll;window.refreshAll=function(){orf();paint();setTimeout(()=>{paintStrip();navSync()},900)}}
if(typeof window.go==='function'){const og=window.go;window.go=function(id){const r=og.apply(this,arguments);if(id==='daily'){paint()}return r}}
if(window.hLoad){try{Promise.resolve(hLoad()).then(()=>{paintStrip();navSync()}).catch(()=>{})}catch(e){}}
paint();
setInterval(()=>{paintStrip();navSync()},30000);
setTimeout(()=>{paintStrip();navSync()},1500);
})();

/* ---- v52 home ---- */
function arNum(n){return String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])}
function hm2m(s){if(!s)return null;var a=String(s).split(':');return (+a[0])*60+(+a[1]||0)}

/* v56 shims: البيانات والحسابات اللي كانت جوه الكلوزر */
var _dkey=function(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
window.ls=window.ls||function(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
window.today=window.today||_dkey;
window.hm2m=window.hm2m||function(v){if(!v)return null;var a=String(v).slice(0,5).split(':');var h=parseInt(a[0],10),m=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+m};
window.esc=window.esc||function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
window.ARe=window.ARe||function(a){var M={work:'الشغل',home:'البيت',health:'الصحة',money:'الفلوس',study:'الدراسة',personal:'شخصي'};return M[a]||(a||'عام')};
window.fmtT=window.fmtT||function(v){return v?String(v).slice(0,5):''};
window.isOver=window.isOver||function(t){try{if(!t.due_date)return false;var p=String(t.due_date).slice(0,10).split('-');var q=(t.due_time?String(t.due_time).slice(0,5):'23:59').split(':');var dd=new Date(+p[0],+p[1]-1,+p[2],+q[0],+q[1]);return dd<new Date()}catch(e){return false}};
window.habitsN=window.habitsN||function(){return null};
window.T=window.T||{};
(async function(){
 try{var r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=200');window.T.tasks=r||[]}catch(e){window.T.tasks=[]}
 try{var hb=await sel('habits','select=*&limit=200');var hl=await sel('habit_logs','day=eq.'+_dkey()+'&select=*');var dn={};(hl||[]).forEach(function(x){dn[x.habit_id]=1});var tt=(hb||[]).length,dd2=(hb||[]).filter(function(x){return dn[x.id]}).length;window.habitsN=function(){return {t:tt,d:dd2}}}catch(e){}
 try{dHome()}catch(e){}
})();

function dHome(){
 var d=document.getElementById('daily'); if(!d) return;
 var footEl=document.getElementById('dfoot'); var footHTML=footEl?footEl.innerHTML:'';
 var now=new Date(); var nowM=now.getHours()*60+now.getMinutes();
 var hh=now.getHours()%12; if(hh===0)hh=12;
 var clock=arNum(hh)+':'+arNum(String(now.getMinutes()).padStart(2,'0'))+(now.getHours()<12?' ص':' م');
 var dateTxt=now.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 var T0=null; try{T0=ls('lhPT'+today())}catch(e){T0=null}
 var PN=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
 var TT=null;try{TT=ls('lhPT'+today())}catch(e){}
 var cd='';
 for(var qi=0;qi<PN.length;qi++){var mm0=hm2m(TT&&TT[PN[qi][0]]);if(mm0!=null&&mm0>nowM){var dm=mm0-nowM;var hh2=Math.floor(dm/60),mm2=dm%60;var dtx=(hh2?arNum(hh2)+' س ':'')+arNum(mm2)+' د';cd='فاضل '+dtx+' على '+PN[qi][1];break}}
 var T=null; try{T=ls('lhPT'+today())}catch(e){T=null}
 var PR=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
 var f=hm2m(T&&T.Fajr), mg=hm2m(T&&T.Maghrib);
 var line='';
 if(f!=null&&mg!=null&&mg>f){
  var pct=function(m){var x=(m-f)/(mg-f)*100;return Math.max(0,Math.min(100,x))};
  var dots=PR.map(function(x){var m=hm2m(T[x[0]]);if(m==null)return '';
    var left=pct(m);var done=m<=nowM;
    var tt=String(T[x[0]]).slice(0,5).split(':');var ttxt=arNum(tt[0])+':'+arNum(tt[1]||'00');
    var tf=left<7?'0':(left>93?'-100%':'-50%');
    return '<div class="dlp'+(done?' done':'')+'" style="left:'+left.toFixed(1)+'%;transform:translateX('+tf+')"><i></i><b>'+x[1]+'</b><span dir="rtl">'+ttxt+'</span></div>'}).join('');
  var cur=pct(nowM);
  line='<div class="dline"><div class="dltrack"><i class="dlfill" style="width:'+cur.toFixed(1)+'%"></i></div><i class="dlnow" style="left:'+cur.toFixed(1)+'%"></i>'+dots+'</div>';
 }
 var allT=[]; try{allT=(window.T&&window.T.tasks)?window.T.tasks:[]}catch(e){allT=[]}
 var arr=allT.filter(function(x){return x.status!=='done'&&x.status!=='archived'});
 var leftTasks=arr.length;
 var hn=null; try{hn=habitsN()}catch(e){}
 var leftH=hn?(hn.t-hn.d):0;
 var counts='<div class="dcounts"><div><b>'+arNum(leftTasks)+'</b><span>مهمة فاضلة</span></div><div><b>'+arNum(leftH)+'</b><span>عادة فاضلة</span></div></div>';
 arr.sort(function(a,b){var ao=isOver(a)?0:1,bo=isOver(b)?0:1;return ao-bo});
 var tasks=arr.slice(0,3).map(function(t){
   return '<div class="dtsk" data-tid="'+t.id+'"><i class="dtchk"></i><div><b>'+esc(t.title)+'</b><span>'+esc(ARe(t.area))+(t.due_time?' · '+fmtT(t.due_time):'')+(isOver(t)?' · متأخرة':'')+'</span></div></div>'
 }).join('');
 var doors=[['tasks','المهام','☑'],['habits','العادات','♡'],['worship','العبادات','☾'],['journal','اليوميات','▤'],['work','الشغل','▦'],['notes','الملاحظات','✎']]
  .map(function(x){return '<button class="ddoor" type="button" data-go="'+x[0]+'"><i>'+x[2]+'</i><b>'+x[1]+'</b></button>'}).join('');
 d.innerHTML='<div class="dhead"><div><small id="date">'+dateTxt+'</small><h1>صباح الخير يا محمد</h1><b class="dclock" id="dclock">'+clock+'</b>'+(cd?'<span class="dcd">'+cd+'</span>':'')+'</div></div>'
  +line+counts
  +'<div class="dsec">مهام النهارده</div><div class="dtasks">'+(tasks||'<div class="dtsk"><div><b>مفيش مهام مفتوحة</b></div></div>')+'</div>'
  +'<div class="dsec">روح على</div><div class="ddoors">'+doors+'</div>'
  +'<div id="dfoot">'+footHTML+'</div>';
 d.querySelectorAll('.dtsk[data-tid]').forEach(function(el){el.onclick=async function(){
   try{await upd('tasks',el.dataset.tid,{status:'done',done_at:new Date().toISOString()});if(window.paint)paint();if(window.dTasks)dTasks()}catch(x){toast(x.message,1)}}});
 d.querySelectorAll('.ddoor[data-go]').forEach(function(b){b.onclick=function(){if(window.scr)scr(b.dataset.go);else go(b.dataset.go)}});
}
try{var _pNX=paintNX;paintNX=function(t){_pNX(t);setTimeout(dHome,30)};var _paint=window.paint;if(_paint){window.paint=function(){var r=_paint.apply(this,arguments);setTimeout(dHome,30);return r}}}catch(e){}
var __hcss='<style>'
 +'#daily .dcd{display:inline-block;margin-top:7px;font-size:12px;color:#8a7a6d}'
 +'#daily .dline{position:relative;margin:16px 6px 30px;height:56px}'
 +'#daily .dltrack{position:absolute;top:18px;left:0;right:0;height:5px;border-radius:99px;background:#efe3d6}'
 +'#daily .dlfill{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FE9003,#FD361B)}'
 +'#daily .dlnow{position:absolute;top:12px;width:15px;height:15px;margin-left:-7px;border-radius:50%;background:#fff;border:3px solid #FD361B;box-shadow:0 2px 8px rgba(253,54,27,.35)}'
 +'#daily .dlp{position:absolute;top:26px;transform:translateX(-50%);text-align:center;width:56px}'
 +'#daily .dlp i{display:block;width:9px;height:9px;border-radius:50%;background:#d9c9be;margin:-14px auto 6px}'
 +'#daily .dlp.done i{background:#FD361B}'
 +'#daily .dlp b{display:block;font-size:10.5px;font-weight:600;color:#3a2a26}'
 +'#daily .dlp span{display:block;font-size:9.5px;color:#9a8b80}'
 +'#daily .dcounts{display:flex;gap:10px;margin:0 0 14px}'
 +'#daily .dcounts div{flex:1;background:var(--card);border:1px solid #241a17;border-radius:16px;padding:12px 14px;display:flex;align-items:baseline;gap:8px}'
 +'#daily .dcounts b{font-size:20px;font-weight:700}'
 +'#daily .dcounts span{font-size:11.5px;color:#8a7a6d}'
 +'#daily .dsec{font-size:12px;font-weight:600;color:#8a7a6d;margin:14px 2px 8px}'
 +'#daily .dtasks{display:flex;flex-direction:column;gap:8px}'
 +'#daily .dtsk{display:flex;gap:11px;align-items:center;background:var(--card);border:1px solid #241a17;border-radius:15px;padding:11px 14px;cursor:pointer}'
 +'#daily .dtchk{width:19px;height:19px;border-radius:50%;border:1.6px solid #d9c9be;flex:none}'
 +'#daily .dtsk b{display:block;font-size:13.5px;font-weight:600;line-height:1.45}'
 +'#daily .dtsk span{display:block;font-size:11px;color:#8a7a6d;margin-top:2px}'
 +'#daily .ddoors{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}'
 +'#daily .ddoor{background:var(--card);border:1px solid #241a17;border-radius:15px;padding:13px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;font:inherit;cursor:pointer;color:inherit}'
 +'#daily .ddoor i{font-style:normal;font-size:17px;color:#FE7A2B}'
 +'#daily .ddoor b{font-size:11.5px;font-weight:600}'
 +'@media (min-width:700px){#daily .ddoors{grid-template-columns:repeat(6,1fr)}}'
 +'</style>';
try{document.head.insertAdjacentHTML('beforeend',__hcss)}catch(e){}
[400,1200,2600,5000].forEach(function(ms){setTimeout(dHome,ms)});
setInterval(dHome,90000);
