import { useT } from '../i18n';
import { PageHero, Head, Photo, CtaBand, src } from '../components/Parts';

export function Students() {
  const { t, tours } = useT();
  const s = t.students;
  const tour = tours.students;
  const th = t.home.themes;
  const ap = t.home;
  return (
    <>
      <PageHero {...s.hero} />
      <section className="sec">
        <div className="wrap">
          <Head h={s.gains.h} lead={tour.values.lead} />
          <div className="cols4">{tour.values.list.map((v) => <div key={v.k} className="col rv"><span className="steps__n">{v.k}</span><h3>{v.t}</h3><p>{v.d}</p></div>)}</div>
        </div>
      </section>
      {/* 홈에서 옮겨 옴: 보는 것에서 배우는 것으로(사장님 2026-12-03) */}
      <section className="sec">
        <div className="wrap">
          <Head h={ap.approach.h} lead={ap.approach.lead} center />
          <ol className="oqra">
            {ap.approach.list.map((a, i) => (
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
      {/* 홈에서 옮겨 옴(사장님 2026-12-03) */}
      <section className="sec">
        <div className="wrap">
          <Head h={th.h} lead={th.lead} center />
          <ul className="tgrid">
            {th.list.map((x) => (
              <li key={x.en} className="tcard rv">
                <a href="/experiences">
                  <span className="tcard__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                  <span className="en" lang="en">{x.en}</span>
                  <span className="tcard__h">{x.h}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="more rv"><a className="arrow" href="/experiences">{th.link}</a></p>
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
