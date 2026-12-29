'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parseFilters,renderDashboard}=require('./owner-orders.cjs');
test('dashboard filters and escaping; commercial controls fail closed',()=>{
 assert.equal(parseFilters(new URLSearchParams('status=evil')),null);
 assert.equal(parseFilters(new URLSearchParams('mode=evil')),null);
 const filters=parseFilters(new URLSearchParams('mode=commercial&status=pending&q=%3Cscript%3E'));
 const data={totals:{revenue:'228',approved:'2',pending:'1',materials:'7',published_pdfs:'5',test_pending:'2'},rows:[{id:'abc',reference:'<unsafe>',email:'<user>@example.invalid',amount_npr:'99',display_status:'pending',has_evidence:true,evidence_required:true}]};
 const page=renderDashboard(filters,data);
 assert.match(page,/Verified revenue/);assert.match(page,/NPR 228/);assert.match(page,/Review disabled until commercial launch/);assert.match(page,/View screenshot/);assert.doesNotMatch(page,/<unsafe>|<user>|<script>/);assert.doesNotMatch(page,/name="decision" value="approved"/);
 const testPage=renderDashboard({...filters,mode:'test'},data);
 assert.match(testPage,/Approve simulation/);assert.match(testPage,/never create verified commercial revenue/);
});
const dbUrl=process.env.DATABASE_URL||'';let local=false;try{local=['127.0.0.1','localhost'].includes(new URL(dbUrl).hostname)}catch{}
test('owner dashboard queries real totals and private evidence; test approval never increases revenue',{skip:!local},async()=>{
 const http=require('node:http'),db=require('./database.cjs'),{account}=require('./accounts.cjs'); await db.migrate();const p=db.getPool();
 const suffix=require('crypto').randomBytes(6).toString('hex'),adminEmail=`owner-${suffix}@example.invalid`,studentEmail=`student-${suffix}@example.invalid`,staffEmail=`staff-${suffix}@example.invalid`;
 const hash=await db.hashPassword('SyntheticOnlyPassword123!');
 const owner=(await p.query("INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,'admin') RETURNING id",[adminEmail,hash])).rows[0].id;
 const student=(await p.query("INSERT INTO accounts(email,password_hash) VALUES($1,$2) RETURNING id",[studentEmail,hash])).rows[0].id;
 const staff=(await p.query("INSERT INTO accounts(email,password_hash) VALUES($1,$2) RETURNING id",[staffEmail,hash])).rows[0].id;
 await p.query('INSERT INTO staff_slots(slot,account_id) VALUES(4,$1) ON CONFLICT(slot) DO UPDATE SET account_id=excluded.account_id',[staff]);
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN2sAAAAASUVORK5CYII=','base64');
 const pendingRef='COMMERCIAL-'+suffix, testRef='TEST-'+suffix.toUpperCase();
 const commercial=(await p.query("INSERT INTO manual_commercial_orders(account_id,reference,amount_npr) VALUES($1,$2,99) RETURNING id",[student,pendingRef])).rows[0].id;
 await p.query('INSERT INTO manual_commercial_evidence(order_id,image_data) VALUES($1,$2)',[commercial,png]);
 const approved=(await p.query("INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,expires_at,evidence_required) VALUES($1,129,$2,now()+interval '30 minutes',true) RETURNING id",[student,testRef])).rows[0].id;
 await p.query('INSERT INTO manual_qr_test_evidence(order_id,image_data) VALUES($1,$2)',[approved,png]);
 await p.query("INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,expires_at,evidence_required) VALUES($1,100,$2,now()-interval '1 minute',false)",[student,'TEST-EXPIRED'+suffix.toUpperCase()]);
 const cookie=async id=>{const token=db.sessionToken();await p.query("INSERT INTO sessions(token_hash,account_id,expires_at) VALUES($1,$2,now()+interval '1 hour')",[db.tokenHash(token),id]);return '__Host-studysewa='+token;};
 const [ownerCookie,studentCookie,staffCookie]=await Promise.all([cookie(owner),cookie(student),cookie(staff)]);
 const server=http.createServer((req,res)=>account(req,res,new URL(req.url,'http://localhost')).catch(()=>{res.statusCode=500;res.end('error')}));await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/account';
 const call=(path,cookie,data,origin='https://studysewa-premium-api.onrender.com')=>fetch(base+path,{method:data?'POST':'GET',headers:{...(cookie?{cookie}:{}),origin,...(data?{'Content-Type':'application/x-www-form-urlencoded'}:{})},body:data?new URLSearchParams(data):undefined,redirect:'manual'});
 try{
 assert.equal((await call('/admin/orders')).status,401);
 assert.equal((await call('/admin/orders',studentCookie)).status,403);
 assert.equal((await call('/admin/orders',staffCookie)).status,403);
 assert.equal((await call('/admin/orders?mode=unknown',ownerCookie)).status,400);
 const commercialView=await call('/admin/orders?status=pending&q='+pendingRef,ownerCookie);assert.equal(commercialView.status,200);const markup=await commercialView.text();assert.match(markup,/Verified revenue/);assert.match(markup,new RegExp(pendingRef));assert.match(markup,/View screenshot/);assert.doesNotMatch(markup,new RegExp(testRef));assert.match(markup,/Review disabled until commercial launch/);
 const evidenceUrl='/admin/commercial-evidence?id='+commercial;assert.equal((await call(evidenceUrl,studentCookie)).status,403);assert.equal((await call(evidenceUrl,staffCookie)).status,403);assert.equal((await call(evidenceUrl)).status,401);const evidence=await call(evidenceUrl,ownerCookie);assert.equal(evidence.status,200);assert.equal(evidence.headers.get('cache-control'),'private, no-store');assert.deepEqual(Buffer.from(await evidence.arrayBuffer()),png);
 const before=(await p.query("SELECT coalesce(sum(amount_npr) FILTER(WHERE status='settled'),0) revenue,count(*) approved FROM commercial_transactions")).rows[0];
 const testView=await call('/admin/orders?mode=test&status=pending&q='+testRef,ownerCookie);assert.equal(testView.status,200);assert.match(await testView.text(),/Approve simulation/);
 assert.equal((await call('/admin/manual-qr',ownerCookie,{id:approved,decision:'approved'},'https://bad.example')).status,403);
 assert.equal((await call('/admin/manual-qr',ownerCookie,{id:approved,decision:'approved'})).status,200);
 assert.equal((await call('/admin/manual-qr',ownerCookie,{id:approved,decision:'approved'})).status,409);
 assert.match(await (await call('/admin/orders?mode=test&status=approved&q='+testRef,ownerCookie)).text(),/Completed/);
 assert.match(await (await call('/admin/orders?mode=test&status=failed&q=EXPIRED'+suffix.toUpperCase(),ownerCookie)).text(),/Expired/);
 const after=(await p.query("SELECT coalesce(sum(amount_npr) FILTER(WHERE status='settled'),0) revenue,count(*) approved FROM commercial_transactions")).rows[0];assert.deepEqual(after,before);
 } finally {await new Promise(r=>server.close(r));await p.end();}
});
