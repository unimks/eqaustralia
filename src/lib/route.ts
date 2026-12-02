import { useEffect, useState } from 'react';

// 해시 주소: #/students, #/itineraries/teachers, #/students#exchange(페이지 안 위치)
export type Route = { page: string; parts: string[]; anchor: string };
export function parse(h = location.hash): Route {
  const raw = h.replace(/^#\/?/, '');
  const [path, anchor = ''] = raw.split('#');
  const [page = '', ...parts] = path.split('/').filter(Boolean);
  return { page: page || 'home', parts, anchor };
}
export function useRoute() {
  const [r, setR] = useState(parse);
  useEffect(() => {
    const on = () => setR(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}
