const db=require('./database.cjs');
async function main(){
const email=(process.env.BOOTSTRAP_ADMIN_EMAIL||'').trim().toLowerCase();
const password=process.env.BOOTSTRAP_ADMIN_PASSWORD;
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!password||password.length<16)throw Error('Admin credentials required');
await db.migrate();
const hash=await db.hashPassword(password);
const r=await db.getPool().query("INSERT INTO accounts(email,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT(email) DO NOTHING RETURNING id",[email,hash]);
if(!r.rowCount)throw Error('Account already exists; no privilege changes made');
console.log('Administrator created');
}
main().catch(()=>{console.error('Administrator provisioning failed');process.exitCode=1;}).finally(async()=>{if(process.env.DATABASE_URL)await db.getPool().end();});
