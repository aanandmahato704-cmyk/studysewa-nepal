'use strict';
// Commercial review is separate from fictional orders. Caller must authenticate owner.
async function review(pool, {id, actor, decision}) {
 if(!['approved','rejected'].includes(decision)) return false;
 const c=await pool.connect();
 try {
  await c.query('BEGIN');
  const owner=await c.query("SELECT id FROM accounts WHERE id=$1 AND role='admin' FOR SHARE",[actor]);
  if(!owner.rowCount){await c.query('ROLLBACK');return false;}
  const o=(await c.query("SELECT * FROM manual_commercial_orders WHERE id::text=$1 AND status='pending' FOR UPDATE",[id])).rows[0];
  if(!o){await c.query('ROLLBACK');return false;}
  let tx=null;
  if(decision==='approved'){
   const evidence=await c.query('SELECT 1 FROM manual_commercial_evidence WHERE order_id=$1',[o.id]);
   const items=(await c.query('SELECT material_id,title,price_npr FROM manual_commercial_items WHERE order_id=$1',[o.id])).rows;
   if(!evidence.rowCount||!items.length||items.reduce((s,i)=>s+BigInt(i.price_npr),0n)!==BigInt(o.amount_npr)){await c.query('ROLLBACK');return false;}
   const inserted=await c.query("INSERT INTO commercial_transactions(account_id,reference,amount_npr,status,settled_at) VALUES($1,$2,$3,'settled',now()) ON CONFLICT(reference) DO NOTHING RETURNING id",[o.account_id,o.reference,o.amount_npr]);
   if(!inserted.rowCount){await c.query('ROLLBACK');return false;}
   tx=inserted.rows[0].id;
   await c.query('INSERT INTO commercial_transaction_items(transaction_id,material_id,title,price_npr) SELECT $1,material_id,title,price_npr FROM manual_commercial_items WHERE order_id=$2',[tx,o.id]);
   await c.query('INSERT INTO commercial_entitlements(transaction_id,material_id) SELECT transaction_id,material_id FROM commercial_transaction_items WHERE transaction_id=$1',[tx]);
  }
  await c.query('UPDATE manual_commercial_orders SET status=$2,reviewed_at=now(),reviewed_by=$3,transaction_id=$4 WHERE id=$1',[o.id,decision,actor,tx]);
  await c.query('INSERT INTO owner_activity_log(actor_id,action,target) VALUES($1,$2,$3)',[actor,'manual-commercial-'+decision,o.id]);
  await c.query('COMMIT');return true;
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
async function document(pool,accountId,materialId){
 return (await pool.query("SELECT d.pdf_data FROM material_documents d WHERE d.material_id=$1 AND EXISTS(SELECT 1 FROM commercial_entitlements e JOIN commercial_transactions t ON t.id=e.transaction_id WHERE e.material_id=d.material_id AND t.account_id=$2 AND t.status='settled' AND e.revoked_at IS NULL)",[materialId,accountId])).rows[0]||null;
}
async function submit(pool,{accountId,reference,materialIds,expectedTotal}){
 if(typeof reference!=='string'||!/^[A-Z0-9-]{6,100}$/.test(reference)||reference.startsWith('TEST-')||!Array.isArray(materialIds)||!materialIds.length||materialIds.length>30||new Set(materialIds).size!==materialIds.length||!/^\d{1,12}$/.test(String(expectedTotal)))return null;
 const c=await pool.connect();
 try{
  await c.query('BEGIN');
  const items=(await c.query('SELECT m.id,m.title,m.price_npr FROM premium_materials m JOIN material_documents d ON d.material_id=m.id WHERE m.published AND m.id=ANY($1::text[]) FOR SHARE OF m,d',[materialIds])).rows;
  const total=items.reduce((s,i)=>s+BigInt(i.price_npr),0n);
  if(items.length!==materialIds.length||total!==BigInt(expectedTotal)){await c.query('ROLLBACK');return null;}
  const o=(await c.query('INSERT INTO manual_commercial_orders(account_id,reference,amount_npr) VALUES($1,$2,$3) ON CONFLICT(reference) DO NOTHING RETURNING id',[accountId,reference,total.toString()])).rows[0];
  if(!o){await c.query('ROLLBACK');return null;}
  for(const i of items)await c.query('INSERT INTO manual_commercial_items(order_id,material_id,title,price_npr) VALUES($1,$2,$3,$4)',[o.id,i.id,i.title,i.price_npr]);
  await c.query('COMMIT');return o.id;
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
async function evidence(pool,{accountId,id,bytes,mime}){
 const clean=await require('./payment-image.cjs').sanitize(bytes,mime);
 const c=await pool.connect();
 try{
  await c.query('BEGIN');
  const o=(await c.query("SELECT id FROM manual_commercial_orders WHERE id::text=$1 AND account_id=$2 AND status='pending' FOR UPDATE",[id,accountId])).rows[0];
  if(!o){await c.query('ROLLBACK');return false;}
  await c.query('INSERT INTO manual_commercial_evidence(order_id,image_data) VALUES($1,$2) ON CONFLICT(order_id) DO UPDATE SET image_data=excluded.image_data,created_at=now()',[o.id,clean]);
  await c.query('COMMIT');return true;
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
module.exports={review,document,submit,evidence};
