const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const db=require('./database.cjs');
const sharp=require('sharp');
(async()=>{
 await db.migrate();
 const pool=db.getPool();
 const browser=await chromium.launch({headless:true});
 try{
 const image=await sharp({create:{width:32,height:32,channels:3,background:'#fff'}}).png().toBuffer();
 const pages={};
 await pool.query("INSERT INTO premium_materials(id,title,body,price_npr,published) VALUES ('browser-a','Browser A','Synthetic',10,true),('browser-b','Browser B','Synthetic',20,true) ON CONFLICT DO NOTHING");
 await pool.query("INSERT INTO material_documents(material_id,filename,pdf_data) SELECT id,'fixture.pdf',$1 FROM premium_materials WHERE id IN ('browser-a','browser-b') ON CONFLICT DO NOTHING",[Buffer.from('%PDF-1.4\n%%EOF\n')]);
 await pool.query("INSERT INTO manual_qr_test_settings(id,recipient,instructions,expiry_minutes,evidence_required) VALUES(1,'Fictional','Test only',30,true) ON CONFLICT(id) DO UPDATE SET evidence_required=true");
 for(const role of ['admin','student','staff']){
 const email=role+'-browser@example.invalid',password='BrowserTestOnly123!';
 await pool.query('INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,$3)',[email,await db.hashPassword(password),role==='staff'?'student':role]);
 if(role==='staff')await pool.query('INSERT INTO staff_slots(slot,account_id) SELECT 5,id FROM accounts WHERE email=$1 ON CONFLICT(slot) DO UPDATE SET account_id=excluded.account_id',[email]);
 const context=await browser.newContext(role==='student'?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}: {viewport:{width:1280,height:800}});
 const page=await context.newPage();
 await page.goto('http://localhost:3000/account/login');
 await page.locator('[name=email]').fill(email);
 await page.locator('[name=password]').fill(password);
 const loginResponse=page.waitForResponse(r=>r.url().endsWith('/account/login')&&r.request().method()==='POST');
 await page.getByRole('button',{name:'Login',exact:true}).click();
 const login=await loginResponse;
 assert.equal(login.status(),303,'Login failed: '+(await page.locator('body').innerText()));
 await page.waitForURL('**/account/');
 const response=await page.goto('http://localhost:3000/account/admin/qr-upload');
 assert.equal(response.status(),role==='admin'?200:403);
 if(role==='admin'){
 await page.locator('#qrfile').setInputFiles({name:'fictional.png',mimeType:'image/png',buffer:image});
 await page.locator('#qrsend').click();
 await page.waitForFunction(()=>document.querySelector('#qrstatus').textContent==='Saved');
 const preview=await page.request.get('http://localhost:3000/account/admin/qr-image');
 assert.equal(preview.status(),200);assert.equal(preview.headers()['content-type'],'image/png');
 }else{
 if(role==='staff')assert.equal((await page.request.get('http://localhost:3000/account/staff')).status(),200);
 for(const path of ['admin/revenue','admin/revenue-export','admin/qr-image','admin/commercial-entitlements']){
 assert.equal((await page.request.get('http://localhost:3000/account/'+path)).status(),403);
 }
 }
 pages[role]=page;
 }
 const student=pages.student,admin=pages.admin,staff=pages.staff,base='http://localhost:3000/account/';
 for(const id of ['browser-a','browser-b']){
 await student.goto(base+'manual-qr');
 await student.locator('form').filter({has:student.locator('input[name=material][value="'+id+'"]')}).getByRole('button',{name:'Add to Study Bag'}).click();
 }
 await student.goto(base+'manual-qr');
 assert.ok(await student.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Mobile checkout must not overflow horizontally');
 assert.match(await student.locator('[name=reference]').inputValue(),/^TEST-[A-F0-9]{18}$/);
 assert.match(await student.locator('.qr-checkout').innerText(),/Test total: NPR 30/);
 assert.match(await student.locator('.qr-checkout').innerText(),/Not a scannable payment code/);
 await student.locator('[name=reference]').fill('TEST-BROWSER123');
 await student.getByRole('button',{name:'Submit test order'}).click();
 assert.equal(await student.getByRole('link',{name:'Upload test evidence'}).count(),1);
 await student.goto(base+'manual-qr/orders');
 const link=student.getByRole('link',{name:'Upload test evidence'}).first();
 const href=await link.getAttribute('href');
 const id=new URL(href,base).searchParams.get('id');
 assert.ok(id);
 await link.click();
 assert.match(await student.locator('.qr-checkout').innerText(),/TEST-BROWSER123/);
 assert.match(await student.locator('.qr-checkout').innerText(),/Test total: NPR 30/);
 assert.ok(await student.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Mobile screenshot page must not overflow horizontally');
 await student.locator('#evidencefile').setInputFiles({name:'fictional.png',mimeType:'image/png',buffer:image});
 await student.locator('#evidencesend').click();
 await student.waitForFunction(()=>document.querySelector('#evidencestatus').textContent==='Saved');
 assert.equal((await staff.request.get(base+'manual-qr/evidence?id='+id)).status(),404);
 assert.equal((await admin.request.get(base+'manual-qr/evidence?id='+id)).status(),200);
 await admin.goto(base+'admin/orders?mode=test&status=pending');
 assert.equal((await staff.request.get(base+'admin/orders')).status(),403);
 assert.equal((await student.request.get(base+'admin/orders')).status(),403);
 await admin.setViewportSize({width:390,height:844});
 assert.ok(await admin.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Owner dashboard must not overflow on mobile');
 const testOrder=admin.locator('article.owner-order').filter({hasText:'TEST-BROWSER123'});
 assert.equal(await testOrder.getByRole('link',{name:'View screenshot'}).count(),1);
 await testOrder.getByRole('button',{name:'Approve simulation'}).click();
 await admin.setViewportSize({width:1280,height:800});
 await student.goto(base+'manual-qr/orders');
 await student.getByRole('link',{name:'Test receipt'}).first().click();
 assert.match(await student.locator('body').innerText(),/Test total NPR 30/);
 for(const material of ['browser-a','browser-b']){
 const pdf=await student.request.get(base+'manual-qr/document?id='+material);
 assert.equal(pdf.status(),200);
 assert.equal(pdf.headers()['content-type'],'application/pdf');
 assert.equal((await staff.request.get(base+'manual-qr/document?id='+material)).status(),403);
 }
 assert.equal((await staff.request.get(base+'manual-qr/receipt?id='+id)).status(),404);

 await admin.goto(base+'admin/commercial-qr');
 await admin.locator('#file').setInputFiles({name:'fictional.png',mimeType:'image/png',buffer:image});
 await admin.locator('#send').click();
 await admin.waitForFunction(()=>document.querySelector('#status').textContent==='Saved');
 assert.equal((await staff.request.get(base+'admin/commercial-qr-image')).status(),403);
 assert.equal((await student.request.get(base+'commercial/document?id=browser-a')).status(),403);
 await student.goto(base+'commercial/checkout');
 await student.locator('[name=material][value=browser-a]').check();
 await student.locator('[name=material][value=browser-b]').check();
 assert.equal(await student.locator('#total').inputValue(),'30');
 await student.locator('[name=reference]').fill('SIMULATED-COMMERCIAL123');
 await student.getByRole('button',{name:'Submit simulated order'}).click();
 const commercialLink=student.getByRole('link',{name:'Upload evidence'});
 const commercialId=new URL(await commercialLink.getAttribute('href'),base).searchParams.get('id');
 await commercialLink.click();
 await student.locator('#file').setInputFiles({name:'fictional.png',mimeType:'image/png',buffer:image});
 await student.locator('#send').click();
 await student.waitForFunction(()=>document.querySelector('#status').textContent==='Saved');
 assert.equal((await staff.request.get(base+'commercial/evidence?id='+commercialId)).status(),404);
 assert.equal((await admin.request.get(base+'commercial/evidence?id='+commercialId)).status(),200);
 await admin.goto(base+'admin/commercial-review');
 await admin.locator('article').filter({hasText:'SIMULATED-COMMERCIAL123'}).getByRole('button',{name:'Approve simulated payment'}).click();
 assert.equal((await student.request.get(base+'commercial/receipt?id='+commercialId)).status(),200);
 for(const material of ['browser-a','browser-b']){
 assert.equal((await student.request.get(base+'commercial/document?id='+material)).status(),200);
 assert.equal((await staff.request.get(base+'commercial/document?id='+material)).status(),403);
 }
  const tx=(await pool.query("INSERT INTO commercial_transactions(account_id,reference,amount_npr,status,settled_at) SELECT id,'FIXTURE-COMMERCIAL',77,'settled',now() FROM accounts WHERE email='student-browser@example.invalid' RETURNING id")).rows[0].id;
 await pool.query("INSERT INTO commercial_transaction_items(transaction_id,material_id,title,price_npr) VALUES($1,'browser-a','Browser A',77)",[tx]);
 await pool.query("INSERT INTO commercial_entitlements(transaction_id,material_id) VALUES($1,'browser-a')",[tx]);
 const csv=await admin.request.get(base+'admin/revenue-export');
 assert.equal(csv.status(),200);
 assert.match(await csv.text(),/FIXTURE-COMMERCIAL/);
 assert.doesNotMatch(await csv.text(),/TEST-BROWSER123/);
 await admin.goto(base+'admin/commercial-entitlements');
 await admin.locator('article').filter({hasText:'FIXTURE-COMMERCIAL'}).getByRole('button',{name:'Revoke commercial access'}).click();
 assert.ok((await pool.query("SELECT revoked_at FROM commercial_entitlements WHERE transaction_id=$1",[tx])).rows[0].revoked_at);
 await pool.query("UPDATE manual_qr_test_evidence SET created_at=now()-interval '31 days' WHERE order_id=$1",[id]);
 const expired=(await pool.query("INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,expires_at) SELECT account_id,10,'TEST-EXPIRED123',now()-interval '1 day' FROM manual_qr_test_orders WHERE id=$1 RETURNING id",[id])).rows[0].id;
 await pool.query("INSERT INTO manual_qr_test_items(order_id,material_id,title,price_npr) VALUES($1,'browser-a','Browser A',10)",[expired]);
 await student.goto(base+'manual-qr/orders');
 const expiredRow=student.locator('article').filter({hasText:'TEST-EXPIRED123'});
 assert.match(await expiredRow.innerText(),/expired/);
 assert.equal(await expiredRow.getByRole('link',{name:'Upload test evidence'}).count(),0);
 await pool.query("INSERT INTO manual_qr_test_evidence(order_id,image_data,created_at) VALUES($1,$2,now()-interval '31 days')",[expired,image]);
 await require('./server.cjs').purgeTestEvidence(pool);
 assert.equal((await pool.query("SELECT 1 FROM manual_qr_test_evidence WHERE order_id IN ($1,$2)",[id,expired])).rowCount,0);
 }finally{await browser.close();await pool.end();}
})().catch(e=>{console.error(e);process.exit(1)});
