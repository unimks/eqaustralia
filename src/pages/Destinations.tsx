import { useT } from '../i18n';
import { PageHero, CtaBand, Photo, src } from '../components/Parts';

export function Destinations() {
  const { t } = useT();
  const d = t.destinations;
  const a = t.home.australia;
  const top = d.top;
  return (
    <>
      <section className="dtop">
        <div className="wrap">
          <Photo img={top.img} eager className="dtop__img" sizes="100vw" />
          <div className="dtop__txt">
            <p className="num" lang="en">{top.en}</p>
            <h1>{top.h}</h1>
            <p className="dtop__sub">{top.sub}</p>
            <p className="dtop__subEn" lang="en">{top.subEn}</p>
            <div className="dtop__d">{top.d.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <h2 className="dtop__why" lang="en">{top.whyH}</h2>
          <ul className="wgrid">
            {top.list.map((x) => (
              <li key={x.en} className="rv">
                <span className="wgrid__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="800" height="450" /></span>
                <span className="wgrid__ko">{x.h}</span>
                {x.en !== x.h && <span className="wgrid__en" lang="en">{x.en}</span>}
              </li>
            ))}
          </ul>
          <div className="dtop__cta rv">
            <h2>{top.cta.h}</h2>
            <p lang="en">{top.cta.en}</p>
            <a className="btn btn--y" href={top.cta.href}>{top.cta.btn} →</a>
          </div>
        </div>
      </section>
      <PageHero {...d.hero} level={2} />
      <section className="sec">
        <div className="wrap">
          <ul className="dgrid">
            {d.list.map((x) => (
              <li key={x.en} className="dcard rv">
                <span className="dcard__img"><img src={src(x.img, 800)} srcSet={`${src(x.img, 800)} 800w, ${src(x.img)} 1600w`} sizes="(max-width: 760px) 100vw, 33vw" alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                <p className="dcard__area">{x.area}</p>
                <h2 className="dcard__h">{x.h}</h2>
                {x.en !== x.h && <p className="dcard__en" lang="en">{x.en}</p>}
                <p className="dcard__d">{x.d}</p>
                <ul className="pills pills--sm">{x.subjects.map((s) => <li key={s}>{s}</li>)}</ul>
              </li>
            ))}
          </ul>
          <p className="note">{d.note}</p>
        </div>
      </section>
      <div id="australia" className="divtop"><PageHero eyebrow={a.eyebrow} h={[a.h]} lead={a.sub} more={a.intro} img={a.img} level={2} /></div>
      <section className="sec">
        <div className="wrap">
          <ul className="dgrid">
            {a.list.map((x) => (
              <li key={x.en} className="dcard rv">
                <span className="dcard__img"><img src={src(x.img, 800)} srcSet={`${src(x.img, 800)} 800w, ${src(x.img)} 1600w`} sizes="(max-width: 760px) 100vw, 33vw" alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                <h2 className="dcard__h">{x.h}</h2>
                <p className="dcard__en" lang="en">{x.en}</p>
                {x.d.map((p) => <p key={p} className="dcard__d">{p}</p>)}
              </li>
            ))}
          </ul>
          <p className="aus__outro rv">{a.outro}</p>
        </div>
      </section>

      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
    </>
  );
}
