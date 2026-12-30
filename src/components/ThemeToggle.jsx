import { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import './ThemeToggle.css';

export function getTheme() {
  return localStorage.getItem('sp_theme') || 'dark';
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('sp_theme', theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Apply on first load
  useEffect(() => {
    applyTheme(getTheme());
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  }

  return (
    <button
      className={`theme-toggle ${theme}`}
      onClick={toggle}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
    >
      <div className="theme-toggle-track">
        <div className="theme-toggle-thumb">
          {theme === 'dark'
            ? <FaMoon size={11} color="#8b6cff"/>
            : <FaSun size={11} color="#ff9500"/>
          }
        </div>
        <FaSun  size={11} color="#ff9500" className="theme-icon-sun"/>
        <FaMoon size={11} color="#8b6cff" className="theme-icon-moon"/>
      </div>
    </button>
  );
}
