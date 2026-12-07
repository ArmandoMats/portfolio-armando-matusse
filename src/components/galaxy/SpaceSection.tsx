import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SpaceSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  marker?: string;
}

export function SpaceSection({ id, className = '', children, marker }: SpaceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 64 },
        {
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: id === 'inicio' ? 'top bottom' : 'top 85%',
            end: id === 'inicio' ? 'top top' : 'top 35%',
            scrub: 0.6,
          },
        }
      );

      // Marcador de jornada aparece suavemente
      const markerEl = section.querySelector('.journey-marker');
      if (markerEl) {
        gsap.fromTo(
          markerEl,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              end: 'top 30%',
              scrub: 0.6,
            },
          }
        );
      }
    }, section);

    return () => media.revert();
  }, [id]);

  return (
    <section ref={sectionRef} id={id} className={`space-section ${className}`}>
      {marker && (
        <div className="journey-marker">
          <span className="marker-line" />
          <span className="marker-text">{marker}</span>
        </div>
      )}
      <div ref={contentRef} className="space-content">
        {children}
      </div>
    </section>
  );
}
