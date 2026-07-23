// src/pages/PandasEssentials2Page.jsx
// Content sourced from AIML notebook (10-5-2025)
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  pd:    '#8451EC', pdL:  '#F2EDFC', pdD:  '#4C2889', pdB: '#C9B3F0',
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
function Section({ id, icon, title, children }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.pdL, border:`0.5px solid ${C.pdB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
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
function Table({ headers, rows }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead>
          <tr style={{ background:C.pdL, borderBottom:`0.5px solid ${C.pdB}` }}>
            {headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:C.pdD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}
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

// ── Step list ───────────────────────────────────────────
function StepList({ steps }) {
  return (
    <div style={{ marginBottom:14 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'7px 0', borderBottom: i < steps.length-1 ? '0.5px solid var(--border)' : 'none' }}>
          <span style={{ width:20, height:20, borderRadius:'50%', background:C.pdL, border:`0.5px solid ${C.pdB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:700, color:C.pdD, flexShrink:0 }}>{i+1}</span>
          <span style={{ fontSize:13, color:'var(--text)' }}>{s}</span>
        </div>
      ))}
    </div>
  )
}

// ── TOC sidebar ───────────────────────────────────────────
const SECTIONS = [
  { id:'recap',        label:'DataFrame recap',    icon:'📊' },
  { id:'extraction',   label:'iloc extraction',    icon:'🔍' },
  { id:'drop',         label:'Drop columns',       icon:'🗑️' },
  { id:'preprocessing',label:'Preprocessing steps',icon:'🛠️' },
  { id:'duplicates',   label:'Duplicates',         icon:'👯' },
  { id:'missing',      label:'Missing values',     icon:'❓' },
  { id:'imputation',   label:'Mean/mode fill',     icon:'🩹' },
  { id:'timeseries',   label:'ffill / backfill',   icon:'⏱️' },
  { id:'workflow',     label:'Full workflow',      icon:'🔄' },
  { id:'labelenc',     label:'Label encoding',     icon:'🔤' },
  { id:'onehot',       label:'One-hot encoding',   icon:'🎯' },
  { id:'next',         label:'Splitting & scaling',icon:'🚀' },
]

