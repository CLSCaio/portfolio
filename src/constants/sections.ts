import type { Locale } from "@/types/locale";

export const SECTION_IDS = {
  home: "inicio",
  about: "sobre",
  experience: "experiencia",
  projects: "projetos",
  courses: "cursos",
  contact: "contato",
} as const;

export const RESUME_PATHS = {
  "pt-BR": "/cv/curriculo-caio-sousa-pt-br.pdf",
  "en-US": "/cv/curriculo-caio-sousa-en.pdf",
} as const satisfies Record<Locale, string>;

export function getResumePath(locale: Locale): string {
  return RESUME_PATHS[locale];
}

export const EXTERNAL_LINKS = {
  linkedin: "https://linkedin.com/in/caio-sousa-8a0b1a222",
  github: "https://github.com/CLSCaio",
  email: "mailto:caiol.sousadw@gmail.com",
  whatsapp: "https://wa.me/5511955822375",
} as const;
