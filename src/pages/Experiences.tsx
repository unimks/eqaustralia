import { useT } from '../i18n';
import { PageHero, CtaBand, src } from '../components/Parts';

export function Experiences() {
  const { t } = useT();
  const e = t.experiences;
  const d = t.destinations; // 여행지 9곳 데이터(호주 알아보기에서 옮겨 옴, 사장님 2026-12-03)
  return (
    <>
      <PageHero {...d.hero} eyebrow={e.eyebrow} />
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
      <section className="sec sec--yellow">
        <div className="wrap wb rv">
          <img src="/img/workbook.webp" alt="EduQuest Australia Discovery Workbook 표지" loading="lazy" width="300" height="420" />
          <div><h2>{e.workbook.h}</h2><p className="lead">{e.workbook.d}</p></div>
        </div>
      </section>
      <CtaBand h={t.home.final.h} d={t.home.final.d} btn={t.home.final.btn} href={t.ctaHref} />
    </>
  );
}
