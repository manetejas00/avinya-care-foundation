export const DIAGNOSTICS_SITE_URL = 'https://diagnostics.avinyacarefoundation.org';

export function diagnosticsUrl(path = ''): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${DIAGNOSTICS_SITE_URL}${clean === '/' ? '' : clean}`;
}

export const ECO_SYSTEM_RELATIONSHIP_NOTE =
  'Diagnostic tests, health packages, prices and laboratory reports are provided by Avinya Diagnostics, a separate diagnostic healthcare service. Avinya Care Foundation shares selected public catalogue information for awareness and directs service questions to Avinya Diagnostics on WhatsApp; it does not manage diagnostic pricing, payments or reports.';
