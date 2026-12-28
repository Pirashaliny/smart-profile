import { useState } from 'react';
import { Link } from 'react-router-dom';
import { db, appUrl } from '../supabase';
import Nav from '../components/Nav';
import './Auth.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address.');
    setLoading(true);
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: appUrl('reset-password'),
    });
    setLoading(false);
    if (error) return setErr(error.message);
    setDone(true);
  }

  return (
    <div className="auth-page">
      <Nav />
      <div className="auth-center">
        <div className="auth-card glass">
          <div className="auth-logo">
            <div className="logo-mark">S</div>
            <span className="logo-text">Smart Profile</span>
          </div>

          {done ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 44, marginBottom: 14 }}>📬</div>
              <h2 style={{ marginBottom: 10 }}>Email sent</h2>
              <p className="text-muted">Check your inbox for the reset link.</p>
              <Link to="/login" className="btn btn-primary" style={{ marginTop: 24 }}>Back to login</Link>
            </div>
          ) : (
            <>
              <h1 className="auth-title">Reset password</h1>
              <p className="auth-sub">We'll send a link to your email</p>
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email" type="email" placeholder="you@example.com"
                    value={email} onChange={e => { setEmail(e.target.value); setErr(''); }}
                    className={err ? 'error' : ''} autoComplete="email"
                  />
                  {err && <span className="err-msg">{err}</span>}
                </div>
                <button type="submit" className="btn btn-primary w-full auth-submit" disabled={loading}>
                  {loading ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
              <p className="auth-switch"><Link to="/login">← Back to login</Link></p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
