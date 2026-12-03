import { useT } from '../i18n';
import { Photo, Head, CtaBand, src } from '../components/Parts';
import { TourSummary } from '../components/Itinerary';

export function Home() {
  const { t, tours } = useT();
  const h = t.home;
  return (
    <>
      <section className="hero hero--over">
        <Photo img={h.hero.img} eager className="hero__img" sizes="100vw" />
        <div className="wrap hero__over">
          <div className="hero__txt hero__txt--c">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1><span className="hero__en" lang="en">{h.hero.en}</span><span className="hero__ko">{h.hero.ko}</span></h1>
            <p className="hero__motto"><span lang="en">{h.hero.mottoEn}</span><span>{h.hero.mottoKo}</span></p>
            <p className="hero__btns">
              <a className="btn btn--y" href={h.hero.primaryHref}>{h.hero.primary}</a>
              <a className="btn btn--white" href={t.ctaHref}>{h.hero.secondary}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--cream" id="australia">
        <div className="wrap">
          <div className="aus__top">
            <div className="head rv">
              <p className="en"><span lang="en">{h.australia.en}</span> · {h.australia.label}</p>
              <h2>{h.australia.h}</h2>
            </div>
            <div className="aus__intro rv">{h.australia.intro.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <ul className="aus">
            {h.australia.list.map((x) => (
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
          <p className="aus__outro rv">{h.australia.outro}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <Head en={h.about.en} h={h.about.h} lead={h.about.d} />
            <dl className="rows rv">{h.about.list.map((x) => <div key={x.h}><dt>{x.h}</dt><dd>{x.d}</dd></div>)}</dl>
            <p className="more"><a className="arrow" href="/about">{h.about.link}</a></p>
          </div>
          <div className="split__img rv"><Photo img={h.about.img} /></div>
        </div>
      </section>

      <section className="sec sec--cream" id="programs">
        <div className="wrap">
          <Head en={h.programs.en} h={h.programs.h} />
          <div className="progs">
            {h.programs.list.map((p, i) => (
              <article key={p.h} className={`prog rv${i % 2 ? ' prog--rev' : ''}`}>
                <a className="prog__img" href={p.href} tabIndex={-1} aria-hidden="true"><Photo img={p.img} sizes="(max-width: 860px) 100vw, 58vw" /></a>
                <div className="prog__body">
                  <p className="en">{p.en}</p>
                  <h3><a href={p.href}>{p.h}</a></h3>
                  <p>{p.d}</p>
                  <ul className="inc">{p.inc.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a className="arrow" href={p.href}>{p.link}</a>
                </div>
              </article>
            ))}
          </div>
          <a className="custom rv" href={t.ctaHref}>
            <div><h3>{h.programs.custom.h}</h3><p>{h.programs.custom.d}</p></div>
            <span className="arrow">{h.programs.custom.link}</span>
          </a>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head en={h.themes.en} h={h.themes.h} lead={h.themes.lead} />
          <ul className="tgrid">
            {h.themes.list.map((x) => (
              <li key={x.en} className="tcard rv">
                <a href="/experiences">
                  <span className="tcard__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                  <span className="en" lang="en">{x.en}</span>
                  <span className="tcard__h">{x.h}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="more rv"><a className="arrow" href="/experiences">{h.themes.link}</a></p>
        </div>
      </section>

      <section className="sec sec--cream">
        <div className="wrap">
          <Head en={h.approach.en} h={h.approach.h} lead={h.approach.lead} />
          <ol className="oqra">
            {h.approach.list.map((a, i) => (
              <li key={a.en} className="rv">
                <span className="oqra__n">{String(i + 1).padStart(2, '0')}</span>
                <p className="oqra__en" lang="en">{a.en}</p>
                <h3>{a.h}</h3>
                <p>{a.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split--rev">
          <div className="split__img rv"><Photo img={h.why.img} /></div>
          <div>
            <Head en={h.why.en} h={h.why.h} />
            <dl className="rows rows--en rv">{h.why.list.map((x) => <div key={x.en}><dt><span className="en" lang="en">{x.en}</span>{x.h}</dt><dd>{x.d}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="sec sec--cream">
        <div className="wrap">
          <Head en={h.samples.en} h={h.samples.h} lead={h.samples.lead} />
          <div className="tsums">
            <TourSummary tour={tours.students} href="/itineraries/students" label={h.samples.link} />
            <TourSummary tour={tours.teachers} href="/itineraries/teachers" label={h.samples.link} />
          </div>
        </div>
      </section>

      <CtaBand en={h.final.en} h={h.final.h} d={h.final.d} btn={h.final.btn} href={t.ctaHref} />
    </>
  );
}
