'use client';

import * as React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { CampStatusOverride, HealthCamp } from '@/content/camps';
import { AdminPanel, ConfirmButton } from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/field';
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction } from '@/lib/admin';
import { toast } from 'sonner';

type CampForm = Partial<Omit<HealthCamp, 'statusOverride'>> & { isPublished?: boolean; statusOverride?: CampStatusOverride | '' };

const EMPTY: CampForm = {
  id: '', slug: '', title: '', category: 'Cancer Awareness & Screening', startDate: '', endDate: '', startTime: '09:00', endTime: '16:00',
  timeLabel: '9:00 AM – 4:00 PM IST', venue: '', address: '', city: '', description: '', services: [], eligibility: [],
  registrationNotes: '', formUrl: '', registrationDeadline: '', registrationOpen: true, capacity: null, statusOverride: '', isPublished: true, featured: false, images: [],
};

export function CampManager({ onChanged }: { onChanged?: () => void }) {
  const { token } = useAdmin();
  const [camps, setCamps] = React.useState<CampForm[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [editing, setEditing] = React.useState<CampForm | null>(null);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/camps', { cache: 'no-store', headers: { Accept: 'application/json' } });
      const json = await res.json();
      if (json?.status === 'ok' && Array.isArray(json.camps)) setCamps(json.camps);
    } catch { /* keep empty */ } finally { setLoading(false); }
  }, []);
  React.useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!editing || !token || saving) return;
    if (!editing.title?.trim()) { toast.error('Enter a camp title.'); return; }
    setSaving(true);
    try {
      await adminDataAction(token, 'save_camp', { camp: editing });
      toast.success('Camp saved.');
      setEditing(null);
      await load();
      onChanged?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save camp.');
    } finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    if (!token || !id) return;
    try {
      await adminDataAction(token, 'delete_camp', { id });
      toast.success('Camp deleted.');
      await load();
      onChanged?.();
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Unable to delete camp.'); }
  };

  const field = (key: keyof CampForm, value: unknown) => setEditing((c) => (c ? { ...c, [key]: value } : c));

  return (
    <AdminPanel>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[1.05rem] font-extrabold text-navy-900">Manage camps</h2>
          <p className="mt-1 text-[0.82rem] text-muted">Create upcoming camps, add Google Form pre-registration links, publish/unpublish and edit camp detail pages.</p>
        </div>
        <Button type="button" variant="primary" size="sm" onClick={() => setEditing({ ...EMPTY })}>
          <Plus className="h-4 w-4" aria-hidden="true" /> Add camp
        </Button>
      </div>
      {loading ? <div className="h-24 animate-pulse rounded-card bg-paper-200" /> : camps.length === 0 ? (
        <p className="text-sm text-muted">No camps yet. Add the first camp.</p>
      ) : (
        <ul className="divide-y divide-line/70">
          {camps.map((camp) => (
            <li key={camp.id || camp.slug} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900">{camp.title}</p>
                <p className="text-[0.78rem] text-muted">{camp.startDate} · {camp.category} · {camp.isPublished === false ? 'Draft' : 'Published'}{camp.formUrl ? ' · Google Form linked' : ' · no form'}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditing({ ...EMPTY, ...camp })}>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                </Button>
                <ConfirmButton onConfirm={() => remove(camp.id || '')} confirmLabel="Confirm delete">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
                </ConfirmButton>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={Boolean(editing)} onOpenChange={(open) => (!open ? setEditing(null) : undefined)}>
        {editing ? (
          <DialogContent className="max-w-3xl">
            <div className="border-b border-line/80 bg-paper-50 px-6 pb-4 pt-6">
              <DialogHeader>
                <DialogTitle>{editing.id ? 'Edit camp' : 'Add camp'}</DialogTitle>
                <DialogDescription>Fields marked * are required. Dates and times use IST.</DialogDescription>
              </DialogHeader>
            </div>
            <div className="max-h-[70dvh] space-y-4 overflow-y-auto px-6 py-5 text-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label htmlFor="camp-title">Camp title *</Label><Input id="camp-title" value={editing.title || ''} onChange={(e) => field('title', e.target.value)} /></div>
                <div><Label htmlFor="camp-slug">Slug</Label><Input id="camp-slug" value={editing.slug || ''} onChange={(e) => field('slug', e.target.value)} placeholder="auto from title" /></div>
                <div><Label htmlFor="camp-category">Category</Label><Input id="camp-category" value={editing.category || ''} onChange={(e) => field('category', e.target.value)} /></div>
                <div><Label htmlFor="camp-status">Status override</Label>
                  <Select id="camp-status" value={editing.statusOverride || ''} onChange={(e) => field('statusOverride', e.target.value)}>
                    <option value="">Automatic from date</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="registration-closed">Registration closed</option>
                    <option value="cancelled">Cancelled</option>
                  </Select>
                </div>
                <div><Label htmlFor="camp-start">Start date *</Label><Input id="camp-start" type="date" value={editing.startDate || ''} onChange={(e) => field('startDate', e.target.value)} /></div>
                <div><Label htmlFor="camp-end">End date</Label><Input id="camp-end" type="date" value={editing.endDate || ''} onChange={(e) => field('endDate', e.target.value)} /></div>
                <div><Label htmlFor="camp-start-time">Start time (HH:MM)</Label><Input id="camp-start-time" value={editing.startTime || ''} onChange={(e) => field('startTime', e.target.value)} /></div>
                <div><Label htmlFor="camp-end-time">End time (HH:MM)</Label><Input id="camp-end-time" value={editing.endTime || ''} onChange={(e) => field('endTime', e.target.value)} /></div>
                <div><Label htmlFor="camp-time-label">Time label</Label><Input id="camp-time-label" value={editing.timeLabel || ''} onChange={(e) => field('timeLabel', e.target.value)} /></div>
                <div><Label htmlFor="camp-venue">Venue</Label><Input id="camp-venue" value={editing.venue || ''} onChange={(e) => field('venue', e.target.value)} /></div>
                <div><Label htmlFor="camp-address">Address</Label><Input id="camp-address" value={editing.address || ''} onChange={(e) => field('address', e.target.value)} /></div>
                <div><Label htmlFor="camp-city">City</Label><Input id="camp-city" value={editing.city || ''} onChange={(e) => field('city', e.target.value)} /></div>
                <div className="sm:col-span-2"><Label htmlFor="camp-desc">Description</Label><Textarea id="camp-desc" rows={3} value={editing.description || ''} onChange={(e) => field('description', e.target.value)} /></div>
                <div><Label htmlFor="camp-form">Google Form URL</Label><Input id="camp-form" value={editing.formUrl || ''} onChange={(e) => field('formUrl', e.target.value)} placeholder="https://docs.google.com/forms/..." /></div>
                <div><Label htmlFor="camp-deadline">Registration deadline</Label><Input id="camp-deadline" value={editing.registrationDeadline || ''} onChange={(e) => field('registrationDeadline', e.target.value)} placeholder="2027-03-01T16:00:00+05:30" /></div>
                <div><Label htmlFor="camp-services">Services (one per line)</Label><Textarea id="camp-services" rows={3} value={(editing.services || []).join('\n')} onChange={(e) => field('services', e.target.value.split('\n').map((v) => v.trim()).filter(Boolean))} /></div>
                <div><Label htmlFor="camp-eligibility">Eligibility notes (one per line)</Label><Textarea id="camp-eligibility" rows={3} value={(editing.eligibility || []).join('\n')} onChange={(e) => field('eligibility', e.target.value.split('\n').map((v) => v.trim()).filter(Boolean))} /></div>
                <div className="sm:col-span-2"><Label htmlFor="camp-notes">Registration instructions</Label><Textarea id="camp-notes" rows={2} value={editing.registrationNotes || ''} onChange={(e) => field('registrationNotes', e.target.value)} /></div>
                <div className="sm:col-span-2"><Label htmlFor="camp-images">Image URLs (one per line)</Label><Textarea id="camp-images" rows={2} value={(editing.images || []).join('\n')} onChange={(e) => field('images', e.target.value.split('\n').map((v) => v.trim()).filter(Boolean))} /></div>
              </div>
              <div className="flex flex-wrap gap-5">
                <label className="inline-flex items-center gap-2"><input type="checkbox" checked={editing.registrationOpen !== false} onChange={(e) => field('registrationOpen', e.target.checked)} /> Registration open</label>
                <label className="inline-flex items-center gap-2"><input type="checkbox" checked={editing.isPublished !== false} onChange={(e) => field('isPublished', e.target.checked)} /> Published</label>
                <label className="inline-flex items-center gap-2"><input type="checkbox" checked={Boolean(editing.featured)} onChange={(e) => field('featured', e.target.checked)} /> Featured</label>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setEditing(null)} disabled={saving}>Cancel</Button>
                <Button type="button" variant="primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save camp'}</Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </AdminPanel>
  );
}
