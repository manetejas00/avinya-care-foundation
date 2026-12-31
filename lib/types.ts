import type { DiagnosticTest } from '@/content/diagnostics';
import type { CrowdfundingCampaign, CrowdfundingSnapshot } from '@/content/crowdfunding';

export interface GalleryItem {
  id: string;
  gallery_id?: string;
  title: string;
  slug?: string;
  category: string;
  short_description: string;
  description: string;
  image: string;
  video?: string;
  media_type?: string;
  alt_text?: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  event_date?: string | null;
  location?: string | null;
  created_at?: string;
  updated_at?: string;
  has_details?: boolean;
  image_only?: boolean;
  external_link?: string;
  photographer?: string;
  created_by?: string;
  updated_by?: string;
}

export interface SnapshotData {
  generatedAt: string;
  tests: DiagnosticTest[];
  crowdfunding: CrowdfundingSnapshot | null;
  galleries: GalleryItem[];
}

export function adminUnusedFields(campaign: CrowdfundingCampaign): CrowdfundingCampaign {
  return campaign;
}
