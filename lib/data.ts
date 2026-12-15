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
    description: 'Design, development, and scalable digital solutions',
    variant: 'glassmorphic'
  },
  {
    id: 'experience',
    title: 'Journey',
    subtitle: 'EXPERIENCE & EDUCATION',
    description: 'Professional path and academic background that shaped my expertise',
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

export interface Stats {
  icon: string;
  value: string;
  label: string;
}

export interface Philosophy {
  icon: string;
  title: string;
  description: string;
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
    "I'm Muddasar Ali Ghafoor, a Software Engineering student and Full-Stack Developer focused on turning ideas into reliable digital products.",
    "My journey spans from academic projects and startup concepts to freelance client work, where I've learned that successful software solves real problems - not just technical ones.",
    "I enjoy working across the entire development process, from designing user interfaces and architecting databases to building APIs and deploying applications.",
    "Whether it's a portfolio website, a fintech platform, or a business dashboard, I aim to create solutions that are scalable, maintainable, and user-focused.",
    "Every project is an opportunity to learn, improve, and build something better than the last."
  ],
  signatureText: "Ability to inference creates new opportunities..."
};

export const coreStats: Stats[] = [
  { icon: 'fas fa-calendar-alt', value: '4+', label: 'CODING YEARS' },
  { icon: 'fas fa-folder-open', value: '10+', label: 'PROJECTS BUILT' },
  { icon: 'fas fa-brain', value: '12+', label: 'TECHNOLOGIES MASTERED' },
  { icon: 'fas fa-users', value: '4', label: 'HAPPY CLIENTS' },
  { icon: 'fas fa-mobile-screen', value: '100%', label: 'RESPONSIVE DESIGN' },
  { icon: 'fas fa-clock', value: '24H', label: 'RESPONSE TIME' },
]

export const philosophies: Philosophy[] = [
  {
    icon: 'fas fa-puzzle-piece',
    title: 'Problem First',
    description: 'I focus on understanding the problem before choosing the technology.'
  },
  {
    icon: 'fas fa-layer-group',
    title: 'Build to Scale',
    description: 'I design systems that remain maintainable as requirements grow.'
  },
  {
    icon: 'fas fa-user-check',
    title: 'User-Centered',
    description: 'Every feature should provide clear value and a smooth experience.'
  },
  {
    icon: 'fas fa-book-open',
    title: 'Always Learning',
    description: 'Technology evolves constantly, and so does my skill set.'
  }
];




export interface Skill {
  id: number;
  name: string;
  icon: string;
  description: string;
}

export interface Skills {
  skill: Skill[];
  quote: string;
}

