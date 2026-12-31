'use client';

import * as React from 'react';
import { Pencil, Plus, RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  ConfirmButton,
  SearchField,
  Td,
  Th,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction, type AdminTest } from '@/lib/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FieldError, Input, Label, Textarea } from '@/components/ui/field';
import { formatCurrency } from '@/lib/format';
import { toast } from 'sonner';

interface TestFormState {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: string;
  originalPrice: string;
  b2bPrice: string;
  avinyaSubsidy: string;
  sampleType: string;
  reportTurnaround: string;
  preparation: string;
  icon: string;
  badge: string;
  testsIncludedText: string;
  homeCollection: boolean;
  centreVisit: boolean;
  isPriority: boolean;
}

const EMPTY_FORM: TestFormState = {
  id: '',
  name: '',
  category: 'Full Body Checkup',
  tagline: '',
  description: '',
  price: '',
  originalPrice: '',
  b2bPrice: '',
  avinyaSubsidy: '',
  sampleType: 'Blood / Serum Sample',
  reportTurnaround: '24 Hours',
  preparation: '',
  icon: '🧪',
  badge: '',
  testsIncludedText: '',
  homeCollection: true,
  centreVisit: true,
  isPriority: false,
};

function formFromTest(test: AdminTest): TestFormState {
  return {
    id: test.id,
    name: test.name,
    category: test.category,
    tagline: test.tagline,
    description: test.description,
    price: String(test.price || ''),
    originalPrice: String(test.originalPrice || ''),
    b2bPrice: String(test.b2bPrice || ''),
    avinyaSubsidy: test.avinyaSubsidy,
    sampleType: test.sampleType,
    reportTurnaround: test.reportTurnaround,
    preparation: test.preparation,
    icon: test.icon,
    badge: test.badge,
    testsIncludedText: test.testsIncluded.join('\n'),
    homeCollection: test.homeCollection,
    centreVisit: test.centreVisit,
    isPriority: test.isPriority,
  };
}

