import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div style={{minHeight:'100vh',background:'var(--bg)'}}>
      <div className="aurora-bg" aria-hidden="true"/>
      <Nav />
      <div style={{maxWidth:720,margin:'0 auto',padding:'80px 24px 80px',color:'var(--text)'}}>
        <h1 style={{marginBottom:8}}>Terms of Service</h1>
        <p style={{color:'var(--muted)',marginBottom:40}}>Last updated: January 2027</p>

        {[
          { title: '1. Acceptance', body: 'By using SmartFolio, you agree to these terms. If you do not agree, please do not use the service.' },
          { title: '2. Service', body: 'SmartFolio provides digital profile creation and sharing tools. We reserve the right to modify or discontinue the service at any time.' },
          { title: '3. Account', body: 'You are responsible for maintaining the security of your account. You must not share your login credentials with others.' },
          { title: '4. Content', body: 'You retain ownership of content you upload. By uploading, you grant SmartFolio a license to display it as part of your profile.' },
          { title: '5. Prohibited use', body: 'You may not use SmartFolio for illegal activities, spamming, impersonation, or uploading harmful content.' },
          { title: '6. Termination', body: 'We may suspend or terminate accounts that violate these terms without prior notice.' },
          { title: '7. Limitation of liability', body: 'SmartFolio is provided "as is" without warranties. We are not liable for any damages arising from use of the service.' },
          { title: '8. Contact', body: 'For questions about these terms, contact us at info@findoursmart.com' },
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
