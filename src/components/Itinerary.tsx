import type { Tour } from '../data/tours';
import { useT } from '../i18n';

const flat = (l: string[][]) => l.map((x) => x.join(' ')).join(' ');

export function Itinerary({ tour }: { tour: Tour }) {
  const { t } = useT();
  return (
    <ol className="iti">
      {tour.days.list.map((d) => (
        <li key={d.k} className="iti__day rv">
          <div className="iti__img"><img src={d.img.replace('-1600', '-800')} alt="" loading="lazy" decoding="async" /></div>
          <div className="iti__body">
            <p className="iti__k">{d.k.replace('Day ', 'DAY ')}</p>
            <h3>{d.t}</h3>
            <p className="iti__d">{d.d}</p>
            <ul aria-label={t.itineraries.plan}>{d.list.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="iti__pt"><b>{t.itineraries.point}</b>{d.point}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function TourSummary({ tour, href, label }: { tour: Tour; href: string; label: string }) {
  return (
    <a className="tsum rv" href={href}>
      <div className="tsum__img"><img src={tour.days.list[1].img.replace('-1600', '-800')} alt="" loading="lazy" /></div>
      <div className="tsum__body">
        <p className="eyebrow">{tour.tag}</p>
        <h3>{flat(tour.h)}</h3>
        <p>{tour.card}</p>
        <ul className="tsum__days">{tour.days.list.map((d) => <li key={d.k}><b>{d.k.replace('Day ', '')}</b>{d.t}</li>)}</ul>
        <span className="arrow">{label}</span>
      </div>
    </a>
  );
}
