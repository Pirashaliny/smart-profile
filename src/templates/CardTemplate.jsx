import { useState } from 'react';
import { web, saveContact, THEME_COLORS } from './utils';
import { ICON_MAP } from './icons';
import './CardTemplate.css';

/* ── Shared link builder ── */
function links(d) {
  return [
    { label: 'Save Contact', bg: '#3B7FED', action: () => saveContact(d) },
    { label: 'Call',         bg: '#34C759', href: d.phone    && 'tel:'+d.phone },
    { label: 'Email',        bg: '#FF9500', href: d.email    && 'mailto:'+d.email },
    { label: 'WhatsApp',     bg: '#25D366', href: d.whatsapp && 'https://wa.me/'+d.whatsapp.replace(/\D/g,'') },
    { label: 'Website',      bg: '#5856D6', href: d.website  && web(d.website) },
    { label: 'Instagram',    bg: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366)', href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn',     bg: '#0077B5', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location',     bg: '#FF3B30', href: d.location  && 'https://maps.google.com/?q='+encodeURIComponent(d.location) },
    { label: 'Google Review',bg: '#FBBC04', href: d.review    && web(d.review) },
  ].filter(x => x.href || x.action);
}

function LinkBtn({ item, style }) {
  const IconComp = ICON_MAP[item.label];
  const inner = (
    <>
      <span className="cb-icon" style={{ background: item.bg }}>
        {IconComp ? <IconComp size={18} color="#fff" /> : null}
      </span>
      <span className="cb-label">{item.label}</span>
      <span className="cb-arrow">›</span>
    </>
  );
  return item.action
    ? <button className="cb-row" style={style} onClick={item.action}>{inner}</button>
    : <a className="cb-row" style={style} href={item.href} target="_blank" rel="noopener noreferrer">{inner}</a>;
}

function Tags({ text, color }) {
  const items = (text||'').split(',').map(s=>s.trim()).filter(Boolean);
  if (!items.length) return null;
  return (
    <div className="cb-tags">
      {items.map(s => <span key={s} className="cb-tag" style={{ borderColor:`${color}40`, color }}>{s}</span>)}
    </div>
  );
}

