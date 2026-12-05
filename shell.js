/* Leithaus shell v44: 4 tabs (اليوم · المهام والعادات · اليوميات · المزيد), card pages, capture + Inbox */
(function(){
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mk=(id,html)=>{const s=document.createElement('section');s.className='screen';s.id=id;s.innerHTML=html;$('main').appendChild(s);return s};
const SV={
tasks:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12l3 3 5-6"/>',
habits:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
work:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
worship:'<path d="M12 3v3M6 21V11a6 6 0 0112 0v10"/><path d="M10 21v-3.5a2 2 0 014 0V21"/>',
notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
gear:'<path d="M4 7h9M18.5 7H20M4 17h4M13.5 17H20"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="10.5" cy="17" r="2.2"/>',
inbox:'<path d="M3 12l3-7h12l3 7v6a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 12h5l1 2h6l1-2h5"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'
};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+SV[k]+'</svg>';
const dcard=(to,t,sub,ic)=>'<button class="dcard" type="button" data-open="'+to+'"><span class="dci">'+svg(ic||to)+'</span><b>'+t+'</b><span class="dcs">'+sub+'</span></button>';
const CSS=`
.cardgrid{display:grid;grid-template-columns:1fr;gap:11px;margin-top:4px}
.dcard{position:relative;background:var(--card);border:1px solid #241a17;border-radius:16px;padding:15px;min-height:118px;display:flex;flex-direction:column;align-items:flex-start;text-align:right;font-family:inherit;color:var(--snow);cursor:pointer;width:100%}
.dcard .dci{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;color:var(--sun);background:rgba(253,54,27,.10);border:1px solid rgba(253,54,27,.18);margin-bottom:11px}
.dcard .dci svg{width:18px;height:18px}
.dcard b{font-size:14px;font-weight:600;line-height:1.5}
.dcard .dcs{color:var(--mist);font-size:11.5px;margin-top:5px;line-height:1.6}
.dcard:active{transform:scale(.985)}
.captypes{display:flex;gap:7px;margin-top:10px}
.capt{flex:1;min-width:0;border:1px solid #3a2a26;background:#1d1512;color:#d9c9be;border-radius:11px;padding:9px 4px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
.capt:active{transform:scale(.97);border-color:rgba(253,54,27,.5);color:#FE7A2B}
html[data-theme=light] .capt{background:#fff;border-color:#e2d3c8;color:#4a3a34}

.dlink{display:block;margin-top:14px;color:var(--mist);font-size:12px;text-decoration:none;padding:10px 2px}
@media (min-width:700px){#th .cardgrid{grid-template-columns:1fr 1fr}#more .cardgrid{grid-template-columns:1fr 1fr}}
@media (min-width:1000px){#more .cardgrid{grid-template-columns:repeat(4,1fr)}}
/* اليوم */
.nxc{position:relative;background:linear-gradient(165deg,#1d1210,#161110);border:1px solid rgba(253,54,27,.26);border-radius:20px;padding:17px 18px;margin:0 0 12px}
.nxk{font-size:11px;color:var(--sun);font-weight:600}
.nxt{display:block;font-size:19px;font-weight:700;margin:8px 0 5px;line-height:1.45}
.nxm{color:var(--mist);font-size:12px}
.nxa{display:flex;gap:8px;margin-top:15px}
.nxa button{font-family:inherit;border-radius:12px;padding:10px 15px;font-size:12.5px;cursor:pointer}
.nxd{border:0;background:linear-gradient(135deg,#FD361B,#FE9003);color:#fff;font-weight:600}
.nxo{background:none;border:1px solid #3a2a26;color:var(--mist)}
.crow{display:flex;gap:8px;margin:0 0 16px}
.cchip{flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:var(--card);border:1px solid #241a17;border-radius:12px;padding:9px 10px;font-size:11.5px;color:#d9cdc6;font-family:inherit;text-align:right;cursor:pointer}
.cchip svg{width:15px;height:15px;flex:none;color:var(--sun);opacity:.9}
.cchip b{font-weight:600;color:var(--snow);white-space:nowrap}
.cchip span{color:var(--mist);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:460px){.cchip{padding:8px 9px;font-size:11px;gap:5px}.cchip svg{width:14px;height:14px}}
.cchip .dot{width:5px;height:5px;border-radius:50%;background:#FD361B;flex:none}
.cchip.c1{flex:1.6}
.cchip i.rem{font-style:normal;color:#7d6b63}
@media (max-width:460px){.cchip i.rem{display:none}.cchip.c1{flex:1.35}}
.tsec{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px}
.tsec h2{margin:0;font-size:15px}
.tall{background:none;border:0;color:var(--mist);font-family:inherit;font-size:11.5px;cursor:pointer}
/* الشغل */
.wwrap{display:grid;grid-template-columns:1fr;gap:14px;align-items:start;margin-top:2px}
#wgrid{max-width:none!important}
.wpanel{background:var(--card);border:1px solid #241a17;border-radius:16px;padding:14px 15px;display:none}
.wpanel h4{margin:0 0 10px;font-size:12px;color:var(--sun);font-weight:600}
.wpanel .it{display:flex;gap:9px;align-items:flex-start;padding:9px 0;border-top:1px solid #241a17;font-size:11.5px;color:#d9cdc6;line-height:1.6}
.wpanel .it:first-child{border-top:0;padding-top:0}
.wpanel .it i{width:6px;height:6px;border-radius:50%;background:#4a3a36;margin-top:6px;flex:none}
.wpanel .it.hot i{background:#FD361B;box-shadow:0 0 10px #FD361B}
.wpanel .mt{color:#7d6b63;font-size:10.5px;margin-top:3px;display:block}
.wpanel .wempty{color:var(--mist);font-size:12px}
@media (min-width:761px) and (max-width:999px){.wpanel{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;order:-1}.wpanel h4{grid-column:1/-1}.wpanel .it:nth-child(2){border-top:0;padding-top:0}}
@media (min-width:1000px){.wwrap{grid-template-columns:340px minmax(0,1fr)}.wpanel{display:block}}
@media (max-width:700px){#wgrid .wgg{grid-template-columns:1fr!important}}
/* الإضافة السريعة */
.capwrap{position:fixed;inset:0;background:rgba(0,0,0,.62);z-index:60;display:flex;align-items:flex-end;justify-content:center}
.cap{width:100%;max-width:560px;background:#120d0c;border:1px solid #3a2a26;border-bottom:0;border-radius:22px 22px 0 0;padding:16px 18px calc(env(safe-area-inset-bottom) + 20px);direction:rtl;max-height:92vh;overflow-y:auto}
.cap h3{margin:0 0 14px;font-size:16px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.cap h3 span{font-size:11px;color:var(--mist);font-weight:400;display:flex;align-items:center;gap:5px;white-space:nowrap}
.cap h3 span svg{width:14px;height:14px}
.cap input{width:100%;background:#161110;border:1px solid #3a2a26;color:#F6F0F0;border-radius:14px;padding:14px;font-family:inherit;font-size:14px;outline:none;box-sizing:border-box;margin:0}
.caprow{display:flex;gap:8px;margin-top:10px}
.caprow button{flex:1;border-radius:14px;padding:13px;font-family:inherit;font-size:13px;cursor:pointer}
.capmic{border:1px solid #3a2a26;background:none;color:var(--snow);display:flex;align-items:center;justify-content:center;gap:7px}
.capmic svg{width:17px;height:17px}
.capmic.rec{border-color:var(--flame);color:var(--sun)}
.capgo{border:0;background:linear-gradient(135deg,#FD361B,#FE9003);color:#fff;font-weight:600}
.capview{border:0;background:none;color:var(--mist);font-size:12px;padding:12px 0 0;font-family:inherit;cursor:pointer}
.capnote{color:var(--mist);font-size:11.5px;margin-top:12px;line-height:1.7}
.ibrow{display:flex;gap:8px;margin-top:10px}
.ibrow button{flex:1;border-radius:12px;padding:10px;font-family:inherit;font-size:12px;cursor:pointer}
html[data-theme=light] .nxc{background:linear-gradient(165deg,#fff,#fdf6f0)}
html[data-theme=light] .dcard{border-color:#eadfd6}
html[data-theme=light] .wpanel{border-color:#eadfd6}
html[data-theme=light] .cchip{border-color:#eadfd6}
html[data-theme=light] .cap{background:#FAF4EE;color:#1a1210;border-color:#eadfd6}
html[data-theme=light] .cap input{background:#fff;border-color:#e2d3c8;color:#1a1210}

/* six destinations: rail keeps 116px, items spread down the full height */
@media (min-width:700px){
 nav{justify-content:space-evenly!important;gap:0!important;padding-top:calc(env(safe-area-inset-top) + 14px)!important;padding-bottom:14px!important}
 nav button{padding:8px 0!important;flex:none!important}
}
nav button{font-size:9.5px;letter-spacing:0}
nav svg{width:21px;height:21px}
nav{padding-inline:4px}
`;
function css(){if(document.getElementById('v44css'))return;const s=document.createElement('style');s.id='v44css';s.textContent=CSS;document.head.appendChild(s)}

/* ---- screens ---- */
// المهام
const tk=mk('tasks','<div class="hero"><small>المهام</small><h1 id="tkh1">كل شيء في قائمة واحدة</h1><p>اضغط على المهمة لإنهائها</p></div>');
const tsecOld=$('#tl').previousElementSibling;tk.append(tsecOld,$('#tl'));
// العادات
const hb=mk('habits','<div class="hero"><small>العادات</small><h1>عاداتك</h1><p>أي عادة تحافظ على السلسلة</p></div>');
if($('#hb')){const sec=$('#hba').closest('.sec');hb.append(sec,$('#hsum'),$('#hb'))}
else{hb.insertAdjacentHTML('beforeend','<div class="sec"><h2>العادات</h2><button class="add" id="hba">+ عادة</button></div><div id="hsum"></div><div id="hb"></div>');
 $('#hba').onclick=()=>sheet('عادة جديدة',CFG.habits.fields({}),async o=>{CFG.habits.clean(o);o.position=HB.length;await ins('habits',o);hLoad()})}
// اليوميات
mk('journal','<div class="hero"><small>اليوميات</small><h1>يومية الليلة</h1><p>قيد البناء: الخطوة ٤ بعد التقويم والتذكيرات</p></div><div class="card"><b>جاهزة قريبا</b><span>بطاقة اليوم وأسئلة لماذا والصور. لم تُبنَ بعد.</span></div>');

// المزيد: انقل الفلوس والملاحظات والخروج لصفحاتهم، وبعدها ابني شبكة البطاقات
const more=$('#more');
const secMoney=$('#ma').closest('.sec'),msEl=$('#ms'),mlEl=$('#ml');
const cardNt=$('#nt').closest('.card'),h2Nt=cardNt.previousElementSibling,loEl=$('#lo');
const money=mk('money','<div class="hero"><small>الشغل</small><h1>الفلوس</h1><p>دخل ومصاريف الشهر، والمستحق.</p></div>');
money.append(secMoney,msEl,mlEl);
const notes=mk('notes','<div class="hero"><small>الملاحظات</small><h1>أفكارك</h1><p>كل اللي بتكتبه بيتحفظ في حسابك.</p></div>');
const oldN=document.createElement('div');oldN.hidden=true;oldN.append(h2Nt,cardNt);notes.append(oldN);
const setg=mk('settings','<div class="hero"><small>الإعدادات</small><h1>الإعدادات</h1><p>المظهر والحساب.</p></div><h2>المظهر</h2><div class="seg" id="tseg"></div>');
(function(){const box=setg.querySelector('#tseg');
 [['auto','تلقائي'],['light','نهار'],['dark','ليل']].forEach(([v,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;
  if((typeof TH==='function'?TH():'auto')===v)b.classList.add('on');
  b.onclick=()=>{ls.set('lhTheme',v);if(typeof applyTheme==='function')applyTheme();box.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on')};
  box.appendChild(b)})})();

(function(){
 const M=()=>String(ls.get('lhMethod')||'5');
 const T=()=>{try{const q=ls.get('lhQ');return q&&q.t?q.t:4}catch(e){return 4}};
 const row=(t,sub)=>{const d=document.createElement('div');d.className='srow';
   d.innerHTML='<div class="srt"><b>'+t+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</div><div class="srv"></div>';return d};
 const box=document.createElement('div');box.className='scard';
 // 1. حساب الصلاة
 const r1=row('حساب الصلاة','طريقة حساب المواقيت');const v1=r1.querySelector('.srv');
 [['5','مصر'],['4','أم القرى'],['3','رابطة العالم']].forEach(function(p){
   const b=document.createElement('button');b.type='button';b.className='sbtn'+(M()===p[0]?' on':'');b.textContent=p[1];
   b.onclick=function(){ls.set('lhMethod',p[0]);try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('lhPT')===0)localStorage.removeItem(k)})}catch(e){}
     v1.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
     if(typeof pfetch==='function')pfetch().then(function(){if(typeof paintToday==='function')paintToday()});
     if(typeof toast==='function')toast('اتغير حساب الصلاة')};
   v1.appendChild(b)});
 box.appendChild(r1);
 // 2. هدف الورد
 const r2=row('هدف الورد','كام صفحة في اليوم');const v2=r2.querySelector('.srv');
 const minus=document.createElement('button');minus.type='button';minus.className='sbtn';minus.textContent='−';
 const num=document.createElement('b');num.className='snum';num.textContent=String(T());
 const plus=document.createElement('button');plus.type='button';plus.className='sbtn';plus.textContent='+';
 const setT=function(n){n=Math.max(1,Math.min(60,n));num.textContent=String(n);
   try{const q=ls.get('lhQ')||{};q.t=n;q.d=q.d||today();ls.set('lhQ',q)}catch(e){}
   if(typeof paintToday==='function')paintToday();if(typeof toast==='function')toast('هدف الورد '+n+' صفحة')};
 minus.onclick=function(){setT(T()-1)};plus.onclick=function(){setT(T()+1)};
 v2.appendChild(minus);v2.appendChild(num);v2.appendChild(plus);
 box.appendChild(r2);
 // 3. النسخة الاحتياطية
 const r3=row('النسخة الاحتياطية','ملف بكل بيانات التطبيق على الجهاز');const v3=r3.querySelector('.srv');
 const bk=document.createElement('button');bk.type='button';bk.className='sbtn';bk.textContent='تنزيل';
 bk.onclick=function(){try{
   const out={at:new Date().toISOString(),theme:ls.get('lhTheme'),method:M(),quran:ls.get('lhQ'),salawat:ls.get('lhSW'),dhikr:ls.get('lhDZ'),raw:{}};
   Object.keys(localStorage).forEach(function(k){if(k.indexOf('lhPT')!==0)out.raw[k]=localStorage.getItem(k)});
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));
   a.download='leithaus-backup-'+today()+'.json';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
   if(typeof toast==='function')toast('اتنزلت النسخة')}catch(e){if(typeof toast==='function')toast('مقدرتش أعمل النسخة')}};
 v3.appendChild(bk);
 box.appendChild(r3);
 // 4. عن التطبيق
 const r4=row('عن التطبيق','Leithaus · نسخة الويب');const v4=r4.querySelector('.srv');
 const info=document.createElement('span');info.className='sinf';
 info.textContent=(matchMedia('(display-mode:standalone)').matches?'مثبت على الشاشة':'متصفح')+' · v1';
 v4.appendChild(info);
 box.appendChild(r4);
 setg.appendChild(box);
})();

