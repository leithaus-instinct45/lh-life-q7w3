/* Leithaus: subscriptions list — reminders only, no payments */
(function(){
const CUR=[['EGP','ج.م'],['USD','دولار'],['EUR','يورو'],['SAR','ريال']];
const CYC=[['monthly','كل شهر'],['yearly','كل سنة']];
const ARD=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const lbl=(v,arr)=>((arr.find(x=>x[0]===v)||[0,v||'—'])[1]);
function when(d){
 if(!d)return 'من غير تاريخ';
 const t=new Date(d+'T12:00');
 const days=Math.round((t-new Date(TD()+'T12:00'))/86400000);
 const lab=t.toLocaleDateString('ar-EG',{day:'numeric',month:'long'});
 if(days===0)return 'النهاردة';
 if(days===1)return 'بكرة';
 if(days<0)return 'فاتت · '+lab;
 return lab+' · باقي '+ARD(days)+' يوم';
}
function row(s){
 const amt=(s.amount==null)?'<span class="tag">من غير مبلغ</span>':('<b style="margin:0">'+ARD(s.amount)+' '+esc(lbl(s.currency,CUR))+'</b>');
 const ph=s.placeholder?'<span class="pchip">ناقص بيانات</span>':'';
 return '<div class="card"><div class="row"><div style="flex:1"><b>'+esc(s.name)+' '+ph+'</b><span>'+esc(lbl(s.cycle,CYC))+' · '+when(s.next_date)+' · تذكير قبل '+ARD(s.remind_days==null?0:s.remind_days)+' يوم</span></div>'+amt+mbtn(s.id)+'</div></div>';
}
function ensure(){
 const ml=document.getElementById('ml');if(!ml)return;
 if(document.getElementById('subl'))return;
 const host=ml.parentNode;if(!host)return;
 const sec=document.createElement('div');sec.className='sec';sec.style.marginTop='18px';
 sec.innerHTML='<h2>الاشتراكات</h2><button class="add" id="subadd">+ اشتراك</button>';
 const list=document.createElement('div');list.id='subl';
 host.insertBefore(list,ml.nextSibling);host.insertBefore(sec,list);
 const b=document.getElementById('subadd');if(b)b.onclick=add;
}
async function paint(){
 ensure();
 const el=document.getElementById('subl');if(!el)return;
 let r=[];try{r=await sel('subscriptions','active=eq.true&select=*&order=name.asc')}catch(e){el.innerHTML=empty('مش قادر أجيب الاشتراكات دلوقتي.');return}
 el.innerHTML=r.length?r.map(row).join(''):empty('مفيش اشتراكات لسه. ضيف أول واحد.');
 try{bindM('#subl',CFG.subs,r,paint)}catch(e){}
}
CFG.subs={table:'subscriptions',move:false,name:s=>s.name,
 clean:o=>{o.amount=(o.amount===''||o.amount==null)?null:Number(o.amount);o.remind_days=(o.remind_days===''||o.remind_days==null)?0:Number(o.remind_days);if(!o.next_date)o.next_date=null;if(!o.currency)o.currency='EGP';if(!o.cycle)o.cycle='monthly';o.placeholder=false},
 fields:s=>[{name:'name',label:'الاسم',req:1,val:s.name},
  {name:'amount',label:'المبلغ',type:'number',step:'0.01',val:s.amount},
  {name:'currency',label:'العملة',type:'select',opts:CUR,val:s.currency||'EGP'},
  {name:'cycle',label:'بتتجدد',type:'select',opts:CYC,val:s.cycle||'monthly'},
  {name:'next_date',label:'التجديد الجاي',type:'date',val:s.next_date||''},
  {name:'remind_days',label:'فكّرني قبلها بكام يوم',type:'number',val:(s.remind_days==null?3:s.remind_days)}]};
function add(){
 sheet('اشتراك جديد',CFG.subs.fields({remind_days:3,currency:'EGP',cycle:'monthly'}),async o=>{
  CFG.subs.clean(o);
  await ins('subscriptions',o);paint();
 });
}
try{const om=window.money;window.money=async function(){try{await om.apply(null,arguments)}catch(e){}paint()}}catch(e){}
try{if(typeof refreshAll==='function'){const orf=refreshAll;window.refreshAll=function(){orf();paint()}}}catch(e){}
paint();
})();
