'use client';

import * as React from 'react';
import Link from 'next/link';
import type { DiagnosticTest } from '@/content/diagnostics';
import { loadDiagnosticTestsClient } from '@/lib/api';
import { TestDetail } from '@/components/site/diagnostics/TestDetail';
import { Button } from '@/components/ui/button';

type State =
  | { stage: 'loading' }
  | { stage: 'found'; test: DiagnosticTest }
  | { stage: 'not-found' };

export function TestFallbackView() {
  const [state, setState] = React.useState<State>({ stage: 'loading' });
  const [requestedId, setRequestedId] = React.useState('');

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const testId = (params.get('test_id') || '').trim();
    setRequestedId(testId);
    if (!testId) {
      setState({ stage: 'not-found' });
      return;
    }
    let cancelled = false;
    loadDiagnosticTestsClient()
      .then((tests) => {
        if (cancelled) return;
        const found = tests.find((item) => item.id === testId);
        setState(found ? { stage: 'found', test: found } : { stage: 'not-found' });
      })
      .catch(() => {
        if (!cancelled) setState({ stage: 'not-found' });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.stage === 'loading') {
    return (
      <div className="container-site py-20">
        <div className="mx-auto max-w-2xl animate-pulse space-y-4 rounded-card border border-line bg-white p-8">
          <div className="h-4 w-24 rounded bg-sand-200" />
          <div className="h-10 w-3/4 rounded bg-sand-200" />
          <div className="h-4 w-full rounded bg-sand-200" />
          <div className="h-4 w-5/6 rounded bg-sand-200" />
          <p className="sr-only" role="status">
            Loading diagnostic test details…
          </p>
        </div>
      </div>
    );
  }

  if (state.stage === 'found') {
    return <TestDetail test={state.test} />;
  }

  return (
    <div className="container-site py-20">
      <div className="mx-auto max-w-lg rounded-card border border-line bg-white p-10 text-center shadow-soft">
        <p className="eyebrow justify-center">Diagnostic test</p>
        <h1 className="display-title mt-3 text-[2rem]">This diagnostic test could not be found</h1>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
          {requestedId
            ? 'The requested panel may be unavailable, renamed or not yet published.'
            : 'No diagnostic test was selected.'}{' '}
          Browse the full catalogue or contact the team for help.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="primary">
            <Link href="/diagnostic-tests">Browse diagnostic tests</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/assistance">Request support</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
