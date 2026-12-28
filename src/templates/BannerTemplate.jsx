/* =============================================
   BANNER TEMPLATE — Bold header, two-col grid
   Original design: oversized gradient header,
   round avatar overlap, pill contact row,
   bento-style project grid
   ============================================= */
import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './BannerTemplate.css';

export default function BannerTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;

  const links = [
    { label: 'Call',    href: d.phone     && 'tel:' + d.phone },
    { label: 'Email',   href: d.email     && 'mailto:' + d.email },
    { label: 'WhatsApp',href: d.whatsapp  && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website', href: d.website   && web(d.website) },
    { label: 'Instagram',href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review',   href: d.review    && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="banner-tpl" style={{ '--ba': a, '--bb': b }}>
      {/* ── HEADER BAND ── */}
      <div className="banner-header" style={{ background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)` }}>
        {/* Pattern overlay */}
        <div className="banner-pattern" aria-hidden="true"/>

        {d.logo && <img className="banner-logo" src={d.logo} alt={d.company || ''}/>}

        <div className="banner-header-text">
          {d.company && <span className="banner-company">{d.company}</span>}
          <h2 className="banner-name">{d.name || 'Your Name'}</h2>
          {d.position && <p className="banner-role">{d.position}</p>}
        </div>
      </div>

      {/* ── AVATAR ── */}
      <div className="banner-avatar-row">
        <div className="banner-avatar-wrap">
          {d.photo
            ? <img className="banner-avatar" src={d.photo} alt={d.name || ''}
                style={{ boxShadow: `0 0 0 3px ${a}` }}/>
            : <div className="banner-avatar banner-avatar-ph"
                style={{ background: `linear-gradient(135deg, ${a}, ${b})`, boxShadow: `0 0 0 3px ${a}` }}>
                🧑
              </div>
          }
        </div>
      </div>

      <div className="banner-body">
        {/* About */}
        {d.about && <p className="banner-about">{d.about}</p>}

        {/* Contact pill strip */}
        <div className="banner-links">
          <button className="banner-pill banner-pill-primary"
            onClick={() => saveContact(d)}
            style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact
          </button>
          {links.map(({ label, href }) => (
            <a key={label} className="banner-pill"
              href={href} target="_blank" rel="noopener noreferrer"
              style={{ borderColor: `${a}50`, color: '#1a1a2e' }}>
              {label}
            </a>
          ))}
        </div>

        {/* Skills/services */}
        {(d.skills || d.services) && (
          <div className="banner-tags">
            {(d.skills || '').split(',').map(s => s.trim()).filter(Boolean).map(s => (
              <span key={s} className="banner-tag" style={{ background: `${a}14`, borderColor: `${a}30`, color: '#333' }}>{s}</span>
            ))}
            {(d.services || '').split(',').map(s => s.trim()).filter(Boolean).map(s => (
              <span key={s} className="banner-tag" style={{ background: `${b}10`, borderColor: `${b}25`, color: '#444' }}>{s}</span>
            ))}
          </div>
        )}

        {/* Projects bento grid */}
        {d.projects?.length > 0 && (
          <div className="banner-projects">
            <p className="banner-proj-label">Projects</p>
            <div className="banner-proj-grid">
              {d.projects.map((x, i) => (
                <div
                  key={i}
                  className={`banner-proj${i === 0 ? ' banner-proj-featured' : ''}`}
                  style={{ borderTopColor: i === 0 ? a : '#eee' }}
                >
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="banner-proj-info">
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
    </div>
  );
}
