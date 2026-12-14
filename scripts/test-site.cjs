const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),data=fs.readFileSync('study-data.js','utf8');
const {notes,questions}=new Function(data+';return {notes:NOTES,questions:QUESTIONS}')();
assert(notes.length>=200);assert(questions.length>=500);
assert.equal(new Set(notes.map(n=>n.id)).size,notes.length);
assert.equal(new Set(questions.map(q=>q.question)).size,questions.length);
for(const q of questions){assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.equal(new Set(q.options).size,q.options.length);}
for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
const s=fs.readFileSync(file,'utf8');for(const m of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1],{filename:file});
}
const make=new Function(html.slice(html.indexOf('function makeNotePdf(n){'),html.indexOf('function downloadNote(){'))+';return makeNotePdf')();
for(const n of notes){const pdf=Buffer.from(make(n)).toString('ascii');assert(pdf.startsWith('%PDF-'));assert(pdf.endsWith('%%EOF\n'));const offset=Number(pdf.match(/startxref\n(\d+)/)[1]);assert.equal(pdf.slice(offset,offset+4),'xref');}
for(const m of fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>https:\/\/studysewa-nepal\.onrender\.com\/([^<]*)<\/loc>/g))assert(fs.existsSync(m[1]||'index.html'));
console.log('Validated',notes.length,'notes and PDFs,',questions.length,'MCQs, HTML scripts and sitemap paths.');