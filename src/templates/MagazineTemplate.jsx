import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './MagazineTemplate.css';

export default function MagazineTemplate({ p }) {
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
    <div className="mag-tpl" style={{ '--ma': a, '--mb': b }}>
      {/* Top editorial bar */}
      <div className="mag-topbar" style={{ background: '#111', color: '#fff' }}>
        <span className="mag-vol">SMART PROFILE</span>
        <span className="mag-issue">{d.position || 'PROFESSIONAL'}</span>
        <span className="mag-year">{new Date().getFullYear()}</span>
      </div>

      {/* Cover - like magazine front page */}
      <div className="mag-cover">
        {/* Background photo */}
        <div className="mag-cover-photo-wrap">
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="mag-cover-photo"/>
            : <div className="mag-cover-photo mag-cover-ph" style={{ background: `linear-gradient(145deg, ${a}20, ${b}10)` }}/>
          }
          <div className="mag-cover-gradient"/>
        </div>

        {/* Cover text overlay */}
        <div className="mag-cover-text">
          <div className="mag-cover-label" style={{ background: a, color: '#fff' }}>
            {d.company || 'FEATURED'}
          </div>
          <h1 className="mag-cover-name">{d.name || 'Your Name'}</h1>
          {d.position && <p className="mag-cover-role" style={{ color: a }}>{d.position}</p>}
        </div>

        {/* Logo badge */}
        {d.logo && (
          <div className="mag-cover-logo-wrap">
            <img src={d.logo} alt={d.company || ''}/>
          </div>
        )}
      </div>

      {/* Page body */}
      <div className="mag-body">
        {/* About — editorial style with dropcap */}
        {d.about && (
          <div className="mag-about-section">
            <div className="mag-about-rule" style={{ background: a }}/>
            <p className="mag-about">
              <span className="mag-dropcap" style={{ color: a }}>{d.about[0]}</span>
              {d.about.slice(1)}
            </p>
          </div>
        )}

        {/* Two-col: contact + skills */}
        <div className="mag-two-col">
          <div className="mag-col">
            <div className="mag-col-heading" style={{ borderBottomColor: a, color: '#111' }}>Contact</div>
            <div className="mag-contact-list">
              {links.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="mag-contact-line">
                  <span className="mag-contact-rule" style={{ background: a }}/>
                  {label}
                </a>
              ))}
            </div>
            <button className="mag-save-btn" onClick={() => saveContact(d)} style={{ background: a, color: '#fff' }}>
              Save Contact ↓
            </button>
          </div>

          {(skills.length > 0 || services.length > 0) && (
            <div className="mag-col">
              {skills.length > 0 && (
                <>
                  <div className="mag-col-heading" style={{ borderBottomColor: a, color: '#111' }}>Skills</div>
                  <div className="mag-tags">
                    {skills.map((s, i) => (
                      <span key={s} className="mag-tag" style={{ background: i % 2 === 0 ? `${a}18` : `${b}12`, borderColor: i % 2 === 0 ? `${a}30` : `${b}25` }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {services.length > 0 && (
                <div style={{ marginTop: skills.length ? 14 : 0 }}>
                  <div className="mag-col-heading" style={{ borderBottomColor: b, color: '#111' }}>Services</div>
                  <div className="mag-tags">
                    {services.map(s => (
                      <span key={s} className="mag-tag" style={{ background: `${b}10`, borderColor: `${b}22` }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Projects — editorial layout */}
        {d.projects?.length > 0 && (
          <div className="mag-projects">
            <div className="mag-projects-heading" style={{ borderBottomColor: a }}>
              <span style={{ color: a }}>✦</span> FEATURED WORK
            </div>
            <div className="mag-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className={`mag-proj-card${i === 0 ? ' mag-proj-featured' : ''}`}>
                  {x.image && <img src={x.image} alt={x.name || ''}/>}
                  <div className="mag-proj-body">
                    <div className="mag-proj-num" style={{ color: a }}>{String(i + 1).padStart(2, '0')}</div>
                    {x.link
                      ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="mag-proj-name" style={{ color: '#111' }}>{x.name}</a>
                      : <span className="mag-proj-name">{x.name}</span>
                    }
                    {x.category && <small>{x.category}</small>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mag-footer" style={{ background: '#111' }}>
        {d.email && <a href={`mailto:${d.email}`} className="mag-hire-btn" style={{ background: a, color: '#fff' }}>Hire Me →</a>}
        <span style={{ color: '#666', fontSize: 11 }}>{d.name || 'Smart Profile'} · © {new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
