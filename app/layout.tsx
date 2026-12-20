import type { Metadata } from 'next';
import { siteConfig } from '@/lib/data';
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="dark theme-default">
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
