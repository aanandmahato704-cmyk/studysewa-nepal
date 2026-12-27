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
 if(sub==='sem3-2025'){paperProgramme='computer';paperSemester='3';paperSubject='all';paperQuery='2025'}
}
function past(){
 const verified=paperFilter==='verified'
 main.innerHTML=title('PYQ solutions','Read a question, try it yourself, then expand it to check the worked answer.')+
 `<div class="tight"><a href="#papers" class="chip ${verified?'':'on'}">Purbanchal University · ${puTotal}</a><a href="#papers/official" class="chip ${verified?'on':''}">Loksewa · Official sources</a></div>`
 if(verified){
 main.innerHTML+='<p class="lead">These public recruitment exams are separate from university finals. Answers are independent study guides.</p>'+papers.filter(p=>!p.archive).map(p=>`<div class="box"><div class="line"><h3>${p.org}</h3>${pill('Verified source','shield')}</div><p>${p.post} · ${p.date}<br>${p.part} · ${external(p.url,'Open official paper')}</p>${p.items.map(([n,q,a])=>`<details><summary>${n} · ${q}</summary><p><b>Suggested answer</b></p><p>${a}</p></details>`).join('')}</div>`).join('')
 return}
 main.innerHTML+='<div class="sourceNote"><strong>University archive copies</strong> · These scans come from third-party uploads. We could not confirm them with PU. StudySewa paraphrased the readable questions and wrote the solutions. The numbering follows each scan.</div><div class="box"><h3>2025 · BE Computer Semester III</h3><p>Six final exam papers, 90 numbered questions and three OR alternatives. Original worked answers based on the supplied scan; not an official marking scheme.</p><div class="tight"><a class="btn" href="#papers/sem3-2025">View all 2025 solutions</a><a href="/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf" target="_blank" rel="noopener noreferrer">Read combined PDF</a><a href="/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf" download>Download PDF</a></div></div><div id="paperControls"></div><input id="paperQuery" type="search" aria-label="Search past questions" placeholder="Search questions, subjects or years" value="'+esc(paperQuery)+'"><section id="paperResults"></section>'
 paperControls();paperResults()
}
function paperControls(){
 const a=puPapers.filter(p=>paperProgramme==='all'||p.programme===paperProgramme)
 const b=a.filter(p=>paperSemester==='all'||String(p.semester)===paperSemester)
 const sems={all:'All semesters'}
 for(const n of [...new Set(a.map(p=>p.semester))].sort())sems['s'+n]='Semester '+n
 $('#paperControls').innerHTML='<div class="filters">'+pick('Programme','paperProgramme',{all:'Both programmes',...programmes},paperProgramme,'cap')+pick('Semester','paperSemester',sems,paperSemester==='all'?'all':'s'+paperSemester,'calendar')+pick('Subject','paperSubject',{all:'All subjects',...Object.fromEntries(b.map(p=>[p.id,p.subject+' · '+p.year]))},paperSubject,'book')+'</div>'
}
function paperResults(){
 const list=puPapers.filter(p=>(paperProgramme==='all'||p.programme===paperProgramme)&&(paperSemester==='all'||String(p.semester)===paperSemester)&&(paperSubject==='all'||paperSubject===p.id))
 let num=0,out=''
 for(const p of list){
 const rows=p.items.filter(row=>paperQuery.toLowerCase().trim().split(/\s+/).every(word=>[p.subject,p.year,p.code,...row].join(' ').toLowerCase().includes(word)))
 if(!rows.length)continue
 num+=rows.length
 out+=`<article class="box paper"><div class="line"><h3>${p.subject}</h3>${pill(p.year+' · '+p.code)}</div><p>${programmes[p.programme]} · Semester ${p.semester}</p><div class="tight small">${p.url?external(p.url,'View archive scan'):''}${p.pdf?external(p.pdf,'Read solved PDF')+' <a href="'+p.pdf+'" download>Download solved PDF</a>':''}${p.chapter?'<a href="#read/'+p.chapter+'">Read notes</a>':''}<a href="#papers/${p.id}">Subject link</a></div>${rows.map(([n,q,a])=>`<details><summary>Q${esc(n)} · ${esc(q)}</summary><div class="worked"><strong>Worked solution</strong>${a.split('\n').map(s=>'<p>'+esc(s)+'</p>').join('')}</div></details>`).join('')}</article>`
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
// 2025 original model solutions from the supplied exam scan.
puPapers.push(...[
 {
  "id": "edc25",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Electronic Devices and Circuits",
  "code": "BEC3007",
  "items": [
   [
    "1",
    "Uses of Zener diode",
    "A Zener diode is designed to operate in reverse breakdown at nearly constant voltage Vz. It is used as a shunt voltage regulator, voltage reference, overvoltage protector and clipping circuit. A series resistor limits its current."
   ],
   [
    "2",
    "Trivalent impurity in silicon",
    "It produces a p-type semiconductor. Boron or aluminium has three valence electrons and creates an acceptor level; holes are majority carriers and electrons are minority carriers."
   ],
   [
    "3",
    "Operating mode of BJT amplifier",
    "A linear BJT amplifier operates in the forward-active region: emitter-base junction forward biased and collector-base junction reverse biased. The Q-point should allow the signal to swing without cutoff or saturation."
   ],
   [
    "4",
    "Faithful amplification",
    "Faithful amplification means reproducing the input waveform at greater amplitude without appreciable distortion. Proper biasing, adequate supply headroom and operation in the active region are necessary."
   ],
   [
    "5",
    "Compare BJT and FET",
    "BJT: bipolar (electrons and holes); base current controls collector current; lower input impedance; typically higher transconductance at equal bias current; terminals emitter, base, collector. FET: majority-carrier device; gate voltage controls drain current; very high input impedance; low gate current; terminals source, gate, drain. BJT is useful for high-gain stages, FET for high-impedance input stages and switching."
   ],
   [
    "6",
    "Maximum and minimum Zener current",
    "Given Vs = 80–150 V, Rs = 3 kΩ, Vz = 50 V, RL = 12 kΩ. The load and Zener are in parallel. Assume ideal Zener regulation.\nIL = Vz/RL = 50/12000 = 4.167 mA.\nIS = (Vs − Vz)/Rs; IZ = IS − IL.\nAt Vs = 80 V: IS = 10 mA, IZ(min) = 5.833 mA.\nAt Vs = 150 V: IS = 33.333 mA, IZ(max) = 29.167 mA.\nBoth values are positive, so the regulator is conducting throughout this range. Maximum Zener power = 50 × 0.029167 ≈ 1.46 W; practical rating must allow margin."
   ],
   [
    "7",
    "Half-wave rectifier load currents",
    "Given supply 110 V rms, diode resistance rd = 10 Ω, RL = 1500 Ω. Ideal diode except rd.\nVm = √2 × 110 = 155.56 V; Im = Vm/(rd+RL) = 103.02 mA.\nIDC = Im/π = 32.79 mA; total rms current Irms = Im/2 = 51.51 mA.\nAC ripple component Iac = √(Irms² − IDC²) = 39.72 mA. Some texts call the total rms current “AC load current”; both conventions are shown."
   ],
   [
    "8",
    "PNP transistor current gains",
    "IC = 6 mA, IB = 50 μA = 0.05 mA. IE = IC+IB = 6.05 mA (magnitudes).\nα = IC/IE = 6/6.05 = 0.99174; β = IC/IB = 120."
   ],
   [
    "9",
    "Relation between α and β",
    "IE = IC + IB; α = IC/IE and β = IC/IB. Therefore α = IC/(IC+IB) = β/(β+1). Rearranging, β = α/(1−α). α is less than 1; a value near 1 corresponds to high β."
   ],
   [
    "10",
    "N-channel JFET operation",
    "An n-type channel connects drain and source; p-type gate regions form reverse-biased PN junctions. With VDS positive, electrons flow source to drain. Increasing VDS initially increases ID; depletion near drain widens until pinch-off, after which current is approximately constant. Negative VGS widens depletion, narrows the channel and reduces ID to zero at VGS(off). In saturation ID ≈ IDSS(1−VGS/VGS(off))². The reverse-biased gate draws negligible current."
   ],
   [
    "11",
    "N-channel depletion-enhancement MOSFET",
    "A conducting n-channel exists between source and drain at VGS = 0. An insulated metal gate (oxide dielectric) gives high input impedance. Applying negative gate voltage repels electrons, depleting the channel and decreasing drain current; sufficiently negative VGS cuts it off. Applying positive VGS attracts electrons and enhances the channel, increasing ID. It therefore operates in both depletion and enhancement modes. Drain current is controlled by gate voltage."
   ],
   [
    "12",
    "PN junction formation, operation and V-I characteristics",
    "When p- and n-type regions meet, majority carriers diffuse across the junction and recombine. Fixed negatively charged acceptor ions on p-side and positively charged donor ions on n-side form the depletion region. Their electric field creates a built-in barrier opposing diffusion; equilibrium occurs when drift balances diffusion.\nForward bias: connect p to positive, n to negative. Barrier and depletion width decrease, majority carriers cross, and current rises exponentially. I = IS[exp(VD/(ηVT))−1]. Silicon typically shows substantial conduction near 0.7 V (not a fixed threshold).\nReverse bias: p to negative, n to positive. Barrier and depletion width increase, only small minority-carrier reverse saturation current flows until reverse breakdown; avalanche or Zener mechanism can cause large current. Limit current externally.\nV-I curve: horizontal axis VD, vertical ID; small current around origin; steep forward branch beyond knee; reverse branch approximately −IS until −VBR, then steep reverse current. Depletion permits rectification, switching and detection."
   ],
   [
    "13",
    "Biasing and common-base configuration",
    "Biasing is setting DC voltages and currents of a transistor to obtain a stable operating point, independent as practicable of temperature and β variations. For an active NPN BJT, the emitter-base junction is forward biased, collector-base reverse biased. In common-base (CB) configuration the base is common to input and output (often AC ground). Input is applied between emitter and base, output between collector and base.\nInput characteristic: IE versus VEB for constant VCB, resembles a forward-biased diode. Output characteristic: IC versus VCB for fixed IE, nearly horizontal in active region; IC ≈ αIE. Current gain α is slightly below unity, voltage gain may be high, input resistance low, output resistance high, no voltage phase reversal. Suitable for high-frequency stages and impedance matching. Stable bias avoids cutoff/saturation and distortion."
   ],
   [
    "14",
    "Uses of operational amplifier; adder and subtractor",
    "An ideal op-amp has infinite open-loop gain/input resistance and zero output resistance. Negative feedback yields V+ ≈ V−, input currents ≈ zero while linear. Uses: amplifiers, summing/difference circuits, integrators, differentiators, active filters, comparators and buffers.\nInverting adder: connect V1,V2,... through R1,R2,... to inverting node, non-inverting terminal grounded; Rf from output to inverting node. By KCL at virtual ground: Σ(Vi/Ri) = −Vo/Rf. Therefore Vo = −Rf(V1/R1+V2/R2+...). Equal R gives negative sum; weighted addition uses different R.\nSubtractor: V1 through R1 to inverting input with feedback R2; V2 through R3 to non-inverting input with R4 to ground. V+ = V2 R4/(R3+R4). Vo = (1+R2/R1)V+ − (R2/R1)V1. If R2/R1 = R4/R3 = k, Vo = k(V2−V1). With equal resistors, output equals V2−V1. Output must remain within supply limits."
   ]
  ],
  "chapter": "",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 },
 {
  "id": "graphics25",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Computer Graphics",
  "code": "BCE3008",
  "items": [
   [
    "1",
    "Computer graphics and application",
    "Computer graphics is creation, manipulation, representation and display of visual information using a computer. Example: CAD allows an engineer to create and rotate a 3D machine-part model, inspect dimensions and prepare manufacturing drawings."
   ],
   [
    "2",
    "Two-dimensional rotation",
    "Rotation turns a point through angle θ about a pivot. For counterclockwise rotation about origin: x′=x cosθ−y sinθ, y′=x sinθ+y cosθ. Matrix R=[[cosθ,−sinθ],[sinθ,cosθ]]. About pivot (h,k), translate by (−h,−k), rotate, then translate back."
   ],
   [
    "3",
    "Clipping and viewport",
    "Clipping removes parts of graphical objects outside a specified clipping window. A viewport is the rectangular region of the display where the selected world-coordinate window is mapped."
   ],
   [
    "4",
    "Monochromatic CRT",
    "A cathode-ray tube uses an electron gun, focusing and deflection system to direct an electron beam onto a phosphor-coated screen. One phosphor type produces one colour with variable intensity. The beam scans and refreshes the image; it is bulky and consumes more power than flat panels."
   ],
   [
    "5",
    "Types of touch panels",
    "Resistive: pressure joins two conducting layers; works with stylus and gloves. Capacitive: touch changes capacitance; supports multitouch, common in phones. Infrared: a grid of light beams is interrupted by touch; works with many objects. Surface acoustic wave: touch absorbs ultrasonic waves on glass; clear image but sensitive to dirt/water. Optical cameras can also detect touch."
   ],
   [
    "6",
    "Midpoint ellipse drawing algorithm",
    "Ellipse centered at origin satisfies F(x,y)=ry²x²+rx²y²−rx²ry²=0. Use fourfold symmetry (±x,±y), translate by center. Start x=0,y=ry; dx=0, dy=2rx²y; p1=ry²−rx²ry+rx²/4.\nWhile dx<dy: plot symmetric points; x++; dx+=2ry². If p1<0, p1+=dx+ry²; else y--; dy−=2rx²; p1+=dx−dy+ry².\nRegion 2 decision p2=ry²(x+0.5)²+rx²(y−1)²−rx²ry². While y≥0: plot; y--; dy−=2rx². If p2>0, p2+=rx²−dy; otherwise x++; dx+=2ry²; p2+=dx−dy+rx². Stop. Region switch is where slope magnitude crosses 1."
   ],
   [
    "7",
    "Rotate triangle A(20,45), B(50,80), C(80,45) by 45°",
    "Assume counterclockwise rotation about origin. cos45°=sin45°=1/√2. Multiply R=1/√2 [[1,−1],[1,1]] by coordinate matrix P=[[20,50,80],[45,80,45]].\nP′=1/√2 [[−25,−30,35],[65,130,125]].\nA′=(−17.68,45.96), B′=(−21.21,91.92), C′=(24.75,88.39). Connect A′B′C′. Distances and angles are preserved. See the plotted diagram.\nSee the corresponding diagram in the solved PDF."
   ],
   [
    "8",
    "Raster scan architecture",
    "CPU executes application and issues drawing instructions. Graphics/display processor rasterizes primitives into pixels. Frame buffer stores per-pixel intensity or RGB values; display controller reads rows at refresh rate, converts to video signals, and drives the monitor.\nSee the corresponding diagram in the solved PDF.\nEach horizontal scan line is displayed left to right, followed by horizontal retrace; after the last line vertical retrace returns to top. Pixel resolution and bit depth determine memory: width×height×bits per pixel. Double buffering reduces tearing; raster supports filled areas, colour, images."
   ],
   [
    "9",
    "Cohen–Sutherland line clipping",
    "Assign four-bit outcodes: top 1000, bottom 0100, right 0010, left 0001; inside 0000. Compute endpoint codes. If OR=0, accept; if AND≠0, reject. Otherwise pick an outside endpoint, intersect with marked boundary using parametric line P(t)=P0+t(P1−P0), replace endpoint, recompute codes and repeat.\nExample window [0,10]×[0,10], line (−5,5) to (15,5). Codes 0001 and 0010; neither trivial test succeeds. Intersect at x=0 and x=10, obtaining (0,5) and (10,5); both codes zero, accept."
   ],
   [
    "10",
    "Scan-line polygon filling",
    "For each horizontal scan line, find intersections with nonhorizontal polygon edges. Use an edge table keyed by minimum y; maintain active edge table (AET) containing x intersection, ymax and inverse slope. Insert starting edges; remove edges at their upper endpoint (half-open y rule). Sort intersections by x. Fill intervals between successive pairs using even–odd rule, then update x by 1/m for next scan line. Ignore horizontal edges; handle vertices with half-open edge rule to avoid double counting. Concave polygons may give several intervals per row."
   ],
   [
    "11",
    "Window-to-viewport transformation",
    "For window limits xwmin,xwmax,ywmin,ywmax and viewport limits xvmin,xvmax,yvmin,yvmax, normalize (xw−xwmin)/(xwmax−xwmin)=(xv−xvmin)/(xvmax−xvmin). Thus Sx=(xvmax−xvmin)/(xwmax−xwmin), Sy similarly.\nxv=Sx xw+Tx, Tx=xvmin−Sx xwmin; yv=Sy yw+Ty, Ty=yvmin−Sy ywmin.\nHomogeneous matrix [[Sx,0,Tx],[0,Sy,Ty],[0,0,1]]. This is T(viewport min) S T(−window min). Used to display the same world window at different screen sizes/regions, pan or zoom. Preserve aspect ratio if distortion is undesirable."
   ],
   [
    "12",
    "Computer animation steps and applications",
    "Develop storyboard/script, model objects and scenes, assign materials and lighting, rig objects, define keyframes and motion paths, interpolate or simulate intermediate frames, render and composite, then play frames at a chosen frame rate. Applications include simulation/training, games, educational visualization, engineering design, virtual environments and user-interface motion."
   ],
   [
    "13",
    "Visible surface detection with algorithm",
    "Visible-surface detection determines which surfaces are visible from a viewpoint and hides occluded parts. Object-space methods compare geometry (back-face culling); image-space methods determine visibility at pixels (depth buffer).\nZ-buffer assumes smaller z means nearer. Initialize every depth-buffer entry to +∞ and colour-buffer entry to background. For each projected polygon, rasterize covered pixels, interpolate depth z and compute colour. At each pixel (x,y), if z<Z[x,y], update Z[x,y]=z and colour[x,y]=polygon colour. After all polygons, display colour buffer. Example: two faces cover a pixel with depths 4 and 2; depth 2 wins regardless of processing order. Complexity proportional to rasterized fragments; storage O(width×height). Handles intersecting opaque surfaces but finite precision may cause z-fighting; transparency needs a separate blending/order strategy."
   ],
   [
    "14",
    "Bresenham line algorithm for |m|>1",
    "Let dx=|x1−x0|, dy=|y1−y0|, sx=sign(x1−x0), sy=sign(y1−y0); dy>dx. Step along y (major axis). Ideal minor increment is dx/dy. Midpoint decision whether next x remains or advances compares doubled error: p0=2dx−dy. If p<0 choose (x,y+sy) and p+=2dx; else choose (x+sx,y+sy) and p+=2dx−2dy. These updates follow from integer-scaled signed distance to implicit line at the candidate midpoint. Plot start; repeat dy times while stepping y and applying the above rule. This handles both steep positive and negative slopes with sx,sy. Uses integer addition; O(dy) time. Example (0,0) to (2,5): p=−1, points (0,0),(0,1),(1,2),(1,3),(2,4),(2,5)."
   ],
   [
    "15",
    "Specular reflection and Phong shading",
    "Specular reflection is mirror-like highlight strongest when viewing direction V aligns with ideal reflection direction R=2(N·L)N−L. With normalized normal N, light L, view V, shininess exponent n, specular intensity Is=ks Ip max(0,R·V)^n when N·L>0. Larger n gives smaller sharper highlights. Diffuse term Id=kd Ip max(0,N·L); ambient term Ia=ka Ia(light). Sum ambient, diffuse, specular (per colour channel, optionally attenuation for point lights). \nPhong shading: calculate vertex normals (e.g., weighted averages of incident face normals); interpolate normals across edges and scan lines using barycentric or scan-line interpolation; normalize interpolated normal at each pixel; compute illumination per pixel, including specular term. Unlike Gouraud shading, which interpolates vertex colours, Phong shading can display a highlight inside a large polygon even when vertices have none. More computationally expensive but gives smoother realistic curved surfaces. Unlike flat shading it avoids obvious facet discontinuities."
   ],
   [
    "16",
    "Boundary representation (B-rep) for 3D objects",
    "B-rep describes a solid by its enclosing oriented faces, edges and vertices, including geometric surfaces/curves and topological connectivity. A face may be a plane or parametric curved patch, bounded by edge loops; each edge normally joins two faces with opposite traversal, and each vertex has position. Common structures include half-edge and winged-edge storing adjacency for traversal and editing. A valid closed manifold solid has consistently oriented faces, no gaps or self-intersections. \nExample cube: 8 vertices, 12 edges, 6 square planar faces. Store vertex coordinates (±1,±1,±1), edges connecting vertices that differ in one coordinate, and oriented face loops at x=±1,y=±1,z=±1. Euler relation V−E+F=8−12+6=2. B-rep is useful for CAD, surface rendering, intersection, machining and geometric queries; complex solids need more memory and robust topology checks."
   ]
  ],
  "chapter": "graphics",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 },
 {
  "id": "soc25",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Applied Sociology",
  "code": "BSH3009",
  "items": [
   [
    "1",
    "Contemporary social and technical issues",
    "Contemporary social issues include poverty, unemployment, discrimination, migration, unequal educational and health access, and urban housing problems. Technical issues include digital divide, privacy breaches, cybersecurity, misinformation, automation-related job change and electronic waste. They are linked: unequal internet access restricts students' learning and job opportunities, while online services can improve access for remote communities if designed inclusively. Engineers should prioritize affordability, accessibility, ethical data use, security and environmental sustainability."
   ],
   [
    "2",
    "Critically analyse functional theory of social change",
    "Functionalism views society as a system of interdependent institutions (family, education, economy, government) that maintain stability and meet social needs. Change occurs when new conditions disrupt equilibrium and institutions adapt through differentiation and integration; for example, industrialization shifts education toward specialized training and work outside the household. Strength: explains continuity, interdependence and gradual adjustment. Limitations: overemphasizes consensus and stability, underestimates power, inequality, conflict and abrupt change, and may treat harmful institutions as functional. A balanced explanation incorporates conflict, agency and historical context."
   ],
   [
    "3",
    "Indicators of development",
    "Economic: per-capita income, employment and productivity. Social: literacy, school attainment, life expectancy, infant mortality and access to health services. Human Development Index combines life expectancy, education and income. Infrastructure: sanitation, safe water, electricity, transport and internet. Equity: poverty rate, gender equality and distribution of income. Environmental: pollution, renewable-energy access and resource sustainability. No single indicator captures all aspects."
   ],
   [
    "4",
    "Development and features of developing countries",
    "Development is a multidimensional process of improving living standards, capabilities, institutions and economic opportunities sustainably. Common features (vary by country) include lower average income/productivity, larger informal or agricultural sectors, gaps in healthcare, education and infrastructure, underemployment, uneven regional development and dependence on external markets or remittances. Rapid urbanization and a growing youth workforce can offer opportunities. Policies should improve human capabilities, productive jobs, infrastructure and inclusive institutions."
   ],
   [
    "5",
    "Factors contributing to shifts in economy",
    "Technological innovation and automation raise productivity and change occupations; education and skill development enable a move toward industry and services; infrastructure, access to capital and investment expand business; globalization and trade integrate markets; changing consumer demand and population/migration shift labour and spending; policy, governance and institutions affect incentives; environmental change and shocks alter resource availability. For example, digital payments and online services can promote a service economy, though unequal connectivity may exclude rural communities."
   ],
   [
    "6",
    "Emotional intelligence (EI), components and benefits",
    "EI is the ability to recognize, understand, manage and use emotions effectively in oneself and in relationships. A common five-component framework: (1) self-awareness: recognize feelings, strengths and limitations; (2) self-regulation: pause and control impulsive responses; (3) motivation: pursue goals with persistence; (4) empathy: understand others' perspectives; (5) social skills: communicate, collaborate and manage conflict. \nBenefits: improved teamwork and leadership; better decision-making under stress; clearer communication; conflict resolution; supportive relationships; greater adaptability and resilience. Example: in an engineering project, a team member notices frustration, calmly discusses the problem, listens to peers, and negotiates workload rather than blaming others. EI complements technical skill; it does not replace expertise, accountability or mental-health support."
   ],
   [
    "7",
    "E-governance and impacts of modernization",
    "E-governance uses ICT to provide public services, manage administration and enable interaction among government, citizens and businesses. G2C: online applications and status tracking; G2B: procurement and registration; G2G: data-sharing between agencies; G2E: staff services. Benefits include reduced travel/time, clearer records, transparency, public participation and improved coordination. Challenges: accessibility, rural connectivity, digital literacy, privacy, security, reliability and interoperability. Maintain offline alternatives, accessible interfaces, consent and safeguards.\nModernization is the transformation toward industrial, technological and institutional change. Positive impacts: productivity, better education and health access, mobility, greater communication and new jobs. Negative impacts: cultural erosion, inequality, environmental degradation, urban congestion, displacement and skill mismatch. Developing countries can benefit through investment in inclusive education, local languages and culture, sustainable infrastructure and social protection."
   ],
   [
    "8",
    "Gender, caste and ethnicity in Nepalese society",
    "Gender concerns socially shaped roles, opportunities and expectations; inequalities may include unequal access to schooling, property, paid work, leadership and safety. Caste is a socially inherited hierarchy; caste-based exclusion and untouchability can restrict dignity, services and participation. Ethnic groups are communities with shared identities, languages, cultural practices and histories; marginalization may arise from unequal representation and language barriers. These identities can intersect, creating different experiences by class, region and disability.\nNepal's diverse society benefits from cultural and linguistic pluralism and equal participation. Promote inclusive education, fair recruitment, anti-discrimination enforcement, representation, accessible public services, multilingual communication, community engagement and awareness. Engineers should consult affected communities, avoid discriminatory data/design assumptions and ensure accessible technology. Respect individual identities rather than generalizing about any group."
   ]
  ],
  "chapter": "",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 },
 {
  "id": "dsa25",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Data Structure and Algorithm",
  "code": "BCE3006",
  "items": [
   [
    "1",
    "Applications of stack",
    "A stack follows LIFO. Applications include function calls/recursion, infix-to-postfix conversion and expression evaluation, matching parentheses, undo/redo, backtracking and depth-first search."
   ],
   [
    "2",
    "Linear queue versus circular queue",
    "Both are FIFO. A simple linear array queue increments rear until MAX−1 and cannot immediately reuse slots before front. Circular queue wraps indices using modulo MAX, reuses free slots and avoids false overflow. Circular full: (rear+1)%MAX=front (with front=rear=−1 initially)."
   ],
   [
    "3",
    "Data structure and its types",
    "A data structure organizes data for efficient access and modification. Primitive types include int, char, float. Non-primitive structures are linear (array, linked list, stack, queue) or non-linear (tree, graph). They can also be static or dynamic."
   ],
   [
    "4",
    "Advantages of doubly linked list",
    "Each node has previous and next pointers, allowing forward and backward traversal. Deletion of a known node and insertion before/after it can be O(1). It supports efficient deque and navigation operations, at the cost of an extra pointer per node."
   ],
   [
    "5",
    "Algorithm: infix to postfix",
    "Use empty operator stack S and output. Scan tokens left to right. Append operands directly. Push '('; on ')' pop operators until '(' and discard it. For operator op, pop to output while top is an operator of higher precedence or equal precedence with op left-associative. Push op. After scan, pop remaining operators. Reject unmatched parentheses. Exponentiation is right-associative.\nExample: A+B*C, output A, push +, output AB, push *, output ABC, drain * then + → ABC*+. Time O(n), auxiliary space O(n)."
   ],
   [
    "6",
    "Circular queue enqueue and dequeue algorithms",
    "Initialize front=rear=−1; array Q[MAX].\nENQUEUE(item):\n  if (rear+1)%MAX == front: report overflow; return\n  if front == -1: front=rear=0\n  else: rear=(rear+1)%MAX\n  Q[rear]=item\nDEQUEUE():\n  if front == -1: report underflow; return ERROR\n  item=Q[front]\n  if front == rear: front=rear=-1\n  else: front=(front+1)%MAX\n  return item\nBoth take O(1); modulo makes indices wrap."
   ],
   [
    "7",
    "Differentiate stack and queue",
    "Stack: LIFO, insertion/deletion at top, push/pop, single end, used in recursion and DFS. Queue: FIFO, insertion at rear/deletion at front, enqueue/dequeue, two ends, used in scheduling and BFS. Example: pile of plates vs ticket-counter line."
   ],
   [
    "8",
    "Recursion and Tower of Hanoi",
    "Recursion is when a function calls itself directly or indirectly on smaller subproblems until a base case. TOH moves n disks from A to C via B; one top disk at a time; no larger disk on smaller.\nTOH(n,A,B,C):\n  if n==0: return\n  TOH(n-1,A,C,B)\n  print \"move disk\", n, \"from\", A, \"to\", C\n  TOH(n-1,B,A,C)\nT(n)=2T(n−1)+1; minimum moves=2ⁿ−1. Time O(2ⁿ), stack O(n)."
   ],
   [
    "9",
    "AVL tree with example",
    "An AVL tree is a self-balancing binary search tree. For every node balance factor BF=height(left)−height(right) belongs to {−1,0,1}. After insertion/deletion update heights and rotate at unbalanced ancestors. LL: right rotation; RR: left; LR: left on left child then right; RL: right on right child then left. Insert 30,20,10: node 30 has BF=2, LL case. Right rotation yields root 20, left 10, right 30. Search, insertion and deletion O(log n)."
   ],
   [
    "10",
    "Tree vs graph traversal",
    "A tree is a connected acyclic graph; rooted binary trees have preorder (root-left-right), inorder (left-root-right), postorder (left-right-root), level order (BFS). Graphs may have cycles, arbitrary degree and disconnected components; use DFS or BFS with visited set, restarting from each unseen vertex if necessary. Tree traversal visits n nodes in O(n); graph traversal with adjacency list O(V+E). Inorder is specifically meaningful for ordered binary trees."
   ],
   [
    "11",
    "Bubble sort",
    "Compare adjacent elements, swap if out of order; each pass moves largest remaining element to end. Stop when no swaps occur.\nfor i=0 to n-2:\n  swapped=false\n  for j=0 to n-2-i:\n    if A[j]>A[j+1]: swap; swapped=true\n  if not swapped: break\nExample [5,1,4,2]: pass1 [1,4,2,5]; pass2 [1,2,4,5]; pass3 no swap. Best O(n), average/worst O(n²), auxiliary O(1); stable."
   ],
   [
    "12",
    "Binary search with example",
    "Requires sorted array. Set low=0, high=n−1; while low≤high set mid=low+(high−low)/2 rounded down. If A[mid]=key return mid; if A[mid]<key set low=mid+1 else high=mid−1. Return not found when low>high. Example [10,20,30,40,50], key 40: mid=2 (30), search right; mid=3 (40), found. Best O(1), worst O(log n), iterative auxiliary O(1)."
   ],
   [
    "13",
    "Insert and delete at end of singly linked list",
    "Each node has data and next pointer; head points to first or NULL. To insert, allocate node with next=NULL; if list empty set head=new; otherwise traverse to last node and link new node. For deletion, handle empty and single-node lists separately, then traverse with previous pointer to last and unlink/free. \nINSERT_END(head,item):\n  p=new Node(item,NULL)\n  if head==NULL: return p\n  q=head\n  while q.next!=NULL: q=q.next\n  q.next=p\n  return head\nDELETE_END(head):\n  if head==NULL: report underflow; return head\n  if head.next==NULL: delete head; return NULL\n  prev=head; cur=head.next\n  while cur.next!=NULL: prev=cur; cur=cur.next\n  prev.next=NULL; delete cur\n  return head\nExample 10→20→NULL; insert 30 gives 10→20→30→NULL. Delete last restores 10→20→NULL. Both O(n) without tail pointer; a tail makes insertion O(1), but deletion still needs predecessor in singly linked list. Auxiliary O(1)."
   ],
   [
    "14",
    "Prim's minimum spanning tree algorithm",
    "For a connected weighted undirected graph, an MST connects all vertices with V−1 edges, no cycles and minimum total weight. Start at any vertex r, mark r visited. Repeatedly choose minimum-weight edge with exactly one visited endpoint; add it to MST and mark new endpoint. Stop when all vertices visited. A cut property justifies the choice: a lightest crossing edge is safe. If no crossing edge before completion, graph is disconnected.\nExample edges AB=1, AC=4, BC=2, BD=5, CD=3. Start A. Choose AB(1), next BC(2) vs AC(4), BD(5); then CD(3) vs BD(5). MST edges AB, BC, CD; total 6. With heap and adjacency list O(E log V), matrix O(V²)."
   ],
   [
    "15",
    "Hash collision and separate chaining",
    "Hashing maps key k to index h(k). Collision occurs when different keys map to same index. Separate chaining stores at each index a list (or bucket) of keys mapping there. Insert by computing h(k) and linking key in bucket; search by traversing bucket; delete by unlinking matching node. Example table m=7, h(k)=k mod 7. Keys 10,17,24 all map to index 3; bucket 3: 10→17→24. Key 8 maps index 1. Search 17 in bucket 3 then compare. Load factor α=n/m; expected O(1+α) when distribution is uniform, worst O(n) if all collide. Space O(m+n). Allows more keys than slots, but pointer overhead and poor locality."
   ],
   [
    "16",
    "Depth-first and breadth-first search",
    "DFS explores one branch deeply before backtracking (recursion or stack). BFS visits vertices by increasing distance in edges (queue). Mark vertices on discovery to avoid cycles. For graph edges A-B,A-C,B-D,C-E, using alphabetical neighbors: DFS A,B,D,C,E; BFS A,B,C,D,E.\nDFS(v):\n  visited[v]=true; print v\n  for u in adj[v]: if not visited[u]: DFS(u)\nBFS(s):\n  visited[s]=true; enqueue(s)\n  while queue not empty:\n    v=dequeue(); print v\n    for u in adj[v]:\n      if not visited[u]: visited[u]=true; enqueue(u)\nFor disconnected graph, start from every unvisited vertex. Both O(V+E) with adjacency list, auxiliary O(V). DFS used in cycle detection, topological sorting and connectivity; BFS finds shortest paths in unweighted graphs and levels."
   ]
  ],
  "chapter": "dsa",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 },
 {
  "id": "math325",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Mathematics III",
  "code": "BSH3008",
  "items": [
   [
    "1",
    "Prove determinant identity",
    "Let S=a+b+c. The given matrix is S I + u vᵀ where u=(1,1,1)ᵀ and v=(c,a,b)ᵀ. Thus its diagonal entries are S+c,S+a,S+b and off-diagonals are c,a,b as printed.\nUsing column/row operations: subtract row 3 from rows 1,2, giving rows (S,0,−S), (0,S,−S), (c,a,S+b). Factor S from first two rows. Replace column 3 by C3+C1+C2; then first two entries are 0 and last is S+a+b+c=2S. Determinant = S²·2S=2(a+b+c)³, as required."
   ],
   [
    "2",
    "Inverse by Gauss–Jordan",
    "Given A=[[1,−2,3],[0,−1,4],[−2,2,1]]. Form [A|I]. Apply R3←R3+2R1, R2←−R2; R1←R1+2R2, R3←R3+2R2. This makes the left side [[1,0,−5],[0,1,−4],[0,0,−1]]. Apply R3←−R3; R1←R1+5R3, R2←R2+4R3. Left becomes I and right is:\nA^-1 = [ -9   8  -5 ]\n       [ -8   7  -4 ]\n       [ -2   2  -1 ]\nCheck AA⁻¹=I."
   ],
   [
    "3",
    "Linear dependence",
    "V1=(3,2,7), V2=(2,4,1), V3=(1,−2,6). V2+V3=(3,2,7)=V1. Thus V1−V2−V3=0 with nonzero coefficients (1,−1,−1), proving dependence."
   ],
   [
    "4",
    "Skew-Hermitian matrix",
    "Given A=[[0,1−i,2+3i],[−1−i,0,6i],[−2+3i,6i,4i]]. For skew-Hermitian A, A*=−A (conjugate transpose). Off-diagonal pairs obey aji=−conj(aij); diagonal entries are pure imaginary or zero. E.g. a21=−1−i=−conj(1−i), a31=−2+3i, a32=6i. Conjugating diagonal 4i gives −4i. Therefore A*=−A."
   ],
   [
    "5",
    "First shifting theorem and L{1/√t}",
    "If L{f(t)}=F(s), then L{e^(at)f(t)}=F(s−a). Using L{t^(p−1)}=Γ(p)/s^p with p=1/2 and Γ(1/2)=√π: L{t^(−1/2)}=√π/√s, s>0."
   ],
   [
    "6",
    "Inverse Laplace of 1/[s(s²+1)]",
    "Partial fraction: 1/[s(s²+1)]=1/s−s/(s²+1). Taking inverse gives 1−cos t."
   ],
   [
    "7",
    "Laplace transform of sinh³t",
    "sinh³t=(sinh 3t−3 sinh t)/4. Thus L=(1/4)[3/(s²−9)−3/(s²−1)]=6/[(s²−9)(s²−1)], s>3."
   ],
   [
    "8",
    "Work by conservative force",
    "F=(2xy+3, x²−4z, −4y). Potential φ=x²y+3x−4yz because ∇φ=F. Work from (0,0,0) to (1,−1,3) is φ(1,−1,3)−φ(0,0,0)=−1+3+12=14 units."
   ],
   [
    "9",
    "Half-range Fourier sine series for f(x)=πx, 0<x<π",
    "b_n=(2/π)∫₀^π πx sin(nx) dx =2[−x cos(nx)/n+sin(nx)/n²]₀^π=2π(−1)^(n+1)/n.\nFirst three terms: 2π sin x − π sin(2x) + (2π/3) sin(3x). This is truncation of the sine series."
   ],
   [
    "10",
    "Fourier cosine series for f(x)=x on (0,2)",
    "L=2. a0=(2/L)∫₀² x dx=2, so constant a0/2=1. For n≥1, an=∫₀² x cos(nπx/2) dx = 4[(−1)^n−1]/(n²π²). Even n vanish; odd n give −8/(n²π²).\nResult: x=1−(8/π²)[cos(πx/2)+cos(3πx/2)/9+cos(5πx/2)/25+...]."
   ],
   [
    "11",
    "Rank by normal form",
    "Given B=[[2,3,−1,−1],[1,−1,−2,−4],[3,1,3,−2],[6,3,0,−7]]. R4=R1+R2+R3, so set R4←R4−R1−R2−R3=0. Swap R1,R2; R2←R2−2R1, R3←R3−3R1. Intermediate rows: (1,−1,−2,−4),(0,5,3,7),(0,4,9,10),(0,0,0,0). Eliminate R3 using 5R3−4R2 gives (0,0,33,22); normalize and back substitute to get:\n[1 0 0 -5/3]\n[0 1 0    1]\n[0 0 1  2/3]\n[0 0 0    0]\nColumn operation C4←C4+(5/3)C1−C2−(2/3)C3 yields diag(1,1,1,0). Rank=3."
   ],
   [
    "11 OR",
    "Gauss elimination of simultaneous equations",
    "2x−y+3z=8; −x+2y+z=4; 3x+y−4z=0. Eliminate x: R2←2R2+R1 gives 3y+5z=16; R3←2R3−3R1 gives 5y−17z=−24. Eliminate y: 5(3y+5z)−3(5y−17z)=80+72, so 76z=152, z=2. Then 3y=6, y=2; first equation gives 2x=4, x=2. Solution (2,2,2)."
   ],
   [
    "12",
    "Cayley–Hamilton inverse",
    "A=[[2,−1,3],[1,0,2],[4,−2,1]]. det(λI−A)=λ³−3λ²−5λ+5. By Cayley–Hamilton, A³−3A²−5A+5I=0. Since det A=−5≠0, multiply by A⁻¹: A⁻¹=(−A²+3A+5I)/5. A²=[[15,−8,7],[10,−5,5],[10,−6,9]]. Substitution yields:\nA^-1 = 1/5 [ -4   5   2 ]\n           [ -7  10   1 ]\n           [  2   0  -1 ]"
   ],
   [
    "13",
    "Evaluate integral of t e^(−2t) sin t from 0 to infinity",
    "L{sin t}=1/(s²+1). Multiplication by t corresponds to −d/ds. L{t sin t}=2s/(s²+1)². Evaluating at s=2 gives integral=4/25."
   ],
   [
    "13 OR",
    "Convolution theorem and inverse of log(1+1/s²)",
    "If L{f}=F and L{g}=G then L⁻¹{FG}=∫₀ᵗ f(u)g(t−u)du. For H(s)=ln(1+1/s²), differentiate: H′=2s/(s²+1)−2/s. Since L{t h}=−H′, inverse gives t h(t)=2−2cos t. Therefore h(t)=2(1−cos t)/t. H(s)→0 at infinity, so there is no missing constant; at t=0 the limiting value is 0."
   ],
   [
    "14",
    "Laplace solution of y″−3y′+2y=1−e^(2t)",
    "Initial conditions y(0)=1,y′(0)=0. With Y=L{y}: (s²Y−s)−3(sY−1)+2Y=1/s−1/(s−2). Hence Y=[s−3+1/s−1/(s−2)]/[(s−1)(s−2)]. Simplifying partial fractions: Y=1/(2s)+1/[2(s−2)]−1/(s−2)². Inverse: y(t)=1/2+(1/2)e^(2t)−t e^(2t). Direct differentiation gives the stated ODE and initial conditions."
   ],
   [
    "15",
    "Green's theorem and circular line integral",
    "For positive (counterclockwise) boundary C of D, ∮C(P dx+Q dy)=∬D(∂Q/∂x−∂P/∂y)dA. Here P=sin y, Q=x(1+cos y), so Qx−Py=1+cos y−cos y=1. Disk x²+y²≤16 has area π·4²=16π. Integral=16π (clockwise would give −16π)."
   ],
   [
    "16",
    "Flux through first-octant spherical surface",
    "F=(yz,zx,xy), sphere radius a, outward normal. Divergence ∇·F=0. Close the octant with three coordinate-plane faces. On x=0 outward normal is −i, flux =−∫∫ yz dy dz over quarter disk y²+z²≤a², y,z≥0. Polar integral =−∫₀^a r³dr ∫₀^(π/2) cosθ sinθ dθ=−a⁴/8. Symmetry gives same flux on other two plane faces. By divergence theorem total flux=0, so curved sphere flux=3a⁴/8."
   ],
   [
    "16 OR",
    "Conservative vector field and scalar potential",
    "F=(y² cos x, 2y sin x+e^(2z), 2y e^(2z)). Cross partials match: Py=2y cos x=Qx; Pz=0=Rx; Qz=2e^(2z)=Ry. Thus curl F=0 on R³, a simply connected domain. Integrate P with respect to x: φ=y² sin x+g(y,z). Match φy=Q gives g=y e^(2z)+h(z). Match φz=R gives h′=0. Potential φ=y² sin x+y e^(2z)+C."
   ],
   [
    "17",
    "Stokes theorem on upper hemisphere",
    "Stokes: ∬S(curl F)·n dS=∮C F·dr. F=(y,x(1−2z),−xy); boundary circle x²+y²=a²,z=0, oriented counterclockwise viewed from above for outward normal. On boundary dz=0, F·dr=y dx+x dy=d(xy). Integral of exact differential over closed path is 0; therefore surface integral=0."
   ],
   [
    "18",
    "Gauss divergence theorem for cylinder",
    "F=(4x,−2y,z²), closed cylinder x²+y²≤4, 0≤z≤3. Divergence=4−2+2z=2+2z. Gauss gives flux=∭V(2+2z)dV. Cross-section area=4π, so flux=4π∫₀³(2+2z)dz=4π[2z+z²]₀³=60π."
   ],
   [
    "19",
    "Fourier series for x²−2, −2≤x≤2",
    "Even function so bn=0. L=2; a0=(1/L)∫₋₂²(x²−2)dx=∫₀²(x²−2)dx=−4/3, constant −2/3. an=∫₀²(x²−2)cos(nπx/2)dx. Integrating by parts twice, constant term integrates to zero and x² term yields 16(−1)^n/(n²π²). Thus f(x)=−2/3 + (16/π²) Σ[n≥1] (−1)^n cos(nπx/2)/n². The series converges to the periodic extension."
   ],
   [
    "20",
    "Big-M simplex maximization",
    "Maximize Z=3x1−x2 subject to 2x1+x2≥2, x1+3x2≤2, x2≤4, x1,x2≥0. Introduce surplus s1, artificial a1, slacks s2,s3:\n2x1+x2−s1+a1=2; x1+3x2+s2=2; x2+s3=4.\nMaximize penalized Z=3x1−x2−M a1 (M large positive). Initial basis a1,s2,s3; reduced costs Cj−Zj for x1,x2,s1 are 3+2M, M−1, −M. x1 enters; ratios 2/2=1 and 2/1=2, so a1 leaves. New dictionary (a1=0): x1=1−x2/2+s1/2; s2=1−(5/2)x2−s1/2; s3=4−x2. Z=3−(5/2)x2+(3/2)s1.\ns1 enters, s2 leaves (ratio 1/(1/2)=2); pivot gives s1=2−5x2−2s2, x1=2−3x2−s2. Then Z=6−10x2−3s2 (artificial variable excluded, its reduced cost −M in final dictionary). No positive reduced cost; x2=s2=a1=0, x1=2,s1=2,s3=4. Maximum Z=6. Feasible check: 4≥2,2≤2,0≤4."
   ]
  ],
  "chapter": "",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 },
 {
  "id": "ooad25",
  "programme": "computer",
  "semester": 3,
  "year": "2025",
  "subject": "Object Oriented Analysis and Design",
  "code": "BCE3007",
  "items": [
   [
    "1",
    "OOA versus OOD",
    "Object-oriented analysis (OOA) identifies problem-domain objects, requirements and relationships: what the system must do. Object-oriented design (OOD) decides how to implement them through classes, interfaces, methods and architecture. Example: library analysis identifies Member, Book, Loan and borrow requirement; design defines LoanService.borrow(memberId,bookId), repositories and validation."
   ],
   [
    "2",
    "SDLC and phases",
    "Software Development Life Cycle is a structured process for developing and maintaining software. Phases: planning/feasibility, requirements analysis, design, implementation, testing, deployment and maintenance. Iterative models revisit these phases."
   ],
   [
    "3",
    "Evolution of object-oriented modeling",
    "Structured analysis focused on functions and data separately. Simula and Smalltalk popularized objects, classes and inheritance. Methods by Booch, Rumbaugh (OMT), Jacobson (OOSE) and others developed object models; their ideas converged into UML for standardized structural and behavioral diagrams. Agile and model-driven approaches use models iteratively."
   ],
   [
    "4",
    "Steps in object-oriented analysis",
    "Gather requirements and actors; identify use cases; identify domain objects and classes; assign attributes, associations and responsibilities; model system behavior and interactions; validate models against scenarios and refine."
   ],
   [
    "5",
    "UML interaction diagram notation",
    "Interaction diagrams show how participants exchange messages. Sequence diagram: actors/objects at top, dashed lifelines, activation bars for execution, horizontal arrows for messages, dashed arrows for returns; combined fragments alt (alternatives), opt (optional), loop (repetition), par (parallel). Communication diagram shows linked objects with numbered messages, emphasizing relationships. Example Customer→OrderSystem: placeOrder(); OrderSystem→Inventory: checkStock(); Inventory returns availability; an alt fragment confirms or rejects."
   ],
   [
    "6",
    "Representation of system behavior, SSD and OCL",
    "Behavior is described using use cases, activity/state diagrams and interactions. A System Sequence Diagram (SSD) treats the system as a black box: actor and System lifelines, external events in sequence, results, alt/loop if necessary. Example Librarian→System: issueBook(member,book); System→Librarian: issueResult.\nObject Constraint Language (OCL) is a declarative language specifying invariants, pre/postconditions and queries without side effects. Example: context Book inv: self.availableCopies >= 0. context Library::issueBook(b:Book) pre: b.availableCopies > 0; post: b.availableCopies = b.availableCopies@pre − 1. SSD specifies events; OCL specifies conditions and contracts."
   ],
   [
    "7",
    "Cardinality/multiplicity in class diagrams",
    "Multiplicity indicates possible numbers of instances at each association end: 1 exactly one, 0..1 optional, * or 0..* any number, 1..* at least one, 2..5 range. Example Customer 1 — 0..* Order: one customer may make zero or many orders, while each order belongs to exactly one customer. Multiplicity is written near association ends and guides constraints and object/collection design."
   ],
   [
    "8",
    "Exception and exception handling",
    "An exception is an abnormal condition that disrupts regular program execution (invalid input, missing file, network error). A try block encloses risky operations; throw signals error and catch handles it. Use specific exception types, meaningful messages and finally/RAII for cleanup. Avoid swallowing errors; propagate when caller should recover.\ntry {\n  if (b==0) throw std::runtime_error(\"Zero divisor\");\n  result=a/b;\n} catch(const std::exception& e) {\n  std::cerr << e.what();\n}"
   ],
   [
    "9",
    "CRC cards and use case realization",
    "CRC (Class–Responsibility–Collaborator) card names each class, records what it knows/does and collaborators needed. Example Loan: responsibilities record borrower, book, date, calculate due date; collaborators Member, Book. Use cards to role-play use cases and find missing responsibilities. Use case realization shows how collaborating objects perform the use case; identify boundary/controller/entity objects, use sequence diagrams to allocate messages, then update class diagram with operations, navigable associations and multiplicities. Example issue book: UI→LoanController→Member/Book validation→Loan creation→Repository.save."
   ],
   [
    "10",
    "Unified Process and phases",
    "UP is iterative, incremental, use-case driven, architecture-centric and risk-focused. Inception: define scope, business case, initial use cases, major risks. Elaboration: refine requirements and establish architecture, address high risks. Construction: implement/test features in increments. Transition: deploy, train users, collect feedback and correct issues. Requirements, analysis/design, implementation and testing recur within phases; each iteration produces a tested increment. \nSee the corresponding diagram in the solved PDF."
   ],
   [
    "11",
    "Coad–Yourdon and Booch methods",
    "Coad–Yourdon OOA identifies classes/objects, structures (generalization, whole-part), subjects/packages, attributes and services; OOD separates problem domain, human interaction, task management and data management components. Booch uses logical and physical models (class/object and module/process diagrams), macro process (conceptualization, analysis, design, evolution, maintenance) and iterative micro process identifying classes, semantics, relationships and interfaces. Both promote abstraction, encapsulation, inheritance and iterative refinement; Coad–Yourdon offers systematic layers, Booch emphasizes architecture and detailed design."
   ],
   [
    "12",
    "Use case modeling of functional requirements",
    "Use cases capture actor goals and observable system interactions. Example online library: actors Member (search/borrow/return), Librarian (manage books), Payment Service (fine payment). Use case Borrow Book: precondition authenticated member and available copy. Main scenario: search title, select copy, request loan, validate membership/availability, create loan, update status, display due date. Alternative: unavailable copy → show message and optionally reserve. Postcondition: loan recorded, copy marked borrowed. Borrow Book includes Validate Member; Pay Fine may be a separate use case. Use case models establish system boundary, actors, main/alternative flows and traceability to tests."
   ],
   [
    "13",
    "Mapping design to code and transformations",
    "Mapping converts design model to executable implementation: class→class/interface; attribute→field/property; operation→method; association→reference or collection; multiplicity→validation; generalization→inheritance/interface implementation; package→module; state transitions→methods/state machine; persist entities with repository/ORM. Visibility maps to access modifiers. Sequence messages become method calls; contracts become assertions/tests. Example Order has 1..* OrderLine, so class Order stores List<OrderLine> and enforces non-empty constraint before confirmation.\nModel-based software engineering uses models as key artifacts to analyze, validate and generate implementation. Model-to-model transformation refines platform-independent design into platform-specific model. Model-to-text generates code/configuration. Forward engineering converts model/specification into implementation. Reverse engineering extracts models such as class diagrams from existing code to understand it. Refactoring changes internal structure while preserving observable behavior (e.g., extract common validation into a method); update tests and diagrams. Round-trip engineering synchronizes models and code. Traceability, reviews and automated tests ensure mapping remains consistent."
   ],
   [
    "14",
    "Shipping purchase order activity diagram (2+6 marks)",
    "Assumptions: incoming shipment matches an outstanding order; three packing-slip copies may be processed concurrently; purchasing closes the order only after it records fulfillment, receives payment confirmation and customer acceptance. Unmatched shipments or rejected goods remain pending for exception handling.\nSee the corresponding diagram in the solved PDF.\nThe fork indicates parallel processing by purchasing, accounting and internal customer. The join synchronizes all three conditions. Only after purchasing receives all required confirmations does it close the purchase order as fulfilled and paid."
   ],
   [
    "15",
    "Medical practice records and repeated-prescription audit sequence diagrams",
    "Actors: Doctor and Auditor. System classes: ConsultationController, PatientRepository, ConsultationRepository, AuditService. Domain objects Patient, Doctor, Consultation, Diagnosis, Prescription, Drug. A patient may have many consultations; each consultation links one doctor and patient, zero or more diagnoses and prescriptions. A prescription relates to a drug and consultation.\nSee the corresponding diagram in the solved PDF.\nSee the corresponding diagram in the solved PDF.\nAssumptions: doctor and auditor are authorized; auditor selects patient and time interval; repeated prescribing means same drug identifier appears in more than one distinct consultation within the interval. System returns matched drugs and dates for human review, not an automatic clinical judgment. Records are stored with IDs and access is audited."
   ],
   [
    "16",
    "Short notes (2×2 as printed)",
    "(a) HOOD and RDD: Hierarchical Object-Oriented Design decomposes a system into hierarchical objects with defined interfaces, operations and communication, refining complex systems step by step. Responsibility-Driven Design assigns responsibilities to objects according to what they know and do and how they collaborate, often using CRC cards; it promotes high cohesion and low coupling.\n(b) Attribute visibility and parameter visibility: attribute visibility exists when object A stores a reference to B as an instance field; B remains accessible through A's lifetime or until reference changes. Parameter visibility exists when B is passed as an argument to a method of A; it is available during the call. Example Order.customer is attribute visibility; Order.calculate(taxService) has parameter visibility to taxService."
   ]
  ],
  "chapter": "",
  "pdf": "/pdf/PU-BE-Computer-Sem3-2025-Final-Exam-Solutions.pdf"
 }
])
const puTotal=puPapers.reduce((n,p)=>n+p.items.length,0)
