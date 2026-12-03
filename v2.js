/* Leithaus v2: theme, settings, edit/delete/reorder, quick add */
const TH=()=>ls('lhTheme')||'auto';
function applyTheme(){const p=TH();const r=p==='auto'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):p;document.documentElement.dataset.theme=r}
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
money=async function(){const d=new Date(),m0=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-01';const r=await sel('money_entries','entry_date=gte.'+m0+'&select=*&order=entry_date.desc');const sum=k=>r.filter(x=>x.kind===k).reduce((a,x)=>a+Number(x.amount),0);const f=n=>n.toLocaleString('en-US');$('#ms').innerHTML=`<div><strong>${f(sum('income'))}</strong><span>دخل الشهر</span></div><div><strong>${f(sum('expense'))}</strong><span>مصاريف</span></div><div><strong>${f(sum('income')-sum('expense'))}</strong><span>الصافي</span></div>`;const K={income:'دخل',expense:'مصروف',receivable:'مستحق'};$('#ml').innerHTML=r.slice(0,30).map(x=>`<div class="card"><div class="row"><div style="flex:1"><b>${esc(x.label||K[x.kind])} <span class="tag">${K[x.kind]}</span></b><span>${x.entry_date}</span></div><b style="margin:0">${Number(x.amount).toLocaleString('en-US')}</b>${mbtn(x.id)}</div></div>`).join('')||empty('مفيش حركات الشهر ده.');bindM('#ml',CFG.money,r,money)};
// settings
function settings(){const set=v=>{ls.set('lhTheme',v);applyTheme();settings()};menu('الإعدادات',[{t:'تسجيل خروج',danger:1,f:()=>logout()}],[['auto','تلقائي'],['light','فاتح'],['dark','غامق']].map(x=>({t:x[1],on:TH()===x[0],f:()=>{ls.set('lhTheme',x[0]);applyTheme()}})))}
(function(){const b=document.createElement('button');b.className='add';b.id='gs';b.textContent='⚙ الإعدادات والمظهر';b.style.cssText='display:block;width:100%;padding:14px;margin:16px 0 8px;font-size:15px';b.onclick=settings;$('#lo').before(b)})();
// quick add
(function(){const f=document.createElement('button');f.className='fab';f.id='fab';f.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';f.setAttribute('aria-label','إضافة سريعة');f.onclick=()=>menu('إضافة سريعة',[['مهمة','ta'],['كوباية ميّه','wp'],['محتوى','cia'],['عميل','ca'],['حاجة نتعلمها','la'],['مصروف أو دخل','ma']].map(x=>({t:x[0],f:()=>$('#'+x[1]).click()})));document.body.appendChild(f);const sh=()=>{f.style.display=getComputedStyle($('#app')).display==='none'?'none':'grid'};sh();new MutationObserver(sh).observe($('#app'),{attributes:true,attributeFilter:['style']})})();
  if(S)refreshAll();

;(function(){function greet(){const h=new Date().getHours();const g=h>=5&&h<12?'صباح الخير':h>=12&&h<17?'نهارك سعيد':h>=17&&h<22?'مساء الخير':'ليلة سعيدة';const e=document.querySelector('#daily .hero h1')||document.querySelector('.hero h1');if(e&&e.textContent.indexOf('يا محمد')>-1)e.textContent=g+' يا محمد'}greet();setInterval(greet,60000);document.addEventListener('visibilitychange',greet)})();


/* ---- Notion one-way export (off by default) ---- */
/* Leithaus: Notion one-way export to the "HQ ÙØ§Ø¨" page. OFF by default.
   Token and page id live on this device only (localStorage), never in the repo.
   One-way: Leithaus -> Notion. Nothing is ever read back or written to Notion's source. */
(function(){
const tk=()=>ls('lhNotionToken')||'';
const pg=()=>ls('lhNotionParent')||'';
const on=()=>ls('lhNotionOn')===1;
const done=()=>ls('lhNotionDone')||{};
const NV='2022-06-28';
const clip=(s,n)=>{s=String(s==null?'':s).replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'â¦':s};
function pageId(v){const m=String(v||'').trim().match(/([0-9a-f]{32})/i);if(m)return m[1];const t=String(v||'').trim();return /^[0-9a-f-]{32,36}$/i.test(t)?t.replace(/-/g,''):''}
async function api(path,body){
  if(!navigator.onLine)throw new Error('ÙÙÙØ´ ÙØª');
  const r=await fetch('https://api.notion.com'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+tk(),'Notion-Version':NV,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error(clip(j.message||('Notion '+r.status),90));
  return j;
}
const h3=t=>({object:'block',type:'heading_3',heading_3:{rich_text:[{type:'text',text:{content:clip(t,90)}}]}});
const p=t=>({object:'block',type:'paragraph',paragraph:{rich_text:[{type:'text',text:{content:clip(t,180)}}]}});
const AREA={life:'Ø­ÙØ§Ø©',work:'Ø´ØºÙ',content:'ÙØ­ØªÙÙ',study:'Ø¯Ø±Ø§Ø³Ø©',worship:'Ø¹Ø¨Ø§Ø¯Ø©'};
function items(rows){
  const d=done(),out=[];
  const push=(key,blocks)=>{if(!d[key])out.push({key,blocks})};
  (rows.tasks||[]).forEach(t=>push('task:'+t.id+':'+(t.done_at||t.created_at||''),[h3('â '+t.title),p([AREA[t.area]||t.area||'',t.status==='done'?'Ø®ÙØµØ§ÙØ©':'ÙÙØªÙØ­Ø©',t.due_date||'',t.due_time?('â° '+String(t.due_time).slice(0,5)):''].filter(Boolean).join(' Â· '))]));
  (rows.notes||[]).forEach(n=>{if(clip(n.body,10))push('note:'+n.id+':'+(n.updated_at||''),[h3('ð ÙÙØ§Ø­Ø¸Ø©'),p(n.body)])});
  (rows.journal||[]).forEach(j=>{if(!j.encrypted&&clip(j.body,10))push('journal:'+j.id+':'+(j.updated_at||''),[h3('ð '+j.day),p(j.body)])});
  return out;
}
async function run(){
  if(!on())return {skipped:true,sent:0};
  if(!tk()||!pg())throw new Error('Notion ÙØ´ ÙØ±Ø¨ÙØ·');
  const [tasks,notes,journal]=await Promise.all([
    sel('tasks','select=*&limit=80').catch(()=>[]),
    sel('notes','select=*&order=updated_at.desc&limit=3').catch(()=>[]),
    sel('journal_days','select=*&order=day.desc&limit=7').catch(()=>[])
  ]);
  const list=items({tasks,notes,journal});
  if(!list.length)return {sent:0};
  const d=done();let sent=0;
  for(let i=0;i<list.length;i+=20){
    const chunk=list.slice(i,i+20);
    await api('/v1/blocks/'+pg()+'/children',{children:chunk.flatMap(x=>x.blocks)});
    chunk.forEach(x=>{d[x.key]=Date.now()});sent+=chunk.length;
    ls.set('lhNotionDone',d);
  }
  ls.set('lhNotionLast',Date.now());
  return {sent};
}
function state(){if(!on())return 'ÙØªÙÙÙ';return 'Ø´ØºØ§Ù'+(ls('lhNotionLast')?' Â· Ø¢Ø®Ø± ØªØµØ¯ÙØ± '+new Date(ls('lhNotionLast')).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'')}
function connect(){
  sheet('Notion â HQ ÙØ§Ø¨',[
    {name:'token',label:'Integration Token',type:'password',val:tk()},
    {name:'page',label:'ÙÙÙÙ Ø£Ù ID ØµÙØ­Ø© HQ ÙØ§Ø¨',val:pg()}
  ],async o=>{
    const id=pageId(o.page);
    if(!o.token.trim()||!id)throw new Error('Ø§ÙØªÙÙÙ ÙØ§ÙÙ ID ÙØ·ÙÙØ¨ÙÙ');
    ls.set('lhNotionToken',o.token.trim());ls.set('lhNotionParent',id);ls.set('lhNotionOn',1);
    const r=await run();
    toast(r.sent?('Ø§ØªØµØ¯ÙØ± '+r.sent+' Ø¹ÙØµØ± ÙÙ Notion'):'ÙÙÙØ´ Ø¬Ø¯ÙØ¯ ÙØªØµØ¯ÙØ±');
  });
}
function setup(){
  const it=[];
  if(on()){
    it.push({t:'ð¤ ØµØ¯ÙØ± Ø¯ÙÙÙØªÙ',f:()=>run().then(r=>toast(r.sent?('Ø§ØªØµØ¯ÙØ± '+r.sent+' Ø¹ÙØµØ±'):'ÙÙÙØ´ Ø¬Ø¯ÙØ¯')).catch(e=>toast(e.message,1))});
    it.push({t:'âï¸ ØªØ¹Ø¯ÙÙ Ø§ÙØ±Ø¨Ø·',f:connect});
    it.push({t:'â¸ Ø¥ÙÙØ§Ù Ø§ÙÙØ²Ø§ÙÙØ©',f:async()=>{ls.set('lhNotionOn',0);toast('Notion Ø§ØªÙÙÙ');gear()}});
  }else it.push({t:'â¶ï¸ ØªØ´ØºÙÙ ÙØ±Ø¨Ø· Notion',f:connect});
  it.push({t:'ÙØ³Ø­ Ø§ÙÙÙ Ø§ØªØµØ¯ÙØ± ÙØ¨Ù ÙØ¯Ù',f:async()=>{if(confirm('ÙÙØªØµØ¯ÙØ± ÙÙÙ ØªØ§ÙÙ ÙÙ Ø§ÙØ£ÙÙ. ØªÙÙÙØ')){ls.set('lhNotionDone',{});toast('Ø§ØªÙØ³Ø­')}}});
  menu('Notion â HQ ÙØ§Ø¨ ('+state()+')',it);
}
function gear(){
  const seg=[['auto','ØªÙÙØ§Ø¦Ù'],['light','ÙØ§ØªØ­'],['dark','ØºØ§ÙÙ']].map(x=>({t:x[1],on:TH()===x[0],f:()=>{ls.set('lhTheme',x[0]);applyTheme()}}));
  const it=[];
  if(on())it.push({t:'ð¤ ØµØ¯ÙØ± ÙÙ Notion Ø¯ÙÙÙØªÙ',f:()=>run().then(r=>toast(r.sent?('Ø§ØªØµØ¯ÙØ± '+r.sent+' Ø¹ÙØµØ±'):'ÙÙÙØ´ Ø¬Ø¯ÙØ¯')).catch(e=>toast(e.message,1))});
  it.push({t:'ð¤ Notion (HQ ÙØ§Ø¨) â '+state(),f:setup});
  it.push({t:'ØªØ³Ø¬ÙÙ Ø®Ø±ÙØ¬',danger:1,f:()=>logout()});
  menu('Ø§ÙØ¥Ø¹Ø¯Ø§Ø¯Ø§Øª',it,seg);
}
(function(){const b=$('#gs');if(b)b.onclick=gear})();
addEventListener('online',()=>{if(on()&&tk())run().catch(()=>{})});
if(S&&on()&&tk())setTimeout(()=>run().catch(()=>{}),4000);
window.NOTION={run,setup,state,connect};
})();
