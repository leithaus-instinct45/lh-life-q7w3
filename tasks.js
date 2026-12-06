/* Tasks phase A: day view, carry-over, postpone log, pin (max 3), won't-do, long-press menu */
(function(){
const CSS=document.createElement('style');CSS.textContent=`#tasks{column-count:1!important}
#tasks #tkhead{display:block}
#tasks #tkhead .seg{margin:0 0 10px}
#tasks #tl{display:flex;flex-direction:column;gap:8px;width:100%}
#tasks #tl h2{margin:14px 2px 0;font-size:15px}
#tasks #tl .card{width:100%;box-sizing:border-box}
#tasks #tl .ttrow .chk{opacity:.45}
#tasks .tpill{display:inline-block;font-size:11px;background:#F4EFE7;color:#7a6a58;border-radius:999px;padding:2px 8px;margin-inline-start:6px}
#sf .mfirst{background:#fff!important;color:#241f1a!important;box-shadow:inset 0 0 0 1.5px #e9dfd2!important;font-weight:600}
#sf .mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 10px}
#sf .mg{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fff;border:1.5px solid #e9dfd2;border-radius:16px;padding:12px 6px;font:inherit;font-size:12.5px;color:#241f1a;line-height:1.3}
#sf .mg svg{width:22px;height:22px;fill:none;stroke:#F97316;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#sf .mdel{width:100%;background:#fff!important;color:#9C1112!important;box-shadow:inset 0 0 0 1.5px #f3d6d6!important;border-radius:14px;padding:12px;font:inherit;font-size:13.5px;margin:0 0 10px}
#sf .mlist{background:#fff;border:1.5px solid #e9dfd2;border-radius:16px;overflow:hidden}
#sf .ml{display:block;width:100%;background:#fff!important;color:#241f1a!important;box-shadow:none!important;border:0;border-radius:0;border-bottom:1px solid #f0e9df;padding:13px 14px;font:inherit;font-size:14px;text-align:right}
#sf .mlist .ml:last-child{border-bottom:0}
#sf .mhint{font-size:11.5px;color:#9a8b78;margin:10px 2px 0;text-align:right}
#sf .qgrp{display:flex;flex-direction:column;gap:6px;margin:10px 0}
#sf #qadd{position:sticky;bottom:-6px;z-index:2}
#sf .dchips{flex-wrap:wrap;gap:6px}
#sf .qgrp>span{font-size:12px;color:#8a7663}
#sf .qch{font:inherit;font-size:12.5px;background:#fff;color:#241f1a;border:1.5px solid #e9dfd2;border-radius:999px;padding:7px 12px}
#sf .qch.on{background:#F97316;color:#fff;border-color:#F97316}
#sf .qtimein{font:inherit;font-size:13px;border:1.5px solid #e9dfd2;border-radius:12px;padding:6px 10px;background:#fff;color:#241f1a}
.t12{display:flex!important;flex-direction:row!important;align-items:center;gap:6px;flex-wrap:nowrap;width:auto!important}
.t12row2{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}
.t12row2 .qch{flex:0 0 auto}
.t12 select{font:inherit;font-size:14px;border:1.5px solid #e9dfd2;border-radius:12px;padding:7px 9px;background:#fff;color:#241f1a;cursor:pointer;flex:0 0 auto!important;width:auto!important;min-width:64px;height:auto!important;margin:0!important}
.t12c{color:#8a7a6d;font-weight:700}
.t12ap{flex:0 0 auto!important;font:inherit;font-size:13px;border:1.5px solid #e9dfd2;background:#fff;color:#4a3a34;border-radius:11px;padding:7px 11px;cursor:pointer;min-width:36px}
.t12ap.on{background:linear-gradient(135deg,#FD361B,#FE9003);border-color:transparent;color:#fff;font-weight:700}
.t12lab{font-size:12px;color:#8a7a6d;margin-top:7px}
.qtshow{font-size:12px;color:#8a7a6d;margin-top:7px}
.t12wrap{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:70;display:flex;align-items:center;justify-content:center;padding:18px}
.t12box{width:100%;max-width:360px;background:#fff;border-radius:20px;padding:18px;direction:rtl;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.t12box h3{margin:0 0 14px;font-size:16px}
.t12row{display:flex;gap:8px;margin-top:16px}
.t12ok{flex:1;border:0;border-radius:14px;padding:12px;font:inherit;font-weight:700;color:#fff;background:linear-gradient(135deg,#FD361B,#FE9003);cursor:pointer}
.t12no{flex:1;border:1.5px solid #e9dfd2;background:#fff;border-radius:14px;padding:12px;font:inherit;color:#4a3a34;cursor:pointer}
#sf textarea{font:inherit;font-size:14px;border:1.5px solid #e9dfd2;border-radius:14px;padding:10px 12px;background:#fff;color:#241f1a;width:100%;box-sizing:border-box;resize:vertical}
#tasks .task{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:start}
#tasks .task .tx{min-width:0}
#tasks .task .tx b{display:block;font-size:14px;line-height:1.55;white-space:normal;overflow-wrap:anywhere}
#tasks .task .meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#tasks .task .tend{display:flex;align-items:center;gap:4px}
#tasks .ttime{display:inline-flex;align-items:center;font-size:11.5px;color:#C2410C;background:#FFF1E6;border-radius:8px;padding:2px 7px;margin:0;line-height:1.3}
#tasks .tknv{display:grid;grid-template-columns:46px minmax(0,1fr) 46px;gap:8px;direction:rtl}
#tasks .tknv .chev{display:flex;align-items:center;justify-content:center;height:44px;font-size:19px;line-height:1;padding:0}
#tasks .tknv #tkt{background:var(--lh-accent,#FD361B)!important;background-image:none!important;color:#fff;height:44px;display:flex;align-items:center;justify-content:center;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#tasks .lpill{flex:0 0 auto;font-size:11px;border-radius:999px;padding:3px 9px;align-self:center;margin-inline-start:4px;white-space:nowrap}
#tasks .lpill.late{background:#FDECEC;color:#B3261E}
#tasks .lpill.pin{background:#FFF1E6;color:#C2410C}
#tasks .pchip{display:inline-flex;align-items:center;font-size:11px;background:#FFF1E6;color:#C2410C;border-radius:999px;padding:2px 8px;margin:0;line-height:1.3}
#ftbar{position:fixed;inset-inline:12px;bottom:84px;z-index:60;display:flex;gap:8px;align-items:center;background:#fff;border:1.5px solid #F97316;border-radius:16px;padding:10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.12);max-width:560px;margin:auto}
#ftbar b{display:block;font-size:14px}#ftbar span{font-size:12px;color:#7a6a58}
#ftbar button{background:#F97316;color:#fff;border:0;border-radius:12px;padding:8px 12px;font:inherit;font-size:13px}
#ftbar #ftx{background:#fff;color:#9C1112;box-shadow:inset 0 0 0 1.5px #e9dfd2}
#sf .mi.mine{background:#fff!important;color:#241f1a!important;box-shadow:inset 0 0 0 1.5px #e9dfd2!important}`;document.head.appendChild(CSS);
function mmenu(t,it){menu(t,it);document.querySelectorAll('#sf .mi').forEach(b=>{if(/9C1112/i.test(b.getAttribute('style')||''))return;b.classList.add('mine')})}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return dstr(d)};
const TD=()=>dstr(new Date());
let view=TD(),ALL=[];
const AR=a=>(AREAS.find(x=>x[0]===a)||[0,a||''])[1];
const nm=d=>d===TD()?'اليوم':d===addDays(TD(),-1)?'أمس':d===addDays(TD(),1)?'غدا':new Date(d+'T12:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
const open=t=>t.status!=='done'&&!t.wont_do_at&&t.status!=='archived';
const log=(id,kind,detail)=>ins('task_activity',{task_id:id,kind,detail}).catch(()=>{});
async function move(t,to,why){await upd('tasks',t.id,{due_date:to,postponed_count:(t.postponed_count||0)+1});log(t.id,'postpone',(t.due_date||'-')+' → '+to+(why?' ('+why+')':''))}
let mode='day';
const MODES=[['day','يوم'],['tomorrow','غدا'],['week','الأسبوع'],['later','لاحقاً'],['all','الكل'],['matrix','مصفوفة']];
function head(){
 const s=$('#tasks');let h=$('#tkhead');if(!h){h=document.createElement('div');h.id='tkhead';s.querySelector('.hero').after(h)}
 h.innerHTML=`<div class="seg tknv"><button id="tkp" class="chev" aria-label="اليوم السابق">›</button><button class="on" id="tkt">${nm(view)}</button><button id="tkn" class="chev" aria-label="اليوم التالي">‹</button></div><div class="dchips" id="tkm" style="margin:10px 0 4px">${MODES.map(m=>`<button data-m="${m[0]}" class="${mode===m[0]?'pri2':''}">${m[1]}</button>`).join('')}</div><div id="tkbn"></div>`;
 const h1=$('#tkh1');if(h1)h1.textContent=new Date(view+'T12:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 $('#tkp').onclick=()=>{view=addDays(view,-1);mode='day';load()};$('#tkn').onclick=()=>{view=addDays(view,1);mode='day';load()};$('#tkt').onclick=()=>{view=TD();mode='day';load()};
 h.querySelectorAll('#tkm button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;load()});
}
function row(t){const done=t.status==='done';const kids=ALL.filter(k=>k.parent_id===t.id);const kd=kids.filter(k=>k.status==='done').length;
 const pri=t.priority?`<span class="pchip">${['','مهمة','عالية','عاجلة'][t.priority]||''}</span>`:'';
 const tags=(t.due_time?'<span class="ttime">'+fmtT(t.due_time)+'</span>':'')
 +'<span class="pchip">'+esc(AR(t.area))+'</span>'+pri
 +(t.postponed_count?'<span class="pchip">أُجّلت '+toAr(t.postponed_count)+'</span>':'')
 +(kids.length?'<span class="pchip">'+toAr(kd)+' من '+toAr(kids.length)+' فرعية</span>':'')
 +(t.focus_minutes?'<span class="pchip">⏱ '+toAr(t.focus_minutes)+'د</span>':'');
 return `<div class="card row task ${done?'done':''}" data-id="${t.id}"><div class="chk">✓</div><div class="tx"><b>${t.pinned?'📌 ':''}${esc(t.title)}</b><span class="meta">${tags}</span></div><div class="tend">${(t.pinned?'<span class="lpill pin">مثبتة</span>':(t.due_date&&t.due_date<TD()&&open(t)?'<span class="lpill late">متأخرة</span>':''))}${mbtn(t.id)}</div></div>`}
function quad(title,arr){return arr.length?`<h2>${title}</h2>`+arr.map(row).join(''):''}
/* ---- TickTick: read-only tasks through the server-side proxy ---- */
let TT=null,TTat=0,TTERR='';
async function ttGet(){
 if(TT&&Date.now()-TTat<20000)return TT;
 try{
  const tk=await token();
  const r=await fetch(SB+'/functions/v1/ticktick',{headers:{apikey:KEY,Authorization:'Bearer '+tk}});
  const j=await r.json();
  if(j&&j.data&&Array.isArray(j.data.tasks)){TT=j.data.tasks.filter(function(x){return x&&x.title});TTat=Date.now();TTERR=''}
  else TTERR=(j&&j.error)||('http '+r.status);
 }catch(e){TTERR=String(e&&e.message||e)}
 return TT;
}
function ttCairo(iso){
 if(!iso)return null;const d=new Date(iso);if(isNaN(d))return null;
 try{
  const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
  let hm=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
  if(hm==='24:00')hm='00:00';
  return {day:day,hm:hm};
 }catch(e){return null}
}
function ttWhen(t){
 const c=ttCairo(t.dueDate);
 if(!c)return 'بدون موعد';
 const tm=(t.isAllDay?'':fmtT(c.hm));
 if(c.day===TD())return 'النهاردة'+(tm?' · '+tm:'');
 if(c.day===addDays(TD(),1))return 'بكرة'+(tm?' · '+tm:'');
 const lab=new Date(c.day+'T12:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long'});
 if(c.day<TD())return 'متأخرة · '+lab+(tm?' · '+tm:'');
 return lab+(tm?' · '+tm:'');
}
function ttRow(t){
 const done=t.status===2;
 return '<div class="card row task ttrow '+(done?'done':'')+'" data-tt="1"><div class="chk">'+(done?'✓':'')+'</div><div class="tx"><b>'+esc(t.title)+'</b><span class="meta"><span class="pchip">تيك تيك</span><span class="ttime">'+ttWhen(t)+'</span>'+(t.priority>=3?'<span class="pchip">'+(t.priority>=5?'عالية':'متوسطة')+'</span>':'')+'</span></div><div class="tend"></div></div>';
}
function ttDayOf(t){const c=ttCairo(t.dueDate);return c?c.day:null}
function ttForView(list,mode,view,isToday){
 const rows=(list||[]).filter(function(t){return t&&t.title});
 const open=function(t){return t.status!==2};
 let out=[];
 if(mode==='day'){
  out=rows.filter(function(t){
   const d=ttDayOf(t);
   if(!d)return open(t);            /* بلا موعد = في أي وقت، تظهر في اليوم */
   if(isToday)return d<=TD();       /* النهاردة + المتأخرة (الصف نفسه بيقول متأخرة) */
   return d===view;                 /* أي يوم تاني: مهام اليوم ده بس */
  });
 }else if(mode==='tomorrow'){
  const tm=addDays(TD(),1);out=rows.filter(function(t){return ttDayOf(t)===tm});
 }else if(mode==='week'){
  const wk=addDays(TD(),7);out=rows.filter(function(t){const d=ttDayOf(t);return d&&d>=TD()&&d<=wk});
 }else if(mode==='later'){
  const wk=addDays(TD(),7);out=rows.filter(function(t){const d=ttDayOf(t);return !d||d>wk});
 }else{
  out=rows.slice();
 }
 return out.sort(function(a,b){return ((a.status===2?1:0)-(b.status===2?1:0))||String(a.dueDate||'9999').localeCompare(String(b.dueDate||'9999'))||String(a.title||'').localeCompare(String(b.title||''))});
}
function ttSection(list){
 if(!list||!list.length)return '';
 const cap=40,s=list.slice(0,cap);
 return '<h2>من تيك تيك</h2>'+s.map(ttRow).join('')+(list.length>cap?'<div style="font-size:12px;color:#9a8b78;margin:6px 2px">و'+toAr(list.length-cap)+' غيرها في «الكل»</div>':'');
}
async function habitsPeek(){
 return '';
 try{
  const hs=await sel('habits','archived=eq.false&active=eq.true&select=*&order=position.asc,created_at.asc&limit=3');
  if(!hs.length)return '';
  const lg=await sel('habit_logs','log_date=eq.'+TD()+'&select=*&limit=50');
  const done=new Set(lg.map(x=>x.habit_id));
  let byH={};try{const lg2=await sel('habit_logs','log_date=gte.'+addDays(TD(),-60)+'&select=habit_id,log_date&limit=500');lg2.forEach(r=>{(byH[r.habit_id]=byH[r.habit_id]||new Set()).add(r.log_date)})}catch(e){}
  const strk=id=>{const st=byH[id]||new Set();let n=0,d=TD();if(!st.has(d))d=addDays(TD(),-1);while(st.has(d)){n++;d=addDays(d,-1)}return n};
  const rows=hs.map(x=>`<div class="card row hpk" data-go="habits" style="cursor:pointer"><div class="chk ${done.has(x.id)?'on':''}" style="pointer-events:none">${done.has(x.id)?'✓':''}</div><div style="flex:1"><b>${esc(window.lhHN?window.lhHN(x.name):x.name)}</b><span>${done.has(x.id)?'تم':'لسه'}${strk(x.id)?' · 🔥 '+toAr(strk(x.id))+' يوم':''}</span></div></div>`).join('');
  return `<h2>عادات اليوم</h2>`+rows+`<button class="add" data-go="habits" style="width:100%;margin-top:6px">كل العادات</button>`;
 }catch(e){return ''}
}
async function load(){
 let r=[];try{r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=500')}catch(e){if((window.__tkTry=(window.__tkTry||0)+1)<=8)setTimeout(load,2500);return}
 /* an empty answer before the session is attached is not an empty list: ask once more before showing the empty state */
 if(!r.length&&navigator.onLine&&(window.__tkE=(window.__tkE||0)+1)<=5){try{$('#tl').innerHTML=empty('…')}catch(e){}setTimeout(load,1200);return}
 window.__tkE=0;window.__tkTry=0;
 ALL=r;head();
 const TTL=await ttGet();
 const TTV=ttForView(TTL,mode,view,view===TD());
 const isToday=view===TD(),op=r.filter(open);
 let h='';
 if(mode==='day'){
  const day=r.filter(t=>t.due_date===view||(isToday&&!t.due_date&&open(t)));
  const over=isToday?op.filter(t=>t.due_date&&t.due_date<TD()):[];
  const pinned=day.filter(t=>t.pinned&&open(t)).sort((a,b)=>((a.pin_order||0)-(b.pin_order||0))||String(a.due_time||'').localeCompare(String(b.due_time||'')));
  const byTime=(a,b)=>((a.due_time?0:1)-(b.due_time?0:1))||String(a.due_time||'').localeCompare(String(b.due_time||''));
  const rest=day.filter(t=>!(t.pinned&&open(t))&&!t.wont_do_at).sort(byTime);
  const wd=day.filter(t=>t.wont_do_at);
  $('#tkbn').innerHTML=over.length?`<div class="card"><b>${over.length} مهام لم تكتمل من أيام سابقة</b><span>انقلها لليوم بنقرة، أو افتح كل واحدة وأجّلها</span><div class="seg" style="margin:10px 0 0"><button id="tkall" class="on">انقل الكل لليوم</button><button id="tksel">اختيار</button></div></div>`:'';
  if(pinned.length)h+='<h2>مثبتة</h2>'+pinned.map(row).join('');
  if(over.length)h+='<h2>متأخرة</h2>'+over.map(row).join('');
  h+=(pinned.length||over.length?'<h2>'+nm(view)+'</h2>':'')+(rest.length?rest.map(row).join(''):((pinned.length||over.length||TTV.length)?'':empty(isToday?'مفيش مهام لليوم. دوس + وضيف.':'مفيش مهام في اليوم ده.')));
  if(wd.length)h+='<h2>لن أنفذها</h2>'+wd.map(t=>`<div class="card row task done" data-id="${t.id}"><div style="flex:1"><b>${esc(t.title)}</b></div>${mbtn(t.id)}</div>`).join('');
  const b=$('#tkall');if(b)b.onclick=async()=>{for(const t of over)await move(t,TD(),'نقل الكل');load()};
  const sb=$('#tksel');if(sb)sb.onclick=()=>menu('اختار اللي ينقل',over.map(t=>({t:t.title.slice(0,26),f:async()=>{await move(t,TD(),'نقل واحد');load()}})));
  h+=await habitsPeek();
 }else if(mode==='matrix'){
  const q1=op.filter(t=>t.due_date&&t.due_date<=TD()&&(t.priority||0)>=2);
  const q2=op.filter(t=>(t.priority||0)>=2&&!(t.due_date&&t.due_date<=TD()));
  const q3=op.filter(t=>t.due_date&&t.due_date<=TD()&&(t.priority||0)<2);
  const q4=op.filter(t=>!q1.includes(t)&&!q2.includes(t)&&!q3.includes(t));
  $('#tkbn').innerHTML='';
  h=quad('١ · عاجل ومهم',q1)+quad('٢ · مهم غير عاجل',q2)+quad('٣ · عاجل غير مهم',q3)+quad('٤ · لا عاجل ولا مهم',q4);
  if(!h)h=empty('مفيش مهام مفتوحة.');
 }else{
  const wk=addDays(TD(),7);
  let list=op;
  /* «الكل» = المفتوح + اللي خلص، والمقفول يبان باهت */
  if(mode==='all')list=r.filter(t=>!t.wont_do_at).sort((a,b)=>((a.status==='done'?1:0)-(b.status==='done'?1:0))||String(a.due_date||'9999').localeCompare(String(b.due_date||'9999')));
  if(mode==='tomorrow')list=op.filter(t=>t.due_date===addDays(TD(),1));
  if(mode==='week')list=op.filter(t=>t.due_date&&t.due_date>=TD()&&t.due_date<=wk);
  if(mode==='later')list=op.filter(t=>!t.due_date||t.due_date>wk);
  list=list.slice().sort((a,b)=>(a.due_date||'9999').localeCompare(b.due_date||'9999'));
  $('#tkbn').innerHTML='';
  h=list.length?list.map(row).join(''):(TTV.length?'':empty('مفيش حاجة هنا.'));
 }
 if(mode!=='matrix')h=ttSection(TTV)+h;
 $('#tl').innerHTML=h;
 try{$('#tl').setAttribute('data-tterr',TTERR||'');$('#tl').setAttribute('data-ttn',String(TTL?TTL.length:0));$('#tl').setAttribute('data-ttv',String(TTV.length))}catch(e){}
 $$('#tl .ttrow').forEach(el=>{el.onclick=function(){try{toast('دي من تيك تيك — تتعدل من هناك')}catch(e){}}});
 $$('#tl .task').forEach(el=>{const t=r.find(x=>x.id===el.dataset.id);if(!t)return;
  el.onclick=async e=>{if(e.target.dataset.m){menuFor(t);return}const d=t.status!=='done';await upd('tasks',t.id,{status:d?'done':'todo',done_at:d?new Date().toISOString():null});log(t.id,d?'done':'reopen','');if(d&&t.repeat_rule){const nx=nextBy(t.repeat_rule,t.due_date);await ins('tasks',{title:t.title,area:t.area,due_date:nx,priority:t.priority,tags:t.tags,repeat_rule:t.repeat_rule,status:'todo',position:0});log(t.id,'reopen','كرر إلى '+nx)}load()};
  let tm;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>menuFor(t),500)},{passive:true});['touchend','touchmove'].forEach(k=>el.addEventListener(k,()=>clearTimeout(tm),{passive:true}));
  el.addEventListener('contextmenu',e=>{e.preventDefault();menuFor(t)})});
}
/* ---- focus timer (Pomodoro) ---- */
let FT=null,FTt=null;
function ftStopUI(){const b=$('#ftbar');if(b)b.remove();clearInterval(FTt);FTt=null}
function ftRender(){
 let b=$('#ftbar');if(!b){b=document.createElement('div');b.id='ftbar';document.body.appendChild(b)}
 const left=Math.max(0,Math.round((FT.end-Date.now())/1000));
 const mm=String(Math.floor(left/60)).padStart(2,'0'),ss=String(left%60).padStart(2,'0');
 b.innerHTML=`<div style="flex:1"><b>${FT.paused?'موقوف':'شغال'} · ${FT.title.slice(0,22)}</b><span>${mm}:${ss} · ${FT.mins} دقيقة</span></div><button id="ftp">${FT.paused?'كمّل':'وقفة'}</button><button id="ftx">إنهاء</button>`;
 $('#ftp').onclick=()=>{if(FT.paused){FT.end=Date.now()+FT.left;FT.paused=false}else{FT.left=Math.max(0,FT.end-Date.now());FT.paused=true}ftRender()};
 $('#ftx').onclick=async()=>{const used=Math.max(1,Math.round((FT.mins*60000-Math.max(0,FT.end-Date.now()))/60000));
  const id=FT.taskId,ttl=FT.title;ftStopUI();const t=ALL.find(x=>x.id===id);const prev=(t&&t.focus_minutes)||0;
  try{await ins('time_logs',{task_id:id,minutes:used,note:'pomodoro'})}catch(e){}
  await upd('tasks',id,{focus_minutes:prev+used});log(id,'focus',used+' دقيقة');
  toast('سجلت '+used+' دقيقة تركيز على '+ttl.slice(0,16));load()};
}
function startFocus(t,mins){
 FT={taskId:t.id,title:t.title,mins,end:Date.now()+mins*60000,paused:false,left:mins*60000};
 clearInterval(FTt);FTt=setInterval(()=>{if(!FT)return;if(!FT.paused&&Date.now()>=FT.end){ftRender();clearInterval(FTt);toast('خلصت '+FT.mins+' دقيقة. ارتاح شوية');return}ftRender()},1000);
 ftRender();
}
function focusPick(t){mmenu('تركيز: '+t.title.slice(0,22),[25,50].map(m=>({t:m+' دقيقة',f:()=>startFocus(t,m)})).concat([{t:'مدة مخصصة',f:()=>sheet('مدة التركيز',[{name:'m',label:'دقائق',type:'number',val:30,req:1}],async o=>{startFocus(t,Math.max(1,Math.min(180,+o.m||25)))})}]))}

function menuFor(t){
 const pk=ALL.filter(x=>x.pinned&&open(x));
 const items=[
  {t:'التفاصيل ›',f:()=>detail(t)},
  {t:t.pinned?'إلغاء التثبيت':'📌 تثبيت (حد أقصى ٣)',f:async()=>{if(!t.pinned&&pk.length>=3){toast('٣ مثبتة بالفعل، ألغِ واحدة أولا',1);return}await upd('tasks',t.id,{pinned:!t.pinned,pin_order:t.pinned?null:pk.length});log(t.id,t.pinned?'unpin':'pin','');load();if(window.prio)prio()}},
  {t:'تأجيل ›',f:()=>mmenu('تأجيل: '+t.title.slice(0,24),[
    {t:'غدا',f:async()=>{await move(t,addDays(TD(),1));load()}},
    {t:'بعد ٣ أيام',f:async()=>{await move(t,addDays(TD(),3));load()}},
    {t:'الأسبوع القادم',f:async()=>{await move(t,addDays(TD(),7));load()}},
    {t:'اختر يوما',f:()=>sheet('اختر اليوم',[{name:'d',label:'التاريخ',type:'date',val:addDays(TD(),1),req:1}],async o=>{await move(t,o.d);load()})}])},
  {t:t.wont_do_at?'رجّعها مهمة عادية':'لن أنفذها',f:async()=>{await upd('tasks',t.id,{wont_do_at:t.wont_do_at?null:new Date().toISOString(),pinned:false});log(t.id,'wontdo','');load()}},
  {t:'⏱ ابدأ تركيز',f:()=>focusPick(t)},
  {t:'ربط بمهمة أب',f:()=>{
    const cand=ALL.filter(x=>x.id!==t.id&&x.status!=='done'&&x.parent_id!==t.id).slice(0,9);
    mmenu('اربطها بمهمة',[{t:'بدون مهمة أب',f:async()=>{await upd('tasks',t.id,{parent_id:null});log(t.id,'unparent','');load()}}]
      .concat(cand.map(p=>({t:p.title.slice(0,28),f:async()=>{await upd('tasks',t.id,{parent_id:p.id});log(t.id,'parent',p.title.slice(0,40));load()}}))))}},
  {t:'وسم',f:()=>sheet('الوسوم',[{name:'tags',label:'الوسوم (مسافة بين كل وسم)',val:(t.tags||[]).join(' ')}],async o=>{await upd('tasks',t.id,{tags:String(o.tags||'').split(/[ ,،]+/).filter(Boolean)});log(t.id,'tag','');load()})},
  {t:'تحويل إلى ملاحظة',f:async()=>{
    if(!confirm('تنقلها لملاحظاتك وتشيلها من المهام؟'))return;
    const r=await sel('notes','select=*&order=updated_at.desc&limit=1');
    const line='- '+t.title+(t.notes?' — '+t.notes:'');
    if(r[0])await upd('notes',r[0].id,{body:(r[0].body?r[0].body+'\n':'')+line,updated_at:new Date().toISOString()});
    else await ins('notes',{body:line});
    await del('tasks',t.id);load();toast('اتنقلت للملاحظات')}},
  {t:'سجل المهمة',f:()=>{
    sel('task_activity','task_id=eq.'+t.id+'&select=*&order=at.desc&limit=30').then(a=>{
      const f=$('#sf');$('#st').textContent='سجل المهمة';
      f.innerHTML='<div class="dact" style="font-size:13px;line-height:2">'+(a.length?a.map(x=>`${ACT[x.kind]||x.kind}${x.detail?' · '+esc(x.detail):''} — ${new Date(x.at).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit',hour12:true})}`).join('<br>'):'مفيش نشاط بعد')+'</div>';
      f.onsubmit=e=>e.preventDefault();$('#sheet').classList.add('on')}).catch(e=>toast(e.message,1))}},
  {t:'تعديل',f:()=>{const ET={g:()=>undefined};sheet('تعديل',[{name:'title',label:'المهمة',req:1,val:t.title},{name:'area',label:'المجال',type:'select',opts:AREAS,val:t.area},{name:'due_date',label:'الموعد',type:'date',val:t.due_date||''}],async o=>{if(!o.due_date)o.due_date=null;const tv=ET.g();if(tv!==undefined)o.due_time=tv;await upd('tasks',t.id,o);load()});try{const hh=window.__lhEditTime&&window.__lhEditTime(t);if(hh)ET.g=hh.get}catch(e){}}},
  {t:'حذف',danger:1,f:async()=>{if(confirm('تحذف؟')){await del('tasks',t.id);load()}}}];
 mmenu2(t.title.slice(0,30),items)}
window.dTasks=load;
// add-task sheet with due date (default = viewed day)
const _taS=$('#ta');if(_taS)_taS.onclick=()=>sheet('مهمة جديدة',[{name:'title',label:'المهمة',req:1},{name:'area',label:'المجال',type:'select',opts:AREAS,val:'life'},{name:'due_date',label:'الموعد',type:'date',val:view,req:1}],async o=>{o.position=0;await ins('tasks',o);load();if(window.prio)prio()});
load();
/* keep تيك تيك current: refetch when the app returns to the foreground */
(function(){let last=0;const poke=function(){if(document.hidden)return;const tl=document.getElementById('tl');if(!tl)return;if(Date.now()-last<8000)return;last=Date.now();TTat=0;load()};
 document.addEventListener('visibilitychange',poke);window.addEventListener('focus',poke);window.addEventListener('pageshow',poke)})();
{const old=refreshAll;refreshAll=function(){old();load()}}
/* ---- mock-aligned visuals: nav labels, carry-over pair, row pill, action grid ---- */
function mmenu2(title,items){
 const f=$('#sf');$('#st').textContent=title;
 const ico={pin:'<path d="M9 4h6l-1 6 3 3v2h-4v5l-1 1-1-1v-5H6v-2l3-3z"/>',later:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',wont:'<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>'};
 const kind=i=>/تثبيت|إلغاء التثبيت/.test(items[i].t)?'pin':(/تأجيل/.test(items[i].t)?'later':(/لن أنفذها|رجّعها/.test(items[i].t)?'wont':''));
 let grid='',list='',del=null,first=null;
 items.forEach((it,i)=>{const k=kind(i);
  if(it.danger){del=i;return}
  if(!k&&first===null&&i===0){first=i;return}
  if(k){grid+=`<button class="mg" data-i="${i}"><svg viewBox="0 0 24 24">${ico[k]}</svg><span>${it.t.replace(' (حد أقصى ٣)','')}</span></button>`;return}
  list+=`<button class="ml" data-i="${i}">${it.t}</button>`});
 f.innerHTML=`${first!==null?`<button class="ml mfirst" data-i="${first}">${items[first].t}</button>`:''}
  <div class="mgrid">${grid}</div>
  ${del!==null?`<button class="mdel" data-i="${del}">حذف</button>`:''}
  <div class="mlist">${list}</div>
  <div class="mhint">التأجيل: غدا · هذا الأسبوع · اختر يوما</div>`;
 f.onsubmit=e=>e.preventDefault();
 f.querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{$('#sheet').classList.remove('on');try{await items[+b.dataset.i].f()}catch(e){toast(e.message,1)}});
 $('#sheet').classList.add('on');
}

/* ---------- batch 2: detail + quick add ---------- */
const PRIS=[[0,'عادية'],[1,'مهمة'],[2,'عالية'],[3,'عاجلة']];
const REP=[[null,'بدون تكرار'],['daily','كل يوم'],['weekdays','أيام العمل'],['weekly','كل أسبوع'],['monthly','كل شهر']];
const pName=v=>((PRIS.find(p=>p[0]===(v||0))||PRIS[0])[1]);
const rName=v=>((REP.find(r=>r[0]===(v||null))||REP[0])[1]);
const ACT={pin:'تثبيت',unpin:'إلغاء تثبيت',postpone:'تأجيل',done:'إنهاء',reopen:'إعادة فتح',wontdo:'لن أنفذها',sub:'مهمة فرعية',parent:'ربط بمهمة أب',unparent:'فك الربط',tag:'وسم',note:'تحويل إلى ملاحظة'};
function nextBy(rule,d){const x=new Date((d||TD())+'T12:00');
 if(rule==='daily')x.setDate(x.getDate()+1);
 else if(rule==='weekdays'){do{x.setDate(x.getDate()+1)}while(x.getDay()===5||x.getDay()===6)}
 else if(rule==='weekly')x.setDate(x.getDate()+7);
 else if(rule==='monthly')x.setMonth(x.getMonth()+1);
 return dstr(x)}
function dtCSS(){if($('#dtcss'))return;const s=document.createElement('style');s.id='dtcss';s.textContent=`
.dwrap{max-height:66vh;overflow:auto;padding-inline:2px}
.dwrap input,.dwrap textarea{width:100%;box-sizing:border-box}
.dwrap textarea{min-height:64px;resize:vertical}
.dchips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.dchips button{background:#fff;border:1.5px solid #e9dfd2;border-radius:999px;padding:8px 12px;font:inherit;font-size:13px;color:#241f1a}
.dchips button.pri2{border-color:#F97316;color:#C2410C}
.dsub{background:#fff;border:1.5px solid #e9dfd2;border-radius:16px;padding:10px;margin:10px 0}
.dsub .srow{display:flex;align-items:center;gap:8px;padding:6px 0;font-size:14px}
.dsub .srow .bx{width:20px;height:20px;border-radius:6px;border:1.5px solid #d9cdbd;display:grid;place-items:center;font-size:12px;color:#fff}
.dsub .srow.on .bx{background:#16a34a;border-color:#16a34a}
.dsub .srow.on span{text-decoration:line-through;opacity:.6}
.dact{font-size:12.5px;color:#7a6a58;margin:8px 0 2px;line-height:1.7;overflow-wrap:anywhere;word-break:break-word;white-space:normal;text-align:right;flex:0 0 auto}
.dbar{display:flex;gap:8px;margin-top:10px}
.dbar button{flex:1}
`;document.head.appendChild(s)}
async function detail(t){
 dtCSS();
 const kids=ALL.filter(x=>x.parent_id===t.id);
 let acts=[];try{acts=await sel('task_activity','task_id=eq.'+t.id+'&select=*&order=at.desc&limit=8')}catch(e){acts=(typeof T!=='undefined'&&T.task_activity?T.task_activity.filter(a=>a.task_id===t.id):[]).slice(0,8)}
 const kd=kids.filter(k=>k.status==='done').length;
 const f=$('#sf');$('#st').textContent='المهمة';
 f.innerHTML=`<div class="dwrap">
 <label>المهمة<input id="dtit" value="${esc(t.title)}"></label>
 <div class="dchips">
  <button data-k="date">📅 ${t.due_date?new Date(t.due_date+'T12:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long'}):'بدون موعد'}</button>
  <button data-k="prio" class="${t.priority?'pri2':''}">${t.priority?'🔥 ':''}${pName(t.priority)}</button>
  <button data-k="rep">${t.repeat_rule?'🔁 ':''}${rName(t.repeat_rule)}</button>
  <button data-k="area">${esc(AR(t.area))}</button>
  <button data-k="time">⏰ ${t.due_time?fmtT(t.due_time):'بدون وقت'}</button>
 </div>
 <label>الوسوم (مسافة بين كل وسم)<input id="dtags" value="${esc((t.tags||[]).join(' '))}" placeholder="عميل بيت · سريع"></label>
 <label>وصف<input id="dnotes" value="${esc(t.notes||'')}" placeholder="تفاصيل قصيرة"></label>
 <div class="dsub"><b>استعد للمهمة · خطوات ${kids.length?toAr(kd)+' من '+toAr(kids.length):'—'}</b>
  ${kids.map(k=>`<div class="srow ${k.status==='done'?'on':''}" data-sid="${k.id}"><div class="bx">✓</div><span>${esc(k.title)}</span></div>`).join('')}
  <input id="dnew" placeholder="+ أضف مهمة فرعية واضغط Enter">
 </div>
 <div class="dact">${acts.length?acts.map(a=>`${ACT[a.kind]||a.kind}${a.detail?' · '+esc(a.detail):''} — ${new Date(a.at).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit',hour12:true})}`).join('<br>'):'مفيش نشاط بعد'}</div>
 <div class="dbar"><button class="pri" id="dok">تم</button><button id="darc" style="background:#fff;color:#9C1112;border:1.5px solid #e9dfd2;border-radius:14px">لن أنفذها</button></div>
 </div>`;
 $('#sheet').classList.add('on');
 const save=async o=>{await upd('tasks',t.id,o);Object.assign(t,o);load()};
 $('#dtit').onchange=e=>save({title:e.target.value.trim()||t.title});
 $('#dtags').onchange=e=>save({tags:e.target.value.split(/[ ,،]+/).filter(Boolean)});
 $('#dnotes').onchange=e=>save({notes:e.target.value});
 $('#dnew').onkeydown=async e=>{if(e.key!=='Enter')return;e.preventDefault();const v=e.target.value.trim();if(!v)return;
   await ins('tasks',{title:v,area:t.area,due_date:t.due_date,parent_id:t.id,status:'todo',position:0});log(t.id,'sub',v);e.target.value='';load();detail(t)};
 $$('.dsub .srow').forEach(r=>r.onclick=async()=>{const k=kids.find(x=>x.id===r.dataset.sid);if(!k)return;await upd('tasks',k.id,{status:k.status==='done'?'todo':'done',done_at:k.status==='done'?null:new Date().toISOString()});load();detail(t)});
 f.querySelectorAll('.dchips button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
  if(k==='date')mmenu('الموعد',[{t:'اليوم',f:async()=>{await save({due_date:TD()});detail(t)}},{t:'غدا',f:async()=>{await save({due_date:addDays(TD(),1)});detail(t)}},{t:'الأسبوع القادم',f:async()=>{await save({due_date:addDays(TD(),7)});detail(t)}},{t:'بدون موعد',f:async()=>{await save({due_date:null});detail(t)}},{t:'اختر يوما',f:()=>sheet('اختر اليوم',[{name:'d',label:'التاريخ',type:'date',val:t.due_date||TD(),req:1}],async o=>{await save({due_date:o.d});detail(t)})}]);
  if(k==='prio')mmenu('الأولوية',PRIS.map(p=>({t:p[1],f:async()=>{await save({priority:p[0]});detail(t)}})));
  if(k==='rep')mmenu('التكرار',REP.map(r=>({t:r[1],f:async()=>{await save({repeat_rule:r[0]});detail(t)}})));
  if(k==='area')mmenu('المجال',AREAS.map(a=>({t:a[1],f:async()=>{await save({area:a[0]});detail(t)}})));
  if(k==='time')mmenu('الوقت',[{t:'بدون وقت',f:async()=>{await save({due_time:null});detail(t)}},{t:'اختر وقت',f:()=>timeModal(t.due_time?String(t.due_time).slice(0,5):'',async v=>{await save({due_time:v||null});detail(t)})}]);
 });
 $('#dok').onclick=()=>$('#sheet').classList.remove('on');
 $('#darc').onclick=async()=>{await save({wont_do_at:new Date().toISOString(),pinned:false});log(t.id,'wontdo','');$('#sheet').classList.remove('on')};
}
window.dDetail=detail;
/* quick add: one line + Arabic natural language */
const ARD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function norm(s){return s.replace(/[٠-٩]/g,c=>String(ARD.indexOf(c)))}
const ARDIG={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
const enDig=v=>String(v||'').replace(/[٠-٩]/g,d=>ARDIG[d]);
const toAr=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function fmtT(v){if(!v)return '';const p=String(v).split(':');let h=+p[0],m=p[1]||'00';const ap=h<12?'ص':'م';let hh=h%12;if(hh===0)hh=12;return hh+':'+m+' '+ap}
const H12=[1,2,3,4,5,6,7,8,9,10,11,12];
function t12parts(v){if(!v)return{h:9,m:0,ap:'am'};const p=String(v).split(':');let h=+p[0];const m=+(p[1]||0);const ap=h<12?'am':'pm';let hh=h%12;if(hh===0)hh=12;return{h:hh,m:m,ap:ap}}
function t12val(h,m,ap){const H=(h%12)+(ap==='pm'?12:0);return String(H).padStart(2,'0')+':'+String(m).padStart(2,'0')}
function t12HTML(p,val){const q=t12parts(val);let ms=[0,5,10,15,20,25,30,35,40,45,50,55];if(ms.indexOf(q.m)<0){ms.push(q.m);ms.sort((a,b)=>a-b)}
 return '<div class="t12" id="'+p+'">'
 +'<select class="t12h" aria-label="الساعة">'+H12.map(h=>'<option value="'+h+'"'+(h===q.h?' selected':'')+'>'+h+'</option>').join('')+'</select>'
 +'<span class="t12c">:</span>'
 +'<select class="t12m" aria-label="الدقيقة">'+ms.map(m=>'<option value="'+m+'"'+(m===q.m?' selected':'')+'>'+String(m).padStart(2,'0')+'</option>').join('')+'</select>'
 +'<button type="button" class="t12ap'+(q.ap==='am'?' on':'')+'" data-ap="am">ص</button>'
 +'<button type="button" class="t12ap'+(q.ap==='pm'?' on':'')+'" data-ap="pm">م</button>'
 +'</div>'}
function t12Read(el){const h=+el.querySelector('.t12h').value;const m=+el.querySelector('.t12m').value;const b=el.querySelector('.t12ap.on');return t12val(h,m,b?b.dataset.ap:'am')}
function t12Bind(el,onChange){el.querySelectorAll('select').forEach(s=>s.onchange=onChange);el.querySelectorAll('.t12ap').forEach(b=>b.onclick=()=>{el.querySelectorAll('.t12ap').forEach(x=>x.classList.remove('on'));b.classList.add('on');if(onChange)onChange()})}
function timeModal(val,cb){const w=document.createElement('div');w.className='t12wrap';
 w.innerHTML='<div class="t12box"><h3>الوقت</h3><div id="t12m"></div><div class="t12lab" id="t12lab"></div><div class="t12row"><button class="t12ok" type="button">تم</button><button class="t12no" type="button">بدون وقت</button></div></div>';
 document.body.appendChild(w);
 const host=w.querySelector('#t12m');host.innerHTML=t12HTML('t12x',val);
 const el=w.querySelector('#t12x');const lab=w.querySelector('#t12lab');
 const upd=()=>{lab.textContent='الوقت: '+fmtT(t12Read(el))};
 lab.textContent=val?('الوقت: '+fmtT(val)):'من غير وقت';
 t12Bind(el,upd);
 w.addEventListener('click',e=>{if(e.target===w){w.remove();cb(null)}});
 w.querySelector('.t12ok').onclick=()=>{const v=t12Read(el);w.remove();cb(v)};
 w.querySelector('.t12no').onclick=()=>{w.remove();cb(null)}}
function parseTime(x){
 let m=x.match(/الساعة\s*([0-9٠-٩]{1,2})(?::([0-9٠-٩]{2}))?\s*(ص|م|صباحا|مساء)?/);
 if(!m)m=x.match(/(?:^|\s)([0-9٠-٩]{1,2}):([0-9٠-٩]{2})\s*(ص|م)?/);
 if(!m)return null;
 let h=+enDig(m[1]),mi=m[2]?+enDig(m[2]):0,ap=m[3]||'';
 if(/م|مساء/.test(ap)&&h<12)h+=12;
 if(/ص|صباحا/.test(ap)&&h===12)h=0;
 if(!ap&&h<7)h+=12;
 if(h>23||mi>59)return null;
 return {time:String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0'),raw:m[0]};
}
function parse(s){
 let x=norm(s).trim(),due=TD(),rep=null,pri=0,area='life',dueTime=null;
 const pt=parseTime(x); if(pt){dueTime=pt.time;x=x.replace(pt.raw,' ')}
 const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 let m;
 if(/بعد بكرة|بعد بكره/.test(x)){due=addDays(TD(),2);x=x.replace(/بعد بكرة|بعد بكره/,'')}
 else if(/بكرة|بكره|غدا|غداً/.test(x)){due=addDays(TD(),1);x=x.replace(/بكرة|بكره|غدا|غداً/,'')}
 if((m=x.match(/بعد\s+(\d+)\s*(يوم|أيام|ايام)/))){due=addDays(TD(),+m[1]);x=x.replace(m[0],'')}
 if(/الأسبوع القادم|الاسبوع القادم|الأسبوع الجاي/.test(x)){due=addDays(TD(),7);x=x.replace(/الأسبوع القادم|الاسبوع القادم|الأسبوع الجاي/,'')}
 if(/النهارده|النهاردة|اليوم/.test(x)){due=TD();x=x.replace(/النهارده|النهاردة|اليوم/,'')}
 for(let i=0;i<7;i++){if(x.includes(wd[i])){const d=new Date(TD()+'T12:00');const add=((i-d.getDay())+7)%7||7;due=addDays(TD(),add);x=x.replace(wd[i],'')}}
 if(/كل يوم|يوميا|يومياً/.test(x)){rep='daily';x=x.replace(/كل يوم|يوميا|يومياً/,'')}
 else if(/كل أسبوع|اسبوعيا/.test(x)){rep='weekly';x=x.replace(/كل أسبوع|اسبوعيا/,'')}
 else if(/كل شهر|شهريا/.test(x)){rep='monthly';x=x.replace(/كل شهر|شهريا/,'')}
 if(/!|عاجل/.test(x)){pri=3;x=x.replace(/!|عاجل/,'')}
 if(/مهم/.test(x)){if(!pri)pri=2;x=x.replace(/مهم/,'')}
 else if(/مهم|مهمة جدا/.test(x)){pri=2;x=x.replace(/مهم|مهمة جدا/,'')}
 if(/شغل/.test(x)){area='work';x=x.replace(/شغل/,'')}
 if(/محتوى/.test(x)){area='content';x=x.replace(/محتوى/,'')}
 if(/دراسة|مذاكرة/.test(x)){area='study';x=x.replace(/دراسة|مذاكرة/,'')}
 if(/عبادة/.test(x)){area='worship';x=x.replace(/عبادة/,'')}
 return {title:x.replace(/\s+/g,' ').trim(),due_date:due,due_time:dueTime,repeat_rule:rep,priority:pri,area};
}
const _taEl=$('#ta');if(_taEl)_taEl.onclick=()=>{
 const f=$('#sf');$('#st').textContent='مهمة جديدة';
 let st={date:null,time:null,pri:null,rep:null,area:null};
 const DAYS=[[TD(),'اليوم'],[addDays(TD(),1),'غدا'],[addDays(TD(),7),'الأسبوع']];
 const PRI=[[0,'عادي'],[2,'مهمة'],[3,'عالية'],[4,'عاجلة']];
 const REP=[[null,'بدون تكرار'],['daily','كل يوم'],['weekly','كل أسبوع'],['monthly','كل شهر']];
 const ARS=AREAS.map(a=>[a[0],a[1]]);
 const chips=(k,arr)=>`<div class="dchips">${arr.map(([v,l])=>`<button type="button" class="qch" data-k="${k}" data-v="${v===null?'':v}">${l}</button>`).join('')}</div>`;
 f.innerHTML=`<label>المهمة<input id="qt" placeholder="اكتب المهمة… مثال: كلم العميل الساعة ٦:٣٠ م" autofocus></label>
 <div class="dact" id="qprev">بيفهم: بكرة · بعد ٣ أيام · الأحد · كل يوم · !مهم · شغل</div>
 <div class="qgrp"><span>التاريخ</span>${chips('date',DAYS)}</div>
 <div class="qgrp"><span>الوقت (اختياري)</span><div class="t12row2">${t12HTML('qt12','')}<button type="button" class="qch on" id="qtnone">بدون وقت</button></div><div class="qtshow" id="qtshow">من غير وقت — اختار الساعة والصبح أو بالليل</div></div>
 <div class="qgrp"><span>الأهمية</span>${chips('pri',PRI)}</div>
 <div class="qgrp"><span>التكرار</span>${chips('rep',REP)}</div>
 <div class="qgrp"><span>المجال</span>${chips('area',ARS)}</div>
 <label>الوسوم<input id="qtag" placeholder="عميل · سريع"></label>
 <label>وصف<input id="qnotes" placeholder="تفاصيل قصيرة"></label>
 <label>خطوات (سطر لكل خطوة)<textarea id="qsteps" rows="2" placeholder="اجمع الأرقام&#10;اكتب الرد"></textarea></label>
 <button class="pri" id="qadd" style="margin-top:10px">إضافة</button>`;
 $('#sheet').classList.add('on');
 const paint=()=>{f.querySelectorAll('.qch[data-k]').forEach(b=>{const k=b.dataset.k,v=b.dataset.v;b.classList.toggle('on',st[k]!==null&&String(st[k])===v)})};
 const prev=()=>{const p=parse($('#qt').value);
  const d=st.date||p.due_date,t=st.time||p.due_time,pr=st.pri!==null?st.pri:p.priority,rp=st.rep||p.repeat_rule,ar=st.area||p.area;
  $('#qprev').textContent='📅 '+nm(d)+(t?' · ⏰ '+fmtT(t):' · بدون وقت')+' · '+(['','عادي','مهمة','عالية','عاجلة'][pr||0]||'عادي')+' · '+(rp?({daily:'كل يوم',weekly:'كل أسبوع',monthly:'كل شهر'}[rp]||rp):'بدون تكرار')+' · '+(AR(ar)||'')};
 $('#qt').oninput=prev;
 f.querySelectorAll('.qch[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;st[k]=b.dataset.v===''?null:(k==='date'||k==='area'||k==='rep'?b.dataset.v:+b.dataset.v);paint();prev()});
 const t12el=document.getElementById('qt12');
 const syncT12=()=>{st.time=t12Read(t12el);document.getElementById('qtnone').classList.remove('on');document.getElementById('qtshow').textContent='الوقت: '+fmtT(st.time);prev()};
 t12Bind(t12el,syncT12);
 $('#qtnone').onclick=()=>{st.time=null;$('#qtnone').classList.add('on');document.getElementById('qtshow').textContent='من غير وقت — اختار الساعة والصبح أو بالليل';prev()};
 $('#qadd').onclick=async()=>{
  const p=parse($('#qt').value);
  if(!p.title){toast('اكتب اسم المهمة',1);return}
  const r0={title:p.title,due_date:st.date||p.due_date,due_time:st.time||p.due_time||null,
   priority:st.pri!==null?st.pri:p.priority,repeat_rule:st.rep||p.repeat_rule,area:st.area||p.area,
   tags:($('#qtag').value||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean),notes:($('#qnotes').value||'').trim()||null,
   status:'todo',position:0};
  try{
   const r=await ins('tasks',r0);
   const id=(r&&r[0]&&r[0].id)||null;
   const steps=($('#qsteps').value||'').split('\n').map(x=>x.trim()).filter(Boolean);
   if(id&&steps.length){for(let i=0;i<steps.length;i++){await ins('tasks',{title:steps[i],status:'todo',parent_id:id,area:r0.area,position:i})}}
   $('#sheet').classList.remove('on');load();if(window.prio)prio();
  }catch(e){toast(e.message,1)}
 };
};
})();
