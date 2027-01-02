import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './SplitTemplate.css';

export default function SplitTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.purple;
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
    <div className="split-tpl" style={{ '--spa': a, '--spb': b }}>
      {/* LEFT — dark identity panel */}
      <div className="split-left" style={{ background: `linear-gradient(160deg, #0d1130 0%, #07091c 100%)` }}>
        <div className="split-left-glow" style={{ background: `radial-gradient(circle at 50% 30%, ${a}30, transparent 65%)` }} aria-hidden="true"/>
        <div className="split-left-content">
          <div className="split-avatar-frame" style={{ borderColor: `${a}50`, boxShadow: `0 0 24px ${a}30` }}>
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="split-avatar"/>
              : <div className="split-avatar split-avatar-ph" style={{ background: `linear-gradient(135deg,${a}25,${b}15)` }}>🧑</div>
            }
          </div>
          {d.logo && <img src={d.logo} alt="" className="split-logo"/>}
          <h2 className="split-name">{d.name || 'Your Name'}</h2>
          {d.position && <p className="split-role" style={{ color: a }}>{d.position}</p>}
          {d.company && <p className="split-company">{d.company}</p>}

          <div className="split-divider" style={{ background: `linear-gradient(to right, transparent, ${a}60, transparent)` }}/>

          <div className="split-contact-list">
            {links.map(({ label, href }) => {
              const IconComp = ICON_MAP[label] || ICON_MAP['Google Review'];
              return (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="split-contact-item">
                  <span className="split-contact-icon" style={{ background: `${a}20`, color: a }}>
                    {IconComp ? <IconComp size={14} color={a}/> : null}
                  </span>
                  <span>{label}</span>
                  <span className="split-contact-arr" style={{ color: a }}>›</span>
                </a>
              );
            })}
          </div>

          <button className="split-save-btn" onClick={() => saveContact(d)}
            style={{ background: `linear-gradient(135deg,${a},${b})` }}>
            Save Contact ↓
          </button>
        </div>
      </div>

      {/* RIGHT — light content panel */}
      <div className="split-right">
        {d.about && (
          <div className="split-block">
            <div className="split-block-label" style={{ color: a }}>About</div>
            <p>{d.about}</p>
          </div>
        )}

        {skills.length > 0 && (
          <div className="split-block">
            <div className="split-block-label" style={{ color: a }}>Skills</div>
            <div className="split-tags">
              {skills.map((s, i) => (
                <span key={s} className="split-tag" style={{ background: i % 2 === 0 ? `${a}15` : `${b}10`, borderColor: i % 2 === 0 ? `${a}30` : `${b}25`, color: i % 2 === 0 ? '#1a2a3a' : '#2a1a3a' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {services.length > 0 && (
          <div className="split-block">
            <div className="split-block-label" style={{ color: a }}>Services</div>
            <div className="split-services">
              {services.map((s, i) => (
                <div key={s} className="split-service-row" style={{ borderLeftColor: i % 2 === 0 ? a : b }}>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {d.projects?.length > 0 && (
          <div className="split-block">
            <div className="split-block-label" style={{ color: a }}>Projects</div>
            <div className="split-proj-list">
              {d.projects.map((x, i) => (
                <div key={i} className="split-proj-card">
                  {x.image && <img src={x.image} alt={x.name || ''} className="split-proj-img"/>}
                  <div className="split-proj-info">
                    <div className="split-proj-row">
                      {x.link
                        ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="split-proj-name" style={{ color: a }}>{x.name}</a>
                        : <span className="split-proj-name">{x.name}</span>
                      }
                      {x.category && <span className="split-proj-cat" style={{ background: `${a}18`, color: a }}>{x.category}</span>}
                    </div>
                    {x.link && (
                      <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="split-proj-link" style={{ color: a }}>
                        View project →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {d.email && (
          <div className="split-hire-wrap">
            <a href={`mailto:${d.email}`} className="split-hire-btn"
              style={{ background: `linear-gradient(135deg,${a},${b})` }}>
              Hire Me →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
