/* Leithaus journal: daily entry, passcode lock, calm one-screen */
(function(){
const jsc=$('#journal'); if(!jsc) return;
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TD=()=>iso(new Date());
const dName=s=>new Date(s+'T12:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
const PRS=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء'],['Duha','الضحى'],['Qiyam','قيام الليل'],['Witr','الوتر']];
const FARD=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
const MOODS=[['😞','تعبان'],['😐','عادي'],['🙂','كويس'],['😄','حلو'],['🔥','ممتاز']];
const FLDS=[['win','أحسن حاجة عملتها النهاردة'],['missed','حاجة معمّلتهاش وكنت عايزها'],['learned','حاجة اتعلمتها النهاردة'],['blessing','نعمة أشكر ربنا عليها']];
const FID={win:'jwin',missed:'jmiss',learned:'jlearn',blessing:'jbl'};
const css=`<style>
#journal{padding-bottom:calc(env(safe-area-inset-bottom) + 150px)}
@media (min-width:700px){#journal{padding-bottom:8px}}
#journal .jhero{background:linear-gradient(160deg,#1b1512,#2a1d15 60%,#7a2b12);border-radius:22px;padding:20px 18px;color:#fff}
#journal .jhero small{color:#f3c9a5;font-size:12px}
#journal .jhero h1{margin:6px 0 0;font-size:22px;font-weight:800;letter-spacing:-.2px}
#journal .jhero p{margin:6px 0 0;color:#e9d3bf;font-size:12.5px;line-height:1.7}
#journal .jcard{background:#fff;border:1px solid #efe3d4;border-radius:20px;padding:16px;margin-top:14px;box-shadow:0 6px 18px rgba(90,60,30,.06)}
#journal .jlock{text-align:center;padding:26px 18px}
#journal .jlock .ic{font-size:34px;line-height:1}
#journal .jlock b{display:block;margin:10px 0 4px;font-size:16px}
#journal .jlock span{display:block;color:#8a7663;font-size:12.5px;line-height:1.7}
#journal .pin{width:100%;max-width:220px;margin:14px auto 0;display:block;text-align:center;letter-spacing:10px;font-size:22px;font-weight:800;padding:12px;border-radius:14px;border:1.5px solid #e9dfd2;background:#fffdfa}
#journal .jbtn{display:block;width:100%;max-width:220px;margin:10px auto 0;padding:13px;border:0;border-radius:14px;background:#FE9003;color:#0A0A0A;font-weight:800;font-size:15px;font-family:inherit}
#journal .jbtn.ghost{background:#fff;color:#9C1112;border:1.5px solid #e9dfd2}
#journal .moods{display:flex;gap:6px;margin:4px 0 12px}
#journal .moods button{flex:1;padding:9px 0;border-radius:14px;border:1.5px solid #efe3d4;background:#fffdfa;font-size:19px;line-height:1;font-family:inherit}
#journal .moods button.on{border-color:#FE9003;background:#fff3e2;box-shadow:0 0 0 3px #fde3c2 inset}
#journal textarea.jbody{width:100%;min-height:130px;border:0;background:transparent;font-family:inherit;font-size:15.5px;line-height:1.9;color:#2a211a;resize:vertical;outline:none}
#journal .jsave{font-size:11.5px;color:#8a7663;text-align:left;min-height:16px}
#journal .jrow{display:flex;align-items:center;gap:10px;padding:11px 2px;border-bottom:1px solid #f3ebe1;cursor:pointer}
#journal .jrow:last-child{border-bottom:0}
#journal .jrow .d{font-size:12.5px;color:#9c8b78;min-width:96px}
#journal .jrow .t{flex:1;font-size:13.5px;color:#2a211a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#journal .jlab{font-size:12px;color:#8a7663;margin:14px 0 6px;display:block}
#journal .jinput{width:100%;padding:11px 12px;border-radius:13px;border:1.5px solid #e9dfd2;background:#fffdfa;font-family:inherit;font-size:14px}
#journal .jtop{display:flex;align-items:center;justify-content:space-between;margin-top:10px}
#journal .jtop button{background:none;border:0;font-family:inherit;font-size:12.5px;color:#9c8b78;padding:6px 4px}
#journal .jt{display:block;font-size:14px;font-weight:800;color:#2a211a;margin-bottom:3px}
#journal .jhint{display:block;font-size:11.5px;color:#9c8b78;line-height:1.6;margin-bottom:9px}
#journal .chips{display:flex;flex-wrap:wrap;gap:7px}
#journal .chip{border:1.5px solid #efe3d4;background:#fffdfa;color:#4a3a30;font-size:12.5px;padding:7px 12px;border-radius:20px}
#journal .chip.sm{font-size:11.5px;padding:5px 11px}
#journal .chip.on{background:linear-gradient(135deg,#FD361B,#FE9003);border-color:transparent;color:#fff}
#journal .jline{display:flex;align-items:baseline;gap:10px;margin-top:12px;font-size:13.5px;line-height:1.8}
#journal .jline .k{color:#9c8b78;font-size:12px;min-width:40px;flex:0 0 auto}
#journal .jline .v{flex:1}
#journal .jline .v b{font-weight:800;color:#2a211a}
#journal .jline .v s{text-decoration:none;color:#b3a294}
#journal .jbar{height:6px;border-radius:99px;background:#f3e9dc;margin-top:7px;overflow:hidden}
#journal .jbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FE9003,#FD361B)}
#journal .jsplit{display:flex;gap:16px;margin-top:4px}
#journal .jsplit .sp{flex:1;min-width:0}
#journal .jsplit .sp i{display:block;font-style:normal;font-size:19px;font-weight:800;color:#2a211a}
#journal .jsplit .sp span{display:block;font-size:11.5px;color:#9c8b78;margin-top:1px}
#journal .jweek{display:flex;gap:6px;margin-top:12px;flex-direction:row-reverse}
#journal .jweek .wd{flex:1;text-align:center;border-radius:12px;padding:7px 0 6px;background:#fbf4ea;border:1px solid #efe3d4}
#journal .jweek .wd b{display:block;font-size:10.5px;color:#9c8b78;font-weight:600}
#journal .jweek .wd i{display:block;font-style:normal;font-size:12.5px;font-weight:800;margin-top:3px;color:#4a3a30}
#journal .jweek .wd.on{background:linear-gradient(160deg,#fff6ea,#ffe7cb);border-color:#f8d4a4}
#journal .jweek .wd.on i{color:#b8560a}
#journal .jprompt{font-size:14px;font-weight:800;color:#2a211a;margin:16px 0 7px}
#journal details.jmore{margin-top:14px}
#journal details.jmore summary{cursor:pointer;font-size:12.5px;color:#b8560a;list-style:none;outline:none}
#journal details.jmore summary::-webkit-details-marker{display:none}
#journal details.jmore .jlab:first-of-type{margin-top:12px}
</style>`;
jsc.insertAdjacentHTML('afterbegin',css);
const sset=k=>{try{localStorage.setItem('lhJPin',k)}catch(e){}};
const sget=()=>{try{return JSON.parse(localStorage.getItem('lhJPin')||'null')}catch(e){return null}};
const unlocked=()=>{try{return sessionStorage.getItem('lhJUnlock')==='1'}catch(e){return false}};
const setUnlocked=v=>{try{v?sessionStorage.setItem('lhJUnlock','1'):sessionStorage.removeItem('lhJUnlock')}catch(e){}};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const unhex=h=>new Uint8Array(h.match(/.{1,2}/g).map(x=>parseInt(x,16)));
async function hpin(pin,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:120000,hash:'SHA-256'},key,256))}
async function row(day){try{const r=await sel('journal_days','day=eq.'+day+'&select=*&limit=1');return r[0]||null}catch(e){return null}}
async function saveEntry(day,patch){const r=await row(day);
 if(r)return upd('journal_days',r.id,Object.assign({updated_at:new Date().toISOString()},patch));
 return ins('journal_days',Object.assign({day,created_at:new Date().toISOString(),updated_at:new Date().toISOString()},patch))}
