const DEVICON_CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

type TechStackIconConfig = {
  src: string;
  className?: string;
};

export const TECH_STACK_ICONS: Record<string, TechStackIconConfig> = {
  JavaScript: {
    src: `${DEVICON_CDN}/javascript/javascript-original.svg`,
  },
  TypeScript: {
    src: `${DEVICON_CDN}/typescript/typescript-original.svg`,
  },
  React: {
    src: `${DEVICON_CDN}/react/react-original.svg`,
  },
  "Next.js": {
    src: `${DEVICON_CDN}/nextjs/nextjs-original.svg`,
  },
  HTML5: {
    src: `${DEVICON_CDN}/html5/html5-original.svg`,
  },
  CSS3: {
    src: `${DEVICON_CDN}/css3/css3-original.svg`,
  },
  Redux: {
    src: `${DEVICON_CDN}/redux/redux-original.svg`,
  },
  "React Native": {
    src: `${DEVICON_CDN}/reactnative/reactnative-original.svg`,
  },
  Storybook: {
    src: `${DEVICON_CDN}/storybook/storybook-original.svg`,
  },
  "Node.js": {
    src: `${DEVICON_CDN}/nodejs/nodejs-original.svg`,
  },
  Java: {
    src: `${DEVICON_CDN}/java/java-original.svg`,
  },
  PostgreSQL: {
    src: `${DEVICON_CDN}/postgresql/postgresql-original.svg`,
  },
  MongoDB: {
    src: `${DEVICON_CDN}/mongodb/mongodb-original.svg`,
  },
  Fastify: {
    src: `${DEVICON_CDN}/fastify/fastify-original.svg`,
    className: "brightness-0 invert",
  },
  Git: {
    src: `${DEVICON_CDN}/git/git-original.svg`,
  },
};

export function getTechStackIcon(
  name: string,
): TechStackIconConfig | undefined {
  return TECH_STACK_ICONS[name];
}
