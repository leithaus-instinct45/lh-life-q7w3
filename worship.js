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
function wTick(){if(!WT||!$('#wcount'))return;const now=new Date(),nm=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;let nx=WP.find(p=>WT[p[0]]&&hm(WT[p[0]])>nm),add=0;if(!nx){nx=WP[0];add=1440}const tgt=hm(WT[nx[0]])+add,sec=Math.max(0,Math.round((tgt-nm)*60)),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;$('#wnext').textContent='الجاية: '+nx[1]+(add?' (بكره)':'');$('#wcount').textContent=(pad(h)+':'+pad(m)+':'+pad(s)).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]});$('#wtm').textContent='الساعة '+T12m(tgt%1440)+' · القاهرة'}
wMount();setInterval(()=>{if(document.querySelector('#worship.on'))wTick()},1000);
{const old=refreshAll;refreshAll=function(){old();if(S)wLoad().catch(()=>{})}}
if(S)wLoad().catch(()=>{});

/* ---- worship3: العبادات layout per approved mock (safe overlay) ---- */
(function(){
if(window.__W3)return; window.__W3=1;
if(window.__PV){window.__PVPL={Fajr:{prayed:true,in_mosque:false},Dhuhr:{prayed:true,in_mosque:true}};window.__PVAK={s1:1,s2:3,s5:1};}
const A=function(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
const PR=[['Fajr','الفجر'],['Sunrise','الشروق',1],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const SUNAN=[{"id": "salah_five", "t": "الصلوات الخمس", "w": "خمس مرات في اليوم، مربوطة بأوقات الصلاة", "x": "بُني الإسلام على خمس: شهادة أن لا إله إلا الله، وإقام الصلاة، وإيتاء الزكاة، وحج البيت، وصوم رمضان.", "g": "صحيح", "s": "صحيح البخاري 8؛ صحيح مسلم 16", "n": ""}, {"id": "rawatib", "t": "السنن الرواتب (١٢ ركعة)", "w": "يومي، قبل الفرائض وبعدها", "x": "من صلى في يوم وليلة ثنتي عشرة ركعة بُني له بيت في الجنة.", "g": "حسن صحيح عند الترمذي، وصححه الألباني", "s": "سنن الترمذي 415؛ صحيح ابن ماجه 943", "n": "النسائي أعلّ بعض أسانيده (سنن النسائي 1811)، والحديث صحيح من طرق أخرى عند الترمذي والألباني."}, {"id": "witr", "t": "الوتر", "w": "يومي، بعد العشاء أو آخر الليل", "x": "يا أهل القرآن أوتروا؛ فإن الله وتر يحب الوتر.", "g": "صححه الألباني، وحسّنه الترمذي", "s": "سنن أبي داود 1416؛ سنن الترمذي 453", "n": "لفظ الترمذي: «الوتر ليس بحتم كصلاتكم المكتوبة، ولكن سنّ رسول الله صلى الله عليه وسلم»، وحسّنه."}, {"id": "qiyam", "t": "قيام الليل", "w": "يومي، آخر الليل", "x": "أفضل الصلاة بعد المكتوبة صلاة الليل.", "g": "صحيح", "s": "صحيح مسلم 1163", "n": ""}, {"id": "morning_evening", "t": "أذكار الصباح والمساء", "w": "يومي، بعد الفجر وبعد العصر", "x": "من قال حين يصبح وحين يمسي: سبحان الله وبحمده، مائة مرة، لم يأت أحد يوم القيامة بأفضل مما جاء به.", "g": "صحيح", "s": "صحيح مسلم 2692", "n": ""}, {"id": "siwak", "t": "السواك", "w": "يومي، عند الصلاة والوضوء", "x": "لولا أن أشق على أمتي لأمرتهم بالسواك.", "g": "صحيح", "s": "صحيح البخاري 7240؛ سنن الترمذي 22", "n": "لفظ الترمذي: «لولا أن أشق على أمتي لأمرتهم بالسواك عند كل صلاة»، وحكم بصحته."}, {"id": "wudu", "t": "إسباغ الوضوء", "w": "يومي، عند كل صلاة", "x": "من توضأ فأحسن الوضوء خرجت خطاياه من جسده حتى تخرج من تحت أظفاره.", "g": "صحيح", "s": "صحيح مسلم 245", "n": ""}, {"id": "after_salah", "t": "أذكار بعد الصلاة", "w": "يومي، بعد كل فريضة", "x": "من سبّح الله في دبر كل صلاة ثلاثًا وثلاثين، وحمد ثلاثًا وثلاثين، وكبّر ثلاثًا وثلاثين.", "g": "صحيح", "s": "صحيح مسلم 597", "n": ""}, {"id": "quran_harf", "t": "الورد اليومي من القرآن", "w": "يومي، في أي وقت", "x": "من قرأ حرفًا من كتاب الله فله به حسنة، والحسنة بعشر أمثالها.", "g": "حسن صحيح عند الترمذي، وصححه الألباني", "s": "سنن الترمذي 2910", "n": "الشوكاني ضعّف بعض أسانيده (فتح القدير، ج1 ص41)، وله طرق يقوّي بعضها بعضًا."}, {"id": "adhan_dua", "t": "الدعاء بين الأذان والإقامة", "w": "يومي، بين الأذان والإقامة", "x": "الدعاء لا يُرد بين الأذان والإقامة.", "g": "حسن صحيح عند الترمذي", "s": "سنن الترمذي 212؛ سنن الترمذي 3594", "n": "شعيب الأرناؤوط ضعّف إسنادًا له، وذكر أن له طريقًا آخر صحيحًا بزيادة «فادعوا»."}, {"id": "salawat", "t": "الصلاة على النبي صلى الله عليه وسلم", "w": "يومي، في أي وقت، وأكثر يوم الجمعة", "x": "من صلّى عليّ صلاة صلّى الله عليه بها عشرًا.", "g": "صحيح", "s": "صحيح مسلم 384", "n": ""}, {"id": "istighfar", "t": "الاستغفار", "w": "يومي، في أي وقت", "x": "والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة.", "g": "صحيح", "s": "صحيح البخاري 6307؛ صحيح مسلم 2702", "n": ""}, {"id": "akhlaq_kamil", "t": "حسن الخلق", "w": "يومي، في كل تعامل", "x": "أكمل المؤمنين إيمانًا أحسنهم خلقًا.", "g": "حسن صحيح عند الألباني", "s": "سنن أبي داود 4682", "n": ""}, {"id": "akhlaq_degree", "t": "حسن الخلق يبلّغ درجة الصائم القائم", "w": "يومي، في كل تعامل", "x": "إن المؤمن ليُدرك بحسن خلقه درجة الصائم القائم.", "g": "صححه الألباني", "s": "سنن أبي داود 4798", "n": "لفظ «إن الرجل ليدرك بحسن خلقه درجة القائم بالليل الظامئ بالهواجر» ضعّفه الهيثمي والمناوي (مجمع الزوائد، ج8 ص28؛ فيض القدير، ج2 ص238)."}, {"id": "parents", "t": "بر الوالدين", "w": "يومي، أو على الأقل أسبوعي", "x": "جاء رجل فقال: من أحق الناس بحسن صحابتي؟ قال: أمك، قال: ثم من؟ قال: أمك، قال: ثم من؟ قال: أمك، قال: ثم من؟ قال: أبوك.", "g": "صحيح", "s": "صحيح مسلم 2548؛ صحيح البخاري 5971", "n": ""}, {"id": "silat_rahim", "t": "صلة الرحم", "w": "يومي أو أسبوعي", "x": "من أحب أن يُبسط له في رزقه، ويُنسأ له في أثره، فليصل رحمه.", "g": "صحيح", "s": "صحيح البخاري 5985؛ صحيح مسلم 2557", "n": ""}, {"id": "sadaqah", "t": "الصدقة", "w": "يومي أو أسبوعي", "x": "ما نقصت صدقة من مال، وما زاد الله عبدًا بعفو إلا عزًّا.", "g": "صحيح", "s": "صحيح مسلم 2588", "n": ""}, {"id": "salam", "t": "إفشاء السلام", "w": "يومي، عند كل لقاء", "x": "أولا أدلكم على شيء إذا فعلتموه تحاببتم؟ أفشوا السلام بينكم.", "g": "صحيح", "s": "صحيح مسلم 54", "n": ""}, {"id": "duha", "t": "صلاة الضحى", "w": "يومي، من بعد الشروق إلى الظهر", "x": "أوصاني خليلي بثلاث: صيام ثلاثة أيام من كل شهر، وركعتي الضحى، وأن أوتر قبل أن أنام.", "g": "صحيح", "s": "صحيح مسلم 721؛ صحيح البخاري 1981", "n": ""}];
function todaySunan(){const d=new Date();const day=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,0,1))/86400000);const i=((day%SUNAN.length)+SUNAN.length)%SUNAN.length;return SUNAN[i]}

function lt(v){const a=String(v||'').slice(0,5).split(':').map(Number);if(a.length<2||isNaN(a[0]))return '--';const h=a[0]%24;return (h%12||12)+':'+String(a[1]).padStart(2,'0')+' '+(h<12?'ص':'م')}
function rem(m){m=Math.max(0,Math.round(m));const h=Math.floor(m/60),mm=m%60;if(h>0)return 'باقي '+A(h)+' س'+(mm?' '+A(mm)+' د':'');return 'باقي '+A(mm)+' د'}
function nm(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function T(){return WT||{}}
function nextKey(){const t=T(),n=nm();for(let i=0;i<PR.length;i++){const p=PR[i];if(p[2])continue;if(t[p[0]]&&hm(t[p[0]])>n)return p[0]}return 'Fajr'}
function nextMin(){const t=T(),k=nextKey(),v=t[k]?hm(t[k]):null;if(v==null)return null;const n=nm();return v>n?v:v+1440}
function sunOff(){try{return ls('lhSunOff')===today()}catch(e){return false}}
function sunDone(){try{return ls('lhSunDone')===today()}catch(e){return false}}
function adhState(g){const arr=(AD&&AD[g])||[];let d=0;arr.forEach(function(i){if(pvAk(i[0])>=i[2])d++});const t=T(),n=nm();
  const f=t.Fajr?hm(t.Fajr):null,a=t.Asr?hm(t.Asr):null,i2=t.Isha?hm(t.Isha):null;
  let open=false;
  if(g==='sabah')open=f!=null&&n>=f&&n<(a==null?f+720:a);
  else if(g==='masa')open=a!=null&&n>=a&&(i2==null||n<i2);
  return {done:arr.length>0&&d===arr.length,d:d,t:arr.length,open:open}}

const CSS=`
#worship.w3{padding:0 16px 120px;background:radial-gradient(120% 55% at 100% 0%,rgba(255,155,49,.10),transparent 62%),linear-gradient(180deg,var(--w3-bg),var(--w3-bg))}
@media (min-width:700px){#worship.w3{max-width:560px;margin:0 auto;padding-left:0;padding-right:0}}
#worship.w3 .w3date{font-size:11px;line-height:1.6;text-align:center;color:var(--w3-mut);margin:2px 0 8px}
#worship.w3 .w3strip{display:flex;align-items:center;gap:7px;font-size:13.5px;margin:0 0 6px;color:var(--w3-fg)}
#worship.w3 .w3strip i{width:7px;height:7px;border-radius:50%;background:var(--w3-red);box-shadow:0 0 9px var(--w3-red);flex:none}
#worship.w3 .w3strip b{font-weight:700}
#worship.w3 .w3strip .tm{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3strip .sep{color:var(--w3-mut)}
#worship.w3 .w3strip .lft{color:var(--w3-mut);font-size:12px}
#worship.w3 .w3sec{display:flex;align-items:center;gap:10px;margin:20px 0 6px;font-size:12px;color:var(--w3-fg)}
#worship.w3 .w3sec h2{margin:0;font-size:12.5px;font-weight:600;color:var(--w3-mut)!important;font-family:'Alexandria','IBM Plex Sans Arabic',sans-serif}
#worship.w3 .w3sec .ln{flex:1;height:1px;background:var(--w3-line)}
#worship.w3 .w3sec .cnt{font-size:11px;color:var(--w3-mut)}
#worship.w3 .w3plist{position:relative}
#worship.w3 .w3pr{position:relative;display:flex;align-items:stretch;gap:10px;width:100%;background:none;border:0;color:inherit;font:inherit;text-align:right;padding:13px 0 13px 4px;border-bottom:1px solid var(--w3-line);border-radius:0}
#worship.w3 .w3pr .nm{font-size:17px;font-weight:600;align-self:center}
#worship.w3 .w3pr .tm{align-self:center;margin-inline-start:auto;font-size:13px;color:var(--w3-mut);direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3pr .th{position:relative;width:16px;align-self:stretch;flex:none;display:flex;align-items:center;justify-content:center}
#worship.w3 .w3pr .th:before{content:'';position:absolute;top:-14px;bottom:-14px;width:1px;background:var(--w3-line2);border-radius:2px}#worship.w3 .w3pr .th{border:0!important;background:none!important}
#worship.w3 .w3pr .th i{position:relative;display:block;flex:none;width:6px;height:6px;border-radius:50%;background:var(--w3-line2);box-shadow:0 0 0 2.5px var(--w3-bg)}
#worship.w3 .w3pr.past .th i{background:#FD361B;box-shadow:0 0 0 2.5px var(--w3-bg),0 0 8px rgba(253,54,27,.55)}
#worship.w3 .w3pr.past .th:before{background:linear-gradient(180deg,#FF9B31,#FE9003,#FD361B,#9C1112);box-shadow:0 0 7px rgba(254,96,23,.35)}
#worship.w3 .w3pr.first .th:before{top:50%}
#worship.w3 .w3pr.last .th:before{bottom:50%}
#worship.w3 .w3pr.done .nm{color:var(--w3-mut);font-size:15px!important}#worship.w3 .w3pr.done{padding:7px 0!important}#worship.w3 .w3pr.done .tm{font-size:11.5px!important;opacity:.6}
#worship.w3 .w3pr.next{background:var(--w3-nextbg);box-shadow:inset 0 0 0 1px rgba(254,96,23,.18),inset -2px 0 0 0 rgba(254,96,23,.55);border-radius:14px;padding:19px 12px 19px 8px;margin:4px -12px;border-bottom:0}
#worship.w3 .w3pr.next .nm{font-size:19px}
#worship.w3 .w3pr.next .tm{color:var(--w3-fg);font-size:14px}
#worship.w3 .w3pr.next .th i{background:transparent;border:2px solid var(--w3-red);width:10px;height:10px}
#worship.w3 .w3pr .tag{align-self:center;display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:999px;background:var(--w3-tagbg);color:var(--w3-red);font-size:11px;font-weight:600;margin-inline-end:6px}
#worship.w3 .w3pr.next:after{content:'';position:absolute;left:-4px;top:10px;bottom:10px;width:3px;border-radius:3px;background:var(--w3-red)}
#worship.w3 .w3ad{display:flex;align-items:center;gap:10px;padding:13px 0;border-bottom:1px solid var(--w3-line);width:100%;background:none;border-left:0;border-right:0;border-top:0;color:inherit;font:inherit;text-align:right}
#worship.w3 .w3ad .tx{flex:1;min-width:0}#worship.w3 .w3ad .w3n{font-size:11px;color:var(--w3-mut);margin-inline-start:auto;padding-inline-start:10px;white-space:nowrap;flex:none}
#worship.w3 .w3ad .tx b{display:block;font-size:15px;font-weight:600}
#worship.w3 .w3ad .tx span{font-size:11.5px;color:var(--w3-mut)}
#worship.w3 .w3ad.done .tx b{color:var(--w3-mut)}
#worship.w3 .w3chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;background:var(--w3-chip)!important;color:var(--w3-mut)!important;font-size:11px;white-space:nowrap;border:0}
#worship.w3 .w3chip.on{background:var(--w3-tagbg)!important;color:var(--w3-red)!important}
#worship.w3 .w3cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--w3-line);border-radius:16px;overflow:hidden;margin-top:6px}
#worship.w3 .w3cnt .c{position:relative;padding:14px 8px 10px;text-align:center;border-inline-start:1px solid var(--w3-line)}
#worship.w3 .w3cnt .c:first-child{border:0}
#worship.w3 .w3cnt .c b{display:block;font-size:32px!important;font-weight:700;line-height:1.1;color:var(--w3-num);background:none}
#worship.w3 .w3cnt .c span{display:block;font-size:10.5px;color:var(--w3-mut);margin-top:2px;line-height:1.4}
#worship.w3 .w3cnt .c .plus{position:absolute;inset-inline-start:4px;top:4px;width:15px;height:15px;border-radius:50%;border:1px solid var(--w3-line);background:transparent;color:var(--w3-mut);opacity:.55;font-size:11px;line-height:1;display:flex;align-items:center;justify-content:center}
#worship.w3 .w3sun{border:1px solid var(--w3-line);border-radius:18px;padding:16px;margin-top:6px;background:radial-gradient(130% 80% at 100% 0%,rgba(255,155,49,.17),transparent 62%),var(--w3-card)}
#worship.w3 .w3sun .w3hd{display:block!important}#worship.w3 .w3sun .w3hd b{display:block;font-size:20px;font-weight:700;color:var(--w3-flame);font-family:'Alexandria',sans-serif}
#worship.w3 .w3sun .w3hd span{display:block;font-size:11.5px;color:var(--w3-mut);margin-top:2px}
#worship.w3 .w3sun .txt{margin:14px 0 0;padding:6px 2px;border:0;border-radius:0;font-size:15px;line-height:2;text-align:center}
#worship.w3 .w3sun .meta{display:flex;align-items:center;gap:8px;justify-content:flex-start;margin-top:10px;background:none}
#worship.w3 .w3sun .meta .w3g{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:999px;background:var(--w3-chip);color:var(--w3-fg);font-size:10.5px;flex:none}
#worship.w3 .w3sun .meta .w3s{font-size:11px;color:var(--w3-mut);line-height:1.7;background:none}
#worship.w3 .w3sun .btns{display:flex;gap:10px;margin-top:14px}
#worship.w3 .w3sun .btns .pri{flex:1;height:44px;border-radius:999px;border:0;background:var(--w3-red);color:#fff;font-size:15px;font-weight:600;font-family:inherit}
#worship.w3 .w3sun .btns .gh{height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--w3-line2);background:transparent;color:var(--w3-fg);font-size:13px;font-family:inherit}
#worship.w3 .w3sun .note{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:10.5px;color:var(--w3-mut);margin-top:12px}
#worship.w3 .w3sun .gh2{background:none;border:0;padding:0;color:var(--w3-mut);font-family:inherit;font-size:11px;text-decoration:underline;text-underline-offset:3px}
#worship.w3 .w3sun .w3hd2{display:flex;align-items:flex-start;gap:10px}
#worship.w3 .w3sun .w3hd2 .tt{flex:1;min-width:0}
#worship.w3 .w3sun .w3hd2 .tt b{display:block;font-size:19px;font-weight:700;color:var(--w3-flame);font-family:'Alexandria',sans-serif;line-height:1.5}
#worship.w3 .w3sun .w3hd2 .tt span{display:block;font-size:11.5px;color:var(--w3-mut);margin-top:2px}
#worship.w3 .w3sun .w3hd2 .w3chip{flex:none;height:30px;padding:0 13px;font-size:11.5px}
#worship.w3 .w3rep{display:flex;align-items:center;gap:12px;width:100%;margin-top:14px;padding:14px 16px;border-radius:16px;border:1px solid var(--w3-line);background:var(--w3-card);color:inherit;font:inherit;text-align:right}
#worship.w3 .w3rep .ic{width:34px;height:34px;border-radius:10px;background:var(--w3-chip);display:flex;align-items:center;justify-content:center;flex:none;color:var(--w3-mut)}
#worship.w3 .w3rep .tx{flex:1}
#worship.w3 .w3rep .tx b{display:block;font-size:15px}
#worship.w3 .w3rep .tx span{font-size:11px;color:var(--w3-mut)}
#worship.w3 .w3ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 4px;padding:12px 14px;border-radius:16px;background:linear-gradient(270deg,rgba(254,96,23,.15),rgba(254,96,23,.045));box-shadow:inset 0 0 0 1px rgba(254,96,23,.22)}
#worship.w3 .w3ask .q{font-size:14.5px;font-weight:600;flex:1;min-width:0}
#worship.w3 .w3ask .tm{font-size:11.5px;color:var(--w3-mut);direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3ask .b{display:flex;gap:8px;width:100%;margin-top:2px}
#worship.w3 .w3ask .b .w3chip{flex:1;height:38px;font-size:13px;justify-content:center;border-radius:999px}
#worship.w3 .w3ask .b .w3chip.on{background:var(--w3-red)!important;color:#fff!important}
html[data-theme=dark]{--w3-bg:#0A0908;--w3-fg:#F6F0F0;--w3-mut:rgba(246,240,240,.45);--w3-line:#2C1B18;--w3-line2:rgba(254,144,3,.45);--w3-red:#E8321C;--w3-flame:#FD361B;--w3-chip:rgba(255,155,49,.07);--w3-tagbg:rgba(254,96,23,.17);--w3-nextbg:linear-gradient(270deg,rgba(254,96,23,.17),rgba(254,96,23,.045));--w3-card:#150F0D;--w3-num:#FFD9B0}
html[data-theme=light]{--w3-bg:#F7F2ED;--w3-fg:#1A1414;--w3-mut:rgba(58,35,26,.55);--w3-line:#EBDCD2;--w3-line2:rgba(254,144,3,.55);--w3-red:#C21B12;--w3-flame:#D0331C;--w3-chip:rgba(58,35,26,.05);--w3-tagbg:rgba(194,27,18,.10);--w3-nextbg:linear-gradient(270deg,rgba(254,96,23,.16),rgba(254,96,23,.03));--w3-card:#FFFCF9;--w3-num:#3A231A}
.w3pn{background:#150F0D!important;border:1px solid #2C1B18;border-bottom:0;border-radius:22px 22px 0 0;color:#F6F0F0;box-shadow:0 -18px 44px rgba(0,0,0,.55)}
html[data-theme=light] .w3pn{background:#FFFCF9!important;border-color:#EBDCD2;color:#1A1414;box-shadow:0 -14px 34px rgba(58,35,26,.14)}
.w3pn .w3grab{width:38px;height:4px;border-radius:999px;background:rgba(246,240,240,.22);margin:0 auto 10px}
html[data-theme=light] .w3pn .w3grab{background:rgba(58,35,26,.16)}
.w3pn .w3chip{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:999px;background:rgba(255,155,49,.07);color:#F6F0F0;font-family:inherit;border:1px solid #2C1B18;white-space:nowrap;min-width:0}
.w3pn .w3chip.on{background:rgba(254,96,23,.17);color:#FFD9B0;border-color:transparent}
html[data-theme=light] .w3pn .w3chip{background:rgba(58,35,26,.05);color:#1A1414;border-color:#EBDCD2}
html[data-theme=light] .w3pn .w3chip.on{background:rgba(194,27,18,.10);color:#C21B12;border-color:transparent}
`;

function pvPl(k){try{var r=PL[k];if(r)return r;if(window.__PV){var f=window.__PVPL||{};return f[k]||null}}catch(e){}return null}
function pvAk(id){try{var c=AK[id]||0;if(c)return c;if(window.__PV){var f=window.__PVAK||{};return f[id]||0}}catch(e){}return 0}
function hijri(){try{const p=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).formatToParts(new Date());const o={};p.forEach(function(x){o[x.type]=x.value});return (o.day||'')+' '+(o.month||'')+' '+(o.year||'')}catch(e){return ''}}

function ensure(){
  const host=document.getElementById('worship'); if(!host)return null;
  if(!document.getElementById('w3css')){const s=document.createElement('style');s.id='w3css';s.textContent=CSS;document.head.appendChild(s)}
  host.classList.add('w3');
  let root=document.getElementById('w3root');
  if(!root){root=document.createElement('div');root.id='w3root';host.insertBefore(root,host.firstChild)}
  Array.prototype.forEach.call(host.children,function(ch){if(ch!==root)ch.style.display='none'});
  return root;
}
function paint(){
  const root=ensure(); if(!root)return;
  const t=T(), nk=nextKey(), nmin=nextMin(), now=nm();
  const pc=PR.filter(function(p){return !p[2]&&pvPl(p[0])&&pvPl(p[0]).prayed}).length;
  const doneP=PR.filter(function(p){return !p[2]}).length;
  const greg=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  const hj=hijri();
  let rows='';
  PR.forEach(function(p,i){
    const k=p[0],isTime=!!p[2],tm=t[k]?hm(t[k]):null;
    const done=!isTime&&pvPl(k)&&pvPl(k).prayed, past=tm!=null&&tm<=now, isNext=k===nk;
    const cls=['w3pr',done?'done':'',past?'past':'',isNext?'next':'',i===0?'first':'',i===PR.length-1?'last':''].filter(Boolean).join(' ');
    const left=isNext&&nmin!=null?(rem(nmin-now)):'';
    rows+='<button class="'+cls+'" data-p="'+k+'" type="button">'
      +'<span class="nm">'+p[1]+'</span>'
      +(left?'<span class="tm" style="font-size:11.5px">'+left+'</span>':'')
      +'<span class="tm">'+(tm!=null?lt(t[k]):'--')+'</span>'
      +(isNext?'<span class="tag">الجاي</span>':'')
      +'<span class="th"><i></i></span></button>';
  });
  const G=[['sabah','أذكار الصباح','بعد الفجر'],['masa','أذكار المساء','بعد العصر'],['sleep','أذكار النوم','بعد العشاء']];
  let adh='';
  G.forEach(function(g){
    let chip;
    if(g[0]==='sleep'){chip='<span class="w3chip">بعد العشاء</span>'}
    else{const st=adhState(g[0]);
      if(st.done)chip='<span class="w3chip">تمت</span>';
      else if(st.open)chip='<span class="w3chip on">مفتوحة الآن</span><span class="w3n">'+A(st.d)+' من '+A(st.t)+'</span>';
      else chip='<span class="w3chip">'+g[2]+'</span>';
      var isDone=st.done;
    }
    adh+='<button class="w3ad'+(isDone?' done':'')+'" data-g="'+g[0]+'" type="button"><div class="tx"><b>'+g[1]+'</b><span>'+g[2]+'</span></div>'+chip+'</button>';
  });
  const q=(typeof quranState==='function')?quranState():{n:0,t:0};
  const s=(typeof salawat==='function')?salawat():{n:0,t:0};
  const ad=(typeof adhkarTotals==='function')?adhkarTotals():{done:0,tot:0};
  const off=sunOff(), sdone=sunDone();
  const SU=todaySunan();
  const sun=off
    ? '<div class="w3sun" style="text-align:center;padding:18px"><span style="font-size:12px;color:var(--w3-mut)">مش النهارده · السنة ترجع بكره إن شاء الله</span></div>'
    : '<div class="w3sun" id="w3sc">'
      +'<div class="w3hd2"><div class="tt"><b>'+SU.t+'</b><span>'+SU.w+'</span></div>'
      +(sdone?'<span class="w3chip on">تمّت ✓</span>':'<button class="w3chip" id="w3sd" type="button">صلّيتها</button>')+'</div>'
      +'<p class="txt">«'+SU.x+'»</p>'
      +'<div class="meta"><span class="w3g">'+A(SU.g)+'</span><span class="w3s">'+A(SU.s)+'</span></div>'
      +'<div class="w3more" id="w3more" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid var(--w3-line);font-size:12px;line-height:1.9;color:var(--w3-mut)">'+A(SU.n?SU.n:'المصدر: '+SU.s)+'</div>'
      +'<div class="note"><span>تذكير واحد في اليوم</span><button class="gh2" id="w3so" type="button">مش النهارده</button></div></div>';
  const askList=PR.filter(function(p){return !p[2]&&t[p[0]]&&hm(t[p[0]])<=now&&!(pvPl(p[0])&&pvPl(p[0]).prayed)});
  const askK=askList.length?askList[0][0]:null;
  const ASK_ON=false; /* ask card: built and wired, hidden until asked for */
  const askHtml=ASK_ON&&askK?('<div class="w3ask"><span class="q">صلّيت '+(PR.find(function(p){return p[0]===askK})||['',''])[1]+'؟</span><span class="tm">'+lt(t[askK])+'</span>'
    +'<span class="b"><button type="button" class="w3chip on" data-ask="'+askK+'">صلّيت</button><button type="button" class="w3chip" data-askm="'+askK+'">مسجد</button></span></div>'):'';
  try{var plb=document.getElementById('plb');if(plb)plb.style.display='none'}catch(e){}
  root.innerHTML=
     '<div class="w3date">'+(hj?hj+' &nbsp;|&nbsp; ':'')+greg+'</div>'
    +'<div class="w3strip"><i></i><b>'+(PR.find(function(p){return p[0]===nk})||['','الصلاة'])[1]+'</b>'
      +'<span class="tm">'+(t[nk]?lt(t[nk]):'--')+'</span>'
      +(nmin!=null?'<span class="sep">·</span><span class="lft">'+rem(nmin-now)+'</span>':'')
    +'</div>'
    +askHtml
    +'<div class="w3sec"><h2>صلوات اليوم</h2><span class="ln"></span><span class="cnt">'+A(pc)+' من الخمسة'+'</span></div>'
    +'<div class="w3plist">'+rows+'</div>'
    +'<div class="w3sec"><h2>الأذكار</h2><span class="ln"></span><span class="cnt">مربوطة بمواعيدها</span></div>'
    +adh
    +'<div class="w3sec"><h2>سنة اليوم</h2><span class="ln"></span><span class="cnt">واحدة في المرة</span></div>'
    +sun
    +'<button class="w3rep" id="w3rep" type="button"><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-6M22 19H2"/></svg></span><span class="tx"><b>تقرير اليوم</b><span>صلوات '+A(pc)+' · أذكار '+A(ad.done)+' · سنة '+(sdone?'تمّت':'لسه')+'</span></span><span style="color:var(--w3-mut)">‹</span></button>';
  try{
    root.querySelectorAll('.w3sec h2').forEach(function(h){h.style.setProperty('color','var(--w3-mut)','important')});
    root.querySelectorAll('.w3pr .th i').forEach(function(d){d.style.setProperty('width','6px','important');d.style.setProperty('height','6px','important');d.style.setProperty('border-radius','50%','important')});
    root.querySelectorAll('.w3pr.next .th i').forEach(function(d){d.style.setProperty('width','10px','important');d.style.setProperty('height','10px','important');d.style.setProperty('background','transparent','important');d.style.setProperty('border','2px solid var(--w3-red)','important')});
  }catch(e){}
  root.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){w3Sheet(b.dataset.p)}});
  root.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){w3Adhkar(b.dataset.g)}});
  root.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){
    const k=b.dataset.c;
    if(k==='salawat'){const s2=salawat();s2.n++;ls.set('lhSW',s2);if(navigator.vibrate)navigator.vibrate(12);paint();return}
    if(k==='quran'){const q2=quranState();q2.n++;ls.set('lhQ',q2);if(navigator.vibrate)navigator.vibrate(12);paint();return}
    w3Adhkar('sabah');
  }});
  const sc=document.getElementById('w3sc');if(sc)sc.onclick=function(e){if(e.target.closest('button'))return;const m=document.getElementById('w3more');if(m)m.style.display=(m.style.display==='none'?'block':'none')};
  root.querySelectorAll('[data-ask]').forEach(function(b){b.onclick=function(e){e.stopPropagation();wTog(b.dataset.ask)}});
  root.querySelectorAll('[data-askm]').forEach(function(b){b.onclick=function(e){e.stopPropagation();wTog(b.dataset.askm,true)}});
  const sd=document.getElementById('w3sd');if(sd)sd.onclick=function(){ls.set('lhSunDone',today());if(navigator.vibrate)navigator.vibrate(30);paint()};
  const so=document.getElementById('w3so');if(so)so.onclick=function(){ls.set('lhSunOff',today());paint()};
  const rp=document.getElementById('w3rep');if(rp)rp.onclick=function(){
    const lines=[['صلوات اليوم',A(pc)+' من الخمسة'],['الأذكار',A(ad.done)+' من '+A(ad.tot)],['الصلاة على النبي',A(s.n)],['ورد القرآن',A(q.n)+' صفحة'],['سنة اليوم',sdone?'تمّت':'لسه']];
    w3Panel('تقرير اليوم',lines.map(function(x){return '<div style="display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--w3-line);font-size:14px"><span style="color:var(--w3-mut)">'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join(''));
  };
}
function panel(title,html){
  let ov=document.getElementById('w3ov');
  if(!ov){ov=document.createElement('div');ov.id='w3ov';ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';document.body.appendChild(ov);
    ov.onclick=function(e){if(e.target===ov)ov.remove()}}
  let nh=0;try{const nb=document.querySelector('nav');if(nb){const r=nb.getBoundingClientRect();if(r.top>innerHeight*0.45&&r.height<260)nh=Math.round(innerHeight-r.top)}}catch(e){}
  ov.style.paddingBottom=(nh+8)+'px';
  const mh=Math.max(220,Math.round(innerHeight-nh-30));
  const dark=document.documentElement.getAttribute('data-theme')!=='light';
  const bg=dark?'#150F0D':'#FFFCF9', bd=dark?'#2C1B18':'#EBDCD2';
  ov.innerHTML='<div class="w3pn" style="width:100%;max-width:520px;background:'+bg+'!important;border:1px solid '+bd+';border-bottom:0;box-shadow:0 -18px 44px rgba(0,0,0,.55);padding:12px 18px calc(16px + env(safe-area-inset-bottom));max-height:'+mh+'px;overflow:auto;-webkit-overflow-scrolling:touch">'
    +'<div class="w3grab"></div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><b style="font-size:16px">'+title+'</b><button type="button" id="w3x" style="background:none;border:0;color:var(--w3-mut);font-size:22px;line-height:1;padding:0 2px">×</button></div>'+html+'</div>';
  const x=document.getElementById('w3x');if(x)x.onclick=function(){ov.remove()};
  return ov;
}
window.w3Panel=panel;
function w3Sheet(k){
  const t=T(),row=pvPl(k)||{},sun=(SUN[k]||[]);
  const html='<div style="font-size:12.5px;color:var(--w3-mut);margin-bottom:10px">'+(t[k]?lt(t[k]):'--')+'</div>'
    +'<div style="display:flex;gap:8px">'
    +'<button type="button" class="w3chip '+(row.prayed?'on':'')+'" data-x="p" style="flex:1;height:44px;padding:0 12px;font-size:13.5px">'+(row.prayed?'✓ صلّيت':'سجّل إنك صلّيت')+'</button>'
    +'<button type="button" class="w3chip '+(row.in_mosque?'on':'')+'" data-x="m" style="flex:1;height:44px;padding:0 12px;font-size:13.5px">🕌 مسجد</button>'
    +'</div>'
    +(sun.length?'<div style="margin-top:16px;font-size:12px;color:var(--w3-mut)">السنن</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">'+sun.map(function(s){return '<button type="button" class="w3chip '+((pvPl(s[0])&&pvPl(s[0]).prayed)?'on':'')+'" data-x="'+s[0]+'" style="height:36px;padding:0 14px;font-size:12px">'+s[1]+'</button>'}).join('')+'</div>':'');
  const ov=panel('صلاة '+((PR.find(function(p){return p[0]===k})||['',k])[1]),html);
  ov.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){
    const x=b.dataset.x;
    if(x==='p')wTog(k);else if(x==='m')wTog(k,true);else wTog(x);
    ov.remove();paint();
  }});
}
function w3Adhkar(g){
  const key=g==='sleep'?'masa':g;
  const items=(AD&&AD[key])||[];
  const html='<div style="font-size:12px;color:var(--w3-mut);margin-bottom:10px">'+A(items.length)+' ذكر · دوس على الذكر يزيد العدد</div>'
    +items.map(function(i){const c=pvAk(i[0]),ok=c>=i[2];
      return '<button type="button" data-a="'+i[0]+'" style="display:flex;gap:10px;align-items:center;width:100%;text-align:right;background:none;border:0;border-bottom:1px solid var(--w3-line);padding:11px 0;color:inherit;font:inherit">'
      +'<span style="flex:1;font-size:13.5px;line-height:1.9;'+(ok?'opacity:.5':'')+'">'+esc(i[1])+'</span>'
      +'<span style="font-size:13px;color:'+(ok?'var(--w3-red)':'var(--w3-mut)')+';white-space:nowrap">'+A(c)+' من '+A(i[2])+'</span></button>'}).join('');
  const ov=panel(g==='sleep'?'أذكار النوم':(g==='masa'?'أذكار المساء':'أذكار الصباح'),html);
  ov.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){
    const id=b.dataset.a,it=items.find(function(x){return x[0]===id});
    const c=(AK[id]||0)+1;wInc(id,1,it[2]);
    const sp=b.querySelector('span:last-child');if(sp)sp.textContent=A(Math.min(c,it[2]))+' من '+A(it[2]);
    if(c>=it[2]){b.querySelector('span:first-child').style.opacity='.5';sp.style.color='var(--w3-red)'}
  }});
}
window.w3paint=paint;
window.wRender=function(){try{paint()}catch(e){}};
window.wTick=function(){try{const s=document.getElementById('worship');if(s&&s.classList.contains('on'))paint()}catch(e){}};
setInterval(function(){try{const s=document.getElementById('worship');if(s&&s.classList.contains('on'))paint()}catch(e){}},30000);
setTimeout(paint,0);
/* ---- chain page: day-order nodes, athkar pages, prayer choices (replaces the thread) ---- */
const CHN=[
  {id:'Fajr',kind:'p',label:'الفجر'},
  {id:'sabah',kind:'a',label:'أذكار الصباح'},
  {id:'Duha',kind:'p',label:'الشروق والضحى'},
  {id:'Dhuhr',kind:'p',label:'الظهر'},
  {id:'Asr',kind:'p',label:'العصر'},
  {id:'masa',kind:'a',label:'أذكار المساء'},
  {id:'Maghrib',kind:'p',label:'المغرب'},
  {id:'Isha',kind:'p',label:'العشاء'},
  {id:'sleep',kind:'a',label:'أذكار النوم'},
  {id:'Witr',kind:'p',label:'الوتر'}
];
const ASET={sabah:'sabah',masa:'masa',sleep:'sleep',salah:'salah'};
function aItems(g){return (AD&&AD[ASET[g]])||[]}
function aDone(g){const it=aItems(g);if(!it.length)return false;for(let i=0;i<it.length;i++){if(pvAk(it[i][0])<it[i][2])return false}return true}
function nodeTime(c){
  const t=T();
  if(c.kind==='a')return c.id==='sabah'?(t.Fajr||null):(c.id==='masa'?(t.Asr||null):(t.Isha||null));
  if(c.id==='Duha')return t.Sunrise||null;
  return t[c.id]||null;
}
function nodeSub(c){
  if(c.kind==='a')return c.id==='sabah'?'بعد الفجر':(c.id==='masa'?'بعد العصر':'بعد العشاء');
  if(c.id==='Witr')return 'بعد العشاء';
  return null;
}
function _ad(){let done=0,tot=0;['sabah','masa','salah'].forEach(function(g){aItems(g).forEach(function(i){tot++;if(pvAk(i[0])>=i[2])done++})});return {done:done,tot:tot}}
function _q(){try{return quranState()}catch(e){return {n:0,t:4}}}
function _s(){try{return salawat()}catch(e){return {n:0,t:100}}}
function chainModel(){
  const n=nm();let nowSet=false;
  return CHN.map(function(c){
    const tm=nodeTime(c),mins=hm(tm);
    let done;
    if(c.kind==='p'){const r=pvPl(c.id);done=!!(r&&r.prayed)}
    else done=aDone(c.id);
    let st='ahead';
    if(done)st='done';
    else if(!nowSet&&mins!=null&&mins<=n){st='now';nowSet=true}
    return {id:c.id,kind:c.kind,label:c.label,time:tm,sub:nodeSub(c),state:st,pts:1};
  });
}
window.lhChain=function(){const m=chainModel();return {nodes:m,done:m.filter(x=>x.state==='done').length,total:m.length}};

