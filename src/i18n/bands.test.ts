import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { ko } from './ko';
import { en } from './en';

// 페이지별 하단 노란 섹션(사장님 2026-12-04 승인)
const pages = ['home', 'about', 'students', 'teachers', 'experiences', 'destinations', 'itineraries', 'contact'] as const;
const routes = ['/contact', '/itineraries/students', '/itineraries/teachers'];
type B = { en: string; h: string; d: string; btn?: string; href?: string };

it('모든 페이지에 한국어·영어 하단 문구가 있다', () => {
  for (const site of [ko, en]) for (const p of pages) {
    const b: B = site.bands[p];
    expect(b.en && b.h && b.d, p).toBeTruthy();
  }
});
it('사장님이 정한 제목을 쓴다', () => {
  expect(ko.bands.home.h).toBe('우리 학교에 맞는 프로그램, 함께 설계해요');
  expect(ko.bands.about.h).toBe('교육으로 연결되는 한국과 호주');
  for (const p of ['students', 'teachers', 'experiences'] as const) expect(ko.bands[p].h).toBe('교실을 넘어, 세상 속에서 배우다');
  expect(ko.bands.destinations.h).toBe('서호주, 하나의 거대한 열린 교실');
  expect(ko.bands.itineraries.h).toBe('모든 학교에는 저마다의 교육 목표가 있습니다');
  expect(ko.bands.contact.h).toBe('새로운 배움의 시작, EQA와 함께');
});
it('버튼은 실제 페이지로 가고, 한국어·영어 링크가 같다', () => {
  for (const p of pages.filter((x) => x !== 'contact')) {
    const k: B = ko.bands[p], e: B = en.bands[p];
    expect(k.btn && e.btn, p).toBeTruthy();
    expect(routes, p).toContain(k.href);
    expect(e.href, p).toBe(k.href);
  }
});
it('문의 페이지 하단에는 문의 버튼이 없다', () => {
  for (const site of [ko, en]) expect('btn' in site.bands.contact || 'href' in site.bands.contact).toBe(false);
});
it('모든 페이지가 자기 하단 문구를 쓴다', () => {
  const file = { home: 'Home', about: 'About', students: 'Students', teachers: 'Teachers', experiences: 'Experiences', destinations: 'Destinations', itineraries: 'Itineraries', contact: 'Contact' };
  for (const p of pages) expect(readFileSync(`src/pages/${file[p]}.tsx`, 'utf8'), p).toContain(`<CtaBand page="${p}" />`);
});
