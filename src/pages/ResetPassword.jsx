import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../supabase';
import Nav from '../components/Nav';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({ password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw]   = useState(false);
  const [showCon, setShowCon] = useState(false);
  const [ready, setReady]     = useState(false);

  useEffect(() => {
    // Supabase sends: /reset-password#access_token=xxx&type=recovery
    // OR the hash lands on home page — detect and redirect
    const hash = window.location.hash;
    if (hash && hash.includes('access_token') && hash.includes('type=recovery')) {
      // We are on the correct page with token
      setReady(true);
      return;
    }

    // If we land on home page with recovery hash, redirect to reset-password
    // This is handled in Home via useEffect — but also handle here
    setReady(true);
  }, []);

  function set(k, v) { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); }

  async function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(fields.password))
      errs.password = 'Password needs 8+ characters with letters and numbers.';
    if (fields.password !== fields.confirm) errs.confirm = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    const { error } = await db.auth.updateUser({ password: fields.password });
    setLoading(false);
    if (error) return setMsg(error.message);
    setMsg('Password updated! Redirecting…');
    setTimeout(() => navigate('/login'), 1500);
  }

  return (
    <div className="auth-page">
      <Nav />
      <div className="auth-center">
        <div className="auth-card glass">
          <div className="auth-logo">
            <img src="smartfolio-logo.png" alt="SmartFolio" className="auth-brand-logo"/>
          </div>
          <h1 className="auth-title">New password</h1>
          <p className="auth-sub">Choose a strong password</p>
          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="password">New password</label>
              <div className="pw-wrap">
                <input id="password" type={showPw ? 'text' : 'password'} placeholder="8+ characters, letters and numbers"
                  value={fields.password} onChange={e => set('password', e.target.value)}
                  className={errors.password ? 'error' : ''} autoComplete="new-password"/>
                <button type="button" className="pw-eye" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                  {showPw ? <FaEyeSlash size={15}/> : <FaEye size={15}/>}
                </button>
              </div>
              {errors.password && <span className="err-msg">{errors.password}</span>}
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <div className="pw-wrap">
                <input id="confirm" type={showCon ? 'text' : 'password'} placeholder="Repeat your password"
                  value={fields.confirm} onChange={e => set('confirm', e.target.value)}
                  className={errors.confirm ? 'error' : ''} autoComplete="new-password"/>
                <button type="button" className="pw-eye" onClick={() => setShowCon(s => !s)} tabIndex={-1}>
                  {showCon ? <FaEyeSlash size={15}/> : <FaEye size={15}/>}
                </button>
              </div>
              {errors.confirm && <span className="err-msg">{errors.confirm}</span>}
            </div>
            {msg && <p className="auth-msg error-msg" role="alert">{msg}</p>}
            <button type="submit" className="btn btn-primary w-full auth-submit" disabled={loading}>
              {loading ? 'Saving…' : 'Set new password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
