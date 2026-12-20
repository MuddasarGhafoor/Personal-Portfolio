import { Playpen_Sans } from 'next/font/google';

/* downloaded when the site is built and served from the site itself, so visitors don't wait for Google */
export const playpenSans = Playpen_Sans({ subsets: ['latin'], variable: '--font-playpen' });
