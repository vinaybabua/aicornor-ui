// src/pages/PythonFundamentals4Page.jsx
// Content from AIML Day 4 (19-4-2025) — NumPy notebook
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  py:'#3776AB', pyL:'#E8F0F7', pyD:'#1a4a6b', pyB:'#a8c8e8',
  np:'#013243', npL:'#E3F0F4', npD:'#013243', npB:'#7bbfcf',
  gold:'#ba7517', goldL:'#FAEEDA', goldB:'#EF9F27',
  green:'#1d9e75', greenL:'#E1F5EE', greenB:'#9FE1CB',
  purple:'#7c5cfc', purpleL:'#EEEDFE', purpleB:'#AFA9EC',
}

function Code({ children, output }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ position:'relative', background:'#0f1117', borderRadius:`var(--rm) var(--rm) ${output?'0 0':'var(--rm) var(--rm)'}`, padding:'12px 16px 10px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.75, color:'#e2e8f0', overflowX:'auto', whiteSpace:'pre' }}>
        <button onClick={copy} style={{ position:'absolute', top:8, right:10, background:'#1e2433', border:'0.5px solid #2d3748', borderRadius:6, padding:'3px 9px', fontSize:10, color:'#94a3b8', cursor:'pointer', fontFamily:'var(--font-body)' }}>{copied ? '✓ Copied' : 'Copy'}</button>
        <span style={{ color:'#94a3b8', fontSize:10, marginBottom:6, display:'block' }}>Python · NumPy</span>
        {children}
      </div>
      {output && <div style={{ background:'#1a1f2e', borderTop:'0.5px solid #2d3748', borderRadius:'0 0 var(--rm) var(--rm)', padding:'8px 16px', fontFamily:'var(--font-mono)', fontSize:12, color:'#6ee7b7', lineHeight:1.75, whiteSpace:'pre' }}><span style={{ color:'#475569', fontSize:10 }}>Output → </span>{output}</div>}
    </div>
  )
}

