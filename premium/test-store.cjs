const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','store.html'),'utf8');
class El{constructor(){this.children=[];this.value='';this.selectedIndex=0;this.attrs={};this.textContent='';this.open=false;this.detail=new Object()}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){this[k]=v}querySelector(){return this.detail}showModal(){this.open=true}close(){this.open=false}}
const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new El());return nodes.get(id)};
const context=vm.createContext({document:{getElementById:get,createElement:()=>new El(),querySelectorAll:()=>get('sem').children},window:{print(){}}});
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);vm.runInContext(scripts[0][1],context);
assert.equal(get('cards').children.length,50);assert.equal(get('sem').children.length,9);assert.equal(vm.runInContext('electives.flat().length',context),29);
get('sem').children[3].onclick();assert.equal(get('cards').children.length,7);
get('q').value='Data Structure';get('q').input();assert.equal(get('cards').children.length,1);
get('cards').children[0].children.at(-1).onclick();assert.equal(get('detail').open,true);assert.match(get('answer').textContent,/11/);get('close').onclick();assert.equal(get('detail').open,false);
get('uni').selectedIndex=1;get('uni').change();assert.match(get('result').textContent,/planned/);
assert.equal(get('plans').children.length,4);assert.ok(get('plans').children.every(e=>e.children.at(-1).disabled));
assert.ok(!/khalti/i.test(html));assert.match(html,/Real payments and purchases are disabled/);
console.log('PASS: 50 slots, 29 electives, semester/search filters, subject dialog, unsupported university, disabled checkout');
