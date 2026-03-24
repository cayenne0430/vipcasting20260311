import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import CustomerApp from '../VIPキャスティング_顧客用画面.jsx'
import AdminApp from '../VIPキャスティング管理者画面.jsx'

function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0d1b4b 0%, #1a2d6d 50%, #08102e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Noto Sans JP', sans-serif",
      color: '#fff',
    }}>
      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '3rem',
        fontWeight: 300,
        letterSpacing: '0.15em',
        marginBottom: '0.5rem',
        background: 'linear-gradient(135deg, #c9a84c, #f0d080, #c9a84c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        VIP CASTING
      </h1>
      <p style={{ color: '#c9a84c', fontSize: '0.85rem', letterSpacing: '0.3em', marginBottom: '3rem' }}>
        PREVIEW ENVIRONMENT
      </p>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <Link to="/customer" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          width: '220px', height: '160px',
          background: 'rgba(255,255,255,0.06)',
          border: '1.5px solid rgba(201,168,76,0.3)',
          borderRadius: '16px',
          textDecoration: 'none',
          color: '#fff',
          transition: 'all 0.3s',
          cursor: 'pointer',
        }}
          onMouseOver={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.12)'; e.currentTarget.style.borderColor = '#c9a84c'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <span style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>👤</span>
          <span style={{ fontWeight: 600, fontSize: '1rem' }}>顧客用画面</span>
          <span style={{ fontSize: '0.75rem', color: '#c9a84c', marginTop: '0.25rem' }}>Customer View</span>
        </Link>
        <Link to="/admin" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          width: '220px', height: '160px',
          background: 'rgba(255,255,255,0.06)',
          border: '1.5px solid rgba(201,168,76,0.3)',
          borderRadius: '16px',
          textDecoration: 'none',
          color: '#fff',
          transition: 'all 0.3s',
          cursor: 'pointer',
        }}
          onMouseOver={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.12)'; e.currentTarget.style.borderColor = '#c9a84c'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <span style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚙️</span>
          <span style={{ fontWeight: 600, fontSize: '1rem' }}>管理者画面</span>
          <span style={{ fontSize: '0.75rem', color: '#c9a84c', marginTop: '0.25rem' }}>Admin View</span>
        </Link>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customer" element={<CustomerApp />} />
          <Route path="/admin" element={<AdminApp />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
