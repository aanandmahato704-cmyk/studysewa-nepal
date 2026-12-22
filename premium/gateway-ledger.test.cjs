const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const db=require('./database.cjs');
test('sandbox ledger rejects duplicate references and invalid state',{skip:!process.env.DATABASE_URL},async()=>{
 await db.migrate();
 const pool=db.getPool(),client=await pool.connect();
 const a='subject-'+crypto.randomUUID(),b='subject-'+crypto.randomUUID(),ref='TEST-'+crypto.randomUUID();
 try{
 await client.query('BEGIN');
 await client.query("INSERT INTO sandbox_gateway_orders(transaction_uuid,package_id,amount_npr) VALUES($1,'subject',99),($2,'subject',99)",[a,b]);
 const verify=id=>client.query("UPDATE sandbox_gateway_orders SET status='verified',gateway_reference=$2,verified_at=now() WHERE transaction_uuid=$1 AND status='pending' RETURNING transaction_uuid",[id,ref]);
 assert.equal((await verify(a)).rowCount,1);
 assert.equal((await verify(a)).rowCount,0);
 await client.query('SAVEPOINT duplicate');
 await assert.rejects(verify(b),{code:'23505'});
 await client.query('ROLLBACK TO SAVEPOINT duplicate');
 await client.query('SAVEPOINT invalid');
 await assert.rejects(client.query("UPDATE sandbox_gateway_orders SET status='verified' WHERE transaction_uuid=$1",[b]),{code:'23514'});
 await client.query('ROLLBACK TO SAVEPOINT invalid');
 const r=await client.query('SELECT status,gateway_reference FROM sandbox_gateway_orders WHERE transaction_uuid=$1',[a]);
 assert.deepEqual(r.rows[0],{status:'verified',gateway_reference:ref});
 }finally{await client.query('ROLLBACK');client.release();await pool.end();}
});
