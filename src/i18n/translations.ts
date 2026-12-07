import type { Language, Translations } from './types';

export const translations: Record<Language, Translations> = {
  pt: {
    meta: {
      title: 'Armando Matusse | Engenheiro de Software',
      description: 'Estudante finalista de Engenharia Informática com +3 anos de experiência a criar soluções digitais funcionais, escaláveis e bem desenhadas.',
    },
    nav: {
      home: 'Início',
      resume: 'Resumo',
      projects: 'Projetos',
      skills: 'Competências',
      contact: 'Contacto',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      switchLanguage: 'Mudar idioma',
    },
    hero: {
      eyebrow: 'Portfólio / 2026',
      name: 'Armando Matusse',
      role: 'Engenheiro de Software',
      description: 'Estudante finalista de Engenharia Informática com +3 anos de experiência a criar soluções digitais funcionais, escaláveis e bem desenhadas.',
    },
    resume: {
      eyebrow: 'Experiência',
      title: 'Resumo',
      education: {
        date: '2023 – 2026',
        title: 'Licenciatura em Engenharia Informática',
        institution: 'ISCTEM — 4.º Ano, 1.º Semestre',
      },
      internship: {
        date: 'Em Curso',
        title: 'Estágio Profissional',
        description: 'CBE — desenvolvimento de software (Full-Stack) e suporte técnico',
      },
      projects: {
        date: 'Contínuo',
        title: 'Projectos Pessoais e em Grupo',
        description: 'Web & Mobile, UI/UX, Backend e Frontend',
      },
    },
    projects: {
      eyebrow: 'Trabalhos',
      title: 'Projectos',
      visitAria: 'Visitar site de',
      visitSite: 'Visitar website',
    },
    skills: {
      eyebrow: 'Domínios',
      title: 'Competências',
      devBlock: {
        title: 'Programação & Desenvolvimento',
        languagesLabel: 'Linguagens:',
        languagesValue: 'Java, JavaScript, TypeScript, Dart, Kotlin, Swift (em processo de aprendizagem)',
        webMobileLabel: 'Web & Mobile:',
        frameworksLabel: 'Frameworks:',
        devopsLabel: 'DevOps & Ferramentas:',
      },
      seBlock: {
        title: 'Engenharia de Software & UI/UX',
        uiuxLabel: 'UI/UX:',
        uiuxValue: 'Prototipagem & Design de Interfaces (Figma)',
        requirements: 'Análise e levantamento de requisitos',
        softwareDesign: 'Design de Software & POO',
        architecture: 'Arquitetura básica de sistemas',
        bestPractices: 'Boas práticas de desenvolvimento',
      },
      dataBlock: {
        title: 'Bases & Engenharia de Dados',
        dbmsLabel: 'SGBDs:',
        dbmsValue: 'Oracle, MySQL, PostgreSQL',
        erModel: 'Modelagem MER',
        normalization: 'Normalização',
        sqlQueries: 'Consultas SQL',
      },
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Vamos conversar?',
      namePlaceholder: 'Nome',
      emailPlaceholder: 'E-mail',
      messagePlaceholder: 'Mensagem',
      sendButton: 'Enviar',
    },
    footer: {
      rights: '© 2026 Armando Matusse. Todos os direitos reservados.',
    },
  },

  en: {
    meta: {
      title: 'Armando Matusse | Software Engineer',
      description: 'Final-year Computer Engineering student with 3+ years of experience building functional, scalable, and well-designed digital solutions.',
    },
    nav: {
      home: 'Home',
      resume: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLanguage: 'Switch language',
    },
    hero: {
      eyebrow: 'Portfolio / 2026',
      name: 'Armando Matusse',
      role: 'Software Engineer',
      description: 'Final-year Computer Engineering student with 3+ years of experience building functional, scalable, and well-designed digital solutions.',
    },
    resume: {
      eyebrow: 'Experience',
      title: 'Summary',
      education: {
        date: '2023 – 2026',
        title: 'BSc in Computer Engineering',
        institution: 'ISCTEM — 4th Year, 1st Semester',
      },
      internship: {
        date: 'Present',
        title: 'Professional Internship',
        description: 'CBE — software development (Full-Stack) and technical support',
      },
      projects: {
        date: 'Ongoing',
        title: 'Personal & Team Projects',
        description: 'Web & Mobile, UI/UX, Backend and Frontend',
      },
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Projects',
      visitAria: 'Visit website of',
      visitSite: 'Visit website',
    },
    skills: {
      eyebrow: 'Domains',
      title: 'Skills & Expertise',
      devBlock: {
        title: 'Programming & Development',
        languagesLabel: 'Languages:',
        languagesValue: 'Java, JavaScript, TypeScript, Dart, Kotlin, Swift (currently learning)',
        webMobileLabel: 'Web & Mobile:',
        frameworksLabel: 'Frameworks:',
        devopsLabel: 'DevOps & Tools:',
      },
      seBlock: {
        title: 'Software Engineering & UI/UX',
        uiuxLabel: 'UI/UX:',
        uiuxValue: 'Prototyping & Interface Design (Figma)',
        requirements: 'Requirements analysis and gathering',
        softwareDesign: 'Software Design & OOP',
        architecture: 'System architecture fundamentals',
        bestPractices: 'Clean code & development best practices',
      },
      dataBlock: {
        title: 'Databases & Data Engineering',
        dbmsLabel: 'DBMS:',
        dbmsValue: 'Oracle, MySQL, PostgreSQL',
        erModel: 'ER Modeling (Entity-Relationship)',
        normalization: 'Database Normalization',
        sqlQueries: 'SQL Queries & Optimization',
      },
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's connect?",
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      sendButton: 'Send',
    },
    footer: {
      rights: '© 2026 Armando Matusse. All rights reserved.',
    },
  },
};
