import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './RetroTemplate.css';

export default function RetroTemplate({ p }) {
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
    <div className="retro-tpl" style={{ '--ra': a, '--rb': b }}>
      {/* Retro grid background */}
      <div className="retro-grid-bg" aria-hidden="true"/>
      {/* Scanline */}
      <div className="retro-scanline" aria-hidden="true"/>

      {/* Header banner */}
      <div className="retro-header" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }}>
        <div className="retro-header-text">
          <span className="retro-star" style={{ color: '#fff' }}>★</span>
          <span>{d.name || 'YOUR NAME'}</span>
          <span className="retro-star" style={{ color: '#fff' }}>★</span>
        </div>
        <div className="retro-marquee-wrap">
          <div className="retro-marquee">
            {[d.position, d.company, ...skills.slice(0, 3)].filter(Boolean).map((x, i) => (
              <span key={i}>· {x} </span>
            ))}
            {[d.position, d.company, ...skills.slice(0, 3)].filter(Boolean).map((x, i) => (
              <span key={`b${i}`}>· {x} </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="retro-hero">
        <div className="retro-avatar-box" style={{ borderColor: a, boxShadow: `4px 4px 0 ${a}` }}>
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="retro-avatar"/>
            : <div className="retro-avatar retro-avatar-ph">◈</div>
          }
        </div>
        <div className="retro-hero-text">
          <div className="retro-name-tag" style={{ background: a, color: '#fff', boxShadow: `3px 3px 0 ${b}` }}>
            {d.name || 'YOUR NAME'}
          </div>
          {d.position && <div className="retro-role">&gt; {d.position}</div>}
          {d.company && <div className="retro-company">{d.company}</div>}
        </div>
      </div>

      {/* Dashed divider */}
      <div className="retro-dashed" style={{ borderColor: `${a}50` }}/>

      {/* About */}
      {d.about && (
        <div className="retro-block">
          <div className="retro-block-header" style={{ background: `${a}20`, borderColor: a }}>
            <span style={{ color: a }}>▶</span> ABOUT.TXT
          </div>
          <p className="retro-about">{d.about}</p>
        </div>
      )}

      {/* Save contact button — big retro style */}
      <div className="retro-cta-block">
        <button className="retro-save-btn" onClick={() => saveContact(d)}
          style={{ background: a, color: '#fff', boxShadow: `4px 4px 0 ${b}` }}>
          ▼ SAVE_CONTACT.VCF
        </button>
      </div>

      {/* Links grid */}
      {links.length > 0 && (
        <div className="retro-block">
          <div className="retro-block-header" style={{ background: `${a}20`, borderColor: a }}>
            <span style={{ color: a }}>▶</span> LINKS.DIR
          </div>
          <div className="retro-links-grid">
            {links.map(({ label, href }, i) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="retro-link-btn"
                style={{ borderColor: i % 2 === 0 ? a : b, color: i % 2 === 0 ? a : b, boxShadow: `2px 2px 0 ${i % 2 === 0 ? a : b}40` }}>
                [{label}] →
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="retro-block">
          <div className="retro-block-header" style={{ background: `${b}20`, borderColor: b }}>
            <span style={{ color: b }}>▶</span> SKILLS[]
          </div>
          <div className="retro-tags">
            {skills.map((s, i) => (
              <span key={s} className="retro-tag"
                style={{ borderColor: i % 2 === 0 ? a : b, color: i % 2 === 0 ? a : b, boxShadow: `2px 2px 0 ${i % 2 === 0 ? a : b}30` }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {d.projects?.length > 0 && (
        <div className="retro-block">
          <div className="retro-block-header" style={{ background: `${a}20`, borderColor: a }}>
            <span style={{ color: a }}>▶</span> PROJECTS/
          </div>
          <div className="retro-proj-list">
            {d.projects.map((x, i) => (
              <div key={i} className="retro-proj-row" style={{ borderColor: `${i % 2 === 0 ? a : b}40` }}>
                {x.image && <img src={x.image} alt={x.name || ''} className="retro-proj-thumb"/>}
                <div className="retro-proj-info">
                  {x.link
                    ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{ color: i % 2 === 0 ? a : b }}>{x.name}</a>
                    : <span style={{ color: '#ccc' }}>{x.name}</span>
                  }
                  {x.category && <small>[{x.category}]</small>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="retro-footer" style={{ borderTopColor: `${a}40`, background: `${a}08` }}>
        <span style={{ color: a }}>★</span>
        <span style={{ color: '#888' }}>{d.name || 'Smart Profile'} · {new Date().getFullYear()}</span>
        <span style={{ color: a }}>★</span>
      </div>
    </div>
  );
}
