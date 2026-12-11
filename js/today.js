{
const TITLES={py:'Python + Git',sql:'SQL + data warehouse + dbt',pandas:'Pandas & EDA',stats:'Stats + A/B testing + product sense',bi:'Power BI + Excel',ml:'Classical ML',deploy:'Deploy (FastAPI + Docker)',dl:'Deep learning (light)',llm:'LLM APIs',rag:'RAG + evals',agents:'Agents + automation tools',cloud:'Cloud + MLOps + ML system design',dsa:'DSA / problem solving',proj:'Projects',beh:'Behavioral prep'};
const ORDER=['py','sql','pandas','stats','bi','ml','deploy','dl','llm','rag','agents','cloud'];
const SL={not:'Not started',prog:'In progress',done:'Done'};
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//i.test(String(u||''))?String(u):'';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])};
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const TODAY=iso(new Date());
const long=s=>parse(s).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
let DATA={topics:{}},SUM={},sel=TODAY,month=TODAY.slice(0,7),KEY='',ro=true;
try{KEY=localStorage.getItem('rm-key')||''}catch(e){}ro=!KEY;

// Build one record per date from everything saved on the roadmap.
function days(){
 const out={};const D=k=>out[k]||(out[k]={videos:[],notes:[],moves:[],problems:[],summary:'',own:false});
 const t=DATA.topics||{};
 for(const id in t){const s=t[id]||{};
  (s.notes||[]).forEach(n=>{if(n.date)D(n.date).notes.push({t:id,n})});
  (s.videos||[]).forEach(v=>{if(v.completedAt)D(v.completedAt).videos.push({t:id,v})});}
 (DATA.log||[]).forEach(l=>{if(l&&l.date&&TITLES[l.id])D(l.date).moves.push(l)});
 for(const k in SUM){if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&String(SUM[k]).trim())D(k).summary=String(SUM[k])}
 const dd=DATA.days||{};for(const k in dd){const x=dd[k]||{};const r=D(k);r.problems=Array.isArray(x.problems)?x.problems:[];if(x.summary){r.summary=x.summary;r.own=true}}
 for(const k in out){const r=out[k];r.score=r.videos.length+r.notes.length+r.moves.length*2+r.problems.length+(r.summary?1:0)}
 return out;
}
const level=s=>!s?0:s<=2?1:s<=4?2:s<=7?3:4;

