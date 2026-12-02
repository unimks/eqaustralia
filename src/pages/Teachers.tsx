import { useT } from '../i18n';
import { PageHero, Head, Photo, CtaBand } from '../components/Parts';
import { TourSummary } from '../components/Itinerary';

export function Teachers() {
  const { t, tours } = useT();
  const s = t.teachers;
  const tour = tours.teachers;
  return (
    <>
      <PageHero {...s.hero} />
      <section className="sec">
        <div className="wrap">
          <Head h={s.axes.h} lead={tour.values.lead} />
          <div className="cols4">{tour.values.list.map((v) => <div key={v.k} className="col rv"><span className="steps__n">{v.k}</span><h3>{v.t}</h3><p>{v.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec sec--cream">
        <div className="wrap split">
          <div>
            <Head h={s.includes.h} />
            <ul className="ticks">{s.includes.list.map((x) => <li key={x.h} className="rv"><h3>{x.h}</h3><p>{x.d}</p></li>)}</ul>
          </div>
          <div className="split__img rv"><Photo img={s.includes.img} /></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head h={tour.extra.h.map((l) => l.join(' ')).join(' ')} lead={tour.extra.lead} />
          <div className="cols4">{tour.extra.list.map((v) => <div key={v.k} className="col rv"><span className="steps__n">{v.k}</span><p>{v.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec sec--yellow">
        <div className="wrap">
          <Head h={s.sample.h} />
          <div className="tsums tsums--one"><TourSummary tour={tour} href="#/itineraries/teachers" label={s.sample.link} /></div>
          {tour.pdf && <p className="more"><a className="arrow" href={tour.pdf} target="_blank" rel="noreferrer">{s.sample.pdf}</a></p>}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head h={s.who.h} />
          <ul className="pills rv">{s.who.list.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>
      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
    </>
  );
}
