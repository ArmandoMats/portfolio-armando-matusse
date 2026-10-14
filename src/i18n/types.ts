export type Language = 'pt' | 'en';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    resume: string;
    projects: string;
    skills: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    description: string;
  };
  resume: {
    eyebrow: string;
    title: string;
    education: {
      date: string;
      title: string;
      institution: string;
    };
    internship: {
      date: string;
      title: string;
      description: string;
    };
    projects: {
      date: string;
      title: string;
      description: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    visitAria: string;
    visitSite: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    devBlock: {
      title: string;
      languagesLabel: string;
      languagesValue: string;
      webMobileLabel: string;
      frameworksLabel: string;
      devopsLabel: string;
    };
    seBlock: {
      title: string;
      uiuxLabel: string;
      uiuxValue: string;
      requirements: string;
      softwareDesign: string;
      architecture: string;
      bestPractices: string;
    };
    dataBlock: {
      title: string;
      dbmsLabel: string;
      dbmsValue: string;
      erModel: string;
      normalization: string;
      sqlQueries: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sendButton: string;
  };
  footer: {
    rights: string;
  };
  warp: {
    singularity: string;
    warping: string;
    destination: string;
    emerging: string;
  };
}
