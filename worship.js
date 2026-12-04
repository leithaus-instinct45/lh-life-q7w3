/* Leithaus worship: countdown, prayer tracker (fard/sunnah/nawafil), adhkar */
const WP=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const SUN={Fajr:[['Fajr_sunnah','سنة الفجر · ٢']],Dhuhr:[['Dhuhr_before','قبلية · ٤'],['Dhuhr_after','بعدية · ٢']],Asr:[],Maghrib:[['Maghrib_after','بعدية · ٢']],Isha:[['Isha_after','بعدية · ٢']]};
const EXTRA=[['Witr','الوتر'],['Duha','الضحى'],['Qiyam','قيام الليل']];
const AD={
 sabah:[['s1','آية الكرسي',1],['s2','قل هو الله أحد',3],['s3','قل أعوذ برب الفلق',3],['s4','قل أعوذ برب الناس',3],['s5','أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له',1],['s6','اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور',1],['s7','سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت',1],['s8','بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],['s9','رضيت بالله ربا وبالإسلام دينا وبمحمد صلى الله عليه وسلم نبيا',3],['s10','اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت',3],['s11','سبحان الله وبحمده',100],['s12','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',10],['s13','اللهم صل وسلم على نبينا محمد',10]],
 masa:[['m1','آية الكرسي',1],['m2','قل هو الله أحد',3],['m3','قل أعوذ برب الفلق',3],['m4','قل أعوذ برب الناس',3],['m5','أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له',1],['m6','اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير',1],['m7','سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت',1],['m8','بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],['m9','رضيت بالله ربا وبالإسلام دينا وبمحمد صلى الله عليه وسلم نبيا',3],['m10','اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت',3],['m11','سبحان الله وبحمده',100],['m12','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',10],['m13','اللهم صل وسلم على نبينا محمد',10]],
 salah:[['p1','أستغفر الله',3],['p2','اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام',1],['p3','سبحان الله',33],['p4','الحمد لله',33],['p5','الله أكبر',34],['p6','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',1],['p7','آية الكرسي',1],['p8','قل هو الله أحد والمعوذتين',1]]
};
let PL={},AK={},CA=[],wtab=null,WT=null;
const hm=s=>{const [h,m]=String(s).slice(0,5).split(':').map(Number);return h*60+m};
function wMount(){
 if($('#worship'))return;
 const s=document.createElement('section');s.className='screen';s.id='worship';
 s.innerHTML='<div class="hero"><small id="wdate"></small><h1 id="wnext">الصلاة الجاية</h1><div id="wcount" style="font-size:38px;font-weight:700;direction:ltr;text-align:right;letter-spacing:1px">--:--:--</div><p id="wtm" style="margin:2px 0 0;font-size:13px"></p></div><div class="sec"><h2>الصلوات</h2><span class="tag" id="wscore"></span></div><div id="wprayers"></div><div class="sec"><h2>الأذكار</h2><button class="add" id="wac">+ ذكر</button></div><div class="seg" id="wseg"></div><div id="wadhkar"></div>';
 $('main').insertBefore(s,$('#more'));
 const b=document.createElement('button');b.dataset.s='worship';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>العبادة';b.onclick=()=>{go('worship');wLoad()};$('nav').insertBefore(b,$('nav button[data-s=more]'));
 $('#wdate').textContent=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 $('#wac').onclick=()=>sheet('ذكر مخصص',[{name:'title',label:'النص',req:1},{name:'target',label:'العدد',type:'number',val:1}],async o=>{o.target=Math.max(1,Number(o.target)||1);o.list='custom';await ins('custom_adhkar',o);wtab='custom';await wLoad()});
}
async function wLoad(){
 const [t,pl,ak,ca]=await Promise.all([times(),sel('prayer_log','log_date=eq.'+today()+'&select=*'),sel('adhkar_log','log_date=eq.'+today()+'&select=*'),sel('custom_adhkar','select=*&order=position.asc,created_at.asc')]);
 WT=t;PL={};pl.forEach(r=>PL[r.prayer]=r);AK={};ak.forEach(r=>AK[r.item]=r.count);CA=ca;
 if(!wtab){const h=new Date().getHours();wtab=h<12?'sabah':h<18?'salah':'masa'}
 wRender();wTick();
}
function wRender(){
 let tot=0,dn=0;
 $('#wprayers').innerHTML=WP.map(([k,n])=>{const f=PL[k]&&PL[k].prayed,m=PL[k]&&PL[k].in_mosque;tot++;if(f)dn++;
  const ch=(SUN[k]||[]).map(([kk,l])=>{tot++;const on=PL[kk]&&PL[kk].prayed;if(on)dn++;return `<button class="chip ${on?'on':''}" data-k="${kk}">${l}</button>`}).join('');
  return `<div class="card prow ${f?'done':''}"><div class="row"><button class="chk pf" data-k="${k}" aria-label="${n}">✓</button><div style="flex:1"><b>${n} <span class="tag">${esc((WT&&WT[k])?T12(WT[k]):'--')}</span></b></div><button class="chip ${m?'on':''}" data-m="${k}">🕌 مسجد</button></div>${ch?`<div class="chips">${ch}</div>`:''}</div>`}).join('')+
  `<div class="card"><b>نوافل</b><div class="chips">${EXTRA.map(([kk,l])=>{tot++;const on=PL[kk]&&PL[kk].prayed;if(on)dn++;return `<button class="chip ${on?'on':''}" data-k="${kk}">${l}</button>`}).join('')}</div></div>`;
 const pts=WP.reduce((a,[k])=>{const r=PL[k];if(!r||!r.prayed)return a;return a+(r.in_mosque?3:1)},0);
 $('#wscore').textContent=pts+' نقطة · '+dn+' / '+tot;
 {const done=WP.filter(([k])=>PL[k]&&PL[k].prayed);const last2=done.slice(-2);
  const nudge=last2.length===2&&last2.every(([k])=>!PL[k].in_mosque);
  const nb=$('#wnudge');if(nb)nb.remove();
  if(nudge){const d=document.createElement('div');d.id='wnudge';d.className='card';
   d.innerHTML='<b style="color:var(--sun)">الحمد لله، سجلت.</b><span>للصلاة القادمة جرّب المسجد، الأجر أكبر وخطوتك قريبة.</span>';
   $('#wprayers').appendChild(d)}}
 $$('#wprayers [data-k]').forEach(b=>b.onclick=()=>wTog(b.dataset.k));
 $$('#wprayers [data-m]').forEach(b=>b.onclick=()=>wTog(b.dataset.m,true));
 const tabs=[['sabah','صباح'],['masa','مساء'],['salah','بعد الصلاة'],['custom','بتاعي']];
 $('#wseg').innerHTML=tabs.map(([k,n])=>`<button class="${wtab===k?'on':''}" data-t="${k}">${n}</button>`).join('');
 $$('#wseg button').forEach(b=>b.onclick=()=>{wtab=b.dataset.t;wRender()});
 const items=wtab==='custom'?CA.map(c=>['c_'+c.id,c.title,c.target,c]):AD[wtab];
 const dd=items.filter(i=>(AK[i[0]]||0)>=i[2]).length;
 const allDone=items.length&&dd===items.length;$('#wadhkar').innerHTML=(items.length?`<button id="wfin" class="${allDone?'undo':''}">${allDone?'تراجع عن الإنهاء':'أنهيت المجموعة كاملة'}</button>`:'')+(items.length?`<div class="note" style="margin:0 0 10px">${dd} / ${items.length} خلصت</div>`:'')+(items.length?items.map(i=>{const c=AK[i[0]]||0,ok=c>=i[2];return `<div class="card ad ${ok?'done':''}" data-i="${i[0]}"><div class="row"><div style="flex:1"><b style="font-weight:400;line-height:2">${esc(i[1])}</b></div><div style="text-align:center;min-width:64px"><strong style="font-size:20px;color:var(--sun)">${c}</strong><span>/ ${i[2]}</span></div><button class="x mo" data-a="${i[0]}">⋯</button></div><div class="bar"><i style="width:${Math.min(100,c/i[2]*100)}%"></i></div></div>`}).join(''):empty('ضيف أذكارك الخاصة من زرار + ذكر.'));
 if($('#wfin'))$('#wfin').onclick=()=>{items.forEach(i=>wSet(i[0],allDone?0:i[2]));if(navigator.vibrate)navigator.vibrate(40)};
 $$('#wadhkar .ad').forEach(el=>el.onclick=e=>{if(e.target.dataset.a)return;wInc(el.dataset.i,1,items.find(x=>x[0]===el.dataset.i)[2])});
 $$('#wadhkar [data-a]').forEach(b=>b.onclick=e=>{e.stopPropagation();const it=items.find(x=>x[0]===b.dataset.a);const m=[{t:it[2]>1?'أنهيت الذكر كله ✓':'تم ✓',f:()=>{wSet(it[0],it[2]);if(navigator.vibrate)navigator.vibrate(30)}},{t:'− واحد',f:()=>wInc(it[0],-1,it[2])},{t:'تراجع / صفّر',f:()=>wSet(it[0],0)}];if(it[3]){const c=it[3];m.push({t:'تعديل',f:()=>sheet('تعديل',[{name:'title',label:'النص',req:1,val:c.title},{name:'target',label:'العدد',type:'number',val:c.target}],async o=>{o.target=Math.max(1,Number(o.target)||1);await upd('custom_adhkar',c.id,o);wLoad()})});m.push({t:'حذف',danger:1,f:async()=>{if(confirm('تحذف؟')){await del('custom_adhkar',c.id);wLoad()}}})}menu(it[1].slice(0,30),m)})
}
async function wTog(k,mosque){const cur=PL[k]||{};const row=mosque?{prayed:true,in_mosque:!cur.in_mosque}:{prayed:!cur.prayed,in_mosque:cur.in_mosque||false};PL[k]=Object.assign({},cur,row);wRender();try{await db('POST','prayer_log?on_conflict=user_id,log_date,prayer',Object.assign({log_date:today(),prayer:k},row),{Prefer:'resolution=merge-duplicates,return=minimal'})}catch(e){toast(e.message,1);wLoad()}}
const wSv={};
function wSet(k,n){AK[k]=Math.max(0,n);wRender();clearTimeout(wSv[k]);wSv[k]=setTimeout(async()=>{try{await db('POST','adhkar_log?on_conflict=user_id,log_date,item',{log_date:today(),item:k,count:AK[k]},{Prefer:'resolution=merge-duplicates,return=minimal'})}catch(e){toast(e.message,1)}},500)}
function wInc(k,d,tg){const n=(AK[k]||0)+d;wSet(k,n);if(d>0&&n===tg&&navigator.vibrate)navigator.vibrate(30)}
function wTick(){if(!WT||!$('#wcount'))return;const now=new Date(),nm=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;let nx=WP.find(p=>WT[p[0]]&&hm(WT[p[0]])>nm),add=0;if(!nx){nx=WP[0];add=1440}const tgt=hm(WT[nx[0]])+add,sec=Math.max(0,Math.round((tgt-nm)*60)),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;$('#wnext').textContent='الجاية: '+nx[1]+(add?' (بكره)':'');$('#wcount').textContent=(pad(h)+':'+pad(m)+':'+pad(s)).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]});$('#wtm').textContent='الساعة '+T12(WT[nx[0]])+' · القاهرة'}
wMount();setInterval(()=>{if(document.querySelector('#worship.on'))wTick()},1000);
{const old=refreshAll;refreshAll=function(){old();if(S)wLoad().catch(()=>{})}}
if(S)wLoad().catch(()=>{});
