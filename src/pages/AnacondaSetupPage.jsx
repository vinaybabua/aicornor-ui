// src/pages/AnacondaSetupPage.jsx
// Content from Python_Anaconda_Installation.pdf
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const C = {
  py:    '#3776AB', pyL:  '#E8F0F7', pyD:  '#1a4a6b', pyB: '#a8c8e8',
  green: '#1d9e75', greenL:'#E1F5EE', greenB:'#9FE1CB', greenD:'#085041',
  gold:  '#ba7517', goldL:'#FAEEDA', goldB:'#EF9F27',
  purple:'#7c5cfc', purpleL:'#EEEDFE', purpleB:'#AFA9EC',
  ana:   '#44A047', anaL: '#E8F5E9', anaD: '#1B5E20', anaB: '#A5D6A7',
}

function Section({ id, icon, title, children, accent = C.ana }) {
  return (
    <div id={id} style={{ paddingBottom:32, marginBottom:4, borderBottom:'0.5px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.anaL, border:`0.5px solid ${C.anaB}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{icon}</div>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)', flex:1 }}>{title}</h2>
      </div>
      {children}
    </div>
  )
}

function InfoCard({ color=C.anaL, border=C.anaB, children }) {
  return <div style={{ background:color, border:`0.5px solid ${border}`, borderRadius:'var(--rm)', padding:'10px 14px', marginBottom:12, fontSize:13, color:'var(--text)', lineHeight:1.6 }}>{children}</div>
}

