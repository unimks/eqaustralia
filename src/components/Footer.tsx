import { useT } from '../i18n';
import { facts } from '../data/facts';

export function Footer() {
  const { t } = useT();
  return (
    <footer className="ft">
      <div className="wrap ft__in">
        <div className="ft__brand">
          <img src="/logo/wordmark.png" alt={t.brand.name} width="220" height="30" />
          <p className="ft__tag">{t.brand.tagline}</p>
          <p>{t.footer.desc}</p>
        </div>
        <nav className="ft__nav" aria-label="하단 메뉴">
          {t.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href={t.ctaHref}>{t.cta}</a>
        </nav>
        <div className="ft__contact">
          <a href={`tel:${facts.phone.value.replace(/\s/g, '')}`}>{facts.phone.value}</a>
          <a href={`mailto:${facts.email.value}`}>{facts.email.value}</a>
          <p>{t.contact.side.hours}</p>
        </div>
      </div>
      <div className="wrap ft__bottom">
        <p>{t.footer.company}</p>
        <p>{t.footer.photos} {t.footer.draft}</p>
        <p>© {new Date().getFullYear()} {t.brand.name}</p>
      </div>
    </footer>
  );
}
