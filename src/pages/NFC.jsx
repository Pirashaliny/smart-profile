import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function NFC() {
  return (
    <div style={{minHeight:'100vh',background:'var(--bg)'}}>
      <div className="aurora-bg" aria-hidden="true"/>
      <div className="grid-dots" aria-hidden="true"/>
      <Nav />
      <div style={{maxWidth:680,margin:'0 auto',padding:'80px 24px 60px',textAlign:'center'}}>
        <div style={{fontSize:64,marginBottom:24}}>📱</div>
        <div className="section-label" style={{justifyContent:'center',display:'flex',marginBottom:12}}>NFC Card</div>
        <h1 style={{fontSize:'clamp(28px,5vw,42px)',fontWeight:800,marginBottom:16,lineHeight:1.2}}>
          Tap to share your<br/><span className="text-gradient">SmartFolio profile</span>
        </h1>
        <p style={{color:'var(--muted)',fontSize:16,lineHeight:1.7,marginBottom:40}}>
          Our NFC smart card lets anyone tap their phone on your card to instantly open your digital profile — no app needed.
        </p>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16,marginBottom:48,textAlign:'left'}}>
          {[
            {icon:'⚡', title:'Instant tap', desc:'Works with any NFC-enabled phone'},
            {icon:'🔗', title:'Always updated', desc:'Card never changes — your profile does'},
            {icon:'💳', title:'Premium finish', desc:'Glossy or matte, custom printed'},
            {icon:'🌍', title:'No app needed', desc:'Opens in any browser instantly'},
          ].map(f => (
            <div key={f.title} className="glass" style={{padding:'20px',borderRadius:14}}>
              <div style={{fontSize:28,marginBottom:8}}>{f.icon}</div>
              <p style={{fontWeight:700,marginBottom:4}}>{f.title}</p>
              <p style={{color:'var(--muted)',fontSize:13}}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass" style={{padding:32,borderRadius:20,marginBottom:32}}>
          <h2 style={{marginBottom:8}}>Order your NFC card</h2>
          <p style={{color:'var(--muted)',marginBottom:24}}>Contact us via WhatsApp or email to place your order.</p>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
            <a href="https://wa.me/94789999786?text=Hi!%20I%20want%20to%20order%20an%20NFC%20card"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-primary">
              📲 Order via WhatsApp
            </a>
            <a href="mailto:info@findoursmart.com?subject=NFC Card Order"
              className="btn">
              ✉️ Order via Email
            </a>
          </div>
        </div>

        <p style={{color:'var(--muted)',fontSize:14}}>
          Already have a SmartFolio profile? <Link to="/dashboard" style={{color:'var(--accent)'}}>Go to dashboard →</Link>
        </p>
      </div>
    </div>
  );
}
