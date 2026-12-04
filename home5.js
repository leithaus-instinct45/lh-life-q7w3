/* home5: living اليوم — tasks card (tap to complete), work line, wins from real data, layout order */
(function(){
const $1=s=>document.querySelector(s);
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const td=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
/* lhNoNav: a form submit must never reload the app */
document.addEventListener('submit',function(e){e.preventDefault()},true);
const CSS=`
#daily>#sdoors{display:none!important}
#daily>#line,#daily>#win,#daily>#strip,#daily>#qr,#daily>#now,#daily>#t3,#daily>#wins{grid-row:auto!important;grid-column:1/-1!important}
#daily>#line{margin:0 0 12px!important}
#daily>#t3{margin:0 0 10px}
#daily>#wins{margin:0 0 110px}
#t3{padding:16px 18px;border-radius:24px;background:var(--card,rgba(255,255,255,.04));border:1px solid var(--line,#2a1c19)}
#t3 .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
#t3 .h b{font-size:12px;letter-spacing:.3px;color:var(--lh-accent,#FD361B)}#t3 .h span{font-size:11px;color:var(--mist)}
#t3 .r{display:flex;align-items:center;gap:12px;padding:6px 2px;border-top:1px solid rgba(127,127,127,.14);transition:opacity .22s cubic-bezier(.3,0,.8,.15),transform .22s cubic-bezier(.3,0,.8,.15)}
#t3 .r:first-of-type{border-top:0}
#t3 .r.gone{opacity:0;transform:translateX(-14px)}
#t3 .c{width:44px;height:44px;flex:none;border:0;background:none;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:50%}
#t3 .c i{width:26px;height:26px;border-radius:50%;border:1.5px solid rgba(246,240,240,.4);display:flex;align-items:center;justify-content:center;color:transparent;font-style:normal;font-size:15px;transition:all .2s cubic-bezier(.05,.7,.1,1)}
html[data-theme=light] #t3 .c i{border-color:#9b8f89}
#t3 .c.on i{background:var(--lh-crimson,#9C1112);border-color:var(--lh-crimson,#9C1112);color:#F6F0F0}
#t3 .t{flex:1;font-size:15px;line-height:1.6;cursor:pointer}#t3 .m{font-size:11.5px;color:var(--mist)}
#t3 .m.late{color:var(--lh-accent,#FD361B)}
#t3 .w{margin-top:8px;padding:11px 14px;border-radius:18px;background:linear-gradient(160deg,rgba(254,144,3,.10),rgba(254,144,3,.03));border:1px solid rgba(254,144,3,.28);font-size:13px;cursor:pointer}
#t3 .w b{color:var(--sun,#FE9003);margin-inline-end:6px}
#daily>#strip{margin-bottom:10px!important}
#daily>#qr{margin-bottom:10px!important}
#qr{grid-template-rows:auto auto}
#qr .qbar{grid-column:1/-1;display:block;height:3px;border-radius:999px;background:rgba(255,255,255,.07);overflow:hidden;margin-top:2px}
#qr .qbar>i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#FD361B,#FE9003);transition:width .5s cubic-bezier(0.05,0.7,0.1,1.0)}
html[data-theme=light] #qr .qbar{background:rgba(0,0,0,.07)}
#win .wb{background:rgba(255,255,255,.10)!important;border-radius:999px;overflow:hidden}
#win .wb>i{display:block;height:100%;background:linear-gradient(90deg,#9C1112,#FD361B)!important;border-radius:999px}
html[data-theme=light] #win .wb{background:rgba(0,0,0,.10)!important}
#daily>#win{margin-bottom:10px!important}
#win{min-height:0!important}
#t3 .w{display:block;line-height:1.7}
#now{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:24px;background:linear-gradient(160deg,rgba(254,144,3,.12),rgba(254,144,3,.03));border:1px solid rgba(254,144,3,.30);margin:0 0 10px}
#now[hidden]{display:none}
#now .nt{flex:1;min-width:0}#now .nt b{display:block;font-size:12px;color:var(--sun,#FE9003);letter-spacing:.3px;margin-bottom:2px}
#now .nt span{display:block;font-size:15px;line-height:1.6}
#now button{font:inherit;font-size:13px;font-weight:700;border:0;border-radius:999px;padding:10px 16px;min-height:40px;background:var(--lh-crimson,#9C1112);color:#F6F0F0;cursor:pointer;flex:none}
#win .wo{border-radius:999px!important;padding:9px 18px!important;min-height:38px;background:rgba(156,17,18,.16)!important}
#wins{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#wins i{font-style:normal;font-size:12.5px;padding:8px 14px;border-radius:999px;border:1px solid var(--line,#2a1c19);background:var(--card,rgba(255,255,255,.04));color:var(--snow)}
#wins i b{color:var(--sun,#FE9003);margin-inline-start:4px}@media (max-width:430px){#wins{gap:6px}#wins i{padding:7px 10px;font-size:12px}}`;
document.head.insertAdjacentHTML('beforeend','<style id="home5css">'+CSS+'</style>');
let ROWS=[],WORK=null,OPEN=0,PRN=null,loaded=0,busy=0;
const lab=t=>t.due_date&&t.due_date<td()?'متأخرة':(t.due_time?T12(t.due_time):(t.due_date===td()?'النهارده':''));
async function load(){
  if(busy)return;busy=1;
  try{
    const rows=(await sel('tasks','status=neq.done&select=id,title,area,due_date,due_time,pinned,priority,repeat_rule,wont_do_at,status&order=due_date.asc.nullslast&limit=80')).filter(t=>t.status!=='done'&&!t.wont_do_at&&t.status!=='archived');
    const t0=td();
    const rank=t=>(t.due_date&&t.due_date<t0?0:t.due_date===t0?1:2);
    WORK=rows.filter(t=>t.area==='work').sort((a,b)=>String(a.due_date||'9999').localeCompare(String(b.due_date||'9999')))[0]||null;
    const mine=rows.filter(t=>t.area!=='work'||t.due_date===t0).filter(t=>(t.due_date&&t.due_date<=t0)||t.pinned).sort((a,b)=>rank(a)-rank(b)||String(a.due_time||'99').localeCompare(String(b.due_time||'99')));
    ROWS=(mine.length?mine:rows.filter(t=>t.area!=='work')).filter(t=>!WORK||t.id!==WORK.id).slice(0,3);
    OPEN=rows.filter(t=>t.area!=='work').length;
  }catch(e){}
  try{const p=await sel('prayer_log','log_date=eq.'+td()+'&select=prayer,prayed');PRN=p.filter(r=>r.prayed&&['Fajr','Dhuhr','Asr','Maghrib','Isha'].indexOf(r.prayer)>=0).length}catch(e){}
  try{if(typeof HB!=='undefined'&&!HB.length&&window.hLoad)await hLoad()}catch(e){}
  loaded=Date.now();busy=0;paint();
}
function paint(){
  const d=$1('#daily');if(!d)return;
  let t3=$1('#t3');if(!t3){t3=document.createElement('div');t3.id='t3';d.appendChild(t3)}
  let w=$1('#wins');if(!w){w=document.createElement('div');w.id='wins';d.appendChild(w)}
  const rowH=ROWS.length?ROWS.map(t=>'<div class="r" data-id="'+t.id+'"><button type="button" class="c" aria-label="خلّصت: '+esc(t.title)+'"><i>✓</i></button><div class="t">'+esc(t.title)+'</div><span class="m'+(t.due_date&&t.due_date<td()?' late':'')+'">'+esc(lab(t))+'</span></div>').join(''):'<div class="r"><div class="t m">مفيش مهام النهارده. يوم هادي.</div></div>';
  const html='<div class="h"><b>مهامك النهارده</b><span>'+AR(OPEN)+' مفتوحة</span></div>'+rowH+(WORK?'<div class="w" data-w="1"><b>الشغل الجاي</b>'+esc(WORK.title)+(WORK.due_time?' · '+T12(WORK.due_time):'')+'</div>':'');
  if(t3.dataset.k!==html){t3.dataset.k=html;t3.innerHTML=html;
    t3.querySelectorAll('.r[data-id]').forEach(r=>{
      r.querySelector('.c').onclick=()=>complete(r.dataset.id,r);
      r.querySelector('.t').onclick=()=>{go('tasks')};
    });
    const wk=t3.querySelector('.w');if(wk)wk.onclick=()=>{go('work')};
  }
  let hb='—',hs='—';
  try{if(typeof HB!=='undefined'&&HB.length){const n=HB.filter(h=>hDone(h,dback(0))).length;hb=AR(n)+' من '+AR(HB.length);const best=HB.reduce((m,h)=>Math.max(m,hStreak(h)),0);hs=best?AR(best)+' يوم':'٠'}}catch(e){}
  const wh='<i>الصلوات<b>'+(PRN==null?'—':AR(PRN)+' من ٥')+'</b></i><i>العادات<b>'+hb+'</b></i><i>أطول سلسلة<b>'+hs+'</b></i>';
  if(w.dataset.k!==wh){w.dataset.k=wh;w.innerHTML=wh}
  paintNow(d);
  order(d);
}
function paintNow(d){
  let n=$1('#now');if(!n){n=document.createElement('div');n.id='now';d.appendChild(n)}
  let T=null;try{T=ls.get('lhPT'+td())}catch(e){}
  const mm=v=>{if(!v)return null;const a=String(v).slice(0,5).split(':');return +a[0]*60+ +a[1]};
  const nd=new Date(),nm=nd.getHours()*60+nd.getMinutes();
  const P=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
  let tip=null,go2=null,btn='',ttl='',txt='';
  if(T){for(const p of P){const m=mm(T[p[0]]);if(m!=null&&m>nm&&m-nm<=30){ttl='جهّز للصلاة';txt=p[1]+' بعد '+AR(m-nm)+' دقيقة. اتوضّا وخد نفس.';btn='العبادات';go2='worship';break}}}
  if(!go2){const late=ROWS.filter(t=>t.due_date&&t.due_date<td()).length;
    if(late){ttl='متأخرة عليك';txt=AR(late)+(late===1?' مهمة فاتت':' مهام فاتت')+'، خلّصها أو أجّلها.';btn='المهام';go2='tasks'}}
  if(!go2&&nm>=21*60){ttl='اقفل يومك';txt='دقيقة تكتب فيها يومك قبل النوم.';btn='اليوميات';go2='journal'}
  if(!go2&&nm>=17*60&&typeof HB!=='undefined'&&HB.length){const left=HB.length-HB.filter(h=>hDone(h,dback(0))).length;
    if(left>HB.length/2){ttl='العادات';txt='باقي '+AR(left)+' عادة النهارده. واحدة واحدة.';btn='العادات';go2='habits'}}
  const k=ttl+txt+btn;
  if(!go2){n.hidden=true;n.dataset.k='';return}
  n.hidden=false;
  if(n.dataset.k!==k){n.dataset.k=k;n.innerHTML='<div class="nt"><b>'+ttl+'</b><span>'+txt+'</span></div><button type="button">'+btn+'</button>';n.querySelector('button').onclick=()=>go(go2)}
}
function order(d){
  const ids=['line','win','strip','qr','now','t3','wins'];
  const els=ids.map(id=>document.getElementById(id)).filter(e=>e&&e.parentNode===d);
  const cur=Array.prototype.filter.call(d.children,c=>ids.indexOf(c.id)>=0);
  if(cur.length===els.length&&cur.every((e,i)=>e===els[i]))return;
  els.forEach(e=>d.appendChild(e));
}
async function complete(id,row){
  const t=ROWS.find(x=>x.id===id);if(!t)return;
  if(t.repeat_rule){go('tasks');return}
  const c=row.querySelector('.c');if(c.classList.contains('on'))return;
  c.classList.add('on');if(navigator.vibrate)navigator.vibrate(12);
  try{
    await upd('tasks',id,{status:'done',done_at:new Date().toISOString()});
    try{await ins('task_activity',{task_id:id,kind:'done',detail:''})}catch(e){}
    setTimeout(()=>row.classList.add('gone'),260);
    setTimeout(()=>{load()},520);
  }catch(e){c.classList.remove('on');try{toast('ماتسجلتش، جرّب تاني',1)}catch(_){}}
}
load();
setInterval(()=>{if(Date.now()-loaded>60000)load();else paint()},15000);
window.lhHome5=load;
try{const og=window.go;if(typeof og==='function'){window.go=function(id){const r=og.apply(this,arguments);if(id==='daily')setTimeout(load,200);return r}}}catch(e){}
})();
