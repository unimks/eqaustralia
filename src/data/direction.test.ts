import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { direction, type Pick } from './direction';

const tokens = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
const cssVar = (name: string) => tokens.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim().toLowerCase();
const filled = (p: Pick, k: string) => {
  expect(p.value, `${k}.value`).toBeTruthy();
  expect(p.basis, `${k}.basis — 근거 없음`).toBeTruthy();
  expect(p.from, `${k}.from — 출처 없음`).toMatch(/^(https?:\/\/|research\/|user:)/);
};

describe('direction — 결정마다 근거', () => {
  it('색은 근거가 있고 tokens.css 와 같다', () => {
    for (const [k, p] of Object.entries(direction.palette)) {
      filled(p, `palette.${k}`);
      expect(cssVar(k), `tokens.css --${k}`).toBe(p.value.toLowerCase());
    }
  });
  it('글꼴은 tokens.css --display 첫 글꼴과 같다', () => {
    filled(direction.display, 'display');
    expect(cssVar('display')?.split(',')[0].replace(/['"]/g, '').toLowerCase()).toBe(direction.display.value.toLowerCase());
  });
  it('스타일·로고·사진·구조·효과 근거', () => {
    for (const k of ['style', 'overrides', 'logo', 'photos', 'structure', 'shape'] as const) filled(direction[k], k);
    direction.effects.forEach((e, i) => filled(e, `effects.${i}`));
  });
  it('어두운 바탕 금지(유저 지시): 바탕색은 밝다', () => {
    const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
    for (const k of ['paper', 'cream'] as const) expect(lum(direction.palette[k].value)).toBeGreaterThan(0.9);
    expect(lum(direction.palette.yellow.value)).toBeGreaterThan(0.8);
  });
});

it('그림자·그라데이션·알약 모서리를 쓰지 않는다(가이드라인 5)', () => {
  const css = readFileSync(new URL('../styles/site.css', import.meta.url), 'utf8') + tokens;
  expect(css).not.toMatch(/box-shadow:\s*0 \d+px \d{2}px/);
  expect(css).not.toMatch(/linear-gradient/);
  expect(css).not.toMatch(/border-radius:\s*999px/);
});

it('사장님 팔레트 5색 그대로(2026-12-03)', () => {
  expect(Object.fromEntries(['paper', 'yellow', 'cream', 'green', 'ink'].map((k) => [k, cssVar(k)]))).toEqual({ paper: '#ffffff', yellow: '#ffdc40', cream: '#f3f0e6', green: '#245844', ink: '#263238' });
  const css = readFileSync(new URL('../styles/site.css', import.meta.url), 'utf8');
  expect(css).not.toMatch(/var\(--(blue|grey)\)/);
});
