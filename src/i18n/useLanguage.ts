import { useLocation } from 'react-router-dom';
import { en } from './en';
import { es } from './es';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.codextarot.app';

// The address decides the language: Spanish pages live under /es, English ones at the root.
export function useLanguage() {
  const { pathname } = useLocation();
  const isSpanish = pathname === '/es' || pathname.startsWith('/es/');

  /** A site path such as "/terms" in the current language */
  const localPath = (path: string) => (isSpanish ? (path === '/' ? '/es' : `/es${path}`) : path);

  /** This same page in the other language */
  const otherPath = isSpanish ? pathname.slice(3) || '/' : pathname === '/' ? '/es' : `/es${pathname}`;

  return {
    t: isSpanish ? es : en,
    localPath,
    otherPath,
    otherLang: isSpanish ? 'en' : 'es',
    playUrl: isSpanish ? `${PLAY_URL}&hl=es` : PLAY_URL,
  };
}
