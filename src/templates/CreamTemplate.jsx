import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './CreamTemplate.css';

export default function CreamTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;
  const skills = (d.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);
  const links = [
    { label: 'Call',     href: d.phone    && 'tel:' + d.phone },
    { label: 'Email',    href: d.email    && 'mailto:' + d.email },
    { label: 'WhatsApp', href: d.whatsapp && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website',  href: d.website  && web(d.website) },
    { label: 'Instagram',href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review',   href: d.review    && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="cream-tpl" style={{ '--ca': a, '--cb': b }}>
      {/* Magazine header */}
      <div className="cream-header" style={{ borderBottomColor: a }}>
        <div className="cream-header-left">
          {d.logo && <img src={d.logo} alt="" className="cream-logo"/>}
          {d.company && <span className="cream-company-name">{d.company}</span>}
        </div>
        <button className="cream-cta-top" onClick={() => saveContact(d)} style={{ background: a, color: '#fff' }}>
          Connect ↓
        </button>
      </div>

      {/* Hero — split layout */}
      <div className="cream-hero">
        <div className="cream-hero-text">
          <div className="cream-issue-tag" style={{ background: `${a}18`, color: a, borderColor: `${a}30` }}>
            {d.position || 'Professional'}
          </div>
          <h1 className="cream-name">{d.name || 'Your Name'}</h1>
          {d.about && <p className="cream-tagline">{d.about.slice(0, 120)}{d.about.length > 120 ? '...' : ''}</p>}
          <div className="cream-links-row">
            {links.slice(0, 4).map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="cream-mini-link" style={{ color: a }}>
                {label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="cream-hero-photo">
          <div className="cream-photo-shadow" style={{ background: `${a}15` }}/>
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="cream-photo"/>
            : <div className="cream-photo cream-photo-ph" style={{ background: `${a}10` }}>
                <span style={{ fontSize: 60 }}>🧑</span>
              </div>
          }
        </div>
      </div>

      {/* Full about */}
      {d.about && d.about.length > 120 && (
        <div className="cream-full-about">
          <p>{d.about}</p>
        </div>
      )}

      {/* Two-column section */}
      <div className="cream-two-col">
        {/* Contact */}
        <div className="cream-contact-col">
          <h3 className="cream-col-title" style={{ borderBottomColor: a }}>Contact</h3>
          {links.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="cream-contact-row">
              <span className="cream-contact-bullet" style={{ background: a }}/>
              <span>{label}</span>
              <span className="cream-contact-arr" style={{ color: a }}>→</span>
            </a>
          ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="cream-skills-col">
            <h3 className="cream-col-title" style={{ borderBottomColor: a }}>Skills</h3>
            <div className="cream-skills-wrap">
              {skills.map((s, i) => (
                <span key={s} className="cream-skill"
                  style={{ background: i % 2 === 0 ? `${a}15` : `${b}12`, borderColor: i % 2 === 0 ? `${a}30` : `${b}25`, color: i % 2 === 0 ? '#333' : '#444' }}>
                  {s}
                </span>
              ))}
            </div>
            {services.length > 0 && (
              <>
                <h3 className="cream-col-title" style={{ borderBottomColor: b, marginTop: 16 }}>Services</h3>
                <div className="cream-skills-wrap">
                  {services.map(s => (
                    <span key={s} className="cream-skill" style={{ background: `${b}12`, borderColor: `${b}25` }}>{s}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Projects */}
      {d.projects?.length > 0 && (
        <div className="cream-projects">
          <h3 className="cream-projects-title" style={{ borderBottomColor: a }}>Projects</h3>
          <div className="cream-proj-grid">
            {d.projects.map((x, i) => (
              <div key={i} className="cream-proj-card">
                {x.image
                  ? <img src={x.image} alt={x.name || ''} className="cream-proj-img"/>
                  : <div className="cream-proj-img cream-proj-img-ph" style={{ background: `${a}10` }}/>
                }
                <div className="cream-proj-body">
                  {x.link
                    ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="cream-proj-name" style={{ color: '#111' }}>{x.name}</a>
                    : <span className="cream-proj-name">{x.name}</span>
                  }
                  {x.category && <span className="cream-proj-cat">{x.category}</span>}
                  {x.link && <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="cream-proj-link" style={{ color: a }}>View →</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="cream-footer" style={{ background: `${a}08`, borderTopColor: `${a}20` }}>
        <span className="cream-footer-name">{d.name || 'Your Name'}</span>
        {d.email && (
          <a href={`mailto:${d.email}`} className="cream-hire" style={{ background: a, color: '#fff' }}>
            Hire Me →
          </a>
        )}
      </div>
    </div>
  );
}
