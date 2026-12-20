export const skillsHeader = {
  title: 'Skills',
  description: 'Technologies I use to solve real problems',
};

export interface Skill {
  name: string;
  icon: string;
  /* the logo is black: shown in the text colour instead, so it works in dark mode */
  mono?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

/* each category is one moving strip in the Skills section; add a block here (e.g. 'AI / ML') for a new one.
   After adding a new icon, run "pnpm icons" */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Web Dev',
    skills: [
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
      { name: 'React.js', icon: 'devicon-react-original' },
      { name: 'Next.js', icon: 'devicon-nextjs-plain', mono: true },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain' },
      { name: 'Three.js', icon: 'devicon-threejs-original', mono: true },
      { name: 'Framer Motion', icon: 'devicon-framermotion-original', mono: true },
      { name: 'Vite', icon: 'devicon-vite-plain' },
    ],
  },
  {
    title: 'App Dev',
    skills: [
      { name: 'Tauri', icon: 'devicon-tauri-plain' },
      { name: 'Rust', icon: 'devicon-rust-original', mono: true },
      { name: 'React Native', icon: 'devicon-reactnative-original' },
      { name: 'Android', icon: 'devicon-android-plain' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'MySQL', icon: 'devicon-mysql-original' },
      { name: 'SQLite', icon: 'devicon-sqlite-plain' },
      { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain' },
      { name: 'Prisma', icon: 'devicon-prisma-original', mono: true },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'C', icon: 'devicon-c-original' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original', mono: true },
      { name: 'VS Code', icon: 'devicon-vscode-plain' },
      { name: 'npm', icon: 'devicon-npm-original-wordmark' },
      { name: 'pnpm', icon: 'devicon-pnpm-plain' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Vercel', icon: 'devicon-vercel-original', mono: true },
      { name: 'Figma', icon: 'devicon-figma-plain' },
      { name: 'ESLint', icon: 'devicon-eslint-plain' },
      { name: 'Markdown', icon: 'devicon-markdown-original', mono: true },
    ],
  },
];

/* looks a technology up by its name in the Skills list, so its icon is defined only once */
export const findSkill = (name: string) =>
  skillCategories.flatMap((category) => category.skills).find((skill) => skill.name === name);
