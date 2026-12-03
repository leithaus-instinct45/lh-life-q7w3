/* Leithaus habits with streaks */
let HB=[],HL={};
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dback=n=>{const d=new Date();d.setDate(d.getDate()-n);return dstr(d)};
CFG.habits={table:'habits',name:h=>h.name,clean:o=>{o.target=Math.max(1,Number(o.target)||1);o.unit=o.unit||null},fields:h=>[{name:'name',label:'اسم العادة',req:1,val:h.name},{name:'kind',label:'النوع',type:'select',opts:[['check','تمام / لأ'],['count','عدّاد']],val:h.kind||'check'},{name:'target',label:'الهدف اليومي (للعدّاد)',type:'number',val:h.target||1},{name:'unit',label:'الوحدة (اختياري)',val:h.unit}],
 extra:(h,reload)=>[{t:'أرشفة (إخفاء)',f:async()=>{await upd('habits',h.id,{archived:true});reload()}}]};
const hDone=(h,d)=>{const v=HL[h.id]&&HL[h.id][d];return v!=null&&Number(v.value)>=(h.kind==='count'?Math.max(1,h.target||1):1)};
function hStreak(h){let n=0,i=hDone(h,dback(0))?0:1;while(i<400&&hDone(h,dback(i))){n++;i++}return n}
function hBest(h){const ds=Object.keys(HL[h.id]||{}).filter(d=>hDone(h,d)).sort();let b=0,c=0,p=null;ds.forEach(d=>{const t=new Date(d+'T12:00:00');if(p&&Math.round((t-p)/864e5)===1)c++;else c=1;p=t;if(c>b)b=c});return b}
function hMount(){
 if($('#hb'))return;
 const w=document.createElement('div');w.innerHTML='<div class="sec"><h2>العادات</h2><button class="add" id="hba">+ عادة</button></div><div id="hb"></div>';
 const tl=$('#tl');const first=tl.previousElementSibling;first.before(...w.children);
 $('#hba').onclick=()=>sheet('عادة جديدة',CFG.habits.fields({}),async o=>{CFG.habits.clean(o);o.position=HB.length;o.kind=o.kind||'check';await ins('habits',o);hLoad()});
}
async function hLoad(){
 hMount();
 const since=dback(120);
 const [h,l]=await Promise.all([sel('habits','archived=eq.false&active=eq.true&select=*&order=position.asc,created_at.asc'),sel('habit_logs','log_date=gte.'+since+'&select=*&limit=5000')]);
 HB=h;HL={};l.forEach(r=>{(HL[r.habit_id]=HL[r.habit_id]||{})[r.log_date]=r});hRender();
}
function hRender(){
 const t=dstr(new Date());
 $('#hb').innerHTML=HB.length?HB.map(h=>{const cnt=h.kind==='count';const v=(HL[h.id]&&HL[h.id][t]&&HL[h.id][t].value)||0;const dn=hDone(h,t);const s=hStreak(h);
  const dots=[6,5,4,3,2,1,0].map(i=>`<i class="hd ${hDone(h,dback(i))?'on':''}"></i>`).join('');
  return `<div class="card habit ${dn?'done':''}" data-h="${h.id}"><div class="row"><button class="chk hchk" data-t="${h.id}" aria-label="${esc(h.name)}">${cnt?`<small>${v}</small>`:'✓'}</button><div style="flex:1"><b>${esc(h.name)}</b><span>${cnt?v+' / '+h.target+' '+esc(h.unit||''):''}</span><div class="hds">${dots}</div></div><div class="strk" title="أطول سلسلة ${hBest(h)}"><strong>${s}</strong><span>${s?'🔥 يوم':'يوم'}</span></div>${mbtn(h.id)}</div></div>`}).join(''):empty('ضيف أول عادة. دوس + عادة.');
 $$('#hb [data-t]').forEach(b=>b.onclick=()=>hTog(b.dataset.t));
 bindM('#hb',CFG.habits,HB,hLoad);
}
async function hTog(id){
 const h=HB.find(x=>x.id===id),t=dstr(new Date());HL[id]=HL[id]||{};const cur=HL[id][t];
 try{
  if(h.kind==='count'){
   const full=cur&&Number(cur.value)>=h.target;const nv=full?0:(cur?Number(cur.value):0)+1;
   if(nv===0){if(cur){delete HL[id][t];hRender();await db('DELETE','habit_logs?id=eq.'+cur.id)}}
   else if(cur){cur.value=nv;hRender();await upd('habit_logs',cur.id,{value:nv})}
   else{HL[id][t]={value:nv};hRender();const r=await ins('habit_logs',{habit_id:id,log_date:t,value:nv});await hLoad()}
  }else{
   if(cur){delete HL[id][t];hRender();await db('DELETE','habit_logs?id=eq.'+cur.id)}
   else{HL[id][t]={value:1};hRender();await ins('habit_logs',{habit_id:id,log_date:t,value:1});await hLoad()}
  }
 }catch(e){toast(e.message,1);hLoad()}
}
{const old=refreshAll;refreshAll=function(){old();if(S)hLoad().catch(()=>{})}}
if(S)hLoad().catch(()=>{});