function Cmd({ label, children, lang = 'cmd' }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const colors = { cmd:'#4fc3f7', ps:'#ce93d8', bash:'#a5d6a7' }
  return (
    <div style={{ marginBottom:14 }}>
      {label && <div style={{ fontSize:11, fontFamily:'var(--font-mono)', fontWeight:600, textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:6 }}>{label}</div>}
      <div style={{ position:'relative', background:'#0f1117', borderRadius:'var(--rm)', padding:'12px 48px 12px 16px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.7, color: colors[lang] || '#e2e8f0', overflowX:'auto', whiteSpace:'pre-wrap', wordBreak:'break-all' }}>
        <button onClick={copy} style={{ position:'absolute', top:8, right:10, background:'#1e2433', border:'0.5px solid #2d3748', borderRadius:6, padding:'3px 9px', fontSize:10, color:'#94a3b8', cursor:'pointer', fontFamily:'var(--font-body)' }}>{copied ? '✓' : 'Copy'}</button>
        {children}
      </div>
    </div>
  )
}

function Table({ headers, rows }) {
  return (
    <div style={{ overflowX:'auto', marginBottom:14 }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead><tr style={{ background:C.anaL, borderBottom:`0.5px solid ${C.anaB}` }}>{headers.map(h => <th key={h} style={{ padding:'8px 12px', textAlign:'left', fontWeight:600, color:C.anaD, fontFamily:'var(--font-mono)', fontSize:12 }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row,i) => <tr key={i} style={{ borderBottom:'0.5px solid var(--border)', background:i%2===0?'var(--surface)':'var(--surface2)' }}>{row.map((cell,j) => <td key={j} style={{ padding:'7px 12px', fontFamily:j===0?'var(--font-mono)':'var(--font-body)', fontSize:12, color:'var(--text)' }}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function Step({ num, title, children }) {
  return (
    <div style={{ display:'flex', gap:14, marginBottom:20 }}>
      <div style={{ width:32, height:32, borderRadius:'50%', background:C.ana, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-mono)', fontSize:13, fontWeight:700, color:'#fff', flexShrink:0, marginTop:2 }}>{num}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:6 }}>{title}</div>
        {children}
      </div>
    </div>
  )
}

const SECTIONS = [
  { id:'what',     label:'What is Anaconda', icon:'🐍' },
  { id:'download', label:'Download',          icon:'⬇️' },
  { id:'install',  label:'Install — Windows', icon:'💻' },
  { id:'silent',   label:'Silent install',    icon:'⚙️' },
  { id:'navigator',label:'Anaconda Navigator',icon:'🧭' },
  { id:'jupyter',  label:'Jupyter Notebook',  icon:'📓' },
  { id:'first',    label:'First notebook',    icon:'🚀' },
]

export default function AnacondaSetupPage() {
  const navigate = useNavigate()
  const [active, setActive] = useState('what')
  const scrollTo = (id) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' }) }

  return (
    <div style={{ maxWidth:'100%', fontFamily:'var(--font-body)' }}>

      {/* HERO */}
      <div style={{ padding:'28px 1.5rem 24px', borderBottom:'0.5px solid var(--border)', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:280, fontFamily:'var(--font-mono)', fontSize:9, lineHeight:2, color:'var(--text)', opacity:.03, pointerEvents:'none', overflow:'hidden', padding:12 }}>
          {'conda install numpy pandas matplotlib scikit-learn jupyter notebook pip install tensorflow torch conda create -n aiml python=3.9 conda activate aiml jupyter lab'.repeat(6)}
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <button onClick={() => navigate('/learn')} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:C.ana, background:'transparent', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', marginBottom:16, padding:0 }}>← Back to Learn</button>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', background:C.anaL, color:C.anaD, border:`0.5px solid ${C.anaB}`, borderRadius:20, padding:'3px 13px', marginBottom:12 }}>
            <span style={{ width:6, height:6, background:C.ana, borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            Setup Guide · Prerequisites
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:10, color:'var(--text)' }}>
            Anaconda & <span style={{ color:C.ana }}>Jupyter</span> Setup
          </h1>
          <p style={{ fontSize:14, color:'var(--muted)', maxWidth:520, lineHeight:1.65, marginBottom:18 }}>
            Everything you need to set up your Python environment for AI and machine learning — Anaconda installation, Anaconda Navigator, and your first Jupyter Notebook.
          </p>
          <div style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {[['OS','Windows · macOS · Linux'],['Time','~15 minutes'],['Level','Beginner'],['One-time','Setup only']].map(([k,v]) => (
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

          {/* 1. WHAT IS ANACONDA */}
          <Section id="what" icon="🐍" title="What is Anaconda?">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:14 }}>
              Anaconda is an open-source distribution of Python and R designed to simplify <strong>package management</strong> and <strong>deployment</strong> for data science and machine learning.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:16 }}>
              {[
                { icon:'📦', title:'Centralises data tools', desc:'Bundles Python with 250+ data science packages out of the box — NumPy, Pandas, scikit-learn, Matplotlib all included.' },
                { icon:'🔧', title:'Eliminates manual setup', desc:'No need to install separate libraries one by one. Everything works together from day one.' },
                { icon:'🔗', title:'Automates dependencies', desc:'Solves "dependency hell" — conda tracks which library versions work together so updating one won\'t break another.' },
              ].map(f => (
                <div key={f.title} style={{ background:C.anaL, border:`0.5px solid ${C.anaB}`, borderRadius:'var(--rm)', padding:'12px 14px' }}>
                  <div style={{ fontSize:22, marginBottom:8 }}>{f.icon}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:C.anaD, marginBottom:5 }}>{f.title}</div>
                  <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.5 }}>{f.desc}</div>
                </div>
              ))}
            </div>
            <InfoCard>
              <strong>What you get with Anaconda:</strong> Python interpreter · Jupyter Notebook · JupyterLab · Spyder IDE · conda package manager · 250+ pre-installed packages including NumPy, Pandas, Matplotlib, scikit-learn, and more.
            </InfoCard>
          </Section>

          {/* 2. DOWNLOAD */}
          <Section id="download" icon="⬇️" title="Download Anaconda">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Download the Anaconda Distribution (Anaconda3) — always choose the <strong>Python 3.x, 64-bit</strong> installer for your OS.
            </p>

            <div style={{ background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', padding:16, marginBottom:16 }}>
              <div style={{ fontSize:12, fontWeight:600, color:'var(--muted)', fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:12 }}>Official download</div>
              <a href="https://www.anaconda.com/products/individual#windows" target="_blank" rel="noreferrer"
                style={{ display:'inline-flex', alignItems:'center', gap:8, background:C.ana, color:'#fff', textDecoration:'none', padding:'9px 18px', borderRadius:22, fontSize:13, fontWeight:600, fontFamily:'var(--font-body)' }}>
                ↗ anaconda.com/download
              </a>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:16 }}>
              {[
                { os:'Windows 🪟', file:'64-Bit Graphical Installer', size:'~466 MB', recommended:true },
                { os:'macOS 🍎',   file:'64-Bit Graphical Installer', size:'~442 MB', recommended:false },
                { os:'Linux 🐧',   file:'64-Bit (x86) Installer',     size:'~522 MB', recommended:false },
              ].map(d => (
                <div key={d.os} style={{ background: d.recommended ? C.anaL : 'var(--surface2)', border:`0.5px solid ${d.recommended ? C.anaB : 'var(--border)'}`, borderRadius:'var(--rm)', padding:'12px 14px' }}>
                  <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:4 }}>{d.os}</div>
                  <div style={{ fontSize:12, fontFamily:'var(--font-mono)', color:'var(--muted)', marginBottom:4 }}>{d.file}</div>
                  <div style={{ fontSize:11, color:'var(--muted)', marginBottom: d.recommended ? 6 : 0 }}>{d.size}</div>
                  {d.recommended && <span style={{ fontSize:10, fontFamily:'var(--font-mono)', background:C.ana, color:'#fff', borderRadius:20, padding:'1px 8px' }}>Recommended</span>}
                </div>
              ))}
            </div>

            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Or download via command line</div>
            <Cmd label="Command Prompt (Windows)" lang="cmd">{`curl https://repo.anaconda.com/archive/Anaconda3-2025.12-2-Windows-x86_64.exe --output .\\Anaconda3-2025.12-2-Windows-x86_64.exe`}</Cmd>
            <Cmd label="PowerShell (Windows)" lang="ps">{`Invoke-WebRequest -Uri "https://repo.anaconda.com/archive/Anaconda3-2025.12-2-Windows-x86_64.exe" -OutFile ".\\Anaconda3-2025.12-2-Windows-x86_64.exe"`}</Cmd>
          </Section>

          {/* 3. INSTALL */}
          <Section id="install" icon="💻" title="Install Anaconda — Windows (Graphical)">
            <InfoCard color={C.greenL} border={C.greenB}>
              The graphical installer is the easiest option — just run the <code style={{ fontFamily:'var(--font-mono)' }}>.exe</code> file and follow the on-screen prompts.
            </InfoCard>
            <Step num="1" title="Run the installer">
              Double-click the downloaded <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>Anaconda3-2025.xx-Windows-x86_64.exe</code> file. Click <strong>Next</strong> on the welcome screen.
            </Step>
            <Step num="2" title="Accept the license agreement">
              Read and click <strong>I Agree</strong> to continue.
            </Step>
            <Step num="3" title="Choose installation type">
              <div style={{ fontSize:13, color:'var(--muted)', marginBottom:8 }}>Select who can use Anaconda on this machine:</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {[
                  { opt:'Just Me', desc:'Installs for your user account only. Recommended for most users — no admin rights needed.', rec:true },
                  { opt:'All Users', desc:'Installs for everyone on the machine. Requires administrator rights.', rec:false },
                ].map(o => (
                  <div key={o.opt} style={{ background:o.rec?C.anaL:'var(--surface2)', border:`0.5px solid ${o.rec?C.anaB:'var(--border)'}`, borderRadius:'var(--rm)', padding:'10px 12px' }}>
                    <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:3 }}>{o.opt} {o.rec && '← recommended'}</div>
                    <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.4 }}>{o.desc}</div>
                  </div>
                ))}
              </div>
            </Step>
            <Step num="4" title="Choose install location">
              The default path is fine: <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>C:\Users\YourName\anaconda3</code>. Click <strong>Next</strong>.
            </Step>
            <Step num="5" title="Advanced options">
              <div style={{ fontSize:13, color:'var(--muted)', marginBottom:8 }}>Two checkboxes appear:</div>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <div style={{ background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'10px 12px', fontSize:13, color:'var(--text)' }}>
                  <code style={{ fontFamily:'var(--font-mono)', fontSize:12 }}>☐ Add Anaconda3 to my PATH environment variable</code>
                  <div style={{ fontSize:12, color:C.gold, marginTop:4 }}>⚠️ Leave unchecked (recommended) — use Anaconda Prompt instead</div>
                </div>
                <div style={{ background:C.anaL, border:`0.5px solid ${C.anaB}`, borderRadius:'var(--rm)', padding:'10px 12px', fontSize:13, color:'var(--text)' }}>
                  <code style={{ fontFamily:'var(--font-mono)', fontSize:12 }}>☑ Register Anaconda3 as my default Python</code>
                  <div style={{ fontSize:12, color:C.anaD, marginTop:4 }}>✓ Keep checked — makes Anaconda the system Python</div>
                </div>
              </div>
            </Step>
            <Step num="6" title="Install">
              Click <strong>Install</strong> — wait 5–10 minutes while ~500 packages are extracted. Then click <strong>Next → Finish</strong>.
            </Step>
          </Section>

          {/* 4. SILENT INSTALL */}
          <Section id="silent" icon="⚙️" title="Silent Install (Advanced)">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Run the installer silently using the <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>/S</code> flag — useful for IT departments or automated setups.
            </p>
            <Table
              headers={['Argument', 'Description', 'Default']}
              rows={[
                ['/InstallationType=[JustMe|AllUsers]', 'Who the installation is for',                        'JustMe'],
                ['/AddToPath=[0|1]',                     'Add conda to system PATH',                          '0 (no)'],
                ['/RegisterPython=[0|1]',                'Make Anaconda the default Python',                  '0 (no)'],
                ['/S',                                   'Silent mode — no GUI, no prompts',                  '—'],
                ['/D=<installation path>',               'Where to install. Must be last argument. No quotes.','—'],
              ]}
            />
            <Cmd label="Silent install example" lang="cmd">{`Anaconda3-2025.12-2-Windows-x86_64.exe /S /D=C:\\Users\\YourName\\anaconda3`}</Cmd>
            <InfoCard color={C.goldL} border={C.goldB}>
              ⚠️ <code style={{ fontFamily:'var(--font-mono)' }}>/D</code> must be the <strong>last argument</strong> and must <strong>not</strong> be wrapped in quotation marks.
            </InfoCard>
            <div style={{ fontSize:13, color:'var(--muted)', marginBottom:6 }}>For macOS / Linux silent install:</div>
            <a href="https://www.anaconda.com/docs/getting-started/advanced-install/silent-mode#macos%2Flinux" target="_blank" rel="noreferrer"
              style={{ fontSize:13, color:C.ana, fontFamily:'var(--font-mono)' }}>
              anaconda.com/docs/getting-started/advanced-install/silent-mode
            </a>
          </Section>

          {/* 5. NAVIGATOR */}
          <Section id="navigator" icon="🧭" title="Anaconda Navigator">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              After installation, open <strong>Anaconda Navigator</strong> from the Start menu. It's a graphical dashboard that launches all the tools included with Anaconda.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10, marginBottom:16 }}>
              {[
                { icon:'📓', name:'Jupyter Notebook', desc:'Classic browser-based notebook for writing and running Python cells. The main tool for AIML classes.' },
                { icon:'🧪', name:'JupyterLab',       desc:'Next-generation notebook interface with a full IDE-like layout. More powerful than classic Notebook.' },
                { icon:'🔬', name:'Spyder',           desc:'Scientific Python IDE — similar feel to MATLAB. Good for writing scripts.' },
                { icon:'💻', name:'VS Code',          desc:'Full code editor with Python extension. Best for larger projects beyond notebooks.' },
                { icon:'🖥️', name:'Anaconda Prompt',  desc:'Terminal pre-configured with conda. Use for installing packages: conda install pandas.' },
                { icon:'🤖', name:'Anaconda Toolbox', desc:'Access to Anaconda AI assistant and cloud features.' },
              ].map(t => (
                <div key={t.name} style={{ background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)', padding:'11px 13px', display:'flex', gap:10, alignItems:'flex-start' }}>
                  <div style={{ fontSize:20, flexShrink:0 }}>{t.icon}</div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', marginBottom:3 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.45 }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <InfoCard color={C.anaL} border={C.anaB}>
              <strong>For AIML classes:</strong> you only need <strong>Jupyter Notebook</strong>. Launch it from Anaconda Navigator by clicking the <strong>Launch</strong> button under "Notebook".
            </InfoCard>
          </Section>

          {/* 6. JUPYTER */}
          <Section id="jupyter" icon="📓" title="Jupyter Notebook">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              Jupyter Notebook opens in your browser at <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>http://localhost:8888</code>. It shows your file system — you can navigate to any folder and open <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>.ipynb</code> files.
            </p>
            <InfoCard>
              <strong>ipynb</strong> = IPython Notebook. Each file contains a mix of code cells (Python) and text cells (Markdown). This is the format all the AIML class notebooks are shared in.
            </InfoCard>

            <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:10 }}>Create a new notebook</div>
            <Step num="1" title="Open File menu">
              In Jupyter, click <strong>File → New → Notebook</strong> (or click the <strong>New</strong> button in the top-right of the file browser).
            </Step>
            <Step num="2" title="Select the kernel">
              When prompted, select <strong>Python (conda env:base)</strong> — this is Anaconda's Python with all packages included. Click <strong>Select</strong>.
            </Step>
            <Step num="3" title="You now have a blank notebook">
              You'll see an empty cell with <code style={{ fontFamily:'var(--font-mono)', background:'var(--surface2)', padding:'1px 5px', borderRadius:4 }}>[ ]:</code> on the left — this is a code cell ready for Python.
            </Step>

            <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:10, marginTop:20 }}>Key Jupyter controls</div>
            <Table
              headers={['Action', 'Shortcut', 'Description']}
              rows={[
                ['Run cell',          'Shift + Enter', 'Run the current cell and move to the next'],
                ['Run cell (stay)',   'Ctrl + Enter',  'Run the current cell, stay on it'],
                ['New cell below',    'B',             'Insert a new code cell below (in command mode)'],
                ['New cell above',    'A',             'Insert a new code cell above (in command mode)'],
                ['Delete cell',       'D D',           'Press D twice in command mode'],
                ['Command mode',      'Esc',           'Exit the cell editor — enables shortcut keys'],
                ['Edit mode',         'Enter',         'Click inside a cell to start typing'],
                ['Save notebook',     'Ctrl + S',      'Save current notebook'],
                ['Change to Markdown','M',             'Convert cell to text/Markdown (command mode)'],
                ['Change to Code',    'Y',             'Convert cell back to code (command mode)'],
              ]}
            />
          </Section>

          {/* 7. FIRST NOTEBOOK */}
          <Section id="first" icon="🚀" title="Your First Notebook">
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:12 }}>
              From the class notebook — type this into your first cell and press <strong>Shift + Enter</strong>:
            </p>
            <div style={{ background:'#0f1117', borderRadius:'var(--rm)', padding:'14px 16px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:1.75, color:'#e2e8f0', marginBottom:10 }}>
              <div style={{ color:'#94a3b8', fontSize:10, marginBottom:6 }}>In [1]:</div>
              <div style={{ color:'#6ee7b7' }}>print("welcome to the world of AIML")</div>
              <div style={{ height:'0.5px', background:'#2d3748', margin:'10px 0' }}/>
              <div style={{ color:'#94a3b8', fontSize:10, marginBottom:4 }}>Out [1]:</div>
              <div style={{ color:'#a5d6a7' }}>welcome to the world of AIML</div>
            </div>
            <InfoCard color={C.greenL} border={C.greenB}>
              🎉 If you see <strong>welcome to the world of AIML</strong> printed below the cell — your Python environment is set up correctly and you're ready for the AIML course!
            </InfoCard>

            <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:10, marginTop:20 }}>Common first steps in any notebook</div>
            <div style={{ background:'#0f1117', borderRadius:'var(--rm)', padding:'14px 16px', fontFamily:'var(--font-mono)', fontSize:12, lineHeight:2, color:'#e2e8f0', marginBottom:12 }}>
              <div style={{ color:'#94a3b8', fontSize:10, marginBottom:6 }}>Python · First cell checks</div>
              <div><span style={{ color:'#c084fc' }}>import</span> <span style={{ color:'#6ee7b7' }}>numpy</span> <span style={{ color:'#c084fc' }}>as</span> np   <span style={{ color:'#475569' }}># NumPy for arrays and maths</span></div>
              <div><span style={{ color:'#c084fc' }}>import</span> <span style={{ color:'#6ee7b7' }}>pandas</span> <span style={{ color:'#c084fc' }}>as</span> pd  <span style={{ color:'#475569' }}># Pandas for data tables</span></div>
              <div><span style={{ color:'#c084fc' }}>import</span> <span style={{ color:'#6ee7b7' }}>matplotlib.pyplot</span> <span style={{ color:'#c084fc' }}>as</span> plt  <span style={{ color:'#475569' }}># Matplotlib for charts</span></div>
              <div style={{ color:'#475569', marginTop:4 }}># If no errors → all packages installed correctly ✓</div>
            </div>

            <div style={{ background:C.anaL, border:`0.5px solid ${C.anaB}`, borderRadius:'var(--r)', padding:16, marginTop:8 }}>
              <div style={{ fontSize:13, fontWeight:600, color:C.anaD, marginBottom:10 }}>Ready to start learning Python?</div>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                <button onClick={() => navigate('/python-fundamentals-1')} style={{ background:C.ana, color:'#fff', border:'none', padding:'8px 18px', borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>Python Part 1 — Basics →</button>
                <button onClick={() => navigate('/learn')} style={{ background:'transparent', color:C.anaD, border:`0.5px solid ${C.anaB}`, padding:'8px 18px', borderRadius:22, fontSize:13, cursor:'pointer', fontFamily:'var(--font-body)' }}>Back to Learn</button>
              </div>
            </div>
          </Section>

        </main>

        {/* SIDEBAR */}
        <aside style={{ padding:'20px 1rem', position:'sticky', top:60, height:'fit-content' }}>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:12 }}>On this page</div>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => scrollTo(sec.id)} style={{ display:'flex', alignItems:'center', gap:8, width:'100%', textAlign:'left', padding:'6px 8px', marginBottom:2, borderRadius:'var(--rm)', border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:12, fontWeight:active===sec.id?600:400, background:active===sec.id?C.anaL:'transparent', color:active===sec.id?C.anaD:'var(--muted)', transition:'all .15s' }}>
              <span style={{ fontSize:13 }}>{sec.icon}</span>{sec.label}
            </button>
          ))}
          <div style={{ marginTop:20, padding:'12px', background:'var(--surface2)', border:'0.5px solid var(--border)', borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:'var(--text)', marginBottom:8 }}>Key shortcuts</div>
            {[['Shift+Enter','Run + move down'],['Ctrl+Enter','Run + stay'],['Esc','Command mode'],['B / A','Cell below/above'],['D D','Delete cell'],['M / Y','Markdown/Code']].map(([k,d]) => (
              <div key={k} style={{ marginBottom:6 }}>
                <code style={{ fontFamily:'var(--font-mono)', fontSize:10, background:C.anaL, color:C.anaD, padding:'1px 6px', borderRadius:4 }}>{k}</code>
                <div style={{ fontSize:10, color:'var(--muted)', marginTop:1 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:14, padding:'12px', background:C.anaL, border:`0.5px solid ${C.anaB}`, borderRadius:'var(--rm)' }}>
            <div style={{ fontSize:11, fontWeight:600, color:C.anaD, marginBottom:6 }}>Install a package</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.anaD, background:'rgba(255,255,255,0.5)', borderRadius:4, padding:'4px 8px', marginBottom:4 }}>conda install package</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:C.anaD, background:'rgba(255,255,255,0.5)', borderRadius:4, padding:'4px 8px' }}>pip install package</div>
            <div style={{ fontSize:10, color:'var(--muted)', marginTop:6 }}>Run in Anaconda Prompt</div>
          </div>
        </aside>
      </div>
    </div>
  )
}
