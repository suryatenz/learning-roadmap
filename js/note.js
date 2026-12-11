{
const TOPICS=[['py','Python + Git'],['sql','SQL + data warehouse + dbt'],['pandas','Pandas & EDA'],['stats','Stats + A/B testing + product sense'],['bi','Power BI + Excel'],['ml','Classical ML'],['deploy','Deploy (FastAPI + Docker)'],['dl','Deep learning (light)'],['llm','LLM APIs'],['rag','RAG + evals'],['agents','Agents + automation tools'],['cloud','Cloud + MLOps + ML system design'],['dsa','DSA / problem solving'],['proj','Projects'],['beh','Behavioral prep']];
const TT=Object.fromEntries(TOPICS);
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ls={get:k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}};
let KEY=ls.get('rm-key'),DATA=null,files=[];
const MAXB=4.2*1024*1024;

$('topic').innerHTML=TOPICS.map(t=>`<option value="${t[0]}">${esc(t[1])}</option>`).join('');
$('text').value=ls.get('qn-draft');
function show(){ $('funlock').hidden=!!KEY; $('fnote').hidden=!KEY; $('recent').hidden=!KEY; if(KEY&&!matchMedia('(hover:none)').matches)$('text').focus() }
function msg(t,c){$('msg').textContent=t;$('msg').className='msg'+(c?' '+c:'')}
$('text').addEventListener('input',()=>ls.set('qn-draft',$('text').value));
$('topic').addEventListener('change',()=>ls.set('qn-topic',$('topic').value));

async function pull(){
 try{const r=await fetch('/api/data',{cache:'no-store',headers:KEY?{'x-edit-key':KEY}:{}});if(!r.ok)throw 0;if(KEY&&r.headers.get('x-key-ok')==='0'){locked();return}DATA=await r.json();}catch(e){return}
 const saved=ls.get('qn-topic'),t=DATA.topics||{};
 const cur=TOPICS.find(x=>(t[x[0]]||{}).status==='prog');
 $('topic').value=TT[saved]?saved:cur?cur[0]:'py';
 renderRecent();
}
function renderRecent(){
 if(!DATA)return;const day=iso(new Date()),out=[];
 for(const id in DATA.topics||{})(DATA.topics[id].notes||[]).forEach(n=>{if(n.date===day)out.push({id,n})});
 out.sort((a,b)=>String(b.n.id).localeCompare(String(a.n.id)));
 $('list').innerHTML=out.length?`<ul class="list">${out.map(x=>`<li>${esc(x.n.text)}<small>${esc(TT[x.id]||x.id)}${x.n.source?' · '+esc(x.n.source):''}</small>${(x.n.attachments||[]).map(a=>`<button type="button" class="att" data-att="${esc(a.path)}">📎 ${esc(a.name)}</button>`).join('')}</li>`).join('')}</ul>`:'<p class="empty">Nothing yet today.</p>';
}

