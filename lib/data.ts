export interface FeatureFlags {
  loading: boolean;
  navbar: boolean;
  footer: boolean;
  themeWidget: boolean;
}

export const featureFlags: FeatureFlags = {
  loading: true,
  navbar: true,
  footer: true,
  themeWidget: true,
};




export interface LoadingConfig {
  name: string;
  role: string;
}

export const loadingConfig: LoadingConfig = {
  name: "MUDDASAR",
  role: "SOFTWARE ENGINEER"
};




export interface NavItem {
  name: string;
  id: string;
  icon: string;
}

export const navItems: NavItem[] = [
  { name: 'Home', id: 'home', icon: 'fas fa-home' },
  { name: 'About', id: 'about', icon: 'fas fa-user' },
  { name: 'Skills', id: 'skills', icon: 'fas fa-code' },
  { name: 'Services', id: 'services', icon: 'fas fa-briefcase' },
  { name: 'Experience', id: 'experience', icon: 'fas fa-road' },
  { name: 'Projects', id: 'projects', icon: 'fas fa-rocket' },
  { name: 'Contact', id: 'contact', icon: 'fas fa-envelope' },
];




export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/muddasar-ali-ghafoor', icon: 'fab fa-linkedin-in' },
  { name: 'GitHub', url: 'https://github.com/MuddasarGhafoor', icon: 'fab fa-github' },
  { name: 'Instagram', url: 'https://www.instagram.com/muddasaralighafoor', icon: 'fab fa-instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61574487827038', icon: 'fab fa-facebook' },
];




export interface CVConfig {
  filePath: string;
  fileName: string;
  buttonText: string;
  openInNewTab: boolean;
}

export const cvConfig: CVConfig = {
  filePath: '/Muddasar Ali Ghafoor.pdf',
  fileName: 'Muddasar_Ali_Ghafoor_CV.pdf',
  buttonText: 'DOWNLOAD CV',
  openInNewTab: true
};




export interface HomeContent {
  titles: string[];
  quote: string;
  iquote: string;
  quoteAccent: string;
  quotelast: string;
  openToWorkText: string;
  openToWorkAction: string;
  projectsButtonText: string;
  sinceYear: string;
}

export const homeContent: HomeContent = {
  titles: ['WEB DEVELOPER', 'FULL-STACK DEVELOPER', 'APP DEVELOPER'],
  quote: "I don't just write code.",
  iquote: "I create",
  quoteAccent: "experiences",
  quotelast: "that leave marks.",
  openToWorkText: 'Open to work',
  openToWorkAction: "Let's talk",
  projectsButtonText: 'VIEW PROJECTS',
  sinceYear: 'SINCE 2024'
};




export interface SectionHeaderData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  variant: 'neon' | 'retro' | 'glassmorphic' | 'brutalist' | 'cosmic' | 'aurora';
}

export const sectionHeaders: SectionHeaderData[] = [
  {
    id: 'about',
    title: 'About Me',
    subtitle: 'WHO I AM',
    description: 'Developer focused on building useful digital products',
    variant: 'neon'
  },
  {
    id: 'skills',
    title: 'Skills',
    subtitle: 'TECHNICAL EXPERTISE',
    description: 'Technologies I use to solve real problems',
    variant: 'retro'
  },
  {
    id: 'services',
    title: 'Services',
    subtitle: 'WHAT I OFFER',
    description: 'From a single page to a full app on web, phone or desktop',
    variant: 'glassmorphic'
  },
  {
    id: 'experience',
    title: 'Journey',
    subtitle: 'EXPERIENCE & EDUCATION',
    description: 'Where I have worked and what I am studying',
    variant: 'brutalist'
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'RECENT WORK',
    description: 'Selected work built for impact and growth',
    variant: 'cosmic'
  },
  {
    id: 'contact',
    title: 'Contact',
    subtitle: 'GET IN TOUCH',
    description: 'Available for collaborations and opportunities',
    variant: 'aurora'
  }
];




export interface Bio {
  asciiArt: string;
  bioParagraphs: string[];
  signatureText: string;
}

