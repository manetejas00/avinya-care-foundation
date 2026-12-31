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
