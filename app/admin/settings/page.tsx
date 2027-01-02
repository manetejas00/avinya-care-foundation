'use client';

import * as React from 'react';
import { RefreshCw, Save } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import { AdminError, AdminPanel } from '@/components/admin/AdminUi';
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction } from '@/lib/admin';
import { BRAND } from '@/content/brand';
import { Button } from '@/components/ui/button';
import { FieldError, Input, Label } from '@/components/ui/field';
import { toast } from 'sonner';

const FIELDS: { key: string; label: string; type?: string; hint?: string; placeholder?: string }[] = [
  { key: 'organization_name', label: 'Organization name' },
  { key: 'tagline', label: 'Tagline / slogan' },
  { key: 'email', label: 'Public email', type: 'email' },
  { key: 'phone', label: 'Public phone' },
  { key: 'whatsapp', label: 'WhatsApp number' },
  { key: 'address', label: 'Address' },
  { key: 'instagram_url', label: 'Instagram URL', type: 'url' },
  { key: 'facebook_url', label: 'Facebook URL', type: 'url' },
  { key: 'linkedin_url', label: 'LinkedIn URL', type: 'url' },
  { key: 'youtube_url', label: 'YouTube URL', type: 'url' },
  { key: 'x_url', label: 'X (Twitter) URL', type: 'url' },
  { key: 'threads_url', label: 'Threads URL', type: 'url' },
];

const DEFAULTS: Record<string, string> = {
  organization_name: BRAND.nameCompact,
  tagline: BRAND.slogan,
  email: BRAND.email,
  phone: BRAND.phoneDisplay,
  whatsapp: BRAND.phoneDisplay,
  address: `${BRAND.addressLine1}, ${BRAND.addressLine2}`,
  instagram_url: BRAND.socials.instagram.href,
  facebook_url: '',
  linkedin_url: '',
  youtube_url: BRAND.socials.youtube.href,
  x_url: BRAND.socials.x.href,
  threads_url: BRAND.socials.threads.href,
};

export default function AdminSettingsPage() {
  const { user, token } = useAdmin();
  const [values, setValues] = React.useState<Record<string, string>>(DEFAULTS);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const isAdmin = String(user?.role || '').toLowerCase() === 'admin';

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/site-settings', { cache: 'no-store' });
      const json = (await response.json()) as { status?: string; settings?: Record<string, unknown> };
      if (json?.status === 'ok' && json.settings) {
        setValues((current) => {
          const next = { ...current };
          FIELDS.forEach(({ key }) => {
            const value = json.settings?.[key];
            next[key] = value === null || value === undefined ? '' : String(value);
          });
          return next;
        });
      }
    } catch {
      setError('Unable to load the current settings. Showing the default values.');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!token || saving) return;
    const nextErrors: Record<string, string> = {};
    if (!values.organization_name.trim()) nextErrors.organization_name = 'Organization name is required.';
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,63}$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.';
    FIELDS.filter((field) => field.type === 'url').forEach(({ key, label }) => {
      const value = values[key]?.trim();
      if (value && !/^https?:\/\//i.test(value)) nextErrors[key] = `${label} must start with http:// or https://`;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    try {
      const settings: Record<string, string> = {};
      FIELDS.forEach(({ key }) => {
        settings[key] = (values[key] ?? '').trim();
      });
      await adminDataAction(token, 'save_site_settings', { settings });
      toast.success('Site settings saved.');
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Site settings"
        description="Public organization and contact details. These values override the default contact information on the website when configured."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Reload
          </Button>
        }
      />

      {error ? <AdminError message={error} onRetry={load} /> : null}
      {!isAdmin ? (
        <p role="note" className="rounded-card border border-orange-100 bg-orange-50 p-4 text-sm text-orange-700">
          Only administrators can save site settings. The fields below are read-only for your role.
        </p>
      ) : null}

      <AdminPanel>
        <form onSubmit={save} noValidate className="grid gap-5 md:grid-cols-2">
          {FIELDS.map(({ key, label, type, hint }) => (
            <div key={key} className={key === 'address' || key === 'tagline' ? 'md:col-span-2' : undefined}>
              <Label htmlFor={`setting-${key}`}>{label}</Label>
              <Input
                id={`setting-${key}`}
                type={type || 'text'}
                value={values[key] ?? ''}
                readOnly={!isAdmin}
                onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                aria-invalid={errors[key] ? 'true' : undefined}
                aria-describedby={errors[key] ? `setting-${key}-error` : undefined}
                className={isAdmin ? '' : 'bg-paper-100 text-muted'}
              />
              <FieldError id={`setting-${key}-error`} message={errors[key]} />
              {hint ? <p className="mt-1 text-[0.76rem] text-muted">{hint}</p> : null}
            </div>
          ))}
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <p className="max-w-[60ch] text-[0.82rem] text-muted">
              Credentials, SMTP passwords, database access and analytics keys stay server-only in the host
              environment file — they are never editable here.
            </p>
            {isAdmin ? (
              <Button type="submit" variant="accent" disabled={saving || loading} aria-busy={saving}>
                <Save className="h-4 w-4" aria-hidden="true" /> {saving ? 'Saving…' : 'Save settings'}
              </Button>
            ) : null}
          </div>
        </form>
      </AdminPanel>

      <AdminPanel>
        <div className="space-y-4">
          <div>
            <h3 className="text-[1rem] font-semibold text-ink-900">Google Forms → Database sync</h3>
            <p className="mt-1 text-[0.84rem] text-muted">
              Google Form responses are saved to <code>form_submissions</code> through secure server endpoints. Connect each Google Form using Google Apps Script (on form submit) and send the form ID + response ID.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[10px] border border-line bg-paper-50 p-4 text-[0.84rem]">
              <p className="font-semibold text-ink-900">Membership / Camp pre-registration webhook</p>
              <p className="mt-1 break-all text-muted">POST <code>/api/google-form-sync.php</code></p>
              <p className="mt-2 text-muted">Headers: <code>Authorization: Bearer &lt;GOOGLE_FORM_SYNC_SECRET&gt;</code></p>
              <p className="mt-1 text-muted">Body: <code>{`{"formId":"...","responseId":"...","name":"...","phone":"...","email":"...","consent":true}`}</code></p>
              <p className="mt-2 text-muted">Server env needed: <code>GOOGLE_FORM_SYNC_SECRET</code>, <code>GOOGLE_MEMBERSHIP_FORM_ID</code>, <code>GOOGLE_PREREGISTRATION_FORM_ID</code>.</p>
            </div>
            <div className="rounded-[10px] border border-line bg-paper-50 p-4 text-[0.84rem]">
              <p className="font-semibold text-ink-900">Volunteer webhook</p>
              <p className="mt-1 break-all text-muted">POST <code>/api/google-volunteer-sync.php</code></p>
              <p className="mt-2 text-muted">Uses HMAC headers (<code>X-Avinya-Timestamp</code>, <code>X-Avinya-Signature</code>) with <code>GOOGLE_FORMS_SYNC_SECRET</code>.</p>
              <p className="mt-2 text-muted">Saved records appear in Admin → Submissions as Volunteer / Membership / Camp pre-registration.</p>
            </div>
          </div>
          <p className="text-[0.8rem] text-muted">Do not paste secrets here. Set secrets in Hostinger env/private config. After setup, submit one test response and confirm it appears in Submissions.</p>
        </div>
      </AdminPanel>
    </div>
  );
}
