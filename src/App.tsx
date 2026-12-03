import { useEffect, useState } from 'react';
import { LangCtx, initialLang, saveLang, dict, type Lang } from './i18n';
import { useRoute } from './lib/route';
import { useReveal } from './lib/useReveal';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Destinations } from './pages/Destinations';
import { Students } from './pages/Students';
import { Teachers } from './pages/Teachers';
import { Experiences } from './pages/Experiences';
import { Itineraries } from './pages/Itineraries';
import { Contact } from './pages/Contact';
import './styles/site.css';

const PAGES = ['home', 'about', 'destinations', 'students', 'teachers', 'experiences', 'itineraries', 'contact'];

export default function App() {
  const [lang, setL] = useState<Lang>(initialLang);
  const route = useRoute();
  const page = PAGES.includes(route.page) ? route.page : 'home';
  const key = page + route.parts.join('/');
  const t = dict[lang] ?? dict.ko;
  const setLang = (l: Lang) => { saveLang(l); setL(l); };
  useReveal(key + lang);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const label = t.nav.find((n) => n.href === `/${page}`)?.label ?? (page === 'contact' ? t.cta : '');
    document.title = label ? `${label} — ${t.brand.name}` : t.meta.title;
    if (route.anchor) requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView());
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [key, route.anchor, t, page]);

  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <Header page={page} />
      <main id="main" tabIndex={-1} key={key}>
        {page === 'home' && <Home />}
        {page === 'about' && <About />}
        {page === 'destinations' && <Destinations />}
        {page === 'students' && <Students />}
        {page === 'teachers' && <Teachers />}
        {page === 'experiences' && <Experiences />}
        {page === 'itineraries' && <Itineraries which={route.parts[0] ?? 'students'} />}
        {page === 'contact' && <Contact />}
      </main>
      <Footer />
    </LangCtx.Provider>
  );
}
