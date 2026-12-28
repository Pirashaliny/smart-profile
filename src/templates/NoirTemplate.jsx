import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './NoirTemplate.css';

export default function NoirTemplate({ p }) {
  const d = p.data || {};
  const { a } = THEME_COLORS[p.theme] || THEME_COLORS.white;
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
    <div className="noir-tpl" style={{ '--na': a }}>
      {/* Full-bleed photo hero */}
      <div className="noir-hero">
        {d.photo
          ? <img src={d.photo} alt={d.name || ''} className="noir-hero-photo"/>
          : <div className="noir-hero-photo noir-hero-ph"/>
        }
        <div className="noir-hero-overlay"/>
        <div className="noir-hero-content">
          {d.logo && <img src={d.logo} alt="" className="noir-hero-logo"/>}
          <div className="noir-hero-text">
            <div className="noir-hero-rule" style={{ background: a }}/>
            <h1 className="noir-name">{d.name || 'YOUR NAME'}</h1>
            {d.position && <p className="noir-role" style={{ color: a }}>{d.position.toUpperCase()}</p>}
            {d.company && <p className="noir-company">{d.company}</p>}
          </div>
        </div>
      </div>

      <div className="noir-body">
        {d.about && (
          <div className="noir-block">
            <div className="noir-block-num" style={{ color: a }}>01</div>
            <div className="noir-block-content">
              <div className="noir-block-title">About</div>
              <p>{d.about}</p>
            </div>
          </div>
        )}

        <div className="noir-block">
          <div className="noir-block-num" style={{ color: a }}>02</div>
          <div className="noir-block-content">
            <div className="noir-block-title">Contact</div>
            <div className="noir-links">
              <button className="noir-save-btn" onClick={() => saveContact(d)} style={{ borderColor: a, color: a }}>
                Save Contact
              </button>
              <div className="noir-links-row">
                {links.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="noir-link" style={{ color: '#ccc' }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {(skills.length > 0 || services.length > 0) && (
          <div className="noir-block">
            <div className="noir-block-num" style={{ color: a }}>03</div>
            <div className="noir-block-content">
              {skills.length > 0 && (
                <>
                  <div className="noir-block-title">Skills</div>
                  <div className="noir-tags">
                    {skills.map(s => (
                      <span key={s} className="noir-tag" style={{ borderColor: `${a}50`, color: '#ddd' }}>{s}</span>
                    ))}
                  </div>
                </>
              )}
              {services.length > 0 && (
                <div style={{ marginTop: skills.length ? 12 : 0 }}>
                  <div className="noir-block-title">Services</div>
                  <div className="noir-tags">
                    {services.map(s => (
                      <span key={s} className="noir-tag" style={{ borderColor: `${a}40`, color: '#bbb' }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {d.projects?.length > 0 && (
          <div className="noir-block">
            <div className="noir-block-num" style={{ color: a }}>04</div>
            <div className="noir-block-content">
              <div className="noir-block-title">Projects</div>
              <div className="noir-projects">
                {d.projects.map((x, i) => (
                  <div key={i} className="noir-proj">
                    {x.image && <img src={x.image} alt={x.name || ''} className="noir-proj-img"/>}
                    <div className="noir-proj-info">
                      {x.link
                        ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="noir-proj-name" style={{ color: a }}>{x.name}</a>
                        : <span className="noir-proj-name">{x.name}</span>
                      }
                      {x.category && <span className="noir-proj-cat">{x.category}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="noir-footer" style={{ borderTopColor: `${a}25` }}>
        <div className="noir-footer-rule" style={{ background: a }}/>
        <span>{d.name || 'Your Name'}</span>
        {d.email && <a href={`mailto:${d.email}`} className="noir-hire" style={{ color: a }}>Hire Me →</a>}
      </div>
    </div>
  );
}
