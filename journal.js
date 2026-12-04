/* Leithaus journal: daily entry, passcode lock, calm one-screen */
(function(){
const jsc=$('#journal'); if(!jsc) return;
const AR=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TD=()=>iso(new Date());
const dName=s=>new Date(s+'T12:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
const PRS=[['Fajr','الفجر'],['Dhuhr','الضهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء'],['Duha','الضحى'],['Qiyam','قيام الليل'],['Witr','الوتر']];
const MOODS=[['😞','تعبان'],['😐','عادي'],['🙂','كويس'],['😄','حلو'],['🔥','ممتاز']];
const css=`<style>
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
#journal textarea.jbody{width:100%;min-height:150px;border:0;background:transparent;font-family:inherit;font-size:15.5px;line-height:1.9;color:#2a211a;resize:vertical;outline:none}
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
#journal .chip.on{background:linear-gradient(135deg,#FD361B,#FE9003);border-color:transparent;color:#fff}
#journal .score{display:flex;align-items:center;gap:14px}
#journal .ring{width:70px;height:70px;border-radius:50%;display:grid;place-items:center;flex:0 0 auto}
#journal .ring i{width:54px;height:54px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:800;color:#2a211a}
#journal .score .sc{flex:1;text-align:right}
#journal .score .sc b{display:block;font-size:15px;margin-bottom:3px}
#journal .score .sc span{display:block;font-size:12px;color:#8a7663;line-height:1.7}

#journal{padding-bottom:calc(env(safe-area-inset-bottom) + 150px)}
@media (min-width:700px){#journal{padding-bottom:8px}}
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
 $('#jopen').onclick=go; $('#jpin').onkeydown=e=>{if(e.key==='Enter')go()};
 setTimeout(()=>$('#jpin')&&$('#jpin').focus(),300);
}
let cur=TD();
async function editorScreen(){
 const day=cur,r=await row(day);
 const body=(r&&r.body)||'',mood=r&&r.mood!=null?r.mood:null,grat=((r&&r.gratitude)||[])[0]||'';
 let past=[];try{past=(await sel('journal_days','select=*&order=day.desc&limit=8')).filter(x=>x.day!==day&&(x.body||'').trim())}catch(e){}
 const isToday=day===TD();
 let plog=[],hlog=[],habs=[],alog=[];
 try{[plog,hlog,habs,alog]=await Promise.all([sel('prayer_log','log_date=eq.'+day+'&select=*'),sel('habit_logs','log_date=eq.'+day+'&select=*'),sel('habits','select=*'),sel('adhkar_log','log_date=eq.'+day+'&select=*')])}catch(e){}
 const prayed={};(plog||[]).forEach(x=>{if(x.prayed)prayed[x.prayer]=1});
 const hdone={};(hlog||[]).forEach(x=>{if(x.value)hdone[x.habit_id]=1});
 const hlist=(habs||[]).filter(h=>h.archived!==true);
 const aItems=(alog||[]).filter(x=>x.count>0).map(x=>String(x.item||''));
 const athDone={sabah:aItems.some(i=>i[0]==='s'),masa:aItems.some(i=>i[0]==='m'),wake:aItems.includes('wake'),sleep:aItems.includes('sleep')};
 const pDone=PRS.filter(p=>prayed[p[0]]).length,hDone=hlist.filter(h=>hdone[h.id]).length;
 const tot=PRS.length+hlist.length,dn=pDone+hDone,pct=tot?Math.round(dn/tot*100):0;
 const fld=(k,d)=>(r&&r[k]!=null?r[k]:d)||'';
 jsc.innerHTML=css+`<div class="jhero"><small>اليوميات${isToday?' · النهاردة':''}</small><h1>${dName(day)}</h1><p>${body.trim()?'مكتوبة':'لسه فاضية، سطر واحد يكفي'}</p></div>
 <div class="jcard"><b class="jt">صلوات النهاردة</b><span class="jhint">بتتعلّم لوحدها من اللي بتسجله في التطبيق — مش هتعلمها مرتين</span>
  <div class="chips">${PRS.map(p=>`<span class="chip ${prayed[p[0]]?'on':''}">${p[1]}${prayed[p[0]]?' ✓':''}</span>`).join('')}</div></div>
 <div class="jcard"><b class="jt">عادات اليوم</b><span class="jhint">نفس الكلام: جاية من تاب العادات</span>
  <div class="chips">${hlist.length?hlist.map(h=>`<span class="chip ${hdone[h.id]?'on':''}">${esc(h.name)}${hdone[h.id]?' ✓':''}</span>`).join(''):'<span class="jhint">مفيش عادات متسجلة لسه</span>'}</div></div>
 <div class="jcard"><b class="jt">أذكار اليوم</b><span class="jhint">الصباح والمساء من تاب العبادة · الاستيقاظ والنوم بتعلّمهم من هنا</span>
  <div class="chips" id="jath">${[['wake','استيقاظ'],['sabah','صباح'],['masa','مساء'],['sleep','نوم']].map(a=>`<span class="chip ${athDone[a[0]]?'on':''}" data-a="${a[0]}">${a[1]}${athDone[a[0]]?' ✓':''}</span>`).join('')}</div></div>
 <div class="jcard"><b class="jt">درجة اليوم</b>
  <div class="score"><div class="ring" style="background:conic-gradient(#FE9003 0 ${pct}%,#2a1c19 ${pct}% 100%)"><i dir="ltr">${pct}%</i></div>
   <div class="sc"><b dir="ltr">${dn} / ${tot}</b><span>${AR(pDone)} صلوات · ${AR(hDone)} عادات · من أصل ${AR(tot)}</span><span class="jhint" style="margin:0">بتتحسب من نفس التكتات فوق، مش سؤال زيادة</span></div></div></div>
 <div class="jcard">
  <div class="moods">${MOODS.map((m,i)=>`<button data-m="${i}" class="${mood===i?'on':''}" title="${m[1]}">${m[0]}</button>`).join('')}</div>
  <textarea class="jbody" id="jbody" placeholder="إيه اللي حصل النهاردة؟ وإيه اللي نفسك تعمله بكرة؟">${esc(body)}</textarea>
  <div class="jsave" id="jsave"></div>
  <span class="jlab">أسئلة تساعدك (اختياري)</span>
  <input class="jinput" id="jwin" value="${esc(fld('win',''))}" placeholder="أحسن حاجة عملتها النهاردة">
  <div style="height:8px"></div>
  <input class="jinput" id="jmiss" value="${esc(fld('missed',''))}" placeholder="حاجة معمّلتهاش وكنت عايزها">
  <div style="height:8px"></div>
  <input class="jinput" id="jlearn" value="${esc(fld('learned',''))}" placeholder="حاجة اتعلمتها">
  <div style="height:8px"></div>
  <input class="jinput" id="jbl" value="${esc(fld('blessing',''))}" placeholder="نعمة أشكر ربنا عليها">
  <span class="jlab">امتنان (اختياري)</span>
  <input class="jinput" id="jgrat" value="${esc(grat)}" placeholder="حاجة واحدة حمدت عليها النهاردة">
  <div class="jtop"><button id="jprev">‹ اليوم اللي فات</button><button id="jlock">🔒 اقفل</button><button id="jnext">${isToday?'':'اليوم التالي ›'}</button></div>
 </div>
 ${past.length?`<div class="jcard"><b style="font-size:13.5px">آخر الأيام</b>${past.map(p=>`<div class="jrow" data-d="${p.day}"><span class="d">${dName(p.day).replace(/،.*/,'')}</span><span class="t">${esc((p.body||'').replace(/\s+/g,' ').slice(0,90))}</span></div>`).join('')}</div>`:''}`;
 let h=null;const note=v=>{const s=$('#jsave');if(s)s.textContent=v};
 const W0=fld('win',''),M0=fld('missed',''),L0=fld('learned',''),B0=fld('blessing','');
 const refl=()=>({win:($('#jwin').value||'').trim(),missed:($('#jmiss').value||'').trim(),learned:($('#jlearn').value||'').trim(),blessing:($('#jbl').value||'').trim()});
 const flushNow=async()=>{const b=$('#jbody').value,rf=refl();
  if(b===body&&$('#jgrat').value===grat&&rf.win===W0&&rf.missed===M0&&rf.learned===L0&&rf.blessing===B0)return;
  try{await saveEntry(day,Object.assign({body:b,gratitude:$('#jgrat').value.trim()?[$('#jgrat').value.trim()]:[]},rf));note('اتحفظ ✓')}catch(e){note('محفوظ على الجهاز، هيتزامن')}};
 const deb=()=>{note('...');clearTimeout(h);h=setTimeout(flushNow,700)};
 $('#jbody').oninput=deb;$('#jgrat').oninput=deb;['#jwin','#jmiss','#jlearn','#jbl'].forEach(k=>{const e=$(k);if(e)e.oninput=deb});
 jsc.querySelectorAll('#jath .chip').forEach(c=>{c.onclick=async()=>{const k=c.dataset.a;
  if(c.classList.contains('on'))return;
  if(k==='sabah'||k==='masa'){toast('علّم أذكار '+(k==='sabah'?'الصباح':'المساء')+' من تاب العبادة');return}
  try{await db('POST','adhkar_log?on_conflict=user_id,log_date,item',{log_date:day,item:k,count:1},{Prefer:'resolution=merge-duplicates,return=minimal'});
   c.classList.add('on');c.textContent=c.textContent.trim()+' ✓';note('اتحفظ ✓')}catch(e){toast(e.message,1)}}});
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
