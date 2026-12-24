const assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const {once}=require('node:events');
const db=require('./database.cjs');
const {Pool}=require('pg');
const sharp=require('sharp');
const path=require('path');
const fs=require('fs');
const crypto=require('crypto');
const DBURL=process.env.DATABASE_URL;
assert.equal(process.env.SYNTHETIC_ONLY,'1','Explicitly authorize synthetic-only testing');
const restoreURL=process.env.RESTORE_DATABASE_URL;
function isolated(url,name){const u=new URL(url);assert.equal(u.protocol,'postgresql:');assert.ok(['localhost','127.0.0.1','[::1]'].includes(u.hostname),'Loopback PostgreSQL only');assert.equal(u.pathname,'/'+name);assert.equal(u.search,'');assert.equal(u.hash,'');return u;}
const primary=isolated(DBURL,'premium_isolated'),targetUri=isolated(restoreURL,'premium_restore');
assert.equal(primary.host,targetUri.host,'Use a single isolated local cluster');
const ROOT=process.env.TEST_ROOT;
const PG=process.env.PG_BIN||'';
const pg=name=>PG?path.join(PG,name):name;
assert.ok(ROOT&&path.isAbsolute(ROOT),'Set TEST_ROOT to an isolated absolute directory');
const SAFE='https://studysewa-premium-api.onrender.com';
const port=38446;
const base='http://127.0.0.1:'+port+'/account/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let child,client,pool,restored;
let log='';
async function stop(){if(child&&child.exitCode===null){const pending=once(child,'exit');child.kill('SIGTERM');await pending;}child=null;}
async function launch(url=DBURL){
 await stop();
 child=spawn(process.execPath,['server.cjs'],{cwd:__dirname, env:{PATH:process.env.PATH,HOME:ROOT,DATABASE_URL:url,NODE_ENV:'production',PORT:String(port)},stdio:['ignore','pipe','pipe']});
 child.stdout.on('data',d=>log+=d);child.stderr.on('data',d=>log+=d);
 for(let i=0;i<80;i++){try{if((await fetch(base+'login')).status===200)return;}catch{}if(child.exitCode!==null)throw Error('Server exited '+log);await sleep(125);}
 throw Error('Server not ready '+log);
}
async function until(fn){for(let i=0;i<100;i++){const value=await fn();if(value)return value;await sleep(75);}throw Error('Timed out: '+log);}
async function login(email){const res=await fetch(base+'login',{method:'POST',headers:{origin:SAFE,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({email,password:'SyntheticTest12345!'}),redirect:'manual'});assert.equal(res.status,303,await res.text());return res.headers.get('set-cookie').split(';')[0];}
async function req(p, cookie, options={}){return fetch(base+p,{redirect:'manual',...options,headers:{cookie,origin:SAFE,...options.headers}});}
async function snap(p){const tables=(await p.query("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename")).rows;const out={};for(const {tablename:t} of tables){assert.match(t,/^[a-z_]+$/);const rows=(await p.query('SELECT to_jsonb(x)::text AS row FROM "'+t+'" x ORDER BY 1')).rows;out[t]={count:rows.length,sha256:crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex')};}const seq=(await p.query("SELECT sequencename,last_value FROM pg_sequences WHERE schemaname='public' ORDER BY sequencename")).rows;return {tables:out,seq};}
(async()=>{
 pool=db.getPool();
 const target=new Pool({connectionString:restoreURL});
 try{for(const p of [pool,target])assert.equal((await p.query("SELECT count(*) AS n FROM pg_tables WHERE schemaname='public'")).rows[0].n,'0','Use empty disposable databases only');}finally{await target.end();}
 await db.migrate();
 const password=await db.hashPassword('SyntheticTest12345!');
 const admin=(await pool.query("INSERT INTO accounts(email,password_hash,role) VALUES ('retention-admin@example.invalid',$1,'admin') RETURNING id",[password])).rows[0].id;
 const student=(await pool.query("INSERT INTO accounts(email,password_hash) VALUES ('retention-student@example.invalid',$1) RETURNING id",[password])).rows[0].id;
 await pool.query("INSERT INTO premium_materials VALUES('expiry-fixture','Expiry fixture','Synthetic lesson',30,true)");
 await pool.query("INSERT INTO material_documents(material_id,filename,pdf_data) VALUES('expiry-fixture','synthetic.pdf',$1)",[Buffer.from('%PDF-1.4\n%%EOF\n')]);
 await pool.query("INSERT INTO manual_qr_test_settings(id,recipient,instructions,expiry_minutes,evidence_required) VALUES(1,'Fictional','No real payments',30,true)");
 const img=await sharp({create:{width:32,height:32,channels:3,background:'#ffffff'}}).png().toBuffer();
 async function order(ref,status,expired,age,hasEvidence=true){
  const id=(await pool.query("INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,status,reviewed_by,reviewed_at,expires_at,evidence_required) VALUES($1,30,$2,$3,CASE WHEN $3='pending' THEN NULL ELSE $4::uuid END,CASE WHEN $3='pending' THEN NULL ELSE now() END,now()+$5::int*interval '1 day',true) RETURNING id",[student,ref,status,admin,expired?-1:1])).rows[0].id;
  await pool.query("INSERT INTO manual_qr_test_items VALUES($1,'expiry-fixture','Expiry fixture',30)",[id]);
  if(hasEvidence)await pool.query("INSERT INTO manual_qr_test_evidence(order_id,image_data,created_at) VALUES($1,$2,now()-$3::int*interval '1 day')",[id,img,age]);
  return id;
 }
 const oldEligible=[];
 for(let i=0;i<105;i++)oldEligible.push(await order('TEST-RETENTION'+String(i).padStart(3,'0'),i%2?'approved':'pending',i%2===0,45));
 const oldPending=await order('TEST-OLDPENDING','pending',false,45);
 const recentExpired=await order('TEST-RECENTEXP','pending',true,3);
 const recentReviewed=await order('TEST-RECENTREV','rejected',true,3);
 const fresh=await order('TEST-FRESHPEND','pending',false,1,false);
 // Isolate an expired order with its own material to prevent another approved order conferring access.
 await pool.query("INSERT INTO premium_materials VALUES('locked-expiry','Locked expiry','Synthetic lesson',40,true)");
 await pool.query("INSERT INTO material_documents(material_id,filename,pdf_data) VALUES('locked-expiry','locked.pdf',$1)",[Buffer.from('%PDF-1.4\n%%EOF\n')]);
 const locked=(await pool.query("INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,expires_at,evidence_required) VALUES($1,40,'TEST-LATEEXPIRE',now()-interval '1 minute',true) RETURNING id",[student])).rows[0].id;
 await pool.query("INSERT INTO manual_qr_test_items VALUES($1,'locked-expiry','Locked expiry',40)",[locked]);
 const tx=(await pool.query("INSERT INTO commercial_transactions(account_id,reference,amount_npr,status,settled_at) VALUES($1,'SYNTHETIC-RESTORE',77,'settled',now()) RETURNING id",[student])).rows[0].id;
 await pool.query("INSERT INTO commercial_transaction_items VALUES($1,'expiry-fixture','Expiry fixture',77)",[tx]);
 await pool.query("INSERT INTO commercial_entitlements(transaction_id,material_id,revoked_at) VALUES($1,'expiry-fixture',now())",[tx]);
 await pool.query("INSERT INTO owner_activity_log(actor_id,action,target) VALUES($1,'synthetic-fixture',$2)",[admin,tx]);
 const countEligible=async()=>Number((await pool.query('SELECT count(*) AS n FROM manual_qr_test_evidence WHERE order_id=ANY($1::uuid[])',[oldEligible])).rows[0].n);
 assert.equal(await countEligible(),105);
 await launch();
 await until(async()=>await countEligible()===5);
 assert.equal((await pool.query('SELECT count(*) FROM manual_qr_test_evidence WHERE order_id=ANY($1::uuid[])',[[oldPending,recentExpired,recentReviewed]])).rows[0].count,'3');
 console.log('PASS automatic startup cleanup, one bounded pass removed exactly 100 of 105 eligible, protected evidence intact');
 await launch();
 await until(async()=>await countEligible()===0);
 assert.equal((await pool.query('SELECT count(*) FROM manual_qr_test_evidence WHERE order_id=ANY($1::uuid[])',[[oldPending,recentExpired,recentReviewed]])).rows[0].count,'3');
 assert.equal((await pool.query('SELECT count(*) FROM commercial_transactions WHERE id=$1',[tx])).rows[0].count,'1');
 assert.ok((await pool.query('SELECT revoked_at FROM commercial_entitlements WHERE transaction_id=$1',[tx])).rows[0].revoked_at);
 console.log('PASS second automatic pass removed remaining 5, preserved all three ineligible images and commercial fixture');
 const u=await login('retention-student@example.invalid');const a=await login('retention-admin@example.invalid');
 const orders=await req('manual-qr/orders',u);
 assert.equal(orders.status,200);
 const orderHtml=await orders.text();
 const box=orderHtml.match(/<article>TEST-LATEEXPIRE[\s\S]*?<\/article>/)[0];
 assert.match(box,/expired/);assert.doesNotMatch(box,/Upload test evidence|Test PDF|Test receipt/);
 assert.equal((await req('manual-qr/evidence-upload?id='+locked,u)).status,404);
 assert.equal((await req('manual-qr/evidence?id='+locked,u,{method:'POST',headers:{'content-type':'image/png'},body:img})).status,404);
 assert.equal((await req('admin/manual-qr',a,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({id:locked,decision:'approved'})})).status,409);
 assert.equal((await req('manual-qr/document?id=locked-expiry',u)).status,403);
 assert.equal((await req('manual-qr/receipt?id='+locked,u)).status,404);
 assert.equal((await pool.query('SELECT status FROM manual_qr_test_orders WHERE id=$1',[locked])).rows[0].status,'pending');
 assert.equal((await pool.query('SELECT count(*) FROM manual_qr_test_evidence WHERE order_id=$1',[locked])).rows[0].count,'0');
 assert.equal((await req('manual-qr/evidence?id='+fresh,u,{method:'POST',headers:{'content-type':'image/png'},body:img})).status,201);
 assert.equal((await req('admin/manual-qr',a,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({id:fresh,decision:'approved'})})).status,200);
 assert.equal((await req('manual-qr/document?id=expiry-fixture',u)).status,200);
 console.log('PASS expired order appears expired; late evidence and approval denied; no receipt/document; fresh order positive control succeeds');
 const adminPage=await (await req('admin/manual-qr',a)).text();
 const aBox=adminPage.match(/<article>[^<]*TEST-LATEEXPIRE[\s\S]*?<\/article>/)?.[0];
 assert.ok(aBox);assert.match(aBox,/expired/);assert.doesNotMatch(aBox,/Approve simulation/);assert.match(aBox,/Reject expired test order/);console.log('PASS owner review marks expired and offers no approval control');
 await stop();
 const before=await snap(pool);
 const dump=path.join(ROOT,'synthetic-only.dump');
 const archive=execFileSync(pg('pg_dump'),['-Fc','--no-owner','--no-privileges','--dbname',DBURL],{maxBuffer:32*1024*1024});
 fs.writeFileSync(dump,archive);
 execFileSync(pg('pg_restore'),['--exit-on-error','--no-owner','--no-privileges','--dbname',restoreURL],{input:archive,maxBuffer:32*1024*1024});
 restored=new Pool({connectionString:restoreURL});
 const after=await snap(restored);
 assert.deepEqual(after,before);
 console.log('PASS pg_dump/pg_restore on synthetic PostgreSQL: '+Object.keys(before.tables).length+' table counts and content hashes plus sequences match');
 await launch(restoreURL);
 const restoredCookie=await login('retention-student@example.invalid');
 assert.equal((await req('manual-qr/document?id=expiry-fixture',restoredCookie)).status,200);
 assert.equal((await req('manual-qr/document?id=locked-expiry',restoredCookie)).status,403);
 assert.equal((await req('manual-qr/receipt?id='+fresh,restoredCookie)).status,200);
 console.log('PASS restored application login, approved PDF and receipt access, expired PDF denied');
 const result={tested_accounts_sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,'accounts.cjs'))).digest('hex'),tested_at:new Date().toISOString(),database:'local isolated PostgreSQL 17, synthetic records only',automatic_cleanup:'100 then 5; protected evidence and commercial fixture retained',expired_order:'student and owner expired display; HTTP denial and positive control',backup_restore:'exact table counts/data hashes/sequence match; application access recovered',tables:Object.keys(before.tables).length,dump_sha256:crypto.createHash('sha256').update(fs.readFileSync(dump)).digest('hex')};
 fs.writeFileSync(path.join(ROOT,'acceptance-result.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify(result,null,2));
})().catch(e=>{console.error(e);console.error(log);process.exitCode=1;}).finally(async()=>{await stop();if(restored)await restored.end();if(pool)await pool.end();});