function streaks(all){
 const on=k=>all[k]&&all[k].score>0;
 let cur=0,k=on(TODAY)?TODAY:add(TODAY,-1);while(on(k)){cur++;k=add(k,-1)}
 const keys=Object.keys(all).filter(on).sort();let best=0,run=0,prev='';
 keys.forEach(x=>{run=prev&&add(prev,1)===x?run+1:1;best=Math.max(best,run);prev=x});
 return {cur,best,total:keys.length,todayOn:on(TODAY)};
}
function renderStats(all){
 const s=streaks(all);let wk={p:0,v:0,n:0};
 for(let i=0;i<7;i++){const r=all[add(TODAY,-i)];if(r){wk.p+=r.problems.length;wk.v+=r.videos.length;wk.n+=r.notes.length}}
 const t=DATA.topics||{},curT=ORDER.find(id=>(t[id]||{}).status==='prog'),done=ORDER.filter(id=>(t[id]||{}).status==='done').length;
 $('stats').innerHTML=`<div class="stat"><b>${s.cur} day${s.cur===1?'':'s'}</b><span>Current streak${s.cur&&!s.todayOn?' · study today to keep it':''}</span></div>
 <div class="stat"><b>${s.best}</b><span>Longest streak · ${s.total} study day${s.total===1?'':'s'} in all</span></div>
 <div class="stat"><b>${wk.v} · ${wk.n} · ${wk.p}</b><span>Last 7 days: videos · notes · problems</span></div>
 <div class="stat"><b>${done} of 12</b><span>Topics done${curT?' · now on '+esc(TITLES[curT]):''}</span></div>`;
}
function renderCal(all){
 const [y,m]=month.split('-').map(Number),first=new Date(y,m-1,1),n=new Date(y,m,0).getDate(),pad=(first.getDay()+6)%7;
 $('mon').textContent=first.toLocaleDateString(undefined,{month:'long',year:'numeric'});
 $('next').disabled=month>=TODAY.slice(0,7);
 let h=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="wd">${d}</div>`).join('');
 for(let i=0;i<pad;i++)h+='<div class="d blank"></div>';
 for(let d=1;d<=n;d++){const k=month+'-'+String(d).padStart(2,'0'),r=all[k],fut=k>TODAY;
  h+=`<button class="d${fut?' fut':''}${k===TODAY?' today':''}${k===sel?' sel':''}" data-k="${k}" data-l="${fut?0:level(r&&r.score)}" ${fut?'disabled':''} aria-label="${esc(long(k))}${r&&r.score?', studied':''}" aria-pressed="${k===sel}">${d}</button>`}
 $('grid').innerHTML=h;
}
const attHtml=n=>(n.attachments||[]).map(a=>ro?`<span class="att">📎 Attachment (private)</span>`:`<button class="att" data-att="${esc(a.path)}" data-type="${esc(a.type)}" title="${esc(a.name)}">📎 ${esc(a.name)}</button>`).join('');
function renderDay(all){
 const r=all[sel]||{videos:[],notes:[],moves:[],problems:[],summary:''};
 const chip=(n,w)=>`<span class="chip${n?' on':''}">${n} ${w}${n===1?'':'s'}</span>`;
 $('day').innerHTML=`<div class="dh"><h2>${sel===TODAY?'Today':esc(long(sel))}</h2>${sel===TODAY?`<span class="sub">${esc(long(sel))}</span>`:''}</div>
 <div class="chips">${chip(r.videos.length,'video')}${chip(r.notes.length,'note')}${chip(r.moves.length,'topic move')}${chip(r.problems.length,'problem')}</div>
 <h3>Summary</h3>${r.summary?`<p class="summary">${esc(r.summary)}</p><div class="who">${r.own?'Written on this page':'Written by Claude from the day’s chats'}</div>`:`<p class="empty">${sel===TODAY?'No summary yet. Claude adds one from the day’s chats.':'No summary for this day.'}</p>`}
 <div class="ed edit"><button class="btn g" id="esum">${r.own?'Edit summary':'Write my own summary'}</button></div>
 <form id="fsum" class="edit" hidden><label>Summary for this day<textarea name="summary">${esc(r.own?r.summary:'')}</textarea></label><p class="err"></p><div style="display:flex;gap:8px"><button class="btn">Save summary</button><button type="button" class="btn g" data-cancel>Cancel</button></div></form>
 <h3>Topics moved</h3>${r.moves.length?`<ul class="list">${r.moves.map(l=>`<li><div class="b"><span class="tl">${esc(TITLES[l.id])}</span><small>${esc(SL[l.from]||l.from)} → ${esc(SL[l.to]||l.to)}</small></div></li>`).join('')}</ul>`:'<p class="empty">No topic changes.</p>'}
 <h3>Videos finished</h3>${r.videos.length?`<ul class="list">${r.videos.map(x=>{const u=safeUrl(x.v.url);return `<li><div class="b">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(x.v.title||u)}</a>`:esc(x.v.title)}<small><span class="tl">${esc(TITLES[x.t]||x.t)}</span>${x.v.teacher?' · '+esc(x.v.teacher):''}</small></div></li>`}).join('')}</ul>`:'<p class="empty">No videos finished.</p>'}
 <h3>Notes added</h3>${r.notes.length?`<ul class="list">${r.notes.map(x=>`<li><div class="b">${esc(x.n.text)}<small><span class="tl">${esc(TITLES[x.t]||x.t)}</span>${x.n.source?' · '+esc(x.n.source):''}</small>${attHtml(x.n)}</div></li>`).join('')}</ul>`:'<p class="empty">No notes.</p>'}
 <h3>Problems solved (${r.problems.length})</h3>${r.problems.length?`<ul class="list">${r.problems.map(p=>{const u=safeUrl(p.url);return `<li><div class="b">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(p.title)}</a>`:esc(p.title)}<small>${[p.platform,p.level].filter(Boolean).map(esc).join(' · ')}</small></div><button class="del edit" data-pdel="${esc(p.id)}">Remove</button></li>`}).join('')}</ul>`:'<p class="empty">No problems logged.</p>'}
 <form id="fprob" class="edit"><b style="font-size:15px">Log a problem</b><div class="row"><label>Problem<input name="title" required placeholder="Two Sum"></label><label>Site<select name="platform"><option>LeetCode</option><option>StrataScratch</option><option>HackerRank</option><option>DataLemur</option><option>Other</option></select></label><label>Level<select name="level"><option>Easy</option><option>Medium</option><option>Hard</option><option value="">None</option></select></label></div><label>Link (optional)<input name="url" type="url" placeholder="https://leetcode.com/problems/two-sum/"></label><p class="err"></p><div><button class="btn">Add problem</button></div></form>`;
}
function render(){const all=days();$('app').classList.toggle('ro',ro);renderStats(all);renderCal(all);renderDay(all)}

function setState(t){$('state').textContent=t}
function syncLock(){$('lock').textContent=ro?'Unlock editing':'Lock'}
function lockUp(msg){KEY='';ro=true;try{localStorage.removeItem('rm-key')}catch(e){}syncLock();setState(msg);render()}
async function post(body){
 const r=await fetch('/api/day',{method:'POST',headers:{'content-type':'application/json','x-edit-key':KEY},body:JSON.stringify(body)});
 if(r.status===401){lockUp('Passcode no longer works. Unlock again.');throw new Error('Unlock again.')}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Could not save.');
 DATA.days=DATA.days||{};if(j.day)DATA.days[body.date]=j.day;else delete DATA.days[body.date];setState('Saved');render();
}
async function pull(first){
 try{
  const [a,b]=await Promise.all([fetch('/api/data',{cache:'no-store',headers:KEY?{'x-edit-key':KEY}:{}}),fetch('/data/summaries.json',{cache:'no-store'}).catch(()=>null)]);
  if(!a.ok)throw 0;if(KEY&&a.headers.get('x-key-ok')==='0')lockUp('Passcode no longer works. Unlock again.');DATA=await a.json();if(!DATA||typeof DATA.topics!=='object')DATA={topics:{}};
  if(b&&b.ok){try{SUM=await b.json()}catch(e){SUM={}}}
  if(first)setState(ro?'View only':'Editing unlocked');render();
 }catch(e){if(first){setState('Saved progress can’t be reached right now.');render()}}
}

document.addEventListener('click',async e=>{
 const d=e.target.closest('.d[data-k]');if(d&&!d.disabled){sel=d.dataset.k;render();if(matchMedia('(max-width:900px)').matches)$('day').scrollIntoView({behavior:'smooth'});return}
 if(e.target.id==='prev'||e.target.id==='next'){const[y,m]=month.split('-').map(Number),dt=new Date(y,m-1+(e.target.id==='prev'?-1:1),1);month=iso(dt).slice(0,7);render();return}
 if(e.target.id==='esum'){$('fsum').hidden=false;$('fsum').querySelector('textarea').focus();return}
 if(e.target.matches('[data-cancel]')){e.target.closest('form').hidden=true;return}
 const p=e.target.closest('[data-pdel]');if(p){if(!p.classList.contains('sure')){p.classList.add('sure');p.textContent='Tap again to remove';setTimeout(()=>{if(p.isConnected){p.classList.remove('sure');p.textContent='Remove'}},3000);return}
  try{await post({date:sel,delProblem:p.dataset.pdel})}catch(x){setState(x.message)}return}
 const a=e.target.closest('[data-att]');if(a){openAtt(a.dataset.att);return}
});
async function openAtt(path){
 const w=window.open('','_blank');
 try{const r=await fetch('/api/file?p='+encodeURIComponent(path),{headers:{'x-edit-key':KEY}});if(r.status===401){w&&w.close();lockUp('Unlock again to open files.');return}if(!r.ok)throw 0;
  const url=URL.createObjectURL(await r.blob());if(w)w.location=url;else location.href=url}
 catch(x){w&&w.close();setState('Could not open that file.')}
}
document.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,err=f.querySelector('.err');if(err)err.textContent='';
 if(f.id==='funlock'){const k=$('pass').value;
  try{const r=await fetch('/api/topic',{method:'POST',headers:{'content-type':'application/json','x-edit-key':k},body:JSON.stringify({check:true})});
   if(r.ok){KEY=k;ro=false;try{localStorage.setItem('rm-key',k)}catch(x){}f.hidden=true;$('pass').value='';syncLock();setState('Editing unlocked');render();pull(false);r.json().then(j=>{if(j&&j.weak)setTimeout(()=>setState('Unlocked. Your passcode is short: set a longer EDIT_KEY in Vercel.'),50)}).catch(()=>{});}else $('perr').textContent=r.status===429?'Too many wrong tries. Wait 15 minutes and try again.':'Wrong passcode.'}
  catch(x){$('perr').textContent='Could not check right now.'}return}
 const fd=new FormData(f),btn=f.querySelector('.btn');btn.disabled=true;
 try{
  if(f.id==='fsum')await post({date:sel,summary:String(fd.get('summary')||'')});
  else if(f.id==='fprob'){const url=String(fd.get('url')||'').trim();if(url&&!safeUrl(url))throw new Error('Use a full link that starts with https://');
   await post({date:sel,addProblem:{title:String(fd.get('title')||'').trim(),url,platform:fd.get('platform'),level:fd.get('level')}})}
 }catch(x){if(err)err.textContent=x.message;btn.disabled=false}
});
$('lock').addEventListener('click',()=>{if(!ro){lockUp('View only');return}$('funlock').hidden=false;$('pass').focus()});
$('ucancel').addEventListener('click',()=>{$('funlock').hidden=true});
syncLock();render();pull(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!document.activeElement?.closest('form'))pull(false)});
}
