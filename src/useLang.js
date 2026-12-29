import { useState, useEffect } from 'react';
import { T, getLang } from './i18n';

export default function useLang() {
  const [lang, setLangState] = useState(getLang());

  useEffect(() => {
    const handler = () => setLangState(getLang());
    window.addEventListener('sp_lang_change', handler);
    return () => window.removeEventListener('sp_lang_change', handler);
  }, []);

  return T[lang] || T['en'];
}
