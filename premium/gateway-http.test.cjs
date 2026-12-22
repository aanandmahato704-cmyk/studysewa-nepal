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
 const fields={transaction_code:'CI-'+id,status:'COMPLETE',total_amount:'137',transaction_uuid:order.transaction_uuid,product_code:'EPAYTEST',signed_field_names:'transaction_code,status,total_amount,transaction_uuid,product_code,signed_field_names'};
 const sign=d=>crypto.createHmac('sha256',process.env.ESEWA_TEST_SECRET).update(d.signed_field_names.split(',').map(k=>k+'='+d[k]).join(',')).digest('base64');
 const callback=d=>base+'/payment/esewa/success?data='+encodeURIComponent(Buffer.from(JSON.stringify(d)).toString('base64'));
 assert.equal((await fetch(callback({...fields,signature:'invalid'}))).status,400);
 const wrong={...fields,total_amount:'1'};wrong.signature=sign(wrong);
 assert.equal((await fetch(callback(wrong))).status,400);
 fields.signature=sign(fields);
 const originalFetch=global.fetch;
 let calls=0,providerStatus='PENDING',providerRef=fields.transaction_code;
 global.fetch=async(input,options)=>{if(String(input).startsWith('https://rc.esewa.com.np/api/epay/transaction/status/')){calls++;const q=new URL(input);assert.equal(q.searchParams.get('total_amount'),'137');return new Response(JSON.stringify({status:providerStatus,product_code:'EPAYTEST',transaction_uuid:order.transaction_uuid,total_amount:'137',ref_id:providerRef}));}return originalFetch(input,options);};
 try{
 assert.equal((await fetch(callback(fields))).status,409);
 providerStatus='COMPLETE';providerRef='wrong-reference';
 assert.equal((await fetch(callback(fields))).status,409);
 assert.equal((await p.query('SELECT status FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[order.transaction_uuid])).rows[0].status,'pending');
 providerRef=fields.transaction_code;
 assert.equal((await fetch(callback(fields))).status,200);
 assert.equal((await fetch(callback(fields))).status,200);
 assert.equal(calls,3);
 const verified=(await p.query('SELECT status,gateway_reference FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[order.transaction_uuid])).rows[0];
 assert.equal(verified.status,'verified');assert.equal(verified.gateway_reference,fields.transaction_code);
 }finally{global.fetch=originalFetch;}
 }finally{await new Promise(r=>server.close(r));await p.query('DELETE FROM sandbox_gateway_orders WHERE material_id=$1',[id]);await p.query('DELETE FROM premium_materials WHERE id=$1',[id]);await p.query('DELETE FROM accounts WHERE email=$1',[email]);await p.end();}
});
