import { useT } from '../i18n';
import { PageHero, CtaBand, src } from '../components/Parts';

export function Destinations() {
  const { t } = useT();
  const d = t.destinations;
  const a = t.home.australia;
  return (
    <>
      <section className="sec aus-top" id="australia">
        <div className="wrap">
          <div className="aus__top rv">
            <h1 className="aus__h1">{a.h}</h1>
            <p className="aus__sub">{a.sub}</p>
            <div className="aus__intro">{a.intro.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <ul className="aus">
            {a.list.map((x) => (
              <li key={x.en} className="aus__item rv">
                <span className="aus__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                <div>
                  <p className="en" lang="en">{x.en}</p>
                  <h3>{x.h}</h3>
                  {x.d.map((p) => <p key={p}>{p}</p>)}
                </div>
              </li>
            ))}
          </ul>
          <p className="aus__outro rv">{a.outro}</p>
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
      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
    </>
  );
}
