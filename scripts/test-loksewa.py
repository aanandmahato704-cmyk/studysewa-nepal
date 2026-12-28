"""Run from the repository root. Use --refresh to rebuild the inventory after edits."""
import datetime
import hashlib
import json
import re
import sys
from pathlib import Path
from collections import Counter
from urllib.parse import urlparse
import fitz

def read(name):
    return json.loads(Path(name+'.json').read_text())

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

patterns=['bagmati*','federal-psc-*','gandaki-*','nea-*','noc-*','nrb-*','ntc-*','sudurpashchim-*','loksewa-*']
files=sorted({p for pattern in patterns for p in Path('.').glob(pattern)
              if p.is_file() and p.suffix in ['.html','.js','.css','.pdf','.json']} |
             {Path(n+'.json') for n in ('SYLLABUS_COVERAGE','PYQ_SOURCE_REGISTER','VACANCY_SOURCE_REGISTER')})
manifest=[]
pages=0
for p in files:
    row=dict(path=p.name,bytes=p.stat().st_size,sha256=digest(p))
    if p.suffix=='.pdf':
        assert p.read_bytes().startswith(b'%PDF-') and p.read_bytes().rstrip().endswith(b'%%EOF'),p
        with fitz.open(p) as doc:
            assert not doc.is_repaired and not doc.needs_pass and len(doc)>0,p
            row['pages']=len(doc)
            pages+=len(doc)
            for page in doc:
                text=page.get_text().strip()
                assert len(text)>100 and '\ufffd' not in text,(p,page.number)
                img=page.get_pixmap(matrix=fitz.Matrix(.65,.65),colorspace=fitz.csGRAY)
                assert min(img.samples)<150 and max(img.samples)>210,(p,page.number)
    if p.suffix=='.html':
        for href in re.findall(r'(?:href|src)="([^"]+)"',p.read_text()):
            u=urlparse(href)
            if u.scheme or not u.path or u.netloc: continue
            dest=Path(u.path.lstrip('/'))
            if dest.is_dir():dest=dest/'index.html'
            assert dest.is_file(),(p,href)
            if u.fragment and dest.suffix=='.html' and dest.name not in ('bagmati-study-tracker.html','bagmati-interactive-mcq.html'):
                assert re.search(r"""id=["']"""+re.escape(u.fragment)+r"""["']""",dest.read_text()),(p,href)
    manifest.append(row)
if '--refresh' in sys.argv:
    Path('CONTENT_MANIFEST.json').write_text(json.dumps({'resources':manifest},indent=2)+'\n')
assert read('CONTENT_MANIFEST')['resources']==manifest,'Rebuild and review the manifest'
for href in re.findall(r'href="([^"]+)"',Path('index.html').read_text().split('id="loksewa"')[1].split('class="quiz-layout"')[0]):
    if not urlparse(href).scheme and href[0]!='#':
        assert Path(href.split('#')[0]) in files,href

u=read('SYLLABUS_COVERAGE')['units']
sizes=[6,8,10,10,4,5,7,7,8,6,7,10,9,11,16,2]
expected={f'{i}.{j}' for i,n in enumerate(sizes,1) if i!=4 for j in range(1,n+1)}
expected|={f'4.{i}.{j}' for i,n in [(1,4),(2,6)] for j in range(1,n+1)}
expected|={f'G{i}.{j}' for i,n in [(1,10),(2,13),(4,3),(5,2)] for j in range(1,n+1)}
expected|={'G3','S.1','S.2'}
topics={t['id']:t for group in u for t in group['topics']}
assert len(topics)==sum(len(g['topics']) for g in u)==len(expected) and topics.keys()==expected
for group in u:
    assert group['pages'] and group['title']
    for t in group['topics']:
        assert t['id'].split('.')[0]==group['id'] and len(t['note'])>=90,t['id']
        assert t['resource']=='bagmati-study-tracker.html#'+t['id']
q=read('bagmati-mcq-original')
assert len(q)==len({i['id'] for i in q})==len({i['q'].casefold().strip() for i in q})==242
for i in q:
    assert len(i['options'])==len(set(i['options']))==4 and all(x.strip() for x in i['options'])
    assert type(i['answer']) is int and 0<=i['answer']<4
    assert i['id'] in topics[i['topic']]['questions'] and len(i['explanation'].strip())>=24,i
for k,t in topics.items():
    if k.startswith("S."):
        assert len(t["note"])>175
    elif k.startswith("16."):
        assert t.get("writtenQuestion") in (9,10)
    else:
        assert t.get("questions"),k
    assert sorted(t.get('questions',[]))==sorted(i['id'] for i in q if i['topic']==k)
for block in [[i for i in q if not i["topic"].startswith("G")],[i for i in q if i["topic"].startswith("G")]]:
    seq=[i['answer'] for i in block]
    assert set(seq)==set(range(4)) and all(seq[n:]!=seq[:-n] for n in range(1,13))
assert Counter(i['topic'][:2] for i in [i for i in q if i["topic"].startswith("G")])==dict(G1=10,G2=20,G3=4,G4=10,G5=6)
assert sum(i['topic']=='G5.1' for i in q)==3
for item,correct in {2:'/24',11:'16',24:'Dijkstra',40:'3',84:'2 ohms',85:'40 W',96:'::1',120:'Insertion sort',143:'Information',153:'200 people/km²'}.items():
    entry=next(i for i in q if i['id']==item)
    assert entry['options'][entry['answer']]==correct
w=read('bagmati-written')
assert Counter(i[1] for i in w)=={5:2,10:7,20:1}
assert [sum(i[1] for i in w if i[0]==s) for s in 'ABCD']==[25,25,20,30]
assert all(t in topics and len(a)>=220 for _,_,t,_,a in w)
assert [i[2] for i in w[-2:]]==['16.1','16.2']
tracks=read('loksewa-tracks')
assert len(set(t[0] for t in tracks))==len(tracks)==12
for _,title,role,source,file,topic,prompt,answer in tracks:
    assert source.startswith('https://') and (not file or Path(file) in files)
    assert topic in topics and len(prompt)>20 and len(answer)>60
for name,field in [('PYQ_SOURCE_REGISTER','verifiedPapers'),('VACANCY_SOURCE_REGISTER','verifiedVacancies')]:
    reg=read(name)
    assert datetime.date.fromisoformat(reg['checked'])
    for record in reg[field]:
        assert all(record.get(k) for k in reg['required'])
        assert record['authority']=='Bagmati PPSC' and record['level']==7 and record['post']=='Computer Engineer'
        assert record['source'].startswith('https://ppsc.bagamati.gov.np/')
        assert datetime.date.fromisoformat(record['checked'])
        if field=='verifiedPapers':
            assert re.fullmatch(r'20\d\d',str(record['yearBS'])) and record['paper'] in [1,2]
            assert Path(record['solution']).is_file() and record['page']>=1
        else:
            op,end=[datetime.datetime.fromisoformat(record[k]) for k in ('opens','deadline')]
            assert op<end and op.utcoffset()==end.utcoffset()==datetime.timedelta(hours=5,minutes=45)
print(len(files),'resources,',len(topics),'topics,',len(q),'MCQs,',len(w),'written tasks,',pages,'PDF pages checked')