function Section({ id, icon, title, badge, children }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.npL, border:`0.5px solid ${C.npB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)', flex:1 }}>{title}</h2>
        {badge && <span style={{ fontSize:10, fontFamily:'var(--font-mono)', background:C.purpleL, color:C.purple, border:`0.5px solid ${C.purpleB}`, borderRadius:20, padding:'2px 9px' }}>{badge}</span>}
      </div>
      {children}
    </div>
  )
}

function InfoCard({ color=C.npL, border=C.npB, children }) {
  return <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>{children}</div>
}

function Table({ headers, rows }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead><tr style={{ background:C.npL, borderBottom:`0.5px solid ${C.npB}` }}>{headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:C.npD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row,i) => <tr key={i} style={{ borderBottom:'0.5px solid var(--border)', background:i%2===0?'var(--surface)':'var(--surface2)' }}>{row.map((cell,j) => <td key={j} style={{ padding:'7px 12px', fontFamily:j===0?'var(--font-mono)':'var(--font-body)', fontSize:12, color:'var(--text)' }}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function MatrixViz({ data, highlight }) {
  return (
    <div style={{ background:'#0f1117', borderRadius:'var(--rm)', padding:14, marginBottom:12, overflowX:'auto' }}>
      <div style={{ display:'inline-block', fontFamily:'var(--font-mono)', fontSize:12 }}>
        {data.map((row, i) => (
          <div key={i} style={{ display:'flex', gap:2, marginBottom:2 }}>
            <span style={{ color:'#475569', marginRight:6 }}>[{i}]</span>
            {row.map((val, j) => (
              <span key={j} style={{ width:32, textAlign:'center', padding:'3px 0', background: highlight?.(i,j) ? '#7c5cfc33' : '#1e2433', border:`0.5px solid ${highlight?.(i,j) ? '#7c5cfc' : '#2d3748'}`, borderRadius:4, color: highlight?.(i,j) ? '#c4b5fd' : '#e2e8f0' }}>{val}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const SECTIONS = [
  { id:'intro',    label:'What is NumPy',      icon:'📦' },
  { id:'1d',       label:'1D arrays',           icon:'➡️' },
  { id:'2d',       label:'2D arrays (matrices)','icon':'🔢' },
  { id:'slicing',  label:'Slicing arrays',      icon:'✂️' },
  { id:'iteration','label':'Iterating arrays',  icon:'🔁' },
  { id:'stats',    label:'Statistics',          icon:'📊' },
  { id:'matops',   label:'Matrix operations',   icon:'⚙️' },
  { id:'reshape',  label:'reshape & arange',    icon:'🔄' },
  { id:'special',  label:'Special matrices',    icon:'🧮' },
  { id:'random',   label:'Random numbers',      icon:'🎲' },
]

export default function PythonFundamentals4Page() {
  const navigate = useNavigate()
  const [active, setActive] = useState('intro')
  const scrollTo = (id) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' }) }

  const MAT = [[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]]

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:320, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'import numpy as np np.array() np.zeros() np.ones() np.eye() np.arange() np.reshape() np.dot() np.mean() np.std() np.median() np.random.randint() np.where() np.sort() np.diagonal() np.trace() arr.ndim arr.shape mat[2:5,1:4] np.add() np.subtract() np.multiply() np.divide()'.repeat(5)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/python-fundamentals-3')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.py, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Part 3</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.npL, color:C.npD, border:`0.5px solid ${C.npB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.np, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            AIML Day 4 · 19 April 2025
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            <span style={{ color:'#013243' }}>NumPy</span> for AI & Machine Learning
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 }}>
            Numerical Python — the foundational library for all AIML. Arrays, matrices, statistical operations, reshaping, and random number generation — the complete Day 4 notebook.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['Topics','10'],['Functions','25+'],['Array dims','1D · 2D · 3D'],['Level','Intermediate']].map(([k,v]) => (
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

          {/* 1. INTRO */}
          <Section id="intro" icon="📦" title="What is NumPy?">
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10, marginBottom:16 }}>
              {[
                { label:'Numerical Python', desc:'Open-source library for fast numerical operations', icon:'🔢' },
                { label:'N-dimensional arrays', desc:'1D, 2D (matrices), 3D and beyond', icon:'📐' },
                { label:'Linear algebra', desc:'Dot products, matrix ops, eigenvalues', icon:'🧮' },
                { label:'Foundation for AI/ML', desc:'NumPy powers Pandas, TensorFlow, scikit-learn', icon:'🚀' },
              ].map(f => (
                <div key={f.label} style={{ background:C.npL, border:`0.5px solid ${C.npB}`, borderRadius:'var(--rm)', padding:'10px 12px' }}>
                  <div style={{ fontSize:18, marginBottom:5 }}>{f.icon}</div>
                  <div style={{ fontSize:12, fontWeight:600, color:C.npD, marginBottom:3 }}>{f.label}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{f.desc}</div>
                </div>
              ))}
            </div>
            <InfoCard>
              <strong>Why NumPy instead of Python lists?</strong><br/>
              NumPy arrays are stored in contiguous memory — operations run 10-100x faster than Python lists. Every ML framework (PyTorch, TensorFlow, scikit-learn) uses NumPy arrays internally.
            </InfoCard>
            <Code output="[ 4  8  7 20 50]\n<class 'numpy.ndarray'>">{`import numpy as np   # always alias as np

arr1 = np.array([4, 8, 7, 20, 50])
print(arr1)
print(type(arr1))    # numpy.ndarray — not a Python list`}</Code>
          </Section>

          {/* 2. 1D ARRAYS */}
          <Section id="1d" icon="➡️" title="1D Arrays">
            <InfoCard>
              A 1D array is a single row of numbers — like a Python list but much faster. <code style={{ fontFamily:'var(--font-mono)' }}>ndim = 1</code>, <code style={{ fontFamily:'var(--font-mono)' }}>shape = (n,)</code>
            </InfoCard>
            <Code output="7  ← arr1[2]\n7  ← arr1[-3]  (same element)">{`arr1 = np.array([4, 8, 7, 20, 50])

# Positive and negative indexing — same as lists
print(arr1[2])    # 7   (index from left)
print(arr1[-3])   # 7   (index from right)`}</Code>
            <Code output="[ 7 20 50]\n[ 7 20 50]">{`arr1 = np.array([4, 8, 7, 20, 50, 15, 63])

# Slicing — same syntax as lists: [start:stop]
print(arr1[2:5])     # [ 7 20 50]
print(arr1[-5:-2])   # [ 7 20 50] same slice, neg index`}</Code>
            <Table
              headers={['Function', 'Result on [4,8,7,20,50,15,63]']}
              rows={[
                ['np.sum(arr1)',     '167'],
                ['np.min(arr1)',     '4'],
                ['np.max(arr1)',     '63'],
                ['np.product(arr1)','211680000'],
                ['np.sort(arr1)',   'array([ 4,  7,  8, 15, 20, 50, 63])'],
                ['arr1.ndim',       '1'],
              ]}
            />
            <Code output="167\n4\n63\nSorted: [ 4  7  8 15 20 50 63]">{`arr1 = np.array([4, 8, 7, 20, 50, 15, 63])
print(np.sum(arr1))
print(np.min(arr1))
print(np.max(arr1))
print("Sorted:", np.sort(arr1))`}</Code>
            <Code output="(array([3], dtype=int64),)  ← position of 20\n(array([],  dtype=int64),)  ← 89 not found">{`# np.where() — search for element, returns index
arr1 = np.array([84, 8, 77, 20, 50])
print(np.where(arr1 == 20))   # index 3
print(np.where(arr1 == 89))   # empty — not found`}</Code>
          </Section>

          {/* 3. 2D ARRAYS */}
          <Section id="2d" icon="🔢" title="2D Arrays — Matrices" badge="Core for Deep Learning">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              A 2D array is a grid (rows × columns) — also called a <strong>matrix</strong>. Images, datasets, weight matrices in neural networks — all are 2D arrays.
            </p>
            <InfoCard>
              Access elements: <code style={{ fontFamily:'var(--font-mono)' }}>mat[row, col]</code> — row index first, column index second.
            </InfoCard>

            <div style={{ marginBottom:8, fontSize:12, color:'var(--muted)' }}>mat1 — 4×4 matrix with diagonal highlighted:</div>
            <MatrixViz data={MAT} highlight={(i,j) => i===j}/>

            <Code output="[[5 6 7 3]\n [1 0 2 0]\n [7 0 1 0]\n [5 3 0 1]]\nndim: 2\nshape: (4, 4)">{`mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
print(mat1)
print("ndim:", mat1.ndim)    # 2
print("shape:", mat1.shape)  # (4, 4) → 4 rows, 4 cols`}</Code>
            <Code output="3   ← mat1[3,1]\n3   ← mat1[-1,-3]  (same element)">{`# Access element: mat1[row, col]
mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
print(mat1[3, 1])    # row 3, col 1 → 3
print(mat1[-1, -3])  # same element via negative index → 3`}</Code>
            <Table
              headers={['Function', 'Result on 4×4 mat1']}
              rows={[
                ['np.min(mat1)',       '0'],
                ['np.max(mat1)',       '7'],
                ['np.sum(mat1)',       '41'],
                ['np.mean(mat1)',      '2.5625'],
                ['np.median(mat1)',    '1.5'],
                ['np.diagonal(mat1)',  'array([5, 0, 1, 1])'],
                ['np.trace(mat1)',     '7  (sum of diagonal)'],
              ]}
            />
            <Code output="Diagonal: [5 0 1 1]\nTrace:    7">{`mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])

# Diagonal — main diagonal elements (top-left to bottom-right)
print("Diagonal:", np.diagonal(mat1))   # [5, 0, 1, 1]

# Trace — sum of diagonal elements
print("Trace:   ", np.trace(mat1))      # 5+0+1+1 = 7`}</Code>
          </Section>

          {/* 4. SLICING */}
          <Section id="slicing" icon="✂️" title="Slicing Arrays">
            <InfoCard>
              2D slice syntax: <code style={{ fontFamily:'var(--font-mono)' }}>mat[row_start:row_end, col_start:col_end]</code><br/>
              Add step: <code style={{ fontFamily:'var(--font-mono)' }}>mat[row_start:row_end:step, col_start:col_end:step]</code>
            </InfoCard>
            <Code output="[45 23 63 15 50 20  7  8  4]">{`# Reverse a 1D array
arr1 = np.array([4, 8, 7, 20, 50, 15, 63, 23, 45])
print(arr1[::-1])`}</Code>
            <Code output="[[ 0  1  0  7]\n [ 3  0  1  3]\n [13  0 10  3]]">{`# 2D slice: rows 2 to 4, cols 1 to 4
# mat[row_slice, col_slice]
mat1 = np.array([
    [ 5,  6,  7,  3,  0,  1],
    [ 1,  0,  2,  0,  2,  0],
    [ 7,  0,  1,  0,  7,  0],
    [ 5,  3,  0,  1,  3,  0],
    [15, 13,  0, 10,  3,  0],
    [51, 31, 10,  1,  3,  0],
])
print(mat1[2:5, 1:5])`}</Code>
            <Code output="[[ 0  0]\n [13 10]]">{`# With step size
print(mat1[2:5:2, 1:4:2])  # every 2nd row, every 2nd col`}</Code>
            <Code output="[[ 0  1  0  7]\n [ 3  0  1  3]\n [13  0 10  3]]">{`# Negative index slicing
print(mat1[-4:-1, -5:-1])`}</Code>
          </Section>

          {/* 5. ITERATION */}
          <Section id="iteration" icon="🔁" title="Iterating Arrays">
            <Code output="4\n8\n7\n20\n50\n15\n63">{`# 1D — simple for loop
arr1 = np.array([4, 8, 7, 20, 50, 15, 63])
for i in arr1:
    print(i)`}</Code>
            <Code output="5 6 7 3 1 0 2 0 ...">{`# 2D — nested loop (row, then element)
mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
for row in mat1:
    for elem in row:
        print(elem, end=" ")`}</Code>
            <InfoCard color={C.greenL} border={C.greenB}>
              <strong>Easier: use <code style={{ fontFamily:'var(--font-mono)' }}>np.nditer()</code></strong><br/>
              Iterates over every element regardless of dimensions — no nested loops needed for any array shape.
            </InfoCard>
            <Code output="5 6 7 3 1 0 2 0 7 0 1 0 5 3 0 1">{`# nditer — works on any dimension
mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
for elem in np.nditer(mat1):
    print(elem, end=" ")`}</Code>
          </Section>

          {/* 6. STATISTICS */}
          <Section id="stats" icon="📊" title="Statistical Operations">
            <InfoCard>
              Understanding these operations is essential — <strong>mean, median, standard deviation, and variance</strong> appear in every ML algorithm for data normalisation and evaluation.
            </InfoCard>
            <div style={{ background:'#0f1117', borderRadius:'var(--rm)', padding:14, marginBottom:12, fontFamily:'var(--font-mono)', fontSize:12, color:'#e2e8f0', lineHeight:1.9 }}>
              <div style={{ color:'#94a3b8', marginBottom:6 }}>Statistical concepts</div>
              <div><span style={{ color:'#f59e0b' }}>Mean</span>    = average        = (7+8+6+3+4)/5 = <span style={{ color:'#6ee7b7' }}>5.6</span></div>
              <div><span style={{ color:'#f59e0b' }}>Median</span>  = middle value   = sort([3,4,6,7,8]) → <span style={{ color:'#6ee7b7' }}>6</span></div>
              <div><span style={{ color:'#f59e0b' }}>Std Dev</span> = spread         = <span style={{ color:'#6ee7b7' }}>1.854</span> (population)</div>
              <div><span style={{ color:'#f59e0b' }}>ddof=0</span>  → population std  (PSD) — use for full datasets</div>
              <div><span style={{ color:'#f59e0b' }}>ddof=1</span>  → sample std (SSD)      — use for samples</div>
            </div>
            <Table
              headers={['Function', 'Description', 'Example result']}
              rows={[
                ['np.mean(arr)',        'Average of all elements',          '2.5625'],
                ['np.median(arr)',      'Middle value when sorted',         '1.5'],
                ['np.std(arr)',         'Population std dev (ddof=0)',      '2.549'],
                ['np.std(arr, ddof=1)','Sample std dev (ddof=1)',          '2.073'],
                ['np.var(arr)',         'Variance (std squared)',           '6.498'],
              ]}
            />
            <Code output="Mean:   2.5625\nMedian: 1.5\nStd PSD: 2.5487\nStd SSD: 2.7386">{`mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
print("Mean:   ", np.mean(mat1))
print("Median: ", np.median(mat1))
print("Std PSD:", round(np.std(mat1, ddof=0), 4))
print("Std SSD:", round(np.std(mat1, ddof=1), 4))`}</Code>
            <Code output="PSD: 1.8547\nSSD: 2.0736">{`# 1D example — data=[7,8,6,3,4]
arr1 = np.array([7, 8, 6, 3, 4])
print("PSD:", round(np.std(arr1, ddof=0), 4))   # population
print("SSD:", round(np.std(arr1, ddof=1), 4))   # sample`}</Code>
          </Section>

          {/* 7. MATRIX OPERATIONS */}
          <Section id="matops" icon="⚙️" title="Matrix Operations">
            <InfoCard>
              NumPy supports two types of multiplication — element-wise (<code style={{ fontFamily:'var(--font-mono)' }}>np.multiply</code>) and dot product (<code style={{ fontFamily:'var(--font-mono)' }}>np.dot</code>). In neural networks, <strong>dot product</strong> is the one that matters.
            </InfoCard>
            <Table
              headers={['Function', 'Operation', 'Result shape']}
              rows={[
                ['np.add(m1, m2)',      'Element-wise addition',          'Same as input'],
                ['np.subtract(m1, m2)', 'Element-wise subtraction',       'Same as input'],
                ['np.multiply(m1, m2)', 'Element-wise multiplication',    'Same as input'],
                ['np.divide(m1, m2)',   'Element-wise division',          'Same as input'],
                ['np.dot(m1, m2)',      'Matrix (dot) product',          '(m×k) · (k×n) → (m×n)'],
                ['np.sqrt(mat)',        'Square root of each element',    'Same as input'],
              ]}
            />
            <Code output="Element-wise multiply:\n[[ 5 30]\n [42 16]]\n\nDot product:\n[[41 37]\n [55 51]]">{`mat1 = np.array([[5,6],[7,8]])
mat2 = np.array([[1,5],[6,2]])

# Element-wise: each position multiplied independently
print("Element-wise multiply:")
print(np.multiply(mat1, mat2))   # [[5,30],[42,16]]

# Dot product: row × col sum (real matrix multiplication)
print("\\nDot product:")
print(np.dot(mat1, mat2))        # [[41,37],[55,51]]`}</Code>
            <Code output="[[2.236 2.449]\n [2.646 2.828]]">{`# Square root of every element
mat1 = np.array([[5, 6], [7, 8]])
print(np.sqrt(mat1))`}</Code>
          </Section>

          {/* 8. RESHAPE & ARANGE */}
          <Section id="reshape" icon="🔄" title="reshape() & arange()" badge="Critical for Deep Learning">
            <InfoCard color={C.purpleL} border={C.purpleB}>
              <strong>reshape()</strong> is one of the most used NumPy functions in deep learning — images are loaded as 3D arrays and reshaped into 1D vectors before feeding into a neural network.
            </InfoCard>
            <Code output="array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])\narray([10, 11, 12, ..., 20])\narray([10, 12, 14, 16, 18, 20])">{`# arange — like range() but returns a NumPy array
np.arange(10)           # 0 to 9
np.arange(10, 21)       # 10 to 20
np.arange(10, 21, 2)    # 10 to 20, step 2`}</Code>
            <Code output="[[ 0  1  2  3]\n [ 4  5  6  7]\n [ 8  9 10 11]]">{`# 1D → 2D reshape
arr1d = np.arange(12)           # [0, 1, 2, ..., 11]
arr2d = arr1d.reshape(3, 4)     # 3 rows × 4 cols
print(arr2d)`}</Code>
            <Code output="[[[ 0  1]\n  [ 2  3]\n  [ 4  5]]\n [[ 6  7]\n  [ 8  9]\n  [10 11]]]\nndim: 3">{`# 1D → 3D reshape
arr1d = np.arange(12)
arr3d = arr1d.reshape(2, 3, 2)  # 2 blocks, 3 rows, 2 cols
print(arr3d)
print("ndim:", arr3d.ndim)`}</Code>
            <Code output="array([5, 6, 7, 3, 1, 0, 2, 0, 7, 0, 1, 0, 5, 3, 0, 1])">{`# 2D → 1D flatten
mat1 = np.array([[5,6,7,3],[1,0,2,0],[7,0,1,0],[5,3,0,1]])
arr1 = mat1.reshape(16)   # 4×4 = 16 elements
print(arr1)`}</Code>
            <InfoCard color={C.goldL} border={C.goldB}>
              <strong>Rule:</strong> The total number of elements must stay the same.<br/>
              12 elements → reshape(3,4) ✓ · reshape(2,6) ✓ · reshape(4,3) ✓ · reshape(2,7) ✗
            </InfoCard>
          </Section>

          {/* 9. SPECIAL MATRICES */}
          <Section id="special" icon="🧮" title="Special Matrix Creators">
            <Table
              headers={['Function', 'Creates', 'Example']}
              rows={[
                ['np.zeros((r,c))',  'Matrix of all 0s',          'np.zeros((3,3)) → 3×3 zeros'],
                ['np.ones((r,c))',   'Matrix of all 1s',          'np.ones((3,3)) → 3×3 ones'],
                ['np.full((r,c),v)', 'Matrix filled with value v', 'np.full((4,4),5) → 4×4 fives'],
                ['np.eye(n)',        'Identity matrix (n×n)',      'Diagonal=1, rest=0'],
                ['np.arange(n)',     '1D array 0 to n-1',         'np.arange(10) → [0..9]'],
              ]}
            />
            <Code output="[[0 0 0 0]\n [0 0 0 0]\n [0 0 0 0]\n [0 0 0 0]]">{`# All zeros
mat = np.zeros((4, 4), dtype=int)
print(mat)`}</Code>
            <Code output="[[1 0 0 0 0]\n [0 1 0 0 0]\n [0 0 1 0 0]\n [0 0 0 1 0]\n [0 0 0 0 1]]">{`# Identity matrix — 1s on diagonal, 0s everywhere else
mat = np.eye(5, dtype=int)
print(mat)`}</Code>
            <Code output="[[7 7 7]\n [7 7 7]\n [7 7 7]]">{`# Fill with any constant
mat = np.full((3, 3), 7)
print(mat)`}</Code>
          </Section>

          {/* 10. RANDOM */}
          <Section id="random" icon="🎲" title="Random Numbers">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Random numbers are used everywhere in ML — random weight initialisation, train/test splits, data augmentation, dropout.
            </p>
            <Table
              headers={['Function', 'Generates', 'Range']}
              rows={[
                ['random.random()',              'Float',   '0.0 to 1.0'],
                ['random.randint(lb, ub)',        'Integer', 'lb to ub (inclusive)'],
                ['random.uniform(lb, ub)',        'Float',   'lb to ub'],
                ['np.random.random((r,c))',       'Matrix of floats', '0.0 to 1.0'],
                ['np.random.randint(lb,ub,(r,c))','Matrix of ints', 'lb to ub-1'],
              ]}
            />
            <Code output="0.12890926931357982">{`import random
# Single random float between 0 and 1
print(random.random())`}</Code>
            <Code output="[0.597, 0.172, 0.679, 0.818, ...]">{`# 10 random floats — list comprehension
print([random.random() for i in range(10)])`}</Code>
            <Code output="68">{`# Random integer between 60 and 70 (inclusive)
print(random.randint(60, 70))`}</Code>
            <Code output="[19, 80, 64, 57, 9, 27, 94, ...]">{`# 20 random integers 1-100
print([random.randint(1, 100) for i in range(20)])`}</Code>
            <Code output="[17, 81, 1, 77, 11, 89, ...]  ← odd only">{`# Filter: only odd numbers from random list
list1 = [random.randint(1, 100) for i in range(20)]
print([i for i in list1 if i % 2 == 1])`}</Code>
            <Code output="[[0.597 0.943 0.640 0.357 0.672]\n [0.817 0.924 0.977 0.833 0.760]\n ...]">{`# NumPy: 5×5 matrix of floats 0 to 1
mat = np.random.random((5, 5))
print(mat)`}</Code>
            <Code output="[[13 28 24 14 25]\n [13 19 23 13 28]\n ...]">{`# NumPy: 5×5 matrix of integers 10 to 29
mat = np.random.randint(10, 30, (5, 5))
print(mat)`}</Code>
            <Code output="8×8 matrix with integers 1 to 10">{`# NumPy: 8×8 matrix, integers 1 to 10 (inclusive)
# Note: randint upper bound is EXCLUSIVE so use 11
mat = np.random.randint(1, 11, (8, 8))
print(mat)`}</Code>
            <Code output="46.62  ← round(random float, 2 decimal places)">{`# Floating point with decimal control
val = round(random.uniform(45, 56), 2)
print(val)

# 20 rounded floats
print([round(random.uniform(45, 56), 2) for i in range(20)])`}</Code>
          </Section>

          {/* SUMMARY */}
          <div style={{ background:C.npL, border:`0.5px solid ${C.npB}`, borderRadius:'var(--r)', padding:20 }}>
            <div style={{ fontSize:13, fontWeight:600, color:C.npD, marginBottom:12 }}>🧮 NumPy cheat sheet</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {[
                { cat:'Create arrays', items:['np.array([...])','np.arange(lb,ub,step)','np.zeros((r,c))','np.ones((r,c))','np.full((r,c),val)','np.eye(n)','np.random.random((r,c))','np.random.randint(lb,ub,(r,c))'] },
                { cat:'Array info', items:['arr.ndim','arr.shape','arr.dtype','len(arr)'] },
                { cat:'Math & stats', items:['np.sum()','np.min() / np.max()','np.mean()','np.median()','np.std(ddof=0/1)','np.dot(m1,m2)','np.sqrt()','np.diagonal() / np.trace()'] },
                { cat:'Reshape & search', items:['arr.reshape(r,c)','arr[::-1] reverse','np.sort()','np.where(arr==val)','np.nditer(arr)'] },
              ].map(g => (
                <div key={g.cat} style={{ background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:12 }}>
                  <div style={{ fontSize:11, fontWeight:600, color:C.npD, fontFamily:'var(--font-mono)', marginBottom:8, textTransform:'uppercase', letterSpacing:'.05em' }}>{g.cat}</div>
                  {g.items.map(it => <div key={it} style={{ fontSize:11, fontFamily:'var(--font-mono)', color:'var(--muted)', marginBottom:4 }}>{it}</div>)}
                </div>
              ))}
            </div>
          </div>

        </main>

        {/* SIDEBAR */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)} style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight:active===sec.id?600:400, background:active===sec.id?C.npL:'transparent', color:active===sec.id?C.npD:'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:13 }}>{sec.icon}</span>{sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Quick reference</div>
            {[
              ['arr.ndim',    'Number of dimensions'],
              ['arr.shape',   'Tuple of (rows, cols)'],
              ['arr.reshape()','Change shape'],
              ['np.arange()','Create range array'],
              ['np.dot()',    'Matrix multiplication'],
              ['np.where()',  'Search by condition'],
              ['np.std(ddof=0)','Population std'],
              ['np.std(ddof=1)','Sample std'],
            ].map(([fn,desc]) => (
              <div key={fn} style={{ marginBottom:6 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#013243' }}>{fn}</code>
                <div style={{ fontSize:10, color:'var(--muted)', marginTop:1 }}>{desc}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
