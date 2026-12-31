export const UPI_PAYEE_NAME = 'AVINYA CARE FOUNDATION';
export const UPI_NOTE_MAX_LENGTH = 50;

/** Keeps only digits and caps at the 12-digit UPI reference length. */
export function sanitizeUpiReference(value: string): string {
  return String(value ?? '').replace(/\D/g, '').slice(0, 12);
}

/** A valid UPI UTR/reference is 12 digits and not a single repeated digit. */
export function isValidUpiReference(value: string): boolean {
  const reference = String(value ?? '').trim();
  return /^\d{12}$/.test(reference) && !/^(\d)\1{11}$/.test(reference);
}

/** Builds a UPI deep link. Amount is included only when it is a positive number. */
export function buildUpiPaymentUri(
  upiId: string,
  amount?: number | string | null,
  note?: string,
  payeeName: string = UPI_PAYEE_NAME,
): string {
  const amountNumber = Number(amount);
  const hasAmount = amount !== null && amount !== undefined && amount !== '' && Number.isFinite(amountNumber) && amountNumber > 0;
  const cleanNote = String(note ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, UPI_NOTE_MAX_LENGTH);
  const parts = [
    `pa=${encodeURIComponent(String(upiId ?? '').trim())}`,
    `pn=${encodeURIComponent(payeeName)}`,
    ...(hasAmount ? [`am=${encodeURIComponent(amountNumber.toFixed(2))}`] : []),
    'cu=INR',
    ...(cleanNote ? [`tn=${encodeURIComponent(cleanNote)}`] : []),
  ];
  return `upi://pay?${parts.join('&')}`;
}

export interface DonationStats {
  published?: boolean;
  total: number | null;
  total_donations?: number;
  unique_donors?: number;
  donors?: number;
  [key: string]: unknown;
}

export interface RecentDonation {
  id?: string;
  name?: string;
  amount?: number;
  cause?: string;
  formattedAmount?: string;
}

export interface DonationData {
  stats: DonationStats | null;
  donations: RecentDonation[];
}

/**
 * Loads donation statistics and recent activity together. Server-derived totals
 * only: unpublished or null stats are hidden rather than computed in the browser.
 */
export async function loadDonationData(fetcher: typeof fetch): Promise<DonationData> {
  const [statsResponse, recentResponse] = await Promise.all([
    fetcher('/api/donations/stats', { cache: 'no-store' }),
    fetcher('/api/donations/recent', { cache: 'no-store' }),
  ]);
  if (!statsResponse.ok || !recentResponse.ok) {
    throw new Error('Donation data is temporarily unavailable.');
  }
  const [statsPayload, recentPayload] = (await Promise.all([
    statsResponse.json(),
    recentResponse.json(),
  ])) as [
    { status?: string; stats?: DonationStats },
    { status?: string; donations?: RecentDonation[] },
  ];
  if (statsPayload?.status !== 'ok' || !statsPayload.stats || recentPayload?.status !== 'ok') {
    throw new Error('Donation data response is invalid.');
  }
  const stats = statsPayload.stats;
  if (stats.published === false || stats.total === null || stats.total === undefined) {
    return { stats: null, donations: [] };
  }
  const donations = Array.isArray(recentPayload.donations) ? recentPayload.donations : [];
  return { stats, donations };
}
