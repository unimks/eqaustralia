import { it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { ko } from './ko';

const all = JSON.stringify(ko);
it('필수 메뉴: 회사 소개·학생 스터디 투어·교사 연수·교육 체험·샘플 일정·상담 문의', () => {
  const labels = ko.nav.map((n) => n.label).concat(ko.cta);
  for (const m of ['회사 소개', '학생 스터디 투어', '교사 연수', '교육 체험', '샘플 일정', '상담·견적 문의']) expect(labels).toContain(m);
});
it('학교 이름·확정 파트너 단정 없음', () => {
  for (const bad of ['공주', '공식 파트너', '협약', '업계 최고', '1위']) expect(all).not.toContain(bad);
});
it('쓰는 사진 파일이 전부 있다', () => {
  const imgs = [...all.matchAll(/\/img\/([a-z_]+)/g)].map((m) => m[1]);
  for (const k of new Set(imgs)) for (const w of [800, 1600]) expect(existsSync(`public/img/${k}-${w}.webp`), `${k}-${w}`).toBe(true);
});
it('색인 막힌 시안 고지가 하단에 있다', () => { expect(ko.footer.draft).toBeTruthy(); expect(readFileSync('index.html', 'utf8')).toContain('noindex'); });
