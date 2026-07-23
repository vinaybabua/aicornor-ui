// src/pages/MLPage.jsx — Redesigned ML track page
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchMLCourses, fetchMLPosts } from '../api/mlService'

const ALGORITHMS = [
  { key:'lr',  icon:'📈', name:'Linear regression',   type:'Supervised',    path:'/ml/linear-regression' },
  { key:'lr2', icon:'📊', name:'Logistic regression',  type:'Supervised',    path:'/ml/logistic-regression' },
  { key:'rf',  icon:'🌲', name:'Random forest',        type:'Ensemble',      path:'/ml/random-forest' },
  { key:'km',  icon:'⭕', name:'K-means',              type:'Unsupervised',  path:'/ml/k-means' },
  { key:'nn',  icon:'🧠', name:'Neural network',       type:'Deep learning', path:'/ml/neural-network' },
  { key:'xg',  icon:'⚡', name:'XGBoost',              type:'Ensemble',      path:'/ml/xgboost' },
]

const ALGO_DETAILS = {
  lr:  { desc:'Models the relationship between a continuous response and explanatory variables by fitting a linear equation. Highly interpretable, fast, and always the first baseline for any regression problem.', use:'Regression', lib:'scikit-learn', cx:'O(n·d)' },
  lr2: { desc:'Applies the sigmoid function to a linear combination of features for binary classification. Outputs calibrated probabilities and is highly interpretable.', use:'Classification', lib:'scikit-learn', cx:'O(n·d·i)' },
  rf:  { desc:'Ensemble of decision trees trained on bootstrap samples with random feature subsets. Reduces variance through averaging and handles non-linear relationships well.', use:'Classification / Regression', lib:'scikit-learn', cx:'O(n·d·t)' },
  km:  { desc:'Partitions n observations into k clusters by minimising within-cluster variance. Fast and interpretable but sensitive to initialisation and the choice of k.', use:'Clustering', lib:'scikit-learn', cx:'O(n·k·i)' },
  nn:  { desc:'Layers of learnable linear transformations followed by non-linear activations. Universal approximators — can model any function given enough data and capacity.', use:'Classification / Regression / Generation', lib:'PyTorch · Keras', cx:'O(n·d·L)' },
  xg:  { desc:'Gradient boosted trees with L1/L2 regularisation, column subsampling, and efficient split finding. Dominates tabular ML competitions. Handles missing values natively.', use:'Classification / Regression', lib:'xgboost', cx:'O(n·d·t)' },
}

const PATH_STEPS = [
  { label:'Maths foundations',  desc:'Linear algebra, calculus, probability & statistics', chips:['NumPy','Linear algebra','Probability'], done:true },
  { label:'Classical ML',       desc:'Regression, decision trees, SVM, clustering',       chips:['scikit-learn','Pandas'],               done:true },
  { label:'Deep learning',      desc:'CNNs, RNNs, transformers, backpropagation',         chips:['PyTorch','Keras','TensorFlow'],         active:true },
  { label:'NLP & LLMs',         desc:'Tokenisation, attention, fine-tuning',              chips:['Hugging Face','BERT'],                  done:false },
  { label:'MLOps & deployment', desc:'Serve, monitor, retrain at scale',                  chips:['MLflow','BentoML','K8s'],               done:false },
]

const TOOLS = [
  { icon:'🔬', name:'Scikit-learn',  desc:'Classical ML, preprocessing, pipelines' },
  { icon:'🔥', name:'PyTorch',       desc:'Dynamic graphs, custom layers, prod' },
  { icon:'📦', name:'MLflow',        desc:'Experiment tracking, model registry' },
  { icon:'🤗', name:'Hugging Face',  desc:'Transformers, datasets, fine-tuning' },
  { icon:'☁️', name:'SageMaker',     desc:'Managed training on AWS' },
]

const MODULE_PROGRESS = [
  { name:'Maths foundations', pct:100 },
  { name:'Classical ML',      pct:100 },
  { name:'Deep learning',     pct:30  },
  { name:'NLP & LLMs',        pct:0   },
]

