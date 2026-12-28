/* =============================================
   STUDIO TEMPLATE — Editorial light theme
   Original design: big cut-out photo + colour
   circle, cream body, dark contact panel
   ============================================= */
import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './StudioTemplate.css';

export default function StudioTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  const links = [
    { label: 'Call',    href: d.phone     && 'tel:' + d.phone },
    { label: 'Email',   href: d.email     && 'mailto:' + d.email },
    { label: 'WhatsApp',href: d.whatsapp  && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website', href: d.website   && web(d.website) },
    { label: 'Instagram',href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin) },
    { label: 'Google Review', href: d.review && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="studio-tpl" style={{ '--sa': a, '--sb': b }}>
      {/* ── TOP HERO ── */}
      <div className="studio-hero" style={{ background: `linear-gradient(135deg, ${a}20, ${b}15)` }}>
        {/* Background circle decoration */}
        <div className="studio-circle" style={{ background: `linear-gradient(135deg, ${a}50, ${b}60)` }}/>

        {/* Photo */}
        <div className="studio-photo-wrap">
          {d.photo
            ? <img className="studio-photo" src={d.photo} alt={d.name || ''}/>
            : <div className="studio-photo studio-photo-ph" style={{ background: `linear-gradient(135deg, ${a}30, ${b}40)` }}>
                <span>🧑</span>
              </div>
          }
        </div>

        {/* Title block */}
        <div className="studio-title-block">
          {d.company && <div className="studio-company-row">
            {d.logo && <img src={d.logo} alt="" className="studio-company-logo"/>}
            <span className="studio-company-name">{d.company}</span>
          </div>}
          <h1 className="studio-name">{d.name || 'Your Name'}</h1>
          {d.position && (
            <div className="studio-position-pill" style={{ background: `${a}18`, borderColor: `${a}30`, color: a }}>
              {d.position}
            </div>
          )}
        </div>
      </div>

      {/* ── ABOUT ── */}
      {d.about && (
        <div className="studio-about">
          <div className="studio-section-rule" style={{ background: a }}/>
          <p>{d.about}</p>
        </div>
      )}

      {/* ── DARK CONTACT PANEL ── */}
      <div className="studio-dark">
        {/* Primary CTA */}
        <button className="studio-save-btn"
          onClick={() => saveContact(d)}
          style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
          Save Contact
        </button>

        {/* Link pills */}
        {links.length > 0 && (
          <div className="studio-links">
            {links.map(({ label, href }) => (
              <a key={label} className="studio-link-pill"
                href={href} target="_blank" rel="noopener noreferrer"
                style={{ borderColor: `${a}30`, color: '#d0d8f8' }}>
                {label}
              </a>
            ))}
          </div>
        )}

        {/* Skills row */}
        {d.skills && (
          <div className="studio-dp-row">
            <span className="studio-dp-label">Skills</span>
            <div className="studio-dp-tags">
              {d.skills.split(',').map(s => s.trim()).filter(Boolean).map(s => (
                <span key={s} className="studio-dp-tag" style={{ borderColor: `${a}40`, color: a }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Services row */}
        {d.services && (
          <div className="studio-dp-row">
            <span className="studio-dp-label">Services</span>
            <div className="studio-dp-tags">
              {d.services.split(',').map(s => s.trim()).filter(Boolean).map(s => (
                <span key={s} className="studio-dp-tag" style={{ borderColor: `${b}40`, color: b }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── PROJECTS ── */}
      {d.projects?.length > 0 && (
        <div className="studio-projects">
          <h3 className="studio-projects-title">Projects</h3>
          <div className="studio-proj-grid">
            {d.projects.map((x, i) => (
              <div className="studio-proj" key={i}
                style={{ borderTopColor: i % 2 === 0 ? a : b }}>
                {x.image && <img src={x.image} alt={x.name || ''}/>}
                <div className="studio-proj-body">
                  {x.link
                    ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer"
                        style={{ color: i % 2 === 0 ? a : b }}>{x.name}</a>
                    : <span>{x.name}</span>
                  }
                  {x.category && <small>{x.category}</small>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <div className="studio-footer" style={{ background: `linear-gradient(135deg, ${a}18, ${b}10)` }}>
        <div className="studio-footer-name">{d.name || 'Your Name'}</div>
        {d.email && (
          <a href={`mailto:${d.email}`} className="studio-hire-btn"
            style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Hire Me →
          </a>
        )}
      </div>
    </div>
  );
}
