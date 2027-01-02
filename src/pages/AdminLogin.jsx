import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../supabase';
import { FaShieldAlt, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import './AdminLogin.css';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [fields, setFields]   = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw]   = useState(false);

  function set(k, v) { setFields(f => ({ ...f, [k]: v })); setError(''); }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    // 1. Check email matches admin email from env
    if (!ADMIN_EMAIL || fields.email.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      setError('Access denied.');
      setLoading(false);
      return;
    }

    // 2. Sign in via Supabase Auth
    const { data: authData, error: authError } = await db.auth.signInWithPassword({
      email:    fields.email,
      password: fields.password,
    });

    if (authError) {
      setError('Invalid email or password.');
      setLoading(false);
      return;
    }

    // 3. Sign out from normal session (admin uses sessionStorage only)
    await db.auth.signOut();

    sessionStorage.setItem('sp_admin', '1');
    navigate('/admin/dashboard');
  }

  return (
    <div className="adml-page">
      {/* Background blobs */}
      <div className="adml-blob adml-blob-1"/>
      <div className="adml-blob adml-blob-2"/>
      <div className="adml-card">
        {/* Left panel */}
        <div className="adml-left">
          <div className="adml-left-icon">
            <FaShieldAlt size={36} color="#fff"/>
          </div>
          <h2 className="adml-left-title">Admin Console</h2>
          <p className="adml-left-sub">Manage users, profiles, and platform analytics from one place.</p>
          <div className="adml-left-features">
            {['User management', 'Profile analytics', 'Publish control', 'Delete access'].map(f => (
              <div className="adml-feature" key={f}>
                <span className="adml-feature-dot"/>
                {f}
              </div>
            ))}
          </div>
        </div>
        {/* Right panel */}
        <div className="adml-right">
          <div className="adml-right-header">
            <div className="adml-right-logo">
              <FaShieldAlt size={18} color="#6c63ff"/>
            </div>
            <span className="adml-right-brand">SmartProfile</span>
          </div>
          <h1 className="adml-title">Welcome back</h1>
          <p className="adml-sub">Sign in to your admin account</p>
          <form onSubmit={submit} noValidate className="adml-form">
            <div className="adml-field">
              <label className="adml-label">Email address</label>
              <div className="adml-input-wrap">
                <FaEnvelope size={14} className="adml-input-icon"/>
                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={fields.email}
                  onChange={e => set('email', e.target.value)}
                  autoComplete="off"
                  className="adml-input"
                />
              </div>
            </div>
            <div className="adml-field">
              <label className="adml-label">Password</label>
              <div className="adml-input-wrap">
                <FaLock size={14} className="adml-input-icon"/>
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••••"
                  value={fields.password}
                  onChange={e => set('password', e.target.value)}
                  autoComplete="off"
                  className="adml-input"
                />
                <button type="button" className="adml-eye" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                  {showPw ? <FaEyeSlash size={14}/> : <FaEye size={14}/>}
                </button>
              </div>
            </div>
            {error && (
              <div className="adml-error">{error}</div>
            )}
            <button type="submit" className="adml-submit" disabled={loading}>
              {loading
                ? <><span className="adml-btn-spinner"/> Signing in…</>
                : 'Sign in to Admin'
              }
            </button>
          </form>
          <p className="adml-footer">Restricted access — authorized personnel only.</p>
        </div>
      </div>
    </div>
  );
}
