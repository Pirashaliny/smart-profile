import { useEffect, useState, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { db } from '../supabase';
import ProfileTemplate from '../templates/index';
import './PublicProfile.css';

const RESERVED = ['login','register','dashboard','contact','admin','reset-password','forgot-password'];

export default function PublicProfile() {
  const { username } = useParams();
  const [p, setP] = useState(undefined);
  const counted = useRef('');

  if (RESERVED.includes(username)) return <Navigate to="/" replace />;

  useEffect(() => {
    db.from('portfolios')
      .select('*')
      .eq('username', username)
      .eq('published', true)
      .maybeSingle()
      .then(({ data }) => {
        setP(data);
        // Increment view count once per username per mount
        if (data && counted.current !== username) {
          counted.current = username;
          db.rpc('increment_views', { u: username }).catch(() => {});
        }
      });
  }, [username]);

  if (p === undefined) {
    return (
      <div className="pub-loading">
        <div className="dash-spinner"/>
      </div>
    );
  }

  if (!p) {
    return (
      <div className="pub-not-found">
        <div className="pub-nf-card glass">
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <h2>Profile not found</h2>
          <p>This profile doesn't exist or hasn't been published yet.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>Go home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pub-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <div className="pub-inner">
        <ProfileTemplate p={p}/>
        {/* Report link */}
        <div className="pub-footer">
          <span>Powered by </span>
          <Link to="/" className="pub-brand">
            <span className="logo-mark" style={{ width: 20, height: 20, fontSize: 11, borderRadius: 5, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>S</span>
            Smart Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
