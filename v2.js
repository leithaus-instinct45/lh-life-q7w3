/* Leithaus v2: theme, settings, edit/delete/reorder, quick add */
const TH=()=>ls('lhTheme')||'auto';
function sunT(){try{const d=new Date();const k='lhPT'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const T=JSON.parse(localStorage.getItem(k)||'null');if(!T)return null;const m=function(v){if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),mm=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+mm};const r=m(T.Sunrise),g=m(T.Maghrib);if(r==null||g==null)return null;const nm=d.getHours()*60+d.getMinutes();return (nm>=r&&nm<g)?'light':'dark'}catch(e){return null}}function applyTheme(){const p=TH();const r=p==='auto'?(sunT()||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')):p;document.documentElement.dataset.theme=r}
applyTheme();try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',applyTheme)}catch(e){}
sheet=function(title,fields,ok,extra){const f=$('#sf');$('#st').textContent=title;f.innerHTML=fields.map(x=>x.type==='select'?`<label>${x.label}<select name="${x.name}">${x.opts.map(o=>`<option value="${esc(o[0])}" ${String(x.val)===String(o[0])?'selected':''}>${o[1]}</option>`).join('')}</select></label>`:`<label>${x.label}<input name="${x.name}" type="${x.type||'text'}" ${x.req?'required':''} ${x.step?'step="'+x.step+'"':''} value="${esc(x.val==null?'':x.val)}" inputmode="${x.type==='number'?'decimal':'text'}"></label>`).join('')+'<button class="pri">حفظ</button>';$('#sheet').classList.add('on');f.onsubmit=async e=>{e.preventDefault();const o={};new FormData(f).forEach((v,k)=>o[k]=v);try{await ok(o);$('#sheet').classList.remove('on')}catch(x){toast(x.message,1)}}};
function menu(title,items,seg){const f=$('#sf');$('#st').textContent=title;f.innerHTML=(seg?`<div class="seg">${seg.map((s,i)=>`<button type="button" class="sg ${s.on?'on':''}" data-i="${i}">${s.t}</button>`).join('')}</div>`:'')+items.map((x,i)=>`<button type="button" class="pri mi" data-i="${i}" ${x.danger?'style="background:#9C1112"':''}>${x.t}</button>`).join('');f.onsubmit=e=>e.preventDefault();f.querySelectorAll('.mi').forEach(b=>b.onclick=async()=>{$('#sheet').classList.remove('on');try{await items[b.dataset.i].f()}catch(e){toast(e.message,1)}});if(seg)f.querySelectorAll('.sg').forEach(b=>b.onclick=()=>{seg[b.dataset.i].f();f.querySelectorAll('.sg').forEach(x=>x.classList.toggle('on',x===b))});$('#sheet').classList.add('on')}
function mover(table,arr,id,dir,reload){const i=arr.findIndex(x=>x.id===id),j=i+dir;if(j<0||j>=arr.length)return;const a=arr.slice();[a[i],a[j]]=[a[j],a[i]];return Promise.all(a.map((x,k)=>x.position===k?0:upd(table,x.id,{position:k}))).then(reload)}
function rowMenu(cfg,item,arr,reload){const it=[{t:'تعديل',f:()=>sheet('تعديل',cfg.fields(item),async o=>{if(cfg.clean)cfg.clean(o);await upd(cfg.table,item.id,o);reload()})}];if(cfg.move!==false){it.push({t:'↑ فوق',f:()=>mover(cfg.table,arr,item.id,-1,reload)});it.push({t:'↓ تحت',f:()=>mover(cfg.table,arr,item.id,1,reload)})}if(cfg.extra)it.push(...cfg.extra(item,reload));it.push({t:'حذف',danger:1,f:async()=>{if(confirm('تحذف؟')){await del(cfg.table,item.id);reload()}}});menu(cfg.name(item),it)}
const mbtn=id=>`<button class="x mo" data-m="${id}" aria-label="خيارات">⋯</button>`;
const AREAS=[['life','حياة'],['work','شغل'],['content','محتوى'],['study','دراسة'],['worship','عبادة']];
const CFG={
 tasks:{table:'tasks',name:t=>t.title,fields:t=>[{name:'title',label:'المهمة',req:1,val:t.title},{name:'area',label:'المجال',type:'select',opts:AREAS,val:t.area}]},
 clients:{table:'clients',name:c=>c.name,fields:c=>[{name:'name',label:'الاسم',req:1,val:c.name},{name:'stage',label:'المرحلة',type:'select',opts:['D1','D2','D3','D4','D5'].map(x=>[x,x]),val:c.stage},{name:'status',label:'الحالة',type:'select',opts:[['active','شغال'],['paused','واقف'],['done','خلص']],val:c.status},{name:'notes',label:'ملاحظات',val:c.notes}]},
 content:{table:'content_items',name:c=>c.title,clean:o=>{if(!o.publish_on)o.publish_on=null},fields:c=>[{name:'title',label:'العنوان',req:1,val:c.title},{name:'channel',label:'القناة',type:'select',opts:['Instagram','Facebook','LinkedIn','TikTok'].map(x=>[x,x]),val:c.channel},{name:'status',label:'الحالة',type:'select',opts:[['idea','فكرة'],['draft','مسودة'],['ready','جاهز'],['posted','اتنشر']],val:c.status},{name:'publish_on',label:'تاريخ النشر',type:'date',val:c.publish_on}]},
 learn:{table:'learning_items',name:c=>c.title,clean:o=>{o.progress=Math.max(0,Math.min(100,Number(o.progress)||0))},fields:c=>[{name:'title',label:'الاسم',req:1,val:c.title},{name:'progress',label:'التقدم %',type:'number',val:c.progress}]},
 money:{table:'money_entries',move:false,name:x=>x.label||'حركة',clean:o=>{o.amount=Number(o.amount)},fields:x=>[{name:'kind',label:'النوع',type:'select',opts:[['income','دخل'],['expense','مصروف'],['receivable','مستحق']],val:x.kind},{name:'amount',label:'المبلغ (ج)',type:'number',step:'0.01',req:1,val:x.amount},{name:'label',label:'البيان',val:x.label}]}
};
const bindM=(sel,cfg,arr,reload)=>$$(sel+' [data-m]').forEach(b=>b.onclick=e=>{e.stopPropagation();const it=arr.find(x=>x.id===b.dataset.m);rowMenu(cfg,it,arr,reload)});
dTasks=async function(){const r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=60');$('#tl').innerHTML=r.length?r.map(t=>`<div class="card row task ${t.status==='done'?'done':''}" data-id="${t.id}" data-s="${t.status}"><div class="chk">✓</div><div style="flex:1"><b>${esc(t.title)}</b><span>${esc((AREAS.find(a=>a[0]===t.area)||[0,t.area||''])[1])}</span></div>${mbtn(t.id)}</div>`).join(''):empty('مفيش مهام. دوس + وضيف أول مهمة.');$$('.task').forEach(el=>el.onclick=async e=>{if(e.target.dataset.m)return;const done=el.dataset.s!=='done';try{await upd('tasks',el.dataset.id,{status:done?'done':'todo',done_at:done?new Date().toISOString():null});dTasks()}catch(x){toast(x.message,1)}});bindM('#tl',CFG.tasks,r,dTasks)};
wClients=async function(){const r=await sel('clients','select=*&order=position.asc,created_at.desc');$('#cl').innerHTML=r.length?r.map(c=>`<div class="card"><div class="row"><div class="dot"></div><div style="flex:1"><b>${esc(c.name)} <span class="tag">${esc(c.stage)}</span></b><span>${esc(c.notes||c.status)}</span></div>${mbtn(c.id)}</div></div>`).join(''):empty('مفيش عملاء لسه.');$('#cs').innerHTML=`<div><strong>${r.filter(c=>c.status==='active').length}</strong><span>عملاء شغالين</span></div><div><strong>${r.length}</strong><span>كل العملاء</span></div>`;bindM('#cl',CFG.clients,r,wClients)};
cItems=async function(){const r=await sel('content_items','select=*&order=position.asc,publish_on.asc.nullslast&limit=80');$('#ci').innerHTML=r.length?r.map(c=>`<div class="card"><div class="row"><div style="flex:1"><b>${esc(c.title)} <span class="tag">${esc(c.status)}</span></b><span>${esc(c.channel||'')} ${c.publish_on?'· '+c.publish_on:''}</span></div>${mbtn(c.id)}</div></div>`).join(''):empty('مفيش محتوى. ضيف فكرة.');bindM('#ci',CFG.content,r,cItems)};
lItems=async function(){const r=await sel('learning_items','select=*&order=position.asc,title');$('#li').innerHTML=r.length?r.map(c=>`<div class="card"><div class="row"><div style="flex:1"><b>${esc(c.title)}</b><span>${c.progress}%</span></div><button class="x" data-l="${c.id}">+10</button>${mbtn(c.id)}</div><div class="bar"><i style="width:${c.progress}%"></i></div></div>`).join(''):empty('ضيف أول كورس أو كتاب.');$$('#li [data-l]').forEach(b=>b.onclick=async()=>{const c=r.find(x=>x.id===b.dataset.l);try{await upd('learning_items',c.id,{progress:Math.min(100,c.progress+10)});lItems()}catch(e){toast(e.message,1)}});bindM('#li',CFG.learn,r,lItems)};
money=async function(){const d=new Date(),m0=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-01';const r=await sel('money_entries','entry_date=gte.'+m0+'&select=*&order=entry_date.desc');const sum=k=>r.filter(x=>x.kind===k).reduce((a,x)=>a+Number(x.amount),0);const f=n=>String(Math.round(n)).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]});$('#ms').innerHTML=`<div><strong>${f(sum('income'))}</strong><span>دخل الشهر</span></div><div><strong>${f(sum('expense'))}</strong><span>مصاريف</span></div><div><strong>${f(sum('income')-sum('expense'))}</strong><span>الصافي</span></div>`;const K={income:'دخل',expense:'مصروف',receivable:'مستحق'};$('#ml').innerHTML=r.slice(0,30).map(x=>`<div class="card"><div class="row"><div style="flex:1"><b>${esc(x.label||K[x.kind])} <span class="tag">${K[x.kind]}</span></b><span>${x.entry_date}</span></div><b style="margin:0">${f(Number(x.amount))}</b>${mbtn(x.id)}</div></div>`).join('')||empty('مفيش حركات الشهر ده.');bindM('#ml',CFG.money,r,money)};
// settings
function settings(){const set=v=>{ls.set('lhTheme',v);applyTheme();settings()};menu('الإعدادات',[{t:'تسجيل خروج',danger:1,f:()=>logout()}],[['auto','تلقائي'],['light','فاتح'],['dark','غامق']].map(x=>({t:x[1],on:TH()===x[0],f:()=>{ls.set('lhTheme',x[0]);applyTheme()}})))}
(function(){const b=document.createElement('button');b.className='add';b.id='gs';b.textContent='⚙ الإعدادات والمظهر';b.style.cssText='display:block;width:100%;padding:14px;margin:16px 0 8px;font-size:15px';b.onclick=settings;$('#lo').before(b)})();
// quick add
(function(){const f=document.createElement('button');f.className='fab';f.id='fab';f.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z"/><path d="M6 11a6 6 0 0 0 12 0"/><path d="M12 17v3"/></svg><span class="fbl">قول</span>';f.setAttribute('aria-label','قول');f.onclick=()=>{location.href='https://wa.me/16508702892'};const fst=document.createElement('style');fst.textContent='#fab .fbl{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:8px;line-height:1;color:#fff;font-weight:600}#fab svg{margin-top:-6px}';document.head.appendChild(fst);document.body.appendChild(f);const sh=()=>{f.style.display=getComputedStyle($('#app')).display==='none'?'none':'grid'};sh();new MutationObserver(sh).observe($('#app'),{attributes:true,attributeFilter:['style']})})();
  if(S)refreshAll();

;(function(){function ptm(){try{const d=new Date();const k='lhPT'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const T=JSON.parse(localStorage.getItem(k)||'null');if(!T)return null;const m=function(v){if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),mm=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+mm};return {f:m(T.Fajr),a:m(T.Asr),g:m(T.Maghrib)}}catch(e){return null}}function greet(){const d=new Date(),nm=d.getHours()*60+d.getMinutes(),t=ptm();let g;if(t&&t.f!=null&&t.a!=null&&t.g!=null){g=(nm>=t.f&&nm<t.a)?'صباح الخير':(nm>=t.a&&nm<t.g?'مساء الخير':'مساء النور')}else{const h=d.getHours();g=h>=5&&h<12?'صباح الخير':h>=12&&h<17?'مساء الخير':'مساء النور'}const e=document.querySelector('#daily .hero h1')||document.querySelector('.hero h1');if(e&&e.textContent.indexOf('يا محمد')>-1)e.textContent=g+' يا محمد'}greet();setInterval(greet,60000);document.addEventListener('visibilitychange',greet)})();

/* ---- Notion one-way export (off by default) ---- */
/* Leithaus: Notion one-way export to the "HQ لاب" page. OFF by default.
   Token and page id live on this device only (localStorage), never in the repo.
   Journal entries are excluded unless the owner turns them on explicitly. */
(function(){
const tk=()=>ls('lhNotionToken')||'';
const pg=()=>ls('lhNotionParent')||'';
const on=()=>ls('lhNotionOn')===1;
const jOn=()=>ls('lhNotionJournal')===1;
const done=()=>ls('lhNotionDone')||{};
const NV='2022-06-28';
const clip=(s,n)=>{s=String(s==null?'':s).replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s};
function pageId(v){const m=String(v||'').trim().match(/([0-9a-f]{32})/i);if(m)return m[1];const t=String(v||'').trim();return /^[0-9a-f-]{32,36}$/i.test(t)?t.replace(/-/g,''):''}
async function api(path,body,token){
  if(!navigator.onLine)throw new Error('مفيش نت');
  const r=await fetch('https://api.notion.com'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+(token||tk()),'Notion-Version':NV,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error(clip(j.message||('Notion '+r.status),90));
  return j;
}
const h3=t=>({object:'block',type:'heading_3',heading_3:{rich_text:[{type:'text',text:{content:clip(t,90)}}]}});
const p=t=>({object:'block',type:'paragraph',paragraph:{rich_text:[{type:'text',text:{content:clip(t,180)}}]}});
const AREA={life:'حياة',work:'شغل',content:'محتوى',study:'دراسة',worship:'عبادة'};
function items(rows){
  const d=done(),out=[];
  const push=(key,title,blocks)=>{if(!d[key])out.push({key,title,blocks})};
  (rows.tasks||[]).forEach(t=>push('task:'+t.id+':'+(t.done_at||t.created_at||''),'☑ '+t.title,[h3('☑ '+t.title),p([AREA[t.area]||t.area||'',t.status==='done'?'خلصانة':'مفتوحة',t.due_date||'',t.due_time?('⏰ '+String(t.due_time).slice(0,5)):''].filter(Boolean).join(' · '))]));
  (rows.notes||[]).forEach(n=>{if(clip(n.body,10))push('note:'+n.id+':'+(n.updated_at||''),'📝 ملاحظة',[h3('📝 ملاحظة'),p(n.body)])});
  (rows.journal||[]).forEach(j=>{if(jOn()&&!j.encrypted&&clip(j.body,10))push('journal:'+j.id+':'+(j.updated_at||''),'📖 '+j.day,[h3('📖 '+j.day),p(j.body)])});
  return out;
}
async function run(){
  if(!on())return {skipped:true,sent:0};
  if(!tk()||!pg())throw new Error('Notion مش مربوط');
  const want=[sel('tasks','select=*&limit=80').catch(()=>[]),sel('notes','select=*&order=updated_at.desc&limit=3').catch(()=>[])];
  if(jOn())want.push(sel('journal_days','select=*&order=day.desc&limit=7').catch(()=>[]));
  const [tasks,notes,journal]=await Promise.all(want);
  const list=items({tasks,notes,journal:journal||[]});
  if(!list.length)return {sent:0,how:'none'};
  const d=done();let how='append';
  try{
    const all=list.flatMap(x=>x.blocks);
    for(let i=0;i<all.length;i+=90)await api('/v1/blocks/'+pg()+'/children',{children:all.slice(i,i+90)});
  }catch(e){
    if(!/invalid_request_url|Invalid request URL/.test(e.message))throw e;
    how='pages';
    for(const it of list)await api('/v1/pages',{parent:{page_id:pg()},properties:{title:{title:[{type:'text',text:{content:clip(it.title,80)}}]}},children:it.blocks.slice(1)});
  }
  list.forEach(x=>{d[x.key]=Date.now()});ls.set('lhNotionDone',d);
  ls.set('lhNotionLast',Date.now());
  return {sent:list.length,how};
}
function state(){if(!on())return 'متوقف';return 'شغال'+(jOn()?' · اليوميات مفتوحة':'')+(ls('lhNotionLast')?' · آخر تصدير '+new Date(ls('lhNotionLast')).toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit',hour12:true}):'')}
function ask(title,body,okTxt,ok){
  const f=$('#sf');$('#st').textContent=title;
  f.innerHTML='<div style="text-align:start;line-height:1.7;font-size:14px;margin-bottom:12px">'+body+'</div><button type="button" class="pri" id="nk1">'+okTxt+'</button><button type="button" class="pri" id="nk2" style="background:#3a2a25">إلغاء</button>';
  f.onsubmit=e=>e.preventDefault();$('#sheet').classList.add('on');
  $('#nk1').onclick=async()=>{$('#sheet').classList.remove('on');try{await ok()}catch(e){toast(e.message,1)}};
  $('#nk2').onclick=()=>$('#sheet').classList.remove('on');
}
async function verifyPage(token,id){
  if(!navigator.onLine)throw new Error('مفيش نت');
  const r=await fetch('https://api.notion.com/v1/pages/'+id,{headers:{Authorization:'Bearer '+token,'Notion-Version':NV}});
  let j={};try{j=await r.json()}catch(e){}
  if(r.status===401)throw new Error('التوكن غلط أو منتهي');
  if(!r.ok)throw new Error(clip(j.message||('Notion '+r.status),90));
  let title='';
  try{Object.values(j.properties||{}).forEach(v=>{if(!title&&v.type==='title'&&v.title)title=v.title.map(t=>t.plain_text).join('')})}catch(e){}
  return {id,title:title||'صفحة بدون عنوان',url:j.url||('https://notion.so/'+id)};
}
function connect(){
  sheet('ربط Notion — HQ لاب',[
    {name:'token',label:'Integration Token (secret_...)',type:'password',val:tk()},
    {name:'page',label:'لينك صفحة HQ لاب',val:pg()}
  ],async o=>{
    const t=o.token.trim(),id=pageId(o.page);
    if(!t||!id)throw new Error('التوكن واللينك مطلوبين');
    const info=await verifyPage(t,id);
    setTimeout(()=>ask('هيتكتب في',('<b>'+esc(info.title)+'</b><br><span style="opacity:.7;font-size:12px;word-break:break-all">'+esc(info.url)+'</span><br><br>مفيش أي حاجة اتكتبت لحد دلوقتي.'),'✅ أيوه، اكتب هنا',async()=>{
      ls.set('lhNotionToken',t);ls.set('lhNotionParent',info.id);ls.set('lhNotionOn',1);
      const r=await run();toast(r.sent?('اتصدّر '+r.sent+' عنصر'):'مفيش جديد يتصدّر');
    }),300);
  });
}
function journalToggle(){
  if(jOn()){ls.set('lhNotionJournal',0);toast('اليوميات مقفولة');gear();return}
  ask('تصدير اليوميات؟','قفل اليوميات على الجهاز بيقفل الشاشة بس، ومش بيشفّر النص.<br>لو فتحت التصدير، اليوميات هتتكتب في Notion كنص عادي تقدر تقراه من هناك.','✅ عارف، افتحها',async()=>{ls.set('lhNotionJournal',1);toast('اليوميات هتتصدّر المرة الجاية');gear()});
}
function setup(){
  const it=[];
  if(on()){
    it.push({t:'📤 صدّر دلوقتي',f:()=>run().then(r=>toast(r.sent?('اتصدّر '+r.sent+' عنصر'):'مفيش جديد')).catch(e=>toast(e.message,1))});
    it.push({t:'✏️ تعديل الربط',f:connect});
    it.push({t:'⏸ إيقاف المزامنة',f:async()=>{ls.set('lhNotionOn',0);toast('Notion اتوقف');gear()}});
  }else it.push({t:'▶️ تشغيل وربط Notion',f:connect});
  it.push({t:jOn()?'📖 اليوميات: مفتوحة':'📖 اليوميات: مقفولة',f:journalToggle});
  it.push({t:'مسح اللي اتصدّر قبل كده',f:async()=>{if(confirm('هيتصدّر كله تاني من الأول. تكمل؟')){ls.set('lhNotionDone',{});toast('اتمسح')}}});
  menu('Notion — HQ لاب ('+state()+')',it);
}
function gear(){
  const seg=[['auto','تلقائي'],['light','فاتح'],['dark','غامق']].map(x=>({t:x[1],on:TH()===x[0],f:()=>{ls.set('lhTheme',x[0]);applyTheme()}}));
  const it=[];
  if(on())it.push({t:'📤 صدّر لـ Notion دلوقتي',f:()=>run().then(r=>toast(r.sent?('اتصدّر '+r.sent+' عنصر'):'مفيش جديد')).catch(e=>toast(e.message,1))});
  it.push({t:'📤 Notion (HQ لاب) — '+state(),f:setup});
  it.push({t:'تسجيل خروج',danger:1,f:()=>logout()});
  menu('الإعدادات',it,seg);
}
(function(){const b=$('#gs');if(b)b.onclick=gear})();
addEventListener('online',()=>{if(on()&&tk())run().catch(()=>{})});
if(S&&on()&&tk())setTimeout(()=>run().catch(()=>{}),4000);
window.NOTION={run,setup,state,connect,verifyPage};
})();
