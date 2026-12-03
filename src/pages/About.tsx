import { useT } from '../i18n';
import { Head, Photo, CtaBand, Banner } from '../components/Parts';
import { facts } from '../data/facts';

export function About() {
  const { t, lang } = useT();
  const a = t.about;
  return (
    <>
      <Banner img={a.banner} en={a.banner.en} h={a.banner.h} />
      <section className="sec aintro">
        <div className="wrap aintro__in rv">
          <div className="aintro__pre">{a.intro.pre.map((x) => <p key={x}>{x}</p>)}</div><p className="aintro__lead">{a.intro.lead}</p>
          {a.intro.list.map((x) => <p key={x}>{x}</p>)}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="quote rv"><p className="quote__en">{t.brand.tagline}</p><p>{t.brand.taglineKo}</p></div>
          <Head h={a.mission.h} />
          <div className="cols3">{a.mission.list.map((m) => <div key={m.h} className="col rv"><h3>{m.h}</h3><p>{m.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec sec--cream">
        <div className="wrap">
          <Head h={a.values.h} />
          <div className="cols4">{a.values.list.map((m, i) => <div key={m.h} className="col rv"><span className="steps__n">{String(i + 1).padStart(2, '0')}</span><h3>{m.h}</h3><p>{m.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head h={a.perth.h} />
          <div className="cols3">{a.perth.list.map((m) => <div key={m.h} className="col rv"><h3>{m.h}</h3><p>{m.d}</p></div>)}</div>
          <p className="src">{lang === 'ko' ? '출처' : 'Source'}: <a href={facts.sunshine.url} target="_blank" rel="noreferrer">Wikipedia — Perth</a></p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head head--c rv"><h2>{a.services.h}</h2><p className="lead">{a.services.lead}</p></div>
          <div className="svc">{a.services.list.map((g) => <div key={g.h} className="svc__g rv"><h3>{g.h}</h3><ul className="dots">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
          <p className="svc__q rv">{a.services.quote}</p>
        </div>
      </section>
      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
      <section className="sec" id="company">
        <div className="wrap split">
          <div className="split__img rv"><Photo img={a.company.img} /></div>
          <div>
            <Head h={a.company.h} lead={a.company.lead} />
            <dl className="dl rv">{a.company.rows.map((r) => <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}</dl>
            <p className="more"><a className="arrow" href={facts.abn.url} target="_blank" rel="noreferrer">{a.company.lookup}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