// Phone photos are often 3-8 MB. Shrink big images to a sharp JPEG so they fit the upload limit.
async function shrink(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size<1.5*1024*1024)return file;
 try{
  const bmp=await createImageBitmap(file);const s=Math.min(1,2200/Math.max(bmp.width,bmp.height));
  const c=document.createElement('canvas');c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));if(!b||b.size>=file.size)return file;
  return new File([b],file.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'});
 }catch(e){return file}
}
function typeOf(f){if(f.type)return f.type;const e=(f.name.split('.').pop()||'').toLowerCase();return{pdf:'application/pdf',txt:'text/plain',md:'text/markdown',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',heic:'image/heic',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png'}[e]||''}
function renderFiles(){
 $('files').innerHTML=files.map((f,i)=>`<div class="f">${f.url?`<img src="${f.url}" alt="">`:'<b aria-hidden="true">📄</b>'}<span title="${esc(f.file.name)}">${esc(f.file.name)}</span><button type="button" data-rm="${i}" aria-label="Remove ${esc(f.file.name)}">×</button></div>`).join('');
}
$('attach').addEventListener('click',()=>$('pick').click());
$('pick').addEventListener('change',async()=>{
 const picked=[...$('pick').files];$('pick').value='';
 for(const raw of picked){
  if(files.length>=10){msg('Up to 10 files per note.','bad');break}
  const f=await shrink(raw);
  if(f.size>MAXB){msg(`${raw.name} is over 4 MB. Send it to Claude in chat instead.`,'bad');continue}
  if(!typeOf(f)){msg(`${raw.name}: use an image, PDF, text, Word or PowerPoint file.`,'bad');continue}
  files.push({file:f,url:/^image\/(jpeg|png|webp|gif)$/.test(f.type)?URL.createObjectURL(f):''});
 }
 renderFiles();
});
document.addEventListener('click',async e=>{
 const r=e.target.closest('[data-rm]');if(r){const x=files.splice(+r.dataset.rm,1)[0];if(x&&x.url)URL.revokeObjectURL(x.url);renderFiles();return}
 const a=e.target.closest('[data-att]');if(a){const w=window.open('','_blank');
  try{const res=await fetch('/api/file?p='+encodeURIComponent(a.dataset.att),{headers:{'x-edit-key':KEY}});if(!res.ok)throw 0;const u=URL.createObjectURL(await res.blob());if(w)w.location=u;else location.href=u}catch(x){w&&w.close();msg('Could not open that file.','bad')}}
});
function locked(){KEY='';ls.set('rm-key','');show();$('perr').textContent='Passcode no longer works. Enter it again.'}
async function upload(f){
 const r=await fetch('/api/file',{method:'POST',headers:{'content-type':typeOf(f),'x-edit-key':KEY,'x-file-name':encodeURIComponent(f.name)},body:f});
 if(r.status===401){locked();throw new Error('locked')}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(`${f.name}: ${j.error||'upload failed'}`);return j;
}
document.addEventListener('submit',async e=>{
 e.preventDefault();
 if(e.target.id==='funlock'){const k=$('pass').value;$('perr').textContent='';
  try{const r=await fetch('/api/topic',{method:'POST',headers:{'content-type':'application/json','x-edit-key':k},body:JSON.stringify({check:true})});
   if(r.ok){KEY=k;ls.set('rm-key',k);$('pass').value='';show();pull()}else $('perr').textContent=r.status===429?'Too many wrong tries. Wait 15 minutes and try again.':'Wrong passcode.'}
  catch(x){$('perr').textContent='Could not check right now.'}return}
 const text=$('text').value.trim(),topic=$('topic').value;
 if(!text&&!files.length){msg('Write something or attach a file first.','bad');return}
 $('save').disabled=$('attach').disabled=true;
 try{
  const att=[];for(let i=0;i<files.length;i++){msg(`Uploading ${i+1} of ${files.length}…`);att.push(await upload(files[i].file))}
  msg('Saving…');
  const r=await fetch('/api/note',{method:'POST',headers:{'content-type':'application/json','x-edit-key':KEY},body:JSON.stringify({topic,text,date:iso(new Date()),source:'Quick note',attachments:att})});
  if(r.status===401){locked();throw new Error('locked')}
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Could not save.');
  if(DATA){const t=DATA.topics[topic]||(DATA.topics[topic]={status:'not',notes:[],videos:[]});(t.notes=t.notes||[]).push(j.note);renderRecent()}
  files.forEach(f=>f.url&&URL.revokeObjectURL(f.url));files=[];renderFiles();
  $('text').value='';ls.set('qn-draft','');msg('Saved to '+TT[topic],'ok');
 }catch(x){if(x.message!=='locked')msg(x.message+' Your note is kept here, try again.','bad')}
 finally{$('save').disabled=$('attach').disabled=false}
});
$('text').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();$('fnote').requestSubmit()}});
show();pull();
}
