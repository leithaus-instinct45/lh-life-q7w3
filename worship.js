/* Leithaus worship: countdown, prayer tracker (fard/sunnah/nawafil), adhkar */
const WP=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const SUN={Fajr:[['Fajr_sunnah','سنة الفجر · ٢']],Dhuhr:[['Dhuhr_before','قبلية · ٤'],['Dhuhr_after','بعدية · ٢']],Asr:[],Maghrib:[['Maghrib_after','بعدية · ٢']],Isha:[['Isha_after','بعدية · ٢']]};
const EXTRA=[['Witr','الوتر'],['Duha','الضحى'],['Qiyam','قيام الليل']];
const AD={
 sabah:[['s1','آية الكرسي',1],['s2','قل هو الله أحد',3],['s3','قل أعوذ برب الفلق',3],['s4','قل أعوذ برب الناس',3],['s5','أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له',1],['s6','اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور',1],['s7','سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت',1],['s8','بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],['s9','رضيت بالله ربا وبالإسلام دينا وبمحمد صلى الله عليه وسلم نبيا',3],['s10','اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت',3],['s11','سبحان الله وبحمده',100],['s12','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',10],['s13','اللهم صل وسلم على نبينا محمد',10]],
 masa:[['m1','آية الكرسي',1],['m2','قل هو الله أحد',3],['m3','قل أعوذ برب الفلق',3],['m4','قل أعوذ برب الناس',3],['m5','أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له',1],['m6','اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير',1],['m7','سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت',1],['m8','بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],['m9','رضيت بالله ربا وبالإسلام دينا وبمحمد صلى الله عليه وسلم نبيا',3],['m10','اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت',3],['m11','سبحان الله وبحمده',100],['m12','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',10],['m13','اللهم صل وسلم على نبينا محمد',10]],
 salah:[['p1','أستغفر الله',3],['p2','اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام',1],['p3','سبحان الله',33],['p4','الحمد لله',33],['p5','الله أكبر',34],['p6','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',1],['p7','آية الكرسي',1],['p8','قل هو الله أحد والمعوذتين',1]]
};
/* verified texts: quran.com uthmani (KFGQPC, Hafs) - do not edit a character */
const QFULL={"sabah-01":"بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ","sabah-02":"بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ","sabah-03":"بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَـٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ","nawm-01":"ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ"};
const NAWMSET=[["nawm-01","ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",1],["nawm-02","بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ\n\nبِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ\n\nبِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَـٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",3],["nawm-03","ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ ۝ لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَآ إِن نَّسِينَآ أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ إِصْرًا كَمَا حَمَلْتَهُۥ عَلَى ٱلَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِۦ ۖ وَٱعْفُ عَنَّا وَٱغْفِرْ لَنَا وَٱرْحَمْنَآ ۚ أَنتَ مَوْلَىٰنَا فَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَـٰفِرِينَ",1],["nawm-04","بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",1],["nawm-05","بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",1],["nawm-06","اللَّهُمَّ أَسْلَمْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لاَ مَلْجَأَ وَلاَ مَنْجَا مِنْكَ إِلاَّ إِلَيْكَ، اللَّهُمَّ آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",1],["nawm-08","اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",1]];
(function(){
 const qmap={s1:'nawm-01',s2:'sabah-01',s3:'sabah-02',s4:'sabah-03',m1:'nawm-01',m2:'sabah-01',m3:'sabah-02',m4:'sabah-03'};
 ['sabah','masa'].forEach(function(g){(AD[g]||[]).forEach(function(it){const k=qmap[it[0]];if(k)it[1]=QFULL[k]})});
 AD.sleep=NAWMSET;
})();
const RZID='rizq-01';
const RZTEXT='اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ';

let PL={},AK={},CA=[],wtab=null,WT=null;
const hm=s=>{const [h,m]=String(s).slice(0,5).split(':').map(Number);return h*60+m};
/* v78: hoisted to top level so wTog/wMiss/wPraySet, which live outside the worship3 IIFE, resolve them */
function nowM(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function wOpenMin(k){const wt=WT||{};const g=function(t){const v=wt[t];if(!v)return null;const z=String(v).slice(0,5);if(!/^[0-9]{1,2}:[0-9]{2}$/.test(z))return null;return hm(z)};
 const F=g('Fajr'),D=g('Dhuhr'),A=g('Asr'),M=g('Maghrib'),I=g('Isha'),S=g('Sunrise');
 if(k==='Fajr')return F; if(k==='Dhuhr')return D; if(k==='Asr')return A; if(k==='Maghrib')return M; if(k==='Isha')return I;
 if(k==='Fajr_sunnah')return F==null?null:F-120;
 if(k==='Dhuhr_before')return D==null?null:D-30;
 if(k==='Dhuhr_after')return D; if(k==='Maghrib_after')return M; if(k==='Isha_after')return I;
 if(k==='Duha')return S==null?null:S+15;
 if(k==='Witr'||k==='Qiyam')return I;
 return null}
function wLocked(k){const o=wOpenMin(k);if(o==null)return false;return nowM()<o}
function wMount(){
 if($('#worship'))return;
 const s=document.createElement('section');s.className='screen';s.id='worship';
 s.innerHTML='<div class="hero"><small id="wdate"></small><h1 id="wnext">الصلاة الجاية</h1><div id="wcount" style="font-size:38px;font-weight:700;direction:ltr;text-align:right;letter-spacing:1px">--:--:--</div><p id="wtm" style="margin:2px 0 0;font-size:13px"></p></div><div class="sec"><h2>الصلوات</h2><span class="tag" id="wscore"></span></div><div id="wprayers"></div><div class="sec"><h2>الأذكار</h2><button class="add" id="wac">+ ذكر</button></div><div class="seg" id="wseg"></div><div id="wadhkar"></div>';
 $('main').insertBefore(s,$('#more'));
 const b=document.createElement('button');b.dataset.s='worship';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>العبادة';b.onclick=()=>{go('worship');wLoad()};$('nav').insertBefore(b,$('nav button[data-s=more]'));
 $('#wdate').textContent=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 $('#wac').onclick=()=>sheet('ذكر مخصص',[{name:'title',label:'النص',req:1},{name:'target',label:'العدد',type:'number',val:1}],async o=>{o.target=Math.max(1,Number(o.target)||1);o.list='custom';await ins('custom_adhkar',o);wtab='custom';await wLoad()});
}
let _wTries=0;
async function wLoad(){
 let rows;
 try{rows=await Promise.all([times(),sel('prayer_log','log_date=eq.'+today()+'&select=*'),sel('adhkar_log','log_date=eq.'+today()+'&select=*'),sel('custom_adhkar','select=*&order=position.asc,created_at.asc')]);window.__lhOK=1}
 catch(e){ if(_wTries<8){_wTries++;setTimeout(wLoad,2500);return} const kp=Object.keys(PL||{}).map(function(k){return PL[k]}); const ka=Object.keys(AK||{}).map(function(k){return {item:k,count:AK[k]}}); rows=[null,kp,ka,[]]; window.__lhOK=0; window.__lhStale=1 }
 _wTries=0;
 const [t,pl,ak,ca]=rows;
 WT=t;PL={};pl.forEach(r=>PL[r.prayer]=r);AK={};ak.forEach(r=>AK[r.item]=r.count);CA=ca;
 window.__lhAK=function(){return AK};window.__lhPLs=function(){return PL};/* one source for اليوم and العبادات */
 if(!pl.length&&!ak.length){let c=[];try{c=await sel('habits','select=id&limit=1')}catch(e){}if(!c.length&&(window.__wC=(window.__wC||0)+1)<=40){window.__lhOK=0;setTimeout(wLoad,2500)}else window.__wC=0}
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
async function wTog(k,mosque){if(wLocked(k)){toast('لسه ما أذّنش',1);return}const cur=PL[k]||{};const row=mosque?{prayed:true,in_mosque:!cur.in_mosque}:{prayed:!cur.prayed,in_mosque:cur.in_mosque||false};PL[k]=Object.assign({},cur,row);wRender();if(row.prayed&&!cur.prayed)encToast(encPick('salah'));try{await db('POST','prayer_log?on_conflict=user_id,log_date,prayer',Object.assign({log_date:today(),prayer:k},row),{Prefer:'resolution=merge-duplicates,return=minimal'})}catch(e){console.error(e);toast('تعذر الحفظ، جرّب تاني',1);wLoad()}}
async function wMiss(k){if(wLocked(k)){toast('لسه ما أذّنش',1);return}const cur=PL[k]||{};PL[k]=Object.assign({},cur,{prayed:false,in_mosque:null});wRender();try{await db('POST','prayer_log?on_conflict=user_id,log_date,prayer',{log_date:today(),prayer:k,prayed:false,in_mosque:null},{Prefer:'resolution=merge-duplicates,return=minimal'})}catch(e){console.error(e);toast('تعذر الحفظ، جرّب تاني',1);wLoad()}}
async function wPraySet(k,row){if(wLocked(k)){toast('لسه ما أذّنش',1);return}const cur=PL[k]||{};PL[k]=Object.assign({},cur,row);wRender();try{await db('POST','prayer_log?on_conflict=user_id,log_date,prayer',Object.assign({log_date:today(),prayer:k},row),{Prefer:'resolution=merge-duplicates,return=minimal'})}catch(e){console.error(e);toast('تعذر الحفظ، جرّب تاني',1);wLoad()}}
async function wPrayClear(k){try{delete PL[k]}catch(e){}wRender();try{await db('DELETE','prayer_log?log_date=eq.'+today()+'&prayer=eq.'+k)}catch(e){console.error('wPrayClear',e);toast('تعذر التراجع دلوقتي',1);wLoad()}}
const wSv={};
let wFail={},wRetryT=null;
function wSaveBadge(){try{var el=document.getElementById('w3save');if(!el){el=document.createElement('div');el.id='w3save';document.body.appendChild(el)}var n=Object.keys(wFail).length;el.textContent=n?('لم يُحفظ · هيتم المحاولة تاني'):'';el.style.display=n?'block':'none'}catch(e){}}
function wRetry(){var ks=Object.keys(wFail);if(!ks.length)return;ks.forEach(function(k){var n=AK[k]||0;db('POST','adhkar_log?on_conflict=user_id,log_date,item',{log_date:today(),item:k,count:n},{Prefer:'resolution=merge-duplicates,return=minimal'}).then(function(){delete wFail[k];wSaveBadge()}).catch(function(){})})}
try{window.addEventListener('online',function(){wRetry()});setInterval(wRetry,20000)}catch(e){}
function wSet(k,n){AK[k]=Math.max(0,n);wRender();clearTimeout(wSv[k]);wSv[k]=setTimeout(async()=>{try{await db('POST','adhkar_log?on_conflict=user_id,log_date,item',{log_date:today(),item:k,count:AK[k]},{Prefer:'resolution=merge-duplicates,return=minimal'});delete wFail[k];wSaveBadge()}catch(e){wFail[k]=1;wSaveBadge()}},500)}
function wInc(k,d,tg){let n=(AK[k]||0)+d;if(tg&&d>0&&n>tg)n=tg;if(n<0)n=0;wSet(k,n);if(d>0&&n===tg&&navigator.vibrate)navigator.vibrate(30)}
/* ---- encouragement: short well-known phrases, rotated daily ---- */
const ENC={item:['بارك الله فيك','جزاك الله خيرًا','أحسنت، بارك الله فيك','تقبل الله'],
  set:['تقبل الله منك','بارك الله فيك','تقبل الله منا ومنكم','جزاك الله كل خير'],
  salah:['تقبل الله','تقبل الله منك','بارك الله فيك']};
function encPick(kind){
  try{
    const list=ENC[kind]||[]; if(!list.length)return '';
    const d=new Date();
    const day=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
    let st={}; try{st=JSON.parse(localStorage.getItem('lhEnc')||'{}')||{}}catch(e){st={}}
    if(st.d!==day||!st.n||typeof st.n!=='object')st={d:day,n:{}};
    const off=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%list.length;
    const n=(st.n[kind]||0), out=list[(off+n)%list.length];
    st.n[kind]=n+1; try{localStorage.setItem('lhEnc',JSON.stringify(st))}catch(e){}
    return out;
  }catch(e){return ''}
}
function encToast(txt){
  if(!txt)return;
  try{
    let el=document.getElementById('encToast');
    if(!el){el=document.createElement('div');el.id='encToast';document.body.appendChild(el)}
    el.textContent=txt; el.classList.add('on');
    clearTimeout(encToast.h);
    encToast.h=setTimeout(function(){el.classList.remove('on')},2200);
  }catch(e){}
}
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
#worship.w3{padding:0 16px 120px;background:none}
@media (min-width:700px){#worship.w3{max-width:560px;margin:0 auto;padding-left:0;padding-right:0}}
#worship.w3 .w3date{font-size:11px;line-height:1.6;text-align:center;color:var(--w3-mut);margin:2px 0 8px}
#worship.w3 .w3strip{display:flex;align-items:center;gap:7px;font-size:13.5px;margin:0 0 6px;color:var(--w3-fg)}
#worship.w3 .w3strip i{width:7px;height:7px;border-radius:50%;background:var(--w3-red);box-shadow:0 0 9px var(--w3-red);flex:none}
#worship.w3 .w3strip b{font-weight:700}
#worship.w3 .w3strip .tm{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3strip .sep{color:var(--w3-mut)}
#worship.w3 .w3strip .lft{color:var(--w3-mut);font-size:12px}
#worship.w3 .w3sec{display:flex;align-items:center;gap:10px;margin:20px 0 6px;font-size:12px;color:var(--w3-fg)}
#worship.w3 .w3sec h2{margin:0;font-size:12.5px;font-weight:600;color:var(--w3-mut)!important;}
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
#worship.w3 .w3sun{border:1px solid #2a1c19;border-radius:20px;padding:16px;margin-top:6px;background:var(--card)}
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
/* one theme: العبادات uses the app's own tokens */
html[data-theme=dark],html[data-theme=light]{--w3-bg:var(--night);--w3-fg:var(--snow);--w3-mut:var(--mist);--w3-line:#2a1c19;--w3-line2:#4a3a36;--w3-red:var(--flame);--w3-flame:var(--flame);--w3-chip:rgba(254,144,3,.10);--w3-tagbg:#2a1c19;--w3-nextbg:linear-gradient(270deg,rgba(254,144,3,.14),rgba(254,144,3,.03));--w3-card:var(--card);--w3-num:var(--sun)}
.w3pn{background:var(--w3-panel-bg,#120d0c);border:1px solid var(--w3-panel-line,#3a2a26);border-bottom:0;border-radius:24px 24px 0 0;color:var(--w3-panel-fg,var(--snow))}
html[data-theme=light] .w3pn{--w3-panel-bg:#FFFCF9;--w3-panel-line:#EBDCD2;--w3-panel-fg:#1A1414;--w3-mut:rgba(58,35,26,.55);--w3-line:#EBDCD2}
.w3pn .w3grab{width:38px;height:4px;border-radius:999px;background:var(--w3-panel-line,#3a2a26);margin:0 auto 10px}
.w3pn .w3chip{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:999px;background:transparent;color:var(--w3-panel-fg,var(--snow));font-family:inherit;border:1px solid var(--w3-panel-line,#3a2a26);white-space:nowrap;min-width:0}
.w3pn .w3chip.on{background:#2a1c19;color:#FE9003;border-color:transparent}
html[data-theme=light] .w3pn .w3chip{background:rgba(58,35,26,.05);color:#1A1414;border-color:#EBDCD2}
html[data-theme=light] .w3pn .w3chip.on{background:rgba(194,27,18,.10);color:#C21B12;border-color:transparent}
`;

function pvPl(k){try{var r=PL[k];if(r)return r;if(window.__PV){var f=window.__PVPL||{};return f[k]||null}}catch(e){}return null}
function pvAk(id){try{var c=AK[id]||0;if(c)return c;if(window.__PV){var f=window.__PVAK||{};return f[id]||0}}catch(e){}return 0}
function nowM(){const d=new Date();return d.getHours()*60+d.getMinutes()}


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
  var rzDone=pvAk(RZID)>=1;
  adh+='<button class="w3ad'+(rzDone?' done':'')+'" id="w3rz" type="button"><div class="tx"><b>دعاء الرزق</b><span style="line-height:2">'+RZTEXT+'</span></div>'+(rzDone?'<span class="w3chip">تمت</span>':'<span class="w3chip on">كل يوم</span>')+'</button>';
  const q=(typeof quranState==='function')?quranState():{n:0,t:0};
  const s=(typeof salawat==='function')?salawat():{n:0,t:0};
  const ad=(typeof adhkarTotals==='function')?adhkarTotals():{done:0,tot:0};
  const off=sunOff(), sdone=sunDone();
  const SU=todaySunan();
  const sunLbl=(SU&&SU.id==='silat_rahim')?'وصلتها':'عملتها';
  const sun=off
    ? '<div class="w3sun" style="text-align:center;padding:18px"><span style="font-size:12px;color:var(--w3-mut)">مش النهارده · السنة ترجع بكره إن شاء الله</span></div>'
    : '<div class="w3sun" id="w3sc">'
      +'<div class="w3hd2"><div class="tt"><b>'+SU.t+'</b><span>'+SU.w+'</span></div>'
      +(sdone?'<span class="w3chip on">تمّت ✓</span>':'<button class="w3chip" id="w3sd" type="button">'+sunLbl+'</button>')+'</div>'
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
  const rzb=document.getElementById('w3rz');if(rzb)rzb.onclick=function(){var c0=pvAk(RZID)||0;wInc(RZID,c0>=1?-1:1,1)};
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
    const lines=[['صلوات اليوم',A(pc)+' من الخمسة'],['الأذكار',A(ad.done)+' من '+A(ad.tot)],['الصلاة على النبي',s.t>0?(A(s.n)+' من '+A(s.t)):A(s.n)],['ورد القرآن',q.t>0?(A(q.n)+' من '+A(q.t)+' صفحة'):(A(q.n)+' صفحة')],['سنة اليوم',sdone?'تمّت':'لسه']];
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
  ov.innerHTML='<div class="w3pn" style="width:100%;max-width:560px;padding:20px 20px calc(env(safe-area-inset-bottom) + 20px);max-height:'+mh+'px;overflow:auto;-webkit-overflow-scrolling:touch">'
    +'<div class="w3grab"></div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><b style="font-size:16px">'+title+'</b><button type="button" id="w3x" style="background:none;border:0;color:var(--w3-mut);font-size:22px;line-height:1;padding:0 2px">×</button></div>'+html+'</div>';
  const x=document.getElementById('w3x');if(x)x.onclick=function(){ov.remove()};
  return ov;
}
window.w3Panel=panel;
function w3Sheet(k){
  const t=T(),row=pvPl(k)||{},sun=(typeof SUN!=='undefined'&&SUN[k])||[];
  const known=!!pvPl(k), inM=row.in_mosque===true, done=!!row.prayed;
  const onTime=done&&row.in_mosque!=null, qada=done&&row.in_mosque==null, missed=known&&!done;
  const chip=(x,on,lbl,h)=>'<button type="button" class="w3chip'+(on?' on':'')+'" data-x="'+x+'" style="flex:1;height:'+h+'px;font-size:12px;padding:0 6px;white-space:nowrap;justify-content:center">'+lbl+'</button>';
  const html='<div style="font-size:12.5px;color:var(--w3-mut);margin-bottom:14px">'+(t[k]?lt(t[k]):'--')+'</div>'
    +'<div style="font-size:12px;color:var(--w3-mut);margin:0 0 8px">صليتها؟</div>'
    +(wLocked(k)?'<div style="display:flex;align-items:center;justify-content:space-between;padding:11px 13px;border-radius:14px;background:var(--w3-chip);border:1px solid var(--w3-panel-line,#3a2a26)"><span style="font-size:12.5px;color:var(--w3-mut)">لسه ما أذّنش</span><span style="font-size:12.5px;color:var(--sun)">'+(t[k]?lt(t[k]):'--')+'</span></div>':'<div style="display:flex;gap:6px">'+chip('ontime',onTime,'في وقتها',38)+chip('qada',qada,'قضيتها',38)+chip('miss',missed,'ما صليتهاش',38)+'</div>')
    +(done?'<div style="margin-top:14px"><div style="font-size:12px;color:var(--w3-mut);margin:0 0 8px">فين؟</div><div style="display:flex;gap:6px">'+chip('home',done&&!inM,'البيت',38)+chip('mosque',done&&inM,'المسجد',38)+'</div></div>':'')
    +(sun.length?'<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--w3-panel-line,#3a2a26)">'
      +'<div style="font-size:13px;margin:0 0 8px">السنة</div>'
      +sun.map(function(s){var sr=pvPl(s[0])||null,sd=!!(sr&&sr.prayed),sm=!!(sr&&sr.prayed===false);
        return '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">'
          +'<span style="font-size:11.5px;color:var(--w3-mut);width:72px;flex:none">'+String(s[1])+'</span>'
          +(wLocked(s[0])?'<span style="font-size:11.5px;color:var(--w3-mut)">لسه ما جاء وقتها</span>':chip('syes:'+s[0],sd,'صليتها',34)+chip('sno:'+s[0],sm,'ما صليتهاش',34))+'</div>'}).join('')
      +'</div>':'');
  const ov=panel('صلاة '+prayName(k),html);
  ov.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){
    const x=b.dataset.x;
    if(x==='ontime'){if(onTime){wPrayClear(k)}else{wPraySet(k,{prayed:true,in_mosque:false});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x==='qada'){if(qada){wPrayClear(k)}else{wPraySet(k,{prayed:true,in_mosque:null});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x==='miss'){if(missed){wPrayClear(k)}else{wMiss(k)}ov.remove();w3Sheet(k)}
    else if(x==='home'){wPraySet(k,{prayed:true,in_mosque:false});ov.remove();w3Sheet(k)}
    else if(x==='mosque'){wPraySet(k,{prayed:true,in_mosque:true});ov.remove();w3Sheet(k)}
    else if(x.indexOf('syes:')===0){var ky=x.slice(5),ry=pvPl(ky)||null;if(ry&&ry.prayed){wPrayClear(ky)}else{wPraySet(ky,{prayed:true,in_mosque:null});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x.indexOf('sno:')===0){var kz=x.slice(4),rz=pvPl(kz)||null;if(rz&&rz.prayed===false){wPrayClear(kz)}else{wPraySet(kz,{prayed:false,in_mosque:null})}ov.remove();w3Sheet(k)}
  }});
}
function w3Adhkar(g){
  const key=(AD&&AD[g])?g:(g==='sleep'?'masa':g);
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
/* ---- chain page + athkar session (per approved flow proposal) ---- */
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
const ANAME={sabah:'أذكار الصباح',masa:'أذكار المساء',sleep:'أذكار النوم',salah:'أذكار بعد الصلاة'};
function aItems(g){return (AD&&AD[ASET[g]])||[]}
function aLeft(g){const it=aItems(g);let n=0;for(let i=0;i<it.length;i++){if(pvAk(it[i][0])<it[i][2])n++}return n}
function aDone(g){return aItems(g).length>0&&aLeft(g)===0}
function _ad(){let done=0,tot=0;['sabah','masa','salah'].forEach(function(g){aItems(g).forEach(function(i){tot++;if(pvAk(i[0])>=i[2])done++})});return {done:done,tot:tot}}
function _q(){try{return quranState()}catch(e){return {n:0,t:4}}}
function _s(){try{return salawat()}catch(e){return {n:0,t:100}}}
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
function chainModel(){
  const n=nm();let nowSet=false;
  return CHN.map(function(c){
    const tm=nodeTime(c),mins=tm?hm(tm):null;
    let done;
    if(c.kind==='p'){const r=pvPl(c.id);done=!!(r&&r.prayed)}
    else done=aDone(c.id);
    let st='ahead';
    if(done)st='done';
    else if(mins!=null&&mins<=n){st=nowSet?'missed':'now';nowSet=true}
    return {id:c.id,kind:c.kind,label:c.label,time:tm,sub:nodeSub(c),state:st};
  });
}
window.lhChain=function(){const m=chainModel();return {nodes:m,done:m.filter(x=>x.state==='done').length,total:m.length}};

const CCSS=`
@media (min-width:700px){#w3ov>div.w3pn{max-width:420px}}

#worship .strip{direction:rtl}
#worship .strip .ch{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}
#w3x{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}
html[data-theme="light"] #worship .w3cn.done{opacity:1}
html[data-theme="light"] #worship .w3cn.done .nm,html[data-theme="light"] #worship .w3cn.done .tm{color:#6E5F57}

html[data-theme="light"] #worship .w3cn .tm{color:#6E5F57}
html[data-theme="light"] #worship .w3cn .nm{color:#241C19}
html[data-theme="light"] #worship .w3cn.done .nm{color:#8A7C74}
html[data-theme="light"] #worship .w3cn.done .tm{color:#8A7C74}
@media (min-width:700px){#worship .w3cn{max-width:640px;margin-inline:auto}}

#worship.w3 .w3pts{display:flex;align-items:center;gap:6px;margin:12px 0 10px;font-size:11.5px;color:var(--w3-mut)}
#worship.w3 .w3pts b{font-size:14px;color:var(--w3-num);font-weight:700}
#worship.w3 .w3chain{display:flex;flex-direction:column;gap:6px}
#worship.w3 .w3cn{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border-radius:14px;border:1px solid transparent;background:transparent;color:var(--w3-fg);font:inherit;text-align:right}
#worship.w3 .w3cn .nm{font-size:14px;font-weight:500;flex:1;min-width:0;color:var(--w3-fg)}
#worship.w3 .w3cn .tm{font-size:11.5px;color:var(--w3-mut);direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#worship.w3 .w3cn .ck{width:16px;height:16px;flex:none;color:var(--w3-red);display:flex;align-items:center;justify-content:center}
#worship.w3 .w3cn .dot{width:7px;height:7px;border-radius:50%;border:1.5px solid var(--w3-line2);flex:none}
#worship.w3 .w3cn.done{opacity:.55}
#worship.w3 .w3cn.done .nm{color:var(--w3-mut)}
#worship.w3 .w3cn.ahead .dot{background:transparent!important;border-color:var(--w3-line2);opacity:.45}
#worship.w3 .w3cn.missed .dot{background:var(--w3-red);border-color:var(--w3-red);opacity:1}
#worship.w3 .w3cn.missed .nm{color:var(--w3-fg)}
#worship.w3 .w3big{position:relative;overflow:hidden;border-radius:20px;border:1px solid #2a1c19;background:var(--card);padding:16px;margin:6px 0}
#worship.w3 .w3big .tag{position:absolute;top:10px;left:12px;font-size:10px;color:var(--w3-red);background:var(--w3-tagbg);border-radius:999px;padding:2px 9px}
#worship.w3 .w3big h3{margin:0;font-size:22px;font-weight:700}
#worship.w3 .w3big .sub{display:block;font-size:11.5px;color:var(--w3-mut);margin-top:4px}
#worship.w3 .w3big .row{display:flex;align-items:center;gap:8px;margin-top:14px}
#worship.w3 .w3big .go{flex:1;height:44px;border-radius:14px;border:0;background:linear-gradient(135deg,var(--flame),var(--sun));color:#fff;font-family:inherit;font-size:15px;font-weight:700}
#worship.w3 .w3big .cnt{height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--w3-line);background:transparent;color:var(--w3-mut);font-family:inherit;font-size:11.5px}
#w3sess .bar i.on{background:var(--w3-red);opacity:.45}
#w3sess .bar i.f{background:var(--w3-red);opacity:1}
#w3sess .endrow .back{color:var(--w3-mut)}
#w3save{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:10060;background:#2a1c19;border:1px solid #4a3a36;color:#c9bdb8;font-size:11.5px;padding:6px 14px;border-radius:999px;display:none;font-family:inherit}
#worship.w3 .w3big .tm{display:block;margin:0 0 3px;font-size:11.5px;color:var(--w3-mut);text-align:right;padding-inline-end:52px;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#w3sess .mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;position:relative;z-index:2}
#w3sess .mid .big{font-size:34px;font-family:'Alexandria',sans-serif;font-weight:700;line-height:1.4}
#w3sess .mid .sub{font-size:13.5px;color:rgba(250,244,238,.72)}
#w3sess .mid .pts{margin-top:10px;font-size:13px;padding:7px 18px;border-radius:999px;background:#2a1c19;border:1px solid #2a1c19;color:#FE9003}
#w3sess .glow{display:none}
#w3sess .foot{display:flex;flex-direction:column;align-items:center;gap:10px;position:relative;z-index:2;padding-bottom:2px}
#w3sess .nx{font-size:11.5px;color:var(--w3-mut);text-align:center}
#w3sess #w3ok{width:100%;height:46px;border-radius:14px;border:1px solid #3a2a26;background:transparent;color:var(--snow);font-family:inherit;font-size:14px}
@media (min-width:700px){
  #worship.w3 .w3chain{display:flex;flex-direction:column;gap:8px;max-width:600px;margin:0 auto}
  #worship.w3 .w3big{order:-1;width:100%}
  #worship.w3 .w3rail{display:flex;align-items:center;gap:0;margin:8px 0 16px}
  #worship.w3 .w3rail i{flex:1;height:1px;background:var(--w3-line);position:relative}
  #worship.w3 .w3rail b{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--w3-line2);background:transparent;flex:none;display:block}
  #worship.w3 .w3rail b.on{width:13px;height:13px;border-color:var(--w3-red)}
  #worship.w3 .w3rail b.done{background:var(--w3-red);border-color:var(--w3-red)}
}
@media (max-width:699px){#worship.w3 .w3rail{display:none}}
#w3sess{position:fixed;inset:0;z-index:10050;display:flex;flex-direction:column;background:var(--night);color:var(--snow);padding:calc(env(safe-area-inset-top) + 18px) 20px calc(16px + env(safe-area-inset-bottom))}
#w3sess .top{display:flex;align-items:flex-start;gap:10px}
#w3sess .top .tt{flex:1;text-align:center}
#w3sess .top .tt b{display:block;font-size:20px;font-weight:700}
#w3sess .top .tt span{display:block;font-size:11px;color:var(--mist);margin-top:3px}
#w3sess .top .x{width:38px;height:38px;border-radius:50%;border:1px solid #3a2a26;background:transparent;color:var(--mist);font-size:15px;font-family:inherit;flex:none;display:flex;align-items:center;justify-content:center}
#w3sess .top .clk{font-size:12px;color:var(--w3-mut);width:52px;padding-top:8px;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#w3sess .bar{display:flex;gap:5px;margin:14px 0 0}
#w3sess .bar i{flex:1;height:3px;border-radius:3px;background:#2a1c19}
#w3sess .bar i.f{background:linear-gradient(90deg,var(--crimson),var(--flame),var(--sun))}
#w3sess .w3bar{display:block;height:5px;border-radius:999px;background:rgba(255,255,255,.20);overflow:hidden;margin:12px 0 0}
#w3sess .w3bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#9C1112,#FD361B,#FE9003);transition:width .4s cubic-bezier(.05,.7,.1,1)}
#w3sess .tt .row2{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:3px}
#w3sess .tt .row2>span{display:block;font-size:11px;color:var(--mist);margin:0}
#w3sess .rst{width:30px;height:30px;padding:0;border-radius:999px;display:flex;align-items:center;justify-content:center;color:var(--w3-mut);background:transparent;border:1px solid rgba(255,255,255,.14);flex:none}
#w3sess .top .lft{width:52px;flex:none;display:flex;flex-direction:column;align-items:center;gap:7px}
#w3sess .top .lft .clk{width:auto;padding-top:2px;text-align:center}
#w3sess .rst.arm{color:var(--sun);border-color:rgba(254,144,3,.55)}
#w3sess .body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px;text-align:center;padding:0}
#w3sess .tcol{display:flex;flex-direction:column;align-items:center;gap:14px}
#w3sess .txt{font-family:'Noto Naskh Arabic',serif;font-size:28px;line-height:2.2;max-width:620px;font-weight:500;white-space:pre-line}
#w3sess .hint{font-size:11.5px;color:var(--mist)}
#w3sess .ring{margin-top:6px}
#w3sess .ring{position:relative;width:230px;height:230px;display:flex;align-items:center;justify-content:center}
#w3sess .ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
#w3sess .ring .in{display:flex;flex-direction:column;align-items:center;gap:2px}
#w3sess .ring .in b{font-size:56px;font-weight:700;line-height:1;color:var(--snow)}
#w3sess .ring .in span{font-size:11px;color:var(--mist)}
#w3sess[data-n="3"] .ring .in b{font-size:50px}
#w3sess .endrow{display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 2px 2px}
#w3sess .endrow span{font-size:11.5px;color:var(--mist)}
#w3sess[data-len="m"] .body,#w3sess[data-len="l"] .body,#w3sess[data-len="xl"] .body{justify-content:flex-start;gap:14px;padding:8px 0 6px}
#w3sess[data-len="m"] .txt{font-size:20px;line-height:1.95}
#w3sess[data-len="l"] .txt{font-size:17px;line-height:1.9}
#w3sess[data-len="xl"] .txt{font-size:16px;line-height:1.85}
#w3sess[data-len="m"] .ring .in b{font-size:46px}
#w3sess[data-len="l"] .ring .in b{font-size:38px}
#w3sess[data-len="xl"] .ring .in b{font-size:32px}
#w3sess[data-len="m"] .ring .in span,#w3sess[data-len="l"] .ring .in span,#w3sess[data-len="xl"] .ring .in span{font-size:10.5px}
#w3sess[data-len="l"] .hint,#w3sess[data-len="xl"] .hint{font-size:10.5px}
#w3sess .endrow b{font-size:12.5px;color:var(--sun);font-weight:600}
@media (min-width:700px) and (orientation:portrait){
  #w3sess .body{justify-content:space-evenly;gap:20px;padding:2vh 30px 3vh}
  #w3sess .txt{font-size:31px;line-height:2.1;max-width:620px}
  #w3sess .hint{font-size:12.5px}
  #w3sess .ring{width:440px;height:440px}
  #w3sess .ring .in b{font-size:112px}
  #w3sess[data-n="3"] .ring .in b{font-size:84px}
  #w3sess[data-len="m"] .txt{font-size:24px}
  #w3sess[data-len="l"] .txt{font-size:21px}
  #w3sess[data-len="xl"] .txt{font-size:19px}
  #w3sess[data-len="m"] .ring .in b{font-size:76px}
  #w3sess[data-len="l"] .ring .in b{font-size:62px}
  #w3sess[data-len="xl"] .ring .in b{font-size:54px}
  #w3sess .ring .in span{font-size:14px}
  #w3sess .bar{max-width:620px;margin:16px auto 0;width:100%}
  #worship.w3 .w3chain{max-width:720px}
}
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body{flex-direction:row;align-items:center;justify-content:center;gap:44px;padding:0 40px}
  #w3sess .tcol{align-items:flex-end;text-align:right;max-width:420px;min-width:300px}
  #w3sess .ring{margin-top:0;width:220px;height:220px}
  #w3sess .txt{font-size:25px;max-width:420px}
  #w3sess .ring .in b{font-size:52px}
  #w3sess[data-n="3"] .ring .in b{font-size:40px}
  #w3sess .bar{max-width:720px;margin:14px auto 0;width:100%}
  #w3sess[data-len="m"] .txt{font-size:19px;max-width:430px}
  #w3sess[data-len="l"] .txt{font-size:16px;max-width:430px}
  #w3sess[data-len="xl"] .txt{font-size:15px;max-width:430px}
  #w3sess[data-len="m"] .ring .in b{font-size:40px}
  #w3sess[data-len="l"] .ring .in b{font-size:34px}
  #w3sess[data-len="xl"] .ring .in b{font-size:30px}
}
@media (min-width:1000px) and (orientation:landscape){
  #w3sess .body{gap:70px}
  #w3sess .tcol{max-width:560px;min-width:420px}
  #w3sess .txt{font-size:31px;line-height:2.05;max-width:560px}
  #w3sess .hint{font-size:12.5px}
  #w3sess .ring{width:300px;height:300px}
  #w3sess .ring .in b{font-size:78px}
  #w3sess[data-n="3"] .ring .in b{font-size:58px}
  #w3sess .ring .in span{font-size:14px}
  #w3sess .bar{max-width:760px}
  #worship.w3 .w3chain{max-width:720px}
  #worship.w3 .w3big{padding:20px 22px}
}
#w3done{position:fixed;inset:0;z-index:10050;display:flex;flex-direction:column;background:var(--night);color:var(--snow);padding:calc(env(safe-area-inset-top) + 18px) 20px calc(18px + env(safe-area-inset-bottom));overflow:hidden}
#w3done .mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
#w3done .big{font-size:28px;font-weight:700}
#w3done .sub{font-size:12px;color:var(--w3-mut)}
#w3done .pts{font-size:12px;color:var(--w3-num);border:1px solid var(--w3-line);border-radius:999px;padding:5px 14px;margin-top:4px}
#w3done .glow{display:none}
#w3done .foot{position:relative;display:flex;align-items:center;gap:10px;padding:14px 0 0;border-top:1px solid var(--w3-line)}
#w3done .foot .nx{flex:1;font-size:12px;color:var(--w3-mut)}
#w3done .foot .nx b{display:block;font-size:14px;color:var(--w3-fg);margin-top:2px}
#w3done .foot button{height:42px;padding:0 20px;border-radius:14px;border:1px solid #3a2a26;background:transparent;color:var(--snow);font-family:inherit;font-size:13px}
/* ==== v38 warm reading surface, sunrise ring, encouragement ==== */
#w3sess{padding-left:22px;padding-right:22px}
#w3sess .body{padding:0 2px}
#w3sess .tcol{background:linear-gradient(180deg,#FCF7EF 0%,#F5EEE4 100%);color:#1E1512;border-radius:26px;padding:26px 22px 16px;max-width:100%;box-shadow:0 24px 60px rgba(0,0,0,.55)}
#w3sess .txt{font-family:'Alexandria',sans-serif;font-weight:300;color:#1E1512;font-size:21px;line-height:2.05;max-width:100%}
#w3sess .hint{color:rgba(30,21,18,.45);font-size:11px;margin-top:2px;transition:opacity .26s cubic-bezier(0.05,0.7,0.1,1.0)}
#w3sess .hint.enc{color:#9C1112;font-size:14px;font-weight:600}
#w3sess[data-len="m"] .txt{font-size:19px;line-height:2}
#w3sess[data-len="l"] .txt{font-size:17px;line-height:1.95}
#w3sess[data-len="xl"] .txt{font-size:16px;line-height:1.9}
#w3sess .ring:before{content:'';position:absolute;inset:-16%;border-radius:50%;background:radial-gradient(circle at 68% 30%,rgba(254,144,3,.20),rgba(253,54,27,.10) 46%,transparent 72%);pointer-events:none}
#w3sess .ring .in{position:relative;z-index:1}
#w3sess .ring .in b{color:var(--sun)}
#w3sess .ring .in span{color:rgba(255,255,255,.55)}
#w3sess .endrow{max-width:640px;margin:0 auto;width:100%;padding:12px 2px 2px}
#w3sess .endrow b{font-size:13px;letter-spacing:.2px}
#w3sess .mid .enc{font-family:'Alexandria',sans-serif;font-size:19px;font-weight:600;color:var(--sun);margin-top:2px}
#encToast{position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom));transform:translate(-50%,14px);z-index:10090;background:linear-gradient(135deg,#FD361B,#FE9003);color:#fff;font-family:'Alexandria',sans-serif;font-size:14px;font-weight:600;padding:10px 22px;border-radius:999px;opacity:0;pointer-events:none;box-shadow:0 14px 34px rgba(253,54,27,.35);transition:opacity .26s cubic-bezier(0.05,0.7,0.1,1.0),transform .26s cubic-bezier(0.05,0.7,0.1,1.0)}
#encToast.on{opacity:1;transform:translate(-50%,0)}
@media (min-width:700px) and (orientation:portrait){
  #w3sess .body{justify-content:center;gap:22px;padding:2vh 40px 3vh}
  #w3sess .tcol{padding:30px 30px 18px;max-width:640px}
  #w3sess .txt{font-size:22px;line-height:2.1;max-width:580px}
  #w3sess[data-len="m"] .txt{font-size:20px}
  #w3sess[data-len="l"] .txt{font-size:18px}
  #w3sess[data-len="xl"] .txt{font-size:17px}
  #w3sess .ring{width:300px;height:300px}
  #w3sess .ring .in b{font-size:72px}
  #w3sess[data-n="3"] .ring .in b{font-size:56px}
}
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body{flex-direction:row;align-items:center;justify-content:center;gap:40px;padding:0 40px}
  #w3sess .tcol{align-items:stretch;text-align:right;max-width:520px;padding:26px 26px 16px}
  #w3sess .txt{font-size:19px;line-height:1.95;max-width:460px}
  #w3sess[data-len="m"] .txt{font-size:17.5px}
  #w3sess[data-len="l"] .txt{font-size:16px}
  #w3sess[data-len="xl"] .txt{font-size:15px}
  #w3sess .ring{width:230px;height:230px;flex:none}
  #w3sess .ring .in b{font-size:58px}
  #w3sess[data-n="3"] .ring .in b{font-size:46px}
  #w3sess .endrow{max-width:900px}
}
@media (min-width:1000px) and (orientation:landscape){
  #w3sess .body{gap:64px}
  #w3sess .tcol{max-width:600px;padding:32px 32px 18px}
  #w3sess .txt{font-size:23px;line-height:2.1;max-width:530px}
  #w3sess[data-len="m"] .txt{font-size:20px}
  #w3sess[data-len="l"] .txt{font-size:18px}
  #w3sess[data-len="xl"] .txt{font-size:17px}
  #w3sess .ring{width:300px;height:300px}
  #w3sess .ring .in b{font-size:76px}
  #w3sess[data-n="3"] .ring .in b{font-size:58px}
}

/* ==== v39 warm field + glass chrome ==== */
#w3sess{background:radial-gradient(30% 24% at 102% -8%,rgba(254,144,3,.26),rgba(254,144,3,0) 70%),radial-gradient(38% 30% at 103% 104%,rgba(254,144,3,.55),rgba(254,144,3,0) 72%),radial-gradient(130% 105% at 104% 106%,#FD361B 0%,#9C1112 22%,#4A0607 54%,#0A0A0A 84%),#0A0A0A;padding-left:18px;padding-right:18px}
#w3sess .topglass,#w3sess .endbar{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 14px 40px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);border-radius:22px}
#w3sess .topglass{padding:12px 14px 14px;flex:none}
#w3sess .top{padding:0}
#w3sess .bar{margin:12px 0 0;gap:5px}
#w3sess .bar i{height:3px;border-radius:3px;background:rgba(255,255,255,.13)}
#w3sess .bar i.f{background:linear-gradient(90deg,#9C1112,#FD361B,#FE9003);opacity:.95}
#w3sess .bar i.on{background:#FE9003;box-shadow:0 0 10px rgba(254,144,3,.8);opacity:1}
#w3sess .body{padding:18px 0;gap:18px}
#w3sess .endbar{margin-top:auto;flex:none;padding:9px;display:flex;align-items:center;gap:8px}
#w3sess .endbar .back,#w3sess .endbar .next{flex:1;min-width:0;height:42px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:400;color:rgba(250,244,238,.80);background:transparent}
#w3sess .endbar .next{background:rgba(255,255,255,.10);color:#FAF4EE;font-weight:600}
#w3sess .endbar .pts{flex:none;height:42px;padding:0 16px;border-radius:16px;display:flex;align-items:center;font-size:12.5px;font-weight:600;color:#FE9003;background:rgba(254,144,3,.12);border:1px solid rgba(254,144,3,.30);box-shadow:inset 0 1px 0 rgba(255,255,255,.10)}
#w3sess .endbar .mut{flex:1;text-align:center;font-size:11.5px;color:rgba(250,244,238,.55)}
#w3sess .lftb{display:flex;gap:6px}
#w3sess .fsb{font-size:11px;font-weight:700;letter-spacing:.5px}
#w3sess .endbar2{margin-top:auto;flex:none}
#w3sess .strip{height:56px;border-radius:999px;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 14px 40px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:space-between;padding:0 12px}
#w3sess .strip .ch{font-size:16px;color:rgba(250,244,238,.35);flex:none;padding:0 2px}
#w3sess .strip .cwrap{flex:1;display:flex;align-items:center;justify-content:center}
#w3sess .strip .swipe{font-size:11.5px;color:rgba(250,244,238,.55)}
#w3sess .strip .swipe.enc{color:#FE9003;font-size:12.5px}
#w3sess .cnt{position:relative;width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center}
#w3sess .cnt svg{position:absolute;inset:0}
#w3sess .cnt b{position:relative;font-size:13px;font-weight:700;color:#FAF4EE;line-height:1}
#w3sess .cnt.don b{color:#FD361B;font-size:12px;animation:w3pop .45s cubic-bezier(.05,.7,.1,1)}
@keyframes w3pop{0%{transform:scale(.88)}60%{transform:scale(1.08)}100%{transform:scale(1)}}
#w3sess .fsp{position:absolute;bottom:88px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:2px;background:#171010;border:1px solid #3a2a26;border-radius:999px;padding:4px;z-index:5}
#w3sess .fsp button{width:44px;height:34px;border:0;background:transparent;color:#FAF4EE;font-family:inherit;font-size:15px;border-radius:999px}
#w3sess .fsp span{min-width:58px;text-align:center;font-size:12px;color:rgba(250,244,238,.55);border-right:1px solid #2b201d;border-left:1px solid #2b201d;height:34px;display:flex;align-items:center;justify-content:center}
#w3sess .txt{text-wrap:pretty}
@media (min-width:700px){
  #w3sess .topglass,#w3sess .endbar{max-width:940px;margin-left:auto;margin-right:auto;width:100%}
  #w3sess .topglass{padding:16px 20px 18px}
  #w3sess .endbar{padding:10px;margin-top:auto}
  #w3sess .endbar .back,#w3sess .endbar .next{height:46px;font-size:14px}
  #w3sess .endbar .pts{height:46px;font-size:13.5px}
}

/* ==== v40: structure fixes on the current look; the new surface waits for approval ==== */
#w3sess{background:var(--night)}
#w3sess .topglass,#w3sess .endbar{background:var(--card);border:1px solid #2a1c19;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
#w3sess .tcol{background:var(--card);border:1px solid #2a1c19;box-shadow:none;color:var(--snow);border-radius:20px;width:100%;flex:1 1 0;min-height:0;overflow-y:auto;display:flex;flex-direction:column;justify-content:center}
#w3sess .txt{font-family:'Noto Naskh Arabic',serif;font-weight:500;color:var(--snow);font-size:28px;line-height:2.2}
#w3sess[data-len="m"] .txt{font-size:20px;line-height:1.95}
#w3sess[data-len="l"] .txt{font-size:17px;line-height:1.9}
#w3sess[data-len="xl"] .txt{font-size:16px;line-height:1.85}
#w3sess .hint{color:var(--mist)}
#w3sess .ring:before{display:none}
#w3sess .ring{flex:none}
#w3sess .ring .in b{color:var(--snow)}
#w3sess .ring .in span{color:var(--mist)}
#w3sess .body{justify-content:flex-start}
#w3sess .bar i{height:4px;background:rgba(255,255,255,.20)}
#w3sess .bar i.f{background:linear-gradient(90deg,#9C1112,#FD361B,#FE9003);opacity:1}
#w3sess .bar i.on{background:#FE9003;box-shadow:0 0 10px rgba(254,144,3,.85);opacity:1}
#w3sess .endbar .back{color:var(--w3-mut)}
#w3sess .endbar .next{background:transparent;color:var(--sun);font-weight:600}
#w3sess .endbar .fin{flex:1;min-width:0;height:42px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--snow);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)}
@media (min-width:700px) and (orientation:portrait){#w3sess .txt{font-size:31px;line-height:2.1}}
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body{align-items:stretch}
  #w3sess .tcol{width:auto;max-width:520px;max-height:100%}
  #w3sess .txt{font-size:25px}
  #w3sess[data-len="m"] .txt{font-size:19px}
  #w3sess[data-len="l"] .txt{font-size:16px}
  #w3sess[data-len="xl"] .txt{font-size:15px}
}
@media (min-width:1000px) and (orientation:landscape){#w3sess .txt{font-size:31px;line-height:2.05}}

/* ==== v40.1 ring holds its place, finish-card buttons ==== */
#w3sess .ring,#w3sess[data-len="m"] .ring,#w3sess[data-len="l"] .ring,#w3sess[data-len="xl"] .ring{width:210px;height:210px}
#w3sess .foot{width:100%}
#w3sess .foot #w3more{width:100%;height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:var(--snow);font-family:inherit;font-size:14px;font-weight:600;margin-bottom:8px}
@media (min-width:700px) and (orientation:portrait){#w3sess .ring,#w3sess[data-len="m"] .ring,#w3sess[data-len="l"] .ring,#w3sess[data-len="xl"] .ring{width:270px;height:270px}}
@media (min-width:700px) and (orientation:landscape){#w3sess .ring,#w3sess[data-len="m"] .ring,#w3sess[data-len="l"] .ring,#w3sess[data-len="xl"] .ring{width:210px;height:210px}}

/* ==== v42: grid rows so the card can never push the ring ==== */
#w3sess .body{display:grid;grid-template-columns:1fr;grid-template-rows:1fr auto;align-content:stretch;justify-items:center;align-items:stretch;gap:18px;padding:18px 0;overflow:hidden}
#w3sess .tcol{height:100%;width:100%;min-height:0;overflow-y:auto;justify-content:flex-start}
@media (min-width:700px) and (orientation:portrait){#w3sess .body{padding:2vh 40px 3vh;gap:22px}}
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body{grid-template-columns:1fr auto;grid-template-rows:1fr;gap:40px;padding:0 40px;justify-items:stretch}
  #w3sess .tcol{justify-self:end;max-width:520px}
}
@media (min-width:1000px) and (orientation:landscape){#w3sess .body{gap:64px}#w3sess .tcol{max-width:600px}}

/* ==== v43: the simple version. warm field, paper card, clear type, obvious buttons ==== */
#w3sess{background:linear-gradient(180deg,#0F0A09 0%,#170E0C 46%,#201311 100%)}
#w3sess .topglass,#w3sess .endbar{background:#140D0B;border:1px solid #2a1c19;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
#w3sess .tcol{background:#F7F1E9;border:1px solid rgba(0,0,0,.05);color:#1E1512;box-shadow:0 18px 44px rgba(0,0,0,.42)}
#w3sess .txt{font-family:'Alexandria',sans-serif;font-weight:300;color:#1E1512;font-size:21px;line-height:2.05}
#w3sess[data-len="m"] .txt{font-size:19px;line-height:2}
#w3sess[data-len="l"] .txt{font-size:17px;line-height:1.95}
#w3sess[data-len="xl"] .txt{font-size:16px;line-height:1.9}
#w3sess .hint{color:rgba(30,21,18,.45)}
#w3sess .ring .in b{color:var(--sun)}
#w3sess .ring .in span{color:var(--mist)}
#w3sess .endbar .back,#w3sess .endbar .next{height:44px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:var(--snow);font-size:13px}
#w3sess .endbar .fin{height:44px;border-radius:16px;border:0;background:linear-gradient(135deg,#FD361B,#FE9003);color:#fff;font-size:13.5px;font-weight:700}
@media (min-width:700px) and (orientation:portrait){#w3sess .txt{font-size:22px;line-height:2.1}#w3sess[data-len="m"] .txt{font-size:20px}}
@media (min-width:700px) and (orientation:landscape){#w3sess .txt{font-size:19px;line-height:1.95}#w3sess[data-len="m"] .txt{font-size:17.5px}}
@media (min-width:1000px) and (orientation:landscape){#w3sess .txt{font-size:23px;line-height:2.1}#w3sess[data-len="m"] .txt{font-size:20px}#w3sess .endbar .back,#w3sess .endbar .next,#w3sess .endbar .fin{height:48px;font-size:14px}}

/* ==== v44: العبادات on the app's own theme, and a row that cannot push the counter ==== */
#w3sess{background:var(--night)}
#w3sess .body{grid-template-rows:minmax(0,1fr) auto}
#w3sess .topglass,#w3sess .endbar,#w3sess .tcol{background:linear-gradient(160deg,#1a100e,#120D0D);border:1px solid rgba(253,54,27,.16);border-radius:20px;box-shadow:0 0 28px rgba(253,54,27,.07),0 8px 22px rgba(10,10,10,.22)}
#w3sess .tcol{color:var(--snow)}
#w3sess .txt{color:var(--snow);font-family:'Alexandria',sans-serif;font-weight:400}
#w3sess .hint{color:var(--mist)}
#w3sess .ring .in b{color:var(--snow)}
#w3sess .ring .in span{color:var(--mist)}
#w3sess .endbar .back,#w3sess .endbar .next{background:transparent;border:1px solid #3a2a26;color:var(--snow)}
#w3sess .endbar .fin{background:linear-gradient(135deg,#FD361B,#FE9003);border:0;color:#fff}
/* ==== v80: light theme surfaces for the reader (was dark card + dark ink) ==== */
html[data-theme="light"] #w3sess{background:#F4F1EC}
html[data-theme="light"] #w3sess .topglass,html[data-theme="light"] #w3sess .endbar,html[data-theme="light"] #w3sess .tcol{background:linear-gradient(160deg,#FFFDFA,#F6EFE6);border-color:rgba(196,90,60,.18);box-shadow:0 10px 26px rgba(80,50,40,.10)}
html[data-theme="light"] #w3sess .tcol,html[data-theme="light"] #w3sess .txt{color:#1E1512}
html[data-theme="light"] #w3sess .top .tt b,html[data-theme="light"] #w3sess .ring .in b{color:#1E1512}
html[data-theme="light"] #w3sess .top .tt span,html[data-theme="light"] #w3sess .hint,html[data-theme="light"] #w3sess .ring .in span{color:#6E5F57}
html[data-theme="light"] #w3sess .top .x,html[data-theme="light"] #w3sess .rst{border-color:#E3D6C9;color:#4A3B35}
html[data-theme="light"] #w3sess .endbar .back,html[data-theme="light"] #w3sess .endbar .next{background:#fff;border-color:#E3D6C9;color:#241C19}
html[data-theme="light"] #w3sess .strip{background:#fff;border-color:#E3D6C9;box-shadow:0 8px 20px rgba(80,50,40,.10)}
html[data-theme="light"] #w3sess .w3bar{background:rgba(36,28,25,.14)}
html[data-theme="light"] #w3sess .cnt b{color:#241C19}
html[data-theme="light"] #w3sess .swipe{color:#6E5F57}
html[data-theme="light"] #w3sess .fsp{background:#fff;border-color:#E3D6C9;color:#241C19}

@media (min-width:700px) and (orientation:landscape){#w3sess .body{grid-template-columns:minmax(0,1fr) auto}}

/* ==== v45: the per-length body padding was moving the counter ==== */
#w3sess[data-len] .body{padding:18px 0;gap:18px}
@media (min-width:700px) and (orientation:portrait){#w3sess[data-len] .body{padding:2vh 40px 3vh;gap:22px}}
@media (min-width:700px) and (orientation:landscape){#w3sess[data-len] .body{padding:0 40px;gap:40px}}
@media (min-width:1000px) and (orientation:landscape){#w3sess[data-len] .body{gap:64px}}

/* ==== v46: one centred column, same as the rest of the app ==== */
#w3sess .body{max-width:620px;margin:0 auto;width:100%}
#w3sess .topglass,#w3sess .endbar{max-width:620px}
#w3sess .tcol{justify-content:center}
@media (min-width:700px) and (orientation:portrait){#w3sess .body{padding:2vh 0 3vh;gap:22px}}
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;gap:22px;padding:18px 0;justify-items:center}
  #w3sess .tcol{justify-self:center;width:100%;max-width:620px}
}
@media (min-width:1000px) and (orientation:landscape){
  #w3sess .body{gap:22px;padding:18px 0}
  #w3sess .tcol{max-width:620px}
  #w3sess .topglass,#w3sess .endbar{max-width:620px}
}

/* ==== v47: quran-capable font, more leading, card hugs, counter fixed ==== */
#w3sess .body{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:18px;padding:12px 0 18px}
#w3sess .tcol{flex:0 1 auto;height:auto;max-height:100%;min-height:0;overflow-y:auto;width:100%;padding:30px 24px 22px;justify-content:flex-start}
#w3sess .txt{font-family:'Noto Naskh Arabic',serif;font-weight:500;color:var(--snow);font-size:27px;line-height:2.2}
#w3sess[data-len="m"] .txt{font-size:20px;line-height:2.1}
#w3sess[data-len="l"] .txt{font-size:17px;line-height:2.05}
#w3sess[data-len="xl"] .txt{font-size:16px;line-height:2}
#w3sess .hint{font-family:'Alexandria',sans-serif}
#w3sess .ring .in b{font-family:'Noto Naskh Arabic',serif;font-weight:700}
#w3sess .ring .in span{font-family:'Noto Naskh Arabic',serif}
@media (min-width:700px) and (orientation:portrait){#w3sess .txt{font-size:22px;line-height:2.15}#w3sess[data-len="m"] .txt{font-size:20px}}
@media (min-width:700px) and (orientation:landscape){#w3sess .txt{font-size:19px;line-height:2.1}#w3sess[data-len="m"] .txt{font-size:17.5px}}
@media (min-width:1000px) and (orientation:landscape){#w3sess .txt{font-size:23px;line-height:2.15}#w3sess[data-len="m"] .txt{font-size:20px}}

/* ==== v48: scrollbars, clean card edges ==== */
#w3sess[data-len] .body{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;justify-items:center;align-items:center;gap:16px;padding:10px 0 14px;overflow:hidden}
#w3sess .tcol{justify-self:stretch;align-self:center;flex:none;height:auto;max-height:100%}
#w3sess .ring{justify-self:center;align-self:center;margin:0}
@media (min-width:700px) and (orientation:portrait){#w3sess[data-len] .body{padding:2vh 0;gap:20px}}
@media (min-width:700px) and (orientation:landscape){#w3sess[data-len] .body{padding:14px 0;gap:20px;align-items:start}#w3sess .tcol{align-self:start}}

#w3sess .tcol{scroll-padding-bottom:10px}
#w3sess .txt{padding-bottom:4px}
#w3sess[data-len="l"] .tcol,#w3sess[data-len="xl"] .tcol{align-self:stretch;max-height:100%}
*::-webkit-scrollbar{width:10px;height:10px}
*::-webkit-scrollbar-track{background:#0A0A0A}
*::-webkit-scrollbar-thumb{background:#2a1c19;border-radius:8px;border:2px solid #0A0A0A}
*{scrollbar-width:thin;scrollbar-color:#2a1c19 #0A0A0A}
html,body{scrollbar-color:#1a1210 #0A0A0A}
html::-webkit-scrollbar{width:12px;height:12px}
html::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:#0A0A0A}
html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:#2a1c19;border-radius:8px;border:2px solid #0A0A0A}
#w3sess[data-len] .ring .in b,#w3sess[data-n] .ring .in b{font-size:40px}
@media (min-width:1000px) and (max-width:1100px) and (orientation:landscape){#w3sess .body,#w3sess[data-len] .body{max-width:780px;padding:6px 0 10px;gap:12px}#w3sess .tcol{max-width:780px}}
/* ==== v59: one place that owns the ring size. The v44 block further up lists every
   data-len selector, so nothing later could beat it; these rules match that specificity
   and come last, so the ring is the same size on every dhikr at every width ==== */
#w3sess .ring,#w3sess[data-len] .ring{width:210px;height:210px}
@media (min-width:700px) and (orientation:portrait){#w3sess .ring,#w3sess[data-len] .ring{width:270px;height:270px}}
@media (min-width:700px) and (orientation:landscape){#w3sess .ring,#w3sess[data-len] .ring{width:210px;height:210px}}
@media (min-width:1000px) and (max-width:1100px) and (orientation:landscape){#w3sess .ring,#w3sess[data-len] .ring{width:230px;height:230px}}
@media (min-width:1100px) and (orientation:landscape){#w3sess .ring,#w3sess[data-len] .ring{width:270px;height:270px}}
/* ==== v60: at 1000-1100 landscape the text card, the ring and the buttons are one group, centred in the column, 28px apart ==== */
@media (min-width:1000px) and (max-width:1100px) and (orientation:landscape){
  #w3sess[data-len] .body{grid-template-rows:minmax(0,max-content) auto;align-content:center;gap:28px;padding:10px 0 14px}
  #w3sess[data-len] .tcol{align-self:stretch;max-height:none}
}

#w3sess .tcol{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 16px),transparent)}

/* v75: wide-screen reader layout (tablet landscape). phone rules untouched. */
@media (min-width:700px) and (orientation:landscape){
  #w3sess .body,#w3sess[data-len] .body{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;align-items:center;align-content:center;justify-items:center;gap:22px;padding:18px 0}
  #w3sess .tcol,#w3sess[data-len] .tcol{align-self:center;justify-self:center;width:100%;max-width:620px;max-height:none}
  #w3sess .endbar2{display:flex;justify-content:center;width:100%}
  #w3sess .strip{height:64px;max-width:620px;width:100%;padding:0 16px}
  #w3sess .cnt,#w3sess[data-len] .cnt{width:46px;height:46px}
  #w3sess .cnt svg{width:46px;height:46px}
  #w3sess .cnt b{font-size:15px}
  #w3sess .cnt.don b{font-size:14px}
  #w3sess .strip .ch{font-size:20px}
}
@media (min-width:1000px) and (orientation:landscape){
  #w3sess .strip{height:68px}
  #w3sess .cnt,#w3sess[data-len] .cnt{width:50px;height:50px}
  #w3sess .cnt svg{width:50px;height:50px}
  #w3sess .cnt b{font-size:16px}
}
`;
(function(){if(document.getElementById('w3css2'))return;const s=document.createElement('style');s.id='w3css2';s.textContent=CCSS;document.head.appendChild(s)})();

function paint(){
  const root=ensure(); if(!root)return;
  const now=nm();
  const greg=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  const hj=hijri();
  const model=chainModel();
  if(!window.__lhOK){root.innerHTML='<div class="w3date">'+(hj?hj+' &nbsp;|&nbsp; ':'')+greg+'</div><div class="w3pts"><span>حسنات النهارده</span><b>…</b></div><div class="w3chain"><div style="text-align:center;padding:28px;color:var(--w3-mut);font-size:15px">…</div></div>';return}
  const doneN=model.filter(function(x){return x.state==='done'}).length;
  const SU=typeof todaySunan==='function'?todaySunan():null;
  const sdone=sunDone(), soff=sunOff();
  const sunLbl=(SU&&SU.id==='silat_rahim')?'وصلتها':'عملتها';
  const ad=_ad(), q=_q(), s=_s();

  let rail='<div class="w3rail">';
  model.forEach(function(c,i){rail+='<b class="'+(c.state==='done'?'done':(c.state==='now'?'on':''))+'"></b>'+(i<model.length-1?'<i></i>':'')});
  rail+='</div>';

  let rows='',big='';
  model.forEach(function(c){
    if(c.state==='now'){
      if(c.kind==='a'){
        const left=aLeft(c.id);
        big='<div class="w3big" data-n="'+c.id+'" data-k="a"><span class="tag">الآن</span>'
          +(c.time?'<span class="tm">'+lt(c.time)+'</span>':'')
          +'<h3>'+c.label+'</h3><span class="sub">'+(left>=aItems(c.id).length?'لسه ما بدأتش':'باقي '+A(left)+' من '+A(aItems(c.id).length))+'</span>'
          +'<div class="row"><button type="button" class="go" data-go="'+c.id+'">ابدأ</button><span class="cnt">باقي '+A(left)+' من '+A(aItems(c.id).length)+'</span></div></div>';
      }else{
        big='<div class="w3big" data-n="'+c.id+'" data-k="p"><span class="tag">الآن</span>'
          +(c.time?'<span class="tm">'+lt(c.time)+'</span>':'')
          +'<h3>'+c.label+'</h3><span class="sub">لسه ما سجّلتهاش</span>'
          +'<div class="row"><button type="button" class="go" data-go="'+c.id+'">سجّل</button></div></div>';
      }
      return;
    }
    rows+='<button type="button" class="w3cn '+c.state+'" data-n="'+c.id+'" data-k="'+c.kind+'">'
      +(c.state==='done'?'<span class="ck">✓</span>':'<span class="dot"></span>')
      +'<span class="nm">'+c.label+'</span>'
      +(c.sub?'<span class="tm">'+c.sub+'</span>':(c.time?'<span class="tm">'+lt(c.time)+'</span>':''))
      +'</button>';
  });

  let sun='';
  if(SU){
    sun=soff
      ? '<div class="w3sun" style="text-align:center;padding:18px"><span style="font-size:12px;color:var(--w3-mut)">مش النهارده · السنة ترجع بكره إن شاء الله</span></div>'
      : '<div class="w3sun" id="w3sc">'
        +'<div class="w3hd2"><div class="tt"><b>'+SU.t+'</b><span>'+SU.w+'</span></div>'
        +(sdone?'<span class="w3chip on">تمّت ✓</span>':'<button class="w3chip" id="w3sd" type="button">'+sunLbl+'</button>')+'</div>'
        +'<p class="txt">«'+SU.x+'»</p>'
        +'<div class="meta"><span class="w3g">'+A(SU.g)+'</span><span class="w3s">'+A(SU.s)+'</span></div>'
        +'<div class="w3more" id="w3more" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid var(--w3-line);font-size:12px;line-height:1.9;color:var(--w3-mut)">'+A(SU.n?SU.n:'المصدر: '+SU.s)+'</div>'
        +'<div class="note"><span>تذكير واحد في اليوم</span><button class="gh2" id="w3so" type="button">مش النهارده</button></div></div>';
  }

  var rzDone=pvAk(RZID)>=1;
  var rzSec='<div class="w3sec"><h2>دعاء الرزق</h2><span class="ln"></span><span class="cnt">كل يوم</span></div>'
    +'<div class="w3sun" id="w3rz"><p class="txt" style="margin:0">«'+RZTEXT+'»</p>'
    +'<div class="note"><span>ذكر يومي</span>'
    +(rzDone?'<button class="w3chip on" id="w3rzb" type="button">تمّت ✓</button>':'<button class="gh2" id="w3rzb" type="button">قلته</button>')
    +'</div></div>';
  try{var plb=document.getElementById('plb');if(plb)plb.style.display='none'}catch(e){}
  root.innerHTML=
     '<div class="w3date">'+(hj?hj+' &nbsp;|&nbsp; ':'')+greg+'</div>'
    +'<div class="w3pts"><span>حسنات النهارده</span><b>'+A(doneN)+'</b>'+(model.length>0?'<span>من '+A(model.length)+'</span>':'')+'</div>'
    +rail
    +'<div class="w3chain">'+big+rows+'</div>'
    +(sun?'<div class="w3sec"><h2>سنة اليوم</h2><span class="ln"></span><span class="cnt">واحدة في المرة</span></div>'+sun:'')
    +rzSec
    +'<button class="w3rep" id="w3rep" type="button"><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-6M22 19H2"/></svg></span><span class="tx"><b>تقرير اليوم</b><span>'+A(doneN)+' من '+A(model.length)+' · '+A(ad.done)+' ذكر</span></span></button>';

  root.querySelectorAll('[data-go]').forEach(function(b){
    b.onclick=function(e){e.stopPropagation();const id=b.dataset.go;const c=CHN.find(function(x){return x.id===id});if(c&&c.kind==='a')w3Session(id);else w3Sheet(id)};
  });
  root.querySelectorAll('.w3cn').forEach(function(b){b.onclick=function(){const id=b.dataset.n;const c=CHN.find(function(x){return x.id===id});if(c&&c.kind==='a')w3Session(id);else w3Sheet(id)}});
  const bg=document.querySelector('#w3root .w3big');if(bg)bg.onclick=function(){const id=bg.dataset.n;const c=CHN.find(function(x){return x.id===id});if(c&&c.kind==='a')w3Session(id);else w3Sheet(id)};
  const sc=document.getElementById('w3sc');if(sc)sc.onclick=function(e){if(e.target.closest('button'))return;const m=document.getElementById('w3more');if(m)m.style.display=(m.style.display==='none'?'block':'none')};
  const rzb=document.getElementById('w3rzb');if(rzb)rzb.onclick=function(e){e.stopPropagation();var c0=pvAk(RZID)||0;wInc(RZID,c0>=1?-1:1,1);paint()};
  const sd=document.getElementById('w3sd');if(sd)sd.onclick=function(){ls.set('lhSunDone',today());if(navigator.vibrate)navigator.vibrate(30);paint()};
  const so=document.getElementById('w3so');if(so)so.onclick=function(){ls.set('lhSunOff',today());paint()};
  const rp=document.getElementById('w3rep');if(rp)rp.onclick=function(){
    const lines=[['حسنات النهارده',model.length>0?(A(doneN)+' من '+A(model.length)):A(doneN)],['الأذكار',A(ad.done)+' من '+A(ad.tot)],['الصلاة على النبي',s.t>0?(A(s.n)+' من '+A(s.t)):A(s.n)],['ورد القرآن',q.t>0?(A(q.n)+' من '+A(q.t)+' صفحة'):(A(q.n)+' صفحة')],['سنة اليوم',sdone?'تمّت':'لسه']];
    w3Panel('تقرير اليوم',lines.map(function(x){return '<div style="display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--w3-line);font-size:14px"><span style="color:var(--w3-mut)">'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join(''));
  };
}

/* ---- prayer node sheet ---- */
function prayName(k){var a=PR.find(function(p){return p[0]===k});if(a)return a[1];var b=(typeof EXTRA!=='undefined'?EXTRA:[]).find(function(p){return p[0]===k});return b?b[1]:k}
function setPrayed(k,mosque){
  const cur=pvPl(k)||{};
  if(!cur.prayed)wTog(k);
  const c2=pvPl(k)||{};
  if(!!c2.in_mosque!==!!mosque)wTog(k,true);
}
function w3Sheet(k){
  const t=T(),row=pvPl(k)||{},sun=(typeof SUN!=='undefined'&&SUN[k])||[];
  const known=!!pvPl(k), inM=row.in_mosque===true, done=!!row.prayed;
  const onTime=done&&row.in_mosque!=null, qada=done&&row.in_mosque==null, missed=known&&!done;
  const chip=(x,on,lbl,h)=>'<button type="button" class="w3chip'+(on?' on':'')+'" data-x="'+x+'" style="flex:1;height:'+h+'px;font-size:12px;padding:0 6px;white-space:nowrap;justify-content:center">'+lbl+'</button>';
  const html='<div style="font-size:12.5px;color:var(--w3-mut);margin-bottom:14px">'+(t[k]?lt(t[k]):'--')+'</div>'
    +'<div style="font-size:12px;color:var(--w3-mut);margin:0 0 8px">صليتها؟</div>'
    +(wLocked(k)?'<div style="display:flex;align-items:center;justify-content:space-between;padding:11px 13px;border-radius:14px;background:var(--w3-chip);border:1px solid var(--w3-panel-line,#3a2a26)"><span style="font-size:12.5px;color:var(--w3-mut)">لسه ما أذّنش</span><span style="font-size:12.5px;color:var(--sun)">'+(t[k]?lt(t[k]):'--')+'</span></div>':'<div style="display:flex;gap:6px">'+chip('ontime',onTime,'في وقتها',38)+chip('qada',qada,'قضيتها',38)+chip('miss',missed,'ما صليتهاش',38)+'</div>')
    +(done?'<div style="margin-top:14px"><div style="font-size:12px;color:var(--w3-mut);margin:0 0 8px">فين؟</div><div style="display:flex;gap:6px">'+chip('home',done&&!inM,'البيت',38)+chip('mosque',done&&inM,'المسجد',38)+'</div></div>':'')
    +(sun.length?'<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--w3-panel-line,#3a2a26)">'
      +'<div style="font-size:13px;margin:0 0 8px">السنة</div>'
      +sun.map(function(s){var sr=pvPl(s[0])||null,sd=!!(sr&&sr.prayed),sm=!!(sr&&sr.prayed===false);
        return '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">'
          +'<span style="font-size:11.5px;color:var(--w3-mut);width:72px;flex:none">'+String(s[1])+'</span>'
          +(wLocked(s[0])?'<span style="font-size:11.5px;color:var(--w3-mut)">لسه ما جاء وقتها</span>':chip('syes:'+s[0],sd,'صليتها',34)+chip('sno:'+s[0],sm,'ما صليتهاش',34))+'</div>'}).join('')
      +'</div>':'');
  const ov=panel('صلاة '+prayName(k),html);
  ov.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){
    const x=b.dataset.x;
    if(x==='ontime'){if(onTime){wPrayClear(k)}else{wPraySet(k,{prayed:true,in_mosque:false});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x==='qada'){if(qada){wPrayClear(k)}else{wPraySet(k,{prayed:true,in_mosque:null});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x==='miss'){if(missed){wPrayClear(k)}else{wMiss(k)}ov.remove();w3Sheet(k)}
    else if(x==='home'){wPraySet(k,{prayed:true,in_mosque:false});ov.remove();w3Sheet(k)}
    else if(x==='mosque'){wPraySet(k,{prayed:true,in_mosque:true});ov.remove();w3Sheet(k)}
    else if(x.indexOf('syes:')===0){var ky=x.slice(5),ry=pvPl(ky)||null;if(ry&&ry.prayed){wPrayClear(ky)}else{wPraySet(ky,{prayed:true,in_mosque:null});encToast(encPick('salah'))}ov.remove();w3Sheet(k)}
    else if(x.indexOf('sno:')===0){var kz=x.slice(4),rz=pvPl(kz)||null;if(rz&&rz.prayed===false){wPrayClear(kz)}else{wPraySet(kz,{prayed:false,in_mosque:null})}ov.remove();w3Sheet(k)}
  }});
}

/* ---- athkar session: one dhikr at a time, ring counter, tap anywhere ---- */
function wWid(t){const a=String(t==null?'':t);if(a.trim().split(/\s+/).length<2)return a;return a.replace(/(\S+)\s+(\S+)\s*$/,'$1\u00A0$2')}
function noTofu(t){return String(t==null?'':t).replace(/[\u06DD\u06DE\u06E9]/g,' ').replace(/[ \t]{2,}/g,' ').replace(/ +\n/g,'\n').trim()}
function w3Session(g){
  const items=aItems(g),title=ANAME[g]||'الأذكار';
  if(!items.length){
    panel(title,'<div style="text-align:center;padding:22px 6px;font-size:13px;color:var(--w3-mut);line-height:1.9">المجموعة دي مش محمّلة في المكتبة بعد.<br>مش هخترع نصوص.</div>');
    return;
  }
  let idx=-1;
  for(let i=0;i<items.length;i++){if(pvAk(items[i][0])<items[i][2]){idx=i;break}}
  const allDone=idx<0; if(allDone)idx=items.length;
  const ov=document.createElement('div');ov.id='w3sess';document.body.appendChild(ov);
  let _moved=false,_sy=0,_sx=0,_adv=0;
  ov.addEventListener('touchstart',function(e){const t=e.touches[0];_sy=t.clientY;_sx=t.clientX;_moved=false},{passive:true});
  ov.addEventListener('touchmove',function(e){const t=e.touches[0];if(Math.abs(t.clientY-_sy)>10||Math.abs(t.clientX-_sx)>10)_moved=true},{passive:true});
  ov.addEventListener('mousedown',function(e){_sy=e.clientY;_sx=e.clientX;_moved=false});
  ov.addEventListener('mousemove',function(e){if(e.buttons&&(Math.abs(e.clientY-_sy)>10||Math.abs(e.clientX-_sx)>10))_moved=true});
  let _tx=0,_ty=0;
  ov.addEventListener('touchstart',function(e){const t=e.touches[0];_tx=t.clientX;_ty=t.clientY},{passive:true});
  ov.addEventListener('touchend',function(e){const t=e.changedTouches[0];if(!t)return;const dx=t.clientX-_tx,dy=t.clientY-_ty;
    if(Math.abs(dx)>45&&Math.abs(dy)<55){_moved=true;clearTimeout(_adv);_adv=0;
      idx=Math.max(0,Math.min(items.length-1,idx+(dx<0?1:-1)));render()}},{passive:true});
  function close(){ov.remove();paint();try{window.dispatchEvent(new Event('resize'))}catch(e){}}
  function render(){
    if(idx>=items.length)return done();
    const it=items[idx],c=Math.max(0,Math.min(Math.round(pvAk(it[0])),it[2])),left=Math.max(0,it[2]-c);
    const pct=it[2]?c/it[2]:0,C3=2*Math.PI*15;
    const fsRaw=(function(){try{const v=ls.get('lhFs');return (typeof v==='number'&&v>=0.7&&v<=1.6)?v:1}catch(e){return 1}})();
    const tl=String(it[1]).length, fspx=Math.round((tl<=45?33:(tl<=140?28:26))*fsRaw);
    const clk=(function(){const d=new Date();let h=d.getHours()%12;if(!h)h=12;return h+':'+String(d.getMinutes()).padStart(2,'0')+' '+(d.getHours()<12?'ص':'م')})();
    const _n=it[1].length;ov.setAttribute('data-len',_n<=110?'s':(_n<=300?'m':(_n<=520?'l':'xl')));
    ov.setAttribute('data-n',String(left).length);
    const dn0=items.filter(function(x){return pvAk(x[0])>=x[2]}).length;
    const pos=idx+1, tot=items.length;
    ov.innerHTML='<div class="topglass"><div class="top"><button type="button" class="x" id="w3sx">×</button>'
      +'<div class="tt"><b>'+title+'</b><span class="row2"><span>الذكر '+A(pos)+' من '+A(tot)+'</span></span></div>'
      +'<span class="lft"><span class="clk">'+clk+'</span><span class="lftb"><button type="button" class="rst" id="w3rst" aria-label="من الأول">'+'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>'+'</button><button type="button" class="rst fsb" id="w3fs" aria-label="حجم الخط">Aa</button></span></span></div>'
      +'<div class="w3bar"><i style="width:'+(dn0/tot*100)+'%"></i></div></div>'
      +'<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="w3gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FD361B"/><stop offset="1" stop-color="#FE9003"/></linearGradient></defs></svg>'
      +'<div class="body"><div class="tcol"><div class="txt" style="font-size:'+fspx+'px">'+esc(wWid(it[1]))+'</div></div></div>'
      +'<div class="fsp" id="w3fsp"><button type="button" data-f="-1">أ−</button><span>'+(fsRaw>1.15?'كبير':(fsRaw<0.95?'صغير':'عادي'))+'</span><button type="button" data-f="1">أ+</button></div>'
      +'<div class="endbar2"><div class="strip"><span class="ch">›</span><span class="cwrap">'
      +(it[2]>1?('<span class="cnt'+(left>0?'':' don')+'"><svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="15" fill="none" stroke="#2a1c19" stroke-width="3.5"></circle><circle cx="20" cy="20" r="15" fill="none" stroke="'+(left>0?'url(#w3gr)':'#FD361B')+'" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="'+C3+'" stroke-dashoffset="'+(left>0?C3*(1-pct):0)+'" transform="rotate(-90 20 20)"></circle><b>'+(left>0?A(left):'تمّ')+'</b></span>'):'<span class="swipe">اسحب · اضغط في أي مكان</span>')
      +'</span><span class="ch">‹</span></div></div>';
    document.getElementById('w3sx').onclick=function(e){e.stopPropagation();close()};
    const rst=document.getElementById('w3rst');
    if(rst){let arm=0;rst.onclick=function(e){e.stopPropagation();
      if(!arm){arm=1;rst.classList.add('arm');
        rst._t=setTimeout(function(){arm=0;rst.classList.remove('arm')},3000);return}
      clearTimeout(rst._t);arm=0;clearTimeout(_adv);_adv=0;idx=0;render()}}
    const fsb=document.getElementById('w3fs'),fsp=document.getElementById('w3fsp');
    if(fsb&&fsp){fsb.onclick=function(e){e.stopPropagation();fsp.style.display=(fsp.style.display==='flex'?'none':'flex')};
      fsp.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(e){e.stopPropagation();
        const cur=(function(){try{const v=ls.get('lhFs');return (typeof v==='number'&&v>=0.7&&v<=1.6)?v:1}catch(err){return 1}})();
        const nv=Math.max(0.85,Math.min(1.4,Math.round((cur+(b.dataset.f==='1'?0.1:-0.1))*100)/100));
        ls.set('lhFs',nv);render();const f2=document.getElementById('w3fsp');if(f2)f2.style.display='flex'}})}
    ov.onclick=function(e){
      if(e.target.id==='w3sx')return;
      if(_adv)return;
      if(_moved){_moved=false;return}
      try{wInc(it[0],1,it[2])}catch(err){}
      const nc=Math.min(pvAk(it[0]),it[2]);
      if(nc>=it[2]){
        if(navigator.vibrate){try{navigator.vibrate(12)}catch(err){};setTimeout(function(){try{navigator.vibrate(12)}catch(err){}},120)}
        var ph=encPick('item'),hd=document.querySelector('#w3sess .swipe');
        if(ph&&hd){hd.textContent=ph;hd.className='hint enc'}
        idx++;clearTimeout(_adv);_adv=setTimeout(function(){_adv=0},400);render();
      }else render();
    };
  }
  function done(){
    ov.onclick=null;
    const t=T();
    const dn=items.filter(function(it){return pvAk(it[0])>=it[2]}).length, tot=items.length;
    const ad=(function(){try{return _ad()}catch(e){return {done:0,tot:0}}})();
    const dh=new Date();let hh=dh.getHours()%12;if(!hh)hh=12;
    const clkS=hh+':'+String(dh.getMinutes()).padStart(2,'0')+' '+(dh.getHours()<12?'ص':'م');
    const head='<div class="topglass"><div class="top"><button type="button" class="x" id="w3sx">×</button>'
      +'<div class="tt"><b>'+title+'</b><span class="row2"><span>الذكر '+A(Math.min(idx+1,tot))+' من '+A(tot)+'</span></span></div>'
      +'<span class="lft"><span class="clk">'+clkS+'</span></span></div></div>';
    if(dn<tot){
      const miss=tot-dn;
      ov.innerHTML=head+'<div class="mid"><div class="big">ناقص '+A(miss)+' من '+A(tot)+'</div>'
        +'<div class="sub">لسه فيه '+A(miss)+' ذكر ما وصلوش للعدد</div></div>'
        +'<div class="glow"></div>'
        +'<div class="foot"><div class="nx">تكمّل من اللي وقفت عنده</div><button type="button" id="w3more" style="width:100%;height:46px;border-radius:14px;border:1px solid #FD361B;background:#9C1112;color:#FCF7EF;font-family:inherit;font-size:14px;font-weight:700">كمّل</button><button type="button" id="w3ok">رجوع للسلسلة</button></div>';
      document.getElementById('w3more').onclick=function(e){e.stopPropagation();
        let k=0;for(let i=0;i<items.length;i++){if(pvAk(items[i][0])<items[i][2]){k=i;break}}idx=k;render()};
      document.getElementById('w3ok').onclick=function(e){e.stopPropagation();close()};
      const xs=document.getElementById('w3sx');if(xs)xs.onclick=function(e){e.stopPropagation();close()};
      return;
    }
    const next=CHN[CHN.findIndex(function(x){return x.id===g})+1];
    ov.innerHTML=head+'<div class="mid"><div class="big">تمّ بحمد الله</div>'
      +'<div class="enc">'+esc(encPick('set'))+'</div>'
      +'<div class="sub">خلّصت '+A(dn)+' من '+A(tot)+' ذكر</div>'
      +(ad.tot?'<div class="pts">الأذكار '+A(ad.done)+' من '+A(ad.tot)+'</div>':'')
      +'</div>'
      +'<div class="glow"></div>'
      +'<div class="foot"><div class="nx">'+(next?'الجاي · '+next.label+(t[next.id]?' · '+lt(t[next.id]):''):'السلسلة خلصت')+'</div><button type="button" id="w3ok">رجوع للسلسلة</button></div>';
    document.getElementById('w3ok').onclick=function(e){e.stopPropagation();close()};
    const xs2=document.getElementById('w3sx');if(xs2)xs2.onclick=function(e){e.stopPropagation();close()};
  }
  render();
}
window.w3Set=w3Session;
})();
