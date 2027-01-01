'use client';

import * as React from 'react';
import { trackEvent } from '@/lib/analytics';
import { ModalHost } from '@/components/site/ModalHost';

/**
 * Public modals are limited to the donation workflow. All enquiry workflows
 * use contextual WhatsApp buttons instead of forms.
 */
export type ModalName = 'donate' | 'donation-guide';

export interface ModalOptions {
  amount?: number;
  category?: string;
}

interface ModalContextValue {
  open: (name: ModalName, options?: ModalOptions) => void;
  close: () => void;
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

export function useModal(): ModalContextValue {
  const context = React.useContext(ModalContext);
  if (!context) throw new Error('useModal must be used inside ModalProvider');
  return context;
}

interface ModalState {
  name: ModalName;
  options: ModalOptions;
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = React.useState<ModalState | null>(null);

  const open = React.useCallback((name: ModalName, options: ModalOptions = {}) => {
    setActive({ name, options });
    trackEvent(name === 'donate' ? 'donation_started' : `modal_${name.replace('-', '_')}`);
  }, []);

  const close = React.useCallback(() => {
    setActive(null);
    if (typeof window !== 'undefined' && window.location.hash === '#donation-guide') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  React.useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#donation-guide') {
        setActive({ name: 'donation-guide', options: {} });
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const value = React.useMemo(() => ({ open, close }), [open, close]);

  return (
    <ModalContext.Provider value={value}>
      {children}
      <ModalHost active={active} onClose={close} />
    </ModalContext.Provider>
  );
}
