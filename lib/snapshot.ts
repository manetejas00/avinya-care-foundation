import snapshotJson from '@/content/catalogue.snapshot.json';
import type { CrowdfundingSnapshot } from '@/content/crowdfunding';
import type { GalleryItem, SnapshotData } from '@/lib/types';

export const SNAPSHOT = snapshotJson as unknown as SnapshotData;

export function getCrowdfundingSnapshot(): CrowdfundingSnapshot | null {
  return SNAPSHOT.crowdfunding ?? null;
}

export function getGallerySnapshot(): GalleryItem[] {
  return SNAPSHOT.galleries ?? [];
}
