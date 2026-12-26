const http=require('node:http'),crypto=require('node:crypto');
const BASE='https://studysewa-premium-api.onrender.com',STORE='https://studysewa-nepal-premium.onrender.com/';
// Fail closed until a separately reviewed commercial ledger and provider configuration exist.
if((process.env.PAYMENT_ENV||'sandbox')!=='sandbox'||(process.env.PAYMENTS_ENABLED||'false')!=='false')throw new Error('Commercial payment activation is not supported by this sandbox runtime');
const secret=process.env.ESEWA_TEST_SECRET, product='EPAYTEST';
const packages=[{id:'subject',name:'Single subject',priceNpr:99},{id:'pyq',name:'Solved PYQs',priceNpr:149},{id:'semester',name:'Semester package',priceNpr:399},{id:'annual',name:'Annual membership',priceNpr:999}].map(p=>({...p,available:false}));
const db=require('./database.cjs');
let migration;
async function gatewayPool(){if(!migration)migration=db.migrate().catch(e=>{migration=null;throw e});await migration;return db.getPool()}
const sign=s=>crypto.createHmac('sha256',secret).update(s).digest('base64');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function page(res,status,title,body){res.writeHead(status,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://rc-epay.esewa.com.np; frame-ancestors 'none'; base-uri 'none'"});res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>body{font:17px system-ui;max-width:600px;margin:40px auto;padding:24px}button{padding:14px;font:inherit}</style><h1>'+esc(title)+'</h1><p><strong>TEST MODE — no real money or course access.</strong></p>'+body+'<p><a href="'+STORE+'">Return to store</a></p></html>')}
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data))}

const demoOrders=new Map(),demoRefs=new Set();
const token=()=>crypto.randomBytes(32).toString('hex');
async function manualDemo(req,res,u){
const route=u.pathname;
if(route==='/manual-demo'&&req.method==='GET')return page(res,200,'Manual eSewa payment simulation','<p>Use fictional transaction IDs only. Do not transfer money. Records expire on server restart or after one hour.</p><form method="post" action="/manual-demo/submit"><label>Package <select name="package">'+packages.map(p=>'<option value="'+p.id+'">'+esc(p.name)+' — NPR '+p.priceNpr+'</option>').join('')+'</select></label><p><label>Test transaction ID <input required name="reference" pattern="TEST-[A-Za-z0-9]{6,40}" placeholder="TEST-123456"></label></p><button>Submit simulated payment</button></form>');
if(req.method==='POST'&&['/manual-demo/submit','/manual-demo/review'].includes(route)){
if(!String(req.headers['content-type']).startsWith('application/x-www-form-urlencoded'))return json(res,415,{error:'Unsupported form'});
let body='';for await(const chunk of req){body+=chunk;if(body.length>4096)return json(res,413,{error:'Too large'})}
const f=new URLSearchParams(body);
if(route.endsWith('/submit')){
for(const [k,v] of demoOrders)if(Date.now()-v.created>3600000){demoOrders.delete(k);demoRefs.delete(v.reference)}
const p=packages.find(p=>p.id===f.get('package')),reference=(f.get('reference')||'').toUpperCase();
if(!p||!/^TEST-[A-Z0-9]{6,40}$/.test(reference))return json(res,400,{error:'Use a fictional TEST reference'});
if(demoRefs.has(reference))return json(res,409,{error:'Duplicate test reference'});
if(demoOrders.size>=500)return json(res,503,{error:'Demo capacity reached'});
const id=token(),review=token();demoOrders.set(id,{review,reference,p,status:'pending',created:Date.now()});demoRefs.add(reference);
return page(res,201,'Test submission received','<p>Pending review. These private links are for simulating both roles, not real administrator credentials.</p><p><a href="/manual-demo/status?id='+id+'">Student status and sample reader</a></p><p><a href="/manual-demo/admin?id='+id+'&amp;key='+review+'">Simulate administrator review</a></p>');
}
const id=f.get('id'),o=demoOrders.get(id);if(!o||Date.now()-o.created>3600000||f.get('key')!==o.review)return json(res,403,{error:'Invalid review credential'});
if(o.status!=='pending')return json(res,409,{error:'Already reviewed'});
if(!['approved','rejected'].includes(f.get('decision')))return json(res,400,{error:'Invalid decision'});
o.status=f.get('decision');return page(res,200,'Test review saved','<p>'+esc(o.status)+'</p><a href="/manual-demo/status?id='+id+'">View student result</a>');
}
if(req.method==='GET'&&['/manual-demo/status','/manual-demo/admin','/manual-demo/read'].includes(route)){
const id=u.searchParams.get('id'),o=demoOrders.get(id);if(!o||Date.now()-o.created>3600000)return json(res,404,{error:'Unknown or expired test order'});
if(route.endsWith('/admin')){
if(u.searchParams.get('key')!==o.review)return json(res,403,{error:'Invalid review credential'});
return page(res,200,'Simulated admin review','<p>'+esc(o.p.name)+' — NPR '+o.p.priceNpr+' · '+esc(o.reference)+' · '+esc(o.status)+'</p>'+(o.status==='pending'?'<form method="post" action="/manual-demo/review"><input type="hidden" name="id" value="'+id+'"><input type="hidden" name="key" value="'+o.review+'"><button name="decision" value="approved">Approve test</button> <button name="decision" value="rejected">Reject test</button></form>':''));
}
if(route.endsWith('/read'))return o.status==='approved'?page(res,200,'Unlocked sample lesson','<h2>Data structures: stacks</h2><p>A stack uses last-in, first-out ordering. Push adds an element and pop removes the latest element. Example: push 4, push 7, pop returns 7.</p>'):json(res,403,{error:'Approval required'});
return page(res,200,'Student test order','<p>Status: '+esc(o.status)+'</p>'+(o.status==='approved'?'<a href="/manual-demo/read?id='+id+'">Read unlocked sample lesson</a>':'<p>Sample reading remains locked.</p>'));
}
return json(res,404,{error:'Not found'});
}