setg.appendChild(loEl);
more.innerHTML='<div class="hero"><small>المزيد</small><h1>المزيد</h1><p>كل حاجة تانية، من مكان واحد.</p></div><div class="cardgrid">'
 +dcard('work','الشغل','العملاء، المحتوى، الفلوس، المواعيد')
 +dcard('worship','العبادة','الصلوات والقرآن والأذكار')
 +dcard('notes','الملاحظات','أفكارك ومسوداتك')
 +dcard('settings','الإعدادات','المظهر، الحساب، الخروج')+'</div>'
 +'<a class="dlink" href="https://leithaus-instinct45.github.io/ld-x7q4k9/" target="_blank" rel="noopener">Leithaus Daily ‹</a>';

/* ---- nav ---- */
const IC={daily:'<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4.5 10l2 1.5M19.5 10l-2 1.5M3 20h18"/>',tasks:SV.tasks,habits:SV.habits,worship:SV.worship,journal:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4z"/><path d="M8 4v13"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'};
const N=[['daily','اليوم'],['tasks','المهام'],['habits','العادات'],['worship','العبادات'],['journal','اليوميات'],['more','المزيد']];
const NB=t=>'<button data-s="'+t[0]+'" type="button"><span class="ico"><svg viewBox="0 0 24 24">'+IC[t[0]]+'</svg><i class="nb" data-k="'+t[0]+'"></i></span><span class="lb">'+t[1]+'</span></button>';
const NPLUS='<button id="navplus" type="button" aria-label="قول"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z"/><path d="M6 11a6 6 0 0 0 12 0"/><path d="M12 17v3"/></svg><span class="nplb">قول</span></button>';
$('nav').innerHTML='<div class="pl" id="plb"><i class="pld"></i><span id="plt">الصلاة الجاية</span></div><div class="navrow">'
 +N.slice(0,3).map(NB).join('')+NPLUS+N.slice(3).map(NB).join('')+'</div>';
const NAVCSS=`<style>
nav{flex-direction:column!important;padding:0!important;height:calc(116px + env(safe-area-inset-bottom))!important;padding-bottom:env(safe-area-inset-bottom)!important;justify-content:flex-start!important;gap:0!important}
nav .pl{display:flex;align-items:center;justify-content:center;gap:6px;height:26px;flex:none;font-size:11px;color:var(--mist);background:var(--night,#0A0A0A)!important;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.045)}
nav .pl .pld{width:6px;height:6px;border-radius:50%;background:#5d4f49;display:block}
nav .pl.soon{color:var(--lh-accent,#FD361B);border-bottom-color:rgba(253,54,27,.22);background:var(--night,#0A0A0A)!important}
nav .pl.soon .pld{background:var(--lh-accent,#FD361B);box-shadow:0 0 0 3px rgba(253,54,27,.18)}
nav .navrow{flex:1;display:flex;align-items:center;width:100%;max-width:1000px;margin:0 auto;padding:0 6px}
nav button[data-s]{flex:1 1 0!important;min-width:0;gap:5px!important;padding:4px 0 2px!important;border-radius:13px;font-size:10px!important;max-width:none!important}
nav button[data-s] .ico{position:relative;display:block;width:22px;height:22px}
nav button[data-s] .ico svg{width:22px;height:22px;display:block}
nav button[data-s] .lb{font-size:10px;line-height:1}
nav button[data-s].on{background:rgba(253,54,27,.11);color:var(--lh-accent,#FD361B)}
nav .nb{position:absolute;top:-6px;inset-inline-end:-15px;font-style:normal;font-size:9px;line-height:1;padding:3px 4px;border-radius:7px;white-space:nowrap;font-weight:600;display:none}
nav .nb.on{display:block}
nav .nb[data-k=tasks]{background:#FD361B;color:#fff}
nav .nb[data-k=worship]{display:none!important}
nav .nb[data-k=daily]{background:#1d1512;color:var(--lh-warm,#F6F0F0);border:1px solid #3a2a26}
nav button{min-height:44px}
#navplus{width:50px;height:50px;flex:none;margin:0 8px;border-radius:50%;border:0;background:var(--lh-accent,#FD361B);box-shadow:0 6px 18px rgba(253,54,27,.34);display:grid!important;place-items:center;cursor:pointer;padding:0;opacity:1!important;visibility:visible!important;transform:none!important;position:relative;z-index:2}
#navplus svg{width:18px;height:18px;margin-top:-6px}
#navplus .nplb{position:absolute;bottom:5px;left:0;right:0;text-align:center;font-size:8px;line-height:1;color:#fff;font-weight:600;letter-spacing:.2px}
@media (max-width:699px){#navplus{display:none}.fab{bottom:calc(env(safe-area-inset-bottom) + 130px)!important}}
@media (min-width:700px){
 nav{position:fixed!important;left:0;right:0;bottom:0!important;top:auto!important;width:100%!important;z-index:12}
 main{padding-bottom:calc(env(safe-area-inset-bottom) + 136px)!important}
 .fab{display:none!important}
}
@media (min-width:1000px){
 nav{height:80px!important}
 nav .pl{height:20px;font-size:10.5px}
 nav button[data-s] .ico,nav button[data-s] .ico svg{width:19px;height:19px}
 nav button[data-s] .lb{font-size:11px}
 #navplus{width:42px;height:42px}
 #navplus svg{width:19px;height:19px}
 main{padding-bottom:104px!important}
}
</style>`;
document.head.insertAdjacentHTML('beforeend',NAVCSS);
const nbNum=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const nbLeft=m=>m>=60?('باقي '+nbNum(Math.floor(m/60))+' س '+nbNum(m%60)+' د'):('باقي '+nbNum(m)+' د');
window.navPaint=function(o){o=o||{};
 const setB=(k,v)=>{const el=document.querySelector('nav .nb[data-k="'+k+'"]');if(!el)return;el.textContent=v||'';el.classList.toggle('on',!!v)};
 setB('tasks',o.overdue>0?nbNum(o.overdue):'');
 setB('worship',o.prayer&&o.prayer.time?o.prayer.time:'');
 setB('daily','');
 const pl=document.getElementById('plb'),plt=document.getElementById('plt');
 if(pl&&plt){const p=o.prayer;
  if(p&&p.time)plt.textContent='الصلاة الجاية · '+(p.name||'')+' '+p.time+(p.mins!=null?' · '+nbLeft(p.mins):'');
  else plt.textContent='الصلاة الجاية';
  pl.classList.toggle('soon',!!(p&&p.mins!=null&&p.mins<=15));}};
const scr=id=>{go(id);if(id==='worship'&&window.wLoad)wLoad();if(id==='habits'&&window.hLoad)hLoad();if(id==='inbox')paintInbox()};
$$('nav button[data-s]').forEach(b=>b.onclick=()=>scr(b.dataset.s));
const npb=document.getElementById('navplus');if(npb)npb.onclick=()=>{location.href='https://wa.me/16508702892'};
$$('[data-open]').forEach(b=>b.onclick=()=>scr(b.dataset.open));
// الشغل: البطاقة تفتح صفحة الشغل
// (المزيد → الشغل → البطاقات، والشغل فيه شبكة الأبواب)
const PARENT={content:'more',learn:'more',money:'more',notes:'more',settings:'more',inbox:'more',th:'tasks'};
if(typeof window.go==='function'){const og=window.go;window.go=function(id){const r=og.apply(this,arguments);const w=PARENT[id]||id;$$('nav button[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===w));return r}}

/* ---- capture + Inbox ---- */
function paintCount(){const el=document.getElementById('capc');if(!el)return;
 sel('inbox','handled=eq.false&select=id').then(r=>{el.innerHTML=svg('inbox')+' الوارد · '+AR(r.length)}).catch(()=>{})}
function capClose(){const w=document.getElementById('capwrap');if(w)w.remove()}
function capOpen(){
 if(document.getElementById('capwrap'))return;
 {const lg=document.getElementById('login');if(!S||(lg&&lg.getBoundingClientRect().width>0&&getComputedStyle(lg).display!=='none'))return}/* never open over the login screen */
 const w=document.createElement('div');w.className='capwrap';w.id='capwrap';
 w.innerHTML='<style>#capwrap .cap{position:relative}#capwrap .cap h3{padding-left:58px;min-height:44px}#capwrap .capx{position:absolute;top:12px;left:14px;width:44px;height:44px;border-radius:999px;border:1px solid #3a2a26;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer}#capwrap #capin.need{border-color:var(--lh-crimson,#9C1112);box-shadow:0 0 0 3px rgba(156,17,18,.35);transition:box-shadow .26s cubic-bezier(0.05,0.7,0.1,1.0)}#capwrap .capt:active{transform:scale(.96)}</style><div class="cap"><button class="capx" type="button" id="capx" aria-label="إغلاق">×</button><h3>إضافة سريعة <span id="capc">'+svg('inbox')+' الوارد</span></h3>'
  +'<input id="capin" placeholder="اكتب هنا… وبعدها اختار نوعها" autocomplete="off" enterkeyhint="done">'
  +'<div class="captypes">'
  +'<button class="capt" type="button" data-t="task">مهمة</button>'
  +'<button class="capt" type="button" data-t="note">ملاحظة</button>'
  +'<button class="capt" type="button" data-t="habit">عادة</button>'
  +'<button class="capt" type="button" data-t="money">مصروف</button>'
  +'</div>'
  +'<div class="caprow"><button class="capmic" type="button" id="capmic">'+svg('mic')+' فويس</button><button class="capgo" type="button" id="capsave">حفظ في الوارد</button></div>'
  +'<button class="capview" type="button" id="capview">شوف الوارد ›</button>'
  +'<div class="capnote">من غير نوع، بتنزل في الوارد الأول وتتصنّف بعدين.</div></div>';
 document.body.appendChild(w);
 w.addEventListener('click',e=>{if(e.target===w)capClose()});
 const inp=document.getElementById('capin');setTimeout(()=>{try{inp.focus()}catch(e){}},60);
 const numOf=t=>{const s=String(t).replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[\u066B,\u066C]/g,'.');const m=s.match(/\d+(?:\.\d+)?/);return m?Number(m[0]):0};
 const saveTo=async type=>{
  const t=inp.value.trim();if(!t){inp.focus();inp.classList.add('need');setTimeout(()=>inp.classList.remove('need'),1400);toast('اكتب الأول وبعدها اختار النوع');return}
  const bt=document.getElementById('capsave');if(bt)bt.disabled=true;
  try{
   if(type==='task'){await ins('tasks',{title:t,area:'life'});toast('بقت مهمة');if(window.paintToday)window.paintToday();if(window.dTasks)dTasks()}
   else if(type==='note'){await ins('notes',{title:'',body:t,updated_at:new Date().toISOString()});toast('اتحفظت في الملاحظات');if(window.notesReload)window.notesReload()}
   else if(type==='habit'){const pos=(typeof HB!=='undefined'&&HB)?HB.length:0;await ins('habits',{name:t,kind:'check',target:1,active:true,archived:false,position:pos});toast('بقت عادة');if(window.hLoad)hLoad()}
   else if(type==='money'){const amt=numOf(t);const lab=t.replace(/[\u0660-\u0669\d.,\u066B\u066C]+/g,'').trim()||t;await ins('money_entries',{kind:'expense',amount:amt,label:lab,entry_date:new Date().toISOString().slice(0,10)});toast(amt?('اتسجل مصروف '+amt):'اتسجل مصروف من غير مبلغ')}
   else{await ins('inbox',{body:t});toast('اتحفظ في الوارد')}
   capClose();paintCount();
  }catch(e){if(bt)bt.disabled=false;toast(e.message,1)}
 };
 $$('#capwrap .capt').forEach(b=>b.onclick=()=>saveTo(b.dataset.t));
 document.getElementById('capsave').onclick=()=>saveTo('inbox');
 document.getElementById('capx').onclick=()=>capClose();
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveTo('inbox')}});
 document.getElementById('capview').onclick=()=>{capClose();scr('inbox')};
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const mic=document.getElementById('capmic');
 if(SR){let base='';const r=new SR();r.lang='ar-EG';r.interimResults=true;r.continuous=false;
  r.onresult=ev=>{let s2='';for(let i=0;i<ev.results.length;i++)s2+=ev.results[i][0].transcript;inp.value=(base+' '+s2).trim()};
  r.onerror=()=>{mic.classList.remove('rec');toast('المايك مش راضي يسمع',1)};
  r.onend=()=>mic.classList.remove('rec');
  mic.onclick=()=>{if(mic.classList.contains('rec')){try{r.stop()}catch(e){}return}base=inp.value;try{r.start();mic.classList.add('rec')}catch(e){toast('المايك مش متاح',1)}};
 }else{mic.onclick=()=>toast('الفويس مش متاح على المتصفح ده، اكتبها وخلاص',1)}
 paintCount();
}
async function paintInbox(){
 if(!document.getElementById('inbox'))mk('inbox','<div class="hero"><small>الوارد</small><h1>الوارد</h1><p>كل حاجة اتسجلت بسرعة، مستنية تتصنّف.</p></div><div id="ibl"></div>');
 const el=$('#ibl');if(!el)return;
 let r=[];try{r=await sel('inbox','handled=eq.false&select=*&order=created_at.desc&limit=60')}
 catch(e){el.innerHTML='<div class="card"><span>مش قادر أجيب الوارد دلوقتي.</span></div>';return}
 el.innerHTML=r.length?r.map(x=>'<div class="card"><b>'+esc(x.body)+'</b><span>'+(x.created_at?new Date(x.created_at).toLocaleDateString('ar-EG',{day:'numeric',month:'long'}):'')+'</span><div class="ibrow"><button class="capgo" type="button" data-t="'+x.id+'">حوّلها لمهمة</button><button class="capmic" type="button" data-x="'+x.id+'">امسح</button></div></div>').join(''):'<div class="card"><span>الوارد فاضي.</span></div>';
 $$('#ibl [data-t]').forEach(b=>b.onclick=async()=>{const it=r.find(x=>x.id===b.dataset.t);if(!it)return;
  try{await ins('tasks',{title:it.body,area:'life'});await upd('inbox',it.id,{handled:true});toast('بقت مهمة');paintInbox();paintCount();if(window.dTasks)dTasks();if(window.paintToday)window.paintToday()}catch(e){toast(e.message,1)}});
 $$('#ibl [data-x]').forEach(b=>b.onclick=async()=>{try{await del('inbox',b.dataset.x);paintInbox();paintCount()}catch(e){toast(e.message,1)}});
}
const fab=document.getElementById('fab');if(fab)fab.onclick=capOpen;