export default function AdminTestsPage() {
  const { overview, loading, error, reload, token } = useAdminData();
  const { user } = useAdmin();
  const [search, setSearch] = React.useState('');
  const [form, setForm] = React.useState<TestFormState | null>(null);
  const [isNew, setIsNew] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [saving, setSaving] = React.useState(false);

  const isAdmin = String(user?.role || '').toLowerCase() === 'admin';
  const tests = overview?.data.testsCatalog ?? [];

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return tests;
    return tests.filter((test) =>
      [test.id, test.name, test.category, test.tagline, test.description].join(' ').toLowerCase().includes(query),
    );
  }, [tests, search]);

  const openNew = () => {
    setForm({ ...EMPTY_FORM, id: `test-${Date.now().toString(36)}` });
    setIsNew(true);
    setErrors({});
  };

  const openEdit = (test: AdminTest) => {
    setForm(formFromTest(test));
    setIsNew(false);
    setErrors({});
  };

  const update = <K extends keyof TestFormState>(key: K, value: TestFormState[K]) => {
    setForm((current) => (current ? { ...current, [key]: value } : current));
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form || !token || saving) return;
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Test name is required.';
    const price = Number(form.price);
    if (!Number.isFinite(price) || price <= 0) nextErrors.price = 'Enter a positive selling price.';
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(form.id.trim())) {
      nextErrors.id = 'Test ID must start with a letter or number and use letters, numbers, dashes or underscores.';
    }
    const originalPrice = Number(form.originalPrice || 0);
    if (Number.isFinite(originalPrice) && originalPrice > 0 && originalPrice < price) {
      nextErrors.originalPrice = 'Original price cannot be lower than the selling price.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const included = form.testsIncludedText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const testPayload = {
      id: form.id.trim(),
      test_id: form.id.trim(),
      name: form.name.trim(),
      category: form.category.trim() || 'Diagnostic tests',
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      price,
      original_price: originalPrice || 0,
      originalPrice: originalPrice || 0,
      b2b_price: Number(form.b2bPrice || 0) || 0,
      b2bPrice: Number(form.b2bPrice || 0) || 0,
      avinya_subsidy: form.avinyaSubsidy.trim(),
      avinyaSubsidy: form.avinyaSubsidy.trim(),
      testsIncluded: included,
      preparation: form.preparation.trim(),
      report_turnaround: form.reportTurnaround.trim(),
      reportTurnaround: form.reportTurnaround.trim(),
      sample_type: form.sampleType.trim(),
      sampleType: form.sampleType.trim(),
      icon: form.icon.trim() || '🧪',
      home_collection: form.homeCollection,
      homeCollection: form.homeCollection,
      centre_visit: form.centreVisit,
      centreVisit: form.centreVisit,
      is_priority: form.isPriority,
      isPriority: form.isPriority,
      badge: form.badge.trim(),
    };

    setSaving(true);
    try {
      await adminDataAction(token, 'save_test', { test: testPayload });
      toast.success(`${form.name.trim()} saved.`);
      setForm(null);
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to save the test.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (test: AdminTest) => {
    if (!token) return;
    try {
      await adminDataAction(token, 'delete_test', { id: test.id });
      toast.success(`${test.name} deleted.`);
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to delete the test.');
    }
  };

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Diagnostic tests"
        description="Catalogue entries shown on the diagnostic tests page. Public display copy is additionally normalised with the safer confirmation wording at build time."
        actions={
          <>
            <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
            </Button>
            {isAdmin ? (
              <Button type="button" variant="accent" size="sm" onClick={openNew}>
                <Plus className="h-4 w-4" aria-hidden="true" /> Add test
              </Button>
            ) : null}
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search test name, ID or category…" />
        {!isAdmin ? (
          <p className="text-[0.82rem] text-muted">Only administrators can add, edit or delete tests.</p>
        ) : (
          <p className="text-[0.82rem] text-muted">
            {filtered.length} of {tests.length} tests · after saving, refresh the public snapshot with{' '}
            <code className="rounded bg-paper-100 px-1.5 py-0.5">npm run snapshot</code>.
          </p>
        )}
      </div>

      {loading && tests.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading tests" />
      ) : filtered.length === 0 ? (
        <AdminEmpty title="No diagnostic tests found" description="Try a different search term." />
      ) : (
        <AdminTable caption="Diagnostic tests catalogue">
          <thead>
            <tr>
              <Th>Test</Th>
              <Th>Category</Th>
              <Th>Price</Th>
              <Th>Included</Th>
              <Th>Collection</Th>
              <Th><span className="sr-only">Actions</span></Th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 200).map((test) => (
              <tr key={test.id}>
                <Td>
                  <span className="block font-semibold text-forest-900">{test.name}</span>
                  <span className="block font-mono text-[0.74rem] text-muted">{test.id}</span>
                  {test.isPriority ? <Badge tone="orange" className="mt-1">Priority</Badge> : null}
                </Td>
                <Td className="text-muted">{test.category}</Td>
                <Td className="whitespace-nowrap font-semibold text-forest-900">{formatCurrency(test.price)}</Td>
                <Td className="text-muted">{test.testsIncluded.length} items</Td>
                <Td className="text-[0.8rem] text-muted">
                  {test.homeCollection ? 'Home' : ''}
                  {test.homeCollection && test.centreVisit ? ' · ' : ''}
                  {test.centreVisit ? 'Centre' : ''}
                  {!test.homeCollection && !test.centreVisit ? '—' : ''}
                </Td>
                <Td>
                  {isAdmin ? (
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="outline" size="sm" onClick={() => openEdit(test)} aria-label={`Edit ${test.name}`}>
                        <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                      </Button>
                      <ConfirmButton onConfirm={() => remove(test)}>Delete</ConfirmButton>
                    </div>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </Td>
              </tr>
            ))}
          </tbody>
        </AdminTable>
      )}

      <Dialog open={Boolean(form)} onOpenChange={(open) => (!open ? setForm(null) : undefined)}>
        {form ? (
          <DialogContent className="max-w-3xl">
            <div className="border-b border-line/80 bg-paper-50 px-6 pb-5 pt-6">
              <DialogHeader>
                <DialogTitle>{isNew ? 'Add diagnostic test' : `Edit ${form.name || form.id}`}</DialogTitle>
                <DialogDescription>
                  Values are saved to the diagnostic tests catalogue through the existing admin API.
                </DialogDescription>
              </DialogHeader>
            </div>
            <form onSubmit={save} noValidate className="overflow-y-auto px-6 py-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="test-name">Test name *</Label>
                  <Input
                    id="test-name"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'test-name-error' : undefined}
                  />
                  <FieldError id="test-name-error" message={errors.name} />
                </div>
                <div>
                  <Label htmlFor="test-id">Test ID</Label>
                  <Input
                    id="test-id"
                    value={form.id}
                    readOnly={!isNew}
                    onChange={(event) => update('id', event.target.value)}
                    aria-invalid={errors.id ? 'true' : undefined}
                    aria-describedby={errors.id ? 'test-id-error' : undefined}
                    className={isNew ? '' : 'bg-paper-100 text-muted'}
                  />
                  <FieldError id="test-id-error" message={errors.id} />
                </div>
                <div>
                  <Label htmlFor="test-category">Category</Label>
                  <Input id="test-category" value={form.category} onChange={(event) => update('category', event.target.value)} />
                </div>
                <div>
                  <Label htmlFor="test-price">Selling price (₹) *</Label>
                  <Input
                    id="test-price"
                    type="number"
                    min={1}
                    step="0.01"
                    value={form.price}
                    onChange={(event) => update('price', event.target.value)}
                    aria-invalid={errors.price ? 'true' : undefined}
                    aria-describedby={errors.price ? 'test-price-error' : undefined}
                  />
                  <FieldError id="test-price-error" message={errors.price} />
                </div>
                <div>
                  <Label htmlFor="test-original">Original price (₹)</Label>
                  <Input
                    id="test-original"
                    type="number"
                    min={0}
                    step="0.01"
                    value={form.originalPrice}
                    onChange={(event) => update('originalPrice', event.target.value)}
                    aria-invalid={errors.originalPrice ? 'true' : undefined}
                    aria-describedby={errors.originalPrice ? 'test-original-error' : undefined}
                  />
                  <FieldError id="test-original-error" message={errors.originalPrice} />
                </div>
                <div>
                  <Label htmlFor="test-b2b">Internal B2B price (₹)</Label>
                  <Input
                    id="test-b2b"
                    type="number"
                    min={0}
                    step="0.01"
                    value={form.b2bPrice}
                    onChange={(event) => update('b2bPrice', event.target.value)}
                    aria-describedby="test-b2b-hint"
                  />
                  <p id="test-b2b-hint" className="mt-1 text-[0.76rem] text-muted">Internal field — never shown on the public website.</p>
                </div>
                <div>
                  <Label htmlFor="test-turnaround">Report turnaround</Label>
                  <Input id="test-turnaround" value={form.reportTurnaround} onChange={(event) => update('reportTurnaround', event.target.value)} />
                </div>
                <div>
                  <Label htmlFor="test-sample">Sample type</Label>
                  <Input id="test-sample" value={form.sampleType} onChange={(event) => update('sampleType', event.target.value)} />
                </div>
                <div>
                  <Label htmlFor="test-icon">Icon</Label>
                  <Input id="test-icon" value={form.icon} onChange={(event) => update('icon', event.target.value)} maxLength={4} />
                </div>
                <div>
                  <Label htmlFor="test-badge">Badge</Label>
                  <Input id="test-badge" value={form.badge} onChange={(event) => update('badge', event.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="test-tagline">Tagline</Label>
                  <Input id="test-tagline" value={form.tagline} onChange={(event) => update('tagline', event.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="test-description">Description</Label>
                  <Textarea id="test-description" rows={3} value={form.description} onChange={(event) => update('description', event.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="test-included">Tests included (one per line)</Label>
                  <Textarea
                    id="test-included"
                    rows={5}
                    value={form.testsIncludedText}
                    onChange={(event) => update('testsIncludedText', event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="test-prep">Preparation instructions</Label>
                  <Textarea id="test-prep" rows={2} value={form.preparation} onChange={(event) => update('preparation', event.target.value)} />
                </div>
              </div>

              <fieldset className="mt-4 flex flex-wrap gap-5">
                <legend className="sr-only">Collection options</legend>
                <label className="inline-flex items-center gap-2 text-sm text-forest-800">
                  <input type="checkbox" checked={form.homeCollection} onChange={(event) => update('homeCollection', event.target.checked)} className="h-4 w-4 accent-[var(--color-sage-600)]" />
                  Home sample collection
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-forest-800">
                  <input type="checkbox" checked={form.centreVisit} onChange={(event) => update('centreVisit', event.target.checked)} className="h-4 w-4 accent-[var(--color-sage-600)]" />
                  Diagnostic centre visit
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-forest-800">
                  <input type="checkbox" checked={form.isPriority} onChange={(event) => update('isPriority', event.target.checked)} className="h-4 w-4 accent-[var(--color-sage-600)]" />
                  Priority test
                </label>
              </fieldset>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={() => setForm(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="accent" disabled={saving} aria-busy={saving}>
                  {saving ? 'Saving…' : isNew ? 'Create test' : 'Save changes'}
                </Button>
              </div>
            </form>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}
