import { useEffect, useState } from 'react';

// 일반 주소: /students, /itineraries/teachers, /students#exchange(페이지 안 위치).
// 예전 해시 주소(#/students)로 들어오면 같은 일반 주소로 바꿔 준다.
export type Route = { page: string; parts: string[]; anchor: string };

export function parse(path = location.pathname, hash = location.hash): Route {
  const [page = '', ...parts] = path.split('/').filter(Boolean);
  return { page: page || 'home', parts, anchor: hash.replace(/^#/, '') };
}

/** '#/students#exchange' → '/students#exchange' (예전 링크 호환) */
export function fromLegacyHash(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const [p, a] = hash.slice(2).split('#');
  return '/' + p + (a ? `#${a}` : '');
}

export function go(href: string) {
  history.pushState(null, '', href);
  dispatchEvent(new Event('route'));
}

export function useRoute() {
  const [r, setR] = useState(() => {
    const legacy = fromLegacyHash(location.hash);
    if (legacy) history.replaceState(null, '', legacy);
    return parse();
  });
  useEffect(() => {
    const on = () => setR(parse());
    // 사이트 안 링크는 새로고침 없이 이동
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return; // 같은 페이지 안 이동은 브라우저에 맡김
      e.preventDefault();
      go(url.pathname + url.hash);
    };
    addEventListener('popstate', on);
    addEventListener('route', on);
    document.addEventListener('click', click);
    return () => { removeEventListener('popstate', on); removeEventListener('route', on); document.removeEventListener('click', click); };
  }, []);
  return r;
}
