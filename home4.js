/* home4: spiritual home — حالتي النهاردة, ذكر الساعة, windowed adhkar, quran, ayah line */
(function(){
const $1=s=>document.querySelector(s),$$=s=>Array.prototype.slice.call(document.querySelectorAll(s));
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const pad=n=>String(n).padStart(2,'0');
function today(){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function nowM(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function mins(v){if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),m=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+m}
function fmt(m){return T12m(m)}
function times(){try{return ls.get('lhPT'+today())}catch(e){return null}}
function safe(k,d){try{const v=ls.get(k);return v==null?d:v}catch(e){return d}}

const CSS=`
#agenda,#dfoot,#tl3{display:none!important}
#hlc{font-size:11px;color:var(--mist);margin:2px 2px 6px;letter-spacing:.2px}
#hala{display:flex;align-items:center;gap:2px;flex-wrap:wrap;margin:0 0 8px;padding:0 2px;overflow:visible}
#hala button{display:flex;align-items:baseline;gap:6px;padding:9px 10px;border:0;border-radius:10px;background:none;color:var(--snow);font:inherit;cursor:pointer;white-space:nowrap;flex:0 0 auto;transition:background .3s cubic-bezier(.05,.7,.1,1)}
#hala button:active{background:rgba(127,127,127,.12)}
#hala b{font-size:16px;font-weight:800;letter-spacing:0;color:var(--a)}
#hala span{font-size:12.5px;color:var(--mist);line-height:1.2}
#hala i{display:none}
#hlc{display:none}
#dhk{margin:0 0 10px;padding:16px 18px 14px;border-radius:22px;background:var(--card,rgba(255,255,255,.04));border:1px solid var(--line,#2a1c19);position:relative;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;text-align:center;transition:transform .35s cubic-bezier(.05,.7,.1,1)}
#dhk:active{transform:scale(.985)}
#dhk:before{content:"";position:absolute;inset:0;background:radial-gradient(90% 120% at 50% -20%,rgba(253,54,27,.14),transparent 62%);pointer-events:none}
#dhk .dh-t{font-size:11px;color:var(--mist);letter-spacing:.4px;margin-bottom:6px}
#dhk .dh-x{font-size:30px;font-weight:700;line-height:1.55;color:var(--snow);margin:0 0 10px}
#dhk .dh-r{display:flex;align-items:center;justify-content:center;gap:10px}
#dhk .dh-n{font-size:24px;font-weight:800;color:var(--lh-accent,#FD361B);letter-spacing:0;line-height:1}
#dhk .dh-u{font-size:11px;color:var(--mist)}
#dhk .dh-b{width:100%;height:3px;border-radius:3px;background:rgba(127,127,127,.2);margin-top:10px;overflow:hidden}
#dhk .dh-b i{display:block;height:100%;background:var(--lh-accent,#FD361B);border-radius:3px;transition:width .5s cubic-bezier(.05,.7,.1,1)}
#win{margin:0 0 10px;padding:14px 16px;border-radius:20px;background:var(--card,rgba(255,255,255,.04));border:1px solid var(--line,#2a1c19);position:relative;overflow:hidden;display:none}
#win.on{display:block;animation:winIn .5s cubic-bezier(.05,.7,.1,1) 1}
@keyframes winIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#win:before{content:"";position:absolute;inset-inline-start:0;top:0;bottom:0;width:3px;background:var(--a)}
#win .wh{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
#win .wn{font-size:15px;font-weight:800;color:var(--snow)}
#win .wt{font-size:11px;color:var(--mist)}
#win .wd{font-size:12.5px;color:var(--mist);margin-top:5px;line-height:1.6}
#win .wr{display:flex;align-items:center;gap:10px;margin-top:10px}
#win .wb{flex:1;height:3px;border-radius:3px;background:rgba(127,127,127,.2);overflow:hidden}
#win .wb i{display:block;height:100%;background:var(--a);border-radius:3px;transition:width .5s cubic-bezier(.05,.7,.1,1)}
#win .wo{border:0;background:none;color:var(--a);font:inherit;font-size:12.5px;font-weight:700;padding:0;cursor:pointer;white-space:nowrap}
#qr{margin:0 0 10px;padding:13px 16px;border-radius:20px;background:var(--card,rgba(255,255,255,.04));border:1px solid var(--line,#2a1c19);display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;cursor:pointer}
#qr .qn{font-size:14px;font-weight:800;color:var(--snow)}
#qr .qs{font-size:11.5px;color:var(--mist);margin-top:3px}
#qr .qb{display:flex;align-items:center;gap:10px}
#qr .qb b{font-size:19px;font-weight:800;color:var(--lh-accent,#FD361B)}
#qr .qb span{font-size:11px;color:var(--mist)}
#qr .qo{border:0;background:none;color:var(--mist);font:inherit;font-size:16px;padding:2px 4px;cursor:pointer}
#plb{color:var(--snow)}
#plb .pld{background:var(--sun,#FE9003)}
#plt{color:var(--snow);opacity:.94}
#agm{color:var(--snow);opacity:.86}
html[data-theme=light] :is(#tasks,#habits,#worship,#more) .hero,
html[data-theme=light] :is(#tasks,#habits,#worship,#more) .hero :is(h1,p,small,span,div){color:#2b190f!important}
.chip{min-height:38px;padding:9px 14px!important}
#tkm button{min-height:34px;padding:7px 11px!important}
button.x,.x{min-width:40px;min-height:40px}
.chk{min-width:30px;min-height:30px}
.ttoggle{width:40px!important;height:40px!important}
#line{margin:10px 0 104px;padding:0;display:grid;gap:10px}
#line .ln{border-radius:20px;padding:14px 18px;text-align:center;background:linear-gradient(160deg,rgba(254,144,3,.10),rgba(254,144,3,.03));border:1px solid rgba(254,144,3,.28)}
#line .ln b{display:block;font-size:12px;font-weight:700;color:var(--sun,#FE9003);letter-spacing:.3px;margin-bottom:4px;opacity:1}
#line .ln span{display:block;font-size:17px;line-height:1.9;color:var(--snow);opacity:1}
#line .ln small{display:block;font-size:12px;color:var(--mist);margin-top:2px}
@media (min-width:900px){#line{grid-template-columns:1fr 1fr}}
@media(min-width:1100px){
 #daily.on{grid-template-columns:minmax(0,1.06fr) minmax(0,1fr)!important;grid-auto-rows:auto;column-gap:30px}
 #daily>#sky{grid-column:1/-1!important;grid-row:2!important}
 #daily>#hala{grid-column:1/-1!important;grid-row:3!important;margin:0 0 12px}
 #daily>#dhk{grid-column:1/-1!important;grid-row:4!important}
 #daily>#win{grid-column:1/-1!important;grid-row:5!important}
 #daily>#strip{grid-column:1/-1!important;grid-row:6!important;align-self:start}
 #daily>#qr{grid-column:1/-1!important;grid-row:7!important}
 #daily>#sdoors{grid-column:1/-1!important;grid-row:8!important;margin-top:10px!important}
 #daily>#line{grid-column:1/-1!important;grid-row:9!important;text-align:center;padding:0}
 #dhk .dh-x{font-size:27px}
}
`;
document.head.insertAdjacentHTML('beforeend','<style id="home4css">'+CSS+'</style>');

const DHIKR=[['سبحان الله','var(--lh-accent,#FD361B)'],['الحمد لله','var(--lh-accent,#FD361B)'],['لا إله إلا الله','var(--lh-accent,#FD361B)'],['الله أكبر','var(--lh-accent,#FD361B)'],['أستغفر الله','var(--lh-accent,#FD361B)'],['لا حول ولا قوة إلا بالله','#E08A2B'],['الصلاة على النبي ﷺ','var(--lh-accent,#FD361B)']];
const AYAT=[['وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ','النجم ٣٩'],['إِنَّ مَعَ الْعُسْرِ يُسْرًا','الشرح ٦'],['وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ','الكهف ٢٤'],['إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ','النحل ١٢٨'],['وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ','غافر ٦٠'],['فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ','البقرة ١٥٢'],['وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ','الطلاق ٣']];
const DUAA=[['اللهم إني أسألك العفو والعافية في الدنيا والآخرة','أبو داود'],['اللهم أعني على ذكرك وشكرك وحسن عبادتك','أبو داود'],['ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار','البقرة ٢٠١'],['اللهم إني أسألك الهدى والتقى والعفاف والغنى','مسلم'],['اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم','البخاري'],['اللهم اجعل قلبي مطمئنًا بذكرك','دعاء'],['اللهم بلّغنا ما نرجو واجعل خير أيامنا يوم نلقاك','دعاء']];

let PL={},AK={},loaded=0;
/* once العبادات has loaded, اليوم reads its live store: one source, no second copy that can disagree */
function AKs(){return (window.__lhOK&&window.__lhAK)?window.__lhAK():AK}
function PLs(){if(window.__lhOK&&window.__lhPLs){var p=window.__lhPLs(),o={};for(var k in p)if(p[k]&&p[k].prayed)o[k]=1;return o}return PL}
function hasSess(){try{var j=JSON.parse(localStorage.lhSess||'{}');return !!(j&&j.access)}catch(e){return false}}
async function loadLogs(){
  if(!hasSess())return false;
  /* an empty answer is only believable once the session is proven to work: habits always has rows for him,
     so an empty habits answer means the session is not attached yet and nothing may be painted as zero */
  let c;try{c=await sel('habits','select=id&limit=1')}catch(e){return false}
  if(!c||!c.length)return false;
  let ok=0;
  try{const pl=await sel('prayer_log','log_date=eq.'+today()+'&select=prayer,prayed');PL={};pl.forEach(function(r){if(r.prayed)PL[r.prayer]=1});ok++}catch(e){}
  try{const ak=await sel('adhkar_log','log_date=eq.'+today()+'&select=item,count');AK={};ak.forEach(function(r){AK[r.item]=r.count||0});ok++}catch(e){}
  if(ok===2)loaded=Date.now();
  return ok===2;
}

/* ---- حالتي النهاردة ---- */
function quranState(){
  let q=safe('lhQ',{});if(!q.d)q.d=today();
  if(q.d!==today()){q.d=today();q.n=0}
  if(q.p==null)q.p=1;if(!q.t)q.t=4;if(q.n==null)q.n=0;
  ls.set('lhQ',q);
  return q;
}
function salawat(){let s=safe('lhSW',{});if(s.d!==today())s={d:today(),n:0,t:s.t||100};if(!s.t)s.t=100;return s}

/* ---- عدادات النهارده (ورد القرآن والصلاة على النبي) بتتخزن في الداتابيز كمان، عشان تفضل معاك لو فتحت من جهاز تاني ---- */
let KVS=null,kvT=null;
function kvUser(){try{const a=String((typeof S!=='undefined'&&S&&S.access)||'').split('.')[1];if(!a)return null;const j=JSON.parse(atob(a.replace(/-/g,'+').replace(/_/g,'/')));return j&&j.sub||null}catch(e){return null}}
function kvAdopt(d){
 if(!d||typeof d!=='object')return;
 try{
  if(d.wird&&d.wird.d===today()){const q=safe('lhQ',{})||{};const n=Number(d.wird.n)||0;
   if(q.d!==today()||n>(Number(q.n)||0))ls.set('lhQ',{d:today(),n:n,p:Number(d.wird.p)||q.p||1,t:Number(d.wird.t)||q.t||4})}
  if(d.salawat&&d.salawat.d===today()){const s2=safe('lhSW',{})||{};const n=Number(d.salawat.n)||0;
   if(s2.d!==today()||n>(Number(s2.n)||0))ls.set('lhSW',{d:today(),n:n,t:Number(d.salawat.t)||s2.t||100})}
 }catch(e){}
}
async function kvPull(){
 if(typeof sel!=='function'||!navigator.onLine||typeof S==='undefined'||!S)return;
 try{const r=await sel('settings','select=data&limit=1');const row=r&&r[0];
  if(row&&row.data&&typeof row.data==='object'){KVS=row.data;kvAdopt(row.data);paintAll()}
 }catch(e){}
}
function kvPush(){clearTimeout(kvT);kvT=setTimeout(kvSend,700)}
async function kvSend(){
 if(KVS==null){try{const r=await sel('settings','select=data&limit=1');KVS=(r&&r[0]&&r[0].data&&typeof r[0].data==='object')?r[0].data:{}}catch(e){KVS=KVS||{}}}
 const q=quranState(),s2=salawat();
 const data=Object.assign({},(KVS&&typeof KVS==='object')?KVS:{},{wird:{d:q.d,n:q.n,p:q.p,t:q.t},salawat:{d:s2.d,n:s2.n,t:s2.t}});
 KVS=data;
 if(!navigator.onLine||typeof token!=='function')return;
 const u=kvUser();if(!u)return;
 try{const tk=await token();
  await fetch(SB+'/rest/v1/settings?on_conflict=user_id',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+tk,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},
   body:JSON.stringify([{user_id:u,data:data,updated_at:new Date().toISOString()}])});
 }catch(e){}
}
function adhkarTotals(){
  let done=0,tot=0;['sabah','masa','salah'].forEach(function(g){const arr=(typeof AD!=='undefined'&&AD[g])?AD[g]:[];arr.forEach(function(i){tot++;if((AKs()[i[0]]||0)>=i[2])done++})});
  return {done:done,tot:tot};
}
function paintHala(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#hala');
  if(!el){el=document.createElement('div');el.id='hala';const sky=$1('#sky');host.insertBefore(el,sky?sky.nextSibling:host.children[1]||null)}
  const T=times();const np=(typeof WP!=='undefined'?WP:[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']]);
  const pc=np.filter(function(p){return PLs()[p[0]]}).length;
  const ad=adhkarTotals();const q=quranState();const s=salawat();
  const tiles=[
    ['worship','var(--lh-accent,#FD361B)',loaded?AR(pc)+' من ٥':'…','الصلوات'],
    ['worship','var(--lh-accent,#FD361B)',loaded?(ad.tot?AR(ad.done)+' من '+AR(ad.tot):'—'):'…','الأذكار'],
    ['quran','var(--lh-accent,#FD361B)',loaded?AR(q.n)+' من '+AR(q.t):'…','ورد القرآن'],
    ['salawat','var(--lh-accent,#FD361B)',loaded?AR(s.n)+' من '+AR(s.t):'…','الصلاة على النبي']
  ];
  const sig=tiles.map(function(t){return t[2]+t[3]}).join('|');
  let cap=$1('#hlc');
  if(!cap){cap=document.createElement('div');cap.id='hlc';cap.textContent='حالتي النهاردة';host.insertBefore(cap,el)}
  if(el.dataset.k!==sig){
    el.dataset.k=sig;
    el.innerHTML=tiles.map(function(t){return '<button type="button" data-h="'+t[0]+'" style="--a:'+t[1]+'"><i></i><b>'+t[2]+'</b><span>'+t[3]+'</span></button>'}).join('');
    el.querySelectorAll('button').forEach(function(b){b.onclick=function(){const k=b.dataset.h;
      if(k==='salawat'){const s2=salawat();s2.n++;ls.set('lhSW',s2);if(navigator.vibrate)navigator.vibrate(12);paintHala();kvPush();return}
      if(k==='quran'){const c=$1('#qr');if(c){c.scrollIntoView({block:'center',behavior:'smooth'});c.style.transform='scale(1.015)';setTimeout(function(){c.style.transform=''},420)}return}
      go('worship');const w=adhkarWindow();setTimeout(function(){const b=$1('#wseg [data-t="'+(w?w.tab:'sabah')+'"]');if(b)b.click()},220);
    }});
  }
}

function nextPrayerName(T){
  if(!T)return null;const nm=nowM();
  const np=(typeof WP!=='undefined'?WP:[]);
  for(const p of np){const m=mins(T[p[0]]);if(m!=null&&m>nm)return {k:p[0],n:p[1],m:m}}
  return {k:'Fajr',n:'الفجر',m:null,tm:1};
}

/* ---- ذكر الساعة ---- */
const GOALS=[33,33,100,33,100,100,100];
function dhikrIdx(){const st=Math.floor(Date.now()/3600000)%DHIKR.length;let c={};try{c=dhikrStore().c||{}}catch(e){}
  for(let k=0;k<DHIKR.length;k++){const i=(st+k)%DHIKR.length;if((c[i]||0)<GOALS[i])return i}return st}
function dhikrStore(){
  let s=safe('lhDZ',{});if(s.d!==today())s={d:today(),c:{}};if(!s.c)s.c={};
  return s;
}
function paintDhk(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#dhk');
  if(!el){el=document.createElement('div');el.id='dhk';const h=$1('#hala');host.insertBefore(el,(h||$1('#sky')).nextSibling);el.onclick=function(){const i=dhikrIdx();const s=dhikrStore();s.c[i]=(s.c[i]||0)+1;ls.set('lhDZ',s);if(s.c[i]===GOALS[i]){try{toast('ما شاء الله، كملت '+DHIKR[i][0])}catch(e){}}if(navigator.vibrate)navigator.vibrate(10);paintDhk()}}
  const i=dhikrIdx(),s=dhikrStore(),n=s.c[i]||0,d=DHIKR[i];
  const tot=Object.keys(s.c).reduce(function(a,k){return a+s.c[k]},0);
  const sig=i+'|'+n+'|'+tot;
  if(el.dataset.k===sig)return;el.dataset.k=sig;
  const goal=GOALS[i];
  el.innerHTML='<div class="dh-t">ذكر الساعة · '+AR(i+1)+' من '+AR(DHIKR.length)+'</div>'
   +'<div class="dh-x" style="color:'+d[1]+'">'+d[0]+'</div>'
   +'<div class="dh-r"><span class="dh-n" style="color:'+d[1]+'">'+AR(n)+'</span><span class="dh-u">من '+AR(goal)+' · إجمالي النهارده '+AR(tot)+'</span></div>'
   +'<div class="dh-b"><i style="width:'+Math.min(100,n/goal*100)+'%;background:'+d[1]+'"></i></div>';
}

/* ---- windowed adhkar ---- */
function windows(){
  const T=times();if(!T)return [];
  const nm=nowM(),out=[];
  const f=mins(T.Fajr),dh=mins(T.Dhuhr),as=mins(T.Asr),mg=mins(T.Maghrib),is=mins(T.Isha),sr=mins(T.Sunrise);
  if(f!=null){[[f,'الفجر'],[dh,'الظهر'],[as,'العصر'],[mg,'المغرب'],[is,'العشاء']].forEach(function(p){if(p[0]!=null&&nm>=p[0]&&nm<p[0]+20)out.push({k:'salah',p:1,n:'أذكار ما بعد الصلاة',w:'بعد '+p[1],d:'أول ٢٠ دقيقة بعد الصلاة',tab:'salah',a:'var(--lh-accent,#FD361B)',from:p[0],to:p[0]+20})})}
  if(f!=null&&sr!=null&&nm>=f&&nm<sr)out.push({k:'sabah',p:2,n:'أذكار الصباح',w:fmt(f)+' — '+fmt(sr),d:'من الفجر لحد الشروق',tab:'sabah',a:'#E08A2B',from:f,to:sr});
  if(as!=null&&mg!=null&&nm>=as&&nm<mg)out.push({k:'masa',p:2,n:'أذكار المساء',w:fmt(as)+' — '+fmt(mg),d:'من العصر للمغرب',tab:'masa',a:'var(--lh-accent,#FD361B)',from:as,to:mg});
  if(is!=null&&(nm>=is||nm<f))out.push({k:'sleep',p:3,n:'أذكار النوم',w:'بعد العشاء',d:'قبل ما تنام',tab:'sleep',a:'var(--lh-accent,#FD361B)',from:is,to:f});
  out.sort(function(a,b){return a.p-b.p});
  return out;
}
function adhkarWindow(){const w=windows();return w.length?w[0]:null}
function paintWin(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#win');
  if(!el){el=document.createElement('div');el.id='win';const d=$1('#dhk');host.insertBefore(el,d?d.nextSibling:null)}
  const w=adhkarWindow();
  if(!w){el.classList.remove('on');el.dataset.k='';return}
  const arr=(typeof AD!=='undefined'&&AD[w.tab])?AD[w.tab]:[];
  const done=arr.filter(function(i){return (AKs()[i[0]]||0)>=i[2]}).length;
  const sig=w.k+'|'+done+'|'+arr.length+'|'+(loaded?1:0);
  if(el.dataset.k!==sig){el.dataset.k=sig;el.style.setProperty('--a',w.a);
    el.innerHTML='<div class="wh"><span class="wn">'+w.n+'</span><span class="wt">'+w.w+'</span></div>'
     +'<div class="wd">'+w.d+' · '+(loaded?'خلصت '+AR(done)+' من '+AR(arr.length):'…')+'</div>'
     +'<div class="wr"><div class="wb"><i style="width:'+(arr.length?done/arr.length*100:0)+'%"></i></div><button class="wo" type="button">افتح ›</button></div>';
    const o=el.querySelector('.wo');if(o)o.onclick=function(){go('worship');setTimeout(function(){const b=$1('#wseg [data-t="'+w.tab+'"]');if(b)b.click()},220)};
  }
  el.classList.add('on');
}

/* ---- quran ---- */
function paintQr(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#qr');
  if(!el){el=document.createElement('div');el.id='qr';const w=$1('#win')||$1('#dhk');host.insertBefore(el,w?w.nextSibling:null);
    el.onclick=function(e){if(e.target.classList.contains('qo'))return;const q=quranState();q.p=(q.p||1)+1;q.n=(q.n||0)+1;ls.set('lhQ',q);if(navigator.vibrate)navigator.vibrate(12);paintQr();paintHala();kvPush()};
  }
  const q=quranState();
  const sig=q.p+'|'+q.n+'|'+q.t;
  if(el.dataset.k===sig)return;el.dataset.k=sig;
  el.innerHTML='<div><div class="qn">ورد القرآن</div><div class="qs">واصل من صفحة '+AR(q.p)+' · هدف النهارده '+AR(q.t)+' صفحة</div></div>'
   +'<div class="qb"><b>'+AR(q.n)+'</b><span>من '+AR(q.t)+'</span><button class="qo" type="button">⋯</button></div><i class="qbar"><i style="width:'+Math.min(100,Math.round((q.n/Math.max(1,q.t))*100))+'%"></i></i>';
  const o=el.querySelector('.qo');
  if(o)o.onclick=function(e){e.stopPropagation();
    sheet('ورد القرآن',[{name:'p',label:'الصفحة اللي هتبدأ منها',type:'number',val:q.p},{name:'t',label:'هدف النهارده (صفحات)',type:'number',val:q.t}],async function(v){
      const q2=quranState();q2.p=Math.max(1,Number(v.p)||1);q2.t=Math.max(1,Number(v.t)||1);ls.set('lhQ',q2);paintQr();paintHala();kvPush()})};
}

/* ---- ayah line ---- */
function paintLine(){
  const host=$1('#daily');if(!host)return;
  let el=$1('#line');
  if(!el){el=document.createElement('div');el.id='line';host.appendChild(el)}
  const d=new Date();const doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);
  const a=AYAT[doy%AYAT.length],u=DUAA[(doy+3)%DUAA.length];
  const sig=a[0]+u[0];
  if(el.dataset.k===sig)return;el.dataset.k=sig;
  el.innerHTML='<div class="ln"><b>آية اليوم</b><span>'+a[0]+'</span><small>'+a[1]+'</small></div><div class="ln"><b>دعاء اليوم</b><span>'+u[0]+'</span><small>'+u[1]+'</small></div>';
}

/* ---- hero line ---- */
function paintHero4(){
  const T=times();const np=(typeof WP!=='undefined'?WP:[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']]);
  const pc=np.filter(function(p){return PLs()[p[0]]}).length;
  const q=quranState();const s=salawat();
  const nxt=nextPrayerName(T);
  const parts=['الصلوات '+(loaded?AR(pc)+' من ٥':'…')];
  if(nxt&&nxt.m!=null)parts.push(nxt.n+' '+fmt(nxt.m));
  parts.push('ورد '+(loaded?AR(q.n)+' من '+AR(q.t):'…'));
  const txt=parts.join(' · ');
  $$('.hero p').forEach(function(e){if(e.closest('#worship'))return;if(e.textContent!==txt)e.textContent=txt});
}

function paintAll(){
  try{paintHala()}catch(e){}
  try{paintDhk()}catch(e){}
  try{paintWin()}catch(e){}
  try{paintQr()}catch(e){}
  try{paintLine()}catch(e){}
  try{paintHero4()}catch(e){}
}
async function boot(){
  paintAll();
  try{await kvPull()}catch(e){}
  for(let i=0;i<120;i++){const ok=await loadLogs();if(ok){paintAll();break}await new Promise(function(r){setTimeout(r,2000)})}
  paintAll();
}
boot();
setInterval(function(){if(Date.now()-loaded>120000){loadLogs().then(paintAll).catch(function(){})}paintAll()},30000);
setInterval(function(){try{paintDhk();paintWin()}catch(e){}},20000);
setInterval(function(){try{paintHero4()}catch(e){}},2000);
try{document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(function(){kvPull().catch(function(){})},400)})}catch(e){}
try{const og=window.go;if(typeof og==='function'){window.go=function(id){const r=og.apply(this,arguments);if(id==='daily')setTimeout(paintAll,150);return r}}}catch(e){}
try{window.addEventListener('resize',function(){paintAll()})}catch(e){}
})();
