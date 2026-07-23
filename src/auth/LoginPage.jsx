// src/auth/LoginPage.jsx
// Immediately redirects to Auth0 login.
// Shows a brief branded screen while the redirect is happening —
// never a blank page.

import { useEffect } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0()
  const location = useLocation()
  const navigate  = useNavigate()

  // Where to go after login
  const returnTo = location.state?.from?.pathname || '/dashboard'

  useEffect(() => {
    // If already logged in, go straight to destination
    if (!isLoading && isAuthenticated) {
      navigate(returnTo, { replace: true })
      return
    }
    // Not logged in — trigger Auth0 redirect immediately
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect({ appState: { returnTo } })
    }
  }, [isLoading, isAuthenticated])

  // Show branded screen while redirect is happening — never blank
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      gap: 16,
    }}>
      <div style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 28,
        fontWeight: 800,
        letterSpacing: '-1px',
        color: 'var(--text)',
      }}>
        AI<span style={{ color: '#7c5cfc' }}>Cornor</span>
      </div>
      <p style={{ fontSize: 14, color: 'var(--muted)' }}>
        Redirecting to login…
      </p>
      <div style={{ display: 'flex', gap: 6 }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#7c5cfc', display: 'inline-block',
            animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}/>
        ))}
      </div>
      <style>{`@keyframes bounce{0%,80%,100%{transform:scale(0);opacity:.4}40%{transform:scale(1);opacity:1}}`}</style>
    </div>
  )
}