function setupScreen(){
 jsc.innerHTML=css+`<div class="jhero"><small>اليوميات</small><h1>يومية الليلة</h1><p>اكتب سطرين عن يومك. تفضل على جهازك وتتزامن لما النت يرجع.</p></div>
 <div class="jcard jlock"><div class="ic">🔒</div><b>اقفل يومياتك برقم سري</b><span>٤ أرقام على الأقل. القفل على الجهاز، والبيانات محمية بحسابك.</span>
  <input class="pin" id="jp1" inputmode="numeric" maxlength="6" placeholder="••••" type="password">
  <input class="pin" id="jp2" inputmode="numeric" maxlength="6" placeholder="تأكيد" type="password">
  <button class="jbtn" id="jpsave">حفظ الرقم</button>
  <button class="jbtn ghost" id="jpskip">من غير رقم دلوقتي</button></div>`;
 $('#jpsave').onclick=async()=>{const a=$('#jp1').value.trim(),b=$('#jp2').value.trim();
  if(!/^\d{4,6}$/.test(a)){toast('٤ أرقام على الأقل',1);return}
  if(a!==b){toast('الرقمين مش زي بعض',1);return}
  const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
  const h=await hpin(a,salt);
  sset(JSON.stringify({salt,hash:h,at:Date.now()}));setUnlocked(true);toast('اتقفلت');draw()};
 $('#jpskip').onclick=()=>{sset(JSON.stringify({off:1}));draw()};
}
function lockScreen(){
 jsc.innerHTML=css+`<div class="jhero"><small>اليوميات</small><h1>يومية الليلة</h1><p>مقفولة.</p></div>
 <div class="jcard jlock"><div class="ic">🔒</div><b>اكتب الرقم السري</b><span>يفتح للجلسة دي بس.</span>
  <input class="pin" id="jpin" inputmode="numeric" maxlength="6" type="password" placeholder="••••">
  <button class="jbtn" id="jopen">افتح</button></div>`;
 const go=async()=>{const c=sget();if(!c||!c.salt)return draw();
  const v=$('#jpin').value.trim();if(!v)return;
  const h=await hpin(v,c.salt);
  if(h===c.hash){setUnlocked(true);draw()}else{$('#jpin').value='';toast('الرقم غلط',1)}};
 $('#jopen').onclick=go;$('#jpin').onkeydown=e=>{if(e.key==='Enter')go()};
 setTimeout(()=>$('#jpin')&&$('#jpin').focus(),300);
}
let cur=TD();
async function editorScreen(){
 const day=cur,r=await row(day);
 const body=(r&&r.body)||'',mood=r&&r.mood!=null?r.mood:null,grat=((r&&r.gratitude)||[])[0]||'';
 let past=[];try{past=(await sel('journal_days','select=*&order=day.desc&limit=8')).filter(x=>x.day!==day&&(x.body||'').trim())}catch(e){}
 const isToday=day===TD();
 const wStart=iso(new Date(new Date(day+'T12:00').getTime()-6*864e5));
 let plog=[],hlog=[],habs=[],alog=[],wplog=[];
 try{[plog,hlog,habs,alog,wplog]=await Promise.all([
   sel('prayer_log','log_date=eq.'+day+'&select=*'),
   sel('habit_logs','log_date=eq.'+day+'&select=*'),
   sel('habits','select=*'),
   sel('adhkar_log','log_date=eq.'+day+'&select=*'),
   sel('prayer_log','log_date=gte.'+wStart+'&log_date=lte.'+day+'&select=*')])}catch(e){}
 const prayed={};(plog||[]).forEach(x=>{if(x.prayed)prayed[x.prayer]=1});
 const hdone={};(hlog||[]).forEach(x=>{if(x.value)hdone[x.habit_id]=1});
 const hlist=(habs||[]).filter(h=>h.archived!==true);
 const aItems=(alog||[]).filter(x=>x.count>0).map(x=>String(x.item||''));
 const ath={sabah:aItems.some(i=>i[0]==='s'),masa:aItems.some(i=>i[0]==='m'),wake:aItems.includes('wake'),sleep:aItems.includes('sleep')};
 const pDone=PRS.filter(p=>prayed[p[0]]).length,pMiss=PRS.filter(p=>!prayed[p[0]]).map(p=>p[1]);
 const hDone=hlist.filter(h=>hdone[h.id]).length,hMiss=hlist.filter(h=>!hdone[h.id]).map(h=>h.name);
 const pPct=Math.round(pDone/PRS.length*100),hPct=hlist.length?Math.round(hDone/hlist.length*100):0;
 const left=pMiss.length+hMiss.length+(ath.wake?0:1)+(ath.sleep?0:1);
 const doneN=pDone+hDone+(ath.wake?1:0)+(ath.sleep?1:0);
 const totalN=PRS.length+hlist.length+2;
 const heroSub=left===0?'خلصت النهاردة، سجّل يومك':(doneN===0?'لسه مفيش حاجة متسجلة النهاردة':'خلصت '+AR(doneN)+' من '+AR(totalN)+' · فاضل '+AR(left));
 const missTxt=(arr,n)=>arr.length?('<b>'+arr.slice(0,n).map(esc).join('، ')+'</b>'+(arr.length>n?' و'+AR(arr.length-n)+' كمان':'')):'';
 const athChip=(k,lab)=>ath[k]?('<s>'+lab+'</s> ✓'):('<span class="chip sm" data-a="'+k+'">'+lab+'</span>');
 const cells=[...Array(7)].map((_,i)=>{const d=iso(new Date(new Date(day+'T12:00').getTime()-(6-i)*864e5));
  const n=(wplog||[]).filter(x=>x.log_date===d&&x.prayed&&FARD.indexOf(x.prayer)>=0).length;
  return {d,n}});
 const fullDays=cells.filter(c=>c.n>=FARD.length).length;
 const pIdx=Math.floor(new Date(day+'T12:00').getTime()/864e5)%FLDS.length;
 const mainF=FLDS[pIdx],otherF=FLDS.filter(f=>f[0]!==mainF[0]);
 const fld=(k,d)=>(r&&r[k]!=null?r[k]:d)||'';
 const anyOther=otherF.some(f=>String(fld(f[0],'')).trim());
 const fInp=f=>'<input class="jinput" id="'+FID[f[0]]+'" value="'+esc(fld(f[0],''))+'" placeholder="'+f[1]+'">';
 jsc.innerHTML=css+`<div class="jhero"><small>اليوميات${isToday?' · النهاردة':''}</small><h1>${dName(day)}</h1><p>${heroSub}</p></div>
 <div class="jcard">
  <b class="jt">فاضل عليك</b>
  <div class="jline"><span class="k">صلوات</span><span class="v">${AR(pDone)} من ${AR(PRS.length)}${pMiss.length?' · فاضل '+missTxt(pMiss,3):' · كلهم ✓'}</span></div>
  <div class="jbar"><i style="width:${pPct}%"></i></div>
  <div class="jline"><span class="k">عادات</span><span class="v">${hlist.length?AR(hDone)+' من '+AR(hlist.length)+(hMiss.length?' · ناقص '+missTxt(hMiss,2):' · كلهم ✓'):'مفيش عادات متسجلة لسه'}</span></div>
  <div class="jbar"><i style="width:${hPct}%"></i></div>
  <div class="jline"><span class="k">أذكار</span><span class="v" id="jath">${athChip('wake','استيقظ')} · صباح ${ath.sabah?'✓':'✗'} · مساء ${ath.masa?'✓':'✗'} · ${athChip('sleep','نم')}</span></div>
  <span class="jhint" style="margin:10px 0 0">بتتجيب لوحدها من تابات الصلاة والعادات والعبادة.</span>
 </div>
 <div class="jcard"><b class="jt">درجة اليوم</b><span class="jhint">كل واحدة لوحدها</span>
  <div class="jsplit">
   <div class="sp"><i dir="ltr">${AR(pDone)}/${AR(PRS.length)}</i><span>صلوات</span><div class="jbar"><i style="width:${pPct}%"></i></div></div>
   <div class="sp"><i dir="ltr">${AR(hDone)}/${AR(hlist.length)}</i><span>عادات</span><div class="jbar"><i style="width:${hPct}%"></i></div></div>
  </div></div>
 <div class="jcard"><b class="jt">الأسبوع ده</b><span class="jhint">${AR(fullDays)} من ${AR(7)} أيام فيها الخمس صلوات</span>
  <div class="jweek">${cells.map(c=>`<div class="wd ${c.n>=FARD.length?'on':''}"><b dir="ltr">${AR(+c.d.slice(8))}</b><i dir="ltr">${AR(c.n)}/٥</i></div>`).join('')}</div></div>
 <div class="jcard">
  <div class="moods">${MOODS.map((m,i)=>`<button data-m="${i}" class="${mood===i?'on':''}" title="${m[1]}">${m[0]}</button>`).join('')}</div>
  <textarea class="jbody" id="jbody" placeholder="إيه اللي حصل النهاردة؟ وإيه اللي نفسك تعمله بكرة؟">${esc(body)}</textarea>
  <div class="jsave" id="jsave"></div>
  <div class="jprompt">${mainF[1]}</div>
  ${fInp(mainF)}
  <details class="jmore"${anyOther?' open':''}><summary>أسئلة تانية (اختياري)</summary>
   ${otherF.map(f=>`<span class="jlab">${f[1]}</span>${fInp(f)}`).join('')}
   <span class="jlab">امتنان (اختياري)</span>
   <input class="jinput" id="jgrat" value="${esc(grat)}" placeholder="حاجة واحدة حمدت عليها النهاردة">
  </details>
  <div class="jtop"><button id="jprev">‹ اليوم اللي فات</button><button id="jlock">🔒 اقفل</button><button id="jnext">${isToday?'':'اليوم التالي ›'}</button></div>
 </div>
 ${past.length?`<div class="jcard"><b style="font-size:13.5px">آخر الأيام</b>${past.map(p=>`<div class="jrow" data-d="${p.day}"><span class="d">${dName(p.day).replace(/،.*/,'')}</span><span class="t">${esc((p.body||'').replace(/\s+/g,' ').slice(0,90))}</span></div>`).join('')}</div>`:''}`;
 let h=null;const note=v=>{const s=$('#jsave');if(s)s.textContent=v};
 const val=k=>{const e=$('#'+FID[k]);return e?(e.value||'').trim():''};
 const W0=fld('win',''),M0=fld('missed',''),L0=fld('learned',''),B0=fld('blessing','');
 const refl=()=>({win:val('win'),missed:val('missed'),learned:val('learned'),blessing:val('blessing')});
 const flushNow=async()=>{const b=$('#jbody').value,rf=refl(),g=$('#jgrat')?$('#jgrat').value.trim():'';
  if(b===body&&g===grat&&rf.win===W0&&rf.missed===M0&&rf.learned===L0&&rf.blessing===B0)return;
  try{await saveEntry(day,Object.assign({body:b,gratitude:g?[g]:[]},rf));note('اتحفظ ✓')}catch(e){note('محفوظ على الجهاز، هيتزامن')}};
 const deb=()=>{note('...');clearTimeout(h);h=setTimeout(flushNow,700)};
 $('#jbody').oninput=deb;
 ['win','missed','learned','blessing'].forEach(k=>{const e=$('#'+FID[k]);if(e)e.oninput=deb});
 if($('#jgrat'))$('#jgrat').oninput=deb;
 jsc.querySelectorAll('#jath .chip').forEach(c=>{c.onclick=async()=>{const k=c.dataset.a;
  if(c.classList.contains('on'))return;
  try{await db('POST','adhkar_log?on_conflict=user_id,log_date,item',{log_date:day,item:k,count:1},{Prefer:'resolution=merge-duplicates,return=minimal'});
   c.outerHTML='<s>'+(k==='wake'?'استيقظ':'نم')+'</s> ✓';note('اتحفظ ✓')}catch(e){toast(e.message,1)}}});
 jsc.querySelectorAll('.moods button').forEach(b=>b.onclick=async()=>{const v=+b.dataset.m;
  jsc.querySelectorAll('.moods button').forEach(x=>x.classList.toggle('on',x===b));
  try{await saveEntry(day,{mood:v});note('اتحفظ ✓')}catch(e){note('هيتزامن')}});
 $('#jlock').onclick=()=>{flushNow();setUnlocked(false);draw()};
 $('#jprev').onclick=()=>{flushNow();const d=new Date(day+'T12:00');d.setDate(d.getDate()-1);cur=iso(d);draw()};
 $('#jnext').onclick=()=>{if(day>=TD())return;flushNow();const d=new Date(day+'T12:00');d.setDate(d.getDate()+1);cur=iso(d);draw()};
 jsc.querySelectorAll('.jrow').forEach(x=>x.onclick=()=>{cur=x.dataset.d;draw()});
}
function draw(){
 const c=sget();
 if(!c||(!c.hash&&!c.off))return setupScreen();
 if(c.off)return editorScreen();
 if(!unlocked())return lockScreen();
 return editorScreen();
}
window.jDraw=draw;
draw();
})();
