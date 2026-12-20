'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/* a page opened from a link starts at the very top. Back and Forward still return to the old place,
   and a link to a #section still goes to its section */
export default function NewPageAtTop() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const historyPath = useRef<string | null>(null);

  useEffect(() => {
    const onHistoryMove = () => {
      historyPath.current = window.location.pathname;
    };
    window.addEventListener('popstate', onHistoryMove);
    return () => window.removeEventListener('popstate', onHistoryMove);
  }, []);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;

    const isFromHistory = historyPath.current === pathname;
    historyPath.current = null;
    if (isFromHistory || window.location.hash) return;

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
