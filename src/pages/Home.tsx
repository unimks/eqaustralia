import { useT } from '../i18n';
import { Photo, Head, CtaBand, src, Icon } from '../components/Parts';
import { TourSummary } from '../components/Itinerary';

export function Home() {
  const { t, tours } = useT();
  const h = t.home;
  return (
    <>
      <section className="toppanel hero">
        <div className="wrap">
          <Photo img={h.hero.img} eager className="hero__img" sizes="100vw" />
          <div className="hero__txt hero__txt--c">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1><span className="hero__ko">{h.hero.ko}</span><span className="hero__en" lang="en">{h.hero.en}</span></h1>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center rv">
            <h2>{h.aboutUs.h}</h2>
            <p className="center__d">{h.aboutUs.d}</p>
            <p className="more"><a className="arrow" href="/about">{h.aboutUs.link}</a></p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <ul className="philo">
            {h.philosophy.list.map((x) => (
              <li key={x.en} className="rv">
                <Icon name={x.icon} />
                <p className="philo__en" lang="en">{x.en}</p>
                <p className="philo__ko">{x.h}</p>
              </li>
            ))}
          </ul>
          <div className="vm">
            <div className="vm__box vm__box--y rv">
              <p className="num" lang="en">{h.vision.en}</p>
              <p className="vm__h" lang="en">{h.vision.h}</p>
              <p className="vm__ko">{h.vision.ko}</p>
            </div>
            <div className="vm__box vm__box--g rv">
              <p className="num" lang="en">{h.mission.en}</p>
              <p className="vm__h" lang="en">{h.mission.h}</p>
              <p className="vm__ko">{h.mission.ko}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center rv">
            <p className="num" lang="en">{h.places.en}</p>
            <h2>{h.places.h}</h2>
            <p className="center__d">{h.places.lead}</p>
          </div>
          <ul className="pcards">
            {h.places.list.map((x) => (
              <li key={x.en} className="rv">
                <a href={x.href}>
                  <span className="pcards__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="600" height="800" /></span>
                  <span className="pcards__en" lang="en">{x.en}</span>
                  <span className="pcards__ko">{x.h}</span>
                  <span className="arrow">{h.places.more}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" id="programs">
        <div className="wrap">
          <ul className="wwd">
            {h.whatWeDo.list.map((x) => (
              <li key={x.en} className="rv">
                <a href={x.href}>
                  <span className="wwd__img"><img src={src(x.img, 800)} alt={x.alt} loading="lazy" decoding="async" width="800" height="600" /></span>
                  <span className="wwd__en" lang="en">{x.en}</span>
                  <span className="wwd__ko">{x.h}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="custom rv" href={t.ctaHref}>
            <div><h3>{h.programs.custom.h}</h3><p>{h.programs.custom.d}</p></div>
            <span className="arrow">{h.programs.custom.link}</span>
          </a>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head h={h.themes.h} lead={h.themes.lead} center />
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

      <section className="sec">
        <div className="wrap">
          <Head h={h.approach.h} lead={h.approach.lead} center />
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

      <section className="sec" id="australia">
        <div className="wrap">
          <div className="aus__top rv">
            <h2>{h.australia.h}</h2>
            <p className="aus__sub">{h.australia.sub}</p>
            <div className="aus__intro">{h.australia.intro.map((p) => <p key={p}>{p}</p>)}</div>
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
        <div className="wrap split split--rev">
          <div className="split__img rv"><Photo img={h.why.img} /></div>
          <div>
            <Head h={h.why.h} />
            <dl className="rows rows--en rv">{h.why.list.map((x) => <div key={x.en}><dt><span className="en" lang="en">{x.en}</span>{x.h}</dt><dd>{x.d}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="sec sec--cream">
        <div className="wrap">
          <Head h={h.samples.h} lead={h.samples.lead} center />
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
