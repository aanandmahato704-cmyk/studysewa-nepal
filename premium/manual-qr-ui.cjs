'use strict';
const crypto = require('node:crypto');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amount = n => 'NPR ' + Number(n).toLocaleString('en-NP');
const styles = `<style>
.qr-checkout{background:#fff;color:#152338;border:1px solid #42536b;border-radius:15px;overflow:hidden;margin:22px 0;max-width:100%}
.qr-checkout header{background:#0f1b30;color:#fff;padding:20px 22px}
.qr-checkout header small{display:block;color:#8ceab6;font-weight:700;letter-spacing:.07em;font-size:.78rem;text-transform:uppercase}
.qr-checkout h2{color:#fff;margin:.45rem 0 0;font-size:clamp(1.25rem,4vw,1.65rem);line-height:1.3}
.qr-checkout .qr-body{padding:clamp(14px,4vw,24px)}
.qr-checkout .qr-summary{background:#f4f7fa;border:1px solid #d5dee7;border-radius:8px;padding:14px}
.qr-checkout .qr-row{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.qr-checkout .qr-row span:first-child{min-width:0;overflow-wrap:anywhere}
.qr-checkout .qr-row span:last-child{white-space:nowrap}
.qr-checkout .qr-total{font-size:1.35rem;color:#107144;font-weight:750;margin-top:12px}
.qr-checkout .qr-payment{border:1px solid #78bc98;background:#ecf9f1;padding:16px;border-radius:10px;margin-top:18px}
.qr-checkout .qr-payment h3{color:#135938;margin:0 0 8px}
.qr-checkout .qr-placeholder{display:grid;place-items:center;min-height:120px;max-width:220px;margin:16px auto;background:#fff;border:2px dashed #8096a8;border-radius:10px;text-align:center;padding:12px;color:#34465c;font-weight:700}
.qr-checkout .qr-placeholder strong{display:block;font-size:1.25rem;color:#1c6544}
.qr-checkout .qr-warning{background:#fff4d2;border:1px solid #d9ad4a;border-radius:8px;padding:12px;color:#654308;font-weight:700;margin:14px 0}
.qr-checkout label{font-weight:600;margin:13px 0}
.qr-checkout input{display:block;width:100%;background:#fff;color:#152338;border:1px solid #a8b6c3;margin-top:5px}
.qr-checkout button,.qr-checkout .qr-action{display:block;width:100%;background:#12804b;color:#fff;border-radius:8px;text-decoration:none;text-align:center;padding:12px;font-weight:750}
.qr-checkout button:hover,.qr-checkout .qr-action:hover{background:#10683e}
.qr-checkout a:not(.qr-action){color:#126641}
.qr-checkout .qr-progress{font-size:.86rem;letter-spacing:.02em;color:#41556c;margin:0 0 12px}
.qr-checkout .qr-confirmation{font-weight:700;color:#126641;min-height:1.2em;overflow-wrap:anywhere}
.qr-checkout ol{margin:12px 0;padding-left:1.35rem}
.qr-checkout li{padding:3px 0}
</style>`;
function frame(title,step,body) {
  return styles+'<section class="qr-checkout" aria-label="'+escape(title)+'"><header><small>StudySewa Nepal · eSewa QR preview</small><h2>'+escape(title)+'</h2></header><div class="qr-body"><p class="qr-progress">'+escape(step)+'</p>'+body+'</div></section>';
}
function warning(){return '<p class="qr-warning" role="note">TEST ONLY — no real money. Use fictional references and evidence.</p>';}
function nextReference() { return 'TEST-'+crypto.randomBytes(9).toString('hex').toUpperCase(); }
function card(bag,total,reference,form) {
  const rows=bag.map(m=>'<div class="qr-row"><span>'+escape(m.title)+'</span><span>'+escape(amount(m.price_npr))+'</span></div>').join('');
  const summary='<div class="qr-summary"><div class="qr-row"><strong>Selected notes ('+bag.length+')</strong><strong>'+escape(amount(total))+'</strong></div>'+rows+'<div class="qr-total">Test total: '+escape(amount(total))+'</div></div>';
  const fields='<input type="hidden" name="expected_total" value="'+escape(total)+'"><label>Fictional TEST reference <input name="reference" required minlength="11" maxlength="45" pattern="TEST-[A-Za-z0-9]{6,40}" value="'+escape(reference)+'" autocomplete="off" spellcheck="false"></label><button>Submit test order</button>';
  return frame('QR checkout','Step 1 of 2 · Review your Study Bag',summary+warning()+'<div class="qr-payment"><h3>Manual eSewa QR payment simulation</h3><div class="qr-placeholder" aria-label="Non-payable QR placeholder"><div><strong>TEST QR</strong>Not a scannable payment code</div></div><ol><li>Check the selected notes and test amount.</li><li>Use the fictional reference below.</li><li>Submit the order, then upload a fictional payment screenshot for owner review.</li></ol></div>'+form('manual-qr/submit',fields));
}
function evidence(order,upload) {
  return frame('Payment screenshot','Step 2 of 2 · Submit evidence for manual approval',warning()+'<div class="qr-summary"><div>Order reference</div><strong style="overflow-wrap:anywhere">'+escape(order.reference)+'</strong><div class="qr-total">Test total: '+escape(amount(order.amount_npr))+'</div><p>Awaiting owner verification. PDF access stays locked until approval.</p></div>'+upload);
}
module.exports={card,evidence,nextReference};
