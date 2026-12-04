/* Leithaus habits: streaks, weekly/monthly %, heatmap, auto-linked worship habits */
let HB=[],HL={},PLg={},ADg={};
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dback=n=>{const d=new Date();d.setDate(d.getDate()-n);return dstr(d)};
const SRC=[['','يدوي'],['prayer:Fajr','تلقائي: الفجر'],['prayer:Duha','تلقائي: الضحى'],['prayer:Qiyam','تلقائي: القيام'],['prayer:Witr','تلقائي: الوتر'],['adhkar:sabah','تلقائي: أذكار الصباح'],['adhkar:masa','تلقائي: أذكار المساء'],['mosque','تلقائي: كل الصلوات في المسجد']];
const STARTER=[['Al-Fajr 🌅','prayer:Fajr'],['Morning Athkar ☀️','adhkar:sabah'],['Al-Duha 🌄','prayer:Duha'],['Al-Qiyam 🛐','prayer:Qiyam'],['All prayers at the mosque 🕌','mosque'],['Night Athkar 🌙','adhkar:masa'],['Learn Quran ☪️'],['Start the day after Fajr 🌅'],['Make the bed 🛌'],['Read a book 30 mins 📖'],['English learning session 🇺🇸'],['Business learning session 📊'],['Sadaqa 😊'],['Above the bad ❌'],['Prepare tomorrow tasks 📋'],['Journaling 📓'],['Brush teeth 🪥'],['Drink water 3-4L 🚰'],['Sleep before 12 AM 😴']];
CFG.habits={table:'habits',name:h=>(window.lhHN?window.lhHN(h.name):h.name),clean:o=>{o.target=Math.max(1,Number(o.target)||1);o.unit=o.kind==='auto'?(o.src||null):(o.kind==='count'?(o.unit||null):null);delete o.src},
 fields:h=>[{name:'name',label:'اسم العادة',req:1,val:h.name},{name:'kind',label:'النوع',type:'select',opts:[['check','تمام / لأ'],['count','عدّاد'],['auto','تلقائي من العبادة']],val:h.kind||'check'},{name:'target',label:'الهدف اليومي (للعدّاد)',type:'number',val:h.target||1},{name:'src',label:'المصدر (للتلقائي فقط)',type:'select',opts:[['','—']].concat(SRC.slice(1)).concat(h.kind==='auto'&&h.unit&&!SRC.some(x=>x[0]===h.unit)?[[h.unit,h.unit]]:[]),val:h.kind==='auto'?(h.unit||''):''},{name:'unit',label:'الوحدة (للعدّاد فقط)',val:h.kind==='count'?h.unit:''}],
 extra:(h,reload)=>[{t:'أرشفة (إخفاء)',f:async()=>{await upd('habits',h.id,{archived:true});reload()}}]};
function autoDone(h,d){const s=h.unit||'';const p=PLg[d]||{};
 if(s.startsWith('prayer:'))return !!(p[s.slice(7)]&&p[s.slice(7)].prayed);
 if(s==='mosque')return WP.every(([k])=>p[k]&&p[k].prayed&&p[k].in_mosque);
 if(s.startsWith('adhkar:')){const it=AD[s.slice(7)];const a=ADg[d]||{};return !!it&&it.every(x=>(a[x[0]]||0)>=x[2])}
 return false}
