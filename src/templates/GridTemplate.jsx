import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './GridTemplate.css';

export default function GridTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;
  const skills = (d.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);
  const links = [
    { label: 'Call', href: d.phone && 'tel:' + d.phone },
    { label: 'Email', href: d.email && 'mailto:' + d.email },
    { label: 'WhatsApp', href: d.whatsapp && 'https://wa.me/' + d.whatsapp.replace(/\D/g, '') },
    { label: 'Website', href: d.website && web(d.website) },
    { label: 'Instagram', href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin && web(d.linkedin) },
    { label: 'Location', href: d.location && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review', href: d.review && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="grid-tpl" style={{ '--ga': a, '--gb': b }}>
      {/* Top accent bar */}
      <div className="grid-topbar" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }}/>

      {/* Bento grid */}
      <div className="grid-bento">
        {/* Identity card — big */}
        <div className="grid-card grid-identity">
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="grid-avatar"/>
            : <div className="grid-avatar grid-avatar-ph" style={{ background: `linear-gradient(135deg,${a}25,${b}15)` }}>🧑</div>
          }
          <div className="grid-identity-text">
            <h1 className="grid-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="grid-role" style={{ color: a }}>{d.position}</p>}
            {d.company && <p className="grid-company">{d.company}</p>}
            {d.logo && <img src={d.logo} alt="" className="grid-logo"/>}
          </div>
        </div>

        {/* About card */}
        {d.about && (
          <div className="grid-card grid-about">
            <div className="grid-card-label" style={{ color: a }}>About</div>
            <p>{d.about}</p>
          </div>
        )}

        {/* Save contact card */}
        <div className="grid-card grid-save" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
          <button className="grid-save-btn" onClick={() => saveContact(d)}>
            <span className="grid-save-icon">↓</span>
            <span>Save Contact</span>
          </button>
        </div>

        {/* Skills card */}
        {skills.length > 0 && (
          <div className="grid-card grid-skills">
            <div className="grid-card-label" style={{ color: a }}>Skills</div>
            <div className="grid-skill-cloud">
              {skills.map((s, i) => (
                <span key={s} className="grid-skill-tag"
                  style={{ fontSize: `${10 + (i % 3) * 2}px`, background: i % 2 === 0 ? `${a}18` : `${b}12`, borderColor: i % 2 === 0 ? `${a}35` : `${b}28`, color: i % 2 === 0 ? '#1a2a3a' : '#2a1a3a' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Links cards */}
        {links.slice(0, 4).map(({ label, href }, i) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="grid-card grid-link-card"
            style={{ borderTopColor: i % 2 === 0 ? a : b }}>
            <span className="grid-link-name">{label}</span>
            <span className="grid-link-arr" style={{ color: i % 2 === 0 ? a : b }}>→</span>
          </a>
        ))}

        {/* Services */}
        {services.length > 0 && (
          <div className="grid-card grid-services">
            <div className="grid-card-label" style={{ color: a }}>Services</div>
            <div className="grid-services-list">
              {services.map((s, i) => (
                <div key={s} className="grid-service-item" style={{ color: i % 2 === 0 ? a : b }}>
                  <span className="grid-svc-bullet">◆</span> {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* More links */}
        {links.slice(4).map(({ label, href }, i) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="grid-card grid-link-card"
            style={{ borderTopColor: i % 2 === 0 ? b : a }}>
            <span className="grid-link-name">{label}</span>
            <span className="grid-link-arr" style={{ color: i % 2 === 0 ? b : a }}>→</span>
          </a>
        ))}

        {/* Projects */}
        {d.projects?.slice(0, 4).map((x, i) => (
          <div key={i} className="grid-card grid-proj-card">
            {x.image && <img src={x.image} alt={x.name || ''} className="grid-proj-img"/>}
            <div className="grid-proj-body">
              {x.link
                ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="grid-proj-name" style={{ color: a }}>{x.name}</a>
                : <span className="grid-proj-name">{x.name}</span>
              }
              {x.category && <span className="grid-proj-cat">{x.category}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="grid-footer" style={{ borderTopColor: `${a}25` }}>
        <span className="grid-footer-mark" style={{ background: `linear-gradient(135deg,${a},${b})` }}>
          {(d.name || 'YN').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
        </span>
        <span className="grid-footer-name">{d.name || 'Your Name'}</span>
        {d.email && <a href={`mailto:${d.email}`} className="grid-hire" style={{ background: `linear-gradient(135deg,${a},${b})` }}>Hire Me →</a>}
      </div>
    </div>
  );
}
