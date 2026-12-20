import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import { playpenSans } from '@/lib/font';
import { themeConfigs } from '@/lib/themes';
import ClientWrapper from './ClientWrapper';
import './icons/icons.css';
import './globals.css';

const { url, name, title, description } = siteConfig;

/* the share image is opengraph-image.jpg in this folder */
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: name, title, description },
  twitter: { card: 'summary_large_image', title, description },
};

/* runs before the page is shown, so it never starts in the wrong colours:
   puts the saved theme on the page, and leaves out the intro when the visitor comes from another page of this site
   (leaving the 404 page loads the site again) */
const beforeFirstPaint = `
try {
  const { mode, colorTheme } = JSON.parse(localStorage.getItem('theme-preferences'));
  if (${JSON.stringify(themeConfigs.map(theme => theme.id))}.includes(colorTheme)) {
    document.body.className = (mode === 'light' ? 'light' : 'dark') + ' theme-' + colorTheme;
  }
} catch {}
if (document.referrer.startsWith(location.origin + '/') && document.referrer !== location.href) document.body.classList.add('no-intro');
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={playpenSans.variable}>
      {/* the script changes the classes before React starts */}
      <body className="dark theme-ocean" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: beforeFirstPaint }} />
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
