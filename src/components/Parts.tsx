import { useT } from '../i18n';
import type { ReactNode } from 'react';
import type { Img } from '../i18n/ko';

export const src = (k: string, w: 800 | 1600 = 1600) => `${k}-${w}.webp`;

export function Photo({ img, className = '', eager = false, sizes = '(max-width: 760px) 100vw, 50vw' }: { img: Img; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <img className={`ph ${className}`} src={src(img.src)} srcSet={`${src(img.src, 800)} 800w, ${src(img.src)} 1600w`} sizes={sizes} alt={img.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} />
  );
}

export function Head({ num, en, h, lead, center = false, children }: { num?: string; en?: string; h: string; lead?: string; center?: boolean; children?: ReactNode }) {
  return (
    <div className={`head rv${center ? ' head--c' : ''}`}>
      {en && <p className={num ? 'num' : 'en'} lang="en">{num ? `${num} — ${en}` : en}</p>}
      <h2>{h}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, h, lead, more, img, level = 1 }: { eyebrow: string; h: string[]; lead: string; more?: string[]; img?: Img; level?: 1 | 2 }) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <section className={`phero${img ? '' : ' phero--plain'}`}>
      <div className="wrap phero__in">
        <div className="phero__txt">
          <p className="eyebrow">{eyebrow}</p>
          <H className="phero__h">{h.map((l) => <span key={l} className="ln">{l}</span>)}</H>
          <p className="lead">{lead}</p>
          {more && <div className="phero__more">{more.map((x) => <p key={x}>{x}</p>)}</div>}
        </div>
        {img && <div className="phero__img"><Photo img={img} eager sizes="(max-width: 760px) 100vw, 55vw" /></div>}
      </div>
    </section>
  );
}

/** 페이지 하단 노란 섹션 — 문구·버튼·링크는 i18n bands[page]. 버튼이 없으면(문의 페이지) 글만 */
export type BandKey = 'home' | 'about' | 'students' | 'teachers' | 'experiences' | 'destinations' | 'itineraries' | 'contact';
export function CtaBand({ page }: { page: BandKey }) {
  const { t } = useT();
  const b: { en: string; h: string; d: string; btn?: string; href?: string } = t.bands[page];
  return (
    <section className="ctab">
      <div className="wrap ctab__in rv">
        <div><p className="en" lang="en">{b.en}</p><h2>{b.h}</h2><p>{b.d}</p></div>
        {b.btn && b.href && <a className="btn btn--dark" href={b.href}>{b.btn}</a>}
      </div>
    </section>
  );
}

/** 페이지 맨 위: 홈과 같은 모양 — 크림 패널 안 둥근 사진, 그 아래 가운데 제목(한글 손글씨 메인 + 영어 작게) */
export function Banner({ img, en, h, eyebrow, lead }: { img: Img; en: string; h: string; eyebrow?: string; lead?: string }) {
  return (
    <section className="toppanel hero">
      <div className="wrap">
        <Photo img={img} eager className="hero__img" sizes="100vw" />
        <div className="hero__txt hero__txt--c">
          {eyebrow && <p className="eyebrow" lang="en">{eyebrow}</p>}
          <h1><span className="hero__ko">{h}</span>{en && <span className="hero__en" lang="en">{en}</span>}</h1>
          {lead && <p className="lead hero__lead">{lead}</p>}
        </div>
      </div>
    </section>
  );
}

/** 선 아이콘(Our Philosophy 전용) */
const ICONS: Record<string, ReactNode> = {
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" /></>,
  sprout: <><path d="M12 21v-9" /><path d="M12 12c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6z" /><path d="M12 10c0-3 2.2-5.5 5.5-5.5 0 3-2.2 5.5-5.5 5.5z" /></>,
};
export function Icon({ name }: { name: string }) {
  return <svg className="ico" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}
