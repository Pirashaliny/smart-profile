import { useState, useEffect } from 'react';
import { web, saveContact, THEME_COLORS } from './utils';
import './NeonTemplate.css';

export default function NeonTemplate({ p }) {
  const d = p.data || {};
  const { a, b } = THEME_COLORS[p.theme] || THEME_COLORS.blue;
  const skills = (d.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const services = (d.services || '').split(',').map(s => s.trim()).filter(Boolean);

  const links = [
    { label: 'Call',     icon: '📞', href: d.phone    && 'tel:' + d.phone },
    { label: 'Email',    icon: '✉️',  href: d.email    && 'mailto:' + d.email },
    { label: 'WhatsApp', icon: '💬', href: d.whatsapp && 'https://wa.me/' + d.whatsapp.replace(/\D/g,'') },
    { label: 'Website',  icon: '🌐', href: d.website  && web(d.website) },
    { label: 'Instagram',icon: '📸', href: d.instagram && web(d.instagram) },
    { label: 'LinkedIn', icon: '💼', href: d.linkedin  && web(d.linkedin) },
    { label: 'Location', icon: '📍', href: d.location  && 'https://maps.google.com/?q=' + encodeURIComponent(d.location) },
    { label: 'Review',   icon: '⭐', href: d.review    && web(d.review) },
  ].filter(x => x.href);

  return (
    <div className="neon-tpl" style={{ '--na': a, '--nb': b }}>
      {/* Scanline overlay */}
      <div className="neon-scanlines" aria-hidden="true"/>
      {/* Grid bg */}
      <div className="neon-grid-bg" aria-hidden="true"/>

      {/* Top bar */}
      <div className="neon-topbar">
        <span className="neon-topbar-id" style={{ color: a }}>[ PROFILE_ID: {p.username || 'unknown'} ]</span>
        <span className="neon-topbar-status" style={{ color: a }}>● ONLINE</span>
      </div>

      {/* Hero */}
      <div className="neon-hero">
        <div className="neon-avatar-frame" style={{ borderColor: a, boxShadow: `0 0 24px ${a}60, inset 0 0 24px ${a}10` }}>
          {d.photo
            ? <img src={d.photo} alt={d.name || ''} className="neon-avatar"/>
            : <div className="neon-avatar neon-avatar-ph" style={{ background: `linear-gradient(145deg, ${a}20, ${b}10)` }}>
                <span style={{ fontSize: 44, opacity: 0.5 }}>◈</span>
              </div>
          }
        </div>
        <div className="neon-hero-text">
          <div className="neon-label" style={{ color: a }}>// IDENTITY</div>
          <h1 className="neon-name" style={{ textShadow: `0 0 20px ${a}80` }}>{d.name || 'YOUR NAME'}</h1>
          <p className="neon-position" style={{ color: a }}>&gt; {d.position || 'PROFESSIONAL'}</p>
          {d.company && <p className="neon-company">@ {d.company}</p>}
        </div>
      </div>

      {/* Neon divider */}
      <div className="neon-hr" style={{ background: `linear-gradient(to right, transparent, ${a}, transparent)` }}/>

      {/* About */}
      {d.about && (
        <div className="neon-about-block">
          <div className="neon-block-label" style={{ color: b }}>/* ABOUT */</div>
          <p className="neon-about">{d.about}</p>
        </div>
      )}

      {/* Links grid */}
      <div className="neon-links-section">
        <div className="neon-block-label" style={{ color: b }}>/* CONNECT */</div>
        <button className="neon-save-btn" onClick={() => saveContact(d)}
          style={{ borderColor: a, color: a, boxShadow: `0 0 16px ${a}40` }}>
          ⬇ SAVE_CONTACT.VCF
        </button>
        <div className="neon-links-grid">
          {links.map(({ label, icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="neon-link-item" style={{ borderColor: `${a}40` }}>
              <span>{icon}</span>
              <span className="neon-link-label">{label}</span>
              <span className="neon-link-arr" style={{ color: a }}>→</span>
            </a>
          ))}
        </div>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div className="neon-skills-section">
          <div className="neon-block-label" style={{ color: b }}>/* SKILLS[] */</div>
          <div className="neon-skills">
            {skills.map((s, i) => (
              <span key={s} className="neon-skill-tag"
                style={{ borderColor: i % 2 === 0 ? `${a}60` : `${b}60`, color: i % 2 === 0 ? a : b }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {d.projects?.length > 0 && (
        <div className="neon-projects-section">
          <div className="neon-block-label" style={{ color: b }}>/* PROJECTS */</div>
          <div className="neon-proj-list">
            {d.projects.map((x, i) => (
              <div key={i} className="neon-proj-row" style={{ borderLeftColor: i % 2 === 0 ? a : b }}>
                {x.image && <img src={x.image} alt={x.name || ''} className="neon-proj-thumb"/>}
                <div className="neon-proj-info">
                  <span className="neon-proj-name" style={{ color: '#fff' }}>{x.name}</span>
                  {x.category && <span className="neon-proj-cat" style={{ color: i % 2 === 0 ? a : b }}>[{x.category}]</span>}
                  {x.link && <a href={web(x.link)} target="_blank" rel="noopener noreferrer" className="neon-proj-link" style={{ color: a }}>↗ VIEW</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="neon-footer" style={{ borderTopColor: `${a}30` }}>
        <span style={{ color: `${a}60` }}>END_OF_FILE // {d.name || 'Smart Profile'}</span>
      </div>
    </div>
  );
}
