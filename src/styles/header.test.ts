import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

// 2026-12-03 휴대폰 메뉴가 안 보이던 버그: .hd 의 backdrop-filter 가 fixed 인 .mnav 의 기준 상자가 돼 높이 0
describe('헤더', () => {
  it('.hd 에 backdrop-filter·filter·transform 이 없어 모바일 메뉴가 화면 전체로 열린다', () => {
    const css = readFileSync('src/styles/site.css', 'utf8');
    const rule = css.match(/\n\.hd \{[^}]*\}/)?.[0] ?? '';
    expect(rule).not.toBe('');
    expect(rule).not.toMatch(/backdrop-filter|[^-]filter|transform|contain/);
  });
});
