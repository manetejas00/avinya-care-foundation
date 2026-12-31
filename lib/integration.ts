export interface DiagnosticCatalogueTest {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number | null;
  sampleType: string;
  reportTurnaroundHours: number | null;
  homeCollectionAvailable: boolean;
}

export interface DiagnosticCataloguePackage {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number | null;
  testCount: number;
  reportTurnaroundHours: number | null;
  homeCollectionAvailable: boolean;
}

export interface CatalogueResult<T> {
  available: boolean;
  stale: boolean;
  updatedAt: string | null;
  items: T[];
}

async function fetchResource<T>(resource: 'tests' | 'packages'): Promise<CatalogueResult<T>> {
  const empty: CatalogueResult<T> = { available: false, stale: false, updatedAt: null, items: [] };
  try {
    const response = await fetch(`/api/v1/integration/${resource}`, { cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!response.ok) return empty;
    const payload = (await response.json()) as {
      status?: string;
      available?: boolean;
      stale?: boolean;
      updatedAt?: string | null;
      items?: T[];
    };
    if (payload.status !== 'ok') return empty;
    return {
      available: Boolean(payload.available),
      stale: Boolean(payload.stale),
      updatedAt: payload.updatedAt ?? null,
      items: Array.isArray(payload.items) ? payload.items : [],
    };
  } catch {
    return empty;
  }
}

export function loadDiagnosticTestsCatalogue() {
  return fetchResource<DiagnosticCatalogueTest>('tests');
}

export function loadDiagnosticPackagesCatalogue() {
  return fetchResource<DiagnosticCataloguePackage>('packages');
}
