export interface ApiErrorShape {
  status?: number;
  errors?: Record<string, string[]>;
}

export class ApiError extends Error implements ApiErrorShape {
  status?: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status?: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

const DEFAULT_HEADERS: HeadersInit = { Accept: 'application/json' };

export async function fetchJson<T = unknown>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { ...DEFAULT_HEADERS, ...(init?.headers || {}) },
  });
  const text = (await response.text()).trim();
  if (!text) {
    if (!response.ok) throw new ApiError(`Request failed (${response.status}).`, response.status);
    throw new ApiError('Empty response from the server.');
  }
  if (text.startsWith('<')) {
    throw new ApiError('The server returned an unexpected page instead of data.');
  }
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new ApiError('The server returned an invalid response.');
  }
  if (!response.ok) {
    const data = (json ?? {}) as { message?: string; errors?: Record<string, string[]> };
    throw new ApiError(data.message || `Request failed (${response.status}).`, response.status, data.errors);
  }
  return json as T;
}

export async function fetchWithFallback<T>(primary: string, fallback?: string): Promise<T> {
  try {
    return await fetchJson<T>(primary);
  } catch (primaryError) {
    if (!fallback) throw primaryError;
    return fetchJson<T>(fallback);
  }
}