/* ---- theme toggle (quiet, synced with الإعدادات) ---- */
const TCSS=`<style>
.ttoggle{position:absolute;bottom:14px;inset-inline-end:14px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.14);color:#fff;font-size:16px;line-height:1;display:grid;place-items:center;cursor:pointer;font-family:inherit;z-index:3;-webkit-tap-highlight-color:transparent}
html[data-theme=light] .ttoggle{border-color:#efe3d4;background:rgba(255,253,250,.9);color:#2a1c19}
#work .wgh{position:relative}#work .wgh .ttoggle{inset-inline-end:auto;left:0;bottom:auto;top:50%;margin-top:-18px}
.ttoggle:active{transform:scale(.94)}
</style>`;
document.head.insertAdjacentHTML('beforeend',TCSS);
const modeT=()=>{const t=ls('lhTheme');return (t==='light'||t==='dark'||t==='auto')?t:'auto'};const sunMode=()=>{try{const d=new Date();const k='lhPT'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const T=JSON.parse(localStorage.getItem(k)||'null');if(!T)return null;const m=v=>{if(!v)return null;const a=String(v).slice(0,5).split(':');const h=parseInt(a[0],10),mm=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+mm};const r=m(T.Sunrise),g=m(T.Maghrib);if(r==null||g==null)return null;const nm=d.getHours()*60+d.getMinutes();return (nm>=r&&nm<g)?'light':'dark'}catch(e){return null}};const curT=()=>{const m=modeT();if(m==='light'||m==='dark')return m;const s=sunMode();return s||((window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark')};
const setT=t=>{try{ls('lhTheme',t)}catch(e){}document.documentElement.setAttribute('data-theme',t);try{if(typeof applyTheme==='function')applyTheme()}catch(e){}};
const paintT=()=>{const m=modeT(),d=curT()==='dark';document.querySelectorAll('.ttoggle').forEach(b=>{b.textContent=m==='auto'?(d?'🌙':'☀️'):(m==='light'?'☀️':'🌙');b.title=m==='auto'?('أوتوماتيك · '+(d?'دارك':'لايت')):(m==='light'?'لايت':'دارك');b.setAttribute('aria-label',b.title)})};
const flipT=()=>{const m=modeT();const next=m==='auto'?'light':(m==='light'?'dark':'auto');try{ls('lhTheme',next)}catch(e){}document.documentElement.setAttribute('data-theme',curT());try{if(typeof applyTheme==='function')applyTheme()}catch(e){}paintT()};
const injT=()=>{document.querySelectorAll('.hero,.jhero,#work .wgh').forEach(h=>{if(h.querySelector('.ttoggle'))return;if(getComputedStyle(h).position==='static')h.style.position='relative';const b=document.createElement('button');b.className='ttoggle';b.type='button';b.onclick=ev=>{ev.stopPropagation();flipT()};h.appendChild(b)});paintT()};
['click','touchend'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(injT,120),true));
if(typeof window.go==='function'){const og2=window.go;window.go=function(){const r=og2.apply(this,arguments);setTimeout(injT,80);return r}}
setTimeout(injT,300);setTimeout(injT,1200);
setInterval(()=>{if(modeT()!=='auto')return;const t=curT();if(document.documentElement.getAttribute('data-theme')!==t){document.documentElement.setAttribute('data-theme',t);try{if(typeof applyTheme==='function')applyTheme()}catch(e){}}paintT()},60000);
css();

const start=ls('lhTab');
const known=['daily','tasks','habits','worship','journal','more','content','learn','money','notes','settings','inbox'];
scr(known.includes(start)?start:'daily');

/* the quick-add sheet never outlives a page change or a sign-out */
try{const _go0=go;go=function(){capClose();return _go0.apply(this,arguments)}}catch(e){}
try{const _sl0=showLogin;showLogin=function(){capClose();return _sl0.apply(this,arguments)}}catch(e){}
})();
