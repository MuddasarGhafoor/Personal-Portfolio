'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { featureFlags } from '@/lib/data';
import { ThemeProvider } from '@/components/ThemeWidget/ThemeContext';
import { loadingConfig } from '@/lib/data';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ThemeWidget from '@/components/ThemeWidget/MinimalThemeWidget';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';
import NewPageAtTop from '@/components/NewPageAtTop/NewPageAtTop';

const ENABLE = featureFlags;

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  /* the intro belongs to the home page, and only when the visit starts there */
  const startsAtHome = usePathname() === '/';
  const [loading, setLoading] = useState(ENABLE.loading && startsAtHome);
  const site = useRef<HTMLDivElement>(null);

  /* while the intro plays, the page underneath can't scroll or take focus */
  useEffect(() => {
    if (site.current) site.current.inert = loading;
    if (!loading) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <ThemeProvider>
      <NewPageAtTop />

      {loading && (
        <LoadingScreen
          name={loadingConfig.name}
          role={loadingConfig.role}
          onLoadingComplete={() => setLoading(false)}
        />
      )}

      {/* the page is built under the intro, so it's in the server HTML and ready when the intro fades */}
      <div ref={site} style={{ display: 'contents' }}>
        {ENABLE.navbar && <Navbar />}
        <main>{children}</main>
        {ENABLE.footer && <Footer />}
        {ENABLE.themeWidget && <ThemeWidget />}
      </div>
    </ThemeProvider>
  );
}
