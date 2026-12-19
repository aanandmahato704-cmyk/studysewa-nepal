const http=require('node:http'),crypto=require('node:crypto');
const BASE='https://studysewa-premium-api.onrender.com',STORE='https://studysewa-nepal-premium.onrender.com/';
const secret=process.env.ESEWA_TEST_SECRET, product='EPAYTEST';
const packages=[{id:'subject',name:'Single subject',priceNpr:99},{id:'pyq',name:'Solved PYQs',priceNpr:149},{id:'semester',name:'Semester package',priceNpr:399},{id:'annual',name:'Annual membership',priceNpr:999}].map(p=>({...p,available:false}));
const sign=s=>crypto.createHmac('sha256',secret).update(s).digest('base64');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function page(res,status,title,body){res.writeHead(status,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://rc-epay.esewa.com.np; frame-ancestors 'none'; base-uri 'none'"});res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>body{font:17px system-ui;max-width:600px;margin:40px auto;padding:24px}button{padding:14px;font:inherit}</style><h1>'+esc(title)+'</h1><p><strong>TEST MODE — no real money or course access.</strong></p>'+body+'<p><a href="'+STORE+'">Return to store</a></p></html>')}
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data))}
async function handler(req,res){
res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Robots-Tag','noindex');res.setHeader('Referrer-Policy','no-referrer');
const u=new URL(req.url,'http://localhost');
if(req.method==='GET'&&u.pathname==='/healthz')return json(res,200,{status:'ok',mode:'sandbox',paymentsEnabled:false,testCheckoutEnabled:!!secret});
if(req.method==='GET'&&u.pathname==='/api/packages')return json(res,200,{packages,currency:'NPR',mode:'sandbox'});
if(req.method==='POST'&&u.pathname==='/api/checkout')return json(res,503,{error:'Real checkout disabled'});
if(req.method==='GET'&&u.pathname==='/checkout/esewa'){
if(!secret)return page(res,503,'Sandbox not configured','<p>Test gateway setup is pending.</p>');
const p=packages.find(p=>p.id===u.searchParams.get('package'));if(!p)return page(res,400,'Unknown package','<p>Select a package in the store.</p>');
const id=p.id+'-'+crypto.randomUUID(),amount=String(p.priceNpr);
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
const p=match&&packages.find(p=>p.id===match[1]);if(!p||Number(String(d.total_amount).replace(/,/g,''))!==p.priceNpr)return page(res,400,'Amount mismatch','<p>No access granted.</p>');
try{const q=new URL('https://rc.esewa.com.np/api/epay/transaction/status/');q.search=new URLSearchParams({product_code:product,total_amount:String(p.priceNpr),transaction_uuid:d.transaction_uuid});const r=await fetch(q,{signal:AbortSignal.timeout(10000),redirect:'error'});if(!r.ok)throw Error();const s=await r.json();if(s.status==='COMPLETE'&&s.product_code===product&&s.transaction_uuid===d.transaction_uuid&&Number(String(s.total_amount).replace(/,/g,''))===p.priceNpr&&s.ref_id===d.transaction_code)return page(res,200,'Sandbox payment verified','<p>Test transaction confirmed. No real money or course access.</p>');return page(res,409,'Test payment not verified','<p>No access granted.</p>')}catch{return page(res,502,'Verification unavailable','<p>No access granted.</p>')}
}
return json(res,404,{error:'Not found'});
}
http.createServer((req,res)=>handler(req,res).catch(()=>{if(!res.headersSent)json(res,500,{error:'Internal error'});else res.end()})).listen(Number(process.env.PORT)||3000,'0.0.0.0');
