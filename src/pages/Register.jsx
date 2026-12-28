import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db, appUrl } from '../supabase';
import Nav from '../components/Nav';
import './Auth.css';

const DISPOSABLE = ['mailinator.com','guerrillamail.com','tempmail.com','throwaway.email','yopmail.com'];

function validate(f) {
  const e = {};
  if (!f.email) e.email = 'Email is required.';
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.';
  else if (DISPOSABLE.includes(f.email.split('@')[1]?.toLowerCase())) e.email = 'Please use a real email address.';
  if (!f.password) e.password = 'Password is required.';
  else if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(f.password)) e.password = 'Password needs 8+ characters with letters and numbers.';
  if (f.password !== f.confirm) e.confirm = 'Passwords do not match.';
  return e;
}

export default function Register() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({ email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  function set(k, v) { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); }

  async function submit(e) {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setMsg('');
    const { error } = await db.auth.signUp({
      email: fields.email,
      password: fields.password,
      options: { emailRedirectTo: appUrl('dashboard') },
    });
    setLoading(false);
    if (error) return setMsg(error.message);
    setDone(true);
  }

  if (done) {
    return (
      <div className="auth-page">
        <Nav />
        <div className="auth-center">
          <div className="auth-card glass" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
            <h2 style={{ marginBottom: 10 }}>Check your email</h2>
            <p className="text-muted">
              We sent a confirmation link to <strong>{fields.email}</strong>.<br/>
              Click the link to activate your account.
            </p>
            <Link to="/login" className="btn btn-primary" style={{ marginTop: 24 }}>Back to login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <Nav />
      <div className="auth-center">
        <div className="auth-card glass">
          <div className="auth-logo">
            <div className="logo-mark">S</div>
            <span className="logo-text">Smart Profile</span>
          </div>
          <h1 className="auth-title">Create your profile</h1>
          <p className="auth-sub">Free to start, no credit card needed</p>

          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email" type="email" placeholder="you@example.com"
                value={fields.email} onChange={e => set('email', e.target.value)}
                className={errors.email ? 'error' : ''} autoComplete="email"
              />
              {errors.email && <span className="err-msg">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password" type="password" placeholder="8+ characters, letters and numbers"
                value={fields.password} onChange={e => set('password', e.target.value)}
                className={errors.password ? 'error' : ''} autoComplete="new-password"
              />
              {errors.password && <span className="err-msg">{errors.password}</span>}
            </div>

            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <input
                id="confirm" type="password" placeholder="Repeat your password"
                value={fields.confirm} onChange={e => set('confirm', e.target.value)}
                className={errors.confirm ? 'error' : ''} autoComplete="new-password"
              />
              {errors.confirm && <span className="err-msg">{errors.confirm}</span>}
            </div>

            {msg && <p className="auth-err" role="alert">{msg}</p>}

            <button type="submit" className="btn btn-primary w-full auth-submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Create free account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
