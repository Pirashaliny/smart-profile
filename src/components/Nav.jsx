import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../supabase';
import { FaWhatsapp } from 'react-icons/fa';
import './Nav.css';

const WA_NUMBER = '94789999786';
const WA_MSG    = encodeURIComponent('Hi! I would like to know more about SmartFolio.');

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [waPulse, setWaPulse] = useState(false);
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

  // Pulse animation every 4 seconds
  useEffect(() => {
    const t = setInterval(() => {
      setWaPulse(true);
      setTimeout(() => setWaPulse(false), 1000);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  async function logout() {
    await db.auth.signOut();
    navigate('/');
  }

  return (
    <>
      <header className={`nav-host${scrolled ? ' nav-scrolled' : ''}`}>
        <div className="nav-inner container">
          <Link to="/" className="nav-logo">
            <img src="smartfolio-logo.png" alt="SmartFolio" className="nav-brand-logo"/>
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

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`wa-float-btn${waPulse ? ' wa-pulse' : ''}`}
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <FaWhatsapp size={28} color="#fff"/>
        <span className="wa-float-label">Chat with us</span>
      </a>
    </>
  );
}