// ── Shared style tokens ───────────────────────────────────
const C = {
  green:    '#1d9e75',
  greenL:   '#E1F5EE',
  greenM:   '#5DCAA5',
  greenD:   '#085041',
  greenB:   '#9FE1CB',
}

const s = {
  // layout
  page:     { maxWidth:'100%', fontFamily:'var(--font-body)' },
  hero:     { padding:'36px 1.5rem 28px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' },
  heroBg:   { position:'absolute', right:-40, top:0, bottom:0, width:360, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:1.9, wordBreak:'break-all', color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', zIndex:0 },
  heroInner:{ position:'relative', zIndex:1 },
  kicker:   { display:'inline-flex', alignItems:'center', gap:8, fontSize:12, fontFamily:'var(--font-mono)', background:C.greenL, color:C.greenD, border:`0.5px solid ${C.greenB}`, borderRadius:20, padding:'3px 13px', marginBottom:14 },
  pulse:    { width:6, height:6, background:C.green, borderRadius:'50%', animation:'pulse 2s infinite' },
  h1:       { fontFamily:'var(--font-display)', fontSize:'clamp(28px,4vw,40px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' },
  em:       { fontStyle:'normal', color:C.green },
  heroDesc: { fontSize:14, color:'var(--muted)', maxWidth:460, lineHeight:1.65, marginBottom:20 },
  heroActions:{ display:'flex', gap:8, marginBottom:24, flexWrap:'wrap' },
  btnP:     { background:C.green, color:'#fff', border:'none', padding:'9px 22px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' },
  btnG:     { background:'transparent', color:'var(--text)', border:'0.5px solid var(--border2)', padding:'9px 22px', borderRadius:22, fontSize:13, cursor:'pointer', fontFamily:'var(--font-body)' },
  heroStats:{ display:'flex', gap:28, paddingTop:20, borderTop:'0.5px solid var(--border)', flexWrap:'wrap' },
  stat:     { display:'flex', flexDirection:'column', gap:2 },
  statN:    { fontSize:22, fontWeight:700, fontFamily:'var(--font-display)', letterSpacing:'-1px', lineHeight:1, color:'var(--text)' },
  statL:    { fontSize:12, color:'var(--muted)' },
  // layout
  layout:   { display:'grid', gridTemplateColumns:'minmax(0,1fr) 220px' },
  main:     { padding:'24px 1.5rem 0', borderRight:'0.5px solid var(--border)' },
  aside:    { padding:'20px 1rem' },
  sec:      { paddingBottom:26, marginBottom:4, borderBottom:'0.5px solid var(--border)' },
  secLbl:   { fontSize:11, textTransform:'uppercase', letterSpacing:'.08em', color:'var(--muted)', marginBottom:12, display:'flex', alignItems:'center', gap:10 },
  // path
  pathList: { display:'flex', flexDirection:'column' },
  ps:       { display:'flex', gap:14, paddingBottom:18, position:'relative' },
  psNum:    { width:32, height:32, borderRadius:'50%', border:'0.5px solid var(--border2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:600, flexShrink:0, background:'var(--surface2)', fontFamily:'var(--font-mono)', zIndex:1, color:'var(--muted)' },
  psDone:   { background:C.greenL, borderColor:C.greenB, color:C.green },
  psActive: { background:C.greenL, borderColor:C.green, color:C.green },
  psBody:   { flex:1, paddingTop:6 },
  psTitle:  { fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:3 },
  psDesc:   { fontSize:12, color:'var(--muted)', marginBottom:7 },
  chips:    { display:'flex', gap:5, flexWrap:'wrap' },
  chip:     { fontSize:11, fontFamily:'var(--font-mono)', color:'var(--muted)', background:'var(--surface2)', border:'0.5px solid var(--border)', padding:'2px 8px', borderRadius:20 },
  // algo
  algoGrid: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:12 },
  algoCard: { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:11, cursor:'pointer' },
  algoSel:  { background:C.greenL, borderColor:C.greenB },
  algoIcon: { fontSize:18, marginBottom:5 },
  algoName: { fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:1 },
  algoType: { fontSize:10, fontFamily:'var(--font-mono)', color:'var(--muted)' },
  algoDetail:{ background:'var(--surface2)', border:'0.5px solid var(--border)', borderLeft:`3px solid ${C.green}`, borderRadius:'0 var(--rm) var(--rm) 0', padding:14 },
  adTitle:  { fontSize:14, fontWeight:600, color:C.green, marginBottom:6 },
  adDesc:   { fontSize:13, color:'var(--muted)', lineHeight:1.6, marginBottom:10 },
  adPills:  { display:'flex', gap:6, flexWrap:'wrap', marginBottom:12 },
  adPill:   { fontSize:11, fontFamily:'var(--font-mono)', padding:'2px 9px', borderRadius:20, background:'var(--surface)', border:'0.5px solid var(--border)', color:'var(--muted)' },
  adDeep:   { fontSize:12, fontWeight:600, color:C.green, background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:20, padding:'5px 14px', cursor:'pointer', fontFamily:'var(--font-body)' },
  // courses
  courseGrid:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 },
  cc:       { background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' },
  ccTop:    { height:80, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, borderBottom:'0.5px solid var(--border)', background:C.greenL },
  ccBody:   { padding:12 },
  ccTrack:  { fontSize:10, fontFamily:'var(--font-mono)', fontWeight:600, textTransform:'uppercase', letterSpacing:'.07em', color:C.green, marginBottom:4 },
  ccTitle:  { fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:6, lineHeight:1.3 },
  ccMeta:   { fontSize:11, color:'var(--muted)', display:'flex', gap:8, alignItems:'center' },
  // blog
  blogList: { display:'flex', flexDirection:'column', gap:10 },
  blogDuo:  { display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 },
  blogWide: { display:'flex', background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' },
  bwIcon:   { width:72, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, background:C.greenL, borderRight:'0.5px solid var(--border)' },
  bwBody:   { padding:14, flex:1 },
  bwCat:    { fontSize:10, fontFamily:'var(--font-mono)', color:C.green, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 },
  bwTitle:  { fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:4, lineHeight:1.3 },
  bwDesc:   { fontSize:12, color:'var(--muted)', marginBottom:6, lineHeight:1.5 },
  bwMeta:   { fontSize:11, color:'var(--muted)' },
  bc:       { background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' },
  bcTop:    { height:68, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, background:C.greenL, borderBottom:'0.5px solid var(--border)' },
  bcBody:   { padding:11 },
  bcCat:    { fontSize:10, fontFamily:'var(--font-mono)', color:C.green, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:3 },
  bcTitle:  { fontSize:13, fontWeight:600, color:'var(--text)', lineHeight:1.3, marginBottom:5 },
  bcMeta:   { fontSize:11, color:'var(--muted)' },
  // sidebar
  sbBlock:  { marginBottom:20, paddingBottom:20, borderBottom:'0.5px solid var(--border)' },
  sbLbl:    { fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:10 },
  progBig:  { background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', padding:14, textAlign:'center', marginBottom:8 },
  progN:    { fontSize:32, fontWeight:700, fontFamily:'var(--font-display)', letterSpacing:'-1px', color:C.green, lineHeight:1 },
  progL:    { fontSize:11, color:'var(--muted)', marginTop:3 },
  nextCard: { background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:'var(--r)', padding:12, marginBottom:8 },
  nextLbl:  { fontSize:11, color:'var(--muted)', marginBottom:3 },
  nextTitle:{ fontSize:13, fontWeight:600, color:C.green, marginBottom:2 },
  nextSub:  { fontSize:11, color:'var(--muted)', marginBottom:8 },
  contBtn:  { width:'100%', background:C.green, color:'#fff', border:'none', padding:7, borderRadius:22, fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' },
  modRow:   { marginBottom:8 },
  modMeta:  { display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--muted)', marginBottom:3 },
  progBar:  { height:3, background:'var(--border2)', borderRadius:3, overflow:'hidden' },
  progFill: { height:'100%', background:C.green, borderRadius:3 },
  toolRow:  { display:'flex', alignItems:'flex-start', gap:9, padding:'7px 0', borderBottom:'0.5px solid var(--border)', cursor:'pointer' },
  tIcon:    { fontSize:16, flexShrink:0, marginTop:2 },
  tName:    { fontSize:12, fontWeight:600, color:'var(--text)' },
  tDesc:    { fontSize:11, color:'var(--muted)', lineHeight:1.4 },
  tutor:    { background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:'var(--r)', padding:14 },
  tutorT:   { fontSize:13, fontWeight:600, color:C.green, marginBottom:7 },
  tutorQ:   { display:'block', width:'100%', textAlign:'left', fontSize:12, padding:'6px 10px', background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', cursor:'pointer', fontFamily:'var(--font-body)', color:'var(--text)', marginBottom:5 },
  empty:    { padding:'36px 20px', textAlign:'center', color:'var(--muted)', fontSize:13, background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)' },
  skel:     { height:80, borderRadius:'var(--r)', background:'linear-gradient(90deg,var(--surface2) 25%,var(--surface) 50%,var(--surface2) 75%)', backgroundSize:'200% 100%', animation:'shimmer 1.4s infinite', marginBottom:8 },
  lvlBeg:   { fontSize:10, fontFamily:'var(--font-mono)', padding:'1px 7px', borderRadius:10, background:'#E1F5EE', color:'#085041' },
  lvlInt:   { fontSize:10, fontFamily:'var(--font-mono)', padding:'1px 7px', borderRadius:10, background:'#FAEEDA', color:'#633806' },
  lvlAdv:   { fontSize:10, fontFamily:'var(--font-mono)', padding:'1px 7px', borderRadius:10, background:'#EEEDFE', color:'#3C3489' },
  lvlExp:   { fontSize:10, fontFamily:'var(--font-mono)', padding:'1px 7px', borderRadius:10, background:'#FAECE7', color:'#712B13' },
}

function AlgorithmExplorer({ navigate }) {
  const [sel, setSel] = useState('lr')
  const d   = ALGO_DETAILS[sel]
  const alg = ALGORITHMS.find(a => a.key === sel)

  return (
    <div>
      <div style={s.algoGrid}>
        {ALGORITHMS.map(a => (
          <div key={a.key} style={{ ...s.algoCard, ...(sel===a.key ? s.algoSel : {}) }} onClick={() => setSel(a.key)}>
            <div style={s.algoIcon}>{a.icon}</div>
            <div style={{ ...s.algoName, ...(sel===a.key ? { color:C.green } : {}) }}>{a.name}</div>
            <div style={s.algoType}>{a.type}</div>
          </div>
        ))}
      </div>
      {d && (
        <div style={s.algoDetail}>
          <div style={s.adTitle}>{alg?.name}</div>
          <p style={s.adDesc}>{d.desc}</p>
          <div style={s.adPills}>
            <span style={s.adPill}>{d.use}</span>
            <span style={s.adPill}>{d.lib}</span>
            <span style={s.adPill}>{d.cx}</span>
          </div>
          <button style={s.adDeep} onClick={() => navigate(alg.path)}>Deep dive →</button>
        </div>
      )}
    </div>
  )
}

const LEVEL_STYLE = { beginner:s.lvlBeg, intermediate:s.lvlInt, advanced:s.lvlAdv, expert:s.lvlExp }
const CODE_BG = { background:C.greenL }

export default function MLPage() {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    let cancelled = false
    Promise.all([fetchMLCourses(), fetchMLPosts()])
      .then(([c,p]) => { if (!cancelled) { setCourses(c); setPosts(p) } })
      .catch(e => { if (!cancelled) setError(e.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  const cards = posts.filter(p => p.size === 'card')
  const wides = posts.filter(p => p.size === 'wide')

  // Fallback blog posts when DB is empty
  const DEMO_WIDES = [
    { id:'d1', icon:'⚙️', category:'Deep learning',    title:'The transformer architecture, explained visually', excerpt:'Attention, positional encoding, and why transformers changed everything — without the maths overload.', author:'Dr. Priya Nair', readTime:'12 min', views:3200 },
    { id:'d3', icon:'📦', category:'MLOps',            title:'MLflow experiment tracking: from notebook to production', excerpt:'A practical guide to logging metrics, registering models, and comparing experiments at scale.', author:'Dr. Priya Nair', readTime:'10 min', views:1400 },
  ]
  const DEMO_CARDS = [
    { id:'d2', icon:'🪤', category:'Feature engineering', title:'5 feature engineering pitfalls and how to fix them', author:'Dr. Priya Nair', readTime:'8 min', views:2100 },
    { id:'d4', icon:'⚖️', category:'Model theory',       title:'Bias-variance tradeoff: the intuition finally explained', author:'Dr. Priya Nair', readTime:'7 min', views:1800 },
  ]

  const displayWides = wides.length > 0 ? wides : (!loading ? DEMO_WIDES : [])
  const displayCards = cards.length > 0 ? cards : (!loading ? DEMO_CARDS : [])

  return (
    <div style={s.page}>

      {/* HERO */}
      <div style={s.hero}>
        <div style={s.heroBg}>
          model.fit(X_train,y_train) &gt;&gt;&gt; import torch &gt;&gt;&gt; LinearRegression().fit(X,y) &gt;&gt;&gt; sklearn.ensemble.RandomForestClassifier &gt;&gt;&gt; torch.nn.Transformer(d_model=512) &gt;&gt;&gt; cross_val_score(model,X,y,cv=5) &gt;&gt;&gt; mlflow.log_metric &gt;&gt;&gt; StandardScaler().fit_transform(X) &gt;&gt;&gt; model.predict_proba(X_test) &gt;&gt;&gt; GridSearchCV(estimator,params) &gt;&gt;&gt; BERT.from_pretrained &gt;&gt;&gt; torch.optim.Adam &gt;&gt;&gt;
        </div>
        <div style={s.heroInner}>
          <div style={s.kicker}><span style={s.pulse}/> 62 modules · updated June 2026</div>
          <h1 style={s.h1}>Machine <em style={s.em}>Learning</em></h1>
          <p style={s.heroDesc}>From maths fundamentals to deploying neural networks in production. Real datasets, hands-on labs, and expert blog posts baked in.</p>
          <div style={s.heroActions}>
            <button style={s.btnP} onClick={() => navigate('/dashboard')}>Start learning →</button>
            <button style={s.btnG} onClick={() => navigate('/ml/linear-regression')}>Browse algorithms</button>
          </div>
          <div style={s.heroStats}>
            {[['62','Modules'],['5','Tracks'],['18h','Video'],['24','Labs']].map(([n,l]) => (
              <div key={l} style={s.stat}>
                <span style={s.statN}>{n}</span>
                <span style={s.statL}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={s.layout}>
        <main style={s.main}>

          {/* LEARNING PATH */}
          <div style={s.sec}>
            <div style={s.secLbl}>Learning path</div>
            <div style={s.pathList}>
              {PATH_STEPS.map((step, i) => (
                <div key={i} style={{ ...s.ps, ...(i===PATH_STEPS.length-1 ? {paddingBottom:0} : {}) }}>
                  {i < PATH_STEPS.length-1 && (
                    <div style={{ position:'absolute', left:15, top:34, bottom:0, width:1, background:'var(--border2)' }}/>
                  )}
                  <div style={{ ...s.psNum, ...(step.done ? s.psDone : step.active ? s.psActive : {}) }}>
                    {step.done ? '✓' : i+1}
                  </div>
                  <div style={s.psBody}>
                    <div style={{ ...s.psTitle, ...(step.active ? { color:C.green } : {}) }}>{step.label}</div>
                    <div style={s.psDesc}>{step.desc}</div>
                    <div style={s.chips}>{step.chips.map(c => <span key={c} style={s.chip}>{c}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ALGORITHM EXPLORER */}
          <div style={s.sec}>
            <div style={s.secLbl}>Algorithm explorer</div>
            <AlgorithmExplorer navigate={navigate} />
          </div>

          {/* COURSES */}
          <div style={s.sec}>
            <div style={s.secLbl}>Courses</div>
            {loading ? (
              <div style={s.courseGrid}>{[1,2,3,4].map(i => <div key={i} style={s.skel}/>)}</div>
            ) : error || courses.length === 0 ? (
              <div style={s.empty}>No ML courses in DB yet — check DataSeeder is running.</div>
            ) : (
              <div style={s.courseGrid}>
                {courses.map(c => (
                  <div key={c.id} style={s.cc} onClick={() => navigate('/learn')}>
                    <div style={s.ccTop}>{c.icon || '📊'}</div>
                    <div style={s.ccBody}>
                      <div style={s.ccTrack}>Machine Learning</div>
                      <div style={s.ccTitle}>{c.title}</div>
                      <div style={s.ccMeta}>
                        <span style={LEVEL_STYLE[c.level] || s.lvlInt}>{c.level}</span>
                        <span>{c.modules} modules</span>
                        {c.rating && <span style={{ color:'#ba7517' }}>★ {c.rating}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* BLOG */}
          <div>
            <div style={s.secLbl}>Blog posts</div>
            {loading ? <div style={s.skel}/> : (
              <div style={s.blogList}>
                {displayWides.slice(0,1).map(p => (
                  <div key={p.id} style={s.blogWide} onClick={() => navigate('/blog')}>
                    <div style={s.bwIcon}>{p.icon}</div>
                    <div style={s.bwBody}>
                      <div style={s.bwCat}>{p.category}</div>
                      <div style={s.bwTitle}>{p.title}</div>
                      {p.excerpt && <div style={s.bwDesc}>{p.excerpt}</div>}
                      <div style={s.bwMeta}>{p.author} · {p.readTime} · {((p.views||0)/1000).toFixed(1)}k views</div>
                    </div>
                  </div>
                ))}
                {displayCards.length > 0 && (
                  <div style={s.blogDuo}>
                    {displayCards.slice(0,2).map(p => (
                      <div key={p.id} style={s.bc} onClick={() => navigate('/blog')}>
                        <div style={s.bcTop}>{p.icon}</div>
                        <div style={s.bcBody}>
                          <div style={s.bcCat}>{p.category}</div>
                          <div style={s.bcTitle}>{p.title}</div>
                          <div style={s.bcMeta}>{p.author} · {p.readTime}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {displayWides.slice(1,2).map(p => (
                  <div key={p.id} style={s.blogWide} onClick={() => navigate('/blog')}>
                    <div style={s.bwIcon}>{p.icon}</div>
                    <div style={s.bwBody}>
                      <div style={s.bwCat}>{p.category}</div>
                      <div style={s.bwTitle}>{p.title}</div>
                      {p.excerpt && <div style={s.bwDesc}>{p.excerpt}</div>}
                      <div style={s.bwMeta}>{p.author} · {p.readTime}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </main>

        {/* SIDEBAR */}
        <aside style={s.aside}>
          <div style={s.sbBlock}>
            <div style={s.sbLbl}>Your progress</div>
            <div style={s.progBig}>
              <div style={s.progN}>42%</div>
              <div style={s.progL}>ML track complete</div>
            </div>
            <div style={s.nextCard}>
              <div style={s.nextLbl}>Next up</div>
              <div style={s.nextTitle}>Backpropagation deep dive</div>
              <div style={s.nextSub}>Deep Learning · Lesson 6</div>
              <button style={s.contBtn} onClick={() => navigate('/dashboard')}>Continue →</button>
            </div>
            <div style={{ background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', padding:12 }}>
              <div style={{ ...s.sbLbl, marginBottom:10 }}>Module progress</div>
              {MODULE_PROGRESS.map(m => (
                <div key={m.name} style={s.modRow}>
                  <div style={s.modMeta}><span>{m.name}</span><span>{m.pct}%</span></div>
                  <div style={s.progBar}><div style={{ ...s.progFill, width:`${m.pct}%` }}/></div>
                </div>
              ))}
            </div>
          </div>

          <div style={s.sbBlock}>
            <div style={s.sbLbl}>Tools & frameworks</div>
            {TOOLS.map((t, i) => (
              <div key={t.name} style={{ ...s.toolRow, ...(i===TOOLS.length-1 ? { borderBottom:'none' } : {}) }}>
                <div style={s.tIcon}>{t.icon}</div>
                <div>
                  <div style={s.tName}>{t.name}</div>
                  <div style={s.tDesc}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={s.tutor}>
            <div style={s.tutorT}>AI tutor</div>
            {['Explain gradient descent simply','Bagging vs boosting?','How does cross-validation work?'].map(q => (
              <button key={q} style={s.tutorQ}>{q} ↗</button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
