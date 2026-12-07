'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function LocaleDocumentSync() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    const isGerman = pathname === '/de' || pathname.startsWith('/de/') || pathname === '/imprint' || pathname === '/legal/privacy';
    document.documentElement.lang = isGerman ? 'de' : 'en';
  }, [pathname]);

  return null;
}
