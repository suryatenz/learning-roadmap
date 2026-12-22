{
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let SQLP=null;const engine=()=>SQLP||(SQLP=initSqlJs({locateFile:f=>'/vendor/'+f}));
const cell=v=>v===null?'<span class="null">NULL</span>':esc(v);
const table=r=>`<table><thead><tr>${r.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.values.slice(0,200).map(row=>`<tr>${row.map(v=>`<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
async function fresh(){const S=await engine();const db=new S.Database();db.exec(window.SQL_SEED);return db}
async function run(){
 const sql=$('ed').value,out=$('out');try{localStorage.setItem('sqlp-draft',sql)}catch(e){}
 if(!sql.trim()){out.innerHTML='<p class="msg">Write a query first.</p>';return}
 let db;try{db=await fresh();const res=db.exec(sql);
  out.innerHTML=res.length?res.map(r=>`<p class="msg">${r.values.length} row${r.values.length===1?'':'s'}</p>`+table(r)).join(''):`<p class="msg">Done. No rows returned.</p>`;
 }catch(e){out.innerHTML=`<p class="msg err">${esc(e.message||e)}</p>`}finally{try{db&&db.close()}catch(e){}}
}
async function tables(){
 let db;try{db=await fresh();
  $('tables').innerHTML=window.SQL_TABLES.map(t=>{const cols=db.exec(`PRAGMA table_info(${t})`)[0].values.map(v=>v[1]).join(', ');
   return `<button class="tbl" type="button" data-t="${t}"><b>${t}</b><span>${esc(cols)}</span></button>`}).join('');
 }catch(e){$('tables').innerHTML='<p class="hint">Could not load the tables. Reload the page.</p>'}finally{try{db&&db.close()}catch(e){}}
}
let SAVED=[];try{SAVED=JSON.parse(localStorage.getItem('sqlp-saved')||'[]')||[]}catch(e){}
const store=()=>{try{localStorage.setItem('sqlp-saved',JSON.stringify(SAVED))}catch(e){}};
function renderSaved(){$('saved').innerHTML=SAVED.length?SAVED.map((s,i)=>`<li><button class="nm" type="button" data-load="${i}">${esc(s.name)}</button><button class="del" type="button" data-del="${i}">Delete</button></li>`).join(''):'<li class="hint">Nothing saved yet.</li>'}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='run')run();
 else if(b.dataset.t){$('ed').value='SELECT * FROM '+b.dataset.t+';';run();window.scrollTo({top:0,behavior:'smooth'})}
 else if(b.id==='save'){const sql=$('ed').value.trim();if(!sql)return;const name=$('name').value.trim()||sql.slice(0,40);SAVED.unshift({name,sql});store();$('name').value='';renderSaved()}
 else if(b.dataset.load){$('ed').value=SAVED[+b.dataset.load].sql;run();window.scrollTo({top:0,behavior:'smooth'})}
 else if(b.dataset.del){if(b.dataset.sure){SAVED.splice(+b.dataset.del,1);store();renderSaved()}else{b.dataset.sure='1';b.textContent='Tap again'}}
});
$('ed').addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}
 if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();const t=e.target,s=t.selectionStart;t.setRangeText('  ',s,t.selectionEnd,'end')}});
try{$('ed').value=localStorage.getItem('sqlp-draft')||''}catch(e){}
tables();renderSaved();
}