function Projects({ d, a }) {
  if (!d.projects?.length) return null;
  return (
    <div className="cb-projects">
      {d.projects.map((x,i) => (
        <div key={i} className="cb-proj-row">
          {x.image && <img src={x.image} alt={x.name||''} className="cb-proj-thumb"/>}
          <div className="cb-proj-info">
            {x.link
              ? <a href={web(x.link)} target="_blank" rel="noopener noreferrer" style={{color:a}}>{x.name}</a>
              : <span>{x.name}</span>
            }
            {x.category && <small>{x.category}</small>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   STYLE 1 — iOS Profile (like vaikunthan.com)
   Light blue gradient bg, round photo, app-icon btns
══════════════════════════════════════════ */
function StyleIOS({ d, a, b }) {
  const initials = (d.name||'YN').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  return (
    <div className="ci-wrap">
      <div className="ci-bg" style={{background:`linear-gradient(160deg,#c8deff 0%,#ddeeff 40%,#c5d8ff 100%)`}}/>
      <div className="ci-content">
        <div className="ci-topbar">
          <div className="ci-badge" style={{background: d.logo ? 'transparent' : `linear-gradient(135deg,${a},${b})`}}>
            {d.logo ? <img src={d.logo} alt="" className="ci-badge-logo"/> : <span>{initials}</span>}
          </div>
          <span className="ci-topbar-name">{d.name||'Your Name'}</span>
        </div>
        <div className="ci-avatar-wrap">
          <div className="ci-ring" style={{boxShadow:`0 0 0 3px #fff, 0 0 0 5px ${a}`}}/>
          {d.photo
            ? <img src={d.photo} alt="" className="ci-avatar"/>
            : <div className="ci-avatar ci-avatar-ph" style={{background:`linear-gradient(135deg,${a},${b})`}}>
                <svg viewBox="0 0 48 48" fill="none" width="60%" height="60%"><circle cx="24" cy="18" r="10" fill="rgba(255,255,255,.8)"/><ellipse cx="24" cy="40" rx="16" ry="10" fill="rgba(255,255,255,.6)"/></svg>
              </div>
          }
        </div>
        <h2 className="ci-name">{d.name||'Your Name'}</h2>
        {d.position && <p className="ci-role" style={{color:a}}>{d.position}</p>}
        {d.company && <p className="ci-company">{d.company}</p>}
        {d.about && <p className="ci-about">{d.about}</p>}
        <div className="ci-links">
          {links(d).map(item => (
            <LinkBtn key={item.label} item={item} style={{}}/>
          ))}
        </div>
        <Tags text={d.skills} color={a}/>
        <Projects d={d} a={a}/>
        <p className="ci-hint">Tap to connect</p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   STYLE 2 — Dark Premium (Corporate)
   Black card, gold accents, side photo
══════════════════════════════════════════ */
function StyleDark({ d, a, b }) {
  return (
    <div className="cd-wrap" style={{background:`linear-gradient(135deg,#0a0a0f,#111118,#0d0d14)`}}>
      <div className="cd-top" style={{borderBottomColor:`${a}30`}}>
        <div className="cd-logo-area">
          {d.logo ? <img src={d.logo} alt="" className="cd-logo"/> : <div className="cd-logo-ph" style={{background:`linear-gradient(135deg,${a},${b})`}}><span>S</span></div>}
          {d.company && <span className="cd-company" style={{color:a}}>{d.company}</span>}
        </div>
        <div className="cd-stripe" style={{background:`linear-gradient(90deg,${a},${b})`}}/>
      </div>
      <div className="cd-hero">
        <div className="cd-photo-wrap">
          {d.photo
            ? <img src={d.photo} alt="" className="cd-photo" style={{borderColor:`${a}60`}}/>
            : <div className="cd-photo cd-photo-ph" style={{background:`${a}20`,borderColor:`${a}40`}}>🧑</div>
          }
          <div className="cd-photo-glow" style={{background:`radial-gradient(circle,${a}25,transparent 65%)`}}/>
        </div>
        <div className="cd-id">
          <h2 className="cd-name">{d.name||'Your Name'}</h2>
          {d.position && <div className="cd-role-tag" style={{background:`linear-gradient(135deg,${a},${b})`}}>{d.position}</div>}
          {d.about && <p className="cd-about">{d.about}</p>}
        </div>
      </div>
      <div className="cd-links">
        {links(d).map(item => <LinkBtn key={item.label} item={item} style={{borderColor:`${a}20`,background:`rgba(255,255,255,.03)`}}/>)}
      </div>
      <Tags text={d.skills} color={a}/>
      <Projects d={d} a={a}/>
      <div className="cd-footer" style={{borderTopColor:`${a}20`}}>
        <span style={{color:`${a}60`,fontSize:11}}>{d.name||'Smart Profile'}</span>
        <div className="cd-nfc-icon" style={{borderColor:`${a}30`}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={a} strokeWidth="2">
            <path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0119 12.55M5 12.55a10.94 10.94 0 015.17-2.39M10.71 5.05A16 16 0 0122.56 9M1.42 9a15.91 15.91 0 014.7-2.88M8.53 16.11a6 6 0 016.95 0M12 20h.01"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   STYLE 3 — Gradient Luxury
   Full gradient bg, centered, glassmorphism
══════════════════════════════════════════ */
function StyleLuxury({ d, a, b }) {
  return (
    <div className="cl-wrap" style={{background:`linear-gradient(145deg,${a}22 0%,#04050d 40%,${b}18 100%)`}}>
      <div className="cl-glass">
        <div className="cl-avatar-ring" style={{background:`conic-gradient(${a},${b},${a})`}}>
          <div className="cl-avatar-inner">
            {d.photo
              ? <img src={d.photo} alt="" className="cl-avatar"/>
              : <div className="cl-avatar cl-avatar-ph" style={{background:`linear-gradient(135deg,${a}30,${b}20)`}}>🧑</div>
            }
          </div>
        </div>
        {d.company && <p className="cl-company" style={{color:a}}>{d.company}</p>}
        <h2 className="cl-name">{d.name||'Your Name'}</h2>
        {d.position && <p className="cl-role" style={{background:`linear-gradient(135deg,${a},${b})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{d.position}</p>}
        {d.about && <p className="cl-about">{d.about}</p>}
        <button className="cl-save" onClick={()=>saveContact(d)} style={{background:`linear-gradient(135deg,${a},${b})`}}>
          Save Contact ↓
        </button>
        <div className="cl-links">
          {links(d).filter(x=>x.label!=='Save Contact').map(item=>{
            const IconComp = ICON_MAP[item.label];
            return (
              <a key={item.label} className="cl-link" href={item.href||'#'} target="_blank" rel="noopener noreferrer" style={{borderColor:`${a}25`}}>
                <span className="cl-link-icon" style={{background:`${a}20`,color:a}}>
                  {IconComp ? <IconComp size={16} color={a}/> : null}
                </span>
                <span>{item.label}</span>
                <span style={{color:a,marginLeft:'auto'}}>›</span>
              </a>
            );
          })}
        </div>
        <Tags text={d.skills} color={a}/>
        <Projects d={d} a={a}/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   STYLE 4 — Magazine / Editorial
   White card, big bold name, accent stripe
══════════════════════════════════════════ */
function StyleMag({ d, a, b }) {
  return (
    <div className="cm-wrap">
      <div className="cm-stripe" style={{background:`linear-gradient(90deg,${a},${b})`}}/>
      <div className="cm-header">
        <div className="cm-header-left">
          {d.photo
            ? <img src={d.photo} alt="" className="cm-photo"/>
            : <div className="cm-photo cm-photo-ph" style={{background:`${a}15`,border:`2px solid ${a}30`}}>🧑</div>
          }
          <div className="cm-header-info">
            {d.logo && <img src={d.logo} alt="" className="cm-logo"/>}
            {d.company && <p className="cm-company">{d.company}</p>}
          </div>
        </div>
        <div className="cm-header-right">
          <h2 className="cm-name">{d.name||'Your Name'}</h2>
          {d.position && <div className="cm-role-pill" style={{background:`${a}18`,borderColor:`${a}35`,color:a}}>{d.position}</div>}
        </div>
      </div>
      {d.about && <p className="cm-about">{d.about}</p>}
      <div className="cm-rule" style={{background:`linear-gradient(to right,${a},${b},transparent)`}}/>
      <div className="cm-links">
        {links(d).map(item=><LinkBtn key={item.label} item={item} style={{background:'#f8f9ff',borderColor:'#e8eaf5'}}/>)}
      </div>
      <Tags text={d.skills} color={a}/>
      <Projects d={d} a={a}/>
      <div className="cm-footer" style={{borderTopColor:`${a}25`}}>
        <span style={{color:'#888'}}>{d.name||'Your Name'}</span>
        {d.email && <a href={`mailto:${d.email}`} className="cm-hire" style={{background:`linear-gradient(135deg,${a},${b})`}}>Hire Me →</a>}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   STYLE 5 — Split Card
   Left dark panel + right white content
══════════════════════════════════════════ */
function StyleSplit({ d, a, b }) {
  return (
    <div className="cs-wrap">
      <div className="cs-left" style={{background:`linear-gradient(160deg,#0d1130,#07091a)`}}>
        <div className="cs-left-glow" style={{background:`radial-gradient(circle,${a}30,transparent 65%)`}}/>
        <div className="cs-avatar-wrap">
          {d.photo
            ? <img src={d.photo} alt="" className="cs-avatar" style={{borderColor:`${a}60`}}/>
            : <div className="cs-avatar cs-avatar-ph" style={{background:`linear-gradient(135deg,${a}30,${b}20)`,borderColor:`${a}50`}}>🧑</div>
          }
        </div>
        {d.logo && <img src={d.logo} alt="" className="cs-logo"/>}
        <h2 className="cs-name">{d.name||'Your Name'}</h2>
        {d.position && <p className="cs-role" style={{color:a}}>{d.position}</p>}
        {d.company && <p className="cs-company">{d.company}</p>}
        <div className="cs-divider" style={{background:`linear-gradient(to right,transparent,${a}60,transparent)`}}/>
        <button className="cs-save-btn" onClick={()=>saveContact(d)} style={{background:`linear-gradient(135deg,${a},${b})`}}>Save Contact</button>
      </div>
      <div className="cs-right">
        {d.about && <p className="cs-about">{d.about}</p>}
        <div className="cs-links">
          {links(d).filter(x=>x.label!=='Save Contact').map(item=>{
            const IconComp = ICON_MAP[item.label];
            return (
              <a key={item.label} href={item.href||'#'} target="_blank" rel="noopener noreferrer" className="cs-link" style={{borderColor:`${a}25`}}>
                <span className="cs-link-icon" style={{background:`${a}18`,color:a}}>
                  {IconComp ? <IconComp size={16} color={a}/> : null}
                </span>
                <span>{item.label}</span>
                <span style={{color:a,marginLeft:'auto'}}>›</span>
              </a>
            );
          })}
        </div>
        <Tags text={d.skills} color={a}/>
        <Projects d={d} a={a}/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   VARIANT SELECTOR
══════════════════════════════════════════ */
const STYLES = [
  { id:1, label:'iOS',     emoji:'📱', Comp: StyleIOS },
  { id:2, label:'Dark',    emoji:'🌑', Comp: StyleDark },
  { id:3, label:'Luxury',  emoji:'💎', Comp: StyleLuxury },
  { id:4, label:'Magazine',emoji:'📰', Comp: StyleMag },
  { id:5, label:'Split',   emoji:'◧',  Comp: StyleSplit },
];

export default function CardTemplate({ p, isOwner = false }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;
  const savedStyle = d.cardStyle || 1;
  const [active, setActive] = useState(savedStyle);

  // When owner changes style, save it to data
  function pickStyle(id) {
    setActive(id);
    // Signal parent to save cardStyle - we update p.data.cardStyle via custom event
    if (isOwner) {
      window.dispatchEvent(new CustomEvent('cardStyleChange', { detail: id }));
    }
  }

  const { Comp } = STYLES.find(s=>s.id===active)||STYLES[0];

  return (
    <div className="card-tpl-outer">
      {/* Style picker — owner only */}
      {isOwner && (
        <div className="cv-picker">
          {STYLES.map(s=>(
            <button key={s.id}
              className={`cv-btn${active===s.id?' cv-active':''}`}
              style={active===s.id?{borderColor:a,color:a,background:`${a}18`}:{}}
              onClick={()=>pickStyle(s.id)}>
              <span>{s.emoji}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      )}
      <Comp d={d} a={a} b={b}/>
    </div>
  );
}
