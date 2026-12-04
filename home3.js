/* home3: doors with live state, domain colours, two-column desktop, tasks grouped by time, hero day line */
(function(){
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $1=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PN=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const ACC={tasks:'var(--lh-accent,#FD361B)',work:'var(--lh-accent,#FD361B)',worship:'var(--lh-accent,#FD361B)',habits:'var(--lh-accent,#FD361B)',journal:'var(--lh-accent,#FD361B)',notes:'var(--lh-accent,#FD361B)'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(',');
const IC={
 tasks:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12l3 3 5-6"/>',
 habits:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
 worship:'<path d="M5 20v-9a7 7 0 0114 0v9M3 20h18M12 4V2"/>',
 journal:'<path d="M6 4h11a2 2 0 012 2v14H8a2 2 0 01-2-2V4zM6 18a2 2 0 012-2h11"/>',
 work:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
 notes:'<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>'};
const svg=(k,w)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:'+(w||20)+'px;height:'+(w||20)+'px">'+IC[k]+'</svg>';
const DOORS=[['tasks','المهام'],['work','الشغل'],['worship','العبادات'],['habits','العادات'],['journal','اليوميات'],['notes','الملاحظات']];

let CSS='';
Object.keys(ACC).forEach(function(k){CSS+='.dom-'+k+'{--a:'+ACC[k]+';--ar:'+rgb(ACC[k])+'}\n'});
CSS+=`
#sdoors{gap:10px!important;grid-template-columns:repeat(2,1fr)!important}
#sdoors button.door{background:var(--lh-surface,#120D0D)!important;border:1px solid var(--lh-line,#3A3A3A)!important;border-radius:16px;position:relative;display:grid;grid-template-columns:42px 1fr;grid-template-rows:auto auto;column-gap:12px;row-gap:3px;align-items:center;text-align:start;padding:13px 16px 13px 14px;min-height:72px;overflow:hidden;font-weight:400}
#sdoors button.door:before{content:"";position:absolute;inset-inline-start:0;top:12px;bottom:12px;width:3px;border-radius:3px;background:var(--a)}
#sdoors .di{grid-row:1/3;width:42px;height:42px;border-radius:13px;display:flex;align-items:center;justify-content:center;color:var(--a);background:rgba(var(--ar),.14)}
#sdoors .dn{font-size:14.5px;font-weight:700;color:var(--snow);align-self:end;overflow-wrap:anywhere;min-width:0}
#sdoors .ds{font-size:12px;color:var(--a);font-weight:600;line-height:1.5;align-self:start;overflow:hidden;min-width:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow-wrap:anywhere;word-break:break-word;max-height:4.6em}
#sdoors .ds.mut{color:var(--mist);font-weight:400}
#sdoors button.door:active{background:rgba(var(--ar),.1)}
#daily .dsec,#daily #tl3,#daily #dfoot{display:none!important}
#agenda .ah{display:flex;align-items:center;justify-content:space-between;margin:17px 2px 8px}
#agenda .ah h2{font-size:14.5px;font-weight:600;color:var(--snow)}
#agenda .ah button{background:none;border:0;color:#FE7A2B;font:inherit;font-size:11.5px;cursor:pointer;padding:0}
#agenda .ag{font-size:11.5px;font-weight:600;color:var(--mist);margin:10px 4px 6px;display:flex;gap:8px;align-items:center}
#agenda .ag i{font-style:normal;font-weight:400;opacity:.8}
#agenda .ag.late{color:#FF6A4D}
#agenda .trow{position:relative}
#agenda .trow .ad{width:8px;height:8px;border-radius:50%;flex:none;background:var(--a)}
@media(max-width:699px){#agenda .ah{margin:12px 2px 4px}#agenda .ag{margin:6px 4px 3px}#agenda .trow{padding:9px 13px;margin-bottom:6px}}
#agenda .more{display:block;width:100%;text-align:center;background:none;border:0;color:var(--mist);font:inherit;font-size:12px;padding:8px;cursor:pointer}
#daily .hero2{display:none}
.hero{padding:18px 22px 20px!important;margin-bottom:14px!important}
.hero p{max-width:100%!important}
#tasks .hero,#habits .hero,#worship .hero,#journal .hero,#notes .hero,#work .hero,#content .hero,#learn .hero,#money .hero,#settings .hero{background:linear-gradient(to left,rgba(10,10,10,.62) 0%,rgba(10,10,10,.80) 60%,rgba(10,10,10,.88) 100%),radial-gradient(120% 90% at 105% 115%,#FE9003 0%,#FE6017 16%,#FD361B 34%,#9C1112 50%,#0A0A0A 85%)!important}
nav button.on{color:var(--lh-accent,#FD361B)!important;background:rgba(253,54,27,.14)!important}
nav button[data-s=tasks].on svg,nav button[data-s=habits].on svg,nav button[data-s=worship].on svg,nav button[data-s=journal].on svg{color:inherit!important;stroke:currentColor!important}
@media(min-width:1100px){
#daily.on{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);column-gap:30px;align-items:start;grid-auto-flow:row}
#daily>.dhead{grid-column:1/-1}
#daily>#dfoot{display:none!important}
#daily>#nx{display:none}
#agenda .ah{margin-top:0}
}
`;
document.head.insertAdjacentHTML('beforeend','<style id="home3css">'+CSS+'</style>');

/* data */
let D=null;try{D=JSON.parse(localStorage.getItem('lhD3')||'null')}catch(e){}
function dayISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(n){const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
async function load(){
  try{
    const t=await sel('tasks','status=neq.archived&select=id,title,area,status,due_date,wont_do_at,position,pinned,pin_order&order=position.asc,created_at.desc&limit=300');
    let n=null;try{n=(await sel('notes','select=id&limit=2000')).length}catch(e){}
    D={tasks:t.filter(function(x){return x.status!=='done'&&!x.wont_do_at}),notes:n==null?(D&&D.notes):n,at:Date.now()};
    try{localStorage.setItem('lhD3',JSON.stringify(D))}catch(e){}
  }catch(e){}
  paint();
}
function dlab(s){if(!s)return '';if(s===dayISO())return 'النهارده';if(s===addDays(1))return 'بكرة';try{return new Date(s+'T00:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'})}catch(e){return s}}
function mins(v){if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),m=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+m}
function pt(k){try{return ls('lhPT'+k)}catch(e){return null}}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function nextPrayer(){
  const d=new Date(),nm=d.getHours()*60+d.getMinutes();
  const T=pt(ymd(d));if(!T)return null;
  for(const x of PN){const m=mins(T[x[0]]);if(m!=null&&m>nm)return{name:x[1],m:m,left:m-nm}}
  const t2=new Date();t2.setDate(t2.getDate()+1);const T2=pt(ymd(t2));
  if(T2){const m=mins(T2.Fajr);if(m!=null)return{name:'الفجر',m:m,left:m+1440-nm,tm:true}}
  return {done:true};
}
const fmt=m=>AR(String(Math.floor(m/60)%24).padStart(2,'0'))+':'+AR(String(m%60).padStart(2,'0'));
function leftTxt(n){const h=Math.floor(n/60),m=n%60;return 'باقي '+(h?AR(h)+' س ':'')+AR(m)+' د'}
function habitsTxt(){const b=$1('#dch b');const t=b?b.textContent.trim():'';return /\d|[٠-٩]/.test(t)?t:null}
function plural(n,one,two,many){return n===0?'مفيش '+many:n===1?one:n===2?two:AR(n)+' '+many}
function states(){
  const o={};const T=D&&D.tasks||[];const today=dayISO();
  const over=T.filter(function(t){return t.due_date&&t.due_date<today}).length;
  o.tasks=T.length?(AR(T.length)+' مفتوحة'+(over?' · '+AR(over)+' متأخرة':'')):'مفيش مهام مفتوحة';
  const w=T.filter(function(t){return t.area==='work'});
  const wd=w.filter(function(t){return t.due_date}).sort(function(a,b){return a.due_date.localeCompare(b.due_date)})[0];
  o.work=wd?(wd.title+' · '+dlab(wd.due_date)):(w.length?AR(w.length)+' شغل مفتوح من غير موعد':'مفيش شغل مفتوح');
  const p=nextPrayer();
  o.worship=!p?'—':p.done?'خلصت صلوات النهارده':(p.name+(p.tm?' بكرة ':' ')+fmt(p.m));
  const h=habitsTxt();o.habits=h?h+' النهارده':'—';
  let un=false;try{un=sessionStorage.getItem('lhJUnlock')==='1'}catch(e){}
  o.journal=un?'مفتوحة':'مقفولة';
  o.notes=D&&D.notes!=null?plural(D.notes,'ملاحظة واحدة','ملاحظتين','ملاحظات'):'—';
  return o;
}
function paintDoors(){
  const host=$1('#sdoors');if(!host)return;
  if(!host.dataset.v3){
    host.dataset.v3='1';
    host.innerHTML=DOORS.map(function(x){return '<button type="button" class="door dom-'+x[0]+'" data-go="'+x[0]+'"><span class="di">'+svg(x[0])+'</span><span class="dn">'+x[1]+'</span><span class="ds mut" data-k="'+x[0]+'">…</span></button>'}).join('');
    host.querySelectorAll('button').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
  }
  const s=states();
  host.querySelectorAll('.ds').forEach(function(e){const v=s[e.dataset.k];if(v!=null&&e.textContent!==v){e.textContent=v}e.classList.toggle('mut',v==='—')});
}
function isPhone(){return window.matchMedia&&matchMedia('(max-width:699px)').matches}
function paintAgenda(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#agenda');
  if(!el){el=document.createElement('div');el.id='agenda';const anchor=$1('#tl3');if(anchor&&anchor.parentNode===host)host.insertBefore(el,anchor.nextSibling);else host.appendChild(el)}
  const T=(D&&D.tasks)||[];const today=dayISO(),tom=addDays(1),wk=addDays(7);
  const rank=function(t){return (t.due_date&&t.due_date<today?0:1)};
  const sorted=T.slice().sort(function(x,y){return rank(x)-rank(y)||(y.pinned?1:0)-(x.pinned?1:0)||(x.due_date||'9999').localeCompare(y.due_date||'9999')});
  const G=[['اليوم','النهارده',function(t){return t.due_date&&t.due_date<=today}],['بكرة','بكرة',function(t){return t.due_date===tom}],['الأسبوع','الأسبوع',function(t){return t.due_date&&t.due_date>tom&&t.due_date<=wk}],['بعد كده','بعد كده',function(t){return !t.due_date||t.due_date>wk}]];
  const cap=isPhone()?3:(window.innerWidth>=1100?2:6);let left=cap,html='';const shown={};
  G.forEach(function(g,gi){
    const items=sorted.filter(function(t){if(shown[t.id])return false;return g[2](t)});
    items.forEach(function(t){shown[t.id]=1});
    if(!items.length||left<=0)return;
    const part=items.slice(0,left);left-=part.length;
    const late=gi===0&&part.some(function(t){return t.due_date&&t.due_date<today});
    html+='<div class="ag'+(late?' late':'')+'">'+g[1]+' <i>'+AR(items.length)+'</i></div>'+part.map(function(t){
      const dom=t.area==='work'?'work':'habits';
      const sub=(t.area==='work'?'شغل':'حياة')+(t.due_date&&gi!==1?' · '+dlab(t.due_date):'')+(t.due_date&&t.due_date<today?' · متأخرة':'');
      return '<div class="trow dom-'+dom+'" data-id="'+esc(t.id)+'"><div class="bx">✓</div><div class="tx"><b class="ti">'+esc(t.title)+'</b><span class="sub">'+esc(sub)+'</span></div><span class="ad"></span></div>'}).join('');
  });
  const rest=T.length-(cap-left);
  if(!T.length)html='<div class="dempty">مفيش مهام مفتوحة. دوس + واكتب اللي في دماغك.</div>';
  else if(rest>0&&!isPhone())html+='<button class="more" type="button" id="agm">و ‏'+AR(rest)+' تانية ›</button>';
  const key=html+(isPhone()?'p':'d');
  if(el.dataset.k===key)return;el.dataset.k=key;
  el.innerHTML='<div class="ah"><h2>المهام</h2><button type="button" id="agall">كل المهام</button></div>'+html;
  const a=$1('#agall');if(a)a.onclick=function(){go('tasks')};
  const m=$1('#agm');if(m)m.onclick=function(){go('tasks')};
  el.querySelectorAll('.trow').forEach(function(r){r.onclick=async function(){
    const id=r.dataset.id;try{await upd('tasks',id,{status:'done',done_at:new Date().toISOString()});if(D){D.tasks=D.tasks.filter(function(x){return x.id!==id})}if(window.paintToday)window.paintToday();load()}catch(x){try{toast(x.message,1)}catch(e){}}}});
}
function paintHero(){
  const T=(D&&D.tasks)||[];const p=nextPrayer();const h=habitsTxt();
  const parts=[];
  parts.push(T.length?('باقي '+AR(T.length)+(T.length===1?' مهمة':' مهام')):'مفيش مهام مفتوحة');
  if(p&&!p.done)parts.push(p.name+' '+fmt(p.m));
  if(h)parts.push('عادات '+h);
  const txt=parts.join(' · ');
  ['tasks','habits','worship','journal','more'].forEach(function(id){const e=document.querySelector('#'+id+' .hero p');if(e&&e.textContent!==txt)e.textContent=txt});
}

/* ===== sky arc ===== */
const SKYCSS=`
#sunarc{display:none!important}
#sky{position:relative;overflow:hidden;margin:0 -20px 4px;padding:6px 12px 20px;transition:background 1.2s cubic-bezier(.05,.7,.1,1);--tx:#fff;--tm:rgba(255,255,255,.74)}
#sky.lt{--tx:#1C1C1C;--tm:#5A5A5A}
#sky svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto;overflow:visible}
@media(min-width:760px){
 #sky{display:flex;align-items:center;gap:26px;padding:10px 18px 14px}
 #sky svg{flex:1 1 auto;max-width:520px;margin:0;min-width:0}
 #sky .skt{flex:0 0 auto;margin:0;min-width:190px;text-align:start}
 #sky .skn{font-size:13px}
 #sky .skb b.cd{justify-content:flex-start}
}
#sky text{font-family:inherit}
#sky .pn{font-size:11px;font-weight:600;fill:var(--tm)}
#sky .pt{font-size:10px;fill:var(--tm);opacity:.92}
#sky .pn.nx{fill:var(--tx);font-weight:800}
#sky .pt.nx{fill:var(--tx);opacity:1;font-weight:700}
#sky .skt{text-align:center;margin-top:4px;color:var(--tx);direction:rtl}
#sky .skn{font-size:15px;font-weight:700;opacity:.92}
#sky .skb{line-height:1.15;margin-top:4px;direction:rtl;text-align:center}
#sky .skb b.cd{display:flex;direction:rtl;align-items:baseline;justify-content:center;gap:7px;font-size:34px;font-weight:800;letter-spacing:0;unicode-bidi:isolate}
#sky .skb b.cd .w{direction:rtl;unicode-bidi:isolate;white-space:nowrap;display:block}
#sky .skb b.cd .v{direction:ltr;unicode-bidi:isolate;white-space:nowrap;display:block;font-variant-numeric:tabular-nums}
#sky .skb b.cd .k{direction:rtl;unicode-bidi:isolate;white-space:nowrap;display:block;margin-inline-start:-3px}
#sky .skb b.cd .v+.k{margin-inline-end:8px}


#sky .halo{transform-box:fill-box;transform-origin:center;animation:breathe 5s ease-in-out infinite alternate}
@keyframes breathe{from{opacity:.55;transform:scale(.94)}to{opacity:1;transform:scale(1.1)}}
#sky .tw{animation:tw 6s ease-in-out infinite alternate}
#sky .tw2{animation-delay:-2s;animation-duration:7s}
#sky .tw3{animation-delay:-4s;animation-duration:5s}
@keyframes tw{from{opacity:.35}to{opacity:.95}}
#sky .pulse{transform-box:fill-box;transform-origin:center;animation:pls 1.6s cubic-bezier(.05,.7,.1,1) 1}
@keyframes pls{0%{transform:scale(1)}35%{transform:scale(2.4)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){#sky .halo,#sky .tw,#sky .pulse{animation:none}}
#sdoors{display:grid!important}
@media(min-width:1100px){
#daily.on{grid-template-rows:auto auto 1fr}
#daily>#sky{grid-column:1/-1!important;grid-row:2!important}
#daily>#agenda{grid-column:1!important;grid-row:3!important}
#daily>#strip{grid-column:2!important;grid-row:3!important;align-self:start}
#daily>#sdoors{grid-column:2!important;grid-row:3!important;margin-top:56px!important;align-self:start}
#sdoors button.door{min-height:68px!important}
#daily>#sdoors{margin-top:42px!important}
#sdoors button.door{min-height:60px!important}
#sky{display:flex!important;align-items:center;justify-content:center;gap:56px;padding:6px 40px 12px}
#sky svg{width:400px;max-width:400px;margin:0}
#sky .skt{margin:0;min-width:240px}
}
`;
document.head.insertAdjacentHTML('beforeend','<style id="home3sky">'+SKYCSS+'</style>');
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,f)=>{const A=hx(a),B=hx(b);return A.map((v,i)=>Math.round(v+(B[i]-v)*f))};
const rgbs=c=>'rgb('+c.join(',')+')';
const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
function skyKeys(T){
  const fj=mins(T.Fajr),sr=mins(T.Sunrise)||fj+85,dh=mins(T.Dhuhr),as=mins(T.Asr),mg=mins(T.Maghrib),is=mins(T.Isha);
  const NT=['#050816','#121035'];
  const K=[[fj-70,NT[0],NT[1]],[fj,'#0B1030','#2A1B54'],[sr,'#4A3070','#FF7A3D'],[sr+60,'#FFB86B','#FFE2B8'],[dh,'#FFE9C2','#FFF7E6'],[as,'#FFD08A','#FFEBCB'],[mg-35,'#FFA24D','#FFC98A'],[mg,'#8A1B2E','#FF4D1F'],[mg+30,'#2A0F2E','#7A1F3A'],[is,'#080A1E','#1C1240']];
  K.push([K[0][0]+1440,NT[0],NT[1]]);
  return K;
}
function skyAt(K,nm){
  if(nm<K[0][0])nm+=1440;
  for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(nm>=a[0]&&nm<=b[0]){const f=(nm-a[0])/Math.max(1,b[0]-a[0]);return {top:mix(a[1],b[1],f),bot:mix(a[2],b[2],f)}}}
  return {top:hx(K[0][1]),bot:hx(K[0][2])};
}
const STARS=[[30,14,1.2,1],[62,40,.9,2],[96,18,1.4,3],[128,52,.8,1],[160,12,1,2],[196,30,1.3,3],[228,16,.9,1],[262,44,1.2,2],[296,20,1,3],[322,50,.8,1],[46,70,.8,3],[214,64,.9,2],[110,74,.7,1],[280,72,.8,3],[330,26,1.1,2],[14,38,.8,2]];
function ptu(u,rx,ry,cx,base){const x=cx+rx*(1-2*u);const k=Math.max(0,1-Math.pow((x-cx)/rx,2));return [x,base-ry*Math.sqrt(k)]}
let skyBusy=false,skyDone=false,skyU=null,skyNight=false;
function paintSky(au){
  if(skyBusy&&au==null)return;
  const host=$1('#daily');if(!host)return;
  const d=new Date(),nm=d.getHours()*60+d.getMinutes();
  const T=pt(ymd(d));
  let el=$1('#sky');
  if(!T||mins(T.Fajr)==null||mins(T.Isha)==null){if(el)el.style.display='none';const o=$1('#sunarc');if(o)o.style.setProperty('display','block','important');return}
  if(!el){el=document.createElement('div');el.id='sky';const st=$1('#strip');if(st&&st.parentNode===host)host.insertBefore(el,st);else host.insertBefore(el,host.children[1]||null)}
  el.style.display='';
  try{const mn=$1('main'),cs=getComputedStyle(mn);el.style.marginLeft=(-parseFloat(cs.paddingLeft)||0)+'px';el.style.marginRight=(-parseFloat(cs.paddingRight)||0)+'px'}catch(e){}
  const ms=PN.map(function(x){return mins(T[x[0]])});
  if(ms.some(function(v){return v==null})||ms[4]<=ms[0])return;
  const fj=ms[0],is=ms[4],mg=ms[3];
  const W=340,cx=170,rx=146,ry=84,base=100;
  const K=skyKeys(T);const sk=skyAt(K,nm);
  const night0=nm<fj||nm>=is;
  const thDark=document.documentElement.getAttribute('data-theme')!=='light';
  if(thDark){
    const tT=hex(sk.top),tB=hex(sk.bot);
    if(night0){sk.top=hx('#0A0A0A');sk.bot=hx('#140B09')}
    else{sk.top=mix('#0A0A0A',tT,.10);sk.bot=mix('#170C09',tB,.08)}
  }
  const L=(lum(sk.top)+lum(sk.bot))/2;const light=L>0.42;
  el.className=light?'lt':'';
  el.style.background='linear-gradient(180deg,'+rgbs(sk.top)+' 0%,'+rgbs(sk.bot)+' 100%)';
  const night=nm<fj||nm>=is;const moon=nm>=mg||nm<fj;
  let u;
  if(nm>=fj&&nm<is)u=(nm-fj)/(is-fj);
  else{const n2=nm>=is?nm:nm+1440;const len=fj+1440-is;u=1-(n2-is)/len}
  u=Math.max(0,Math.min(1,u));
  skyU=u;skyNight=night;
  if(au!=null)u=au;
  const dark=L<0.22;
  const glowC=dark?(night?'#F6F0F0':'#FE9003'):'#9C1112';
  const aheadC=light?'rgba(28,28,28,.34)':'rgba(246,240,240,.38)';
  const p0=ptu(0,rx,ry,cx,base),p1=ptu(1,rx,ry,cx,base);
  const arc=function(a,b){return 'M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' A '+rx+' '+ry+' 0 0 0 '+b[0].toFixed(1)+' '+b[1].toFixed(1)};
  const q=ptu(u,rx,ry,cx,base);
  const trav=night?arc(p1,q):arc(p0,q);
  let stars='';
  const so=L<0.06?1:L<0.22?(0.22-L)/0.16:0;
  if(so>0.02)stars='<g opacity="'+so.toFixed(2)+'">'+STARS.map(function(s){return '<circle class="tw'+(s[3]>1?' tw'+s[3]:'')+'" cx="'+s[0]+'" cy="'+(s[1]*0.9)+'" r="'+s[2]+'" fill="#fff"/>'}).join('')+'</g>';
  const pulsed=(function(){try{return JSON.parse(sessionStorage.getItem('lhPulse')||'{}')}catch(e){return {}}})();
  let nxi=-1;for(let i=0;i<5;i++){if(ms[i]>nm){nxi=i;break}}
  const pts=PN.map(function(x,i){return ptu((ms[i]-fj)/(is-fj),rx,ry,cx,base)});
  let dots='',lab='';
  /* labels: one row; any label that would touch the previous one drops to a second row */
  const order=[0,1,2,3,4].sort(function(a,b){return pts[a][0]-pts[b][0]});
  const LW=PN.map(function(x){return Math.max(x[1].length*6.9,32)+4});
  pts.forEach(function(P){P.lx=P[0]});
  for(let it=0;it<30;it++){
    let moved=false;
    for(let j=0;j<4;j++){
      const a=order[j],b=order[j+1],need=(LW[a]+LW[b])/2+1,gap=pts[b].lx-pts[a].lx;
      if(gap<need){const d=(need-gap)/2;pts[a].lx-=d;pts[b].lx+=d;moved=true}
    }
    pts[order[0]].lx=Math.max(20,pts[order[0]].lx);
    pts[order[4]].lx=Math.min(W-18,pts[order[4]].lx);
    if(!moved)break;
  }
  const rows=1;
  PN.forEach(function(x,i){
    const P=pts[i],passed=ms[i]<=nm;
    let cls='';const k=ymd(d)+x[0];
    if(passed&&nm-ms[i]<=4&&!pulsed[k]){cls='pulse';pulsed[k]=1;try{sessionStorage.setItem('lhPulse',JSON.stringify(pulsed))}catch(e){}}
    const nearSun=Math.abs(P[0]-q[0])<15;
    if(!nearSun)dots+='<circle class="'+cls+'" cx="'+P[0].toFixed(1)+'" cy="'+P[1].toFixed(1)+'" r="4.6" fill="'+(passed?glowC:(light?'#FFFFFF':'rgba(10,10,30,.55)'))+'" stroke="'+(passed?glowC:'var(--tx)')+'" stroke-width="1.6"/>';
    const y=base+19, LX=(P.lx||P[0]).toFixed(1);
    lab+='<text class="pn'+(i===nxi?' nx':'')+'" x="'+LX+'" y="'+y+'" text-anchor="middle">'+x[1]+'</text><text class="pt'+(i===nxi?' nx':'')+'" x="'+LX+'" y="'+(y+13)+'" text-anchor="middle">'+fmt(ms[i])+'</text>';
  });
  let body;
  if(moon){
    body='<circle class="halo" cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="24" fill="url(#hm)"/>'
     +'<path d="M'+q[0].toFixed(1)+' '+(q[1]-10).toFixed(1)+' a10 10 0 1 0 0 20 a8 8 0 1 1 0 -20z" fill="#EEF2FF"/>';
  }else{
    body='<circle class="halo" cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="26" fill="url(#hs)"/>'
     +'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="9" fill="url(#sc)"/>';
  }
  let nmTxt,bigTxt,bigHtml;
  const dur=function(n){return (Math.floor(n/60)?AR(Math.floor(n/60))+' س ':'')+AR(n%60)+' د'};
  const NB='\u00A0';
  const parts=function(n){const h=Math.floor(n/60),m=n%60;
    return '<span class="w">باقي</span>'+(h?('<span class="v">'+AR(h)+'</span><span class="k">س</span>'):'')+'<span class="v">'+AR(m)+'</span><span class="k">د</span>'};
  if(nxi>=0){nmTxt=PN[nxi][1]+' '+fmt(ms[nxi]);bigTxt=dur(ms[nxi]-nm);bigHtml=parts(ms[nxi]-nm)}
  else{nmTxt='الفجر بكرة '+fmt(fj);bigTxt=dur(fj+1440-nm);bigHtml=parts(fj+1440-nm)}
  const H=base+19+(rows-1)*28+22;
  const defs='<defs><radialGradient id="hs"><stop offset="0" stop-color="#FE9003" stop-opacity=".75"/><stop offset="1" stop-color="#FE9003" stop-opacity="0"/></radialGradient>'
   +'<radialGradient id="hm"><stop offset="0" stop-color="#F6F0F0" stop-opacity=".6"/><stop offset="1" stop-color="#F6F0F0" stop-opacity="0"/></radialGradient>'
   +'<radialGradient id="sc" cx=".4" cy=".35"><stop offset="0" stop-color="#FE9003"/><stop offset="1" stop-color="#FD361B"/></radialGradient>'
   +'<filter id="gl" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
  el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(nmTxt+' باقي '+bigTxt)+'">'+defs+stars
   +'<line x1="4" y1="'+base+'" x2="'+(W-4)+'" y2="'+base+'" stroke="'+aheadC+'" stroke-width="1" stroke-dasharray="3 5"/>'
   +'<path d="'+arc(p0,p1)+'" fill="none" stroke="'+aheadC+'" stroke-width="3" stroke-linecap="round"/>'
   +'<path d="'+trav+'" fill="none" stroke="'+glowC+'" stroke-width="9" stroke-linecap="round" opacity=".55" filter="url(#gl)"/>'
   +'<path d="'+trav+'" fill="none" stroke="'+glowC+'" stroke-width="3.2" stroke-linecap="round"/>'
   +dots+body+lab+'</svg>'
   +'<div class="skt"><div class="skn">'+esc(nmTxt)+'</div><div class="skb"><b class="cd">'+bigHtml+'</b></div></div>';
}
function skyIntro(){
  if(skyDone)return;const dd=$1('#daily');if(!dd||!dd.classList.contains('on')||!$1('#sky')||$1('#sky').style.display==='none'||skyU==null)return;
  skyDone=true;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const to=skyU,from=skyNight?1:0;if(Math.abs(to-from)<0.02)return;
  const t0=performance.now(),dur=1100;skyBusy=true;
  const ease=function(x){return 1-Math.pow(1-x,3.2)};
  (function step(now){let x=Math.min(1,(now-t0)/dur);
    try{paintSky(from+(to-from)*ease(x))}catch(e){x=1}
    if(x<1)requestAnimationFrame(step);else{skyBusy=false;try{paintSky()}catch(e){}}})(t0);
}
function paint(){try{paintSky()}catch(e){}try{skyIntro()}catch(e){}try{paintDoors()}catch(e){}try{paintAgenda()}catch(e){}try{paintHero()}catch(e){}}
paint();
load();
[700,1800,4000].forEach(function(ms){setTimeout(paint,ms)});
setInterval(paint,10000);
setInterval(load,90000);
try{window.addEventListener('resize',function(){const a=$1('#agenda');if(a)a.dataset.k='';paint()})}catch(e){}
try{const og=window.paintToday;if(typeof og==='function'){window.paintToday=function(){const r=og.apply(this,arguments);try{Promise.resolve(r).then(function(){load()})}catch(e){load()}return r}}}catch(e){}
document.addEventListener('click',function(e){const b=e.target.closest&&e.target.closest('nav button');if(b)setTimeout(paint,120)});
})();
