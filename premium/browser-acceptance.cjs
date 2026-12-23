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
 for(const role of ['admin','student','staff']){
 const email=role+'-browser@example.invalid',password='BrowserTestOnly123!';
 await pool.query('INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,$3)',[email,await db.hashPassword(password),role==='staff'?'student':role]);
 if(role==='staff')await pool.query('INSERT INTO staff_slots(slot,account_id) SELECT 5,id FROM accounts WHERE email=$1 ON CONFLICT(slot) DO UPDATE SET account_id=excluded.account_id',[email]);
 const context=await browser.newContext();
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
 await context.close();
 }
 }finally{await browser.close();await pool.end();}
})().catch(e=>{console.error(e);process.exit(1)});
