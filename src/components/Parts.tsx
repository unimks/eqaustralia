import type { ReactNode } from 'react';
import type { Img } from '../i18n/ko';

export const src = (k: string, w: 800 | 1600 = 1600) => `${k}-${w}.webp`;

export function Photo({ img, className = '', eager = false, sizes = '(max-width: 760px) 100vw, 50vw' }: { img: Img; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <img className={`ph ${className}`} src={src(img.src)} srcSet={`${src(img.src, 800)} 800w, ${src(img.src)} 1600w`} sizes={sizes} alt={img.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} />
  );
}

export function Head({ en, h, lead, center = false, children }: { en?: string; h: string; lead?: string; center?: boolean; children?: ReactNode }) {
  return (
    <div className={`head rv${center ? ' head--c' : ''}`}>
      {en && <p className="en" lang="en">{en}</p>}
      <h2>{h}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, h, lead, img }: { eyebrow: string; h: string[]; lead: string; img?: Img }) {
  return (
    <section className={`phero${img ? '' : ' phero--plain'}`}>
      <div className="wrap phero__in">
        <div className="phero__txt">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{h.map((l) => <span key={l} className="ln">{l}</span>)}</h1>
          <p className="lead">{lead}</p>
        </div>
        {img && <div className="phero__img"><Photo img={img} eager sizes="(max-width: 760px) 100vw, 55vw" /></div>}
      </div>
    </section>
  );
}

export function CtaBand({ en = 'Request a Proposal', h, d, btn, href }: { en?: string; h: string; d: string; btn: string; href: string }) {
  return (
    <section className="ctab">
      <div className="wrap ctab__in rv">
        <div><p className="en" lang="en">{en}</p><h2>{h}</h2><p>{d}</p></div>
        <a className="btn btn--dark" href={href}>{btn}</a>
      </div>
    </section>
  );
}
