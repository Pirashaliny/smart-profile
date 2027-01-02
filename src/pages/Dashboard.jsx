import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { db, appUrl } from '../supabase';
import ProfileTemplate, { TEMPLATES, THEMES } from '../templates/index';
import { readCV } from '../cv';
import Nav from '../components/Nav';
import VisitingCard from '../VisitingCard';
import useLang from '../useLang';
import { FaEye, FaCopy, FaDownload, FaCheck } from 'react-icons/fa';
import './Dashboard.css';

const FIELDS = [
  { k: 'name',      label: 'Full name',          req: true,  type: 'text'  },
  { k: 'position',  label: 'Position / Title',   req: true,  type: 'text'  },
  { k: 'company',   label: 'Company',            req: false, type: 'text'  },
  { k: 'phone',     label: 'Phone number',       req: false, type: 'tel'   },
  { k: 'email',     label: 'Email address',      req: false, type: 'email' },
  { k: 'whatsapp',  label: 'WhatsApp number',    req: false, type: 'tel'   },
  { k: 'website',   label: 'Website URL',        req: false, type: 'url'   },
  { k: 'instagram', label: 'Instagram URL',      req: false, type: 'url'   },
  { k: 'linkedin',  label: 'LinkedIn URL',       req: false, type: 'url'   },
  { k: 'location',  label: 'Location / City',    req: false, type: 'text'  },
  { k: 'review',    label: 'Google Review link', req: false, type: 'url'   },
  { k: 'about',     label: 'About / Bio',        req: false, type: 'area'  },
  { k: 'skills',    label: 'Skills (comma separated)',   req: false, type: 'text' },
  { k: 'services',  label: 'Services (comma separated)', req: false, type: 'text' },
];

const RESERVED_NAMES = ['login','register','dashboard','contact','admin','reset-password','forgot-password','home','about','help','support','settings','profile','404','terms','privacy','nfc'];

function validate(p) {
  const e = {};
  const d = p.data || {};
  const digits = v => (v || '').replace(/\D/g, '').length;
  if (!d.name || d.name.trim().length < 3) e.name = 'Full name must be at least 3 characters.';
  if (!d.position || !d.position.trim())   e.position = 'Position required.';
  if (!/^[a-z0-9-]{3,30}$/.test(p.username || '')) e.username = 'Link: 3–30 chars, letters/numbers/dashes only.';
  if (RESERVED_NAMES.includes(p.username || '')) e.username = 'That link name is reserved.';
  if (d.phone    && (digits(d.phone)    < 9 || digits(d.phone)    > 15)) e.phone    = '9–15 digits.';
  if (d.whatsapp && (digits(d.whatsapp) < 9 || digits(d.whatsapp) > 15)) e.whatsapp = '9–15 digits.';
  if (d.email    && !/^\S+@\S+\.\S+$/.test(d.email))    e.email    = 'Invalid email.';
  if (d.instagram && !/instagram\.com/i.test(d.instagram)) e.instagram = 'Must be instagram.com link.';
  if (d.linkedin  && !/linkedin\.com/i.test(d.linkedin))   e.linkedin  = 'Must be linkedin.com link.';
  return e;
}

