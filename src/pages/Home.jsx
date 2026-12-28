import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import './Home.css';

/* ══════════════════════════════════════════
   PHONE MOCKUP — 3D tilt + ripple + glow
══════════════════════════════════════════ */
function PhoneMockup() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) * 12;
      const y = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * 9;
      el.style.transform = `perspective(1000px) rotateY(${-14 + x}deg) rotateX(${5 - y}deg)`;
    };
    const reset = () => { el.style.transform = 'perspective(1000px) rotateY(-14deg) rotateX(5deg)'; };
    window.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', reset);
    return () => { window.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', reset); };
  }, []);

  return (
    <div className="hero-visual">
      {/* Spinning rings */}
      <div className="ring ring-1"/><div className="ring ring-2"/><div className="ring ring-3"/>

      {/* Glow blobs */}
      <div className="hv-glow hv-glow-cyan"/>
      <div className="hv-glow hv-glow-purple"/>

      {/* Floating particles */}
      {[1,2,3,4,5,6].map(i => <div key={i} className={`hv-particle hv-p${i}`}/>)}

      {/* 3D Phone */}
      <div className="phone3d" ref={ref}>
        <div className="phone-frame">
          {/* Notch */}
          <div className="phone-notch">
            <div className="phone-notch-pill">
              <div className="phone-notch-cam"/>
              <div className="phone-notch-speaker"/>
              <div className="phone-notch-cam"/>
            </div>
          </div>

          {/* Screen */}
          <div className="phone-screen">
            {/* Gradient header with shimmer */}
            <div className="phone-header-band">
              <div className="phone-header-shimmer"/>
            </div>

            {/* Avatar */}
            <div className="phone-avatar-wrap">
              <div className="phone-avatar-ring">
                <svg viewBox="0 0 40 40" width="100%" height="100%">
                  <defs>
                    <linearGradient id="avgrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38d5ff"/>
                      <stop offset="100%" stopColor="#8b6cff"/>
                    </linearGradient>
                  </defs>
                  <circle cx="20" cy="20" r="20" fill="url(#avgrad)"/>
                  <text x="20" y="27" textAnchor="middle" fontSize="18" fontWeight="900"
                    fontFamily="Manrope,sans-serif" fill="white">S</text>
                </svg>
              </div>
            </div>

            {/* Name */}
            <p className="phone-name">Your Name</p>
            <p className="phone-role">Founder &amp; CEO</p>

            {/* Link buttons */}
            <div className="phone-links">
              {[
                { label: 'Save Contact', color: '#3B7FED' },
                { label: 'WhatsApp',     color: '#25D366' },
                { label: 'Instagram',    color: '#E1306C' },
                { label: 'LinkedIn',     color: '#0077B5' },
              ].map(l => (
                <div className="phone-link-item" key={l.label}>
                  <span className="phone-link-dot" style={{ background: l.color }}/>
                  <span>{l.label}</span>
                  <span className="phone-chevron">›</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* NFC card floating beside */}
        <div className="nfc-float">
          <div className="nfc-inner">
            <div className="nfc-s">S</div>
            <div className="nfc-chip"/>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   BENTO GRID
══════════════════════════════════════════ */
function BentoGrid() {
  return (
    <div className="bento-grid">
      <div className="bento-card bento-big glass-sm">
        <div className="bento-icon-row">
          {['📞','✉️','💬','📸','💼','🌐','📍','⭐'].map(i => (
            <div className="bento-icon-bubble" key={i}>{i}</div>
          ))}
        </div>
        <h3>All your contacts, one tap</h3>
        <p>Phone, email, WhatsApp, Instagram, LinkedIn, website, location and Google Reviews — all in a single link.</p>
      </div>
      <div className="bento-card bento-templates glass-sm">
        <div className="template-mini-row">
          {['◼','◻','▣','▤','▥'].map((s,i) => (
            <div key={i} className="template-mini-pill" style={{ opacity: 0.5 + i*0.1 }}>{s}</div>
          ))}
        </div>
        <h3>5+ templates</h3>
        <p>Distinct layouts, not just colour swaps.</p>
      </div>
      <div className="bento-card bento-nfc glass-sm">
        <div className="bento-nfc-visual">
          <div className="mini-nfc"><span>S</span><div className="mini-chip"/></div>
          <div className="nfc-wave"/>
        </div>
        <h3>NFC card</h3>
        <p>Tap your Smart card on any phone — no app needed.</p>
      </div>
      <div className="bento-card bento-qr glass-sm">
        <div className="bento-qr-art"><div className="qr-art-block"/></div>
        <h3>QR code</h3>
        <p>Download and add to any print material instantly.</p>
      </div>
      <div className="bento-card bento-link glass-sm">
        <div className="bento-link-url">
          <span className="url-prefix">smartprofile.lk/</span>
          <span className="url-name text-gradient">yourname</span>
        </div>
        <h3>Permanent link</h3>
        <p>Update anytime — your link never changes.</p>
      </div>
      <div className="bento-card bento-cv glass-sm">
        <div className="cv-icon-wrap">
          <div className="cv-icon">📄</div>
          <div className="cv-arrow">→</div>
          <div className="cv-filled-icon">✅</div>
        </div>
        <h3>CV auto-fill</h3>
        <p>Upload your PDF — fields fill automatically.</p>
      </div>
    </div>
  );
}

const STEPS = [
  { n: '01', emoji: '👤', title: 'Register',     body: 'Create a free account with just your email.' },
  { n: '02', emoji: '📝', title: 'Add details',  body: 'Fill your info or upload your CV to auto-fill.' },
  { n: '03', emoji: '🎨', title: 'Pick a design',body: 'Choose a template and colour that fits you.' },
  { n: '04', emoji: '🚀', title: 'Publish',       body: 'Go live and share your link anywhere.' },
];

const PLANS = [
  {
    name: 'Free', price: 'LKR 0', sub: 'forever',
    color: 'rgba(255,255,255,0.05)',
    features: ['1 portfolio','3 templates','QR code','Shareable link','Save Contact (vCard)'],
    cta: 'Start free', highlight: false,
  },
  {
    name: 'Pro', price: 'LKR 990', sub: '/ month', badge: 'Most popular',
    color: 'linear-gradient(135deg, rgba(56,213,255,0.08), rgba(139,108,255,0.08))',
    features: ['1 portfolio','All templates + colours','CV auto-fill','WhatsApp share','QR code download','Analytics (soon)'],
    cta: 'Get started', highlight: true,
  },
  {
    name: 'Company', price: 'Custom', sub: 'contact us',
    color: 'rgba(255,255,255,0.03)',
    features: ['Unlimited staff','One brand design','Admin dashboard','Priority support','Onboarding help'],
    cta: 'Talk to us', highlight: false,
  },
];

const MARQUEE_ITEMS = [
  '📇 Save Contact','🌐 Website','💬 WhatsApp','📸 Instagram',
  '💼 LinkedIn','📍 Location','⭐ Google Review','📞 Call',
  '✉️ Email','🔗 Custom link','📱 NFC card','🔲 QR code',
];

export default function Home() {
  return (
    <div className="home-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <Nav />

      {/* HERO */}
      <section className="hero-section page-wrap">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true"/>
                Digital profiles for professionals
              </div>
              <h1 className="hero-h1">
                Your details,<br/>
                <span className="text-gradient">one beautiful</span><br/>
                link.
              </h1>
              <p className="hero-body">
                Create a professional digital profile in minutes.
                Share it by link, QR code or NFC card — and update it anytime.
              </p>
              <div className="hero-cta-row">
                <Link to="/register" className="btn btn-primary hero-btn">
                  Create my portfolio
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link to="/login" className="btn btn-ghost hero-btn">Sign in</Link>
              </div>
              <div className="hero-social-row">
                <div className="hero-avatars">
                  {['#38d5ff','#8b6cff','#ff6fb5','#4ef0b5'].map((c,i) => (
                    <div key={i} className="hero-avatar-circle" style={{ background: c, zIndex: 4-i }}/>
                  ))}
                </div>
                <p><strong>Free to start</strong> · No credit card</p>
              </div>
            </div>
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="steps-section page-wrap">
        <div className="container">
          <div className="section-label">How it works</div>
          <h2 className="section-h2">From zero to live<br/><span className="text-gradient">in four steps</span></h2>
          <div className="steps-row">
            {STEPS.map((s, i) => (
              <div className="step-item" key={s.n}>
                <div className="step-card glass-sm">
                  <div className="step-num">{s.n}</div>
                  <div className="step-emoji">{s.emoji}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="step-connector" aria-hidden="true">
                    <div className="connector-line"/>
                    <div className="connector-arrow">›</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENTO FEATURES */}
      <section className="bento-section page-wrap">
        <div className="container">
          <div className="section-label">Features</div>
          <h2 className="section-h2">Everything you need<br/><span className="text-gradient">in one link</span></h2>
          <BentoGrid />
        </div>
      </section>

      {/* PLANS */}
      <section className="plans-section page-wrap">
        <div className="container">
          <div className="section-label">Pricing</div>
          <h2 className="section-h2">Start free,<br/><span className="text-gradient">upgrade when ready</span></h2>
          <div className="plans-grid">
            {PLANS.map(plan => (
              <div key={plan.name}
                className={`plan-card${plan.highlight ? ' plan-featured' : ''}`}
                style={{ background: plan.color }}>
                {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                <div className="plan-top">
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-price-wrap">
                    <span className="plan-price">{plan.price}</span>
                    <span className="plan-sub">{plan.sub}</span>
                  </div>
                </div>
                <ul className="plan-feats">
                  {plan.features.map(f => (
                    <li key={f}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" fill={plan.highlight ? 'rgba(56,213,255,0.15)' : 'rgba(255,255,255,0.07)'}/>
                        <path d="M4 7l2 2 4-4" stroke={plan.highlight ? '#38d5ff' : '#a3a9cc'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={`btn w-full plan-btn${plan.highlight ? ' btn-primary' : ''}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer page-wrap">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="logo-mark">S</div>
                <span className="logo-text">Smart Profile</span>
              </div>
              <p>Professional digital profiles for everyone.</p>
            </div>
            <nav className="footer-nav">
              <span className="footer-nav-label">Product</span>
              <Link to="/">Home</Link>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
              <Link to="/contact">Contact Us</Link>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Smart. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
