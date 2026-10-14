import { useLayoutEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { getProjects } from './data/projects';
import { GalaxyBackground, SpaceSection, BlackHoleTransition } from './components/galaxy';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLanguage } from './i18n';
import './App.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const {
    language,
    t,
    isWarping,
    completeSingularity,
    completeWarp,
  } = useLanguage();

  const projects = useMemo(() => getProjects(language), [language]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleSingularity = useCallback(() => {
    setMenuOpen(false);
    setActiveProject(0);
    completeSingularity();
  }, [completeSingularity]);

  const handleWarpComplete = useCallback(() => {
    completeWarp();
    // Refresh ScrollTrigger to ensure proper pin and horizontal track calculations
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [completeWarp]);

  // Carrossel horizontal de projetos — pin + scroll horizontal
  useLayoutEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track) return;

    let tween: gsap.core.Tween | null = null;
    let trigger: ScrollTrigger | null = null;
    let isReady = false;

    const getTotalScroll = () => track.scrollWidth - carousel.offsetWidth;

    const setupCarousel = () => {
      if (isReady) return;
      const totalScroll = getTotalScroll();
      if (totalScroll <= 0) return;

      isReady = true;
      gsap.set(track, { x: 0 });

      tween = gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
      });

      trigger = ScrollTrigger.create({
        trigger: carousel,
        start: 'top top',
        end: () => `+=${getTotalScroll()}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        animation: tween,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onUpdate: (self) => {
          const index = Math.min(
            projects.length - 1,
            Math.round(self.progress * (projects.length - 1))
          );
          setActiveProject(index);
        },
      });
    };

    const images = Array.from(carousel.querySelectorAll('img'));
    const totalImages = images.length;
    let loadedCount = 0;

    const onImageReady = () => {
      loadedCount += 1;
      if (loadedCount >= totalImages) {
        requestAnimationFrame(() => {
          setupCarousel();
          ScrollTrigger.refresh();
        });
      }
    };

    if (totalImages === 0) {
      setupCarousel();
    } else {
      images.forEach((img) => {
        if (img.complete) {
          onImageReady();
        } else {
          img.addEventListener('load', onImageReady);
          img.addEventListener('error', onImageReady);
        }
      });
    }

    const onResize = () => {
      if (!isReady) setupCarousel();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      images.forEach((img) => {
        img.removeEventListener('load', onImageReady);
        img.removeEventListener('error', onImageReady);
      });
      window.removeEventListener('resize', onResize);
      trigger?.kill();
      tween?.kill();
    };
  }, [projects.length]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const pinSpacer = element.closest('.pin-spacer') as HTMLElement | null;
      if (pinSpacer) {
        pinSpacer.scrollIntoView({ behavior: 'smooth' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMockPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMockClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const start = pointerStartRef.current;
    if (!start) return;

    const moved =
      Math.abs(e.clientX - start.x) > 5 || Math.abs(e.clientY - start.y) > 5;

    pointerStartRef.current = null;

    if (moved) {
      e.preventDefault();
    }
  };

  const currentProject = projects[activeProject] || projects[0];

  return (
    <div className="portfolio-container">
      <GalaxyBackground />

      <BlackHoleTransition
        active={isWarping}
        onSingularity={handleSingularity}
        onComplete={handleWarpComplete}
      />

      <div className={`site-content-wrapper ${isWarping ? 'is-warping' : ''}`}>
        {/* Navegação minimalista */}
        <header className="minimal-header">
          <nav className="minimal-nav">
            <a href="#inicio" className="nav-logo" onClick={(e) => handleScroll(e, 'inicio')}>
              AM
            </a>

            <div className={`minimal-menu ${menuOpen ? 'active' : ''}`}>
              <a href="#inicio" onClick={(e) => handleScroll(e, 'inicio')}>{t.nav.home}</a>
              <a href="#resumo" onClick={(e) => handleScroll(e, 'resumo')}>{t.nav.resume}</a>
              <a href="#portfolio" onClick={(e) => handleScroll(e, 'portfolio')}>{t.nav.projects}</a>
              <a href="#skills" onClick={(e) => handleScroll(e, 'skills')}>{t.nav.skills}</a>
              <a href="#contactar" onClick={(e) => handleScroll(e, 'contactar')}>{t.nav.contact}</a>
            </div>

            <div className="nav-actions">
              <LanguageSwitcher />

              <button
                className="minimal-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              >
                <span className={menuOpen ? 'icon-close' : 'icon-burger'}></span>
              </button>
            </div>
          </nav>
        </header>

        <main className="galaxy-journey">
          {/* HERO */}
          <SpaceSection id="inicio" className="hero-space">
            <div className="center-stage">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="hero-name">{t.hero.name}</h1>
              <h2 className="hero-role">{t.hero.role}</h2>
              <p className="hero-description">
                {t.hero.description}
              </p>
            </div>
          </SpaceSection>

          {/* RESUMO */}
          <SpaceSection id="resumo" className="resume-space">
            <div className="center-stage narrow">
              <p className="eyebrow">{t.resume.eyebrow}</p>
              <h3 className="section-title">{t.resume.title}</h3>

              <div className="timeline">
                <div className="timeline-item">
                  <span className="timeline-date">{t.resume.education.date}</span>
                  <h4>{t.resume.education.title}</h4>
                  <p>{t.resume.education.institution}</p>
                </div>
                <div className="timeline-item">
                  <span className="timeline-date">{t.resume.internship.date}</span>
                  <h4>{t.resume.internship.title}</h4>
                  <p>{t.resume.internship.description}</p>
                </div>
                <div className="timeline-item">
                  <span className="timeline-date">{t.resume.projects.date}</span>
                  <h4>{t.resume.projects.title}</h4>
                  <p>{t.resume.projects.description}</p>
                </div>
              </div>
            </div>
          </SpaceSection>

          {/* PROJETOS — carrossel horizontal de MacBooks */}
          <section id="portfolio" className="portfolio-space" ref={carouselRef}>
            <div className="portfolio-carousel-inner">
              <div className="portfolio-carousel-header">
                <p className="eyebrow">{t.projects.eyebrow}</p>
                <h3 className="section-title">{t.projects.title}</h3>
              </div>
              <div className="portfolio-carousel-viewport">
                <div className="carousel-track" ref={trackRef}>
                  {projects.map((project, index) => (
                    <div
                      key={project.id}
                      className={`macbook-card ${index === activeProject ? 'active' : ''}`}
                    >
                      <a
                        href={project.visitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="macbook-link"
                        aria-label={`${t.projects.visitAria} ${project.name}`}
                        onPointerDown={handleMockPointerDown}
                        onClick={handleMockClick}
                      >
                        <div className="macbook-frame">
                          <div className="macbook-camera"></div>
                          <div className="macbook-screen">
                            <img src={project.image} alt={project.name} />
                          </div>
                        </div>
                        <div className="macbook-base">
                          <div className="macbook-hinge"></div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-detail">
                <span className="project-counter">
                  {String(activeProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <h4>{currentProject.name}</h4>
                <p>{currentProject.description}</p>
                <div className="tech-row">
                  {currentProject.technologies.slice(0, 6).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <SpaceSection id="skills" className="skills-space">
            <div className="center-stage">
              <p className="eyebrow">{t.skills.eyebrow}</p>
              <h3 className="section-title">{t.skills.title}</h3>

              <div className="skills-list detailed">
                <div className="skill-block">
                  <h4>{t.skills.devBlock.title}</h4>
                  <ul>
                    <li><strong>{t.skills.devBlock.languagesLabel}</strong> {t.skills.devBlock.languagesValue}</li>
                    <li><strong>{t.skills.devBlock.webMobileLabel}</strong> HTML, CSS, Android (Kotlin), Flutter</li>
                    <li><strong>{t.skills.devBlock.frameworksLabel}</strong> Spring Boot, Flutter, Express.js, React, Angular</li>
                    <li><strong>{t.skills.devBlock.devopsLabel}</strong> Docker, Figma</li>
                  </ul>
                </div>
                <div className="skill-block">
                  <h4>{t.skills.seBlock.title}</h4>
                  <ul>
                    <li><strong>{t.skills.seBlock.uiuxLabel}</strong> {t.skills.seBlock.uiuxValue}</li>
                    <li>{t.skills.seBlock.requirements}</li>
                    <li>{t.skills.seBlock.softwareDesign}</li>
                    <li>{t.skills.seBlock.architecture}</li>
                    <li>{t.skills.seBlock.bestPractices}</li>
                  </ul>
                </div>
                <div className="skill-block">
                  <h4>{t.skills.dataBlock.title}</h4>
                  <ul>
                    <li><strong>{t.skills.dataBlock.dbmsLabel}</strong> {t.skills.dataBlock.dbmsValue}</li>
                    <li>{t.skills.dataBlock.erModel}</li>
                    <li>{t.skills.dataBlock.normalization}</li>
                    <li>{t.skills.dataBlock.sqlQueries}</li>
                  </ul>
                </div>
              </div>
            </div>
          </SpaceSection>

          {/* CONTACTO */}
          <SpaceSection id="contactar" className="contact-space">
            <div className="center-stage narrow">
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h3 className="section-title">{t.contact.title}</h3>

              <div className="contact-info">
                <a href="tel:+258858425262" className="contact-link">
                  <Phone size={18} /> +258 85 842 5262
                </a>
                <a href="tel:+258875999816" className="contact-link">
                  <Phone size={18} /> +258 87 599 9816
                </a>
                <a href="mailto:armandomatusse4002@gmail.com" className="contact-link">
                  <Mail size={18} /> armandomatusse4002@gmail.com
                </a>
              </div>

              <form className="contact-form" action="https://formspree.io/f/mgooqokp" method="post">
                <input type="text" name="nome" placeholder={t.contact.namePlaceholder} required />
                <input type="email" name="email" placeholder={t.contact.emailPlaceholder} required />
                <textarea name="mensagem" rows={4} placeholder={t.contact.messagePlaceholder} required></textarea>
                <button type="submit" className="button-enviar">
                  {t.contact.sendButton} <Send size={16} />
                </button>
              </form>
            </div>
          </SpaceSection>
        </main>

        <footer className="minimal-footer">
          <p>{t.footer.rights}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