export default function Dashboard() {
  const navigate   = useNavigate();
  const t          = useLang();
  const [p, setP]  = useState(null);
  const [tab, setTab] = useState('details');
  const [errors, setErrors] = useState({});
  const [msg, setMsg]       = useState({ text: '', type: '' });
  const [qr, setQr]         = useState('');
  const [saving, setSaving] = useState(false);
  const [cvBusy, setCvBusy] = useState(false);
  const [nameCheck, setNameCheck] = useState({ status: 'idle' });
  const [copied, setCopied]       = useState(false);
  const [originalUsername, setOriginalUsername] = useState('');
  const nameCheckTimer = useRef(null);

  /* ── Load profile ── */
  useEffect(() => {
    db.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) { navigate('/login'); return; }
      const id = session.user.id;
      const { data, error } = await db.from('portfolios').select('*').eq('id', id).maybeSingle();
      if (error) { flash(error.message, 'error'); return; }
      const profile = data || { id, username: '', data: {}, template: 'card', theme: 'blue', published: false };
      setP(profile);
      // Store the original published username — once published, this locks
      if (profile.published && profile.username) {
        setOriginalUsername(profile.username);
      }
    });
  }, []);

  /* ── Auto generate QR when profile is published ── */
  useEffect(() => {
    if (!p?.username || !p?.published) { setQr(''); return; }
    QRCode.toDataURL(appUrl(p.username), { width: 200, color: { dark: '#0d1024', light: '#f4f6ff' } })
      .then(url => setQr(url));
  }, [p?.username, p?.published]);

  /* ── Persist card style chosen in the design/preview picker ── */
  useEffect(() => {
    function onCardStyle(e) {
      setP(prev => prev ? { ...prev, data: { ...prev.data, cardStyle: e.detail } } : prev);
    }
    window.addEventListener('cardStyleChange', onCardStyle);
    return () => window.removeEventListener('cardStyleChange', onCardStyle);
  }, []);

  function flash(text, type = 'ok') {
    setMsg({ text, type });
    if (type === 'ok') setTimeout(() => setMsg({ text: '', type: '' }), 5000);
  }

  /* ── Username availability check (debounced) ── */
  function handleUsernameChange(val) {
    // Lock username once published
    if (originalUsername) return;
    const clean = val.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setMeta('username', clean);
    setErrors(prev => ({ ...prev, username: '' }));
    clearTimeout(nameCheckTimer.current);
    if (!clean || !/^[a-z0-9-]{3,30}$/.test(clean)) {
      setNameCheck({ status: clean.length >= 3 ? 'invalid' : 'idle' });
      return;
    }
    // Check reserved names
    if (RESERVED_NAMES.includes(clean)) {
      setNameCheck({ status: 'taken' });
      return;
    }
    setNameCheck({ status: 'checking' });
    nameCheckTimer.current = setTimeout(async () => {
      // Check ALL usernames including drafts
      const { data } = await db.from('portfolios')
        .select('id, username')
        .eq('username', clean)
        .maybeSingle();
      const taken = data && data.id !== p?.id;
      setNameCheck({ status: taken ? 'taken' : 'free' });
    }, 450);
  }

  /* ── Copy profile link ── */
  function copyLink() {
    if (!p?.username) return;
    navigator.clipboard.writeText(appUrl(p.username));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  /* ── Download QR ── */
  function downloadQr() {
    if (!qr) return;
    const a = document.createElement('a');
    a.href = qr;
    a.download = `${p.username || 'profile'}-qr.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  /* setters */
  function setField(k, v) {
    setP(prev => ({ ...prev, data: { ...prev.data, [k]: v } }));
    setErrors(prev => ({ ...prev, [k]: '' }));
  }
  function setMeta(k, v) {
    setP(prev => ({ ...prev, [k]: v }));
    setErrors(prev => ({ ...prev, [k]: '' }));
  }

  /* ── Upload image ── */
  async function uploadImg(file, done) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { flash('PNG, JPG or WebP only.', 'error'); return; }
    if (file.size > 5e6) { flash('Max 5 MB.', 'error'); return; }
    const ext  = file.type.split('/')[1];
    const uid  = typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
    const path = `${p.id}/${uid}.${ext}`;
    const { error } = await db.storage.from('media').upload(path, file);
    if (error) { flash(error.message, 'error'); return; }
    done(db.storage.from('media').getPublicUrl(path).data.publicUrl);
  }

  /* ── CV auto-fill ── */
  async function fillCV(file) {
    if (!file) return;
    setCvBusy(true);
    try {
      const o = await readCV(file);
      setP(prev => {
        const nd = { ...prev.data };
        for (const k in o) if (o[k] && !nd[k]) nd[k] = o[k];
        return { ...prev, data: nd };
      });
      flash('CV read — check every field before publishing.', 'ok');
    } catch {
      flash('Could not read PDF. Try a text-based PDF.', 'error');
    } finally {
      setCvBusy(false);
    }
  }

  /* ── Save / Publish ── */
  async function save(publish) {
    const errs = validate(p);
    setErrors(errs);
    if (Object.keys(errs).length) {
      flash('Fix the highlighted fields first.', 'error');
      setTab('details');
      return;
    }

    // Lock username once published — cannot change
    if (originalUsername && p.username !== originalUsername) {
      flash('Link name cannot be changed after publishing.', 'error');
      setP(prev => ({ ...prev, username: originalUsername }));
      return;
    }

    setSaving(true);
    const now = new Date().toISOString();
    const row = {
      id:        p.id,
      username:  p.username,
      data:      p.data,
      template:  p.template,
      theme:     p.theme,
      published: publish,
      // Set trial_ends_at only on first publish
      ...(publish && !originalUsername ? { trial_ends_at: new Date(Date.now() + 6*30*24*60*60*1000).toISOString() } : {}),
    };
    const { error } = await db.from('portfolios').upsert(row);
    setSaving(false);
    if (error) {
      flash(error.code === '23505' ? 'That link name is already taken.' : error.message, 'error');
      return;
    }
    setP(prev => ({ ...prev, published: publish }));
    // Lock username after first publish
    if (publish && !originalUsername) {
      setOriginalUsername(p.username);
    }
    if (publish) {
      flash(`Live at ${appUrl(p.username)}`, 'ok');
    } else {
      setQr('');
      flash('Saved as draft.', 'ok');
    }
  }

  /* ── Delete ── */
  async function deleteProfile() {
    if (!window.confirm('Delete your profile and account permanently? This cannot be undone.')) return;
    // 1. Delete storage photos for this user
    const { data: files } = await db.storage.from('media').list(p.id);
    if (files?.length) {
      const paths = files.map(f => `${p.id}/${f.name}`);
      await db.storage.from('media').remove(paths);
    }
    // 2. Delete portfolio (cascades to auth.users via FK on delete cascade)
    const { error } = await db.from('portfolios').delete().eq('id', p.id);
    if (error) { flash(error.message, 'error'); return; }
    // 3. Sign out
    await db.auth.signOut();
    navigate('/');
  }

  async function logout() {
    await db.auth.signOut();
    navigate('/');
  }

  /* ── Project helpers ── */
  const d = p?.data || {};
  const projects = d.projects || [];
  function addProject()       { setField('projects', [...projects, { name: '', category: '', link: '', image: '' }]); }
  function removeProject(i)   { setField('projects', projects.filter((_, j) => j !== i)); }
  function editProject(i,k,v) { setField('projects', projects.map((x,j) => j===i ? {...x,[k]:v} : x)); }

  /* ── Profile completion % ── */
  function profileCompletion() {
    const checks = [
      !!p.username,
      !!d.name,
      !!d.position,
      !!d.photo,
      !!d.phone || !!d.whatsapp,
      !!d.email,
      !!d.about,
      !!d.company,
      !!d.instagram || !!d.linkedin || !!d.website,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  /* ── Loading state ── */
  if (!p) return (
    <div className="dash-loading">
      <div className="dash-spinner" />
    </div>
  );

  const profileUrl = appUrl(p.username);

  return (
    <div className="dash-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <Nav />

      <div className="dash-container">
        <div className="dash-layout">

          {/* ════════════ SIDEBAR ════════════ */}
          <aside className="dash-sidebar glass">

            {/* User info */}
            <div className="ds-user">
              {d.photo
                ? <img src={d.photo} alt="" className="ds-avatar"/>
                : <div className="ds-avatar ds-avatar-ph">{(d.name||'?')[0].toUpperCase()}</div>
              }
              <div className="ds-user-text">
                <p className="ds-name">{d.name || 'Your Name'}</p>
                <p className="ds-link">
                  {p.username ? `/${p.username}` : 'No link set'}
                  {p.published && <span className="ds-live-dot" title="Live"/>}
                </p>
                {p.published && p.username && (
                  <p className="ds-views">
                    <FaEye size={11}/> {p.views ?? 0} {t.views}
                  </p>
                )}
              </div>
            </div>

            {/* Profile completion bar */}
            {(() => {
              const pct = profileCompletion();
              const color = pct < 40 ? '#ff8080' : pct < 75 ? '#ffd166' : '#4eff91';
              return (
                <div className="ds-completion">
                  <div className="ds-completion-top">
                    <span>{t.profileCompletion}</span>
                    <span style={{ color }}>{pct}%</span>
                  </div>
                  <div className="ds-completion-bar">
                    <div className="ds-completion-fill" style={{ width: `${pct}%`, background: color }}/>
                  </div>
                </div>
              );
            })()}

            {/* Trial notice */}
            {p && !p.published && (
              <div className="ds-trial-notice">
                🎉 <strong>6 months free</strong> — Publish your profile to activate
              </div>
            )}
            {p && p.published && p.trial_ends_at && (
              <div className="ds-trial-notice" style={{color: new Date(p.trial_ends_at) < new Date() ? '#ff8080' : '#4eff91', borderColor: new Date(p.trial_ends_at) < new Date() ? 'rgba(255,128,128,0.2)' : 'rgba(78,255,145,0.2)', background: new Date(p.trial_ends_at) < new Date() ? 'rgba(255,128,128,0.08)' : 'rgba(78,255,145,0.08)'}}>
                {new Date(p.trial_ends_at) < new Date()
                  ? '⚠️ Free trial expired'
                  : `✅ Free until ${new Date(p.trial_ends_at).toLocaleDateString('en-GB', {month:'short',year:'numeric'})}`
                }
              </div>
            )}

            {/* Tab nav */}
            <nav className="ds-nav">
              {[
                { id: 'details', label: t.yourDetails, icon: '📝' },
                { id: 'design',  label: t.design,      icon: '🎨' },
                { id: 'card',    label: 'Biz Card',    icon: '💳' },
                { id: 'preview', label: t.preview,     icon: '👁' },
              ].map(t => (
                <button key={t.id}
                  className={`ds-tab${tab === t.id ? ' active' : ''}`}
                  onClick={() => setTab(t.id)}>
                  <span className="ds-tab-icon">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="ds-actions">
              <button className="btn btn-primary" style={{width:'100%'}} onClick={() => save(true)} disabled={saving}>
                {saving ? 'Saving…' : p.published ? '✓ Update & publish' : t.publish}
              </button>
              <button className="btn" style={{width:'100%'}} onClick={() => save(false)} disabled={saving}>
                {p.published ? t.unpublish : t.saveDraft}
              </button>
              {p.published && p.username && (
                <>
                  <a href={appUrl(p.username)} target="_blank" rel="noopener noreferrer"
                    className="btn btn-ghost" style={{width:'100%',textAlign:'center'}}>
                    View profile →
                  </a>
                  <button className="btn btn-ghost" style={{width:'100%'}} onClick={copyLink}>
                    {copied ? <><FaCheck size={12}/> {t.copied}</> : <><FaCopy size={12}/> {t.copyLink}</>}
                  </button>
                </>
              )}
            </div>

            {/* Message */}
            {msg.text && (
              <div className={`ds-msg ${msg.type}`} role="alert">{msg.text}</div>
            )}

            {/* QR */}
            {qr && p.published && (
              <div className="ds-qr-block">
                <img src={qr} alt="QR" width="150" height="150"/>
                <button className="btn btn-sm" style={{width:'100%'}} onClick={downloadQr}>
                  <FaDownload size={11}/> {t.downloadQr}
                </button>
                <a href={`https://wa.me/?text=${encodeURIComponent('My profile: '+appUrl(p.username))}`}
                  target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{width:'100%',textAlign:'center'}}>
                  {t.shareWa}
                </a>
              </div>
            )}

            {/* Danger */}
            <div className="ds-danger">
              <button className="btn btn-danger btn-sm" onClick={deleteProfile}>{t.deleteProfile}</button>
              <button className="btn btn-sm" onClick={logout}>Logout</button>
            </div>

          </aside>

          {/* ════════════ MAIN ════════════ */}
          <main className="dash-main">

            {/* ── DETAILS TAB ── */}
            {tab === 'details' && (
              <div className="dash-section">
                <h2 className="dash-title">{t.yourDetails}</h2>

                {/* CV upload */}
                <div className="ds-cv-box glass">
                  <span className="ds-cv-icon">📄</span>
                  <div>
                    <p className="ds-cv-title">Auto-fill from CV</p>
                    <p className="ds-cv-sub">Upload a PDF — we'll fill your details automatically</p>
                  </div>
                  <label className="btn btn-sm" style={{marginLeft:'auto',flexShrink:0}}>
                    {cvBusy ? 'Reading…' : 'Upload CV'}
                    <input type="file" accept=".pdf" style={{display:'none'}}
                      onChange={e => fillCV(e.target.files[0])}/>
                  </label>
                </div>

                {/* Link name */}
                <div className="ds-field">
                  <label className="ds-label">
                    Your link name <span className="ds-req">*</span>
                    {originalUsername && <span style={{marginLeft:8,fontSize:11,color:'#ffd166',background:'rgba(255,209,102,0.1)',border:'1px solid rgba(255,209,102,0.25)',padding:'2px 8px',borderRadius:20}}>🔒 Locked after publish</span>}
                  </label>
                  <input type="text" placeholder="yourname"
                    value={p.username}
                    onChange={e => handleUsernameChange(e.target.value)}
                    disabled={!!originalUsername}
                    style={originalUsername ? {opacity:0.6,cursor:'not-allowed'} : {}}
                    className={errors.username || nameCheck.status === 'taken' ? 'error' : nameCheck.status === 'free' ? 'success' : ''}/>
                  {/* Availability indicator */}
                  {!originalUsername && nameCheck.status === 'checking' && <span className="ds-name-check ds-checking">⏳ Checking…</span>}
                  {!originalUsername && nameCheck.status === 'free'     && <span className="ds-name-check ds-free">✓ Available</span>}
                  {!originalUsername && nameCheck.status === 'taken'    && <span className="ds-name-check ds-taken">✗ Already taken</span>}
                  {nameCheck.status === 'invalid'  && <span className="ds-name-check ds-taken">✗ 3–30 chars, letters/numbers/dashes only</span>}
                  {errors.username && <span className="ds-err">{errors.username}</span>}
                </div>

                {/* All profile fields */}
                <div className="ds-fields-grid">
                  {FIELDS.map(({ k, label, req, type }) => (
                    <div key={k} className={`ds-field${type === 'area' ? ' ds-field-full' : ''}`}>
                      <label className="ds-label" htmlFor={`f-${k}`}>
                        {label}{req && <span className="ds-req"> *</span>}
                      </label>
                      {type === 'area'
                        ? <textarea id={`f-${k}`} placeholder={label} rows={4}
                            value={d[k] || ''}
                            onChange={e => setField(k, e.target.value)}
                            className={errors[k] ? 'error' : ''}/>
                        : <input id={`f-${k}`} type={type} placeholder={label}
                            value={d[k] || ''}
                            onChange={e => setField(k, e.target.value)}
                            className={errors[k] ? 'error' : ''}/>
                      }
                      {errors[k] && <span className="ds-err">{errors[k]}</span>}
                    </div>
                  ))}
                </div>

                {/* Photo & Logo */}
                <div className="ds-uploads">
                  <div className="ds-upload-slot glass">
                    {d.photo
                      ? <img src={d.photo} alt="" className="ds-upload-preview ds-upload-round"/>
                      : <div className="ds-upload-ph">📷<small>Profile photo</small></div>
                    }
                    <label className="btn btn-sm">
                      {d.photo ? 'Change photo' : 'Upload photo'}
                      <input type="file" accept="image/png,image/jpeg,image/webp" style={{display:'none'}}
                        onChange={e => uploadImg(e.target.files[0], u => setField('photo', u))}/>
                    </label>
                  </div>
                  <div className="ds-upload-slot glass">
                    {d.logo
                      ? <img src={d.logo} alt="" className="ds-upload-preview ds-upload-logo"/>
                      : <div className="ds-upload-ph">🏢<small>Company logo</small></div>
                    }
                    <label className="btn btn-sm">
                      {d.logo ? 'Change logo' : 'Upload logo'}
                      <input type="file" accept="image/png,image/jpeg,image/webp" style={{display:'none'}}
                        onChange={e => uploadImg(e.target.files[0], u => setField('logo', u))}/>
                    </label>
                  </div>
                </div>

                {/* Projects */}
                <div className="ds-projects-wrap">
                  <div className="ds-projects-header">
                    <h3 className="ds-sub-title">Projects</h3>
                    <button className="btn btn-sm" onClick={addProject}>+ Add project</button>
                  </div>
                  {projects.length === 0 && (
                    <div className="ds-empty">No projects yet. Click "+ Add project" to add one.</div>
                  )}
                  {projects.map((x, i) => (
                    <div key={i} className="ds-proj-card glass">
                      <div className="ds-proj-fields">
                        <input type="text" placeholder="Project name" value={x.name||''}
                          onChange={e => editProject(i,'name',e.target.value)}/>
                        <input type="text" placeholder="Category (website, app…)" value={x.category||''}
                          onChange={e => editProject(i,'category',e.target.value)}/>
                        <input type="url"  placeholder="Link URL" value={x.link||''}
                          onChange={e => editProject(i,'link',e.target.value)}/>
                      </div>
                      <div className="ds-proj-side">
                        {x.image && <img src={x.image} alt="" className="ds-proj-thumb"/>}
                        <label className="btn btn-sm btn-ghost">
                          📷 Screenshot
                          <input type="file" accept="image/png,image/jpeg,image/webp" style={{display:'none'}}
                            onChange={e => uploadImg(e.target.files[0], u => editProject(i,'image',u))}/>
                        </label>
                        <button className="btn btn-sm btn-danger" onClick={() => removeProject(i)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ── DESIGN TAB ── */}
            {tab === 'design' && (
              <div className="dash-section">
                <h2 className="dash-title">Choose design</h2>

                <p className="ds-design-label">Template</p>
                <div className="ds-templates-grid">
                  {Object.entries(TEMPLATES).map(([key, tpl]) => (
                    <button key={key}
                      className={`ds-tpl-card${p.template === key ? ' active' : ''}`}
                      onClick={() => setMeta('template', key)}>
                      <span className="ds-tpl-icon">
                        {{ card:'📱', dev:'💻', glow:'✨', color:'🎨', night:'🌙' }[key] || '◻'}
                      </span>
                      <span className="ds-tpl-name">{tpl.label}</span>
                      <span className="ds-tpl-desc">{tpl.desc}</span>
                    </button>
                  ))}
                </div>

                <p className="ds-design-label" style={{marginTop:8}}>Colour</p>
                <div className="ds-themes-row">
                  {THEMES.map(t => (
                    <button key={t.key}
                      className={`ds-theme-swatch${p.theme === t.key ? ' active' : ''}`}
                      onClick={() => setMeta('theme', t.key)}
                      title={t.label}>
                      <div className="ds-theme-circle"
                        style={{background:`linear-gradient(135deg,${t.colors[0]},${t.colors[1]})`}}/>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>

                <div className="ds-live-preview glass">
                  <p className="ds-preview-label">Live preview</p>
                  <ProfileTemplate p={p} isOwner={true}/>
                </div>
              </div>
            )}

            {/* ── CARD TAB ── */}
            {tab === 'card' && (
              <div className="dash-section">
                <h2 className="dash-title">Business Card</h2>
                <p className="ds-preview-hint">Design and download your print-ready visiting card.</p>
                <VisitingCard
                  d={{
                    name:     d.name     || '',
                    position: d.position || '',
                    company:  d.company  || '',
                    phone:    d.phone    || '',
                    email:    d.email    || '',
                    website:  d.website  || '',
                    photo:    d.photo    || '',
                    logo:     d.logo     || '',
                  }}
                  link={p.username ? appUrl(p.username) : ''}
                />
              </div>
            )}

            {/* ── PREVIEW TAB ── */}
            {tab === 'preview' && (
              <div className="dash-section">
                <h2 className="dash-title">{t.preview}</h2>
                <p className="ds-preview-hint">This is exactly how your public profile looks.</p>
                <div style={{display:'flex',justifyContent:'center'}}>
                  <ProfileTemplate p={p} isOwner={true}/>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
