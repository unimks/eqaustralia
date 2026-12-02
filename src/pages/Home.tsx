import { useT } from '../i18n';
import { Photo, Head, CtaBand, src } from '../components/Parts';
import { TourSummary } from '../components/Itinerary';

export function Home() {
  const { t, tours, tourUi } = useT();
  const h = t.home;
  return (
    <>
      <section className="hero">
        <div className="wrap hero__in">
          <div className="hero__txt">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1>{h.hero.h.map((l) => <span key={l} className="ln">{l}</span>)}</h1>
            <p className="lead">{h.hero.lead}</p>
            <p className="hero__btns">
              <a className="btn btn--y" href={h.hero.primaryHref}>{h.hero.primary}</a>
              <a className="btn btn--line" href={t.ctaHref}>{h.hero.secondary}</a>
            </p>
            <ul className="chips">{h.hero.chips.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="hero__media">
            <Photo img={h.hero.img} eager className="hero__main" sizes="(max-width: 760px) 100vw, 55vw" />
            <Photo img={h.hero.img2} className="hero__sub" sizes="(max-width: 760px) 50vw, 22vw" />
            <span className="hero__dot" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head h={h.programs.h} lead={h.programs.lead} />
          <div className="pgrid">
            {h.programs.list.map((p) => (
              <a key={p.h} className="pcard rv" href={p.href}>
                <div className="pcard__img"><img src={src(p.img!, 800)} alt="" loading="lazy" /></div>
                <h3>{p.h}</h3>
                <p>{p.d}</p>
                <span className="arrow">{t.common.more}</span>
              </a>
            ))}
          </div>
          <a className="custom rv" href={t.ctaHref}>
            <div><h3>{h.programs.custom.h}</h3><p>{h.programs.custom.d}</p></div>
            <span className="arrow">{h.programs.custom.link}</span>
          </a>
        </div>
      </section>

      <section className="sec sec--cream">
        <div className="wrap split">
          <div className="split__img rv"><Photo img={h.approach.img} /></div>
          <div>
            <Head h={h.approach.h} lead={h.approach.lead} />
            <ul className="ticks">
              {h.approach.list.map((a) => <li key={a.h} className="rv"><h3>{a.h}</h3><p>{a.d}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head h={h.themes.h} lead={h.themes.lead} />
          <div className="tgrid">
            {h.themes.list.map((x) => (
              <a key={x.h} className="tcard rv" href="#/experiences">
                <img src={src(x.img!, 800)} alt="" loading="lazy" />
                <div><h3>{x.h}</h3><p>{x.d}</p></div>
              </a>
            ))}
          </div>
          <p className="more rv"><a className="arrow" href="#/experiences">{h.themes.link}</a></p>
        </div>
      </section>

      <section className="sec sec--yellow">
        <div className="wrap">
          <Head h={h.samples.h} lead={h.samples.lead} />
          <div className="tsums">
            <TourSummary tour={tours.students} href="#/itineraries/students" label={h.samples.link} />
            <TourSummary tour={tours.teachers} href="#/itineraries/teachers" label={h.samples.link} />
          </div>
          <p className="sr">{tourUi.flagship}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head h={h.process.h} />
          <ol className="steps">
            {h.process.list.map((s, i) => <li key={s.h} className="rv"><span className="steps__n">{String(i + 1).padStart(2, '0')}</span><h3>{s.h}</h3><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec sec--cream">
        <div className="wrap split split--rev">
          <div>
            <Head h={h.safety.h} lead={h.safety.lead} />
            <ul className="checks">{h.safety.list.map((x) => <li key={x} className="rv">{x}</li>)}</ul>
            <p className="src">출처: <a href="https://www.education.wa.edu.au/dl/kkzq2ed" target="_blank" rel="noreferrer">서호주 교육부 Short-Term School Visits/Study Tours 정책</a></p>
          </div>
          <figure className="split__img rv"><Photo img={h.safety.img} /><figcaption>{h.safety.cap}</figcaption></figure>
        </div>
      </section>

      <CtaBand h={h.final.h} d={h.final.d} btn={h.final.btn} href={t.ctaHref} />
    </>
  );
}
