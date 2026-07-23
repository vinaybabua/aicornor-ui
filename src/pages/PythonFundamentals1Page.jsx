// src/pages/PythonFundamentals1Page.jsx
// Content sourced from AIML Day 1 (6-4-2025) notebook
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  py:    '#3776AB', pyL:  '#E8F0F7', pyD:  '#1a4a6b', pyB: '#a8c8e8',
  gold:  '#ba7517', goldL:'#FAEEDA', goldB:'#EF9F27',
  green: '#1d9e75', greenL:'#E1F5EE', greenB:'#9FE1CB',
  red:   '#993c1d', redL:  '#FAECE7', redB: '#F0997B',
}

// ── tiny Code Block ───────────────────────────────────────
function Code({ children, output }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ position:'relative', background:'#0f1117', borderRadius:'var(--rm) var(--rm) 0 0', padding:'12px 16px 10px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.75, color:'#e2e8f0', overflowX:'auto', whiteSpace:'pre' }}>
        <button onClick={copy} style={{ position:'absolute', top:8, right:10, background:'#1e2433', border:'0.5px solid #2d3748', borderRadius:6, padding:'3px 9px', fontSize:10, color:'#94a3b8', cursor:'pointer', fontFamily:'var(--font-body)' }}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
        <span style={{ color:'#94a3b8', fontSize:10, marginBottom:6, display:'block' }}>Python</span>
        {children}
      </div>
      {output && (
        <div style={{ background:'#1a1f2e', borderTop:'0.5px solid #2d3748', borderRadius:'0 0 var(--rm) var(--rm)', padding:'8px 16px', fontFamily:'var(--font-mono)', fontSize:12, color:'#6ee7b7', lineHeight:1.75, whiteSpace:'pre' }}>
          <span style={{ color:'#475569', fontSize:10 }}>Output → </span>{output}
        </div>
      )}
    </div>
  )
}

// ── Section wrapper ───────────────────────────────────────
function Section({ id, icon, title, children, accent = C.py }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.pyL, border:`0.5px solid ${C.pyB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)' }}>{title}</h2>
      </div>
      {children}
    </div>
  )
}

// ── Info card ─────────────────────────────────────────────
function InfoCard({ color = C.pyL, border = C.pyB, children }) {
  return (
    <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>
      {children}
    </div>
  )
}

// ── Table ─────────────────────────────────────────────────
function Table({ headers, rows }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead>
          <tr style={{ background:C.pyL, borderBottom:`0.5px solid ${C.pyB}` }}>
            {headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom:'0.5px solid var(--border)', background: i%2===0 ? 'var(--surface)' : 'var(--surface2)' }}>
              {row.map((cell, j) => <td key={j} style={{ padding:'7px 12px', fontFamily: j===0 ? 'var(--font-mono)' : 'var(--font-body)', fontSize:12, color:'var(--text)' }}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Pill ──────────────────────────────────────────────────
function Pill({ children, color = C.pyL, text = C.pyD, border = C.pyB }) {
  return <span style={{ display:'inline-block', background:color, color:text, border:`0.5px solid ${border}`, borderRadius:20, padding:'2px 10px', fontSize:11, fontFamily:'var(--font-mono)', marginRight:5, marginBottom:5 }}>{children}</span>
}

// ── Valid / Invalid rule ───────────────────────────────────
function Rule({ valid, code, reason }) {
  const col = valid ? C.green : C.red
  const bg  = valid ? C.greenL : C.redL
  const bd  = valid ? C.greenB : C.redB
  return (
    <div style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:6 }}>
      <span style={{ width:18, height:18, borderRadius:'50%', background:bg, border:`0.5px solid ${bd}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, color:col, flexShrink:0, marginTop:2 }}>{valid ? '✓' : '✗'}</span>
      <div>
        <code style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text)' }}>{code}</code>
        {reason && <span style={{ fontSize:11, color:'var(--muted)', marginLeft:8 }}>— {reason}</span>}
      </div>
    </div>
  )
}

// ── TOC sidebar ───────────────────────────────────────────
const SECTIONS = [
  { id:'intro',      label:'First program',      icon:'👋' },
  { id:'vars',       label:'Variables',           icon:'📦' },
  { id:'types',      label:'Data types',          icon:'🔢' },
  { id:'rules',      label:'Naming rules',        icon:'📋' },
  { id:'input',      label:'User input',          icon:'⌨️' },
  { id:'casting',    label:'Type casting',        icon:'🔄' },
  { id:'operators',  label:'Operators',           icon:'⚙️' },
  { id:'conditional','label':'Conditionals',      icon:'🔀' },
  { id:'loops',      label:'Loops',               icon:'🔁' },
  { id:'functions',  label:'Functions',           icon:'🧩' },
]

