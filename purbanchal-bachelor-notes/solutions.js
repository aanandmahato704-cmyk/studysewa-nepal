function paperLinks(c){
 const related=puPapers.filter(p=>p.chapter===c.id)
 return related.length?'<div class="tight">'+related.map(p=>'<a class="btn" href="#papers/'+p.id+'">'+icon('papers')+' '+p.year+' PYQ solutions ('+p.items.length+')</a>').join('')+'</div>':''
}
function allBooks(){
 return '<details class="box books"><summary>Computer Engineering · Semester 3 study books</summary><p>Open any of the seven StudySewa PDFs in a new tab.</p><div class="tight">'+Object.entries(studyBooks).map(([id,name])=>external(studyHome+'pdf/PU-BE-Computer-Sem3-'+id+'-Study-Book.pdf',name)).join('')+'</div></details>'
}
let paperQuery='',paperProgramme='all',paperSemester='all',paperSubject='all'
function paperRoute(){
 const p=puPapers.find(x=>x.id===sub)
 paperFilter=sub==='official'?'verified':'archive'
 paperProgramme=p?.programme||'all'
 paperSemester=String(p?.semester||'all')
 paperSubject=p?.id||'all'
 paperQuery=''
}
function past(){
 const verified=paperFilter==='verified'
 main.innerHTML=title('PYQ solutions','Read a question, try it yourself, then expand it to check the worked answer.')+
 `<div class="tight"><a href="#papers" class="chip ${verified?'':'on'}">Purbanchal University · ${puTotal}</a><a href="#papers/official" class="chip ${verified?'on':''}">Loksewa · Official sources</a></div>`
 if(verified){
 main.innerHTML+='<p class="lead">These public recruitment exams are separate from university finals. Answers are independent study guides.</p>'+papers.filter(p=>!p.archive).map(p=>`<div class="box"><div class="line"><h3>${p.org}</h3>${pill('Verified source','shield')}</div><p>${p.post} · ${p.date}<br>${p.part} · ${external(p.url,'Open official paper')}</p>${p.items.map(([n,q,a])=>`<details><summary>${n} · ${q}</summary><p><b>Suggested answer</b></p><p>${a}</p></details>`).join('')}</div>`).join('')
 return}
 main.innerHTML+='<div class="sourceNote"><strong>University archive copies</strong> · These scans come from third-party uploads. We could not confirm them with PU. StudySewa paraphrased the readable questions and wrote the solutions. The numbering follows each scan.</div><div id="paperControls"></div><input id="paperQuery" type="search" aria-label="Search past questions" placeholder="Search questions, subjects or years" value="'+esc(paperQuery)+'"><section id="paperResults"></section>'
 paperControls();paperResults()
}
function paperControls(){
 const a=puPapers.filter(p=>paperProgramme==='all'||p.programme===paperProgramme)
 const b=a.filter(p=>paperSemester==='all'||String(p.semester)===paperSemester)
 const sems={all:'All semesters'}
 for(const n of [...new Set(a.map(p=>p.semester))].sort())sems['s'+n]='Semester '+n
 $('#paperControls').innerHTML='<div class="filters">'+pick('Programme','paperProgramme',{all:'Both programmes',...programmes},paperProgramme,'cap')+pick('Semester','paperSemester',sems,paperSemester==='all'?'all':'s'+paperSemester,'calendar')+pick('Subject','paperSubject',{all:'All subjects',...Object.fromEntries(b.map(p=>[p.id,p.subject]))},paperSubject,'book')+'</div>'
}
function paperResults(){
 const list=puPapers.filter(p=>(paperProgramme==='all'||p.programme===paperProgramme)&&(paperSemester==='all'||String(p.semester)===paperSemester)&&(paperSubject==='all'||paperSubject===p.id))
 let num=0,out=''
 for(const p of list){
 const rows=p.items.filter(row=>paperQuery.toLowerCase().trim().split(/\s+/).every(word=>[p.subject,p.year,p.code,...row].join(' ').toLowerCase().includes(word)))
 if(!rows.length)continue
 num+=rows.length
 out+=`<article class="box paper"><div class="line"><h3>${p.subject}</h3>${pill(p.year+' · '+p.code)}</div><p>${programmes[p.programme]} · Semester ${p.semester}</p><div class="tight small">${external(p.url,'View archive scan')}${p.chapter?'<a href="#read/'+p.chapter+'">Read notes</a>':''}<a href="#papers/${p.id}">Subject link</a></div>${rows.map(([n,q,a])=>`<details><summary>Q${esc(n)} · ${esc(q)}</summary><div class="worked"><strong>Worked solution</strong>${a.split('\n').map(s=>'<p>'+esc(s)+'</p>').join('')}</div></details>`).join('')}</article>`
 }
 $('#paperResults').innerHTML='<div class="line section"><h2>'+num+' solution'+(num===1?'':'s')+'</h2>'+btn('resetpapers','Clear filters')+'</div>'+(out||empty('No matching questions','Try a different subject or clear the filters.'))
}
const sectionName='Purbanchal Bachelor Notes, PYQ Solution'
const studyHome='https://studysewa-nepal.onrender.com/'
const studyBooks={DSA:'Data Structures and Algorithms',OOAD:'Object Oriented Analysis and Design',SOCIOLOGY:'Applied Sociology',PROJECT1:'Project I',MATH3:'Mathematics III',GRAPHICS:'Computer Graphics',EDC:'Electronic Devices and Circuits'}
const examSources={computer:'https://www.studocu.com/row/document/purbanchal-vishwavidyalaya/engineering-mathematics-i/purbanchal-university-2023-be-final-exam-questions-3rd-sem/157317336',civil:'https://www.scribd.com/document/866390751/B-E-Civil-1st-sem-2023-question'}
const puPapers=[]
function paper(id,programme,subject,code,chapter,items){
 puPapers.push({id,programme,subject,code,chapter,semester:Number(code[3]),year:'2023',url:examSources[programme],items})
}
paper('dsa23','computer','Data Structures and Algorithms','BCE3006','dsa',[
 ['1','What makes a data type abstract?','An abstract data type specifies the values, operations and observable behaviour of a type while leaving storage and implementation open. A stack stored in an array and a stack made from linked nodes both satisfy the same last-in, first-out contract.'],
 ['2','Where are linked lists useful?','Typical uses are representing the neighbours of a graph vertex, storing entries that share a hash bucket and implementing dynamic queues. A queue with head and tail pointers can insert at the tail and remove at the head in constant time.'],
 ['3','Explain the tree used for Huffman coding.','Leaves represent symbols weighted by frequency. Join the two lightest subtrees repeatedly until a single root remains. Label left and right branches 0 and 1. Each root-to-leaf path gives a code, and no leaf path is a prefix of another.\nWith weights 2, 3 and 7, join 2 and 3 to get 5. Then join 5 and 7. The most frequent symbol needs one bit, the others two each. The mean length is (7 + 6 + 4)/12 = 17/12 bits per symbol.'],
 ['5','Specify a stack as an abstract data type.','Use a sequence S with its right end as the top. A new stack has S = []. push(x) appends x. top() returns the last item unchanged. pop() removes and returns it. isEmpty() checks the length for zero.\nBoth top and pop require a nonempty stack. For a bounded stack, push requires space. After push(4), push(9), pop() returns 9 and the next top is 4.'],
 ['6','How do singly and doubly linked lists differ?','A singly linked node stores data and a next pointer. A doubly linked node has a previous pointer as well, permitting backward traversal. Given a node in a doubly linked list, reconnecting its neighbours deletes it in constant time.\nIn a singly linked list, removing a given non-head node generally requires finding its predecessor first. That search may take linear time. The doubly linked version spends an extra pointer per node and must maintain both directions.'],
 ['8','What allows recursion to terminate, and how does it compare with iteration?','Specify a base case and move toward it on every recursive call. Factorial for n ≥ 0 uses F(0) = 1 and F(n) = n × F(n − 1). Thus F(3) = 3 × 2 × 1 × 1 = 6.\nThe recursive version keeps pending calls on the stack. A loop can multiply an accumulator by the integers from 2 through n. Both take linear time, while the loop uses constant extra space and straightforward recursion uses linear stack space.'],
 ['9','How do you delete the head of a linked list?','If head is null, report an empty list. Otherwise save the old head and its value. Assign head = old.next before releasing the old node. If head becomes null, also clear any maintained tail pointer. Return the saved value.\nRemoving 7 from 7 → 3 → 8 leaves 3 → 8. No traversal is required, so the time and extra space are both O(1).'],
 ['10','Describe push and pop operations on an array stack.','Initialise top = −1 in an array of capacity N. For push(x), reject if top = N − 1. Otherwise increment top and write x at A[top].\nFor pop(), report underflow if top is −1. Otherwise save A[top], decrement top and return the saved value. For capacity 2, pushing 6 then 8 makes top equal 1. A third push is rejected and the next pop returns 8. Both operations take constant time.'],
 ['11','Describe a binary tree and explain its uses.','A binary tree is empty or consists of a root with two ordered subtrees, called left and right. Each node has at most two children. Ordering the children distinguishes a single left child from a single right child.\nAn expression tree for (A + B) × C has × at the root, + as its left child and C as its right child. A and B are the children of +. Postorder traversal yields A B + C ×. Other uses include binary search trees for ordered lookup, decision trees for two-way choices and binary heaps for priority queues.'],
 ['12','Explain how a stack converts infix expressions to postfix notation.','Read tokens from left to right. Output operands immediately. Push opening parentheses. At a closing parenthesis, pop operators to the output until the opening parenthesis is removed.\nBefore pushing an operator, pop operators of higher precedence and those of equal precedence when the incoming operator is left-associative. Finally pop remaining operators. Reject unmatched parentheses.\nFor A + B × C the stack holds + below ×. Popping gives A B C × +. Each token is handled a constant number of times, giving O(n) time.'],
 ['13','Describe priority queues and explain insertion and removal in a circular queue.','A priority queue serves the item of highest priority under its comparison rule. A circular FIFO queue serves the oldest waiting item while reusing array positions.\nFor capacity N > 0, set front = rear = count = 0. The rear index denotes the next free position. Reject an insertion if count = N. Otherwise write at rear, set rear = (rear + 1) mod N and increment count.\nTo remove, reject if count = 0. Save the item at front, set front = (front + 1) mod N and decrement count. Return the saved item. The count distinguishes a full queue from an empty one when the two indices coincide.'],
 ['14(a)','Compare quicksort, merge sort and radix sort in terms of efficiency.','Quicksort partitions around a pivot. Balanced partitions give O(n log n), while repeatedly selecting an extreme pivot can give O(n²). An in-place implementation on balanced partitions uses O(log n) stack space.\nMerge sort divides an array in halves and merges in linear time per level. Worst-case time is O(n log n) and a standard merge buffer needs O(n) space.\nLeast-significant-digit radix sort with d digits, radix b and stable counting passes uses O(d(n + b)) time and O(n + b) auxiliary space. It is attractive when keys have a bounded representation.']
])
paper('graphics23','computer','Computer Graphics','BCE3008','graphics',[
 ['1','How does computer graphics support engineering education?','Computer graphics represents, transforms and displays visual information using computation. Students can inspect projections of a machine part, rotate a model to understand an assembly or read a colour scale to interpret calculated stress in a beam. Each view connects numerical data to geometry.'],
 ['2','Why might a rasteriser prefer Bresenham’s line algorithm to DDA?','DDA advances one coordinate by unit steps and generally increments the other by a fraction before rounding. Bresenham scales the midpoint decision into integer arithmetic. It compares, adds and subtracts to choose between neighbouring pixels, avoiding repeated floating-point rounding. Both methods take time proportional to the larger coordinate difference.'],
 ['3','Describe orthographic projection and illustrate it with a solid.','Project points along parallel lines perpendicular to the viewing plane. On the xy-plane, (x,y,z) maps to (x,y). Depth along the viewing direction disappears.\nA rectangular block 60 mm wide, 40 mm deep and 25 mm high gives a 60 × 25 mm front view and a 60 × 40 mm top view.'],
 ['12','How can scan lines determine which surfaces are visible?','For each raster row, keep an active list of polygon edges crossing it. Sort their intersections by x. Walk the intervals between adjacent intersections and track which polygons cover each span.\nEvaluate competing surface depths and draw the closest surface at each sample. Update depth incrementally along the row. If two surfaces cross in depth inside a span, split it or compare per pixel. Update the active edges for the next row.'],
 ['15','How does Gouraud shading work? Evaluate its strengths and weaknesses.','Estimate a vertex normal by averaging adjacent face normals and normalising the result. Evaluate lighting at the vertices. Interpolate intensities along the edges, then across each scan line.\nThis gives smoother surfaces than constant face colours with relatively few lighting evaluations. A small highlight entirely between vertices may disappear. Phong shading interpolates normals and evaluates lighting per pixel, usually retaining more detail at greater computational cost.']
])
paper('soc23','computer','Applied Sociology','BSH3009','',[
 ['1','How does sociology inform software engineering?','Sociology studies relationships, groups and institutions. Designers can use it to understand who performs a task, who makes decisions and who might be excluded. For a scholarship portal, observe how students gather documents and test on shared phones. These findings may justify a save-and-resume feature or simpler forms.'],
 ['3','Explain emotional intelligence and its benefits.','Emotional intelligence involves recognising and regulating emotions and understanding them in others. It supports empathy, self-control and communication. In a code review a developer can separate criticism of an implementation from criticism of the person, ask for evidence and agree on a test. This helps resolve disagreements without losing trust.'],
 ['6','How can computers bring change in society?','Online services can save travel time, digital learning connects remote students with teachers and electronic records can make services easier to audit. Benefits depend on connectivity, devices, language and digital skills. For instance, an online application can exclude students who share one phone. Assisted submission and offline support can reduce this gap.']
])
paper('statics23','civil','Applied Mechanics I','BCI1001','statics',[
 ['1(a)','Describe the scope of engineering mechanics.','Mechanics relates forces to rest and motion. Statics addresses equilibrium, as in determining support reactions on a beam. Dynamics includes kinematics, which describes motion, and kinetics, which connects motion to forces and mass. Free-body diagrams help separate each object from its surroundings.'],
 ['1(b)','Relate the coefficient of friction to the angle of friction.','At impending sliding, limiting friction F equals μN, where N is the normal reaction. The angle φ between the resultant contact reaction and the normal satisfies tan φ = F/N = μ. Thus φ = arctan μ.\nFor example, μ = 0.4 gives φ ≈ 21.8°. Before sliding is imminent, actual static friction may be below μN.'],
 ['2(a)','Prove the parallel-axis theorem for an area.','The second moment of area about an axis parallel to a centroidal axis is I = Iᶜ + Ad². A is the area and d is the perpendicular separation.\nMeasure signed distance y from the centroidal axis. The new moment is ∫(y + d)² dA = ∫y² dA + 2d∫y dA + d²∫dA. The first moment ∫y dA vanishes at the centroid. This leaves Iᶜ + Ad².\nFor a rectangle about its base the result is bh³/12 + bh(h/2)² = bh³/3.']
])
paper('math23','civil','Mathematics I','BSH1001','math',[
 ['1','Obtain the radius of curvature of y = ln(sin x).','For sin x > 0, differentiate to get y′ = cot x and y″ = −csc² x. The radius of curvature is ρ = (1 + y′²)³ᐟ² / |y″|.\nUse 1 + cot² x = csc² x to get ρ = |csc x|³ / csc² x = 1/sin x. At x = π/2 the radius equals 1.'],
 ['9','Find the tangent at (2, 4) on y² = 8x.','Check the point first. Both 4² and 8 × 2 equal 16. Implicit differentiation gives 2y(dy/dx) = 8. At y = 4 the slope is 1.\nUsing point-slope form gives y − 4 = 1(x − 2), or y = x + 2. Substitution into the original equation gives (x − 2)² = 0. This double root confirms tangency.']
])
paper('materials23','civil','Civil Engineering Materials','BCI1002','materials',[
 ['1 (alternative)','Why does moist sand increase in apparent volume?','A thin film of water separates sand particles. Surface tension holds them in a looser arrangement, so the same mass occupies more bulk volume. At saturation the effect largely disappears.\nIf damp sand occupies 120 mm in a uniform cylinder and settles to 100 mm after inundation, bulking is (120 − 100)/100 × 100 = 20%. This matters when batching by volume.'],
 ['2','Which constituents occur in suitable brick earth?','Typical constituents include silica, alumina, lime, iron oxides and a little magnesia. Alumina contributes plasticity, silica limits shrinkage, lime can assist fusion during firing and iron oxides contribute colour. Excess free lime in large particles can expand after firing and damage the brick.'],
 ['3','Identify the four main Bogue compounds in cement clinker.','The four principal phases are tricalcium silicate (C₃S), dicalcium silicate (C₂S), tricalcium aluminate (C₃A) and tetracalcium aluminoferrite (C₄AF). C₃S contributes to early strength and C₂S to later strength. C₃A reacts rapidly and contributes to heat release. C₄AF affects clinker formation and colour.'],
 ['4','What factors govern the choice of construction materials?','Begin with intended function and required mechanical properties. Evaluate exposure, durability, compatibility, workability and available skills. Compare transport, initial cost, maintenance and expected service life. An exposed façade needs weather resistance as well as a suitable appearance.'],
 ['11','Contrast cast iron and wrought iron.','Cast iron has relatively high carbon content and flows readily into moulds. Common grey cast iron is strong in compression but brittle in tension. Traditional wrought iron has very low carbon and elongated slag inclusions. It is ductile and can be forged. Cast machine bases and forged railings illustrate the different manufacturing routes.']
])
puPapers.push({id:'drawing18',programme:'civil',semester:2,year:'2018',code:'Set C',subject:'Engineering Drawing II',url:papers.find(p=>p.archive).url,items:papers.find(p=>p.archive).items.map(([n,q,a])=>[n.slice(1),q,a])})
const puTotal=puPapers.reduce((n,p)=>n+p.items.length,0)
