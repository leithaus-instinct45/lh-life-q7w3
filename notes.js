/* الملاحظات v1: شبكة ملاحظات — بحث، وسوم، تثبيت، وكل ملاحظة تفتح لوحدها */
(function(){
const host=document.getElementById('notes'); if(!host) return;
const CSS=`
#nbox{margin-top:2px}
#nbar{display:flex;gap:8px;align-items:center;margin:0 0 12px}
#nq{flex:1;min-width:0;background:var(--card);border:1px solid #241a17;border-radius:12px;padding:11px 13px;color:var(--snow);font:inherit;font-size:13px;outline:none}
#nq::placeholder{color:var(--mist)}
#nnew{flex:none;border:0;border-radius:12px;padding:11px 14px;font:inherit;font-size:12.5px;font-weight:600;color:#fff;background:linear-gradient(135deg,#FD361B,#FE9003);cursor:pointer}
#ngrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.ncard{position:relative;background:var(--card);border:1px solid #241a17;border-radius:15px;padding:13px 13px 11px;cursor:pointer;min-height:96px;display:flex;flex-direction:column;gap:6px}
.ncard.pin{border-color:rgba(253,54,27,.45);box-shadow:0 0 0 1px rgba(253,54,27,.12) inset}
.ncard .nt{font-size:13.5px;font-weight:600;line-height:1.5;padding-inline-end:22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ncard .nb{font-size:11.5px;color:var(--mist);line-height:1.7;overflow:hidden;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;white-space:pre-wrap}
.ncard .ntags{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto}
.ncard .tg{font-size:9.5px;padding:2px 6px;border-radius:6px;background:rgba(253,54,27,.10);border:1px solid rgba(253,54,27,.18);color:#FE7A2B}
.npin{position:absolute;top:9px;inset-inline-end:9px;width:24px;height:24px;border:0;background:none;color:#5d4f49;font-size:13px;line-height:1;cursor:pointer;padding:0;border-radius:6px}
.npin.on{color:#FE7A2B}
.nempty{grid-column:1/-1;background:var(--card);border:1px dashed #3a2a26;border-radius:15px;padding:22px 14px;text-align:center;color:var(--mist);font-size:12.5px;line-height:1.8}
.nwrap{position:fixed;inset:0;background:rgba(0,0,0,.66);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px}
.nsheet{width:100%;max-width:560px;background:var(--card);border:1px solid #3a2a26;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px;max-height:88vh}
.nsheet .ntt{background:none;border:0;border-bottom:1px solid #2a1c19;color:var(--snow);font:inherit;font-size:15px;font-weight:600;padding:4px 0 10px;outline:none}
.nsheet textarea{background:none;border:0;color:var(--snow);font:inherit;font-size:13.5px;line-height:1.9;min-height:170px;resize:vertical;outline:none}
.nsheet .ntg{background:#1d1512;border:1px solid #3a2a26;border-radius:10px;padding:9px 11px;color:var(--snow);font:inherit;font-size:12px;outline:none}
.nact{display:flex;gap:8px;align-items:center}
.nact button{border-radius:11px;padding:10px 12px;font:inherit;font-size:12px;cursor:pointer}
.nact .nprim{flex:1;border:0;color:#fff;font-weight:600;background:linear-gradient(135deg,#FD361B,#FE9003)}
.nact .nghost{border:1px solid #3a2a26;background:none;color:var(--snow)}
.nact .ndel{border:1px solid rgba(253,54,27,.35);background:none;color:#FF6A4D;margin-inline-start:auto}
html[data-theme=light] #nq,html[data-theme=light] .ncard,html[data-theme=light] .nsheet,html[data-theme=light] .nempty{background:#fff;border-color:#eadfd6}
html[data-theme=light] .nsheet .ntt,html[data-theme=light] .nsheet textarea{color:#1a1210}
html[data-theme=light] .nsheet .ntg{background:#f7efe7;border-color:#e2d3c8;color:#1a1210}
html[data-theme=light] .nact .nghost{color:#1a1210;border-color:#e2d3c8}
@media (max-width:480px){#ngrid{grid-template-columns:1fr 1fr;gap:8px}.ncard{min-height:88px;padding:11px 11px 9px}.ncard .nt{font-size:12.5px}}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');
const box=document.createElement('div');box.id='nbox';
box.innerHTML='<div id="nbar"><input id="nq" type="search" placeholder="دوّر في ملاحظاتك…" autocomplete="off"><button id="nnew" type="button">+ ملاحظة</button></div><div id="ngrid"></div>';
host.appendChild(box);
let ALL=[],Q='';
const norm=s=>String(s||'').toLowerCase();
function firstLine(b){const l=String(b||'').split('\n').map(x=>x.trim()).filter(Boolean);return l[0]||'بدون عنوان'}
function rest(b){const l=String(b||'').split('\n').map(x=>x.trim()).filter(Boolean);return l.slice(1).join(' · ')}
function tagsOf(n){const t=n.tags;if(!t)return [];if(Array.isArray(t))return t.filter(Boolean);return String(t).split(',').map(x=>x.trim()).filter(Boolean)}
function render(){
 const g=document.getElementById('ngrid');if(!g)return;
 let r=ALL.filter(n=>n.pinned).concat(ALL.filter(n=>!n.pinned));
 if(Q){r=r.filter(n=>norm(n.body).includes(Q)||norm(n.title).includes(Q)||tagsOf(n).some(t=>norm(t).includes(Q)))}
 g.innerHTML=r.length?r.map(n=>{
  const tg=tagsOf(n);
  return '<article class="ncard'+(n.pinned?' pin':'')+'" data-id="'+n.id+'">'
   +'<button class="npin'+(n.pinned?' on':'')+'" type="button" data-pin="'+n.id+'" aria-label="تثبيت">'+(n.pinned?'★':'☆')+'</button>'
   +'<b class="nt">'+esc(n.title||firstLine(n.body))+'</b>'
   +(rest(n.body)?'<span class="nb">'+esc(rest(n.body))+'</span>':'')
   +(tg.length?'<span class="ntags">'+tg.map(t=>'<i class="tg">'+esc(t)+'</i>').join('')+'</span>':'')
   +'</article>'
 }).join(''):'<div class="nempty">'+(Q?'مفيش ملاحظة فيها «'+esc(Q)+'».':'مفيش ملاحظات لسه. دوس + ملاحظة واكتب أي حاجة.')+'</div>';
 $$('#ngrid .ncard').forEach(el=>el.onclick=()=>open(el.dataset.id));
 $$('#ngrid [data-pin]').forEach(b=>b.onclick=async e=>{e.stopPropagation();
  const n=ALL.find(x=>x.id===b.dataset.pin);if(!n)return;
  try{await upd('notes',n.id,{pinned:!n.pinned,updated_at:new Date().toISOString()});n.pinned=!n.pinned;render()}catch(x){toast(x.message,1)}});
}
async function load(){
 try{ALL=await sel('notes','select=*&order=updated_at.desc&limit=200')}catch(e){ALL=[]}
 ALL=(ALL||[]).filter(n=>!n.archived);
 render();
}
function open(id){
 const n=id?ALL.find(x=>x.id===id):null;
 const w=document.createElement('div');w.className='nwrap';
 w.innerHTML='<div class="nsheet"><input class="ntt" id="ntt" placeholder="عنوان" value="'+esc(n?(n.title||firstLine(n.body)):'')+'">'
  +'<textarea id="nbd" placeholder="اكتب هنا…">'+esc(n?(n.body||''):'')+'</textarea>'
  +'<input class="ntg" id="ntg" placeholder="وسوم بفاصلة: شغل، أفكار" value="'+esc(n?tagsOf(n).join('، '):'')+'">'
  +'<div class="nact"><button class="nprim" id="nok" type="button">تم</button>'
  +(n?'<button class="ndel" id="ndel" type="button">امسح</button>':'')
  +'</div></div>';
 document.body.appendChild(w);
 const ta=document.getElementById('nbd');setTimeout(()=>{try{(n?ta:document.getElementById('ntt')).focus()}catch(e){}},60);
 w.addEventListener('click',e=>{if(e.target===w)close()});
 let timer=null;
 async function save(){
  const title=document.getElementById('ntt').value.trim();
  const body=document.getElementById('nbd').value;
  const tg=document.getElementById('ntg').value.split(/[,،]/).map(x=>x.trim()).filter(Boolean);
  if(!title&&!body.trim())return;
  try{
   if(n){await upd('notes',n.id,{title:title,body:body,tags:tg,updated_at:new Date().toISOString()})}
   else{const r=await ins('notes',{title:title,body:body,tags:tg,pinned:false,updated_at:new Date().toISOString()});n=r&&r[0]?r[0]:null}
  }catch(e){toast(e.message,1)}
 }
 const deb=()=>{clearTimeout(timer);timer=setTimeout(save,800)};
 ['ntt','nbd','ntg'].forEach(k=>{const el=document.getElementById(k);if(el)el.addEventListener('input',deb)});
 async function close(){clearTimeout(timer);await save();w.remove();load()}
 document.getElementById('nok').onclick=close;
 const dl=document.getElementById('ndel');
 if(dl)dl.onclick=async()=>{try{await del('notes',n.id);w.remove();load();toast('اتمسحت')}catch(e){toast(e.message,1)}};
}
document.getElementById('nnew').onclick=()=>open(null);
document.getElementById('nq').oninput=e=>{Q=norm(e.target.value.trim());render()};
if(typeof window.go==='function'){const og=window.go;window.go=function(id){const r=og.apply(this,arguments);if(id==='notes')load();return r}}
window.notesReload=load;
load();
})();
