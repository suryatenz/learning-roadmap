{
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LC=s=>'https://leetcode.com/problems/'+s+'/';
const DL=s=>'https://datalemur.com/questions/'+s;

// Sample tables. Every run starts from a fresh copy of these.
const SEED=`
CREATE TABLE departments(id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Sales'),(3,'Marketing'),(4,'HR');
CREATE TABLE employees(id INTEGER PRIMARY KEY, name TEXT, email TEXT, dept_id INTEGER, manager_id INTEGER, salary INTEGER, hire_date TEXT);
INSERT INTO employees VALUES
(1,'Asha','asha@co.com',1,NULL,150000,'2019-03-01'),(2,'Ben','ben@co.com',1,1,120000,'2020-06-15'),
(3,'Chen','chen@co.com',1,1,120000,'2021-01-10'),(4,'Dev','dev@co.com',1,2,95000,'2022-07-01'),
(5,'Ema','ema@co.com',1,2,130000,'2023-02-20'),(6,'Farah','farah@co.com',2,NULL,110000,'2018-11-05'),
(7,'Gil','gil@co.com',2,6,70000,'2021-09-12'),(8,'Hana','hana@co.com',2,6,70000,'2022-03-03'),
(9,'Ivan','ivan@co.com',2,6,82000,'2024-01-08'),(10,'Jia','jia@co.com',3,NULL,90000,'2020-04-18'),
(11,'Kofi','kofi@co.com',3,10,96000,'2023-05-30'),(12,'Lena','ben@co.com',3,10,60000,'2025-08-01'),
(13,'Mo','mo@co.com',NULL,1,50000,'2026-01-15');
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, city TEXT, referee_id INTEGER, signup_date TEXT);
INSERT INTO customers VALUES
(1,'Will','Houston',NULL,'2025-01-05'),(2,'Jane','Austin',NULL,'2025-02-11'),(3,'Alex','Houston',2,'2025-03-20'),
(4,'Bill','Dallas',NULL,'2025-05-02'),(5,'Zack','Austin',1,'2025-07-19'),(6,'Mark','Houston',2,'2025-09-30'),
(7,'Nina','Dallas',5,'2026-01-12'),(8,'Omar','Austin',NULL,'2026-02-14');
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
INSERT INTO products VALUES
(1,'Laptop','Electronics',899),(2,'Headphones','Electronics',79),(3,'Phone case','Electronics',15),
(4,'Desk','Furniture',249),(5,'Chair','Furniture',120),(6,'Notebook','Office',4.5),
(7,'Pen pack','Office',9.99),(8,'Monitor','Electronics',189);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, status TEXT, amount REAL);
INSERT INTO orders(id,customer_id,order_date,status) VALUES
(101,1,'2025-11-20','delivered'),(102,1,'2026-01-08','delivered'),(103,1,'2026-03-14','delivered'),
(104,2,'2026-01-22','delivered'),(105,2,'2026-02-05','cancelled'),(106,3,'2026-02-11','delivered'),
(107,3,'2026-04-02','delivered'),(108,5,'2026-02-27','delivered'),(109,5,'2026-03-03','delivered'),
(110,5,'2026-05-19','delivered'),(111,6,'2026-03-21','delivered'),(112,6,'2026-04-18','returned'),
(113,7,'2026-05-02','delivered'),(114,7,'2026-06-10','delivered');
CREATE TABLE order_items(order_id INTEGER, product_id INTEGER, qty INTEGER);
INSERT INTO order_items VALUES
(101,1,1),(101,2,1),(102,3,2),(103,8,1),(104,6,10),(104,7,2),(105,4,1),(106,1,1),(106,3,1),(107,2,1),
(108,1,1),(108,2,2),(108,3,1),(108,8,1),(109,5,2),(110,6,5),(111,4,1),(111,5,1),(112,2,1),(113,7,3),(114,8,2);
UPDATE orders SET amount=(SELECT ROUND(SUM(oi.qty*p.price),2) FROM order_items oi JOIN products p ON p.id=oi.product_id WHERE oi.order_id=orders.id);
CREATE TABLE transactions(id INTEGER PRIMARY KEY, user_id INTEGER, amount REAL, txn_date TEXT);
INSERT INTO transactions VALUES
(1,111,100.50,'2026-01-08'),(2,111,55.00,'2026-01-10'),(3,121,36.00,'2026-01-18'),(4,145,24.99,'2026-01-26'),
(5,111,89.60,'2026-02-05'),(6,145,45.30,'2026-02-28'),(7,121,22.20,'2026-04-01'),(8,121,67.90,'2026-04-03'),
(9,263,156.00,'2026-04-11'),(10,145,68.00,'2026-05-02'),(11,111,12.00,'2026-05-09');
CREATE TABLE logins(user_id INTEGER, login_date TEXT);
INSERT INTO logins VALUES
(1,'2026-03-01'),(1,'2026-03-02'),(1,'2026-03-03'),(1,'2026-03-05'),(1,'2026-04-07'),
(2,'2026-03-01'),(2,'2026-03-03'),(2,'2026-04-02'),(2,'2026-05-11'),
(3,'2026-03-02'),(3,'2026-03-03'),(3,'2026-03-03'),(3,'2026-04-10'),
(4,'2026-04-01'),(4,'2026-04-02'),(4,'2026-04-03'),(4,'2026-04-04'),
(5,'2026-05-03');`;
const TABLES=['employees','departments','customers','orders','order_items','products','transactions','logins'];

const LEVELS={1:'Basics',2:'Aggregation and joins',3:'Subqueries, CTEs and self joins',4:'Window functions',5:'Real job level'};
// mcq: [options, index of the right one]. sql: has a SQL box. ask: a written "why" box with this prompt.
const Q=[
 {id:'q1',l:1,t:'Order of execution',p:'In what order does the database logically process these clauses?',
  mcq:[['SELECT → FROM → WHERE → GROUP BY → ORDER BY','FROM → WHERE → GROUP BY → SELECT → ORDER BY','FROM → SELECT → WHERE → GROUP BY → ORDER BY','WHERE → FROM → GROUP BY → ORDER BY → SELECT'],1],
  ask:'Why can ORDER BY use a column alias from SELECT, but WHERE can\'t?'},
 {id:'q2',l:1,t:'Customers not referred by customer 2',p:'Return the names of customers who were NOT referred by the customer with id = 2. Customers with no referrer count too.',src:['LeetCode 584',LC('find-customer-referee')],sql:1,ask:'Why does a plain referee_id <> 2 miss some people?'},
 {id:'q3',l:1,t:'Filter and sort',p:'List the name and salary of employees in Engineering (dept_id 1) or Sales (dept_id 2) who earn more than 70,000. Highest salary first.',sql:1},
 {id:'q4',l:1,t:'CASE labels',p:'For every product, show its name, price and a label: "budget" if price < 20, "mid" if 20 to 100, "premium" if over 100.',sql:1},
 {id:'q5',l:1,t:'DELETE vs TRUNCATE vs DROP',p:'You need to empty a 50-million-row log table but keep the table itself. What is the best choice?',
  mcq:[['DROP TABLE logs','DELETE FROM logs (no WHERE)','TRUNCATE TABLE logs','DELETE FROM logs WHERE 1 = 0'],2],
  ask:'Explain the difference between the three. When would you still use DELETE?'},

 {id:'q6',l:2,t:'Duplicate emails',p:'Find every email that appears more than once in employees.',src:['LeetCode 182',LC('duplicate-emails')],sql:1},
 {id:'q7',l:2,t:'Customers who never ordered',p:'Return the names of customers who have never placed an order. Write it two ways (for example LEFT JOIN and NOT EXISTS), separated by a semicolon.',src:['LeetCode 183',LC('customers-who-never-order')],sql:1,ask:'Which way would you use at work, and why?'},
 {id:'q8',l:2,t:'Headcount per department',p:'For every department, show its name, the number of employees and the average salary. Departments with no employees must show 0.',sql:1},
 {id:'q9',l:2,t:'COUNT variants',p:'employees has 13 rows. One row has dept_id = NULL, and the rest are spread over departments 1, 2 and 3. What does this return?\nSELECT COUNT(*), COUNT(dept_id), COUNT(DISTINCT dept_id) FROM employees;',
  mcq:[['13, 13, 4','13, 12, 3','12, 12, 3','13, 12, 4'],1],ask:'What is the difference between WHERE and HAVING? Give an example where you need HAVING.'},
 {id:'q10',l:2,t:'LEFT JOIN with a WHERE',p:'SELECT d.name, e.name\nFROM departments d LEFT JOIN employees e ON e.dept_id = d.id\nWHERE e.salary > 80000;\n\nHR has no employees. What happens to HR?',
  mcq:[['HR shows once, with NULL for the employee','HR disappears: the WHERE turns it into an inner join','The query errors','HR shows with salary 0'],1],ask:'How would you change the query so HR still shows up?'},
 {id:'q11',l:2,t:'Orders histogram',p:'For orders placed in 2026, find how many customers placed 1 order, how many placed 2, and so on. Output: order_count, num_customers.',src:['DataLemur: Twitter histogram of tweets',DL('sql-histogram-tweets')],sql:1},

 {id:'q12',l:3,t:'Second highest salary',p:'Return the second highest distinct salary as second_highest. If there is none, return NULL.',src:['LeetCode 176',LC('second-highest-salary')],sql:1,ask:'Why do ties matter here, and how does your query handle them?'},
 {id:'q13',l:3,t:'Earning more than their manager',p:'Return the names of employees who earn more than their own manager.',src:['LeetCode 181',LC('employees-earning-more-than-their-managers')],sql:1},
 {id:'q14',l:3,t:'Above department average',p:'Return employees whose salary is above the average salary of their own department. Show name, dept_id, salary and the department average.',sql:1,ask:'Did you use a correlated subquery, a CTE or a window function? Why that one?'},
 {id:'q15',l:3,t:'The NOT IN trap',p:'SELECT name FROM customers\nWHERE id NOT IN (SELECT referee_id FROM customers);\n\nreferee_id has NULLs in it. What does this return?',
  mcq:[['Customers who never referred anyone','All customers','No rows at all','An error'],2],ask:'Why does that happen, and how do you fix it?'},
 {id:'q16',l:3,t:'Bought every Electronics product',p:'Return the ids of customers who have bought every product in the Electronics category (across all their orders).',src:['LeetCode 1045',LC('customers-who-bought-all-products')],sql:1},

 {id:'q17',l:4,t:'Top 3 salaries per department',p:'For each department, return the employees whose salary is among the top 3 distinct salaries in that department. Show department name, employee name and salary.',src:['LeetCode 185',LC('department-top-three-salaries')],sql:1,ask:'Why DENSE_RANK and not ROW_NUMBER here?'},
 {id:'q18',l:4,t:'Each user\'s third transaction',p:'Return user_id, amount and txn_date of the third transaction of every user (by date).',src:['DataLemur: Uber user\'s third transaction',DL('sql-third-transaction')],sql:1},
 {id:'q19',l:4,t:'Month-over-month revenue growth',p:'Using delivered orders only, show each month of 2026 with its revenue, the previous month\'s revenue and the growth % (rounded to 1 decimal).',src:['DataLemur: Wayfair year-on-year growth',DL('yoy-growth-rate')],sql:1},
 {id:'q20',l:4,t:'Logged in 3+ days in a row',p:'Return the user_ids of users who logged in on 3 or more consecutive days. Watch out: logins can have the same day twice.',src:['Gaps and islands, like LeetCode 180',LC('consecutive-numbers')],sql:1,ask:'Explain the trick you used to find the streaks.'},
 {id:'q21',l:4,t:'Ranking ties, and deleting duplicates',p:'Salaries sorted high to low are 120, 120, 95. What do ROW_NUMBER, RANK and DENSE_RANK give the 95 row?\n\nThen in the SQL box: delete duplicate emails from employees, keeping the row with the lowest id (end with SELECT * FROM employees; to check).',
  mcq:[['3, 3, 2','3, 2, 2','2, 3, 2','3, 3, 3'],0],src:['LeetCode 196',LC('delete-duplicate-emails')],sql:1},

 {id:'q22',l:5,t:'Day-1 retention',p:'What share of users logged in again on the day right after their first login? Return one number, rounded to 2 decimals.',src:['LeetCode 550',LC('game-play-analysis-iv')],sql:1},
 {id:'q23',l:5,t:'Monthly active user retention',p:'For each month, count the users who were active that month AND also active in the month before. Output: month, retained_users.',src:['DataLemur: Facebook active user retention',DL('user-retention')],sql:1},
 {id:'q24',l:5,t:'Median without MEDIAN',p:'Find the median order amount across all orders, without a built-in MEDIAN or PERCENTILE function.',src:['LeetCode 569',LC('median-employee-salary')],sql:1,ask:'How does your query handle an even number of rows?'},
 {id:'q25',l:5,t:'Indexes and why queries are slow',p:'orders has 50 million rows and an index on order_date. Which filter can use that index?',
  mcq:[['WHERE YEAR(order_date) = 2026','WHERE order_date >= \'2026-01-01\' AND order_date < \'2027-01-01\'','Both','Neither'],1],
  ask:'Why? And with a composite index on (customer_id, order_date), which of these can use it: a filter on customer_id only, on order_date only, or on both? What would you look for in EXPLAIN?'},
 {id:'q26',l:5,t:'Design: food delivery app',p:'No SQL box for this one. Answer in words or as CREATE TABLE lines.',ask:'1) Design the main tables for a food delivery app (customers, restaurants, menu items, orders, deliveries): keys and how they link. 2) For analytics, sketch a star schema: what is the fact table and what are the dimensions? 3) When would you denormalize, and what does it cost you?'}
];

// Answers live in this browser only.
const AK='sqltest-answers';
let A={};try{A=JSON.parse(localStorage.getItem(AK)||'{}')||{}}catch(e){A={}}
const saveA=()=>{try{localStorage.setItem(AK,JSON.stringify(A))}catch(e){}};
const ans=id=>A[id]||(A[id]={});
let R={};// grading Claude pushes to /data/tests/sql-results.json

// SQL runner (sql.js, SQLite compiled to WebAssembly).
let SQLP=null;
const engine=()=>SQLP||(SQLP=initSqlJs({locateFile:f=>'/vendor/'+f}));
function cell(v){if(v===null)return '<span class="null">NULL</span>';if(v instanceof Uint8Array)return '[blob]';return esc(v)}
function table(r){return `<table><thead><tr>${r.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.values.slice(0,200).map(row=>`<tr>${row.map(v=>`<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>${r.values.length>200?`<p class="msg">Showing 200 of ${r.values.length} rows.</p>`:''}`}
async function run(sql,out){
 if(!sql.trim()){out.innerHTML='<p class="msg">Write a query first.</p>';return}
 out.innerHTML='<p class="msg">Running…</p>';
 let db;
 try{const S=await engine();db=new S.Database();db.exec(SEED);
  const res=db.exec(sql);
  if(!res.length){out.innerHTML=`<p class="msg">Done. No rows returned (${db.getRowsModified()} rows changed).</p>`;return}
  out.innerHTML=res.map((r,i)=>(res.length>1?`<p class="msg"><b>Result ${i+1}</b> · ${r.values.length} row${r.values.length===1?'':'s'}</p>`:`<p class="msg">${r.values.length} row${r.values.length===1?'':'s'}</p>`)+table(r)).join('');
 }catch(e){out.innerHTML=`<p class="msg err">${esc(e&&e.message||'Could not run the SQL engine. Check your connection and reload.')}</p>`}
 finally{try{db&&db.close()}catch(e){}}
}

function gradeHtml(id){const g=(R.perQ||{})[id];if(!g)return '';const w={right:'Right',partial:'Partly right',wrong:'Missed'}[g.verdict]||'Graded';
 return `<div class="grade ${esc(g.verdict)}"><b>Claude's grade: ${w}</b>${esc(g.note||'')}</div>`}
function qHtml(q,i){
 const a=ans(q.id);let h=`<article class="q" id="${q.id}"><div class="qh"><span class="num">${i+1}.</span><h3>${esc(q.t)}</h3><span class="tag">${q.mcq?'MCQ':'Q&A'}</span></div><p class="prompt">${esc(q.p)}</p>`;
 if(q.src)h+=`<p class="src">Based on <a href="${esc(q.src[1])}" target="_blank" rel="noopener">${esc(q.src[0])}</a></p>`;
 if(q.mcq){h+=`<div class="opts" role="radiogroup">${q.mcq[0].map((o,k)=>`<label class="opt${a.mcq===k?(k===q.mcq[1]?' right':' wrong'):''}"><input type="radio" name="${q.id}" value="${k}"${a.mcq===k?' checked':''}><span>${String.fromCharCode(97+k)}) ${esc(o)}</span></label>`).join('')}</div><p class="fb ${a.mcq==null?'':a.mcq===q.mcq[1]?'ok':'no'}" id="fb-${q.id}">${fbText(q,a.mcq)}</p>`}
 if(q.sql)h+=`<label class="l" for="sql-${q.id}">Your SQL</label><textarea id="sql-${q.id}" class="sql" data-q="${q.id}" data-k="sql" spellcheck="false">${esc(a.sql||'')}</textarea><div class="bar"><button class="btn" type="button" data-run="${q.id}">Run</button><span class="hint">Ctrl/Cmd + Enter also runs</span></div><div class="out" id="out-${q.id}"></div>`;
 if(q.ask)h+=`<label class="l" for="txt-${q.id}">${esc(q.ask)}</label><textarea id="txt-${q.id}" class="txt" data-q="${q.id}" data-k="text">${esc(a.text||'')}</textarea>`;
 return h+gradeHtml(q.id)+'</article>';
}
function fbText(q,v){if(v==null)return '';return v===q.mcq[1]?'Correct.':'Not quite. The answer is '+String.fromCharCode(97+q.mcq[1])+'.'}
function render(){
 let h='',i=0;
 for(const l of [1,2,3,4,5]){const qs=Q.filter(q=>q.l===l);
  h+=`<h2>Level ${l}: ${LEVELS[l]}</h2><p class="lvl-sub">${qs.length} questions. Miss 3 or more here and stop.</p>`;
  qs.forEach(q=>{h+=qHtml(q,i++)})}
 $('quiz').innerHTML=h;
 $('tbtns').innerHTML=TABLES.map(t=>`<button class="btn g" type="button" data-table="${t}">${t}</button>`).join('');
}

// Results and gaps, written by Claude after grading.
function renderResults(){
 if(!R||!R.gradedAt){$('results').innerHTML='';return}
 const added=new Set(JSON.parse(localStorage.getItem('sqltest-gaps-added')||'[]'));
 const gaps=Array.isArray(R.gaps)?R.gaps:[];
 $('results').innerHTML=`<div class="box res"><h3>Your result: Level ${esc(R.level)}${R.levelName?' · '+esc(R.levelName):''}</h3><p class="hint" style="margin:2px 0 8px">Graded by Claude on ${esc(R.gradedAt)}</p>${R.summary?`<p style="margin:0;white-space:pre-wrap">${esc(R.summary)}</p>`:''}
 ${gaps.length?`<h3 style="margin-top:16px">What we missed</h3><ul class="gaps">${gaps.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>
 <div class="bar"><button class="btn" type="button" id="addgaps"${gaps.every(g=>added.has(g))?' disabled':''}>${gaps.every(g=>added.has(g))?'Added to SQL notes':'Add these to my SQL notes'}</button></div><p class="state" id="gstate"></p>`:''}</div>`;
}
async function addGaps(){
 let key='';try{key=localStorage.getItem('rm-key')||''}catch(e){}
 if(!key){$('gstate').textContent='Unlock editing on the Roadmap page first, then come back and tap again.';return}
 const added=new Set(JSON.parse(localStorage.getItem('sqltest-gaps-added')||'[]'));
 const todo=(R.gaps||[]).filter(g=>!added.has(g));$('gstate').textContent='Adding…';
 const d=new Date(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 for(const g of todo){
  const r=await fetch('/api/note',{method:'POST',headers:{'content-type':'application/json','x-edit-key':key},body:JSON.stringify({topic:'sql',text:'SQL test gap: '+g,source:'SQL test',date:day})}).catch(()=>null);
  if(!r||!r.ok){$('gstate').textContent=r&&r.status===401?'Passcode no longer works. Unlock again on the Roadmap page.':'Could not add all of them. Try again.';break}
  added.add(g);localStorage.setItem('sqltest-gaps-added',JSON.stringify([...added]));
 }
 renderResults();if((R.gaps||[]).every(g=>added.has(g)))$('gstate').textContent='Added to your SQL topic notes.';
}

function exportText(){
 const L=['SQL level test answers ('+new Date().toISOString().slice(0,10)+')',''];
 let i=0;
 for(const q of Q){i++;const a=A[q.id]||{};const has=a.mcq!=null||(a.sql||'').trim()||(a.text||'').trim();
  L.push(`Q${i} [Level ${q.l}] ${q.t}`);
  if(!has){L.push('(skipped)','');continue}
  if(q.mcq)L.push(`MCQ: ${a.mcq!=null?String.fromCharCode(97+a.mcq)+') '+q.mcq[0][a.mcq]+(a.mcq===q.mcq[1]?' (correct)':' (wrong)'):'(no pick)'}`);
  if(q.sql)L.push('SQL:',(a.sql||'').trim()||'(none)');
  if(q.ask)L.push('Why: '+((a.text||'').trim()||'(none)'));
  L.push('');
 }
 return L.join('\n');
}

document.addEventListener('change',e=>{const t=e.target;if(t.type==='radio'){const q=Q.find(x=>x.id===t.name);if(!q)return;ans(q.id).mcq=+t.value;saveA();
 t.closest('.opts').querySelectorAll('.opt').forEach((o,k)=>{o.classList.remove('right','wrong');if(k===+t.value)o.classList.add(k===q.mcq[1]?'right':'wrong')});
 const fb=$('fb-'+q.id);fb.textContent=fbText(q,+t.value);fb.className='fb '+(+t.value===q.mcq[1]?'ok':'no')}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.q){ans(t.dataset.q)[t.dataset.k]=t.value;saveA()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.run){const id=b.dataset.run;run((id==='scratch'?$('scratch'):$('sql-'+id)).value,$('out-'+id))}
 else if(b.dataset.table){$('scratch').value='SELECT * FROM '+b.dataset.table+';';run($('scratch').value,$('out-scratch'))}
 else if(b.id==='addgaps')addGaps();
 else if(b.id==='copy'){const txt=exportText();
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{$('state').textContent='Copied. Paste it in the project chat.'}).catch(()=>{
   const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');$('state').textContent='Copied. Paste it in the project chat.'}catch(x){$('state').textContent='Could not copy. Select and copy by hand.'}ta.remove()})}
 else if(b.id==='clear'){if(b.dataset.sure){A={};saveA();render();$('state').textContent='Cleared.';delete b.dataset.sure;b.textContent='Clear my answers'}else{b.dataset.sure='1';b.textContent='Tap again to clear everything'}}
});
document.addEventListener('keydown',e=>{const t=e.target;if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&t.classList&&t.classList.contains('sql')){e.preventDefault();const id=t.id==='scratch'?'scratch':t.dataset.q;run(t.value,$('out-'+id))}
 // Tab types two spaces in SQL boxes instead of leaving the box.
 if(e.key==='Tab'&&!e.shiftKey&&t.classList&&t.classList.contains('sql')){e.preventDefault();const s=t.selectionStart;t.setRangeText('  ',s,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}});

render();
fetch('/data/tests/sql-results.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>{R=j||{};renderResults();if(R.gradedAt)render()}).catch(()=>{});
}
