/* Tasks phase A: day view, carry-over, postpone log, pin (max 3), won't-do, long-press menu */
(function(){
const CSS=document.createElement('style');CSS.textContent=`#tasks{column-count:1!important}
#tasks #tkhead{display:block}
#tasks #tkhead .seg{margin:0 0 10px}
#tasks #tl{display:flex;flex-direction:column;gap:8px;width:100%}
#tasks #tl h2{margin:14px 2px 0;font-size:15px}
#tasks #tl .card{width:100%;box-sizing:border-box}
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
function head(){
 const s=$('#tasks');let h=$('#tkhead');if(!h){h=document.createElement('div');h.id='tkhead';s.querySelector('.hero').after(h)}
 h.innerHTML=`<div class="seg" style="direction:ltr"><button id="tkp">‹ السابق</button><button class="on" id="tkt" style="flex:1.4">${nm(view)}</button><button id="tkn">التالي ›</button></div><div id="tkbn"></div>`;
 $('#tkp').onclick=()=>{view=addDays(view,-1);load()};$('#tkn').onclick=()=>{view=addDays(view,1);load()};$('#tkt').onclick=()=>{view=TD();load()};
}
function row(t){const done=t.status==='done';return `<div class="card row task ${done?'done':''}" data-id="${t.id}"><div class="chk">✓</div><div style="flex:1"><b>${t.pinned?'📌 ':''}${esc(t.title)}</b><span>${esc(AR(t.area))}${t.due_date&&t.due_date<TD()&&open(t)?' · متأخرة':''}${t.postponed_count?' · أُجّلت '+t.postponed_count:''}</span></div>${mbtn(t.id)}</div>`}
async function load(){
 let r=[];try{r=await sel('tasks','status=neq.archived&select=*&order=position.asc,created_at.desc&limit=500')}catch(e){return}
 ALL=r;head();
 const isToday=view===TD();
 const day=r.filter(t=>t.due_date===view||(isToday&&!t.due_date&&open(t)));
 const over=isToday?r.filter(t=>open(t)&&t.due_date&&t.due_date<TD()):[];
 const pinned=day.filter(t=>t.pinned&&open(t)).sort((a,b)=>(a.pin_order||0)-(b.pin_order||0));
 const rest=day.filter(t=>!(t.pinned&&open(t))&&!t.wont_do_at);
 const wd=day.filter(t=>t.wont_do_at);
 let h='';
 if(over.length)$('#tkbn').innerHTML=`<div class="card"><b>${over.length} مهام لم تكتمل من أيام سابقة</b><span>انقلها لليوم بنقرة، أو افتح كل واحدة وأجّلها</span><div class="seg" style="margin:10px 0 0"><button id="tkall" class="on">انقل الكل لليوم</button></div></div>`;
 else $('#tkbn').innerHTML='';
 if(pinned.length)h+='<h2>مثبتة</h2>'+pinned.map(row).join('');
 if(over.length)h+='<h2>متأخرة</h2>'+over.map(row).join('');
 h+=(pinned.length||over.length?'<h2>'+nm(view)+'</h2>':'')+(rest.length?rest.map(row).join(''):(pinned.length||over.length?'':empty(isToday?'مفيش مهام لليوم. دوس + وضيف.':'مفيش مهام في اليوم ده.')));
 if(wd.length)h+='<h2>لن أنفذها</h2>'+wd.map(t=>`<div class="card row task done" data-id="${t.id}"><div style="flex:1"><b>${esc(t.title)}</b></div>${mbtn(t.id)}</div>`).join('');
 $('#tl').innerHTML=h;
 const b=$('#tkall');if(b)b.onclick=async()=>{for(const t of over)await move(t,TD(),'نقل الكل');load()};
 $$('#tl .task').forEach(el=>{const t=r.find(x=>x.id===el.dataset.id);
  el.onclick=async e=>{if(e.target.dataset.m){menuFor(t);return}const d=t.status!=='done';await upd('tasks',t.id,{status:d?'done':'todo',done_at:d?new Date().toISOString():null});log(t.id,d?'done':'reopen','');if(d&&t.repeat_rule){const nx=nextBy(t.repeat_rule,t.due_date);await ins('tasks',{title:t.title,area:t.area,due_date:nx,priority:t.priority,tags:t.tags,repeat_rule:t.repeat_rule,status:'todo',position:0});log(t.id,'reopen','كرر إلى '+nx)}load()};
  let tm;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>menuFor(t),500)},{passive:true});['touchend','touchmove'].forEach(k=>el.addEventListener(k,()=>clearTimeout(tm),{passive:true}));
  el.addEventListener('contextmenu',e=>{e.preventDefault();menuFor(t)})});
}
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
  {t:'تعديل',f:()=>sheet('تعديل',[{name:'title',label:'المهمة',req:1,val:t.title},{name:'area',label:'المجال',type:'select',opts:AREAS,val:t.area},{name:'due_date',label:'الموعد',type:'date',val:t.due_date||''}],async o=>{if(!o.due_date)o.due_date=null;await upd('tasks',t.id,o);load()})},
  {t:'حذف',danger:1,f:async()=>{if(confirm('تحذف؟')){await del('tasks',t.id);load()}}}];
 mmenu(t.title.slice(0,30),items)}
window.dTasks=load;
// add-task sheet with due date (default = viewed day)
$('#ta').onclick=()=>sheet('مهمة جديدة',[{name:'title',label:'المهمة',req:1},{name:'area',label:'المجال',type:'select',opts:AREAS,val:'life'},{name:'due_date',label:'الموعد',type:'date',val:view,req:1}],async o=>{o.position=0;await ins('tasks',o);load();if(window.prio)prio()});
load();
{const old=refreshAll;refreshAll=function(){old();load()}}
/* ---------- batch 2: detail + quick add ---------- */
const PRIS=[[0,'عادية'],[1,'مهمة'],[2,'عالية'],[3,'عاجلة']];
const REP=[[null,'بدون تكرار'],['daily','كل يوم'],['weekdays','أيام العمل'],['weekly','كل أسبوع'],['monthly','كل شهر']];
const pName=v=>((PRIS.find(p=>p[0]===(v||0))||PRIS[0])[1]);
const rName=v=>((REP.find(r=>r[0]===(v||null))||REP[0])[1]);
const ACT={pin:'تثبيت',unpin:'إلغاء تثبيت',postpone:'تأجيل',done:'إنهاء',reopen:'إعادة فتح',wontdo:'لن أنفذها',sub:'مهمة فرعية'};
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
.dact{font-size:12.5px;color:#7a6a58;margin:10px 0;line-height:1.9}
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
  <button data-k="date">📅 ${t.due_date||'بدون موعد'}</button>
  <button data-k="prio" class="${t.priority?'pri2':''}">${t.priority?'🔥 ':''}${pName(t.priority)}</button>
  <button data-k="rep">${t.repeat_rule?'🔁 ':''}${rName(t.repeat_rule)}</button>
  <button data-k="area">${esc(AR(t.area))}</button>
 </div>
 <label>الوسوم (مسافة بين كل وسم)<input id="dtags" value="${esc((t.tags||[]).join(' '))}" placeholder="عميل بيت · سريع"></label>
 <label>وصف<input id="dnotes" value="${esc(t.notes||'')}" placeholder="تفاصيل قصيرة"></label>
 <div class="dsub"><b>المهام الفرعية ${kids.length?kd+'/'+kids.length:'—'}</b>
  ${kids.map(k=>`<div class="srow ${k.status==='done'?'on':''}" data-sid="${k.id}"><div class="bx">✓</div><span>${esc(k.title)}</span></div>`).join('')}
  <input id="dnew" placeholder="+ أضف مهمة فرعية واضغط Enter">
 </div>
 <div class="dact">${acts.length?acts.map(a=>`${ACT[a.kind]||a.kind}${a.detail?' · '+esc(a.detail):''} — ${new Date(a.at).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}`).join('<br>'):'مفيش نشاط بعد'}</div>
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
 });
 $('#dok').onclick=()=>$('#sheet').classList.remove('on');
 $('#darc').onclick=async()=>{await save({wont_do_at:new Date().toISOString(),pinned:false});log(t.id,'wontdo','');$('#sheet').classList.remove('on')};
}
window.dDetail=detail;
/* quick add: one line + Arabic natural language */
const ARD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function norm(s){return s.replace(/[٠-٩]/g,c=>String(ARD.indexOf(c)))}
function parse(s){
 let x=norm(s).trim(),due=TD(),rep=null,pri=0,area='life';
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
 else if(/مهم|مهمة جدا/.test(x)){pri=2;x=x.replace(/مهم|مهمة جدا/,'')}
 if(/شغل/.test(x)){area='work';x=x.replace(/شغل/,'')}
 if(/محتوى/.test(x)){area='content';x=x.replace(/محتوى/,'')}
 if(/دراسة|مذاكرة/.test(x)){area='study';x=x.replace(/دراسة|مذاكرة/,'')}
 if(/عبادة/.test(x)){area='worship';x=x.replace(/عبادة/,'')}
 return {title:x.replace(/\s+/g,' ').trim(),due_date:due,repeat_rule:rep,priority:pri,area};
}
$('#ta').onclick=()=>{
 const f=$('#sf');$('#st').textContent='مهمة جديدة';
 f.innerHTML=`<label>اكتب المهمة<input id="qt" placeholder="مثال: كلم العميل بكرة !مهم" autofocus></label>
 <div class="dchips" style="margin:6px 0 0"><button data-d="0">اليوم</button><button data-d="1">غدا</button><button data-d="7">الأسبوع</button><button data-p="2">مهمة</button><button data-r="daily">كل يوم</button></div>
 <div class="dact" id="qprev">بيفهم: بكرة · بعد ٣ أيام · الأحد · كل يوم · !مهم · شغل</div>
 <button class="pri" id="qadd">إضافة</button>`;
 $('#sheet').classList.add('on');
 let dset=null,pset=null,rset=null;
 const prev=()=>{const p=parse($('#qt').value);if(dset!==null)p.due_date=addDays(TD(),dset);if(pset)p.priority=pset;if(rset)p.repeat_rule=rset;
  $('#qprev').textContent='📅 '+p.due_date+' · '+pName(p.priority)+' · '+rName(p.repeat_rule)+(p.title?' · '+p.title:'')};
 $('#qt').oninput=prev;
 f.querySelectorAll('.dchips button').forEach(b=>b.onclick=()=>{if(b.dataset.d!==undefined)dset=+b.dataset.d;if(b.dataset.p)pset=+b.dataset.p;if(b.dataset.r)rset=b.dataset.r;b.classList.toggle('pri2');prev()});
 $('#qadd').onclick=async()=>{const p=parse($('#qt').value);if(dset!==null)p.due_date=addDays(TD(),dset);if(pset)p.priority=pset;if(rset)p.repeat_rule=rset;
  if(!p.title){toast('اكتب اسم المهمة',1);return}
  p.status='todo';p.position=0;await ins('tasks',p);$('#sheet').classList.remove('on');load();if(window.prio)prio()};
};
})();
