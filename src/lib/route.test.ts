import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse, fromLegacyHash } from './route';

it('일반 주소를 페이지·하위·위치로 나눈다', () => {
  expect(parse('/', '')).toEqual({ page: 'home', parts: [], anchor: '' });
  expect(parse('/itineraries/teachers', '')).toEqual({ page: 'itineraries', parts: ['teachers'], anchor: '' });
  expect(parse('/students', '#exchange')).toEqual({ page: 'students', parts: [], anchor: 'exchange' });
});
it('예전 해시 주소를 일반 주소로 바꾼다', () => {
  expect(fromLegacyHash('#/students#exchange')).toBe('/students#exchange');
  expect(fromLegacyHash('#/')).toBe('/');
  expect(fromLegacyHash('#main')).toBeNull();
});
it('코드와 문구에 해시 주소(#/) 링크가 남아 있지 않다', () => {
  for (const f of ['src/i18n/ko.ts', 'src/pages/Home.tsx', 'src/pages/Students.tsx', 'src/pages/Teachers.tsx', 'src/pages/Itineraries.tsx', 'src/components/Header.tsx', 'src/components/Footer.tsx'])
    expect(readFileSync(f, 'utf8'), f).not.toMatch(/['"`]#\//);
});
it('Vercel 이 모든 주소를 index.html 로 돌려준다', () => {
  expect(JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites[0]).toEqual({ source: '/((?!.*\\.).*)', destination: '/index.html' });
});
