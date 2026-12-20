/* shown by Google, in the browser tab and when someone shares the link */
export const siteConfig = {
  url: 'https://muddasar-ali.vercel.app',
  name: 'Muddasar Ali Ghafoor',
  title: 'Muddasar Ali Ghafoor | Full-Stack Developer',
  description: 'Full-stack developer in Lahore, Pakistan. I build web, mobile and desktop apps with Next.js, React and TypeScript. See my projects and get in touch.',
};

/* turns whole parts of the site on or off */
export const featureFlags = {
  loading: true,
  navbar: true,
  footer: true,
  themeWidget: true,
};

/* the intro, also called the loading screen */
export const loadingConfig = {
  name: 'MUDDASAR',
  role: 'SOFTWARE ENGINEER',
};

export interface NavItem {
  name: string;
  id: string;
  icon: string;
}

/* the menu at the bottom, each id is the section it scrolls to */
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

/* in Home and Contact */
export const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/muddasar-ali-ghafoor', icon: 'fab fa-linkedin-in' },
  { name: 'GitHub', url: 'https://github.com/MuddasarGhafoor', icon: 'fab fa-github' },
  { name: 'Instagram', url: 'https://www.instagram.com/muddasaralighafoor', icon: 'fab fa-instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61574487827038', icon: 'fab fa-facebook' },
];

export const footerContent = {
  name: 'Muddasar',
  copyrightName: 'Muddasar Ali Ghafoor'
};
