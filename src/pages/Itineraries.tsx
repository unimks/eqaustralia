import { useT } from '../i18n';
import { PageHero, CtaBand } from '../components/Parts';
import { Itinerary } from '../components/Itinerary';

export function Itineraries({ which }: { which: string }) {
  const { t, tours, tourUi } = useT();
  const s = t.itineraries;
  const key = which === 'teachers' ? 'teachers' : 'students';
  const tour = tours[key];
  return (
    <>
      <PageHero {...s.hero} />
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="tabs" role="tablist" aria-label={s.hero.eyebrow}>
            {(['students', 'teachers'] as const).map((k) => (
              <a key={k} role="tab" aria-selected={k === key} href={`#/itineraries/${k}`} className={k === key ? 'on' : ''}>{s.tabs[k]}</a>
            ))}
          </div>
          <div className="itihead rv">
            <h2>{tour.h.map((l) => l.join(' ')).join(' ')}</h2>
            <p className="lead">{tour.sub}</p>
            <dl className="meta">{tour.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <Itinerary tour={tour} />
          <p className="note">{tour.note}</p>
          {tour.pdf && <p className="more"><a className="arrow" href={tour.pdf} target="_blank" rel="noreferrer">{tourUi.pdf}</a></p>}
        </div>
      </section>
      <CtaBand h={s.custom.h} d={s.custom.d} btn={s.custom.btn} href={t.ctaHref} />
    </>
  );
}
