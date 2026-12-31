import { ApiError, fetchJson, fetchWithFallback } from '@/lib/http';
import type { CrowdfundingCampaign, CrowdfundingSnapshot } from '@/content/crowdfunding';
import { loadGalleryWithFetcher } from '@/lib/gallery';
import { loadDonationData, type DonationStats, type RecentDonation } from '@/lib/donations';
import type { GalleryItem } from '@/lib/types';

export { ApiError, fetchJson, fetchWithFallback };
export type { DonationStats, RecentDonation };

export async function loadGalleryClient(): Promise<GalleryItem[]> {
  return loadGalleryWithFetcher(fetch);
}

export interface CrowdfundingApiResponse {
  status: string;
  spotlight?: CrowdfundingCampaign | null;
  campaigns?: CrowdfundingCampaign[];
  data?: CrowdfundingCampaign[];
}

export async function loadCrowdfundingClient(): Promise<CrowdfundingSnapshot> {
  const payload = await fetchWithFallback<CrowdfundingApiResponse>('/api/crowdfunding', '/api/crowdfunding.php');
  if (payload?.status !== 'ok') throw new ApiError('Crowdfunding data is temporarily unavailable.');
  const all = Array.isArray(payload.data) ? payload.data : [];
  const spotlight = payload.spotlight ?? null;
  const campaigns = Array.isArray(payload.campaigns) ? payload.campaigns : all.filter((item) => item !== spotlight);
  return { spotlight, campaigns, all };
}

export interface SubmitFormResponse {
  status: string;
  message?: string;
  submissionId?: string;
  paymentStatus?: string;
  isAIGenerated?: boolean;
  userEmail?: { greeting?: string };
  emailDelivery?: {
    status?: string;
    userEmailSent?: boolean;
    adminEmailSent?: boolean;
    errorMessage?: string;
  };
  [key: string]: unknown;
}

export async function submitForm(
  formType: string,
  payload: Record<string, unknown>,
): Promise<SubmitFormResponse> {
  return fetchJson<SubmitFormResponse>('/api/submit-form', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ form_type: formType, ...payload }),
  });
}

export async function loadDonationStats(): Promise<{ stats: DonationStats | null; donations: RecentDonation[] }> {
  try {
    return await loadDonationData(fetch);
  } catch {
    return { stats: null, donations: [] };
  }
}
