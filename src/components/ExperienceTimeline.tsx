import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceTimeline() {
  const { language, t } = useLanguage();
  const timelineRef = useRef<HTMLOListElement>(null);
  const entries = [
    { date: t.resume.education.date, title: t.resume.education.title, description: t.resume.education.institution },
    { date: t.resume.internship.date, title: t.resume.internship.title, description: t.resume.internship.description },
    { date: t.resume.projects.date, title: t.resume.projects.title, description: t.resume.projects.description },
  ];

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const items = Array.from(timeline.querySelectorAll<HTMLElement>('.timeline-item'));
      items.forEach((item, index) => {
        const node = item.querySelector('.timeline-node');
        const copy = item.querySelector('.timeline-copy');
        const nextItem = items[index + 1];
        const incoming = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 78%',
            end: 'top 65%',
            scrub: true,
          },
        });
        incoming.fromTo(node,
          { backgroundColor: '#383838', boxShadow: '0 0 0px rgba(255, 255, 255, 0)' },
          { backgroundColor: '#ffffff', boxShadow: '0 0 16px rgba(255, 255, 255, 0.5)', ease: 'none' },
          0,
        );
        incoming.fromTo(copy,
          { opacity: 0.45, x: 8 },
          { opacity: 1, x: 0, ease: 'none' },
          0,
        );

        if (nextItem) {
          // Each segment reaches the next node as it becomes fully illuminated.
          gsap.fromTo(item.querySelector('.timeline-connection-fill'),
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top 70%',
                endTrigger: nextItem,
                end: 'top 70%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    }, timeline);

    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(timeline);
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, [language]);

  return (
    <ol ref={timelineRef} className="timeline">
      {entries.map((entry, index) => (
        <li className="timeline-item" key={index}>
          {index < entries.length - 1 && (
            <span className="timeline-connection" aria-hidden="true">
              <span className="timeline-connection-fill" />
            </span>
          )}
          <span className="timeline-node" aria-hidden="true" />
          <div className="timeline-copy">
            <span className="timeline-date">{entry.date}</span>
            <h4>{entry.title}</h4>
            <p>{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
