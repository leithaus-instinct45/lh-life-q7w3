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
  el.onclick=async e=>{if(e.target.dataset.m){menuFor(t);return}const d=t.status!=='done';await upd('tasks',t.id,{status:d?'done':'todo',done_at:d?new Date().toISOString():null});log(t.id,d?'done':'reopen','');load()};
  let tm;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>menuFor(t),500)},{passive:true});['touchend','touchmove'].forEach(k=>el.addEventListener(k,()=>clearTimeout(tm),{passive:true}));
  el.addEventListener('contextmenu',e=>{e.preventDefault();menuFor(t)})});
}
function menuFor(t){
 const pk=ALL.filter(x=>x.pinned&&open(x));
 const items=[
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
})();
