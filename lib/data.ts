/* shown by Google, in the browser tab and when someone shares the link */
export const siteConfig = {
  url: 'https://muddasar-ali.vercel.app',
  name: 'Muddasar Ali Ghafoor',
  title: 'Muddasar Ali Ghafoor | Full-Stack Developer',
  description: 'Full-stack developer in Lahore, Pakistan. I build web, mobile and desktop apps with Next.js, React and TypeScript. See my projects and get in touch.',
};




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
  description: string;
}

export const sectionHeaders: SectionHeaderData[] = [
  {
    id: 'about',
    title: 'About Me',
    description: 'Who I am and how I work'
  },
  {
    id: 'skills',
    title: 'Skills',
    description: 'Technologies I use to solve real problems'
  },
  {
    id: 'services',
    title: 'Services',
    description: 'From a single page to a full app on web, phone or desktop'
  },
  {
    id: 'experience',
    title: 'Journey',
    description: 'Where I have worked and what I am studying'
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Projects you can open, try and read about'
  },
  {
    id: 'contact',
    title: 'Contact',
    description: 'Write to me here, by email or on social media'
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
    "I have worked at two software companies, on a fintech platform and an AI platform, all alongside my Software Engineering degree at COMSATS University Islamabad, Lahore Campus. I approach every project the same way: understand the problem, plan carefully, write clean code, and keep improving after launch."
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

export interface Service {
  /* also the card's place in the layout: see grid-template-areas in services.css */
  id: 'web' | 'site' | 'mobile' | 'desktop' | 'api' | 'design' | 'database' | 'hosting' | 'fixes';
  title: string;
  icon: string;
  description: string;
  /* what the client gets, only on the larger cards */
  includes?: string[];
  /* names from the Skills list */
  tech: string[];
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Apps',
    icon: 'fas fa-layer-group',
    description: 'Full-stack apps for your team or your customers, used right in the browser.',
    includes: ['Sign-up, login and user roles', 'Dashboards and reports', 'Database and API', 'Hosting and launch'],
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
    description: 'Android apps that are quick and easy to use.',
    includes: ['Screens made for touch', 'Login and saved data', 'Connected to your web app', 'App icon and start screen', 'Ready to install on Android'],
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
  {
    id: 'database',
    title: 'Database Design',
    icon: 'fas fa-database',
    description: 'Tables planned around your data, so it stays correct and quick to search.',
    tech: ['PostgreSQL', 'MySQL', 'Prisma'],
  },
  {
    id: 'hosting',
    title: 'Hosting and Launch',
    icon: 'fas fa-cloud-arrow-up',
    description: 'Your site or app put online, with a setup that makes later updates easy.',
    tech: ['Vercel', 'Docker'],
  },
  {
    id: 'fixes',
    title: 'Fixes and Updates',
    icon: 'fas fa-screwdriver-wrench',
    description: 'Already have a website? I can repair it, refresh it or build on top of it.',
    includes: ['Bugs and errors fixed', 'Old design brought up to date', 'Slow pages made faster', 'New pages and features'],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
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
    description: 'Learning how software is designed, built and tested, and using it in academic and team projects.',
    points: [
      'Software design, data structures and algorithms',
      'Databases and web technologies',
      'Full-stack web and software projects',
    ],
  },
];

/* the home of every project, each one has a case study at /projects/<id> */
export const codePlayUrl = 'https://codeplay-steel.vercel.app';

export interface Project {
  /* same as the project's address on CodePlay */
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;
  /* names from the Skills list */
  tech: string[];
  image: string;
  imageAlt: string;
  live: string;
  code: string;
}

/* shown in this order */
export const projects: Project[] = [
  {
    id: 'fdtms',
    title: 'FDTMS',
    category: 'Web App',
    year: 2026,
    description: 'A flood relief platform where every delivery is tracked until the victim confirms it.',
    tech: ['Next.js', 'JavaScript', 'PostgreSQL'],
    image: '/projects/fdtms-dashboard.webp',
    imageAlt: 'FDTMS admin dashboard with counts of victims, providers, staff and stock',
    live: 'https://fdtms.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/FDTMS',
  },
  {
    id: 'dsa-visuals',
    title: 'DSA Visuals',
    category: 'Web App',
    year: 2026,
    description: 'See how data structures and algorithms work, one step at a time and on your own input.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/dsa-visuals-avl-tree.webp',
    imageAlt: 'DSA Visuals running an AVL tree step by step',
    live: 'https://dsa-visuals-ten.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/DSA-Visuals',
  },
  {
    id: 'cui-grades',
    title: 'CUI Grades',
    category: 'Web App',
    year: 2026,
    description: 'Marks, GPA and CGPA calculators for COMSATS students, with a planner for the grade you want.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/cui-grades-home.webp',
    imageAlt: 'CUI Grades home page with its marks, GPA and CGPA calculators',
    live: 'https://cui-grades.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/CUI-Grades',
  },
  {
    id: 'team-planner',
    title: 'Team Planner',
    category: 'Web App',
    year: 2026,
    description: 'A task planner with personal and team spaces, where your role decides what you can do.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/team-planner-board.webp',
    imageAlt: 'Team Planner board with to do, doing and done columns',
    live: 'https://team-planner-panthoris.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/Team-Planner-Panthoris',
  },
  {
    id: 'pydp',
    title: 'PYDP',
    category: 'Website',
    year: 2026,
    description: 'A workspace where students find opportunities and write a policy brief step by step.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/pydp-home.webp',
    imageAlt: 'PYDP home page with the line Your voice, your ideas, your next step',
    live: 'https://pydp.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/PYDP',
  },
  {
    id: 'code-notebook',
    title: 'Code Notebook',
    category: 'Website',
    year: 2025,
    description: 'A developer blog with search and categories, where every post is a simple Markdown file.',
    tech: ['Next.js', 'TypeScript', 'Markdown'],
    image: '/projects/code-notebook-themes.webp',
    imageAlt: 'Code Notebook blog page, half in the dark theme and half in the light one',
    live: 'https://code-notebook-five.vercel.app/',
    code: 'https://github.com/MuddasarGhafoor/Code-Notebook',
  },
];

export interface ContactDetail {
  icon: string;
  label: string;
  value: string;
  link?: string;
  canCopy?: boolean;
}

export const contactIntro = {
  title: 'Have something in mind?',
  text: 'Tell me what you want to build, or just ask a question. I read every message myself.'
};

/* also in the chat */
export const replyTime = 'within 24 hours';

export const contactEmail = 'muddasaralighafoor@gmail.com';

export const contactDetails: ContactDetail[] = [
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    value: contactEmail,
    link: `mailto:${contactEmail}`,
    canCopy: true
  },
  {
    icon: 'fas fa-location-dot',
    label: 'Location',
    value: 'Lahore, Pakistan'
  },
  {
    icon: 'fas fa-clock',
    label: 'Reply time',
    value: 'Within 24 hours'
  },
];




export interface PrivacyPoint {
  icon: string;
  title: string;
  text: string;
  /* puts the email address after the text */
  withEmail?: boolean;
}

/* the page at /privacy. Update it when the site starts to collect or keep anything else */
export const privacyContent: { title: string; description: string; points: PrivacyPoint[]; updated: string } = {
  title: 'Privacy',
  description: 'What happens to your data on this site',
  points: [
    {
      icon: 'fas fa-envelope',
      title: 'When you write to me',
      text: "The chat in Contact sends your name, email address and message to my Gmail inbox. I use them only to reply to you. The site itself doesn't keep a copy, and I don't sell or share them.",
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'What stays in your browser',
      text: "Your browser remembers the theme you chose until you clear its data. It also keeps a message you haven't sent yet, until you send it or close the tab. I can't see either of them.",
    },
    {
      icon: 'fas fa-shield-halved',
      title: 'No tracking',
      text: 'There are no ads, no visitor tracking and no cookies.',
    },
    {
      icon: 'fas fa-server',
      title: 'Services behind this site',
      text: 'Vercel hosts the site, and Google provides its font and my inbox. Both see your IP address when your browser connects to them, as with any website. To stop spam, the chat counts how many messages come from one IP address within ten minutes.',
    },
    {
      icon: 'fas fa-user',
      title: 'Your choice',
      text: 'Do you want to see what you sent me, or have it deleted? Write to me at',
      withEmail: true,
    },
  ],
  updated: '20 December 2026',
};




export interface FooterContent {
  name: string;
  copyrightName: string;
}

export const footerContent: FooterContent = {
  name: 'Muddasar',
  copyrightName: 'Muddasar Ali Ghafoor'
};




/* the 8 themes in the order of the panel, their colours are in app/globals.css */
export const themeConfigs = [
  { id: 'ocean', name: 'Ocean' },
  { id: 'lagoon', name: 'Lagoon' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'gold', name: 'Gold' },
  { id: 'sunset', name: 'Sunset' },
  { id: 'rose', name: 'Rose' },
  { id: 'violet', name: 'Violet' },
  { id: 'graphite', name: 'Graphite' },
] as const;

export type ColorTheme = typeof themeConfigs[number]['id'];
