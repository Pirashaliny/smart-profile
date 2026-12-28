import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './SlateTemplate.css';

export default function SlateTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;
  const skills = (d.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);
  const links = [
    { label: 'Call',     href: d.phone    && 'tel:' + d.phone },
    { label: 'Email',    href: d.email    && 'mailto:' + d.email },
    { label: 'WhatsApp', href: d.whatsapp && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website',  href: d.website  && web(d.website) },
    { label: 'Instagram',href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review',   href: d.review    && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="slate-tpl" style={{ '--sa': a, '--sb': b }}>
      {/* Sidebar */}
      <div className="slate-sidebar" style={{ background: `linear-gradient(180deg, #1e2535, #141927)` }}>
        <div className="slate-avatar-wrap">
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="slate-avatar" style={{ borderColor: a }}/>
            : <div className="slate-avatar slate-avatar-ph" style={{ background: `linear-gradient(135deg, ${a}30, ${b}20)`, borderColor: a }}>🧑</div>
          }
          <div className="slate-status" style={{ background: '#4eff91', boxShadow: `0 0 8px #4eff91` }}/>
        </div>
        {d.logo && <img src={d.logo} alt="" className="slate-company-logo"/>}
        <h2 className="slate-name">{d.name || 'Your Name'}</h2>
        {d.position && <p className="slate-position" style={{ color: a }}>{d.position}</p>}
        {d.company && <p className="slate-company">{d.company}</p>}

        <div className="slate-rule" style={{ background: `${a}40` }}/>

        <div className="slate-contact-list">
          {links.slice(0, 5).map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="slate-contact-link">
              <span className="slate-contact-dot" style={{ background: a }}/>
              <span>{label}</span>
            </a>
          ))}
        </div>

        <button className="slate-save-cta" onClick={() => saveContact(d)}
          style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
          Save Contact
        </button>

        {skills.length > 0 && (
          <div className="slate-sidebar-skills">
            <p className="slate-sidebar-label">Skills</p>
            {skills.map((s, i) => (
              <div key={s} className="slate-skill-bar">
                <span>{s}</span>
                <div className="slate-bar-track">
                  <div className="slate-bar-fill" style={{ width: `${70 + (i * 7) % 30}%`, background: `linear-gradient(to right, ${a}, ${b})` }}/>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="slate-main">
        {d.about && (
          <div className="slate-block">
            <h3 className="slate-block-title" style={{ color: a }}>About Me</h3>
            <p className="slate-about">{d.about}</p>
          </div>
        )}

        {services.length > 0 && (
          <div className="slate-block">
            <h3 className="slate-block-title" style={{ color: a }}>What I Do</h3>
            <div className="slate-services-grid">
              {services.map((s, i) => (
                <div key={s} className="slate-service-card" style={{ borderTopColor: i % 2 === 0 ? a : b }}>
                  <span className="slate-service-icon" style={{ color: i % 2 === 0 ? a : b }}>
                    {['⚡','🎯','🚀','💡','🛠','📊','🌐','✨'][i % 8]}
                  </span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {d.projects?.length > 0 && (
          <div className="slate-block">
            <h3 className="slate-block-title" style={{ color: a }}>Projects</h3>
            <div className="slate-projects">
              {d.projects.map((x, i) => (
                <div key={i} className="slate-proj-card">
                  {x.image && <img src={x.image} alt={x.name || ''} className="slate-proj-img"/>}
                  <div className="slate-proj-body">
                    <div className="slate-proj-top">
                      <span className="slate-proj-name">{x.name}</span>
                      {x.category && <span className="slate-proj-cat" style={{ background: `${a}20`, color: a }}>{x.category}</span>}
                    </div>
                    {x.link && (
                      <a href={web(x.link)} target="_blank" rel="noopener noreferrer"
                        className="slate-proj-link" style={{ color: a }}>
                        View project →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="slate-contact-block">
          <h3 className="slate-block-title" style={{ color: a }}>Get In Touch</h3>
          <div className="slate-contact-grid">
            {links.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="slate-contact-pill"
                style={{ borderColor: `${a}30` }}>
                {label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
