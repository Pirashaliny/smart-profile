import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './NightTemplate.css';

export default function NightTemplate({ p }) {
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

  return (
    <div className="night-tpl" style={{ '--na': a, '--nb': b }}>
      {/* Stars bg */}
      <div className="night-stars" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="night-star" style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: `${(i * 53 + 7) % 100}%`,
            width: i % 3 === 0 ? '2px' : '1px',
            height: i % 3 === 0 ? '2px' : '1px',
            animationDelay: `${(i * 0.3) % 3}s`,
            opacity: 0.3 + (i % 5) * 0.1,
          }}/>
        ))}
      </div>

      {/* Gradient horizon glow */}
      <div className="night-horizon" style={{ background: `radial-gradient(ellipse 100% 40% at 50% 100%, ${a}20, transparent 70%)` }} aria-hidden="true"/>

      <div className="night-content">
        {/* Hero */}
        <div className="night-hero">
          <div className="night-avatar-wrap">
            <div className="night-glow-ring" style={{ boxShadow: `0 0 30px ${a}60, 0 0 60px ${a}25` }}/>
            {d.photo
              ? <img src={d.photo} alt={d.name || ''} className="night-avatar"/>
              : <div className="night-avatar night-avatar-ph" style={{ background: `linear-gradient(145deg, ${a}30, ${b}20)` }}>🧑</div>
            }
          </div>
          <div className="night-hero-info">
            {d.company && <div className="night-company" style={{ color: a }}>{d.company}</div>}
            <h1 className="night-name">{d.name || 'Your Name'}</h1>
            {d.position && <p className="night-role">{d.position}</p>}
            {d.logo && <img src={d.logo} alt="" className="night-logo"/>}
          </div>
        </div>

        <div className="night-rule" style={{ background: `linear-gradient(to right, transparent, ${a}60, transparent)` }}/>

        {/* About */}
        {d.about && <p className="night-about">{d.about}</p>}

        {/* CTA */}
        <div className="night-cta">
          <button className="night-save" onClick={() => saveContact(d)} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
            Save Contact
          </button>
          {d.email && <a href={`mailto:${d.email}`} className="night-hire" style={{ borderColor: `${a}50`, color: a }}>
            Hire Me
          </a>}
        </div>

        {/* Links */}
        {links.length > 0 && (
          <div className="night-links">
            {links.map(({ label, href }, i) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="night-link-row"
                style={{ borderColor: `${i % 2 === 0 ? a : b}25` }}>
                <span className="night-link-dot" style={{ background: i % 2 === 0 ? a : b }}/>
                <span>{label}</span>
                <span style={{ color: i % 2 === 0 ? a : b, marginLeft: 'auto' }}>→</span>
              </a>
            ))}
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="night-block">
            <div className="night-block-label" style={{ color: a }}>✦ Skills</div>
            <div className="night-tags">
              {skills.map((s, i) => (
                <span key={s} className="night-tag" style={{ background: `${i % 2 === 0 ? a : b}15`, borderColor: `${i % 2 === 0 ? a : b}35`, color: i % 2 === 0 ? a : b }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Services */}
        {services.length > 0 && (
          <div className="night-block">
            <div className="night-block-label" style={{ color: b }}>✦ Services</div>
            <div className="night-services">
              {services.map((s, i) => (
                <div key={s} className="night-service" style={{ borderLeftColor: i % 2 === 0 ? a : b }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {d.projects?.length > 0 && (
          <div className="night-block">
            <div className="night-block-label" style={{ color: a }}>✦ Projects</div>
            <div className="night-proj-grid">
              {d.projects.map((x, i) => (
                <div key={i} className="night-proj-card" style={{ borderColor: `${i % 2 === 0 ? a : b}25`, background: `${i % 2 === 0 ? a : b}06` }}>
                  {x.image && <img src={x.image} alt={x.name || ''} className="night-proj-img"/>}
                  <div className="night-proj-body">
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

      <div className="night-footer">
        <span style={{ color: a }}>✦</span>
        <span style={{ color: 'rgba(163,169,204,.5)', fontSize: 11 }}>{d.name || 'Smart Profile'} · {new Date().getFullYear()}</span>
        <span style={{ color: b }}>✦</span>
      </div>
    </div>
  );
}
