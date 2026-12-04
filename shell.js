/* Leithaus shell: 5 tabs (Today, Tasks, Habits, Work, Journal) + More page */
(function(){
const mk=(id,html)=>{const s=document.createElement('section');s.className='screen';s.id=id;s.innerHTML=html;$('main').appendChild(s);return s};
// Tasks screen
const tk=mk('tasks','<div class="hero"><small>المهام</small><h1 id="tkh1">كل شيء في قائمة واحدة</h1><p>اضغط على المهمة لإنهائها</p></div>');
const tsec=$('#tl').previousElementSibling;tk.append(tsec,$('#tl'));
// Habits screen
const hb=mk('habits','<div class="hero"><small>العادات</small><h1>عاداتك</h1><p>أي عادة تحافظ على السلسلة</p></div>');
if($('#hb')){const sec=$('#hba').closest('.sec');hb.append(sec,$('#hsum'),$('#hb'))}
else{hb.insertAdjacentHTML('beforeend','<div class="sec"><h2>العادات</h2><button class="add" id="hba">+ عادة</button></div><div id="hsum"></div><div id="hb"></div>');
 $('#hba').onclick=()=>sheet('عادة جديدة',CFG.habits.fields({}),async o=>{CFG.habits.clean(o);o.position=HB.length;await ins('habits',o);hLoad()})}
// Journal screen (step 4)
mk('journal','<div class="hero"><small>اليوميات</small><h1>يومية الليلة</h1><p>قيد البناء: الخطوة ٤ بعد التقويم والتذكيرات</p></div><div class="card"><b>جاهزة قريبا</b><span>بطاقة اليوم وأسئلة لماذا والصور. لم تُبنَ بعد.</span></div>');
// More screen: tiles on top
const tiles=[['worship','العبادة','الصلوات والقرآن والأذكار'],['content','المحتوى','الأفكار والمسودات'],['learn','نتعلم','كتب ودورات']];
const mt=document.createElement('div');mt.className='tiles';mt.innerHTML=tiles.map(t=>`<button class="tile" data-go="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('');
$('#more').prepend(mt);
// Work: shortcuts to content & learn
const wt=document.createElement('div');wt.className='tiles';wt.innerHTML=tiles.slice(1).map(t=>`<button class="tile" data-go="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('');
$('#work').prepend(wt);
// Today: More link + prayer block opens worship
const ml=document.createElement('button');ml.className='add';ml.style.cssText='display:block;width:100%;padding:12px;margin:14px 0 0';ml.textContent='المزيد ‹ العبادة · المحتوى · نتعلم · الفلوس';ml.dataset.go='more';$('#daily').appendChild(ml);
const open=id=>{go(id);if(id==='worship'&&window.wLoad)wLoad();if(id==='habits'&&window.hLoad)hLoad()};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){open(g.dataset.go);return}if(e.target.closest('#pr')&&!e.target.closest('button'))open('worship')});
// Daily news link (opens the Daily page, nothing loaded inside the app)
const DL='https://leithaus-instinct45.github.io/ld-x7q4k9/';
const dl=()=>`<a class="tile" href="${DL}" target="_blank" rel="noopener" style="display:block;text-decoration:none;grid-column:1/-1"><b>Leithaus Daily ‹</b><span>الأخبار اليومية، تفتح في صفحة منفصلة</span></a>`;
wt.insertAdjacentHTML('afterbegin',dl());
ml.insertAdjacentHTML('beforebegin','<div class="tiles" style="margin-top:14px">'+dl()+'</div>');
// Nav
const IC={daily:'<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4.5 10l2 1.5M19.5 10l-2 1.5M3 20h18"/>',tasks:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12l3 3 5-6"/>',habits:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',work:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',journal:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4z"/><path d="M8 4v13"/>'};
const N=[['daily','اليوم'],['tasks','المهام'],['habits','العادات'],['work','الشغل'],['journal','اليوميات']];
$('nav').innerHTML=N.map(n=>`<button data-s="${n[0]}"><svg viewBox="0 0 24 24">${IC[n[0]]}</svg>${n[1]}</button>`).join('');
$$('nav button').forEach(b=>b.onclick=()=>open(b.dataset.s));

// Desktop/tablet section rail (>=1000px): one nav, two groups
const RSCSS=`<style>
.railsec{display:none}
@media (min-width:1000px){
 #app{flex-direction:row!important}
 nav{width:248px!important;align-items:stretch!important;gap:4px!important;padding:calc(env(safe-area-inset-top) + 22px) 12px 22px!important;border-inline-end:0!important;border-inline-start:1px solid #eadfd6!important}
 nav>button{justify-content:flex-start!important;flex-direction:row!important;gap:10px!important;padding:12px 14px!important;text-align:start!important}
 nav>button svg{width:20px;height:20px;flex:none}
 .railsec{display:flex;flex-direction:column;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid #eadfd6}
 .railsec>b{font-size:11px;color:#9c8b78;font-weight:600;margin:0 4px 2px}
 .railsec button{display:block;width:100%;text-align:start;background:#fffdfa;border:1px solid #efe3d4;border-radius:14px;padding:10px 12px;font-family:inherit;cursor:pointer}
 .railsec button:hover{border-color:#f8d4a4;background:#fff6ea}
 .railsec button b{display:block;font-size:13.5px;color:#2a1c19;font-weight:800}
 .railsec button span{display:block;font-size:11px;color:#9c8b78;margin-top:2px;line-height:1.5}
 .railsec button.soon{opacity:.55;cursor:default}
 .railsec button#railset{margin-top:10px;background:#fff;border-color:#e6d7c6}
}
</style>`;
document.head.insertAdjacentHTML('beforeend',RSCSS);
const RS=[['worship','العبادة','الصلوات والقرآن والأذكار',0],['learn','نتعلم','كتب ودورات',0],['content','المحتوى','الأفكار والمسودات',0],['money','الفلوس','الدخل والمصروف',1],['notes','الملاحظات','كل اللي بتكتبه',1]];
const rs=document.createElement('div');rs.className='railsec';
rs.innerHTML='<b>الأقسام</b>'+RS.map(r=>r[3]
 ?`<button class="soon" data-soon="${r[0]}"><b>${r[1]}</b><span>${r[2]} · قريباً</span></button>`
 :`<button data-go="${r[0]}"><b>${r[1]}</b><span>${r[2]}</span></button>`).join('');
$('nav').appendChild(rs);
const rb=document.createElement('button');rb.id='railset';
rb.innerHTML='<b>الإعدادات</b><span>المظهر والحساب والخروج</span>';
rb.onclick=()=>{const b=[...document.querySelectorAll('button')].find(x=>/إعدادات والمظهر/.test(x.textContent)&&x.id!=='railset');if(b){b.click()}else{go('more')}};
rs.appendChild(rb);
document.addEventListener('click',e=>{const s2=e.target.closest('[data-soon]');if(s2){e.preventDefault();e.stopPropagation();toast('القسم ده هيتعمل بعد كده');return true}},true);


// Quiet page-level theme toggle, synced with the الإعدادات segmented control via lhTheme
const TCSS=`<style>
.ttoggle{position:absolute;top:14px;inset-inline-end:14px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.14);color:#fff;font-size:16px;line-height:1;display:grid;place-items:center;cursor:pointer;font-family:inherit;z-index:3;-webkit-tap-highlight-color:transparent}
html[data-theme=light] .ttoggle{border-color:#efe3d4;background:rgba(255,253,250,.9);color:#2a1c19}
.ttoggle:active{transform:scale(.94)}
</style>`;
document.head.insertAdjacentHTML('beforeend',TCSS);
const curT=()=>{const t=ls('lhTheme')||'auto';if(t==='light'||t==='dark')return t;return (window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark'};
const setT=t=>{try{ls('lhTheme',t)}catch(e){}document.documentElement.setAttribute('data-theme',t);try{if(typeof applyTheme==='function')applyTheme()}catch(e){}};
const paintT=()=>{const d=curT()==='dark';document.querySelectorAll('.ttoggle').forEach(b=>{b.textContent=d?'☀️':'🌙';b.title=d?'وضع النهار':'وضع الليل';b.setAttribute('aria-label',b.title)})};
const flipT=()=>{setT(curT()==='dark'?'light':'dark');paintT()};
const injT=()=>{document.querySelectorAll('.hero,.jhero').forEach(h=>{if(h.querySelector('.ttoggle'))return;if(getComputedStyle(h).position==='static')h.style.position='relative';const b=document.createElement('button');b.className='ttoggle';b.type='button';b.onclick=ev=>{ev.stopPropagation();flipT()};h.appendChild(b)});paintT()};
['click','touchend'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(injT,120),true));
if(typeof window.go==='function'){const og=window.go;window.go=function(){const r=og.apply(this,arguments);setTimeout(injT,80);return r}}
setTimeout(injT,300);setTimeout(injT,1200);

const start=ls('lhTab');
go(N.some(n=>n[0]===start)||['more','worship','content','learn'].includes(start)?start:'daily');
})();
