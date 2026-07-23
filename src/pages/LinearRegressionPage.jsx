// src/pages/LinearRegressionPage.jsx — Redesigned Linear Regression deep dive
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  green:'#1d9e75', greenL:'#E1F5EE', greenM:'#5DCAA5', greenD:'#085041', greenB:'#9FE1CB',
  red:'#993c1d', redL:'#FAECE7', redB:'#F0997B',
  purple:'#7c5cfc', purpleL:'#EEEDFE',
}

const s = {
  page:      { maxWidth:'100%', fontFamily:'var(--font-body)' },
  hero:      { padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)' },
  backBtn:   { display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.green, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 },
  kicker:    { display:'inline-flex', alignItems:'center', gap:6, fontSize:11, fontFamily:'var(--font-mono)', background:C.greenL, color:C.greenD, border:`0.5px solid ${C.greenB}`, borderRadius:20, padding:'3px 11px', marginBottom:12 },
  h1:        { fontFamily:'var(--font-display)', fontSize:'clamp(26px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' },
  em:        { fontStyle:'normal', color:C.green },
  heroDesc:  { fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 },
  metaPills: { display:'flex', gap:7, flexWrap:'wrap' },
  mp:        { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'4px 11px', fontSize:12, display:'flex', gap:5 },
  mpKey:     { color:'var(--muted)', fontFamily:'var(--font-mono)' },
  mpVal:     { fontWeight:600, color:'var(--text)' },
  // layout
  layout:    { display:'grid', gridTemplateColumns:'minmax(0,1fr) 216px' },
  main:      { padding:'24px 1.5rem 0', borderRight:'0.5px solid var(--border)' },
  aside:     { padding:'20px 1rem' },
  sec:       { paddingBottom:26, marginBottom:4, borderBottom:'0.5px solid var(--border)' },
  secLbl:    { fontSize:11, textTransform:'uppercase', letterSpacing:'.08em', color:'var(--muted)', marginBottom:12, display:'flex', alignItems:'center', gap:10 },
  prose:     { fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 },
  // formula
  formula:   { background:'var(--surface2)', border:'0.5px solid var(--border)', borderLeft:`3px solid ${C.green}`, borderRadius:'0 var(--rm) var(--rm) 0', padding:'14px 18px', fontFamily:'var(--font-mono)', fontSize:15, color:'var(--text)', marginBottom:8, textAlign:'center', letterSpacing:.5 },
  formulaLbl:{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-mono)', textAlign:'center', marginBottom:16 },
  // metrics
  metricGrid:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 },
  mc:        { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'11px 13px' },
  mcLbl:     { fontSize:10, fontFamily:'var(--font-mono)', color:'var(--muted)', marginBottom:3 },
  mcVal:     { fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:2 },
  mcDesc:    { fontSize:11, color:'var(--muted)' },
  // code tabs
  tabs:      { display:'flex', gap:6, marginBottom:14, alignItems:'center' },
  tab:       { padding:'7px 18px', borderRadius:22, fontSize:13, fontWeight:500, cursor:'pointer', border:'1.5px solid var(--border2)', background:'var(--surface2)', color:'var(--muted)', fontFamily:'var(--font-body)', letterSpacing:'.01em', transition:'all .15s' },
  tabOn:     { background:C.green, color:'#fff', border:`1.5px solid ${C.green}`, fontWeight:600 },
  tabVisited:{ background:'var(--surface)', color:C.green, border:`1.5px solid ${C.greenB}` },
  codeBlock: { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'14px 16px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.8, color:'var(--text)', overflowX:'auto', whiteSpace:'pre', marginBottom:4, position:'relative' },
  copyBtn:   { position:'absolute', top:10, right:10, background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'4px 10px', fontSize:11, cursor:'pointer', fontFamily:'var(--font-body)', color:'var(--muted)' },
  // assumptions
  asm:       { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'11px 13px', marginBottom:7, display:'flex', gap:10, alignItems:'flex-start' },
  asmIcon:   { width:22, height:22, borderRadius:'50%', background:C.greenL, border:`0.5px solid ${C.greenB}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1, color:C.green, fontSize:12 },
  asmTitle:  { fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:3 },
  asmDesc:   { fontSize:12, color:'var(--muted)', lineHeight:1.5 },
  // variants
  varGrid:   { display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 },
  vc:        { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'11px 13px' },
  vcName:    { fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:3 },
  vcEq:      { fontSize:11, fontFamily:'var(--font-mono)', color:'var(--muted)', marginBottom:5, lineHeight:1.4 },
  vcWhen:    { fontSize:11, color:C.green },
  // pros cons
  pcGrid:    { display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 },
  pcGood:    { background:'var(--surface2)', border:'0.5px solid var(--border)', borderLeft:`3px solid ${C.green}`, borderRadius:'0 var(--r) var(--r) 0', padding:14 },
  pcBad:     { background:'var(--surface2)', border:'0.5px solid var(--border)', borderLeft:`3px solid ${C.red}`, borderRadius:'0 var(--r) var(--r) 0', padding:14 },
  pcTitle:   { fontSize:12, fontWeight:600, marginBottom:8 },
  pcRow:     { display:'flex', gap:7, fontSize:12, color:'var(--muted)', marginBottom:5, alignItems:'flex-start', lineHeight:1.5 },
  // sidebar
  sbBlock:   { marginBottom:20, paddingBottom:20, borderBottom:'0.5px solid var(--border)' },
  sbLbl:     { fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:10 },
  useCase:   { background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:'var(--rm)', padding:'9px 11px', marginBottom:7 },
  ucTitle:   { fontSize:12, fontWeight:600, color:C.green, marginBottom:2 },
  ucDesc:    { fontSize:11, color:'var(--muted)' },
  relCard:   { background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'9px 11px', marginBottom:7, cursor:'pointer', display:'flex', alignItems:'center', gap:9 },
  rcIcon:    { width:30, height:30, borderRadius:'var(--rm)', background:'var(--surface2)', border:'0.5px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 },
  rcName:    { fontSize:12, fontWeight:600, color:'var(--text)' },
  rcType:    { fontSize:11, color:'var(--muted)' },
  guideRow:  { background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'8px 10px', marginBottom:6 },
  grQ:       { fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:2 },
  grA:       { fontSize:11, color:C.green },
  tutor:     { background:C.greenL, border:`0.5px solid ${C.greenB}`, borderRadius:'var(--r)', padding:14 },
  tutorT:    { fontSize:13, fontWeight:600, color:C.green, marginBottom:8 },
  tutorQ:    { display:'block', width:'100%', textAlign:'left', fontSize:12, padding:'6px 10px', background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', cursor:'pointer', fontFamily:'var(--font-body)', color:'var(--text)', marginBottom:5 },
}

const CODE_BASIC = `from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = LinearRegression()
model.fit(X_train, y_train)

y_pred = model.predict(X_test)

print(f"R²:    {r2_score(y_test, y_pred):.4f}")
print(f"MSE:   {mean_squared_error(y_test, y_pred):.4f}")
print(f"Coeff: {model.coef_}")
print(f"Bias:  {model.intercept_:.4f}")`

const CODE_ADV = `from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.linear_model import Ridge, Lasso, ElasticNet
from sklearn.model_selection import cross_val_score

# Pipeline: scale → poly features → Ridge (L2)
pipeline = Pipeline([
    ('scaler', StandardScaler()),
    ('poly',   PolynomialFeatures(degree=2, include_bias=False)),
    ('model',  Ridge(alpha=1.0)),
])

# 5-fold cross-validation
scores = cross_val_score(pipeline, X, y, cv=5, scoring='r2')
print(f"CV R² = {scores.mean():.3f} ± {scores.std():.3f}")

# Compare regularisation strategies
models = {
    'OLS':        LinearRegression(),
    'Ridge (L2)': Ridge(alpha=1.0),
    'Lasso (L1)': Lasso(alpha=0.1),
    'ElasticNet': ElasticNet(alpha=0.1, l1_ratio=0.5),
}
for name, m in models.items():
    cv = cross_val_score(m, X, y, cv=5, scoring='r2')
    print(f"{name:<15} R²={cv.mean():.3f}")`

const CODE_PT = `import torch
import torch.nn as nn

class LinearRegressionModel(nn.Module):
    def __init__(self, n_features):
        super().__init__()
        self.linear = nn.Linear(n_features, 1)

    def forward(self, x):
        return self.linear(x)

model     = LinearRegressionModel(n_features=X_train.shape[1])
criterion = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.01)

X_t = torch.FloatTensor(X_train)
y_t = torch.FloatTensor(y_train).unsqueeze(1)

for epoch in range(200):
    optimizer.zero_grad()
    loss = criterion(model(X_t), y_t)
    loss.backward()
    optimizer.step()
    if epoch % 40 == 0:
        print(f"Epoch {epoch}: loss={loss.item():.4f}")`

const ASSUMPTIONS = [
  { title:'Linearity',              desc:'The relationship between X and y must be linear. Check with scatter plots and residual vs fitted plots.' },
  { title:'Independence',           desc:'Observations must be independent of each other. Violated by time series without differencing.' },
  { title:'Homoscedasticity',       desc:'Constant variance of residuals across all values of X. Test with Breusch-Pagan.' },
  { title:'Normality of residuals', desc:'Residuals should be approximately normally distributed. Use a Q-Q plot or Shapiro-Wilk test.' },
  { title:'No multicollinearity',   desc:'Features should not be highly correlated. Check VIF (Variance Inflation Factor).' },
]

const VARIANTS = [
  { name:'Simple LR',    eq:'y = β₀ + β₁x',              when:'Baseline, interpretability' },
  { name:'Multiple LR',  eq:'y = β₀ + β₁x₁ + ··· + βₙxₙ', when:'Most real-world problems' },
  { name:'Polynomial',   eq:'Adds x², x³ for curved fits', when:'Non-linear relationships' },
  { name:'Ridge (L2)',   eq:'+ λΣβ² penalty',              when:'Many correlated features' },
  { name:'Lasso (L1)',   eq:'+ λΣ|β| penalty',             when:'Built-in feature selection' },
  { name:'ElasticNet',   eq:'L1 + L2 combined',            when:'Many features, some correlated' },
]

const USE_CASES = [
  { title:'House price prediction', desc:'Predict property value from size, location, and features.' },
  { title:'Sales forecasting',      desc:'Estimate future revenue from ad spend and seasonality.' },
  { title:'Risk scoring',           desc:'Model financial risk from borrower characteristics.' },
  { title:'A/B test analysis',      desc:'Measure causal effect of a treatment on a continuous outcome.' },
]

const RELATED = [
  { icon:'📊', name:'Logistic regression', type:'Classification',  path:'/ml/logistic-regression' },
  { icon:'🌲', name:'Random forest',       type:'Ensemble',        path:'/ml/random-forest' },
  { icon:'⚡', name:'XGBoost',             type:'Ensemble',        path:'/ml/xgboost' },
  { icon:'🔲', name:'Support vector machine', type:'Classification', path:'/ml/svm' },
]

export default function LinearRegressionPage() {
  const navigate  = useNavigate()
  const [tab, setTab] = useState('basic')
  const [copied, setCopied] = useState(false)
  const [visited, setVisited] = useState(new Set(['basic']))

  const codeMap = { basic:CODE_BASIC, adv:CODE_ADV, pt:CODE_PT }

  const handleCopy = () => {
    navigator.clipboard.writeText(codeMap[tab]).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div style={s.page}>

      {/* HERO */}
      <div style={s.hero}>
        <button style={s.backBtn} onClick={() => navigate('/ml')}>← Back to Machine Learning</button>
        <div style={s.kicker}>Algorithm · Supervised · Regression</div>
        <h1 style={s.h1}>Linear <em style={s.em}>Regression</em></h1>
        <p style={s.heroDesc}>The fundamental building block of supervised machine learning. Models a linear relationship between input features and a continuous output — interpretable, fast, and always your first baseline.</p>
        <div style={s.metaPills}>
          {[['Difficulty','Beginner'],['Task','Regression'],['Library','scikit-learn'],['Complexity','O(n·d)'],['Training','OLS / Gradient Descent']].map(([k,v]) => (
            <div key={k} style={s.mp}>
              <span style={s.mpKey}>{k} </span>
              <span style={s.mpVal}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.layout}>
        <main style={s.main}>

          {/* CONCEPT */}
          <div style={s.sec}>
            <div style={s.secLbl}>Concept</div>
            <p style={s.prose}>Linear regression finds the best-fit line (or hyperplane) through your data by minimising the sum of squared residuals — the vertical distances between each actual value and the predicted value on the line.</p>
            <p style={s.prose}>It learns two things: the <strong>intercept</strong> β₀ (where the line crosses y=0) and a <strong>coefficient</strong> βᵢ for each feature, telling you how much y changes per unit change in xᵢ.</p>
            <div style={{ marginTop:18 }}>
              <div style={s.secLbl}>Formula</div>
              <div style={s.formula}>ŷ = β₀ + β₁x₁ + β₂x₂ + ··· + βₙxₙ</div>
              <div style={s.formulaLbl}>Prediction = intercept + weighted sum of features</div>
              <div style={s.formula}>β = (XᵀX)⁻¹Xᵀy</div>
              <div style={s.formulaLbl}>Normal Equation — solves for coefficients analytically</div>
              <div style={s.formula}>Loss = Σᵢ (yᵢ − ŷᵢ)²</div>
              <div style={s.formulaLbl}>Ordinary Least Squares — minimise sum of squared residuals</div>
            </div>
          </div>

          {/* KEY METRICS */}
          <div style={s.sec}>
            <div style={s.secLbl}>Key metrics</div>
            <div style={s.metricGrid}>
              {[
                { lbl:'R² score', val:'0.0 → 1.0',         desc:'Proportion of variance explained. 1.0 is perfect.' },
                { lbl:'MSE',      val:'Mean Squared Error',  desc:'Average squared deviation. Lower is better.' },
                { lbl:'RMSE',     val:'√MSE',               desc:'Same units as target. Most interpretable.' },
                { lbl:'MAE',      val:'Mean Absolute Error', desc:'Robust to outliers. Linear penalty.' },
              ].map(m => (
                <div key={m.lbl} style={s.mc}>
                  <div style={s.mcLbl}>{m.lbl}</div>
                  <div style={s.mcVal}>{m.val}</div>
                  <div style={s.mcDesc}>{m.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CODE */}
          <div style={s.sec}>
            <div style={s.secLbl}>Implementation</div>
            <div style={s.tabs}>
              {[['basic','Scikit-learn'],['adv','Regularisation'],['pt','PyTorch']].map(([k,l]) => {
                const isActive  = tab === k
                const isVisited = visited.has(k) && !isActive
                return (
                  <button
                    key={k}
                    style={{ ...s.tab, ...(isActive ? s.tabOn : isVisited ? s.tabVisited : {}) }}
                    onClick={() => { setTab(k); setVisited(v => new Set([...v, k])) }}
                  >
                    {isVisited && !isActive && <span style={{ marginRight:5, fontSize:11 }}>✓</span>}
                    {l}
                  </button>
                )
              })}
            </div>
            <div style={s.codeBlock}>
              <button style={s.copyBtn} onClick={handleCopy}>{copied ? 'Copied ✓' : 'Copy'}</button>
              <code style={{ fontFamily:'var(--font-mono)', fontSize:12 }}>{codeMap[tab]}</code>
            </div>
          </div>

          {/* ASSUMPTIONS */}
          <div style={s.sec}>
            <div style={s.secLbl}>Assumptions</div>
            <p style={s.prose}>Linear regression makes 5 key assumptions. Violating them doesn't always break the model, but knowing which are violated tells you which variant to switch to.</p>
            {ASSUMPTIONS.map(a => (
              <div key={a.title} style={s.asm}>
                <div style={s.asmIcon}>✓</div>
                <div>
                  <div style={s.asmTitle}>{a.title}</div>
                  <div style={s.asmDesc}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* VARIANTS */}
          <div style={s.sec}>
            <div style={s.secLbl}>Variants</div>
            <div style={s.varGrid}>
              {VARIANTS.map(v => (
                <div key={v.name} style={s.vc}>
                  <div style={s.vcName}>{v.name}</div>
                  <div style={s.vcEq}>{v.eq}</div>
                  <div style={s.vcWhen}>→ {v.when}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PROS & CONS */}
          <div>
            <div style={s.secLbl}>Strengths and weaknesses</div>
            <div style={s.pcGrid}>
              <div style={s.pcGood}>
                <div style={{ ...s.pcTitle, color:C.green }}>Strengths</div>
                {['Highly interpretable — coefficients show exact feature impact','Fast to train even on millions of rows','Works well when relationship is truly linear','Provides confidence intervals and p-values','Ideal first baseline for any regression task'].map(t => (
                  <div key={t} style={s.pcRow}><span style={{ color:C.green, fontSize:14, flexShrink:0 }}>+</span>{t}</div>
                ))}
              </div>
              <div style={s.pcBad}>
                <div style={{ ...s.pcTitle, color:C.red }}>Weaknesses</div>
                {['Assumes linearity — fails on complex relationships','Sensitive to outliers','Requires feature scaling for gradient descent','Multicollinearity inflates coefficient variance','Cannot capture feature interactions automatically'].map(t => (
                  <div key={t} style={s.pcRow}><span style={{ color:C.red, fontSize:14, flexShrink:0 }}>−</span>{t}</div>
                ))}
              </div>
            </div>
          </div>

        </main>

        {/* SIDEBAR */}
        <aside style={s.aside}>

          <div style={s.sbBlock}>
            <div style={s.sbLbl}>Use cases</div>
            {USE_CASES.map(u => (
              <div key={u.title} style={s.useCase}>
                <div style={s.ucTitle}>{u.title}</div>
                <div style={s.ucDesc}>{u.desc}</div>
              </div>
            ))}
          </div>

          <div style={s.sbBlock}>
            <div style={s.sbLbl}>Related algorithms</div>
            {RELATED.map(r => (
              <div key={r.name} style={s.relCard} onClick={() => navigate(r.path)}>
                <div style={s.rcIcon}>{r.icon}</div>
                <div>
                  <div style={s.rcName}>{r.name}</div>
                  <div style={s.rcType}>{r.type}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={s.sbBlock}>
            <div style={s.sbLbl}>Quick decision guide</div>
            {[
              { q:'Continuous output?',      a:'Yes → use Linear Regression' },
              { q:'Binary output?',          a:'Use Logistic Regression instead' },
              { q:'Non-linear patterns?',    a:'Try Polynomial or Random Forest' },
              { q:'Many irrelevant features?',a:'Use Lasso for feature selection' },
              { q:'Correlated features?',    a:'Use Ridge to stabilise' },
            ].map(d => (
              <div key={d.q} style={s.guideRow}>
                <div style={s.grQ}>{d.q}</div>
                <div style={s.grA}>{d.a}</div>
              </div>
            ))}
          </div>

          <div style={s.tutor}>
            <div style={s.tutorT}>AI tutor</div>
            {['Ridge vs Lasso — when?','Check assumptions in Python','What does R² 0.85 mean?'].map(q => (
              <button key={q} style={s.tutorQ}>{q} ↗</button>
            ))}
          </div>

        </aside>
      </div>
    </div>
  )
}
