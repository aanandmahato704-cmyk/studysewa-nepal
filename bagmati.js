'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const home = 'bagmati-study-tracker.html', exam = 'bagmati-interactive-mcq.html';
const key = 'studysewa-bagmati-v2', sessionKey = key+'-attempt';
const today = () => new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kathmandu'});
let data, questions, written, tracks, sources, vacancies, topics, state, run, timer;
const warn = message => { $('notice').textContent=message };
function load(k) {
  try { return JSON.parse(localStorage.getItem(k)) }
  catch { warn('Storage is unavailable or contains invalid data. You can still study here.'); return null }
}
function save(k,v) {
  try { localStorage.setItem(k,JSON.stringify(v)); return true }
  catch { warn('Local saving is unavailable. Keep this tab open to retain your work.'); return false }
}
function validNumber(n,max) { return Number.isInteger(n) && n>=0 && n<=max }
function sanitize(raw) {
  const ids = a => Array.isArray(a) ? [...new Set(a.filter(id=>questions.some(q=>q.id===id)))] : [];
  const done = {};
  for(const id of [...Object.keys(topics),'0','1','2','3',...tracks.map(t=>t.id)])
    if(raw?.done?.[id]===true) done[id]=true;
  const history = Array.isArray(raw?.history) ? raw.history.filter(h=>h && typeof h.date==='string' &&
    typeof h.mode==='string' && Number.isFinite(h.score) && validNumber(h.total,questions.length) && h.total>0 &&
    h.score<=h.total && h.score>=-h.total/5).slice(-60) : [];
  return {done, target:validNumber(raw?.target,1440)?raw.target:60,
    minutes:raw?.day===today() && validNumber(raw?.minutes,1440)?raw.minutes:0,
    day:today(),wrong:ids(raw?.wrong),skipped:ids(raw?.skipped),history};
}
function update() { save(key,state) }
function hero(title,description,tag='Bagmati · Computer Engineer · Level 7') {
  return `<header class="hero"><small>${tag}</small><h1>${title}</h1><p>${description}</p></header>`;
}
function toggle(id,label) {
  return `<label class="row"><input type="checkbox" data-done="${id}" ${state.done[id]?'checked':''}> ${label}</label>`;
}
function progress(){
  const total=Object.keys(topics).length, count=Object.keys(topics).filter(id=>state.done[id]).length;
  $('progress').textContent=`${count} / ${total} topics`;
  $('meter').value=count;
  $('resources').textContent=[0,1,2,3].filter(id=>state.done[id]).length+' of 4 introductory resources completed';
  $('time').textContent=state.minutes+' / '+state.target+' min';
  const next=Object.keys(topics).find(id=>!state.done[id]);
  $('next').innerHTML=next?`<a href="#${next}">Next topic · ${topics[next].title}</a>`:'All topics marked complete';
}
function mark() {
  app.onchange=e=>{
    const id=e.target.dataset.done;
    if(id) {state.done[id]=e.target.checked; update(); if($('meter')) progress()}
  };
}
function jump(){
  const id=location.hash.slice(1);
  if(!Object.hasOwn(topics,id))return;
  $('search').value='';filterNotes('');
  $(id).closest('details').open=true;
  $(id).focus();$(id).scrollIntoView();
}
function filterNotes(term){
  for(const box of document.querySelectorAll('.unit')){
    for(const a of box.querySelectorAll('article')) a.hidden=!(box.firstElementChild.textContent+' '+a.textContent).toLowerCase().includes(term);
    box.hidden=!box.querySelector('article:not([hidden])');
    if(term)box.open=!box.hidden;
  }
}
function study(){
  const weak=Object.create(null);
  for(const id of state.wrong){const t=questions.find(q=>q.id===id).topic;weak[t]=(weak[t]||0)+1}
  const last=state.history.at(-1);
  app.innerHTML=hero('Your study plan','Start with missed questions, study the next topic and finish with a short test. Progress is stored in this browser.')+`
  <div class="grid">
    <div class="panel"><small>Syllabus</small><strong class="stat" id="progress"></strong><progress id="meter" aria-label="Completed topics" max="${Object.keys(topics).length}"></progress><div id="next"></div></div>
    <div class="panel"><small>Today · Nepal time</small><strong id="time" class="stat"></strong>
    <form id="goal"><label>Daily minutes <input type="number" id="target" min="0" max="1440" required value="${state.target}"></label> <button>Save</button></form>
    <button class="secondary" id="log">Log 10 minutes</button> <span role="status" id="message"></span></div>
    <div class="panel"><small>Last result</small><strong class="stat">${last?last.score+' / '+last.total:'No scores yet'}</strong>
    <a href="${exam}#quick">Take a short test</a><p>${state.wrong.length} mistakes · ${state.skipped.length} skipped</p></div>
  </div>
  <section class="panel"><h2>Revision queue</h2>
    ${Object.entries(weak).sort((a,b)=>b[1]-a[1]).map(([id,n])=>`<p><a href="#${id}">${topics[id].title}</a> · ${n} missed</p>`).join('')||'<p>Your missed topics will appear here.</p>'}
    <div class="actions">${state.wrong.length?`<a class="button" href="${exam}#retry">Retry mistakes</a>`:''}
    ${state.skipped.length?`<a class="button secondary" href="${exam}#skipped">Try skipped questions</a>`:''}<a href="${exam}">Exam room</a></div>
    <details><summary>Score history · last 60 attempts</summary>${state.history.slice().reverse().map(h=>`<p>${esc(h.date)} · ${esc(h.mode)} · ${h.score} / ${h.total}</p>`).join('')||'No attempts recorded.'}</details>
  </section>
  <section class="panel"><h2>Introductory resources</h2><p id="resources"></p>
  ${['Revision workbook','Theory practice','Numerical practice','Applied IT practice'].map((s,i)=>`<div class="line"><a href="${i?'bagmati-technical-model-'+i+'.html':'bagmati-computer-engineer-revision.pdf'}">${s}</a>${toggle(i,'Completed · '+s)}</div>`).join('')}</section>
  <h2>Study by syllabus topic</h2><p>Original revision notes · Paper I general and technical, Paper II technical and writing, followed by the group test and interview. Tick a topic after explaining it without notes.</p>
  <div class="actions"><label>Search <input id="search" type="search" placeholder="e.g. paging or 4.2.6"></label><button id="print">Print all notes / Save PDF</button></div>
  <p class="caution">For laws and policies use the version in force three months before your exam. These summaries do not certify current amendments. Recheck the latest recruitment notice and current affairs.</p>
  <div class="topics">${data.units.map(u=>`<details class="unit"><summary>${u.id} · ${u.title} · ${u.topics.length} topics</summary>
  <small>${u.section} · Syllabus pp. ${u.pages.join(', ')}</small>
  ${u.topics.map(t=>`<article tabindex="-1" id="${t.id}"><h3>${t.id} · ${esc(t.title)}</h3><p>${esc(t.note)}</p>
  ${toggle(t.id,'Mark complete · '+esc(t.title))}
  ${t.questions?`<a href="${exam}#topic-${t.id}">Practise ${t.questions.length} question(s)</a>`:''}</article>`).join('')}</details>`).join('')}</div>
  <section class="panel"><h2>References and verification</h2>
  <p><a href="${data.source}">Commission syllabus</a> · <a href="${data.schemeCopy}">Exam table copy</a> · <a href="https://lawcommission.gov.np/">Nepal Law Commission</a> · <a href="https://ppmo.gov.np/category/acts-regulations/">Procurement</a> · <a href="https://provincialassembly.bagamati.gov.np/storage/act/HqwyMP6I2riZM377bXAQEUTfHt2xtvTK61NbJMf8.pdf">Provincial information law</a></p>
  <p><a href="https://npc.gov.np/content/6462/the-sixteenth-plan--fical-/">National plan</a> · <a href="https://pppc.bagamati.gov.np/periodic-plans">Bagmati plan</a> · <a href="https://www.un.org/ldcportal/en/content/nepal-graduation-status">Nepal and the UN</a> · <a href="https://mandates.un.org/mandate/A/RES/78/279">UN observance</a> · <a href="https://unfccc.int/cop29">COP29</a> · <a href="https://www.un.org/en/un80">UN80</a></p>
  <p>Checked ${data.checked}. ${esc(data.status)}</p>
  <p>Authenticated Bagmati past papers in this collection: ${sources.verifiedPapers.length}. Original practice does not count towards this number.</p>
  <p>${vacancies.verifiedVacancies.filter(v=>isOpen(v)).length} verified active notices in this collection. <a href="${vacancies.source}">Check the commission for new notices and extensions</a>.</p></section>`;
  mark();progress();
  $('goal').onsubmit=e=>{e.preventDefault();state.target=$('target').valueAsNumber;
    $('message').textContent=save(key,state)?'Target saved':'Session only';progress()};
  $('log').onclick=()=>{if(state.day!==today()){state.day=today();state.minutes=0}
    state.minutes=Math.min(1440,state.minutes+10);update();progress()};
  $('search').oninput=e=>filterNotes(e.target.value.trim().toLowerCase());
  $('print').onclick=()=>window.print();
  window.onhashchange=jump;jump();
}
function isOpen(v,now=Date.now()){
  return v.authority==='Bagmati PPSC' && v.post==='Computer Engineer' && v.level===7 &&
    /^https:\/\/ppsc\.bagamati\.gov\.np\//.test(v.source) && !!v.reviewer && !!v.notice &&
    [v.opens,v.deadline].every(d=>typeof d==='string' && d.endsWith('+05:45')) &&
    Date.parse(v.opens)<=now && now<Date.parse(v.deadline);
}
function shuffle(items) {
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
const byId = id=>questions.find(q=>q.id===id);
const section = q=>data.units.find(u=>u.id===q.topic.split('.')[0]).section;
function paper(){
  const part=questions.filter(q=>q.topic.startsWith('G'));
  return [...['G1','G2','G3','G4','G5'].flatMap(g=>shuffle(part.filter(q=>q.topic.startsWith(g)))),
    ...['A','B','C'].flatMap((s,i)=>{
      const pool=shuffle(questions.filter(q=>section(q)===s));
      const first=[...new Set(pool.map(q=>q.topic.split('.')[0]))].map(u=>pool.find(q=>q.topic.split('.')[0]===u));
      return shuffle(first.concat(pool.filter(q=>!first.includes(q))).slice(0,[17,18,15][i]));
    })];
}
const modes={paper:'Paper I',written:'Paper II',quick:'Quick practice',bank:'Technical bank',general:'General bank',retry:'Mistakes',skipped:'Skipped',topic:'Topic practice'};
function pick(mode,topic){
  const tech=questions.filter(q=>!q.topic.startsWith('G'));
  switch(mode){
    case 'written':return [];
    case 'paper':return paper();
    case 'quick':return shuffle(tech).slice(0,14);
    case 'bank':return shuffle(tech);
    case 'general':return shuffle(questions.filter(q=>q.topic.startsWith('G')));
    case 'retry':return shuffle(state.wrong.map(byId));
    case 'skipped':return shuffle(state.skipped.map(byId));
    case 'topic':return shuffle(questions.filter(q=>q.topic===topic));
    default:return [];
  }
}
function isValid(r){
  if(!r||typeof r.mode!=='string'||!Object.hasOwn(modes,r.mode)||!Array.isArray(r.ids)||!Array.isArray(r.orders)||!Array.isArray(r.answers))return false;
  const n=r.mode==='written'?written.length:r.ids.length;
  const seconds=r.mode==='written'?10800:r.mode==='paper'?5400:0;
  if(!n||r.answers.length!==n||!validNumber(r.at,n-1)||!Number.isFinite(r.start)||
    r.end!==(seconds?r.start+seconds*1000:0))return false;
  if(r.mode==='written')return !r.ids.length&&r.answers.every(a=>typeof a==='string');
  if(r.mode==='paper'&&n!==100)return false;
  if(r.mode==='bank'&&n!==192)return false;
  if(r.mode==='quick'&&n!==14)return false;
  if(r.mode==='general'&&n!==50)return false;
  return r.orders.length===n&&new Set(r.ids).size===n&&r.ids.every((id,i)=>byId(id)&&
    Array.isArray(r.orders[i])&&r.orders[i].length===4&&[0,1,2,3].every(v=>r.orders[i].includes(v))&&
    (r.answers[i]===null||validNumber(r.answers[i],3)));
}
function lobby(){
  clearInterval(timer);
  const hash=location.hash.slice(1);
  const topic=hash.startsWith('topic-')?hash.slice(6):'';
  const preset=Object.hasOwn(topics,topic)?'topic':hash;
  const saved=load(sessionKey);
  if(isValid(saved)){
    run=saved;
    if(run.end && run.end<=Date.now()){finish(true);return}
    app.innerHTML=hero('Attempt in progress',modes[run.mode]+' · Question '+(run.at+1)+'. A timed attempt continues while you are away.')+
      '<div class="actions"><button id="resume">Resume</button><button class="secondary" id="discard">Discard attempt</button></div>';
    $('resume').onclick=render;
    $('discard').onclick=()=>{if(confirm('Discard your answers and start over?')){save(sessionKey,null);run=null;lobby()}};
    if(run.end)timer=setInterval(()=>{if(Date.now()>=run.end)finish(true)},500);
    return;
  }
  if(saved){warn('Incomplete attempt data was reset. Your study history is separate.');save(sessionKey,null)}
  run=null;
  const buttons = ['paper','written','quick','bank','general','retry','skipped'];
  if(preset==='topic')buttons.unshift('topic');
  const label={paper:'100 questions · 90 min',written:'10 responses · 180 min',quick:'14 technical questions',bank:'192 technical questions',general:'50 questions',retry:state.wrong.length+' to revisit',skipped:state.skipped.length+' unanswered',topic:topics[topic]?.title};
  app.innerHTML=hero('Exam room','Original models and drills. No questions here are presented as authenticated past papers.')+`
  <div class="grid">${buttons.map(mode=>`<article><small>${esc(label[mode])}</small><h2>${modes[mode]}</h2>
    <button id="${mode}" ${(mode==='retry'&&!state.wrong.length)||(mode==='skipped'&&!state.skipped.length)?'disabled':''}>Start ${modes[mode]}</button></article>`).join('')}</div>
  <section class="panel"><h2>Before you start</h2><p><a href="${home}#16.1">Technical writing and case study preparation</a> · <a href="${home}#S.1">Group discussion and interview</a></p>
  <p>Paper I gives 1 for a correct answer, subtracts 0.2 for a wrong answer and gives 0 for a skip. It draws 50 general and 50 technical questions. The general set repeats across attempts. Practise without a calculator.</p>
  <p>Paper II uses sections A–D worth 25, 25, 20 and 30 marks. Type your answers or work on paper, then self-assess using the marking guides. Each paper has a 40/100 pass mark in the referenced scheme.</p>
  <p>Timed exams submit at the deadline, including on return after leaving. Use one tab. Untimed drills count correct answers without penalties. <a href="${data.source}">Official syllabus</a> · <a href="${data.schemeCopy}">Examination table copy</a></p></section>`;
  for(const m of buttons)$(m).onclick=()=>start(m,topic);
  if(buttons.includes(preset))$(preset).focus();
}
function start(mode,topic){
  clearInterval(timer);
  const pool=pick(mode,topic);
  if(!pool.length&&mode!=='written')return lobby();
  const minutes=mode==='paper'?90:mode==='written'?180:0;
  const now=Date.now();
  run={mode,at:0,start:now,end:minutes?now+minutes*60000:0,ids:pool.map(q=>q.id),
    orders:pool.map(()=>shuffle([0,1,2,3])),answers:mode==='written'?written.map(()=>''):pool.map(()=>null)};
  save(sessionKey,run);render();
}
function tick(){
  if(!run)return false;
  if(!run.end)return true;
  const s=Math.ceil((run.end-Date.now())/1000);
  if(s<=0){finish(true);return false}
  $('clock').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} remaining`;
  return true;
}
function render(){
  clearInterval(timer);
  const {mode,at,ids,orders,answers}=run,n=answers.length,isText=mode==='written';
  const q=isText?written[at]:byId(ids[at]);
  const part=isText?'Section '+q[0]+' · '+q[1]+' marks':(mode==='paper'?section(q):topics[q.topic].title);
  app.innerHTML=`<h1>${modes[mode]}</h1>
  <div id="bar" class="line"><strong>Question ${at+1} / ${n}</strong><span id="clock" role="timer">Untimed</span></div>
  <small>${esc(part)}</small>
  <fieldset id="question" tabindex="-1"><legend>${esc(isText?q[3]:q.q)}</legend>
    ${isText?`<label>Response<textarea id="response" maxlength="25000">${esc(answers[at])}</textarea></label>`:
      orders[at].map((ix,i)=>`<label class="choice"><input type="radio" name="option" value="${ix}" ${answers[at]===ix?'checked':''}>${'ABCD'[i]}. ${esc(q.options[ix])}</label>`).join('')}
  </fieldset>
  <div class="actions"><button id="back" class="secondary" ${at?'':'disabled'}>Previous</button>
  ${isText?'':'<button id="clear" class="secondary">Clear answer</button>'}
  <button id="forward" ${at===n-1?'disabled':''}>Next</button>
  <label>Go to <select id="goto">${answers.map((a,i)=>`<option ${i===at?'selected':''} value="${i}">${i+1}${a===null||a===''?' · blank':''}</option>`).join('')}</select></label></div>
  <p role="status" id="count"></p><button id="submit">Finish and review</button>
  <div class="panel" hidden id="confirm"><p id="summary"></p><div class="actions"><button id="grade">Submit now</button><button class="secondary" id="cancel">Keep working</button></div></div>`;
  if(!tick())return;
  if(run.end)timer=setInterval(tick,500);
  function updateCount(){
    const blank=answers.filter(a=>a===null||a==='').length;
    $('count').textContent=`${n-blank} answered · ${blank} blank`;
    $('goto').options[at].textContent=(at+1)+(answers[at]===null||answers[at]===''?' · blank':'');
    $('confirm').hidden=true;
  }
  function choose(value){
    if(!tick())return;
    answers[at]=value;save(sessionKey,run);updateCount();
  }
  function go(i){if(!tick())return;run.at=i;save(sessionKey,run);render()}
  if(isText)$('response').oninput=e=>choose(e.target.value);
  else{
    $('question').onchange=e=>choose(Number(e.target.value));
    $('clear').onclick=()=>{choose(null);document.querySelectorAll('[name=option]').forEach(el=>el.checked=false)};
  }
  $('goto').onchange=e=>go(Number(e.target.value));
  $('back').onclick=()=>go(at-1);$('forward').onclick=()=>go(at+1);
  $('submit').onclick=()=>{$('confirm').hidden=false;$('summary').textContent=$('count').textContent+'. Submit this attempt?';$('grade').focus()};
  $('grade').onclick=()=>finish(!!run.end&&Date.now()>=run.end);
  $('cancel').onclick=()=>{$('confirm').hidden=true;$('submit').focus()};
  updateCount();$('question').focus();window.scrollTo(0,0);
}
function grade(ids,answers,penalty){
  const wrong=[],skipped=[];
  ids.forEach((id,i)=>{
    if(answers[i]===null)skipped.push(id);
    else if(answers[i]!==byId(id).answer)wrong.push(id);
  });
  const correct=ids.length-wrong.length-skipped.length;
  return {wrong,skipped,correct,score:(correct*5-(penalty?wrong.length:0))/5};
}
function finish(expired,reviewOnly=false){
  clearInterval(timer);
  const {mode,ids,answers}=run;
  run=null;
  const isText=mode==='written';
  const {wrong,skipped,correct,score}=grade(ids,answers,mode==='paper');
  const record=(value,total)=>{
    state.history.push({date:today(),mode:modes[mode]+(isText?' · self-assessed':''),score:value,total});
    state.history=state.history.slice(-60);update();
  };
  if(!isText){
    for(const [k,list] of [['wrong',wrong],['skipped',skipped]])
      state[k]=state[k].filter(id=>!ids.includes(id)).concat(list);
    record(score,ids.length);
  }else if(!reviewOnly)save(key+'-written',{answers,marked:false});
  save(sessionKey,null);
  const title=isText?'Written review':`${score} / ${ids.length} marks`;
  const result=isText?'Compare your work with each guide and enter your own marks.':`${correct} correct · ${wrong.length} wrong · ${skipped.length} skipped${mode==='paper'?(score>=40?' · Pass':' · Below pass mark'):''}`;
  app.innerHTML=hero(title,(expired?'Time expired. ':'')+result,modes[mode]+' · Original practice')+`
  <div class="actions"><button id="all">Exam room</button>${wrong.length?'<button id="retry">Retry mistakes</button>':''}
  ${skipped.length?'<button id="skipped">Try skipped</button>':''}<a href="${home}">Study plan</a>
  <button class="secondary" id="print">Print with answers</button></div>
  ${isText?writtenReview(answers):ids.map((id,i)=>{
    const q=byId(id),a=answers[i],ok=a===q.answer;
    return `<article class="${ok?'good':'miss'}"><small>${i+1} · ${ok?'Correct':a===null?'Skipped':'Incorrect'}</small>
    <h3>${esc(q.q)}</h3><p>Your answer — ${a===null?'Skipped':esc(q.options[a])}</p>
    <p><strong>Correct answer — ${esc(q.options[q.answer])}</strong></p><p>${esc(q.explanation)}</p>
    <a href="${home}#${q.topic}">Revise ${topics[q.topic].title}</a></article>`;
  }).join('')}`;
  if(reviewOnly && load(key+'-written')?.marked){
    $('marks').querySelectorAll('input,button').forEach(el=>el.disabled=true);
    $('total').textContent='Recorded score '+load(key+'-written').score+'/100';
  }
  if(isText)$('marks').onsubmit=e=>{
    e.preventDefault();const sum=[...new FormData(e.target).values()].reduce((s,v)=>s+Number(v),0);
    record(sum,100);save(key+'-written',{answers,marked:true,score:sum});$('total').textContent=`Self-assessed score ${sum}/100 · ${sum>=40?'Pass':'Below pass mark'}`;
    e.target.querySelectorAll('input,button').forEach(el=>el.disabled=true);
  };
  $('print').onclick=()=>window.print();
  $('all').onclick=()=>{history.replaceState(null,'',location.pathname);lobby();app.focus()};
  for(const [m,list] of [['retry',wrong],['skipped',skipped]]) if(list.length)$(m).onclick=()=>start(m);
  app.focus();window.scrollTo(0,0);
}
function writtenReview(answers){
  return `<form id="marks">${written.map(([s,m,t,q,a],i)=>`<article><small>Section ${s} · ${m} marks</small>
    <h3>${i+1}. ${esc(q)}</h3><p style="white-space:pre-wrap">${esc(answers[i])||'No typed response'}</p><h3>Model answer and marking guide</h3>
    <p>${esc(a)}</p><a href="${home}#${t}">Revise ${topics[t].title}</a>
    <label class="row noprint">Marks for Q${i+1} <input required type="number" name="mark${i}" step="0.5" min="0" max="${m}"> / ${m}</label></article>`).join('')}
    <button>Record self-assessment</button><p id="total" role="status"></p></form>`;
}
function paths(){
  app.innerHTML=hero('Choose a study track','Each track includes an original worked exercise and shared concept notes. Check the recruiting body for the specific post and scheme.','StudySewa · Lok Sewa')+`
  <label>Find a province, post or organization <input type="search" id="find"></label>
  <p id="found" role="status"></p><div class="grid">${tracks.map(({id,title,role,url,file,topic,q,a})=>`<article>
  <small>${role}</small><h2>${title}</h2><p>${q}</p><details><summary>Worked solution</summary><p>${a}</p></details>
  ${toggle(id,'Reviewed · '+title)}
  <p><a href="${home}#${topic}">Study the concept</a> · <a href="${url}">Official source</a></p>
  ${file?`<a href="${file}">${id==='gan'?'Civil workbook (PDF)':'Open study pack'}</a>`:'<small>Shared exercise only. Post-specific syllabus pending.</small>'}
  ${({fed:'<p><a href="federal-psc-computer-officer.html">Computer Officer</a></p>',nea:'<p><a href="nea-mcq-bank.html">NEA drills</a></p>',nrb:'<p><a href="nrb-it-preparation-workbook.pdf">Technical workbook</a></p>',noc:'<p><a href="noc-manager-it-level-8.html">Level 8 pack</a></p>',bag:'<p><a href="bagmati-interactive-mcq.html">Mock exams</a></p>'})[id]||''}</article>`).join('')}</div>`;
  mark();
  $('find').oninput=()=>{
    let count=0;
    document.querySelectorAll('article').forEach((a,i)=>{
      a.hidden=!(tracks[i].title+' '+tracks[i].role+' '+tracks[i].id).toLowerCase().includes($('find').value.toLowerCase().trim());
      if(!a.hidden)count++;
    });
    $('found').textContent=count+' tracks';
  };
  $('find').oninput();
}
async function init(){
  const files=['SYLLABUS_COVERAGE','bagmati-mcq-original','bagmati-written','loksewa-tracks','PYQ_SOURCE_REGISTER','VACANCY_SOURCE_REGISTER'];
  [data,questions,written,tracks,sources,vacancies]=await Promise.all(files.map(async f=>{
    const res=await fetch(f+'.json');
    if(!res.ok)throw Error(f);
    return res.json();
  }));
  tracks=tracks.map(([id,title,role,url,file,topic,q,a])=>({id,title,role,url,file,topic,q,a}));
  topics=Object.fromEntries(data.units.flatMap(u=>u.topics.map(t=>[t.id,t])));
  state=sanitize(load(key)??load('studysewa-bagmati-v1'));
  addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  const view=document.body.dataset.view;
  if(view==='learn')study();
  else if(view==='tracks')paths();
  else {
    lobby();
    const last=load(key+'-written')?.answers;
    if(!run && Array.isArray(last) && last.length===written.length && last.every(s=>typeof s==='string')){
      const link=document.createElement('button');
      link.textContent='Review last written answers';link.className='secondary';
      link.onclick=()=>{run={mode:'written',ids:[],answers:last};finish(false,true)};
      app.querySelector('header').after(link);
    }
  }
  let hidden=[],closed=[];
  addEventListener('beforeprint',()=>{
    hidden=[...document.querySelectorAll('.topics [hidden]')];hidden.forEach(a=>a.hidden=false);
    closed=[...document.querySelectorAll('details:not([open])')];closed.forEach(d=>d.open=true);
  });
  addEventListener('afterprint',()=>{hidden.forEach(a=>a.hidden=true);closed.forEach(d=>d.open=false)});
}
init().catch(e=>{
  console.error(e);
  app.innerHTML='<h1>Unable to load the study files</h1><p>Check your connection and reload this page. Your saved progress has not been erased.</p><a href="bagmati-computer-engineer.html">Back to preparation</a>';
});
