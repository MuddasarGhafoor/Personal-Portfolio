export const servicesHeader = {
  title: 'Services',
  description: 'From a single page to a full app on web, phone or desktop',
};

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

/* the titles also move along in the footer */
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

/* the line under the cards */
export const servicesContact = {
  text: 'Not sure which one you need?',
  link: 'Tell me your idea',
};
