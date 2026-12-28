import { web, saveContact, THEME_COLORS } from './utils';
import './FolioTemplate.css';

/* ── Contact icon SVGs ── */
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.0 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
  </svg>
);
const WebIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);
const MapIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

export default function FolioTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  const skills   = (d.skills   || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);

  /* Derive light bg color from theme accent */
  const accentBg = `${a}18`;
  const accentBorder = `${a}35`;

  return (
    <div className="folio-tpl" style={{ '--fa': a, '--fb': b }}>

      {/* ══════════════════════════════════════
          HERO SECTION
          Left: big title + about + tagline
          Right: cutout photo in colour circle
      ══════════════════════════════════════ */}
      <section className="folio-hero">
        {/* Top meta row — like the reference's assignment block */}
        <div className="folio-meta-row">
          {d.company && (
            <div className="folio-meta-box">
              <span className="folio-meta-label">Company</span>
              <span className="folio-meta-val">{d.company}</span>
            </div>
          )}
          {d.position && (
            <div className="folio-meta-box">
              <span className="folio-meta-label">Role</span>
              <span className="folio-meta-val">{d.position}</span>
            </div>
          )}
        </div>

        <div className="folio-hero-body">
          {/* Left text block */}
          <div className="folio-hero-left">
            {/* Italic name script above title */}
            {d.name && (
              <div className="folio-script-name">{d.name.split(' ')[0]}.</div>
            )}

            {/* Big bold title */}
            <h1 className="folio-big-title">
              {d.position
                ? d.position.split(' ').map((w, i) => (
                    <span key={i} className={i % 2 === 1 ? 'folio-title-accent' : ''}
                      style={i % 2 === 1 ? { color: a } : {}}>
                      {w}{' '}
                    </span>
                  ))
                : <><span>Digital</span> <span className="folio-title-accent" style={{ color: a }}>Profile.</span></>
              }
            </h1>

            {/* Tagline */}
            <div className="folio-tagline">
              <span className="folio-tagline-dash" style={{ background: a }}/>
              <span>Designing Digital Experiences</span>
              <span className="folio-heart" style={{ color: a }}>♥</span>
            </div>

            {/* About button + text */}
            <div className="folio-about-block">
              <div className="folio-about-btn" style={{ background: a, color: '#fff' }}>
                About Me
              </div>
              {d.about && <p className="folio-about-text">{d.about}</p>}
            </div>
          </div>

          {/* Right: photo in circle */}
          <div className="folio-hero-right">
            {/* Decorative dashes */}
            <div className="folio-deco-dashes" aria-hidden="true">
              <span style={{ background: a }}/>
              <span style={{ background: a }}/>
              <span style={{ background: a }}/>
            </div>

            {/* Big colour circle */}
            <div className="folio-photo-circle" style={{ background: `linear-gradient(145deg, ${a}cc, ${b}99)` }}>
              {d.photo
                ? <img className="folio-photo" src={d.photo} alt={d.name || ''}/>
                : <div className="folio-photo-ph">
                    <svg viewBox="0 0 80 100" fill="none">
                      <ellipse cx="40" cy="30" rx="22" ry="24" fill="rgba(255,255,255,0.4)"/>
                      <ellipse cx="40" cy="90" rx="34" ry="26" fill="rgba(255,255,255,0.3)"/>
                    </svg>
                  </div>
              }
            </div>

            {/* Company logo badge */}
            {d.logo && (
              <div className="folio-logo-badge">
                <img src={d.logo} alt={d.company || ''}/>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT + SKILLS PANEL
          Dark card: left = contact, right = skills
      ══════════════════════════════════════ */}
      <section className="folio-contact-skills" style={{ background: `linear-gradient(135deg, #1a1f2e, #111520)` }}>
        {/* Contact */}
        <div className="folio-contact-col">
          <h3 className="folio-panel-title" style={{ color: a }}>Contact</h3>
          <div className="folio-contact-list">
            {d.phone && (
              <div className="folio-contact-item">
                <span className="folio-cicon" style={{ color: a }}><PhoneIcon/></span>
                <a href={`tel:${d.phone}`}>{d.phone}</a>
              </div>
            )}
            {d.whatsapp && (
              <div className="folio-contact-item">
                <span className="folio-cicon" style={{ color: '#25d366' }}><WhatsAppIcon/></span>
                <a href={`https://wa.me/${d.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            )}
            {d.email && (
              <div className="folio-contact-item">
                <span className="folio-cicon" style={{ color: a }}><MailIcon/></span>
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </div>
            )}
            {d.website && (
              <div className="folio-contact-item">
                <span className="folio-cicon" style={{ color: a }}><WebIcon/></span>
                <a href={web(d.website)} target="_blank" rel="noopener noreferrer">{d.website.replace(/^https?:\/\//, '')}</a>
              </div>
            )}
            {d.location && (
              <div className="folio-contact-item">
                <span className="folio-cicon" style={{ color: a }}><MapIcon/></span>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(d.location)}`} target="_blank" rel="noopener noreferrer">
                  {d.location}
                </a>
              </div>
            )}
          </div>

          {/* Save contact CTA */}
          <button className="folio-save-btn" onClick={() => saveContact(d)}
            style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact ↓
          </button>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="folio-skills-col">
            <h3 className="folio-panel-title" style={{ color: a }}>Skills</h3>
            <div className="folio-skills-grid">
              {skills.map((s) => (
                <div key={s} className="folio-skill-card">
                  <div className="folio-skill-icon" style={{ background: accentBg, borderColor: accentBorder, color: a }}>
                    {s.slice(0, 2).toUpperCase()}
                  </div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Services (if no skills, show services here) */}
        {!skills.length && services.length > 0 && (
          <div className="folio-skills-col">
            <h3 className="folio-panel-title" style={{ color: a }}>Services</h3>
            <div className="folio-skills-grid">
              {services.map((s) => (
                <div key={s} className="folio-skill-card">
                  <div className="folio-skill-icon" style={{ background: accentBg, borderColor: accentBorder, color: a }}>
                    ✦
                  </div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Services strip (if both skills AND services) */}
      {skills.length > 0 && services.length > 0 && (
        <section className="folio-services-strip">
          <h3 className="folio-strip-title">Services</h3>
          <div className="folio-services-row">
            {services.map((s, i) => (
              <div key={s} className="folio-service-pill"
                style={{
                  background: i % 2 === 0 ? accentBg : 'transparent',
                  borderColor: i % 2 === 0 ? accentBorder : '#e0ddd8',
                  color: i % 2 === 0 ? a : '#444',
                }}>
                {s}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════
          PROJECTS SECTION
      ══════════════════════════════════════ */}
      {d.projects?.length > 0 && (
        <section className="folio-projects-section">
          <div className="folio-projects-header">
            <div className="folio-projects-title-row">
              <div className="folio-proj-icon-box" style={{ background: accentBg, borderColor: accentBorder }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={a} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                </svg>
              </div>
              <h2 className="folio-projects-title">My Projects</h2>
              <div className="folio-proj-dotline" style={{ background: `repeating-linear-gradient(to right, ${a} 0, ${a} 4px, transparent 4px, transparent 10px)` }}/>
              <div className="folio-proj-dot" style={{ background: a }}/>
            </div>
            <button className="folio-view-all-btn" style={{ background: a, color: '#fff' }}>
              View All Projects →
            </button>
          </div>

          <div className="folio-proj-grid">
            {d.projects.map((x, i) => (
              <div className="folio-proj-card" key={i}>
                {/* Screenshot */}
                <div className="folio-proj-img-wrap">
                  {x.image
                    ? <img src={x.image} alt={x.name || ''}/>
                    : <div className="folio-proj-img-ph" style={{ background: `linear-gradient(135deg, ${a}18, ${b}18)` }}>
                        <span style={{ color: a }}>🖼</span>
                      </div>
                  }
                  {x.category && (
                    <span className="folio-proj-badge" style={{ background: a }}>
                      {x.category}
                    </span>
                  )}
                </div>
                {/* Info */}
                <div className="folio-proj-info">
                  <div className="folio-proj-info-left">
                    <p className="folio-proj-name">{x.name || 'Project'}</p>
                    {x.category && <p className="folio-proj-cat">{x.category}</p>}
                  </div>
                  {x.link && (
                    <a href={web(x.link)} target="_blank" rel="noopener noreferrer"
                      className="folio-proj-arrow" style={{ color: a, borderColor: accentBorder }}>
                      →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="folio-footer" style={{ background: `linear-gradient(135deg, #1a1f2e, #111520)` }}>
        <div className="folio-footer-brand">
          <div className="folio-footer-avatar" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            {(d.name || 'YN').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}
          </div>
          <div>
            <p className="folio-footer-name">{d.name || 'Your Name'}</p>
            {d.position && <p className="folio-footer-role" style={{ color: a }}>{d.position}</p>}
          </div>
        </div>

        {/* Social icons row */}
        <div className="folio-social-row">
          {d.linkedin && (
            <a href={web(d.linkedin)} target="_blank" rel="noopener noreferrer"
              className="folio-social-btn" style={{ background: accentBg, borderColor: accentBorder, color: a }}>
              <LinkedInIcon/>
            </a>
          )}
          {d.instagram && (
            <a href={web(d.instagram)} target="_blank" rel="noopener noreferrer"
              className="folio-social-btn" style={{ background: accentBg, borderColor: accentBorder, color: a }}>
              <InstagramIcon/>
            </a>
          )}
          {d.whatsapp && (
            <a href={`https://wa.me/${d.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"
              className="folio-social-btn" style={{ background: '#25d36618', borderColor: '#25d36630', color: '#25d366' }}>
              <WhatsAppIcon/>
            </a>
          )}
          {d.review && (
            <a href={web(d.review)} target="_blank" rel="noopener noreferrer"
              className="folio-social-btn" style={{ background: '#ffd16618', borderColor: '#ffd16630', color: '#ffd166' }}>
              ⭐
            </a>
          )}
        </div>

        <div className="folio-footer-cols">
          {/* Quick links */}
          <div className="folio-footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>About Me</li>
              {d.projects?.length > 0 && <li>My Projects</li>}
              {services.length > 0 && <li>Services</li>}
              <li>Contact</li>
            </ul>
          </div>

          {/* Services list */}
          {services.length > 0 && (
            <div className="folio-footer-col">
              <h4>Services</h4>
              <ul>
                {services.slice(0, 5).map(s => <li key={s}>{s}</li>)}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="folio-footer-col folio-footer-cta">
            <h4>Let's Work Together</h4>
            <p>Have a project in mind? Let's create something amazing together!</p>
            {d.email && (
              <a href={`mailto:${d.email}`} className="folio-hire-btn"
                style={{ background: a, color: '#fff' }}>
                Hire Me →
              </a>
            )}
          </div>
        </div>

        <div className="folio-footer-bottom">
          <span>© {new Date().getFullYear()} {d.name || 'Smart Profile'}. All Rights Reserved.</span>
          <span className="folio-footer-heart" style={{ color: a }}>♥</span>
        </div>
      </footer>
    </div>
  );
}
