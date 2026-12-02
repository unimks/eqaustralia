import { useT } from '../i18n';
import { PageHero, CtaBand, src } from '../components/Parts';

export function Experiences() {
  const { t } = useT();
  const e = t.experiences;
  return (
    <>
      <PageHero {...e.hero} />
      <section className="sec">
        <div className="wrap exps">
          {e.list.map((x, i) => (
            <article key={x.h} className={`exp rv${i % 2 ? ' exp--rev' : ''}`}>
              <div className="exp__img"><img src={src(x.img, 1600)} srcSet={`${src(x.img, 800)} 800w, ${src(x.img)} 1600w`} sizes="(max-width: 760px) 100vw, 50vw" alt="" loading="lazy" /></div>
              <div className="exp__body">
                <p className="eyebrow">{x.subject}</p>
                <h2>{x.h}</h2>
                <p>{x.d}</p>
                <ul className="pills pills--sm">{x.places.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
          <p className="note">{e.note}</p>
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
