import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { db } from '../supabase';
import { FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';
import LangSwitcher from './LangSwitcher';
import ThemeToggle from './ThemeToggle';
import useLang from '../useLang';
import './Nav.css';

const WA_NUMBER = '94789999786';
const WA_MSG    = encodeURIComponent('Hi! I would like to know more about SmartFolio.');

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false);
  const [user, setUser]           = useState(null);
  const [waPulse, setWaPulse]     = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const menuRef = useRef(null);
  const navigate  = useNavigate();
  const location  = useLocation();
  const t = useLang();

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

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

  // Close menu on outside click
  useEffect(() => {
    function handle(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  async function logout() {
    await db.auth.signOut();
    navigate('/');
  }

  return (
    <>
      <header className={`nav-host${scrolled ? ' nav-scrolled' : ''}`}>
        <div className="nav-inner container" ref={menuRef}>
          <Link to="/" className="nav-logo">
            <img src="smartfolio-logo.png" alt="SmartFolio" className="nav-brand-logo"/>
          </Link>

          {/* Desktop links */}
          <div className="nav-links nav-links-desktop">
            <Link to="/" className="btn btn-ghost btn-sm">{t.home}</Link>
            <Link to="/contact" className="btn btn-ghost btn-sm">{t.contactUs}</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="btn btn-ghost btn-sm">{t.dashboard}</Link>
                <button className="btn btn-sm" onClick={logout}>{t.logout}</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">{t.login}</Link>
                <Link to="/register" className="btn btn-primary btn-sm">{t.getStarted}</Link>
              </>
            )}
            <LangSwitcher/>
            <ThemeToggle/>
          </div>

          {/* Hamburger button (mobile) */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes size={20}/> : <FaBars size={20}/>}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className="nav-mobile-menu">
            <Link to="/" className="nav-mobile-link">{t.home}</Link>
            <Link to="/contact" className="nav-mobile-link">{t.contactUs}</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="nav-mobile-link">{t.dashboard}</Link>
                <button className="nav-mobile-link nav-mobile-btn" onClick={logout}>{t.logout}</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-mobile-link">{t.login}</Link>
                <Link to="/register" className="nav-mobile-link nav-mobile-primary">{t.getStarted}</Link>
              </>
            )}
            <div style={{padding:'4px 8px', display:'flex', gap:'8px', alignItems:'center'}}>
              <LangSwitcher/>
              <ThemeToggle/>
            </div>
          </div>
        )}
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
