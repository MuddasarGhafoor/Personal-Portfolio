'use client';

import { useState, useEffect } from 'react';
import { featureFlags } from '@/lib/data';
import { ThemeProvider } from '@/components/ThemeWidget/ThemeContext';
import { loadingConfig } from '@/lib/data';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ThemeWidget from '@/components/ThemeWidget/MinimalThemeWidget';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';

const ENABLE = featureFlags;

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(ENABLE.loading);

  useEffect(() => {
    if (ENABLE.loading && loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [loading]);

  if (ENABLE.loading && loading) {
    return (
      <ThemeProvider>
        <LoadingScreen
          name={loadingConfig.name}
          role={loadingConfig.role}
          onLoadingComplete={() => setLoading(false)}
        />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      {ENABLE.navbar && <Navbar />}
      <main>{children}</main>
      {ENABLE.footer && <Footer />}
      {ENABLE.themeWidget && <ThemeWidget />}
    </ThemeProvider>
  );
}