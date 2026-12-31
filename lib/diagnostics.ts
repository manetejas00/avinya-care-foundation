import type { DiagnosticTest } from '@/content/diagnostics';

import copyOverrides from '@/data/diagnostic-copy-overrides.json';

type OverrideMap = Record<string, Partial<DiagnosticTest>>;
const OVERRIDES = copyOverrides as unknown as OverrideMap;

const SUBJECT_FIELDS = new Set([
  'b2bPrice',
  'margin',
  'originalPrice',
  'avinyaSubsidy',
  'badge',
  'reportTurnaround',
]);

/**
 * Mirrors the public catalogue copy rules applied by the PHP endpoint:
 * merge safer copy overrides, strip internal pricing fields and replace
 * claim-like display strings with confirmation language.
 */
export function normalizeDiagnosticTest(raw: Partial<DiagnosticTest> & { id: string }): DiagnosticTest {
  const override = OVERRIDES[raw.id] ?? {};
  const merged = { ...raw, ...override } as DiagnosticTest;

  const clean: Record<string, unknown> = { ...merged };
  SUBJECT_FIELDS.forEach((field) => delete clean[field]);

  const testsIncluded = Array.isArray(merged.testsIncluded)
    ? merged.testsIncluded.filter((item): item is string => typeof item === 'string')
    : [];

  return {
    id: String(merged.id),
    name: String(merged.name || 'Diagnostic test'),
    category: String(merged.category || 'Diagnostic tests'),
    tagline: String(merged.tagline || ''),
    description: String(merged.description || ''),
    price: Number(merged.price) || 0,
    originalPrice: 0,
    avinyaSubsidy: 'Listed price; confirm availability and final charges',
    testsIncluded,
    preparation: String(merged.preparation || ''),
    reportTurnaround: 'Confirm with laboratory',
    sampleType: String(merged.sampleType || 'Blood / Serum Sample'),
    icon: String(merged.icon || '🧪'),
    homeCollection: Boolean(merged.homeCollection),
    centreVisit: Boolean(merged.centreVisit),
    isPriority: Boolean(merged.isPriority),
    badge: 'Discuss with your clinician',
  };
}

export function normalizeDiagnosticTests(input: unknown): DiagnosticTest[] {
  const records = Array.isArray(input)
    ? input
    : input && typeof input === 'object' && Array.isArray((input as { tests?: unknown }).tests)
      ? (input as { tests: unknown[] }).tests
      : input && typeof input === 'object' && Array.isArray((input as { data?: unknown }).data)
        ? (input as { data: unknown[] }).data
        : [];

  return records
    .filter((item): item is { id: string } => Boolean(item) && typeof item === 'object' && Boolean((item as { id?: unknown }).id))
    .map((item) => normalizeDiagnosticTest(item as Partial<DiagnosticTest> & { id: string }));
}

