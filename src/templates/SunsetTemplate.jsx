import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './SunsetTemplate.css';

export default function SunsetTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.gold;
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
    <div className="sunset-tpl" style={{ '--sa': a, '--sb': b }}>
      {/* Big warm gradient header */}
      <div className="sunset-hero" style={{ background: `linear-gradient(160deg, ${a} 0%, ${b} 60%, #c0392b 100%)` }}>
        <div className="sunset-hero-overlay" aria-hidden="true"/>
        <div className="sunset-hero-content">
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="sunset-avatar"/>
            : <div className="sunset-avatar sunset-avatar-ph">🧑</div>
          }
          <div className="sunset-hero-text">
            <div className="sunset-greeting">Hello, I'm</div>
            <h1 className="sunset-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="sunset-role">{d.position}</p>}
            {d.company && <p className="sunset-company">{d.company}</p>}
          </div>
        </div>
        {d.logo && <img src={d.logo} alt="" className="sunset-logo"/>}
      </div>

      <div className="sunset-body">
        {d.about && (
          <div className="sunset-about-block">
            <div className="sunset-section-title" style={{ color: a }}>About</div>
            <p>{d.about}</p>
          </div>
        )}

        <div className="sunset-cta-row">
          <button className="sunset-save" onClick={() => saveContact(d)} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact
          </button>
          {links.slice(0, 3).map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="sunset-quick-link" style={{ borderColor: `${a}50`, color: '#333' }}>
              {label}
            </a>
          ))}
        </div>

        {(skills.length > 0 || services.length > 0) && (
          <div className="sunset-tags-block">
            <div className="sunset-section-title" style={{ color: a }}>Skills & Services</div>
            <div className="sunset-tags">
              {[...skills, ...services].map((s, i) => (
                <span key={s} className="sunset-tag" style={{ background: i < skills.length ? `${a}18` : `${b}14`, borderColor: i < skills.length ? `${a}35` : `${b}28` }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {links.length > 0 && (
          <div className="sunset-links-block">
            <div className="sunset-section-title" style={{ color: a }}>Reach Me</div>
            <div className="sunset-links-grid">
              {links.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="sunset-link-card" style={{ borderTopColor: a }}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}

        {d.projects?.length > 0 && (
          <div className="sunset-projects-block">
            <div className="sunset-section-title" style={{ color: a }}>Work</div>
            <div className="sunset-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className="sunset-proj">
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="sunset-proj-body">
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
      <div className="sunset-footer" style={{ background: `linear-gradient(135deg, ${a}18, ${b}10)`, borderTopColor: `${a}25` }}>
        <span>{d.name || 'Your Name'}</span>
        {d.email && <a href={`mailto:${d.email}`} className="sunset-hire" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>Hire Me →</a>}
      </div>
    </div>
  );
}
