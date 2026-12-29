'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const ui=require('./manual-qr-ui.cjs');
const form=(action,body)=>'<form action="/account/'+action+'" method="post">'+body+'</form>';
test('manual QR design shows selected products and exact fictional price',()=>{
 const ref=ui.nextReference();
 assert.match(ref,/^TEST-[0-9A-F]{18}$/);
 assert.notEqual(ref,ui.nextReference());
 const html=ui.card([{title:'Stacks <img src=x onerror=alert(1)>',price_npr:150},{title:'Queues',price_npr:50}],200,ref,form);
 assert.match(html,/Selected notes \(2\)/);
 assert.match(html,/Test total: NPR 200/);
 assert.match(html,/name="expected_total" value="200"/);
 assert.match(html,new RegExp('value="'+ref+'"'));
 assert.match(html,/&lt;img src=x onerror=alert\(1\)&gt;/);
 assert.doesNotMatch(html,/<img\s/);
 assert.match(html,/Not a scannable payment code/);
 assert.match(html,/TEST ONLY/);
 assert.match(html,/action="\/account\/manual-qr\/submit"/);
});
test('screenshot step preserves order reference and amount without implying payment',()=>{
 const html=ui.evidence({reference:'TEST-REF123',amount_npr:150},'<input id="evidencefile">');
 assert.match(html,/TEST-REF123/);
 assert.match(html,/Test total: NPR 150/);
 assert.match(html,/Awaiting owner verification/);
 assert.match(html,/TEST ONLY/);
 assert.match(html,/id="evidencefile"/);
});
