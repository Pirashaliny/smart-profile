/* =============================================
   MINIMAL TEMPLATE — Swiss clean design
   Original design: serif-inspired headers,
   generous white space, left-rail accent,
   monochrome with single accent colour
   ============================================= */
import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './MinimalTemplate.css';

export default function MinimalTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  const links = [
    { label: 'Call',    href: d.phone     && 'tel:' + d.phone,      icon: '→' },
    { label: 'Email',   href: d.email     && 'mailto:' + d.email,   icon: '→' },
    { label: 'WhatsApp',href: d.whatsapp  && 'https://wa.me/' + d.whatsapp.replace(/\D/g,''), icon: '→' },
    { label: 'Website', href: d.website   && web(d.website),        icon: '↗' },
    { label: 'Instagram',href: d.instagram && web(d.instagram),     icon: '↗' },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin),      icon: '↗' },
    { label: 'Location', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location), icon: '→' },
    { label: 'Google Review', href: d.review && web(d.review),      icon: '↗' },
  ].filter(x => x.href);

  return (
    <div className="min-tpl" style={{ '--ma': a, '--mb': b }}>
      {/* Top accent stripe */}
      <div className="min-stripe" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }}/>

      {/* Header */}
      <div className="min-header">
        <div className="min-header-left">
          {d.photo
            ? <img className="min-avatar" src={d.photo} alt={d.name || ''}/>
            : <div className="min-avatar min-avatar-ph"
                style={{ background: `linear-gradient(135deg, ${a}20, ${b}15)`, borderColor: `${a}40` }}>
                <span style={{ fontSize: 28 }}>🧑</span>
              </div>
          }
        </div>
        <div className="min-header-right">
          {d.company && (
            <div className="min-company">
              {d.logo && <img src={d.logo} alt="" className="min-company-logo" style={{ opacity: 0.6 }}/>}
              <span>{d.company}</span>
            </div>
          )}
          <h2 className="min-name">{d.name || 'Your Name'}</h2>
          {d.position && (
            <p className="min-position" style={{ color: a }}>{d.position}</p>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="min-rule"/>

      <div className="min-body">
        {/* About */}
        {d.about && <p className="min-about">{d.about}</p>}

        {/* Save contact CTA */}
        <button className="min-save-btn" onClick={() => saveContact(d)}
          style={{ borderColor: a, color: a }}>
          <span>Save Contact</span>
          <span className="min-save-arrow" style={{ background: a }}>→</span>
        </button>

        {/* Links */}
        {links.length > 0 && (
          <div className="min-links">
            {links.map(({ label, href, icon }) => (
              <a key={label} className="min-link" href={href}
                target="_blank" rel="noopener noreferrer">
                <span className="min-link-label">{label}</span>
                <span className="min-link-icon" style={{ color: a }}>{icon}</span>
              </a>
            ))}
          </div>
        )}

        {/* Skills */}
        {d.skills && (
          <div className="min-section">
            <h3 style={{ color: a }}>Skills</h3>
            <p>{d.skills}</p>
          </div>
        )}

        {/* Services */}
        {d.services && (
          <div className="min-section">
            <h3 style={{ color: a }}>Services</h3>
            <p>{d.services}</p>
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="min-section">
            <h3 style={{ color: a }}>Projects</h3>
            <div className="min-projects">
              {d.projects.map((x, i) => (
                <div className="min-project" key={i}
                  style={{ borderLeftColor: i % 2 === 0 ? a : b }}>
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="min-proj-info">
                    {x.link
                      ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer"
                          style={{ color: a }}>{x.name}</a>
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

      {/* Footer line */}
      <div className="min-footer" style={{ borderTopColor: `${a}30` }}>
        <span className="min-footer-initials" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
          {(d.name || 'YN').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()}
        </span>
        <span className="min-footer-name">{d.name || 'Your Name'}</span>
      </div>
    </div>
  );
}
