/* Leithaus theme3: one shared round check, Leithaus Daily colour logic, gentle life. CSS only + a tiny count-up. */
(function(){
var css = `
html{--lh-ck-ring:rgba(246,240,240,.40);--lh-ck-ring-h:rgba(246,240,240,.7);--lh-glow-a:rgba(253,54,27,.07);--lh-card-a:#1a100e;--lh-card-b:#120D0D;--lh-card-line:rgba(253,54,27,.16);--lh-lab:#FE9003}
html[data-theme=light]{--lh-ck-ring:#9b8f89;--lh-ck-ring-h:#6e6e6e;--lh-glow-a:rgba(156,17,18,.05);--lh-card-a:#FFFFFF;--lh-card-b:#FBF7F6;--lh-card-line:rgba(156,17,18,.14);--lh-lab:#9C1112}
/* ---- one check: ring, crimson fill + tick draw, 44px target ---- */
html body .chk.chk.chk.chk,html body .hchk.hchk.hchk.hchk,html body .pf.pf.pf.pf{position:relative!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;flex:none!important;padding:0!important;margin:0!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;font-size:0!important;color:transparent!important;line-height:0!important;cursor:pointer;-webkit-tap-highlight-color:transparent;display:inline-block!important;overflow:visible!important;opacity:1!important}
html body .chk.chk.chk.chk::before,html body .hchk.hchk.hchk.hchk::before,html body .pf.pf.pf.pf::before{content:"";position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;box-sizing:border-box;border:1.5px solid var(--lh-ck-ring);background:transparent;transition:background-color 200ms cubic-bezier(.05,.7,.1,1),border-color 200ms cubic-bezier(.05,.7,.1,1),transform 160ms cubic-bezier(.05,.7,.1,1)}
html body .chk.chk.chk.chk::after,html body .hchk.hchk.hchk.hchk::after,html body .pf.pf.pf.pf::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:13px;margin:-9px 0 0 -3px;box-sizing:border-box;border:solid #F6F0F0;border-width:0 2.5px 2.5px 0;border-radius:1px;transform:rotate(45deg) scale(.3);opacity:0;transition:transform 220ms cubic-bezier(.05,.7,.1,1),opacity 140ms cubic-bezier(.05,.7,.1,1)}
html body .chk.chk.chk.chk:active::before,html body .hchk.hchk.hchk.hchk:active::before,html body .pf.pf.pf.pf:active::before{transform:scale(.9);border-color:var(--lh-ck-ring-h)}
html body .done .chk.chk.chk.chk::before,html body .chk.chk.chk.chk.on::before,html body .done .hchk.hchk.hchk.hchk::before,html body .done .pf.pf.pf.pf::before,html body .hchk.hchk.hchk.hchk.on::before,html body .pf.pf.pf.pf.on::before{background:#9C1112;border-color:#9C1112}
html body .done .chk.chk.chk.chk::after,html body .chk.chk.chk.chk.on::after,html body .done .hchk.hchk.hchk.hchk::after,html body .done .pf.pf.pf.pf::after,html body .hchk.hchk.hchk.hchk.on::after,html body .pf.pf.pf.pf.on::after{opacity:1;transform:rotate(45deg) scale(1)}
html body #daily .trow .bx.bx.bx,html body .dsub .srow .bx.bx.bx{width:26px!important;height:26px!important;border-radius:50%!important;border:1.5px solid var(--lh-ck-ring)!important;background:transparent!important;color:transparent!important;font-size:0!important;position:relative;transition:background-color 200ms cubic-bezier(.05,.7,.1,1),border-color 200ms cubic-bezier(.05,.7,.1,1)}
html body #daily .trow .bx.bx.bx::after,html body .dsub .srow .bx.bx.bx::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:11px;margin:-7px 0 0 -3px;border:solid #F6F0F0;border-width:0 2px 2px 0;transform:rotate(45deg) scale(.3);opacity:0;transition:transform 220ms cubic-bezier(.05,.7,.1,1),opacity 140ms cubic-bezier(.05,.7,.1,1)}
html body .dsub .srow.on .bx.bx.bx,html body #daily .trow.done .bx.bx.bx{background:#9C1112!important;border-color:#9C1112!important}
html body .dsub .srow.on .bx.bx.bx::after,html body #daily .trow.done .bx.bx.bx::after{opacity:1;transform:rotate(45deg) scale(1)}
/* ---- Daily colour logic: warm dark cards, faint ember glow, coloured section labels ---- */
html body .card.card,html body #daily .trow.trow,html body .tile.tile{background:linear-gradient(160deg,var(--lh-card-a),var(--lh-card-b))!important;border:1px solid var(--lh-card-line)!important;border-radius:20px!important;box-shadow:0 0 28px var(--lh-glow-a),0 8px 22px rgba(10,10,10,.22)!important;transition:transform 180ms cubic-bezier(.05,.7,.1,1),box-shadow 220ms cubic-bezier(.05,.7,.1,1)}
html body .card.card:active,html body #daily .trow.trow:active{transform:scale(.985)}
html[data-theme] body h2{color:var(--lh-lab)!important}
html[data-theme] body #journal .jcard.jcard{background:linear-gradient(160deg,var(--lh-card-a),var(--lh-card-b))!important}
/* ---- alive ---- */
.screen.on{animation:lhin 320ms cubic-bezier(.05,.7,.1,1) both}
@keyframes lhin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
button{transition:transform 140ms cubic-bezier(.05,.7,.1,1),background-color 200ms cubic-bezier(.05,.7,.1,1)}
button:active{transform:scale(.97)}
.halo{animation:lhpulse 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes lhpulse{0%,100%{opacity:.75}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;
var s=document.getElementById('lhtok3'); if(!s){s=document.createElement('style');s.id='lhtok3';document.head.appendChild(s)}
s.textContent=css;
return 'lhtok3';
})();

/* theme auto: sunrise -> maghrib light, otherwise dark (wins over prefers-color-scheme) */
(function(){try{
  function sunT(){try{var d=new Date();var k='lhPT'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    var T=JSON.parse(localStorage.getItem(k)||'null');if(!T)return null;
    var m=function(v){if(!v)return null;var a=String(v).slice(0,5).split(':');var h=parseInt(a[0],10),mm=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+mm};
    var r=m(T.Sunrise),g=m(T.Maghrib);if(r==null||g==null)return null;var nm=d.getHours()*60+d.getMinutes();return (nm>=r&&nm<g)?'light':'dark'}catch(e){return null}}
  window.applyTheme=function(){var p=(typeof TH==='function')?TH():'auto';var r=p==='auto'?(sunT()||((window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark')):p;document.documentElement.dataset.theme=r};
  window.applyTheme();
  setInterval(function(){try{if(((typeof TH==='function')?TH():'auto')==='auto')window.applyTheme()}catch(e){}},30000);
  document.addEventListener('visibilitychange',function(){try{if(((typeof TH==='function')?TH():'auto')==='auto')window.applyTheme()}catch(e){}});
}catch(e){}})();

/* greeting by prayer window */
(function(){try{
  function ptm(){try{var d=new Date();var k='lhPT'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    var T=JSON.parse(localStorage.getItem(k)||'null');if(!T)return null;
    var m=function(v){if(!v)return null;var a=String(v).slice(0,5).split(':');var h=parseInt(a[0],10),mm=parseInt(a[1]||'0',10);return isNaN(h)?null:h*60+mm};
    return {f:m(T.Fajr),a:m(T.Asr),g:m(T.Maghrib)}}catch(e){return null}}
  function run(){
    var d=new Date(),nm=d.getHours()*60+d.getMinutes(),t=ptm(),g;
    if(t&&t.f!=null&&t.a!=null&&t.g!=null){g=(nm>=t.f&&nm<t.a)?'صباح الخير':(nm>=t.a&&nm<t.g?'مساء الخير':'مساء النور')}
    else{var h=d.getHours();g=(h>=5&&h<12)?'صباح الخير':(h>=12&&h<17?'مساء الخير':'مساء النور')}
    var els=document.querySelectorAll('h1'),e=null;
    for(var i=0;i<els.length;i++){if(els[i].textContent.indexOf('يا محمد')>-1){e=els[i];break}}
    if(e){var want=g+' يا محمد';if(e.textContent.trim()!==want)e.textContent=want}
  }
  run();setInterval(run,60000);document.addEventListener('visibilitychange',run);
}catch(e){}})();

/* dates + latin clock digits */
(function(){try{
  var st=document.createElement('style');st.textContent='#date{display:block;line-height:1.5}#date .dg{display:block}#date .dh{display:block;opacity:.72;font-size:11px;letter-spacing:0}';
  document.head.appendChild(st);
  var HCAL='islamic-umalqura';
  var AR='٠١٢٣٤٥٦٧٨٩';
  function toLatin(s){return String(s).replace(/[٠-٩]/g,function(c){return String(AR.indexOf(c))})}
  function hijri(){
    try{var d=new Date();
      var p=new Intl.DateTimeFormat('ar-EG-u-ca-'+HCAL,{day:'numeric',month:'long',year:'numeric'}).formatToParts(d);
      var o={};p.forEach(function(x){o[x.type]=x.value});
      return (o.day||'')+' '+(o.month||'')+' '+(o.year||'')}
    catch(e){return ''}
  }
  function paintDate(){
    var e=document.getElementById('date');if(!e)return;
    var g=e.getAttribute('data-g');
    if(!g){g=e.textContent.trim();if(!g)return;e.setAttribute('data-g',g)}
    var h=hijri();
    if(h){var want='<span class="dg">'+g+'</span><span class="dh">'+h+'</span>';
      if(e.innerHTML!==want)e.innerHTML=want}
    else if(e.textContent.trim()!==g)e.textContent=g;
  }
  function latinClock(){
    var c=document.getElementById('dclock');
    if(c){var t=toLatin(c.textContent);if(t!==c.textContent)c.textContent=t}
    var p=document.getElementById('plt');
    if(p){var s=p.textContent;var n=s.replace(/([٠-٩]{1,2}):([٠-٩]{2})/g,function(m,a,b){return toLatin(a)+':'+toLatin(b)});if(n!==s)p.textContent=n}
  }
  function run(){try{paintDate();latinClock()}catch(e){}}
  run();setInterval(run,2000);
  document.addEventListener('visibilitychange',run);
}catch(e){}})();
