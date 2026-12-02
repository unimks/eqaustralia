import { useEffect } from 'react';

// .rv 요소가 화면에 들어오면 .in 을 붙여 살짝 올라오며 나타남. 새로 그려진 요소도 잡는다.
export function useReveal(key: string) {
  useEffect(() => {
    const els = () => document.querySelectorAll<HTMLElement>('.rv:not(.in)');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els().forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    const scan = () => els().forEach((e) => io.observe(e));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [key]);
}
