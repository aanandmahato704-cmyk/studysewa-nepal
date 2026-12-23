const NOTES = [
{
  "id": "digital-logic",
  "title": "Digital Logic",
  "level": "Engineering",
  "branch": "Computer",
  "description": "Supplementary revision: number systems, Boolean algebra, combinational and sequential circuits.",
  "sections": [
    {
      "heading": "Scope and learning outcomes",
      "body": "Original supplementary revision material, not a verified complete PU syllabus or previous-year paper. Learn to convert number systems, simplify Boolean expressions, design combinational circuits and analyze sequential systems.",
      "kind": "text"
    },
    {
      "heading": "Number systems",
      "body": "A positional number has value equal to the sum of each digit times its base raised to its position. Binary uses base 2, octal base 8 and hexadecimal base 16. Example: 101101.01₂ = 32+8+4+1+0.25 = 45.25₁₀. Group binary digits in threes for octal and fours for hexadecimal, padding outward from the radix point.",
      "kind": "text"
    },
    {
      "heading": "Signed arithmetic",
      "body": "An n-bit two's complement integer ranges from −2^(n−1) to 2^(n−1)−1. Negate by complementing all bits and adding one. In eight bits, 13 = 00001101, −13 = 11110011. Adding 9 gives 11111100 = −4. Signed overflow occurs when equal-sign operands produce an opposite-sign result; carry out alone does not indicate signed overflow.",
      "kind": "text"
    },
    {
      "heading": "Boolean algebra",
      "body": "AND is multiplication, OR is addition, NOT is complement. Identity: A+0=A, A·1=A. Absorption: A+AB=A. De Morgan: (AB)'=A'+B' and (A+B)'=A'B'. NAND and NOR are universal: NAND(A,A)=A'; AND is NAND followed by inversion. XOR is A'B+AB' and is high when inputs differ.",
      "kind": "text"
    },
    {
      "heading": "Canonical forms and Karnaugh maps",
      "body": "A minterm is a product containing every variable once; a maxterm is a corresponding sum. SOP lists input rows where F=1. For F(A,B,C)=Σm(1,3,5,7), all selected rows have C=1, hence F=C. K-map groups must contain powers of two adjacent cells, with wraparound permitted. Don't-care cells may be used only when helpful. For Σm(0,2,5,7), the pairs yield A'C'+AC, independent of B.",
      "kind": "text"
    },
    {
      "heading": "Adders and subtractors",
      "body": "Half adder: S=A XOR B, carry=AB. Full adder: S=A XOR B XOR Cin, Cout=AB+Cin(A XOR B). For A=1,B=1,Cin=1, S=1,Cout=1. Half subtractor: difference=A XOR B, borrow=A'B. Full subtractor: D=A XOR B XOR Bin, Bout=A'B+A'Bin+B·Bin. Ripple-carry adders connect each carry output to the next stage; delay accumulates.",
      "kind": "text"
    },
    {
      "heading": "Multiplexers and decoders",
      "body": "A 4:1 multiplexer selects one of four inputs using two select bits. Y=I0 S1'S0'+I1 S1'S0+I2 S1S0'+I3 S1S0. To implement XOR with A,B as selects, set I0=0,I1=1,I2=1,I3=0. An active-high 3-to-8 decoder activates exactly one output for each input combination when enabled. A priority encoder resolves simultaneous asserted inputs by priority.",
      "kind": "text"
    },
    {
      "heading": "BCD arithmetic and comparators",
      "body": "BCD encodes each decimal digit using four bits. Add 0110 when a digit sum exceeds 1001 or produces carry. Example: 8+7=1111₂; adding 0110 gives 1 0101, representing decimal 15. For a one-bit comparator, A>B=AB', A<B=A'B and A=B=(A XOR B)'. Multi-bit comparison starts at the most significant differing bit.",
      "kind": "text"
    },
    {
      "heading": "Latches and flip-flops",
      "body": "A latch is level sensitive; an edge-triggered flip-flop samples at its active clock edge. For active-high NOR SR latch, S=R=1 is forbidden. D flip-flop Qnext=D. JK: Qnext=JQ'+K'Q; J=K=1 toggles. T: Qnext=T XOR Q. Setup and hold times constrain when input may change around the sampling edge; violation can cause metastability.",
      "kind": "text"
    },
    {
      "heading": "Registers and counters",
      "body": "A shift register moves stored bits one stage per clock. SISO accepts and emits serial bits; SIPO converts serial input to parallel output. An n-bit binary counter has 2^n states. A modulo-10 counter needs at least four flip-flops because 2³<10≤2⁴. Ripple counters accumulate propagation delay; synchronous counters clock all stages together. For a synchronous binary up-counter, T0=1 and Ti is the AND of all lower-order bits.",
      "kind": "text"
    },
    {
      "heading": "Practice questions with answers",
      "body": "1. Convert 3A₁₆ to decimal: 3×16+10=58. 2. Minimum bits for modulo-12: four. 3. Simplify AB+AB': A. 4. Which flip-flop toggles when T=1? T flip-flop. 5. A full adder has A=0,B=1,Cin=1: S=0,Cout=1. 6. A 16:1 multiplexer needs four select lines. These are original practice questions, not PYQs.",
      "kind": "text"
    }
  ]
},
  {
    "id": "dsa",
    "title": "Data Structures & Algorithms",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Arrays, linked lists, stacks, queues and complexity.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "A data structure organizes data; an algorithm is a finite sequence of steps to solve a problem. Choose a structure based on required operations, memory and input size. A contiguous array supports indexed access in O(1), but insertion at the beginning normally shifts O(n) elements. A linked list stores nodes connected by pointers. Insertion after a known node takes O(1), but locating that node can take O(n).",
        "kind": "text"
      },
      {
        "heading": "Stack and queue",
        "body": "A stack follows last-in, first-out (LIFO): push, pop and peek. It is used in function calls, undo operations and expression evaluation. A queue follows first-in, first-out (FIFO): enqueue and dequeue. It is used in scheduling and breadth-first search. A circular array queue can implement both operations in O(1).",
        "kind": "text"
      },
      {
        "heading": "Complexity",
        "body": "Big-O expresses an asymptotic upper bound on growth. Linear search takes O(n) worst-case time; binary search on a sorted random-access array takes O(log n). Merge sort takes O(n log n) time and usually O(n) auxiliary space for arrays. Selection sort takes O(n²) time and O(1) auxiliary space.",
        "kind": "text"
      },
      {
        "heading": "Worked example — linear search in C",
        "body": "int search(const int a[], int n, int key) {\n    for (int i = 0; i < n; i++) {\n        if (a[i] == key) return i;\n    }\n    return -1;\n}",
        "kind": "code"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. Why is binary search faster? It halves the search interval at each step, but requires sorted data.\n2. What is stack underflow? Removing or reading an element from an empty stack.\n3. What is the worst-case time of linear search? O(n).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "graphics",
    "title": "Computer Graphics Fundamentals",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Raster displays, coordinates, line drawing and 2D transformations.",
    "sections": [
      {
        "heading": "Raster graphics",
        "body": "A raster display represents images using a rectangular grid of pixels. Resolution gives the pixel dimensions. A framebuffer stores color information; for 1920 × 1080 pixels at 24 bits per pixel, uncompressed pixel data requires 6,220,800 bytes, ignoring padding.",
        "kind": "text"
      },
      {
        "heading": "Line drawing",
        "body": "DDA (Digital Differential Analyzer) computes steps = max(|dx|, |dy|), then increments x by dx/steps and y by dy/steps. Round coordinates to pixels. If both endpoints coincide, draw one pixel. Bresenham uses an integer decision variable to choose the next pixel, avoiding repeated floating-point increments for integer endpoints.",
        "kind": "text"
      },
      {
        "heading": "2D transformations",
        "body": "Translation: x′ = x + tx, y′ = y + ty. Scaling about the origin: x′ = sx·x, y′ = sy·y. Counterclockwise rotation about the origin in Cartesian coordinates: x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ. Screen y coordinates may increase downwards, changing the visual rotation direction.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Rotate (3, 2) counterclockwise by 90° in Cartesian coordinates. cos 90° = 0 and sin 90° = 1, so the result is (−2, 3). To rotate about another pivot, translate the pivot to the origin, rotate, and translate back.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is a pixel? A discrete picture element.\n2. Why use homogeneous coordinates? They allow translation and other affine transforms to be combined by matrix multiplication.\n3. What is clipping? Restricting primitives to the visible region.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ooad",
    "title": "Object-Oriented Analysis & Design",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Use cases, conceptual classes, sequence diagrams and contracts.",
    "sections": [
      {
        "heading": "Analysis vs design",
        "body": "Object-oriented analysis identifies domain concepts and system requirements. Object-oriented design chooses software classes, responsibilities and collaborations for implementation. Domain classes represent meaningful concepts, not necessarily implementation classes.",
        "kind": "text"
      },
      {
        "heading": "Use-case model",
        "body": "An actor is an external role interacting with the system. A use case describes a goal achieved through interaction, such as Borrow Book. Include relationships express mandatory reused behavior; extend relationships add behavior under specified conditions.",
        "kind": "text"
      },
      {
        "heading": "Domain model example",
        "body": "For a library, identify Member, Book, BookCopy and Loan. A member may have multiple loans. A book can have multiple physical copies. A loan links a member and one copy and records issue and due dates. Remove duplicate concepts and irrelevant attributes.",
        "kind": "text"
      },
      {
        "heading": "System sequence and contract",
        "body": "For Borrow Book, a Member requests borrow(copyId). The system validates the member and copy availability, records the loan, and confirms the due date. Preconditions describe assumed state; postconditions describe resulting state: a Loan is created, associated with the Member and BookCopy, and the copy status becomes unavailable.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is the boundary in a use-case diagram? The scope of the system.\n2. What is a system sequence diagram? A black-box interaction between external actors and the system over time.\n3. Is a domain class diagram necessarily a database schema? No; it models domain concepts and relationships.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "oop",
    "title": "Object-Oriented Programming in C++",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Classes, encapsulation, inheritance and polymorphism.",
    "sections": [
      {
        "heading": "Core principles",
        "body": "Encapsulation combines data and operations behind a controlled interface. Abstraction exposes relevant behavior and hides unnecessary implementation details. Inheritance allows a derived class to specialize a base class. Runtime polymorphism allows virtual calls to dispatch to the appropriate overriding function.",
        "kind": "text"
      },
      {
        "heading": "Example — encapsulation",
        "body": "#include <iostream>\nclass Account {\n    int balance = 0;\npublic:\n    bool deposit(int amount) {\n        if (amount <= 0) return false;\n        balance += amount;\n        return true;\n    }\n    int getBalance() const { return balance; }\n};\nint main() {\n    Account a;\n    a.deposit(500);\n    std::cout << a.getBalance();\n}",
        "kind": "code"
      },
      {
        "heading": "Constructors and destructors",
        "body": "A constructor initializes an object. A destructor performs cleanup when an object’s lifetime ends. RAII ties resource ownership to object lifetime. A polymorphic base class intended to be deleted through a base pointer should generally have a virtual destructor.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is function overloading? Multiple functions sharing a name with distinguishable parameter lists.\n2. What is overriding? A derived class providing its own implementation of a base virtual function.\n3. Why use private data? To control state changes and maintain invariants.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "digital",
    "title": "Digital Logic Design",
    "level": "Engineering",
    "branch": "Electronics",
    "description": "Boolean algebra, gates, adders and flip-flops.",
    "sections": [
      {
        "heading": "Binary logic",
        "body": "An AND gate outputs 1 only when both inputs are 1. OR outputs 1 when any input is 1. NOT complements its input. XOR outputs 1 when two inputs differ. NAND and NOR are each functionally complete: all basic gates can be constructed using either one alone.",
        "kind": "text"
      },
      {
        "heading": "Combinational circuits",
        "body": "Half adder: Sum = A XOR B, Carry = A AND B. Full adder: Sum = A XOR B XOR Cin, Carry = AB + Cin(A XOR B). A multiplexer selects one of several inputs; a decoder activates an output based on an input code.",
        "kind": "text"
      },
      {
        "heading": "Sequential circuits",
        "body": "A flip-flop stores one bit and changes state according to its clock and input behavior. For a D flip-flop, the next state is D at the active clock edge (assuming setup and hold requirements). A T flip-flop toggles when T=1. Registers combine flip-flops; counters follow a state sequence.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Add binary 1 + 1 + 0: Sum = 0 and Carry = 1. Thus the result is binary 10.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. State De Morgan’s first law: NOT(A AND B) = NOT A OR NOT B.\n2. Why use a Karnaugh map? To simplify Boolean expressions by grouping adjacent minterms or maxterms.\n3. What is the main difference between combinational and sequential logic? Sequential logic depends on stored state as well as inputs.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "circuits",
    "title": "Electrical Circuit Analysis",
    "level": "Engineering",
    "branch": "Electrical",
    "description": "Ohm’s law, Kirchhoff’s laws, Thevenin and power.",
    "sections": [
      {
        "heading": "Fundamental laws",
        "body": "For an ohmic resistor, V = IR under constant physical conditions. Kirchhoff’s current law (KCL): algebraic sum of currents entering/leaving a node is zero. Kirchhoff’s voltage law (KVL): algebraic sum of voltage changes around a closed loop is zero in the lumped-circuit model.",
        "kind": "text"
      },
      {
        "heading": "Resistors",
        "body": "Series: R_eq = R1 + R2 + … and current is common. Parallel: 1/R_eq = 1/R1 + 1/R2 + … and voltage is common. DC resistive power: P = VI = I²R = V²/R.",
        "kind": "text"
      },
      {
        "heading": "Network equivalents",
        "body": "A linear two-terminal resistive network can be represented by a Thevenin voltage source Vth in series with Rth. Vth is open-circuit terminal voltage. Rth is the equivalent resistance looking into the network with independent sources deactivated; use a test source if dependent sources are present. Norton uses current source In = Vth/Rth in parallel with Rth.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Two resistors, 6 Ω and 3 Ω, connected in parallel to 12 V. R_eq = (6×3)/(6+3) = 2 Ω. Total current = 12/2 = 6 A. Branch currents are 2 A and 4 A; total power = 72 W.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. For a DC resistive Thevenin equivalent, when is load power maximum? RL = Rth.\n2. What is a short circuit? A path of very low impedance between two nodes.\n3. Which quantity is equal across parallel resistors? Voltage.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "semiconductor",
    "title": "Semiconductor Devices",
    "level": "Engineering",
    "branch": "Electronics",
    "description": "PN junctions, rectifiers, transistors and biasing.",
    "sections": [
      {
        "heading": "Semiconductors",
        "body": "Intrinsic semiconductors are relatively pure. Doping creates extrinsic semiconductors: n-type has electrons as majority carriers; p-type has holes as majority carriers. Both remain electrically neutral overall.",
        "kind": "text"
      },
      {
        "heading": "PN junction diode",
        "body": "At the junction, carrier diffusion leaves a depletion region and built-in electric field. Forward bias reduces the barrier; reverse bias increases it. A practical silicon diode often has a forward drop around 0.6–0.7 V at ordinary operating currents, but the value depends on current and temperature.",
        "kind": "text"
      },
      {
        "heading": "Rectification and BJT",
        "body": "A rectifier converts AC to pulsating DC. A full-wave bridge uses both half-cycles and typically two conducting diode drops per path. In the forward-active region, an NPN BJT has an approximately forward-biased base-emitter junction and reverse-biased base-collector junction. Collector current is approximately β times base current, within the applicable range.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A 5 V source drives an LED with a 2 V forward drop through a series resistor, targeting 10 mA. R ≈ (5−2)/0.01 = 300 Ω. Choose a suitable standard resistor and verify current and power ratings.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is breakdown? A large increase in reverse current above a characteristic reverse voltage.\n2. What is the purpose of a filter capacitor after a rectifier? Reduce ripple.\n3. Why use an LED series resistor? Limit current.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "civil",
    "title": "Engineering Mechanics & Structures",
    "level": "Engineering",
    "branch": "Civil",
    "description": "Forces, moments, equilibrium and basic stress.",
    "sections": [
      {
        "heading": "Force and moment",
        "body": "Force is a vector. Resolve F at angle θ above horizontal into Fx = F cos θ and Fy = F sin θ. Moment about a point is force times perpendicular distance, with a chosen sign convention. SI unit: N·m.",
        "kind": "text"
      },
      {
        "heading": "Static equilibrium",
        "body": "A planar rigid body is in static equilibrium when ΣFx = 0, ΣFy = 0 and ΣM = 0. Draw a free-body diagram and replace supports by appropriate reaction forces before solving.",
        "kind": "text"
      },
      {
        "heading": "Stress and strain",
        "body": "Average normal stress σ = P/A for centered axial loading. Engineering strain ε = ΔL/L. In the linear-elastic range, σ = Eε. For a prismatic bar under constant axial force, ΔL = PL/(AE), assuming linear elasticity.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A simply supported 4 m beam carries a 10 kN point load at its center. Taking moments about one support gives the opposite vertical reaction 5 kN. Vertical equilibrium gives the remaining reaction 5 kN.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is the SI unit of stress? Pascal (N/m²).\n2. What is a free-body diagram? An isolated body with external forces and moments shown.\n3. What is Young’s modulus? The ratio of normal stress to strain in the linear-elastic regime.\nThese are study examples, not structural design instructions.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "thermo",
    "title": "Thermodynamics Fundamentals",
    "level": "Engineering",
    "branch": "Mechanical",
    "description": "Systems, first law, ideal gases and thermal efficiency.",
    "sections": [
      {
        "heading": "Systems and properties",
        "body": "A closed system exchanges energy but not mass with surroundings. An open system permits mass and energy transfer. An isolated system exchanges neither. State variables include pressure, temperature, volume and internal energy.",
        "kind": "text"
      },
      {
        "heading": "First law",
        "body": "Using heat into the system and work by the system as positive: ΔU = Q − W for a closed system when kinetic and potential energy changes are negligible. For an ideal gas, PV = mRT (absolute temperature in kelvin).",
        "kind": "text"
      },
      {
        "heading": "Heat engines",
        "body": "A cyclic heat engine receives heat QH and rejects heat QC. Net work = QH − QC. Thermal efficiency η = Wnet/QH = 1 − QC/QH. The ideal reversible Carnot efficiency between reservoirs is 1 − TC/TH, using absolute temperatures.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A closed system absorbs 500 J of heat and does 200 J of work. Neglecting kinetic and potential changes, its internal energy increases by 300 J.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is an isothermal process? One at constant temperature.\n2. What is an adiabatic process? One with no heat transfer.\n3. Is adiabatic always isentropic? No; it must also be internally reversible to ensure constant entropy for a closed system.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dbms",
    "title": "Database Management Systems",
    "level": "Bachelor",
    "branch": "Computing",
    "description": "Relational databases, SQL, keys and normalization.",
    "sections": [
      {
        "heading": "Relational model",
        "body": "Tables contain rows (tuples) and columns (attributes). A primary key uniquely identifies a row and cannot be null. A foreign key refers to a candidate key (commonly the primary key) in another or the same table; referential integrity constrains the allowed references.",
        "kind": "text"
      },
      {
        "heading": "Normalization",
        "body": "First normal form requires atomic attribute values relative to the relational design. Second normal form removes partial dependencies of non-prime attributes on candidate keys. Third normal form restricts transitive and other non-key dependencies: for each nontrivial functional dependency X → A, X is a superkey or A is prime. Normalization reduces redundancy and update anomalies.",
        "kind": "text"
      },
      {
        "heading": "SQL example",
        "body": "CREATE TABLE Student (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    marks INTEGER\n);\nINSERT INTO Student VALUES (1, 'Asha', 80);\nSELECT name, marks FROM Student\nWHERE marks >= 70 ORDER BY marks DESC;",
        "kind": "code"
      },
      {
        "heading": "Transactions",
        "body": "ACID stands for atomicity, consistency, isolation and durability. A transaction groups operations into a logical unit. COMMIT makes changes permanent; ROLLBACK abandons uncommitted changes.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. Difference between DELETE and DROP? DELETE removes rows; DROP removes an object such as a table.\n2. What does INNER JOIN return? Matching rows according to the join condition.\n3. Why use an index? It can accelerate reads at the cost of storage and write overhead.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "networks",
    "title": "Computer Networks",
    "level": "Bachelor",
    "branch": "Computing",
    "description": "Network layers, addressing, protocols and subnetting.",
    "sections": [
      {
        "heading": "Layered communication",
        "body": "The OSI reference model has physical, data link, network, transport, session, presentation and application layers. TCP/IP groups related functions into fewer layers. Ethernet works mainly at link and physical layers; IP routes packets; TCP and UDP provide transport services.",
        "kind": "text"
      },
      {
        "heading": "Transport protocols",
        "body": "TCP offers connection-oriented reliable, ordered byte-stream delivery with congestion and flow control. UDP sends datagrams with minimal transport overhead and no built-in delivery or ordering guarantee. Application protocols include HTTP, DNS and SMTP.",
        "kind": "text"
      },
      {
        "heading": "IPv4 subnet example",
        "body": "A /24 IPv4 network has 8 host bits and 256 total addresses. For conventional broadcast subnet 192.168.1.0/24, network address is .0, broadcast is .255, and conventional host range is .1–.254. /31 point-to-point and /32 host routes are special cases.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is DNS? A distributed naming system that maps names to records including IP addresses.\n2. What does a router do? Forward IP packets between networks using routing information.\n3. Why use HTTPS? It protects HTTP communication using TLS, providing encryption, integrity and authentication when correctly configured.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "python",
    "title": "Python Programming Basics",
    "level": "Bachelor",
    "branch": "Computing",
    "description": "Variables, control flow, functions and lists.",
    "sections": [
      {
        "heading": "Fundamentals",
        "body": "Python uses indentation to define blocks. Variables refer to objects. Common types include int, float, str, list, tuple and dict. Lists are mutable; tuples are immutable containers, though referenced objects inside them may be mutable.",
        "kind": "text"
      },
      {
        "heading": "Worked example — average marks",
        "body": "def average(marks):\n    if not marks:\n        return None\n    return sum(marks) / len(marks)\n\nmarks = [70, 80, 90]\nprint(average(marks))  # 80.0",
        "kind": "code"
      },
      {
        "heading": "Control flow",
        "body": "Use if/elif/else for decisions and for/while for iteration. range(5) produces 0 through 4. Functions support reuse; return sends a result to the caller. Use exceptions to handle exceptional conditions rather than hiding errors.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. Difference between = and ==? Assignment versus equality comparison.\n2. What is a dictionary? A mapping from hashable keys to values.\n3. What is the output of len([2, 4, 6])? 3.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "math",
    "title": "Calculus & Linear Algebra",
    "level": "Bachelor",
    "branch": "Mathematics",
    "description": "Derivatives, integration, vectors and matrices.",
    "sections": [
      {
        "heading": "Differentiation",
        "body": "A derivative measures local rate of change: f′(x) = lim(h→0) [f(x+h)−f(x)]/h when the limit exists. Power rule: d(xⁿ)/dx = nxⁿ⁻¹ where defined. Product rule: (uv)′ = u′v + uv′. Chain rule: derivative of f(g(x)) is f′(g(x))g′(x).",
        "kind": "text"
      },
      {
        "heading": "Integration",
        "body": "Integration can represent accumulation and signed area. For n ≠ −1, ∫xⁿ dx = xⁿ⁺¹/(n+1) + C. The fundamental theorem relates definite integration of a continuous function to its antiderivative.",
        "kind": "text"
      },
      {
        "heading": "Matrices",
        "body": "Matrix multiplication AB is defined when columns of A equal rows of B. For a 2×2 matrix with rows (a,b) and (c,d), determinant = ad−bc. The matrix is invertible iff the determinant is nonzero.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For f(x)=3x²+2x−1, f′(x)=6x+2 and f′(2)=14. For a matrix with rows (2,1) and (3,4), det=8−3=5, so it is invertible.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. Integral of 2x? x² + C.\n2. Derivative of sin x? cos x, when x is in radians.\n3. Can two matrices commute in general? No, AB need not equal BA.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "statistics",
    "title": "Probability & Statistics",
    "level": "Bachelor",
    "branch": "Mathematics",
    "description": "Descriptive statistics, probability and sampling.",
    "sections": [
      {
        "heading": "Descriptive measures",
        "body": "Mean = sum of observations divided by their count. Median is the middle sorted value (or average of the two middle values). The sample variance is the sum of squared deviations from the sample mean divided by n−1, for n>1.",
        "kind": "text"
      },
      {
        "heading": "Probability rules",
        "body": "For events A and B, P(A∪B)=P(A)+P(B)−P(A∩B). Conditional probability P(A|B)=P(A∩B)/P(B), if P(B)>0. Independent events satisfy P(A∩B)=P(A)P(B). Mutually exclusive events cannot both occur.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For 2, 4, 6, 8: mean=5, median=5, range=6. For a fair die, probability of an even number is 3/6 = 1/2. Two independent fair coin tosses both heads: 1/4.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. Is correlation causation? No.\n2. What is a random sample? A sample selected according to a specified random mechanism.\n3. Why use median for skewed income data? It is less sensitive to extreme values than mean.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "management",
    "title": "Principles of Management",
    "level": "Bachelor",
    "branch": "Management",
    "description": "Planning, organizing, leadership and control.",
    "sections": [
      {
        "heading": "Management functions",
        "body": "Planning establishes goals and methods. Organizing allocates work, responsibilities and resources. Leading guides and motivates people. Controlling compares performance with goals, identifies deviations and supports corrective action.",
        "kind": "text"
      },
      {
        "heading": "Decision-making",
        "body": "Identify a problem, define criteria, gather evidence, develop alternatives, compare consequences, select an option and review the result. Decisions may be limited by information, resources and uncertainty.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A student club plans a seminar: define the audience and budget; assign roles for venue, speakers and publicity; communicate tasks; monitor registrations and spending; review outcomes after the event.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is delegation? Assigning responsibility and authority for a task while retaining appropriate accountability.\n2. Why use measurable objectives? To assess progress and performance.\n3. Difference between efficiency and effectiveness? Using resources well versus achieving intended goals.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "accounting",
    "title": "Financial Accounting Basics",
    "level": "Bachelor",
    "branch": "Management",
    "description": "Accounting equation, double entry and financial statements.",
    "sections": [
      {
        "heading": "Accounting equation",
        "body": "Assets = Liabilities + Equity. Every double-entry transaction has equal total debits and credits. Normal balances: assets and expenses are debit; liabilities, equity and revenue are credit. Contra accounts may have opposite balances.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "An owner contributes NPR 20,000 cash: debit Cash 20,000; credit Capital 20,000. A cash purchase of supplies worth NPR 2,000: debit Supplies 2,000; credit Cash 2,000. After these transactions, total assets remain NPR 20,000, with Cash 18,000 and Supplies 2,000.",
        "kind": "text"
      },
      {
        "heading": "Financial statements",
        "body": "An income statement summarizes revenue and expenses for a period. A statement of financial position reports assets, liabilities and equity at a point in time. A cash flow statement describes cash movements from operating, investing and financing activities.",
        "kind": "text"
      },
      {
        "heading": "Revision questions & answers",
        "body": "1. What is depreciation? Systematic allocation of a depreciable asset’s amount over its useful life.\n2. What is a trial balance? A list of ledger balances used to check debit/credit equality.\n3. Does a balanced trial balance prove all entries are correct? No; some errors do not affect equality.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "os",
    "title": "Operating Systems",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Processes, scheduling, deadlocks and virtual memory.",
    "sections": [
      {
        "heading": "Processes and threads",
        "body": "A process has its own address space and resources. Threads in a process share memory but maintain separate stacks and execution state. A context switch saves execution state and restores another runnable task.",
        "kind": "text"
      },
      {
        "heading": "Scheduling",
        "body": "FCFS serves in arrival order. SJF favors shorter jobs and may starve long jobs. Round robin uses a time quantum. For a simple CPU-only workload, turnaround = completion − arrival; waiting = turnaround − burst.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Three processes arrive at time zero with CPU bursts 5, 3 and 2 ms. FCFS in that order gives waiting times 0, 5 and 8 ms; average 13/3 = 4.33 ms. Nonpreemptive SJF gives 0, 2 and 5 ms; average 7/3 = 2.33 ms.",
        "kind": "text"
      },
      {
        "heading": "Memory and deadlock",
        "body": "Paging maps virtual pages to physical frames. A page fault occurs when the requested mapping requires OS handling, often to load a missing page. Deadlock requires mutual exclusion, hold and wait, no preemption and circular wait. Prevention breaks at least one necessary condition.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "software-testing",
    "title": "Software Testing & Requirements",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Requirements, test design and software verification.",
    "sections": [
      {
        "heading": "Requirements",
        "body": "Functional requirements describe system behavior. Nonfunctional requirements describe constraints and quality attributes such as performance, security or availability. Make acceptance criteria measurable.",
        "kind": "text"
      },
      {
        "heading": "Test levels",
        "body": "Unit tests examine components; integration tests examine interfaces; system tests examine the complete system; acceptance tests evaluate agreed user needs.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For a function accepting ages 18–60 inclusive, boundary tests 17, 18, 19, 59, 60 and 61 check both sides of the limits. Also test invalid input such as letters and empty input.",
        "kind": "text"
      },
      {
        "heading": "Verification and validation",
        "body": "Verification checks whether work products meet specified requirements; validation checks whether the product meets intended use. Regression testing checks that changes have not broken existing functionality.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "numerical",
    "title": "Numerical Methods",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Root finding, interpolation and integration.",
    "sections": [
      {
        "heading": "Bisection",
        "body": "For continuous f with opposite signs at a and b, compute midpoint m and retain a sign-changing subinterval. Each iteration halves the bracket width.",
        "kind": "text"
      },
      {
        "heading": "Newton–Raphson",
        "body": "Update x by x − f(x)/f′(x) when the derivative is nonzero. Convergence depends on initial guess and function behavior.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For f(x)=x²−2, starting x=1.5 gives x₁=1.5−0.25/3=1.416667. Another iteration gives about 1.414216, close to √2.",
        "kind": "text"
      },
      {
        "heading": "Trapezoidal rule",
        "body": "For equally spaced samples, approximate the integral by h[(y₀+yₙ)/2 + sum of interior y values]. For x² on [0,2] with h=1, the approximation is 3, compared with exact 8/3.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "signals",
    "title": "Signals and Systems",
    "level": "Engineering",
    "branch": "Electronics",
    "description": "Signal types, linearity, convolution and sampling.",
    "sections": [
      {
        "heading": "Signal categories",
        "body": "Continuous-time signals are defined for continuous t; discrete-time signals are indexed by integers. A periodic signal repeats after a positive period.",
        "kind": "text"
      },
      {
        "heading": "LTI systems",
        "body": "Linearity requires additivity and homogeneity. Time invariance means shifting input shifts output by the same amount. An LTI system output is convolution of input and impulse response.",
        "kind": "text"
      },
      {
        "heading": "Sampling example",
        "body": "An ideal bandlimited signal with maximum frequency 4 kHz requires a sampling rate greater than 8 kHz for the usual sampling theorem conditions. In practice, anti-alias filtering and a margin are used.",
        "kind": "text"
      },
      {
        "heading": "Frequency response",
        "body": "The Fourier transform expresses frequency content. For an LTI system, frequency-domain output is the product of input spectrum and system frequency response.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "machines",
    "title": "Electrical Machines",
    "level": "Engineering",
    "branch": "Electrical",
    "description": "Transformers, induction motors and losses.",
    "sections": [
      {
        "heading": "Transformer",
        "body": "An ideal transformer obeys V₁/V₂=N₁/N₂ and I₁/I₂=N₂/N₁. Real transformers have winding resistance, core losses and leakage flux.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A 230 V primary with 500 turns and 100 secondary turns has ideal secondary voltage 46 V. At a secondary current of 2 A, ideal primary current is 0.4 A.",
        "kind": "text"
      },
      {
        "heading": "Induction motor",
        "body": "Synchronous speed Ns=120f/P in rpm. Slip=(Ns−Nr)/Ns. A 4-pole 50 Hz motor has Ns=1500 rpm; at 1440 rpm slip is 4%.",
        "kind": "text"
      },
      {
        "heading": "Efficiency",
        "body": "Efficiency equals useful output power divided by input power. Core, copper, mechanical and stray losses reduce efficiency.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "surveying",
    "title": "Surveying Fundamentals",
    "level": "Engineering",
    "branch": "Civil",
    "description": "Levelling, bearings and measurement errors.",
    "sections": [
      {
        "heading": "Levelling",
        "body": "A backsight on a known reduced level establishes height of instrument: HI=RL+BS. A foresight gives RL=HI−FS.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Known RL=100.00 m, BS=1.25 m and FS=2.10 m. HI=101.25 m and new RL=99.15 m.",
        "kind": "text"
      },
      {
        "heading": "Bearings",
        "body": "Whole-circle bearings are measured clockwise from north, from 0° to 360°. For a line with no local attraction or other error, its back bearing differs from its fore bearing by 180° modulo 360°.",
        "kind": "text"
      },
      {
        "heading": "Errors",
        "body": "Systematic errors have predictable causes; random errors vary; blunders arise from mistakes. Calibration, redundant measurements and closure checks help detect errors.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "fluid",
    "title": "Fluid Mechanics",
    "level": "Engineering",
    "branch": "Mechanical",
    "description": "Pressure, continuity and Bernoulli equation.",
    "sections": [
      {
        "heading": "Pressure",
        "body": "For a static incompressible fluid, gauge pressure at depth h is ρgh. Absolute pressure equals atmospheric pressure plus gauge pressure.",
        "kind": "text"
      },
      {
        "heading": "Continuity",
        "body": "Steady incompressible flow in a pipe obeys A₁v₁=A₂v₂. A reduction in cross-sectional area increases mean velocity.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A pipe narrows from diameter 10 cm to 5 cm. If initial velocity is 2 m/s, the area ratio is 4, so final velocity is 8 m/s.",
        "kind": "text"
      },
      {
        "heading": "Bernoulli",
        "body": "For steady incompressible inviscid flow along a streamline without shaft work, p/(ρg)+v²/(2g)+z is constant. Real systems require head-loss and pump terms.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "discrete",
    "title": "Discrete Mathematics",
    "level": "Engineering",
    "branch": "Computer",
    "description": "Logic, sets, relations and graphs.",
    "sections": [
      {
        "heading": "Logic",
        "body": "An implication p→q is false only when p is true and q is false. Its contrapositive ¬q→¬p is logically equivalent.",
        "kind": "text"
      },
      {
        "heading": "Sets",
        "body": "For finite sets, |A∪B|=|A|+|B|−|A∩B|. A relation is a subset of a Cartesian product. An equivalence relation is reflexive, symmetric and transitive.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "If 30 students study C++, 25 study Python and 10 study both, 45 study at least one of these languages.",
        "kind": "text"
      },
      {
        "heading": "Graphs",
        "body": "For an undirected graph, the sum of vertex degrees equals twice the number of edges. A connected acyclic undirected graph with n vertices has n−1 edges.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-exam",
    "title": "Data Structures — solved exam-style questions",
    "branch": "Computer",
    "level": "Engineering",
    "semester": 3,
    "description": "Original worked practice for engineering revision; not an authenticated previous exam.",
    "sections": [
      {
        "heading": "Array insertion",
        "body": "Given [10,20,30,40], insert 25 at position 3 (one-based). Shift 40 and 30 one position right, then store 25 at index 2. Result [10,20,25,30,40]. Worst-case insertion time O(n); auxiliary space O(1) if capacity is available.",
        "kind": "text"
      },
      {
        "heading": "Stack tracing",
        "body": "Push 4, push 7, pop, push 9, peek. The pop returns 7, peek returns 9 and the final stack from bottom to top is [4,9].",
        "kind": "text"
      },
      {
        "heading": "Binary search",
        "body": "Search 21 in [3,8,12,21,30,42,50]. Middle index 3 (zero-based) contains 21, so one comparison finds it. Worst-case time O(log n).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "graphics-exam",
    "title": "Computer Graphics — solved exam-style questions",
    "branch": "Computer",
    "level": "Engineering",
    "semester": 3,
    "description": "Original worked practice for engineering revision; not an authenticated previous exam.",
    "sections": [
      {
        "heading": "DDA line",
        "body": "From (2,2) to (8,5), dx=6, dy=3, steps=6. Increment x by 1 and y by 0.5. Using half-up rounding, plotted points are (2,2),(3,3),(4,3),(5,4),(6,4),(7,5),(8,5).",
        "kind": "text"
      },
      {
        "heading": "2D transformation",
        "body": "Translate (3,4) by (2,-1) to (5,3). Scale the original point by (2,3) about the origin to (6,12). Rotate original point 90° counterclockwise about origin to (-4,3).",
        "kind": "text"
      },
      {
        "heading": "Clipping",
        "body": "Cohen–Sutherland encodes points relative to a rectangular window. Both endpoint outcodes zero imply acceptance; a nonzero bitwise AND implies rejection. Otherwise intersect against boundaries until accepted or rejected.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "semiconductor-exam",
    "title": "Semiconductor Devices — solved exam-style questions",
    "branch": "Electronics",
    "level": "Engineering",
    "semester": 3,
    "description": "Original worked practice for engineering revision; not an authenticated previous exam.",
    "sections": [
      {
        "heading": "Diode circuit",
        "body": "A 5 V supply drives a silicon diode and 1 kΩ resistor in series. Assuming a constant 0.7 V forward drop, I=(5−0.7)/1000=4.3 mA.",
        "kind": "text"
      },
      {
        "heading": "Transistor current",
        "body": "If a BJT operates in forward active mode with β=100 and IB=20 μA, IC≈2 mA and IE≈2.02 mA. Check bias conditions before applying this approximation.",
        "kind": "text"
      },
      {
        "heading": "Rectifier",
        "body": "For an ideal sinusoidal half-wave rectifier with peak Vm, average output over a full cycle is Vm/π. For ideal full-wave rectification it is 2Vm/π.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ooad-exam",
    "title": "OOAD — solved exam-style questions",
    "branch": "Computer",
    "level": "Engineering",
    "semester": 3,
    "description": "Original worked practice for engineering revision; not an authenticated previous exam.",
    "sections": [
      {
        "heading": "Use case",
        "body": "Library borrowing: member requests a loan; system verifies member eligibility and item availability; system records loan and due date; confirmation is returned. Alternative flow: unavailable item or ineligible member.",
        "kind": "text"
      },
      {
        "heading": "Conceptual classes",
        "body": "Candidate domain concepts: Member, BookTitle, BookCopy, Loan. A BookTitle may have multiple BookCopies; each Loan concerns one copy and one member. Avoid treating screen buttons as domain classes.",
        "kind": "text"
      },
      {
        "heading": "System sequence diagram",
        "body": "Member → System: borrow(copyId, memberId). System → Member: loan confirmation or rejection. A system sequence diagram models external actor interactions with the system as a black box.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "circuits-exam",
    "title": "Electrical Circuits — solved exam-style questions",
    "branch": "Electrical",
    "level": "Engineering",
    "semester": 3,
    "description": "Original worked practice for engineering revision; not an authenticated previous exam.",
    "sections": [
      {
        "heading": "Series circuit",
        "body": "12 V across 2 Ω and 4 Ω in series gives total resistance 6 Ω, current 2 A, and voltage drops 4 V and 8 V.",
        "kind": "text"
      },
      {
        "heading": "Maximum power",
        "body": "A Thevenin source of 12 V with Rth=3 Ω supplies maximum DC load power when RL=3 Ω. Pmax=Vth²/(4Rth)=12 W.",
        "kind": "text"
      },
      {
        "heading": "AC impedance",
        "body": "A series RLC with R=10 Ω, XL=20 Ω, XC=10 Ω has Z=10+j10 Ω, magnitude 14.14 Ω, phase +45°. Current lags voltage by 45°.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "microprocessor",
    "title": "Microprocessor Fundamentals",
    "branch": "Computer",
    "semester": 4,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "The CPU executes instructions using registers, an ALU and control logic. The program counter identifies the next instruction; the stack pointer tracks the stack.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "An 8-bit unsigned register holds 0 to 255. Adding 250 and 10 produces 4 modulo 256, with an unsigned carry.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Distinguish address bus, data bus and control bus. Explain interrupt handling and polling.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "architecture",
    "title": "Computer Organization",
    "branch": "Computer",
    "semester": 4,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Cache reduces average memory access latency by exploiting locality. Spatial locality concerns nearby addresses; temporal locality concerns repeated accesses.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "With 95% hits at 2 ns and a 50 ns additional miss penalty, average access time is 2 + 0.05×50 = 4.5 ns.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Compare direct-mapped and associative caches; explain pipelining hazards.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "compiler",
    "title": "Compiler Design",
    "branch": "Computer",
    "semester": 6,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Lexical analysis turns characters into tokens. Parsing checks grammatical structure. Semantic analysis checks meaning and types; later stages generate and optimize code.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For x = 2 + 3 * 4, multiplication has higher precedence, so the expression evaluates to 14.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain tokens, parse trees, symbol tables and intermediate representation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ai",
    "title": "Artificial Intelligence Basics",
    "branch": "Computer",
    "semester": 6,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Search explores states and actions. A* prioritizes g(n)+h(n), combining path cost and estimated remaining cost. An admissible heuristic never overestimates the optimal remaining cost.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "If g=5 and h=3, the A* priority is 8. A lower priority is expanded first, subject to implementation details.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Compare BFS, DFS, uniform-cost search and heuristic search.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ml",
    "title": "Machine Learning Fundamentals",
    "branch": "Computer",
    "semester": 7,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Supervised learning uses labeled examples; unsupervised learning discovers structure. Separate training and test data to estimate generalization.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For TP=30, FP=10, FN=5, precision=30/40=0.75 and recall=30/35≈0.857.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain overfitting, validation, regularization and class imbalance.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "security",
    "title": "Cybersecurity Fundamentals",
    "branch": "Computer",
    "semester": 6,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Confidentiality protects access, integrity protects correctness, and availability protects service continuity. Authentication establishes identity; authorization determines permitted actions.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A stolen password may be insufficient when a separate strong authentication factor is required. Least privilege limits the potential damage of compromised accounts.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain hashing versus encryption, phishing, backups and access control.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "web",
    "title": "Web Technology",
    "branch": "Computer",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "HTML structures content, CSS controls appearance, and JavaScript provides behavior. HTTP is a request-response protocol; HTTPS uses TLS to protect transport.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A GET request retrieves a resource; POST can submit data. A 404 response indicates that the requested resource was not found.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Distinguish client and server, cookies and local storage, and validation and authorization.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "automata",
    "title": "Theory of Computation",
    "branch": "Computer",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "A deterministic finite automaton has one next state for each state and input symbol. Regular languages can be recognized by finite automata.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A two-state DFA can recognize binary strings with an even number of 1s: toggle state on 1 and stay on 0; accept the even state.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Compare DFA, NFA, context-free grammar and pushdown automata.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "embedded",
    "title": "Embedded Systems",
    "branch": "Electronics",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Microcontrollers combine processing, memory and peripherals. GPIO reads and writes digital signals; timers support periodic events and PWM.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For PWM with a 10 ms period and 3 ms high time, duty cycle is 30% and frequency is 100 Hz.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain ADC resolution, interrupt latency and real-time deadlines.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "communication",
    "title": "Communication Systems",
    "branch": "Electronics",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Modulation changes a carrier property to convey information. Noise limits reliable detection; bandwidth constrains transmitted signals.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For signal power 10 mW and noise power 0.1 mW, SNR=100 or 20 dB using 10 log10(S/N).",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Compare AM, FM, digital modulation and multiplexing.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "control",
    "title": "Control Systems",
    "branch": "Electrical",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Feedback compares output with a reference. A negative-feedback system with forward gain G and feedback H has transfer function G/(1+GH) under standard linear assumptions.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "With G=10 and H=1, closed-loop gain is 10/11≈0.909.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain transient response, steady-state error and stability.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "power",
    "title": "Power Systems Fundamentals",
    "branch": "Electrical",
    "semester": 6,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Electrical power systems contain generation, transmission and distribution. Balanced three-phase real power is √3 Vline Iline cosφ.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "At 400 V line voltage, 10 A line current and power factor 0.8, balanced three-phase power is about 5.54 kW.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain transformer use, power factor, protection and transmission losses.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "measurement",
    "title": "Electrical Measurements",
    "branch": "Electrical",
    "semester": 4,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Accuracy describes closeness to a reference; precision describes repeatability. Instruments have limited resolution and may require calibration.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "If a meter reads 9.8 V for a 10 V reference, signed error is −0.2 V or −2%.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain loading effects, instrument range and uncertainty.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "concrete",
    "title": "Concrete Technology",
    "branch": "Civil",
    "semester": 4,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Concrete combines cementitious binder, water and aggregates. Water-binder ratio, compaction and curing affect strength and durability.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For 25 kg water and 50 kg cement with no other binder, water-cement mass ratio is 0.5.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain slump testing, curing and the distinction between mix design and nominal mix.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "soil",
    "title": "Soil Mechanics",
    "branch": "Civil",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Soil consists of solids, water and air. Effective stress in saturated soil is total stress minus pore water pressure.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "If total normal stress is 100 kPa and pore pressure is 30 kPa, effective stress is 70 kPa.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain void ratio, permeability, consolidation and shear strength.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "hydrology",
    "title": "Engineering Hydrology",
    "branch": "Civil",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Hydrology studies water movement and storage. Runoff depends on rainfall, infiltration, land cover and catchment conditions.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A uniform rainfall depth of 20 mm over 1 km² represents 20,000 m³ of precipitation before losses.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Distinguish rainfall intensity, runoff volume and peak discharge.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "materials",
    "title": "Engineering Materials",
    "branch": "Mechanical",
    "semester": 3,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Stress is force divided by area; strain is relative deformation. In the linear elastic region, Young's modulus is stress divided by strain.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A tensile force of 10 kN on 100 mm² gives 100 MPa normal stress.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain ductility, hardness, fatigue and the difference between yield and ultimate strength.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "heat",
    "title": "Heat Transfer",
    "branch": "Mechanical",
    "semester": 5,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Heat transfers by conduction, convection and radiation. For steady one-dimensional conduction through a plane wall, Q=kAΔT/L.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For k=0.5 W/mK, A=2 m², ΔT=20 K and L=0.1 m, conduction heat rate is 200 W.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain thermal resistance and the distinction between heat and temperature.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "manufacturing",
    "title": "Manufacturing Processes",
    "branch": "Mechanical",
    "semester": 4,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Casting shapes material in a mold; machining removes material; forming changes shape through deformation. Process choice depends on material, geometry and production volume.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "A lathe turning a 50 mm diameter workpiece at 600 rpm gives cutting speed π×0.05×600≈94.2 m/min.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Compare casting, forging, welding and machining.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "economics",
    "title": "Engineering Economics",
    "branch": "Management",
    "semester": 6,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Present value discounts future cash flows: PV=FV/(1+i)^n. Net present value adds discounted inflows and outflows.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "NPR 11,000 received in one year at 10% discount rate has present value NPR 10,000.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain NPV, payback period and opportunity cost.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "project",
    "title": "Engineering Project Management",
    "branch": "Management",
    "semester": 7,
    "level": "Engineering",
    "description": "Original engineering revision material; verify your university syllabus.",
    "sections": [
      {
        "heading": "Core concepts",
        "body": "Projects have defined scope, schedule and resources. The critical path is the longest duration path through a dependency network and determines minimum completion time under the model.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "If parallel paths have durations 8 and 11 days, the project duration is 11 days, assuming both start together and no other constraints.",
        "kind": "text"
      },
      {
        "heading": "Revision questions",
        "body": "Explain work breakdown structure, dependencies, risk registers and change control.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "math3",
    "title": "Mathematics III — revision guide",
    "branch": "Mathematics",
    "level": "Engineering",
    "description": "Original supplementary revision note; not complete syllabus coverage.",
    "sections": [
      {
        "heading": "Overview",
        "body": "Differential equations, transforms and mathematical methods. Start with the published syllabus to confirm the precise coverage.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "Solve dy/dx=2y by separation: ln|y|=2x+C, hence y=Ce^(2x), including y=0. For y(0)=3, y=3e^(2x).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "sociology",
    "title": "Applied Sociology — revision guide",
    "branch": "Management",
    "level": "Engineering",
    "description": "Original supplementary revision note; not complete syllabus coverage.",
    "sections": [
      {
        "heading": "Overview",
        "body": "Sociology examines social relationships, institutions, norms, culture and change. Engineering decisions have social consequences, including unequal access and environmental impacts.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For a rural water project, identify stakeholders, consult affected households, consider affordability and accessibility, and evaluate the social consequences of design choices.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "project1",
    "title": "Project I — software project guide",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original supplementary revision note; not complete syllabus coverage.",
    "sections": [
      {
        "heading": "Overview",
        "body": "Define a problem, identify requirements, design a small solution, implement and test it. Document assumptions, limitations and individual contributions.",
        "kind": "text"
      },
      {
        "heading": "Worked example",
        "body": "For a library application, define borrowing and return rules, model BookCopy and Loan, implement input validation, and test unavailable copies, invalid IDs and successful returns.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "arrays-lab",
    "title": "Array operations lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Use a fixed-capacity array with a separate logical length. Validate the index and capacity before insertion.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Insert 25 at index 2 in [10,20,30] by shifting from the end; result [10,20,25,30].",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test empty arrays, full capacity, first and last positions; insertion is O(n).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "list-lab",
    "title": "Singly linked list lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Each node stores data and a pointer to the next node. Maintain a head pointer; free deleted nodes.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Prepend 2 to 5 -> 8; new head is 2 and its next pointer references 5.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test empty list, single node, missing value and repeated deletion.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "stack-lab",
    "title": "Stack implementation lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Maintain a top index initially -1. Push increments top after checking capacity; pop checks underflow.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Push 10, push 20, pop returns 20; top now references 10.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test overflow, underflow and LIFO order.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "queue-lab",
    "title": "Circular queue lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Maintain front and count; enqueue index is (front+count) mod capacity. Dequeue advances front modulo capacity.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Capacity 4, front 3, count 2: next insertion index is 1.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test wraparound, empty and full states.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "sorting-lab",
    "title": "Sorting algorithms lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Insertion sort inserts each key into the sorted prefix by shifting greater values right.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "[5,2,4] becomes [2,5,4] then [2,4,5].",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Compare sorted, reversed and duplicate inputs; worst case O(n^2).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "search-lab",
    "title": "Binary search lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Maintain inclusive low and high bounds; choose mid=low+(high-low)/2 using integer division.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Search 8 in [2,4,8,12,16]; initial midpoint index 2 succeeds.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test absent targets, endpoints and empty input; requires sorted data.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dda-lab",
    "title": "DDA line drawing lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Set steps=max(abs(dx),abs(dy)); increment x and y by dx/steps and dy/steps, rounding each plotted point.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "From (0,0) to (4,2), increments are 1 and 0.5; five points are plotted including endpoints.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Handle zero-length lines and negative slopes.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "bresenham-lab",
    "title": "Bresenham line drawing lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "For 0<=slope<=1, initialize p=2dy-dx; increment x each step and y when p>=0.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For dx=5, dy=2, p=-1; first step increments x only.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Extend to steep and negative slopes using coordinate swapping or generalized error updates.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "circle-lab",
    "title": "Midpoint circle drawing lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Start at (0,r), decision parameter 1-r; exploit eightfold symmetry.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For r=5, initial decision parameter is -4.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test r=0 and symmetry; plot each unique symmetric pixel.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "transform-lab",
    "title": "2D transformation lab",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Use homogeneous coordinates for translation, scaling and rotation; matrix multiplication order matters.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Translate (2,3) by (4,-1) to (6,2).",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Verify identity transformation and inverse translation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "oop-lab",
    "title": "C++ classes and constructors lab",
    "branch": "Computer",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "A class defines data and behavior; a constructor initializes an object. Private data can be accessed through public methods.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A Rectangle initialized with width 4 and height 3 returns area 12.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test boundary values and constructor validation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "file-lab",
    "title": "C++ file handling lab",
    "branch": "Computer",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Use ifstream for reading and ofstream for writing. Check stream state before using data.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Write three records, close the stream, reopen and count three records.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Test missing files, malformed records and append versus overwrite.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "logic-lab",
    "title": "Logic gates truth-table lab",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "AND outputs one only when both inputs are one; OR outputs one when either input is one; NOT inverts.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For A=1,B=0: AND=0, OR=1, XOR=1.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Use simulator or supervised low-voltage lab equipment; verify all combinations.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "adder-lab",
    "title": "Half adder and full adder lab",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Half adder sum=A XOR B, carry=A AND B. Full adder adds carry-in.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A=1,B=1,Cin=1 gives sum=1, carry=1.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Verify all eight full-adder input combinations.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "decoder-lab",
    "title": "Binary decoder lab",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "An ideal active-high n-to-2^n decoder activates one output for each input code.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For a 3-to-8 active-high decoder, input 101 selects output 5.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Check enable pins and active-low behavior in actual IC datasheets.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "flipflop-lab",
    "title": "JK flip-flop lab",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "At the active clock edge, JK=00 holds, 01 resets, 10 sets, 11 toggles.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Starting Q=0 with J=K=1, two active edges return Q to 0.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Confirm clock edge and asynchronous input behavior.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "counter-lab",
    "title": "Binary counter lab",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "An n-bit binary up-counter wraps modulo 2^n. Ripple counters accumulate propagation delay.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A 3-bit counter advances from 111 to 000.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Verify full count cycle and reset.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ohm-lab",
    "title": "Ohm's law laboratory guide",
    "branch": "Electrical",
    "semester": 1,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "For an ohmic resistor at constant temperature, V=IR. Measure voltage across and current through a resistor.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "At 2 V across 100 ohms, predicted current is 20 mA.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Use rated low-voltage equipment under supervision; actual readings must be recorded by the student.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "kcl-lab",
    "title": "Kirchhoff current law lab",
    "branch": "Electrical",
    "semester": 2,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "At a node, algebraic current sum is zero by charge conservation.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "If 5 mA enters and 2 mA leaves one branch, 3 mA leaves the other.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Compare measured branch currents with predicted values; record uncertainty.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "diode-lab",
    "title": "Diode characteristics lab",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "A diode's forward current increases nonlinearly with voltage; reverse current is small before breakdown.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For a 5 V supply, 1 kohm series resistor and assumed 0.7 V drop, current is 4.3 mA.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Use current limiting and instructor-approved equipment; do not fabricate observations.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "rectifier-lab",
    "title": "Half and full wave rectifier lab",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Rectifiers convert alternating voltage to pulsating DC; filtering can reduce ripple.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "An ideal full-wave rectifier with 10 V peak gives mean 20/pi or about 6.37 V.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Compare simulation waveforms; do not connect student circuits directly to mains.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "db-normal",
    "title": "Database normalization",
    "branch": "Computing",
    "semester": 4,
    "level": "Bachelor",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Normalization reduces redundancy. 1NF uses atomic attributes; 2NF removes partial dependencies on candidate keys; 3NF addresses transitive dependencies under its formal conditions.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Split Student(id,deptId,deptName) into Student(id,deptId) and Department(deptId,deptName).",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Identify candidate keys and functional dependencies before decomposition.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "sql-joins",
    "title": "SQL joins and aggregation",
    "branch": "Computing",
    "semester": 4,
    "level": "Bachelor",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "INNER JOIN returns matching rows; LEFT JOIN preserves left rows even when no matching right row exists.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "GROUP BY department with COUNT(*) counts rows per department.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish WHERE from HAVING and test NULL handling.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "transactions",
    "title": "Database transactions",
    "branch": "Computing",
    "semester": 5,
    "level": "Bachelor",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "ACID describes atomicity, consistency, isolation and durability. Isolation levels balance concurrency and anomalies.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A transfer debits one account and credits another in a single transaction; on failure roll back both.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Explain dirty reads and concurrent update conflicts.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ip-subnet",
    "title": "IPv4 addressing and subnetting",
    "branch": "Computing",
    "semester": 5,
    "level": "Bachelor",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "CIDR prefix length counts network bits; ordinary IPv4 LAN usable hosts are 2^(32-prefix)-2.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A /26 subnet has 64 addresses and normally 62 usable hosts.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Identify network address, broadcast and usable range; /31 and /32 are special cases.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "osi",
    "title": "OSI and TCP/IP models",
    "branch": "Computing",
    "semester": 4,
    "level": "Bachelor",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "OSI has seven conceptual layers; TCP/IP groups network functions differently. Routers forward IP packets and switches typically forward Ethernet frames.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "DNS resolves names, TCP transports streams, IP routes packets.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Trace a web request from application to link.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "process-sync",
    "title": "Process synchronization",
    "branch": "Computer",
    "semester": 5,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Critical sections protect shared mutable state. Mutexes provide mutual exclusion; counting semaphores represent available resources.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Two concurrent increments of a shared counter need synchronization to prevent lost updates.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Explain race conditions and lock ordering.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "memory",
    "title": "Virtual memory and paging",
    "branch": "Computer",
    "semester": 5,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Virtual addresses map to physical frames through page tables. A TLB caches translations.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "With 4 KiB pages, the offset uses 12 bits.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish page faults from TLB misses.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "boolean",
    "title": "Boolean algebra and K-maps",
    "branch": "Electronics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Boolean identities simplify logic expressions. Karnaugh maps group adjacent powers of two including wraparound.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "AB + A not B = A(B+not B)=A.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Verify simplification using the truth table.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "number-systems",
    "title": "Number systems and codes",
    "branch": "Computer",
    "semester": 1,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Binary uses base 2, octal base 8 and hexadecimal base 16. Each hex digit represents four bits.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "101101 base 2 = 32+8+4+1=45 decimal = 2D hex.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Convert integers and explain two's complement.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "prob-dist",
    "title": "Probability distributions",
    "branch": "Mathematics",
    "semester": 4,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "A discrete probability mass function sums to one; a continuous density integrates to one.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For X binomial with n=3,p=.5, P(X=2)=3/8.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish expected value and variance.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "linear-systems",
    "title": "Linear equations and matrices",
    "branch": "Mathematics",
    "semester": 2,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Gaussian elimination uses elementary row operations. A nonsingular square matrix gives a unique solution for each right-hand side.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "x+y=5, x-y=1 yields x=3,y=2.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Explain pivoting and inconsistent systems.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "laplace",
    "title": "Laplace transform basics",
    "branch": "Mathematics",
    "semester": 3,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "The Laplace transform converts time-domain functions into functions of s and can simplify linear differential equations.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "L{1}=1/s for Re(s)>0; L{exp(at)}=1/(s-a) for Re(s)>a.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Practice linearity and initial-condition terms.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "fourier",
    "title": "Fourier series fundamentals",
    "branch": "Mathematics",
    "semester": 3,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Periodic functions may be represented by trigonometric series under suitable convergence conditions.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A constant periodic signal has only its DC coefficient.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish fundamental frequency and harmonics.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "beam",
    "title": "Beam shear and bending moment",
    "branch": "Civil",
    "semester": 4,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "For a simply supported beam, vertical reactions follow force and moment equilibrium.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A central 8 kN load on a 4 m span gives reactions 4 kN each and maximum moment 8 kNm.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Draw shear and bending diagrams with a consistent sign convention.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "leveling-lab",
    "title": "Leveling practical guide",
    "branch": "Civil",
    "semester": 3,
    "level": "Engineering",
    "description": "Original laboratory guide; record actual observations.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Set up the level, take backsight on a benchmark and foresight on the target.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Benchmark 100 m, BS 1.2 m, FS 1.7 m gives target RL 99.5 m.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Record actual field readings and check closure.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "water-supply",
    "title": "Water supply engineering",
    "branch": "Civil",
    "semester": 6,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Water treatment may involve coagulation, sedimentation, filtration and disinfection depending on source quality.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A demand of 100 L/person/day for 500 people is 50,000 L/day before allowances.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Explain storage, losses and safe water quality monitoring.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "transport",
    "title": "Transportation engineering",
    "branch": "Civil",
    "semester": 6,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Road design considers traffic, geometry, pavement, drainage and safety.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "At 60 km/h, a vehicle moves about 16.7 m/s.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish stopping sight distance from overtaking sight distance.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "power-electronics",
    "title": "Power electronics",
    "branch": "Electrical",
    "semester": 6,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Power semiconductor switches convert and regulate electrical energy; converter types include rectifiers and inverters.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "An ideal buck converter with 12 V input and duty ratio .25 gives 3 V in continuous conduction.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Explain switching losses and filtering.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ac-machines",
    "title": "AC machine speed and slip",
    "branch": "Electrical",
    "semester": 5,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Synchronous speed depends on frequency and pole count; induction motor rotor speed is normally lower in motoring operation.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "At 50 Hz and four poles, synchronous speed is 1500 rpm; rotor speed 1470 rpm gives 2% slip.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Compare induction and synchronous motor operation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "renewable",
    "title": "Renewable energy fundamentals",
    "branch": "Electrical",
    "semester": 6,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Photovoltaics convert sunlight into DC electricity; output depends on irradiance, temperature and system losses.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A 200 W panel at four equivalent peak-sun hours yields 0.8 kWh before losses.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish rated power and daily energy.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "refrigeration",
    "title": "Refrigeration and air conditioning",
    "branch": "Mechanical",
    "semester": 5,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "A refrigeration system transfers heat from a cooler region to a warmer sink using work.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Cooling capacity 3 kW with input 1 kW gives COP=3.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Describe compressor, condenser, expansion device and evaporator.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "pumps",
    "title": "Pumps and turbines",
    "branch": "Mechanical",
    "semester": 5,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Pumps add energy to fluids; turbines extract energy. Hydraulic power is rho*g*Q*H.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "Water flow .01 m3/s at 10 m head gives approximately 981 W hydraulic power.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Distinguish hydraulic power and shaft power.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cad",
    "title": "Engineering CAD fundamentals",
    "branch": "Mechanical",
    "semester": 3,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "CAD represents geometry using drawing entities or parametric features; constraints define relationships.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A rectangle constrained to width 40 mm and height 20 mm has area 800 mm2.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Use consistent units and dimensions; verify drawing scale.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ethics",
    "title": "Engineering ethics",
    "branch": "Management",
    "semester": 7,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Professional ethics emphasizes public safety, competence, honesty and accountability.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "If a test reveals unsafe equipment, report the issue and do not misrepresent results.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Discuss conflicts of interest and responsible reporting.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "research",
    "title": "Research methods",
    "branch": "Management",
    "semester": 7,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "Research begins with a clear question and appropriate method. Distinguish correlation from causation.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "A survey of 50 students measures reported study habits but does not itself prove their effect on grades.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Discuss sampling bias, informed consent and reproducibility.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "technical-writing",
    "title": "Technical report writing",
    "branch": "Management",
    "semester": 3,
    "level": "Engineering",
    "description": "Original revision guide; verify your syllabus.",
    "sections": [
      {
        "heading": "Theory and objectives",
        "body": "A report documents objectives, methods, results, analysis and limitations. Cite sources and distinguish observations from predictions.",
        "kind": "text"
      },
      {
        "heading": "Worked example / expected result",
        "body": "For a lab, label the theoretical current separately from the measured current and explain discrepancy.",
        "kind": "text"
      },
      {
        "heading": "Procedure checks and viva preparation",
        "body": "Use consistent units, figure labels and references.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "pointers",
    "title": "Pointers and memory",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A pointer stores an address; dereference only a valid pointer.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "int x=7; int *p=&x; *p=9; changes x to 9.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "recursion",
    "title": "Recursion",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A recursive function needs a terminating base case and progress toward it.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "factorial(4)=24; factorial(0)=1.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "strings",
    "title": "C strings",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A C string ends in a null character; capacity must include it.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "cat occupies four char slots.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "structs",
    "title": "C structures",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A struct groups heterogeneous fields.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A record can contain int id and char name[40].",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dynamic-memory",
    "title": "Dynamic allocation",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Check malloc for failure and free owned memory when finished.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Ten int objects need 10*sizeof(int) bytes.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "templates",
    "title": "C++ templates",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Templates parameterize functions and classes.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A generic max function can work with int or double.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "inheritance",
    "title": "Virtual functions",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Virtual methods allow dynamic dispatch through base references.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A derived override runs when a base reference refers to the derived object.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "exceptions",
    "title": "C++ exceptions",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Exceptions propagate to a matching handler; RAII handles resource cleanup.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Throw invalid_argument for a rejected input.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "hashing",
    "title": "Hash tables",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Hash functions map keys to buckets; collisions require resolution.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "10 and 17 both map to 3 using mod 7.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "trees",
    "title": "Binary search trees",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A BST orders keys by subtree; cost depends on height.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Insert 8,3,10 to obtain root 8 with children 3 and 10.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "avl",
    "title": "AVL trees",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Rotations restore the balance invariant after updates.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Insert 30,20,10 and rotate right to make 20 the root.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "heaps",
    "title": "Binary heaps",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A min heap keeps each parent no greater than its children.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "The minimum of heap [2,5,4,9] is 2.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "graphs",
    "title": "Graph representation",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Lists require O(V+E) space; matrices require O(V^2).",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "An undirected edge is stored in both adjacency lists.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "bfs",
    "title": "Breadth-first search",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "BFS uses a queue and finds unweighted shortest-path distances.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A linked to B,C and B to D yields A,B,C,D with that neighbor order.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dfs",
    "title": "Depth-first search",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "DFS uses a stack or recursion to follow a branch before backtracking.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A-B-C visited from A gives A,B,C.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dijkstra",
    "title": "Dijkstra algorithm",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Relax edges with nonnegative weights in order of smallest tentative distance.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A-B=2, B-C=3, A-C=9 gives shortest A-C distance 5.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "merge-sort",
    "title": "Merge sort",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Split, recursively sort, and merge in O(n log n) time.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Merge [1,5] and [2,4] to get [1,2,4,5].",
        "kind": "text"
      }
    ]
  },
  {
    "id": "quick-sort",
    "title": "Quicksort",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Partition around a pivot and recurse; worst case O(n^2).",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Pivot 4 in [7,2,4] can produce [2,4,7].",
        "kind": "text"
      }
    ]
  },
  {
    "id": "complexity",
    "title": "Asymptotic notation",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Big O gives an asymptotic upper bound.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "3n^2+5n+7 is O(n^2).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dynamic-programming",
    "title": "Dynamic programming",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Reuse overlapping subproblem solutions when optimal substructure applies.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Fibonacci tabulation computes each term once.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "greedy",
    "title": "Greedy algorithms",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Local choices need a problem-specific correctness argument.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Earliest-finish selection maximizes compatible unweighted intervals.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "deadlock",
    "title": "Deadlocks",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Four necessary conditions are mutual exclusion, hold-and-wait, no preemption and circular wait.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A holds L1 waiting for L2 while B holds L2 waiting for L1.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "scheduling",
    "title": "CPU scheduling",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Scheduling trades throughput, fairness and latency.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "FCFS bursts 3,5 arriving together give waits 0,3.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "file-systems",
    "title": "File systems",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "File systems organize names, metadata and allocated storage.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 9 KiB file needs three 4 KiB blocks before metadata.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cache-mapping",
    "title": "Cache mapping",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Direct mapping assigns a memory block to one cache line.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Block 19 maps to line 3 in a 16-line cache.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "pipeline",
    "title": "Instruction pipelines",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Pipeline stages overlap instructions; hazards may stall progress.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Five ideal stages finish ten instructions in fourteen cycles.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "assembly",
    "title": "Assembly operands",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Immediate operands are constants; register operands identify registers.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Immediate 5 is a value rather than a memory address.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "relational-algebra",
    "title": "Relational algebra",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Selection filters rows; projection selects attributes.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Select salary>50000 then project name.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "indexes",
    "title": "Database indexes",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Indexes accelerate certain queries but add write and storage costs.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A B-tree index supports range queries.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "rest",
    "title": "HTTP resource APIs",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Resource-oriented APIs use HTTP methods and enforce authorization.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "GET /books/12 retrieves a permitted book representation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dns",
    "title": "DNS",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "DNS resolves domain names to resource records.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "An A record holds an IPv4 address.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "routing",
    "title": "Routing tables",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Forwarding typically uses longest matching prefix.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A matching /24 wins over a /16.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "tcp",
    "title": "TCP transport",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Sequence numbers and retransmissions support an ordered byte stream.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A lost segment can be retransmitted before delivery.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "crypto",
    "title": "Cryptography concepts",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Encryption, hashing and signatures serve different purposes.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A password hash is not designed for reversible decryption.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "git",
    "title": "Git workflows",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Commits record snapshots and branches reference histories.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Commit a feature branch and merge following review.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "html-forms",
    "title": "Accessible web forms",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Labels associate descriptions with inputs; server validation remains essential.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "label for=email associates with input id=email.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "unit-tests",
    "title": "Unit testing",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A test compares controlled input with expected behavior.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Check add(2,3)=5 and add(0,0)=0.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "requirements",
    "title": "Software requirements",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Functional requirements describe behavior; quality constraints specify measurable properties.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Search returns matches; a latency target defines speed.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "uml",
    "title": "UML associations",
    "branch": "Computer",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Multiplicities describe the number of related instances.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "One customer may have many orders.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "agile",
    "title": "Iterative development",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Feedback informs small working increments.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A review demonstrates a feature and gathers feedback.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "logic-min",
    "title": "Logic minimization",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Simplification preserves the truth table while reducing expression size.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "AB+A(not B)=A.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "multiplexer",
    "title": "Multiplexers",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Select signals determine which input reaches the output.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 4-to-1 MUX needs two select bits.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "registers",
    "title": "Shift registers",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Clocked stages transfer stored bits.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "1011 shifted right with zero fill becomes 0101.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "adc",
    "title": "ADC resolution",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "An ideal n-bit ADC provides 2^n code levels.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "8 bits over 5 V gives nominal 5/256 V steps.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "transistor-bias",
    "title": "BJT biasing",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Biasing establishes the desired operating point.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Beta 100 and base current 20 uA give about 2 mA collector current in active operation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "opamp",
    "title": "Operational amplifiers",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Ideal negative-feedback analysis assumes negligible input current.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Rf=10k and Rin=2k give inverting gain -5.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "filters",
    "title": "RC filters",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A first-order RC low-pass cutoff is 1/(2 pi R C).",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "R=1k and C=1uF give approximately 159 Hz.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "sampling",
    "title": "Sampling theorem",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Sampling too slowly can cause aliasing.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 4 kHz bandlimited signal needs more than 8 ksample/s in practice.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "modulation",
    "title": "Digital modulation",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Symbols alter carrier amplitude, phase or frequency.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "QPSK represents two bits per ideal symbol.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "antenna",
    "title": "Antennas",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Wavelength in free space equals c/f.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "At 300 MHz wavelength is approximately 1 m.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "thevenin",
    "title": "Thevenin circuits",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A linear two-terminal network has an equivalent voltage source and series impedance.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "12 V and 3 ohm series resistance drive 2 A into a 3 ohm load.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "norton",
    "title": "Norton circuits",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "A linear two-terminal network has an equivalent current source and parallel impedance.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "12 V Thevenin voltage and 3 ohm resistance yield 4 A Norton current.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ac-phasor",
    "title": "AC phasors",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Complex phasors represent sinusoidal steady-state quantities.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A pure inductor has impedance j omega L.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "rlc",
    "title": "Series resonance",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "At resonance inductive and capacitive reactances cancel.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Ideal series RLC impedance becomes R.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "three-phase",
    "title": "Three-phase circuits",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Balanced star line voltage equals sqrt(3) times phase voltage.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "230 V phase gives about 398 V line voltage.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "pf",
    "title": "Power factor",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Power factor is real power divided by apparent power.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "4 kW at 0.8 PF implies 5 kVA.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "transformers",
    "title": "Transformer basics",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Ideal turns ratio equals voltage ratio.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 10:1 ratio transforms 230 V to 23 V.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dc-machines",
    "title": "DC machines",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Torque depends on flux and armature current.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Doubling current at fixed flux approximately doubles torque.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "protection",
    "title": "Electrical protection",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Protective devices isolate faults under coordinated settings.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Fuse selection requires applicable ratings and design conditions.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "battery",
    "title": "Battery energy",
    "branch": "Electrical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Nominal energy in Wh equals voltage times Ah.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "12 V times 20 Ah gives 240 Wh.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "statics",
    "title": "Static equilibrium",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Net force and moment must be zero.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "10 N at 2 m perpendicular distance gives 20 Nm.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "trusses",
    "title": "Pin-jointed trusses",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Ideal truss members carry axial loads.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "At an unloaded joint with two noncollinear members, both carry zero force.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "torsion",
    "title": "Circular shaft torsion",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Under elastic torsion shear stress grows linearly with radius.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "The center of a solid circular shaft has zero torsional shear stress.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "deflection",
    "title": "Beam deflection",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Elastic deflection depends on loading and flexural rigidity.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Greater EI reduces deflection when other conditions remain fixed.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cement",
    "title": "Concrete constituents",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Cement hydrates with water; aggregates influence properties.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Moist aggregates affect mixing-water requirements.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "compaction",
    "title": "Soil compaction",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Compaction mechanically reduces air voids.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Dry density equals bulk density divided by 1+water content.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "foundation",
    "title": "Foundations",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Foundations transfer structural loads to soil.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "200 kN on 2 m2 produces 100 kPa average pressure.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "retaining",
    "title": "Retaining walls",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Checks include sliding, overturning and bearing.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Drainage reduces hydrostatic pressure behind walls.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "open-channel",
    "title": "Open-channel discharge",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Discharge is cross-sectional area times mean velocity.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "2 m2 times 1.5 m/s gives 3 m3/s.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "pipe-loss",
    "title": "Pipe head loss",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Darcy-Weisbach loss is f(L/D)v^2/(2g).",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "At fixed f,L,D, doubling velocity quadruples loss.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "quantity",
    "title": "Quantity estimation",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Use geometric dimensions and consistent units.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 4 by 3 by .15 m slab has volume 1.8 m3.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "construction",
    "title": "Construction dependencies",
    "branch": "Civil",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Activity dependencies constrain completion time.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Two sequential activities lasting 2 and 4 days take 6 days.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "thermo-laws",
    "title": "Thermodynamic laws",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "For a closed system, energy change is heat added minus work done.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "500 J heat and 200 J work give 300 J energy rise.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "gas-laws",
    "title": "Ideal gas law",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "pV=nRT uses absolute temperature.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "At fixed V and n, doubling absolute T doubles p.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cycles",
    "title": "Heat engine efficiency",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Efficiency is net work divided by heat input.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "300 J work from 1000 J heat gives 30%.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "convection",
    "title": "Convection",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Convective heat transfer is hA times temperature difference.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "h=10,A=2,delta T=15 gives 300 W.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "radiation",
    "title": "Thermal radiation",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Blackbody emitted flux scales with absolute temperature to the fourth power.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Doubling T increases blackbody emission sixteenfold.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "gears",
    "title": "Gear trains",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Speed ratio follows tooth counts.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "20-tooth driver at 600 rpm drives 60 teeth at 200 rpm.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "bearings",
    "title": "Bearings",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Bearings support motion and loads; lubrication reduces wear.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Selection considers radial and axial loading.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "welding",
    "title": "Welding principles",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Joining procedure influences mechanical properties and defects.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Inspect for cracking, porosity and incomplete fusion.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "metrology",
    "title": "Measurement uncertainty",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Calibration compares a measurement instrument against a reference.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A 0.02 mm least count gives nominal reading increments.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "quality",
    "title": "Quality control",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Quality control checks output; assurance improves processes.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Control charts flag unusual process variation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "vectors",
    "title": "Vector dot product",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Dot product sums products of corresponding components.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "(1,2) dot (3,4)=11.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "derivatives",
    "title": "Differentiation",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "The product rule is (uv)'=u'v+uv'.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Derivative of x^3 is 3x^2.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "integrals",
    "title": "Integration",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Integration reverses differentiation under suitable conditions.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Integral of 2x is x^2+C.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ode",
    "title": "Separable ODEs",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Rearrange separable equations and integrate both sides.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "dy/dx=3y yields y=C exp(3x).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "eigen",
    "title": "Eigenvalues",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "An eigenvector satisfies Av=lambda v with v nonzero.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "diag(2,5) has eigenvalues 2 and 5.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "correlation",
    "title": "Correlation",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Correlation measures association, not causation.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Perfect increasing linear association has r=1.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "hypothesis",
    "title": "Hypothesis testing",
    "branch": "Mathematics",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Compare a p-value against a prespecified significance threshold under the test assumptions.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "p=.03 is below alpha=.05.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "interest",
    "title": "Compound interest",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Compound interest includes interest accumulated in earlier periods.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "1000 at 10% for two annual periods becomes 1210.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "budgeting",
    "title": "Budgets",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Budgets estimate income and expenditure.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "50000 minus 42000 gives planned surplus 8000.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "balance-sheet",
    "title": "Balance sheets",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Assets equal liabilities plus equity.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "100000 assets minus 60000 liabilities gives 40000 equity.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cash-flow",
    "title": "Cash flow",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Accrual profit and cash receipts are distinct.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "A credit sale can increase profit before cash arrives.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "banking-basics",
    "title": "Banking fundamentals",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Banks intermediate funds and manage credit and liquidity risks.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Interest income from loans is accompanied by default risk.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "inventory",
    "title": "Inventory control",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Reorder point accounts for lead-time demand and safety stock.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Demand 10/day for 4 days plus 5 safety units gives 45.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "telecom-basics",
    "title": "Telecommunications",
    "branch": "Electronics",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Access, transport and core networks connect services.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Fiber carries optical signals.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "petroleum-basics",
    "title": "Fuel inventory logistics",
    "branch": "Mechanical",
    "level": "Engineering",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Fuel distribution requires stock accounting and safety compliance.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Opening stock plus receipts minus issues predicts closing stock.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "public-admin",
    "title": "Public administration",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Public institutions implement lawful policies and deliver accountable services.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Publish service requirements and decision criteria.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "procurement",
    "title": "Procurement fundamentals",
    "branch": "Management",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Procurement requires applicable rules, fairness and documented evaluation.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Use consistent evaluation criteria and verify current law.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "data-privacy",
    "title": "Data privacy",
    "branch": "Computing",
    "level": "Bachelor",
    "description": "Original concise revision card; not verified curriculum mapping.",
    "sections": [
      {
        "heading": "Key concept",
        "body": "Minimize data collection and restrict access and retention.",
        "kind": "text"
      },
      {
        "heading": "Worked illustration",
        "body": "Do not expose private student grades to unrelated users.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-array-detail",
    "title": "Array operations and complexity",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "An array stores elements at consecutive addresses. In a zero-based array of elements of size w, address(a[i]) = base + i*w. Random access is O(1); traversal is O(n). Inserting at index p requires shifting elements p through n-1 one position right. Deletion shifts subsequent elements left. Capacity is allocated storage; length is the number of occupied elements.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For [10,20,30,40,50], insert 25 at index 2. Shift 50,40,30 right in that order, then assign a[2]=25. Result [10,20,25,30,40,50]. Delete index 3: remove 30 and shift 40,50 left. Result [10,20,25,40,50]. With base address 1000 and 4-byte integers, a[3] begins at 1012.",
        "kind": "text"
      },
      {
        "heading": "Practical C function",
        "body": "int insert(int a[], int *n, int cap, int p, int v) {\n    if (*n >= cap || p < 0 || p > *n) return 0;\n    for (int i=*n; i>p; --i) a[i]=a[i-1];\n    a[p]=v; ++*n; return 1;\n}",
        "kind": "code"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why shift backwards during insertion? Forward shifting overwrites unread values. When is insertion O(1)? At the end if spare capacity exists. Why validate position? To avoid out-of-bounds access.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-stack-expressions",
    "title": "Stacks and expression evaluation",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A stack follows last-in-first-out order. Infix notation places an operator between operands; postfix places it after operands. In postfix evaluation, push operands. For a binary operator, pop right operand first, then left operand, compute left op right, and push the result. A valid expression leaves exactly one value.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Convert (A+B)*C to postfix: AB+C*. Evaluate 5 2 - 4 *: push 5,2; subtraction gives 3; push 4; multiplication gives 12. For 8 2 /, the result is 4, not 0.25. Processing n tokens takes O(n) time and O(n) worst-case auxiliary space.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What is underflow? Popping an empty stack. Why use parentheses in infix conversion? To override precedence. What happens if two values remain at the end? The postfix expression is malformed.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-queue-detail",
    "title": "Linear and circular queues",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A queue follows first-in-first-out order. A linear array queue may waste freed slots when its rear reaches the end. A circular queue reuses space by modular arithmetic. With capacity C, front f and count n, the next insertion index is (f+n)%C. Empty when n=0; full when n=C.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Capacity 5, front=3, count=2, occupied indices 3 and 4. Enqueue 30 at (3+2)%5=0. Dequeue the oldest item: front becomes 4, count returns to 2. Both operations are O(1).",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What is false overflow? A linear queue cannot append despite free earlier slots. How does count distinguish full from empty? Both may otherwise have identical front/rear values.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-linked-detail",
    "title": "Linked lists and pointer tracing",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A singly linked node contains data and a next pointer. The head points to the first node or NULL. To insert after node p, set new->next=p->next before p->next=new. For deletion, unlink the target, then free it. A doubly linked list also stores previous pointers and requires consistent updates in both directions.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Starting with 10 -> 20 -> 30, insert 25 after 20 by linking 25 to 30 and 20 to 25. Delete 20 by changing 10's next to 25, then release 20. Searching for a value costs O(n); insertion after a known node costs O(1).",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why retain a temporary pointer when deleting? To preserve the node address for freeing. What is a dangling pointer? A pointer referencing storage whose lifetime ended. Why avoid dereferencing NULL? It is not a valid object address.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-tree-traversal",
    "title": "Tree traversals and binary search trees",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A tree is a connected acyclic graph. A rooted binary tree has at most two children per node. Preorder visits root,left,right; inorder visits left,root,right; postorder visits left,right,root. Level order uses a queue. In a BST with distinct keys, left subtree keys are smaller and right subtree keys larger.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Insert 50,30,70,20,40,60,80. Preorder: 50,30,20,40,70,60,80. Inorder: 20,30,40,50,60,70,80. Postorder: 20,40,30,60,80,70,50. Searching for 60 follows 50,70,60. Each traversal takes O(n); search O(h) for height h.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why is inorder sorted in a BST? The ordering invariant holds recursively. What are the deletion cases? Leaf, one child, two children. A two-child node may be replaced by its inorder successor and that successor removed.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-sort-comparison",
    "title": "Sorting algorithms comparison",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Bubble sort swaps adjacent out-of-order items; selection sort selects a minimum each pass; insertion sort inserts a key into a sorted prefix. Their typical worst-case time is O(n^2). Merge sort divides then merges in O(n log n), usually with O(n) extra array space. Quicksort partitions and recurses, averaging O(n log n) under suitable pivot assumptions but worst case O(n^2). Stability preserves relative order of equal keys.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Insertion sort on [7,3,5,2]: after key 3: [3,7,5,2]; key 5: [3,5,7,2]; key 2: [2,3,5,7]. Selection sort makes three nontrivial outer passes for four elements. Optimized bubble and insertion sort can run in O(n) on already sorted arrays.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Which sorting algorithm is naturally suitable for small nearly sorted arrays? Insertion sort. Why can quicksort degrade? Repeated highly unbalanced partitions. Is ordinary selection sort stable? Generally no.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "dsa-graph-path",
    "title": "Graph traversal and shortest paths",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A graph consists of vertices and edges. BFS uses a queue and finds minimum edge-count paths in an unweighted graph; DFS uses a stack or recursion. With adjacency lists both take O(V+E). Dijkstra computes shortest weighted paths when all weights are nonnegative by repeatedly settling the smallest tentative distance and relaxing outgoing edges.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Edges A-B=4, A-C=1, C-B=2, B-D=1, C-D=5. From A: initially B=4,C=1; settle C and update B=3,D=6; settle B and update D=4; settle D. Shortest A-D route A-C-B-D has weight 4.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why not use BFS for arbitrary weighted edges? Minimum edge count may not minimize cost. Why is a visited set needed? To avoid repeated visits and cycles. Which algorithm handles negative edge weights without reachable negative cycles? Bellman-Ford.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cg-raster-detail",
    "title": "Raster display and coordinate systems",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Raster displays represent images as a grid of pixels. Resolution gives pixel dimensions; color depth is bits used per pixel. A framebuffer stores pixel values. In common screen coordinates x increases right and y increases downward, unlike the usual Cartesian y direction.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "A 1920 by 1080 image with 24 bits per pixel requires 1920*1080*3=6,220,800 bytes for uncompressed RGB data, ignoring padding and metadata. This is about 5.93 MiB.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Differentiate raster and vector graphics. Raster stores samples; vector stores geometric descriptions. Define refresh rate: display updates per second. Define aliasing: artifacts from inadequate sampling of detail.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cg-dda-detail",
    "title": "DDA line drawing with numerical example",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Digital Differential Analyzer uses increments dx/steps and dy/steps, where steps=max(abs(dx),abs(dy)). Starting at the first endpoint, plot rounded coordinates for steps+1 samples. If steps=0, plot a single point. Floating-point arithmetic and rounding are characteristic of DDA.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Draw (2,2) to (7,5): dx=5,dy=3,steps=5,xinc=1,yinc=.6. Unrounded y values: 2,2.6,3.2,3.8,4.4,5. Rounded pixels: (2,2),(3,3),(4,3),(5,4),(6,4),(7,5).",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why choose maximum coordinate difference? It limits each increment magnitude to one. What is the time complexity? O(max(abs(dx),abs(dy))+1). How to handle a vertical line? x increment is zero.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cg-bresenham-detail",
    "title": "Bresenham line algorithm",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "For a line with 0<=dy<=dx and increasing x, initialize p=2dy-dx. At each step increment x; if p>=0 also increment y and add 2dy-2dx to p, otherwise add 2dy. Other octants need appropriate coordinate swapping and direction handling.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "From (0,0) to (5,3), initial p=1. Plot (0,0); p>=0 gives (1,1),p=-3; then (2,1),p=3; (3,2),p=-1; (4,2),p=5; (5,3). This tie rule uses diagonal step when p=0.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why is Bresenham efficient? It uses incremental integer arithmetic. Compare DDA: DDA generally uses fractional increments and rounding. What happens for steep slopes? Interchange the major and minor axes or use an all-octant formulation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cg-transform-detail",
    "title": "2D homogeneous transformations",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Using column vectors [x,y,1]^T, translation adds tx,ty; scaling multiplies x and y by sx,sy; counterclockwise rotation about origin maps x'=x cos(theta)-y sin(theta), y'=x sin(theta)+y cos(theta). To rotate about point c, translate by -c, rotate, then translate by +c.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Point (2,3), scale by (2,1) to (4,3), then translate by (5,-1) to (9,2). If translation occurs first, (7,2) scales to (14,2). Rotate (3,4) by 90 degrees CCW to (-4,3).",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why use homogeneous coordinates? Translation and other affine transforms can be composed as matrix multiplication. Is composition commutative? Generally no. What is reflection across x-axis? (x,-y).",
        "kind": "text"
      }
    ]
  },
  {
    "id": "cg-clipping-detail",
    "title": "Cohen-Sutherland line clipping",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Assign each endpoint a four-bit outcode indicating left, right, below or above the clipping window. If both codes are zero accept; if bitwise AND is nonzero reject; otherwise intersect an outside endpoint with a relevant window boundary, update its code, and repeat.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Window x in [0,10], y in [0,8]. Line (-2,4) to (12,4) is horizontal. Clip the left endpoint to (0,4) and right to (10,4). Both codes then zero. A line entirely to the left has common left bit and is rejected.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Differentiate clipping and window-to-viewport mapping. Clipping removes invisible parts; mapping transforms retained coordinates. What if both endpoints are outside? The line can still intersect the window.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ooad-usecase-detail",
    "title": "Use-case modeling and scenarios",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A use case describes an actor's goal and observable system behavior. Include primary actor, preconditions, trigger, success scenario, alternate flows and postconditions. Include relationships factor required common behavior; extend relationships add conditional behavior at extension points; neither represents arbitrary chronological order.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Library borrow use case: Member requests a copy; system validates membership and availability; creates Loan with due date; marks copy on loan; confirms. Alternative: if copy unavailable, reject or offer reservation. Postcondition on success: one active loan recorded.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What is an actor? An external role interacting with the system. Is a database always an actor? No, internal implementation is not an external role. What is a precondition? A state assumed true before execution.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ooad-domain-detail",
    "title": "Domain modeling and conceptual classes",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Domain models represent real-world concepts, attributes and associations, not implementation screens or database tables by default. Identify candidate nouns, remove duplicates and irrelevant concepts, and distinguish values from objects with identity. Add multiplicity based on domain rules.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For a library: BookTitle describes ISBN and title; BookCopy has copy ID and availability; Member has member ID; Loan records dates. One BookTitle has multiple copies. One Loan refers to one Member and one Copy. A copy may have many historical loans but at most one active loan under the stated rule.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why distinguish BookTitle and BookCopy? Multiple physical copies share a title but have independent circulation status. Is a search button a conceptual class? Normally not. What is multiplicity? The allowed count of related instances.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "ooad-ssd-detail",
    "title": "System sequence diagrams and contracts",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A system sequence diagram treats the system as a black box and records actor-to-system events and responses. An operation contract describes preconditions and postconditions, including object creation, attribute changes and association changes, rather than internal algorithm steps.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Operation borrow(memberId,copyId): preconditions member and copy exist, member eligible, copy available. Success postconditions: Loan created, associated with member and copy, due date assigned, copy status changed to on loan. Alternative failure must leave circulation state unchanged.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "How is SSD different from a design sequence diagram? The latter shows collaborating internal objects. Why write postconditions? They specify observable state changes independently of implementation.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "electronics-diode-detail",
    "title": "PN junction and diode circuits",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A PN junction forms a depletion region and built-in electric field. Forward bias reduces the barrier and increases current; reverse bias widens depletion and allows small leakage until breakdown. A constant forward-drop approximation is useful for simple circuits, but actual voltage depends on current and temperature.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "A 9 V source with a silicon diode modeled at .7 V and a 1 kohm series resistor gives I=(9-.7)/1000=8.3 mA. Resistor power is I^2 R=68.9 mW. The assumed diode dissipates about 5.81 mW.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why is a series resistor used? To limit current. Does every silicon diode have exactly .7 V forward drop? No. What happens at reverse breakdown? Current can rise sharply; safe operation depends on device type and current limiting.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "electronics-rectifier-detail",
    "title": "Rectifiers and smoothing filters",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "An ideal half-wave rectifier conducts one half-cycle; a full-wave rectifier uses both. For sinusoidal peak Vm and ideal resistive load, half-wave DC average Vm/pi; full-wave DC average 2Vm/pi. Full-wave ripple frequency is twice input frequency. A reservoir capacitor charges near peaks and discharges into load between peaks.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For Vm=12 V, half-wave average 3.82 V and full-wave average 7.64 V. For 50 Hz full-wave input, ripple frequency is 100 Hz. Approximate capacitor ripple with small ripple and nearly constant 0.05 A load, C=1000 uF: delta V=I/(fC)=.5 V.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why does full-wave rectification have less time between peaks? Both half cycles supply current. What is PIV? Peak inverse voltage the diode must withstand; required rating depends on topology.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "electronics-bjt-detail",
    "title": "BJT configurations and current gains",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A bipolar junction transistor has emitter, base and collector. In forward active operation, base-emitter junction is forward biased and base-collector reverse biased. IE=IC+IB, beta=IC/IB, alpha=IC/IE=beta/(beta+1). Common emitter provides useful voltage and current gain and often inverts the signal.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For beta=120 and IB=25 uA, IC=3 mA and IE=3.025 mA. Alpha=120/121=.9917. If VCC=10 V and RC=2 kohm, estimated collector voltage is 10-6=4 V; verify active-region bias before using this result.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What is cutoff? Very little collector current in an idealized model. What is saturation? Both junctions forward biased; active-region beta relation is no longer reliable. Why bias a transistor? To establish a suitable operating point.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "electronics-fet-detail",
    "title": "JFET and MOSFET fundamentals",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A field-effect transistor controls channel conduction by an electric field. A JFET commonly uses a reverse-biased gate junction; a MOSFET uses an insulated gate. Enhancement MOSFET channel conduction depends on gate-source voltage, threshold and operating region. Gate DC current is typically small, but charging gate capacitance requires current during switching.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "If an on-state MOSFET has RDS(on)=.1 ohm and current 2 A under the specified gate drive and temperature, conduction loss I^2R=.4 W. This excludes switching losses.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why is threshold voltage not a guarantee of low on-resistance? It is specified at a small test current. What is input impedance? The effective opposition to input signal current. Compare BJT and FET control mechanisms.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "electronics-amplifier-detail",
    "title": "Common emitter amplifier small-signal gain",
    "branch": "Electronics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A biased common-emitter circuit amplifies small variations around a DC operating point. The approximate intrinsic emitter resistance at room temperature is re=26 mV/IE. With emitter AC bypassed and negligible transistor output resistance, voltage gain from base to collector is approximately -(RC parallel RL)/re. Actual gain depends on source loading and transistor parameters.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "If IE=1 mA, re approximately 26 ohms. With RC=2 kohm and RL=2 kohm, effective collector resistance is 1 kohm. Approximate gain=-1000/26=-38.5. A 5 mV small input variation gives about -0.192 V output variation under assumptions.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why is output inverted? Higher base current raises collector current and increases the drop across RC, reducing collector voltage. Why use emitter degeneration? To improve linearity and bias stability at the cost of gain.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "math3-ode-detail",
    "title": "First-order linear differential equations",
    "branch": "Mathematics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A first-order linear ODE has form dy/dx+P(x)y=Q(x). The integrating factor is exp(integral P dx). Multiplying by it makes the left side the derivative of IF*y. Integrate both sides and solve for y; use initial conditions to determine constants.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Solve y'+2y=6, y(0)=1. IF=e^(2x). Then (e^(2x)y)'=6e^(2x). Integrate: e^(2x)y=3e^(2x)+C. Thus y=3+Ce^(-2x). Initial condition gives C=-2, so y=3-2e^(-2x).",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What distinguishes linear from nonlinear ODEs? y and derivatives appear only linearly with coefficients depending on the independent variable. Verify by substitution: derivative 4e^(-2x), plus 2y yields 6.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "math3-laplace-detail",
    "title": "Laplace transforms and initial value problems",
    "branch": "Mathematics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "The Laplace transform is integral from 0 to infinity of e^(-st)f(t) dt when it converges. L{1}=1/s; L{e^(at)}=1/(s-a); L{f'}=sF(s)-f(0). Transforming differential equations can turn them into algebraic equations.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Solve y'+2y=0, y(0)=5. Transform: sY-5+2Y=0; Y=5/(s+2). Invert to y=5e^(-2t). For L{t}, integration gives 1/s^2 for Re(s)>0.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why use the transform? It incorporates initial conditions and simplifies many linear systems. What is inverse Laplace transform? Recovery of a time-domain function from its transform.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "math3-numerical-detail",
    "title": "Newton-Raphson numerical method",
    "branch": "Mathematics",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Newton-Raphson approximates a root of f(x)=0 by x_next=x-f(x)/f'(x). It requires a nonzero derivative at iterates and a suitable starting guess; near a simple root convergence can be quadratic.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "Find sqrt(2) using f=x^2-2, x0=1.5. x1=1.5-(2.25-2)/3=1.4166667. x2=(1.4166667+2/1.4166667)/2 approximately 1.4142157. Compare residual |x^2-2| and successive changes to a tolerance.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Why may Newton fail? Zero derivative, poor initial guess or divergence. Compare bisection: bisection maintains a sign-changing bracket for a continuous function and converges reliably under its assumptions, but usually more slowly.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "project1-testing-detail",
    "title": "Project I implementation and testing",
    "branch": "Computer",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "A small software project should start with scope and acceptance criteria. Separate domain logic from input/output and persistence where practical. Validate input, document file format, handle failures, and record test cases with actual results. A console project can demonstrate strong engineering even without a GUI.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For a library loan feature, test valid member and available copy, nonexistent member, unavailable copy, duplicate active loan and persistence after restart. A sample test: copy C01 available, member M01 eligible, borrow succeeds, copy unavailable and loan record exists.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "What is a regression test? A test designed to detect broken previously working behavior. What is a limitation? A known boundary of the implementation. Why avoid fabricating results? It misrepresents the verification performed.",
        "kind": "text"
      }
    ]
  },
  {
    "id": "sociology-engineering-detail",
    "title": "Engineering, society and technology",
    "branch": "Management",
    "semester": 3,
    "level": "Engineering",
    "description": "Detailed original revision guide with solved examples and exam-style questions; not an authenticated past paper.",
    "sections": [
      {
        "heading": "Theory and key concepts",
        "body": "Society consists of interacting people, groups and institutions. Culture includes learned beliefs, values and practices. Socialization transmits norms and roles. Technology can change work, communication and access to services, but benefits and risks may be distributed unequally.",
        "kind": "text"
      },
      {
        "heading": "Solved example / numerical",
        "body": "For a digital college registration system, evaluate affordability of internet access, disability accessibility, language barriers and privacy. A paper or assisted alternative can reduce exclusion of students who cannot use the digital service.",
        "kind": "text"
      },
      {
        "heading": "Exam-style questions and answers",
        "body": "Differentiate culture and society: culture concerns shared meanings and practices; society concerns organized social relationships. Why conduct stakeholder consultation? To understand affected groups and improve decisions. Does correlation establish causation? No.",
        "kind": "text"
      }
    ]
  }
];
const QUESTIONS = [
  {
    "category": "Computer / IT",
    "question": "Which data structure follows FIFO?",
    "options": [
      "Stack",
      "Queue",
      "Tree",
      "Set"
    ],
    "answer": 1,
    "explanation": "A queue removes items in the order they were inserted."
  },
  {
    "category": "Computer / IT",
    "question": "What is the worst-case time complexity of binary search on a sorted array?",
    "options": [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n²)"
    ],
    "answer": 2,
    "explanation": "Each step halves the remaining search interval."
  },
  {
    "category": "Computer / IT",
    "question": "Which SQL clause filters rows before grouping?",
    "options": [
      "ORDER BY",
      "WHERE",
      "GROUP BY",
      "HAVING"
    ],
    "answer": 1,
    "explanation": "WHERE filters individual rows; HAVING filters groups after grouping."
  },
  {
    "category": "Computer / IT",
    "question": "Which protocol provides reliable ordered byte-stream delivery?",
    "options": [
      "UDP",
      "IP",
      "ARP",
      "TCP"
    ],
    "answer": 3,
    "explanation": "TCP provides reliable, ordered transport."
  },
  {
    "category": "Computer / IT",
    "question": "What does a primary key enforce?",
    "options": [
      "Row identification and uniqueness",
      "Faster writes in all cases",
      "Automatic backup",
      "Encryption"
    ],
    "answer": 0,
    "explanation": "Primary key values uniquely identify rows and are non-null."
  },
  {
    "category": "Computer / IT",
    "question": "Which C++ mechanism supports dynamic dispatch?",
    "options": [
      "Macro expansion",
      "Virtual functions",
      "Namespaces",
      "Preprocessor directives"
    ],
    "answer": 1,
    "explanation": "Virtual calls can dispatch to the overriding derived implementation at runtime."
  },
  {
    "category": "Computer / IT",
    "question": "How many conventional usable hosts are in an IPv4 /24 broadcast subnet?",
    "options": [
      "256",
      "255",
      "254",
      "128"
    ],
    "answer": 2,
    "explanation": "There are 256 addresses, minus network and broadcast addresses."
  },
  {
    "category": "Engineering",
    "question": "What is the equivalent resistance of 6 Ω and 3 Ω in parallel?",
    "options": [
      "9 Ω",
      "3 Ω",
      "18 Ω",
      "2 Ω"
    ],
    "answer": 3,
    "explanation": "R = (6 × 3)/(6 + 3) = 2 Ω."
  },
  {
    "category": "Engineering",
    "question": "The SI unit of normal stress is:",
    "options": [
      "Newton",
      "Pascal",
      "Joule",
      "Watt"
    ],
    "answer": 1,
    "explanation": "Stress = force/area; N/m² is a pascal."
  },
  {
    "category": "Engineering",
    "question": "A half-adder sum is generated using which gate?",
    "options": [
      "AND",
      "NAND",
      "XOR",
      "NOR"
    ],
    "answer": 2,
    "explanation": "XOR is 1 when the two input bits differ."
  },
  {
    "category": "Engineering",
    "question": "For a closed system absorbing 500 J and doing 200 J of work, ΔU is:",
    "options": [
      "300 J",
      "700 J",
      "−300 J",
      "100 J"
    ],
    "answer": 0,
    "explanation": "With negligible kinetic and potential changes, ΔU = Q − W = 300 J."
  },
  {
    "category": "Engineering",
    "question": "A 4 m simply supported beam with a 10 kN central load has vertical reactions of:",
    "options": [
      "10 kN each",
      "4 kN each",
      "2 kN each",
      "5 kN each"
    ],
    "answer": 3,
    "explanation": "Symmetry and vertical equilibrium give 5 kN at each support."
  },
  {
    "category": "Engineering",
    "question": "A 12 V supply across a 4 Ω resistor gives what current?",
    "options": [
      "48 A",
      "3 A",
      "0.33 A",
      "8 A"
    ],
    "answer": 1,
    "explanation": "Ohm’s law: I = V/R = 3 A."
  },
  {
    "category": "Engineering",
    "question": "Which condition is required for planar static equilibrium?",
    "options": [
      "ΣFx=0 only",
      "ΣM=0 only",
      "ΣFx=ΣFy=ΣM=0",
      "Constant nonzero acceleration"
    ],
    "answer": 2,
    "explanation": "Both force components and the total moment must balance."
  },
  {
    "category": "General aptitude",
    "question": "A book costing NPR 800 is discounted by 15%. What is its new price?",
    "options": [
      "NPR 680",
      "NPR 720",
      "NPR 785",
      "NPR 650"
    ],
    "answer": 0,
    "explanation": "15% of 800 is 120; subtract it to get 680."
  },
  {
    "category": "General aptitude",
    "question": "Find the next number: 3, 6, 12, 24, …",
    "options": [
      "30",
      "36",
      "42",
      "48"
    ],
    "answer": 3,
    "explanation": "Each term is twice the previous term."
  },
  {
    "category": "General aptitude",
    "question": "The average of 10, 20, 30 and 40 is:",
    "options": [
      "20",
      "25",
      "30",
      "35"
    ],
    "answer": 1,
    "explanation": "The sum is 100; divide by 4 to obtain 25."
  },
  {
    "category": "General aptitude",
    "question": "A car travels 120 km in 3 hours. Its average speed is:",
    "options": [
      "30 km/h",
      "60 km/h",
      "40 km/h",
      "90 km/h"
    ],
    "answer": 2,
    "explanation": "Average speed = distance/time = 120/3 = 40 km/h."
  },
  {
    "category": "General aptitude",
    "question": "A fair coin is tossed twice. Probability of two heads is:",
    "options": [
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    "answer": 0,
    "explanation": "The two independent events each have probability 1/2; multiply them."
  },
  {
    "category": "General aptitude",
    "question": "If 5 workers complete a job in 12 days at equal constant rates, 10 workers need:",
    "options": [
      "24 days",
      "10 days",
      "8 days",
      "6 days"
    ],
    "answer": 3,
    "explanation": "Total worker-days = 60; 60/10 = 6 days, assuming no change in productivity."
  },
  {
    "category": "Computer / IT",
    "question": "Which scheduling algorithm uses a time quantum?",
    "options": [
      "FCFS",
      "Round robin",
      "Nonpreemptive SJF",
      "FIFO disk queue"
    ],
    "answer": 1,
    "explanation": "Round robin rotates runnable processes after their quantum."
  },
  {
    "category": "Computer / IT",
    "question": "Which property is required for an equivalence relation?",
    "options": [
      "Antisymmetry only",
      "Reflexivity, symmetry and transitivity",
      "Surjectivity",
      "Acyclicity"
    ],
    "answer": 1,
    "explanation": "All three properties are necessary."
  },
  {
    "category": "Computer / IT",
    "question": "Which test level focuses on interactions between modules?",
    "options": [
      "Unit",
      "Integration",
      "Acceptance only",
      "Static syntax"
    ],
    "answer": 1,
    "explanation": "Integration tests exercise component interfaces."
  },
  {
    "category": "Computer / IT",
    "question": "What does a foreign key primarily help preserve?",
    "options": [
      "Referential integrity",
      "CPU cache locality",
      "Packet ordering",
      "Password secrecy"
    ],
    "answer": 0,
    "explanation": "It constrains references to keys in a related table."
  },
  {
    "category": "Computer / IT",
    "question": "Which structure is normally used for breadth-first search?",
    "options": [
      "Queue",
      "Stack",
      "Heap only",
      "Hash only"
    ],
    "answer": 0,
    "explanation": "FIFO processing visits nodes by distance in an unweighted graph."
  },
  {
    "category": "Computer / IT",
    "question": "Which control limits privileges to the minimum needed?",
    "options": [
      "Least privilege",
      "Broadcasting",
      "Replication",
      "Compression"
    ],
    "answer": 0,
    "explanation": "Least privilege limits unnecessary permissions."
  },
  {
    "category": "Engineering",
    "question": "What is the synchronous speed of a 4-pole 50 Hz motor?",
    "options": [
      "750 rpm",
      "1000 rpm",
      "1500 rpm",
      "3000 rpm"
    ],
    "answer": 2,
    "explanation": "Ns=120×50/4=1500 rpm."
  },
  {
    "category": "Engineering",
    "question": "A 200-turn secondary and 1000-turn primary receive 220 V. Ideal secondary voltage?",
    "options": [
      "22 V",
      "44 V",
      "110 V",
      "1100 V"
    ],
    "answer": 1,
    "explanation": "220×200/1000=44 V."
  },
  {
    "category": "Engineering",
    "question": "A static water column 2 m deep produces approximately what gauge pressure?",
    "options": [
      "1.96 kPa",
      "19.6 kPa",
      "196 kPa",
      "2 Pa"
    ],
    "answer": 1,
    "explanation": "ρgh≈1000×9.81×2 Pa."
  },
  {
    "category": "Engineering",
    "question": "Which root-finding method halves a sign-changing interval?",
    "options": [
      "Newton–Raphson",
      "Bisection",
      "Euler",
      "Trapezoidal"
    ],
    "answer": 1,
    "explanation": "Bisection preserves a bracket and halves its width."
  },
  {
    "category": "Engineering",
    "question": "For a signal bandlimited to 5 kHz, which sampling rate is safely above Nyquist?",
    "options": [
      "2 kHz",
      "5 kHz",
      "9 kHz",
      "12 kHz"
    ],
    "answer": 3,
    "explanation": "12 kHz exceeds 2×5 kHz."
  },
  {
    "category": "Engineering",
    "question": "Known RL 50 m, BS 1.5 m, FS 2.0 m. New RL?",
    "options": [
      "49.5 m",
      "50.5 m",
      "53.5 m",
      "48 m"
    ],
    "answer": 0,
    "explanation": "50+1.5−2=49.5 m."
  },
  {
    "category": "General aptitude",
    "question": "What is 25% of 360?",
    "options": [
      "60",
      "75",
      "90",
      "120"
    ],
    "answer": 2,
    "explanation": "360/4=90."
  },
  {
    "category": "General aptitude",
    "question": "A sum of NPR 5000 earns simple interest at 8% annually for 2 years. Interest?",
    "options": [
      "400",
      "600",
      "800",
      "1000"
    ],
    "answer": 2,
    "explanation": "5000×0.08×2=800."
  },
  {
    "category": "General aptitude",
    "question": "Divide 72 in ratio 5:3. Larger share?",
    "options": [
      "27",
      "36",
      "45",
      "48"
    ],
    "answer": 2,
    "explanation": "72×5/8=45."
  },
  {
    "category": "General aptitude",
    "question": "If A∩B has 6 members, A has 15 and B has 12, how many are in A∪B?",
    "options": [
      "21",
      "27",
      "33",
      "6"
    ],
    "answer": 0,
    "explanation": "15+12−6=21."
  },
  {
    "category": "General aptitude",
    "question": "A train travels 90 km at 45 km/h. Time?",
    "options": [
      "1 h",
      "1.5 h",
      "2 h",
      "3 h"
    ],
    "answer": 2,
    "explanation": "90/45=2 hours."
  },
  {
    "category": "General aptitude",
    "question": "Find next term: 2, 5, 10, 17, 26.",
    "options": [
      "33",
      "35",
      "36",
      "37"
    ],
    "answer": 3,
    "explanation": "Terms are n²+1 for n=1,2,…; 6²+1=37."
  },
  {
    "category": "Computer / IT",
    "question": "An unsigned 8-bit value has what maximum?",
    "options": [
      "127",
      "255",
      "256",
      "1024"
    ],
    "answer": 1,
    "explanation": "2^8−1=255."
  },
  {
    "category": "Computer / IT",
    "question": "Which register identifies the next instruction?",
    "options": [
      "Program counter",
      "Stack pointer",
      "Accumulator only",
      "Status flag"
    ],
    "answer": 0,
    "explanation": "The program counter holds the next instruction address."
  },
  {
    "category": "Computer / IT",
    "question": "Repeated access to the same memory location illustrates:",
    "options": [
      "Temporal locality",
      "Spatial locality only",
      "Deadlock",
      "Fragmentation"
    ],
    "answer": 0,
    "explanation": "Temporal locality is reuse over time."
  },
  {
    "category": "Computer / IT",
    "question": "Cache hit time 2 ns, miss rate 5%, additional penalty 50 ns. Average?",
    "options": [
      "2.5 ns",
      "4.5 ns",
      "50 ns",
      "52 ns"
    ],
    "answer": 1,
    "explanation": "2+0.05×50=4.5 ns."
  },
  {
    "category": "Computer / IT",
    "question": "Which compiler phase creates tokens?",
    "options": [
      "Parsing",
      "Lexical analysis",
      "Linking",
      "Loading"
    ],
    "answer": 1,
    "explanation": "The lexer recognizes tokens."
  },
  {
    "category": "Computer / IT",
    "question": "2+3*4 evaluates to:",
    "options": [
      "20",
      "14",
      "24",
      "9"
    ],
    "answer": 1,
    "explanation": "Multiplication precedes addition."
  },
  {
    "category": "Computer / IT",
    "question": "A* normally uses:",
    "options": [
      "g+h",
      "g−h",
      "h−g",
      "g×h"
    ],
    "answer": 0,
    "explanation": "A* combines path cost and heuristic."
  },
  {
    "category": "Computer / IT",
    "question": "An admissible heuristic:",
    "options": [
      "Never overestimates optimal remaining cost",
      "Always equals zero",
      "Always overestimates",
      "Ignores all states"
    ],
    "answer": 0,
    "explanation": "Admissibility requires a lower bound."
  },
  {
    "category": "Computer / IT",
    "question": "Supervised learning uses:",
    "options": [
      "Labeled examples",
      "No data",
      "Only random noise",
      "Only unlabeled examples"
    ],
    "answer": 0,
    "explanation": "Labels provide target outputs."
  },
  {
    "category": "Computer / IT",
    "question": "TP=30, FP=10. Precision?",
    "options": [
      "0.5",
      "0.75",
      "0.857",
      "1"
    ],
    "answer": 1,
    "explanation": "30/(30+10)=0.75."
  },
  {
    "category": "Computer / IT",
    "question": "Which security property concerns service continuity?",
    "options": [
      "Confidentiality",
      "Availability",
      "Integrity",
      "Compression"
    ],
    "answer": 1,
    "explanation": "Availability concerns accessible services."
  },
  {
    "category": "Computer / IT",
    "question": "Authorization determines:",
    "options": [
      "Identity only",
      "Permitted actions",
      "Screen resolution",
      "Packet size"
    ],
    "answer": 1,
    "explanation": "Authorization controls permissions."
  },
  {
    "category": "Computer / IT",
    "question": "HTTP 404 means:",
    "options": [
      "Success",
      "Resource not found",
      "Unauthorized always",
      "Server restart"
    ],
    "answer": 1,
    "explanation": "404 indicates not found."
  },
  {
    "category": "Computer / IT",
    "question": "CSS primarily describes:",
    "options": [
      "Presentation",
      "CPU instructions",
      "Database keys",
      "Encryption"
    ],
    "answer": 0,
    "explanation": "CSS styles web content."
  },
  {
    "category": "Computer / IT",
    "question": "A DFA has how many transitions for a given state and symbol?",
    "options": [
      "Exactly one",
      "Zero or many",
      "Always two",
      "Infinite"
    ],
    "answer": 0,
    "explanation": "A total DFA transition function is deterministic."
  },
  {
    "category": "Computer / IT",
    "question": "Which structure recognizes regular languages?",
    "options": [
      "Finite automaton",
      "Only Turing machine",
      "Only stack",
      "Relational database"
    ],
    "answer": 0,
    "explanation": "Finite automata recognize regular languages."
  },
  {
    "category": "Electrical / Electronics",
    "question": "PWM high time 3 ms, period 10 ms. Duty cycle?",
    "options": [
      "3%",
      "10%",
      "30%",
      "70%"
    ],
    "answer": 2,
    "explanation": "3/10=30%."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 10 ms period corresponds to:",
    "options": [
      "10 Hz",
      "100 Hz",
      "1 kHz",
      "10 kHz"
    ],
    "answer": 1,
    "explanation": "1/0.01=100 Hz."
  },
  {
    "category": "Electrical / Electronics",
    "question": "Signal/noise power ratio 100 equals:",
    "options": [
      "10 dB",
      "20 dB",
      "40 dB",
      "100 dB"
    ],
    "answer": 1,
    "explanation": "10 log10(100)=20."
  },
  {
    "category": "Electrical / Electronics",
    "question": "FM varies carrier:",
    "options": [
      "Frequency",
      "Mass",
      "Resistance only",
      "Temperature"
    ],
    "answer": 0,
    "explanation": "Frequency modulation varies frequency."
  },
  {
    "category": "Electrical / Electronics",
    "question": "Negative feedback gain for G=10,H=1?",
    "options": [
      "10",
      "11",
      "10/11",
      "1/10"
    ],
    "answer": 2,
    "explanation": "G/(1+GH)=10/11."
  },
  {
    "category": "Electrical / Electronics",
    "question": "Balanced three-phase power uses:",
    "options": [
      "√3 VL IL cosφ",
      "VL/IL",
      "VL² only",
      "3/IL"
    ],
    "answer": 0,
    "explanation": "Use line quantities in this formula."
  },
  {
    "category": "Electrical / Electronics",
    "question": "400 V, 10 A, PF 0.8 balanced 3-phase power?",
    "options": [
      "3.2 kW",
      "5.54 kW",
      "8 kW",
      "12 kW"
    ],
    "answer": 1,
    "explanation": "√3×400×10×0.8≈5543 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "9.8 V reading versus 10 V reference: signed error?",
    "options": [
      "−2%",
      "+2%",
      "−20%",
      "0%"
    ],
    "answer": 0,
    "explanation": "(9.8−10)/10×100=−2%."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 50 Hz, 6-pole motor synchronous speed?",
    "options": [
      "500 rpm",
      "1000 rpm",
      "1500 rpm",
      "3000 rpm"
    ],
    "answer": 1,
    "explanation": "120×50/6=1000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "An ideal transformer has 1000 primary and 200 secondary turns; primary 100 V. Secondary?",
    "options": [
      "10 V",
      "20 V",
      "50 V",
      "500 V"
    ],
    "answer": 1,
    "explanation": "100×200/1000=20 V."
  },
  {
    "category": "Civil",
    "question": "Water mass 25 kg and cement 50 kg: ratio?",
    "options": [
      "0.25",
      "0.5",
      "1",
      "2"
    ],
    "answer": 1,
    "explanation": "25/50=0.5."
  },
  {
    "category": "Civil",
    "question": "Slump test primarily assesses fresh concrete:",
    "options": [
      "Workability",
      "Steel yield stress",
      "Soil density",
      "Electrical conductivity"
    ],
    "answer": 0,
    "explanation": "Slump indicates consistency/workability."
  },
  {
    "category": "Civil",
    "question": "Total stress 100 kPa, pore pressure 30 kPa. Effective stress?",
    "options": [
      "30",
      "70",
      "100",
      "130"
    ],
    "answer": 1,
    "explanation": "100−30=70 kPa."
  },
  {
    "category": "Civil",
    "question": "Soil permeability relates to:",
    "options": [
      "Fluid passage",
      "Color only",
      "Metal hardness",
      "Voltage"
    ],
    "answer": 0,
    "explanation": "Permeability measures ease of fluid flow."
  },
  {
    "category": "Civil",
    "question": "20 mm rainfall on 1 km² represents:",
    "options": [
      "200 m³",
      "2000 m³",
      "20000 m³",
      "200000 m³"
    ],
    "answer": 2,
    "explanation": "0.02×1,000,000=20,000."
  },
  {
    "category": "Civil",
    "question": "Known RL 100 m, BS 2 m, FS 1 m. New RL?",
    "options": [
      "97",
      "99",
      "101",
      "103"
    ],
    "answer": 2,
    "explanation": "100+2−1=101 m."
  },
  {
    "category": "Mechanical",
    "question": "10 kN on 100 mm² gives stress:",
    "options": [
      "10 MPa",
      "100 MPa",
      "1000 MPa",
      "1 MPa"
    ],
    "answer": 1,
    "explanation": "10,000/100=100 N/mm²."
  },
  {
    "category": "Mechanical",
    "question": "Young's modulus in linear elasticity is:",
    "options": [
      "Stress/strain",
      "Strain/stress",
      "Force×area",
      "Mass/volume"
    ],
    "answer": 0,
    "explanation": "E=σ/ε."
  },
  {
    "category": "Mechanical",
    "question": "Heat conduction k=.5,A=2,ΔT=20,L=.1 gives:",
    "options": [
      "20 W",
      "100 W",
      "200 W",
      "400 W"
    ],
    "answer": 2,
    "explanation": "kAΔT/L=200 W."
  },
  {
    "category": "Mechanical",
    "question": "Which process removes material?",
    "options": [
      "Machining",
      "Casting",
      "Forging",
      "Extrusion"
    ],
    "answer": 0,
    "explanation": "Machining removes stock."
  },
  {
    "category": "Mechanical",
    "question": "Lathe D=.05 m, N=600 rpm: speed?",
    "options": [
      "9.42 m/min",
      "30 m/min",
      "94.2 m/min",
      "942 m/min"
    ],
    "answer": 2,
    "explanation": "πDN≈94.2 m/min."
  },
  {
    "category": "Mechanical",
    "question": "Fluid density 1000 kg/m³, depth 3 m. Gauge pressure?",
    "options": [
      "2.94 kPa",
      "29.4 kPa",
      "294 kPa",
      "3 Pa"
    ],
    "answer": 1,
    "explanation": "ρgh=29.43 kPa."
  },
  {
    "category": "General aptitude",
    "question": "PV of 11000 in one year at 10%?",
    "options": [
      "9000",
      "10000",
      "11000",
      "12100"
    ],
    "answer": 1,
    "explanation": "11000/1.1=10000."
  },
  {
    "category": "General aptitude",
    "question": "Parallel critical paths of 8 and 11 days give duration:",
    "options": [
      "3 days",
      "8 days",
      "11 days",
      "19 days"
    ],
    "answer": 2,
    "explanation": "The longest path determines duration."
  },
  {
    "category": "General aptitude",
    "question": "20% of 450?",
    "options": [
      "45",
      "80",
      "90",
      "100"
    ],
    "answer": 2,
    "explanation": "450×0.2=90."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest on 6000 at 5% for 3 years?",
    "options": [
      "300",
      "600",
      "900",
      "1200"
    ],
    "answer": 2,
    "explanation": "6000×0.05×3=900."
  },
  {
    "category": "General aptitude",
    "question": "Averages: 4, 8, 12, 16?",
    "options": [
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": 1,
    "explanation": "40/4=10."
  },
  {
    "category": "General aptitude",
    "question": "Ratio 2:3, total 50. Smaller part?",
    "options": [
      "10",
      "20",
      "25",
      "30"
    ],
    "answer": 1,
    "explanation": "50×2/5=20."
  },
  {
    "category": "General aptitude",
    "question": "Next: 5,10,20,40?",
    "options": [
      "45",
      "60",
      "80",
      "100"
    ],
    "answer": 2,
    "explanation": "Each term doubles."
  },
  {
    "category": "General aptitude",
    "question": "Probability of rolling a 6 on a fair die?",
    "options": [
      "1/2",
      "1/3",
      "1/6",
      "1/12"
    ],
    "answer": 2,
    "explanation": "One favorable face out of six."
  },
  {
    "category": "General aptitude",
    "question": "A 15% discount on 2000 gives price:",
    "options": [
      "1500",
      "1700",
      "1800",
      "1850"
    ],
    "answer": 1,
    "explanation": "2000×0.85=1700."
  },
  {
    "category": "General aptitude",
    "question": "120 km in 2 hours gives speed:",
    "options": [
      "40",
      "50",
      "60",
      "80"
    ],
    "answer": 2,
    "explanation": "120/2=60 km/h."
  },
  {
    "category": "Computer / IT",
    "question": "Which SQL command retrieves rows?",
    "options": [
      "SELECT",
      "DROP",
      "ALTER",
      "DELETE"
    ],
    "answer": 0,
    "explanation": "SELECT queries data."
  },
  {
    "category": "Computer / IT",
    "question": "Which traversal uses a stack in its iterative form?",
    "options": [
      "DFS",
      "BFS",
      "Round robin",
      "Linear probing"
    ],
    "answer": 0,
    "explanation": "DFS uses a stack."
  },
  {
    "category": "Computer / IT",
    "question": "Binary 1010 equals decimal:",
    "options": [
      "8",
      "9",
      "10",
      "12"
    ],
    "answer": 2,
    "explanation": "8+2=10."
  },
  {
    "category": "Computer / IT",
    "question": "A primary key must be:",
    "options": [
      "Unique and non-null",
      "Always text",
      "Always encrypted",
      "Always a foreign key"
    ],
    "answer": 0,
    "explanation": "It identifies each row."
  },
  {
    "category": "Electrical / Electronics",
    "question": "Ohm's law: 24 V across 6 Ω gives:",
    "options": [
      "2 A",
      "4 A",
      "6 A",
      "12 A"
    ],
    "answer": 1,
    "explanation": "I=V/R=4 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "Two 10 Ω resistors in parallel give:",
    "options": [
      "5 Ω",
      "10 Ω",
      "20 Ω",
      "100 Ω"
    ],
    "answer": 0,
    "explanation": "Equal parallel resistors halve resistance."
  },
  {
    "category": "Civil",
    "question": "A 6 m simply supported beam with central 12 kN load has each reaction:",
    "options": [
      "3 kN",
      "6 kN",
      "12 kN",
      "24 kN"
    ],
    "answer": 1,
    "explanation": "Symmetry splits the load equally."
  },
  {
    "category": "Civil",
    "question": "SI unit of pressure:",
    "options": [
      "J",
      "W",
      "Pa",
      "N m"
    ],
    "answer": 2,
    "explanation": "Pascal equals N/m²."
  },
  {
    "category": "Mechanical",
    "question": "Work of 100 N over 5 m in force direction:",
    "options": [
      "20 J",
      "100 J",
      "500 J",
      "1000 J"
    ],
    "answer": 2,
    "explanation": "W=Fd=500 J."
  },
  {
    "category": "Mechanical",
    "question": "Ideal efficiency output 80 W, input 100 W:",
    "options": [
      "20%",
      "80%",
      "100%",
      "125%"
    ],
    "answer": 1,
    "explanation": "80/100=80%."
  },
  {
    "category": "General aptitude",
    "question": "Solve 3x+2=17.",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": 2,
    "explanation": "3x=15."
  },
  {
    "category": "General aptitude",
    "question": "LCM of 6 and 8?",
    "options": [
      "12",
      "18",
      "24",
      "48"
    ],
    "answer": 2,
    "explanation": "24 is the smallest common multiple."
  },
  {
    "category": "General aptitude",
    "question": "HCF of 18 and 24?",
    "options": [
      "2",
      "3",
      "6",
      "12"
    ],
    "answer": 2,
    "explanation": "6 is their greatest common divisor."
  },
  {
    "category": "General aptitude",
    "question": "A fair coin tossed 3 times, probability of all heads?",
    "options": [
      "1/2",
      "1/4",
      "1/6",
      "1/8"
    ],
    "answer": 3,
    "explanation": "(1/2)^3=1/8."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 12 items at NPR 30 each. What is total revenue in NPR?",
    "options": [
      "360",
      "460",
      "340",
      "720"
    ],
    "answer": 0,
    "explanation": "12 x 30 = 360."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 16 items at NPR 40 each. What is total revenue in NPR?",
    "options": [
      "740",
      "620",
      "1280",
      "640"
    ],
    "answer": 3,
    "explanation": "16 x 40 = 640."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 20 items at NPR 50 each. What is total revenue in NPR?",
    "options": [
      "980",
      "2000",
      "1000",
      "1100"
    ],
    "answer": 2,
    "explanation": "20 x 50 = 1000."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 24 items at NPR 60 each. What is total revenue in NPR?",
    "options": [
      "2880",
      "1440",
      "1540",
      "1420"
    ],
    "answer": 1,
    "explanation": "24 x 60 = 1440."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 28 items at NPR 70 each. What is total revenue in NPR?",
    "options": [
      "1960",
      "2060",
      "1940",
      "3920"
    ],
    "answer": 0,
    "explanation": "28 x 70 = 1960."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 32 items at NPR 30 each. What is total revenue in NPR?",
    "options": [
      "1060",
      "940",
      "1920",
      "960"
    ],
    "answer": 3,
    "explanation": "32 x 30 = 960."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 36 items at NPR 40 each. What is total revenue in NPR?",
    "options": [
      "1420",
      "2880",
      "1440",
      "1540"
    ],
    "answer": 2,
    "explanation": "36 x 40 = 1440."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 40 items at NPR 50 each. What is total revenue in NPR?",
    "options": [
      "4000",
      "2000",
      "2100",
      "1980"
    ],
    "answer": 1,
    "explanation": "40 x 50 = 2000."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 44 items at NPR 60 each. What is total revenue in NPR?",
    "options": [
      "2640",
      "2740",
      "2620",
      "5280"
    ],
    "answer": 0,
    "explanation": "44 x 60 = 2640."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 48 items at NPR 70 each. What is total revenue in NPR?",
    "options": [
      "3460",
      "3340",
      "6720",
      "3360"
    ],
    "answer": 3,
    "explanation": "48 x 70 = 3360."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 52 items at NPR 30 each. What is total revenue in NPR?",
    "options": [
      "1540",
      "3120",
      "1560",
      "1660"
    ],
    "answer": 2,
    "explanation": "52 x 30 = 1560."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 56 items at NPR 40 each. What is total revenue in NPR?",
    "options": [
      "4480",
      "2240",
      "2340",
      "2220"
    ],
    "answer": 1,
    "explanation": "56 x 40 = 2240."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 60 items at NPR 50 each. What is total revenue in NPR?",
    "options": [
      "3000",
      "3100",
      "2980",
      "6000"
    ],
    "answer": 0,
    "explanation": "60 x 50 = 3000."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 64 items at NPR 60 each. What is total revenue in NPR?",
    "options": [
      "3940",
      "3820",
      "7680",
      "3840"
    ],
    "answer": 3,
    "explanation": "64 x 60 = 3840."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 68 items at NPR 70 each. What is total revenue in NPR?",
    "options": [
      "4740",
      "9520",
      "4760",
      "4860"
    ],
    "answer": 2,
    "explanation": "68 x 70 = 4760."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 72 items at NPR 30 each. What is total revenue in NPR?",
    "options": [
      "4320",
      "2160",
      "2260",
      "2140"
    ],
    "answer": 1,
    "explanation": "72 x 30 = 2160."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 76 items at NPR 40 each. What is total revenue in NPR?",
    "options": [
      "3040",
      "3140",
      "3020",
      "6080"
    ],
    "answer": 0,
    "explanation": "76 x 40 = 3040."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 80 items at NPR 50 each. What is total revenue in NPR?",
    "options": [
      "4100",
      "3980",
      "8000",
      "4000"
    ],
    "answer": 3,
    "explanation": "80 x 50 = 4000."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 84 items at NPR 60 each. What is total revenue in NPR?",
    "options": [
      "5020",
      "10080",
      "5040",
      "5140"
    ],
    "answer": 2,
    "explanation": "84 x 60 = 5040."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 88 items at NPR 70 each. What is total revenue in NPR?",
    "options": [
      "12320",
      "6160",
      "6260",
      "6140"
    ],
    "answer": 1,
    "explanation": "88 x 70 = 6160."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 92 items at NPR 30 each. What is total revenue in NPR?",
    "options": [
      "2760",
      "2860",
      "2740",
      "5520"
    ],
    "answer": 0,
    "explanation": "92 x 30 = 2760."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 96 items at NPR 40 each. What is total revenue in NPR?",
    "options": [
      "3940",
      "3820",
      "7680",
      "3840"
    ],
    "answer": 3,
    "explanation": "96 x 40 = 3840."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 100 items at NPR 50 each. What is total revenue in NPR?",
    "options": [
      "4980",
      "10000",
      "5000",
      "5100"
    ],
    "answer": 2,
    "explanation": "100 x 50 = 5000."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 104 items at NPR 60 each. What is total revenue in NPR?",
    "options": [
      "12480",
      "6240",
      "6340",
      "6220"
    ],
    "answer": 1,
    "explanation": "104 x 60 = 6240."
  },
  {
    "category": "General aptitude",
    "question": "A shop sells 108 items at NPR 70 each. What is total revenue in NPR?",
    "options": [
      "7560",
      "7660",
      "7540",
      "15120"
    ],
    "answer": 0,
    "explanation": "108 x 70 = 7560."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 24 V DC source is applied across an ideal 2 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "13.00",
      "24.00",
      "6.00",
      "12.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=24/2=12.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 30 V DC source is applied across an ideal 3 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "20.00",
      "5.00",
      "10.00",
      "11.00"
    ],
    "answer": 2,
    "explanation": "I=V/R=30/3=10.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 36 V DC source is applied across an ideal 4 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "4.50",
      "9.00",
      "10.00",
      "18.00"
    ],
    "answer": 1,
    "explanation": "I=V/R=36/4=9.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 42 V DC source is applied across an ideal 5 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "8.40",
      "9.40",
      "16.80",
      "4.20"
    ],
    "answer": 0,
    "explanation": "I=V/R=42/5=8.40 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 48 V DC source is applied across an ideal 6 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "9.00",
      "16.00",
      "4.00",
      "8.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=48/6=8.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 54 V DC source is applied across an ideal 2 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "54.00",
      "13.50",
      "27.00",
      "28.00"
    ],
    "answer": 2,
    "explanation": "I=V/R=54/2=27.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 60 V DC source is applied across an ideal 3 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "10.00",
      "20.00",
      "21.00",
      "40.00"
    ],
    "answer": 1,
    "explanation": "I=V/R=60/3=20.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 66 V DC source is applied across an ideal 4 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "16.50",
      "17.50",
      "33.00",
      "8.25"
    ],
    "answer": 0,
    "explanation": "I=V/R=66/4=16.50 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 72 V DC source is applied across an ideal 5 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "15.40",
      "28.80",
      "7.20",
      "14.40"
    ],
    "answer": 3,
    "explanation": "I=V/R=72/5=14.40 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 78 V DC source is applied across an ideal 6 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "26.00",
      "6.50",
      "13.00",
      "14.00"
    ],
    "answer": 2,
    "explanation": "I=V/R=78/6=13.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 84 V DC source is applied across an ideal 2 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "21.00",
      "42.00",
      "43.00",
      "84.00"
    ],
    "answer": 1,
    "explanation": "I=V/R=84/2=42.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 90 V DC source is applied across an ideal 3 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "30.00",
      "31.00",
      "60.00",
      "15.00"
    ],
    "answer": 0,
    "explanation": "I=V/R=90/3=30.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 96 V DC source is applied across an ideal 4 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "25.00",
      "48.00",
      "12.00",
      "24.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=96/4=24.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 102 V DC source is applied across an ideal 5 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "40.80",
      "10.20",
      "20.40",
      "21.40"
    ],
    "answer": 2,
    "explanation": "I=V/R=102/5=20.40 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 108 V DC source is applied across an ideal 6 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "9.00",
      "18.00",
      "19.00",
      "36.00"
    ],
    "answer": 1,
    "explanation": "I=V/R=108/6=18.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 114 V DC source is applied across an ideal 2 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "57.00",
      "58.00",
      "114.00",
      "28.50"
    ],
    "answer": 0,
    "explanation": "I=V/R=114/2=57.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 120 V DC source is applied across an ideal 3 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "41.00",
      "80.00",
      "20.00",
      "40.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=120/3=40.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 126 V DC source is applied across an ideal 4 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "63.00",
      "15.75",
      "31.50",
      "32.50"
    ],
    "answer": 2,
    "explanation": "I=V/R=126/4=31.50 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 132 V DC source is applied across an ideal 5 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "13.20",
      "26.40",
      "27.40",
      "52.80"
    ],
    "answer": 1,
    "explanation": "I=V/R=132/5=26.40 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 138 V DC source is applied across an ideal 6 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "23.00",
      "24.00",
      "46.00",
      "11.50"
    ],
    "answer": 0,
    "explanation": "I=V/R=138/6=23.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 144 V DC source is applied across an ideal 2 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "73.00",
      "144.00",
      "36.00",
      "72.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=144/2=72.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 150 V DC source is applied across an ideal 3 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "100.00",
      "25.00",
      "50.00",
      "51.00"
    ],
    "answer": 2,
    "explanation": "I=V/R=150/3=50.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 156 V DC source is applied across an ideal 4 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "19.50",
      "39.00",
      "40.00",
      "78.00"
    ],
    "answer": 1,
    "explanation": "I=V/R=156/4=39.00 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 162 V DC source is applied across an ideal 5 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "32.40",
      "33.40",
      "64.80",
      "16.20"
    ],
    "answer": 0,
    "explanation": "I=V/R=162/5=32.40 A."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 168 V DC source is applied across an ideal 6 ohm resistor. Current (A), rounded to two decimals?",
    "options": [
      "29.00",
      "56.00",
      "14.00",
      "28.00"
    ],
    "answer": 3,
    "explanation": "I=V/R=168/6=28.00 A."
  },
  {
    "category": "Civil",
    "question": "A simply supported 2 m beam carries a central point load of 10 kN. Maximum bending moment (kNm)?",
    "options": [
      "6",
      "2.5",
      "5",
      "10"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=10×2/4=5 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 3 m beam carries a central point load of 12 kN. Maximum bending moment (kNm)?",
    "options": [
      "4.5",
      "9",
      "18",
      "10"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=12×3/4=9 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 4 m beam carries a central point load of 14 kN. Maximum bending moment (kNm)?",
    "options": [
      "14",
      "28",
      "15",
      "7"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=14×4/4=14 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 5 m beam carries a central point load of 16 kN. Maximum bending moment (kNm)?",
    "options": [
      "40",
      "21",
      "10",
      "20"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=16×5/4=20 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 6 m beam carries a central point load of 18 kN. Maximum bending moment (kNm)?",
    "options": [
      "28",
      "13.5",
      "27",
      "54"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=18×6/4=27 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 2 m beam carries a central point load of 20 kN. Maximum bending moment (kNm)?",
    "options": [
      "5",
      "10",
      "20",
      "11"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=20×2/4=10 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 3 m beam carries a central point load of 22 kN. Maximum bending moment (kNm)?",
    "options": [
      "16.5",
      "33",
      "17.5",
      "8.25"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=22×3/4=16.5 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 4 m beam carries a central point load of 24 kN. Maximum bending moment (kNm)?",
    "options": [
      "48",
      "25",
      "12",
      "24"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=24×4/4=24 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 5 m beam carries a central point load of 26 kN. Maximum bending moment (kNm)?",
    "options": [
      "33.5",
      "16.25",
      "32.5",
      "65"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=26×5/4=32.5 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 6 m beam carries a central point load of 28 kN. Maximum bending moment (kNm)?",
    "options": [
      "21",
      "42",
      "84",
      "43"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=28×6/4=42 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 2 m beam carries a central point load of 30 kN. Maximum bending moment (kNm)?",
    "options": [
      "15",
      "30",
      "16",
      "7.5"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=30×2/4=15 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 3 m beam carries a central point load of 32 kN. Maximum bending moment (kNm)?",
    "options": [
      "48",
      "25",
      "12",
      "24"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=32×3/4=24 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 4 m beam carries a central point load of 34 kN. Maximum bending moment (kNm)?",
    "options": [
      "35",
      "17",
      "34",
      "68"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=34×4/4=34 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 5 m beam carries a central point load of 36 kN. Maximum bending moment (kNm)?",
    "options": [
      "22.5",
      "45",
      "90",
      "46"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=36×5/4=45 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 6 m beam carries a central point load of 38 kN. Maximum bending moment (kNm)?",
    "options": [
      "57",
      "114",
      "58",
      "28.5"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=38×6/4=57 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 2 m beam carries a central point load of 40 kN. Maximum bending moment (kNm)?",
    "options": [
      "40",
      "21",
      "10",
      "20"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=40×2/4=20 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 3 m beam carries a central point load of 42 kN. Maximum bending moment (kNm)?",
    "options": [
      "32.5",
      "15.75",
      "31.5",
      "63"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=42×3/4=31.5 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 4 m beam carries a central point load of 44 kN. Maximum bending moment (kNm)?",
    "options": [
      "22",
      "44",
      "88",
      "45"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=44×4/4=44 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 5 m beam carries a central point load of 46 kN. Maximum bending moment (kNm)?",
    "options": [
      "57.5",
      "115",
      "58.5",
      "28.75"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=46×5/4=57.5 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 6 m beam carries a central point load of 48 kN. Maximum bending moment (kNm)?",
    "options": [
      "144",
      "73",
      "36",
      "72"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=48×6/4=72 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 2 m beam carries a central point load of 50 kN. Maximum bending moment (kNm)?",
    "options": [
      "26",
      "12.5",
      "25",
      "50"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=50×2/4=25 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 3 m beam carries a central point load of 52 kN. Maximum bending moment (kNm)?",
    "options": [
      "19.5",
      "39",
      "78",
      "40"
    ],
    "answer": 1,
    "explanation": "Mmax=PL/4=52×3/4=39 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 4 m beam carries a central point load of 54 kN. Maximum bending moment (kNm)?",
    "options": [
      "54",
      "108",
      "55",
      "27"
    ],
    "answer": 0,
    "explanation": "Mmax=PL/4=54×4/4=54 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 5 m beam carries a central point load of 56 kN. Maximum bending moment (kNm)?",
    "options": [
      "140",
      "71",
      "35",
      "70"
    ],
    "answer": 3,
    "explanation": "Mmax=PL/4=56×5/4=70 kNm."
  },
  {
    "category": "Civil",
    "question": "A simply supported 6 m beam carries a central point load of 58 kN. Maximum bending moment (kNm)?",
    "options": [
      "88",
      "43.5",
      "87",
      "174"
    ],
    "answer": 2,
    "explanation": "Mmax=PL/4=58×6/4=87 kNm."
  },
  {
    "category": "Mechanical",
    "question": "A constant 20 N force acts along a 2 m displacement. Work in joules?",
    "options": [
      "20",
      "40",
      "50",
      "80"
    ],
    "answer": 1,
    "explanation": "W=Fd=20×2=40 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 25 N force acts along a 3 m displacement. Work in joules?",
    "options": [
      "75",
      "85",
      "150",
      "37.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=25×3=75 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 30 N force acts along a 4 m displacement. Work in joules?",
    "options": [
      "130",
      "240",
      "60",
      "120"
    ],
    "answer": 3,
    "explanation": "W=Fd=30×4=120 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 35 N force acts along a 5 m displacement. Work in joules?",
    "options": [
      "350",
      "87.5",
      "175",
      "185"
    ],
    "answer": 2,
    "explanation": "W=Fd=35×5=175 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 40 N force acts along a 6 m displacement. Work in joules?",
    "options": [
      "120",
      "240",
      "250",
      "480"
    ],
    "answer": 1,
    "explanation": "W=Fd=40×6=240 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 45 N force acts along a 7 m displacement. Work in joules?",
    "options": [
      "315",
      "325",
      "630",
      "157.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=45×7=315 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 50 N force acts along a 2 m displacement. Work in joules?",
    "options": [
      "110",
      "200",
      "50",
      "100"
    ],
    "answer": 3,
    "explanation": "W=Fd=50×2=100 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 55 N force acts along a 3 m displacement. Work in joules?",
    "options": [
      "330",
      "82.5",
      "165",
      "175"
    ],
    "answer": 2,
    "explanation": "W=Fd=55×3=165 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 60 N force acts along a 4 m displacement. Work in joules?",
    "options": [
      "120",
      "240",
      "250",
      "480"
    ],
    "answer": 1,
    "explanation": "W=Fd=60×4=240 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 65 N force acts along a 5 m displacement. Work in joules?",
    "options": [
      "325",
      "335",
      "650",
      "162.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=65×5=325 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 70 N force acts along a 6 m displacement. Work in joules?",
    "options": [
      "430",
      "840",
      "210",
      "420"
    ],
    "answer": 3,
    "explanation": "W=Fd=70×6=420 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 75 N force acts along a 7 m displacement. Work in joules?",
    "options": [
      "1050",
      "262.5",
      "525",
      "535"
    ],
    "answer": 2,
    "explanation": "W=Fd=75×7=525 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 80 N force acts along a 2 m displacement. Work in joules?",
    "options": [
      "80",
      "160",
      "170",
      "320"
    ],
    "answer": 1,
    "explanation": "W=Fd=80×2=160 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 85 N force acts along a 3 m displacement. Work in joules?",
    "options": [
      "255",
      "265",
      "510",
      "127.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=85×3=255 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 90 N force acts along a 4 m displacement. Work in joules?",
    "options": [
      "370",
      "720",
      "180",
      "360"
    ],
    "answer": 3,
    "explanation": "W=Fd=90×4=360 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 95 N force acts along a 5 m displacement. Work in joules?",
    "options": [
      "950",
      "237.5",
      "475",
      "485"
    ],
    "answer": 2,
    "explanation": "W=Fd=95×5=475 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 100 N force acts along a 6 m displacement. Work in joules?",
    "options": [
      "300",
      "600",
      "610",
      "1200"
    ],
    "answer": 1,
    "explanation": "W=Fd=100×6=600 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 105 N force acts along a 7 m displacement. Work in joules?",
    "options": [
      "735",
      "745",
      "1470",
      "367.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=105×7=735 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 110 N force acts along a 2 m displacement. Work in joules?",
    "options": [
      "230",
      "440",
      "110",
      "220"
    ],
    "answer": 3,
    "explanation": "W=Fd=110×2=220 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 115 N force acts along a 3 m displacement. Work in joules?",
    "options": [
      "690",
      "172.5",
      "345",
      "355"
    ],
    "answer": 2,
    "explanation": "W=Fd=115×3=345 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 120 N force acts along a 4 m displacement. Work in joules?",
    "options": [
      "240",
      "480",
      "490",
      "960"
    ],
    "answer": 1,
    "explanation": "W=Fd=120×4=480 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 125 N force acts along a 5 m displacement. Work in joules?",
    "options": [
      "625",
      "635",
      "1250",
      "312.5"
    ],
    "answer": 0,
    "explanation": "W=Fd=125×5=625 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 130 N force acts along a 6 m displacement. Work in joules?",
    "options": [
      "790",
      "1560",
      "390",
      "780"
    ],
    "answer": 3,
    "explanation": "W=Fd=130×6=780 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 135 N force acts along a 7 m displacement. Work in joules?",
    "options": [
      "1890",
      "472.5",
      "945",
      "955"
    ],
    "answer": 2,
    "explanation": "W=Fd=135×7=945 J."
  },
  {
    "category": "Mechanical",
    "question": "A constant 140 N force acts along a 2 m displacement. Work in joules?",
    "options": [
      "140",
      "280",
      "290",
      "560"
    ],
    "answer": 1,
    "explanation": "W=Fd=140×2=280 J."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10010 to decimal.",
    "options": [
      "18",
      "20",
      "17",
      "26"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 18."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10011 to decimal.",
    "options": [
      "21",
      "18",
      "27",
      "19"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 19."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10100 to decimal.",
    "options": [
      "19",
      "28",
      "20",
      "22"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 20."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10101 to decimal.",
    "options": [
      "29",
      "21",
      "23",
      "20"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 21."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10110 to decimal.",
    "options": [
      "22",
      "24",
      "21",
      "30"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 22."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 10111 to decimal.",
    "options": [
      "25",
      "22",
      "31",
      "23"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 23."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11000 to decimal.",
    "options": [
      "23",
      "32",
      "24",
      "26"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 24."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11001 to decimal.",
    "options": [
      "33",
      "25",
      "27",
      "24"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 25."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11010 to decimal.",
    "options": [
      "26",
      "28",
      "25",
      "34"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 26."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11011 to decimal.",
    "options": [
      "29",
      "26",
      "35",
      "27"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 27."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11100 to decimal.",
    "options": [
      "27",
      "36",
      "28",
      "30"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 28."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11101 to decimal.",
    "options": [
      "37",
      "29",
      "31",
      "28"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 29."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11110 to decimal.",
    "options": [
      "30",
      "32",
      "29",
      "38"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 30."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 11111 to decimal.",
    "options": [
      "33",
      "30",
      "39",
      "31"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 31."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100000 to decimal.",
    "options": [
      "31",
      "40",
      "32",
      "34"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 32."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100001 to decimal.",
    "options": [
      "41",
      "33",
      "35",
      "32"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 33."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100010 to decimal.",
    "options": [
      "34",
      "36",
      "33",
      "42"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 34."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100011 to decimal.",
    "options": [
      "37",
      "34",
      "43",
      "35"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 35."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100100 to decimal.",
    "options": [
      "35",
      "44",
      "36",
      "38"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 36."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100101 to decimal.",
    "options": [
      "45",
      "37",
      "39",
      "36"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 37."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100110 to decimal.",
    "options": [
      "38",
      "40",
      "37",
      "46"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 38."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 100111 to decimal.",
    "options": [
      "41",
      "38",
      "47",
      "39"
    ],
    "answer": 3,
    "explanation": "Sum the place values of the set bits: 39."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 101000 to decimal.",
    "options": [
      "39",
      "48",
      "40",
      "42"
    ],
    "answer": 2,
    "explanation": "Sum the place values of the set bits: 40."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 101001 to decimal.",
    "options": [
      "49",
      "41",
      "43",
      "40"
    ],
    "answer": 1,
    "explanation": "Sum the place values of the set bits: 41."
  },
  {
    "category": "Computer / IT",
    "question": "Convert binary 101010 to decimal.",
    "options": [
      "42",
      "44",
      "41",
      "50"
    ],
    "answer": 0,
    "explanation": "Sum the place values of the set bits: 42."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 4 different components?",
    "options": [
      "10",
      "5",
      "12",
      "6"
    ],
    "answer": 3,
    "explanation": "C(4,2)=4×3/2=6."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 5 different components?",
    "options": [
      "9",
      "20",
      "10",
      "15"
    ],
    "answer": 2,
    "explanation": "C(5,2)=5×4/2=10."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 6 different components?",
    "options": [
      "30",
      "15",
      "21",
      "14"
    ],
    "answer": 1,
    "explanation": "C(6,2)=6×5/2=15."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 7 different components?",
    "options": [
      "21",
      "28",
      "20",
      "42"
    ],
    "answer": 0,
    "explanation": "C(7,2)=7×6/2=21."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 8 different components?",
    "options": [
      "36",
      "27",
      "56",
      "28"
    ],
    "answer": 3,
    "explanation": "C(8,2)=8×7/2=28."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 9 different components?",
    "options": [
      "35",
      "72",
      "36",
      "45"
    ],
    "answer": 2,
    "explanation": "C(9,2)=9×8/2=36."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 10 different components?",
    "options": [
      "90",
      "45",
      "55",
      "44"
    ],
    "answer": 1,
    "explanation": "C(10,2)=10×9/2=45."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 11 different components?",
    "options": [
      "55",
      "66",
      "54",
      "110"
    ],
    "answer": 0,
    "explanation": "C(11,2)=11×10/2=55."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 12 different components?",
    "options": [
      "78",
      "65",
      "132",
      "66"
    ],
    "answer": 3,
    "explanation": "C(12,2)=12×11/2=66."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 13 different components?",
    "options": [
      "77",
      "156",
      "78",
      "91"
    ],
    "answer": 2,
    "explanation": "C(13,2)=13×12/2=78."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 14 different components?",
    "options": [
      "182",
      "91",
      "105",
      "90"
    ],
    "answer": 1,
    "explanation": "C(14,2)=14×13/2=91."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 15 different components?",
    "options": [
      "105",
      "120",
      "104",
      "210"
    ],
    "answer": 0,
    "explanation": "C(15,2)=15×14/2=105."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 16 different components?",
    "options": [
      "136",
      "119",
      "240",
      "120"
    ],
    "answer": 3,
    "explanation": "C(16,2)=16×15/2=120."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 17 different components?",
    "options": [
      "135",
      "272",
      "136",
      "153"
    ],
    "answer": 2,
    "explanation": "C(17,2)=17×16/2=136."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 18 different components?",
    "options": [
      "306",
      "153",
      "171",
      "152"
    ],
    "answer": 1,
    "explanation": "C(18,2)=18×17/2=153."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 19 different components?",
    "options": [
      "171",
      "190",
      "170",
      "342"
    ],
    "answer": 0,
    "explanation": "C(19,2)=19×18/2=171."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 20 different components?",
    "options": [
      "210",
      "189",
      "380",
      "190"
    ],
    "answer": 3,
    "explanation": "C(20,2)=20×19/2=190."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 21 different components?",
    "options": [
      "209",
      "420",
      "210",
      "231"
    ],
    "answer": 2,
    "explanation": "C(21,2)=21×20/2=210."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 22 different components?",
    "options": [
      "462",
      "231",
      "253",
      "230"
    ],
    "answer": 1,
    "explanation": "C(22,2)=22×21/2=231."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 23 different components?",
    "options": [
      "253",
      "276",
      "252",
      "506"
    ],
    "answer": 0,
    "explanation": "C(23,2)=23×22/2=253."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 24 different components?",
    "options": [
      "300",
      "275",
      "552",
      "276"
    ],
    "answer": 3,
    "explanation": "C(24,2)=24×23/2=276."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 25 different components?",
    "options": [
      "299",
      "600",
      "300",
      "325"
    ],
    "answer": 2,
    "explanation": "C(25,2)=25×24/2=300."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 26 different components?",
    "options": [
      "650",
      "325",
      "351",
      "324"
    ],
    "answer": 1,
    "explanation": "C(26,2)=26×25/2=325."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 27 different components?",
    "options": [
      "351",
      "378",
      "350",
      "702"
    ],
    "answer": 0,
    "explanation": "C(27,2)=27×26/2=351."
  },
  {
    "category": "Engineering",
    "question": "How many distinct unordered pairs can be formed from 28 different components?",
    "options": [
      "406",
      "377",
      "756",
      "378"
    ],
    "answer": 3,
    "explanation": "C(28,2)=28×27/2=378."
  },
  {
    "category": "Computer / IT",
    "question": "A 2-row by 3-column array contains how many elements?",
    "options": [
      "6",
      "7.2",
      "8.4",
      "9.6"
    ],
    "answer": 0,
    "explanation": "2 x 3 = 6."
  },
  {
    "category": "Computer / IT",
    "question": "A 3-row by 4-column array contains how many elements?",
    "options": [
      "14.4",
      "16.8",
      "19.2",
      "12"
    ],
    "answer": 3,
    "explanation": "3 x 4 = 12."
  },
  {
    "category": "Computer / IT",
    "question": "A 4-row by 5-column array contains how many elements?",
    "options": [
      "28",
      "32",
      "20",
      "24"
    ],
    "answer": 2,
    "explanation": "4 x 5 = 20."
  },
  {
    "category": "Computer / IT",
    "question": "A 5-row by 6-column array contains how many elements?",
    "options": [
      "48",
      "30",
      "36",
      "42"
    ],
    "answer": 1,
    "explanation": "5 x 6 = 30."
  },
  {
    "category": "Computer / IT",
    "question": "A 6-row by 7-column array contains how many elements?",
    "options": [
      "42",
      "50.4",
      "58.8",
      "67.2"
    ],
    "answer": 0,
    "explanation": "6 x 7 = 42."
  },
  {
    "category": "Computer / IT",
    "question": "A 7-row by 8-column array contains how many elements?",
    "options": [
      "67.2",
      "78.4",
      "89.6",
      "56"
    ],
    "answer": 3,
    "explanation": "7 x 8 = 56."
  },
  {
    "category": "Computer / IT",
    "question": "A 8-row by 9-column array contains how many elements?",
    "options": [
      "100.8",
      "115.2",
      "72",
      "86.4"
    ],
    "answer": 2,
    "explanation": "8 x 9 = 72."
  },
  {
    "category": "Computer / IT",
    "question": "A 9-row by 3-column array contains how many elements?",
    "options": [
      "43.2",
      "27",
      "32.4",
      "37.8"
    ],
    "answer": 1,
    "explanation": "9 x 3 = 27."
  },
  {
    "category": "Computer / IT",
    "question": "A 10-row by 4-column array contains how many elements?",
    "options": [
      "40",
      "48",
      "56",
      "64"
    ],
    "answer": 0,
    "explanation": "10 x 4 = 40."
  },
  {
    "category": "Computer / IT",
    "question": "A 11-row by 5-column array contains how many elements?",
    "options": [
      "66",
      "77",
      "88",
      "55"
    ],
    "answer": 3,
    "explanation": "11 x 5 = 55."
  },
  {
    "category": "Computer / IT",
    "question": "A 12-row by 6-column array contains how many elements?",
    "options": [
      "100.8",
      "115.2",
      "72",
      "86.4"
    ],
    "answer": 2,
    "explanation": "12 x 6 = 72."
  },
  {
    "category": "Computer / IT",
    "question": "A 13-row by 7-column array contains how many elements?",
    "options": [
      "145.6",
      "91",
      "109.2",
      "127.4"
    ],
    "answer": 1,
    "explanation": "13 x 7 = 91."
  },
  {
    "category": "Computer / IT",
    "question": "A 14-row by 8-column array contains how many elements?",
    "options": [
      "112",
      "134.4",
      "156.8",
      "179.2"
    ],
    "answer": 0,
    "explanation": "14 x 8 = 112."
  },
  {
    "category": "Computer / IT",
    "question": "A 15-row by 9-column array contains how many elements?",
    "options": [
      "162",
      "189",
      "216",
      "135"
    ],
    "answer": 3,
    "explanation": "15 x 9 = 135."
  },
  {
    "category": "Computer / IT",
    "question": "A 16-row by 3-column array contains how many elements?",
    "options": [
      "67.2",
      "76.8",
      "48",
      "57.6"
    ],
    "answer": 2,
    "explanation": "16 x 3 = 48."
  },
  {
    "category": "Computer / IT",
    "question": "A 17-row by 4-column array contains how many elements?",
    "options": [
      "108.8",
      "68",
      "81.6",
      "95.2"
    ],
    "answer": 1,
    "explanation": "17 x 4 = 68."
  },
  {
    "category": "Computer / IT",
    "question": "A 18-row by 5-column array contains how many elements?",
    "options": [
      "90",
      "108",
      "126",
      "144"
    ],
    "answer": 0,
    "explanation": "18 x 5 = 90."
  },
  {
    "category": "Computer / IT",
    "question": "A 19-row by 6-column array contains how many elements?",
    "options": [
      "136.8",
      "159.6",
      "182.4",
      "114"
    ],
    "answer": 3,
    "explanation": "19 x 6 = 114."
  },
  {
    "category": "Computer / IT",
    "question": "A 20-row by 7-column array contains how many elements?",
    "options": [
      "196",
      "224",
      "140",
      "168"
    ],
    "answer": 2,
    "explanation": "20 x 7 = 140."
  },
  {
    "category": "Computer / IT",
    "question": "A 21-row by 8-column array contains how many elements?",
    "options": [
      "268.8",
      "168",
      "201.6",
      "235.2"
    ],
    "answer": 1,
    "explanation": "21 x 8 = 168."
  },
  {
    "category": "Computer / IT",
    "question": "A 22-row by 9-column array contains how many elements?",
    "options": [
      "198",
      "237.6",
      "277.2",
      "316.8"
    ],
    "answer": 0,
    "explanation": "22 x 9 = 198."
  },
  {
    "category": "Computer / IT",
    "question": "A 23-row by 3-column array contains how many elements?",
    "options": [
      "82.8",
      "96.6",
      "110.4",
      "69"
    ],
    "answer": 3,
    "explanation": "23 x 3 = 69."
  },
  {
    "category": "Computer / IT",
    "question": "A 24-row by 4-column array contains how many elements?",
    "options": [
      "134.4",
      "153.6",
      "96",
      "115.2"
    ],
    "answer": 2,
    "explanation": "24 x 4 = 96."
  },
  {
    "category": "Computer / IT",
    "question": "A 25-row by 5-column array contains how many elements?",
    "options": [
      "200",
      "125",
      "150",
      "175"
    ],
    "answer": 1,
    "explanation": "25 x 5 = 125."
  },
  {
    "category": "Computer / IT",
    "question": "A 26-row by 6-column array contains how many elements?",
    "options": [
      "156",
      "187.2",
      "218.4",
      "249.6"
    ],
    "answer": 0,
    "explanation": "26 x 6 = 156."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 65?",
    "options": [
      "8.4",
      "9.8",
      "11.2",
      "7"
    ],
    "answer": 3,
    "explanation": "65 lies between 2^6 and 2^7-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 130?",
    "options": [
      "11.2",
      "12.8",
      "8",
      "9.6"
    ],
    "answer": 2,
    "explanation": "130 lies between 2^7 and 2^8-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 259?",
    "options": [
      "14.4",
      "9",
      "10.8",
      "12.6"
    ],
    "answer": 1,
    "explanation": "259 lies between 2^8 and 2^9-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 516?",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "answer": 0,
    "explanation": "516 lies between 2^9 and 2^10-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 1029?",
    "options": [
      "13.2",
      "15.4",
      "17.6",
      "11"
    ],
    "answer": 3,
    "explanation": "1029 lies between 2^10 and 2^11-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 2054?",
    "options": [
      "16.8",
      "19.2",
      "12",
      "14.4"
    ],
    "answer": 2,
    "explanation": "2054 lies between 2^11 and 2^12-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 4103?",
    "options": [
      "20.8",
      "13",
      "15.6",
      "18.2"
    ],
    "answer": 1,
    "explanation": "4103 lies between 2^12 and 2^13-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 8200?",
    "options": [
      "14",
      "16.8",
      "19.6",
      "22.4"
    ],
    "answer": 0,
    "explanation": "8200 lies between 2^13 and 2^14-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 16393?",
    "options": [
      "18",
      "21",
      "24",
      "15"
    ],
    "answer": 3,
    "explanation": "16393 lies between 2^14 and 2^15-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 32778?",
    "options": [
      "22.4",
      "25.6",
      "16",
      "19.2"
    ],
    "answer": 2,
    "explanation": "32778 lies between 2^15 and 2^16-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 65547?",
    "options": [
      "27.2",
      "17",
      "20.4",
      "23.8"
    ],
    "answer": 1,
    "explanation": "65547 lies between 2^16 and 2^17-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 131084?",
    "options": [
      "18",
      "21.6",
      "25.2",
      "28.8"
    ],
    "answer": 0,
    "explanation": "131084 lies between 2^17 and 2^18-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 77?",
    "options": [
      "8.4",
      "9.8",
      "11.2",
      "7"
    ],
    "answer": 3,
    "explanation": "77 lies between 2^6 and 2^7-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 142?",
    "options": [
      "11.2",
      "12.8",
      "8",
      "9.6"
    ],
    "answer": 2,
    "explanation": "142 lies between 2^7 and 2^8-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 271?",
    "options": [
      "14.4",
      "9",
      "10.8",
      "12.6"
    ],
    "answer": 1,
    "explanation": "271 lies between 2^8 and 2^9-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 528?",
    "options": [
      "10",
      "12",
      "14",
      "16"
    ],
    "answer": 0,
    "explanation": "528 lies between 2^9 and 2^10-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 1041?",
    "options": [
      "13.2",
      "15.4",
      "17.6",
      "11"
    ],
    "answer": 3,
    "explanation": "1041 lies between 2^10 and 2^11-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 2066?",
    "options": [
      "16.8",
      "19.2",
      "12",
      "14.4"
    ],
    "answer": 2,
    "explanation": "2066 lies between 2^11 and 2^12-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 4115?",
    "options": [
      "20.8",
      "13",
      "15.6",
      "18.2"
    ],
    "answer": 1,
    "explanation": "4115 lies between 2^12 and 2^13-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 8212?",
    "options": [
      "14",
      "16.8",
      "19.6",
      "22.4"
    ],
    "answer": 0,
    "explanation": "8212 lies between 2^13 and 2^14-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 16405?",
    "options": [
      "18",
      "21",
      "24",
      "15"
    ],
    "answer": 3,
    "explanation": "16405 lies between 2^14 and 2^15-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 32790?",
    "options": [
      "22.4",
      "25.6",
      "16",
      "19.2"
    ],
    "answer": 2,
    "explanation": "32790 lies between 2^15 and 2^16-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 65559?",
    "options": [
      "27.2",
      "17",
      "20.4",
      "23.8"
    ],
    "answer": 1,
    "explanation": "65559 lies between 2^16 and 2^17-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 131096?",
    "options": [
      "18",
      "21.6",
      "25.2",
      "28.8"
    ],
    "answer": 0,
    "explanation": "131096 lies between 2^17 and 2^18-1."
  },
  {
    "category": "Computer / IT",
    "question": "How many bits minimally represent unsigned decimal 89?",
    "options": [
      "8.4",
      "9.8",
      "11.2",
      "7"
    ],
    "answer": 3,
    "explanation": "89 lies between 2^6 and 2^7-1."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 3 ohm ideal resistor has 6 V DC across it. Power in W?",
    "options": [
      "16.8",
      "19.2",
      "12",
      "14.4"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=12 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 4 ohm ideal resistor has 12 V DC across it. Power in W?",
    "options": [
      "57.6",
      "36",
      "43.2",
      "50.4"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=36 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 5 ohm ideal resistor has 20 V DC across it. Power in W?",
    "options": [
      "80",
      "96",
      "112",
      "128"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=80 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 6 ohm ideal resistor has 30 V DC across it. Power in W?",
    "options": [
      "180",
      "210",
      "240",
      "150"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=150 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 7 ohm ideal resistor has 42 V DC across it. Power in W?",
    "options": [
      "352.8",
      "403.2",
      "252",
      "302.4"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=252 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 8 ohm ideal resistor has 16 V DC across it. Power in W?",
    "options": [
      "51.2",
      "32",
      "38.4",
      "44.8"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=32 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 9 ohm ideal resistor has 27 V DC across it. Power in W?",
    "options": [
      "81",
      "97.2",
      "113.4",
      "129.6"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=81 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 10 ohm ideal resistor has 40 V DC across it. Power in W?",
    "options": [
      "192",
      "224",
      "256",
      "160"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=160 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 11 ohm ideal resistor has 55 V DC across it. Power in W?",
    "options": [
      "385",
      "440",
      "275",
      "330"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=275 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 12 ohm ideal resistor has 72 V DC across it. Power in W?",
    "options": [
      "691.2",
      "432",
      "518.4",
      "604.8"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=432 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 13 ohm ideal resistor has 26 V DC across it. Power in W?",
    "options": [
      "52",
      "62.4",
      "72.8",
      "83.2"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=52 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 14 ohm ideal resistor has 42 V DC across it. Power in W?",
    "options": [
      "151.2",
      "176.4",
      "201.6",
      "126"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=126 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 15 ohm ideal resistor has 60 V DC across it. Power in W?",
    "options": [
      "336",
      "384",
      "240",
      "288"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=240 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 16 ohm ideal resistor has 80 V DC across it. Power in W?",
    "options": [
      "640",
      "400",
      "480",
      "560"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=400 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 17 ohm ideal resistor has 102 V DC across it. Power in W?",
    "options": [
      "612",
      "734.4",
      "856.8",
      "979.2"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=612 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 18 ohm ideal resistor has 36 V DC across it. Power in W?",
    "options": [
      "86.4",
      "100.8",
      "115.2",
      "72"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=72 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 19 ohm ideal resistor has 57 V DC across it. Power in W?",
    "options": [
      "239.4",
      "273.6",
      "171",
      "205.2"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=171 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 20 ohm ideal resistor has 80 V DC across it. Power in W?",
    "options": [
      "512",
      "320",
      "384",
      "448"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=320 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 21 ohm ideal resistor has 105 V DC across it. Power in W?",
    "options": [
      "525",
      "630",
      "735",
      "840"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=525 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 22 ohm ideal resistor has 132 V DC across it. Power in W?",
    "options": [
      "950.4",
      "1108.8",
      "1267.2",
      "792"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=792 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 23 ohm ideal resistor has 46 V DC across it. Power in W?",
    "options": [
      "128.8",
      "147.2",
      "92",
      "110.4"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=92 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 24 ohm ideal resistor has 72 V DC across it. Power in W?",
    "options": [
      "345.6",
      "216",
      "259.2",
      "302.4"
    ],
    "answer": 1,
    "explanation": "P=V^2/R=216 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 25 ohm ideal resistor has 100 V DC across it. Power in W?",
    "options": [
      "400",
      "480",
      "560",
      "640"
    ],
    "answer": 0,
    "explanation": "P=V^2/R=400 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 26 ohm ideal resistor has 130 V DC across it. Power in W?",
    "options": [
      "780",
      "910",
      "1040",
      "650"
    ],
    "answer": 3,
    "explanation": "P=V^2/R=650 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 27 ohm ideal resistor has 162 V DC across it. Power in W?",
    "options": [
      "1360.8",
      "1555.2",
      "972",
      "1166.4"
    ],
    "answer": 2,
    "explanation": "P=V^2/R=972 W."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 40 Hz motor has 4 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "1920",
      "1200",
      "1440",
      "1680"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=1200.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 41 Hz motor has 6 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "820",
      "984",
      "1148",
      "1312"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=820.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 42 Hz motor has 8 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "756",
      "882",
      "1008",
      "630"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=630.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 43 Hz motor has 10 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "722.4",
      "825.6",
      "516",
      "619.2"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=516.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 44 Hz motor has 12 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "704",
      "440",
      "528",
      "616"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=440.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 45 Hz motor has 14 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "385.714",
      "462.857",
      "540",
      "617.142"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=385.714 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 46 Hz motor has 16 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "414",
      "483",
      "552",
      "345"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=345.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 47 Hz motor has 18 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "438.666",
      "501.333",
      "313.333",
      "376"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=313.333 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 48 Hz motor has 4 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "2304",
      "1440",
      "1728",
      "2016"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=1440.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 49 Hz motor has 6 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "980",
      "1176",
      "1372",
      "1568"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=980.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 50 Hz motor has 8 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "900",
      "1050",
      "1200",
      "750"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=750.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 51 Hz motor has 10 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "856.8",
      "979.2",
      "612",
      "734.4"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=612.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 52 Hz motor has 12 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "832",
      "520",
      "624",
      "728"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=520.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 53 Hz motor has 14 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "454.286",
      "545.143",
      "636",
      "726.858"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=454.286 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 54 Hz motor has 16 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "486",
      "567",
      "648",
      "405"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=405.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 55 Hz motor has 18 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "513.334",
      "586.667",
      "366.667",
      "440"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=366.667 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 56 Hz motor has 4 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "2688",
      "1680",
      "2016",
      "2352"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=1680.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 57 Hz motor has 6 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "1140",
      "1368",
      "1596",
      "1824"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=1140.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 58 Hz motor has 8 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "1044",
      "1218",
      "1392",
      "870"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=870.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 59 Hz motor has 10 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "991.2",
      "1132.8",
      "708",
      "849.6"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=708.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 60 Hz motor has 12 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "960",
      "600",
      "720",
      "840"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=600.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 61 Hz motor has 14 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "522.857",
      "627.428",
      "732",
      "836.571"
    ],
    "answer": 0,
    "explanation": "Ns=120f/P=522.857 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 62 Hz motor has 16 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "558",
      "651",
      "744",
      "465"
    ],
    "answer": 3,
    "explanation": "Ns=120f/P=465.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 63 Hz motor has 18 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "588",
      "672",
      "420",
      "504"
    ],
    "answer": 2,
    "explanation": "Ns=120f/P=420.000 rpm."
  },
  {
    "category": "Electrical / Electronics",
    "question": "A 64 Hz motor has 4 poles. Synchronous speed (rpm, round to 3 decimals if needed)?",
    "options": [
      "3072",
      "1920",
      "2304",
      "2688"
    ],
    "answer": 1,
    "explanation": "Ns=120f/P=1920.000 rpm."
  },
  {
    "category": "Civil",
    "question": "A slab is 3 m long, 2 m wide and 0.10 m thick. Geometric volume in m3?",
    "options": [
      "0.6",
      "1.6",
      "2.6",
      "3.6"
    ],
    "answer": 0,
    "explanation": "LWT=0.600 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 4 m long, 3 m wide and 0.11 m thick. Geometric volume in m3?",
    "options": [
      "2.32",
      "3.32",
      "4.32",
      "1.32"
    ],
    "answer": 3,
    "explanation": "LWT=1.320 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 5 m long, 4 m wide and 0.12 m thick. Geometric volume in m3?",
    "options": [
      "4.4",
      "5.4",
      "2.4",
      "3.4"
    ],
    "answer": 2,
    "explanation": "LWT=2.400 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 6 m long, 5 m wide and 0.13 m thick. Geometric volume in m3?",
    "options": [
      "6.9",
      "3.9",
      "4.9",
      "5.9"
    ],
    "answer": 1,
    "explanation": "LWT=3.900 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 7 m long, 2 m wide and 0.14 m thick. Geometric volume in m3?",
    "options": [
      "1.96",
      "2.96",
      "3.96",
      "4.96"
    ],
    "answer": 0,
    "explanation": "LWT=1.960 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 3 m long, 3 m wide and 0.15 m thick. Geometric volume in m3?",
    "options": [
      "2.35",
      "3.35",
      "4.35",
      "1.35"
    ],
    "answer": 3,
    "explanation": "LWT=1.350 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 4 m long, 4 m wide and 0.16 m thick. Geometric volume in m3?",
    "options": [
      "4.56",
      "5.56",
      "2.56",
      "3.56"
    ],
    "answer": 2,
    "explanation": "LWT=2.560 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 5 m long, 5 m wide and 0.17 m thick. Geometric volume in m3?",
    "options": [
      "7.25",
      "4.25",
      "5.25",
      "6.25"
    ],
    "answer": 1,
    "explanation": "LWT=4.250 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 6 m long, 2 m wide and 0.18 m thick. Geometric volume in m3?",
    "options": [
      "2.16",
      "3.16",
      "4.16",
      "5.16"
    ],
    "answer": 0,
    "explanation": "LWT=2.160 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 7 m long, 3 m wide and 0.19 m thick. Geometric volume in m3?",
    "options": [
      "4.99",
      "5.99",
      "6.99",
      "3.99"
    ],
    "answer": 3,
    "explanation": "LWT=3.990 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 3 m long, 4 m wide and 0.20 m thick. Geometric volume in m3?",
    "options": [
      "4.4",
      "5.4",
      "2.4",
      "3.4"
    ],
    "answer": 2,
    "explanation": "LWT=2.400 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 4 m long, 5 m wide and 0.21 m thick. Geometric volume in m3?",
    "options": [
      "7.2",
      "4.2",
      "5.2",
      "6.2"
    ],
    "answer": 1,
    "explanation": "LWT=4.200 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 5 m long, 2 m wide and 0.22 m thick. Geometric volume in m3?",
    "options": [
      "2.2",
      "3.2",
      "4.2",
      "5.2"
    ],
    "answer": 0,
    "explanation": "LWT=2.200 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 6 m long, 3 m wide and 0.23 m thick. Geometric volume in m3?",
    "options": [
      "5.14",
      "6.14",
      "7.14",
      "4.14"
    ],
    "answer": 3,
    "explanation": "LWT=4.140 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 7 m long, 4 m wide and 0.24 m thick. Geometric volume in m3?",
    "options": [
      "9.408",
      "10.752",
      "6.72",
      "8.064"
    ],
    "answer": 2,
    "explanation": "LWT=6.720 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 3 m long, 5 m wide and 0.25 m thick. Geometric volume in m3?",
    "options": [
      "6.75",
      "3.75",
      "4.75",
      "5.75"
    ],
    "answer": 1,
    "explanation": "LWT=3.750 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 4 m long, 2 m wide and 0.26 m thick. Geometric volume in m3?",
    "options": [
      "2.08",
      "3.08",
      "4.08",
      "5.08"
    ],
    "answer": 0,
    "explanation": "LWT=2.080 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 5 m long, 3 m wide and 0.27 m thick. Geometric volume in m3?",
    "options": [
      "5.05",
      "6.05",
      "7.05",
      "4.05"
    ],
    "answer": 3,
    "explanation": "LWT=4.050 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 6 m long, 4 m wide and 0.28 m thick. Geometric volume in m3?",
    "options": [
      "9.408",
      "10.752",
      "6.72",
      "8.064"
    ],
    "answer": 2,
    "explanation": "LWT=6.720 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 7 m long, 5 m wide and 0.29 m thick. Geometric volume in m3?",
    "options": [
      "16.24",
      "10.15",
      "12.18",
      "14.21"
    ],
    "answer": 1,
    "explanation": "LWT=10.150 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 3 m long, 2 m wide and 0.30 m thick. Geometric volume in m3?",
    "options": [
      "1.8",
      "2.8",
      "3.8",
      "4.8"
    ],
    "answer": 0,
    "explanation": "LWT=1.800 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 4 m long, 3 m wide and 0.31 m thick. Geometric volume in m3?",
    "options": [
      "4.72",
      "5.72",
      "6.72",
      "3.72"
    ],
    "answer": 3,
    "explanation": "LWT=3.720 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 5 m long, 4 m wide and 0.32 m thick. Geometric volume in m3?",
    "options": [
      "8.96",
      "10.24",
      "6.4",
      "7.68"
    ],
    "answer": 2,
    "explanation": "LWT=6.400 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 6 m long, 5 m wide and 0.33 m thick. Geometric volume in m3?",
    "options": [
      "15.84",
      "9.9",
      "11.88",
      "13.86"
    ],
    "answer": 1,
    "explanation": "LWT=9.900 m3."
  },
  {
    "category": "Civil",
    "question": "A slab is 7 m long, 2 m wide and 0.34 m thick. Geometric volume in m3?",
    "options": [
      "4.76",
      "5.76",
      "6.76",
      "7.76"
    ],
    "answer": 0,
    "explanation": "LWT=4.760 m3."
  },
  {
    "category": "Civil",
    "question": "A 10 kN force is uniformly distributed over 1 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "12",
      "14",
      "16",
      "10"
    ],
    "answer": 3,
    "explanation": "P=F/A=10.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 12 kN force is uniformly distributed over 2 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "8.4",
      "9.6",
      "6",
      "7.2"
    ],
    "answer": 2,
    "explanation": "P=F/A=6.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 14 kN force is uniformly distributed over 3 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "7.667",
      "4.667",
      "5.667",
      "6.667"
    ],
    "answer": 1,
    "explanation": "P=F/A=4.667 kPa."
  },
  {
    "category": "Civil",
    "question": "A 16 kN force is uniformly distributed over 4 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 0,
    "explanation": "P=F/A=4.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 18 kN force is uniformly distributed over 5 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "4.6",
      "5.6",
      "6.6",
      "3.6"
    ],
    "answer": 3,
    "explanation": "P=F/A=3.600 kPa."
  },
  {
    "category": "Civil",
    "question": "A 20 kN force is uniformly distributed over 1 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "28",
      "32",
      "20",
      "24"
    ],
    "answer": 2,
    "explanation": "P=F/A=20.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 22 kN force is uniformly distributed over 2 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "17.6",
      "11",
      "13.2",
      "15.4"
    ],
    "answer": 1,
    "explanation": "P=F/A=11.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 24 kN force is uniformly distributed over 3 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "8",
      "9.6",
      "11.2",
      "12.8"
    ],
    "answer": 0,
    "explanation": "P=F/A=8.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 26 kN force is uniformly distributed over 4 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "7.8",
      "9.1",
      "10.4",
      "6.5"
    ],
    "answer": 3,
    "explanation": "P=F/A=6.500 kPa."
  },
  {
    "category": "Civil",
    "question": "A 28 kN force is uniformly distributed over 5 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "7.84",
      "8.96",
      "5.6",
      "6.72"
    ],
    "answer": 2,
    "explanation": "P=F/A=5.600 kPa."
  },
  {
    "category": "Civil",
    "question": "A 30 kN force is uniformly distributed over 1 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "48",
      "30",
      "36",
      "42"
    ],
    "answer": 1,
    "explanation": "P=F/A=30.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 32 kN force is uniformly distributed over 2 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "16",
      "19.2",
      "22.4",
      "25.6"
    ],
    "answer": 0,
    "explanation": "P=F/A=16.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 34 kN force is uniformly distributed over 3 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "13.6",
      "15.866",
      "18.133",
      "11.333"
    ],
    "answer": 3,
    "explanation": "P=F/A=11.333 kPa."
  },
  {
    "category": "Civil",
    "question": "A 36 kN force is uniformly distributed over 4 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "12.6",
      "14.4",
      "9",
      "10.8"
    ],
    "answer": 2,
    "explanation": "P=F/A=9.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 38 kN force is uniformly distributed over 5 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "12.16",
      "7.6",
      "9.12",
      "10.64"
    ],
    "answer": 1,
    "explanation": "P=F/A=7.600 kPa."
  },
  {
    "category": "Civil",
    "question": "A 40 kN force is uniformly distributed over 1 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "40",
      "48",
      "56",
      "64"
    ],
    "answer": 0,
    "explanation": "P=F/A=40.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 42 kN force is uniformly distributed over 2 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "25.2",
      "29.4",
      "33.6",
      "21"
    ],
    "answer": 3,
    "explanation": "P=F/A=21.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 44 kN force is uniformly distributed over 3 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "20.534",
      "23.467",
      "14.667",
      "17.6"
    ],
    "answer": 2,
    "explanation": "P=F/A=14.667 kPa."
  },
  {
    "category": "Civil",
    "question": "A 46 kN force is uniformly distributed over 4 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "18.4",
      "11.5",
      "13.8",
      "16.1"
    ],
    "answer": 1,
    "explanation": "P=F/A=11.500 kPa."
  },
  {
    "category": "Civil",
    "question": "A 48 kN force is uniformly distributed over 5 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "9.6",
      "11.52",
      "13.44",
      "15.36"
    ],
    "answer": 0,
    "explanation": "P=F/A=9.600 kPa."
  },
  {
    "category": "Civil",
    "question": "A 50 kN force is uniformly distributed over 1 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "60",
      "70",
      "80",
      "50"
    ],
    "answer": 3,
    "explanation": "P=F/A=50.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 52 kN force is uniformly distributed over 2 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "36.4",
      "41.6",
      "26",
      "31.2"
    ],
    "answer": 2,
    "explanation": "P=F/A=26.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 54 kN force is uniformly distributed over 3 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "28.8",
      "18",
      "21.6",
      "25.2"
    ],
    "answer": 1,
    "explanation": "P=F/A=18.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 56 kN force is uniformly distributed over 4 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "14",
      "16.8",
      "19.6",
      "22.4"
    ],
    "answer": 0,
    "explanation": "P=F/A=14.000 kPa."
  },
  {
    "category": "Civil",
    "question": "A 58 kN force is uniformly distributed over 5 m2. Pressure in kPa (round to 3 decimals)?",
    "options": [
      "13.92",
      "16.24",
      "18.56",
      "11.6"
    ],
    "answer": 3,
    "explanation": "P=F/A=11.600 kPa."
  },
  {
    "category": "Mechanical",
    "question": "A 2 kg body accelerates at 3 m/s2. Net force in N?",
    "options": [
      "8.4",
      "9.6",
      "6",
      "7.2"
    ],
    "answer": 2,
    "explanation": "F=ma=6 N."
  },
  {
    "category": "Mechanical",
    "question": "A 3 kg body accelerates at 4 m/s2. Net force in N?",
    "options": [
      "19.2",
      "12",
      "14.4",
      "16.8"
    ],
    "answer": 1,
    "explanation": "F=ma=12 N."
  },
  {
    "category": "Mechanical",
    "question": "A 4 kg body accelerates at 5 m/s2. Net force in N?",
    "options": [
      "20",
      "24",
      "28",
      "32"
    ],
    "answer": 0,
    "explanation": "F=ma=20 N."
  },
  {
    "category": "Mechanical",
    "question": "A 5 kg body accelerates at 6 m/s2. Net force in N?",
    "options": [
      "36",
      "42",
      "48",
      "30"
    ],
    "answer": 3,
    "explanation": "F=ma=30 N."
  },
  {
    "category": "Mechanical",
    "question": "A 6 kg body accelerates at 7 m/s2. Net force in N?",
    "options": [
      "58.8",
      "67.2",
      "42",
      "50.4"
    ],
    "answer": 2,
    "explanation": "F=ma=42 N."
  },
  {
    "category": "Mechanical",
    "question": "A 7 kg body accelerates at 8 m/s2. Net force in N?",
    "options": [
      "89.6",
      "56",
      "67.2",
      "78.4"
    ],
    "answer": 1,
    "explanation": "F=ma=56 N."
  },
  {
    "category": "Mechanical",
    "question": "A 8 kg body accelerates at 3 m/s2. Net force in N?",
    "options": [
      "24",
      "28.8",
      "33.6",
      "38.4"
    ],
    "answer": 0,
    "explanation": "F=ma=24 N."
  },
  {
    "category": "Mechanical",
    "question": "A 9 kg body accelerates at 4 m/s2. Net force in N?",
    "options": [
      "43.2",
      "50.4",
      "57.6",
      "36"
    ],
    "answer": 3,
    "explanation": "F=ma=36 N."
  },
  {
    "category": "Mechanical",
    "question": "A 10 kg body accelerates at 5 m/s2. Net force in N?",
    "options": [
      "70",
      "80",
      "50",
      "60"
    ],
    "answer": 2,
    "explanation": "F=ma=50 N."
  },
  {
    "category": "Mechanical",
    "question": "A 11 kg body accelerates at 6 m/s2. Net force in N?",
    "options": [
      "105.6",
      "66",
      "79.2",
      "92.4"
    ],
    "answer": 1,
    "explanation": "F=ma=66 N."
  },
  {
    "category": "Mechanical",
    "question": "A 12 kg body accelerates at 7 m/s2. Net force in N?",
    "options": [
      "84",
      "100.8",
      "117.6",
      "134.4"
    ],
    "answer": 0,
    "explanation": "F=ma=84 N."
  },
  {
    "category": "Mechanical",
    "question": "A 13 kg body accelerates at 8 m/s2. Net force in N?",
    "options": [
      "124.8",
      "145.6",
      "166.4",
      "104"
    ],
    "answer": 3,
    "explanation": "F=ma=104 N."
  },
  {
    "category": "Mechanical",
    "question": "A 14 kg body accelerates at 3 m/s2. Net force in N?",
    "options": [
      "58.8",
      "67.2",
      "42",
      "50.4"
    ],
    "answer": 2,
    "explanation": "F=ma=42 N."
  },
  {
    "category": "Mechanical",
    "question": "A 15 kg body accelerates at 4 m/s2. Net force in N?",
    "options": [
      "96",
      "60",
      "72",
      "84"
    ],
    "answer": 1,
    "explanation": "F=ma=60 N."
  },
  {
    "category": "Mechanical",
    "question": "A 16 kg body accelerates at 5 m/s2. Net force in N?",
    "options": [
      "80",
      "96",
      "112",
      "128"
    ],
    "answer": 0,
    "explanation": "F=ma=80 N."
  },
  {
    "category": "Mechanical",
    "question": "A 17 kg body accelerates at 6 m/s2. Net force in N?",
    "options": [
      "122.4",
      "142.8",
      "163.2",
      "102"
    ],
    "answer": 3,
    "explanation": "F=ma=102 N."
  },
  {
    "category": "Mechanical",
    "question": "A 18 kg body accelerates at 7 m/s2. Net force in N?",
    "options": [
      "176.4",
      "201.6",
      "126",
      "151.2"
    ],
    "answer": 2,
    "explanation": "F=ma=126 N."
  },
  {
    "category": "Mechanical",
    "question": "A 19 kg body accelerates at 8 m/s2. Net force in N?",
    "options": [
      "243.2",
      "152",
      "182.4",
      "212.8"
    ],
    "answer": 1,
    "explanation": "F=ma=152 N."
  },
  {
    "category": "Mechanical",
    "question": "A 20 kg body accelerates at 3 m/s2. Net force in N?",
    "options": [
      "60",
      "72",
      "84",
      "96"
    ],
    "answer": 0,
    "explanation": "F=ma=60 N."
  },
  {
    "category": "Mechanical",
    "question": "A 21 kg body accelerates at 4 m/s2. Net force in N?",
    "options": [
      "100.8",
      "117.6",
      "134.4",
      "84"
    ],
    "answer": 3,
    "explanation": "F=ma=84 N."
  },
  {
    "category": "Mechanical",
    "question": "A 22 kg body accelerates at 5 m/s2. Net force in N?",
    "options": [
      "154",
      "176",
      "110",
      "132"
    ],
    "answer": 2,
    "explanation": "F=ma=110 N."
  },
  {
    "category": "Mechanical",
    "question": "A 23 kg body accelerates at 6 m/s2. Net force in N?",
    "options": [
      "220.8",
      "138",
      "165.6",
      "193.2"
    ],
    "answer": 1,
    "explanation": "F=ma=138 N."
  },
  {
    "category": "Mechanical",
    "question": "A 24 kg body accelerates at 7 m/s2. Net force in N?",
    "options": [
      "168",
      "201.6",
      "235.2",
      "268.8"
    ],
    "answer": 0,
    "explanation": "F=ma=168 N."
  },
  {
    "category": "Mechanical",
    "question": "A 25 kg body accelerates at 8 m/s2. Net force in N?",
    "options": [
      "240",
      "280",
      "320",
      "200"
    ],
    "answer": 3,
    "explanation": "F=ma=200 N."
  },
  {
    "category": "Mechanical",
    "question": "A 26 kg body accelerates at 3 m/s2. Net force in N?",
    "options": [
      "109.2",
      "124.8",
      "78",
      "93.6"
    ],
    "answer": 2,
    "explanation": "F=ma=78 N."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 500 J heat and does 100 J work. Internal energy change in J?",
    "options": [
      "640",
      "400",
      "480",
      "560"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=400 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 520 J heat and does 105 J work. Internal energy change in J?",
    "options": [
      "415",
      "498",
      "581",
      "664"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=415 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 540 J heat and does 110 J work. Internal energy change in J?",
    "options": [
      "516",
      "602",
      "688",
      "430"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=430 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 560 J heat and does 115 J work. Internal energy change in J?",
    "options": [
      "623",
      "712",
      "445",
      "534"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=445 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 580 J heat and does 120 J work. Internal energy change in J?",
    "options": [
      "736",
      "460",
      "552",
      "644"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=460 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 600 J heat and does 125 J work. Internal energy change in J?",
    "options": [
      "475",
      "570",
      "665",
      "760"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=475 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 620 J heat and does 130 J work. Internal energy change in J?",
    "options": [
      "588",
      "686",
      "784",
      "490"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=490 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 640 J heat and does 135 J work. Internal energy change in J?",
    "options": [
      "707",
      "808",
      "505",
      "606"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=505 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 660 J heat and does 140 J work. Internal energy change in J?",
    "options": [
      "832",
      "520",
      "624",
      "728"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=520 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 680 J heat and does 145 J work. Internal energy change in J?",
    "options": [
      "535",
      "642",
      "749",
      "856"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=535 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 700 J heat and does 150 J work. Internal energy change in J?",
    "options": [
      "660",
      "770",
      "880",
      "550"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=550 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 720 J heat and does 155 J work. Internal energy change in J?",
    "options": [
      "791",
      "904",
      "565",
      "678"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=565 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 740 J heat and does 160 J work. Internal energy change in J?",
    "options": [
      "928",
      "580",
      "696",
      "812"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=580 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 760 J heat and does 165 J work. Internal energy change in J?",
    "options": [
      "595",
      "714",
      "833",
      "952"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=595 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 780 J heat and does 170 J work. Internal energy change in J?",
    "options": [
      "732",
      "854",
      "976",
      "610"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=610 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 800 J heat and does 175 J work. Internal energy change in J?",
    "options": [
      "875",
      "1000",
      "625",
      "750"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=625 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 820 J heat and does 180 J work. Internal energy change in J?",
    "options": [
      "1024",
      "640",
      "768",
      "896"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=640 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 840 J heat and does 185 J work. Internal energy change in J?",
    "options": [
      "655",
      "786",
      "917",
      "1048"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=655 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 860 J heat and does 190 J work. Internal energy change in J?",
    "options": [
      "804",
      "938",
      "1072",
      "670"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=670 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 880 J heat and does 195 J work. Internal energy change in J?",
    "options": [
      "959",
      "1096",
      "685",
      "822"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=685 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 900 J heat and does 200 J work. Internal energy change in J?",
    "options": [
      "1120",
      "700",
      "840",
      "980"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=700 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 920 J heat and does 205 J work. Internal energy change in J?",
    "options": [
      "715",
      "858",
      "1001",
      "1144"
    ],
    "answer": 0,
    "explanation": "Delta U=Q-W=715 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 940 J heat and does 210 J work. Internal energy change in J?",
    "options": [
      "876",
      "1022",
      "1168",
      "730"
    ],
    "answer": 3,
    "explanation": "Delta U=Q-W=730 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 960 J heat and does 215 J work. Internal energy change in J?",
    "options": [
      "1043",
      "1192",
      "745",
      "894"
    ],
    "answer": 2,
    "explanation": "Delta U=Q-W=745 J."
  },
  {
    "category": "Mechanical",
    "question": "A closed system receives 980 J heat and does 220 J work. Internal energy change in J?",
    "options": [
      "1216",
      "760",
      "912",
      "1064"
    ],
    "answer": 1,
    "explanation": "Delta U=Q-W=760 J."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 1000 at 5% annually for 2 years?",
    "options": [
      "100",
      "120",
      "140",
      "160"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=100."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 1200 at 6% annually for 3 years?",
    "options": [
      "259.2",
      "302.4",
      "345.6",
      "216"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=216."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 1400 at 7% annually for 4 years?",
    "options": [
      "548.8",
      "627.2",
      "392",
      "470.4"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=392."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 1600 at 8% annually for 2 years?",
    "options": [
      "409.6",
      "256",
      "307.2",
      "358.4"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=256."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 1800 at 9% annually for 3 years?",
    "options": [
      "486",
      "583.2",
      "680.4",
      "777.6"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=486."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 2000 at 10% annually for 4 years?",
    "options": [
      "960",
      "1120",
      "1280",
      "800"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=800."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 2200 at 5% annually for 2 years?",
    "options": [
      "308",
      "352",
      "220",
      "264"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=220."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 2400 at 6% annually for 3 years?",
    "options": [
      "691.2",
      "432",
      "518.4",
      "604.8"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=432."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 2600 at 7% annually for 4 years?",
    "options": [
      "728",
      "873.6",
      "1019.2",
      "1164.8"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=728."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 2800 at 8% annually for 2 years?",
    "options": [
      "537.6",
      "627.2",
      "716.8",
      "448"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=448."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 3000 at 9% annually for 3 years?",
    "options": [
      "1134",
      "1296",
      "810",
      "972"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=810."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 3200 at 10% annually for 4 years?",
    "options": [
      "2048",
      "1280",
      "1536",
      "1792"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=1280."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 3400 at 5% annually for 2 years?",
    "options": [
      "340",
      "408",
      "476",
      "544"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=340."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 3600 at 6% annually for 3 years?",
    "options": [
      "777.6",
      "907.2",
      "1036.8",
      "648"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=648."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 3800 at 7% annually for 4 years?",
    "options": [
      "1489.6",
      "1702.4",
      "1064",
      "1276.8"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=1064."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 4000 at 8% annually for 2 years?",
    "options": [
      "1024",
      "640",
      "768",
      "896"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=640."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 4200 at 9% annually for 3 years?",
    "options": [
      "1134",
      "1360.8",
      "1587.6",
      "1814.4"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=1134."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 4400 at 10% annually for 4 years?",
    "options": [
      "2112",
      "2464",
      "2816",
      "1760"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=1760."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 4600 at 5% annually for 2 years?",
    "options": [
      "644",
      "736",
      "460",
      "552"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=460."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 4800 at 6% annually for 3 years?",
    "options": [
      "1382.4",
      "864",
      "1036.8",
      "1209.6"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=864."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 5000 at 7% annually for 4 years?",
    "options": [
      "1400",
      "1680",
      "1960",
      "2240"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=1400."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 5200 at 8% annually for 2 years?",
    "options": [
      "998.4",
      "1164.8",
      "1331.2",
      "832"
    ],
    "answer": 3,
    "explanation": "I=Prt/100=832."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 5400 at 9% annually for 3 years?",
    "options": [
      "2041.2",
      "2332.8",
      "1458",
      "1749.6"
    ],
    "answer": 2,
    "explanation": "I=Prt/100=1458."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 5600 at 10% annually for 4 years?",
    "options": [
      "3584",
      "2240",
      "2688",
      "3136"
    ],
    "answer": 1,
    "explanation": "I=Prt/100=2240."
  },
  {
    "category": "General aptitude",
    "question": "Simple interest in NPR on 5800 at 5% annually for 2 years?",
    "options": [
      "580",
      "696",
      "812",
      "928"
    ],
    "answer": 0,
    "explanation": "I=Prt/100=580."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 15 units per day for 2 days. Total units?",
    "options": [
      "36",
      "42",
      "48",
      "30"
    ],
    "answer": 3,
    "explanation": "15 x 2 = 30."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 18 units per day for 3 days. Total units?",
    "options": [
      "75.6",
      "86.4",
      "54",
      "64.8"
    ],
    "answer": 2,
    "explanation": "18 x 3 = 54."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 21 units per day for 4 days. Total units?",
    "options": [
      "134.4",
      "84",
      "100.8",
      "117.6"
    ],
    "answer": 1,
    "explanation": "21 x 4 = 84."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 24 units per day for 5 days. Total units?",
    "options": [
      "120",
      "144",
      "168",
      "192"
    ],
    "answer": 0,
    "explanation": "24 x 5 = 120."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 27 units per day for 2 days. Total units?",
    "options": [
      "64.8",
      "75.6",
      "86.4",
      "54"
    ],
    "answer": 3,
    "explanation": "27 x 2 = 54."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 30 units per day for 3 days. Total units?",
    "options": [
      "126",
      "144",
      "90",
      "108"
    ],
    "answer": 2,
    "explanation": "30 x 3 = 90."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 33 units per day for 4 days. Total units?",
    "options": [
      "211.2",
      "132",
      "158.4",
      "184.8"
    ],
    "answer": 1,
    "explanation": "33 x 4 = 132."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 36 units per day for 5 days. Total units?",
    "options": [
      "180",
      "216",
      "252",
      "288"
    ],
    "answer": 0,
    "explanation": "36 x 5 = 180."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 39 units per day for 2 days. Total units?",
    "options": [
      "93.6",
      "109.2",
      "124.8",
      "78"
    ],
    "answer": 3,
    "explanation": "39 x 2 = 78."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 42 units per day for 3 days. Total units?",
    "options": [
      "176.4",
      "201.6",
      "126",
      "151.2"
    ],
    "answer": 2,
    "explanation": "42 x 3 = 126."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 45 units per day for 4 days. Total units?",
    "options": [
      "288",
      "180",
      "216",
      "252"
    ],
    "answer": 1,
    "explanation": "45 x 4 = 180."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 48 units per day for 5 days. Total units?",
    "options": [
      "240",
      "288",
      "336",
      "384"
    ],
    "answer": 0,
    "explanation": "48 x 5 = 240."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 51 units per day for 2 days. Total units?",
    "options": [
      "122.4",
      "142.8",
      "163.2",
      "102"
    ],
    "answer": 3,
    "explanation": "51 x 2 = 102."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 54 units per day for 3 days. Total units?",
    "options": [
      "226.8",
      "259.2",
      "162",
      "194.4"
    ],
    "answer": 2,
    "explanation": "54 x 3 = 162."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 57 units per day for 4 days. Total units?",
    "options": [
      "364.8",
      "228",
      "273.6",
      "319.2"
    ],
    "answer": 1,
    "explanation": "57 x 4 = 228."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 60 units per day for 5 days. Total units?",
    "options": [
      "300",
      "360",
      "420",
      "480"
    ],
    "answer": 0,
    "explanation": "60 x 5 = 300."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 63 units per day for 2 days. Total units?",
    "options": [
      "151.2",
      "176.4",
      "201.6",
      "126"
    ],
    "answer": 3,
    "explanation": "63 x 2 = 126."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 66 units per day for 3 days. Total units?",
    "options": [
      "277.2",
      "316.8",
      "198",
      "237.6"
    ],
    "answer": 2,
    "explanation": "66 x 3 = 198."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 69 units per day for 4 days. Total units?",
    "options": [
      "441.6",
      "276",
      "331.2",
      "386.4"
    ],
    "answer": 1,
    "explanation": "69 x 4 = 276."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 72 units per day for 5 days. Total units?",
    "options": [
      "360",
      "432",
      "504",
      "576"
    ],
    "answer": 0,
    "explanation": "72 x 5 = 360."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 75 units per day for 2 days. Total units?",
    "options": [
      "180",
      "210",
      "240",
      "150"
    ],
    "answer": 3,
    "explanation": "75 x 2 = 150."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 78 units per day for 3 days. Total units?",
    "options": [
      "327.6",
      "374.4",
      "234",
      "280.8"
    ],
    "answer": 2,
    "explanation": "78 x 3 = 234."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 81 units per day for 4 days. Total units?",
    "options": [
      "518.4",
      "324",
      "388.8",
      "453.6"
    ],
    "answer": 1,
    "explanation": "81 x 4 = 324."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 84 units per day for 5 days. Total units?",
    "options": [
      "420",
      "504",
      "588",
      "672"
    ],
    "answer": 0,
    "explanation": "84 x 5 = 420."
  },
  {
    "category": "General aptitude",
    "question": "A worker completes 87 units per day for 2 days. Total units?",
    "options": [
      "208.8",
      "243.6",
      "278.4",
      "174"
    ],
    "answer": 3,
    "explanation": "87 x 2 = 174."
  }
];
