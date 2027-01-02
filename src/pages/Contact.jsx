import { useState } from 'react';
import Nav from '../components/Nav';
import './Contact.css';

const COMPANY = {
  name:      'SMART (PVT) LTD',
  tagline:   'Intelligent Solutions. Smarter Future.',
  director:  'Thanarasa Sanjeev',
  address:   '135C, 2nd Floor, Inner Harbor Road, Trincomalee 31000, Sri Lanka',
  mobile:    '078 9999 786',
  office:    '026 222 7878',
  email:     'info@findoursmart.com',
  website:   'https://findoursmart.com',
};

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); }

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = 'Your name is required.';
    if (!form.email.trim())   e.email   = 'Your email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim()) e.message = 'Message is required.';
    setErrors(e);
    return !Object.keys(e).length;
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`;
    const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent('[SmartFolio] ' + form.subject)}&body=${encodeURIComponent(body)}`;
    // Try to open mail client
    const a = document.createElement('a');
    a.href = mailto;
    a.click();
    setTimeout(() => { setLoading(false); setSent(true); }, 800);
  }

  return (
    <div className="contact-page">
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots"  aria-hidden="true"/>
      <Nav />

      <div className="contact-wrap page-wrap">
        <div className="container">

          {/* ── Page header ── */}
          <div className="contact-header">
            <div className="section-label">Contact</div>
            <h1 className="contact-h1">
              Get in <span className="text-gradient">touch</span>
            </h1>
            <p className="contact-sub">
              Have a question or want to work with us? We'd love to hear from you.
            </p>
          </div>

          <div className="contact-grid">

            {/* ── LEFT: Company info ── */}
            <div className="contact-info-col">

              {/* Company card */}
              <div className="contact-company-card glass">
                {/* Logo area */}
                <div className="contact-logo-wrap">
                  <div className="contact-logo-s">
                    <img src="smart-logo.png" alt="Smart" className="contact-logo-img"/>
                  </div>
                  <div className="contact-logo-text">
                    <span className="contact-logo-name">SMART</span>
                    <span className="contact-logo-pvt">[PVT] LTD</span>
                  </div>
                </div>
                <p className="contact-tagline">{COMPANY.tagline}</p>

                <div className="contact-info-divider"/>

                {/* Info rows */}
                <div className="contact-info-rows">
                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Director</div>
                      <div className="contact-info-val">{COMPANY.director}</div>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Office Address</div>
                      <div className="contact-info-val">{COMPANY.address}</div>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Mobile</div>
                      <a href={`tel:${COMPANY.mobile.replace(/\s/g,'')}`} className="contact-info-val contact-link">
                        {COMPANY.mobile}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Office Telephone</div>
                      <a href={`tel:${COMPANY.office.replace(/\s/g,'')}`} className="contact-info-val contact-link">
                        {COMPANY.office}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Email</div>
                      <a href={`mailto:${COMPANY.email}`} className="contact-info-val contact-link">
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="contact-info-label">Website</div>
                      <a href={COMPANY.website} target="_blank" rel="noopener noreferrer" className="contact-info-val contact-link">
                        findoursmart.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick action buttons */}
                <div className="contact-quick-btns">
                  <a href={`mailto:${COMPANY.email}`} className="btn btn-primary contact-quick-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/>
                    </svg>
                    Send Email
                  </a>
                  <a href={`tel:0789999786`} className="btn contact-quick-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                    Call Now
                  </a>
                </div>
              </div>

              {/* Map embed placeholder */}
              <div className="contact-map glass">
                <div className="contact-map-inner">
                  <div className="contact-map-pin">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <p>Trincomalee, Sri Lanka</p>
                  <a href="https://maps.google.com/?q=135C+Inner+Harbor+Road+Trincomalee+Sri+Lanka"
                    target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Contact form ── */}
            <div className="contact-form-col">
              <div className="contact-form-card glass">
                <h2 className="contact-form-title">Send us a message</h2>
                <p className="contact-form-sub">We'll get back to you within 24 hours.</p>

                {sent ? (
                  <div className="contact-sent">
                    <div className="contact-sent-icon">✉️</div>
                    <h3>✅ Message sent!</h3>
                    <p>Your email app opened with the message pre-filled. Please click <strong>Send</strong> in your email app to reach us at <strong>{COMPANY.email}</strong></p>
                    <p style={{marginTop:8,fontSize:13,color:'var(--muted)'}}>No email app? Write directly to <a href={`mailto:${COMPANY.email}`} style={{color:'var(--accent)'}}>{COMPANY.email}</a></p>
                    <button className="btn btn-primary" onClick={() => setSent(false)}>
                      Send another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate className="contact-form">
                    <div className="contact-form-row">
                      <div className="field">
                        <label htmlFor="cf-name">Your name</label>
                        <input id="cf-name" type="text" placeholder="John Silva"
                          value={form.name} onChange={e => set('name', e.target.value)}
                          className={errors.name ? 'error' : ''}/>
                        {errors.name && <span className="err-msg">{errors.name}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor="cf-email">Your email</label>
                        <input id="cf-email" type="email" placeholder="you@example.com"
                          value={form.email} onChange={e => set('email', e.target.value)}
                          className={errors.email ? 'error' : ''}/>
                        {errors.email && <span className="err-msg">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="cf-subject">Subject</label>
                      <input id="cf-subject" type="text" placeholder="How can we help?"
                        value={form.subject} onChange={e => set('subject', e.target.value)}
                        className={errors.subject ? 'error' : ''}/>
                      {errors.subject && <span className="err-msg">{errors.subject}</span>}
                    </div>

                    <div className="field">
                      <label htmlFor="cf-message">Message</label>
                      <textarea id="cf-message" placeholder="Tell us about your project or question..."
                        value={form.message} onChange={e => set('message', e.target.value)}
                        className={errors.message ? 'error' : ''} rows={6}/>
                      {errors.message && <span className="err-msg">{errors.message}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary w-full contact-submit" disabled={loading}>
                      {loading ? 'Opening email…' : 'Send message →'}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer mini */}
      <div className="contact-footer-strip">
        <div className="container">
          <span>© {new Date().getFullYear()} Smart (Pvt) Ltd · All rights reserved</span>
          <a href={COMPANY.website} target="_blank" rel="noopener noreferrer">findoursmart.com</a>
        </div>
      </div>
    </div>
  );
}
