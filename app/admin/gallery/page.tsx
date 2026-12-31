'use client';

import * as React from 'react';
import { ArrowDown, ArrowUp, RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  ConfirmButton,
  SearchField,
  StatusPill,
  Td,
  Th,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction, type AdminGallery } from '@/lib/admin';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminGalleryPage() {
  const { overview, loading, error, reload, token } = useAdminData();
  const { user } = useAdmin();
  const [search, setSearch] = React.useState('');
  const [busyId, setBusyId] = React.useState('');

  const canManage = ['admin', 'manager'].includes(String(user?.role || '').toLowerCase());
  const items = React.useMemo(() => {
    const list = [...(overview?.data.galleriesCatalog ?? [])];
    return list.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return a.title.localeCompare(b.title);
    });
  }, [overview]);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) =>
      [item.id, item.title, item.category, item.location, item.description].join(' ').toLowerCase().includes(query),
    );
  }, [items, search]);

  const runAction = async (id: string, action: string, payload: Record<string, unknown>, success: string) => {
    if (!token) return;
    setBusyId(id);
    try {
      await adminDataAction(token, action, payload);
      toast.success(success);
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to update the gallery.');
    } finally {
      setBusyId('');
    }
  };

  const togglePublished = (item: AdminGallery) =>
    runAction(
      item.id,
      'toggle_gallery_published',
      { id: item.id, is_published: !item.isPublished },
      `"${item.title}" ${item.isPublished ? 'unpublished' : 'published'}.`,
    );

  const remove = (item: AdminGallery) => runAction(item.id, 'delete_gallery', { id: item.id }, `"${item.title}" deleted.`);

  const move = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    const orders = next.map((item, position) => ({ id: item.id, sort_order: position + 1 }));
    await runAction(items[index].id, 'reorder_galleries', { orders }, 'Gallery order updated.');
  };

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Gallery"
        description="Community work media shown on the gallery page. Archive records with unverified event details are automatically neutralised on the public website."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search title, category or location…" />
        {!canManage ? <p className="text-[0.82rem] text-muted">Only administrators and managers can modify gallery items.</p> : null}
      </div>

      {loading && items.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-sand-200" aria-label="Loading gallery" />
      ) : filtered.length === 0 ? (
        <AdminEmpty title="No gallery items found" description="Try a different search term." />
      ) : (
        <AdminTable caption="Gallery items">
          <thead>
            <tr>
              <Th><span className="sr-only">Preview</span></Th>
              <Th>Title</Th>
              <Th>Category</Th>
              <Th>Published</Th>
              <Th>Order</Th>
              <Th><span className="sr-only">Actions</span></Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const index = items.indexOf(item);
              const busy = busyId === item.id;
              return (
                <tr key={item.id}>
                  <Td className="w-24">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.altText || item.title}
                        loading="lazy"
                        className="h-14 w-20 rounded-lg border border-line object-cover"
                        onError={(event) => {
                          (event.currentTarget as HTMLImageElement).style.visibility = 'hidden';
                        }}
                      />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </Td>
                  <Td>
                    <span className="block font-semibold text-navy-900">{item.title || item.id}</span>
                    <span className="block font-mono text-[0.72rem] text-muted">{item.id}</span>
                    {item.description ? <span className="mt-1 line-clamp-2 block max-w-[22rem] text-[0.8rem] text-muted">{item.description}</span> : null}
                  </Td>
                  <Td className="text-muted">
                    {item.category}
                    {item.isFeatured ? <span className="mt-1 block text-[0.72rem] font-bold uppercase tracking-[0.08em] text-orange-700">Featured</span> : null}
                  </Td>
                  <Td><StatusPill status={item.isPublished ? 'published' : 'draft'} /></Td>
                  <Td className="text-muted">{item.sortOrder}</Td>
                  <Td>
                    {canManage ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busy}
                          onClick={() => togglePublished(item)}
                        >
                          {item.isPublished ? 'Unpublish' : 'Publish'}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busy || index === 0}
                          onClick={() => move(index, -1)}
                          aria-label={`Move ${item.title} up`}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busy || index === items.length - 1}
                          onClick={() => move(index, 1)}
                          aria-label={`Move ${item.title} down`}
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <ConfirmButton disabled={busy} onConfirm={() => remove(item)}>
                          Delete
                        </ConfirmButton>
                      </div>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </AdminTable>
      )}
    </div>
  );
}
