import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react';
import './style.css';

// Apply saved theme before render to avoid flash
const savedTheme = localStorage.getItem('sp_theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword  from './pages/ResetPassword';
import Dashboard     from './pages/Dashboard';
import PublicProfile from './pages/PublicProfile';
import Contact       from './pages/Contact';
import NFC           from './pages/NFC';
import Terms         from './pages/Terms';
import Privacy       from './pages/Privacy';
import AdminLogin    from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: false }; }
  static getDerivedStateFromError() { return { error: true }; }
  render() {
    if (this.state.error) {
      return (
        <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:'#07080f',color:'#fff',padding:'24px',textAlign:'center'}}>
          <div style={{fontSize:48,marginBottom:16}}>⚠️</div>
          <h2 style={{marginBottom:8}}>Something went wrong</h2>
          <p style={{color:'#8892b0',marginBottom:24}}>Please refresh the page to try again.</p>
          <button onClick={() => window.location.reload()} style={{padding:'12px 24px',borderRadius:'10px',background:'linear-gradient(135deg,#38d5ff,#8b6cff)',border:'none',color:'#fff',fontWeight:700,cursor:'pointer',fontSize:14}}>
            Refresh page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/"                  element={<Home />} />
        <Route path="/login"             element={<Login />} />
        <Route path="/register"          element={<Register />} />
        <Route path="/forgot-password"   element={<ForgotPassword />} />
        <Route path="/reset-password"    element={<ResetPassword />} />
        <Route path="/dashboard"         element={<Dashboard />} />
        <Route path="/contact"           element={<Contact />} />
        <Route path="/nfc"               element={<NFC />} />
        <Route path="/terms"             element={<Terms />} />
        <Route path="/privacy"           element={<Privacy />} />
        <Route path="/admin"             element={<AdminLogin />} />
        <Route path="/admin/dashboard"   element={<AdminDashboard />} />
        <Route path="/:username"         element={<PublicProfile />} />
      </Routes>
    </BrowserRouter>
  </ErrorBoundary>
);