const CCSS=`
#worship.w3 .w3pts{display:flex;align-items:center;gap:8px;margin:14px 0 8px;font-size:12px;color:var(--w3-mut)}
#worship.w3 .w3pts b{font-size:15px;color:var(--w3-num);font-weight:700}
#worship.w3 .w3chain{display:flex;flex-direction:column;gap:8px}
#worship.w3 .w3cn{display:flex;align-items:center;gap:10px;width:100%;padding:12px 14px;border-radius:16px;border:1px solid var(--w3-line);background:var(--w3-card);color:var(--w3-fg);font:inherit;text-align:right}
#worship.w3 .w3cn .nm{font-size:16px;font-weight:600;flex:1;min-width:0}
#worship.w3 .w3cn .tm{font-size:12px;color:var(--w3-mut);direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3cn .st{font-size:10.5px;padding:2px 9px;border-radius:999px;background:var(--w3-chip);color:var(--w3-mut);flex:none}
#worship.w3 .w3cn .pt{font-size:11px;color:var(--w3-mut);flex:none;min-width:18px;text-align:center}
#worship.w3 .w3cn.done{opacity:.62}
#worship.w3 .w3cn.done .st{background:var(--w3-tagbg);color:var(--w3-red)}
#worship.w3 .w3cn.done .pt{color:var(--w3-num)}
#worship.w3 .w3cn.now{border-color:transparent;background:var(--w3-nextbg);box-shadow:inset 0 0 0 1px rgba(254,96,23,.22),inset -2px 0 0 0 rgba(254,96,23,.55)}
#worship.w3 .w3cn.now .nm{font-size:18px}
#worship.w3 .w3cn.now .st{background:var(--w3-tagbg);color:var(--w3-red);font-weight:600}
#worship.w3 .w3set{display:flex;flex-direction:column;gap:14px}
#worship.w3 .w3set .txt{font-size:15px;line-height:2;text-align:center;padding:6px 2px}
`;
(function(){if(document.getElementById('w3css2'))return;const s=document.createElement('style');s.id='w3css2';s.textContent=CCSS;document.head.appendChild(s)})();

