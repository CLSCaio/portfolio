export type Locale = "pt-BR" | "en-US";

export type SkillCategory = {
  name: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  context?: string;
  highlights: string[];
  technologies: string;
  groupId?: string;
  groupLabel?: string;
  groupPeriod?: string;
  badge?: string;
};

export type StatItem = {
  label: string;
  value?: string;
  source?: "companies" | "projects";
};

export type TechStackItem = {
  name: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  imageAlt: string;
  githubUrl?: string;
  deployUrl?: string;
};

export type EducationItem = {
  title: string;
  institution: string;
  duration?: string;
  status: string;
};

export type NavItem = {
  id: string;
  label: string;
};

export type PortfolioTexts = {
  meta: {
    title: string;
    description: string;
  };
  common: {
    language: string;
    switchToPortuguese: string;
    switchToEnglish: string;
  };
  nav: {
    brand: string;
    downloadResume: string;
    items: NavItem[];
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    description: string;
    ctaProjects: string;
    ctaResume: string;
    social: {
      linkedin: string;
      github: string;
      email: string;
      whatsapp: string;
    };
  };
  about: {
    title: string;
    titleHighlight: string;
    paragraphs: string[];
    stats: StatItem[];
    techStackTitle: string;
    techStack: TechStackItem[];
  };
  skills: {
    title: string;
    titleHighlight: string;
    categories: SkillCategory[];
  };
  experience: {
    title: string;
    titleHighlight: string;
    groupNotes?: Record<string, string>;
    items: ExperienceItem[];
  };
  previousExperience: {
    items: ExperienceItem[];
  };
  projects: {
    title: string;
    titleHighlight: string;
    viewProject: string;
    viewCode: string;
    empty: string;
    items: ProjectItem[];
  };
  education: {
    title: string;
    titleHighlight: string;
    items: EducationItem[];
  };
  contact: {
    title: string;
    description: string;
    phone: string;
    phoneValue: string;
    email: string;
    emailValue: string;
    linkedin: string;
    linkedinValue: string;
    github: string;
    githubValue: string;
    whatsapp: string;
    resume: string;
    sendMessage: string;
  };
  footer: {
    rights: string;
  };
};
