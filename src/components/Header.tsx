import { useEffect, useState } from 'react';
import { useT, langs } from '../i18n';

export function Header({ page }: { page: string }) {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); }, [page]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  const cur = (href: string) => href.replace('#/', '') === page;
  return (
    <header className={`hd${scrolled ? ' hd--s' : ''}`}>
      <a className="skip" href="#main">{t.skip}</a>
      <div className="hd__in wrap">
        <a className="hd__logo" href="#/" aria-label={`${t.brand.name} 홈`}>
          <img src="/logo/eqa.png" alt="" width="58" height="36" />
          <span className="hd__wm"><img src="/logo/wordmark.png" alt={t.brand.name} width="190" height="26" /></span>
        </a>
        <nav className="hd__nav" aria-label="주요 메뉴">
          {t.nav.map((n) => <a key={n.href} href={n.href} aria-current={cur(n.href) ? 'page' : undefined}>{n.label}</a>)}
        </nav>
        <div className="hd__end">
          {langs.length > 1 && <button className="hd__lang" type="button" onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}>{lang === 'ko' ? 'EN' : '한국어'}</button>}
          <a className="btn btn--y hd__cta" href={t.ctaHref}>{t.cta}</a>
          <button className="hd__burger" type="button" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            <span className="sr">{open ? t.close : t.menu}</span><i /><i />
          </button>
        </div>
      </div>
      <div id="mnav" className={`mnav${open ? ' mnav--o' : ''}`} hidden={!open}>
        <nav className="wrap" aria-label="모바일 메뉴">
          <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>홈</a>
          {t.nav.map((n) => <a key={n.href} href={n.href} aria-current={cur(n.href) ? 'page' : undefined}>{n.label}</a>)}
          <a className="btn btn--y" href={t.ctaHref}>{t.cta}</a>
        </nav>
      </div>
    </header>
  );
}
