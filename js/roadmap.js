{
const yt=h=>'https://www.youtube.com/@'+h, ys=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const T={
 krish:['Krish Naik',yt('krishnaik06')],corey:['Corey Schafer',yt('coreyms')],fcc:['freeCodeCamp',yt('freecodecamp')],
 alex:['Alex The Analyst',yt('AlexTheAnalyst')],baraa:['Data with Baraa',ys('Data with Baraa SQL data warehouse')],kahan:['Kahan Data Solutions (dbt)',ys('Kahan Data Solutions dbt')],
 galli:['Keith Galli',yt('KeithGalli')],stat:['StatQuest',yt('statquest')],emma:['Emma Ding (product sense)',ys('Emma Ding data science interview product sense')],
 cube:['Guy in a Cube',yt('GuyInACube')],leila:['Leila Gharani',yt('LeilaGharani')],cb:['Codebasics',yt('codebasics')],
 ng:['DeepLearning.AI',yt('Deeplearningai')],campus:['CampusX',ys('CampusX 100 days of machine learning')],nana:['TechWorld with Nana',yt('TechWorldwithNana')],
 b3:['3Blue1Brown',yt('3blue1brown')],karp:['Andrej Karpathy',yt('AndrejKarpathy')],dave:['Dave Ebbelaar',yt('daveebbelaar')],
 mosh:['Programming with Mosh',yt('programmingwithmosh')],tfq:['techTFQ',yt('techTFQ')],ankit:['Ankit Bansal',yt('ankitbansal6')],
 arjan:['ArjanCodes',yt('ArjanCodes')],fire:['Fireship',yt('Fireship')],bourke:['Daniel Bourke',yt('mrdbourke')],anth:['Anthropic',yt('anthropic-ai')],
 dtc:['DataTalksClub',yt('DataTalksClub')],striver:['take U forward (Striver)',yt('takeUforward')],aditya:['Aditya Verma (DP)',ys('Aditya Verma dynamic programming playlist')],bari:['Abdul Bari',yt('abdul_bari')],harry:['CodeWithHarry',yt('CodeWithHarry')],
 nate:['Nate Herk (n8n)',ys('Nate Herk n8n')],neet:['NeetCode',yt('NeetCode')],exp:['Exponent',yt('tryexponent')],sipe:['Jeff H Sipe',ys('Jeff H Sipe behavioral interview')]
};
const TOPICS=[
 ['py','Python + Git',['Data types and collections','Functions, scope, closures','Comprehensions and generators','OOP basics','Errors and exceptions','Modules, venv, pip','Files and JSON','Type hints and pytest','Git: commit, branch, merge','GitHub pull requests'],['corey','krish','fcc','mosh']],
 ['sql','SQL + data warehouse + dbt',['SELECT, WHERE, GROUP BY','Joins','Subqueries and CTEs','Window functions','Indexes and query plans (the why)','Keys and normalization','Star schema: facts and dimensions','Postgres hands-on','dbt models, tests, sources','Snowflake or BigQuery basics'],['alex','baraa','kahan','krish','tfq','ankit']],
 ['pandas','Pandas & EDA',['NumPy arrays and vectorization','Series and DataFrame','loc and iloc','Cleaning: nulls, dupes, types','groupby, merge, pivot','Time series basics','Matplotlib and Seaborn','EDA workflow and storytelling'],['galli','corey','krish']],
 ['stats','Stats + A/B testing + product sense',['Descriptive stats and distributions','Probability and Bayes','Sampling and CLT','Confidence intervals','Hypothesis tests and p-values','A/B test design: power, sample size','Regression basics','Metrics: funnels, retention, DAU'],['stat','emma','krish']],
 ['bi','Power BI + Excel',['Excel lookups (XLOOKUP)','Pivot tables','Power Query','Data model and relationships','DAX measures','Dashboard design','Publish and share'],['cube','leila','alex','cb']],
 ['ml','Classical ML',['ML workflow, train/test split','Linear and logistic regression','Trees and random forest','Gradient boosting (XGBoost)','Clustering and PCA','Feature engineering','Metrics and cross-validation','Bias, variance, regularization','scikit-learn pipelines'],['stat','krish','ng','campus']],
 ['deploy','Deploy (FastAPI + Docker)',['REST basics','FastAPI endpoints and Pydantic','Saving and loading models','Docker images and containers','docker compose','Env vars and config','Deploy to a cloud host','CI with GitHub Actions'],['nana','krish','fcc','arjan','fire']],
 ['dl','Deep learning (light)',['Neural nets and backprop','PyTorch tensors and training loop','CNN basics','Embeddings','Transformers intuition'],['b3','karp','krish','bourke']],
 ['llm','LLM APIs',['Tokens, context, pricing','Prompting','Structured output (JSON)','Tool / function calling','Streaming','OpenAI and Anthropic SDKs','Hugging Face basics','Cost and latency'],['krish','ng','dave']],
 ['rag','RAG + evals',['Chunking','Embeddings and vector DBs','Retrieval and reranking','Hybrid search','LangChain / LlamaIndex','Evals: faithfulness, relevance','LLM as judge','Guardrails'],['krish','dave','ng']],
 ['agents','Agents + automation tools',['Agent loop and tool use','LangGraph','Memory and state','MCP servers and clients','n8n workflows','Zapier / Make','Webhooks and APIs','Human in the loop'],['krish','nate','dave','anth']],
 ['cloud','Cloud + MLOps + ML system design',['AWS basics: S3, EC2, Lambda','Managed AI: SageMaker, Bedrock','MLflow tracking','Monitoring and drift','CI/CD for ML','ML system design framework'],['krish','nana','exp','dtc']]
];
const LANES=[
 ['dsa','DSA / problem solving','var(--dsa)',['Arrays and hashing','Two pointers','Sliding window','Stack','Binary search','Linked list','Trees','Graphs','Heaps','DP basics','SQL puzzles (LeetCode, StrataScratch)'],['neet','fcc','striver','aditya','bari','harry']],
 ['proj','Projects','var(--proj)',['SQL + dbt analytics pipeline','Power BI dashboard','ML model served with FastAPI + Docker','RAG app with evals','n8n / MCP agent automation','Personal learning dashboard (reads this roadmap)'],['krish','cb']],
 ['beh','Behavioral prep','var(--beh)',['Tell me about yourself','STAR stories bank','Project deep dives','Resume bullets with impact','Mock interviews','LinkedIn and networking'],['exp','sipe']]
];
const W=id=>'https://www.youtube.com/watch?v='+id,PL=id=>'https://www.youtube.com/playlist?list='+id;
const REC={
 py:[['Full course','Complete Python guide + 500 interview questions',W('YT3GoxjXhIc'),'Krish Naik'],['OOP basics','Python OOP 1: Classes and instances',W('ZDa-Z5JzLYM'),'Corey Schafer'],['OOP basics','Python OOP playlist (6 videos)',PL('PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc'),'Corey Schafer'],['Functions, scope, closures','Python decorators tutorial',W('nYDKH9fvlBY'),''],['Comprehensions and generators','Generators and iterators in Python',W('Zt2P4yf8Nks'),''],['Git: commit, branch, merge','Git and GitHub for beginners, crash course',W('RGOj5yH7evk'),'freeCodeCamp'],['Full course','Python full course for beginners',W('_uQrJ0TkZlc'),'Programming with Mosh']],
 sql:[['Full course','Learn SQL beginner to advanced in under 4 hours',W('OT1RErkfLNQ'),'Alex The Analyst'],['Full course','SQL full course for beginners (30 hours)',W('SSKVgrwhzus'),'Data with Baraa'],['Joins','Joins and window functions (RANK, LEAD/LAG)',W('sEN_rPii15s'),''],['Window functions','SQL window functions you must know',W('5EUaRlmyoD8'),''],['Subqueries and CTEs','Advanced SQL full course',W('D2xUEYR-GIY'),''],['Star schema: facts and dimensions','Star and snowflake schema in a data warehouse',W('VOJ54hu2e2Q'),''],['dbt models, tests, sources','dbt crash course for beginners (dbt Core)',W('toSAAgLUHuk'),''],['dbt models, tests, sources','Master ELT with dbt and Postgres in 1 hour',W('pvvTzQatxFA'),''],['Full course','SQL full course, zero to hero',W('NTgejLheGeU'),'Data with Baraa'],['Window functions','SQL window functions: RANK, DENSE_RANK, LEAD, LAG',W('Ww71knvhQ-s'),'techTFQ'],['Interview practice','Hard SQL interview questions',W('R23cYupTjSE'),'']],
 pandas:[['Full course','Complete Python Pandas data science tutorial',W('2uvysYbKdjM'),'Keith Galli'],['groupby, merge, pivot','Solving 100 Pandas problems, easy to hard',W('i7v2m-ebXB4'),'Keith Galli'],['Cleaning: nulls, dupes, types','Solving real world data science tasks with Pandas',W('eMOA1pPVUc4'),'Keith Galli'],['EDA workflow and storytelling','Exploratory data analysis in Python using pandas',W('9m4n2xVzk9o'),''],['Full course','Pandas tutorials playlist',PL('PLSLQ7uyfNIItZf404-TviaeM01pnebr5K'),'Corey Schafer']],
 stats:[['Full course','Complete statistics guide with interview questions',W('vIrUK7XYgdo'),'Krish Naik'],['Probability and Bayes','Conditional probabilities, clearly explained',W('_IgyaD7vOOA'),'StatQuest'],['Probability and Bayes',"Bayes' theorem, clearly explained",W('9wCnvr7Xw4E'),'StatQuest'],['Confidence intervals','Confidence intervals, clearly explained',W('TqOeMYtOc1w'),'StatQuest'],['Hypothesis tests and p-values','p-values: what they are and how to interpret them',W('vemZtEM63GY'),'StatQuest'],['A/B test design: power, sample size','Statistical power, clearly explained',W('Rsc5znwR5FA'),'StatQuest'],['A/B test design: power, sample size','Crack A/B testing problems for DS interviews',W('X8u6kr4fxXc'),''],['A/B test design: power, sample size','Sample size estimation in A/B testing',W('FKPec6RoJOg'),''],['Metrics: funnels, retention, DAU','Metric, business case and product sense problems',W('nPJKFWMiIC8'),''],['Metrics: funnels, retention, DAU','Learn product sense in 9 minutes',W('MtZTf-2JH2g'),'']],
 bi:[['Full course','Power BI full data analyst course with project',W('yinVakkgSp8'),'Alex The Analyst'],['Full course','Learn Power BI in under 3 hours',W('I0vQ_VLZTWg'),''],['DAX measures','Power BI DAX tutorial, beginner to advanced',W('4rC9Ow76n0U'),''],['Power Query','How Power Query will change the way you use Excel',W('6lBqYInBldk'),'Leila Gharani'],['Excel lookups (XLOOKUP)','XLOOKUP with PivotTables, linking tables',W('66EALLnCkcs'),''],['Full course','Power BI tutorial, beginner to pro',W('Dk25lwdTKow'),'']],
 ml:[['Full course','Complete machine learning in 6 hours',W('JxgmHe2NyeY'),'Krish Naik'],['ML workflow, train/test split','A gentle introduction to machine learning',W('Gv9_4yMHFhI'),'StatQuest'],['Linear and logistic regression','Logistic regression',W('yIYKR4sgzI8'),'StatQuest'],['Gradient boosting (XGBoost)','XGBoost part 1: regression',W('OtD8wVaFm6E'),'StatQuest'],['Clustering and PCA','PCA, step by step',W('FgakZw6K1QQ'),'StatQuest'],['Clustering and PCA','K-means clustering',W('4b5d3muPQmA'),'StatQuest'],['Bias, variance, regularization','ML fundamentals: bias and variance',W('EuBBz3bI-aA'),'StatQuest'],['Full course','Machine learning playlist, clearly explained',PL('PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF'),'StatQuest']],
 deploy:[['FastAPI endpoints and Pydantic','FastAPI course for beginners',W('tLKKmouUams'),''],['Docker images and containers','Docker crash course for absolute beginners',W('pg19Z8LL06w'),'TechWorld with Nana'],['CI with GitHub Actions','GitHub Actions tutorial: CI/CD pipeline with Docker',W('R8_veQiYBjI'),'TechWorld with Nana'],['Deploy to a cloud host','End to end ML project with Docker, GitHub Actions and deployment',W('MJ1vWb1rGwM'),'Krish Naik'],['FastAPI endpoints and Pydantic','How to use FastAPI: a detailed Python tutorial',W('SORiTsvnU28'),'ArjanCodes'],['Docker images and containers','Docker in 100 seconds',W('Gjnup-PuquQ'),'Fireship']],
 dl:[['Neural nets and backprop','But what is a neural network?',W('aircAruvnKk'),'3Blue1Brown'],['Neural nets and backprop','Backpropagation calculus',W('tIeHLnjs5U8'),'3Blue1Brown'],['Neural nets and backprop','Building micrograd: intro to neural nets and backprop',W('VMj-3S1tku0'),'Andrej Karpathy'],['PyTorch tensors and training loop','Learn PyTorch for deep learning in a day',W('Z_ikDlimN6A'),''],['Transformers intuition','Visualizing transformers and attention',W('KJtZARuO3JY'),'3Blue1Brown'],['PyTorch tensors and training loop','Learn PyTorch for deep learning, full course',W('V_xro1bcAuA'),'Daniel Bourke'],['Transformers intuition','Transformers, the tech behind LLMs',W('wjZofJX0v4M'),'3Blue1Brown'],['Transformers intuition','Let\'s build GPT from scratch',W('kCc8FmEb1nY'),'Andrej Karpathy']],
 llm:[['Tokens, context, pricing','Intro to large language models',W('zjkBMFhNj_g'),'Andrej Karpathy'],['Full course','Generative AI crash course with LangChain (Hindi)',W('7qqGnuRrWxg'),'Krish Naik'],['Structured output (JSON)','OpenAI structured output: all you need to know',W('fuMKrKlaku4'),''],['Tool / function calling','Python + AI: function calling and structured outputs',W('4rFVLMBwjGY'),''],['Prompting','Prompt engineering for developers (Andrew Ng, Isa Fulford)',W('H4YK_7MAckk'),'']],
 rag:[['Full course','Complete RAG crash course with LangChain in 2 hours',W('o126p1QN_RI'),'Krish Naik'],['Full course','Complete RAG playlist',PL('PLZoTAELRMXVM8Pf4U67L4UuDRgV4TNX9D'),'Krish Naik'],['Chunking','Chunking strategies for production RAG',W('p9epwXquurg'),''],['Embeddings and vector DBs','Embeddings and vector databases for RAG',W('zhv8wuPSWHw'),''],['Evals: faithfulness, relevance','Evaluate your RAG pipeline with RAGAS, end to end',W('SjwTae-dLrw'),''],['LLM as judge','How to align your LLM judge',W('AMCmhRoKnSk'),''],['Full course','Learn RAG from scratch (Lance Martin, LangChain)',W('sVcwVQRHIc8'),'freeCodeCamp']],
 agents:[['Full course','Complete agentic AI course: LangChain, LangGraph, RAG, evals',W('rV3HJ4LEZ7k'),'Krish Naik'],['LangGraph','Complete LangGraph course for beginners',W('pdeJgUolRk0'),''],['MCP servers and clients','MCP crash course, explained simply',W('JJK_XtQpd1g'),''],['MCP servers and clients','Build your own MCP server (Python)',W('ZxIbBwlmcx0'),''],['n8n workflows','Build AI agents with n8n, beginner guide',W('7BaU1Csbt0U'),'Nate Herk'],['Agent loop and tool use','How we build effective agents (Barry Zhang)',W('D7_ipDqhtwk'),'Anthropic'],['Agent loop and tool use','Tips for building AI agents',W('LP5OCa20Zpg'),'Anthropic']],
 cloud:[['AWS basics: S3, EC2, Lambda','AWS Cloud Practitioner full course',W('SOTamWNgDKc'),'freeCodeCamp'],['MLflow tracking','MLflow full course: tracking and deployment',W('_Ox2Ft0xumE'),''],['CI/CD for ML','End to end MLOps project with deployment',W('pxk1Fr33-L4'),''],['ML system design framework','ML system design mock: ETA system for maps',W('l-2m6YXlEjM'),'Exponent'],['ML system design framework','Netflix ML question: predict watch times',W('BWlmFQ02DIU'),'Exponent'],['Full course','MLOps Zoomcamp: MLflow, deployment, monitoring',PL('PL3MmuxUbc_hIUISrluw_A7wDSmfOhErJK'),'DataTalksClub'],['ML system design framework','Design a ranking model, ML mock interview',W('7_E4wnZGJKo'),'Exponent']],
 dsa:[['Full course','NeetCode Blind 75 playlist',PL('PL2jJagmWP7hz5x_2ykNLhKkXyiO04fwip'),'NeetCode'],['Arrays and hashing','Solving all arrays and hashmap problems',W('JlbhUhTec-s'),''],['Two pointers','Solving all two pointer problems',W('6lX7x1RcLvg'),''],['Sliding window','Solving all sliding window (Blind 75)',W('Mf9C6vDxhzk'),''],['Why DSA still matters','DSA vs AI in 2027',W('RfoCuO3-wlM'),'CodeWithHarry'],['Full course','Striver A2Z DSA course',PL('PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz'),'take U forward'],['DP basics','Dynamic programming playlist',PL('PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go'),'Aditya Verma'],['Graphs','Algorithms playlist: graphs, greedy, DP',PL('PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O'),'Abdul Bari']],
 proj:[['ML model served with FastAPI + Docker','End to end ML project with deployment, part 1',W('Rv6UFGNmNZg'),'Krish Naik'],['SQL + dbt analytics pipeline','SQL data analyst portfolio project',W('2jGhQpbzHes'),''],['Power BI dashboard','Full Power BI guided project',W('pixlHHe_lNQ'),'']],
 beh:[['Tell me about yourself','Master the tell me about yourself question',W('tfyOz1kYJHY'),''],['STAR stories bank','STAR interview method explained',W('dWK26jZgsM8'),''],['STAR stories bank','15 behavioral interview questions and answers',W('s5dFyZOoHns'),'']]
};
const GUIDE={
 dsa:['Fixed daily slot. Near job hunting, split about half DSA and half dev/AI.','Go pattern by pattern: arrays, hashmaps, sliding window, trees, graphs, basic DP.','Target about 150 problems.','For each problem, explain the brute force first, then improve it.','Think aloud as you solve, like in a real interview.'],
 rag:['Every RAG project must show evals: how you measured accuracy and cut hallucinations.','Report latency for each answer.','Track API cost and show how you kept it down.'],
 agents:['Every agent project must show evals: how you measured accuracy and cut hallucinations.','Report latency for each run.','Track API cost and show how you kept it down.']
};
const ALL={};TOPICS.forEach((t,i)=>ALL[t[0]]={id:t[0],n:i+1,title:t[1],subs:t[2],teach:t[3],lane:false});
LANES.forEach(l=>ALL[l[0]]={id:l[0],title:l[1],col:l[2],subs:l[3],teach:l[4],lane:true});
const SL={not:'Not started',prog:'In progress',done:'Done'};
const S={};let db=null,ro=false,sel=null,pinned=false,mode=null,loaded=false;
const st=id=>S[id]||{status:'not',notes:[],videos:[]};
const vc=id=>{const v=st(id).videos||[],u=new Set(v.map(x=>x.url));(REC[id]||[]).forEach(r=>u.add(r[2]));return [v.filter(x=>x.completedAt).length,u.size]};
const vdb=(on,attr)=>ro?(on?'<span class="tag" style="background:#dcf2e3;color:#15803d">✓ Done</span>':''):`<button class="vd${on?' on':''}" data-act="vdone" ${attr} aria-pressed="${on}">${on?'✓ Done':'Mark done'}</button>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//i.test(String(u||''))?String(u):'';
const fmt=d=>{if(!d)return'';const p=String(d).slice(0,10).split('-');return p.length===3?new Date(+p[0],p[1]-1,+p[2]).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):''};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const $=id=>document.getElementById(id);
const attHtml=n=>(n.attachments||[]).map(a=>ro?'<span class="att">📎 Attachment (private)</span>':`<button class="att" data-att="${esc(a.path)}" title="${esc(a.name)}">📎 ${esc(a.name)}</button>`).join('');

function renderFlow(){
 $('nodes').innerHTML=TOPICS.map((t,i)=>{const s=st(t[0]);return `<button class="node${sel===t[0]?' sel':''}" data-id="${t[0]}" data-s="${esc(s.status)}" style="animation-delay:${i*45}ms"><span class="dot">${s.status==='done'?'✓':i+1}</span><span><span class="nt">${esc(t[1])}</span><span class="meta"><span class="tag">${esc(SL[s.status]||SL.not)}</span><span>${(s.notes||[]).length} notes</span><span>${vc(t[0])[0]}/${vc(t[0])[1]} videos done</span></span></span></button>`}).join('');
 $('lanes').innerHTML=LANES.map(l=>{const s=st(l[0]);return `<button class="lane${sel===l[0]?' sel':''}" data-id="${l[0]}"><span class="sw" style="background:${l[2]}"></span><span><b>${esc(l[1])}</b><small>Runs alongside · ${(s.notes||[]).length} notes · ${vc(l[0])[0]}/${vc(l[0])[1]} videos done</small></span></button>`}).join('');
 const done=TOPICS.filter(t=>st(t[0]).status==='done').length;
 $('pcount').textContent=done+' of 12';$('pbar').style.width=(done/12*100)+'%';
 let last=-1;TOPICS.forEach((t,i)=>{if(st(t[0]).status!=='not')last=i});
 requestAnimationFrame(()=>{const n=$('nodes').children[Math.max(last,0)];$('run').style.height=last<0?'0px':(n.offsetTop+n.offsetHeight/2-14)+'px'});
}
function renderPanel(){
 const p=$('panel');
 if(!sel){p.innerHTML=`<h2>Pick a topic</h2><p class="sub" style="margin-top:8px">Hover or tap any topic to see its subtopics, teachers, your notes and the videos you learned from. Click to keep it open while you add things.</p><h3>Current</h3><p class="empty">${esc((TOPICS.find(t=>st(t[0]).status==='prog')||[])[1]||'Nothing in progress yet')}</p>`;return}
 const t=ALL[sel],s=st(sel);
 p.innerHTML=`<div class="ph"><div><div class="sub" style="font-size:13px">${t.lane?'Side lane, runs the whole way':'Topic '+t.n+' of 12'}</div><h2>${esc(t.title)}</h2></div><button class="x" data-act="close" aria-label="Close">×</button></div>
 ${t.lane?'':`<div class="seg edit" role="group" aria-label="Status">${Object.keys(SL).map(k=>`<button data-act="status" data-v="${k}" aria-pressed="${s.status===k}">${SL[k]}</button>`).join('')}</div>`}
 ${ro&&!t.lane?`<p class="sub" style="margin-top:10px">Status: ${esc(SL[s.status])}</p>`:''}
 <h3>${t.lane?'Covers':'Subtopics'}</h3><ul class="subs">${t.subs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 ${GUIDE[sel]?`<h3>${t.lane?'How to work it':'Project rules'}</h3><ul class="subs">${GUIDE[sel].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 <h3>Teachers</h3><div class="teach">${t.teach.map(k=>`<a href="${T[k][1]}" target="_blank" rel="noopener">${esc(T[k][0])}</a>`).join('')}</div>
 <h3>Videos</h3><p class="vcount"><b>${vc(sel)[0]} of ${vc(sel)[1]}</b> videos done</p>
 <h3>Recommended videos</h3>${(REC[sel]||[]).length?`<ul class="list rec">${REC[sel].map((r,i)=>{const on=(s.videos||[]).some(v=>v.url===r[2]),dn=(s.videos||[]).some(v=>v.url===r[2]&&v.completedAt);return `<li><div class="b"><a href="${esc(r[2])}" target="_blank" rel="noopener">${esc(r[1])}</a><small>${esc(r[0])}${r[3]?' · '+esc(r[3]):''}</small></div>${ro?(on?'<span class="tag" style="background:#dcf2e3;color:#15803d">Using</span>':''):`<button class="use${on?' on':''}" data-act="userec" data-i="${i}" aria-pressed="${on}">${on?'✓ Using':'Use this'}</button>`}${vdb(dn,`data-r="${i}"`)}</li>`}).join('')}</ul>`:'<p class="empty">None yet.</p>'}
 <h3>Videos I learned from (${(s.videos||[]).length})</h3>${(s.videos||[]).length?`<ul class="list">${s.videos.map(v=>{const u=safeUrl(v.url);return `<li><div class="b">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(v.title||u)}</a>`:esc(v.title)}<small>${esc(v.teacher||'')}${v.teacher&&v.date?' · ':''}${esc(fmt(v.date))}${v.completedAt?' · done '+esc(fmt(v.completedAt)):''}</small></div>${vdb(!!v.completedAt,`data-v="${esc(v.id)}"`)}<button class="del edit" data-act="del" data-k="videos" data-i="${esc(v.id)}">Remove</button></li>`}).join('')}</ul>`:'<p class="empty">No videos yet.</p>'}
 <h3>Notes (${(s.notes||[]).length})</h3>${(s.notes||[]).length?`<ul class="list">${s.notes.slice().reverse().map(n=>`<li><div class="b">${esc(n.text)}<small>${esc(fmt(n.date))}${n.source?' · '+esc(n.source):''}</small>${attHtml(n)}</div><button class="del edit" data-act="del" data-k="notes" data-i="${esc(n.id)}">Remove</button></li>`).join('')}</ul>`:'<p class="empty">No notes yet.</p>'}
 <div class="adds edit"><button class="btn" data-act="mode" data-v="note">Add note</button><button class="btn g" data-act="mode" data-v="video">Add video</button></div>
 <form id="fnote" class="edit" ${mode==='note'?'':'hidden'}><label>Note<textarea name="text" required placeholder="What I learned, and why it works"></textarea></label><label>Source<select name="source"><option>My own</option><option>From a video</option><option>From a chat with Claude</option><option>From an upload</option></select></label><p class="err"></p><div style="display:flex;gap:8px"><button class="btn">Save note</button><button type="button" class="btn g" data-act="mode" data-v="">Cancel</button></div></form>
 <form id="fvideo" class="edit" ${mode==='video'?'':'hidden'}><label>Title<input name="title" required placeholder="Window functions explained"></label><label>Link<input name="url" type="url" required placeholder="https://www.youtube.com/watch?v=…"></label><label>Teacher<input name="teacher" list="tl" placeholder="Krish Naik"></label><datalist id="tl">${Object.values(T).map(x=>`<option value="${esc(x[0])}">`).join('')}</datalist><p class="err"></p><div style="display:flex;gap:8px"><button class="btn">Save video</button><button type="button" class="btn g" data-act="mode" data-v="">Cancel</button></div></form>`;
 if(mode){const f=$(mode==='note'?'fnote':'fvideo');f&&f.querySelector('textarea,input').focus()}
}
setTimeout(()=>$('flow').classList.remove('intro'),1500);
function markSel(){document.querySelectorAll('.node,.lane').forEach(b=>b.classList.toggle('sel',b.dataset.id===sel))}
function chrome(){document.getElementById('app').classList.toggle('ro',ro);$('panel').classList.toggle('open',!!sel&&pinned);$('scrim').classList.toggle('open',!!sel&&pinned&&matchMedia('(max-width:860px)').matches)}
function select(){markSel();renderPanel();chrome()}
let view=location.hash==='#notes'?'notes':'map';
const allNotes=()=>{const out=[];for(const id in ALL)(st(id).notes||[]).forEach(n=>out.push({t:id,n}));return out.sort((a,b)=>(String(b.n.date).localeCompare(String(a.n.date)))||String(b.n.id).localeCompare(String(a.n.id)))};
const tOpts=()=>[...TOPICS.map(t=>[t[0],t[1]]),...LANES.map(l=>[l[0],l[1]])].map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('');
$('nt').innerHTML='<option value="">All topics</option>'+tOpts();$('fat').innerHTML=tOpts();
function renderNotes(){
 const all=allNotes();$('ncount').textContent='('+all.length+')';
 if(view!=='notes')return;
 const q=$('nq').value.trim().toLowerCase(),tf=$('nt').value;
 const list=all.filter(x=>(!tf||x.t===tf)&&(!q||String(x.n.text).toLowerCase().includes(q)));
 $('nlist').innerHTML=list.length?`<ul class="list">${list.map(x=>`<li><div class="b">${esc(x.n.text)}<small><span class="tl">${esc(ALL[x.t].title)}</span> · ${esc(fmt(x.n.date))}${x.n.source?' · '+esc(x.n.source):''}<button class="go" data-goto="${x.t}">Open topic</button></small>${attHtml(x.n)}</div><button class="del edit" data-ndel="${esc(x.n.id)}" data-t="${x.t}">Remove</button></li>`).join('')}</ul>`:`<p class="empty">${all.length?'No notes match.':'No notes yet. Add one above or inside any topic.'}</p>`;
}
function setView(v){view=v;document.getElementById('app').classList.toggle('nv',v==='notes');$('notesv').hidden=v!=='notes';document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));try{history.replaceState(null,'',v==='notes'?'#notes':location.pathname)}catch(e){}if(v==='notes'){pinned=false;sel=null;mode=null;select()}renderNotes();if(v==='map')renderFlow()}
$('nq').addEventListener('input',renderNotes);$('nt').addEventListener('change',renderNotes);
document.addEventListener('click',e=>{
 const at=e.target.closest('[data-att]');if(at){openAtt(at.dataset.att);return}
 const v=e.target.closest('[data-view]');if(v){setView(v.dataset.view);return}
 const g=e.target.closest('[data-goto]');if(g){setView('map');pinned=false;open(g.dataset.goto,true);$('flow').scrollIntoView({behavior:'smooth'});return}
 const d=e.target.closest('[data-ndel]');if(d){if(!d.classList.contains('sure')){d.classList.add('sure');d.textContent='Tap again to remove';setTimeout(()=>{if(d.isConnected){d.classList.remove('sure');d.textContent='Remove'}},3000);return}
  const t=d.dataset.t,s=st(t);save(t,{status:s.status||'not',videos:s.videos||[],notes:(s.notes||[]).filter(n=>n.id!==d.dataset.ndel)});return}
 const u=e.target.closest('[data-act=userec]');if(u&&sel){const r=REC[sel][+u.dataset.i],s=st(sel),vids=s.videos||[];const has=vids.some(x=>x.url===r[2]);
  save(sel,{status:s.status||'not',notes:s.notes||[],videos:has?vids.filter(x=>x.url!==r[2]):[...vids,{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:r[1],url:r[2],teacher:r[3]||'',date:today()}]})}
});
async function openAtt(path){
 const w=window.open('','_blank');
 try{const r=await fetch('/api/file?p='+encodeURIComponent(path),{headers:{'x-edit-key':KEY}});if(r.status===401){w&&w.close();lockUp('Unlock again to open files.');return}if(!r.ok)throw 0;
  const u=URL.createObjectURL(await r.blob());if(w)w.location=u;else location.href=u}
 catch(x){w&&w.close();setState('Could not open that file.')}
}
function render(){renderFlow();renderPanel();renderNotes();document.getElementById('app').classList.toggle('ro',ro);$('panel').classList.toggle('open',!!sel&&pinned);$('scrim').classList.toggle('open',!!sel&&pinned&&matchMedia('(max-width:860px)').matches)}

let KEY='';try{KEY=localStorage.getItem('rm-key')||''}catch(e){}
ro=!KEY;
const q={};
function save(id,next){
 if(ro){setState('Unlock editing to save.');return false}
 const prev=S[id];S[id]=next;render();
 q[id]=(q[id]||Promise.resolve()).then(async()=>{
  try{const r=await fetch('/api/topic',{method:'POST',headers:{'content-type':'application/json','x-edit-key':KEY},body:JSON.stringify({id,state:next,date:today(),baseNotes:((prev&&prev.notes)||[]).map(n=>n.id)})});
   if(r.status===401){lockUp('Passcode no longer works. Unlock again.');S[id]=prev;render();return}
   if(!r.ok)throw 0;setState('Saved')}
  catch(e){setState('Could not save. Check your connection and try again.');S[id]=prev;render()}
 });return true;
}
function lockUp(msg){KEY='';ro=true;setTimeout(()=>syncLock());try{localStorage.removeItem('rm-key')}catch(e){}setState(msg);render()}
function setState(t){$('state').textContent=t}

function open(id,pin){if(pinned&&!pin)return;if(sel===id&&(!pin||pinned))return;if(sel!==id)mode=null;sel=id;if(pin)pinned=true;select()}
let ht=null;
document.addEventListener('mouseover',e=>{const b=e.target.closest('.node,.lane');if(!b||pinned||matchMedia('(hover:none)').matches)return;clearTimeout(ht);if(b.dataset.id===sel)return;ht=setTimeout(()=>open(b.dataset.id,false),200)});
document.addEventListener('click',e=>{
 const b=e.target.closest('.node,.lane');if(b){if(sel===b.dataset.id&&pinned){pinned=false;sel=null;mode=null;select()}else{pinned=false;open(b.dataset.id,true)}return}
 if(e.target.id==='scrim'){pinned=false;sel=null;mode=null;select();return}
 const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act,s=st(sel);
 if(act==='close'){pinned=false;sel=null;mode=null;select()}
 else if(act==='status')save(sel,{...s,status:a.dataset.v,notes:s.notes||[],videos:s.videos||[]});
 else if(act==='vdone'){const vids=(s.videos||[]).slice(),r=a.dataset.r!=null?REC[sel][+a.dataset.r]:null;let i=r?vids.findIndex(x=>x.url===r[2]):vids.findIndex(x=>x.id===a.dataset.v);
  if(i<0&&r)vids.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:r[1],url:r[2],teacher:r[3]||'',date:today(),completedAt:today()});
  else if(i>=0){const x={...vids[i]};if(x.completedAt)delete x.completedAt;else x.completedAt=today();vids[i]=x}else return;
  save(sel,{...s,status:s.status||'not',notes:s.notes||[],videos:vids})}
 else if(act==='mode'){mode=a.dataset.v||null;pinned=true;renderPanel();chrome()}
 else if(act==='del'){if(!a.classList.contains('sure')){a.classList.add('sure');a.textContent='Tap again to remove';setTimeout(()=>{if(a.isConnected){a.classList.remove('sure');a.textContent='Remove'}},3000);return}
  const k=a.dataset.k;save(sel,{...s,notes:s.notes||[],videos:s.videos||[],[k]:(s[k]||[]).filter(x=>x.id!==a.dataset.i)})}
});
document.addEventListener('submit',async e=>{
 e.preventDefault();
 if(e.target.id==='funlock'){const k=$('pass').value;$('perr').textContent='';
  try{const r=await fetch('/api/topic',{method:'POST',headers:{'content-type':'application/json','x-edit-key':k},body:JSON.stringify({check:true})});
   if(r.ok){KEY=k;ro=false;try{localStorage.setItem('rm-key',k)}catch(x){}$('funlock').hidden=true;$('pass').value='';setState('Editing unlocked');syncLock();render();pull(false);r.json().then(j=>{if(j&&j.weak)setTimeout(()=>setState('Unlocked. Your passcode is short: set a longer EDIT_KEY in Vercel.'),50)}).catch(()=>{});}else $('perr').textContent=r.status===429?'Too many wrong tries. Wait 15 minutes and try again.':'Wrong passcode.'}
  catch(x){$('perr').textContent='Could not check right now.'}return}const f=e.target,fd=new FormData(f),s=st(sel),err=f.querySelector('.err');const nid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const base={status:s.status||'not',notes:s.notes||[],videos:s.videos||[]};
 if(f.id==='fall'){const t=String(fd.get('topic')||''),text=String(fd.get('text')||'').trim();if(!ALL[t]){err.textContent='Pick a topic.';return}if(!text){err.textContent='Write something first.';return}
  const ts=st(t);if(save(t,{status:ts.status||'not',videos:ts.videos||[],notes:[...(ts.notes||[]),{id:nid,text,source:fd.get('source'),date:today()}]})!==false){f.reset();err.textContent=''}}
 else if(f.id==='fnote'){const text=String(fd.get('text')||'').trim();if(!text){err.textContent='Write something first.';return}
  mode=null;save(sel,{...base,notes:[...base.notes,{id:nid,text,source:fd.get('source'),date:today()}]})}
 else{const url=String(fd.get('url')||'').trim();if(!safeUrl(url)){err.textContent='Use a full link that starts with https://';return}
  mode=null;save(sel,{...base,videos:[...base.videos,{id:nid,title:String(fd.get('title')||'').trim(),url,teacher:String(fd.get('teacher')||'').trim(),date:today()}]})}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sel){pinned=false;sel=null;mode=null;select()}});
window.addEventListener('resize',()=>renderFlow());

render();setView(view);
function apply(d){const t=(d&&d.topics)||{};for(const id in t){const v=t[id];if(v&&ALL[id])S[id]={status:SL[v.status]?v.status:'not',notes:Array.isArray(v.notes)?v.notes:[],videos:Array.isArray(v.videos)?v.videos:[]}}}
async function pull(first){
 try{const r=await fetch('/api/data',{cache:'no-store',headers:KEY?{'x-edit-key':KEY}:{}});if(!r.ok)throw 0;if(KEY&&r.headers.get('x-key-ok')==='0')lockUp('Passcode no longer works. Unlock again.');apply(await r.json());loaded=true;if(first)setState(ro?'View only':'Editing unlocked');if(mode)renderFlow();else render()}
 catch(e){if(first)setState('Saved progress can’t be reached right now. Showing the plan.')}
}
pull(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!mode)pull(false)});
$('lock').addEventListener('click',()=>{if(!ro){lockUp('View only');$('lock').textContent='Unlock editing';return}$('funlock').hidden=false;$('pass').focus()});
$('ucancel').addEventListener('click',()=>{$('funlock').hidden=true});
function syncLock(){$('lock').textContent=ro?'Unlock editing':'Lock'}
syncLock();
}
