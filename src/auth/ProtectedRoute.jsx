// src/auth/ProtectedRoute.jsx
// Guards protected pages — shows a full-screen loader while Auth0 initialises
// so there's no blank flash or premature redirect.

import { useAuth0 } from '@auth0/auth0-react'
import { Navigate, useLocation } from 'react-router-dom'

function AuthLoader() {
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
      {/* Animated dots */}
      <div style={{ display: 'flex', gap: 6 }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 7, height: 7,
            borderRadius: '50%',
            background: '#7c5cfc',
            display: 'inline-block',
            animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}/>
        ))}
      </div>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0.4; }
          40%            { transform: scale(1.0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth0()
  const location = useLocation()

  // Auth0 SDK is still initialising — show branded spinner, not blank page
  if (isLoading) return <AuthLoader />

  // Not logged in → send to login, remembering the intended destination
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Fully authenticated → render the page
  return children
}
