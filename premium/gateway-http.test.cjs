const {test}=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const crypto=require('node:crypto');
const db=require('./database.cjs');
process.env.ESEWA_TEST_SECRET='ci-only-not-a-provider-secret';
const {handler}=require('./server.cjs');
test('material checkout HTTP authorization and price snapshot',{skip:!process.env.DATABASE_URL},async()=>{
 await db.migrate();const p=db.getPool(),id='http-ci-'+crypto.randomUUID(),email=id+'@example.invalid',token=crypto.randomBytes(32).toString('hex');
 const server=http.createServer((req,res)=>handler(req,res).catch(()=>{res.statusCode=500;res.end()}));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port,headers={cookie:'__Host-studysewa='+token};
 try{
 const a=(await p.query("INSERT INTO accounts(email,password_hash) VALUES($1,'fixture') RETURNING id",[email])).rows[0].id;
 await p.query("INSERT INTO sessions(token_hash,account_id,expires_at) VALUES($1,$2,now()+interval '1 hour')",[db.tokenHash(token),a]);
 await p.query("INSERT INTO premium_materials(id,title,body,price_npr,published) VALUES($1,'HTTP fixture','Test only',137,true)",[id]);
 const url=base+'/checkout/esewa?material='+id+'&amount=1';
 assert.equal((await fetch(url)).status,401);
 assert.equal((await fetch(url,{headers})).status,404);
 await p.query("INSERT INTO sandbox_material_catalog(material_id,enabled) VALUES($1,true)",[id]);
 const response=await fetch(url,{headers});assert.equal(response.status,200);
 const body=await response.text();assert.match(body,/name="total_amount" value="137"/);assert.match(body,/rc-epay\.esewa\.com\.np/);
 const order=(await p.query("SELECT * FROM sandbox_gateway_orders WHERE material_id=$1",[id])).rows[0];
 assert.equal(order.amount_npr,137);assert.equal(order.account_id,a);assert.equal(order.status,'pending');
 await p.query("UPDATE premium_materials SET price_npr=200 WHERE id=$1",[id]);
 assert.equal((await p.query("SELECT amount_npr FROM sandbox_gateway_orders WHERE material_id=$1",[id])).rows[0].amount_npr,137);
 }finally{await new Promise(r=>server.close(r));await p.query('DELETE FROM sandbox_gateway_orders WHERE material_id=$1',[id]);await p.query('DELETE FROM premium_materials WHERE id=$1',[id]);await p.query('DELETE FROM accounts WHERE email=$1',[email]);await p.end();}
});