export const bioContent: Bio = {
  asciiArt:
    `   
    ███╗   ███╗██╗   ██╗██████╗ ██████╗  █████╗ ███████╗ █████╗ ██████╗ 
    ████╗ ████║██║   ██║██╔══██╗██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔══██╗
    ██╔████╔██║██║   ██║██║  ██║██║  ██║███████║███████╗███████║██████╔╝
    ██║╚██╔╝██║██║   ██║██║  ██║██║  ██║██╔══██║╚════██║██╔══██║██╔══██╗
    ██║ ╚═╝ ██║╚██████╔╝██████╔╝██████╔╝██║  ██║███████║██║  ██║██║  ██║
    ╚═╝     ╚═╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝
    `,
  bioParagraphs: [
    "I'm Muddasar Ali Ghafoor, a full-stack developer focused on building software that is fast, accessible and easy to maintain. I design and develop complete applications, from the user interface to the API and database, using Next.js, React, TypeScript and PostgreSQL, and I also build mobile and desktop apps.",
    "My work spans roles at software companies, freelance client projects and team-based AI development, all alongside my Software Engineering degree at COMSATS University Islamabad, Lahore Campus. I approach every project the same way: understand the problem, plan carefully, write clean code, and keep improving after launch."
  ],
  signatureText: "The ability to infer creates new opportunities..."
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

/* each category is one moving strip in the Skills section; add a block here (e.g. 'AI / ML') for a new one */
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

export interface Service {
  /* also the card's place in the layout: see grid-template-areas in services.css */
  id: 'web' | 'site' | 'mobile' | 'desktop' | 'api' | 'design';
  title: string;
  icon: string;
  description: string;
  /* names from the Skills list */
  tech: string[];
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Apps',
    icon: 'fas fa-layer-group',
    description: 'Full-stack apps with user accounts, dashboards and a database, from the first screen to launch.',
    tech: ['Next.js', 'React.js', 'PostgreSQL'],
  },
  {
    id: 'site',
    title: 'Websites',
    icon: 'fas fa-globe',
    description: 'Fast business sites, portfolios and landing pages that look right on every screen.',
    tech: ['Next.js', 'Tailwind CSS'],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    icon: 'fas fa-mobile-screen',
    description: 'Android apps that are quick, easy to use and work alongside your web app.',
    tech: ['React Native', 'Android'],
  },
  {
    id: 'desktop',
    title: 'Desktop Apps',
    icon: 'fas fa-desktop',
    description: 'Small, fast desktop apps that keep working offline.',
    tech: ['Tauri', 'Rust'],
  },
  {
    id: 'api',
    title: 'API Integration',
    icon: 'fas fa-plug',
    description: 'Third-party services and data connected to your app or dashboard.',
    tech: ['Node.js', 'TypeScript'],
  },
  {
    id: 'design',
    title: 'UI Design',
    icon: 'fas fa-pen-ruler',
    description: 'Clean, easy-to-use screens, planned before any code is written.',
    tech: ['Figma'],
  },
];

export interface JourneyEntry {
  id: string;
  icon: string;
  title: string;
  organization: string;
  campus?: string;
  period: string;
  location: string;
  /* how long it lasted, or the status if it is still going on */
  tag: string;
  current?: boolean;
  description: string;
  points: string[];
}

