import { useT } from '../i18n';
import { CtaBand, Banner, Photo } from '../components/Parts';

export function About() {
  const { t } = useT();
  const a = t.about;
  return (
    <>
      <Banner img={a.banner} en={a.banner.en} h={a.banner.h} eyebrow={a.banner.eyebrow} lead={a.banner.lead} />
      <section className="sec aintro">
        <div className="wrap aintro__in rv">
          <div className="aintro__pre">{a.intro.pre.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head head--c rv"><h2>{a.services.h}</h2>{a.services.lead.split('\n\n').map((t, i) => <p key={i} className="lead svc__lead">{t.split('\n').map((l, j) => <span key={j}>{j > 0 && <br />}{l}</span>)}</p>)}</div>
          <div className="svc">{a.services.list.map((g) => <div key={g.h} className="svc__g rv"><div className="svc__img"><Photo img={{ src: g.img, alt: g.alt }} sizes="(max-width: 760px) 100vw, 45vw" /></div><h3>{g.h}</h3><ul className="dots">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
          <p className="svc__q rv">{a.services.quote}</p>
        </div>
      </section>
      <CtaBand page="about" />
    </>
  );
}
