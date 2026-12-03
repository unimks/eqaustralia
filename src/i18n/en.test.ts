import { it, expect } from 'vitest';
import { en } from './en';
import { ko } from './ko';

it('영어 문구에 한글이 남아 있지 않다', () => {
  expect(JSON.stringify(en)).not.toMatch(/[가-힣]/);
});
it('영어도 한국어와 같은 사진·주소를 쓴다', () => {
  const pick = (o: unknown) => [...JSON.stringify(o).matchAll(/"(\/[a-z_/#-]*)"/g)].map((m) => m[1]).sort();
  expect(pick(en)).toEqual(pick(ko));
});