/* newest first */
export const journey: JourneyEntry[] = [
  {
    id: 'freelance',
    icon: 'fas fa-briefcase',
    title: 'Freelance Full-Stack Developer',
    organization: 'Fiverr',
    period: 'Jan 2026 – Present',
    location: 'Remote',
    tag: 'Open for work',
    current: true,
    description: 'Available on Fiverr for websites and web apps, from a single landing page to a full product.',
    points: [
      'Websites, web apps and API integrations',
      'You talk directly to me from the first message to delivery',
      'Responsive pages and code that is easy to maintain',
    ],
  },
  {
    id: 'villaex',
    icon: 'fas fa-code',
    title: 'Web Developer Intern',
    organization: 'Villaex Technologies',
    period: 'Jan 2026 – May 2026',
    location: 'Lahore, Pakistan',
    tag: '5 months',
    description: 'Built and maintained web apps with the team, and worked on NexaVoxa AI, the company\'s AI platform.',
    points: [
      'Connected third-party services and APIs to the NexaVoxa AI dashboard',
      'Improved how data moves between the front end and the back end',
      'Built responsive, user-friendly pages',
    ],
  },
  {
    id: 'influcard',
    icon: 'fas fa-laptop-code',
    title: 'Associate Web Developer',
    organization: 'inFluCard',
    period: 'Jun 2025 – Dec 2025',
    location: 'Remote',
    tag: '7 months',
    description: 'Worked on a fintech platform, on both the front end and the back end.',
    points: [
      'Built and tested new features across the full stack',
      'Took part in system design discussions',
      'Worked with the team on product structure and workflows',
    ],
  },
  {
    id: 'bsse',
    icon: 'fas fa-graduation-cap',
    title: 'BS Software Engineering',
    organization: 'COMSATS University Islamabad',
    campus: 'Lahore Campus',
    period: '2024 – Present',
    location: 'Lahore, Pakistan',
    tag: 'In progress',
    current: true,
    description: 'Learning how software is designed, built and tested, and using it in academic and team projects.',
    points: [
      'Software design, data structures and algorithms',
      'Databases and web technologies',
      'Full-stack web and software projects',
    ],
  },
];

export interface TechItem {
  icon: string;
  name: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  image: string;
  year: string;
  title: string;
  description: string;
  metrics: Metric[];
  techStack: TechItem[];
  challenge?: string;
  solution?: string;
  longDescription: string;
  github?: string;
  live?: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    image: "/projects/portfolio.png",
    year: "June 2026",
    title: "Personal Portfolio Website",
    description: "A modern developer portfolio to showcase skills, experience, and Projects.",
    metrics: [
      { value: "Portfolio", label: "USAGE" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Website", label: "Category" }
    ],
    techStack: [
      { icon: "devicon-nextjs-plain", name: "Next.js" },
      { icon: "devicon-typescript-plain", name: "TypeScript" },
      { icon: "devicon-tailwindcss-plain", name: "CSS" },
      { icon: "devicon-vercel-original", name: "Vercel" }
    ],
    challenge: "Creating a portfolio that feels unique while maintaining performance and responsiveness.",
    solution: "Developed a modular Next.js architecture with reusable components, custom animations, and responsive layouts.",
    longDescription:
      "This portfolio serves as my professional digital presence, highlighting my projects, skills, education, and experience. The website focuses on performance, maintainability, responsive design, and an engaging user experience."
  },

  {
    id: 2,
    image: "/projects/codeplay.png",
    year: "February 2026",
    title: "CodePlay",
    description: "A web platform showing all my work, including projects, webpages and more.",
    metrics: [
      { value: "All", label: "PROJECTS" },
      { value: "100%", label: "RESPONSIVE" },
      { value: "Website", label: "Category" }
    ],
    techStack: [
      { icon: "devicon-nextjs-plain", name: "Next.js" },
      { icon: "devicon-typescript-plain", name: "TypeScript" },
      { icon: "devicon-tailwindcss-plain", name: "CSS" },
      { icon: "devicon-vercel-original", name: "Vercel" }
    ],
    challenge: "Organizing technical project documentation in an accessible and engaging format.",
    solution: "Designed a structured platform with project pages containing descriptions, functionalities, screenshots, implementation details, and technology stacks.",
    longDescription:
      "CodePlay is a centralized hub for showcasing software projects. Each project includes detailed documentation covering objectives, architecture, implementation details, challenges, solutions, screenshots, and technologies used."
  },

  {
    id: 3,
    image: "/projects/fdtms.png",
    year: "January 2026",
    title: "FDTMS",
    description: "A Flood Donation Tracking Management System",
    metrics: [
      { value: "4", label: "USER ROLES" },
      { value: "100%", label: "DATA TRACKING" },
      { value: "Web Platform", label: "Category" }
    ],
    techStack: [
      { icon: "devicon-nextjs-plain", name: "Next.js" },
      { icon: "devicon-typescript-plain", name: "TypeScript" },
      { icon: "devicon-tailwindcss-plain", name: "CSS" },
      { icon: "devicon-mysql-plain", name: "MySQL" },
      { icon: "devicon-vercel-original", name: "Vercel" }
    ],
    challenge: "Ensuring accurate donation tracking and transparent record management for the flood cases.",
    solution: "Implemented a centralized system for managing donations, beneficiaries, and distribution records.",
    longDescription:
      "FDTMS was developed to streamline donation management during flood relief efforts. The system provides structured record keeping, donations, distribution tracking, and reporting features to improve transparency and operational efficiency."
  },

