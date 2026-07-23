// src/pages/PythonFundamentals3Page.jsx
// Content from AIML Day 3 (13-4-2025) notebook
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  py:'#3776AB', pyL:'#E8F0F7', pyD:'#1a4a6b', pyB:'#a8c8e8',
  gold:'#ba7517', goldL:'#FAEEDA', goldB:'#EF9F27',
  green:'#1d9e75', greenL:'#E1F5EE', greenB:'#9FE1CB',
  red:'#993c1d', redL:'#FAECE7', redB:'#F0997B',
  purple:'#7c5cfc', purpleL:'#EEEDFE', purpleB:'#AFA9EC',
}

function Code({ children, output, error }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ position:'relative', background:'#0f1117', borderRadius:`var(--rm) var(--rm) ${output||error?'0 0':'var(--rm) var(--rm)'}`, padding:'12px 16px 10px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.75, color:'#e2e8f0', overflowX:'auto', whiteSpace:'pre' }}>
        <button onClick={copy} style={{ position:'absolute', top:8, right:10, background:'#1e2433', border:'0.5px solid #2d3748', borderRadius:6, padding:'3px 9px', fontSize:10, color:'#94a3b8', cursor:'pointer', fontFamily:'var(--font-body)' }}>{copied ? '✓ Copied' : 'Copy'}</button>
        <span style={{ color:'#94a3b8', fontSize:10, marginBottom:6, display:'block' }}>Python</span>
        {children}
      </div>
      {output && <div style={{ background:'#1a1f2e', borderTop:'0.5px solid #2d3748', borderRadius:'0 0 var(--rm) var(--rm)', padding:'8px 16px', fontFamily:'var(--font-mono)', fontSize:12, color:'#6ee7b7', lineHeight:1.75, whiteSpace:'pre' }}><span style={{ color:'#475569', fontSize:10 }}>Output → </span>{output}</div>}
      {error  && <div style={{ background:'#1a0f0f', borderTop:'0.5px solid #4a2020', borderRadius:'0 0 var(--rm) var(--rm)', padding:'8px 16px', fontFamily:'var(--font-mono)', fontSize:12, color:'#f87171', lineHeight:1.75, whiteSpace:'pre' }}><span style={{ color:'#6b2020', fontSize:10 }}>Error → </span>{error}</div>}
    </div>
  )
}

