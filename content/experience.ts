export const experienceHeader = {
  title: 'Journey',
  description: 'Where I have worked and what I am studying',
};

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
