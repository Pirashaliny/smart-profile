import { web, saveContact, THEME_COLORS } from './utils';
import './ForestTemplate.css';

export default function ForestTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.green;
  const skills = (d.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);
  const links = [
    { label: 'Call', icon: '📞', href: d.phone && 'tel:' + d.phone },
    { label: 'Email', icon: '✉️', href: d.email && 'mailto:' + d.email },
    { label: 'WhatsApp', icon: '💬', href: d.whatsapp && 'https://wa.me/' + d.whatsapp.replace(/\D/g, '') },
    { label: 'Website', icon: '🌐', href: d.website && web(d.website) },
    { label: 'Instagram', icon: '📸', href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', icon: '💼', href: d.linkedin && web(d.linkedin) },
    { label: 'Location', icon: '📍', href: d.location && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review', icon: '⭐', href: d.review && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="forest-tpl" style={{ '--fa': a, '--fb': b }}>
      {/* Hero — organic wave shape */}
      <div className="forest-hero">
        <div className="forest-hero-bg" style={{ background: `linear-gradient(160deg, #1a3326 0%, #0f2318 60%, #0a1a10 100%)` }}/>
        <svg className="forest-wave" viewBox="0 0 540 60" preserveAspectRatio="none">
          <path d="M0,0 C120,60 420,0 540,50 L540,60 L0,60 Z" fill="#f5f2ee"/>
        </svg>
        <div className="forest-hero-content">
          <div className="forest-avatar-wrap">
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="forest-avatar" style={{ borderColor: a }}/>
              : <div className="forest-avatar forest-avatar-ph" style={{ background: `linear-gradient(135deg,${a}40,${b}25)`, borderColor: a }}>🧑</div>
            }
          </div>
          <div className="forest-hero-text">
            {d.company && <div className="forest-company" style={{ color: a }}>{d.company}</div>}
            <h1 className="forest-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="forest-role">{d.position}</p>}
            {d.logo && <img src={d.logo} alt="" className="forest-logo"/>}
          </div>
        </div>
      </div>

      {/* Cream body */}
      <div className="forest-body">
        {d.about && (
          <div className="forest-about-wrap">
            <div className="forest-leaf-accent" style={{ background: a }} aria-hidden="true"/>
            <p className="forest-about">{d.about}</p>
          </div>
        )}

        {/* CTA */}
        <div className="forest-cta-row">
          <button className="forest-save-btn" onClick={() => saveContact(d)}
            style={{ background: `linear-gradient(135deg, #1a3326, #0f2318)`, color: '#fff' }}>
            <span style={{ color: a }}>↓</span> Save Contact
          </button>
          {d.email && (
            <a href={`mailto:${d.email}`} className="forest-hire-btn" style={{ borderColor: a, color: '#1a3326' }}>
              Hire Me →
            </a>
          )}
        </div>

        {/* Contact list */}
        <div className="forest-contact-section">
          <div className="forest-section-title" style={{ color: '#1a3326' }}>Get In Touch</div>
          <div className="forest-contact-grid">
            {links.map(({ label, icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="forest-contact-card" style={{ borderColor: `${a}30` }}>
                <span className="forest-contact-icon" style={{ background: `${a}18`, color: a }}>{icon}</span>
                <span className="forest-contact-label">{label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="forest-skills-section">
            <div className="forest-section-title" style={{ color: '#1a3326' }}>Skills</div>
            <div className="forest-skills-wrap">
              {skills.map((s, i) => (
                <span key={s} className="forest-skill"
                  style={{ background: i % 2 === 0 ? `${a}18` : '#1a332615', borderColor: i % 2 === 0 ? `${a}35` : '#1a332630', color: '#1a3326' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Services */}
        {services.length > 0 && (
          <div className="forest-services-section">
            <div className="forest-section-title" style={{ color: '#1a3326' }}>Services</div>
            <div className="forest-services-list">
              {services.map((s, i) => (
                <div key={s} className="forest-service-row" style={{ borderLeftColor: i % 2 === 0 ? a : '#1a3326' }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="forest-projects-section">
            <div className="forest-section-title" style={{ color: '#1a3326' }}>Projects</div>
            <div className="forest-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className="forest-proj-card" style={{ borderTopColor: i % 2 === 0 ? a : '#1a3326' }}>
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="forest-proj-body">
                    {x.link
                      ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{ color: '#1a3326' }}>{x.name}</a>
                      : <span>{x.name}</span>
                    }
                    {x.category && <small>{x.category}</small>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="forest-footer" style={{ background: '#1a3326' }}>
        <span style={{ color: a }}>{d.name || 'Your Name'}</span>
        <span style={{ color: 'rgba(255,255,255,.4)', fontSize: 11 }}>© {new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
