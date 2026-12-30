import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { appUrl } from '../supabase';
import './VisitingCard.css';

const DESIGNS = [
  { id: 1, label: 'Dark Pro',    desc: 'Dark gradient, premium' },
  { id: 2, label: 'Clean Light', desc: 'White, minimal' },
  { id: 3, label: 'Colour Bold', desc: 'Full colour, vibrant' },
];

export default function VisitingCard({ p }) {
  const d = p?.data || {};
  const profileUrl = p?.username ? appUrl(p.username) : '';
  const [design, setDesign] = useState(1);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [downloading, setDownloading] = useState('');
  const frontRef = useRef(null);
  const backRef  = useRef(null);

  // Generate QR
  useEffect(() => {
    if (!profileUrl) return;
    QRCode.toDataURL(profileUrl, {
      width: 120,
      margin: 1,
      color: design === 2
        ? { dark: '#0f1420', light: '#ffffff' }
        : { dark: '#ffffff', light: '#00000000' },
    }).then(setQrDataUrl);
  }, [profileUrl, design]);

  // Download card as PNG using html2canvas-like approach
  async function downloadCard(side) {
    const el = side === 'front' ? frontRef.current : backRef.current;
    if (!el) return;
    setDownloading(side);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(el, {
        scale: 3.54, // 300dpi equivalent for 90×54mm
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `${d.name || 'card'}-${side}.png`;
      a.click();
    } catch {
      alert('Download failed. Try again.');
    }
    setDownloading('');
  }

  const accentColor = {
    1: { from: '#38d5ff', to: '#8b6cff', text: '#fff', sub: 'rgba(255,255,255,0.65)', bg: '#0d1024' },
    2: { from: '#0099cc', to: '#6c3fc5', text: '#0f1420', sub: '#6b7899',              bg: '#ffffff' },
    3: { from: '#ff6fb5', to: '#8b6cff', text: '#fff', sub: 'rgba(255,255,255,0.75)', bg: '#1a0530' },
  }[design];

  const show = (v) => v && v.trim() ? v.trim() : null;

  return (
    <div className="vc-wrap">

      {/* Design picker */}
      <div className="vc-picker">
        {DESIGNS.map(des => (
          <button
            key={des.id}
            className={`vc-pick-btn${design === des.id ? ' active' : ''}`}
            onClick={() => setDesign(des.id)}
          >
            <span className="vc-pick-name">{des.label}</span>
            <span className="vc-pick-desc">{des.desc}</span>
          </button>
        ))}
      </div>

      <div className="vc-cards-row">

        {/* ── FRONT ── */}
        <div className="vc-side-wrap">
          <p className="vc-side-label">Front</p>
          <div
            className={`vc-card vc-front vc-d${design}`}
            ref={frontRef}
            style={{ '--va': accentColor.from, '--vb': accentColor.to, '--vbg': accentColor.bg }}
          >
            {/* Background decoration */}
            <div className="vc-deco-circle vc-deco-1"/>
            <div className="vc-deco-circle vc-deco-2"/>
            <div className="vc-deco-line"/>

            {/* Logo + company */}
            <div className="vc-top-row">
              {d.logo
                ? <img src={d.logo} alt="" className="vc-logo"/>
                : <div className="vc-logo-ph" style={{ background: `linear-gradient(135deg,${accentColor.from},${accentColor.to})` }}>
                    {(d.name || 'S')[0].toUpperCase()}
                  </div>
              }
              {show(d.company) && (
                <span className="vc-company" style={{ color: accentColor.sub }}>{d.company}</span>
              )}
            </div>

            {/* Name + position */}
            <div className="vc-name-block">
              {show(d.name) && (
                <h2 className="vc-name" style={{ color: accentColor.text }}>{d.name}</h2>
              )}
              {show(d.position) && (
                <p className="vc-position" style={{ background: `linear-gradient(135deg,${accentColor.from},${accentColor.to})`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                  {d.position}
                </p>
              )}
            </div>

            {/* QR small */}
            {qrDataUrl && (
              <div className="vc-qr-corner">
                <img src={qrDataUrl} alt="QR" className="vc-qr-img"/>
              </div>
            )}
          </div>

          <button
            className="vc-dl-btn"
            onClick={() => downloadCard('front')}
            disabled={!!downloading}
          >
            {downloading === 'front' ? '⏳ Downloading…' : '⬇ Download front'}
          </button>
        </div>

        {/* ── BACK ── */}
        <div className="vc-side-wrap">
          <p className="vc-side-label">Back</p>
          <div
            className={`vc-card vc-back vc-d${design}`}
            ref={backRef}
            style={{ '--va': accentColor.from, '--vb': accentColor.to, '--vbg': accentColor.bg }}
          >
            <div className="vc-deco-circle vc-deco-3"/>
            <div className="vc-back-gradient"/>

            <div className="vc-contact-list">
              {show(d.phone) && (
                <div className="vc-contact-row">
                  <span className="vc-contact-icon">📞</span>
                  <span className="vc-contact-val" style={{ color: accentColor.text }}>{d.phone}</span>
                </div>
              )}
              {show(d.whatsapp) && d.whatsapp !== d.phone && (
                <div className="vc-contact-row">
                  <span className="vc-contact-icon">💬</span>
                  <span className="vc-contact-val" style={{ color: accentColor.text }}>{d.whatsapp}</span>
                </div>
              )}
              {show(d.email) && (
                <div className="vc-contact-row">
                  <span className="vc-contact-icon">✉️</span>
                  <span className="vc-contact-val" style={{ color: accentColor.text }}>{d.email}</span>
                </div>
              )}
              {show(d.website) && (
                <div className="vc-contact-row">
                  <span className="vc-contact-icon">🌐</span>
                  <span className="vc-contact-val" style={{ color: accentColor.text }}>{d.website.replace(/^https?:\/\//,'')}</span>
                </div>
              )}
              {show(d.location) && (
                <div className="vc-contact-row">
                  <span className="vc-contact-icon">📍</span>
                  <span className="vc-contact-val" style={{ color: accentColor.text }}>{d.location}</span>
                </div>
              )}
            </div>

            {/* QR + profile url */}
            {qrDataUrl && profileUrl && (
              <div className="vc-back-qr-wrap">
                <img src={qrDataUrl} alt="QR" className="vc-back-qr"/>
                <p className="vc-profile-url" style={{ color: accentColor.sub }}>
                  {profileUrl.replace(/^https?:\/\//,'')}
                </p>
              </div>
            )}

            {/* SmartFolio branding */}
            <div className="vc-brand-strip" style={{ background: `linear-gradient(135deg,${accentColor.from},${accentColor.to})` }}>
              <span>SmartFolio</span>
            </div>
          </div>

          <button
            className="vc-dl-btn"
            onClick={() => downloadCard('back')}
            disabled={!!downloading}
          >
            {downloading === 'back' ? '⏳ Downloading…' : '⬇ Download back'}
          </button>
        </div>
      </div>

      <p className="vc-hint">PNG, 90 × 54 mm with 3 mm bleed, 300 DPI</p>
    </div>
  );
}
