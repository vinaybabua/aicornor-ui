// src/pages/PythonFundamentals2Page.jsx
// Content sourced from AIML Day 2 (12-4-2025) notebook
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  py:    '#3776AB', pyL:  '#E8F0F7', pyD:  '#1a4a6b', pyB: '#a8c8e8',
  gold:  '#ba7517', goldL:'#FAEEDA', goldB:'#EF9F27',
  green: '#1d9e75', greenL:'#E1F5EE', greenB:'#9FE1CB',
  red:   '#993c1d', redL:  '#FAECE7', redB: '#F0997B',
  purple:'#7c5cfc', purpleL:'#EEEDFE', purpleB:'#AFA9EC',
}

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

function Section({ id, icon, title, children, badge }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.pyL, border:`0.5px solid ${C.pyB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)', flex:1 }}>{title}</h2>
        {badge && <span style={{ fontSize:10, fontFamily:'var(--font-mono)', background:C.purpleL, color:C.purple, border:`0.5px solid ${C.purpleB}`, borderRadius:20, padding:'2px 9px' }}>{badge}</span>}
      </div>
      {children}
    </div>
  )
}

function InfoCard({ color = C.pyL, border = C.pyB, children }) {
  return (
    <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>
      {children}
    </div>
  )
}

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

function Pill({ children, color = C.pyL, text = C.pyD, border = C.pyB }) {
  return <span style={{ display:'inline-block', background:color, color:text, border:`0.5px solid ${border}`, borderRadius:20, padding:'2px 10px', fontSize:11, fontFamily:'var(--font-mono)', marginRight:5, marginBottom:5 }}>{children}</span>
}

const SECTIONS = [
  { id:'for-review',  label:'For loop review',    icon:'🔁' },
  { id:'while',       label:'While loop',          icon:'🔄' },
  { id:'list-intro',  label:'Lists — intro',       icon:'📋' },
  { id:'list-index',  label:'Indexing & slicing',  icon:'🔍' },
  { id:'list-methods',label:'List methods',        icon:'🛠️' },
  { id:'list-comp',   label:'List comprehension',  icon:'⚡' },
  { id:'string-intro','label':'Strings — intro',   icon:'💬' },
  { id:'string-methods','label':'String methods',  icon:'🔤' },
  { id:'string-bool', label:'Boolean methods',     icon:'✅' },
  { id:'string-nlp',  label:'NLP exercises',       icon:'🧠' },
]

export default function PythonFundamentals2Page() {
  const navigate  = useNavigate()
  const [active, setActive] = useState('for-review')

  const scrollTo = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'list1=[] for i in list1 list1.append() list1.insert() str.split() str.upper() str.lower() str.replace() str.startswith() [i for i in list] " ".join(list) str.isalpha() str.isdigit() while i<=10 list1[::-1] str[::-1] str.strip() str.endswith() list1.pop() del list1[0]'.repeat(6)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/python-fundamentals-1')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.py, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Part 1</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.pyL, color:C.pyD, border:`0.5px solid ${C.pyB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.py, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML Day 2 · 12 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Python <span style={{ color:C.py }}>Fundamentals</span> — Part 2
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 }}>
            While loops, Lists (the most important data structure), List comprehension, and String manipulation for NLP — the complete Day 2 notebook.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','10'],['Code examples','35+'],['NLP exercises','5'],['Level','Beginner']].map(([k,v]) => (
              <div key={k} style={{ background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'4px 11px', fontSize:12, display:'flex', gap:6 }}>
                <span style={{ color:'var(--muted)', fontFamily:'var(--font-mono)' }}>{k}</span>
                <span style={{ fontWeight:600, color:'var(--text)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) 200px' }}>
        <main style={{ padding:'28px 1.5rem 40px', borderRight:'0.5px solid var(--border)', minWidth:0 }}>

          {/* 1. FOR LOOP REVIEW */}
          <Section id="for-review" icon="🔁" title="For Loop — Review & Practice">
            <InfoCard>
              <strong>Syntax:</strong> <code style={{ fontFamily:'var(--font-mono)' }}>for iterating_var in sequence:</code><br/>
              Sequence can be: <code style={{ fontFamily:'var(--font-mono)' }}>range()</code>, a string, list, tuple, or NumPy array.
            </InfoCard>
            <Code output="1 2 3 4 5 6 7 8 9 10">{`for i in range(1, 11):
    print(i, end=" ")`}</Code>
            <Code output="125 126 127 128 129 130 131 132 133 134 135 136">{`for i in range(125, 137):
    print(i, end=" ")`}</Code>
            <Code output="20 15 10 5  ← step of -5 going down... wait, range below is step 5">{`# Step size of 5, from 125 to 200
for i in range(125, 201, 5):
    print(i, end=" ")`}</Code>
            <Code output="210">{`# Sum of first 20 numbers (0+1+2+...+20)
num = 20
total = 0
for i in range(num + 1):   # range(21) = 0 to 20
    total = total + i
print(total)   # 210`}</Code>
            <Code output="1.4636111111111112">{`# Sum of series: 1/1 + 1/4 + 1/9 + ... + 1/n²
n = int(input("Enter n: "))   # 5
s = 0
for i in range(1, n + 1):
    s = s + 1 / i**2
print(s)`}</Code>
            <Code output="Sum of even numbers from 50 to 100: 1950">{`# Sum of even numbers between 50 and 100
total = 0
for i in range(50, 101):
    if i % 2 == 0:          # if remainder is 0 → even
        total = total + i
print("Sum:", total)`}</Code>
          </Section>

          {/* 2. WHILE LOOP */}
          <Section id="while" icon="🔄" title="While Loop">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>while</code> loop repeats as long as a condition is True. You must manually update the variable — forgetting causes an <strong>infinite loop</strong>.
            </p>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Pattern:</strong> initialise → check condition → run block → increment → repeat
            </InfoCard>
            <Table
              headers={['',          'for loop',                    'while loop']}
              rows={[
                ['Best for', 'Known number of iterations',  'Unknown — loop until condition changes'],
                ['Sequence', 'Uses range(), list, etc.',    'Uses a manual condition'],
                ['Risk',     'None (bounded by sequence)',  'Infinite loop if increment forgotten'],
              ]}
            />
            <Code output="1 2 3 4 5 6 7 8 9 10">{`# Print 1 to 10 using while loop
i = 1                  # 1. initialise
while i <= 10:         # 2. condition
    print(i, end=" ")  # 3. block
    i = i + 1          # 4. increment ← MUST NOT FORGET`}</Code>
            <Code output="20 22 24 26 28 30 ... 98 100">{`# Even numbers from 20 to 100
i = 20
while i <= 100:
    if i % 2 == 0:
        print(i, end=" ")
    i = i + 1`}</Code>
          </Section>

          {/* 3. LIST INTRO */}
          <Section id="list-intro" icon="📋" title="Lists — Introduction">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <strong>list</strong> is Python's most versatile data structure. It's an ordered, mutable collection that can hold mixed data types.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
              {[
                { label:'Mixed types', desc:'Can hold int, float, str, bool together', color:C.greenL, border:C.greenB },
                { label:'Ordered',     desc:'Elements keep their position (index 0, 1, 2...)', color:C.pyL, border:C.pyB },
                { label:'Mutable',     desc:'You can change, add, or remove elements', color:C.purpleL, border:C.purpleB },
                { label:'Duplicates',  desc:'Same value can appear more than once', color:C.goldL, border:C.goldB },
              ].map(f => (
                <div key={f.label} style={{ background:f.color, border:`0.5px solid ${f.border}`, borderRadius:'var(--rm)', padding:'10px 12px' }}>
                  <div style={{ fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:3 }}>{f.label}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{f.desc}</div>
                </div>
              ))}
            </div>
            <Code output={`['Hari', 45, 'Santosh', 789.56, 'Sai', 8963.6, True]\n<class 'list'>\n7`}>{`# Lists use square brackets []
list1 = ["Hari", 45, "Santosh", 789.56, "Sai", 8963.6, True]
print(list1)
print(type(list1))
print(len(list1))   # length = 7`}</Code>
          </Section>

          {/* 4. INDEXING */}
          <Section id="list-index" icon="🔍" title="Indexing & Slicing">
            <InfoCard>
              Python supports <strong>positive indexing</strong> (left to right, starts at 0) and <strong>negative indexing</strong> (right to left, starts at -1).
            </InfoCard>
            <div style={{ background:'#0f1117', borderRadius:'var(--rm)', padding:'14px 16px', marginBottom:12, fontFamily:'var(--font-mono)', fontSize:12, overflowX:'auto' }}>
              <div style={{ color:'#94a3b8', marginBottom:8 }}>list1 = [45, 89, 63, 32, 47, 10, 5, 12, 3]</div>
              <div style={{ display:'flex', gap:0, marginBottom:4 }}>
                {[45,89,63,32,47,10,5,12,3].map((v,i) => (
                  <div key={i} style={{ flex:1, textAlign:'center', background:'#1e2433', border:'0.5px solid #2d3748', padding:'6px 0', color:'#e2e8f0' }}>{v}</div>
                ))}
              </div>
              <div style={{ display:'flex', gap:0, marginBottom:2 }}>
                {[0,1,2,3,4,5,6,7,8].map(i => (
                  <div key={i} style={{ flex:1, textAlign:'center', color:'#6ee7b7', fontSize:10 }}>{i}</div>
                ))}
              </div>
              <div style={{ display:'flex', gap:0 }}>
                {[-9,-8,-7,-6,-5,-4,-3,-2,-1].map(i => (
                  <div key={i} style={{ flex:1, textAlign:'center', color:'#f59e0b', fontSize:10 }}>{i}</div>
                ))}
              </div>
              <div style={{ marginTop:6, fontSize:10, color:'#94a3b8' }}>
                <span style={{ color:'#6ee7b7' }}>↑ positive index</span> · <span style={{ color:'#f59e0b' }}>↑ negative index</span>
              </div>
            </div>
            <Code output={`10\n10`}>{`list1 = [45, 89, 63, 32, 47, 10, 5, 12, 3]
print(list1[5])    # 10 — positive index
print(list1[-4])   # 10 — same element, negative index`}</Code>
            <Code output={`[63, 32, 47, 10]\n[63, 32, 47, 10]`}>{`# Slicing: list[start:stop] — stop is EXCLUSIVE
print(list1[2:6])    # index 2,3,4,5 → [63,32,47,10]
print(list1[-7:-3])  # same slice with negative indexes`}</Code>
            <Code output="[3, 12, 5, 10, 47, 32, 63, 89, 45]">{`# Reverse a list with [::-1]
print(list1[::-1])`}</Code>
          </Section>

          {/* 5. LIST METHODS */}
          <Section id="list-methods" icon="🛠️" title="List Methods">
            <Table
              headers={['Method', 'Action', 'Example']}
              rows={[
                ['append(x)',       'Add x to the END',                   'list1.append(120)'],
                ['insert(pos, x)',  'Add x at specific position',          'list1.insert(2, 120)'],
                ['extend(list2)',   'Merge another list in',              'list1.extend(list2)'],
                ['del list1[i]',   'Delete element at index i',           'del list1[1]'],
                ['remove(x)',       'Delete first occurrence of value x',  'list1.remove(10)'],
                ['pop()',           'Remove and return LAST element',      'list1.pop()'],
              ]}
            />
            <Code output="[32, 10, 12, 120]">{`# append — adds to the END
list1 = [32, 10, 12]
list1.append(120)
print(list1)`}</Code>
            <Code output="[32, 10, 120, 12]">{`# insert(position, value)
list1 = [32, 10, 12]
list1.insert(2, 120)   # insert 120 at index 2
print(list1)`}</Code>
            <Code output={`extend: [32, 10, 12, 'a', 'b']\nappend: [32, 10, 12, ['a', 'b']]`}>{`list1 = [32, 10, 12]
list2 = ["a", "b"]

list1.extend(list2)   # merges elements → flat list
# vs
list1.append(list2)   # adds list2 as one nested item`}</Code>
            <Code output="[32, 12]">{`# Three ways to delete
list1 = [32, 10, 12]
del list1[1]         # delete by INDEX  → [32, 12]

list1 = [32, 10, 12]
list1.remove(10)     # delete by VALUE  → [32, 12]

list1 = [32, 10, 12]
list1.pop()          # remove LAST item → [32, 10]`}</Code>
            <Code output="[8, 9, 14, 3, 6]">{`# Build a list from user input
list1 = []
for i in range(5):
    num = int(input())    # user types 5 numbers
    list1.append(num)
print(list1)`}</Code>
          </Section>

          {/* 6. LIST COMPREHENSION */}
          <Section id="list-comp" icon="⚡" title="List Comprehension" badge="IMPORTANT for AI/NLP">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              List comprehension is a concise, readable way to create lists. It replaces multi-line <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>for</code> loops in a single expression.
            </p>
            <InfoCard color={C.purpleL} border={C.purpleB}>
              <strong>Syntax:</strong> <code style={{ fontFamily:'var(--font-mono)' }}>[expression for item in iterable if condition]</code><br/>
              The <code style={{ fontFamily:'var(--font-mono)' }}>if condition</code> part is optional.
            </InfoCard>
            <Code output={`Loop:  [10, 11, 16, 5, 8]\nComp:  [10, 11, 16, 5, 8]`}>{`# Traditional loop vs list comprehension
list1 = [8, 9, 14, 3, 6]

# Old way — 4 lines
list2 = []
for i in list1:
    list2.append(i + 2)

# New way — 1 line
list2 = [i + 2 for i in list1]`}</Code>
            <Code output="[32, 10, 12]">{`# Filter with a condition — even numbers only
list1 = [45, 89, 63, 32, 47, 10, 5, 12, 3]
evens = [i for i in list1 if i % 2 == 0]
print(evens)   # [32, 10, 12]`}</Code>
            <Code output="[16, 18, 28, 6, 12]">{`# Multiply every element by 2
list1 = [8, 9, 14, 3, 6]
result = [i * 2 for i in list1]`}</Code>
            <Code output="[1, 9, 25, 49, 81]">{`# Squares of odd numbers from 1 to 10
result = [i**2 for i in range(1, 11) if i % 2 != 0]
print(result)`}</Code>
          </Section>

          {/* 7. STRINGS */}
          <Section id="string-intro" icon="💬" title="String Manipulation — For NLP">
            <InfoCard color={C.purpleL} border={C.purpleB}>
              Strings are crucial for <strong>Natural Language Processing (NLP)</strong>. Every text classification, sentiment analysis, and chatbot starts with string manipulation.
            </InfoCard>
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Strings support the same indexing and slicing as lists. They are <strong>immutable</strong> — you can't change a character in-place, but you can create a new modified string.
            </p>
            <Code output={`c\nc\ne`}>{`str1 = "welcome"
print(str1[3])    # c  — positive index
print(str1[-4])   # c  — negative index
print(str1[-1])   # e  — last character`}</Code>
            <Code output="emoclew">{`# Reverse a string with [::-1]
str1 = "welcome"
print(str1[::-1])`}</Code>
          </Section>

          {/* 8. STRING METHODS */}
          <Section id="string-methods" icon="🔤" title="String Methods">
            <Table
              headers={['Method', 'What it does', 'Example']}
              rows={[
                ['upper()',      'All uppercase',                '"welcome".upper() → "WELCOME"'],
                ['lower()',      'All lowercase',                '"WELCOME".lower() → "welcome"'],
                ['swapcase()',   'Swap upper↔lower',             '"Welcome".swapcase() → "wELCOME"'],
                ['title()',      'Capitalise each word',         '"hello world".title() → "Hello World"'],
                ['capitalize()', 'Capitalise first word only',  '"hello world".capitalize() → "Hello world"'],
                ['split()',      'Split into list of words',     '"a b c".split() → ["a","b","c"]'],
                ['split(sep)',   'Split on custom separator',    '"a#b".split("#") → ["a","b"]'],
                ['join(list)',   'Combine list into string',     '" ".join(["a","b"]) → "a b"'],
                ['replace(o,n)','Replace all occurrences',      '"NLP".replace("NLP","CV") → "CV"'],
                ['strip()',      'Remove leading/trailing spaces','  hi  .strip() → "hi"'],
                ['lstrip()',     'Remove from left only',        '"###hi###".lstrip("#") → "hi###"'],
                ['rstrip()',     'Remove from right only',       '"###hi###".rstrip("#") → "###hi"'],
                ['center(n)',    'Centre-pad to width n',        '"AI".center(10) → "    AI    "'],
              ]}
            />
            <Code output={`WELCOME\nwelcome\nwELCOME`}>{`str1 = "welcome"
print(str1.upper())      # WELCOME
str1 = "WELCOME"
print(str1.lower())      # welcome
str1 = "Welcome"
print(str1.swapcase())   # wELCOME`}</Code>
            <Code output={`['Welcome', 'to', 'the', 'World', 'of', 'AI', 'NLP']`}>{`# split() — tokenises sentence into words
str1 = "Welcome to the World of AI NLP"
words = str1.split()   # split on spaces
print(words)`}</Code>
            <Code output="Welcome to the World of AI NLP">{`# join() — the inverse of split()
words = ['Welcome', 'to', 'the', 'World', 'of', 'AI', 'NLP']
sentence = " ".join(words)
print(sentence)`}</Code>
            <Code output="Welcome#to#the#World#of#AI#NLP">{`# Custom separator in both split and join
str1 = "Welcome#to#the#World#of#AI#NLP"
words = str1.split("#")            # split on #
print("#".join(words))             # rejoin with #`}</Code>
            <Code output="Welcome to the World of AI CV. I love CV">{`# replace(old, new) — replaces ALL occurrences
str1 = "Welcome to the World of AI NLP. I love NLP"
print(str1.replace("NLP", "CV"))`}</Code>
          </Section>

          {/* 9. BOOLEAN METHODS */}
          <Section id="string-bool" icon="✅" title="Boolean String Methods">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              These methods return <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>True</code> or <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>False</code> — essential for filtering and cleaning text in NLP.
            </p>
            <Table
              headers={['Method', 'Returns True when…', 'Example']}
              rows={[
                ['startswith(x)', 'String begins with x',       '"welcome".startswith("w") → True'],
                ['endswith(x)',   'String ends with x',         '"welcome".endswith("e") → True'],
                ['islower()',     'All chars are lowercase',     '"welcome".islower() → True'],
                ['isupper()',     'All chars are uppercase',     '"WELCOME".isupper() → True'],
                ['isalpha()',     'Only letters (no digits)',    '"abc".isalpha() → True'],
                ['isdigit()',     'Only digits (no letters)',    '"123".isdigit() → True'],
                ['isalnum()',     'Letters AND/OR digits only',  '"abc123".isalnum() → True'],
              ]}
            />
            <Code output={`True\nFalse\nTrue`}>{`txt = "welcome"
print(txt.startswith("w"))   # True
print(txt.startswith("t"))   # False
print(txt.endswith("e"))     # True`}</Code>
            <Code output={`True\nFalse\nFalse\nTrue`}>{`print("welcome".islower())   # True
print("welcome".isupper())   # False
print("WELCOME".islower())   # False
print("WELCOME".isupper())   # True`}</Code>
            <Code output={`True\nFalse\nTrue\nFalse`}>{`print("welcome".isalpha())     # True  — letters only
print("123".isalpha())         # False — digits not letters
print("123".isdigit())         # True  — digits only
print("123abc".isdigit())      # False — has letters`}</Code>
          </Section>

          {/* 10. NLP EXERCISES */}
          <Section id="string-nlp" icon="🧠" title="NLP Exercises — Applying String Methods">
            <InfoCard color={C.purpleL} border={C.purpleB}>
              These exercises combine <code style={{ fontFamily:'var(--font-mono)' }}>split()</code>, <code style={{ fontFamily:'var(--font-mono)' }}>join()</code>, list comprehension, and boolean methods — the exact workflow used in real NLP preprocessing pipelines.
            </InfoCard>

            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Exercise 1 — Extract words ending with "e"</div>
            <Code output="welocme the Love">{`txt = "Hi all of you welocme to the world of AINLP and I Love AINLP I am in class"

# Method 1: traditional loop
result = []
for word in txt.split():
    if word.endswith("e"):
        result.append(word)
print(" ".join(result))

# Method 2: list comprehension (1 line!)
print(" ".join([w for w in txt.split() if w.endswith("e")]))`}</Code>

            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Exercise 2 — Extract words starting with "a"</div>
            <Code output="all and am">{`txt = "Hi all of you welocme to the world of AINLP and I Love AINLP I am in class"
result = " ".join([w for w in txt.split() if w.startswith("a")])
print(result)`}</Code>

            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Exercise 3 — Reverse each word in a sentence</div>
            <Code output="['iH', 'lla', 'fo', 'uoy', 'emcolew', 'ot', 'eht', 'dlrow', ...]">{`txt = "Hi all of you welocme to the world of AINLP"
reversed_words = [word[::-1] for word in txt.split()]
print(reversed_words)`}</Code>

            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Exercise 4 — Tokenise and iterate words</div>
            <Code output={`welocme\nto\nthe\nNLP`}>{`txt = "welocme to the NLP"
for word in txt.split():
    print(word)`}</Code>

            <div style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--rm)', padding:14, marginTop:16 }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.pyD, marginBottom:8 }}>🔗 The NLP preprocessing pipeline in 3 steps</div>
              <Code>{`text = "Welcome to the World of AI NLP"

# Step 1: Lowercase everything
text = text.lower()              # "welcome to the world of ai nlp"

# Step 2: Tokenise (split into words)
tokens = text.split()            # ['welcome', 'to', 'the', ...]

# Step 3: Filter (remove short words)
tokens = [w for w in tokens if len(w) > 2]   # remove "to", "of"

print(tokens)`}</Code>
            </div>
          </Section>

          {/* COMING NEXT */}
          <div style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, marginBottom:10 }}>🚀 Coming up next</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['Tuple','Dictionary','Set','Lambda functions','File handling','NumPy','Pandas','Matplotlib','Regular expressions'].map(t => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
          </div>

        </main>

        {/* SIDEBAR TOC */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)}
              style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight: active===sec.id ? 600 : 400, background: active===sec.id ? C.pyL : 'transparent', color: active===sec.id ? C.pyD : 'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:13 }}>{sec.icon}</span>
              {sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:6 }}>Quick reference</div>
            {[
              ['list[]',      'Ordered, mutable collection'],
              ['append()',    'Add to end of list'],
              ['insert()',    'Add at position'],
              ['extend()',    'Merge two lists'],
              ['pop()',       'Remove last item'],
              ['split()',     'String → list of words'],
              ['join()',      'List → string'],
              ['strip()',     'Remove whitespace'],
              ['[x for ...]', 'List comprehension'],
            ].map(([fn, desc]) => (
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