function paint(){
  const root=ensure(); if(!root)return;
  const t=T(), nk=nextKey(), nmin=nextMin(), now=nm();
  const greg=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  const hj=hijri();
  const model=chainModel();
  const doneN=model.filter(function(x){return x.state==='done'}).length;
  const S=window.lhSun||{};
  const SU=typeof todaySunan==='function'?todaySunan():null;
  const sdone=sunDone(), soff=sunOff();
  const ad=_ad(), q=_q(), s=_s();

  let rows='';
  model.forEach(function(c){
    const st=c.state==='done'?'تم':(c.state==='now'?'دلوقتي':'');
    rows+='<button type="button" class="w3cn '+c.state+'" data-n="'+c.id+'" data-k="'+c.kind+'">'
      +'<span class="nm">'+c.label+'</span>'
      +(c.sub?'<span class="tm">'+c.sub+'</span>':(c.time?'<span class="tm">'+lt(c.time)+'</span>':''))
      +(st?'<span class="st">'+st+'</span>':'')
      +'<span class="pt">+'+A(1)+'</span>'
      +'</button>';
  });

  let sun='';
  if(SU){
    sun=soff
      ? '<div class="w3sun" style="text-align:center;padding:18px"><span style="font-size:12px;color:var(--w3-mut)">مش النهارده · السنة ترجع بكره إن شاء الله</span></div>'
      : '<div class="w3sun" id="w3sc">'
        +'<div class="w3hd2"><div class="tt"><b>'+SU.t+'</b><span>'+SU.w+'</span></div>'
        +(sdone?'<span class="w3chip on">تمّت ✓</span>':'<button class="w3chip" id="w3sd" type="button">صلّيتها</button>')+'</div>'
        +'<p class="txt">«'+SU.x+'»</p>'
        +'<div class="meta"><span class="w3g">'+A(SU.g)+'</span><span class="w3s">'+A(SU.s)+'</span></div>'
        +'<div class="w3more" id="w3more" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid var(--w3-line);font-size:12px;line-height:1.9;color:var(--w3-mut)">'+A(SU.n?SU.n:'المصدر: '+SU.s)+'</div>'
        +'<div class="note"><span>تذكير واحد في اليوم</span><button class="gh2" id="w3so" type="button">مش النهارده</button></div></div>';
  }

  try{var plb=document.getElementById('plb');if(plb)plb.style.display='none'}catch(e){}
  root.innerHTML=
     '<div class="w3date">'+(hj?hj+' &nbsp;|&nbsp; ':'')+greg+'</div>'
    +'<div class="w3strip"><i></i><b>'+(PR.find(function(p){return p[0]===nk})||['','الصلاة'])[1]+'</b>'
      +'<span class="tm">'+(t[nk]?lt(t[nk]):'--')+'</span>'
      +(nmin!=null?'<span class="sep">·</span><span class="lft">'+rem(nmin-now)+'</span>':'')
    +'</div>'
    +'<div class="w3pts"><span>حسنات النهارده</span><b>'+A(doneN)+'</b><span>من '+A(model.length)+'</span></div>'
    +'<div class="w3chain">'+rows+'</div>'
    +(sun?'<div class="w3sec"><h2>سنة اليوم</h2><span class="ln"></span><span class="cnt">واحدة في المرة</span></div>'+sun:'')
    +'<button class="w3rep" id="w3rep" type="button"><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-6M22 19H2"/></svg></span><span class="tx"><b>تقرير اليوم</b><span>'+A(doneN)+' من '+A(model.length)+' · '+A(ad.done)+' ذكر</span></span></button>';

  root.querySelectorAll('[data-n]').forEach(function(b){
    b.onclick=function(){
      if(b.dataset.k==='a'){w3Set(b.dataset.n)}
      else{w3Sheet(b.dataset.n)}
    };
  });
  const sc=document.getElementById('w3sc');if(sc)sc.onclick=function(e){if(e.target.closest('button'))return;const m=document.getElementById('w3more');if(m)m.style.display=(m.style.display==='none'?'block':'none')};
  const sd=document.getElementById('w3sd');if(sd)sd.onclick=function(){ls.set('lhSunDone',today());if(navigator.vibrate)navigator.vibrate(30);paint()};
  const so=document.getElementById('w3so');if(so)so.onclick=function(){ls.set('lhSunOff',today());paint()};
  const rp=document.getElementById('w3rep');if(rp)rp.onclick=function(){
    const lines=[['حسنات النهارده',A(doneN)+' من '+A(model.length)],['الأذكار',A(ad.done)+' من '+A(ad.tot)],['الصلاة على النبي',A(s.n)],['ورد القرآن',A(q.n)+' صفحة'],['سنة اليوم',sdone?'تمّت':'لسه']];
    w3Panel('تقرير اليوم',lines.map(function(x){return '<div style="display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--w3-line);font-size:14px"><span style="color:var(--w3-mut)">'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join(''));
  };
}

/* prayer node: في البيت / في المسجد + السنة صليتها */
function setPrayed(k,mosque){
  const cur=pvPl(k)||{};
  if(!cur.prayed)wTog(k);
  const c2=pvPl(k)||{};
  if(!!c2.in_mosque!==!!mosque)wTog(k,true);
}
function w3Sheet(k){
  const t=T(),row=pvPl(k)||{},sun=(typeof SUN!=='undefined'&&SUN[k])||[];
  const inM=!!row.in_mosque, done=!!row.prayed;
  const html='<div style="font-size:12.5px;color:var(--w3-mut);margin-bottom:12px">'+(t[k]?lt(t[k]):'--')+'</div>'
    +'<div style="display:flex;gap:8px">'
    +'<button type="button" class="w3chip '+(done&&!inM?'on':'')+'" data-x="home" style="flex:1;height:44px;font-size:13.5px">في البيت</button>'
    +'<button type="button" class="w3chip '+(done&&inM?'on':'')+'" data-x="mosque" style="flex:1;height:44px;font-size:13.5px">في المسجد</button>'
    +'</div>'
    +(sun.length?'<div style="margin-top:16px;font-size:12px;color:var(--w3-mut)">السنة صليتها؟</div><div style="display:flex;gap:8px;margin-top:8px">'
      +'<button type="button" class="w3chip '+((pvPl(sun[0][0])&&pvPl(sun[0][0]).prayed)?'on':'')+'" data-x="s" style="flex:1;height:38px;font-size:12.5px">'+String(sun[0][1]).split('·')[0].trim()+' صليتها</button>'
      +'<button type="button" class="w3chip" data-x="no" style="flex:1;height:38px;font-size:12.5px">لا</button></div>':'');
  const ov=panel('صلاة '+((PR.find(function(p){return p[0]===k})||['',k])[1]),html);
  ov.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){
    const x=b.dataset.x;
    if(x==='home'){setPrayed(k,false);ov.remove();paint()}
    else if(x==='mosque'){setPrayed(k,true);ov.remove();paint()}
    else if(x==='s'){wTog(sun[0][0]);ov.remove();paint()}
    else{ov.remove()}
  }});
}