export const skills: Skills = {
  skill: [
    { id: 1, name: "HTML5", icon: "devicon-html5-plain", description: "Structures semantic and accessible web pages" },
    { id: 2, name: "CSS3", icon: "devicon-css3-plain", description: "Creates responsive and modern UI layouts" },
    { id: 3, name: "JavaScript", icon: "devicon-javascript-plain", description: "Builds interactive and dynamic web features" },
    { id: 4, name: "TypeScript", icon: "devicon-typescript-plain", description: "Adds type safety to scalable JavaScript applications" },

    { id: 5, name: "React.js", icon: "devicon-react-original", description: "Builds reusable component-based user interfaces" },
    { id: 6, name: "Next.js", icon: "devicon-nextjs-plain", description: "Develops SEO-friendly full-stack React applications" },

    { id: 7, name: "Tailwind CSS", icon: "devicon-tailwindcss-plain", description: "Designs modern UI using utility-first styling" },
    { id: 8, name: "Bootstrap", icon: "devicon-bootstrap-plain", description: "Rapidly builds responsive web layouts" },
    { id: 9, name: "Sass", icon: "devicon-sass-original", description: "Writes maintainable and modular CSS styles" },

    { id: 10, name: "Node.js", icon: "devicon-nodejs-plain-wordmark", description: "Builds scalable backend services and APIs" },
    { id: 11, name: "Express.js", icon: "devicon-express-original", description: "Creates lightweight RESTful APIs" },
    { id: 12, name: "REST APIs", icon: "devicon-fastapi-plain", description: "Enables communication between client and server systems" },
    { id: 13, name: "Socket.IO", icon: "devicon-socketio-original", description: "Implements real-time communication features" },

    { id: 14, name: "SQL", icon: "devicon-azuresqldatabase-plain", description: "Manages structured relational data efficiently" },
    { id: 15, name: "MySQL", icon: "devicon-mysql-plain", description: "Designs and manages relational databases" },
    { id: 16, name: "PostgreSQL", icon: "devicon-postgresql-plain", description: "Handles complex and scalable database systems" },
    { id: 17, name: "MongoDB", icon: "devicon-mongodb-plain", description: "Stores flexible document-based data models" },

    { id: 18, name: "VS Code", icon: "devicon-vscode-plain", description: "Primary development environment for coding" },
    { id: 19, name: "Git", icon: "devicon-git-plain", description: "Tracks code changes and version control" },
    { id: 20, name: "GitHub", icon: "devicon-github-original", description: "Collaborates and manages code repositories" },

    { id: 21, name: "NPM", icon: "devicon-npm-original-wordmark", description: "Manages JavaScript dependencies" },
    { id: 22, name: "PNPM", icon: "devicon-pnpm-plain", description: "Optimized and fast package management system" },

    { id: 23, name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark", description: "Deploys and scales cloud-based applications" },
    { id: 24, name: "Vercel", icon: "devicon-vercel-original", description: "Deploys and hosts frontend applications" },

    { id: 25, name: "Figma", icon: "devicon-figma-plain", description: "Designs UI layouts and prototypes" },
    { id: 26, name: "Canva", icon: "devicon-canva-original", description: "Creates quick graphics and visual content" },

    { id: 27, name: "C", icon: "devicon-c-original", description: "Implements low-level procedural programming logic" },
    { id: 28, name: "C++", icon: "devicon-cplusplus-plain", description: "Develops object-oriented system-level applications" },
    { id: 29, name: "Java", icon: "devicon-java-plain", description: "Builds robust object-oriented applications" },
    { id: 30, name: "Python", icon: "devicon-python-plain", description: "Used for automation, scripting, and backend logic" },

    { id: 31, name: "OOP", icon: "devicon-java-plain", description: "Applies object-oriented design principles in development" },
    { id: 32, name: "Data Structures", icon: "devicon-dataspell-plain", description: "Organizes data for efficient problem solving" },
    { id: 33, name: "Algorithms", icon: "devicon-thealgorithms-plain", description: "Designs efficient computational problem-solving logic" },
  ],
  quote: "Every great developer you know got there by solving problems they were unqualified to solve until they actually did it."
};




export interface Service {
  id: number;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    title: "Full Stack Web Development",
    icon: "fas fa-layer-group",
    description: "End-to-end web application development, handling both frontend and backend with scalable architecture.",
    features: [
      "Frontend & Backend Integration",
      "Scalable Architecture",
      "Authentication Systems",
      "Full Project Lifecycle"
    ]
  },
  {
    id: 2,
    title: "Frontend Development",
    icon: "fas fa-desktop",
    description: "Building fast, responsive, and visually engaging user interfaces using modern frontend technologies.",
    features: [
      "Responsive Design",
      "Modern Frameworks",
      "Performance Optimization",
      "Cross-Browser Compatibility"
    ]
  },
  {
    id: 3,
    title: "Backend Development",
    icon: "fas fa-server",
    description: "Robust server-side development focused on performance, security, and scalability.",
    features: [
      "RESTful APIs",
      "Authentication & Authorization",
      "Business Logic Implementation",
      "Server Optimization"
    ]
  },
  {
    id: 4,
    title: "UI/UX Design",
    icon: "fas fa-palette",
    description: "Designing intuitive and aesthetically pleasing interfaces that enhance user experience.",
    features: [
      "Wireframing & Prototyping",
      "User-Centered Design",
      "Design Systems",
      "Interactive UI Design"
    ]
  },
  {
    id: 5,
    title: "Database Development",
    icon: "fas fa-database",
    description: "Designing and managing efficient, secure, and scalable database systems.",
    features: [
      "Database Design",
      "SQL & NoSQL Solutions",
      "Data Modeling",
      "Query Optimization"
    ]
  },
  {
    id: 6,
    title: "API Integrations",
    icon: "fas fa-plug",
    description: "Seamless integration of third-party services and APIs into your applications.",
    features: [
      "Payment Gateway Integration",
      "Third-Party APIs",
      "Data Synchronization",
      "API Testing & Debugging"
    ]
  },
  {
    id: 7,
    title: "Deployment & Hosting",
    icon: "fas fa-cloud-upload-alt",
    description: "Reliable deployment and hosting solutions to keep your applications live and performant.",
    features: [
      "Cloud Deployment",
      "CI/CD Pipelines",
      "Server Management",
      "Monitoring & Maintenance"
    ]
  }
];




