export const DIAGNOSTICS_SITE_URL = 'https://diagnostics.avinyacarefoundation.org';

export function diagnosticsUrl(path = ''): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${DIAGNOSTICS_SITE_URL}${clean === '/' ? '' : clean}`;
}

export const ECO_SYSTEM_RELATIONSHIP_NOTE =
  'Diagnostic tests, health packages, prices, bookings and laboratory reports are provided by Avinya Diagnostics, a separate diagnostic healthcare service. Avinya Care Foundation shares selected public catalogue information for awareness and does not manage diagnostic pricing, bookings, payments or reports.';
