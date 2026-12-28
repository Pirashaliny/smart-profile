import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './HoloTemplate.css';

export default function HoloTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.pink;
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
    <div className="holo-tpl" style={{ '--ha': a, '--hb': b }}>
      {/* Animated mesh gradient bg */}
      <div className="holo-mesh" aria-hidden="true">
        <div className="holo-blob holo-blob-1" style={{ background: `radial-gradient(circle, ${a}50, transparent 65%)` }}/>
        <div className="holo-blob holo-blob-2" style={{ background: `radial-gradient(circle, ${b}40, transparent 65%)` }}/>
        <div className="holo-blob holo-blob-3" style={{ background: `radial-gradient(circle, ${a}30, transparent 65%)` }}/>
      </div>

      {/* Glass card container */}
      <div className="holo-glass-wrap">
        {/* Header */}
        <div className="holo-header">
          <div className="holo-avatar-wrap">
            <div className="holo-avatar-ring" style={{ background: `conic-gradient(${a}, ${b}, ${a})` }}/>
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="holo-avatar"/>
              : <div className="holo-avatar holo-avatar-ph" style={{ background: `linear-gradient(135deg,${a}30,${b}20)` }}>🧑</div>
            }
          </div>
          <div className="holo-header-text">
            {d.company && <div className="holo-company" style={{ color: a }}>{d.company}</div>}
            <h1 className="holo-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="holo-role" style={{ background: `linear-gradient(135deg, ${a}, ${b})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{d.position}</p>}
          </div>
          {d.logo && <img src={d.logo} alt="" className="holo-logo"/>}
        </div>

        {/* About */}
        {d.about && <p className="holo-about">{d.about}</p>}

        {/* CTA */}
        <div className="holo-cta-row">
          <button className="holo-save-btn" onClick={() => saveContact(d)} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact ↓
          </button>
          {d.email && (
            <a href={`mailto:${d.email}`} className="holo-hire-btn" style={{ borderColor: `${a}50`, color: a }}>
              Hire Me →
            </a>
          )}
        </div>

        {/* Links */}
        <div className="holo-links-grid">
          {links.map(({ label, href }, i) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="holo-link-card"
              style={{ background: `linear-gradient(135deg, ${a}${i % 2 === 0 ? '14' : '0a'}, ${b}${i % 2 === 0 ? '0a' : '14'})`, borderColor: `${i % 2 === 0 ? a : b}30` }}>
              <span style={{ color: i % 2 === 0 ? a : b }}>→</span>
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="holo-block">
            <div className="holo-block-title" style={{ background: `linear-gradient(135deg, ${a}, ${b})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Skills</div>
            <div className="holo-tags">
              {skills.map((s, i) => (
                <span key={s} className="holo-tag" style={{ background: i % 2 === 0 ? `${a}18` : `${b}14`, borderColor: i % 2 === 0 ? `${a}40` : `${b}35` }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Services */}
        {services.length > 0 && (
          <div className="holo-block">
            <div className="holo-block-title" style={{ background: `linear-gradient(135deg, ${b}, ${a})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Services</div>
            <div className="holo-tags">
              {services.map((s, i) => (
                <span key={s} className="holo-tag" style={{ background: i % 2 === 0 ? `${b}14` : `${a}10`, borderColor: i % 2 === 0 ? `${b}35` : `${a}28` }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="holo-block">
            <div className="holo-block-title" style={{ background: `linear-gradient(135deg, ${a}, ${b})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Projects</div>
            <div className="holo-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className="holo-proj-card" style={{ borderColor: `${i % 2 === 0 ? a : b}25` }}>
                  {x.image && <img src={x.image} alt={x.name || ''} className="holo-proj-img"/>}
                  <div className="holo-proj-body">
                    {x.link
                      ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{ color: i % 2 === 0 ? a : b }}>{x.name}</a>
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
