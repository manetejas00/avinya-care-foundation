'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminProvider';
import { Button } from '@/components/ui/button';
import { FieldError, Input, Label } from '@/components/ui/field';
import {
  adminChangePassword,
  adminForgotPassword,
  clearAdminToken,
  getAdminToken,
  type AdminUser,
} from '@/lib/admin';
import { isValidEmail } from '@/lib/validation';

type Stage = 'login' | 'forgot' | 'force-password';

const PASSWORD_HINT = 'At least 8 characters with uppercase, lowercase, number and special character.';

export default function AdminLoginPage() {
  const router = useRouter();
  const { status, login } = useAdmin();
  const [stage, setStage] = React.useState<Stage>('login');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');
  const [info, setInfo] = React.useState('');
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Password-change fields (used after temporary-password sign-in and for normal changes)
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  React.useEffect(() => {
    if (status === 'authenticated' && stage === 'login') {
      router.replace('/admin');
    }
  }, [status, stage, router]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    setInfo('');
    const nextErrors: Record<string, string> = {};
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid email address.';
    if (!password) nextErrors.password = 'Enter your password.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const user: AdminUser = await login(email.trim().toLowerCase(), password, remember);
      if (user.must_change_password) {
        setCurrentPassword(password);
        setStage('force-password');
        setPassword('');
        return;
      }
      router.replace('/admin');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    setInfo('');
    if (!isValidEmail(email)) {
      setErrors({ email: 'Enter a valid email address.' });
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      setInfo(await adminForgotPassword(email.trim().toLowerCase()));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to request a password reset.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForceChange = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    const nextErrors: Record<string, string> = {};
    if (!currentPassword) nextErrors.currentPassword = 'Enter your current (temporary) password.';
    if (newPassword.length < 8) nextErrors.newPassword = 'Password must be at least 8 characters.';
    if (newPassword !== confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const token = getAdminToken();
      await adminChangePassword(token, currentPassword, newPassword, confirmPassword);
      clearAdminToken();
      setInfo('Password updated. Sign in again with your new password.');
      setStage('login');
      setPassword('');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      // Refresh provider session state so the guard does not redirect to /admin.
      window.location.reload();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to change your password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-emblem.png"
            alt="Avinya Care Foundation"
            width={64}
            height={64}
            className="mx-auto h-16 w-16 rounded-full"
          />
          <p className="eyebrow mt-3 justify-center">Avinya Care Foundation</p>
          <h1 className="display-title mt-2 text-[2.1rem]">Admin panel</h1>
          <p className="mt-1 text-[0.92rem] text-muted">
            {stage === 'login'
              ? 'Sign in to manage bookings, submissions and site content.'
              : stage === 'forgot'
                ? 'Request a password reset link by email.'
                : 'Your account requires a new password before continuing.'}
          </p>
        </div>

        <div className="rounded-card border border-line bg-white p-6 shadow-soft md:p-7">
          {error ? (
            <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
              {error}
            </p>
          ) : null}
          {info ? (
            <p role="status" className="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800">
              {info}
            </p>
          ) : null}

          {stage === 'login' ? (
            <form onSubmit={handleLogin} noValidate className="space-y-4">
              <div>
                <Label htmlFor="admin-email">Email or username</Label>
                <Input
                  id="admin-email"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'admin-email-error' : undefined}
                />
                <FieldError id="admin-email-error" message={errors.email} />
              </div>
              <div>
                <Label htmlFor="admin-password">Password</Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    aria-invalid={errors.password ? 'true' : undefined}
                    aria-describedby={errors.password ? 'admin-password-error' : undefined}
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-navy-800 hover:bg-paper-100"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
                <FieldError id="admin-password-error" message={errors.password} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <label className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-navy-800">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 accent-[var(--color-blue-600)]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setStage('forgot');
                    setError('');
                    setInfo('');
                    setErrors({});
                  }}
                  className="whitespace-nowrap text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-navy-900"
                >
                  Forgot password?
                </button>
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Signing in…' : 'Sign in'}
                {!submitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
              </Button>
            </form>
          ) : null}

          {stage === 'forgot' ? (
            <form onSubmit={handleForgot} noValidate className="space-y-4">
              <div>
                <Label htmlFor="forgot-email">Account email</Label>
                <Input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'forgot-email-error' : undefined}
                />
                <FieldError id="forgot-email-error" message={errors.email} />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : 'Send reset link'}
              </Button>
              <button
                type="button"
                onClick={() => {
                  setStage('login');
                  setError('');
                  setInfo('');
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-navy-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to sign in
              </button>
            </form>
          ) : null}

          {stage === 'force-password' ? (
            <form onSubmit={handleForceChange} noValidate className="space-y-4">
              <p className="rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-sm text-orange-700">
                <LockKeyhole className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                Set a new password for <strong>{email}</strong>. {PASSWORD_HINT}
              </p>
              <div>
                <Label htmlFor="force-current">Current (temporary) password</Label>
                <Input
                  id="force-current"
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  aria-invalid={errors.currentPassword ? 'true' : undefined}
                  aria-describedby={errors.currentPassword ? 'force-current-error' : undefined}
                />
                <FieldError id="force-current-error" message={errors.currentPassword} />
              </div>
              <div>
                <Label htmlFor="force-new">New password</Label>
                <Input
                  id="force-new"
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  aria-invalid={errors.newPassword ? 'true' : undefined}
                  aria-describedby={errors.newPassword ? 'force-new-error' : 'force-new-hint'}
                />
                <p id="force-new-hint" className="mt-1 text-[0.78rem] text-muted">
                  {PASSWORD_HINT}
                </p>
                <FieldError id="force-new-error" message={errors.newPassword} />
              </div>
              <div>
                <Label htmlFor="force-confirm">Confirm new password</Label>
                <Input
                  id="force-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  aria-invalid={errors.confirmPassword ? 'true' : undefined}
                  aria-describedby={errors.confirmPassword ? 'force-confirm-error' : undefined}
                />
                <FieldError id="force-confirm-error" message={errors.confirmPassword} />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Updating password…' : 'Update password and sign in again'}
              </Button>
            </form>
          ) : null}
        </div>

        <p className="mt-5 text-center text-[0.82rem] text-muted">
          <Link href="/" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
