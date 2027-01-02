import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../supabase';
import Nav from '../components/Nav';
import useLang from '../useLang';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const t = useLang();
  const [fields, setFields] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [notConfirmed, setNotConfirmed] = useState(false);
  const [showPw, setShowPw] = useState(false);

  function set(k, v) { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); }

  function validate() {
    const e = {};
    if (!fields.email) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(fields.email)) e.email = 'Enter a valid email address.';
    if (!fields.password) e.password = 'Password is required.';
    setErrors(e);
    return !Object.keys(e).length;
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setMsg('');
    setNotConfirmed(false);
    const { error } = await db.auth.signInWithPassword({ email: fields.email, password: fields.password });
    setLoading(false);
    if (error) {
      if (error.message?.toLowerCase().includes('email not confirmed')) {
        setNotConfirmed(true);
      } else {
        setMsg(error.message);
      }
      return;
    }
    navigate('/dashboard');
  }

  async function resendVerification() {
    setResent(false);
    await db.auth.resend({ type: 'signup', email: fields.email });
    setResent(true);
  }

  return (
    <div className="auth-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <Nav />
      <div className="auth-center">
        <div className="auth-card glass">
          <div className="auth-logo">
            <img src="smartfolio-logo.png" alt="SmartFolio" className="auth-brand-logo"/>
          </div>
          <h1 className="auth-title">{t.welcomeBack}</h1>
          <p className="auth-sub">{t.signInSub}</p>

          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="email">{t.email}</label>
              <input
                id="email" type="email" placeholder="you@example.com"
                value={fields.email} onChange={e => set('email', e.target.value)}
                className={errors.email ? 'error' : ''} autoComplete="email"
              />
              {errors.email && <span className="err-msg">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="password">{t.password}</label>
              <div className="pw-wrap">
                <input
                  id="password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                  value={fields.password} onChange={e => set('password', e.target.value)}
                  className={errors.password ? 'error' : ''} autoComplete="current-password"
                />
                <button type="button" className="pw-eye" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                  {showPw ? <FaEyeSlash size={15}/> : <FaEye size={15}/>}
                </button>
              </div>
              {errors.password && <span className="err-msg">{errors.password}</span>}
            </div>

            <div className="auth-forgot">
              <Link to="/forgot-password">{t.forgotPw}</Link>
            </div>

            {msg && <p className="auth-err" role="alert">{msg}</p>}

            {notConfirmed && (
              <div className="auth-not-confirmed">
                <p>📧 Your email is not verified yet.</p>
                <button type="button" className="btn btn-sm" onClick={resendVerification}>
                  {resent ? '✓ Email sent!' : 'Resend verification email'}
                </button>
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full auth-submit" disabled={loading}>
              {loading ? t.signingIn : t.signIn}
            </button>
          </form>

          <p className="auth-switch">
            {t.noAccount} <Link to="/register">{t.createFree}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
