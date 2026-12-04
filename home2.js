/* home2: sun-path arc, next-prayer line, prayer alert toggle, line contrast in both themes */
(function(){
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $1=s=>document.querySelector(s);
const PN=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const CSS=`
:root{--line:#6a5650}
html[data-theme=light]{--line:#d2c0b3}
html:not([data-theme=light]) .card,html:not([data-theme=light]) .stats div,html:not([data-theme=light]) .prayers div,
html:not([data-theme=light]) #daily .dchip,html:not([data-theme=light]) #daily .trow,html:not([data-theme=light]) #daily .frow,
html:not([data-theme=light]) #daily .dempty,html:not([data-theme=light]) #daily .nxc,html:not([data-theme=light]) .mini,
html:not([data-theme=light]) input,html:not([data-theme=light]) select,html:not([data-theme=light]) textarea,
html:not([data-theme=light]) .chip:not(.on),html:not([data-theme=light]) .seg button:not(.on),html:not([data-theme=light]) .hd:not(.on),
html:not([data-theme=light]) .t12box select,html:not([data-theme=light]) #walert .wab{border-color:var(--line)!important}
html:not([data-theme=light]) #daily .trow .bx,html:not([data-theme=light]) .chk{border-color:#8a7469!important}
html:not([data-theme=light]) nav{border-top-color:var(--line)!important;border-inline-end-color:var(--line)!important}
html[data-theme=light] #daily .dchip,html[data-theme=light] #daily .trow,html[data-theme=light] #daily .frow,
html[data-theme=light] #daily .dempty,html[data-theme=light] #daily .nxc,html[data-theme=light] .card,
html[data-theme=light] .chip:not(.on),html[data-theme=light] .seg button:not(.on),html[data-theme=light] #walert .wab{border-color:var(--line)!important}
html[data-theme=light] #daily .trow .bx{border-color:#b9a89c!important}
#journal .jcard.jlock b{color:#2a1a14!important}
#journal .jcard.jlock span{color:#6b5a4e!important}
#habits .habit.done b,#habits .habit.done .hin b{text-decoration:none!important;opacity:1!important}
#habits .habit.done{border-color:rgba(254,122,43,.55)!important}
.hm{width:11px!important;height:11px!important;background:#3b2e29!important}
html[data-theme=light] .hm{background:#e3d5ca!important}
.heat{grid-template-rows:repeat(7,11px)!important;grid-auto-columns:11px!important;gap:3px!important}
@media(max-width:699px){#more .hero{padding:18px 22px 20px!important;margin-bottom:12px!important}#more .dcard{padding:10px 14px!important;min-height:0!important}#more .dcard .dci{margin-bottom:4px}#more .cardgrid{gap:9px!important}#more .dlink{margin-top:8px!important}}
#habits .x.mo{width:36px;height:36px;border-radius:50%;border:1px solid var(--line,rgba(120,100,90,.35));background:transparent;color:inherit;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;padding:0}
#habits .x.mo:active{background:rgba(254,122,43,.14)}
#habits .stats{grid-template-columns:repeat(2,1fr)!important;gap:10px!important}@media(min-width:700px){#habits .stats{grid-template-columns:repeat(4,1fr)!important}}
#habits .stats div{padding:12px 8px!important;min-height:0!important}#habits .stats span{white-space:normal;line-height:1.35}
#habits .heat{justify-content:center!important;margin-inline:auto!important;width:max-content;max-width:100%}
#sdoors{display:none}
@media (min-width:700px){#sdoors{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0 4px}
#sdoors button{font:inherit;font-size:14px;font-weight:600;color:var(--snow);background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 10px;cursor:pointer}
html[data-theme=light] #sdoors button{background:#fff}}
.fab{display:none!important}
#daily #dcp{display:none}
#daily #strip{display:grid!important;grid-template-columns:repeat(3,1fr);gap:7px}
#sunarc{margin:2px 0 10px;padding:6px 4px 2px}
#sunarc svg{display:block;width:100%;height:auto;max-height:150px;overflow:visible;margin:0 auto}
#sunarc .pl{font-size:12px;fill:var(--mist);font-family:inherit}
#sunarc .pl.nx{fill:#FE7A2B;font-weight:700}
#sunarc .pl.done{opacity:.6}
#sunarc .sk{fill:none;stroke:var(--line);stroke-width:2;stroke-linecap:round}
#sunarc .sp{fill:none;stroke:#FE7A2B;stroke-width:2.6;stroke-linecap:round}
#sunarc .hz{stroke:var(--line);stroke-width:1.2;stroke-dasharray:3 4}
#sunarc .pd{fill:var(--night,#0A0A0A);stroke:var(--mist);stroke-width:1.6}
#sunarc .pd.done{fill:#FE7A2B;stroke:#FE7A2B}
html[data-theme=light] #sunarc .pd{fill:#FAF4EE}
#sunarc .sunx{fill:#FE9003;filter:drop-shadow(0 0 5px rgba(254,144,3,.8))}
#sunarc .rise{fill:var(--mist)}
#sunarc .pnames{display:flex;justify-content:space-between;padding:0 6px;margin-top:2px}
#sunarc .pnames span{font-size:11px;color:var(--mist)}
#sunarc .pnames span.nx{color:#FE7A2B;font-weight:700}
#sunarc .pnames span.done{opacity:.6}
#sunarc .pnext{margin:7px 0 0;text-align:center;font-size:13px;color:var(--snow);font-weight:600}
#sunarc .pnext small{color:var(--mist);font-weight:400;font-size:12px}
#walert{margin:0 0 12px}
#walert .wab{display:flex;align-items:center;gap:10px;width:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 15px;font:inherit;color:var(--snow);cursor:pointer;text-align:start}
#walert .wab b{font-size:14px;font-weight:600;flex:1}
#walert .wsw{width:40px;height:22px;border-radius:12px;background:#4a3c37;position:relative;flex:none;transition:background .2s cubic-bezier(.05,.7,.1,1)}
#walert .wsw:after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:inset-inline-start .2s cubic-bezier(.05,.7,.1,1)}
#walert.on .wsw{background:linear-gradient(135deg,#FD361B,#FE9003)}
#walert.on .wsw:after{inset-inline-start:21px}
#walert .wst{font-size:11.5px;color:var(--mist);line-height:1.8;margin:6px 4px 0}
@media (max-width:480px){#daily #strip .dchip{padding:8px 2px;font-size:10px}}
`;
document.head.insertAdjacentHTML('beforeend','<style id="home2css">'+CSS+'</style>');

function mins(v){if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),m=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+m}
function timesToday(){try{return ls('lhPT'+today())}catch(e){return null}}
function fmt(m){const h=Math.floor(m/60)%24,mi=m%60;return AR(h)+':'+AR(String(mi).padStart(2,'0'))}
function left(d){const h=Math.floor(d/60),m=d%60;return 'باقي '+(h?AR(h)+' س ':'')+AR(m)+' د'}

function ptu(u,rx,ry,cx,base){const x=cx+rx*(1-2*u);const k=Math.max(0,1-Math.pow((x-cx)/rx,2));return [x,base-ry*Math.sqrt(k)]}
function pt(f,rx,ry,cx,base){const a=Math.PI*f;return [cx+rx*Math.cos(a),base-ry*Math.sin(a)]}
function paintArc(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#sunarc');
  const T=timesToday();
  const fj=mins(T&&T.Fajr),is=mins(T&&T.Isha);
  if(fj==null||is==null||is<=fj){if(el)el.innerHTML='';return}
  if(!el){el=document.createElement('div');el.id='sunarc';const st=$1('#strip');if(st&&st.parentNode===host)host.insertBefore(el,st);else host.insertBefore(el,host.children[1]||null)}
  const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  const W=340,cx=170,rx=140,ry=70,base=84;
  const ms=PN.map(function(x){return mins(T[x[0]])});
  if(ms.some(function(v){return v==null}))return;
  /* five dots evenly along the arc; sun position interpolated between prayer times */
  const slot=function(i){return i/4};
  let sf;
  if(nm<=ms[0])sf=0;else if(nm>=ms[4])sf=1;else{for(let i=0;i<4;i++){if(nm>=ms[i]&&nm<ms[i+1]){sf=slot(i)+(nm-ms[i])/(ms[i+1]-ms[i])*0.25;break}}}
  const p0=ptu(0,rx,ry,cx,base),p1=ptu(1,rx,ry,cx,base);
  const d='M'+p0[0]+' '+p0[1]+' A '+rx+' '+ry+' 0 0 0 '+p1[0]+' '+p1[1];
  let nxi=-1;for(let i=0;i<5;i++){if(ms[i]>nm){nxi=i;break}}
  let dots='',lab='';
  PN.forEach(function(x,i){const q=ptu(slot(i),rx,ry,cx,base);
    const cls=ms[i]<=nm?'done':'';
    dots+='<circle class="pd '+cls+'" cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="4.6"/>';
    lab+='<text class="pl'+(i===nxi?' nx':(ms[i]<=nm?' done':''))+'" x="'+q[0].toFixed(1)+'" y="'+(base+19)+'" text-anchor="middle">'+x[1]+'</text>'});
  const sq=ptu(sf,rx,ry,cx,base);const inside=nm>ms[0]&&nm<ms[4];
  const sun='<circle class="sunx" style="opacity:'+(inside?1:.4)+'" cx="'+sq[0].toFixed(1)+'" cy="'+sq[1].toFixed(1)+'" r="8"/>';
  let line='';
  if(nxi>=0)line='<div class="pnext">'+PN[nxi][1]+' '+fmt(ms[nxi])+' <small>· '+left(ms[nxi]-nm)+'</small></div>';
  else line='<div class="pnext"><small>خلصت صلوات النهارده</small></div>';
  el.innerHTML='<svg viewBox="0 0 '+W+' 112" aria-hidden="true"><line class="hz" x1="6" y1="'+base+'" x2="'+(W-6)+'" y2="'+base+'"/>'
    +'<path class="sk" d="'+d+'"/>'+(sf>0.001?'<path class="sp" d="M'+p0[0]+' '+p0[1]+' A '+rx+' '+ry+' 0 0 0 '+sq[0].toFixed(1)+' '+sq[1].toFixed(1)+'"/>':'')+''+dots+sun+lab+'</svg>'+line;
}

/* prayer alert: local reminders while the app can run; honest about limits in the status line */
const AK='lhAlert';
function aOn(){try{return ls(AK)===1}catch(e){return false}}
function statusTxt(){
  if(!('Notification' in window))return 'المتصفح ده مش بيدعم التنبيهات.';
  if(Notification.permission==='denied')return 'الإذن مرفوض من إعدادات المتصفح. فعّله من هناك الأول.';
  if(!aOn())return 'مقفول. لما تفتحه هيطلب إذن التنبيهات.';
  return 'شغال. التنبيه بيطلع وقت كل صلاة طول ما التطبيق مفتوح أو لسه شغال في الخلفية. لو اتقفل تمامًا على الآيفون مش هيصحّيك.';
}
function paintAlert(){
  const w=$1('#worship');if(!w)return;
  let el=$1('#walert');
  if(!el){el=document.createElement('div');el.id='walert';const hero=w.querySelector('.hero');if(hero&&hero.nextSibling)w.insertBefore(el,hero.nextSibling);else w.appendChild(el)}
  el.className=aOn()?'on':'';
  el.innerHTML='<button class="wab" type="button" id="walertb"><b>تنبيه الصلاة</b><span class="wsw"></span></button><div class="wst">'+statusTxt()+'</div>';
  $1('#walertb').onclick=toggleAlert;
}
async function toggleAlert(){
  if(aOn()){ls.set(AK,0);paintAlert();return}
  if(!('Notification' in window)){paintAlert();return}
  let p=Notification.permission;
  if(p==='default'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
  if(p==='granted')ls.set(AK,1);
  paintAlert();
}
async function fire(name){
  const title='حان موعد صلاة '+name,opt={body:'',tag:'lh-prayer',icon:'icons/icon-192.png'};
  opt.body='دلوقتي وقت الصلاة.';
  try{const reg=await navigator.serviceWorker.getRegistration();if(reg&&reg.showNotification){await reg.showNotification(title,opt);return true}}catch(e){}
  try{new Notification(title,opt);return true}catch(e){return false}
}
function alertTick(){
  if(!aOn()||!('Notification' in window)||Notification.permission!=='granted')return;
  const T=timesToday();if(!T)return;const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  PN.forEach(function(x){const m=mins(T[x[0]]);if(m==null)return;const d=nm-m;const k='lhAF'+today()+x[0];
    if(d>=0&&d<=1&&!ls(k)){ls.set(k,1);fire(x[1])}})
}
window.__lhAlert={fire:fire,tick:alertTick,toggle:toggleAlert,on:aOn};


/* edit-task time field: hour / minute / ص م + clear */
const CSSX=`
.etime{margin:2px 0 12px}
.etime .el{font-size:12px;color:var(--mist);margin-bottom:6px}
.etime .er{display:flex;gap:7px;align-items:center}
.etime select{flex:1;min-width:0;font:inherit;font-size:14px;padding:10px 8px;border-radius:12px}
.etime button{font:inherit;font-size:13px;border-radius:12px;padding:10px 14px;border:1px solid var(--line);background:none;color:var(--snow);cursor:pointer}
.etime button.on{background:linear-gradient(135deg,#FD361B,#FE9003);border-color:transparent;color:#fff}
.etime .ec{margin-top:8px;border-style:dashed}
.etime.none select,.etime.none .eap{opacity:.45}
`;
document.head.insertAdjacentHTML('beforeend','<style id="home2cssx">'+CSSX+'</style>');
window.__lhEditTime=function(t){
  const f=document.querySelector('#sf');if(!f)return {get:function(){return undefined}};
  const v=t&&t.due_time?String(t.due_time).slice(0,5):'';
  let h=9,m=0,ap='am';
  if(v){const a=v.split(':');const H=parseInt(a[0],10);m=parseInt(a[1]||'0',10);ap=H<12?'am':'pm';h=H%12;if(h===0)h=12}
  const st={touched:false,cleared:false};
  const ms=[];for(let i=0;i<60;i+=5)ms.push(i);if(ms.indexOf(m)<0){ms.push(m);ms.sort(function(a,b){return a-b})}
  const box=document.createElement('div');box.className='etime'+(v?'':' none');box.id='etime';
  let hs='';for(let i=1;i<=12;i++)hs+='<option value="'+i+'"'+(i===h?' selected':'')+'>'+AR(i)+'</option>';
  let mo='';ms.forEach(function(x){mo+='<option value="'+x+'"'+(x===m?' selected':'')+'>'+AR(String(x).padStart(2,'0'))+'</option>'});
  box.innerHTML='<div class="el" id="etl"></div><div class="er"><select id="eh" aria-label="الساعة">'+hs+'</select><select id="em" aria-label="الدقيقة">'+mo+'</select><button type="button" class="eap'+(ap==='am'?' on':'')+'" data-ap="am">ص</button><button type="button" class="eap'+(ap==='pm'?' on':'')+'" data-ap="pm">م</button></div><button type="button" class="ec" id="eclr">بدون وقت</button>';
  const pri=f.querySelector('.pri');if(pri)f.insertBefore(box,pri);else f.appendChild(box);
  function cur(){const H=(+box.querySelector('#eh').value%12)+(box.querySelector('.eap.on').dataset.ap==='pm'?12:0);return String(H).padStart(2,'0')+':'+String(+box.querySelector('#em').value).padStart(2,'0')}
  function lab(){const l=box.querySelector('#etl');if(st.cleared||(!st.touched&&!v))l.textContent='الوقت: من غير وقت';else l.textContent='الوقت: '+fmt(mins(cur()))+' '+(box.querySelector('.eap.on').dataset.ap==='pm'?'م':'ص')}
  function touch(){st.touched=true;st.cleared=false;box.classList.remove('none');lab()}
  box.querySelectorAll('select').forEach(function(s){s.onchange=touch});
  box.querySelectorAll('.eap').forEach(function(b){b.onclick=function(){box.querySelectorAll('.eap').forEach(function(x){x.classList.remove('on')});b.classList.add('on');touch()}});
  box.querySelector('#eclr').onclick=function(){st.cleared=true;st.touched=false;box.classList.add('none');lab()};
  lab();
  return {get:function(){if(st.cleared)return null;if(st.touched)return cur();return undefined},state:st};
};


function fixIcons(){
  document.querySelectorAll('svg').forEach(function(s){
    if(s.innerHTML.trim()!=='undefined')return;
    const c=s.closest('[data-open]');const k=c?c.getAttribute('data-open'):'';
    s.innerHTML=(k==='settings')?'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>':'<circle cx="12" cy="12" r="8"/>'
  })
}
const HAR={'Al-Fajr':'الفجر','Morning Athkar':'أذكار الصباح','Al-Duha':'الضحى','Al-Qiyam':'قيام الليل','Night Athkar':'أذكار المساء'};
function arHabits(){
  const root=document.getElementById('habits');if(!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){let v=n.nodeValue;let c=v;for(const k in HAR){if(c.indexOf(k)>-1)c=c.split(k).join(HAR[k])}if(c!==v)n.nodeValue=c}
}
const DOORS=[['tasks','المهام'],['habits','العادات'],['worship','العبادات'],['journal','اليوميات'],['work','الشغل'],['notes','الملاحظات']];
function paintDoors(){
  const host=$1('#daily');if(!host||$1('#sdoors'))return;
  const d=document.createElement('div');d.id='sdoors';
  d.innerHTML=DOORS.map(function(x){return '<button type="button" data-go="'+x[0]+'">'+x[1]+'</button>'}).join('');
  const f=$1('#dfoot');if(f&&f.parentNode===host)host.insertBefore(d,f.nextSibling);else host.appendChild(d);
  d.querySelectorAll('button').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
}

function all(){try{const tl=$1('#tall');if(tl&&tl.textContent.trim()!=='كل المهام')tl.textContent='كل المهام'}catch(e){}try{fixIcons()}catch(e){}try{arHabits()}catch(e){}try{paintDoors()}catch(e){}try{paintArc()}catch(e){}try{paintAlert()}catch(e){}}
all();
[600,1800,4000].forEach(ms=>setTimeout(all,ms));
setInterval(function(){try{paintArc()}catch(e){}try{arHabits()}catch(e){}alertTick()},20000);
try{const hb=document.getElementById('habits');if(hb)new MutationObserver(function(){try{arHabits()}catch(e){}}).observe(hb,{childList:true,subtree:true})}catch(e){}
try{const og=window.go;if(typeof og==='function'){window.go=function(id){const r=og.apply(this,arguments);setTimeout(all,50);return r}}}catch(e){}
document.addEventListener('click',function(e){const b=e.target.closest&&e.target.closest('nav button');if(b)setTimeout(all,80)});
})();
