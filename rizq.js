/* Leithaus: دعاء الرزق — block on اليوم, once a morning, one completion action */
(function(){
const KEY='lhRzq';
const AYAT=[
'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۞',
'وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا ۞'
];
const DUA=[
'اللهم إن كان رزقي في السماء فأنزله،',
'وإن كان في الأرض فأخرجه،',
'وإن كان بعيداً فقربه،',
'وإن كان قريباً فيسره،',
'وإن كان قليلاً فكثره،',
'وإن كان كثيراً فبارك لي فيه.',
'اللهم ارزقني الحلال وبارك لي فيه،',
'وباعد بيني وبين الحرام كما باعدت بين المشرق والمغرب،',
'وارزقني من حيث أحتسب ومن حيث لا أحتسب،',
'يا رب العالمين.'
];
const SUP=[
'ربي إني مغلوب فانتصر',
'ربي إني لما أنزلت إلي من خير فقير',
'ربي لا تذرني فردا وأنت خير الوارثين',
'ربي إني مسني الضر وأنت أرحم الراحمين',
'ربي اجعلني مقيم الصلاة ومن ذريتي',
'ربنا وتقبل دعاء',
'ربي اشرح لي صدري ويسر لي امري',
'ربي إني ظلمت نفسي ظلما كثيرا فإن لم تغفر لي وترحمني لأكونن من الخاسرين',
'لا إله إلا أنت سبحانك إني كنت من الظالمين'
];
function td(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function done(){try{return localStorage.getItem(KEY)===td()}catch(e){return false}}
function css(){
 if(document.getElementById('rzqcss'))return;
 const s=document.createElement('style');s.id='rzqcss';
 s.textContent=''
 +'#rzq{grid-column:1/-1;max-width:680px;margin:14px auto 14px;background:var(--card);border:1px solid #241a17;border-radius:18px;padding:16px 16px 14px;overflow:hidden}'
 +'#rzq .rz-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 2px 12px}'
 +'#rzq .rz-h b{font-size:15px;font-weight:700;color:var(--warm,#f5e9e2)}'
 +'#rzq .rz-h span{font-size:11px;color:#c9a08f;background:rgba(253,54,27,.09);border:1px solid rgba(253,54,27,.28);border-radius:9px;padding:3px 8px;white-space:nowrap}'
 +'#rzq .rz-a{font-size:16.5px;line-height:2.15;color:var(--warm,#f5e9e2);margin:0 0 12px;padding:0 2px}'
 +'#rzq .rz-a p{margin:0 0 10px}'
 +'#rzq .rz-s{height:1px;background:#2a1e1a;margin:2px 0 12px}'
 +'#rzq .rz-d{font-size:14.5px;line-height:2.05;color:#e8d9d1;margin:0 0 14px}'
 +'#rzq .rz-d p{margin:0 0 7px}'
 +'#rzq .rz-d p:first-child{color:var(--warm,#f5e9e2)}'
 +'#rzq .rz-x{font-size:14px;line-height:2.05;color:#e8d9d1;margin:0 0 4px}'
 +'#rzq .rz-x p{margin:0 0 7px;padding-inline-start:18px;position:relative}'
 +'#rzq .rz-x p:before{content:"";position:absolute;inset-inline-start:4px;top:13px;width:5px;height:5px;border-radius:50%;background:rgba(254,144,3,.75)}'
 +'#rzq .rz-b{width:100%;margin-top:12px;border:0;border-radius:14px;padding:14px 16px;font:inherit;font-size:15px;font-weight:700;color:#1a0d0a;background:linear-gradient(90deg,#FD361B,#FE9003);transition:transform .18s cubic-bezier(0.05,0.7,0.1,1.0)}'
 +'#rzq .rz-b:active{transform:scale(.985)}'
 +'#rzq.gone{opacity:0;transform:translateY(-6px);transition:opacity .26s cubic-bezier(0.3,0,0.8,0.15),transform .26s cubic-bezier(0.3,0,0.8,0.15)}'
 +'html[data-theme="light"] #rzq{background:#fff;border-color:#ead9cf}'
 +'html[data-theme="light"] #rzq .rz-h b,html[data-theme="light"] #rzq .rz-a{color:#241C19}'
 +'html[data-theme="light"] #rzq .rz-d,html[data-theme="light"] #rzq .rz-x{color:#3a2b24}'
 +'html[data-theme="light"] #rzq .rz-d p:first-child{color:#241C19}'
 +'html[data-theme="light"] #rzq .rz-s{background:#f0e2d8}'
 +'html[data-theme="light"] #rzq .rz-h span{color:#9C1112;background:rgba(156,17,18,.06);border-color:rgba(156,17,18,.22)}'
 +'@media (min-width:1100px){html body #daily>#rzq{grid-row:3!important}html body #daily>#hala{grid-row:4!important}html body #daily>#dhk{grid-row:5!important}}';
 document.head.appendChild(s);
}
function el(){return document.getElementById('rzq')}
function build(){
 css();
 const d=document.createElement('div');d.id='rzq';
 d.innerHTML='<div class="rz-h"><b>دعاء الرزق</b><span>كل يوم الصبح</span></div>'
  +'<div class="rz-a">'+AYAT.map(x=>'<p>'+x+'</p>').join('')+'</div>'
  +'<div class="rz-s"></div>'
  +'<div class="rz-d">'+DUA.map(x=>'<p>'+x+'</p>').join('')+'</div>'
  +'<div class="rz-s"></div>'
  +'<div class="rz-x">'+SUP.map(x=>'<p>'+x+'</p>').join('')+'</div>'
  +'<button class="rz-b" type="button">خلصتهم</button>';
 d.querySelector('.rz-b').onclick=function(){
   try{localStorage.setItem(KEY,td())}catch(e){}
   if(navigator.vibrate)navigator.vibrate(24);
   d.classList.add('gone');
   setTimeout(function(){d.remove()},280);
 };
 return d;
}
function place(){
 const daily=document.getElementById('daily');if(!daily)return;
 const on=daily.classList.contains('on');
 if(done()||!on){const e=el();if(e)e.remove();return}
 let e=el();
 if(!e){e=build();put(daily,e);return}
 put(daily,e);
}
function anchorOf(daily){return document.getElementById('sky')||document.getElementById('sunarc')||daily.querySelector('.dhead')||daily.firstElementChild}
function put(daily,e){
 const a=anchorOf(daily);
 if(!a||a===e){if(!a)daily.appendChild(e);return}
 if(a.parentNode!==daily){daily.insertBefore(e,daily.firstElementChild);return}
 if(e.previousElementSibling!==a)daily.insertBefore(e,a.nextSibling);
}
function kick(){try{place()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kick);
document.addEventListener('visibilitychange',kick);
window.addEventListener('focus',kick);
window.addEventListener('pageshow',kick);
try{const og=window.go;if(typeof og==='function'){window.go=function(id){const r=og.apply(this,arguments);setTimeout(kick,120);return r}}}catch(e){}
try{new MutationObserver(function(){if(document.getElementById('daily')&&document.getElementById('daily').classList.contains('on'))kick()}).observe(document.documentElement,{childList:true,subtree:false});}catch(e){}
setTimeout(kick,300);
setTimeout(kick,1500);
window.lhRizq=kick;
})();
