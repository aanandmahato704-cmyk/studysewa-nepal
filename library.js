'use strict';
const el=id=>document.getElementById(id);
function options(id,rows){el(id).replaceChildren(...rows.map(([value,label])=>new Option(label,value)));el(id).disabled=!rows.length;}
async function init(){const response=await fetch('library-catalog.json');if(!response.ok)throw Error('Catalog unavailable');const {universities}=await response.json();
const university=()=>universities.find(u=>u.id===el('university').value);
const programme=()=>university()?.programmes.find(p=>p.id===el('programme').value);
function render(){const sem=programme()?.semesters.find(s=>String(s.number)===el('semester').value);const q=el('search').value.trim().toLowerCase();const rows=(sem?.subjects||[]).filter(s=>s.name.toLowerCase().includes(q));el('subjects').replaceChildren();el('status').textContent=rows.length?rows.length+' subjects — supplementary revision materials':sem?.subjects.length?'No matching subjects':'Curriculum not yet verified for this selection.';
for(const s of rows){const card=document.createElement('article'),h=document.createElement('h2'),p=document.createElement('p'),a=document.createElement('a'),source=document.createElement('a');h.textContent=s.name;p.textContent='Curriculum batch: '+s.batch;a.href='./?note='+encodeURIComponent(s.note);a.textContent='Read revision note';source.href=s.source;source.textContent='Source syllabus';card.append(h,p,a,document.createTextNode(' · '),source);el('subjects').append(card);}}
function semesters(){options('semester',(programme()?.semesters||[]).map(s=>[String(s.number),'Semester '+s.number]));render();}
function programmes(){options('programme',(university()?.programmes||[]).map(p=>[p.id,p.name]));semesters();}
options('university',universities.map(u=>[u.id,u.name]));el('university').onchange=programmes;el('programme').onchange=semesters;el('semester').onchange=render;el('search').oninput=render;programmes();if(programme()?.id==='be-computer'){el('semester').value='3';render();}}
init().catch(()=>{el('status').textContent='Library unavailable. Use the existing revision notes link.';});