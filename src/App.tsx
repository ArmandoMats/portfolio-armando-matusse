import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { getProjects } from './data/projects';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useProjectMotion } from './hooks/useProjectMotion';
import { GalaxyBackground, SpaceSection } from './components/galaxy';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { useLanguage } from './i18n';
import './App.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const { language, t } = useLanguage();

  const projects = useMemo(() => getProjects(language), [language]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsInView, setProjectsInView] = useState(false);
  const portfolioRef = useRef<HTMLElement>(null);
  const scrollTo = useSmoothScroll();
  useProjectMotion(portfolioRef);

  useLayoutEffect(() => {
    const section = portfolioRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: () => `top ${(document.querySelector('header')?.offsetHeight ?? 76) + 2}px`,
      end: () => `bottom ${(document.querySelector('header')?.offsetHeight ?? 76) + 2}px`,
      onToggle: (self) => setProjectsInView(self.isActive),
    });

    return () => trigger.kill();
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) scrollTo(element);
  };

  return (
    <div className="portfolio-container">
      <GalaxyBackground />

      <div className="site-content-wrapper">
        {/* Navegação minimalista */}
        <header className={`minimal-header ${projectsInView ? 'on-projects' : ''}`}>
          <nav className="minimal-nav">
            <a href="#inicio" className="nav-logo" onClick={(e) => handleScroll(e, 'inicio')}>
              Armando Matusse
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
              <h3 className="section-title">{t.resume.title}</h3>

              <ExperienceTimeline />
            </div>
          </SpaceSection>

          {/* PROJETOS — galeria editorial */}
          <section
            id="portfolio"
            className="portfolio-space"
            ref={portfolioRef}
            aria-labelledby="portfolio-title"
          >
            <div className="portfolio-heading">
              <h3 id="portfolio-title">{t.projects.title}<sup>({String(projects.length).padStart(2, '0')})</sup></h3>
            </div>

            <div className="projects-gallery">
              {projects.map((project, index) => (
                <article key={project.id} className="project-card">
                  <a
                    href={project.visitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`${t.projects.visitAria} ${project.name}`}
                  >
                    <div className="project-image">
                      <div className="project-image-motion">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          decoding="async"
                          width="1600"
                          height="1000"
                        />
                      </div>
                    </div>
                    <div className="project-caption">
                      <h4>{project.name}</h4>
                      <span className="project-indicator" aria-hidden="true">
                        <ArrowUpRight size={16} strokeWidth={1.5} />
                      </span>
                    </div>
                  </a>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-technologies" aria-label={language === 'pt' ? 'Tecnologias' : 'Technologies'}>
                    {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <SpaceSection id="skills" className="skills-space">
            <div className="center-stage">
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
