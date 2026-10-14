import lablueImage from '../assets/project_image/lablue.webp';
import sopedirImage from '../assets/project_image/sopedir.webp';
import lesfleurImage from '../assets/project_image/lesfleur.webp';
import auroraImage from '../assets/project_image/aurora.webp';
import treatYourselfImage from '../assets/project_image/treatyourself.webp';
import txayaImage from '../assets/project_image/txaya.webp';
import cbeImage from '../assets/project_image/cbe.webp';
import energyworksImage from '../assets/project_image/energyworks.webp';
import makhowoImage from '../assets/project_image/makhowo.webp';
import utcImage from '../assets/project_image/utc.webp';
import type { Language } from '../i18n/types';

export interface LocalizedProjectData {
  id: string;
  name: string;
  image: string;
  visitUrl: string;
  description: {
    pt: string;
    en: string;
  };
  technologies: string[];
  category?: {
    pt: string;
    en: string;
  };
}

export interface Project {
  id: string;
  name: string;
  image: string;
  visitUrl: string;
  description: string;
  technologies: string[];
  category?: string;
}

export const rawProjects: LocalizedProjectData[] = [
  {
    id: 'cbe',
    name: 'CBE',
    image: cbeImage,
    visitUrl: 'https://cbe.co.mz',
    description: {
      pt: 'Plataforma de recrutamento e seleção desenvolvida para a CBE, otimizando a gestão de candidaturas, publicação de vagas e seleção de talentos.',
      en: 'Recruitment and selection platform developed for CBE, streamlining candidate management, job postings, and talent acquisition.',
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    category: {
      pt: 'Plataforma de Recrutamento',
      en: 'Recruitment Platform',
    },
  },
  {
    id: 'energyworks',
    name: 'Energy Works',
    image: energyworksImage,
    visitUrl: 'https://energyworks.co.mz',
    description: {
      pt: 'Plataforma web para a Energy Works Lda, empresa moçambicana atuante no mercado desde 2014, especializada em serviços de gestão de qualidade, ambiente e segurança.',
      en: 'Web platform for Energy Works Lda, an established Mozambican company since 2014, specializing in quality, environment, and occupational safety management services.',
    },
    technologies: ['React', 'TypeScript', 'Figma', 'UI/UX'],
    category: {
      pt: 'Energia & Soluções Tecnológicas',
      en: 'Energy & Tech Solutions',
    },
  },
  {
    id: 'utc',
    name: 'UTC - Uinge Training Center',
    image: utcImage,
    visitUrl: 'https://utc.co.mz',
    description: {
      pt: 'Plataforma de formação e capacitação para o Uinge Training Center, oferecendo aprendizagem presencial, online e híbrida para transformar conhecimento em impacto real.',
      en: 'Training and capacity-building platform for Uinge Training Center, offering in-person, online, and hybrid learning to turn knowledge into real-world impact.',
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    category: {
      pt: 'Educação & Treinamento',
      en: 'Education & Training',
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    image: auroraImage,
    visitUrl: 'https://aurora.wearearche.com/',
    description: {
      pt: 'Aurora centraliza alunos, matrículas, notas, propinas, documentos e comunicação numa única plataforma segura e intuitiva.',
      en: 'Aurora centralizes students, enrollments, grades, tuition fees, documents, and communication in a single secure and intuitive platform.',
    },
    technologies: ['React', 'TypeScript', 'Java Spring Boot', 'PostgreSQL', 'REST API', 'Dart', 'Flutter'],
    category: {
      pt: 'Plataforma de Gestão',
      en: 'Management Platform',
    },
  },
  {
    id: 'sopedir',
    name: 'So Pedir',
    image: sopedirImage,
    visitUrl: 'https://sopedir.wearearche.com/',
    description: {
      pt: 'Plataforma corporativa moderna com foco na otimização de processos e identidade visual marcante.',
      en: 'Modern corporate platform focused on process optimization and a distinctive visual identity.',
    },
    technologies: ['React', 'TypeScript', 'Java Spring Boot', 'PostgreSQL', 'REST API', 'Dart', 'Flutter', 'Figma', 'UI/UX'],
    category: {
      pt: 'Plataforma Corporativa',
      en: 'Corporate Platform',
    },
  },
  {
    id: 'txaya',
    name: 'Txaya',
    image: txayaImage,
    visitUrl: 'https://txaya.wearearche.com',
    description: {
      pt: 'Plataforma de streaming de música e audio 100% Moçambicana. Onde artistas locais encontram o seu público e os fãs encontram os seus artistas favoritos.',
      en: '100% Mozambican music and audio streaming platform where local artists connect with their audience and fans discover their favorite creators.',
    },
    technologies: ['React', 'TypeScript', 'Java Spring Boot', 'PostgreSQL', 'REST API', 'Dart', 'Flutter', 'Figma', 'UI/UX'],
    category: {
      pt: 'Streaming de Música',
      en: 'Music Streaming',
    },
  },
  {
    id: 'makhowo',
    name: 'Makhowo',
    image: makhowoImage,
    visitUrl: 'https://makhowo.co.mz',
    description: {
      pt: 'Plataforma web inovadora construída com foco em dinamismo, acessibilidade e arquitetura de software escalável.',
      en: 'Innovative web platform built with a focus on dynamism, accessibility, and scalable software architecture.',
    },
    technologies: ['React', 'TypeScript', 'UI/UX'],
    category: {
      pt: 'Plataforma Digital',
      en: 'Digital Platform',
    },
  },
  {
    id: 'lesfleur',
    name: 'Les Fleur',
    image: lesfleurImage,
    visitUrl: 'https://lesfleurmoz.com/',
    description: {
      pt: 'Solução digital premium desenvolvida com design sofisticado e experiência de utilização fluida.',
      en: 'Premium digital solution crafted with sophisticated design and a seamless user experience.',
    },
    technologies: ['React', 'TypeScript', 'Figma', 'UI/UX'],
    category: {
      pt: 'Web Design Premium',
      en: 'Premium Web Design',
    },
  },
  {
    id: 'lablue',
    name: 'La Blue',
    image: lablueImage,
    visitUrl: 'https://lablue258.com/',
    description: {
      pt: 'Solução digital premium desenvolvida com design sofisticado e experiência de utilização fluida.',
      en: 'Premium digital solution crafted with sophisticated design and a seamless user experience.',
    },
    technologies: ['React', 'TypeScript', 'Java Spring Boot', 'PostgreSQL', 'REST API'],
    category: {
      pt: 'Solução Digital',
      en: 'Digital Solution',
    },
  },
  {
    id: 'treat yourself',
    name: 'Treat Yourself',
    image: treatYourselfImage,
    visitUrl: 'https://treatyourself.wearearche.com/',
    description: {
      pt: 'Plataforma de apresentação para a marca de moda Treat YourSelf, combinando um design visual marcante com uma experiência de utilização fluida.',
      en: 'Showcase platform for the Treat YourSelf fashion brand, combining a striking visual design with a fluid user experience.',
    },
    technologies: ['React', 'TypeScript', 'Figma', 'UI/UX'],
    category: {
      pt: 'Plataforma de Moda',
      en: 'Fashion Platform',
    },
  },
];

export function getProjects(lang: Language): Project[] {
  return rawProjects.map((project) => ({
    id: project.id,
    name: project.name,
    image: project.image,
    visitUrl: project.visitUrl,
    technologies: project.technologies,
    description: project.description[lang] || project.description.pt,
    category: project.category ? project.category[lang] || project.category.pt : undefined,
  }));
}

export const projects: Project[] = getProjects('pt');
