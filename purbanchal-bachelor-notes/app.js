const pathsSVG={
library:'M4 4v16M8 4v16M12 6v14M15 4l5 15M4 8h4M4 16h4',
bank:'M2 9h20L12 3 2 9zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m4-2v7',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18m-13 4h1m3 0h1m3 0h1M8 17h1m3 0h1',
quiz:'M9 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-6M8 11l4 4L22 4',
papers:'M7 2h8l5 5v13q0 2-2 2H7q-2 0-2-2V4q0-2 2-2zm7 0v6h6M9 12h7m-7 4h5',
progress:'M5 20v-6m7 6V4m7 16V9',
bookmark:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-4.5L5 21z',
moon:'M20.7 14A9 9 0 0 1 10 3.3a9 9 0 1 0 10.7 10.7z',
sun:'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12l1 1M5 19l1-1M18 6l1-1',
search:'M3 10.5a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0M16 16l5 5',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
math:'M18 7V4H5l7 8-7 8h13v-3',
code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
draw:'M3 3v18h18zM7 13v4h4zM9 3l10 10 2-4-7-7z',
book:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
tool:'M14 3a6 6 0 0 0-5 8L3 17a2.8 2.8 0 0 0 4 4l6-6a6.3 6.3 0 0 0 8-8l-5 5-4-4 5-5z',
bridge:'M2 16h20M2 11q10-11 20 0M5 9v11M19 9v11M9 6v10m6-10v10',
brick:'M2 4h20v16H2zM2 9h20M2 15h20M9 4v5m7 0v6m-7 0v5',
flask:'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
db:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
network:'M9 2h6v6H9zM3 16h6v6H3zm12 0h6v6h-6zM12 8v4m-6 4v-4h12v4',
cloud:'M7 19a5 5 0 1 1 0-10 7 7 0 0 1 13 3 3.6 3.6 0 0 1-2 7z',
shield:'M12 2 4 5v7q0 6 8 10 8-4 8-10V5zM8 12l3 3 5-6',
drop:'M12 2Q5 10 5 14a7 7 0 0 0 14 0q0-4-7-12z',
down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',
checklist:'M3 6l1 1 3-3m3 2h11M3 12l1 1 3-3m3 2h11M3 18l1 1 3-3m3 2h11',
circle:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
share:'M9 8V5q0-2 2-2h8q2 0 2 2v8q0 2-2 2h-3M3 10h12v11H3z'}
const icon=n=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${n==='atom'?[0,60,120].map(a=>'<ellipse cx="12" cy="12" rx="10.7" ry="4.1" transform="rotate('+a+' 12 12)"/>').join('')+'<circle cx="12" cy="12" r="1"/>':'<path d="'+pathsSVG[n]+'"/>'}</svg>`
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const key='studysewa-nepal-v1'
let state={plans:{},saved:[],done:[],events:[],unlocked:[],p:'computer',sem:'1',view:'grid',track:'engineer',target:'Federal PSC',custom:'',dark:false},temporary=false
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{temporary=true}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary=true;toast('Storage unavailable. Changes last until this tab closes.')}}
let timer
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').style.display='block';timer=setTimeout(()=>$('#toast').style.display='none',2800)}
const external=(href,label)=>`<a target="_blank" rel="noopener noreferrer" href="${href}">${label}</a>`
const btn=(action,label,cls='btn')=>`<button class="${cls}" data-do="${action}">${label}</button>`
const ib=(action,name,label,cls='')=>`<button data-do="${action}" class="icon ${cls}" title="${esc(label)}" aria-label="${esc(label)}">${icon(name)}</button>`
const pick=(label,id,opts,v,glyph)=>`<label>${label}<span class="pick">${icon(glyph)}<select aria-label="${label||'Chapter access and progress'}" id="${id}">${Object.entries(opts).map(([k,t])=>`<option value="${esc(k)}" ${String(v)===k?'selected':''}>${esc(t)}</option>`).join('')}</select>${icon('down')}</span></label>`
const pill=(label,n='')=>`<span class="pill">${n?icon(n):''}${label}</span>`
const track=(n,d)=>`<div class="track"><div style="width:${d?n/d*100:0}%"></div></div>`
const empty=(h,p)=>`<div class="box empty">${icon('book')}<h3>${h}</h3><p>${p}</p></div>`
const title=(h,p)=>`<h1>${h}</h1><p class="lead">${p}</p>`
const done=l=>state.done.includes(l.id),locked=l=>l.premium&&!state.unlocked.includes(l.id)
const saved=id=>state.saved.includes(id)
const bookmark=(c,cls='')=>ib('save:'+c.id,'bookmark',(saved(c.id)?'Unsave ':'Save ')+c.title,cls+(saved(c.id)?' active':''))
const displayName=c=>c.id==='project'&&state.p==='civil'&&page!=='loksewa'?'Construction Project Management':c.title
const tile=c=>`<span class="tile ${c.color}">${icon(c.icon)}</span>`
const names={library:['library','Library'],loksewa:['bank','Loksewa'],practice:['quiz','Practice'],papers:['papers','PYQ solutions'],progress:['progress','Progress']}
let page,sub,topic,query='',quiz=null,back='',scope='all',filter='all',paperFilter='verified',pool='all',count=10
function header(){
 document.body.classList.toggle('dark',state.dark)
 $('header').innerHTML=`<div class="wrap"><a class="brand" href="https://studysewa-nepal.onrender.com/"><img src="mark.svg" alt=""><span>StudySewa <b>Nepal</b></span></a><nav>${Object.entries(names).map(([k,[i,t]])=>`<a href="#${k}" ${(page==='read'?'library':page)===k?'class="on" aria-current="page"':''}>${icon(i)}${t}</a>`).join('')}</nav><div class="actions"><a class="icon ${page==='saved'?'active':''}" href="#saved" aria-label="Saved subjects" title="Saved subjects">${icon('bookmark')}</a>${ib('theme',state.dark?'sun':'moon',state.dark?'Light mode':'Dark mode')}</div></div>`
 $('footer').innerHTML=`<div class="line wraprow"><strong>StudySewa Nepal</strong><div class="row wraprow">${external('https://studysewa-nepal.onrender.com/','StudySewa home')}${external('https://studysewa-nepal.onrender.com/#notices','Notices')}${external('https://studysewa-nepal.onrender.com/#career','Career')}${external('https://loksewa-study-desk.quirkycanopy32.chatgpt.site','Study Desk')}${btn('access','Test access','')}${btn('copy','Copy link','')}</div></div>${temporary?'<p>Storage unavailable. Changes last only in this tab.</p>':''}`
}
function card(c){
 let n=c.lessons.filter(done).length,m=c.lessons.length
 return `<article class="card"><div class="row">${tile(c)}<span class="code">${c.codes[state.p]||Object.values(c.codes)[0]}</span></div>${bookmark(c,'save')}<h3><a href="#read/${c.id}">${displayName(c)}</a></h3><div class="meta row"><span>${icon('book')}${m} chapters</span><i></i><span>${icon('checklist')}${m} MCQs</span>${n?'<i></i><span class="active">'+Math.round(100*n/m)+'%</span>':''}</div>${n?track(n,m):''}</article>`
}
function catalog(a,label='Subjects'){
 return `<div class="line section"><div class="row"><h2>${label}</h2><span class="count">${a.length}</span></div><div class="toggle">${['grid','list'].map(v=>ib('view:'+v,v,v==='grid'?'Grid view':'List view',state.view===v?'on':'')).join('')}</div></div><div class="cards ${state.view}">${a.map(card).join('')||empty('No saved subjects','Choose the bookmark on any subject to save it here.')}</div>`
}
const semesterOptions=Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,'Semester '+(i+1)]))
function library(){
 main.innerHTML=`<section class="hero"><h1>Purbanchal Bachelor Notes, <span>PYQ Solution</span></h1><p>BE Computer and Civil Engineering · Semesters 1–8</p><div class="search">${icon('search')}<input type="search" id="search" placeholder="Search subjects, chapters, or topics..." value="${esc(query)}" aria-label="Search subjects, chapters, or topics"><kbd>/</kbd></div><div class="quick"><a href="#papers">${icon("papers")}PYQ solutions</a><a href="${studyHome}pu-study-books.html">${icon("book")}PDF books</a></div></section><section class="filters">${pick('University','university',Object.fromEntries(Object.entries(universities).map(([k,u])=>[k,u.name])),'pu','bank')}${pick('Programme','p',programmes,state.p,'cap')}${pick('Semester','sem',semesterOptions,state.sem,'calendar')}</section><section id="results"></section>${allBooks()}`
 results()
}
function match(l,q){
 const c=course(l.subject)
 const t=[c.title,c.id==='project'?'Construction Project Management':'',...Object.values(c.codes),l.heading,l.note,l.example].join(' ').toLowerCase()
 return q.trim().toLowerCase().split(/\s+/).every(w=>t.includes(w))
}
function lessonLink(l,txt=''){
 const c=course(l.subject)
 return `<a class="result" href="#read/${c.id}/${l.id}">${tile(c)}<span>${l.heading}<small>${c.title} · ${txt||Object.entries(c.codes).map(([k,v])=>(k==='civil'?'Civil':'Computer')+' S'+v[3]).join(' / ')}</small></span>${locked(l)?pill('Preview','lock'):done(l)?pill('Complete','check'):''}</a>`
}
const accessOptions={all:'All chapters',free:'Free',premium:'Premium previews',open:'Incomplete',done:'Completed'}
const byAccess=(l,f)=>f==='all'||(f==='free'&&!l.premium)||(f==='premium'&&l.premium)||(f==='open'&&!done(l))||(f==='done'&&done(l))
function results(){
 const set=inSemester(state.p,state.sem), q=query.trim()
 if(!q){$('#results').innerHTML=catalog(set)+`<p class="small sep">Selected topics from the ${external(sources[state.p],'PU course structure (2021 batch)')}. Course coverage varies by semester.</p>`;return}
 const a=(scope==='current'?set:scope==='programme'?courses.filter(c=>c.codes[state.p]):courses).flatMap(c=>c.lessons).filter(l=>match(l,q)&&byAccess(l,filter))
 $('#results').innerHTML=`<div class="line section"><h2>Matching chapters (${a.length})</h2>${btn('clear','Clear search')}</div><div class="tight">${pick('Search in','scope',{all:'All programmes',programme:programmes[state.p],current:programmes[state.p]+' · S'+state.sem},scope,'search')}${pick('Show','filter',accessOptions,filter,'list')}</div><div class="box">${a.map(l=>lessonLink(l)).join('')||empty('No matching chapters','Try another keyword or broaden the filters.')}</div>`
}
const planKey=()=>JSON.stringify([state.track,target()])
const pathCourses=()=>paths[state.track].filter(id=>!state.plans[planKey()]||state.plans[planKey()].includes(id)).map(course)
const target=()=>state.target===targets.at(-1)?state.custom.trim()||'Other organization':state.target
const roles={engineer:'Computer Engineer',it:'IT Officer'}
function editPlan(){
 const active=pathCourses()
 modal('Choose exam topics',`<p>${esc(target())} · ${roles[state.track]}</p><p class="small">Use your exam syllabus to choose the subjects to practise. This selection is saved separately for each role and organization.</p>${paths[state.track].map(course).map(c=>`<label class="row" style="padding:6px 0"><input style="width:18px;height:18px;accent-color:var(--accent)" type="checkbox" value="${c.id}" ${active.includes(c)?'checked':''}>${c.title}</label>`).join('')}<p id="planMessage" role="status"></p><div class="tight">${btn('setplan','Save selection','primary')}${btn('resetplan','Use all subjects')}</div>`)
}
function loksewa(){
 const a=pathCourses(),ls=a.flatMap(c=>c.lessons),n=ls.filter(done).length
 main.innerHTML=title('Loksewa preparation','Choose an exam target and study the technical topics shared across public service exams.')+`<div class="box"><div class="row wraprow">${pick('Role','track',roles,state.track,'cap')}${pick('Commission or organization','target',Object.fromEntries(targets.map(t=>[t,t])),state.target,'bank')}${state.target===targets.at(-1)?'<label>Organization name<input id="custom" maxlength="90" value="'+esc(state.custom)+'" placeholder="Enter name"></label>':''}</div><div class="line sep"><h3 id="targetText">${esc(target())} · ${roles[state.track]}</h3>${btn('mix:lok',icon('quiz')+'Practise this track','primary')}</div><p>${n} of ${ls.length} shared chapters complete. Your topic progress carries over when you change targets.</p>${track(n,ls.length)}
 <div class="tight">${btn('editplan','Choose exam topics')}${targetLinks[targets.indexOf(state.target)]?external(targetLinks[targets.indexOf(state.target)],'Official portal'):''}</div><p class="small">Reference syllabus · ${state.track==='engineer'?external(sources.psc,'Federal PSC Computer Engineer, Paper II'):external(sources.nrb,'NRB Assistant Director, IT (2080)')}. These practice topics are a shared foundation. Check the recruiting body’s latest syllabus for local rules, marks and post-specific units.</p></div>${catalog(a,'Technical subjects')}`
}
function chapterOneSolutions(c){return c.id==='dsa'?`<div class="panel" aria-label="Chapter 1 question answer solutions"><h3>Chapter 1: Introduction to DSA</h3><p>Supplemental question answer solutions · 14 five-mark questions · 14 pages. Exam-question provenance not independently verified.</p><div class="tight"><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter1-Solutions.pdf" target="_blank" rel="noopener">Read Chapter 1 solutions PDF ↗</a><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter1-Solutions.pdf" download>Download Chapter 1 solutions</a></div></div>`:''}
function chapterTwoSolutions(c){return c.id==='dsa'?`<div class="panel" aria-label="Chapter 2 question answer solutions"><h3>Chapter 2: Stack</h3><p>Supplemental question answer solutions · 14 pages. Exam-question provenance not independently verified.</p><div class="tight"><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter2-Stack-Solutions.pdf" target="_blank" rel="noopener">Read Chapter 2 solutions PDF ↗</a><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter2-Stack-Solutions.pdf" download>Download Chapter 2 solutions</a></div></div>`:''}
function chapterThreeSolutions(c){return c.id==='dsa'?`<div class="panel" aria-label="Chapter 3 question answer solutions"><h3>Chapter 3: Queue</h3><p>Supplemental question answer solutions · 10 five-mark questions · 6 pages. Exam-question provenance not independently verified.</p><div class="tight"><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter3-Queue-Solutions.pdf" target="_blank" rel="noopener">Read Chapter 3 solutions PDF ↗</a><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter3-Queue-Solutions.pdf" download>Download Chapter 3 solutions</a></div></div>`:''}
function chapterFourSolutions(c){return c.id==='dsa'?`<div class="panel" aria-label="Chapter 4 question answer solutions"><h3>Chapter 4: Recursion</h3><p>Supplemental question answer solutions · 10 five-mark questions · 6 pages. Exam-question provenance not independently verified.</p><div class="tight"><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter4-Recursion-Solutions.pdf" target="_blank" rel="noopener">Read Chapter 4 solutions PDF ↗</a><a class="btn" href="/pdf/PU-BE-Computer-Sem3-DSA-Chapter4-Recursion-Solutions.pdf" download>Download Chapter 4 solutions</a></div></div>`:''}
function reader(){
 const c=course(sub),l=c.lessons.find(x=>x.id===topic)||c.lessons.find(x=>!done(x))||c.lessons[0]
 topic=l.id
 const n=c.lessons.filter(done).length
 const p=c.codes[state.p]?state.p:Object.keys(c.codes)[0]
 main.innerHTML=`<div class="line wraprow"><div class="row"><a href="#${back||'library'}">${back==='loksewa'?'Loksewa':back==='saved'?'Saved subjects':back==='progress'?'Progress':'Library'}</a><span class="small">/ ${programmes[p]} · Semester ${c.codes[p][3]}</span></div><div class="row">${bookmark(c)}${btn('copy',icon('share')+' Copy link')}</div></div>
 <div class="row" style="margin:20px 0">${tile(c)}<h2>${displayName(c)}</h2></div>
 ${chapterOneSolutions(c)}${chapterTwoSolutions(c)}${chapterThreeSolutions(c)}${chapterFourSolutions(c)}<div class="split"><aside><div class="panel"><div class="line"><h3>Chapters</h3><small>${n}/${c.lessons.length} complete</small></div><input type="search" id="chapterSearch" placeholder="Find a chapter" aria-label="Find a chapter">${pick('','accessFilter',accessOptions,'all','list')}<div class="chapterbox" id="chapters"></div><div class="sep">${btn('mix:'+c.id,icon('quiz')+' Practise subject')}</div></div></aside>
 <article class="panel reader"><div class="line"><span class="small">Chapter ${c.lessons.indexOf(l)+1} of ${c.lessons.length}</span>${l.premium?pill(locked(l)?'Free preview':'Test access','lock'):pill('Free')}</div>
 <h2>${l.heading}</h2>${paperLinks(c)}<p>${esc(l.note)}</p>
 ${locked(l)?`<div class="example"><h4>${icon('lock')} Premium worked example</h4><p>Try the eSewa checkout simulation to read the worked example. No real money or account is involved.</p></div>${btn('pay:'+l.id,'Try eSewa checkout','primary')}`:`<div class="example"><h4>Worked example</h4><p>${esc(l.example)}</p></div>${btn('done:'+l.id,icon(done(l)?'check':'circle')+(done(l)?'Completed · Undo':'Mark complete'),done(l)?'btn':'primary')}`}
 <div class="line wraprow sep">${btn('one:'+l.id,'Test yourself')}${c.lessons.indexOf(l)<c.lessons.length-1?'<a class="btn" href="#read/'+c.id+'/'+c.lessons[c.lessons.indexOf(l)+1].id+'">Next chapter</a>':'<a href="#progress">View progress</a>'}</div></article></div>`
 chapters()
}
function chapters(){
 const a=course(sub).lessons.filter(l=>match(l,$('#chapterSearch').value)&&byAccess(l,$('#accessFilter').value))
 $('#chapters').innerHTML=a.map(l=>`<a href="#read/${sub}/${l.id}" class="chapter ${l.id===topic?'on':''}">${icon(done(l)?'check':locked(l)?'lock':'circle')}<span>${l.heading}</span></a>`).join('')||'<p>No matching chapters.</p>'
}
function modal(h,body){dlg.innerHTML=`<div class="line"><h2>${h}</h2>${ib('close','close','Close')}</div>`+body;dlg.showModal()}
function payment(id){
 let l=lesson(id)
 modal('eSewa · Test checkout',`<p>${pill('Simulation only')} No real transaction, login or wallet connection.</p><h3>${l.heading}</h3><p>Premium example · NPR 99 (test price)</p><div class="tight">${btn('grant:'+id,'Simulate success','primary')}${btn('fail','Simulate failure')}${btn('close','Cancel')}</div>`)
}
function access(){
 modal('Premium materials','<p>Test access is saved in this browser only. No purchases are made.</p>'+lessons.filter(l=>l.premium).map(l=>lessonLink(l,locked(l)?'Free preview':'Test access')).join('')+(state.unlocked.length?btn('revoke','Reset test access'):''))
}
const attempts=()=>state.events.filter(e=>e.type==='quiz')
function weak(){
 const last=new Map(attempts().map(e=>[e.id,e.correct]))
 return lessons.filter(l=>last.get(l.id)===false)
}
function getPool(){
 if(pool==='weak')return weak()
 if(pool==='lok')return pathCourses().flatMap(c=>c.lessons)
 if(pool==='semester')return inSemester(state.p,state.sem).flatMap(c=>c.lessons)
 if(pool==='saved')return courses.filter(c=>saved(c.id)).flatMap(c=>c.lessons)
 return course(pool)?.lessons||lessons
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function begin(a){
 quiz={a:shuffle(a).map(l=>({l,options:shuffle(l.options)})),i:0,total:0,wrong:[],from:page==='practice'?'':page==='read'?'read/'+sub+'/'+topic:page}
 if(page!=='practice')location.hash='practice'
 else{practice();window.scrollTo(0,0)}
}
function practice(){
 if(!quiz){
 const a=getPool()
 main.innerHTML=`<div class="narrow">${title('MCQ practice','Choose a topic and get an explanation after every answer. These are original practice questions.')}<div class="box stack">${pick('Question bank','pool',{all:'All subjects',semester:programmes[state.p]+' · Semester '+state.sem,lok:'Loksewa · '+roles[state.track],weak:'Weak topics',saved:'Saved subjects',...Object.fromEntries(courses.map(c=>[c.id,c.title]))},pool,'book')}${pick('Questions','count',Object.fromEntries([...new Set([5,10,20,a.length].filter(n=>n<=a.length&&n>0))].sort((x,y)=>x-y).map(n=>[n,n+(n===1?' question':' questions')])),Math.min(count,a.length),'quiz')}<p>${a.length} ${a.length===1?'question':'questions'} available. ${pool==='lok'?'Shared technical practice for '+esc(target())+'.':''}</p>${a.length?btn('start','Start practice','primary'):'<a href="#library">Browse the library</a>'}</div><div class="box"><h3>Weak topics · ${weak().length}</h3><p>Questions you missed stay here until you answer them correctly.</p>${weak().length?btn('mix:weak','Retry missed questions'):''}</div></div>`
 return}
 const q=quiz,cur=q.a[q.i]
 if(!cur){
 main.innerHTML=`<div class="narrow"><div class="box"><h2>Practice complete</h2><p class="big">${q.total} / ${q.a.length} correct</p>${track(q.total,q.a.length)}<div class="tight">${q.wrong.length?btn('retry','Retry missed','primary'):''}${btn('end','New practice')}<a class="btn" href="#progress">View progress</a>${q.from&&q.from!=='progress'?'<a class="btn" href="#'+q.from+'">Return to study</a>':''}</div>${q.wrong.length?'<h3>Review these chapters</h3>'+q.wrong.map(l=>lessonLink(l)).join(''):''}</div></div>`
 return}
 const {l,options,picked}=cur,answered=picked!==undefined,ok=options[picked]===l.options[0]
 main.innerHTML=`<div class="narrow"><div class="line"><h2>MCQ practice</h2>${btn('end','End practice')}</div><div class="box" style="margin-top:22px"><div class="line"><small>${course(l.subject).title}</small><strong>${q.i+1} / ${q.a.length}</strong></div>${track(q.i+Number(answered),q.a.length)}<h2 style="margin:24px 0 16px">${esc(l.question)}</h2>${options.map((o,i)=>`<button data-do="answer:${i}" class="opt ${answered?o===l.options[0]?'on':picked===i?'wrong':'':''}" ${answered?'disabled':''}><b>${'ABCD'[i]}</b>${esc(o)}</button>`).join('')}${answered?`<div class="example" role="status"><h4>${ok?'Correct':'Correct answer · '+esc(l.options[0])}</h4><p>${esc(l.why)}</p></div><div class="line">${btn('next',q.i+1===q.a.length?'See results':'Next question','primary')}<small>${q.total} correct so far</small></div>`:''}</div></div>`
}
function progress(){
 const a=attempts(),good=a.filter(e=>e.correct).length,w=weak()
 const days=Array.from({length:7},(_,i)=>{let date=new Date();date.setDate(date.getDate()+i-6);let events=state.events.filter(e=>new Date(e.time).toDateString()===date.toDateString()&&e.type!=='undo'),tests=events.filter(e=>e.type==='quiz')
 return {date,n:events.length,tests:tests.length,score:tests.filter(e=>e.correct).length}})
 const high=Math.max(...days.map(d=>d.n),1)
 const touched=courses.filter(c=>c.lessons.some(l=>done(l)||a.some(e=>e.id===l.id)))
 main.innerHTML=title('My progress','Progress and bookmarks are stored in this browser. Shared chapters count once across programmes and exam tracks.')+`<div class="cards">${[[state.done.length+' / '+lessons.length,'Chapters complete'],[a.length?Math.round(100*good/a.length)+'%':'—','Accuracy · '+a.length+(a.length===1?' attempt':' attempts')],[w.length,'Weak topics']].map(([v,t])=>`<div class="box" style="margin:0"><div class="big">${v}</div><small>${t}</small></div>`).join('')}</div>
 <div class="box" style="margin-top:18px"><h3>Study activity</h3><p>Chapter completions and questions answered over the last seven days</p><div class="chart">${days.map(d=>`<div class="day">${d.n}<div class="bar" style="height:${Math.max(3,100*d.n/high)}px"></div><small>${d.date.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</small></div>`).join('')}</div></div>
 <div class="box"><div class="line"><h3>Weak topics</h3>${w.length?btn('mix:weak','Retry missed','primary'):''}</div>${w.length?w.map(l=>lessonLink(l,'Last attempt incorrect')).join(''):'<p>No missed questions to review.</p><a href="#practice">Start practice</a>'}</div>
 ${touched.length?`<div class="box"><h3>Subject progress</h3>${touched.map(c=>{const n=c.lessons.filter(done).length,m=c.lessons.length,tries=a.filter(e=>lesson(e.id)?.subject===c.id);return `<div class="sep"><div class="line"><a href="#read/${c.id}">${displayName(c)}</a><small>${n}/${m} chapters · ${tries.filter(e=>e.correct).length}/${tries.length} correct</small></div>${track(n,m)}</div>`}).join('')}</div>`:''}
 ${state.events.length?`<div class="box"><h3>History</h3>${state.events.slice().reverse().slice(0,20).map(e=>`<div class="line sep"><span>${lesson(e.id)?.heading||'Chapter'}</span><small>${e.type==='quiz'?e.correct?'Correct':'Missed':e.type==='done'?'Completed':'Reopened'} · ${new Date(e.time).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})}</small></div>`).join('')}</div>`:''}`
}
function render(){
 header()
 document.title=(page==='library'?sectionName:names[page]?.[1]||course(sub)?.title||'Saved subjects')+' · StudySewa Nepal'
 ;({library,loksewa,practice,papers:past,progress,read:reader,saved:()=>main.innerHTML=catalog(courses.filter(c=>saved(c.id)),'Saved subjects')})[page]()
}
function route(){
 const prev=page
 ;[page,sub,topic]=location.hash.slice(1).split('/')
 if(page==='library'&&Object.hasOwn(programmes,sub)&&Object.hasOwn(semesterOptions,topic)){state.p=sub;state.sem=topic;query='';persist()}
 if(page==='loksewa'&&Object.hasOwn(roles,sub)&&targets[Number(topic)]&&Number(topic)<targets.length-1){state.track=sub;state.target=targets[Number(topic)];persist()}
 if(!Object.hasOwn(names,page)&&page!=='saved'&&!(page==='read'&&course(sub)))page='library'
 if(page==='papers')paperRoute()
 if(page!=='practice')quiz=null
 if(page==='read'&&['library','loksewa','progress','saved'].includes(prev))back=prev
 if(dlg.open)dlg.close()
 render();window.scrollTo(0,0)
 if(page==='read'&&innerWidth<=850&&location.hash.split('/')[2])$('.reader').scrollIntoView()
}
function log(type,id,correct){state.events.push({type,id,correct,time:Date.now()});persist()}
document.addEventListener('click',async e=>{
 const link=e.target.closest('a')
 if(link&&dlg.open)dlg.close()
 if(link?.getAttribute('href')==='#papers'&&location.hash==='#papers'){paperRoute();past()}
 if(link?.getAttribute('href')==='#library'&&page==='library'){query='';library();window.scrollTo(0,0)}
 if(link?.getAttribute('href')==='#practice'&&page==='practice'){quiz=null;practice()}
 const el=e.target.closest('[data-do]');if(!el)return
 const [a,id]=el.dataset.do.split(':')
 if(a==='editplan')editPlan()
 if(a==='setplan'||a==='resetplan'){
 const ids=Array.from(dlg.querySelectorAll('input:checked'),i=>i.value)
 if(a==='setplan'&&!ids.length){$('#planMessage').textContent='Choose at least one subject.';return}
 if(a==='resetplan')delete state.plans[planKey()]
 else state.plans[planKey()]=ids
 persist();dlg.close();loksewa()
 }
 if(a==='theme'){state.dark=!state.dark;persist();header()}
 if(a==='view'){state.view=id;persist();render()}
 if(a==='save'){
 state.saved=saved(id)?state.saved.filter(i=>i!==id):state.saved.concat(id);persist()
 if(page==='saved')render()
 else el.outerHTML=bookmark(course(id),page==='read'?'':'save')
 toast(saved(id)?'Subject saved':'Removed from saved subjects')}
 if(a==='done'){
 const isDone=done(lesson(id));state.done=isDone?state.done.filter(i=>i!==id):state.done.concat(id)
 log(isDone?'undo':'done',id);reader();toast(isDone?'Chapter reopened':'Chapter completed')}
 if(a==='clear'){query='';scope='all';filter='all';library()}
 if(a==='resetpapers'){if(location.hash!=='#papers')location.hash='papers';else{paperRoute();past()}}
 if(a==='pay')payment(id)
 if(a==='access')access()
 if(a==='close')dlg.close()
 if(a==='grant'){state.unlocked.push(id);persist();dlg.close();reader();toast('Simulation complete · No money charged')}
 if(a==='fail')modal('Test payment failed','<p>No money was charged. The worked example remains locked.</p>'+btn('close','Return to preview'))
 if(a==='revoke'){state.unlocked=[];persist();dlg.close();render();toast('Test access cleared')}
 if(a==='one')begin([lesson(id)])
 if(a==='mix'){pool=id;begin(getPool())}
 if(a==='start')begin(shuffle(getPool()).slice(0,count))
 if(a==='answer'){
 const q=quiz.a[quiz.i];if(q.picked!==undefined)return
 q.picked=Number(id);const ok=q.options[q.picked]===q.l.options[0]
 if(ok)quiz.total++;else quiz.wrong.push(q.l)
 log('quiz',q.l.id,ok);practice();$('.example').scrollIntoView({block:'nearest'})}
 if(a==='next'){quiz.i++;practice();window.scrollTo(0,0)}
 if(a==='retry')begin(quiz.wrong)
 if(a==='end'){quiz=null;practice();window.scrollTo(0,0)}
 if(a==='copy'){
 let fragment=location.hash||'#library'
 if(page==='read')fragment='#read/'+sub+'/'+topic
 if(page==='library')fragment='#library/'+state.p+'/'+state.sem
 if(page==='loksewa')fragment=state.target===targets.at(-1)?'#loksewa':'#loksewa/'+state.track+'/'+targets.indexOf(state.target)
 const url=location.origin+location.pathname+fragment
 try{await navigator.clipboard.writeText(url);toast('Link copied')}catch{modal('Copy link','<p>Select and copy this address.</p><input readonly aria-label="Site link" value="'+esc(url)+'">');dlg.querySelector('input').select()}}
})
document.addEventListener('input',e=>{
 const {id,value}=e.target
 if(id==='paperQuery'){paperQuery=value;paperResults()}
 if(id==='search'){query=value;results()}
 if(id==='chapterSearch')chapters()
 if(id==='custom'){const pos=e.target.selectionStart;state.custom=value;persist();loksewa();$('#custom').focus();$('#custom').setSelectionRange(pos,pos)}
})
document.addEventListener('change',e=>{
 const {id,value}=e.target
 if(['p','sem','track','target'].includes(id)){state[id]=value;if(query&&['p','sem'].includes(id))scope=id==='sem'?'current':'programme';persist();render()}
 if(['paperProgramme','paperSemester','paperSubject'].includes(id)){
 if(id==='paperProgramme'){paperProgramme=value;paperSemester='all';paperSubject='all'}
 if(id==='paperSemester'){paperSemester=value==='all'?'all':value.slice(1);paperSubject='all'}
 if(id==='paperSubject')paperSubject=value
 if(history.replaceState){history.replaceState(null,'',paperSubject==='all'?'#papers':'#papers/'+paperSubject)}
 paperControls();paperResults()
 }
 if(id==='accessFilter')chapters()
 if(id==='scope'){scope=value;results()}
 if(id==='filter'){filter=value;results()}
 if(id==='pool'){pool=value;count=10;practice()}
 if(id==='count')count=Number(value)
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&!['INPUT','SELECT'].includes(e.target.tagName)&&$('#search')){e.preventDefault();$('#search').focus()}})
window.addEventListener('hashchange',route)
route()
