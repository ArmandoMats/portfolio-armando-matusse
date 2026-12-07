import { useCallback, useLayoutEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useLayoutEffect(() => {
    // Native touch scrolling is preserved; wheel inertia is desktop-only.
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.8, syncTouch: false });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
    return () => media.revert();
  }, []);

  const scrollTo = useCallback((target: HTMLElement | number, immediate = false) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const destination = typeof target === 'number'
      ? target
      : target.getBoundingClientRect().top + window.scrollY - (document.querySelector('header')?.offsetHeight ?? 76);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(destination, {
        immediate,
        force: immediate,
      });
    } else {
      window.scrollTo({ top: destination, behavior: immediate || reduced ? 'instant' : 'smooth' });
    }
  }, []);

  return scrollTo;
}