function Section({ id, icon, title, badge, children }) {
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

function InfoCard({ color=C.pyL, border=C.pyB, children }) {
  return <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>{children}</div>
}

function Table({ headers, rows }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead><tr style={{ background:C.pyL, borderBottom:`0.5px solid ${C.pyB}` }}>{headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:C.pyD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row,i) => <tr key={i} style={{ borderBottom:'0.5px solid var(--border)', background:i%2===0?'var(--surface)':'var(--surface2)' }}>{row.map((cell,j) => <td key={j} style={{ padding:'7px 12px', fontFamily:j===0?'var(--font-mono)':'var(--font-body)', fontSize:12, color:'var(--text)' }}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function Pill({ children, color=C.pyL, text=C.pyD, border=C.pyB }) {
  return <span style={{ display:'inline-block', background:color, color:text, border:`0.5px solid ${border}`, borderRadius:20, padding:'2px 10px', fontSize:11, fontFamily:'var(--font-mono)', marginRight:5, marginBottom:5 }}>{children}</span>
}

const SECTIONS = [
  { id:'list-adv',    label:'List advanced',      icon:'📋' },
  { id:'tuple',       label:'Tuples',              icon:'🔒' },
  { id:'dict',        label:'Dictionaries',        icon:'📖' },
  { id:'set',         label:'Sets',                icon:'⭕' },
  { id:'functions',   label:'Functions deep dive', icon:'🧩' },
  { id:'lambda',      label:'Lambda functions',    icon:'λ'  },
  { id:'file',        label:'File handling',       icon:'📁' },
  { id:'file-nlp',    label:'NLP file exercises',  icon:'🧠' },
]

export default function PythonFundamentals3Page() {
  const navigate = useNavigate()
  const [active, setActive] = useState('list-adv')
  const scrollTo = (id) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' }) }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'tuple() dict{} set{} lambda x: x*2 open("file","r") fd.read() fd.write() def func(*args) s1.union(s2) s1.intersection(s2) dict1.keys() dict1.values() list1.sort() sorted() min() max() sum() del dict1[key] s1.add() s1.remove() with open() as fd: fd.readlines() fd.readline()'.repeat(5)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/python-fundamentals-2')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.py, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Part 2</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.pyL, color:C.pyD, border:`0.5px solid ${C.pyB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.py, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML Day 3 · 13 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Python <span style={{ color:C.py }}>Fundamentals</span> — Part 3
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 }}>
            Advanced list operations, Tuples, Dictionaries, Sets, Functions with scope and variable args, Lambda functions, and File Handling — Day 3 complete notebook.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','8'],['Code examples','40+'],['Data structures','4'],['Level','Beginner→Intermediate']].map(([k,v]) => (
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

          {/* 1. LIST ADVANCED */}
          <Section id="list-adv" icon="📋" title="List — Advanced Operations">
            <InfoCard>
              Beyond the basics — built-in functions and methods that make list manipulation fast and expressive.
            </InfoCard>
            <Table
              headers={['Function / Method', 'What it does', 'Example']}
              rows={[
                ['sum(list)',          'Total of all elements',         'sum([1,4,8,2,3,6]) → 24'],
                ['min(list)',          'Smallest element',              'min([1,4,8,2,3,6]) → 1'],
                ['max(list)',          'Largest element',               'max([1,4,8,2,3,6]) → 8'],
                ['list.sort()',        'Sort in place (ascending)',      'list1.sort() → [1,2,3,4,6,8]'],
                ['list.sort(reverse=True)', 'Sort in place (descending)','list1.sort(reverse=True) → [8,6,4,3,2,1]'],
                ['sorted(list)',       'Returns a new sorted list',     'sorted(list1) → new list, original unchanged'],
                ['x in list',         'Membership check → True/False', '8 in [1,4,8,2] → True'],
                ['x not in list',     'Absence check → True/False',    '5 not in [1,4,8] → True'],
                ['list.index(x)',      'Position of first occurrence',  'list1.index(8) → 2'],
                ['list.count(x)',      'How many times x appears',      '[1,2,2,2].count(2) → 3'],
                ['list.reverse()',     'Reverse in place',              '[1,2,3].reverse() → [3,2,1]'],
              ]}
            />
            <Code output="True\na is present in the list">{`list1 = [1, 4, 8, 2, 3, 6]
print(8 in list1)       # True

a = int(input("Enter a value: "))   # user types 3
if a in list1:
    print("a is present in the list")
else:
    print("a is not present")`}</Code>
            <Code output="Position of 8: 2\n2 appears 4 times">{`list1 = [1, 4, 8, 2, 3, 6]
print("Position of 8:", list1.index(8))     # 2

list2 = [1, 4, 8, 2, 3, 6, 2, 1, 2, 2]
print("2 appears", list2.count(2), "times") # 4`}</Code>
          </Section>

          {/* 2. TUPLE */}
          <Section id="tuple" icon="🔒" title="Tuples">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <strong>tuple</strong> is like a list but <strong>immutable</strong> — once created you cannot change its elements. Use <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>()</code> to define.
            </p>

            {/* comparison table */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
              {[
                { title:'List  []', items:['Mutable — can change elements','Has .append(), .remove(), .sort()','Slightly slower'], color:C.greenL, border:C.greenB, tc:C.green },
                { title:'Tuple  ()', items:['Immutable — cannot change elements','No .append(), .remove(), .sort()','Faster — use for fixed data'], color:C.goldL, border:C.goldB, tc:C.gold },
              ].map(d => (
                <div key={d.title} style={{ background:d.color, border:`0.5px solid ${d.border}`, borderRadius:'var(--rm)', padding:12 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:d.tc, marginBottom:8, fontFamily:'var(--font-mono)' }}>{d.title}</div>
                  {d.items.map(it => <div key={it} style={{ fontSize:12, color:'var(--muted)', marginBottom:4, lineHeight:1.4 }}>· {it}</div>)}
                </div>
              ))}
            </div>
            <Code output={`<class 'tuple'>\n('santosh', 4, 8, 7, 'sai', 'hari')\n6`}>{`t1 = ("santosh", 4, 8, 7, "sai", "hari")
print(type(t1))
print(t1)
print(len(t1))`}</Code>
            <Code error="TypeError: 'tuple' object does not support item assignment">{`# Tuples are IMMUTABLE — this will crash:
t1 = ("santosh", 4, 8, 7, "sai", "hari")
t1[4] = "Nitin"   # ✗ TypeError!`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Workaround:</strong> To "modify" a tuple — convert to list, change it, convert back to tuple.
            </InfoCard>
            <Code output="('santosh', 4, 8, 7, 'Nitin', 'hari')">{`# Convert tuple → list → change → back to tuple
t1 = ("santosh", 4, 8, 7, "sai", "hari")
l1 = list(t1)       # tuple to list
l1[4] = "Nitin"     # modify
t1 = tuple(l1)      # back to tuple
print(t1)`}</Code>
            <Code error="AttributeError: 'tuple' object has no attribute 'sort'">{`# sort() does NOT work on tuples
t1 = (44, 5, 87, 6)
t1.sort()   # ✗ AttributeError!`}</Code>
            <Code output="Original: (44, 5, 87, 6)\nSorted:   [5, 6, 44, 87]">{`# Use sorted() instead — returns a new LIST
t1 = (44, 5, 87, 6)
l2 = sorted(t1)        # creates a sorted list
print("Original:", t1) # tuple unchanged
print("Sorted:  ", l2)`}</Code>
            <Code output="min: 4  max: 7  sum: 22">{`# Built-in functions work on tuples too
t1 = (4, 5, 7, 6)
print("min:", min(t1), " max:", max(t1), " sum:", sum(t1))`}</Code>
          </Section>

          {/* 3. DICT */}
          <Section id="dict" icon="📖" title="Dictionaries">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <strong>dictionary</strong> stores data as <strong>key:value</strong> pairs. Keys must be unique. Access values directly by their key — no looping needed.
            </p>
            <InfoCard>
              <strong>Syntax:</strong> <code style={{ fontFamily:'var(--font-mono)' }}>{`dict1 = {key1: value1, key2: value2, ...}`}</code><br/>
              Keys can be any immutable type (int, str). Values can be anything.
            </InfoCard>
            <Code output={`{101: 9, 102: 8, 104: 8.5, 105: 6, 106: 6.5}\n<class 'dict'>\n5`}>{`dict1 = {101:9, 102:8, 104:8.5, 105:6, 106:6.5}
print(dict1)
print(type(dict1))
print(len(dict1))   # 5 key-value pairs`}</Code>

            <Table
              headers={['Method / Operation', 'What it does', 'Example']}
              rows={[
                ['dict1.keys()',      'All keys',              'dict_keys([101, 102, 104, 105, 106])'],
                ['dict1.values()',    'All values',            'dict_values([9, 8, 8.5, 6, 6.5])'],
                ['dict1.items()',     'All key-value pairs',   'dict_items([(101,9), (102,8)...])'],
                ['dict1[key]',        'Access value by key',   'dict1[104] → 8.5'],
                ['dict1[key] = val',  'Update / add entry',    'dict1[104] = 8.75'],
                ['del dict1[key]',    'Delete an entry',       'del dict1[104]'],
                ['dict1.clear()',     'Remove all entries',    'dict1 → {}'],
                ['sum(dict1.values())','Sum of all values',    '→ 38.0'],
              ]}
            />
            <Code output={`dict_keys([101, 102, 104, 105, 106])\ndict_values([9, 8, 8.5, 6, 6.5])\n(101, 9)  ← type is tuple\n(102, 8)`}>{`dict1 = {101:9, 102:8, 104:8.5, 105:6, 106:6.5}
print(dict1.keys())
print(dict1.values())

for item in dict1.items():
    print(item)            # each item is a tuple!`}</Code>
            <Code output="{101: 9, 102: 8, 104: 8.75, 105: 6, 106: 6.5}">{`# Dictionaries are MUTABLE — update a value
dict1 = {101:9, 102:8, 104:8.5, 105:6, 106:6.5}
dict1[104] = 8.75      # update existing key
print(dict1)`}</Code>
            <Code output="{101: 9, 102: 8, 105: 6, 106: 6.5}">{`# Delete an entry by key
dict1 = {101:9, 102:8, 104:8.5, 105:6, 106:6.5}
del dict1[104]
print(dict1)`}</Code>
          </Section>

          {/* 4. SET */}
          <Section id="set" icon="⭕" title="Sets">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <strong>set</strong> is an <strong>unordered</strong> collection that automatically removes duplicates. No indexing, no slicing — only membership operations and set algebra.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:8, marginBottom:14 }}>
              {[
                { label:'No duplicates', desc:'Automatically removes repeated values' },
                { label:'Unordered',     desc:'No index — order not guaranteed' },
                { label:'No indexing',   desc:'s1[1] → TypeError' },
                { label:'Partially mutable', desc:'Can add/remove but not modify in place' },
              ].map(f => (
                <div key={f.label} style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--rm)', padding:'9px 11px' }}>
                  <div style={{ fontSize:12, fontWeight:600, color:C.pyD, marginBottom:2 }}>{f.label}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{f.desc}</div>
                </div>
              ))}
            </div>
            <Code output="{5, 6, 7, 8, 9}\n<class 'set'>">{`# Duplicates removed automatically
s1 = {7, 8, 9, 6, 5, 6}   # 6 appears twice
print(s1)                   # {5, 6, 7, 8, 9} — one 6 only
print(type(s1))`}</Code>

            <Table
              headers={['Method', 'Action', 'Notes']}
              rows={[
                ['s1.add(x)',      'Add one element',            'No position — unordered'],
                ['s1.update(s2)',  'Merge s2 into s1',           'Same as union, modifies s1'],
                ['s1.remove(x)',   'Remove x — error if missing','Raises KeyError if x not in s1'],
                ['s1.discard(x)',  'Remove x — safe if missing', 'No error if x not in s1'],
                ['s1.clear()',     'Remove all elements',        '→ empty set'],
                ['s1.union(s2)',   'All elements from both',     'No duplicates'],
                ['s1.intersection(s2)', 'Only elements in BOTH',  'Common elements'],
                ['s1.difference(s2)',   's1 minus s2',           'Elements in s1 not in s2'],
              ]}
            />
            <Code output="remove vs discard:\n{5, 6, 7, 8}  ← discard(9) — safe, 9 not in set\nKeyError: 9  ← remove(9) — CRASHES if missing">{`s1 = {7, 8, 6, 5}
s1.discard(9)   # safe — no error even though 9 not in set
print(s1)

s1 = {7, 8, 6, 5}
s1.remove(9)    # ✗ KeyError — 9 is not in the set!`}</Code>
            <Code output="Union:        {4, 5, 8, 9, 56, 63, 88}\nIntersection: {4, 8}\nDifference s1-s2: {5, 9}\nDifference s2-s1: {56, 63}">{`s1 = {4, 5, 8, 9}
s2 = {8, 63, 56, 4}

print("Union:       ", s1.union(s2))
print("Intersection:", s1.intersection(s2))
print("s1 - s2:     ", s1.difference(s2))
print("s2 - s1:     ", s2.difference(s1))`}</Code>
          </Section>

          {/* 5. FUNCTIONS */}
          <Section id="functions" icon="🧩" title="Functions — Scope & Variable Arguments">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Two important advanced concepts: <strong>scope</strong> (where a variable is accessible) and <strong>variable-length arguments</strong> (*args — accept any number of inputs).
            </p>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Scope rules:</strong><br/>
              <strong>Local</strong> — variable defined inside a function. Only exists while that function runs.<br/>
              <strong>Global</strong> — variable defined outside all functions. Accessible everywhere.
            </InfoCard>
            <Code output="20   ← local x inside func3\n100  ← global x unchanged">{`x = 100   # global variable

def func3():
    x = 20    # local variable — different from global x
    print(x)  # prints 20 (local)

func3()
print(x)      # prints 100 (global unchanged)`}</Code>
            <Code output="17\n9\n106">{`# *args — accept ANY number of arguments
def total(*args):
    return sum(args)

print(total(4, 5, 8))         # 17
print(total(4, 5))            # 9
print(total(4, 5, 8, 89))     # 106`}</Code>
            <Code output="300.0">{`# Simple Interest function — with return value
def simple_interest(p, r, t):
    si = (p * r * t) / 100
    return si

result = simple_interest(1000, 10, 3)
print(result)   # 300.0`}</Code>
          </Section>

          {/* 6. LAMBDA */}
          <Section id="lambda" icon="λ" title="Lambda Functions" badge="Widely used in AI/ML">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A <strong>lambda</strong> is an anonymous (nameless) one-line function. Perfect for short operations you don't need to name and reuse elsewhere.
            </p>
            <InfoCard color={C.purpleL} border={C.purpleB}>
              <strong>Syntax:</strong> <code style={{ fontFamily:'var(--font-mono)' }}>variable = lambda args: expression</code><br/>
              No <code style={{ fontFamily:'var(--font-mono)' }}>def</code>, no <code style={{ fontFamily:'var(--font-mono)' }}>return</code>, no block — just one expression.
            </InfoCard>
            <Table
              headers={['Task', 'Lambda', 'Result']}
              rows={[
                ['Add three numbers',     'lambda x,y,z: x+y+z',                'add(5,10,9) → 24'],
                ['Simple Interest',       'lambda p,r,t: (p*r*t)/100',          'sp(5,10,9) → 4.5'],
                ['Square a number',       'lambda s: s*s',                       'sq(10) → 100'],
                ['Max of two numbers',    'lambda a,b: a if a>b else b',         'mx(58,54) → 58'],
                ['Even or Odd check',     'lambda a: "Even" if a%2==0 else "Odd"','mx(10) → "Even"'],
                ['Palindrome check',      'lambda s: s==s[::-1]',               'is_pal("nitin") → True'],
              ]}
            />
            <Code output="24">{`# Lambda: add three numbers
add = lambda x, y, z: x + y + z
print(add(5, 10, 9))`}</Code>
            <Code output="'Even'\n'Odd'">{`# Lambda: even/odd using conditional expression
check = lambda a: "Even" if a % 2 == 0 else "Odd"
print(check(10))   # Even
print(check(7))    # Odd`}</Code>
            <Code output="True\nTrue\nFalse">{`# Lambda: palindrome check
is_pal = lambda s: s == s[::-1]   # reverse and compare
print(is_pal("nitin"))   # True
print(is_pal("radar"))   # True
print(is_pal("hari"))    # False`}</Code>
            <Code output="58">{`# Lambda: max of two — using conditional
mx = lambda a, b: a if a > b else b
print(mx(58, 54))   # 58`}</Code>
          </Section>

          {/* 7. FILE HANDLING */}
          <Section id="file" icon="📁" title="File Handling">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              File handling lets Python read from and write to files on disk. Use <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>open("filename", "mode")</code> to get a file object.
            </p>
            <Table
              headers={['Mode', 'Meaning', 'File must exist?']}
              rows={[
                ['"r"', 'Read — open existing file for reading',          'Yes — error if missing'],
                ['"w"', 'Write — create new or overwrite existing',       'No — creates if missing'],
                ['"a"', 'Append — add to end of existing file',          'No — creates if missing'],
                ['"x"', 'Create — create new file, fail if it exists',   'Must NOT exist'],
              ]}
            />
            <Table
              headers={['Method', 'What it returns']}
              rows={[
                ['fd.read()',       'Entire file as one string'],
                ['fd.readlines()', 'List of lines (each with \\n)'],
                ['fd.readline()',  'One line at a time — call repeatedly'],
                ['for line in fd:','Iterate line by line (memory efficient)'],
              ]}
            />
            <Code output={`Last class\nAI Project Life Cycle\nModel Selection`}>{`# Read entire file as a string
fd = open("hari1.txt", "r")
content = fd.read()
print(content)
fd.close()    # always close!`}</Code>
            <Code output="['Last class\\n', 'AI Project Life Cycle\\n', 'Model Selection\\n', 'SL']">{`# Read into a list of lines
fd = open("hari1.txt", "r")
lines = fd.readlines()
print(lines)
fd.close()`}</Code>
            <Code output="Model Selection">{`# Read line by line
fd = open("hari1.txt", "r")
line1 = fd.readline()   # "Last class\\n"
line2 = fd.readline()   # "AI Project Life Cycle\\n"
line3 = fd.readline()   # "Model Selection\\n"
print(line3)
fd.close()`}</Code>
            <InfoCard color={C.greenL} border={C.greenB}>
              <strong>Best practice — use <code style={{ fontFamily:'var(--font-mono)' }}>with open()</code></strong><br/>
              Automatically closes the file even if an error occurs. No need to call <code style={{ fontFamily:'var(--font-mono)' }}>fd.close()</code>.
            </InfoCard>
            <Code output="welcome to the world of AI NLP\nI love AI">{`# with open — cleaner, safer
with open("santosh.txt", "r") as fd:
    content = fd.read()
    print(content)
# file closes automatically here`}</Code>
            <Code output="Hi Sai welcome to the AI class">{`# Write to a file (creates it if missing)
fd = open("sai123.txt", "w")
fd.write("Hi Sai welcome to the AI class")
fd.close()

# Read it back
fd = open("sai123.txt", "r")
print(fd.read())
fd.close()`}</Code>
            <Code output="1 to 100 written to abcd.txt">{`# Write numbers 1 to 100 into a file
fd = open("abcd.txt", "w")
for i in range(1, 101):
    fd.write(f"{i}\\n")   # f-string + newline
fd.close()`}</Code>
            <Code output="Numbers 101-150 appended to existing file">{`# Append mode — add to end WITHOUT overwriting
fd = open("abcd.txt", "a")
for i in range(101, 151):
    fd.write(str(i) + "\\n")
fd.close()`}</Code>
            <Code output="Content of naman123.txt written to rohan123.txt in UPPERCASE">{`# Copy file content — convert to uppercase
with open("naman123.txt", "r") as fd1:
    with open("rohan123.txt", "w") as fd2:
        txt = fd1.read().upper()
        fd2.write(txt)`}</Code>
          </Section>

          {/* 8. NLP FILE EXERCISES */}
          <Section id="file-nlp" icon="🧠" title="NLP File Exercises">
            <InfoCard color={C.purpleL} border={C.purpleB}>
              These exercises combine file reading with list comprehension and string methods — the foundation of text preprocessing pipelines.
            </InfoCard>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Exercise 1 — Count words in a file</div>
            <Code output="10">{`with open("santosh.txt", "r") as fd:
    content = fd.read()
    word_count = len(content.split())
    print(word_count)   # 10`}</Code>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8, marginTop:14 }}>Exercise 2 — Average word length</div>
            <Code output="Avg word length: 4.23">{`# From any text variable
txt = "Welcome to the world of AI"
words = txt.split()
avg = sum([len(w) for w in words]) / len(words)
print(avg)   # 3.5

# From a file (e.g. pride.txt)
with open("pride.txt", "r", encoding="utf8") as fd:
    words = fd.read().split()
    avg = sum([len(w) for w in words]) / len(words)
    print("Avg word length:", round(avg, 2))`}</Code>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8, marginTop:14 }}>Exercise 3 — Find the longest word</div>
            <Code output="'consequences'">{`# Method 1: list comprehension
txt = "Welcome to consequences the world of AI"
words = txt.split()
longest = [w for w in words if len(w) == max(len(w) for w in words)][0]
print(longest)

# Method 2: cleaner using max() with key
print(max(words, key=len))   # same result, one line`}</Code>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8, marginTop:14 }}>Exercise 4 — Format string output</div>
            <Code output="there are 4 mango and 6 apple">{`# Two ways to format output
print("there are {} mango and {} apple".format(4, 6))
print(f"there are {4} mango and {6} apple")   # f-string (preferred)`}</Code>
          </Section>

          {/* WHAT'S NEXT */}
          <div style={{ background:C.pyL, border:`0.5px solid ${C.pyB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pyD, marginBottom:10 }}>🚀 Coming up in Part 4 — NumPy</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['np.array()','1D & 2D arrays','ndim & shape','Matrix operations','mean/median/std','reshape()','arange()','zeros/ones/eye','Random matrices'].map(t => <Pill key={t}>{t}</Pill>)}
            </div>
            <button onClick={() => navigate('/python-fundamentals-4')} style={{ marginTop:14, background:C.py, color:'#fff', border:'none', padding:'8px 20px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>Continue to Part 4 — NumPy →</button>
          </div>

        </main>

        {/* SIDEBAR */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)} style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight:active===sec.id?600:400, background:active===sec.id?C.pyL:'transparent', color:active===sec.id?C.pyD:'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:13 }}>{sec.icon}</span>{sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Data structures</div>
            {[['list []','Ordered, mutable, duplicates OK'],['tuple ()','Ordered, immutable, fast'],['dict {}','Key:value pairs, mutable'],['set {}','Unordered, no duplicates']].map(([n,d]) => (
              <div key={n} style={{ marginBottom:7 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.py }}>{n}</code>
                <div style={{ fontSize:10, color:'var(--muted)', marginTop:1 }}>{d}</div>
              </div>
            ))}
            <div style={{ height:'0.5px', background:'var(--border)', margin:'10px 0' }}/>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:8 }}>File modes</div>
            {[['"r"','Read'],[ '"w"','Write (overwrite)'],['"a"','Append'],['"x"','Create new']].map(([m,d]) => (
              <div key={m} style={{ marginBottom:5 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.py }}>{m}</code>
                <span style={{ fontSize:10, color:'var(--muted)', marginLeft:6 }}>{d}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
