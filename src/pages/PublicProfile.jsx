import { useEffect, useState, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { db } from '../supabase';
import ProfileTemplate from '../templates/index';
import './PublicProfile.css';

const RESERVED = ['login','register','dashboard','contact','admin','reset-password','forgot-password','nfc','terms','privacy'];

export default function PublicProfile() {
  const { username } = useParams();
  const [p, setP] = useState(undefined);
  const counted = useRef('');

  if (RESERVED.includes(username)) return <Navigate to="/" replace />;

  useEffect(() => {
    async function load() {
      const { data } = await db.from('portfolios')
        .select('*')
        .eq('username', username)
        .eq('published', true)
        .maybeSingle();
      setP(data);

      if (data) {
        // Update page title and OG for WhatsApp share
        document.title = `${data.data?.name || 'SmartFolio'} — SmartFolio`;
        // Update og:title
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', `${data.data?.name || 'SmartFolio'} — SmartFolio`);
        // Update og:image
        let ogImg = document.querySelector('meta[property="og:image"]');
        if (ogImg && data.data?.photo) ogImg.setAttribute('content', data.data.photo);
        // Update og:description
        let ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc && data.data?.position) ogDesc.setAttribute('content', `${data.data.position}${data.data?.company ? ' at ' + data.data.company : ''}`);
      }
      if (data && counted.current !== username) {
        counted.current = username;
        await db.rpc('increment_views', { u: username });
      }
    }
    load();
  }, [username]);

  /* Restore default title/meta when leaving a public profile */
  useEffect(() => {
    const defaultTitle = document.title;
    const ogTags = ['og:title','og:description','og:image'].map(prop => ({
      el: document.querySelector(`meta[property="${prop}"]`),
      content: document.querySelector(`meta[property="${prop}"]`)?.getAttribute('content'),
    }));
    return () => {
      document.title = defaultTitle;
      ogTags.forEach(({ el, content }) => { if (el && content) el.setAttribute('content', content); });
    };
  }, []);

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
        {/* Footer */}
        <div className="pub-footer">
          <span>Powered by </span>
          <Link to="/" className="pub-brand">
            <img src="smartfolio-logo.png" alt="SmartFolio" className="pub-brand-logo"/>
          </Link>
        </div>
      </div>
    </div>
  );
}
