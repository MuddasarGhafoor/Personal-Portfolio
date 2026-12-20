export const projectsHeader = {
  title: 'Projects',
  description: 'Projects you can open, try and read about',
};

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

/* the line under the projects, the link opens CodePlay */
export const projectsMore = {
  text: 'Want to see more?',
  link: 'All my projects are on CodePlay',
};
