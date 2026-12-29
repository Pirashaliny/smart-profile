import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../supabase';
import './Nav.css';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    db.auth.getSession().then(({ data: { session } }) => setUser(session?.user || null));
    const { data: { subscription } } = db.auth.onAuthStateChange((_, s) => setUser(s?.user || null));
    return () => subscription.unsubscribe();
  }, []);

  async function logout() {
    await db.auth.signOut();
    navigate('/');
  }

  return (
    <header className={`nav-host${scrolled ? ' nav-scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          <div className="logo-mark">
            <img src="smart-logo.png" alt="Smart Profile" className="nav-logo-img"/>
          </div>
          <span className="logo-text">Smart Profile</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="btn btn-ghost btn-sm">Home</Link>
          <Link to="/contact" className="btn btn-ghost btn-sm">Contact Us</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
              <button className="btn btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
