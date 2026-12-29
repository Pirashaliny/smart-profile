import { useState, useEffect, useRef } from 'react';
import { LANGS, getLang, setLang } from '../i18n';
import './LangSwitcher.css';

export default function LangSwitcher() {
  const [current, setCurrent] = useState(getLang());
  const [open, setOpen]       = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = () => setCurrent(getLang());
    window.addEventListener('sp_lang_change', handler);
    return () => window.removeEventListener('sp_lang_change', handler);
  }, []);

  useEffect(() => {
    function outside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', outside);
    return () => document.removeEventListener('mousedown', outside);
  }, []);

  const cur = LANGS.find(l => l.code === current) || LANGS[0];

  function pick(code) {
    setLang(code);
    setCurrent(code);
    setOpen(false);
  }

  return (
    <div className="ls-wrap" ref={ref}>
      <button className="ls-btn" onClick={() => setOpen(o => !o)} title="Change language">
        <span>{cur.flag}</span>
        <span className="ls-label">{cur.label}</span>
        <span className="ls-caret">▾</span>
      </button>

      {open && (
        <div className="ls-dropdown">
          {LANGS.map(l => (
            <button
              key={l.code}
              className={`ls-option${l.code === current ? ' ls-active' : ''}`}
              onClick={() => pick(l.code)}
            >
              <span>{l.flag}</span>
              <span>{l.label}</span>
              {l.code === current && <span className="ls-tick">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
