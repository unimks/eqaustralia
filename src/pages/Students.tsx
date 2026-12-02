import { useT } from '../i18n';
import { PageHero, Head, Photo, CtaBand } from '../components/Parts';
import { TourSummary } from '../components/Itinerary';

export function Students() {
  const { t, tours } = useT();
  const s = t.students;
  const tour = tours.students;
  return (
    <>
      <PageHero {...s.hero} />
      <section className="sec">
        <div className="wrap">
          <Head h={s.gains.h} lead={tour.values.lead} />
          <div className="cols4">{tour.values.list.map((v) => <div key={v.k} className="col rv"><span className="steps__n">{v.k}</span><h3>{v.t}</h3><p>{v.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec sec--cream" id="exchange">
        <div className="wrap split">
          <div className="split__img rv"><Photo img={s.exchange.img} /></div>
          <div>
            <Head h={s.exchange.h} lead={s.exchange.lead} />
            <ul className="ticks">{s.exchange.list.map((x) => <li key={x.h} className="rv"><h3>{x.h}</h3><p>{x.d}</p></li>)}</ul>
            <p className="note">{s.exchange.note}</p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head h={s.levels.h} />
          <div className="cols3">{s.levels.list.map((m) => <div key={m.h} className="col col--line rv"><h3>{m.h}</h3><p>{m.d}</p></div>)}</div>
        </div>
      </section>
      <section className="sec sec--yellow">
        <div className="wrap">
          <Head h={s.sample.h} />
          <div className="tsums tsums--one"><TourSummary tour={tour} href="#/itineraries/students" label={s.sample.link} /></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head h={tour.support.h.map((l) => l.join(' ')).join(' ')} />
          <div className="cols3">{tour.support.list.map((g) => <div key={g.k} className="col col--line rv"><h3>{g.k}</h3><ul className="dots">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
        </div>
      </section>
      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
    </>
  );
}