async function handler(req,res){
res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Robots-Tag','noindex');res.setHeader('Referrer-Policy','no-referrer');
const u=new URL(req.url,'http://localhost');
if(req.method==='GET'&&u.pathname==='/database-health'){
try{await require('./database.cjs').health();return json(res,200,{database:'connected',paymentsEnabled:false});}catch{return json(res,503,{database:'unavailable',paymentsEnabled:false});}
}
if(u.pathname==='/account'||u.pathname.startsWith('/account/'))return require('./accounts.cjs').account(req,res,u);
if(u.pathname.startsWith('/manual-demo'))return manualDemo(req,res,u);
if(req.method==='GET'&&u.pathname==='/healthz')return json(res,200,{status:'ok',mode:'sandbox',paymentsEnabled:false,testCheckoutEnabled:!!secret});
if(req.method==='GET'&&u.pathname==='/api/packages')return json(res,200,{packages,currency:'NPR',mode:'sandbox'});
if(req.method==='POST'&&u.pathname==='/api/checkout')return json(res,503,{error:'Real checkout disabled'});
if(['GET','POST'].includes(req.method)&&u.pathname==='/checkout/esewa'){
if(req.method==='POST'){
 if(req.headers.origin!==BASE)return page(res,403,'Invalid checkout origin','');
 if(!String(req.headers['content-type']).startsWith('application/x-www-form-urlencoded'))return page(res,415,'Unsupported checkout form','');
 let body='';for await(const chunk of req){body+=chunk;if(body.length>4096)return page(res,413,'Checkout form too large','');}
 u.search=new URLSearchParams(body).toString();
}
if(req.method==='GET'&&(u.searchParams.has('material')||u.searchParams.has('bundle'))){
 const material=u.searchParams.get('material'),bundle=u.searchParams.get('bundle');
 if(material!==null&&bundle!==null)return page(res,400,'Select one purchase type','');
 const key=material!==null?'material':'bundle',value=material??bundle;
 return page(res,200,'Confirm sandbox checkout','<form method="POST" action="/checkout/esewa"><input type="hidden" name="'+key+'" value="'+esc(value)+'"><label>Coupon (optional) <input name="coupon" maxlength="32" value="'+esc(u.searchParams.get('coupon')||'')+'"></label><button>Continue to test payment</button></form>');
}
if(req.headers['sec-fetch-site']==='cross-site'&&(u.searchParams.has('material')||u.searchParams.has('bundle')))return page(res,403,'Open checkout from your student dashboard','<p><a href="/account/">Student dashboard</a></p>');
if(!secret)return page(res,503,'Sandbox not configured','<p>Test gateway setup is pending.</p>');
let p=packages.find(p=>p.id===u.searchParams.get('package')),id,amount;
try{const pool=await gatewayPool();const raw=(req.headers.cookie||'').match(/(?:^|;\s*)__Host-studysewa=([a-f0-9]{64})(?:;|$)/)?.[1];const account=raw?(await pool.query('SELECT account_id FROM sessions WHERE token_hash=$1 AND expires_at>now()',[db.tokenHash(raw)])).rows[0]:null;
const material=u.searchParams.get('material');
const bundle=u.searchParams.get('bundle');
if(material!==null&&bundle!==null)return page(res,400,'Select one purchase type','');
const lockClient=(material!==null||bundle!==null)&&account?await pool.connect():null;
try{
if(lockClient)await lockClient.query('SELECT pg_advisory_lock(hashtextextended($1,0))',['sandbox-checkout:'+account.account_id]);
if((material!==null||bundle!==null)&&account){
const recent=(await (lockClient||pool).query("SELECT count(*)::int AS n FROM sandbox_gateway_orders WHERE account_id=$1 AND created_at>now()-interval '10 minutes'",[account.account_id])).rows[0].n;
if(recent>=20)return page(res,429,'Too many checkout attempts','<p>Try again in ten minutes.</p>');
}
const couponCode=(u.searchParams.get('coupon')||'').trim().toUpperCase();
let coupon=null;
if(couponCode){
 if(!account||(!material&&!bundle))return page(res,400,'Coupon requires a signed-in catalogue purchase','');
 if(!/^[A-Z0-9-]{3,32}$/.test(couponCode))return page(res,400,'Invalid coupon','');
 coupon=(await (lockClient||pool).query('SELECT code,discount_percent FROM sandbox_coupons WHERE code=$1 AND enabled AND expires_at>now()',[couponCode])).rows[0];
 if(!coupon)return page(res,400,'Coupon unavailable or expired','');
}
if(bundle!==null){
if(!account)return page(res,401,'Login required','<p><a href="/account/login">Login</a></p>');
const client=lockClient;
try{
await client.query('BEGIN');
const pkg=(await client.query('SELECT * FROM sandbox_catalog_packages WHERE id=$1 AND enabled FOR SHARE',[bundle])).rows[0];
if(!pkg){await client.query('ROLLBACK');return page(res,404,'Test package unavailable','');}
const items=(await client.query('SELECT m.id FROM sandbox_package_materials i JOIN premium_materials m ON m.id=i.material_id JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE i.package_id=$1 AND m.published AND c.enabled FOR SHARE OF m,c,d',[bundle])).rows;
const count=(await client.query('SELECT count(*)::int AS n FROM sandbox_package_materials WHERE package_id=$1',[bundle])).rows[0].n;
if(!items.length||items.length!==count){await client.query('ROLLBACK');return page(res,409,'Package contents unavailable','');}
id=pkg.kind+'-'+crypto.randomUUID();
const effectiveDiscount=Math.max(pkg.discount_percent,coupon?.discount_percent||0);
const discounted=Math.max(1,Math.ceil(pkg.price_npr*(100-effectiveDiscount)/100));
await client.query('INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr,account_id,catalog_package_id,access_duration_days,original_amount_npr,discount_percent,coupon_code) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)',[id,pkg.kind,discounted,account.account_id,pkg.id,pkg.kind==='annual'?365:null,pkg.price_npr,effectiveDiscount,coupon?.code||null]);
await client.query('INSERT INTO sandbox_order_items(transaction_uuid,material_id) SELECT $1,unnest($2::text[])',[id,items.map(i=>i.id)]);
await client.query('COMMIT');p={id:pkg.kind,name:pkg.title,priceNpr:discounted};
}catch(e){await client.query('ROLLBACK');throw e;}
}else if(material!==null){
if(!account)return page(res,401,'Login required','<p><a href="/account/login">Login</a></p>');
id='subject-'+crypto.randomUUID();
const row=(await (lockClient||pool).query("INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr,account_id,material_id,original_amount_npr,discount_percent,coupon_code) SELECT $1,'subject',greatest(1,ceil(m.price_npr::numeric*(100-greatest(c.discount_percent,$4::int))/100)::int),$2,m.id,m.price_npr,greatest(c.discount_percent,$4::int),$5 FROM premium_materials m JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE m.id=$3 AND m.published AND c.enabled RETURNING amount_npr",[id,account.account_id,material,coupon?.discount_percent||0,coupon?.code||null])).rows[0];
if(!row)return page(res,404,'Test material unavailable','<p>No payment request issued.</p>');
p={id:'subject',name:'Sandbox material '+material,priceNpr:row.amount_npr};
}else{
if(!p)return page(res,400,'Unknown package','<p>Select a package in the store.</p>');
id=p.id+'-'+crypto.randomUUID();await (lockClient||pool).query('INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr,account_id) VALUES($1,$2,$3,$4)',[id,p.id,p.priceNpr,account?.account_id||null]);
}amount=String(p.priceNpr);
}finally{if(lockClient){try{await lockClient.query('SELECT pg_advisory_unlock(hashtextextended($1,0))',['sandbox-checkout:'+account.account_id]);lockClient.release();}catch(e){lockClient.release(e);}}}
}catch{return page(res,503,'Checkout temporarily unavailable','<p>No payment request was issued.</p>')}
const fields={amount,tax_amount:'0',total_amount:amount,transaction_uuid:id,product_code:product,product_service_charge:'0',product_delivery_charge:'0',success_url:BASE+'/payment/esewa/success',failure_url:BASE+'/payment/esewa/failure',signed_field_names:'total_amount,transaction_uuid,product_code'};
fields.signature=sign('total_amount='+amount+',transaction_uuid='+id+',product_code='+product);
return page(res,200,'eSewa test checkout','<p>'+esc(p.name)+' — NPR '+amount+' (test balance only)</p><p>Use official test credentials only.</p><form action="https://rc-epay.esewa.com.np/api/epay/main/v2/form" method="POST">'+Object.entries(fields).map(([k,v])=>'<input type="hidden" name="'+esc(k)+'" value="'+esc(v)+'">').join('')+'<button type="submit">Continue to eSewa sandbox</button></form>');
}
if(req.method==='GET'&&u.pathname==='/payment/esewa/failure')return page(res,200,'Test payment not completed','<p>No access granted.</p>');
if(req.method==='GET'&&u.pathname==='/payment/esewa/success'){
if(!secret)return page(res,503,'Sandbox not configured','<p>Test gateway setup is pending.</p>');
let d;try{const raw=u.searchParams.get('data');if(!raw||raw.length>8192)throw Error();d=JSON.parse(Buffer.from(raw,'base64').toString('utf8'))}catch{return page(res,400,'Invalid callback','<p>No access granted.</p>')}
const names='transaction_code,status,total_amount,transaction_uuid,product_code,signed_field_names';
if(!d||d.signed_field_names!==names||d.product_code!==product||d.status!=='COMPLETE'||typeof d.transaction_uuid!=='string'||typeof d.signature!=='string'||!d.transaction_code)return page(res,400,'Invalid callback','<p>No access granted.</p>');
const expected=Buffer.from(sign(names.split(',').map(k=>k+'='+d[k]).join(','))),actual=Buffer.from(d.signature);
if(expected.length!==actual.length||!crypto.timingSafeEqual(expected,actual))return page(res,400,'Invalid signature','<p>No access granted.</p>');
const match=/^(subject|pyq|semester|annual)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.exec(d.transaction_uuid);
if(!match)return page(res,400,'Unknown transaction','<p>No access granted.</p>');
try{const pool=await gatewayPool();const order=(await pool.query('SELECT * FROM sandbox_gateway_orders WHERE transaction_uuid=$1 AND package_id=$2',[d.transaction_uuid,match[1]])).rows[0];if(!order)return page(res,400,'Unknown test order','<p>No access granted.</p>');const p={priceNpr:order.amount_npr};if(Number(String(d.total_amount).replace(/,/g,''))!==p.priceNpr)return page(res,400,'Amount mismatch','<p>No access granted.</p>');if(order.status==='verified')return order.gateway_reference===d.transaction_code?page(res,200,'Sandbox payment already verified','<p>No duplicate purchase was created.</p><p><a href="/account/gateway-orders">View your test purchases</a></p>'):page(res,409,'Reference mismatch','<p>No access granted.</p>');const q=new URL('https://rc.esewa.com.np/api/epay/transaction/status/');q.search=new URLSearchParams({product_code:product,total_amount:String(p.priceNpr),transaction_uuid:d.transaction_uuid});const r=await fetch(q,{signal:AbortSignal.timeout(10000),redirect:'error'});if(!r.ok)throw Error();const s=await r.json();if(s.status==='COMPLETE'&&s.product_code===product&&s.transaction_uuid===d.transaction_uuid&&Number(String(s.total_amount).replace(/,/g,''))===p.priceNpr&&s.ref_id===d.transaction_code){const saved=await pool.query("UPDATE sandbox_gateway_orders SET status='verified',gateway_reference=$2,verified_at=now() WHERE transaction_uuid=$1 AND status='pending' RETURNING transaction_uuid",[d.transaction_uuid,d.transaction_code]);if(!saved.rowCount){const existing=(await pool.query('SELECT gateway_reference FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[d.transaction_uuid])).rows[0];if(existing?.gateway_reference!==d.transaction_code)return page(res,409,'Reference mismatch','<p>No access granted.</p>');}return page(res,200,'Sandbox payment verified','<p>Test transaction recorded. No real money or commercial access.</p><p><a href="/account/gateway-orders">Sign in to view your test purchases and unlocked PDFs</a></p>');}return page(res,409,'Test payment not verified','<p>No access granted.</p>')}catch{return page(res,502,'Verification unavailable','<p>No access granted.</p>')}
}
return json(res,404,{error:'Not found'});
}
async function purgeTestEvidence(p){return p.query("DELETE FROM manual_qr_test_evidence WHERE order_id IN (SELECT e.order_id FROM manual_qr_test_evidence e JOIN manual_qr_test_orders o ON o.id=e.order_id WHERE e.created_at<now()-interval '30 days' AND (o.status<>'pending' OR o.expires_at<=now()) ORDER BY e.created_at LIMIT 100)");}
module.exports={handler,purgeTestEvidence};
if(require.main===module){
 // Bounded, idempotent cleanup of synthetic evidence only; no commercial records.
 const cleanup=async()=>{try{const p=await gatewayPool();await purgeTestEvidence(p);}catch(e){console.error('Test evidence cleanup failed',e.code||'unknown');}};
 const timer=setInterval(cleanup,60*60*1000);timer.unref();
 if(process.env.NODE_ENV!=='test')void cleanup();
 async function provisionInitialOwner(){
 const email=(process.env.BOOTSTRAP_ADMIN_EMAIL||'').trim().toLowerCase();
 const password=process.env.BOOTSTRAP_ADMIN_PASSWORD;
 if(!email&&!password)return;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!password||password.length<16||password.length>256)throw Error('Invalid bootstrap configuration');
 const p=await gatewayPool(),db=require('./database.cjs'),client=await p.connect();
 try{
 await client.query('BEGIN');
 await client.query("SELECT pg_advisory_xact_lock(hashtext('initial-owner-provisioning'))");
 if(!(await client.query("SELECT 1 FROM accounts WHERE role='admin' LIMIT 1")).rowCount){
 const hash=await db.hashPassword(password);
 const r=await client.query("INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT(email) DO NOTHING RETURNING id",[email,hash]);
 if(!r.rowCount)throw Error('Existing account cannot be elevated');
 console.log('Initial administrator provisioned');
 }
 await client.query('COMMIT');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }
 if(process.env.NODE_ENV!=='test')void provisionInitialOwner().catch(()=>console.error('Initial administrator provisioning failed'));

 http.createServer((req,res)=>handler(req,res).catch(()=>{if(!res.headersSent)json(res,500,{error:'Internal error'});else res.end()})).listen(Number(process.env.PORT)||3000,'0.0.0.0');
}
