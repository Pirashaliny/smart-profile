import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div style={{minHeight:'100vh',background:'var(--bg)'}}>
      <div className="aurora-bg" aria-hidden="true"/>
      <Nav />
      <div style={{maxWidth:720,margin:'0 auto',padding:'80px 24px 80px',color:'var(--text)'}}>
        <h1 style={{marginBottom:8}}>Privacy Policy</h1>
        <p style={{color:'var(--muted)',marginBottom:40}}>Last updated: January 2027</p>

        {[
          { title: '1. What we collect', body: 'We collect your email address, profile information you provide (name, photo, contact details), and basic usage data.' },
          { title: '2. How we use it', body: 'Your data is used to provide the SmartFolio service — creating and displaying your digital profile. We do not sell your data.' },
          { title: '3. Storage', body: 'Your data is stored securely on Supabase (PostgreSQL). Photos are stored in Supabase Storage. We use industry-standard encryption.' },
          { title: '4. Sharing', body: 'Your published profile is publicly visible by design. Unpublished profiles are only visible to you. We do not share your private data with third parties.' },
          { title: '5. Cookies', body: 'We use localStorage to store your language and theme preferences. We do not use tracking cookies.' },
          { title: '6. Your rights', body: 'You can delete your account and all associated data at any time from your dashboard. Contact us to request a data export.' },
          { title: '7. Contact', body: 'For privacy questions, contact us at info@findoursmart.com' },
        ].map(s => (
          <div key={s.title} style={{marginBottom:32}}>
            <h2 style={{fontSize:18,marginBottom:8}}>{s.title}</h2>
            <p style={{color:'var(--muted)',lineHeight:1.7}}>{s.body}</p>
          </div>
        ))}

        <Link to="/" style={{color:'var(--accent)'}}>← Back to home</Link>
      </div>
    </div>
  );
}
