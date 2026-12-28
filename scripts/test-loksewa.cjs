'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const files=require('../CONTENT_MANIFEST.json').resources;
const prefix='http://localhost/';
const quiz='bagmati-interactive-mcq.html',plan='bagmati-study-tracker.html';
const key='studysewa-bagmati-v2';
const digest=b=>createHash('sha256').update(b).digest('hex');
const pdfText=b=>execFileSync('pdftotext',['-','-'],{input:b,encoding:'utf8'}).replace(/\s+/g,' ');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--disable-gpu']});
 try {
  for(const width of [360,1280]){
   const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',timezoneId:'Asia/Kathmandu'});
   const p=await context.newPage(),errors=[];
   p.setDefaultTimeout(5000);
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>{
     const u=new URL(r.request().url()),file=u.pathname.slice(1)||'index.html';
     if(u.origin!=='http://localhost'||!/^[\w.-]+$/.test(file)||!fs.existsSync(file)||!fs.statSync(file).isFile())return r.abort();
     return r.fulfill({path:file});
   });
   const goto=file=>p.goto(prefix+file);
   const text=id=>p.locator(id).innerText();
   const click=id=>p.locator(id).click();
   const submit=async()=>{await click('#submit');await click('#grade')};
   const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url());
   await goto('index.html#loksewa');
   await click('#loksewa a[href="bagmati-computer-engineer.html"]');
   await click('nav a[href="loksewa-paths.html"]');
   await p.waitForSelector('#find');
   assert.equal(await p.locator('article').count(),12);
   await p.fill('#find','Karnali');assert.equal(await p.locator('article:visible').count(),1);
   await p.locator('article:visible summary').press('Enter');
   assert.equal(await p.locator('details[open]').count(),1);
   await click('[data-done="kar"]');await p.reload();
   assert.ok(await p.isChecked('[data-done="kar"]'));
   await p.fill('#find','Bagmati');await click('article:visible a[href="bagmati-computer-engineer.html"]');
   await fit();
   const [download]=await Promise.all([p.waitForEvent('download'),click('a[download]')]);
   assert.equal(download.suggestedFilename(),'bagmati-computer-engineer-revision.pdf');
   assert.equal(digest(fs.readFileSync(await download.path())),files.find(f=>f.path===download.suggestedFilename()).sha256);
   await p.evaluate(k=>localStorage.removeItem(k),key);
   await p.evaluate(()=>localStorage.setItem('studysewa-bagmati-v1',JSON.stringify({target:40,done:{0:true}})));
   await click('nav a[href="bagmati-study-tracker.html"]');
   assert.equal(await p.inputValue('#target'),'40');
   await p.fill('#target','1500');await click('[data-done="1"]');
   assert.match(await text('#resources'),/^2 of 4/);
   await p.reload();assert.equal(await p.inputValue('#target'),'40');
   assert.ok(await p.isChecked('[data-done="1"]'));
   await p.fill('#target','90');await p.locator('#target').press('Enter');await click('#log');
   await p.fill('#search','Subnet');assert.ok(await p.locator('.topics article:visible').count()>0);
   await p.fill('#search','Layers and switching');await p.locator('[data-done="1.1"]').press('Space');
   await p.reload();await p.waitForSelector('#progress');
   assert.match(await text('#progress'),/^1 \/ 157/);
   assert.match(await text('#time'),/10 \/ 90/);await fit();
   await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await fit();
   const printed=pdfText(await p.pdf({format:'A4'}));
   for(const term of ['Layers and switching','Runtime storage','Board interview','Technical writing'])assert.ok(printed.includes(term),term);
   await goto(plan+'#12.4');await p.locator('[id="12.4"]').waitFor();
   await click('[id="12.4"] a');await click('#topic');
   assert.match(await text('#bar'),/1 \/ 1/);
   await click('.choice:first-of-type');await click('#clear');await submit();
   assert.match(await text('.hero'),/1 skipped/);
   await click('#all');
   const check=await p.evaluate(()=>{
     const trials=Array.from({length:50},()=>paper());
     const v={authority:'Bagmati PPSC',level:7,post:'Computer Engineer',source:'https://ppsc.bagamati.gov.np/example',
       notice:'fixture',reviewer:'test',opens:'2026-01-01T09:00:00+05:45',deadline:'2026-01-15T17:00:00+05:45'};
     const times=[Date.parse(v.opens)-1,Date.parse(v.opens),Date.parse(v.deadline)-1,Date.parse(v.deadline)];
     return [trials.every(q=>q.length===100&&new Set(q).size===100&&['General','A','B','C'].every((s,i)=>q.filter(x=>section(x)===s).length===[50,17,18,15][i])),
       new Set(trials.map(q=>q[0].id)).size>1,
       times.map(t=>isOpen(v,t)),isOpen({...v,source:'https://example.com'},times[1]),
       grade(questions.map(i=>i.id),questions.map(i=>i.answer),true).score,
       grade(questions.map(i=>i.id),questions.map(i=>(i.answer+1)%4),true).score];
   });
   assert.deepEqual(check,[true,true,[false,true,true,false],false,242,-48.4]);
   await p.locator('#paper').press('Enter');await fit();
   assert.match(await text('#clock'),/^(90:00|89:5\d)/);
   const original=await p.evaluate(()=>JSON.stringify(run.orders));
   const answer=async correct=>{
     const ix=await p.evaluate(correct=>(byId(run.ids[run.at]).answer+(correct?0:1))%4,correct);
     await p.locator('input[value="'+ix+'"]').press('Space');
   };
   await answer(true);await click('#forward');await answer(false);
   await p.reload();await click('#resume');
   assert.equal(await p.evaluate(()=>JSON.stringify(run.orders)),original);
   assert.equal(await p.locator('input:checked').count(),1);
   await submit();assert.match(await text('.hero'),/0.8 \/ 100 marks/);
   assert.match(await text('.hero'),/1 correct · 1 wrong · 98 skipped/);
   await fit();await p.reload();await click('#retry');
   assert.match(await text('#bar'),/1 \/ 1/);await answer(true);await submit();
   assert.match(await text('.hero'),/1 correct · 0 wrong/);
   await click('#all');assert.ok(await p.isDisabled('#retry'));
   await click('#bank');assert.match(await text('#bar'),/1 \/ 192/);
   assert.ok(await p.evaluate(()=>run.orders.every(a=>new Set(a).size===4)&&new Set(run.orders.map(x=>x.join(''))).size>10));
   await submit();await click('#all');
   await click('#written');assert.match(await text('#clock'),/^(180:00|179:5\d)/);
   await p.fill('#response','<b>My solution</b>');await p.reload();await click('#resume');
   assert.equal(await p.inputValue('#response'),'<b>My solution</b>');
   await p.evaluate(()=>{const real=Date.now();Date.now=()=>real+10801000;tick()});
   assert.match(await text('.hero'),/Time expired/);
   assert.equal(await p.locator('#marks article').count(),10);assert.equal(await p.locator('#marks b').count(),0);
   await p.evaluate(()=>document.querySelectorAll('#marks input').forEach(i=>i.value=i.max));
   await click('#marks button');assert.match(await text('#total'),/100\/100/);
   const paper=pdfText(await p.pdf());assert.ok(paper.includes('Model answer and marking guide')&&paper.includes('Acceptance'));
   await p.reload();await click('#paper');
   await p.evaluate(()=>{const a=load(sessionKey);a.start-=5500000;a.end-=5500000;save(sessionKey,a)});
   await p.reload();await p.waitForSelector('.hero');assert.match(await text('.hero'),/100 skipped/);
   await p.evaluate(k=>{localStorage.setItem(k,'{');localStorage.setItem(k+'-attempt','{"mode":"written"}')},key);
   await p.reload();await p.waitForSelector('#paper');assert.ok(await text('#notice'));
   await goto(plan);await p.waitForSelector('#progress');assert.match(await text('#progress'),/^0 \/ 157/);
   await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
   await click('[data-done="0"]');assert.match(await text('#notice'),/unavailable/);
   for(const f of files.filter(f=>f.path.endsWith('.html'))){
     await goto(f.path);await p.waitForSelector('h1');assert.ok((await text('h1')).trim());await fit();
     if(/practice-set-[45]/.test(f.path)){
       const t=pdfText(await p.pdf());
       assert.ok(t.includes(f.path.includes('4')?'TCP numbers bytes':'prioritizes'),f.path);
     }
   }
   assert.deepEqual(errors,[]);await context.close();
   console.log('Passed navigation, printing, deadlines, score and persistence checks at width',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