/* athkar node: one dhikr at a time, writes each count, ends with تم بحمد الله */
function w3Set(g){
  const items=aItems(g);
  const names={sabah:'أذكار الصباح',masa:'أذكار المساء',sleep:'أذكار النوم'};
  const title=names[g]||'الأذكار';
  let i=0;
  function draw(){
    if(!items.length){
      const ov=panel(title,'<div style="text-align:center;padding:22px 6px;font-size:13px;color:var(--w3-mut);line-height:1.9">المجموعة دي مش محمّلة في المكتبة بعد.<br>مش هخترع نصوص.</div>');
      return;
    }
    if(i>=items.length)return finish();
    const it=items[i],c=Math.min(pvAk(it[0]),it[2]),ok=c>=it[2];
    const ov=panel(title,'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">'
      +'<span style="font-size:11px;color:var(--w3-mut)">'+A(i+1)+' من '+A(items.length)+'</span>'
      +(ok?'<span class="w3chip on">خلصت</span>':'<span class="w3chip">'+A(c)+' من '+A(it[2])+'</span>')+'</div>'
      +'<div class="w3set"><div class="txt">'+esc(it[1])+'</div>'
      +'<button type="button" id="w3setb" class="w3chip '+(ok?'on':'')+'" style="height:52px;font-size:16px;width:100%">'+A(c)+' من '+A(it[2])+'</button></div>');
    const b=document.getElementById('w3setb');
    b.onclick=function(){
      try{wInc(it[0],1,it[2])}catch(e){}
      const nc=Math.min(pvAk(it[0])+1,it[2]);
      if(nc>=it[2]){i++}
      draw();
    };
  }
  function finish(){
    const ov=panel(title,'<div style="text-align:center;padding:18px 0 6px">'
      +'<div style="font-size:19px;font-weight:700;margin-bottom:6px">تمّ بحمد الله</div>'
      +'<div style="font-size:12px;color:var(--w3-mut);margin-bottom:16px">'+title+' · '+A(items.length)+' ذكر</div>'
      +'<button type="button" id="w3setok" class="w3chip on" style="width:100%;height:44px;font-size:14px">تمام</button></div>');
    document.getElementById('w3setok').onclick=function(){ov.remove();paint()};
  }
  draw();
}
window.w3Set=w3Set;
})();
