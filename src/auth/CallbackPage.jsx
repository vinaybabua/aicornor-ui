// src/auth/CallbackPage.jsx
// Auth0 redirects here with ?code= after login.
// Auth0Provider automatically handles the token exchange when it sees the code.
// onRedirectCallback in App.jsx handles navigation after exchange completes.
// This page NEVER navigates itself — only shows a spinner.

export default function CallbackPage() {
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
        Completing login…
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
