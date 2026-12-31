import { ApiError, fetchJson, fetchWithFallback } from '@/lib/http';
import type { DiagnosticTest } from '@/content/diagnostics';
import type { CrowdfundingCampaign, CrowdfundingSnapshot } from '@/content/crowdfunding';
import { normalizeDiagnosticTests } from '@/lib/diagnostics';
import { loadGalleryWithFetcher, normalizeGalleryItems } from '@/lib/gallery';
import { loadDonationData, type DonationStats, type RecentDonation } from '@/lib/donations';
import type { GalleryItem } from '@/lib/types';

export { ApiError, fetchJson, fetchWithFallback };
export type { DonationStats, RecentDonation };

export async function loadDiagnosticTestsClient(): Promise<DiagnosticTest[]> {
  const payload = await fetchWithFallback<unknown>('/api/healthcare/tests', '/api/healthcare/tests.php');
  return normalizeDiagnosticTests(payload);
}

export async function loadGalleryClient(): Promise<GalleryItem[]> {
  return loadGalleryWithFetcher(fetch);
}

export async function loadGalleryItemsFromPayload(payload: unknown): Promise<GalleryItem[]> {
  const data = payload && typeof payload === 'object' ? (payload as { data?: unknown }).data : undefined;
  return normalizeGalleryItems(data);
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

export interface DiagnosticBookingResponse {
  status: string;
  message?: string;
  emailSent?: boolean;
  booking?: {
    id: string;
    testId: string;
    testName: string;
    price: number;
    collectionMethod: string;
    date: string;
    timeSlot: string;
    patientName: string;
    patientEmail: string;
    patientPhone: string;
    [key: string]: unknown;
  };
}

export async function submitDiagnosticBooking(
  payload: Record<string, unknown>,
): Promise<DiagnosticBookingResponse> {
  const request = (url: string) =>
    fetchJson<DiagnosticBookingResponse>(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

  try {
    return await request('/api/diagnostic-booking.php');
  } catch (primaryError) {
    // The local Node adapter strips *.php paths and serves the same handler at
    // /api/healthcare/test-bookings. Production PHP handles the .php path above.
    try {
      return await request('/api/healthcare/test-bookings');
    } catch (fallbackError) {
      if (
        fallbackError instanceof ApiError &&
        typeof fallbackError.status === 'number' &&
        fallbackError.status !== 404 &&
        fallbackError.status !== 405
      ) {
        throw fallbackError;
      }
      throw primaryError;
    }
  }
}

export async function loadDonationStats(): Promise<{ stats: DonationStats | null; donations: RecentDonation[] }> {
  try {
    return await loadDonationData(fetch);
  } catch {
    return { stats: null, donations: [] };
  }
}
