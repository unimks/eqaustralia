import { it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { ko } from './ko';

const all = JSON.stringify(ko);
it('필수 메뉴: 회사 소개·학생 스터디 투어·교사 연수·교육 체험·상담 문의 (샘플 일정 메뉴는 사장님 지시로 삭제 2026-12-03, 페이지는 본문 링크로 유지)', () => {
  const labels = ko.nav.map((n) => n.label).concat(ko.cta);
  for (const m of ['회사 소개', '학생 스터디 투어', '교사 연수', '교육 체험', '상담·견적 문의']) expect(labels).toContain(m);
});
it('학교 이름·확정 파트너 단정 없음', () => {
  for (const bad of ['공주', '공식 파트너', '협약', '업계 최고', '1위']) expect(all).not.toContain(bad);
});
it('쓰는 사진 파일이 전부 있다', () => {
  const imgs = [...all.matchAll(/\/img\/([a-z_]+)/g)].map((m) => m[1]);
  for (const k of new Set(imgs)) for (const w of [800, 1600]) expect(existsSync(`public/img/${k}-${w}.webp`), `${k}-${w}`).toBe(true);
});
// 정식 공개(사장님 승인 2026-12-03): 검색 차단과 '시안' 고지를 뺀다
it('정식 공개: noindex 없음, robots 허용, 대표 주소 eqaustralia.com.au', () => { const h = readFileSync('index.html', 'utf8'); expect(h).not.toContain('noindex'); expect(h).toContain('https://eqaustralia.com.au/'); expect(readFileSync('public/robots.txt', 'utf8')).not.toContain('Disallow: /'); expect(all).not.toContain('시안'); });