  {
    id: 4,
    image: "/projects/nexavoxa.png",
    year: "April 2026",
    title: "NexaVoxa AI",
    description: "An AI-powered platform where I contributed to dashboard development and API integration.",
    metrics: [
      { value: "AI", label: "PLATFORM" },
      { value: "Industry Project", label: "STANDARD" },
      { value: "Web Platform", label: "Category" }
    ],
    techStack: [
      { icon: "devicon-react-original", name: "React" },
      { icon: "devicon-fastapi-plain", name: "FastAPI" },
      { icon: "devicon-postgresql-plain", name: "Database" },
      { icon: "devicon-git-plain", name: "Git" },
      { icon: "devicon-tailwindcss-original", name: "Tailwind CSS" }
    ],
    challenge: "Integrating external services while maintaining a smooth dashboard experience.",
    solution: "Collaborated with the development team to implement and test API integrations within the platform.",
    longDescription:
      "NexaVoxa AI is an AI-driven platform developed at Villaex Technologies. My role involved integrating APIs, assisting with dashboard functionality, and collaborating with team members to enhance platform capabilities and overall user experience during my internship at Villaex Technologies."
  }
];




export interface ContactDetail {
  icon: string;
  label: string;
  value: string;
  link?: string;
}

export const contactDetails: ContactDetail[] = [
  {
    icon: 'fas fa-paper-plane',
    label: 'Email',
    value: 'muddasaralighafoor@gmail.com',
    link: 'mailto:muddasaralighafoor@gmail.com'
  },
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Location',
    value: 'Lahore, Pakistan'
  },
  {
    icon: 'fas fa-clock',
    label: 'Response Time',
    value: 'Within 24 hours'
  },
];




export interface FooterContent {
  tagline: string;
  badgeText: string;
  copyrightName: string;
}

export const footerContent: FooterContent = {
  tagline: 'Creating exceptional digital experiences through clean code and creative design.',
  badgeText: 'Available for freelance',
  copyrightName: 'Muddasar'
};




export interface ThemeConfig {
  id: string;
  name: string;
  color: string;
  row: number;
  previewColors: string[];
}

export const themeConfigs: ThemeConfig[] = [
  {
    id: 'default',
    name: 'Default',
    color: '#2563eb',
    row: 1,
    previewColors: ['#2563eb', '#3b82f6', '#06b6d4']
  },
  {
    id: 'emerald',
    name: 'Emerald',
    color: '#059669',
    row: 1,
    previewColors: ['#059669', '#10b981', '#34d399']
  },
  {
    id: 'purple',
    name: 'Purple',
    color: '#7c3aed',
    row: 1,
    previewColors: ['#7c3aed', '#8b5cf6', '#a78bfa']
  },
  {
    id: 'sunset',
    name: 'Sunset',
    color: '#ea580c',
    row: 1,
    previewColors: ['#ea580c', '#f97316', '#fb923c']
  },
  {
    id: 'cyan',
    name: 'Cyan',
    color: '#0891b2',
    row: 2,
    previewColors: ['#0891b2', '#06b6d4', '#22d3ee']
  },
  {
    id: 'indigo',
    name: 'Indigo',
    color: '#4f46e5',
    row: 2,
    previewColors: ['#4f46e5', '#6366f1', '#818cf8']
  },
  {
    id: 'rose',
    name: 'Rose',
    color: '#e11d48',
    row: 2,
    previewColors: ['#e11d48', '#f43f5e', '#fb7185']
  },
  {
    id: 'amber',
    name: 'Amber',
    color: '#d97706',
    row: 2,
    previewColors: ['#d97706', '#f59e0b', '#fbbf24']
  },
];

export type ColorTheme = typeof themeConfigs[number]['id'];