export default function PythonFundamentals1Page() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('intro')

  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        {/* BG code decoration */}
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'print("hello") # a=85 b=75.65 type(a) input() int() float() str() if a>b: for i in range(10): def add(a,b): return a+b True False and or not == != a+=7 a-=3 a*=2 range(1,11) a**b a//b a%b'.repeat(8)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/learn')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.py, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Learn</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.pyL, color:C.pyD, border:`0.5px solid ${C.pyB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.py, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML Day 1 · 6 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Python <span style={{ color:C.py }}>Fundamentals</span> — Part 1
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 }}>
            Variables, data types, operators, type casting, user input, conditionals, loops, and your first functions — the complete Day 1 notebook.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','10'],['Code examples','30+'],['Exercises','8'],['Level','Beginner']].map(([k,v]) => (
              <div key={k} style={{ background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'4px 11px', fontSize:12, display:'flex', gap:6 }}>
                <span style={{ color:'var(--muted)', fontFamily:'var(--font-mono)' }}>{k}</span>
                <span style={{ fontWeight:600, color:'var(--text)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LAYOUT */}
      <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) 200px' }}>

        {/* MAIN CONTENT */}
        <main style={{ padding:'28px 1.5rem 40px', borderRight:'0.5px solid var(--border)', minWidth:0 }}>

          {/* 1. FIRST PROGRAM */}
          <Section id="intro" icon="👋" title="Your First Python Program">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Every Python journey starts with <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>print()</code> — the built-in function that outputs text to the console.
            </p>
            <Code output="welcome to the world of AIML">{`print("welcome to the world of AIML")`}</Code>
          </Section>

          {/* 2. VARIABLES */}
          <Section id="vars" icon="📦" title="Variables">
            <InfoCard>
              A <strong>variable</strong> is a named place in memory where you store data. Python is dynamically typed — you don't declare the type, Python infers it automatically.
            </InfoCard>
            <Code output={`85\n75.65\nSai`}>{`# Variables store data — no type declaration needed
a = 85          # integer
b = 75.65       # float
c = "Sai"       # string
d = True        # boolean

print(a)
print(b)
print(c)`}</Code>
          </Section>

          {/* 3. DATA TYPES */}
          <Section id="types" icon="🔢" title="Basic Data Types">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Python has 4 core built-in types. Use <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>type()</code> to check what type a variable holds.
            </p>
            <Table
              headers={['Type', 'Keyword', 'Example', 'Description']}
              rows={[
                ['Integer',  'int',   '85, -12, 0',      'Whole numbers, no decimal'],
                ['Float',    'float', '75.65, 3.14',     'Numbers with decimal point'],
                ['String',   'str',   '"Sai", "hello"',  'Text, wrapped in quotes'],
                ['Boolean',  'bool',  'True, False',     'Logical true/false values'],
              ]}
            />
            <Code output={`<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>`}>{`a = 85
b = 75.65
c = "Sai"
d = True

print(type(a))  # <class 'int'>
print(type(b))  # <class 'float'>
print(type(c))  # <class 'str'>
print(type(d))  # <class 'bool'>`}</Code>
          </Section>

          {/* 4. NAMING RULES */}
          <Section id="rules" icon="📋" title="Variable Naming Rules">
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Keywords</strong> are reserved words Python uses internally. You <em>cannot</em> use them as variable names: <code style={{ fontFamily:'var(--font-mono)' }}>if, else, for, while, def, class, True, False, None, return, import…</code>
            </InfoCard>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:14 }}>
              <div style={{ background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:'var(--rm)', padding:12 }}>
                <div style={{ fontSize:12, fontWeight:600, color:C.green, marginBottom:8 }}>✓ Valid identifiers</div>
                <Rule valid code="abc = 5" reason="letters only" />
                <Rule valid code="ABC = 5" reason="uppercase allowed" />
                <Rule valid code="_xyz = 6" reason="underscore prefix OK" />
                <Rule valid code="xyz3 = 67" reason="letters + numbers OK" />
                <Rule valid code="full_name = 'Nitin'" reason="underscore separator" />
              </div>
              <div style={{ background:C.redL, border:`0.5px solid ${C.redB}`, borderRadius:'var(--rm)', padding:12 }}>
                <div style={{ fontSize:12, fontWeight:600, color:C.red, marginBottom:8 }}>✗ Invalid identifiers</div>
                <Rule valid={false} code="1xyz = 7" reason="starts with number" />
                <Rule valid={false} code="@xyz = 6" reason="special char @" />
                <Rule valid={false} code='Full Name = "Nitin"' reason="space not allowed" />
                <Rule valid={false} code="if = 78" reason="reserved keyword" />
                <Rule valid={false} code="xyz$ = 89" reason="special char $" />
              </div>
            </div>
          </Section>

          {/* 5. USER INPUT */}
          <Section id="input" icon="⌨️" title="User Input">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>input()</code> pauses the program and waits for the user to type. <strong>Important:</strong> it always returns a <strong>string</strong>, even if the user types a number.
            </p>
            <Code output={`5\nNitin\n<class 'str'>\n<class 'str'>`}>{`a = input("Enter a number: ")
b = input("Enter your name: ")
print(a)
print(b)
print(type(a))   # <class 'str'>
print(type(b))   # <class 'str'>`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              ⚠️ When you <code style={{ fontFamily:'var(--font-mono)' }}>print(a + b)</code> where both are strings, Python <strong>concatenates</strong> them (joins text), not adds numbers. <code style={{ fontFamily:'var(--font-mono)' }}>"5" + "7" = "57"</code> not <code style={{ fontFamily:'var(--font-mono)' }}>12</code>.
            </InfoCard>
            <Code output="57  ← string concatenation, not addition!">{`a = input("Enter number a: ")   # user types 5
b = input("Enter number b: ")   # user types 7
print(a + b)   # prints "57", not 12`}</Code>
          </Section>

          {/* 6. TYPE CASTING */}
          <Section id="casting" icon="🔄" title="Type Casting">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Type casting converts data from one type to another. Use <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>int()</code>, <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>float()</code>, or <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>str()</code> to fix the input() string problem.
            </p>
            <Table
              headers={['Function', 'Converts to', 'Example']}
              rows={[
                ['int(x)',   'Integer', 'int("5") → 5'],
                ['float(x)', 'Float',   'float("8") → 8.0'],
                ['str(x)',   'String',  'str(85) → "85"'],
                ['bool(x)',  'Boolean', 'bool(0) → False'],
              ]}
            />
            <Code output="12">{`# Wrap input() with int() to get a real number
a = int(input("Enter number a: "))   # "5" → 5
b = int(input("Enter number b: "))   # "7" → 7
print(a + b)   # 12  ✓`}</Code>
            <Code output="17.5">{`# Use float() for decimal numbers
a = float(input("Enter number a: "))   # "8" → 8.0
b = float(input("Enter number b: "))   # "9.5" → 9.5
print(a + b)   # 17.5`}</Code>
          </Section>

          {/* 7. OPERATORS */}
          <Section id="operators" icon="⚙️" title="Operators">
            {/* Arithmetic */}
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8 }}>Arithmetic Operators</div>
            <Table
              headers={['Operator', 'Name', 'Example', 'Result']}
              rows={[
                ['+',  'Addition',       '5 + 2',  '7'],
                ['-',  'Subtraction',    '5 - 2',  '3'],
                ['*',  'Multiplication', '5 * 2',  '10'],
                ['/',  'Division',       '5 / 2',  '2.5'],
                ['//', 'Floor Division', '5 // 2', '2 (no decimal)'],
                ['%',  'Modulus',        '5 % 2',  '1 (remainder)'],
                ['**', 'Exponent',       '5 ** 2', '25 (5 squared)'],
              ]}
            />
            <Code output={`7.0\n10.0\n3.0\n2.5\n2.0\n1.0\n25.0`}>{`# Calculator example
a = float(input("Enter a: "))   # 5
b = float(input("Enter b: "))   # 2

print("Addition:      ", a + b)   # 7.0
print("Multiplication:", a * b)   # 10.0
print("Subtraction:   ", a - b)   # 3.0
print("Division:      ", a / b)   # 2.5
print("Floor Division:", a // b)  # 2.0
print("Modulus:       ", a % b)   # 1.0
print("Power:         ", a ** b)  # 25.0`}</Code>

            {/* Assignment */}
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8, marginTop:16 }}>Assignment Operators</div>
            <Table
              headers={['Operator', 'Equivalent to', 'Example (a=5)']}
              rows={[
                ['a = 5',  'a = 5',      'Assign 5 to a'],
                ['a += 7', 'a = a + 7',  'a becomes 12'],
                ['a -= 3', 'a = a - 3',  'a becomes 9'],
                ['a *= 2', 'a = a * 2',  'a becomes 18'],
                ['a /= 2', 'a = a / 2',  'a becomes 9.0'],
              ]}
            />
            <Code output="18">{`a = 5
a += 7   # a = 5 + 7 = 12
a -= 3   # a = 12 - 3 = 9
a *= 2   # a = 9 * 2 = 18
print(a) # 18`}</Code>

            {/* Comparison */}
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8, marginTop:16 }}>Comparison Operators</div>
            <Table
              headers={['Operator', 'Meaning', 'Example (a=5, b=7)', 'Result']}
              rows={[
                ['>',  'Greater than',             'a > b',  'False'],
                ['<',  'Less than',                'a < b',  'True'],
                ['>=', 'Greater than or equal to', 'a >= b', 'False'],
                ['<=', 'Less than or equal to',    'a <= b', 'True'],
                ['==', 'Equal to',                 'a == b', 'False'],
                ['!=', 'Not equal to',             'a != b', 'True'],
              ]}
            />
            <Code output={`False\nFalse\nTrue\nTrue\nFalse\nTrue`}>{`a, b = 5, 7
print("a > b  :", a > b)    # False
print("a >= b :", a >= b)   # False
print("a < b  :", a < b)    # True
print("a <= b :", a <= b)   # True
print("a == b :", a == b)   # False
print("a != b :", a != b)   # True`}</Code>

            {/* Logical */}
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8, marginTop:16 }}>Logical Operators</div>
            <Table
              headers={['Operator', 'Returns True when', 'Example']}
              rows={[
                ['and', 'Both conditions are True',    'a < b and a != b → True'],
                ['or',  'At least one is True',        'a > b or a < b → True'],
                ['not', 'Condition is False',          'not(a > b) → True'],
              ]}
            />
            <Code output={`False\nTrue\nTrue\nTrue\nFalse`}>{`a, b = 5, 7

# and — both must be True
print(a > b and a < b)    # False (first part False)
print(a < b and a != b)   # True  (both True)

# or — at least one True
print(a > b or a < b)     # True  (second is True)
print(a < b or a != b)    # True  (both True)

# not — inverts the result
print(not(a > b or a < b))  # False`}</Code>

            {/* Practical exercises */}
            <div style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--rm)', padding:14, marginTop:16 }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.pyD, marginBottom:10 }}>📝 Practice exercises from the notebook</div>
              <Code output={`Area of Circle: 153.86\nCircumference: 43.96`}>{`# Circle area and circumference (radius = 7)
r = float(input("Enter radius: "))
print("Area:          ", 3.14 * r * r)
print("Circumference: ", 2 * 3.14 * r)`}</Code>
              <Code output="Simple Interest: 500.0">{`# Simple Interest formula: (P × R × T) / 100
p = float(input("Enter principal: "))   # 1000
r = float(input("Enter rate %: "))      # 10
t = float(input("Enter time (years): "))# 5
print("Simple Interest:", (p * r * t) / 100)`}</Code>
            </div>
          </Section>

          {/* 8. CONDITIONALS */}
          <Section id="conditional" icon="🔀" title="Conditional Statements">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Conditionals let your program make decisions. Python uses indentation (4 spaces) to define code blocks — no braces needed.
            </p>
            <Table
              headers={['Statement', 'When to use']}
              rows={[
                ['if',           'Run a block only when condition is True'],
                ['if...else',    'Choose between two paths'],
                ['if...elif...else', 'Choose between multiple paths'],
              ]}
            />
            <Code output="a is greater">{`# if...else — two paths
a = float(input("Enter a: "))   # 7
b = float(input("Enter b: "))   # 5
if a > b:
    print("a is greater")
else:
    print("b is greater")`}</Code>
            <Code output="Grade B+">{`# if...elif...else — grading system
percentage = float(input("Enter marks %: "))   # 85

if percentage >= 90 and percentage <= 100:
    print("Grade A")
elif percentage >= 80 and percentage < 90:
    print("Grade B+")
elif percentage >= 70 and percentage < 80:
    print("Grade B")
elif percentage >= 60 and percentage < 70:
    print("Grade C+")
elif percentage >= 50 and percentage < 60:
    print("Grade C")
else:
    print("Fail")`}</Code>
          </Section>

          {/* 9. LOOPS */}
          <Section id="loops" icon="🔁" title="Loops">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Loops repeat a block of code. The <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>for</code> loop iterates over a sequence. <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>range(lb, ub, step)</code> generates a sequence of numbers.
            </p>
            <InfoCard>
              <strong>range(lb, ub, step)</strong><br/>
              <code style={{ fontFamily:'var(--font-mono)' }}>lb</code> = lower bound (inclusive) · <code style={{ fontFamily:'var(--font-mono)' }}>ub</code> = upper bound (<strong>exclusive</strong>) · <code style={{ fontFamily:'var(--font-mono)' }}>step</code> = increment (default 1, can be negative)
            </InfoCard>
            <Code output="1 2 3 4 5 6 7 8 9 10">{`# Print 1 to 10
for i in range(1, 11):
    print(i, end=" ")`}</Code>
            <Code output="4 8 12 16 20 24 28 32 36 40">{`# Step size of 4
for i in range(4, 41, 4):
    print(i, end=" ")`}</Code>
            <Code output="20 19 18 17 16 15 14 13 12 11 10">{`# Count down (negative step)
for i in range(20, 9, -1):
    print(i, end=" ")`}</Code>
            <Code output="55">{`# Sum of first 10 numbers
s = 0
for i in range(1, 11):
    s = s + i
print(s)   # 55`}</Code>
            <Code output="Factorial of 6 = 720">{`# Factorial using for loop
num = int(input("Enter number: "))   # 6
fact = 1
for i in range(1, num + 1):
    fact = fact * i
print("Factorial of", num, "=", fact)`}</Code>
            <Code output={`12345\n12345\n12345\n12345\n12345\n12345`}>{`# Nested for loop — 6 rows of 12345
for i in range(1, 7):          # outer: 6 rows
    for j in range(1, 6):      # inner: 5 columns
        print(j, end="")
    print()                    # newline after each row`}</Code>
          </Section>

          {/* 10. FUNCTIONS */}
          <Section id="functions" icon="🧩" title="Functions">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A function is a reusable block of code. Define it with <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>def</code>, call it by name. Functions can optionally return a value.
            </p>
            <Table
              headers={['Type', 'Description', 'Has return?']}
              rows={[
                ['With parameter + return value',   'Takes inputs, gives back result', '✓ Yes'],
                ['With parameter + no return value','Takes inputs, just prints result', '✗ No (uses print)'],
              ]}
            />
            <Code output="16">{`# Type 1: with parameters AND return value
def add(a, b):
    return a + b

result = add(7, 9)
print(result)   # 16`}</Code>
            <Code output="16">{`# Type 2: with parameters but NO return value
def add(a, b):
    print(a + b)   # prints directly

add(7, 9)   # 16`}</Code>
            <InfoCard color={C.greenL} border={C.greenB}>
              <strong>Key difference:</strong> Type 1 returns a value you can store in a variable (<code style={{ fontFamily:'var(--font-mono)' }}>result = add(7, 9)</code>). Type 2 just prints — you can't store the result.
            </InfoCard>
          </Section>

          {/* WHAT'S NEXT */}
          <div style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, marginBottom:10 }}>🚀 Coming up in Part 2</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['while loops','List','Tuple','Dictionary','Set','List comprehension','String manipulation','NLP with strings'].map(t => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
            <button onClick={() => navigate('/python-fundamentals-2')} style={{ marginTop:14, background:C.py, color:'#fff', border:'none', padding:'8px 20px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>
              Continue to Part 2 →
            </button>
          </div>

        </main>

        {/* TOC SIDEBAR */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)}
              style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight: activeSection===sec.id ? 600 : 400, background: activeSection===sec.id ? C.pyL : 'transparent', color: activeSection===sec.id ? C.pyD : 'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:14 }}>{sec.icon}</span>
              {sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:6 }}>Quick reference</div>
            {[['int()','Convert to integer'],['float()','Convert to float'],['str()','Convert to string'],['type()','Check data type'],['input()','Get user input'],['print()','Output to console'],['range()','Generate sequence'],['def','Define a function']].map(([fn,desc]) => (
              <div key={fn} style={{ marginBottom:5 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.py }}>{fn}</code>
                <div style={{ fontSize:10, color:'var(--muted)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
