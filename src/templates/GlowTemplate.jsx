/* =============================================
   GLOW TEMPLATE — Aurora glassmorphism card
   Original design: dark deep-space feel,
   floating avatar, radial glow, pill buttons
   ============================================= */
import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './GlowTemplate.css';

export default function GlowTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  const links = [
    { label: 'Save Contact', action: () => saveContact(d) },
    { label: 'Call',    href: d.phone     && 'tel:' + d.phone },
    { label: 'Email',   href: d.email     && 'mailto:' + d.email },
    { label: 'WhatsApp',href: d.whatsapp  && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website', href: d.website   && web(d.website) },
    { label: 'Instagram',href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Google Review', href: d.review && web(d.review) },
  ].filter(x => x.href || x.action);

  return (
    <div className="glow-tpl" style={{ '--ga': a, '--gb': b }}>
      {/* Aurora bg blobs */}
      <div className="glow-blob glow-blob-1" style={{ background: `radial-gradient(circle, ${a}40, transparent 70%)` }}/>
      <div className="glow-blob glow-blob-2" style={{ background: `radial-gradient(circle, ${b}35, transparent 70%)` }}/>

      <div className="glow-content">
        {/* Avatar with animated ring */}
        <div className="glow-avatar-wrap">
          <div className="glow-avatar-ring" style={{ boxShadow: `0 0 0 2px ${a}60, 0 0 24px ${a}50, 0 0 50px ${a}20` }}/>
          {d.photo
            ? <img className="glow-avatar" src={d.photo} alt={d.name || ''}/>
            : <div className="glow-avatar glow-avatar-ph" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>🧑</div>
          }
        </div>

        {/* Identity */}
        {d.company && (
          <div className="glow-company" style={{ color: a }}>
            {d.logo && <img src={d.logo} alt="" className="glow-company-logo"/>}
            {d.company}
          </div>
        )}
        <h2 className="glow-name">{d.name || 'Your Name'}</h2>
        {d.position && <p className="glow-position">{d.position}</p>}
        {d.about && <p className="glow-about">{d.about}</p>}

        {/* Divider line */}
        <div className="glow-rule" style={{ background: `linear-gradient(to right, transparent, ${a}50, transparent)` }}/>

        {/* Button grid */}
        <div className="glow-links">
          {links.map(({ label, href, action }) =>
            action
              ? <button key={label} className="glow-link-btn" onClick={action}
                  style={{ borderColor: `${a}40` }}>
                  {label}
                </button>
              : <a key={label} className="glow-link-btn" href={href} target="_blank" rel="noopener noreferrer"
                  style={{ borderColor: `${a}30` }}>
                  {label}
                </a>
          )}
        </div>

        {/* Skills + Services */}
        {(d.skills || d.services) && (
          <div className="glow-tags-wrap">
            {(d.skills || '').split(',').map(s => s.trim()).filter(Boolean).map(s => (
              <span key={s} className="glow-tag" style={{ borderColor: `${a}30`, color: a }}>
                {s}
              </span>
            ))}
            {(d.services || '').split(',').map(s => s.trim()).filter(Boolean).map(s => (
              <span key={s} className="glow-tag" style={{ borderColor: `${b}30`, color: b }}>
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="glow-projects">
            <p className="glow-section-label">Projects</p>
            <div className="glow-proj-grid">
              {d.projects.map((x, i) => (
                <div className="glow-proj-card" key={i}>
                  {x.image && <img src={x.image} alt={x.name || ''} className="glow-proj-img"/>}
                  <div className="glow-proj-info">
                    {x.link
                      ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{ color: a }}>{x.name}</a>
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
    </div>
  );
}
