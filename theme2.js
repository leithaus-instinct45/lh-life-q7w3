/* Leithaus token layer — single source for colour, type, space, radii, motion.
   Sources:
   - Figma "Leithaus" Brand System v2 p.02 (draft 6 Nov 2026) + Components v1, read via Figma API 30 Nov 2026
     → mirrored in Drive "Leithaus Brand Identity · الهوية.md"
   - Notion "🎨 نظام تصميم لايت هاوس" (colour roles + cover rules)
   Dark is primary; light is derived from the same primitives. */
(function(){
var css = `
:root{
  /* ---- primitives (Figma Brand System v2) ---- */
  --lh-night:#0A0A0A; --lh-ember:#4A0607; --lh-crimson:#9C1112; --lh-flame:#FD361B;
  --lh-blaze:#FE6017; --lh-sun:#FE9003; --lh-glow:#FF9B31;
  --lh-warm:#F6F0F0; --lh-snow:#F4F5F7; --lh-mist:#DBE1E1;
  --lh-g900:#1C1C1C; --lh-g700:#3A3A3A; --lh-g500:#6E6E6E; --lh-g300:#A3A3A3;
  /* ---- radii / space ---- */
  --lh-r-s:10px; --lh-r-m:16px; --lh-r-l:22px; --lh-r-pill:999px;
  --lh-sp-1:4px; --lh-sp-2:8px; --lh-sp-3:12px; --lh-sp-4:16px; --lh-sp-5:24px; --lh-sp-6:32px;
  /* ---- type ---- */
  --lh-font-ar:"Alexandria","IBM Plex Sans Arabic",system-ui,sans-serif;
  --lh-font-body:"IBM Plex Sans Arabic","IBM Plex Sans",system-ui,sans-serif;
  --lh-font-en:"IBM Plex Sans",system-ui,sans-serif;
  --lh-t-hero:34px; --lh-t-h1:26px; --lh-t-h2:19px; --lh-t-body:15px; --lh-t-small:13px; --lh-t-micro:11px;
  --lh-lh-tight:1.25; --lh-lh-body:1.65;
  /* ---- motion ---- */
  --lh-ease-in:cubic-bezier(.05,.7,.1,1); --lh-ease-out:cubic-bezier(.3,0,.8,.15); --lh-dur:220ms;
  /* ---- elevation (dark-first: shadow reads on dark, becomes a hairline on light) ---- */
  --lh-shadow-1:0 1px 2px rgba(10,10,10,.28);
  --lh-shadow-2:0 10px 28px rgba(10,10,10,.36);
  /* ---- sunrise gradient: sun 0% blaze 16% flame 34% crimson 50% night 85%, centre outside the frame ---- */
  --lh-sunrise:radial-gradient(120% 90% at 105% 115%,var(--lh-sun) 0%,var(--lh-blaze) 16%,var(--lh-flame) 34%,var(--lh-crimson) 50%,var(--lh-night) 85%);
}
/* ===== DARK (primary) ===== */
html[data-theme=dark],html:not([data-theme]){
  --night:var(--lh-night); --snow:var(--lh-warm); --mist:var(--lh-g300); --card:#120D0D;
  --flame:var(--lh-flame); --sun:var(--lh-sun);
  --lh-bg:var(--lh-night); --lh-surface:#120D0D; --lh-surface-2:#1B1110;
  --lh-ink:var(--lh-warm); --lh-ink-2:var(--lh-g300); --lh-line:var(--lh-g700);
  --lh-accent:var(--lh-flame); --lh-accent-2:var(--lh-sun); --lh-on-accent:var(--lh-night);
}
/* ===== LIGHT (derived: snow/mist surfaces, gray900 ink, crimson accent) ===== */
html[data-theme=light]{
  --night:var(--lh-snow); --snow:var(--lh-g900); --mist:var(--lh-g500); --card:#FFFFFF;
  --flame:var(--lh-crimson); --sun:var(--lh-crimson);
  --lh-bg:var(--lh-snow); --lh-surface:#FFFFFF; --lh-surface-2:var(--lh-mist);
  --lh-ink:var(--lh-g900); --lh-ink-2:var(--lh-g500); --lh-line:var(--lh-mist);
  --lh-accent:var(--lh-crimson); --lh-accent-2:var(--lh-crimson); --lh-on-accent:var(--lh-warm);
}
/* ===== hero: the sunrise holds its darkness in BOTH modes, warm-white text ===== */
.hero,.jhero{background:var(--lh-sunrise)!important;color:var(--lh-warm)!important}
.hero h1,.hero p,.hero small,.jhero h1,.jhero p,.jhero small{color:var(--lh-warm)!important}
html[data-theme=light] .hero,html[data-theme=light] .jhero{background:linear-gradient(140deg,#0A0A0A 0%,#4A0607 52%,#9C1112 100%)!important;color:var(--lh-warm)!important}
/* ===== accent fills: darkness holds the text (night on flame = 5.39; white on flame = 3.67, fails) ===== */
.seg button.on,.chip.on,.hd.on,.fab,#wfin,.prow.done .pf,.habit.done .hchk{
  background:linear-gradient(135deg,var(--lh-accent),var(--lh-accent-2))!important;
  border-color:transparent!important;color:var(--lh-on-accent)!important}
.fab svg{stroke:var(--lh-on-accent)}
/* ===== type ===== */
h1,.hero h1,.jhero h1{font-family:var(--lh-font-ar);line-height:var(--lh-lh-tight)}
h2,h3,strong b{font-family:var(--lh-font-ar)}
body,input,select,button{font-family:var(--lh-font-body)}
/* ===== lines / surfaces ===== */
.card,.tile,.sec{border-color:var(--lh-line)}
html{background:var(--lh-bg)}html,body{min-height:100vh;min-height:100dvh}body{background:var(--lh-bg);color:var(--lh-ink)}
.tag,.chip,.bar b{font-family:var(--lh-font-ar)}
[dir=ltr]{unicode-bidi:isolate}

/* ===== remove invented colours: green, blue-gray, orange, beige ===== */
#hala button b{color:var(--lh-ink)!important}
#sdoors .door .ds{color:var(--lh-ink-2)!important}
#strip #dco span,#strip button span{color:var(--lh-ink-2)!important}
html[data-theme=light] nav button span.lb,html[data-theme=light] nav button.on span.lb{color:var(--lh-ink-2)!important}
nav button.on span.lb{color:var(--lh-accent)!important}
#ta,#hba,#cia,#ma,#la,#nnew,#wac{background:var(--lh-surface-2)!important;color:var(--lh-accent)!important;border-color:transparent!important}
html[data-theme=light] .bar,html[data-theme=light] .tag,html[data-theme=light] .add,html[data-theme=light] .s{background:var(--lh-surface-2)!important;color:var(--lh-accent)!important}
/* ===== hero: darkness holds the text in both modes (scrim over the sunrise) ===== */
.hero,.jhero{background-image:linear-gradient(to left,rgba(10,10,10,.62) 0%,rgba(10,10,10,.80) 60%,rgba(10,10,10,.88) 100%),radial-gradient(120% 90% at 105% 115%,#FE9003 0%,#FE6017 16%,#FD361B 34%,#9C1112 50%,#0A0A0A 85%)!important}
h2,h3{color:var(--lh-ink)!important}
.qo{min-width:44px;min-height:44px!important}
.hero p,.jhero p{opacity:1!important;color:var(--lh-warm)!important}
/* ===== tap targets ===== */
button,.chip,.door,.dchip{min-height:40px}
#hala button{min-height:40px;padding:8px 4px}
#tkm button,#tkl button{min-height:38px}
.chk,.hchk{min-width:44px;min-height:44px}
.qo{min-width:36px;min-height:36px}
#lo{padding:12px 8px!important;min-height:44px}
.add,#ta,#hba,#cia,#ma,#la,#wac,#nnew{min-height:38px;padding:9px 14px}
/* ===== secondary text that was cream on light ===== */
html[data-theme=light] .mo,html[data-theme=light] small{color:var(--lh-ink-2)}

/* ===== settings rows ===== */
.scard{margin:0 0 14px;border:1px solid var(--lh-line);border-radius:var(--lh-r-m);background:var(--lh-surface);overflow:hidden}
.srow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--lh-line)}
.srow:last-child{border-bottom:0}
.srt b{display:block;font-size:15px;color:var(--lh-ink)}
.srt span{display:block;font-size:12px;color:var(--lh-ink-2);margin-top:2px}
.srv{display:flex;align-items:center;gap:6px;flex:none}
.sbtn{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid var(--lh-line);background:none;color:var(--lh-ink);font:inherit;font-size:13px;cursor:pointer}
.sbtn.on{background:var(--lh-accent);border-color:transparent;color:var(--lh-on-accent)}
.snum{min-width:26px;text-align:center;font-size:15px;color:var(--lh-ink)}
.sinf{font-size:12px;color:var(--lh-ink-2)}

/* journal muted text + chips */
.jhero small,.jhero p{color:var(--lh-warm)!important;opacity:.9}
.jcard .k,.jcard .jhint,.jcard .sp span,.jcard .jlab,#jprev,#jlock{color:var(--lh-ink-2)!important}
.jcard .wd b{color:var(--lh-ink)!important}
.jcard .wd i{color:var(--lh-ink-2)!important}
#jath s{color:var(--lh-ink-2)!important;opacity:.9}
#jath .chip{min-height:38px}
#wpitems .it>div,#wpitems .it div{color:var(--lh-ink)!important}
#wpitems .mt{color:var(--lh-ink-2)!important}

/* hero: Leithaus night/ember in BOTH modes, warm text */
.hero{background:linear-gradient(140deg,var(--lh-night) 0%,var(--lh-ember) 52%,var(--lh-crimson) 100%)!important;color:var(--lh-warm)!important;border-radius:var(--lh-r-l)!important}
.hero small,.hero h1,.hero p,.hero #wcount,.hero #wdate,.hero #wnext,.hero #tkh1,.hero small#wdate{color:var(--lh-warm)!important;-webkit-text-fill-color:var(--lh-warm)!important}
.hero p{opacity:.88}
/* journal cards: token surface + ink in both modes */
#journal .jcard{background:var(--lh-surface)!important;border:1px solid var(--lh-line)!important;color:var(--lh-ink)!important}
#journal .jcard .k,#journal .jcard .v,#journal .jcard .jhint,#journal .jcard .jlab,#journal .jcard .sp span,#journal #jprev,#journal #jlock,#journal #jath,#journal #jath s,#journal #jath .chip,#journal .jweek .wd b,#journal .jweek .wd i{color:var(--lh-ink)!important}
#journal .jcard .jhint,#journal #jath s,#journal .jweek .wd i{color:var(--lh-ink-2)!important}
#journal .jweek .wd{background:var(--lh-surface-2)!important;border:1px solid var(--lh-line)!important}
#journal #jath .chip{min-height:40px;min-width:44px;color:var(--lh-ink)!important;background:var(--lh-surface-2)!important}
/* doors + list text */
#daily #sdoors .ds{color:var(--lh-ink-2)!important}
#daily #sdoors .dn{color:var(--lh-ink)!important}

#journal .jcard,#journal .jcard *,#journal .jhero,#journal .jhero *{color:var(--lh-ink)!important}
#journal .jhero,#journal .jhero *{color:var(--lh-warm)!important}
#journal .jcard .jhint,#journal .jcard .jlab,#journal .jcard details.jmore summary,#journal .jcard .sp span,#journal .jcard .wd i,#journal .jcard .k,#journal .jcard #jath s{color:var(--lh-ink-2)!important}
#journal .jcard span.chip{color:var(--lh-ink)!important;min-height:44px!important;min-width:44px!important;height:auto!important;padding:0 10px;display:inline-flex;align-items:center;justify-content:center}
#journal .jcard .wd i{color:var(--lh-ink)!important}

/* prayer/habit check: done = filled, not-done = empty outline (state must be readable) */
.prow:not(.done) .pf,.habit:not(.done) .hchk{background:transparent!important;border:2px solid var(--lh-ink-2)!important;color:transparent!important;opacity:1!important}
.prow.done .pf,.habit.done .hchk{background:var(--lh-crimson)!important;border:2px solid var(--lh-crimson)!important;color:var(--lh-warm)!important;opacity:1!important}
.prow:not(.done) b{opacity:1}

/* rounded controls everywhere (his rule): chips, inputs, small buttons */
.dchips{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-start}
.dchips button{min-height:44px!important;height:auto!important;padding:0 16px;border-radius:999px!important;border:1px solid var(--lh-line)!important;background:var(--lh-surface-2)!important;color:var(--lh-ink)!important;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}
.dchips button.pri2{background:linear-gradient(135deg,var(--lh-accent),var(--lh-accent-2))!important;border-color:transparent!important;color:var(--lh-on-accent)!important}
.habit:not(.done) .hchk{background:transparent!important;border:2px solid var(--lh-ink-2)!important;color:transparent!important}
input[type=text],input[type=number],input[type=search],input[type=date],textarea,#nt,#jbody,#nsearch{border-radius:16px!important;background:var(--lh-surface-2)!important;color:var(--lh-ink)!important;border:1px solid var(--lh-line)!important;padding:10px 12px}
.x.mo,#tall,#agall,#agm,#jprev,#jlock,#jnext,#lo,#sx,#qo,.qo{border-radius:999px!important}
#jnext:empty,#jprev:empty{display:none!important}
`;
var s=document.getElementById('lhtok'); if(!s){s=document.createElement('style');s.id='lhtok';document.head.appendChild(s)}
s.textContent=css;
return 'lhtok';
})();