export default function PandasEssentials2Page() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('recap')

  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'df.iloc[] df.duplicated() df.dropna() df.fillna(method="ffill") LabelEncoder() pd.get_dummies(drop_first=True) train_test_split() StandardScaler()'.repeat(8)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/learn')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.pd, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Learn</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.pdL, color:C.pdD, border:`0.5px solid ${C.pdB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.pd, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML · 10 May 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Pandas <span style={{ color:C.pd }}>Essentials</span> — Part 2
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:560, lineHeight:1.65, marginBottom:18 }}>
            Revisiting extraction and the pre-processing pipeline, then going further with categorical encoding — Label Encoding and One-Hot Encoding with dummy-trap avoidance.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','12'],['Code examples','30+'],['Dataset','User-created'],['Level','Beginner']].map(([k,v]) => (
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

          {/* 1. RECAP */}
          <Section id="recap" icon="📊" title="DataFrame Recap">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Same starting DataFrame as before — a quick refresher on shape, columns, index, and the transpose view.
            </p>
            <Code>{`import pandas as pd
dict1 = {
    "Name":   ["Santosh", "Sai", "Razia", "Hari", "Nitin", "Param", "Neha"],
    "Age":    [21, 15, 18, 19, 25, 27, 36],
    "City":   ["Delhi", "Noida", "Mumbai", "New York", "Paris", "London", "Berlin"],
    "Salary": [45000, 85000, 63000, 74000, 32456, 69856, 74365]
}
df = pd.DataFrame(dict1)`}</Code>
            <Table
              headers={['Call', 'Returns']}
              rows={[
                ['df.shape',   '(7, 4)'],
                ['df.columns', "Index(['Name','Age','City','Salary'])"],
                ['df.index',   'RangeIndex(start=0, stop=7, step=1)'],
                ['df.T',       'Transposed view — columns become rows'],
                ['df.info()',  'Dtypes + non-null counts + memory'],
              ]}
            />
          </Section>

          {/* 2. EXTRACTION */}
          <Section id="extraction" icon="🔍" title="Extraction with iloc — Deeper Slicing">
            <InfoCard>
              General pattern: <code style={{ fontFamily:'var(--font-mono)' }}>iloc[row_lb:row_ub, col_lb:col_ub]</code>. For splitting IV/DV: <code style={{ fontFamily:'var(--font-mono)' }}>X = iloc[:, 0:-1]</code>, <code style={{ fontFamily:'var(--font-mono)' }}>Y = iloc[:, -1:]</code>.
            </InfoCard>
            <Code>{`# way 1 — index brackets
X = df[["Name", "Age", "City"]]
Y = df[["Salary"]]`}</Code>
            <Code>{`# way 2 — iloc (position-based) — VIMP
X = df.iloc[:, 0:3]
Y = df.iloc[:, 3:]`}</Code>
            <Code output={`   Age    City
2   18  Mumbai
3   19  New York
4   25   Paris`}>{`# slicing both rows and columns
df.iloc[2:5, 1:3]`}</Code>
          </Section>

          {/* 3. DROP */}
          <Section id="drop" icon="🗑️" title="Dropping Columns — Two Ways">
            <Code output={`   Age      City  Salary
0   21     Delhi   45000
1   15     Noida   85000`}>{`# way 1
df.drop(["Name"], axis=1)

# way 2
df.drop(columns=["Name"])`}</Code>
          </Section>

          {/* 4. PREPROCESSING */}
          <Section id="preprocessing" icon="🛠️" title="Data Pre-processing Pipeline">
            <StepList steps={[
              'Read the dataset',
              'Data frame operations',
              'Handle duplication — check & remove duplicate entries',
              'Drop irrelevant columns',
              'Handle missing values',
              'Extraction of IV and DV',
              'Handle categorical data',
              'Dataset splitting',
              'Feature scaling',
            ]} />
            <InfoCard color={C.goldL} border={C.goldB}>Additional step where relevant: <strong>outlier detection</strong>.</InfoCard>
          </Section>

          {/* 5. DUPLICATES */}
          <Section id="duplicates" icon="👯" title="Duplicates on a New Dataset">
            <Code output={`1`}>{`# 1. check the duplication
data.duplicated().sum()`}</Code>
            <Code output={`0`}>{`# 2. remove the duplication
data.drop_duplicates(inplace=True)
data.duplicated().sum()`}</Code>
            <Code>{`# drop the irrelevant column
data.drop(["Name"], axis=1, inplace=True)`}</Code>
          </Section>

          {/* 6. MISSING VALUES */}
          <Section id="missing" icon="❓" title="Missing Value Detection">
            <Code output={`Age       1
City      1
Salary    1`}>{`data.isnull().sum()   # or data.isna().sum() — identical`}</Code>
            <Code output={`  Age    City  Salary
0  21.0  Delhi  45000.0
2  18.0  Mumbai 63000.0
3  19.0  New York 74000.0
5  27.0  New York 69856.0
6  36.0  Noida  74365.0
8  21.0  Delhi  45000.0`}>{`# deletion strategy — drops any row containing a NaN
data.dropna()`}</Code>
          </Section>

          {/* 7. IMPUTATION */}
          <Section id="imputation" icon="🩹" title="Mean & Mode Imputation">
            <Code output={`0    21.0
1    23.5
2    18.0
...`}>{`# imputation by mean (numeric)
data["Age"].fillna(data["Age"].mean())`}</Code>
            <Code output={`'Delhi'`}>{`# imputation by mode (categorical)
data["City"].mode()[0]`}</Code>
            <Code output={`0       Delhi
1       Noida
2      Mumbai
3    New York
4       Delhi
...`}>{`data["City"].fillna(data["City"].mode()[0])`}</Code>
          </Section>

          {/* 8. TIME SERIES */}
          <Section id="timeseries" icon="⏱️" title="ffill & backfill">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Time-series imputation propagates neighboring values. <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>axis=0</code> fills down columns, <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>axis=1</code> fills across rows.
            </p>
            <Code>{`data.fillna(method="ffill", axis=0)   # carry the last valid value down
data["City"].fillna(method="ffill", axis=0)`}</Code>
          </Section>

          {/* 9. FULL WORKFLOW */}
          <Section id="workflow" icon="🔄" title="Full Workflow — Buy Dataset">
            <Code output={`Age       0
City      0
Salary    0
Buy       0`}>{`# duplicates → drop irrelevant col → missing values
data.duplicated().sum()                 # 1
data.drop_duplicates(inplace=True)
data.drop(["Name"], axis=1, inplace=True)

data["Age"].fillna(data["Age"].mean(), inplace=True)
data["Salary"].fillna(data["Salary"].mean(), inplace=True)
data.isnull().sum()`}</Code>
            <Code>{`# extract IV and DV
X = data.iloc[:, 0:3]
Y = data.iloc[:, 3:4]`}</Code>
          </Section>

          {/* 10. LABEL ENCODING */}
          <Section id="labelenc" icon="🔤" title="Label Encoding">
            <InfoCard>
              We normally apply <strong>One-Hot Encoding on the IV (features)</strong> and <strong>Label Encoding on the DV (target)</strong>.
            </InfoCard>
            <Code output={`   Buy
0    1
1    0
2    1`}>{`# way 1 — pandas replace()
Y.replace({"Yes": 1, "No": 0})`}</Code>
            <Code output={`   Buy
0    1
1    0
2    1`}>{`# way 2 — sklearn LabelEncoder() — preferred
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
Y["Buy"] = le.fit_transform(Y["Buy"])
Y`}</Code>
            <Code output={`   Age  City  Salary
0  21.0    0  45000.0
1  15.0    3  85000.0`}>{`# Label encoding on a feature column
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
X["City"] = le.fit_transform(X["City"])
X`}</Code>
          </Section>

          {/* 11. ONE HOT ENCODING */}
          <Section id="onehot" icon="🎯" title="One-Hot Encoding & the Dummy Trap">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Label Encoding implies an order (0 &lt; 1 &lt; 2) that doesn't exist between categories like cities. <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>pd.get_dummies()</code> creates one binary column per category instead.
            </p>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Dummy trap:</strong> if you keep a dummy column for every category, one is always a perfect linear combination of the others (multicollinearity). Use <code style={{ fontFamily:'var(--font-mono)' }}>drop_first=True</code> to drop one and avoid it.
            </InfoCard>
            <Code output={`   Age    Salary       City_Mumbai  City_New York  City_Noida
0  21.0  45000.000000        0             0            0
1  15.0  85000.000000        0             0            1
2  18.0  63000.000000        1             0            0
3  23.7  74000.000000        0             1            0`}>{`# One Hot Encoding and avoiding the dummy trap
X = pd.get_dummies(X, dtype=int, drop_first=True)
X`}</Code>
          </Section>

          {/* WHAT'S NEXT */}
          <div id="next" style={{ background:C.pdL, border:`0.5px solid ${C.pdB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pdD, marginBottom:10 }}>🚀 Coming up next</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['Dataset splitting (train_test_split)','Feature scaling (Standard/MinMax)','Outlier detection'].map(t => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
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
            {[['dropna()','Delete rows/cols with NaN'],['fillna()','Fill missing values'],['method="ffill"','Forward fill'],['method="backfill"','Backward fill'],['LabelEncoder()','Encode categories to ints'],['get_dummies()','One-hot encode'],['drop_first=True','Avoid the dummy trap']].map(([fn,desc]) => (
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
