/* Today: header art by time of day + clock, Priorities (top 3) with rest collapsed */
(function(){
const hero=$('#daily .hero');
const ART={
moon:'<path d="M26 8a16 16 0 1017 21A13 13 0 0126 8z" fill="#FAF4EE"/><circle cx="44" cy="10" r="1.5" fill="#FAF4EE"/><circle cx="12" cy="12" r="1.2" fill="#FAF4EE"/><circle cx="38" cy="4" r="1" fill="#FAF4EE"/>',
dawn:'<circle cx="30" cy="30" r="11" fill="#FE9003"/><path d="M4 34h52" stroke="#FAF4EE" stroke-width="2"/><path d="M30 8v5M13 16l3 3M47 16l-3 3" stroke="#FAF4EE" stroke-width="2" stroke-linecap="round"/>',
noon:'<circle cx="30" cy="24" r="10" fill="#FFD27A"/><g stroke="#FFD27A" stroke-width="2.2" stroke-linecap="round"><path d="M30 4v5M30 39v5M10 24h5M45 24h5M16 10l3 3M41 35l3 3M44 10l-3 3M19 35l-3 3"/></g>',
sunset:'<circle cx="30" cy="30" r="12" fill="#FE9003"/><path d="M4 36h52" stroke="#FAF4EE" stroke-width="2"/><path d="M30 8v5M13 16l3 3M47 16l-3 3" stroke="#FAF4EE" stroke-width="2" stroke-linecap="round"/>'};
const pad2=n=>String(n).padStart(2,'0'),mn=s=>{const [h,m]=String(s).slice(0,5).split(':').map(Number);return h*60+m};
async function paint(){
 if(!hero)return;
 let T={};try{T=await times()}catch(e){}
 const d=new Date(),m=d.getHours()*60+d.getMinutes();
 const f=T.Fajr?mn(T.Fajr):300,z=T.Dhuhr?mn(T.Dhuhr):720,a=T.Asr?mn(T.Asr):900,g=T.Maghrib?mn(T.Maghrib):1080;
 const k=m<f?'moon':m<z?'dawn':m<a?'noon':m<g?'sunset':'moon';
 let box=$('#hart');if(!box){box=document.createElement('div');box.id='hart';box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;top:12px;left:16px;display:flex;align-items:center;gap:8px;direction:ltr;pointer-events:none';hero.appendChild(box)}
 box.innerHTML=`<svg width="48" height="44" viewBox="0 0 60 44">${ART[k]}</svg><span style="font-size:15px;font-weight:700;letter-spacing:.5px">${pad2(d.getHours()%12||12)}:${pad2(d.getMinutes())}</span>`;
}
paint();setInterval(paint,30000);
// Priorities
const sec=document.createElement('div');sec.id='prio';
hero.after(sec);
window.prio=prio;async function prio(){
 let r=[];try{r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=100')}catch(e){return}
 r=r.filter(x=>x.status!=='done'&&!x.wont_do_at);r.sort((x,y)=>(y.pinned?1:0)-(x.pinned?1:0)||(x.pinned?(x.pin_order||0)-(y.pin_order||0):0)||(x.due_date||'9999').localeCompare(y.due_date||'9999'));
 const top=r.slice(0,3),rest=r.slice(3);
 const row=t=>`<div class="card row task" data-pid="${t.id}"><div class="chk">✓</div><div style="flex:1"><b>${esc(t.title)}</b><span>${esc((AREAS.find(a=>a[0]===t.area)||[0,t.area||''])[1])}${t.due_date?' · '+t.due_date:''}</span></div></div>`;
 sec.innerHTML=`<h2>أهم ٣ أولويات</h2>`+(top.length?top.map(row).join(''):empty('مفيش مهام مفتوحة. دوس + وضيف.'))+(rest.length?`<button class="add" id="prest" style="width:100%;padding:12px">${rest.length} مهمة أخرى ‹</button>`:'');
 $$('#prio [data-pid]').forEach(el=>el.onclick=async()=>{try{await upd('tasks',el.dataset.pid,{status:'done',done_at:new Date().toISOString()});prio();if(window.dTasks)dTasks()}catch(x){toast(x.message,1)}});
 const b=$('#prest');if(b)b.onclick=()=>go('tasks');
}
prio();
{const old=refreshAll;refreshAll=function(){old();prio()}}
})();
