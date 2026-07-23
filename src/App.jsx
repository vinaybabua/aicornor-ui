// src/App.jsx — AICornor root component
import { useState, useCallback, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react'

import { auth0Config }     from './auth/auth0.config'
import ProtectedRoute      from './auth/ProtectedRoute'
import LoginPage           from './auth/LoginPage'
import CallbackPage        from './auth/CallbackPage'
import { setAuth0Client }  from './api/axiosClient'
import { fullLogout }      from './api/authService'
import { ToastProvider, useToast } from './hooks/useToast'
import { TRACK_META, LEVEL_META, FEATURED_COURSE, TRACKS, TRACK_COUNTS, AUTHORS, TAGS } from './data/content'
import { fetchPosts }      from './api/blogService'

import MLPage               from './pages/MLPage'
import LinearRegressionPage     from './pages/LinearRegressionPage'
import AnacondaSetupPage       from './pages/AnacondaSetupPage'
import PythonFundamentals1Page from './pages/PythonFundamentals1Page'
import PythonFundamentals2Page from './pages/PythonFundamentals2Page'
import PythonFundamentals3Page from './pages/PythonFundamentals3Page'
import PythonFundamentals4Page from './pages/PythonFundamentals4Page'
import PythonFundamentals5Page from './pages/PythonFundamentals5Page'
import PythonFundamentals6Page from './pages/PythonFundamentals6Page'
import PythonFundamentals7Page from './pages/PythonFundamentals7Page'

import styles from './App.module.css'

// ── Shared loading screen ─────────────────────────────────
function Loader({ message = 'Loading…' }) {
  return (
    <div style={{ position:'fixed', inset:0, background:'var(--bg)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:16, zIndex:9999 }}>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:28, fontWeight:800, letterSpacing:'-1px', color:'var(--text)' }}>
        AI<span style={{ color:'#7c5cfc' }}>Cornor</span>
      </div>
      <p style={{ fontSize:14, color:'var(--muted)' }}>{message}</p>
      <div style={{ display:'flex', gap:6 }}>
        {[0,1,2].map(i => (
          <span key={i} style={{ width:7, height:7, borderRadius:'50%', background:'#7c5cfc', display:'inline-block', animation:`bncAuth 1.2s ease-in-out ${i*0.2}s infinite` }}/>
        ))}
      </div>
      <style>{`@keyframes bncAuth{0%,80%,100%{transform:scale(0);opacity:.4}40%{transform:scale(1);opacity:1}}`}</style>
    </div>
  )
}

// ── User dropdown inside Navbar ───────────────────────────
function UserDropdown({ user, onLogout, isLoggingOut }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <div style={{ position:'relative', display:'flex', alignItems:'center', gap:8 }} ref={ref}>
      {/* Avatar pill */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{ display:'flex', alignItems:'center', gap:7, background:'var(--surface2)', border:'0.5px solid var(--border2)', borderRadius:22, padding:'5px 10px 5px 5px', cursor:'pointer', fontFamily:'var(--font-body)' }}
      >
        {user?.picture
          ? <img src={user.picture} alt={user.name} style={{ width:26, height:26, borderRadius:'50%', objectFit:'cover' }}/>
          : <div style={{ width:26, height:26, borderRadius:'50%', background:'var(--ai-l)', color:'var(--ai-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:600 }}>{(user?.name||'U').charAt(0)}</div>
        }
        <span style={{ fontSize:13, fontWeight:500, color:'var(--text)', maxWidth:90, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
          {user?.given_name || user?.name?.split(' ')[0] || 'Account'}
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color:'var(--muted)', transform:open?'rotate(180deg)':'rotate(0)', transition:'transform .18s' }}>
          <path d="M2 4l4 4 4-4"/>
        </svg>
      </button>

      {/* Always-visible Sign out button */}
      <button
        onClick={onLogout}
        disabled={isLoggingOut}
        style={{ display:'flex', alignItems:'center', gap:6, background:'#FAECE7', color:'#993C1D', border:'0.5px solid #F0997B', borderRadius:20, padding:'7px 14px', fontSize:13, fontWeight:600, fontFamily:'var(--font-body)', cursor:isLoggingOut?'not-allowed':'pointer', opacity:isLoggingOut?0.6:1 }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        {isLoggingOut ? 'Signing out…' : 'Sign out'}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div style={{ position:'absolute', top:'calc(100% + 8px)', right:0, width:220, background:'var(--surface)', border:'0.5px solid var(--border2)', borderRadius:'var(--r)', boxShadow:'0 8px 24px rgba(0,0,0,.12)', zIndex:300 }}>
          <div style={{ padding:'14px 16px', borderBottom:'0.5px solid var(--border)', display:'flex', alignItems:'center', gap:12 }}>
            {user?.picture
              ? <img src={user.picture} alt="" style={{ width:36, height:36, borderRadius:'50%', objectFit:'cover' }}/>
              : <div style={{ width:36, height:36, borderRadius:'50%', background:'var(--ai-l)', color:'var(--ai-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:600 }}>{(user?.name||'U').charAt(0)}</div>
            }
            <div style={{ minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.name}</div>
              <div style={{ fontSize:12, color:'var(--muted)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.email}</div>
            </div>
          </div>
          {[['Dashboard','/dashboard'],['Profile','/profile'],['Learning Paths','/paths']].map(([label, path]) => (
            <button key={path} onClick={() => { navigate(path); setOpen(false) }}
              style={{ display:'block', width:'100%', padding:'10px 16px', fontSize:13, fontWeight:500, fontFamily:'var(--font-body)', color:'var(--text)', background:'transparent', border:'none', cursor:'pointer', textAlign:'left' }}>
              {label}
            </button>
          ))}
          <div style={{ height:'0.5px', background:'var(--border)', margin:'2px 0' }}/>
          <button onClick={() => { setOpen(false); onLogout() }} disabled={isLoggingOut}
            style={{ display:'block', width:'100%', padding:'10px 16px', marginBottom:4, fontSize:13, fontWeight:500, fontFamily:'var(--font-body)', color:'#993C1D', background:'transparent', border:'none', cursor:'pointer', textAlign:'left' }}>
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}

// ── NavDropdown — hoverable pill with a panel of links ──────
function NavDropdown({ label, items }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <div ref={ref} style={{ position:'relative' }}>
      <button
        className={styles.pill}
        onClick={() => setOpen(o => !o)}
        style={{ display:'flex', alignItems:'center', gap:5 }}
      >
        {label}
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition:'transform .18s', color:'var(--muted)' }}>
          <path d="M2 4l4 4 4-4"/>
        </svg>
      </button>

      {open && (
        <div style={{ position:'absolute', top:'calc(100% + 8px)', left:0, width:260, background:'var(--surface)', border:'0.5px solid var(--border2)', borderRadius:'var(--r)', boxShadow:'0 8px 28px rgba(0,0,0,.12)', zIndex:300, overflow:'hidden' }}>
          {/* header */}
          <div style={{ padding:'10px 14px', borderBottom:'0.5px solid var(--border)', background:'var(--surface2)' }}>
            <div style={{ fontSize:10, fontFamily:'var(--font-mono)', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)' }}>
              {label} Track
            </div>
          </div>
          {/* items */}
          {items.map(item => (
            <button
              key={item.path}
              onClick={() => { navigate(item.path); setOpen(false) }}
              style={{ display:'block', width:'100%', textAlign:'left', padding:'10px 14px', background:'transparent', border:'none', borderBottom:'0.5px solid var(--border)', cursor:'pointer', fontFamily:'var(--font-body)' }}
            >
              <div style={{ fontSize:13, fontWeight:500, color:'var(--text)', marginBottom:2 }}>{item.label}</div>
              <div style={{ fontSize:11, color:'var(--muted)' }}>{item.desc}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Navbar ────────────────────────────────────────────────
function Navbar() {
  const { isAuthenticated, isLoading, user, loginWithRedirect, logout } = useAuth0()
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [mobileOpen, setMobileOpen]     = useState(false)

  const login = () => loginWithRedirect({ appState: { returnTo:'/dashboard' } })
  const handleLogout = async () => { setIsLoggingOut(true); await fullLogout(logout) }

  return (
    <nav className={styles.nav}>
      <button className={styles.brand} onClick={() => navigate('/')}>
        AI<span className={styles.brandAccent}>Cornor</span>
        <span className={styles.brandBeta}>beta</span>
      </button>

      <div className={styles.pills}>
        {[['Home','/'],['Learn','/learn'],['Blog','/blog'],['ML Track','/ml']].map(([l,p]) => (
          <button key={p} className={styles.pill} onClick={() => navigate(p)}>{l}</button>
        ))}
        <NavDropdown label="Python" items={[
          { label:'Setup — Anaconda & Jupyter', desc:'Install Python environment & Jupyter', path:'/anaconda-setup' },
          { label:'Part 1 — Basics',            desc:'Variables, operators, loops, functions', path:'/python-fundamentals-1' },
          { label:'Part 2 — Lists & Strings', desc:'Lists, strings, NLP essentials',        path:'/python-fundamentals-2' },
          { label:'Part 3 — Data Structures', desc:'Tuples, dicts, sets, lambda, files',    path:'/python-fundamentals-3' },
          { label:'Part 4 — NumPy',           desc:'Arrays, matrices, stats, random',       path:'/python-fundamentals-4' },
          { label:'Part 5 — NumPy Random',    desc:'NumPy Random Library',    path:'/python-fundamentals-5' },
          { label:'Part 6 — Pandas Essentials1',           desc:'Pandas Essentials1',       path:'/python-fundamentals-6' },
          { label:'Part 7 — Pandas Essentials2',           desc:'Pandas Essentials2',       path:'/python-fundamentals-7' },		  
        ]}/>
        {isAuthenticated && (
          <button className={styles.pill} onClick={() => navigate('/dashboard')}>Dashboard</button>
        )}
      </div>

      <div className={styles.right}>
        {isLoading ? (
          <div className={styles.loadingPill}/>
        ) : isAuthenticated ? (
          <UserDropdown user={user} onLogout={handleLogout} isLoggingOut={isLoggingOut}/>
        ) : (
          <>
            <button className={styles.signIn} onClick={login}>Sign in</button>
            <button className={styles.cta}    onClick={login}>Start free →</button>
          </>
        )}
      </div>

      <button className={styles.hamburger} onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
        <span/><span/><span/>
      </button>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {[['Home','/'],['Learn','/learn'],['Blog','/blog'],['ML Track','/ml']].map(([l,p]) => (
            <button key={p} className={styles.mobileItem} onClick={() => { navigate(p); setMobileOpen(false) }}>{l}</button>
          ))}
          {isAuthenticated ? (
            <>
              <button className={styles.mobileItem} onClick={() => { navigate('/dashboard'); setMobileOpen(false) }}>Dashboard</button>
              <button className={styles.mobileItem} style={{ color:'#993C1D', fontWeight:600 }} onClick={() => { setMobileOpen(false); handleLogout() }}>Sign out</button>
            </>
          ) : (
            <button className={styles.mobileCta} onClick={login}>Sign in →</button>
          )}
        </div>
      )}
    </nav>
  )
}

// ── Section label ─────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <div style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'.08em', color:'var(--muted)', marginBottom:16, display:'flex', alignItems:'center', gap:10 }}>
      {children}
      <span style={{ flex:1, height:'0.5px', background:'var(--border)', display:'block' }}/>
    </div>
  )
}

// ── Track strip ───────────────────────────────────────────
function TrackStrip({ activeTrack, onTrackChange }) {
  return (
    <div style={{ display:'flex', gap:6, padding:'14px 1.5rem', background:'var(--surface2)', borderBottom:'0.5px solid var(--border)', overflowX:'auto', scrollbarWidth:'none' }}>
      {TRACKS.map(t => (
        <button key={t.id} onClick={() => onTrackChange(t.id)}
          style={{ display:'flex', alignItems:'center', gap:7, padding:'7px 16px', borderRadius:22, fontSize:13, fontWeight:500, fontFamily:'var(--font-body)', cursor:'pointer', whiteSpace:'nowrap', flexShrink:0, border:`0.5px solid ${activeTrack===t.id?'transparent':'var(--border2)'}`, background:activeTrack===t.id?`var(--${t.id==='all'?'surface':t.id+'-l'})`:'var(--surface)', color:'var(--text)', transition:'all .15s' }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:t.dot, flexShrink:0 }}/>
          {t.label}
        </button>
      ))}
    </div>
  )
}

// ── Blog section ──────────────────────────────────────────
function BlogSection({ track }) {
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchPosts(track)
      .then(d  => { if (!cancelled) setPosts(d) })
      .catch(e => { if (!cancelled) setError(e.message) })
      .finally(()=> { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [track])

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
      {[1,2].map(i => <div key={i} style={{ height:80, borderRadius:'var(--r)', background:'linear-gradient(90deg,var(--surface2) 25%,var(--surface) 50%,var(--surface2) 75%)', backgroundSize:'200% 100%', animation:'shimmer 1.4s infinite' }}/>)}
    </div>
  )
  if (error) return <div style={{ padding:40, textAlign:'center', color:'var(--muted)', fontSize:13 }}>Could not load posts — check Spring Boot is running</div>
  if (posts.length === 0) return <div style={{ padding:40, textAlign:'center', color:'var(--muted)', fontSize:13 }}>No blog posts yet. DataSeeder will add them on first startup.</div>

  const cards = posts.filter(p => p.size === 'card')
  const wides = posts.filter(p => p.size === 'wide')

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
      {wides.slice(0,1).map(p => {
        const tm = TRACK_META[p.track] || TRACK_META.ai
        return (
          <div key={p.id} onClick={() => navigate('/blog')} style={{ display:'flex', background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' }}>
            <div style={{ width:72, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, background:tm.bg, borderRight:'0.5px solid var(--border)' }}>{p.icon||'📝'}</div>
            <div style={{ padding:14, flex:1 }}>
              <div style={{ fontSize:10, fontFamily:'var(--font-mono)', color:tm.color, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 }}>{p.category}</div>
              <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:4, lineHeight:1.3 }}>{p.title}</div>
              {p.excerpt && <div style={{ fontSize:12, color:'var(--muted)', marginBottom:6, lineHeight:1.5 }}>{p.excerpt}</div>}
              <div style={{ fontSize:11, color:'var(--muted)' }}>{p.author} · {p.readTime}</div>
            </div>
          </div>
        )
      })}
      {cards.length > 0 && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
          {cards.slice(0,2).map(p => {
            const tm = TRACK_META[p.track] || TRACK_META.ai
            return (
              <div key={p.id} onClick={() => navigate('/blog')} style={{ background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' }}>
                <div style={{ height:72, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, background:tm.bg, borderBottom:'0.5px solid var(--border)' }}>{p.icon||'📝'}</div>
                <div style={{ padding:12 }}>
                  <div style={{ fontSize:10, fontFamily:'var(--font-mono)', color:tm.color, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 }}>{p.category}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', lineHeight:1.3, marginBottom:4 }}>{p.title}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>{p.author} · {p.readTime}</div>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {wides.slice(1,2).map(p => {
        const tm = TRACK_META[p.track] || TRACK_META.ai
        return (
          <div key={p.id} onClick={() => navigate('/blog')} style={{ display:'flex', background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', overflow:'hidden', cursor:'pointer' }}>
            <div style={{ width:72, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, background:tm.bg, borderRight:'0.5px solid var(--border)' }}>{p.icon||'📝'}</div>
            <div style={{ padding:14, flex:1 }}>
              <div style={{ fontSize:10, fontFamily:'var(--font-mono)', color:tm.color, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 }}>{p.category}</div>
              <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:4, lineHeight:1.3 }}>{p.title}</div>
              {p.excerpt && <div style={{ fontSize:12, color:'var(--muted)', marginBottom:6 }}>{p.excerpt}</div>}
              <div style={{ fontSize:11, color:'var(--muted)' }}>{p.author} · {p.readTime}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Sidebar ───────────────────────────────────────────────
function Sidebar({ onTrackChange }) {
  const navigate = useNavigate()
  const toast    = useToast()
  const [topPosts, setTopPosts] = useState([])

  useEffect(() => {
    fetchPosts().then(p => setTopPosts([...p].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5))).catch(()=>{})
  }, [])

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sbBlock}>
        <div className={styles.sbTitle}>Tracks</div>
        {Object.entries(TRACK_META).map(([id, tm]) => (
          <div key={id} className={styles.trackRow} onClick={() => onTrackChange(id)}>
            <span style={{ width:8, height:8, borderRadius:'50%', background:tm.color, flexShrink:0 }}/>
            <span style={{ fontSize:13, fontWeight:500, flex:1, color:'var(--text)' }}>{tm.label}</span>
            <span style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-mono)' }}>{TRACK_COUNTS[id]}</span>
          </div>
        ))}
      </div>
      <div className={styles.sbBlock}>
        <div className={styles.sbTitle}>Top reads</div>
        {topPosts.length === 0 && <div style={{ fontSize:12, color:'var(--muted)' }}>Loading…</div>}
        {topPosts.map((p, i) => (
          <div key={p.id} className={styles.readRow} onClick={() => navigate('/blog')}>
            <span style={{ fontSize:18, fontFamily:'var(--font-display)', fontWeight:800, color:'var(--border2)', minWidth:20 }}>{i+1}</span>
            <div>
              <div style={{ fontSize:12, fontWeight:500, color:'var(--text)', lineHeight:1.35 }}>{p.title}</div>
              <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{((p.views||0)/1000).toFixed(1)}k reads</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.sbBlock}>
        <div className={styles.sbTitle}>Authors</div>
        {AUTHORS.map(a => {
          const tm = TRACK_META[a.track]
          return (
            <div key={a.initials} className={styles.authorRow}>
              <div style={{ width:32, height:32, borderRadius:'50%', background:tm.bg, color:tm.text, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:600, flexShrink:0 }}>{a.initials}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:500, color:'var(--text)' }}>{a.name}</div>
                <div style={{ fontSize:11, color:'var(--muted)' }}>{a.spec}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div className={styles.sbBlock}>
        <div className={styles.sbTitle}>Popular tags</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
          {TAGS.map(tag => (
            <span key={tag} onClick={() => toast(`Filtered: ${tag}`)} style={{ fontSize:11, fontFamily:'var(--font-mono)', padding:'4px 10px', borderRadius:20, background:'var(--surface2)', color:'var(--muted)', border:'0.5px solid var(--border)', cursor:'pointer' }}>{tag}</span>
          ))}
        </div>
      </div>
      <div style={{ background:'var(--ai-l)', border:'0.5px solid var(--ai-m)', borderRadius:'var(--r)', padding:16 }}>
        <div style={{ fontSize:14, fontWeight:600, color:'var(--ai-d)', marginBottom:6 }}>🤖 AI Tutor</div>
        <div style={{ fontSize:12, color:'var(--muted)', marginBottom:12, lineHeight:1.5 }}>Get plain-English explanations for any curriculum concept.</div>
        <button onClick={() => toast('AI Tutor coming soon!')} style={{ width:'100%', background:'var(--ai)', color:'#fff', border:'none', padding:9, borderRadius:22, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-body)' }}>Ask AI tutor →</button>
      </div>
    </aside>
  )
}

// ── Featured course ───────────────────────────────────────
function FeaturedCourse() {
  const navigate = useNavigate()
  const c  = FEATURED_COURSE
  const tm = TRACK_META[c.track]
  return (
    <div onClick={() => navigate('/learn')} style={{ background:'var(--surface)', border:'0.5px solid var(--border2)', borderRadius:'var(--r)', overflow:'hidden', marginBottom:24, cursor:'pointer' }}>
      <div style={{ height:140, background:'var(--surface2)', display:'flex', alignItems:'flex-end', padding:20, position:'relative', borderBottom:'0.5px solid var(--border)' }}>
        <div style={{ position:'absolute', left:0, top:0, bottom:0, width:4, background:tm.color }}/>
        <div style={{ display:'flex', gap:16, alignItems:'center', zIndex:1 }}>
          <div style={{ width:68, height:68, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:30, background:tm.bg, border:'0.5px solid var(--border2)', flexShrink:0 }}>{c.icon}</div>
          <div>
            <span style={{ fontSize:10, fontFamily:'var(--font-mono)', padding:'2px 10px', borderRadius:20, background:tm.bg, color:tm.text, border:`0.5px solid ${tm.border}`, display:'inline-block', marginBottom:5 }}>{c.trackLabel}</span>
            <div style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)', lineHeight:1.2 }}>{c.title}</div>
            <div style={{ fontSize:12, color:'var(--muted)', fontFamily:'var(--font-mono)', marginTop:3 }}>{c.subtitle}</div>
          </div>
        </div>
      </div>
      <div style={{ padding:'18px 20px' }}>
        <p style={{ fontSize:13, color:'var(--muted)', lineHeight:1.65, marginBottom:14 }}>{c.desc}</p>
        <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:16 }}>
          {c.pills.map(p => <span key={p} style={{ fontSize:11, fontFamily:'var(--font-mono)', padding:'2px 9px', borderRadius:20, background:'var(--surface2)', color:'var(--muted)', border:'0.5px solid var(--border)' }}>{p}</span>)}
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:12, color:'var(--muted)', whiteSpace:'nowrap' }}>{c.progress}% complete</span>
          <div style={{ flex:1, height:3, background:'var(--border2)', borderRadius:3, overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${c.progress}%`, background:tm.color, borderRadius:3 }}/>
          </div>
          <span style={{ fontSize:13, fontWeight:600, color:tm.color, whiteSpace:'nowrap' }}>Continue →</span>
        </div>
      </div>
    </div>
  )
}

// ── Pages ─────────────────────────────────────────────────
function HomePage() {
  const [activeTrack, setActiveTrack] = useState('all')
  const navigate = useNavigate()
  return (
    <>
      {/* Hero */}
      <div style={{ padding:'56px 1.5rem 48px', background:'var(--surface)', borderBottom:'0.5px solid var(--border)', position:'relative', overflow:'hidden' }}>
        <div style={{ maxWidth:620, position:'relative', zIndex:1 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11, fontFamily:'var(--font-mono)', letterSpacing:'.06em', color:'var(--ai)', background:'var(--ai-l)', padding:'4px 13px', borderRadius:20, marginBottom:20, border:'0.5px solid var(--ai-m)' }}>
            <span style={{ width:6, height:6, background:'var(--ml)', borderRadius:'50%', animation:'pulse 2s infinite' }}/>
            6 tracks · 240+ modules · Updated weekly
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(32px,5vw,52px)', fontWeight:800, lineHeight:1.04, letterSpacing:'-2px', marginBottom:18, color:'var(--text)' }}>
            Learn <em style={{ fontStyle:'normal', color:'var(--ai)' }}>AI & Cloud</em><br/>the right way
          </h1>
          <p style={{ fontSize:15, color:'var(--muted)', maxWidth:480, lineHeight:1.68, marginBottom:28 }}>
            Structured training material for AI, machine learning, cloud infrastructure, and data engineering — with expert blog posts baked in.
          </p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:36 }}>
            <button onClick={() => navigate('/dashboard')} style={{ background:'var(--text)', color:'var(--surface)', border:'none', padding:'11px 24px', borderRadius:22, fontSize:14, fontWeight:600, fontFamily:'var(--font-body)', cursor:'pointer' }}>Start free →</button>
            <button onClick={() => navigate('/learn')} style={{ background:'transparent', color:'var(--text)', border:'0.5px solid var(--border2)', padding:'11px 24px', borderRadius:22, fontSize:14, fontWeight:500, fontFamily:'var(--font-body)', cursor:'pointer' }}>Browse courses</button>
          </div>
          <div style={{ display:'flex', gap:32, paddingTop:24, borderTop:'0.5px solid var(--border)', flexWrap:'wrap' }}>
            {[['240+','Modules'],['18k','Learners'],['6','Tracks'],['94%','Completion']].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800, letterSpacing:'-1px', color:'var(--text)', lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TrackStrip activeTrack={activeTrack} onTrackChange={setActiveTrack}/>
      <div className={styles.mainLayout}>
        <main className={styles.feed}>
          <SectionLabel>Featured course</SectionLabel>
          <FeaturedCourse/>
          <SectionLabel>Latest from the blog</SectionLabel>
          <BlogSection track={activeTrack === 'all' ? undefined : activeTrack}/>
        </main>
        <Sidebar onTrackChange={setActiveTrack}/>
      </div>
    </>
  )
}

function PythonTrackCard() {
  const navigate  = useNavigate()
  const [open, setOpen] = useState(true)
  const [hoveredNum, setHoveredNum] = useState(null)

  const PARTS = [
    { num:'00', title:'Anaconda & Jupyter Setup', desc:'Install Anaconda, open Anaconda Navigator, create your first Jupyter Notebook, and run your first Python cell.', path:'/anaconda-setup', tags:['Anaconda','Jupyter','Setup','Installation'] },
    { num:'01', title:'Python Basics',        desc:'Variables, data types, operators, type casting, user input, conditionals, loops, functions', path:'/python-fundamentals-1', tags:['Variables','Loops','Functions','Operators'] },
    { num:'02', title:'Lists & Strings',      desc:'While loops, lists, list comprehension, string manipulation and NLP-focused text exercises',  path:'/python-fundamentals-2', tags:['Lists','Strings','NLP','Comprehension'] },
    { num:'03', title:'Data Structures',      desc:'Tuples, dictionaries, sets, advanced functions, lambda functions, and file handling',             path:'/python-fundamentals-3', tags:['Tuple','Dict','Set','Lambda','Files'] },
    { num:'04', title:'NumPy for AI/ML',      desc:'1D/2D/3D arrays, matrix operations, statistics, reshape, arange, special matrices, random',       path:'/python-fundamentals-4', tags:['NumPy','Arrays','Matrices','Stats'] },
    { num:'05', title:'NumPy Random & Pandas Basics', desc:'NumPy random lib,Array shortcuts,Series vs DataFrame',  path:'/python-fundamentals-5', tags:['NumPy', 'random lib','Array shortcuts','Series vs DataFrame'] },
    { num:'06', title:'Pandas Essentials - Part 1',  desc:'DataFrame basics, Data extraction,Preprocessing steps,Imputation,Time-series fill,Full workflow',  path:'/python-fundamentals-6', tags:['DataFrame basics', 'Data extraction','Preprocessing steps','Imputation','Time-series fill','Full workflow'] },
    { num:'07', title:'Pandas Essentials — Part 2',  desc:'DataFrame recap,Preprocessing steps,Label encoding,One-hot encoding,Splitting & scaling',  path:'/python-fundamentals-7', tags:['DataFrame recap','Preprocessing steps','Label encoding','One-hot encoding','Splitting & scaling'] },
  ]

  const done  = PARTS.filter(p => ['00','01','02','03','04'].includes(p.num)).length
  const total = PARTS.length
  const pct   = Math.round((done / total) * 100)

  return (
    <div style={{ background:'var(--surface)', border:'0.5px solid var(--border2)', borderRadius:'var(--r)', overflow:'hidden', marginBottom:24 }}>

      {/* ── HEADER — click to collapse/expand ── */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{ padding:'14px 20px', background:'#E8F0F7', borderBottom: open ? '0.5px solid #a8c8e8' : 'none', display:'flex', alignItems:'center', gap:12, cursor:'pointer', userSelect:'none' }}
      >
        <div style={{ width:36, height:36, borderRadius:10, background:'#3776AB', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>🐍</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:10, fontFamily:'var(--font-mono)', fontWeight:600, textTransform:'uppercase', letterSpacing:'.08em', color:'#1a4a6b', marginBottom:2 }}>Python Track · {total} modules</div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, letterSpacing:'-.4px', color:'var(--text)', lineHeight:1.2 }}>Python Fundamentals for AI & ML</div>
        </div>
        {/* progress pill */}
        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:6, background:'#E1F5EE', border:'0.5px solid #9FE1CB', borderRadius:20, padding:'3px 10px' }}>
            <div style={{ width:48, height:4, background:'#c8eed9', borderRadius:4, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${pct}%`, background:'#1d9e75', borderRadius:4, transition:'width .4s' }}/>
            </div>
            <span style={{ fontSize:10, fontFamily:'var(--font-mono)', color:'#085041', fontWeight:600 }}>{done}/{total}</span>
          </div>
          <span style={{ fontSize:10, fontFamily:'var(--font-mono)', padding:'2px 10px', borderRadius:20, background:'rgba(255,255,255,.6)', color:'#1a4a6b', border:'0.5px solid #a8c8e8' }}>Beginner</span>
          {/* chevron */}
          <div style={{ width:24, height:24, borderRadius:6, background:'rgba(255,255,255,.5)', border:'0.5px solid #a8c8e8', display:'flex', alignItems:'center', justifyContent:'center', transition:'background .15s' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#1a4a6b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition:'transform .25s' }}>
              <path d="M2 4l4 4 4-4"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ── ROWS — animated collapse ── */}
      <div style={{ maxHeight: open ? `${PARTS.length * 120}px` : '0px', overflow:'hidden', transition:'max-height .3s ease' }}>
        {PARTS.map((p, i) => (
          <div
            key={p.num}
            onClick={() => navigate(p.path)}
            onMouseEnter={() => setHoveredNum(p.num)}
            onMouseLeave={() => setHoveredNum(null)}
            style={{
              padding:'13px 20px',
              borderBottom: i < PARTS.length-1 ? '0.5px solid var(--border)' : 'none',
              cursor:'pointer',
              display:'flex',
              gap:14,
              alignItems:'flex-start',
              background: hoveredNum===p.num ? 'var(--surface2)' : 'transparent',
              transition:'background .15s',
            }}
          >
            {/* number badge */}
            <div style={{ width:28, height:28, borderRadius:8, background: ['00','01','02','03','04'].includes(p.num) ? '#E1F5EE' : '#E8F0F7', border:`0.5px solid ${ ['00','01','02','03','04'].includes(p.num) ? '#9FE1CB' : '#a8c8e8' }`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-mono)', fontSize:11, fontWeight:700, color: ['00','01','02','03','04'].includes(p.num) ? '#1d9e75' : '#1a4a6b', flexShrink:0, position:'relative' }}>
              {['00','01','02','03','04'].includes(p.num)
                ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#1d9e75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l3 3 5-5"/></svg>
                : p.num
              }
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom: p.desc ? 3 : 0 }}>{p.title}</div>
              {p.desc && <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.5, marginBottom: p.tags.length ? 7 : 0 }}>{p.desc}</div>}
              {p.tags.length > 0 && (
                <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>
                  {p.tags.map(t => <span key={t} style={{ fontSize:10, fontFamily:'var(--font-mono)', padding:'2px 8px', borderRadius:20, background:'var(--surface2)', color:'var(--muted)', border:'0.5px solid var(--border)' }}>{t}</span>)}
                </div>
              )}
            </div>
            {/* arrow */}
            <div style={{ fontSize:14, color: hoveredNum===p.num ? '#3776AB' : 'var(--muted)', flexShrink:0, marginTop:4, transition:'color .15s, transform .15s', transform: hoveredNum===p.num ? 'translateX(3px)' : 'translateX(0)' }}>→</div>
          </div>
        ))}
      </div>

      {/* ── COLLAPSED summary bar ── */}
      {!open && (
        <div style={{ padding:'10px 20px', background:'var(--surface2)', borderTop:'0.5px solid var(--border)', display:'flex', gap:8, alignItems:'center', cursor:'pointer' }} onClick={() => setOpen(true)}>
          <span style={{ fontSize:12, color:'var(--muted)' }}>
            {PARTS.slice(0,4).map(p => p.title).join(' · ')} · and {PARTS.length - 4} more
          </span>
          <span style={{ fontSize:11, color:'#3776AB', marginLeft:'auto', fontWeight:500 }}>Show all ↓</span>
        </div>
      )}
    </div>
  )
}

function LearnPage() {
  const [activeTrack, setActiveTrack] = useState('all')
  return (
    <>
      <TrackStrip activeTrack={activeTrack} onTrackChange={setActiveTrack}/>
      <div className={styles.mainLayout}>
        <main className={styles.feed}>
          <div style={{ padding:'20px 0 8px' }}>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:800, letterSpacing:'-1px', color:'var(--text)', marginBottom:6 }}>All Courses</h2>
            <p style={{ fontSize:14, color:'var(--muted)' }}>Structured training across AI, ML, Cloud, and MLOps.</p>
          </div>
          <SectionLabel>Python fundamentals</SectionLabel>
          <PythonTrackCard/>
          <SectionLabel>Featured course</SectionLabel>
          <FeaturedCourse/>
          <SectionLabel>Latest from the blog</SectionLabel>
          <BlogSection track={activeTrack === 'all' ? undefined : activeTrack}/>
        </main>
        <Sidebar onTrackChange={setActiveTrack}/>
      </div>
    </>
  )
}

function BlogPage() {
  return (
    <div className={styles.mainLayout}>
      <main className={styles.feed}>
        <div style={{ padding:'20px 0 8px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:800, letterSpacing:'-1px', color:'var(--text)', marginBottom:6 }}>Engineering Blog</h2>
          <p style={{ fontSize:14, color:'var(--muted)' }}>Deep dives, tutorials, and lessons from the field.</p>
        </div>
        <BlogSection/>
      </main>
      <Sidebar onTrackChange={() => {}}/>
    </div>
  )
}

function DashboardPage() {
  const { user, logout } = useAuth0()
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const handleLogout = async () => { setIsLoggingOut(true); await fullLogout(logout) }

  return (
    <div className={styles.mainLayout}>
      <main className={styles.feed}>
        <div style={{ padding:'20px 0 8px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:800, letterSpacing:'-1px', color:'var(--text)', marginBottom:6 }}>
            Welcome back, {user?.given_name || user?.name || 'Learner'} 👋
          </h2>
          <p style={{ fontSize:14, color:'var(--muted)' }}>Your enrolled courses and learning progress.</p>
        </div>

        {/* Profile card */}
        <div style={{ background:'var(--surface)', border:'0.5px solid var(--border2)', borderRadius:'var(--r)', padding:24, marginBottom:16 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            <div style={{ display:'flex', alignItems:'center', gap:16 }}>
              {user?.picture
                ? <img src={user.picture} alt="" style={{ width:56, height:56, borderRadius:'50%', border:'2px solid var(--ai-m)', objectFit:'cover' }}/>
                : <div style={{ width:56, height:56, borderRadius:'50%', background:'var(--ai-l)', color:'var(--ai-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, fontWeight:700 }}>{(user?.name||'U').charAt(0)}</div>
              }
              <div>
                <div style={{ fontWeight:600, fontSize:16, color:'var(--text)' }}>{user?.name}</div>
                <div style={{ fontSize:13, color:'var(--muted)', marginTop:2 }}>{user?.email}</div>
                <span style={{ display:'inline-block', marginTop:6, fontSize:10, fontFamily:'var(--font-mono)', padding:'2px 10px', borderRadius:20, background:'var(--ai-l)', color:'var(--ai-d)', border:'0.5px solid var(--ai-m)' }}>Learner</span>
              </div>
            </div>
            <button onClick={handleLogout} disabled={isLoggingOut}
              style={{ display:'flex', alignItems:'center', gap:8, background:isLoggingOut?'var(--surface2)':'#FAECE7', color:isLoggingOut?'var(--muted)':'#993C1D', border:'0.5px solid #F0997B', borderRadius:22, padding:'8px 18px', fontSize:13, fontWeight:600, fontFamily:'var(--font-body)', cursor:isLoggingOut?'not-allowed':'pointer' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              {isLoggingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))', gap:12, marginBottom:20 }}>
          {[['Enrolled','0'],['Completed','0'],['Day streak','1'],['Hours','0h']].map(([l,v]) => (
            <div key={l} style={{ background:'var(--surface2)', borderRadius:'var(--rm)', padding:'14px 16px' }}>
              <div style={{ fontSize:12, color:'var(--muted)', marginBottom:4 }}>{l}</div>
              <div style={{ fontSize:24, fontWeight:700, fontFamily:'var(--font-display)', color:'var(--text)' }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ background:'var(--surface)', border:'0.5px solid var(--border)', borderRadius:'var(--r)', padding:40, textAlign:'center', color:'var(--muted)', fontSize:14 }}>
          🎉 Successfully authenticated via Auth0!<br/><br/>
          Connect <code style={{ fontSize:12, background:'var(--surface2)', padding:'2px 6px', borderRadius:4 }}>/api/dashboard</code> to load real enrolled courses.
        </div>
      </main>
      <Sidebar onTrackChange={() => {}}/>
    </div>
  )
}

function PathsPage() {
  return (
    <div className={styles.placeholder}>
      <div className={styles.phIcon}>🗺️</div>
      <h2 className={styles.phTitle}>Learning Paths</h2>
      <p className={styles.phDesc}>Structured journeys from beginner to expert — coming soon.</p>
    </div>
  )
}

// ── AppInner — mounts after Auth0 is ready ────────────────
function AppInner() {
  const { getAccessTokenSilently, logout, isLoading } = useAuth0()

  useEffect(() => {
    setAuth0Client({ getAccessTokenSilently, logout })
  }, [getAccessTokenSilently, logout])

  // Show branded loader while Auth0 SDK initialises — prevents ALL blank flashes
  if (isLoading) return <Loader message="Starting up…"/>

  return (
    <div className={styles.appShell}>
      <Navbar/>
      <div className={styles.pageContent}>
        <Routes>
          <Route path="/"                     element={<HomePage/>}/>
          <Route path="/learn"                element={<LearnPage/>}/>
          <Route path="/blog"                 element={<BlogPage/>}/>
          <Route path="/ml"                   element={<MLPage/>}/>
          <Route path="/ml/linear-regression" element={<LinearRegressionPage/>}/>
          <Route path="/anaconda-setup" element={<AnacondaSetupPage/>}/>
          <Route path="/python-fundamentals-1" element={<PythonFundamentals1Page/>}/>
          <Route path="/python-fundamentals-2" element={<PythonFundamentals2Page/>}/>
          <Route path="/python-fundamentals-3" element={<PythonFundamentals3Page/>}/>
          <Route path="/python-fundamentals-4" element={<PythonFundamentals4Page/>}/>
          <Route path="/python-fundamentals-5" element={<PythonFundamentals5Page/>}/>
          <Route path="/python-fundamentals-6" element={<PythonFundamentals6Page/>}/>
	  <Route path="/python-fundamentals-7" element={<PythonFundamentals7Page/>}/>
          <Route path="/login"                element={<LoginPage/>}/>
          <Route path="/login/callback"       element={<CallbackPage/>}/>
          <Route path="/dashboard"  element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
          <Route path="/paths"      element={<ProtectedRoute><PathsPage/></ProtectedRoute>}/>
          <Route path="/profile"    element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
        </Routes>
      </div>
      <footer style={{ background:'var(--surface)', borderTop:'0.5px solid var(--border2)', padding:'24px 1.5rem', textAlign:'center', fontSize:12, color:'var(--muted)' }}>
        © 2026 AICornor · React 18 + Spring Boot 3 + Auth0
      </footer>
    </div>
  )
}

// ── Auth0Wrapper — inside BrowserRouter so useNavigate works ──
function Auth0Wrapper({ children }) {
  const navigate = useNavigate()
  const onRedirectCallback = useCallback((appState) => {
    navigate(appState?.returnTo || '/dashboard', { replace: true })
  }, [navigate])

  return (
    <Auth0Provider
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
      authorizationParams={auth0Config.authorizationParams}
      cacheLocation={auth0Config.cacheLocation}
      useRefreshTokens={auth0Config.useRefreshTokens}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  )
}

// ── Root ──────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <Auth0Wrapper>
        <ToastProvider>
          <AppInner/>
        </ToastProvider>
      </Auth0Wrapper>
    </BrowserRouter>
  )
}
