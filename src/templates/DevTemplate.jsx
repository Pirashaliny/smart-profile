import { useState, useEffect } from 'react';
import { web, saveContact, THEME_COLORS } from './utils';
import './DevTemplate.css';

/* ── Typewriter hook ── */
function useTypewriter(words) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words?.length) return;
    const word = words[wordIdx % words.length];
    const speed = deleting ? 45 : 100;
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setWordIdx(i => i + 1);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words]);

  return text;
}

/* ── SVG Icons ── */
const Icons = {
  phone: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  ),
  mail: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
    </svg>
  ),
  globe: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
    </svg>
  ),
  map: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  link: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  ),
  arrowRight: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  instagram: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  ),
  linkedin: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  whatsapp: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  ),
};

export default function DevTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  /* Build typewriter words from position + skills */
  const typeWords = [
    d.position,
    ...(d.skills || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 3),
  ].filter(Boolean);

  const typed = useTypewriter(typeWords.length ? typeWords : ['Professional']);

  const skills   = (d.skills   || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);
  const projects = d.projects || [];

  return (
    <div className="dev-tpl" style={{ '--da': a, '--db': b }}>

      {/* ── Ambient purple glow ── */}
      <div className="dev-glow-top"
        style={{ background: `radial-gradient(ellipse 70% 50% at 60% 0%, ${a}22, transparent 70%)` }}
        aria-hidden="true"/>
      <div className="dev-glow-bottom"
        style={{ background: `radial-gradient(ellipse 60% 40% at 30% 100%, ${b}18, transparent 60%)` }}
        aria-hidden="true"/>

      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="dev-hero">
        <div className="dev-hero-inner">
          {/* Left: text */}
          <div className="dev-hero-text">
            {/* Hello callout bubble */}
            <div className="dev-hello-bubble">
              <span className="dev-wave">👋</span>
              <span>Hello! I am <strong style={{ color: a }}>{d.name || 'Your Name'}</strong></span>
            </div>

            {/* Big headline */}
            <div className="dev-headline">
              <p className="dev-headline-sub">A {d.position || 'Professional'} who</p>
              <h1 className="dev-headline-h1">
                Gets things <span className="dev-headline-accent" style={{ color: a }}>done.</span>
              </h1>
              <p className="dev-headline-quote">Because results speak louder than promises.</p>
            </div>

            {/* Typewriter line */}
            <div className="dev-typewriter-row">
              <span className="dev-im">I'm a </span>
              <span className="dev-typed" style={{ color: a }}>{typed}</span>
              <span className="dev-cursor" style={{ background: a }}/>
            </div>

            {/* Company line */}
            {d.company && (
              <div className="dev-company-line">
                {d.logo
                  ? <img src={d.logo} alt={d.company} className="dev-company-logo"/>
                  : <div className="dev-company-dot" style={{ background: a }}/>
                }
                <span>Currently at </span>
                <strong style={{ color: a }}>{d.company}</strong>
              </div>
            )}

            {/* About */}
            {d.about && <p className="dev-about">{d.about}</p>}

            {/* CTA buttons */}
            <div className="dev-cta-row">
              <button className="dev-cta-primary" onClick={() => saveContact(d)}
                style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
                Save Contact {Icons.arrowRight}
              </button>
              {d.email && (
                <a className="dev-cta-ghost" href={`mailto:${d.email}`}
                  style={{ borderColor: `${a}50`, color: a }}>
                  Let's talk
                </a>
              )}
            </div>
          </div>

          {/* Right: avatar */}
          <div className="dev-hero-avatar">
            <div className="dev-avatar-glow"
              style={{ background: `radial-gradient(circle, ${a}40, transparent 70%)` }}
              aria-hidden="true"/>
            <div className="dev-avatar-ring" style={{ borderColor: `${a}40` }}>
              <div className="dev-avatar-ring-inner" style={{ borderColor: `${a}20` }}>
                {d.photo
                  ? <img src={d.photo} alt={d.name || ''} className="dev-avatar-img"/>
                  : <div className="dev-avatar-ph" style={{ background: `linear-gradient(145deg, ${a}30, ${b}20)` }}>
                      <svg viewBox="0 0 80 100" fill="none" width="100%">
                        <ellipse cx="40" cy="30" rx="20" ry="22" fill={`${a}60`}/>
                        <ellipse cx="40" cy="88" rx="32" ry="22" fill={`${a}40`}/>
                      </svg>
                    </div>
                }
              </div>
            </div>
            {/* Floating status badge */}
            <div className="dev-status-badge" style={{ borderColor: `${a}30`, background: `${a}12` }}>
              <span className="dev-status-dot" style={{ background: '#4eff91', boxShadow: `0 0 6px #4eff91` }}/>
              <span style={{ color: a }}>Available for work</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          EXPERIENCE / SERVICES CARDS
          (like Work Experience cards in the reference)
      ══════════════════════════════════════ */}
      {services.length > 0 && (
        <section className="dev-section">
          <div className="dev-section-label">What I Do</div>
          <h2 className="dev-section-title">Services & Expertise</h2>
          <div className="dev-cards-grid">
            {services.map((svc, i) => (
              <div key={i} className="dev-exp-card"
                style={{ borderTopColor: i % 2 === 0 ? a : b }}>
                <div className="dev-exp-icon" style={{ background: `${i % 2 === 0 ? a : b}18`, borderColor: `${i % 2 === 0 ? a : b}30` }}>
                  <span style={{ color: i % 2 === 0 ? a : b, fontSize: 18 }}>
                    {['💼','🎨','⚡','🌐','📱','🔧','📊','✨'][i % 8]}
                  </span>
                </div>
                <div className="dev-exp-body">
                  <h3>{svc}</h3>
                  <p>Professional {svc.toLowerCase()} services tailored to your needs.</p>
                  <span className="dev-learn-more" style={{ color: a }}>
                    Learn More {Icons.arrowRight}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════
          SKILLS ORBIT / GRID
      ══════════════════════════════════════ */}
      {skills.length > 0 && (
        <section className="dev-section dev-skills-section">
          <div className="dev-skills-heading">
            <div>
              <div className="dev-section-label">Tech Stack</div>
              <h2 className="dev-section-title">Skills & Tools</h2>
            </div>
            <p className="dev-skills-sub">
              I'm currently looking to join a <span style={{ color: a }}>cross-functional team</span> that values
              building great products.
            </p>
          </div>

          {/* Orbit rings visual */}
          <div className="dev-orbit-wrap">
            <div className="dev-orbit-rings" aria-hidden="true">
              <div className="dev-orbit-ring dev-orbit-ring-1" style={{ borderColor: `${a}20` }}/>
              <div className="dev-orbit-ring dev-orbit-ring-2" style={{ borderColor: `${a}12` }}/>
              <div className="dev-orbit-ring dev-orbit-ring-3" style={{ borderColor: `${a}08` }}/>
              <div className="dev-orbit-center" style={{ background: `radial-gradient(circle, ${a}30, transparent 70%)` }}/>
            </div>

            {/* Skills bubbles */}
            <div className="dev-skills-bubbles">
              {skills.map((s, i) => {
                const angle = (i / skills.length) * 360;
                const radius = skills.length <= 4 ? 110 : skills.length <= 7 ? 130 : 150;
                const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
                return (
                  <div key={s} className="dev-skill-bubble"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      background: i % 3 === 0 ? `${a}18` : i % 3 === 1 ? `${b}18` : 'rgba(255,255,255,0.05)',
                      borderColor: i % 3 === 0 ? `${a}40` : i % 3 === 1 ? `${b}40` : 'rgba(255,255,255,0.1)',
                      color: i % 3 === 0 ? a : i % 3 === 1 ? b : '#c8ceee',
                    }}>
                    {s}
                  </div>
                );
              })}
              {/* Center label */}
              <div className="dev-orbit-core">
                <span style={{ color: a }}>{skills.length}</span>
                <small>Skills</small>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════
          FEATURED PROJECTS
          Alternating left/right layout
      ══════════════════════════════════════ */}
      {projects.length > 0 && (
        <section className="dev-section">
          <div className="dev-section-label">Work</div>
          <h2 className="dev-section-title">Featured Projects</h2>
          <div className="dev-projects-list">
            {projects.map((x, i) => {
              const isRight = i % 2 === 1;
              return (
                <div key={i} className={`dev-proj-row${isRight ? ' dev-proj-row-rev' : ''}`}>
                  {/* Image side */}
                  <div className="dev-proj-img-wrap">
                    {x.image
                      ? <img src={x.image} alt={x.name || ''} className="dev-proj-img"/>
                      : <div className="dev-proj-img-ph"
                          style={{ background: `linear-gradient(135deg, ${a}18, ${b}12)` }}>
                          <div className="dev-proj-ph-inner">
                            <span style={{ color: a, fontSize: 36 }}>🖼</span>
                            <span style={{ color: `${a}80`, fontSize: 12 }}>{x.category || 'Project'}</span>
                          </div>
                        </div>
                    }
                  </div>

                  {/* Text side */}
                  <div className="dev-proj-text">
                    <p className="dev-proj-featured-label" style={{ color: a }}>Featured Project</p>
                    <h3 className="dev-proj-title">{x.name || 'Project Name'}</h3>
                    {/* Overlapping glass description card */}
                    <div className="dev-proj-desc-card">
                      <p>{x.category && <span className="dev-proj-cat-badge" style={{ background: `${a}20`, color: a }}>{x.category}</span>}
                      {x.name && ` ${x.name} — a project showcasing professional quality work.`}</p>
                    </div>
                    {x.link && (
                      <a href={web(x.link)} target="_blank" rel="noopener noreferrer"
                        className="dev-proj-link" style={{ color: a }}>
                        {Icons.link}
                        <span>View Project</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════
          CONTACT SECTION
      ══════════════════════════════════════ */}
      <section className="dev-section dev-contact-section">
        <div className="dev-contact-inner" style={{ borderColor: `${a}20` }}>
          <div className="dev-contact-left">
            <div className="dev-section-label">Get In Touch</div>
            <h2 className="dev-contact-title">
              Let's work<br/>
              <span style={{ color: a }}>together.</span>
            </h2>
            <p className="dev-contact-sub">
              Have a project in mind or want to collaborate?<br/>
              I'd love to hear from you.
            </p>
            <button className="dev-cta-primary dev-contact-save"
              onClick={() => saveContact(d)}
              style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
              Save Contact {Icons.arrowRight}
            </button>
          </div>

          <div className="dev-contact-right">
            <div className="dev-contact-links">
              {d.phone && (
                <a href={`tel:${d.phone}`} className="dev-contact-row">
                  <span className="dev-contact-icon" style={{ background: `${a}18`, color: a }}>{Icons.phone}</span>
                  <span>{d.phone}</span>
                </a>
              )}
              {d.email && (
                <a href={`mailto:${d.email}`} className="dev-contact-row">
                  <span className="dev-contact-icon" style={{ background: `${a}18`, color: a }}>{Icons.mail}</span>
                  <span>{d.email}</span>
                </a>
              )}
              {d.whatsapp && (
                <a href={`https://wa.me/${d.whatsapp.replace(/\D/g,'')}`}
                  target="_blank" rel="noopener noreferrer" className="dev-contact-row">
                  <span className="dev-contact-icon" style={{ background: '#25d36618', color: '#25d366' }}>{Icons.whatsapp}</span>
                  <span>WhatsApp</span>
                </a>
              )}
              {d.website && (
                <a href={web(d.website)} target="_blank" rel="noopener noreferrer" className="dev-contact-row">
                  <span className="dev-contact-icon" style={{ background: `${a}18`, color: a }}>{Icons.globe}</span>
                  <span>{d.website.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              {d.location && (
                <a href={`https://maps.google.com/?q=${encodeURIComponent(d.location)}`}
                  target="_blank" rel="noopener noreferrer" className="dev-contact-row">
                  <span className="dev-contact-icon" style={{ background: `${a}18`, color: a }}>{Icons.map}</span>
                  <span>{d.location}</span>
                </a>
              )}
            </div>

            {/* Social row */}
            <div className="dev-social-row">
              {d.linkedin && (
                <a href={web(d.linkedin)} target="_blank" rel="noopener noreferrer"
                  className="dev-social-btn" style={{ borderColor: `${a}30`, color: a }}>
                  {Icons.linkedin}
                </a>
              )}
              {d.instagram && (
                <a href={web(d.instagram)} target="_blank" rel="noopener noreferrer"
                  className="dev-social-btn" style={{ borderColor: `${a}30`, color: a }}>
                  {Icons.instagram}
                </a>
              )}
              {d.review && (
                <a href={web(d.review)} target="_blank" rel="noopener noreferrer"
                  className="dev-social-btn" style={{ borderColor: '#ffd16640', color: '#ffd166' }}>
                  ⭐
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="dev-footer">
        <div className="dev-footer-brand">
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="dev-footer-avatar"/>
            : <div className="dev-footer-avatar dev-footer-avatar-ph"
                style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
                {(d.name || 'YN').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}
              </div>
          }
          <div>
            <p className="dev-footer-name">{d.name || 'Your Name'}</p>
            {d.position && <p className="dev-footer-role" style={{ color: a }}>{d.position}</p>}
          </div>
        </div>
        <p className="dev-footer-copy">
          © {new Date().getFullYear()} {d.name || 'Smart Profile'}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
