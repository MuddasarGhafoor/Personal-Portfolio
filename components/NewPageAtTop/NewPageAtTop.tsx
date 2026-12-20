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

  /* once the visitor has arrived at a #section, it's taken out of the address:
     with it, the browser always goes to the start of that section on Back.
     Next keeps what it needs for Back in history.state, so that has to stay */
  useEffect(() => {
    if (!window.location.hash) return;
    const removeHash = () => window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);

    if (document.readyState === 'complete') {
      removeHash();
      return;
    }
    window.addEventListener('load', removeHash);
    return () => window.removeEventListener('load', removeHash);
  }, [pathname]);

  return null;
}
