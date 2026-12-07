import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useProjectMotion(sectionRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add({
      desktop: '(min-width: 769px)',
      mobile: '(max-width: 768px)',
      reduced: '(prefers-reduced-motion: reduce)',
    }, (context) => {
      if (context.conditions?.reduced) return;
      const desktop = context.conditions?.desktop;

      // A white surface opens over the space scene without pinning the gallery.
      gsap.fromTo(section,
        { '--gallery-inset': desktop ? '5%' : '2%', '--gallery-radius': desktop ? '64px' : '28px' },
        {
          '--gallery-inset': '0%', '--gallery-radius': '0px', ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 12%', scrub: true },
        },
      );

      const previousSection = section.previousElementSibling;
      if (previousSection) {
        gsap.to(previousSection, {
          opacity: 0.2, y: desktop ? -70 : -25, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 12%', scrub: true },
        });
      }

      gsap.fromTo(section.querySelector('.portfolio-heading'),
        { y: desktop ? 60 : 24 },
        { y: 0, ease: 'none', scrollTrigger: {
          trigger: section, start: 'top 90%', end: 'top 15%', scrub: true,
        } },
      );

      section.querySelectorAll<HTMLElement>('.project-card').forEach((card, index) => {
        gsap.fromTo(card,
          { y: desktop ? [48, 96, 32, 80, 56][index % 5] : 20 },
          { y: 0, ease: 'none', scrollTrigger: {
            trigger: card, start: 'top bottom', end: 'top 55%', scrub: true,
          } },
        );

        if (desktop) {
          gsap.fromTo(card.querySelector('.project-image-motion'),
            { yPercent: 0 },
            { yPercent: -7, ease: 'none', scrollTrigger: {
              trigger: card, start: 'top bottom', end: 'bottom top', scrub: true,
            } },
          );
        }
      });
    });

    // Translations, fonts and responsive layout changes can alter section heights.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(section);
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, [sectionRef]);
}
