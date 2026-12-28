import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './TimelineTemplate.css';

export default function TimelineTemplate({ p }) {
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

  const timelineItems = [
    d.about && { icon: '👤', label: 'About', content: d.about },
    skills.length && { icon: '⚡', label: 'Skills', content: skills.join(' · ') },
    services.length && { icon: '🛠', label: 'Services', content: services.join(' · ') },
    links.length && { icon: '🔗', label: 'Contact', isLinks: true },
    d.projects?.length && { icon: '🚀', label: 'Projects', isProjects: true },
  ].filter(Boolean);

  return (
    <div className="tl-tpl" style={{ '--ta': a, '--tb': b }}>
      {/* Header */}
      <div className="tl-header" style={{ background: `linear-gradient(135deg, #0d1024, #161a3a)` }}>
        <div className="tl-header-glow" style={{ background: `radial-gradient(ellipse 60% 80% at 80% 50%, ${a}25, transparent)` }} aria-hidden="true"/>
        <div className="tl-header-inner">
          <div className="tl-avatar-wrap">
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="tl-avatar" style={{ borderColor: a }}/>
              : <div className="tl-avatar tl-avatar-ph" style={{ background: `linear-gradient(135deg,${a}30,${b}20)`, borderColor: a }}>🧑</div>
            }
          </div>
          <div className="tl-header-text">
            {d.company && <div className="tl-company" style={{ color: a }}>{d.company}</div>}
            <h1 className="tl-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="tl-role">{d.position}</p>}
            <div className="tl-header-actions">
              <button className="tl-save-btn" onClick={() => saveContact(d)} style={{ background: `linear-gradient(135deg,${a},${b})` }}>
                Save Contact
              </button>
            </div>
          </div>
          {d.logo && <img src={d.logo} alt="" className="tl-company-logo"/>}
        </div>
      </div>

      {/* Timeline body */}
      <div className="tl-body">
        <div className="tl-line" style={{ background: `linear-gradient(to bottom, ${a}, ${b}, transparent)` }}/>
        {timelineItems.map((item, i) => (
          <div key={i} className="tl-item">
            <div className="tl-dot" style={{ background: i % 2 === 0 ? a : b, boxShadow: `0 0 12px ${i % 2 === 0 ? a : b}60` }}>
              {(() => { const IC = ICON_MAP[item.label]; return IC ? <IC size={18} color="#fff" /> : null; })()}
            </div>
            <div className="tl-card">
              <div className="tl-card-label" style={{ color: i % 2 === 0 ? a : b }}>{item.label}</div>
              {item.content && <p className="tl-card-content">{item.content}</p>}
              {item.isLinks && (
                <div className="tl-links-grid">
                  {links.map(({ label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                      className="tl-link-pill" style={{ borderColor: `${a}40`, color: a }}>
                      {label}
                    </a>
                  ))}
                </div>
              )}
              {item.isProjects && (
                <div className="tl-proj-list">
                  {d.projects.map((x, j) => (
                    <div key={j} className="tl-proj-row" style={{ borderLeftColor: j % 2 === 0 ? a : b }}>
                      {x.image && <img src={x.image} alt={x.name || ''} className="tl-proj-thumb"/>}
                      <div>
                        {x.link
                          ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{ color: a }} className="tl-proj-name">{x.name}</a>
                          : <span className="tl-proj-name">{x.name}</span>
                        }
                        {x.category && <small className="tl-proj-cat">{x.category}</small>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="tl-footer" style={{ borderTopColor: `${a}25` }}>
        <span>{d.name || 'Your Name'}</span>
        <span style={{ color: a }}>{d.position || ''}</span>
      </div>
    </div>
  );
}
