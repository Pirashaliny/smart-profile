import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './VibrantTemplate.css';

export default function VibrantTemplate({ p }) {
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
    <div className="vibrant-tpl" style={{ '--va': a, '--vb': b }}>
      {/* Full-bleed gradient hero */}
      <div className="vibrant-hero" style={{ background: `linear-gradient(145deg, ${a} 0%, ${b} 100%)` }}>
        <div className="vibrant-hero-shapes" aria-hidden="true">
          <div className="vibrant-circle-1"/>
          <div className="vibrant-circle-2"/>
        </div>
        <div className="vibrant-hero-content">
          <div className="vibrant-avatar-wrap">
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="vibrant-avatar"/>
              : <div className="vibrant-avatar vibrant-avatar-ph">🧑</div>
            }
          </div>
          <h1 className="vibrant-name">{d.name || 'Your Name'}</h1>
          {d.position && <div className="vibrant-role-tag">{d.position}</div>}
          {d.company && (
            <div className="vibrant-company-row">
              {d.logo && <img src={d.logo} alt="" className="vibrant-logo"/>}
              <span>{d.company}</span>
            </div>
          )}
        </div>
      </div>

      <div className="vibrant-body">
        {/* About — big quote style */}
        {d.about && (
          <div className="vibrant-about-block">
            <div className="vibrant-quote-mark" style={{ color: a }}>"</div>
            <p className="vibrant-about">{d.about}</p>
          </div>
        )}

        {/* CTA row */}
        <div className="vibrant-cta">
          <button className="vibrant-save" onClick={() => saveContact(d)} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact
          </button>
          {d.email && <a href={`mailto:${d.email}`} className="vibrant-hire" style={{ background: '#111', color: '#fff' }}>Hire Me →</a>}
        </div>

        {/* Contact blocks */}
        {links.length > 0 && (
          <div className="vibrant-links">
            {links.map(({ label, href }, i) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="vibrant-link-block"
                style={{ background: i === 0 ? `linear-gradient(135deg, ${a}, ${b})` : i % 3 === 1 ? '#1a1a2e' : '#f5f2ee', color: i <= 1 ? '#fff' : '#333', borderColor: i > 1 ? '#e0ddd6' : 'transparent' }}>
                <span className="vibrant-link-label">{label}</span>
                <span className="vibrant-link-arrow" style={{ color: i <= 1 ? 'rgba(255,255,255,.7)' : a }}>→</span>
              </a>
            ))}
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="vibrant-block">
            <div className="vibrant-block-title" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
              <span>Skills</span>
            </div>
            <div className="vibrant-skill-tags">
              {skills.map((s, i) => (
                <span key={s} className="vibrant-skill-tag"
                  style={{ background: i % 3 === 0 ? `${a}18` : i % 3 === 1 ? `${b}14` : '#1a1a2e12', borderColor: i % 3 === 0 ? `${a}35` : i % 3 === 1 ? `${b}28` : '#1a1a2e20' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Services */}
        {services.length > 0 && (
          <div className="vibrant-block">
            <div className="vibrant-block-title" style={{ background: '#1a1a2e' }}>
              <span style={{ color: '#fff' }}>Services</span>
            </div>
            <div className="vibrant-services-grid">
              {services.map((s, i) => (
                <div key={s} className="vibrant-service-pill"
                  style={{ background: i % 2 === 0 ? `${a}15` : `${b}12`, borderColor: i % 2 === 0 ? `${a}30` : `${b}25`, color: '#333' }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="vibrant-block">
            <div className="vibrant-block-title" style={{ background: `linear-gradient(135deg, ${b}, ${a})` }}>
              <span>Projects</span>
            </div>
            <div className="vibrant-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className="vibrant-proj-card" style={{ borderTopColor: i % 2 === 0 ? a : b }}>
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="vibrant-proj-info">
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

      <div className="vibrant-footer" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
        <span style={{ color: '#fff', fontWeight: 700 }}>{d.name || 'Your Name'}</span>
        <span style={{ color: 'rgba(255,255,255,.7)', fontSize: 12 }}>© {new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
