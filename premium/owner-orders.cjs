'use strict';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count=value=>String(value??0);
const money=value=>'NPR '+count(value);
const filters=['all','pending','approved','failed'];
const modes=['commercial','test'];
function parseFilters(params){
 const mode=params.get('mode')||'commercial',status=params.get('status')||'all',q=(params.get('q')||'').trim().slice(0,120);
 if(!modes.includes(mode)||!filters.includes(status))return null;
 return {mode,status,q};
}
async function loadDashboard(p,{mode,status,q}){
 const totals=(await p.query(`SELECT (SELECT COALESCE(sum(amount_npr) FILTER (WHERE status='settled'),0) FROM commercial_transactions) AS revenue,
 (SELECT count(*) FROM commercial_transactions WHERE status='settled') AS approved,
 (SELECT count(*) FROM manual_commercial_orders WHERE status='pending') AS pending,
 (SELECT count(*) FROM premium_materials) AS materials,
 (SELECT count(*) FROM material_documents d JOIN premium_materials m ON m.id=d.material_id WHERE m.published) AS published_pdfs,
 (SELECT count(*) FROM manual_qr_test_orders WHERE status='pending' AND (expires_at IS NULL OR expires_at>now())) AS test_pending`)).rows[0];
 const isTest=mode==='test';
 const sql=isTest?`SELECT o.id,o.reference,o.amount_npr,CASE WHEN o.status='pending' AND o.expires_at<=now() THEN 'expired' ELSE o.status END AS display_status,a.email,o.created_at,
 EXISTS(SELECT 1 FROM manual_qr_test_evidence e WHERE e.order_id=o.id) AS has_evidence,
 COALESCE(o.evidence_required,(SELECT evidence_required FROM manual_qr_test_settings WHERE id=1),false) AS evidence_required
 FROM manual_qr_test_orders o JOIN accounts a ON a.id=o.account_id`:`SELECT o.id,o.reference,o.amount_npr,CASE WHEN t.status='refunded' THEN 'refunded' ELSE o.status END AS display_status,a.email,o.created_at,
 EXISTS(SELECT 1 FROM manual_commercial_evidence e WHERE e.order_id=o.id) AS has_evidence,true AS evidence_required
 FROM manual_commercial_orders o JOIN accounts a ON a.id=o.account_id LEFT JOIN commercial_transactions t ON t.id=o.transaction_id`;
 const rows=(await p.query(`SELECT * FROM (${sql}) dashboard_orders WHERE ($1='all' OR ($1='pending' AND display_status='pending') OR ($1='approved' AND display_status='approved') OR ($1='failed' AND display_status IN ('rejected','expired','refunded'))) AND ($2='' OR strpos(lower(reference),lower($2))>0 OR strpos(lower(email),lower($2))>0) ORDER BY created_at DESC LIMIT 100`,[status,q])).rows;
 return {totals,rows};
}
function url(mode,status='all',q=''){return '/account/admin/orders?'+new URLSearchParams({mode,status,q}).toString();}
const link=(href,label,active=false)=>`<a class="owner-link${active?' active':''}" href="${esc(href)}"${active?' aria-current="page"':''}>${esc(label)}</a>`;
const stateLabels={pending:'Awaiting approval',approved:'Completed',rejected:'Rejected',expired:'Expired',refunded:'Refunded'};
function renderDashboard({mode,status,q},{totals,rows},{isolatedCommercialTest=false}={}){
 const test=mode==='test';
 const stats=[['Verified revenue',money(totals.revenue),'money'],['Approved commercial orders',count(totals.approved),'good'],['eSewa awaiting approval',count(totals.pending),'warn'],['Published PDFs / materials',`${count(totals.published_pdfs)} / ${count(totals.materials)}`,'blue']];
 const tabs=[['/account/admin/orders','Orders & eSewa'],['/account/admin/materials','Notes & PDFs'],['/account/admin/packages','Study packages'],['/account/admin/commercial-qr','QR settings'],['/account/admin/staff','Staff'],['/account/admin/activity','Audit history']];
 const controls=rows.map(o=>{
  const pending=o.display_status==='pending',canReview=test||isolatedCommercialTest;
  const evidencePath=test?'/account/manual-qr/evidence':'/account/admin/commercial-evidence';
  const action=test?'/account/admin/manual-qr':'/account/admin/commercial-approve';
  const allowed=!o.evidence_required||o.has_evidence;
  const review=pending&&canReview?`<form method="post" action="${action}"><input type="hidden" name="id" value="${esc(o.id)}"><button name="decision" value="approved"${allowed?'':' disabled'}>${test?'Approve simulation':'Approve simulated payment'}</button> <button class="reject" name="decision" value="rejected">Reject</button></form>`:'';
  const when=o.created_at?new Date(o.created_at).toISOString().slice(0,10):'';
  return `<article class="owner-order"><div><strong>${esc(o.reference)} · ${esc(money(o.amount_npr))}</strong><p>${esc(o.email)} · ${esc(when)}</p><small>${test?'Test order — no real payment':'Manual eSewa order'}</small></div><div class="owner-actions"><span class="order-state ${esc(o.display_status)}">${esc(stateLabels[o.display_status]||'Unknown')}</span>${o.has_evidence?link(evidencePath+'?id='+encodeURIComponent(o.id),'View screenshot'):'<small>No screenshot</small>'}${review}${pending&&!canReview?'<small>Review disabled until commercial launch</small>':''}${pending&&canReview&&!allowed?'<small>Evidence required before approval</small>':''}</div></article>`;
 }).join('');
 return `<style>
 .owner-dashboard{--panel:#111b2c;--line:#28364e;--ink:#edf4ff;color:var(--ink)}.owner-dashboard .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.owner-dashboard .metric{border:1px solid var(--line);background:var(--panel);padding:15px;border-radius:10px;margin:0}.owner-dashboard small,.owner-dashboard .label{color:#b8c8dc}.owner-dashboard .metric strong{display:block;font-size:clamp(1.25rem,2.4vw,1.75rem);white-space:normal;overflow-wrap:anywhere}.owner-dashboard .good{color:#42dcad}.owner-dashboard .warn{color:#f6ce57}.owner-dashboard .blue{color:#66c7ff}.owner-dashboard .nav,.owner-dashboard .filters{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.owner-dashboard .owner-link{border:1px solid #53657e;background:#182941;border-radius:7px;padding:8px 11px;color:#eef5ff;text-decoration:none;font-size:.92rem;display:inline-flex;align-items:center;text-align:center}.owner-dashboard .owner-link.active{background:#087e59;border-color:#35bf93;color:white}.owner-dashboard .owner-order{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,240px);gap:12px;margin:8px 0;border-color:var(--line);background:var(--panel)}.owner-dashboard .owner-order p{margin:4px 0;overflow-wrap:anywhere}.owner-dashboard .owner-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;justify-content:flex-end}.owner-dashboard .owner-actions form{margin:0;width:100%}.owner-dashboard button{background:#37c99b;color:#092519;font-size:.9rem}.owner-dashboard button.reject{background:#35465e;color:white}.owner-dashboard button:disabled{opacity:.55;cursor:not-allowed}.owner-dashboard .order-state{display:inline-block;font-weight:700;padding:3px 7px;border-radius:5px;background:#25354b;font-size:.8rem}.owner-dashboard .order-state.approved{color:#5de1b3}.owner-dashboard .order-state.pending{color:#f6ce57}.owner-dashboard .notice{padding:12px 15px;border-left:4px solid #f6ce57;background:#253044;border-radius:5px}.owner-dashboard .notice.test{border-color:#66c7ff}.owner-dashboard .search{display:flex;gap:8px;align-items:end;flex-wrap:wrap}.owner-dashboard .search label{margin:0;flex:1;min-width:180px}.owner-dashboard .search input{width:100%}@media(max-width:600px){.owner-dashboard .owner-order{grid-template-columns:1fr}.owner-dashboard .owner-actions{justify-content:flex-start}.owner-dashboard .cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:340px){.owner-dashboard .cards{grid-template-columns:1fr}}
 </style><div class="owner-dashboard"><div class="cards" aria-label="Commercial payment totals">${stats.map(([label,value,cl])=>`<article class="metric"><span class="label">${esc(label)}</span><strong class="${cl}">${esc(value)}</strong></article>`).join('')}</div><nav class="nav" aria-label="Owner Studio">${tabs.map(([href,label],i)=>link(href,label,i===0)).join('')}</nav><p class="notice">Commercial collection is disabled. Totals are from the recorded commercial ledger only; sandbox and QR simulations do not count as revenue. Do not send money until an approved business QR and release checks are confirmed.</p><nav class="nav" aria-label="Payment mode">${link(url('commercial'),'Commercial orders',!test)}${link(url('test'),'QR test orders ('+count(totals.test_pending)+' awaiting)',test)}</nav>${test?'<p class="notice test">Test mode: use fictional references and test evidence only. Approvals unlock sample test materials; they never create verified commercial revenue.</p>':''}<h2>${test?'Manual QR test review':'Student orders & eSewa verification'}</h2><nav class="filters" aria-label="Order status">${filters.map((f,i)=>link(url(mode,f,q),['All','Awaiting approval','Completed','Failed / expired / refunded'][i],status===f)).join('')}</nav><form class="search" method="get" action="/account/admin/orders"><input type="hidden" name="mode" value="${esc(mode)}"><input type="hidden" name="status" value="${esc(status)}"><label>Search order reference or student email <input name="q" maxlength="120" value="${esc(q)}"></label><button>Search</button></form><p><small>Latest 100 matching orders. Existing records are retained for audit.</small></p>${controls||'<article class="owner-order"><p>No matching orders yet.</p></article>'}<nav class="nav" aria-label="Reports">${link('/account/admin/revenue','Revenue details')}${link('/account/admin/revenue-export','Export commercial CSV')}${link('/account/admin/commercial-entitlements','Manage access')}${link('/account/admin','Legacy test review')}</nav></div>`;
}
module.exports={parseFilters,loadDashboard,renderDashboard};
