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
 assert.equal((await call('/admin',null,s)).status,403);
 assert.equal((await call('/read?id='+material,null,s)).status,403);
 const ref='TEST-'+suffix.toUpperCase();
 assert.equal((await call('/order',{material,reference:ref,amount:'1'},s)).status,201);
 assert.equal((await call('/order',{material,reference:ref},s)).status,409);
 const order=(await p.query('SELECT id,amount_npr FROM payment_orders WHERE reference=$1',[ref])).rows[0];
 assert.equal(order.amount_npr,99);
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
 }finally{await new Promise(r=>server.close(r));await p.query('DELETE FROM entitlements WHERE material_id=$1',[material]);await p.query('DELETE FROM payment_orders WHERE material_id=$1',[material]);await p.query('DELETE FROM premium_materials WHERE id=$1',[material]);await p.query('DELETE FROM accounts WHERE email=ANY($1)',[[student,admin,other]]);await p.end();}
});