export interface Journey {
  id: number,
  type: string,
  icon: string,
  title: string,
  institution: string,
  duration: string,
  location: string,
  grade?: string;
  description: string,
  achievements: string[],
}

export const timelineData: Journey[] = [
  {
    id: 1,
    type: 'education',
    title: 'Higher Secondary (HSC)',
    institution: 'Vision College Gojra',
    duration: '2021 - 2023',
    location: 'Gojra, Toba Tek Singh, Pakistan',
    grade: "A+ Grade",
    description: 'Completed Higher Secondary education with a focus on Biology, Chemistry, and Physics, building strong analytical, problem-solving, and scientific reasoning skills.',
    achievements: [
      'Specialized in Pre-Medical studies',
      'Developed strong analytical and critical-thinking abilities',
      'Actively participated in academic and extracurricular activities'
    ],
    icon: 'fas fa-briefcase',
  },
  {
    id: 2,
    type: 'education',
    title: 'Software Engineering (BSSE)',
    institution: 'COMSATS University Islamabad, Lahore Campus',
    duration: '2024 - Present',
    location: 'Lahore, Punjab, Pakistan',
    description: 'Pursuing a Software Engineering degree with a focus on software design, data structures, algorithms, web technologies, databases, and modern development practices. Building practical experience through academic projects and collaborative development.',
    achievements: [
      'Studying Software Engineering principles and methodologies',
      'Developing full-stack web and software projects',
      'Strengthening problem-solving and programming skills'
    ],
    icon: 'fas fa-graduation-cap',
  },
  {
    id: 3,
    type: 'experience',
    title: 'Associate Web Developer',
    institution: 'inFluCard',
    duration: 'June 2025 - December 2025',
    location: 'Remote',
    description: 'Worked on the development of a fintech-oriented platform, contributing to frontend and backend features, system design discussions, and application development.',
    achievements: [
      'Contributed to full-stack application development',
      'Participated in feature implementation and testing',
      'Collaborated on product architecture and workflows'
    ],
    icon: 'fas fa-laptop-code',
  },
  {
    id: 4,
    type: 'experience',
    title: 'Frontend Web Developer',
    institution: 'Villaex Technologies',
    duration: 'January 2026 - May 2026',
    location: 'Lahore, Pubjab, Pakistan',
    description: 'Worked as a full-stack web developer, contributing to the design, development, and maintenance of web applications while collaborating with cross-functional teams.',
    achievements: [
      'Developed and maintained full-stack web solutions',
      'Implemented responsive and user-friendly interfaces',
      'Collaborated with team members on project delivery'
    ],
    icon: 'fas fa-code',
  },
  {
    id: 5,
    type: 'experience',
    title: 'Web Developer',
    institution: 'NEXAVOXA AI - Villaex Technologies',
    duration: 'January 2026 - May 2026',
    location: 'Lahore, Pubjab, Pakistan',
    description: 'Contributed to the NexaVoxa AI platform by integrating third-party services and APIs into the dashboard, improving functionality and data connectivity.',
    achievements: [
      'Integrated multiple APIs into the AI dashboard',
      'Enhanced data flow between frontend and backend services',
      'Improved platform functionality and user experience'
    ],
    icon: 'fas fa-robot',
  },
  {
    id: 6,
    type: 'experience',
    title: 'Freelance Full-Stack Developer',
    institution: 'Fiverr',
    duration: 'January 2026 - Present',
    location: 'Remote',
    description: 'Providing freelance web development services to clients worldwide, delivering custom websites, web applications, and technical solutions tailored to business needs.',
    achievements: [
      'Developed custom websites and web applications',
      'Worked directly with international clients',
      'Delivered responsive, scalable, and maintainable solutions'
    ],
    icon: 'fas fa-briefcase',
  },
]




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



