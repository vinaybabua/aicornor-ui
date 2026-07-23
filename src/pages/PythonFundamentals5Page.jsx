// src/pages/NumpyRandomPandasBasicsPage.jsx
// Content sourced from AIML notebook (26-4-2025)
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  pd:    '#8451EC', pdL:  '#F2EDFC', pdD:  '#4C2889', pdB: '#C9B3F0',
  np:    '#0E7C86', npL:  '#E4F5F6', npD:  '#0A5259', npB: '#9FDCE1',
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
function Section({ id, icon, title, children, accent = C.pd, accentL = C.pdL, accentB = C.pdB }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:accentL, border:`0.5px solid ${accentB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)' }}>{title}</h2>
      </div>
      {children}
    </div>
  )
}

// ── Info card ─────────────────────────────────────────────
function InfoCard({ color = C.pdL, border = C.pdB, children }) {
  return (
    <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>
      {children}
    </div>
  )
}

// ── Table ─────────────────────────────────────────────────
function Table({ headers, rows, accent = C.pd, accentL = C.pdL, accentD = C.pdD, accentB = C.pdB }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead>
          <tr style={{ background:accentL, borderBottom:`0.5px solid ${accentB}` }}>
            {headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:accentD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}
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
function Pill({ children, color = C.pdL, text = C.pdD, border = C.pdB }) {
  return <span style={{ display:'inline-block', background:color, color:text, border:`0.5px solid ${border}`, borderRadius:20, padding:'2px 10px', fontSize:11, fontFamily:'var(--font-mono)', marginRight:5, marginBottom:5 }}>{children}</span>
}

// ── TOC sidebar ───────────────────────────────────────────
const SECTIONS = [
  { id:'random',      label:'NumPy random lib',   icon:'🎲' },
  { id:'arrays',      label:'Array shortcuts',    icon:'🧮' },
  { id:'seriesintro', label:'Series vs DataFrame',icon:'📈' },
  { id:'series',      label:'Series creation',    icon:'🧵' },
  { id:'dfbasics',    label:'DataFrame basics',   icon:'📊' },
  { id:'rename',      label:'Renaming columns',   icon:'✏️' },
  { id:'customindex', label:'Custom index',       icon:'🔑' },
  { id:'extraction',  label:'Extraction',         icon:'🔍' },
  { id:'filtering',   label:'Filtering rows',     icon:'🧪' },
  { id:'newcol',      label:'Adding columns',     icon:'➕' },
  { id:'drop',        label:'Drop rows/cols',     icon:'🗑️' },
  { id:'sort',        label:'Sorting',            icon:'↕️' },
]

export default function NumpyRandomPandasBasicsPage() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('random')

  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'np.random.random() np.random.randint() np.random.uniform() np.random.choice() np.zeros() np.ones() np.full() pd.Series() pd.DataFrame() df.rename() df.iloc[] df.loc[]'.repeat(8)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/learn')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.np, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Learn</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.npL, color:C.npD, border:`0.5px solid ${C.npB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.np, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML · 26 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            NumPy <span style={{ color:C.np }}>Random</span> & <span style={{ color:C.pd }}>Pandas</span> Basics
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:560, lineHeight:1.65, marginBottom:18 }}>
            Generating random numbers and arrays with NumPy, then a first look at pandas — Series, DataFrames, renaming, indexing, filtering, new columns, dropping, and sorting.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','12'],['Code examples','35+'],['Libraries','NumPy + Pandas'],['Level','Beginner']].map(([k,v]) => (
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

          {/* 1. RANDOM LIB */}
          <Section id="random" icon="🎲" title="NumPy Random Library" accent={C.np} accentL={C.npL} accentB={C.npB}>
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>np.random</code> generates random floats, integers, and samples — the foundation for simulations, shuffling, and test data.
            </p>
            <Code output="0.09774366118331745">{`import numpy as np
np.random.random()   # a single random float in [0, 1)`}</Code>
            <Code output={`array([0.0624..., 0.0802..., 0.3836..., ...])`}>{`# 10 random floats in [0,1)
np.array([np.random.random() for i in range(10)])`}</Code>
            <Code output={`array([30, 11, 10, 23, 20, 20, 17, 14, 13, 29])`}>{`# 10 random integers between 10 and 30
np.array([np.random.randint(10, 31) for i in range(10)])`}</Code>
            <Code output={`array([17.46, 27.65, 20.73, 30.42, ...])`}>{`# 10 random floats between 10 and 30
np.array([np.random.uniform(10, 31) for i in range(10)])`}</Code>
            <Code output={`array([10.61, 17.25, 15.64, 22.11, ...])`}>{`# rounded to 2 decimal places
np.array([round(np.random.uniform(10, 31), 2) for i in range(10)])`}</Code>
            <Code output="'India'">{`# randomly pick an element from a list
list1 = ["India", "Spain", "Germany"]
np.random.choice(list1)`}</Code>
            <Code output={`array([[0.83, 0.78, 0.81],
       [0.30, 0.07, 0.37],
       [0.17, 0.00, 0.28]])`}>{`# random 3x3 matrix of floats
np.random.random((3,3))`}</Code>
            <Code output={`array([[14, 18, 14],
       [15, 17, 12],
       [13, 14, 17]])`}>{`# random 3x3 matrix of ints between 10 and 20
np.random.randint(10, 20, (3,3))`}</Code>
          </Section>

          {/* 2. ARRAY SHORTCUTS */}
          <Section id="arrays" icon="🧮" title="Array Creation Shortcuts" accent={C.np} accentL={C.npL} accentB={C.npB}>
            <Table
              accent={C.np} accentL={C.npL} accentD={C.npD} accentB={C.npB}
              headers={['Function', 'Creates']}
              rows={[
                ['np.zeros((r,c), dtype=int)', 'Matrix filled with 0'],
                ['np.ones((r,c), dtype=int)',  'Matrix filled with 1'],
                ['np.full((r,c), val, dtype=int)', 'Matrix filled with a chosen constant'],
              ]}
            />
            <Code output={`[[0 0 0 0 0 0 0 0]
 [0 0 0 0 0 0 0 0]
 ... (8 rows total)`}>{`mat = np.zeros((8,8), dtype=int)
print(mat)`}</Code>
            <Code output={`[[7 7 7 7 7 7 7 7]
 [7 7 7 7 7 7 7 7]
 ... (8 rows total)`}>{`mat = np.full((8,8), 7, dtype=int)
print(mat)`}</Code>
          </Section>

          {/* 3. SERIES VS DATAFRAME */}
          <Section id="seriesintro" icon="📈" title="Pandas: Series vs DataFrame">
            <InfoCard>
              Pandas is an open-source library for <strong>data manipulation and pre-processing</strong> — reading datasets and running statistical operations. It has two main components:
            </InfoCard>
            <Table
              headers={['Component', 'Structure']}
              rows={[
                ['Series',    'Single column of data (1-D, labeled)'],
                ['DataFrame', 'Multiple columns — table-like structure — IMP'],
              ]}
            />
          </Section>

          {/* 4. SERIES CREATION */}
          <Section id="series" icon="🧵" title="Creating a Series">
            <Code output={`0     7
1     8
2    10
3    20
4    30
dtype: int64`}>{`# Series from a list — default integer index
s1 = pd.Series([7, 8, 10, 20, 30])
print(s1)`}</Code>
            <Code output={`a     7
b     8
c    10
d    20
e    30
dtype: int64`}>{`# Series from a list — with custom index
s1 = pd.Series([7, 8, 10, 20, 30], index=["a","b","c","d","e"])
print(s1)`}</Code>
            <Code output={`Ram         10
Razia       20
Santosh     30
Sai        856
dtype: int64`}>{`# Series from a dict — keys become the index
dict1 = {"Ram": 10, "Razia": 20, "Santosh": 30, "Sai": 856}
s1 = pd.Series(dict1)
print(s1)`}</Code>
            <Code output={`0    7
1    8
2    6
3    3
4    2
dtype: int32`}>{`# Series from a NumPy array
s1 = pd.Series(np.array([7, 8, 6, 3, 2]))
print(s1)`}</Code>
          </Section>

          {/* 5. DATAFRAME BASICS */}
          <Section id="dfbasics" icon="📊" title="Creating a DataFrame & Core Operations">
            <Code>{`import pandas as pd
dict1 = {
    "Name":   ["Santosh", "Sai", "Razia", "Hari", "Nitin", "Param", "Neha"],
    "Age":    [21, 15, 18, 19, 25, 27, 36],
    "City":   ["Delhi", "Noida", "Mumbai", "New York", "Paris", "London", "Berlin"],
    "Salary": [45000, 85000, 63000, 74000, 32456, 69856, 74365]
}
df = pd.DataFrame(dict1)`}</Code>
            <Code output="pandas.core.frame.DataFrame">{`type(df)`}</Code>
            <Table
              headers={['DataFrame op', 'Purpose']}
              rows={[
                ['df.head()',   'First 5 rows'],
                ['df.tail()',   'Last 5 rows'],
                ['df.columns',  'Column name index'],
                ['df.index',    'Row index'],
                ['df.shape',    '(rows, columns) — IMP'],
                ['df.info()',   'Complete info about the DataFrame'],
                ['df.T',        'Transpose'],
              ]}
            />
            <Code output={`<class 'pandas.core.frame.DataFrame'>
RangeIndex: 7 entries, 0 to 6
Data columns (total 4 columns):
 #   Column  Non-Null Count  Dtype
---  ------  --------------  -----
 0   Name    7 non-null      object
 1   Age     7 non-null      int64
 2   City    7 non-null      object
 3   Salary  7 non-null      int64
dtypes: int64(2), object(2)`}>{`df.info()`}</Code>
          </Section>

          {/* 6. RENAMING COLUMNS */}
          <Section id="rename" icon="✏️" title="Renaming Columns — Two Ways">
            <Table
              headers={['Way', 'Syntax', 'Notes']}
              rows={[
                ['1', 'df.columns = [...]', 'Replaces ALL column names at once, in order'],
                ['2', 'df.rename(columns={"old":"new"}, inplace=True)', 'Renames selected columns by name — safer'],
              ]}
            />
            <Code output={`  Full Name  AGE   city    sal
0   Santosh   21   Delhi  45000
1       Sai   15   Noida  85000`}>{`# way 1 — replace all column names
df.columns = ["Full Name", "AGE", "city", "sal"]
df.head()`}</Code>
            <Code>{`# way 2 — rename specific columns
df.rename(columns={"Full Name": "Name", "AGE": "Age", "city": "City", "sal": "Salary"}, inplace=True)`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              <code style={{ fontFamily:'var(--font-mono)' }}>rename()</code> can be called again anytime to fix just one or two column names, without retyping the full list.
            </InfoCard>
          </Section>

          {/* 7. CUSTOM INDEX */}
          <Section id="customindex" icon="🔑" title="Custom Row Index">
            <Code output={`  Name    Age    City     Salary
a Santosh  21   Delhi    45000
b Sai      15   Noida    85000
...`}>{`# create a DataFrame with a custom (labeled) index
df = pd.DataFrame(dict1, index=["a","b","c","d","e","f","g"])
df`}</Code>
            <Code output={`Index(['a', 'b', 'c', 'd', 'e', 'f', 'g'], dtype='object')`}>{`df.index`}</Code>
          </Section>

          {/* 8. EXTRACTION */}
          <Section id="extraction" icon="🔍" title="Extraction — index[], iloc[], loc[]">
            <Code output={`0      Delhi
1      Noida
2     Mumbai
3   New York
...`}>{`# way 1 — single column
df["City"]`}</Code>
            <Code output={`     Name    City
0  Santosh  Delhi
1      Sai  Noida
...`}>{`# way 1 — multiple columns
df[["Name", "City"]]`}</Code>
            <InfoCard>
              <strong>way 2 — iloc[RLB:RUB, CLB:CUB]</strong> — position-based, VIMP.
            </InfoCard>
            <Code output={`   Age    City
0   21   Delhi
1   15   Noida
...`}>{`# access Age and City columns
df.iloc[:, 1:3]`}</Code>
            <Code>{`X = df.iloc[:, 0:3]     # or df.iloc[:, 0:-1]
Y = df.iloc[:, 3:4]     # or df.iloc[:, -1:]`}</Code>
            <Code output={`  Age    City
2  18   Mumbai
3  19   New York
4  25   Paris`}>{`df.iloc[2:5, 1:3]`}</Code>
            <Code output={`     Name     City
2   Razia   Mumbai
4   Nitin    Paris
6    Neha   Berlin`}>{`# step slicing — every 2nd row, every 2nd column
df.iloc[2::2, 0::2]`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>way 3 — loc[]</strong> is label-based (not as important for numeric-indexed frames): <code style={{ fontFamily:'var(--font-mono)' }}>df.loc[:, "Age":"City"]</code>.
            </InfoCard>
          </Section>

          {/* 9. FILTERING */}
          <Section id="filtering" icon="🧪" title="Filtering Rows">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Combine conditions with <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>&amp;</code> (and), <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>|</code> (or), and <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>~</code> (not) — each condition wrapped in parentheses.
            </p>
            <Code output={`     Name  Age    City  Salary
0  Santosh  21   Delhi   45000
4    Nitin  25   Paris   32456
5    Param  27  London   69856
6     Neha  36  Berlin   74365`}>{`# people with age more than 20
df[df["Age"] > 20]`}</Code>
            <Code output={`   Name  Age   City  Salary
4  Nitin  25  Paris   32456`}>{`# salary less than or equal to 36000
df[df["Salary"] <= 36000]`}</Code>
            <Code output={`     Name  Age   City  Salary
0  Santosh  21  Delhi   45000
4    Nitin  25  Paris   32456`}>{`# salary between 30000 and 50000 — &
df[(df["Salary"] >= 30000) & (df["Salary"] <= 50000)]`}</Code>
            <Code output={`   Name  Age   City  Salary
4  Nitin  25  Paris   32456`}>{`# city is "Paris"
df[df["City"] == "Paris"]`}</Code>
            <Code output={`   Name  Age    City  Salary
5  Param  27  London   69856
6   Neha  36  Berlin   74365`}>{`# city is "Berlin" OR "London" — |
df[(df["City"] == "Berlin") | (df["City"] == "London")]`}</Code>
            <Code output={`     Name  Age   City  Salary
0  Santosh  21  Delhi   45000
1      Sai  15  Noida   85000`}>{`# name starts with "S"
df[df["Name"].str.startswith("S")]`}</Code>
            <Code output={`     Name  Age   City  Salary
0  Santosh  21  Delhi   45000
4    Nitin  25  Paris   32456`}>{`# salary NOT greater than 60000 — ~ (not)
df[~(df["Salary"] > 60000)]`}</Code>
            <Code output={`   Name  Age    City  Salary
1   Sai   15   Noida   85000
2  Razia  18  Mumbai   63000
3   Hari  19  New York 74000
4  Nitin  25   Paris   32456
5  Param  27  London   69856
6   Neha  36  Berlin   74365`}>{`# city is "Paris" OR salary greater than 60000
df[(df["City"] == "Paris") | (df["Salary"] > 60000)]`}</Code>
          </Section>

          {/* 10. NEW COLUMNS */}
          <Section id="newcol" icon="➕" title="Adding New (Computed) Columns">
            <Code output={`   Name  Age   City  Salary  Incremented Salary
0  Santosh 21  Delhi  45000              49500.0
1  Sai     15  Noida  85000              93500.0
...`}>{`# add a 10% bonus column
df["Incremented Salary"] = df["Salary"] + df["Salary"] * 0.1
df`}</Code>
            <Code output={`   ... Age_Sal
0        945000
1       1275000
2       1134000
...`}>{`# a derived column from two existing columns
df["Age_Sal"] = df["Age"] * df["Salary"]
df`}</Code>
          </Section>

          {/* 11. DROP */}
          <Section id="drop" icon="🗑️" title="Dropping Rows & Columns">
            <Table
              headers={['Goal', 'Syntax']}
              rows={[
                ['Drop 1 column — way 1', 'df.drop(["Age_Sal"], axis=1)'],
                ['Drop 1 column — way 2', 'df.drop(columns=["Age_Sal"], inplace=True)'],
                ['Drop multiple columns', 'df.drop(["Name","Age","City"], axis=1)'],
                ['Drop 1 row — way 1', 'df.drop([5], axis=0)'],
                ['Drop 1 row — way 2', 'df.drop(index=[5])'],
                ['Drop multiple rows', 'df.drop(index=[5,1,6])'],
              ]}
            />
            <InfoCard color={C.goldL} border={C.goldB}>
              <code style={{ fontFamily:'var(--font-mono)' }}>axis=1</code> → column, <code style={{ fontFamily:'var(--font-mono)' }}>axis=0</code> → row. Add <code style={{ fontFamily:'var(--font-mono)' }}>inplace=True</code> to modify the DataFrame directly — IMP.
            </InfoCard>
          </Section>

          {/* 12. SORT */}
          <Section id="sort" icon="↕️" title="Sorting Values">
            <Code output={`   Name  Age    City  Salary
4  Nitin  25   Paris   32456
0  Santosh 21  Delhi   45000
...`}>{`# ascending order (default)
df.sort_values(by="Salary")`}</Code>
            <Code output={`   Name  Age    City  Salary
1  Sai    15   Noida   85000
6  Neha   36  Berlin   74365
...`}>{`# descending order
df.sort_values(by="Salary", ascending=False)`}</Code>
          </Section>

          {/* WHAT'S NEXT */}
          <div style={{ background:C.pdL, border:`0.5px solid ${C.pdB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pdD, marginBottom:10 }}>🚀 Coming up in Pandas Essentials, Part 1</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['GroupBy aggregations','Full preprocessing pipeline','Duplicate handling','Missing value imputation','Label encoding'].map(t => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
            <button onClick={() => navigate('/pandas-essentials-1')} style={{ marginTop:14, background:C.pd, color:'#fff', border:'none', padding:'8px 20px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>
              Continue to Pandas Essentials Part 1 →
            </button>
          </div>

        </main>

        {/* TOC SIDEBAR */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)}
              style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight: activeSection===sec.id ? 600 : 400, background: activeSection===sec.id ? C.pdL : 'transparent', color: activeSection===sec.id ? C.pdD : 'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:14 }}>{sec.icon}</span>
              {sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:6 }}>Quick reference</div>
            {[['np.random.randint()','Random ints in a range'],['np.random.uniform()','Random floats in a range'],['np.random.choice()','Pick from a list'],['pd.Series()','1-D labeled array'],['pd.DataFrame()','Table-like structure'],['df.rename()','Rename specific columns'],['df.iloc[]','Position-based slicing'],['df.drop()','Remove rows/columns']].map(([fn,desc]) => (
              <div key={fn} style={{ marginBottom:5 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.pd }}>{fn}</code>
                <div style={{ fontSize:10, color:'var(--muted)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
