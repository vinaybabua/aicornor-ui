// src/pages/PandasEssentials1Page.jsx
// Content sourced from AIML notebook (27-4-2025)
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
  { id:'basics',       label:'DataFrame basics',   icon:'📊' },
  { id:'extraction',   label:'Data extraction',    icon:'🔍' },
  { id:'filter',       label:'Filtering rows',     icon:'🧪' },
  { id:'drop',         label:'Drop rows/cols',     icon:'🗑️' },
  { id:'sort',         label:'Sorting',            icon:'↕️' },
  { id:'groupby',      label:'GroupBy',            icon:'🧮' },
  { id:'preprocessing',label:'Preprocessing steps',icon:'🛠️' },
  { id:'duplicates',   label:'Duplicates',         icon:'👯' },
  { id:'missing',      label:'Missing values',     icon:'❓' },
  { id:'stats',        label:'Descriptive stats',  icon:'📐' },
  { id:'imputation',   label:'Imputation',         icon:'🩹' },
  { id:'timeseries',   label:'Time-series fill',   icon:'⏱️' },
  { id:'workflow',     label:'Full workflow',      icon:'🔄' },
  { id:'encoding',     label:'Label encoding',     icon:'🔤' },
]

export default function PandasEssentials1Page() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('basics')

  const scrollTo = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' })
  }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'pd.DataFrame() df.head() df.tail() df.shape df.info() df.iloc[] df.loc[] df.drop() df.sort_values() groupby() duplicated() dropna() fillna() LabelEncoder()'.repeat(8)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/learn')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.pd, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Learn</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.pdL, color:C.pdD, border:`0.5px solid ${C.pdB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.pd, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML · 27 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Pandas <span style={{ color:C.pd }}>Essentials</span> — Part 1
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:560, lineHeight:1.65, marginBottom:18 }}>
            DataFrames, indexing with iloc/loc, filtering, sorting, groupby, and the full data pre-processing pipeline — duplicates, missing values, imputation, and label encoding.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','14'],['Code examples','35+'],['Dataset','User-created'],['Level','Beginner']].map(([k,v]) => (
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

          {/* 1. DATAFRAME BASICS */}
          <Section id="basics" icon="📊" title="Creating & Inspecting a DataFrame">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A DataFrame is built from a dictionary of equal-length lists — each key becomes a column. <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>pd.DataFrame()</code> converts it into a tabular structure.
            </p>
            <Code output={`   Name  Age      City  Salary\n0  Santosh  21  Delhi  45000\n1  Sai      15  Noida  85000\n...`}>{`import pandas as pd
dict1 = {
    "Name":   ["Santosh", "Sai", "Razia", "Hari", "Nitin", "Param", "Neha"],
    "Age":    [21, 15, 18, 19, 25, 27, 36],
    "City":   ["Delhi", "Noida", "Mumbai", "New York", "Paris", "London", "Berlin"],
    "Salary": [45000, 85000, 63000, 74000, 32456, 69856, 74365]
}
df = pd.DataFrame(dict1)
df`}</Code>
            <Table
              headers={['Method / Attribute', 'Purpose']}
              rows={[
                ['df.head()',   'First 5 rows (default)'],
                ['df.tail()',   'Last 5 rows (default)'],
                ['df.shape',    '(rows, columns) tuple'],
                ['df.columns',  'Column name index'],
                ['df.index',    'Row index (RangeIndex etc.)'],
                ['df.T',        'Transpose — rows ↔ columns'],
                ['df.info()',   'Dtypes, non-null counts, memory usage'],
              ]}
            />
            <Code output={`(7, 4)`}>{`df.shape`}</Code>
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

          {/* 2. EXTRACTION */}
          <Section id="extraction" icon="🔍" title="Extracting Data — 3 Approaches">
            <InfoCard>
              Three ways to pull data out of a DataFrame: <strong>1.</strong> index brackets <code style={{ fontFamily:'var(--font-mono)' }}>df[[...]]</code>, <strong>2.</strong> <code style={{ fontFamily:'var(--font-mono)' }}>iloc</code> (position-based), <strong>3.</strong> <code style={{ fontFamily:'var(--font-mono)' }}>loc</code> (label-based).
            </InfoCard>
            <Code>{`# way 1 — index brackets
X = df[["Name", "Age", "City"]]
Y = df[["Salary"]]`}</Code>
            <Code output={`Age
0   21
1   15
2   18`}>{`# single column as a DataFrame (double brackets)
df[["Age"]]`}</Code>
            <Code>{`# way 2 — iloc (position-based) — VIMP
X = df.iloc[:, 0:3]      # or df.iloc[:, 0:-1]
Y = df.iloc[:, 3:]       # or df.iloc[:, -1:]`}</Code>
            <Code>{`# way 3 — loc (label-based)
X = df.loc[:, "Name":"City"]
Y = df.loc[:, "Salary":]`}</Code>
            <Code output={`  Age    City
2  18  Mumbai
3  19  New York
4  25   Paris`}>{`# iloc slicing rows AND columns
df.iloc[2:5, 1:3]`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              General pattern: <code style={{ fontFamily:'var(--font-mono)' }}>iloc[row_lb:row_ub, col_lb:col_ub]</code>. For IV/DV splits: <code style={{ fontFamily:'var(--font-mono)' }}>X = df.iloc[:, 0:-1]</code> and <code style={{ fontFamily:'var(--font-mono)' }}>Y = df.iloc[:, -1:]</code>.
            </InfoCard>
          </Section>

          {/* 3. FILTERING */}
          <Section id="filter" icon="🧪" title="Filtering Rows">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Boolean conditions inside <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>df[...]</code> filter rows. Combine conditions with <code style={{ fontFamily:'var(--font-mono)' }}>&amp;</code> (and) / <code style={{ fontFamily:'var(--font-mono)' }}>|</code> (or) — not Python's <code style={{ fontFamily:'var(--font-mono)' }}>and</code>/<code style={{ fontFamily:'var(--font-mono)' }}>or</code>.
            </p>
            <Code output={`     Name  Age    City  Salary
0  Santosh  21  Delhi   45000
4    Nitin  25  Paris   32456`}>{`# filter by salary
df[df["Salary"] < 50000]`}</Code>
            <Code output={`   Name  Age    City  Salary
4  Nitin  25   Paris   32456
6   Neha  36  Berlin   74365`}>{`# filter by string condition
df[df["Name"].str.startswith("N")]`}</Code>
          </Section>

          {/* 4. DROP */}
          <Section id="drop" icon="🗑️" title="Dropping Rows & Columns">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>drop()</code> removes irrelevant rows or columns. Use <code style={{ fontFamily:'var(--font-mono)' }}>inplace=True</code> to modify the DataFrame directly.
            </p>
            <Table
              headers={['Goal', 'Syntax']}
              rows={[
                ['Drop column — way 1', "df.drop(['Name'], axis=1)"],
                ['Drop column — way 2', "df.drop(columns=['Name'])"],
                ['Drop row — way 1',    'df.drop([3], axis=0)'],
                ['Drop row — way 2',    'df.drop(index=[3])'],
              ]}
            />
            <Code output={`   Age      City  Salary
0   21     Delhi   45000
1   15     Noida   85000`}>{`df.drop(['Name'], axis=1)`}</Code>
          </Section>

          {/* 5. SORT */}
          <Section id="sort" icon="↕️" title="Sorting Values">
            <Code output={`   Name  Age    City  Salary
4  Nitin  25   Paris   32456
0  Santosh 21  Delhi   45000
...`}>{`df.sort_values(by="Salary", ascending=True)`}</Code>
            <Code output={`  Name  Age    City  Salary
1  Sai  15    Noida   85000
6  Neha 36   Berlin   74365
...`}>{`df.sort_values(by="Salary", ascending=False)`}</Code>
          </Section>

          {/* 6. GROUPBY */}
          <Section id="groupby" icon="🧮" title="GroupBy Aggregations">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>groupby()</code> splits the data into groups, applies an aggregation, and combines the results.
            </p>
            <Code output={`City
Delhi       38728.0
Mumbai      63000.0
New York    71928.0
Noida       79682.5`}>{`# 1. Group by City, average salary
df.groupby("City")["Salary"].mean()`}</Code>
            <Code output={`Name
Hari      74000
Param     69856
Razia     63000
Sai      159365
Santosh   77456`}>{`# 2. Group by Name, total salary
df.groupby("Name")["Salary"].sum()`}</Code>
            <Code>{`# 3. Group by Name AND City, average salary
df.groupby(["Name","City"])["Salary"].mean()`}</Code>
            <Code>{`# 4. Group by Age, maximum salary
df.groupby("Age")["Salary"].max()`}</Code>
            <Code output={`         mean    max    min
City
Delhi    38728.0  45000  32456
Mumbai   63000.0  63000  63000
New York 71928.0  74000  69856
Noida    79682.5  85000  74365`}>{`# 5. Group by City, multiple aggregations at once
df.groupby("City")["Salary"].agg(["mean", "max", "min"])`}</Code>
            <Code output={`City
Delhi       2
Mumbai      1
New York    2
Noida       2`}>{`# 6. Group by City, count people per city
df.groupby("City")["Name"].count()`}</Code>
          </Section>

          {/* 7. PREPROCESSING STEPS */}
          <Section id="preprocessing" icon="🛠️" title="Data Pre-processing Pipeline">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Every ML-ready dataset goes through the same checklist before modelling:
            </p>
            <StepList steps={[
              'Read the dataset',
              'Data frame operations (explore shape, dtypes, etc.)',
              'Handle duplication — check & remove duplicate entries',
              'Drop irrelevant columns',
              'Handle missing values',
              'Extraction of IV (independent) and DV (dependent) variables',
              'Handle categorical data',
              'Dataset splitting (train/test)',
              'Feature scaling',
            ]} />
            <InfoCard color={C.goldL} border={C.goldB}>Additional step where relevant: <strong>outlier detection</strong>.</InfoCard>
          </Section>

          {/* 8. DUPLICATES */}
          <Section id="duplicates" icon="👯" title="Detecting & Removing Duplicates">
            <Code output={`1`}>{`# check for duplicate rows
df.duplicated().sum()`}</Code>
            <Code>{`# remove duplicate rows
df.drop_duplicates(inplace=True)`}</Code>
            <Code output={`   Name  Age   City  Salary
7  Santosh  21  Delhi  45000`}>{`# view which rows are duplicates
df[df.duplicated()]`}</Code>
            <InfoCard>
              <code style={{ fontFamily:'var(--font-mono)' }}>df[["Age","City","Salary"]].duplicated()</code> checks duplication across a subset of columns only — useful when two different <code style={{ fontFamily:'var(--font-mono)' }}>Name</code> values share the same other attributes.
            </InfoCard>
          </Section>

          {/* 9. MISSING VALUES */}
          <Section id="missing" icon="❓" title="Handling Missing Values">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Missing values can be inserted as <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>np.nan</code> or Python's <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>None</code> — both are detected identically by pandas.
            </p>
            <Code output={`Name      0
Age       1
City      1
Salary    1`}>{`# check missing values
df.isnull().sum()`}</Code>
            <Table
              headers={['Approach', 'Method', 'Notes']}
              rows={[
                ['1. Deletion strategy', 'dropna(axis, how, inplace)', 'Removes rows/cols with NaN — VIMP'],
                ['2. Constant replacement', 'fillna(value, inplace)', 'Not very useful in practice'],
                ['3.1 Imputation by mean', 'fillna(mean, inplace)', 'For numeric columns — VIMP'],
                ['3.2 Imputation by mode', 'fillna(mode, inplace)', 'For categorical columns — VIMP'],
                ['3.3 Time-series imputation', 'fillna(method, inplace)', 'ffill / backfill'],
              ]}
            />
            <Code>{`# way 1 — deletion strategy
df.dropna()                    # drops any row with at least 1 NaN
df.dropna(how="any")           # same as above (explicit)
df.dropna(axis=0, how="all")   # drops rows only if ALL values are NaN
df.dropna(axis=1, how="any")   # drops columns containing any NaN`}</Code>
            <Code>{`# way 2 — replace with a constant (same value everywhere)
df.fillna(1000)

# replace with different constants per column
df.fillna({"Age": 90, "City": "Delhi", "Salary": 78963})`}</Code>
          </Section>

          {/* 10. DESCRIPTIVE STATS */}
          <Section id="stats" icon="📐" title="Descriptive Statistics">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              These statistics power the imputation strategies above — mean/median fill numeric gaps, mode fills categorical gaps.
            </p>
            <Table
              headers={['Statistic', 'Method', 'Notes']}
              rows={[
                ['Mean',   'df["Age"].mean()',        'Average value'],
                ['Median', 'df["Age"].median()',      'Middle value when sorted'],
                ['Std (sample)', 'df["Age"].std(ddof=1)', 'ddof=1 → sample std'],
                ['Std (population)', 'df["Age"].std(ddof=0)', 'ddof=0 → population std'],
                ['Variance', 'df["Age"].var(ddof=0/1)', 'Square of std deviation'],
                ['Mode',   'df["Age"].mode()[0]',      'Most frequent value'],
                ['Range',  'max() - min()',            'Spread of the data'],
              ]}
            />
            <Code output={`23.5`}>{`df["Age"].mean()`}</Code>
            <Code output={`5.855400437691199`}>{`df["Age"].std(ddof=1)   # sample std`}</Code>
            <Code output={`18.0`}>{`r_range = df["Age"].max() - df["Age"].min()
r_range`}</Code>
          </Section>

          {/* 11. IMPUTATION */}
          <Section id="imputation" icon="🩹" title="Mean & Mode Imputation">
            <Code output={`Name      0
Age       0
City      0
Salary    0`}>{`# 3.1 Imputation by mean — numeric columns
df["Age"].fillna(df["Age"].mean(), inplace=True)
df["Salary"].fillna(df["Salary"].mean(), inplace=True)

# 3.2 Imputation by mode — categorical column
df["City"].fillna(df["City"].mode()[0], inplace=True)

df.isnull().sum()`}</Code>
          </Section>

          {/* 12. TIME SERIES */}
          <Section id="timeseries" icon="⏱️" title="Time-Series Imputation">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>ffill</code> (forward fill) copies the previous valid value forward; <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>backfill</code> copies the next valid value backward. <code style={{ fontFamily:'var(--font-mono)' }}>axis=0</code> fills down a column, <code style={{ fontFamily:'var(--font-mono)' }}>axis=1</code> fills across a row.
            </p>
            <Code>{`df.fillna(method="ffill", axis=0)     # fill down each column
df.fillna(method="ffill", axis=1)     # fill across each row
df.fillna(method="backfill", axis=0)  # fill up each column
df.fillna(method="backfill", axis=1)  # fill leftward each row`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              The <code style={{ fontFamily:'var(--font-mono)' }}>limit</code> parameter caps how many consecutive NaNs get filled: <code style={{ fontFamily:'var(--font-mono)' }}>df.fillna(method="ffill", axis=0, limit=2)</code> — beyond 2 in a row, the NaN stays.
            </InfoCard>
          </Section>

          {/* 13. FULL WORKFLOW */}
          <Section id="workflow" icon="🔄" title="End-to-End Workflow Example">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Applying the full pipeline to a dataset with a target column (<code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>Buy</code>: Yes/No).
            </p>
            <Code>{`# 3. handle duplication
df.duplicated().sum()          # 1
df.drop_duplicates(inplace=True)

# 4. drop irrelevant columns
df.drop(["Name"], axis=1, inplace=True)

# 5. handle missing values — mean imputation
df["Age"].fillna(df["Age"].mean(), inplace=True)
df["Salary"].fillna(df["Salary"].mean(), inplace=True)

# 6. extract IV and DV
X = df.iloc[:, 0:-1]
Y = df.iloc[:, -1:]`}</Code>
          </Section>

          {/* 14. ENCODING */}
          <Section id="encoding" icon="🔤" title="Handling Categorical Data — Label Encoding">
            <InfoCard>
              Two ways to encode categories: <strong>Label Encoding</strong> (assigns a unique integer per category, alphabetical order) or <strong>One-Hot Encoding</strong> (creates a binary column per category). We normally apply <strong>LE on the target (DV)</strong> and <strong>OHE on the features (IV)</strong>.
            </InfoCard>
            <Code output={`   Buy
0    1
1    0
2    1`}>{`# way 1 — pandas replace() — not preferred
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
0   21     0   45000.0
1   15     3   85000.0
2   18     1   63000.0`}>{`# label encoding can also be applied to a feature column
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
X["City"] = le.fit_transform(X["City"])
X`}</Code>
          </Section>

          {/* WHAT'S NEXT */}
          <div style={{ background:C.pdL, border:`0.5px solid ${C.pdB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.pdD, marginBottom:10 }}>🚀 Coming up in Part 2</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {['iloc slicing recap','duplicate + missing value recap','One-Hot Encoding','Avoiding the dummy trap','Dataset splitting','Feature scaling'].map(t => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
            <button onClick={() => navigate('/pandas-essentials-2')} style={{ marginTop:14, background:C.pd, color:'#fff', border:'none', padding:'8px 20px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>
              Continue to Part 2 →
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
            {[['iloc[]','Position-based indexing'],['loc[]','Label-based indexing'],['drop()','Remove rows/columns'],['duplicated()','Flag duplicate rows'],['dropna()','Delete missing rows'],['fillna()','Fill missing values'],['groupby()','Split-apply-combine'],['LabelEncoder()','Encode categories to ints']].map(([fn,desc]) => (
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
