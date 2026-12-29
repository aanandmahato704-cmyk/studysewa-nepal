const crypto=require('node:crypto');
const {promisify}=require('node:util');
const fs=require('node:fs');
const path=require('node:path');
const scrypt=promisify(crypto.scrypt);
async function hashPassword(password){
 if(typeof password!=='string'||password.length<12||Buffer.byteLength(password)>256)throw Error('Invalid password length');
 const salt=crypto.randomBytes(16).toString('hex');
 const hash=await scrypt(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
 return salt+':'+hash.toString('hex');
}
async function verifyPassword(password,stored){
 if(typeof password!=='string'||Buffer.byteLength(password)>256||typeof stored!=='string'||! /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored))return false;
 const [salt,hash]=stored.split(':');
 const actual=await scrypt(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
 return crypto.timingSafeEqual(actual,Buffer.from(hash,'hex'));
}
const sessionToken=()=>crypto.randomBytes(32).toString('hex');
const tokenHash=t=>crypto.createHash('sha256').update(t).digest('hex');
let pool;
function getPool(){
 if(!process.env.DATABASE_URL)throw Error('Database not configured');
 if(!pool){const {Pool}=require('pg');pool=new Pool({connectionString:process.env.DATABASE_URL,max:4,connectionTimeoutMillis:5000,idleTimeoutMillis:10000});pool.on('error',()=>{});}
 return pool;
}
async function migrate(){
 const client=await getPool().connect();
 try{await client.query(fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8'));}
 catch(e){await client.query('ROLLBACK').catch(()=>{});throw e;}
 finally{client.release();}
}
async function health(){await getPool().query('SELECT 1');return true;}
module.exports={hashPassword,verifyPassword,sessionToken,tokenHash,getPool,migrate,health};
