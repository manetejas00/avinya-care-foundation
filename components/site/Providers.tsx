'use client';

import * as React from 'react';
import { Toaster } from 'sonner';
import { ModalProvider } from '@/components/site/modal-context';
import { initAnalytics } from '@/lib/analytics';

export function Providers({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <ModalProvider>
      {children}
      <Toaster position="top-center" richColors closeButton />
    </ModalProvider>
  );
}
