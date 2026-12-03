import { createContext, useContext } from 'react';
import { ko, type Site } from './ko';
import { en } from './en';
import { tours, tourUi } from '../data/tours';

// 언어: 한국어 기본. 영어를 추가하려면 en.ts(type Site)를 만들고 아래 dict 에 { ko, en } 으로 넣는다.
// dict 에 언어가 둘 이상이면 헤더에 언어 버튼이 자동으로 나타난다. 주소 ?lang=en 으로도 고를 수 있다.
export const dict: Partial<Record<Lang, Site>> & { ko: Site } = { ko, en };
export type Lang = 'ko' | 'en';
export const langs = Object.keys(dict) as Lang[];

export function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && q in dict) return q as Lang;
  try { const s = localStorage.getItem('eqa-lang'); if (s && s in dict) return s as Lang; } catch { /* 저장소 막힘 */ }
  return 'ko';
}
export const langLabel: Record<Lang, string> = { ko: '한국어', en: 'English' };
export function saveLang(l: Lang) {
  try { localStorage.setItem('eqa-lang', l); } catch { /* 막힘 */ }
  document.documentElement.lang = l;
}

export const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'ko', setLang: () => {} });
export function useT() {
  const { lang, setLang } = useContext(LangCtx);
  return { lang, setLang, t: dict[lang] ?? dict.ko, tours: tours[lang], tourUi: tourUi[lang] };
}
