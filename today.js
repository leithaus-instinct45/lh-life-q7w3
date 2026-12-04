/* اليوم v44: الخطوة الجاية + صف واحد للصلاة والميّه والعادات + خمس مهام */
(function(){
const ARn=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const hero=$('#daily .hero'),nx=$('#nx'),chips=$('#chips'),tl5=$('#tl5');
const SV={moon:'<path d="M20 14.5A8 8 0 019.5 4 7 7 0 1020 14.5z"/>',drop:'<path d="M12 3s6 6.5 6 10.5a6 6 0 11-12 0C6 9.5 12 3 12 3z"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+SV[k]+'</svg>';
const ART={
moon:'<path d="M26 8a16 16 0 1017 21A13 13 0 0126 8z" fill="#FAF4EE"/><circle cx="44" cy="10" r="1.5" fill="#FAF4EE"/><circle cx="12" cy="12" r="1.2" fill="#FAF4EE"/><circle cx="38" cy="4" r="1" fill="#FAF4EE"/>',
dawn:'<circle cx="30" cy="30" r="11" fill="#FE9003"/><path d="M4 34h52" stroke="#FAF4EE" stroke-width="2"/><path d="M30 8v5M13 16l3 3M47 16l-3 3" stroke="#FAF4EE" stroke-width="2" stroke-linecap="round"/>',
noon:'<circle cx="30" cy="24" r="10" fill="#FFD27A"/><g stroke="#FFD27A" stroke-width="2.2" stroke-linecap="round"><path d="M30 4v5M30 39v5M10 24h5M45 24h5M16 10l3 3M41 35l3 3M44 10l-3 3M19 35l-3 3"/></g>',
sunset:'<circle cx="30" cy="30" r="12" fill="#FE9003"/><path d="M4 36h52" stroke="#FAF4EE" stroke-width="2"/><path d="M30 8v5M13 16l3 3M47 16l-3 3" stroke="#FAF4EE" stroke-width="2" stroke-linecap="round"/>'};
const pad2=n=>String(n).padStart(2,'0'),mn=s=>{const [h,m]=String(s).slice(0,5).split(':').map(Number);return h*60+m};
async function art(){
 if(!hero)return;
 let T={};try{T=await times()}catch(e){}
 const d=new Date(),m=d.getHours()*60+d.getMinutes();
 const f=T.Fajr?mn(T.Fajr):300,z=T.Dhuhr?mn(T.Dhuhr):720,a=T.Asr?mn(T.Asr):900,g=T.Maghrib?mn(T.Maghrib):1080;
 const k=m<f?'moon':m<z?'dawn':m<a?'noon':m<g?'sunset':'moon';
 let box=$('#hart');if(!box){box=document.createElement('div');box.id='hart';box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;top:12px;left:16px;display:flex;align-items:center;gap:8px;direction:ltr;pointer-events:none';hero.appendChild(box)}
 box.innerHTML='<svg width="48" height="44" viewBox="0 0 60 44">'+ART[k]+'</svg><span style="font-size:15px;font-weight:700;letter-spacing:.5px">'+pad2(d.getHours()%12||12)+':'+pad2(d.getMinutes())+'</span>';
}
art();setInterval(art,30000);

const ARe=a=>(AREAS.find(x=>x[0]===a)||[0,a||''])[1];
let OPEN=[];
const rowHTML=t=>'<div class="card row task" data-id="'+t.id+'"><div class="chk">✓</div><div style="flex:1"><b>'+esc(t.title)+'</b><span>'+esc(ARe(t.area))+(t.due_date?' · '+t.due_date:'')+'</span></div></div>';
async function paintTasks(){
 let r=[];try{r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=200')}catch(e){return}
 OPEN=r.filter(t=>t.status!=='done'&&!t.wont_do_at);
 OPEN.sort((x,y)=>(y.pinned?1:0)-(x.pinned?1:0)||(x.pinned?(x.pin_order||0)-(y.pin_order||0):0)||(x.due_date||'9999').localeCompare(y.due_date||'9999'));
 const first=OPEN[0],rest=OPEN.slice(1,6);
 if(nx){
  nx.innerHTML=first
   ?'<div class="nxc"><div class="nxk">الخطوة الجاية</div><b class="nxt">'+esc(first.title)+'</b><span class="nxm">'+esc(ARe(first.area))+(first.due_date?' · '+first.due_date:'')+' · النهارده</span><div class="nxa"><button class="nxd" type="button" id="nxdone">خلّصتها</button><button class="nxo" type="button" id="nxopen">افتح المهمة</button></div></div>'
   :'<div class="nxc"><div class="nxk">الخطوة الجاية</div><b class="nxt">مفيش مهمة مفتوحة النهارده</b><span class="nxm">دوس + واكتب أي حاجة، بتنزل في الـ Inbox الأول.</span></div>';
  const bd=$('#nxdone');
  if(bd)bd.onclick=async()=>{try{await upd('tasks',first.id,{status:'done',done_at:new Date().toISOString()});paintTasks();if(window.dTasks)dTasks()}catch(x){toast(x.message,1)}};
  const bo=$('#nxopen');if(bo)bo.onclick=()=>go('tasks');
 }
 if(tl5){
  tl5.innerHTML=rest.map(rowHTML).join('');
  $$('#tl5 .task').forEach(el=>el.onclick=async()=>{const t=OPEN.find(x=>x.id===el.dataset.id);if(!t)return;
   try{await upd('tasks',t.id,{status:'done',done_at:new Date().toISOString()});paintTasks();if(window.dTasks)dTasks()}catch(x){toast(x.message,1)}});
 }
}
window.paintToday=paintTasks;
const tall=$('#tall');if(tall)tall.onclick=()=>go('tasks');

function waterSheet(){
 if(document.getElementById('wsh'))return;
 const w=document.createElement('div');w.className='capwrap';w.id='wsh';
 w.innerHTML='<div class="cap"><h3>الميّه <span id="wsn"></span></h3>'
  +'<div class="caprow"><button class="capmic" type="button" id="wsm">− كوباية</button><button class="capgo" type="button" id="wsp">+ كوباية</button></div>'
  +'<div class="capnote">الهدف ٨ كوبايات في اليوم.</div></div>';
 document.body.appendChild(w);
 const cnt=()=>{const wn=document.getElementById('wn');const n=wn?Number(wn.textContent.trim())||0:0;const el=document.getElementById('wsn');if(el)el.textContent=ARn(n)+'/٨'};
 cnt();
 w.addEventListener('click',e=>{if(e.target===w)w.remove()});
 document.getElementById('wsp').onclick=()=>{const b=document.getElementById('wp');if(b)b.click();setTimeout(cnt,700)};
 document.getElementById('wsm').onclick=()=>{const b=document.getElementById('wm');if(b)b.click();setTimeout(cnt,700)};
}
async function paintChips(){
 if(!chips)return;
 const pr=document.getElementById('pr');
 let pn='',pt='',left='';
 const nxe=pr?pr.querySelector('.nx'):null;
 if(nxe){const s=nxe.querySelector('span'),b=nxe.querySelector('b');
  pn=s?s.textContent.trim():'';pt=b?b.textContent.trim():'';
  if(/^\d{1,2}:\d{2}$/.test(pt)){const p=pt.split(':').map(Number);const now=new Date();let df=(p[0]*60+p[1])-(now.getHours()*60+now.getMinutes());if(df<0)df+=1440;
   left=df>=60?('باقي '+ARn(Math.floor(df/60))+' س '+ARn(df%60)+' د'):('باقي '+ARn(df)+' د')}}
 const wn=document.getElementById('wn');
 const wv=wn?(Number(wn.textContent.trim())||0):0;
 let hv='—';
 try{if(typeof HB!=='undefined'&&HB&&HB.length&&typeof hDone==='function'){const dn=HB.filter(h=>hDone(h,today())).length;hv=ARn(dn)+'/'+ARn(HB.length)}}catch(e){}
 chips.innerHTML='<button class="cchip c1" type="button" id="cpr"><span class="dot"></span>'+svg('moon')+'<b>'+(pn||'الصلاة')+'</b><span>'+pt+(left?'<i class="rem"> · '+left+'</i>':'')+'</span></button>'
  +'<button class="cchip" type="button" id="cwt">'+svg('drop')+'<b dir="ltr">'+ARn(wv)+'/٨</b></button>'
  +'<button class="cchip" type="button" id="chb">'+svg('heart')+'<b dir="ltr">'+hv+'</b></button>';
 const a=document.getElementById('cpr');if(a)a.onclick=()=>go('worship');
 const b=document.getElementById('cwt');if(b)b.onclick=waterSheet;
 const c=document.getElementById('chb');if(c)c.onclick=()=>go('habits');
}
function wrap(n){const f=window[n];if(typeof f!=='function')return;window[n]=async function(){const r=await f.apply(this,arguments);paintChips();return r}}
['dPrayer','dWater'].forEach(wrap);
if(typeof window.refreshAll==='function'){const orf=window.refreshAll;window.refreshAll=function(){orf();paintTasks();setTimeout(paintChips,900)}}
if(typeof window.go==='function'){const og=window.go;window.go=function(id){const r=og.apply(this,arguments);if(id==='daily'){paintTasks();paintChips()}return r}}
if(window.hLoad){try{Promise.resolve(hLoad()).then(paintChips).catch(()=>{})}catch(e){}}
paintTasks();paintChips();
setTimeout(paintChips,1500);
})();