const hDone=(h,d)=>{if(h.kind==='auto')return autoDone(h,d);const v=HL[h.id]&&HL[h.id][d];return v!=null&&Number(v.value)>=(h.kind==='count'?Math.max(1,h.target||1):1)};
function hStreak(h){let n=0,i=hDone(h,dback(0))?0:1;while(i<400&&hDone(h,dback(i))){n++;i++}return n}
function hBest(h){let b=0,c=0;for(let i=400;i>=0;i--){if(hDone(h,dback(i))){c++;if(c>b)b=c}else c=0}return b}
const hAge=h=>Math.max(1,Math.min(400,Math.floor((new Date(dstr(new Date())+'T12:00')-new Date((h.created_at||'').slice(0,10)+'T12:00'))/864e5)+1||1));
function hRate(h,n){const m=Math.min(n,hAge(h));let c=0;for(let i=0;i<m;i++)if(hDone(h,dback(i)))c++;return Math.round(100*c/m)}
function hTotal(h){let c=0;for(let i=0;i<400;i++)if(hDone(h,dback(i)))c++;return c}
function heat(fn,weeks){const cells=[];const dow=new Date().getDay();for(let w=weeks-1;w>=0;w--)for(let r=0;r<7;r++){const back=w*7+(dow-r);if(back<0){cells.push('<i class="hm" style="visibility:hidden"></i>');continue}const v=fn(back);cells.push(`<i class="hm l${v<=0?0:v<.34?1:v<.67?2:v<1?3:4}" title="${dback(back)}"></i>`)}return `<div class="heat" style="grid-template-columns:none">${cells.join('')}</div>`}
/* display-only Arabic labels for the English names that came from the sheet seed; the stored name is never changed */
const HNAR={'Al-Fajr 🌅':'الفجر 🌅','Morning Athkar ☀️':'أذكار الصباح ☀️','Al-Duha 🌄':'الضحى 🌄','Al-Qiyam 🛐':'القيام 🛐','All prayers at the mosque 🕌':'كل الصلوات في المسجد 🕌','Night Athkar 🌙':'أذكار المساء 🌙','Learn Quran ☪️':'تعلّم القرآن ☪️','Start the day after Fajr 🌅':'ابدأ يومك بعد الفجر 🌅','Make the bed 🛌':'ترتيب السرير 🛌','Read a book 30 mins 📖':'قراءة كتاب ٣٠ دقيقة 📖','English learning session 🇺🇸':'جلسة تعلّم الإنجليزي 🇺🇸','Business learning session 📊':'جلسة تعلّم البزنس 📊','Sadaqa 😊':'صدقة 😊','Above the bad ❌':'فوق السيئ ❌','Prepare tomorrow tasks 📋':'تجهيز مهام بكرة 📋','Journaling 📓':'اليوميات 📓','Brush teeth 🪥':'غسل الأسنان 🪥','Drink water 3-4L 🚰':'شرب ٣-٤ لتر ماء 🚰','Sleep before 12 AM 😴':'النوم قبل ١٢ ص 😴'};
const HN=n=>HNAR[String(n||'').trim()]||n;window.lhHN=HN;
const N=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function hMount(){
 if($('#hb'))return;
 const w=document.createElement('div');w.innerHTML='<div class="sec"><h2>العادات</h2><button class="add" id="hba">+ عادة</button></div><div id="hsum"></div><div id="hb"><div class="card" style="text-align:center;opacity:.6">…</div></div>';
 const first=$('#tl').previousElementSibling;first.before(...w.children);
 $('#hba').onclick=()=>sheet('عادة جديدة',CFG.habits.fields({}),async o=>{CFG.habits.clean(o);o.position=HB.length;await ins('habits',o);hLoad()});
}
async function hLoad(){
 hMount();const since=dback(120);
 let h,l,p,a;try{[h,l,p,a]=await Promise.all([sel('habits','archived=eq.false&active=eq.true&select=*&order=position.asc,created_at.asc'),sel('habit_logs','log_date=gte.'+since+'&select=*&limit=5000'),sel('prayer_log','log_date=gte.'+since+'&select=*&limit=5000'),sel('adhkar_log','log_date=gte.'+since+'&select=*&limit=5000')])}catch(e){if((window.__hTry=(window.__hTry||0)+1)<=6)setTimeout(()=>hLoad().catch(()=>{}),2500);return}
 /* an empty list is not shown as empty until it has stayed empty for 12s of retries */
 /* the empty state is shown only after a read succeeded AND the session is proven by a table he always has (tasks or clients); never on elapsed time */
 if(!h.length){let ok=false;try{ok=!!((await sel('tasks','select=id&limit=1')).length||(await sel('clients','select=id&limit=1')).length)}catch(e){}if(!ok){setTimeout(()=>hLoad().catch(()=>{}),2000);return}}
 window.__hE=0;window.__hTry=0;
 HB=h;HL={};l.forEach(r=>{(HL[r.habit_id]=HL[r.habit_id]||{})[r.log_date]=r});PLg={};p.forEach(r=>{(PLg[r.log_date]=PLg[r.log_date]||{})[r.prayer]=r});ADg={};a.forEach(r=>{(ADg[r.log_date]=ADg[r.log_date]||{})[r.item]=r.count});hRender();
}
function hRender(){
 const t=dstr(new Date());
 if(!HB.length){$('#hsum').innerHTML='';$('#hb').innerHTML=empty('ضيف أول عادة.')+'<button class="add" id="hseed" style="width:100%;margin-top:8px">ابدأ بقايمتك (١٩ عادة من الشيت، من غير تاريخ قديم)</button>';$('#hseed').onclick=async()=>{try{for(let i=0;i<STARTER.length;i++){const s=STARTER[i];await ins('habits',{name:s[0],kind:s[1]?'auto':'check',target:1,unit:s[1]||null,position:i})}hLoad()}catch(e){toast(e.message,1)}};return}
 const dn=HB.filter(h=>hDone(h,t)).length;const day=n=>HB.filter(h=>hAge(h)>n).length?HB.filter(h=>hAge(h)>n&&hDone(h,dback(n))).length/HB.filter(h=>hAge(h)>n).length:0;
 const avg=n=>{let s=0,c=0;for(let i=0;i<n;i++){const k=HB.filter(h=>hAge(h)>i);if(k.length){s+=k.filter(h=>hDone(h,dback(i))).length/k.length;c++}}return c?Math.round(100*s/c):0};
 const best=HB.reduce((m,h)=>Math.max(m,hStreak(h)),0);
 $('#hsum').innerHTML=`<div class="card"><div class="stats" style="grid-template-columns:repeat(4,1fr)"><div><strong>${N(dn)} من ${N(HB.length)}</strong><span>النهارده</span></div><div><strong>${N(avg(7))}٪</strong><span>الأسبوع</span></div><div><strong>${N(avg(30))}٪</strong><span>الشهر</span></div><div><strong>${N(best)}</strong><span>أطول سلسلة حالية</span></div></div>${heat(i=>day(i),13)}</div>`;
 $('#hb').innerHTML=HB.map(h=>{const cnt=h.kind==='count',au=h.kind==='auto';const v=(HL[h.id]&&HL[h.id][t]&&HL[h.id][t].value)||0;const d0=hDone(h,t);const s=hStreak(h);
  const dots=[6,5,4,3,2,1,0].map(i=>`<i class="hd ${hDone(h,dback(i))?'on':''}"></i>`).join('');
  return `<div class="card habit ${d0?'done':''}" data-h="${h.id}"><div class="row"><button class="chk hchk" data-t="${h.id}" aria-label="${esc(HN(h.name))}">${cnt?`<small>${N(v)}</small>`:'✓'}</button><div style="flex:1" class="hinfo" data-i="${h.id}"><b>${esc(HN(h.name))}</b><span>${cnt?N(v)+' من '+N(h.target)+' '+esc(h.unit||''):au?'تلقائي من العبادة':'أسبوع '+N(hRate(h,7))+'٪ · شهر '+N(hRate(h,30))+'٪'}</span><div class="hds">${dots}</div></div><div class="strk"><strong>${N(s)}</strong><span>${s?'🔥 يوم':'يوم'}</span></div>${mbtn(h.id)}</div></div>`}).join('');
 $$('#hb [data-t]').forEach(b=>b.onclick=()=>hTog(b.dataset.t));
 $$('#hb [data-i]').forEach(b=>b.onclick=()=>hDetail(b.dataset.i));
 bindM('#hb',CFG.habits,HB,hLoad);
}
function hDetail(id){
 const h=HB.find(x=>x.id===id);const f=$('#sf');$('#st').textContent=HN(h.name);
 f.innerHTML=`<div class="stats" style="grid-template-columns:repeat(3,1fr)"><div><strong>${N(hStreak(h))}</strong><span>سلسلة حالية</span></div><div><strong>${N(hBest(h))}</strong><span>أطول سلسلة</span></div><div><strong>${N(hTotal(h))}</strong><span>أيام كاملة</span></div><div><strong>${N(hRate(h,7))}٪</strong><span>آخر ٧ أيام</span></div><div><strong>${N(hRate(h,30))}٪</strong><span>آخر ٣٠ يوم</span></div><div><strong>${N(hRate(h,90))}٪</strong><span>آخر ٩٠ يوم</span></div></div>${heat(i=>hDone(h,dback(i))?1:0,17)}<button type="button" class="pri" id="hdm">خيارات (تعديل / ترتيب / حذف)</button>`;
 f.onsubmit=e=>e.preventDefault();$('#hdm').onclick=()=>{rowMenu(CFG.habits,h,HB,hLoad)};$('#sheet').classList.add('on');
}
async function hTog(id){
 const h=HB.find(x=>x.id===id),t=dstr(new Date());
 if(h.kind==='auto'){toast('بتتحسب لوحدها من تبويب العبادة');return}
 HL[id]=HL[id]||{};const cur=HL[id][t];
 try{
  if(h.kind==='count'){
   const full=cur&&Number(cur.value)>=h.target;const nv=full?0:(cur?Number(cur.value):0)+1;
   if(nv===0){if(cur){delete HL[id][t];hRender();await db('DELETE','habit_logs?id=eq.'+cur.id)}}
   else if(cur){cur.value=nv;hRender();await upd('habit_logs',cur.id,{value:nv})}
   else{HL[id][t]={value:nv};hRender();await ins('habit_logs',{habit_id:id,log_date:t,value:nv});await hLoad()}
  }else{
   if(cur){delete HL[id][t];hRender();await db('DELETE','habit_logs?id=eq.'+cur.id)}
   else{HL[id][t]={value:1};hRender();await ins('habit_logs',{habit_id:id,log_date:t,value:1});await hLoad()}
  }
 }catch(e){toast(e.message,1);hLoad()}
}
{const old=refreshAll;refreshAll=function(){old();if(S)hLoad().catch(()=>{})}}
{const og=go;go=function(id){og(id);if(id==='daily'&&S)hLoad().catch(()=>{})}}
if(S)hLoad().catch(()=>{});
let __hDay=dstr(new Date());setInterval(()=>{const d=dstr(new Date());if(d!==__hDay){__hDay=d;if(S)hLoad().catch(()=>{})}},30000);
