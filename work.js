/* الشغل v2 — ستة أبواب، صفحة لكل باب، ولوحة النهارده جنبها على الكمبيوتر وفوقها على الآيباد */
(()=>{
  const SEC=document.getElementById('work'), GRID=document.getElementById('wgrid');
  if(!SEC||!GRID) return;
  const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  const host=document.createElement('div'); host.id='wdoor'; host.hidden=true; SEC.appendChild(host);
  document.head.insertAdjacentHTML('beforeend','<style id="workcss2">#toast.wbottom{top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 132px)}#wdoor .whero{background:linear-gradient(140deg,var(--lh-night,#0A0A0A) 0%,var(--lh-ember,#4A0607) 52%,var(--lh-crimson,#9C1112) 100%);color:var(--lh-warm,#FAF4EE);border-radius:var(--lh-r-l,20px);padding:18px 20px;margin:0 0 12px}#wdoor .whero small{color:#ffe3c9;opacity:.85;font-size:12px}#wdoor .whero h1{margin:6px 0 4px;font-size:26px;line-height:1.4;font-weight:700}#wdoor .whero p{margin:0;font-size:14px;opacity:.9;line-height:1.7;max-width:80%}#wdoor .wback{margin:0 0 10px}</style>');
  let soonT=null;

  const showGrid=()=>{host.hidden=true;host.innerHTML='';GRID.hidden=false};
  const showDoor=html=>{GRID.hidden=true;host.innerHTML=html;host.hidden=false;
    const b=host.querySelector('.wback'); if(b) b.onclick=showGrid;};

  /* one clients source for the card and the door page; an empty answer before the session is attached is retried, never painted as "no clients" */
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const hasSess=()=>{try{return !!JSON.parse(localStorage.lhSess).access}catch(e){return false}};
  let CL=null;
  async function loadClients(){
    for(let i=0;i<20&&!hasSess();i++)await sleep(400);
    let r=await sel('clients','select=*&order=created_at.desc');
    if(!r.length){await sleep(1500);r=await sel('clients','select=*&order=created_at.desc')}
    CL=r;return r;
  }
  const ST={active:'شغّال',paused:'متوقف',done:'خلص',closed:'خلص',lead:'مهتم',archived:'مؤرشف'};
  async function clients(){
    showDoor('<button class="wback" type="button">‹ الشغل</button>'
      +'<div class="whero"><small>الشغل</small><h1>العملاء</h1><p id="wcstat">…</p></div>'
      +'<div id="wcl"></div><button class="waddrow" type="button" id="wadd">+ عميل جديد</button>');
    let r;try{r=await loadClients()}catch(e){host.querySelector('#wcstat').textContent='مش قادر أحمّل العملاء';return}
    const act=r.filter(c=>c.status==='active').length;
    host.querySelector("#wcstat").textContent=AR(act)+' شغال · '+AR(r.length)+' الكل';
    host.querySelector('#wcl').innerHTML=r.length?r.map(c=>
      '<button class="wrow" type="button" data-c="'+c.id+'"><span class="wr-main"><b>'+esc(c.name)+'</b>'
      +'<span class="chip">'+esc(c.stage||'—')+'</span><span class="wr-sub">'+esc(c.notes||(ST[c.status]||''))+'</span></span>'
      +'<span class="wr-meta">›</span></button>').join(''):'<div class="wempty">مفيش عملاء لسه.</div>';
    host.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{
      const c=r.find(x=>x.id===b.dataset.c);
      sheet('تعديل '+c.name,[{name:'stage',label:'المرحلة',type:'select',opts:['D1','D2','D3','D4','D5'].map(x=>[x,x]),val:c.stage},{name:'notes',label:'ملاحظات',val:c.notes}],
        async o=>{await upd('clients',c.id,o);clients();paintCard()});
    });
    host.querySelector('#wadd').onclick=()=>sheet('عميل جديد',[{name:'name',label:'الاسم',req:1},{name:'stage',label:'المرحلة',type:'select',opts:['D1','D2','D3','D4','D5'].map(x=>[x,x])},{name:'notes',label:'ملاحظات'}],
      async o=>{await ins('clients',o);clients();paintCard()});
  }

  async function paintCard(){
    const el=GRID.querySelector('[data-door="clients"] .wcl'); if(!el) return;
    if(!CL)el.textContent='…';
    try{
      const r=await loadClients();
      const act=r.filter(c=>c.status==='active');
      el.textContent=r.length?(AR(act.length)+' شغال · '+(act[0]?act[0].name+' '+act[0].stage:'')+' · '+AR(r.length)+' الكل').trim():'مفيش عملاء لسه';
    }catch(e){if(!CL)el.textContent='…';setTimeout(paintCard,3000)}
  }

  // لوحة النهارده: مهام الشغل المفتوحة، بيانات حقيقية
  const wrap=document.createElement('div'); wrap.className='wwrap';
  GRID.parentNode.insertBefore(wrap,GRID); wrap.appendChild(GRID);
  const p=document.createElement('div'); p.className='wpanel'; p.id='wpanel';
  p.innerHTML='<h4>النهارده في الشغل</h4><div id="wpitems"><div class="wempty">…</div></div>';
  wrap.insertBefore(p,GRID);
  async function paintPanel(){
    const el=p.querySelector('#wpitems'); if(!el) return;
    let r=[];
    try{ r=await sel('tasks','area=eq.work&status=neq.archived&select=title,status,due_date,position&order=position.asc,created_at.desc&limit=40'); }catch(e){}
    const op=r.filter(t=>t.status!=='done').slice(0,4);
    const td=today();
    el.innerHTML=op.length?op.map(t=>'<div class="it'+(t.due_date&&t.due_date<=td?' hot':'')+'"><i></i><div>'+esc(t.title)+(t.due_date?'<span class="mt">'+esc(t.due_date)+'</span>':'')+'</div></div>').join(''):'<div class="wempty">مفيش حاجة مفتوحة في الشغل.</div>';
  }
  paintPanel();
  if(typeof window.refreshAll==='function'){const orf=window.refreshAll;window.refreshAll=function(){orf();paintPanel();paintCard()}}

  GRID.querySelectorAll('.wcard').forEach(c=>c.onclick=()=>{
    const d=c.dataset.door;
    if(d==='clients'){clients();return;}
    if(d==='money'){go('money');return;}
    if(d==='content'){go('content');return;}
    if(d==='learn'){go('learn');return;}
    const sp=[].filter.call(c.children,x=>x.tagName==='SPAN'),sub=sp[sp.length-1];
    if(sub){if(!sub.dataset.o)sub.dataset.o=sub.textContent;sub.textContent='بيتوصل في الخطوة الجاية';clearTimeout(sub._t);sub._t=setTimeout(function(){sub.textContent=sub.dataset.o},2200)}
  });

  paintCard();
})();
