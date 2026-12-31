import snapshotJson from '@/content/catalogue.snapshot.json';
import type { DiagnosticTest } from '@/content/diagnostics';
import type { CrowdfundingSnapshot } from '@/content/crowdfunding';
import type { GalleryItem, SnapshotData } from '@/lib/types';

export const SNAPSHOT = snapshotJson as unknown as SnapshotData;

export function getAllTests(): DiagnosticTest[] {
  return SNAPSHOT.tests ?? [];
}

export function getTestById(id: string): DiagnosticTest | undefined {
  return getAllTests().find((test) => test.id === id);
}

export function getCrowdfundingSnapshot(): CrowdfundingSnapshot | null {
  return SNAPSHOT.crowdfunding ?? null;
}

export function getGallerySnapshot(): GalleryItem[] {
  return SNAPSHOT.galleries ?? [];
}
