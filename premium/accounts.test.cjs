const {test}=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const db=require('./database.cjs');
const {account}=require('./accounts.cjs');
test('account and payment authorization journey',{skip:!process.env.DATABASE_URL},async()=>{
 await db.migrate();const p=db.getPool();
 const suffix=require('node:crypto').randomBytes(8).toString('hex');
 const student='student-'+suffix+'@example.invalid',admin='admin-'+suffix+'@example.invalid',other='other-'+suffix+'@example.invalid',material='test-'+suffix;
 const password='Test-only-password-123!';
 const server=http.createServer((req,res)=>account(req,res,new URL(req.url,'http://localhost')).catch(()=>{res.statusCode=500;res.end('error')}));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/account';
 async function call(path,data,cookie,origin='https://studysewa-premium-api.onrender.com'){
 const headers={origin};if(cookie)headers.cookie=cookie;
 if(data)headers['content-type']='application/x-www-form-urlencoded';
 return fetch(base+path,{method:data?'POST':'GET',headers,body:data?new URLSearchParams(data):undefined,redirect:'manual'});
 }
 async function login(email){const r=await call('/login',{email,password});assert.equal(r.status,303);return r.headers.get('set-cookie').split(';')[0];}
 try{
 await p.query("INSERT INTO premium_materials(id,title,body,price_npr,published) VALUES($1,'CI fixture','CI content',99,true)",[material]);
 await p.query("INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,'admin')",[admin,await db.hashPassword(password)]);
 assert.equal((await call('/register',{email:student,password})).status,200);
 assert.equal((await call('/register',{email:other,password})).status,200);
 assert.equal((await call('/login',{email:student,password:'incorrect-password'})).status,401);
 const s=await login(student),a=await login(admin),o=await login(other);
 {
 assert.equal((await call('/staff',null,s)).status,403);
 assert.equal((await call('/admin/staff',{slot:'1',email:student},s)).status,403);
 assert.equal((await call('/admin/staff',{slot:'6',email:student},a)).status,400);
 assert.equal((await call('/admin/staff',{slot:'1',email:student},a)).status,200);
 assert.equal((await call('/staff',null,s)).status,200);
 assert.equal((await call('/admin/gateway-summary',null,s)).status,403);
 assert.equal((await call('/admin/materials',null,s)).status,403);
 assert.equal((await call('/staff',{title:'Staff fixture',body:'Original pending note'},s)).status,200);
 const note=(await p.query("SELECT n.id FROM staff_note_submissions n JOIN accounts a ON a.id=n.account_id WHERE a.email=$1",[student])).rows[0];
 const staffPdf=Buffer.from('%PDF-1.4\nStaff fixture\n%%EOF');
 const uploadStaff=(cookie,bytes=staffPdf,origin='https://studysewa-premium-api.onrender.com')=>fetch(base+'/staff/document?id='+note.id,{method:'POST',headers:{cookie,origin,'content-type':'application/pdf'},body:bytes});
 assert.equal((await uploadStaff(o)).status,403);
 assert.equal((await uploadStaff(s,Buffer.from('invalid'))).status,400);
 assert.equal((await uploadStaff(s,staffPdf,'https://example.invalid')).status,403);
 assert.equal((await uploadStaff(s)).status,201);
 const pendingPath='/admin/staff-document?id='+note.id;
 assert.equal((await call(pendingPath,null,s)).status,403);
 assert.equal((await call(pendingPath,null,o)).status,403);
 assert.equal((await call(pendingPath)).status,401);
 const pendingPdf=await call(pendingPath,null,a);assert.equal(pendingPdf.status,200);
 assert.deepEqual(Buffer.from(await pendingPdf.arrayBuffer()),staffPdf);
 assert.match(await (await call('/admin/staff',null,a)).text(),/Download pending PDF/);
 assert.match(await (await call('/',null,s)).text(),/Staff note portal/);
 assert.doesNotMatch(await (await call('/',null,o)).text(),/Staff note portal/);
 assert.equal((await call('/admin/staff-review',{id:note.id,decision:'accepted'},s)).status,403);
 assert.equal((await call('/admin/staff-review',{id:note.id,decision:'accepted'},a)).status,400);
 assert.equal((await call('/admin/staff-review',{id:note.id,decision:'accepted',price:'0'},a)).status,400);
 assert.equal((await call('/admin/staff-review',{id:note.id,decision:'accepted',price:'149'},a)).status,200);
 assert.equal((await p.query('SELECT price_npr FROM premium_materials WHERE id=$1',['staff-'+note.id])).rows[0].price_npr,149);
 assert.equal((await call('/admin/activity',null,s)).status,403);
 assert.equal((await call('/admin/activity',null,o)).status,403);
 assert.equal((await call('/admin/activity')).status,401);
 const audit=await call('/admin/activity',null,a);assert.equal(audit.status,200);
 assert.match(await audit.text(),/staff-note-accepted/);
 const event=(await p.query('SELECT action,actor_id FROM owner_activity_log WHERE target=$1',[String(note.id)])).rows;
 assert.equal(event.length,1);assert.equal(event[0].action,'staff-note-accepted');
 assert.equal(event[0].actor_id,(await p.query('SELECT id FROM accounts WHERE email=$1',[admin])).rows[0].id);
 await p.query('DELETE FROM owner_activity_log WHERE target=$1',[String(note.id)]);

 const staffDraft=(await p.query('SELECT published,price_npr FROM premium_materials WHERE id=$1',['staff-'+note.id])).rows[0];assert.equal(staffDraft.published,false);
 assert.deepEqual((await p.query('SELECT pdf_data FROM material_documents WHERE material_id=$1',['staff-'+note.id])).rows[0].pdf_data,staffPdf);
 assert.equal((await uploadStaff(s)).status,404);
 assert.equal((await call(pendingPath,null,a)).status,404);
 assert.equal((await call('/staff',{id:note.id,title:'Changed',body:'Changed'},s)).status,404);
 assert.equal((await call('/admin/staff',{slot:'1',email:''},a)).status,200);
 assert.equal((await call('/staff',null,s)).status,403);

 }
 assert.equal((await call('/admin',null,s)).status,403);
 const gatewayId='subject-'+suffix;
 await p.query("INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr,account_id) SELECT $1,'subject',99,id FROM accounts WHERE email=$2",[gatewayId,student]);
 assert.equal((await call('/gateway-orders')).status,401);
 assert.equal((await call('/admin/gateway-orders',null,s)).status,403);
 assert.equal((await call('/admin/gateway-summary',null,s)).status,403);
 assert.equal((await call('/admin/gateway-export',null,s)).status,403);
 const exported=await call('/admin/gateway-export',null,a);assert.equal(exported.status,200);
 const csv=await exported.text();assert.match(csv,/transaction_uuid,package_id,amount_npr,status/);assert.ok(csv.includes(gatewayId));

 assert.equal((await call('/admin/gateway-summary',null,o)).status,403);
 const analytics=await call('/admin/gateway-summary',null,a);assert.equal(analytics.status,200);
 const analyticsBody=await analytics.text();assert.match(analyticsBody,/Actual revenue: not measured/);assert.match(analyticsBody,/Last 7 days/);assert.match(analyticsBody,/By package/);

 const own=await call('/gateway-orders',null,s);assert.equal(own.status,200);assert.match(await own.text(),/subject — NPR 99 — pending/);
 const foreign=await call('/gateway-orders',null,o);assert.equal(foreign.status,200);assert.doesNotMatch(await foreign.text(),/subject — NPR 99 — pending/);
 const ledger=await call('/admin/gateway-orders',null,a);assert.equal(ledger.status,200);assert.ok((await ledger.text()).includes(student));
 assert.equal((await call('/sandbox-reader')).status,401);
 assert.equal((await call('/sandbox-reader',null,s)).status,403);
 assert.equal((await call('/gateway-reconcile',{id:gatewayId},o)).status,404);
 assert.equal((await call('/gateway-reconcile',{id:gatewayId},s,'https://example.invalid')).status,403);
 const realFetch=global.fetch;let providerState='PENDING',providerAmount='99',providerCalls=0;
 global.fetch=async(input,options)=>{if(String(input).startsWith('https://rc.esewa.com.np/api/epay/transaction/status/')){providerCalls++;return new Response(JSON.stringify({status:providerState,product_code:'EPAYTEST',transaction_uuid:gatewayId,total_amount:providerAmount,ref_id:'CI-'+suffix}));}return realFetch(input,options);};
 try{
 const pendingResult=await call('/gateway-reconcile',{id:gatewayId},s);assert.equal(pendingResult.status,409);assert.match(await pendingResult.text(),/Provider reports PENDING/);
 for(const state of ['CANCELED','AMBIGUOUS','NOT_FOUND','FULL_REFUND','PARTIAL_REFUND']){
 providerState=state;const observed=await call('/gateway-reconcile',{id:gatewayId},s);assert.equal(observed.status,409);assert.match(await observed.text(),new RegExp('Provider reports '+state));
 assert.equal((await p.query('SELECT status FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[gatewayId])).rows[0].status,'pending');
 }
 providerState='PENDING';
 providerState='COMPLETE';providerAmount='1';
 assert.equal((await call('/gateway-reconcile',{id:gatewayId},s)).status,409);
 providerAmount='99';
 assert.equal((await call('/gateway-reconcile',{id:gatewayId},s)).status,200);
 assert.equal((await call('/gateway-reconcile',{id:gatewayId},s)).status,200);
 assert.equal(providerCalls,8);
 assert.equal((await p.query('SELECT status FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[gatewayId])).rows[0].status,'verified');
 }finally{global.fetch=realFetch;}
 const receipt=await call('/sandbox-receipt?id='+gatewayId,null,s);assert.equal(receipt.status,200);assert.match(await receipt.text(),/No real money received/);
 assert.equal((await call('/sandbox-receipt?id='+gatewayId,null,o)).status,404);
 assert.equal((await call('/sandbox-receipt?id='+gatewayId)).status,401);
 const sample=await call('/sandbox-reader',null,s);assert.equal(sample.status,200);assert.match(await sample.text(),/Stacks and queues/);
 assert.equal((await call('/sandbox-reader',null,o)).status,403);
 assert.equal((await call('/read?id='+material,null,s)).status,403);


 assert.equal((await call('/read?id='+material,null,s)).status,403);
 const pdf=Buffer.from('%PDF-1.4\n% synthetic authorization fixture, not a study document\n%%EOF');
 await p.query("INSERT INTO material_documents(material_id,filename,pdf_data) VALUES($1,'fixture.pdf',$2)",[material,pdf]);
 assert.equal((await call('/document?id='+material,null,s)).status,403);
 assert.equal((await call('/document?id='+material)).status,401);
 const sandboxPath='/sandbox-document?view=inline&id='+material;
 assert.equal((await call(sandboxPath)).status,401);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 assert.equal((await call('/admin/sandbox-material',{id:material,enabled:'true'},s)).status,403);
 assert.equal((await call('/admin/sandbox-material',{id:material,enabled:'true'},a)).status,200);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 {
 const grant={email:student,material,decision:'grant'};
 assert.equal((await call('/admin/free-grants',grant,s)).status,403);
 assert.equal((await call('/admin/free-grants',grant)).status,401);
 assert.equal((await call('/admin/free-grants',grant,a)).status,200);
 assert.equal((await call('/admin/free-grants',grant,a)).status,409);
 assert.match(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 const complimentary=await call(sandboxPath,null,s);assert.equal(complimentary.status,200);assert.deepEqual(Buffer.from(await complimentary.arrayBuffer()),pdf);
 assert.equal((await call(sandboxPath,null,o)).status,403);
 assert.equal((await call('/document?id='+material,null,s)).status,403);
 assert.equal((await call('/admin/free-grants',{...grant,decision:'revoke'},a)).status,200);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 assert.doesNotMatch(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 }
 await p.query("INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr,account_id,material_id) SELECT $1,'subject',99,id,$3 FROM accounts WHERE email=$2",[gatewayId+'-pdf',student,material]);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 assert.equal((await call('/sandbox-library')).status,401);
 assert.doesNotMatch(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 await p.query("UPDATE sandbox_gateway_orders SET status='verified',gateway_reference=$2,verified_at=now() WHERE transaction_uuid=$1",[gatewayId+'-pdf','CI-PDF-'+suffix]);
 assert.match(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 assert.doesNotMatch(await (await call('/sandbox-library',null,o)).text(),/Read now/);
 const sandboxPdf=await call(sandboxPath,null,s);assert.equal(sandboxPdf.status,200);assert.deepEqual(Buffer.from(await sandboxPdf.arrayBuffer()),pdf);
 assert.equal((await call(sandboxPath,null,o)).status,403);
 assert.equal((await call('/document?id='+material,null,s)).status,403);
 {
 const refund={id:gatewayId+'-pdf'};
 assert.equal((await call('/admin/refund-check',refund,s)).status,403);
 assert.equal((await call('/admin/refund-check',refund)).status,401);
 const originalFetch=global.fetch;
 let providerStatus='PARTIAL_REFUND',providerRef='CI-PDF-'+suffix;
 global.fetch=async(input,options)=>String(input).startsWith('https://rc.esewa.com.np/api/epay/transaction/status/')?new Response(JSON.stringify({status:providerStatus,product_code:'EPAYTEST',transaction_uuid:refund.id,total_amount:'99',ref_id:providerRef})):originalFetch(input,options);
 try{
 assert.equal((await call('/admin/refund-check',refund,a)).status,409);
 providerStatus='FULL_REFUND';providerRef='wrong';
 assert.equal((await call('/admin/refund-check',refund,a)).status,409);
 assert.equal((await call(sandboxPath,null,s)).status,200);
 providerRef='CI-PDF-'+suffix;
 assert.equal((await call('/admin/refund-check',refund,a)).status,200);
 assert.equal((await call('/admin/refund-check',refund,a)).status,200);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 assert.doesNotMatch(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 assert.match(await (await call('/gateway-orders',null,s)).text(),/fully refunded/);
 const refundedReceipt=await call('/sandbox-receipt?id='+refund.id,null,s);
 assert.equal(refundedReceipt.status,200);
 const receiptHtml=await refundedReceipt.text();
 assert.match(receiptHtml,/Fully refunded/);
 assert.match(receiptHtml,/Refund confirmed:/);
 assert.match(receiptHtml,/Original price: NPR 99/);
 assert.equal((await call('/sandbox-receipt?id='+refund.id,null,o)).status,404);

 const refundAnalytics=await call('/admin/gateway-summary',null,a);
 assert.equal(refundAnalytics.status,200);
 const refundHtml=await refundAnalytics.text();
 assert.match(refundHtml,/NPR 99 fully refunded/);
 assert.match(refundHtml,/retained/);
 const refundCsv=await (await call('/admin/gateway-export',null,a)).text();
 assert.match(refundCsv,/full_refunded_at,original_amount_npr,discount_percent/);
 const refundLine=refundCsv.split('\r\n').find(line=>line.startsWith('"'+refund.id+'"'));
 assert.ok(refundLine);
 assert.match(refundLine,/"CI-PDF-/);
 assert.equal(refundLine.split(',').length,10);
 assert.notEqual(refundLine.split(',')[7],'""');

 const grant={email:student,material,decision:'grant'};
 assert.equal((await call('/admin/free-grants',grant,a)).status,200);
 assert.equal((await call(sandboxPath,null,s)).status,200);
 assert.equal((await call('/admin/free-grants',{...grant,decision:'revoke'},a)).status,200);
 }finally{global.fetch=originalFetch;}
 }
 assert.equal((await call('/admin/sandbox-material',{id:material,enabled:'false'},a)).status,200);
 assert.doesNotMatch(await (await call('/sandbox-library',null,s)).text(),/Read now/);
 assert.equal((await call(sandboxPath,null,s)).status,403);
 const ref='TEST-'+suffix.toUpperCase();
 assert.equal((await call('/order',{material,reference:ref,amount:'1'},s)).status,201);
 assert.equal((await call('/order',{material,reference:ref},s)).status,409);
 const order=(await p.query('SELECT id,amount_npr FROM payment_orders WHERE reference=$1',[ref])).rows[0];
 assert.equal(order.amount_npr,99);
 const draft=material+'-draft',note='Original CI fixture. '.repeat(12);
 assert.equal((await call('/admin/material-content',{id:material,title:'Replacement',body:note,mode:'edit'},a)).status,409);
 const original=(await p.query('SELECT title,body,published FROM premium_materials WHERE id=$1',[material])).rows[0];
 assert.equal(original.title,'CI fixture');assert.equal(original.body,'CI content');assert.equal(original.published,true);
 assert.equal((await call('/admin/material-content',{id:draft,title:'Draft fixture',body:note,mode:'create'},s)).status,403);
 assert.equal((await call('/admin/material-content',{id:draft,title:'Draft fixture',body:note,mode:'create'},a)).status,200);
 assert.equal((await call('/admin/material-content',{id:draft,title:'Duplicate',body:note,mode:'create'},a)).status,409);
 assert.equal((await call('/admin/material-content',{id:draft,title:'Edited fixture',body:note+'Edited.',mode:'edit'},a)).status,200);
 const saved=(await p.query('SELECT title,published FROM premium_materials WHERE id=$1',[draft])).rows[0];
 assert.equal(saved.title,'Edited fixture');assert.equal(saved.published,false);
 async function upload(id,cookie,bytes=pdf,origin='https://studysewa-premium-api.onrender.com'){return fetch(base+'/admin/document?id='+id,{method:'POST',headers:{origin,cookie,'content-type':'application/pdf'},body:bytes});}
 assert.equal((await call('/admin/document?id='+draft,null,s)).status,403);
 assert.equal((await call('/admin/document?id='+draft)).status,401);
 const uploadPage=await call('/admin/document?id='+draft,null,a);
 assert.equal(uploadPage.status,200);
 assert.match(uploadPage.headers.get('content-security-policy'),/script-src 'nonce-/);
 assert.match(await uploadPage.text(),/type="file"/);
 assert.equal((await call('/admin/document?id='+material,null,a)).status,409);
 assert.equal((await upload(draft,s)).status,403);
 assert.equal((await upload(draft,a,pdf,'https://example.invalid')).status,403);
 assert.equal((await upload(draft,a,Buffer.from('not a PDF'))).status,400);
 assert.equal((await upload(draft,a)).status,201);
 assert.equal((await upload(draft,a)).status,409);
 assert.equal((await call('/admin/materials',null,s)).status,403);
 assert.equal((await call('/admin/materials',null,a)).status,200);
 assert.equal((await call('/admin/material-settings',{id:material,price:'199',published:'false'},s)).status,403);
 assert.equal((await call('/admin/material-settings',{id:material,price:'-1',published:'true'},a)).status,400);
 assert.equal((await call('/admin/material-settings',{id:material,price:'199',published:'false'},a)).status,200);
 assert.equal((await call('/order',{material,reference:'TEST-HIDDEN'+suffix},o)).status,409);
 assert.equal((await call('/admin/material-settings',{id:material,price:'199',published:'true'},a)).status,200);
 const rejectedRef='TEST-REJECT'+suffix.toUpperCase();
 assert.equal((await call('/order',{material,reference:rejectedRef},o)).status,201);
 const rejected=(await p.query('SELECT id,amount_npr FROM payment_orders WHERE reference=$1',[rejectedRef])).rows[0];
 assert.equal(rejected.amount_npr,199);
 assert.equal((await call('/admin/review',{id:rejected.id,decision:'rejected'},a)).status,200);
 assert.equal((await call('/read?id='+material,null,o)).status,403);
 assert.equal((await call('/admin/review',{id:order.id,decision:'approved'},s)).status,403);
 assert.equal((await call('/admin/review',{id:order.id,decision:'approved'},a,'https://example.invalid')).status,403);
 assert.equal((await call('/admin/review',{id:order.id,decision:'approved'},a)).status,200);
 assert.equal((await call('/admin/review',{id:order.id,decision:'approved'},a)).status,409);
 assert.equal((await call('/read?id='+material,null,s)).status,200);
 const download=await call('/document?id='+material,null,s);
 assert.equal(download.status,200);assert.equal(download.headers.get('content-type'),'application/pdf');assert.deepEqual(Buffer.from(await download.arrayBuffer()),pdf);
 const inline=await call('/document?view=inline&id='+material,null,s);
 assert.equal(inline.status,200);
 assert.match(inline.headers.get('content-disposition'),/^inline;/);
 assert.deepEqual(Buffer.from(await inline.arrayBuffer()),pdf);
 assert.match(download.headers.get('content-disposition'),/^attachment;/);
 assert.equal((await call('/document?view=inline&id='+material,null,o)).status,403);
 assert.equal((await call('/document?id='+material,null,o)).status,403);
 assert.equal((await call('/read?id='+material,null,o)).status,403);
 assert.equal((await call('/password',{current:'wrong-password',next:'New-test-password-456!'},s)).status,401);
 assert.equal((await call('/password',{current:password,next:'New-test-password-456!'},s)).status,200);
 assert.equal((await call('/read?id='+material,null,s)).status,401);
 assert.equal((await call('/login',{email:student,password})).status,401);
 const changed=await call('/login',{email:student,password:'New-test-password-456!'});
 assert.equal(changed.status,303);
 const newCookie=changed.headers.get('set-cookie').split(';')[0];
 assert.equal((await call('/logout',{},newCookie)).status,200);
 assert.equal((await call('/read?id='+material,null,s)).status,401);
 }finally{await new Promise(r=>server.close(r));await p.query('DELETE FROM entitlements WHERE material_id=$1',[material]);await p.query('DELETE FROM payment_orders WHERE material_id=$1',[material]);await p.query('DELETE FROM sandbox_gateway_orders WHERE material_id=$1',[material]);await p.query('DELETE FROM premium_materials WHERE id=ANY($1)',[[material,material+'-draft']]);await p.query('DELETE FROM sandbox_gateway_orders WHERE transaction_uuid=$1',['subject-'+suffix]);await p.query("DELETE FROM premium_materials WHERE id IN (SELECT 'staff-'||n.id::text FROM staff_note_submissions n JOIN accounts a ON a.id=n.account_id WHERE a.email=$1)",[student]);await p.query('DELETE FROM staff_note_submissions WHERE account_id IN (SELECT id FROM accounts WHERE email=$1)',[student]);await p.query('DELETE FROM accounts WHERE email=ANY($1)',[[student,admin,other]]);await p.end();}
});
