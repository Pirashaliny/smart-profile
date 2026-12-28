import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const ADMIN_EMAIL    = 'admin@smartprofile.com';
const ADMIN_PASSWORD = 'Admin@2025#SP';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  function set(k, v) { setFields(f => ({ ...f, [k]: v })); setError(''); }

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (fields.email === ADMIN_EMAIL && fields.password === ADMIN_PASSWORD) {
        sessionStorage.setItem('sp_admin', '1');
        navigate('/admin/dashboard');
      } else {
        setError('Invalid credentials.');
      }
      setLoading(false);
    }, 400);
  }

  return (
    <div className="auth-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <div className="auth-center">
        <div className="auth-card glass">
          <div className="auth-logo">
            <div className="logo-mark" style={{ background: 'linear-gradient(135deg,#ff6fb5,#9b5cff)' }}>A</div>
            <span className="logo-text">Admin Panel</span>
          </div>
          <h1 className="auth-title">Admin Login</h1>
          <p className="auth-sub">Restricted access only</p>

          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email" type="email" placeholder="admin@smartprofile.com"
                value={fields.email} onChange={e => set('email', e.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password" type="password" placeholder="••••••••"
                value={fields.password} onChange={e => set('password', e.target.value)}
                autoComplete="off"
              />
            </div>
            {error && <p className="auth-err" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary w-full auth-submit" disabled={loading}>
              {loading ? 'Checking…' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
