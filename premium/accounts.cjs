const db=require('./database.cjs');
const crypto=require('node:crypto');
const qrUI=require('./manual-qr-ui.cjs');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const origin='https://studysewa-premium-api.onrender.com';
let ready;
const limits=new Map();
function limited(key){const now=Date.now();for(const [k,v] of limits)if(v.until<now)limits.delete(k);if(limits.size>10000)return true;let v=limits.get(key);if(!v){v={n:0,until:now+600000};limits.set(key,v);}return ++v.n>10;}
function html(res,status,title,body,uploadScript=false){const nonce=crypto.randomBytes(18).toString('base64');if(uploadScript)body=body.replace('<script>','<script nonce="'+nonce+'">');res.writeHead(status,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; img-src 'self';"+(uploadScript?" script-src 'nonce-"+nonce+"'; connect-src 'self';":"")});res.end('<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>*{box-sizing:border-box}body{font:16px/1.6 system-ui,sans-serif;max-width:960px;margin:auto;padding:clamp(16px,4vw,40px);background:#101b30;color:#e9effa}h1,h2{color:#f5d58a;line-height:1.2}a{color:#93c5fd;text-underline-offset:3px}input,button,select,textarea{font:inherit;padding:10px 14px;max-width:100%;border-radius:8px;border:1px solid #64748b;background:#182740;color:#fff}button{background:#f5d58a;color:#142038;font-weight:700;cursor:pointer;border:0}button:hover{background:#ffe5ac}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #60a5fa;outline-offset:3px}label{display:block;margin:12px 0}article{border:1px solid #40516b;background:#182740;border-radius:12px;padding:18px;margin:12px 0;overflow-wrap:anywhere}form{margin:12px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere}@media(max-width:480px){input,select,textarea,button{width:100%}}</style><h1>'+esc(title)+'</h1><p>TEST ONLY — do not transfer money.</p>'+body+'</html>');}
const form=(action,body)=>'<form method="post" action="/account/'+action+'">'+body+'</form>';
const credentials='<label>Email <input type="email" name="email" required maxlength="254"></label><label>Password <input type="password" name="password" required minlength="12" maxlength="128"></label>';
async function account(req,res,u){
 const route=u.pathname.slice('/account'.length)||'/';
 if(req.method==='POST'&&req.headers.origin!==origin&&!(process.env.NODE_ENV==='test'&&process.env.BROWSER_TEST==='1'&&req.headers.origin==='http://localhost:3000'))return html(res,403,'Request denied','Invalid origin.');
 if(!ready)ready=db.migrate().catch(e=>{ready=null;throw e;});
 await ready;const p=db.getPool();
 const raw=(req.headers.cookie||'').match(/(?:^|;\s*)__Host-studysewa=([a-f0-9]{64})(?:;|$)/)?.[1];
 const user=raw?(await p.query('SELECT a.id,a.email,a.role FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token_hash=$1 AND s.expires_at>now()',[db.tokenHash(raw)])).rows[0]:null;
 if(req.method==='GET'&&route==='/login')return html(res,200,'Student login',form('login',credentials+'<button>Login</button>')+'<a href="/account/register">Register</a>');
 if(req.method==='GET'&&route==='/register')return html(res,200,'Test account registration',form('register',credentials+'<button>Register</button>'));
 if(route==='/admin/qr-image'&&['GET','POST'].includes(req.method)){
 if(!user||user.role!=='admin')return html(res,403,'Access denied','');
 if(req.method==='GET'){
 const r=(await p.query('SELECT image_data FROM manual_qr_test_image WHERE id=1')).rows[0];
 if(!r)return html(res,404,'No test QR image','');
 res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.image_data);
 }
 if(limited('qr-image:'+user.id))return html(res,429,'Try later','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2097152)return html(res,413,'Image too large','');chunks.push(chunk);}
 let bytes;try{bytes=await require('./payment-image.cjs').sanitize(Buffer.concat(chunks),req.headers['content-type']);}catch{return html(res,400,'Invalid or unsupported image','');}
 await p.query("WITH changed AS (INSERT INTO manual_qr_test_image(id,image_data) VALUES(1,$1) ON CONFLICT(id) DO UPDATE SET image_data=excluded.image_data,updated_at=now() RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $2,'test-qr-image-replaced',id::text FROM changed",[bytes,user.id]);
 return html(res,201,'Private test QR image saved','<a href="/account/admin/qr-image">Preview</a>');
 }
 if(route==='/manual-qr/evidence'&&['GET','POST'].includes(req.method)){
 if(!user)return html(res,401,'Login required','');
 const id=u.searchParams.get('id');
 if(req.method==='GET'){
 const r=(await p.query('SELECT e.image_data FROM manual_qr_test_evidence e JOIN manual_qr_test_orders o ON o.id=e.order_id WHERE o.id::text=$1 AND (o.account_id=$2 OR $3)',[id,user.id,user.role==='admin'])).rows[0];
 if(!r)return html(res,404,'Evidence unavailable','');
 res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.image_data);
 }
 if(limited('evidence:'+user.id))return html(res,429,'Try later','');
 if(!(await p.query("SELECT 1 FROM manual_qr_test_orders WHERE id::text=$1 AND account_id=$2 AND status='pending' AND (expires_at IS NULL OR expires_at>now())",[id,user.id])).rowCount)return html(res,404,'Pending order unavailable','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2097152)return html(res,413,'Image too large','');chunks.push(chunk);}
 let bytes;try{bytes=await require('./payment-image.cjs').sanitize(Buffer.concat(chunks),req.headers['content-type']);}catch{return html(res,400,'Invalid image','');}
 const c=await p.connect();try{await c.query('BEGIN');const o=(await c.query("SELECT id FROM manual_qr_test_orders WHERE id::text=$1 AND account_id=$2 AND status='pending' AND (expires_at IS NULL OR expires_at>now()) FOR UPDATE",[id,user.id])).rows[0];if(!o){await c.query('ROLLBACK');return html(res,409,'Order unavailable','');}await c.query('INSERT INTO manual_qr_test_evidence(order_id,image_data) VALUES($1,$2) ON CONFLICT(order_id) DO UPDATE SET image_data=excluded.image_data,created_at=now()',[o.id,bytes]);await c.query('COMMIT');return html(res,201,'Private test evidence saved','');}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 if(route==='/commercial/evidence'&&['GET','POST'].includes(req.method)){
 if(process.env.NODE_ENV!=='test'||process.env.BROWSER_TEST!=='1')return html(res,503,'Commercial checkout unavailable','');
 if(!user)return html(res,401,'Login required','');
 const id=u.searchParams.get('id');
 if(req.method==='GET'){
 const r=(await p.query('SELECT e.image_data FROM manual_commercial_evidence e JOIN manual_commercial_orders o ON o.id=e.order_id WHERE o.id::text=$1 AND (o.account_id=$2 OR $3)',[id,user.id,user.role==='admin'])).rows[0];
 if(!r)return html(res,404,'Evidence unavailable','');
 res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.image_data);
 }
 if(limited('commercial-evidence:'+user.id))return html(res,429,'Try later','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2097152)return html(res,413,'Image too large','');chunks.push(chunk);}
 let clean;try{clean=await require('./payment-image.cjs').sanitize(Buffer.concat(chunks),req.headers['content-type']);}catch{return html(res,400,'Invalid image','');}
 const ok=await require('./manual-commercial.cjs').evidence(p,{accountId:user.id,id,bytes:clean,mime:'image/png'});
 return html(res,ok?201:404,ok?'Evidence saved':'Pending order unavailable','');
 }
 if(route==='/admin/commercial-qr-image'&&['GET','POST'].includes(req.method)){
 if(!user||user.role!=='admin')return html(res,403,'Access denied','');
 if(req.method==='GET'){
 const r=(await p.query('SELECT image_data FROM manual_commercial_qr WHERE id=1')).rows[0];
 if(!r)return html(res,404,'No configured QR','');
 res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.image_data);
 }
 if(limited('commercial-qr:'+user.id))return html(res,429,'Try later','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2097152)return html(res,413,'Image too large','');chunks.push(chunk);}
 let bytes;try{bytes=await require('./payment-image.cjs').sanitize(Buffer.concat(chunks),req.headers['content-type']);}catch{return html(res,400,'Invalid image','');}
 await p.query("WITH changed AS (INSERT INTO manual_commercial_qr(id,image_data) VALUES(1,$1) ON CONFLICT(id) DO UPDATE SET image_data=excluded.image_data,updated_at=now() RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $2,'commercial-qr-configured',id::text FROM changed",[bytes,user.id]);
 return html(res,201,'Private QR configuration saved','No student display is enabled.');
 }
 let f;
 if(req.method==='POST'&&route==='/staff/document'){
 if(!user)return html(res,401,'Login required','');
 if(!(await p.query('SELECT 1 FROM staff_slots WHERE account_id=$1',[user.id])).rowCount)return html(res,403,'Staff access denied','');
 if(req.headers['content-type']!=='application/pdf')return html(res,415,'PDF required','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>5242880)return html(res,413,'PDF exceeds 5 MiB','');chunks.push(chunk);}
 const bytes=Buffer.concat(chunks);if(bytes.length<8||bytes.subarray(0,5).toString()!=='%PDF-'||!bytes.subarray(-1024).includes(Buffer.from('%%EOF')))return html(res,400,'Invalid PDF','');
 const client=await p.connect();try{await client.query('BEGIN');
 const n=(await client.query("SELECT n.id FROM staff_note_submissions n JOIN staff_slots s ON s.account_id=n.account_id WHERE n.id::text=$1 AND n.account_id=$2 AND n.status='pending' FOR UPDATE OF n FOR SHARE OF s",[u.searchParams.get('id'),user.id])).rows[0];
 if(!n){await client.query('ROLLBACK');return html(res,404,'Pending submission unavailable','');}
 await client.query('INSERT INTO staff_submission_documents(submission_id,pdf_data) VALUES($1,$2) ON CONFLICT(submission_id) DO UPDATE SET pdf_data=excluded.pdf_data',[n.id,bytes]);await client.query('COMMIT');return html(res,201,'Pending PDF saved','');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }
 if(req.method==='POST'&&route==='/admin/document'){
 if(!user||user.role!=='admin')return html(res,403,'Access denied','');
 if(req.headers['content-type']!=='application/pdf')return html(res,415,'PDF required','');
 const id=u.searchParams.get('id')||'';if(!/^[a-z0-9][a-z0-9-]{0,99}$/.test(id))return html(res,400,'Invalid material','');
 const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>5242880)return html(res,413,'PDF exceeds 5 MiB','');chunks.push(chunk);}
 const bytes=Buffer.concat(chunks);if(bytes.length<8||bytes.subarray(0,5).toString()!=='%PDF-'||!bytes.subarray(-1024).includes(Buffer.from('%%EOF')))return html(res,400,'Invalid PDF','');
 const result=await p.query("INSERT INTO material_documents(material_id,filename,pdf_data) SELECT id,'study-material.pdf',$2 FROM premium_materials WHERE id=$1 AND NOT published ON CONFLICT(material_id) DO NOTHING RETURNING material_id",[id,bytes]);
 return html(res,result.rowCount?201:409,result.rowCount?'Draft PDF saved':'Draft required or document already exists','');
 }
 if(req.method==='POST'){
 if(!String(req.headers['content-type']).startsWith('application/x-www-form-urlencoded'))return html(res,415,'Invalid form','');
 let body='';for await(const c of req){body+=c;if(Buffer.byteLength(body)>((route==='/admin/material-content'||route==='/staff')?262144:4096))return html(res,413,'Request too large','');}f=new URLSearchParams(body);
 }
 if(req.method==='POST'&&['/login','/register'].includes(route)){
 const email=(f.get('email')||'').trim().toLowerCase(),password=f.get('password')||'';
 if(limited('ip:'+req.socket.remoteAddress)||limited('email:'+email))return html(res,429,'Try again later','');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||password.length<12||Buffer.byteLength(password)>256)return html(res,400,'Invalid credentials','');
 if(route==='/register'){const hash=await db.hashPassword(password);await p.query("INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,'student') ON CONFLICT(email) DO NOTHING",[email,hash]);return html(res,200,'Registration processed','<a href="/account/login">Login</a>');}
 const a=(await p.query('SELECT id,password_hash FROM accounts WHERE email=$1',[email])).rows[0];
 if(!a||!await db.verifyPassword(password,a.password_hash))return html(res,401,'Invalid credentials','');
 const t=db.sessionToken();await p.query("INSERT INTO sessions(token_hash,account_id,expires_at) VALUES($1,$2,now()+interval '8 hours')",[db.tokenHash(t),a.id]);res.setHeader('Set-Cookie','__Host-studysewa='+t+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=28800');res.writeHead(303,{Location:'/account/'});return res.end();
 }
 if(!user)return html(res,401,'Login required','<a href="/account/login">Login</a>');
 if(req.method==='GET'&&route==='/password')return html(res,200,'Change password',form('password','<label>Current password <input type="password" name="current" required></label><label>New password <input type="password" name="next" required minlength="12" maxlength="128"></label><button>Change password</button>'));
 if(req.method==='POST'&&route==='/password'){
 if(limited('password:'+user.id))return html(res,429,'Try later','');
 const current=f.get('current')||'',next=f.get('next')||'';
 if(next.length<12||Buffer.byteLength(next)>256)return html(res,400,'Invalid new password','');
 const a=(await p.query('SELECT password_hash FROM accounts WHERE id=$1',[user.id])).rows[0];
 if(!a||!await db.verifyPassword(current,a.password_hash))return html(res,401,'Invalid credentials','');
 const hash=await db.hashPassword(next),c=await p.connect();
 try{await c.query('BEGIN');const changed=await c.query('UPDATE accounts SET password_hash=$1 WHERE id=$2 AND password_hash=$3',[hash,user.id,a.password_hash]);if(!changed.rowCount){await c.query('ROLLBACK');return html(res,409,'Try again','');}await c.query('DELETE FROM sessions WHERE account_id=$1',[user.id]);await c.query('COMMIT');}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 res.setHeader('Set-Cookie','__Host-studysewa=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0');return html(res,200,'Password changed','<a href="/account/login">Login again</a>');
 }
 if(req.method==='POST'&&route==='/logout'){await p.query('DELETE FROM sessions WHERE token_hash=$1',[db.tokenHash(raw)]);res.setHeader('Set-Cookie','__Host-studysewa=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0');return html(res,200,'Logged out','<a href="/account/login">Login</a>');}
 if(route.startsWith('/admin')&&user.role!=='admin')return html(res,403,'Access denied','');
 if(req.method==='GET'&&route==='/admin/orders'){
 const dashboard=require('./owner-orders.cjs'),filters=dashboard.parseFilters(u.searchParams);
 if(!filters)return html(res,400,'Invalid order filter','');
 const data=await dashboard.loadDashboard(p,filters);
 return html(res,200,'Owner Studio — Orders & eSewa',dashboard.renderDashboard(filters,data,{isolatedCommercialTest:process.env.NODE_ENV==='test'&&process.env.BROWSER_TEST==='1'}));
 }
 if(req.method==='GET'&&route==='/admin/commercial-evidence'){
 const id=u.searchParams.get('id')||'';
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return html(res,404,'Evidence unavailable','');
 const r=(await p.query('SELECT image_data FROM manual_commercial_evidence WHERE order_id=$1',[id])).rows[0];
 if(!r)return html(res,404,'Evidence unavailable','');
 res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.image_data);
 }
 if(route==='/admin/commercial-qr'&&req.method==='GET'){
 return html(res,200,'Commercial QR configuration','<p>Private owner configuration. Payment collection remains disabled. Only configure a QR authorized for commercial collections.</p><input id="file" type="file" accept="image/png,image/jpeg,image/webp"><button id="send">Save QR</button><p id="status" role="status"></p><script>document.getElementById("send").onclick=async()=>{const f=document.getElementById("file").files[0];if(!f)return;const r=await fetch("/account/admin/commercial-qr-image",{method:"POST",headers:{"Content-Type":f.type},body:f});document.getElementById("status").textContent=r.ok?"Saved":"Upload failed";};</script><a href="/account/admin/commercial-qr-image">Private preview</a>'+form('admin/commercial-qr-remove','<button>Remove QR</button>'),true);
 }
 if(route==='/admin/commercial-qr-remove'&&req.method==='POST'){
 await p.query("WITH removed AS (DELETE FROM manual_commercial_qr WHERE id=1 RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $1,'commercial-qr-removed',id::text FROM removed",[user.id]);
 return html(res,200,'QR removed','<a href="/account/admin/commercial-qr">QR configuration</a>');
 }
 if(route==='/admin/qr-remove'&&req.method==='POST'){
 await p.query("WITH removed AS (DELETE FROM manual_qr_test_image WHERE id=1 RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $1,'test-qr-image-removed',id::text FROM removed",[user.id]);
 return html(res,200,'Test QR image removed','<a href="/account/admin/qr-settings">Settings</a>');
 }
 if(route==='/admin/qr-upload'&&req.method==='GET'){
 return html(res,200,'Private test QR upload','<p>Use fictional test images only. Never upload a payable QR.</p><input id="qrfile" type="file" accept="image/png,image/jpeg,image/webp"><button id="qrsend">Upload or replace</button><p id="qrstatus"></p><script>document.getElementById("qrsend").onclick=async()=>{const f=document.getElementById("qrfile").files[0];if(!f)return;const r=await fetch("/account/admin/qr-image",{method:"POST",headers:{"Content-Type":f.type},body:f});document.getElementById("qrstatus").textContent=r.ok?"Saved":"Upload failed ("+r.status+")";};</script><a href="/account/admin/qr-image">Preview image</a>'+form('admin/qr-remove','<button>Remove image</button>'),true);
 }
 if(route==='/admin/qr-settings'&&['GET','POST'].includes(req.method)){
 if(req.method==='POST'){
 const recipient=(f.get('recipient')||'').trim(),instructions=(f.get('instructions')||'').trim(),expiry=Number(f.get('expiry')),evidence=f.get('evidence');
 if(!recipient||recipient.length>100||instructions.length>500||!Number.isInteger(expiry)||expiry<5||expiry>1440||!['true','false'].includes(evidence))return html(res,400,'Invalid settings','');
 await p.query("WITH changed AS (INSERT INTO manual_qr_test_settings(id,recipient,instructions,expiry_minutes,evidence_required) VALUES(1,$1,$2,$3,$4) ON CONFLICT(id) DO UPDATE SET recipient=excluded.recipient,instructions=excluded.instructions,expiry_minutes=excluded.expiry_minutes,evidence_required=excluded.evidence_required,updated_at=now() RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $5,'manual-qr-test-settings',id::text FROM changed",[recipient,instructions,expiry,evidence==='true',user.id]);
 }
 const q=(await p.query('SELECT * FROM manual_qr_test_settings WHERE id=1')).rows[0]||{recipient:'Fictional test recipient',instructions:'Do not transfer money.',expiry_minutes:30,evidence_required:false};
 return html(res,200,'Owner QR configuration — test only','<p>Commercial payments remain disabled. New test orders expire after the configured interval. When evidence is required, approval is blocked until evidence is uploaded. No payable QR is displayed.</p><p><a href="/account/admin/qr-upload">Manage private test QR image</a></p>'+form('admin/qr-settings','<label>Test recipient <input name="recipient" maxlength="100" required value="'+esc(q.recipient)+'"></label><label>Test instructions <textarea name="instructions" maxlength="500">'+esc(q.instructions)+'</textarea></label><label>Requested expiry in minutes <input type="number" name="expiry" min="5" max="1440" required value="'+esc(q.expiry_minutes)+'"></label><label>Requested evidence requirement <select name="evidence"><option value="false"'+(!q.evidence_required?' selected':'')+'>Optional</option><option value="true"'+(q.evidence_required?' selected':'')+'>Required</option></select></label><button>Save test preferences</button>')+'<a href="/account/admin">Owner Studio</a>');
 }
 if(route.startsWith('/staff')&&!(await p.query('SELECT 1 FROM staff_slots WHERE account_id=$1',[user.id])).rowCount)return html(res,403,'Staff access denied','');
 if(req.method==='GET'&&route==='/admin/staff-document'){
 const d=(await p.query("SELECT d.pdf_data FROM staff_submission_documents d JOIN staff_note_submissions n ON n.id=d.submission_id WHERE n.id::text=$1 AND n.status='pending'",[u.searchParams.get('id')])).rows[0];
 if(!d)return html(res,404,'Pending PDF unavailable','');
 res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="pending-staff-note.pdf"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(d.pdf_data);
 }
 if(req.method==='GET'&&route==='/admin/coupons'){
 const rows=(await p.query('SELECT * FROM sandbox_coupons ORDER BY created_at DESC LIMIT 200')).rows;
 return html(res,200,'Sandbox coupon management','<p>Test coupons only. Codes are reusable until disabled or expired.</p>'+form('admin/coupons','<label>Code <input name="code" required maxlength="32"></label><label>Discount % <input name="percent" type="number" min="1" max="90" required></label><label>Valid days <input name="days" type="number" min="1" max="365" required></label><label>Enabled <select name="enabled"><option value="false">No</option><option value="true">Yes</option></select></label><button>Save coupon</button>')+rows.map(x=>'<p>'+esc(x.code)+' · '+x.discount_percent+'% · '+esc(x.enabled?'enabled':'disabled')+' · expires '+esc(new Date(x.expires_at).toISOString())+'</p>').join(''));
 }
 if(req.method==='POST'&&route==='/admin/coupons'){
 const code=(f.get('code')||'').trim().toUpperCase(),percent=Number(f.get('percent')),days=Number(f.get('days')),enabled=f.get('enabled');
 if(!/^[A-Z0-9-]{3,32}$/.test(code)||!Number.isInteger(percent)||percent<1||percent>90||!Number.isInteger(days)||days<1||days>365||!['true','false'].includes(enabled))return html(res,400,'Invalid coupon','');
 await p.query("WITH changed AS (INSERT INTO sandbox_coupons(code,discount_percent,expires_at,enabled) VALUES($1,$2,now()+$3::int*interval '1 day',$4) ON CONFLICT(code) DO UPDATE SET discount_percent=excluded.discount_percent,expires_at=excluded.expires_at,enabled=excluded.enabled RETURNING code) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $5,'coupon-settings',code FROM changed",[code,percent,days,enabled==='true',user.id]);
 return html(res,200,'Coupon saved','<a href="/account/admin/coupons">Coupons</a>');
 }
 if(req.method==='GET'&&route==='/admin/discounts'){
 const rows=(await p.query("SELECT 'material' AS kind,m.id,m.title,m.price_npr,c.discount_percent FROM sandbox_material_catalog c JOIN premium_materials m ON m.id=c.material_id UNION ALL SELECT 'package',id,title,price_npr,discount_percent FROM sandbox_catalog_packages ORDER BY title LIMIT 500")).rows;
 return html(res,200,'Sandbox discounts','<p>0% removes a discount. Maximum 90%. Existing orders retain their checkout amount.</p>'+rows.map(x=>'<article>'+esc(x.title)+' · NPR '+esc(x.price_npr)+' · '+esc(x.discount_percent)+'%'+form('admin/discounts','<input type="hidden" name="kind" value="'+esc(x.kind)+'"><input type="hidden" name="id" value="'+esc(x.id)+'"><label>Discount percent <input type="number" name="percent" min="0" max="90" required value="'+esc(x.discount_percent)+'"></label><button>Save discount</button>')+'</article>').join(''));
 }
 if(req.method==='POST'&&route==='/admin/discounts'){
 const kind=f.get('kind'),id=f.get('id'),raw=f.get('percent'),percent=Number(raw);
 if(!id||!['material','package'].includes(kind)||!raw||!Number.isInteger(percent)||percent<0||percent>90)return html(res,400,'Invalid discount','');
 const sql=kind==='material'?"WITH changed AS (UPDATE sandbox_material_catalog SET discount_percent=$1 WHERE material_id=$2 RETURNING material_id AS id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $3,'material-discount',id FROM changed RETURNING target":"WITH changed AS (UPDATE sandbox_catalog_packages SET discount_percent=$1 WHERE id=$2 RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $3,'package-discount',id FROM changed RETURNING target";
 const result=await p.query(sql,[percent,id,user.id]);
 return html(res,result.rowCount?200:404,result.rowCount?'Discount saved':'Item unavailable','<a href="/account/admin/discounts">Discounts</a>');
 }
 if(req.method==='GET'&&route==='/admin/free-grants'){
 const rows=(await p.query('SELECT a.email,m.title,g.material_id FROM sandbox_free_grants g JOIN accounts a ON a.id=g.account_id JOIN premium_materials m ON m.id=g.material_id ORDER BY g.granted_at DESC LIMIT 200')).rows;
 return html(res,200,'Complimentary sandbox access','<p>Test PDF access only; no commercial entitlement.</p>'+form('admin/free-grants','<label>Student email <input name="email" type="email" required></label><label>Material ID <input name="material" required></label><button name="decision" value="grant">Grant</button><button name="decision" value="revoke">Revoke</button>')+rows.map(x=>'<p>'+esc(x.email)+' · '+esc(x.title)+' · '+esc(x.material_id)+'</p>').join(''));
 }
 if(req.method==='POST'&&route==='/admin/free-grants'){
 const email=(f.get('email')||'').trim().toLowerCase(),id=f.get('material'),decision=f.get('decision');
 if(!email||!id||!['grant','revoke'].includes(decision))return html(res,400,'Invalid grant request','');
 const client=await p.connect();try{await client.query('BEGIN');
 const a=(await client.query("SELECT id FROM accounts WHERE email=$1 AND role='student'",[email])).rows[0];
 if(!a){await client.query('ROLLBACK');return html(res,404,'Student unavailable','');}
 const changed=decision==='grant'?await client.query('INSERT INTO sandbox_free_grants(account_id,material_id) SELECT $1,m.id FROM premium_materials m JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE m.id=$2 AND m.published AND c.enabled ON CONFLICT DO NOTHING RETURNING material_id',[a.id,id]):await client.query('DELETE FROM sandbox_free_grants WHERE account_id=$1 AND material_id=$2 RETURNING material_id',[a.id,id]);
 if(changed.rowCount)await client.query('INSERT INTO owner_activity_log(actor_id,action,target) VALUES($1,$2,$3)',[user.id,'free-access-'+decision,id]);
 await client.query('COMMIT');return html(res,changed.rowCount?200:409,changed.rowCount?'Access updated':'No access change','<a href="/account/admin/free-grants">Complimentary access</a>');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }
 if(req.method==='GET'&&route==='/admin/activity'){
 const rows=(await p.query('SELECT l.action,l.target,l.created_at,a.email FROM owner_activity_log l LEFT JOIN accounts a ON a.id=l.actor_id ORDER BY l.id DESC LIMIT 200')).rows;
 return html(res,200,'Owner activity history',rows.map(x=>'<p>'+esc(new Date(x.created_at).toISOString())+' · '+esc(x.email||'Deleted account')+' · '+esc(x.action)+' · '+esc(x.target)+'</p>').join('')+'<a href="/account/admin/staff">Staff management</a>');
 }
 if(req.method==='GET'&&route==='/admin/staff'){
 const rows=(await p.query('SELECT s.slot,a.email FROM staff_slots s JOIN accounts a ON a.id=s.account_id ORDER BY s.slot')).rows;
 const notes=(await p.query("SELECT n.id,n.title,n.body,EXISTS(SELECT 1 FROM staff_submission_documents d WHERE d.submission_id=n.id) AS has_pdf FROM staff_note_submissions n WHERE status='pending' ORDER BY created_at LIMIT 100")).rows;
 return html(res,200,'Owner staff management','<p><a href="/account/admin/activity">Owner activity history</a> · <a href="/account/admin/free-grants">Complimentary access</a></p>'+rows.map(s=>'<p>Slot '+s.slot+' — '+esc(s.email)+'</p>').join('')+form('admin/staff','<label>Slot <input name="slot" type="number" min="1" max="5" required></label><label>Registered student email (blank removes assignment) <input name="email" type="email"></label><button>Save assignment</button>')+notes.map(n=>'<article><h2>'+esc(n.title)+'</h2><pre>'+esc(n.body)+'</pre>'+(n.has_pdf?'<p><a href="/account/admin/staff-document?id='+encodeURIComponent(n.id)+'">Download pending PDF for review</a></p>':'<p>No PDF attached</p>')+form('admin/staff-review','<input type="hidden" name="id" value="'+esc(n.id)+'"><label>Owner price NPR (required to accept) <input type="number" name="price" min="1" max="100000"></label><button name="decision" value="accepted">Accept as draft</button><button name="decision" value="rejected">Reject</button>')+'</article>').join(''));
 }
 if(req.method==='POST'&&route==='/admin/staff'){
 const slot=Number(f.get('slot')),email=(f.get('email')||'').trim().toLowerCase();
 if(!Number.isInteger(slot)||slot<1||slot>5)return html(res,400,'Invalid slot','');
 if(!email){await p.query("WITH changed AS (DELETE FROM staff_slots WHERE slot=$1 RETURNING slot,account_id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $2,'staff-removed',slot::text||':'||account_id::text FROM changed",[slot,user.id]);return html(res,200,'Staff removed','');}
 const a=(await p.query("SELECT id FROM accounts WHERE email=$1 AND role='student'",[email])).rows[0];if(!a)return html(res,404,'Registered student not found','');
 try{await p.query("WITH changed AS (INSERT INTO staff_slots(slot,account_id) VALUES($1,$2) ON CONFLICT(slot) DO UPDATE SET account_id=excluded.account_id,assigned_at=now() RETURNING slot,account_id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $3,'staff-assigned',slot::text||':'||account_id::text FROM changed",[slot,a.id,user.id]);}catch(e){if(e.code==='23505')return html(res,409,'Account already assigned','');throw e;}
 return html(res,200,'Staff assignment saved','<a href="/account/admin/staff">Staff management</a>');
 }
 if(req.method==='GET'&&route==='/staff/document'){
 const n=(await p.query("SELECT id FROM staff_note_submissions WHERE id::text=$1 AND account_id=$2 AND status='pending'",[u.searchParams.get('id'),user.id])).rows[0];if(!n)return html(res,404,'Pending submission unavailable','');
 const nonce=crypto.randomBytes(16).toString('base64');
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});
 return res.end('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h1>Upload pending PDF</h1><p>Maximum 5 MiB.</p><input id="file" type="file" accept="application/pdf"><button id="upload">Upload</button><p id="status"></p><a href="/account/staff">Back</a><script nonce="'+nonce+'">document.getElementById("upload").onclick=async()=>{const f=document.getElementById("file").files[0];if(!f||f.size>5242880)return;try{const r=await fetch(location.pathname+location.search,{method:"POST",headers:{"Content-Type":"application/pdf"},body:f});document.getElementById("status").textContent=r.status===201?"Pending PDF saved":"Upload failed: "+r.status;}catch(e){document.getElementById("status").textContent="Network error";}};</script>');
 }
 if(req.method==='GET'&&route==='/staff'){
 const rows=(await p.query('SELECT id,title,body,status FROM staff_note_submissions WHERE account_id=$1 ORDER BY created_at DESC LIMIT 100',[user.id])).rows;
 const editor=n=>form('staff','<input type="hidden" name="id" value="'+esc(n?.id||'')+'"><label>Title <input name="title" required maxlength="200" value="'+esc(n?.title||'')+'"></label><label>Note <textarea name="body" required rows="12">'+esc(n?.body||'')+'</textarea></label><button>Save pending note</button>');
 return html(res,200,'Staff note portal',editor(null)+rows.map(n=>'<article>'+esc(n.title)+' — '+esc(n.status)+(n.status==='pending'?editor(n)+'<a href="/account/staff/document?id='+encodeURIComponent(n.id)+'">Upload pending PDF</a>':'')+'</article>').join(''));
 }
 if(req.method==='POST'&&route==='/staff'){
 const id=f.get('id'),title=(f.get('title')||'').trim(),body=(f.get('body')||'').trim();
 if(!title||title.length>200||!body||body.length>200000)return html(res,400,'Invalid note','');
 const result=id?await p.query("UPDATE staff_note_submissions SET title=$1,body=$2 WHERE id::text=$3 AND account_id=$4 AND status='pending' RETURNING id",[title,body,id,user.id]):await p.query('INSERT INTO staff_note_submissions(account_id,title,body) VALUES($1,$2,$3) RETURNING id',[user.id,title,body]);
 return html(res,result.rowCount?200:404,result.rowCount?'Pending note saved':'Note unavailable','<a href="/account/staff">Staff portal</a>');
 }
 if(req.method==='POST'&&route==='/admin/staff-review'){
 const decision=f.get('decision'),price=Number(f.get('price'));if(decision==='accepted'&&(!Number.isInteger(price)||price<1||price>100000))return html(res,400,'Explicit owner price required','');if(!['accepted','rejected'].includes(decision))return html(res,400,'Invalid decision','');
 const client=await p.connect();try{await client.query('BEGIN');const n=(await client.query("UPDATE staff_note_submissions SET status=$1 WHERE id::text=$2 AND status='pending' RETURNING id,title,body",[decision,f.get('id')])).rows[0];if(!n){await client.query('ROLLBACK');return html(res,404,'Submission unavailable','');}
 if(decision==='accepted')await client.query("INSERT INTO premium_materials(id,title,body,price_npr,published) VALUES($1,$2,$3,$4,false)",['staff-'+n.id,n.title,n.body,price]);
 if(decision==='accepted')await client.query("INSERT INTO material_documents(material_id,filename,pdf_data) SELECT $1,'staff-note.pdf',pdf_data FROM staff_submission_documents WHERE submission_id=$2",['staff-'+n.id,n.id]);
 await client.query('INSERT INTO owner_activity_log(actor_id,action,target) VALUES($1,$2,$3)',[user.id,'staff-note-'+decision,String(n.id)]);
 await client.query('COMMIT');return html(res,200,'Submission reviewed','<a href="/account/admin/staff">Staff management</a>');}catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }

 if(req.method==='GET'&&route==='/sandbox-reader'){const order=(await p.query("SELECT transaction_uuid FROM sandbox_gateway_orders WHERE account_id=$1 AND package_id='subject' AND status='verified' AND full_refunded_at IS NULL LIMIT 1",[user.id])).rows[0];if(!order)return html(res,403,'Verified sandbox payment required','<a href="/account/">Dashboard</a>');return html(res,200,'Unlocked sandbox sample','<h2>Stacks and queues</h2><p>A stack follows last-in first-out ordering; a queue follows first-in first-out ordering. Push and pop operate on the stack top. Enqueue adds to the queue rear and dequeue removes from the front.</p><p>Example: insert 4 then 7. Stack removal returns 7; queue removal returns 4.</p><p>This original sample is not a commercial course entitlement.</p>');}
 if(req.method==='GET'&&route==='/sandbox-receipt'){
 const o=(await p.query("SELECT o.transaction_uuid,o.gateway_reference,o.amount_npr,o.verified_at,o.package_id,o.full_refunded_at,o.original_amount_npr,o.discount_percent,o.coupon_code,coalesce(m.title,k.title) AS title FROM sandbox_gateway_orders o LEFT JOIN premium_materials m ON m.id=o.material_id LEFT JOIN sandbox_catalog_packages k ON k.id=o.catalog_package_id WHERE o.transaction_uuid=$1 AND o.account_id=$2 AND o.status='verified'",[u.searchParams.get('id'),user.id])).rows[0];
 if(!o)return html(res,404,'Test receipt unavailable','');
 return html(res,200,'Sandbox receipt — not a tax invoice','<p>No real money received.</p><p>Status: '+(o.full_refunded_at?'Fully refunded':'Verified test payment')+'</p>'+(o.full_refunded_at?'<p>Refund confirmed: '+esc(new Date(o.full_refunded_at).toISOString())+'</p>':'')+'<p>Original price: NPR '+esc(o.original_amount_npr??o.amount_npr)+' · Discount: '+esc(o.discount_percent)+'%</p>'+(o.coupon_code?'<p>Coupon: '+esc(o.coupon_code)+'</p>':'')+'<p>Item: '+esc(o.title||o.package_id)+'</p><p>Simulated amount: NPR '+esc(o.amount_npr)+'</p><p>Order: '+esc(o.transaction_uuid)+'</p><p>Gateway reference: '+esc(o.gateway_reference)+'</p><p>Verified: '+esc(new Date(o.verified_at).toISOString())+'</p><a href="/account/gateway-orders">Purchase history</a>');
 }
 if(req.method==='GET'&&route==='/sandbox-library'){
 const rows=(await p.query("SELECT m.id,m.title FROM premium_materials m JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE m.published AND c.enabled AND (EXISTS(SELECT 1 FROM sandbox_free_grants g WHERE g.account_id=$1 AND g.material_id=m.id) OR EXISTS(SELECT 1 FROM sandbox_gateway_orders o WHERE (m.id=o.material_id OR EXISTS(SELECT 1 FROM sandbox_order_items i WHERE i.transaction_uuid=o.transaction_uuid AND i.material_id=m.id)) AND o.account_id=$1 AND o.status='verified' AND o.full_refunded_at IS NULL AND (o.access_duration_days IS NULL OR o.verified_at+o.access_duration_days*interval '1 day'>now()))) ORDER BY m.title",[user.id])).rows;
 return html(res,200,'My purchased test PDFs','<p>Sandbox library — no commercial access.</p>'+(rows.length?rows.map(m=>'<article>'+esc(m.title)+' <a href="/account/sandbox-document?view=inline&amp;id='+encodeURIComponent(m.id)+'">Read now</a></article>').join(''):'<p>No verified test PDFs yet.</p>')+'<a href="/account/">Dashboard</a>');
 }
 if(req.method==='POST'&&route==='/admin/refund-check'){
 if(limited('refund-check:'+user.id))return html(res,429,'Try again later','');
 const o=(await p.query("SELECT * FROM sandbox_gateway_orders WHERE transaction_uuid=$1 AND status='verified'",[f.get('id')])).rows[0];
 if(!o)return html(res,404,'Verified test order unavailable','');
 if(o.full_refunded_at)return html(res,200,'Full refund already recorded','');
 try{
 const q=new URL('https://rc.esewa.com.np/api/epay/transaction/status/');
 q.search=new URLSearchParams({product_code:'EPAYTEST',total_amount:String(o.amount_npr),transaction_uuid:o.transaction_uuid});
 const response=await fetch(q,{signal:AbortSignal.timeout(10000),redirect:'error'});
 if(!response.ok)throw Error('provider unavailable');
 const s=await response.json();
 await p.query('UPDATE sandbox_gateway_orders SET refund_checked_at=now() WHERE transaction_uuid=$1',[o.transaction_uuid]);
 if(s.status!=='FULL_REFUND'||s.product_code!=='EPAYTEST'||s.transaction_uuid!==o.transaction_uuid||Number(String(s.total_amount).replace(/,/g,''))!==o.amount_npr||s.ref_id!==o.gateway_reference)return html(res,409,'Full refund not confirmed','');
 await p.query("WITH changed AS (UPDATE sandbox_gateway_orders SET full_refunded_at=now() WHERE transaction_uuid=$1 AND full_refunded_at IS NULL RETURNING transaction_uuid) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $2,'full-refund-confirmed',transaction_uuid FROM changed",[o.transaction_uuid,user.id]);
 return html(res,200,'Full refund recorded','<p>Access from this test order is revoked.</p>');
 }catch{return html(res,502,'Refund verification unavailable','');}
 }
 if(req.method==='GET'&&route==='/admin/refund-check'){
 const rows=(await p.query("SELECT transaction_uuid,amount_npr,verified_at,refund_checked_at FROM sandbox_gateway_orders WHERE status='verified' AND full_refunded_at IS NULL ORDER BY refund_checked_at ASC NULLS FIRST,verified_at ASC LIMIT 50")).rows;
 return html(res,200,'Verify sandbox full refund','<p>Up to 50 verified orders, prioritizing unchecked and least recently checked transactions. This does not initiate refunds.</p>'+form('admin/refund-check','<label>Transaction ID <input name="id" required></label><button>Verify provider refund</button>')+rows.map(o=>'<article>'+esc(o.transaction_uuid)+' · NPR '+esc(o.amount_npr)+' · '+esc(new Date(o.verified_at).toISOString())+' · Last checked: '+esc(o.refund_checked_at?new Date(o.refund_checked_at).toISOString():'Never')+form('admin/refund-check','<input type="hidden" name="id" value="'+esc(o.transaction_uuid)+'"><button>Check refund status</button>')+'</article>').join('')+'<a href="/account/admin/gateway-orders">Transaction ledger</a>');
 }
 if(req.method==='POST'&&route==='/gateway-reconcile'){
 if(limited('reconcile:'+user.id))return html(res,429,'Try again later','');
 const o=(await p.query('SELECT * FROM sandbox_gateway_orders WHERE transaction_uuid=$1 AND account_id=$2',[f.get('id'),user.id])).rows[0];
 if(!o)return html(res,404,'Test order unavailable','');
 const back='<a href="/account/gateway-orders">Purchase history</a>';
 if(o.status==='verified')return html(res,200,'Already verified',back);
 try{
 const q=new URL('https://rc.esewa.com.np/api/epay/transaction/status/');
 q.search=new URLSearchParams({product_code:'EPAYTEST',total_amount:String(o.amount_npr),transaction_uuid:o.transaction_uuid});
 const response=await fetch(q,{signal:AbortSignal.timeout(10000),redirect:'error'});
 if(!response.ok)throw Error('provider unavailable');
 const s=await response.json();
 if(s.product_code==='EPAYTEST'&&s.transaction_uuid===o.transaction_uuid&&Number(String(s.total_amount).replace(/,/g,''))===o.amount_npr&&['PENDING','AMBIGUOUS','NOT_FOUND','CANCELED','FULL_REFUND','PARTIAL_REFUND'].includes(s.status)){
 return html(res,409,'Provider reports '+s.status,'<p>No new access granted. This observation does not permanently close the order; check again if the provider status changes.</p>'+back);
 }
 if(s.status!=='COMPLETE'||s.product_code!=='EPAYTEST'||s.transaction_uuid!==o.transaction_uuid||Number(String(s.total_amount).replace(/,/g,''))!==o.amount_npr||typeof s.ref_id!=='string'||!s.ref_id.trim()||s.ref_id.length>200)return html(res,409,'Test payment not verified',back);
 const saved=await p.query("UPDATE sandbox_gateway_orders SET status='verified',gateway_reference=$2,verified_at=now() WHERE transaction_uuid=$1 AND status='pending' RETURNING transaction_uuid",[o.transaction_uuid,s.ref_id]);
 if(!saved.rowCount){const existing=(await p.query('SELECT gateway_reference FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[o.transaction_uuid])).rows[0];if(existing?.gateway_reference!==s.ref_id)return html(res,409,'Reference mismatch',back);}
 return html(res,200,'Sandbox payment verified',back);
 }catch{return html(res,502,'Verification unavailable',back);}
 }
 if(req.method==='GET'&&route==='/gateway-orders'){const rows=(await p.query('SELECT package_id,amount_npr,status,created_at,material_id,transaction_uuid,catalog_package_id,full_refunded_at FROM sandbox_gateway_orders WHERE account_id=$1 ORDER BY created_at DESC LIMIT 100',[user.id])).rows;return html(res,200,'My eSewa sandbox transactions','<p>Test transactions only; no real charges or commercial access.</p><p><a href="/account/sandbox-reader">Open sandbox sample after verified subject payment</a></p>'+rows.map(o=>'<article>'+esc(o.package_id)+' — NPR '+o.amount_npr+' — '+esc(o.full_refunded_at?'fully refunded':o.status)+' · '+esc(new Date(o.created_at).toISOString())+(o.status==='pending'?form('gateway-reconcile','<input type="hidden" name="id" value="'+esc(o.transaction_uuid)+'"><button>Check test payment status</button>'):'')+(o.status==='pending'&&(o.material_id||o.catalog_package_id)?' <a href="/checkout/esewa?'+(o.catalog_package_id?'bundle='+encodeURIComponent(o.catalog_package_id):'material='+encodeURIComponent(o.material_id))+'">Start new test checkout</a><p>Check the previous payment status first. A retry creates a separate transaction at the current price.</p>':'')+(o.status==='verified'?' <a href="/account/sandbox-receipt?id='+encodeURIComponent(o.transaction_uuid)+'">Test receipt</a>':'')+(o.material_id&&o.status==='verified'&&!o.full_refunded_at?' <a href="/account/sandbox-document?view=inline&amp;id='+encodeURIComponent(o.material_id)+'">Read test PDF</a>':'')+'</article>').join('')+'<p><a href="/account/">Dashboard</a></p>');}
 if(req.method==='GET'&&route==='/'){const staffAssigned=(await p.query('SELECT 1 FROM staff_slots WHERE account_id=$1',[user.id])).rowCount>0;const materials=(await p.query('SELECT m.id,m.title,m.price_npr,coalesce(c.discount_percent,0) AS discount_percent,coalesce(c.enabled,false) AS sandbox_enabled FROM premium_materials m LEFT JOIN sandbox_material_catalog c ON c.material_id=m.id WHERE m.published ORDER BY m.title')).rows;const orders=(await p.query('SELECT o.status,o.amount_npr,m.title,m.id AS material_id FROM payment_orders o JOIN premium_materials m ON m.id=o.material_id WHERE o.account_id=$1 ORDER BY o.created_at DESC',[user.id])).rows;return html(res,200,'Student dashboard',form('logout','<button>Logout</button>')+'<p><a href="/account/password">Change password</a> · <a href="/account/gateway-orders">My eSewa test transactions</a> · <a href="/account/sandbox-library">My purchased test PDFs</a></p><p><a href="/checkout/esewa?package=subject">Try eSewa sandbox checkout</a> · <a href="/account/packages">Browse study packages</a> · <a href="/account/manual-qr">Study Bag / QR preview</a></p>'+(user.role==='admin'?'<a href="/account/admin">Admin review</a> · <a href="/account/admin/staff">Staff management</a>':'')+(staffAssigned?'<p><a href="/account/staff">Staff note portal</a></p>':'')+'<h2>Materials</h2>'+materials.map(m=>'<article>'+esc(m.title)+' — NPR '+m.price_npr+(m.sandbox_enabled?'<p>Sandbox payable NPR '+Math.max(1,Math.ceil(m.price_npr*(100-m.discount_percent)/100))+(m.discount_percent?' ('+m.discount_percent+'% off)':'')+'</p><form method="POST" action="/checkout/esewa"><input type="hidden" name="material" value="'+esc(m.id)+'"><label>Coupon (optional) <input name="coupon" maxlength="32"></label><button>eSewa test checkout</button></form>':'')+form('order','<input type="hidden" name="material" value="'+esc(m.id)+'"><label>Fictional TEST reference <input name="reference" required></label><button>Submit test order</button>')+'</article>').join('')+'<h2>Purchase history</h2>'+orders.map(o=>'<p>'+esc(o.title)+' — '+esc(o.status)+(o.status==='pending'?' <a href="/account/manual-qr/evidence-upload?id='+encodeURIComponent(o.id)+'">Upload test evidence</a>':'')+(o.status==='approved'?' <a href="/account/read?id='+encodeURIComponent(o.material_id)+'">Read</a>':'')+'</p>').join(''));}
 if(req.method==='POST'&&route==='/manual-qr/cart'){
 const id=f.get('material'),action=f.get('action');
 if(!['add','remove'].includes(action))return html(res,400,'Invalid cart action','');
 const client=await p.connect();try{await client.query('BEGIN');await client.query('SELECT id FROM accounts WHERE id=$1 FOR UPDATE',[user.id]);
 if(action==='remove')await client.query('DELETE FROM manual_test_cart WHERE account_id=$1 AND material_id=$2',[user.id,id]);
 else {const count=(await client.query('SELECT count(*)::int AS n FROM manual_test_cart WHERE account_id=$1',[user.id])).rows[0].n;if(count>=50){await client.query('ROLLBACK');return html(res,409,'Study Bag limit reached','');}await client.query('INSERT INTO manual_test_cart(account_id,material_id) SELECT $1,m.id FROM premium_materials m JOIN material_documents d ON d.material_id=m.id WHERE m.id=$2 AND m.published ON CONFLICT DO NOTHING',[user.id,id]);}
 await client.query('COMMIT');return html(res,200,'Study Bag updated','<a href="/account/manual-qr">Return to Study Bag</a>');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }
 if(req.method==='POST'&&route==='/manual-qr/submit'){
 if(limited('manual-qr:'+user.id))return html(res,429,'Try later','');
 const ref=(f.get('reference')||'').toUpperCase();if(!/^TEST-[A-Z0-9]{6,40}$/.test(ref))return html(res,400,'Fictional reference required','');
 const c=await p.connect();try{await c.query('BEGIN');await c.query('SELECT id FROM accounts WHERE id=$1 FOR UPDATE',[user.id]);
 const settings=(await c.query('SELECT expiry_minutes,evidence_required FROM manual_qr_test_settings WHERE id=1 FOR SHARE')).rows[0];
 
 const rows=(await c.query('SELECT m.id,m.title,m.price_npr FROM manual_test_cart b JOIN premium_materials m ON m.id=b.material_id JOIN material_documents d ON d.material_id=m.id WHERE b.account_id=$1 AND m.published FOR SHARE OF m,d',[user.id])).rows;
 const count=(await c.query('SELECT count(*)::int AS n FROM manual_test_cart WHERE account_id=$1',[user.id])).rows[0].n;
 if(!rows.length||rows.length!==count){await c.query('ROLLBACK');return html(res,409,'Empty or unavailable cart','');}
 const total=rows.reduce((a,m)=>a+m.price_npr,0);
 if(String(total)!==f.get('expected_total')){await c.query('ROLLBACK');return html(res,409,'Price changed; review Study Bag','<a href="/account/manual-qr">Study Bag</a>');}
 const o=(await c.query('INSERT INTO manual_qr_test_orders(account_id,amount_npr,reference,expires_at,evidence_required) VALUES($1,$2,$3,now()+$4::int*interval \'1 minute\',$5) ON CONFLICT(reference) DO NOTHING RETURNING id',[user.id,total,ref,settings?.expiry_minutes||30,settings?.evidence_required??false])).rows[0];
 if(!o){await c.query('ROLLBACK');return html(res,409,'Duplicate test reference','');}
 for(const m of rows)await c.query('INSERT INTO manual_qr_test_items(order_id,material_id,title,price_npr) VALUES($1,$2,$3,$4)',[o.id,m.id,m.title,m.price_npr]);
 await c.query('DELETE FROM manual_test_cart WHERE account_id=$1',[user.id]);await c.query('COMMIT');return html(res,201,'Test order submitted','<p>Order '+esc(ref)+' · Test total NPR '+esc(total)+'</p><p><a href="/account/manual-qr/evidence-upload?id='+encodeURIComponent(o.id)+'">Upload test evidence</a></p><a href="/account/manual-qr/orders">My test orders</a>');
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 if(req.method==='GET'&&route==='/manual-qr/receipt'){
 const o=(await p.query("SELECT id,reference,amount_npr,reviewed_at FROM manual_qr_test_orders WHERE id::text=$1 AND account_id=$2 AND status='approved'",[u.searchParams.get('id'),user.id])).rows[0];
 if(!o)return html(res,404,'Test receipt unavailable','');
 const items=(await p.query('SELECT title,price_npr FROM manual_qr_test_items WHERE order_id=$1 ORDER BY material_id',[o.id])).rows;
 return html(res,200,'Fictional payment receipt','<p>Simulation only — not proof of payment or commercial purchase.</p><p>Order '+esc(o.id)+' · '+esc(o.reference)+' · '+esc(new Date(o.reviewed_at).toISOString())+'</p>'+items.map(i=>'<article>'+esc(i.title)+' — NPR '+esc(i.price_npr)+'</article>').join('')+'<h2>Test total NPR '+esc(o.amount_npr)+'</h2><a href="/account/manual-qr/orders">My test orders</a>');
 }
 if(req.method==='GET'&&route==='/manual-qr/evidence-upload'){
 const id=u.searchParams.get('id')||'';
 const order=(await p.query("SELECT reference,amount_npr FROM manual_qr_test_orders WHERE id::text=$1 AND account_id=$2 AND status='pending' AND (expires_at IS NULL OR expires_at>now())",[id,user.id])).rows[0];
 if(!order)return html(res,404,'Pending order unavailable','');
 return html(res,200,'Upload fictional test evidence',qrUI.evidence(order,'<label for="evidencefile">Fictional payment screenshot</label><input id="evidencefile" type="file" accept="image/png,image/jpeg,image/webp"><p id="evidencefilename">Choose a test PNG, JPG or WebP, not a real transaction.</p><button id="evidencesend" data-order="'+esc(id)+'">Upload</button><p id="evidencestatus" class="qr-confirmation" role="status" aria-live="polite"></p><script>const file=document.getElementById("evidencefile"),send=document.getElementById("evidencesend"),status=document.getElementById("evidencestatus");file.onchange=()=>{document.getElementById("evidencefilename").textContent=file.files[0]?file.files[0].name:"No file selected";status.textContent="";};send.onclick=async()=>{const f=file.files[0];if(!f){status.textContent="Choose a fictional screenshot first.";return;}send.disabled=true;status.textContent="Uploading…";try{const r=await fetch("/account/manual-qr/evidence?id="+encodeURIComponent(send.dataset.order),{method:"POST",headers:{"Content-Type":f.type},body:f});status.textContent=r.ok?"Saved":"Upload failed ("+r.status+")";}catch{status.textContent="Upload interrupted. Please try again.";}finally{send.disabled=false;}};</script><p><a href="/account/manual-qr/orders">My orders</a> · <a href="/account/manual-qr">Study Bag</a></p>'),true);
 }
 if(req.method==='GET'&&route==='/manual-qr/orders'){
 const rows=(await p.query("SELECT o.id,o.amount_npr,CASE WHEN o.status='pending' AND o.expires_at<=now() THEN 'expired' ELSE o.status END AS status,o.reference,i.title,i.price_npr,i.material_id FROM manual_qr_test_orders o JOIN manual_qr_test_items i ON i.order_id=o.id WHERE o.account_id=$1 ORDER BY o.created_at DESC LIMIT 500",[user.id])).rows;
 return html(res,200,'My manual QR test orders',rows.map(o=>'<article>'+esc(o.reference)+' · '+esc(o.title)+' · NPR '+o.price_npr+' · '+esc(o.status)+(o.status==='pending'?' <a href="/account/manual-qr/evidence-upload?id='+encodeURIComponent(o.id)+'">Upload test evidence</a>':'')+(o.status==='approved'?' <a href="/account/manual-qr/document?id='+encodeURIComponent(o.material_id)+'">Test PDF</a> · <a href="/account/manual-qr/receipt?id='+encodeURIComponent(o.id)+'">Test receipt</a>':'')+'</article>').join('')+'<a href="/account/manual-qr">Study Bag</a>');
 }
 if(req.method==='GET'&&route==='/manual-qr/document'){
 const r=await p.query("SELECT d.pdf_data FROM material_documents d JOIN premium_materials m ON m.id=d.material_id WHERE m.published AND d.material_id=$1 AND EXISTS(SELECT 1 FROM manual_qr_test_items i JOIN manual_qr_test_orders o ON o.id=i.order_id WHERE i.material_id=d.material_id AND o.account_id=$2 AND o.status='approved')",[u.searchParams.get('id'),user.id]);
 if(!r.rowCount)return html(res,403,'Test document unavailable','');
 res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="test-material.pdf"','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(r.rows[0].pdf_data);
 }
 if(req.method==='POST'&&route==='/admin/evidence-purge'){
 const r=await p.query("WITH removed AS (DELETE FROM manual_qr_test_evidence e USING manual_qr_test_orders o WHERE o.id=e.order_id AND e.created_at<now()-interval '30 days' AND (o.status<>'pending' OR o.expires_at<=now()) RETURNING e.order_id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $1,'test-evidence-purged',order_id::text FROM removed RETURNING id",[user.id]);
 return html(res,200,'Evidence retention cleanup','<p>Removed '+r.rowCount+' expired or reviewed test evidence images older than 30 days.</p><a href="/account/admin/manual-qr">Review orders</a>');
 }
 if(req.method==='GET'&&route==='/admin/revenue-export'){
 const rows=(await p.query('SELECT reference,amount_npr,status,settled_at,refunded_at FROM commercial_transactions ORDER BY settled_at DESC LIMIT 10000')).rows;
 const cell=v=>{let x=v==null?'':v instanceof Date?v.toISOString():String(v);if(/^[=+@\-\t\r\n]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"';};
 const csv=['reference,amount_npr,status,settled_at,refunded_at',...rows.map(r=>[r.reference,r.amount_npr,r.status,r.settled_at,r.refunded_at].map(cell).join(','))].join('\r\n');
 res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="commercial-revenue.csv"','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'});return res.end(csv);
 }
 if(req.method==='GET'&&route==='/admin/revenue'){
 const totals=(await p.query("SELECT COALESCE(sum(amount_npr),0) AS gross,COALESCE(sum(amount_npr) FILTER(WHERE status='refunded'),0) AS refunds,COALESCE(sum(amount_npr) FILTER(WHERE status='settled'),0) AS net,count(*) AS orders FROM commercial_transactions")).rows[0];
 const rows=(await p.query('SELECT t.reference,t.amount_npr,t.status,t.settled_at,a.email FROM commercial_transactions t JOIN accounts a ON a.id=t.account_id ORDER BY t.settled_at DESC LIMIT 100')).rows;
 return html(res,200,'Commercial revenue','<p>Commercial collection remains disabled. Test and sandbox payments are excluded.</p><article>Gross NPR '+esc(totals.gross)+' · Refunds NPR '+esc(totals.refunds)+' · Net NPR '+esc(totals.net)+' · Transactions '+esc(totals.orders)+'</article>'+rows.map(r=>'<article>'+esc(r.reference)+' · '+esc(r.email)+' · NPR '+esc(r.amount_npr)+' · '+esc(r.status)+'</article>').join('')+'<a href="/account/admin/revenue-export">Export commercial CSV (latest 10,000)</a> · <a href="/account/admin/commercial-entitlements">Commercial entitlements</a> · <a href="/account/admin">Owner Studio</a>');
 }
 if(req.method==='POST'&&route==='/admin/commercial-revoke'){
 const tx=String(f.get('transaction_id')||''),material=String(f.get('material_id')||'');
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tx)||!material||material.length>200)return html(res,400,'Invalid entitlement','');
 const r=await p.query("WITH changed AS (UPDATE commercial_entitlements SET revoked_at=now() WHERE transaction_id=$1 AND material_id=$2 AND revoked_at IS NULL RETURNING transaction_id,material_id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $3,'commercial-entitlement-revoked',transaction_id::text||':'||material_id FROM changed RETURNING target",[tx,material,user.id]);
 return html(res,r.rowCount?200:404,r.rowCount?'Commercial entitlement revoked':'No active entitlement found','<a href="/account/admin/commercial-entitlements">Return to entitlements</a>');
 }
 if(req.method==='GET'&&route==='/admin/commercial-entitlements'){
 const rows=(await p.query('SELECT a.email,i.title,t.reference,t.status,e.revoked_at,e.transaction_id,e.material_id FROM commercial_entitlements e JOIN commercial_transaction_items i ON i.transaction_id=e.transaction_id AND i.material_id=e.material_id JOIN commercial_transactions t ON t.id=e.transaction_id JOIN accounts a ON a.id=t.account_id ORDER BY e.granted_at DESC LIMIT 100')).rows;
 return html(res,200,'Commercial entitlements','<p>Commercial grants remain disabled. Owners may revoke existing commercial access records.</p>'+rows.map(r=>'<article>'+esc(r.email)+' · '+esc(r.title)+' · '+esc(r.reference)+' · '+(r.revoked_at||r.status!=='settled'?'Inactive':'Active')+(!r.revoked_at&&r.status==='settled'?form('admin/commercial-revoke','<input type="hidden" name="transaction_id" value="'+esc(r.transaction_id)+'"><input type="hidden" name="material_id" value="'+esc(r.material_id)+'"><button>Revoke commercial access</button>'):'')+'</article>').join('')+'<a href="/account/admin/revenue">Revenue</a>');
 }
 if(req.method==='GET'&&route==='/admin/manual-qr'){
 const rows=(await p.query('SELECT o.id,o.reference,o.amount_npr,o.status,a.email FROM manual_qr_test_orders o JOIN accounts a ON a.id=o.account_id ORDER BY o.created_at DESC LIMIT 100')).rows;
 return html(res,200,'Manual QR test review',form('admin/evidence-purge','<button>Remove eligible test evidence older than 30 days</button>')+rows.map(o=>'<article>'+esc(o.email)+' · '+esc(o.reference)+' · NPR '+esc(o.amount_npr)+' · '+esc(o.status)+' <a href="/account/manual-qr/evidence?id='+encodeURIComponent(o.id)+'">View evidence</a>'+(o.status==='pending'?form('admin/manual-qr','<input type="hidden" name="id" value="'+esc(o.id)+'"><button name="decision" value="approved">Approve simulation</button><button name="decision" value="rejected">Reject simulation</button>'):'')+'</article>').join(''));
 }
 if(req.method==='POST'&&route==='/admin/manual-qr'){
 const decision=f.get('decision');if(!['approved','rejected'].includes(decision))return html(res,400,'Invalid decision','');
 const r=await p.query("WITH changed AS (UPDATE manual_qr_test_orders SET status=$1,reviewed_by=$2,reviewed_at=now() WHERE id::text=$3 AND status='pending' AND ($1='rejected' OR expires_at IS NULL OR expires_at>now()) AND ($1='rejected' OR NOT COALESCE(manual_qr_test_orders.evidence_required,(SELECT evidence_required FROM manual_qr_test_settings WHERE id=1),false) OR EXISTS(SELECT 1 FROM manual_qr_test_evidence e WHERE e.order_id=manual_qr_test_orders.id)) RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $2,'manual-test-'||$1,id::text FROM changed RETURNING id",[decision,user.id,f.get('id')]);
 return html(res,r.rowCount?200:409,r.rowCount?'Test review saved':'Already reviewed or missing','<a href="/account/admin/orders?mode=test">Return to Orders &amp; eSewa dashboard</a> · <a href="/account/admin/manual-qr">Legacy review</a>');
 }
 // Commercial routes are exercised only in isolated test environments until release.
 if(route.startsWith('/commercial/')||route==='/admin/commercial-approve'){
 if(process.env.NODE_ENV!=='test'||process.env.BROWSER_TEST!=='1')return html(res,503,'Commercial checkout unavailable','No payment is requested.');
 const commercial=require('./manual-commercial.cjs');
 if(req.method==='GET'&&route==='/commercial/qr'){
 // Never expose the owner's payable QR in a simulation.
 res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});
 return res.end('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180"><rect width="240" height="180" rx="12" fill="#fff"/><rect x="12" y="12" width="216" height="156" rx="8" fill="#eef2f7" stroke="#64748b" stroke-dasharray="5 5"/><text x="120" y="80" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#172554">TEST QR</text><text x="120" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#172554">Not payable</text></svg>');
 }
 if(req.method==='GET'&&route==='/commercial/checkout'){
 const materials=(await p.query('SELECT m.id,m.title,m.price_npr FROM premium_materials m JOIN material_documents d ON d.material_id=m.id WHERE m.published ORDER BY m.title LIMIT 200')).rows;
 return html(res,200,'Commercial checkout — isolated test','<article><h2>Manual payment simulation</h2><img src="/account/commercial/qr" width="240" height="180" alt="Non-payable test QR placeholder" style="max-width:100%;height:auto"><p>Do not transfer money. Use fictional evidence.</p></article>'+form('commercial/submit',materials.map(m=>'<article><label><input type="checkbox" name="material" value="'+esc(m.id)+'" data-price="'+esc(m.price_npr)+'"> '+esc(m.title)+' — NPR '+esc(m.price_npr)+'</label></article>').join('')+'<label>Total NPR <input id="total" name="expected_total" readonly value="0"></label><label>Fictional commercial reference <input name="reference" required minlength="6" maxlength="100"></label><button>Submit simulated order</button>')+'<script>document.querySelectorAll("[data-price]").forEach(e=>e.addEventListener("change",()=>{document.getElementById("total").value=Array.from(document.querySelectorAll("[data-price]:checked")).reduce((s,x)=>s+Number(x.dataset.price),0)}));</script>',true);
 }
 if(req.method==='GET'&&route==='/commercial/orders'){
 const rows=(await p.query('SELECT id,reference,amount_npr,status FROM manual_commercial_orders WHERE account_id=$1 ORDER BY created_at DESC LIMIT 100',[user.id])).rows;
 return html(res,200,'My simulated commercial orders',rows.map(o=>'<article>'+esc(o.reference)+' · NPR '+esc(o.amount_npr)+' · '+esc(o.status)+(o.status==='pending'?' <a href="/account/commercial/upload?id='+encodeURIComponent(o.id)+'">Upload evidence</a>':o.status==='approved'?' <a href="/account/commercial/receipt?id='+encodeURIComponent(o.id)+'">Receipt and PDFs</a>':'')+'</article>').join('')+'<a href="/account/commercial/checkout">Checkout</a>');
 }
 if(req.method==='GET'&&route==='/commercial/receipt'){
 const o=(await p.query("SELECT id,reference,amount_npr,reviewed_at,transaction_id FROM manual_commercial_orders WHERE id::text=$1 AND account_id=$2 AND status='approved'",[u.searchParams.get('id'),user.id])).rows[0];
 if(!o)return html(res,404,'Receipt unavailable','');
 const items=(await p.query('SELECT i.material_id,i.title,i.price_npr,e.revoked_at,t.status FROM commercial_transaction_items i JOIN commercial_entitlements e USING(transaction_id,material_id) JOIN commercial_transactions t ON t.id=i.transaction_id WHERE i.transaction_id=$1',[o.transaction_id])).rows;
 return html(res,200,'Simulated commercial receipt','<p>Not proof of real payment.</p><p>'+esc(o.reference)+' · NPR '+esc(o.amount_npr)+'</p>'+items.map(i=>'<article>'+esc(i.title)+' · NPR '+esc(i.price_npr)+(i.revoked_at||i.status!=='settled'?' · Access inactive':' <a href="/account/commercial/document?id='+encodeURIComponent(i.material_id)+'">Download PDF</a>')+'</article>').join('')+'<a href="/account/commercial/orders">My orders</a>');
 }
 if(req.method==='GET'&&route==='/commercial/upload'){
 const id=u.searchParams.get('id');
 if(!(await p.query("SELECT 1 FROM manual_commercial_orders WHERE id::text=$1 AND account_id=$2 AND status='pending'",[id,user.id])).rowCount)return html(res,404,'Pending order unavailable','');
 return html(res,200,'Upload simulated payment evidence','<input id="file" type="file" accept="image/png,image/jpeg,image/webp"><button id="send">Upload screenshot</button><p id="status" role="status"></p><script>document.getElementById("send").onclick=async()=>{const f=document.getElementById("file").files[0];if(!f)return;const r=await fetch("/account/commercial/evidence"+location.search,{method:"POST",headers:{"Content-Type":f.type},body:f});document.getElementById("status").textContent=r.ok?"Saved":"Upload failed";};</script><a href="/account/commercial/orders">My orders</a>',true);
 }
 if(req.method==='POST'&&route==='/commercial/submit'){
 if(limited('commercial:'+user.id))return html(res,429,'Try later','');
 const id=await commercial.submit(p,{accountId:user.id,reference:(f.get('reference')||'').trim().toUpperCase(),materialIds:f.getAll('material'),expectedTotal:f.get('expected_total')});
 return html(res,id?201:409,id?'Test commercial order saved':'Order invalid or duplicate',id?'<p>Order '+esc(id)+'</p><a href="/account/commercial/upload?id='+encodeURIComponent(id)+'">Upload evidence</a>':'');
 }
 if(req.method==='POST'&&route==='/admin/commercial-approve'){
 const ok=await commercial.review(p,{id:f.get('id'),actor:user.id,decision:f.get('decision')});
 return html(res,ok?200:409,ok?'Review saved':'Review unavailable','');
 }
 if(req.method==='GET'&&route==='/commercial/document'){
 const d=await commercial.document(p,user.id,u.searchParams.get('id'));
 if(!d)return html(res,403,'Document unavailable','');
 res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="study-material.pdf"','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(d.pdf_data);
 }
 return html(res,404,'Not found','');
 }
 if(req.method==='GET'&&route==='/commercial-preview'){
 const materials=(await p.query('SELECT m.id,m.title,m.price_npr FROM premium_materials m JOIN material_documents d ON d.material_id=m.id WHERE m.published ORDER BY m.title LIMIT 200')).rows;
 return html(res,200,'StudySewa — premium checkout preview','<p>Commercial checkout is not active. Do not transfer money.</p><h2>Select your study materials</h2>'+materials.map(m=>'<article><strong>'+esc(m.title)+'</strong><p>NPR '+esc(m.price_npr)+'</p><label><input type="checkbox" disabled> Select material (preview)</label></article>').join('')+'<h2>Payment and verification</h2><article>1. Select materials<br>2. Scan the configured payment QR<br>3. Submit transaction reference and screenshot<br>4. Wait for owner verification<br>5. Read or download approved PDFs</article><button disabled>Checkout unavailable</button><p><a href="/account/">Dashboard</a></p>');
 }
 if(req.method==='GET'&&route==='/admin/commercial-review'){
 const rows=(await p.query('SELECT o.id,o.reference,o.amount_npr,o.status,o.created_at,a.email,EXISTS(SELECT 1 FROM manual_commercial_evidence e WHERE e.order_id=o.id) AS has_evidence FROM manual_commercial_orders o JOIN accounts a ON a.id=o.account_id ORDER BY o.created_at DESC LIMIT 100')).rows;
 return html(res,200,'Commercial payment review — preview','<p>Commercial collection is disabled. Review controls are available only in isolated tests.</p>'+ (rows.length?rows.map(o=>'<article><strong>'+esc(o.reference)+'</strong><p>'+esc(o.email)+' · NPR '+esc(o.amount_npr)+' · '+esc(o.status)+'</p><p>Evidence: '+(o.has_evidence?'Received':'Not received')+'</p>'+((process.env.NODE_ENV==='test'&&process.env.BROWSER_TEST==='1'&&o.status==='pending')?(o.has_evidence?'<a href="/account/commercial/evidence?id='+encodeURIComponent(o.id)+'">View evidence</a>':'')+form('admin/commercial-approve','<input type="hidden" name="id" value="'+esc(o.id)+'"><button name="decision" value="approved" '+(o.has_evidence?'':'disabled')+'>Approve simulated payment</button><button name="decision" value="rejected">Reject</button>'):'')+'</article>').join(''):'<article>No commercial orders yet.</article>')+'<a href="/account/admin/revenue">Revenue dashboard</a> · <a href="/account/admin">Owner Studio</a>');
 }
 if(req.method==='GET'&&route==='/manual-qr'){
 const materials=(await p.query('SELECT m.id,m.title,m.price_npr,EXISTS(SELECT 1 FROM manual_test_cart c WHERE c.account_id=$1 AND c.material_id=m.id) AS in_cart FROM premium_materials m JOIN material_documents d ON d.material_id=m.id WHERE m.published ORDER BY m.title',[user.id])).rows;
 const bag=materials.filter(m=>m.in_cart),total=bag.reduce((a,m)=>a+m.price_npr,0);
 return html(res,200,'Study Bag — manual QR test','<p>TEST ONLY. No real QR or money transfer. <a href="/account/commercial-preview">Preview commercial checkout</a></p><h2>'+bag.length+' items — NPR '+total+'</h2>'+materials.map(m=>'<article>'+esc(m.title)+' — NPR '+m.price_npr+form('manual-qr/cart','<input type="hidden" name="material" value="'+esc(m.id)+'"><button name="action" value="'+(m.in_cart?'remove':'add')+'">'+(m.in_cart?'Remove':'Add to Study Bag')+'</button>')+'</article>').join('')+(bag.length?qrUI.card(bag,total,qrUI.nextReference(),form):'')+'<p><a href="/account/manual-qr/orders">My test orders</a></p><a href="/account/">Dashboard</a>');
 }
 if(req.method==='POST'&&route==='/order'){if(limited('order:'+user.id))return html(res,429,'Try later','');const ref=(f.get('reference')||'').toUpperCase();if(!/^TEST-[A-Z0-9]{6,40}$/.test(ref))return html(res,400,'Fictional reference required','');const r=await p.query("INSERT INTO payment_orders(account_id,material_id,amount_npr,reference) SELECT $1,id,price_npr,$3 FROM premium_materials WHERE id=$2 AND published ON CONFLICT(reference) DO NOTHING RETURNING id",[user.id,f.get('material'),ref]);return html(res,r.rowCount?201:409,r.rowCount?'Test order saved':'Invalid or duplicate order','<a href="/account/">Dashboard</a>');}
 if(req.method==='GET'&&(route==='/document'||route==='/sandbox-document')){
 const result=await p.query(route==='/sandbox-document'?"SELECT d.pdf_data FROM material_documents d JOIN sandbox_material_catalog c ON c.material_id=d.material_id JOIN premium_materials m ON m.id=d.material_id WHERE d.material_id=$1 AND c.enabled AND m.published AND (EXISTS(SELECT 1 FROM sandbox_free_grants g WHERE g.account_id=$2 AND g.material_id=d.material_id) OR EXISTS(SELECT 1 FROM sandbox_gateway_orders o WHERE (o.material_id=d.material_id OR EXISTS(SELECT 1 FROM sandbox_order_items i WHERE i.transaction_uuid=o.transaction_uuid AND i.material_id=d.material_id)) AND o.account_id=$2 AND o.status='verified' AND o.full_refunded_at IS NULL AND (o.access_duration_days IS NULL OR o.verified_at+o.access_duration_days*interval '1 day'>now())))":'SELECT d.pdf_data FROM material_documents d JOIN entitlements e ON e.material_id=d.material_id WHERE d.material_id=$1 AND e.account_id=$2',[u.searchParams.get('id'),user.id]);
 if(!result.rowCount)return html(res,403,'Document unavailable','');
 const bytes=result.rows[0].pdf_data;
 res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':(u.searchParams.get('view')==='inline'?'inline':'attachment')+'; filename="study-material.pdf"','Content-Length':bytes.length,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});
 return res.end(bytes);
 }
 if(req.method==='GET'&&route==='/read'){const r=await p.query('SELECT m.title,m.body,m.id,EXISTS(SELECT 1 FROM material_documents d WHERE d.material_id=m.id) AS has_pdf FROM premium_materials m JOIN entitlements e ON e.material_id=m.id WHERE m.id=$1 AND e.account_id=$2',[u.searchParams.get('id'),user.id]);return r.rowCount?html(res,200,r.rows[0].title,'<article style="white-space:pre-wrap">'+esc(r.rows[0].body)+'</article>'+(r.rows[0].has_pdf?'<p><a href="/account/document?id='+encodeURIComponent(r.rows[0].id)+'">Download PDF</a> · <a href="/account/document?view=inline&amp;id='+encodeURIComponent(r.rows[0].id)+'">Read PDF in browser</a></p>':'')):html(res,403,'Purchase required','');}
 if(req.method==='GET'&&route==='/admin/document'){
 const id=u.searchParams.get('id')||'';
 const m=(await p.query('SELECT id,title,published FROM premium_materials WHERE id=$1',[id])).rows[0];
 if(!m||m.published)return html(res,409,'Unpublished draft required','');
 const nonce=crypto.randomBytes(18).toString('base64');
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'"});
 return res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Upload draft PDF</title><h1>Upload PDF: '+esc(m.title)+'</h1><p>Original study material only. Maximum 5 MiB. Existing files cannot be overwritten.</p><input id="file" type="file" accept="application/pdf"><button id="upload">Upload PDF</button><p id="status" role="status"></p><a href="/account/admin/materials">Back to materials</a><script nonce="'+nonce+'">document.getElementById("upload").addEventListener("click",async()=>{const f=document.getElementById("file").files[0],s=document.getElementById("status"),b=document.getElementById("upload");if(!f||f.size>5242880){s.textContent="Select a PDF under 5 MiB.";return;}b.disabled=true;try{const r=await fetch(location.pathname+location.search,{method:"POST",headers:{"Content-Type":"application/pdf"},body:f});s.textContent=r.status===201?"Draft PDF saved.":"Upload failed ("+r.status+").";}catch(e){s.textContent="Network error. Try again.";}finally{b.disabled=false;}});</script></html>');
 }
 if(req.method==='GET'&&route==='/admin/material-content'){
 const id=u.searchParams.get('id');const m=id?(await p.query('SELECT id,title,body FROM premium_materials WHERE id=$1',[id])).rows[0]:null;
 if(id&&!m)return html(res,404,'Material not found','');
 return html(res,200,m?'Edit draft content':'Create draft material',form('admin/material-content','<label>Material ID <input name="id" required maxlength="100" value="'+esc(m?.id||'')+'" '+(m?'readonly':'')+'></label><label>Title <input name="title" required maxlength="200" value="'+esc(m?.title||'')+'"></label><label>Original note content <textarea name="body" required rows="24" style="width:100%">'+esc(m?.body||'')+'</textarea></label><input type="hidden" name="mode" value="'+(m?'edit':'create')+'"><button>Save draft</button>'));
 }
 if(req.method==='POST'&&route==='/admin/material-content'){
 const id=f.get('id')||'',title=(f.get('title')||'').trim(),body=(f.get('body')||'').trim(),mode=f.get('mode');
 if(!/^[a-z0-9][a-z0-9-]{0,99}$/.test(id)||!title||title.length>200||body.length<100||Buffer.byteLength(body)>80000||!['create','edit'].includes(mode))return html(res,400,'Invalid material','');
 const r=mode==='create'?await p.query("INSERT INTO premium_materials(id,title,body,price_npr,published) VALUES($1,$2,$3,99,false) ON CONFLICT(id) DO NOTHING RETURNING id",[id,title,body]):await p.query('UPDATE premium_materials SET title=$2,body=$3,published=false WHERE id=$1 AND NOT published AND NOT EXISTS(SELECT 1 FROM payment_orders WHERE material_id=$1) RETURNING id',[id,title,body]);
 return html(res,r.rowCount?200:409,r.rowCount?'Draft saved':'Material conflict: edit only unpublished drafts without orders','<a href="/account/admin/materials">Materials</a>');
 }
 if(req.method==='POST'&&route==='/admin/sandbox-material'){
 const id=f.get('id'),enabled=f.get('enabled');if(!id||!['true','false'].includes(enabled))return html(res,400,'Invalid test setting','');
 const result=await p.query("WITH changed AS (INSERT INTO sandbox_material_catalog(material_id,enabled) SELECT id,$2 FROM premium_materials WHERE id=$1 AND (published OR NOT $2::boolean) ON CONFLICT(material_id) DO UPDATE SET enabled=EXCLUDED.enabled RETURNING material_id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $3,'sandbox-availability',material_id FROM changed RETURNING target",[id,enabled==='true',user.id]);
 return html(res,result.rowCount?200:409,result.rowCount?'Sandbox setting saved':'Published material required','<a href="/account/admin/materials">Materials</a>');
 }
 if(req.method==='GET'&&route==='/packages'){
 const rows=(await p.query('SELECT id,title,kind,price_npr,discount_percent FROM sandbox_catalog_packages WHERE enabled ORDER BY title')).rows;
 return html(res,200,'Sandbox study packages','<p>Test payments only.</p>'+rows.map(m=>'<article>'+esc(m.title)+' — NPR '+Math.max(1,Math.ceil(m.price_npr*(100-m.discount_percent)/100))+(m.discount_percent?' (original NPR '+m.price_npr+', '+m.discount_percent+'% off)':'')+'<form method="POST" action="/checkout/esewa"><input type="hidden" name="bundle" value="'+esc(m.id)+'"><label>Coupon (optional) <input name="coupon" maxlength="32"></label><button>Test checkout</button></form></article>').join('')+'<a href="/account/">Dashboard</a>');
 }
 if(req.method==='GET'&&route==='/admin/packages'){
 const rows=(await p.query('SELECT * FROM sandbox_catalog_packages ORDER BY title')).rows;
 const materials=(await p.query('SELECT m.id,m.title FROM premium_materials m JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE m.published AND c.enabled ORDER BY m.title')).rows;
 return html(res,200,'Manage sandbox packages',rows.map(m=>'<p>'+esc(m.id)+' · '+esc(m.title)+' · NPR '+m.price_npr+' · '+(m.enabled?'Enabled':'Disabled')+'</p>').join('')+form('admin/packages','<label>ID <input name="id" required></label><label>Title <input name="title" required></label><label>Kind <select name="kind"><option>subject</option><option>pyq</option><option>semester</option><option>annual</option></select></label><label>Price NPR <input type="number" name="price" min="1" max="1000000" required></label><label>Enabled <select name="enabled"><option>false</option><option>true</option></select></label><fieldset><legend>Package materials (select all intended items)</legend>'+materials.map(m=>'<label><input type="checkbox" name="material" value="'+esc(m.id)+'">'+esc(m.title)+'</label>').join('')+'</fieldset><button>Save or replace package</button>')+'<a href="/account/admin/materials">Materials</a>');
 }
 if(req.method==='POST'&&route==='/admin/packages'){
 const id=f.get('id')||'',title=(f.get('title')||'').trim(),kind=f.get('kind'),price=Number(f.get('price')),enabled=f.get('enabled'),items=[...new Set(f.getAll('material'))];
 if(!/^[a-z0-9-]{1,80}$/.test(id)||!title||title.length>200||!['subject','pyq','semester','annual'].includes(kind)||!Number.isSafeInteger(price)||price<1||price>1000000||!['true','false'].includes(enabled)||items.length>100||(enabled==='true'&&!items.length))return html(res,400,'Invalid package','');
 const client=await p.connect();
 try{await client.query('BEGIN');
 await client.query('INSERT INTO sandbox_catalog_packages(id,title,kind,price_npr,enabled) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO UPDATE SET title=excluded.title,kind=excluded.kind,price_npr=excluded.price_npr,enabled=excluded.enabled',[id,title,kind,price,enabled==='true']);
 const valid=(await client.query('SELECT m.id FROM premium_materials m JOIN sandbox_material_catalog c ON c.material_id=m.id JOIN material_documents d ON d.material_id=m.id WHERE m.id=ANY($1::text[]) AND m.published AND c.enabled',[items])).rows;
 if(valid.length!==items.length){await client.query('ROLLBACK');return html(res,400,'Unavailable material','');}
 await client.query('DELETE FROM sandbox_package_materials WHERE package_id=$1',[id]);
 await client.query('INSERT INTO sandbox_package_materials(package_id,material_id) SELECT $1,unnest($2::text[])',[id,items]);
 await client.query('INSERT INTO owner_activity_log(actor_id,action,target) VALUES($1,$2,$3)',[user.id,'package-settings',id]);
 await client.query('COMMIT');return html(res,200,'Package saved','<a href="/account/admin/packages">Packages</a>');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
 }
 if(req.method==='GET'&&route==='/admin/materials'){
 const rows=(await p.query('SELECT m.id,m.title,m.price_npr,m.published,coalesce(c.enabled,false) AS sandbox_enabled FROM premium_materials m LEFT JOIN sandbox_material_catalog c ON c.material_id=m.id ORDER BY m.title LIMIT 500')).rows;
 return html(res,200,'Materials management','<p><a href="/account/admin/material-content">Create draft note</a> · <a href="/account/admin/packages">Manage packages</a> · <a href="/account/admin/discounts">Discounts</a> · <a href="/account/admin/coupons">Coupons</a></p>'+rows.map(m=>'<article>'+esc(m.title)+' — NPR '+m.price_npr+' <a href="/account/admin/material-content?id='+encodeURIComponent(m.id)+'">Edit content</a> <a href="/account/admin/document?id='+encodeURIComponent(m.id)+'">Upload draft PDF</a>'+form('admin/material-settings','<input type="hidden" name="id" value="'+esc(m.id)+'"><label>Price NPR <input type="number" name="price" min="1" max="100000" value="'+m.price_npr+'" required></label><label>Visibility <select name="published"><option value="false"'+(!m.published?' selected':'')+'>Draft</option><option value="true"'+(m.published?' selected':'')+'>Published</option></select></label><button>Save test settings</button>')+form('admin/sandbox-material','<input type="hidden" name="id" value="'+esc(m.id)+'"><label>Sandbox checkout <select name="enabled"><option value="false"'+(!m.sandbox_enabled?' selected':'')+'>Disabled</option><option value="true"'+(m.sandbox_enabled?' selected':'')+'>Enabled</option></select></label><button>Save sandbox availability</button>')+'</article>').join('')+'<a href="/account/admin">Review dashboard</a>');
 }
 if(req.method==='POST'&&route==='/admin/material-settings'){
 const price=Number(f.get('price')),published=f.get('published'),id=f.get('id');
 if(!id||!Number.isSafeInteger(price)||price<1||price>100000||!['true','false'].includes(published))return html(res,400,'Invalid settings','');
 const r=await p.query("WITH changed AS (UPDATE premium_materials SET price_npr=$1,published=$2 WHERE id=$3 RETURNING id) INSERT INTO owner_activity_log(actor_id,action,target) SELECT $4,'material-settings',id FROM changed RETURNING target",[price,published==='true',id,user.id]);
 return html(res,r.rowCount?200:404,r.rowCount?'Settings saved':'Material not found','<a href="/account/admin/materials">Materials</a>');
 }
 if(req.method==='GET'&&route==='/admin/gateway-summary'){
 const rows=(await p.query("SELECT count(*) FILTER (WHERE verified_at>=now()-interval '1 day') AS day_count,coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '1 day'),0) AS day_amount,count(*) FILTER (WHERE verified_at>=now()-interval '7 days') AS week_count,coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '7 days'),0) AS week_amount,count(*) FILTER (WHERE verified_at>=now()-interval '30 days') AS month_count,coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '30 days'),0) AS month_amount FROM sandbox_gateway_orders WHERE status='verified'")).rows[0];
 const refunds=(await p.query("SELECT coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '1 day'),0) AS day_amount,coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '7 days'),0) AS week_amount,coalesce(sum(amount_npr) FILTER (WHERE verified_at>=now()-interval '30 days'),0) AS month_amount FROM sandbox_gateway_orders WHERE status='verified' AND full_refunded_at IS NOT NULL")).rows[0];
 const groups=(await p.query("SELECT package_id,count(*) AS count,sum(amount_npr) AS amount,coalesce(sum(amount_npr) FILTER (WHERE full_refunded_at IS NOT NULL),0) AS refunded FROM sandbox_gateway_orders WHERE status='verified' GROUP BY package_id ORDER BY package_id")).rows;
 return html(res,200,'Owner sandbox payment analytics','<p>Simulated verified payments only. Actual revenue: not measured. Refunds are attributed to the original verification date; partial refunds are not deducted.</p>'+['day','week','month'].map((k,i)=>'<article>Last '+[1,7,30][i]+' days: '+esc(rows[k+'_count'])+' verified orders · NPR '+esc(rows[k+'_amount'])+' gross · NPR '+esc(refunds[k+'_amount'])+' fully refunded · NPR '+esc(BigInt(rows[k+'_amount'])-BigInt(refunds[k+'_amount']))+' retained</article>').join('')+'<h2>By package</h2>'+groups.map(g=>'<p>'+esc(g.package_id)+' · '+esc(g.count)+' orders · NPR '+esc(g.amount)+' gross · NPR '+esc(g.refunded)+' refunded · NPR '+esc(BigInt(g.amount)-BigInt(g.refunded))+' retained</p>').join('')+'<a href="/account/admin/gateway-orders">Transaction ledger</a>');
 }
 if(req.method==='GET'&&route==='/admin/gateway-export'){
 const rows=(await p.query("SELECT transaction_uuid,package_id,amount_npr,status,gateway_reference,created_at,verified_at,full_refunded_at,original_amount_npr,discount_percent FROM sandbox_gateway_orders ORDER BY created_at DESC LIMIT 10000")).rows;
 const cell=v=>{let s=v==null?'':v instanceof Date?v.toISOString():String(v);if(/^[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const keys=['transaction_uuid','package_id','amount_npr','status','gateway_reference','created_at','verified_at','full_refunded_at','original_amount_npr','discount_percent'];
 res.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="sandbox-transactions.csv"','Cache-Control':'no-store'});
 return res.end(keys.join(',')+'\r\n'+rows.map(o=>keys.map(k=>cell(o[k])).join(',')).join('\r\n'));
 }
 if(req.method==='GET'&&route==='/admin/gateway-orders'){const status=u.searchParams.get('status')||'',q=(u.searchParams.get('q')||'').slice(0,120);if(!['','pending','verified'].includes(status))return html(res,400,'Invalid status','');const rows=(await p.query("SELECT o.transaction_uuid,o.gateway_reference,o.package_id,o.amount_npr,o.status,o.created_at,o.full_refunded_at,a.email FROM sandbox_gateway_orders o LEFT JOIN accounts a ON a.id=o.account_id WHERE ($1='' OR o.status=$1) AND ($2='' OR strpos(lower(o.transaction_uuid),lower($2))>0 OR strpos(lower(coalesce(o.gateway_reference,'')),lower($2))>0 OR strpos(lower(coalesce(a.email,'')),lower($2))>0) ORDER BY o.created_at DESC LIMIT 100",[status,q])).rows;const totals=(await p.query("SELECT status,count(*) AS count,coalesce(sum(amount_npr),0) AS total FROM sandbox_gateway_orders GROUP BY status")).rows;return html(res,200,'Administrator eSewa sandbox ledger','<p>Simulated amounts only. Not revenue or actual payments.</p><p><a href="/account/admin/gateway-summary">Payment analytics</a> · <a href="/account/admin/gateway-export">Export sandbox CSV (latest 10,000)</a> · <a href="/account/admin/refund-check">Verify full refund</a></p><form method="GET"><label>Search email or reference <input name="q" maxlength="120" value="'+esc(q)+'"></label><label>Status <select name="status">'+['','pending','verified'].map(v=>'<option value="'+v+'"'+(v===status?' selected':'')+'>'+esc(v||'All')+'</option>').join('')+'</select></label><button>Filter</button></form><p>Showing up to 100 matching orders. Totals below cover all orders.</p>'+totals.map(t=>'<p>'+esc(t.status)+': '+esc(t.count)+' orders · NPR '+esc(t.total)+'</p>').join('')+rows.map(o=>'<article>'+esc(o.email||'Anonymous test')+' · '+esc(o.transaction_uuid)+' · '+esc(o.gateway_reference||'No verified reference')+' · '+esc(o.package_id)+' · NPR '+o.amount_npr+' · '+esc(o.full_refunded_at?'fully refunded':o.status)+' · '+esc(new Date(o.created_at).toISOString())+'</article>').join('')+'<a href="/account/admin">Back to review</a>');}
 if(req.method==='GET'&&route==='/admin'){const rows=(await p.query('SELECT o.id,o.reference,o.amount_npr,o.status,a.email FROM payment_orders o JOIN accounts a ON a.id=o.account_id ORDER BY o.created_at DESC LIMIT 100')).rows;return html(res,200,'Administrator test review','<p><strong><a href="/account/admin/orders">Open Owner Studio — Orders &amp; eSewa dashboard</a></strong></p><p><a href="/account/admin/materials">Manage material settings</a> · <a href="/account/admin/gateway-orders">eSewa sandbox ledger</a> · <a href="/account/admin/manual-qr">Manual QR test review</a> · <a href="/account/admin/qr-settings">QR configuration</a> · <a href="/account/admin/revenue">Commercial revenue</a> · <a href="/account/admin/commercial-review">Commercial review preview</a> · <a href="/account/admin/commercial-qr">Commercial QR configuration</a></p>'+rows.map(o=>'<article>'+esc(o.email)+' '+esc(o.reference)+' NPR '+o.amount_npr+' '+esc(o.status)+(o.status==='pending'?form('admin/review','<input type="hidden" name="id" value="'+o.id+'"><button name="decision" value="approved">Approve test</button><button name="decision" value="rejected">Reject test</button>'):'')+'</article>').join(''));}
 if(req.method==='POST'&&route==='/admin/review'){const decision=f.get('decision'),id=f.get('id');if(!['approved','rejected'].includes(decision)||! /^[a-f0-9-]{36}$/.test(id||''))return html(res,400,'Invalid review','');const c=await p.connect();try{await c.query('BEGIN');const r=await c.query("UPDATE payment_orders SET status=$1,reviewed_at=now(),reviewed_by=$2 WHERE id=$3 AND status='pending' RETURNING account_id,material_id,id",[decision,user.id,id]);if(!r.rowCount){await c.query('ROLLBACK');return html(res,409,'Already reviewed or missing','');}const o=r.rows[0];if(decision==='approved')await c.query('INSERT INTO entitlements(account_id,material_id,order_id) VALUES($1,$2,$3) ON CONFLICT(account_id,material_id) DO NOTHING',[o.account_id,o.material_id,o.id]);await c.query('COMMIT');return html(res,200,'Review saved','<a href="/account/admin">Review dashboard</a>');}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
 return html(res,404,'Not found','');
}
module.exports={account};
