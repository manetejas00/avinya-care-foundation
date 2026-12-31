import { ApiError } from '@/lib/http';

export const ADMIN_TOKEN_KEY = 'avinya_admin_token';

export interface AdminUser {
  userId?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  status?: string;
  must_change_password?: boolean;
  last_login?: string;
  [key: string]: unknown;
}

export function getAdminToken(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(ADMIN_TOKEN_KEY) || window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token: string, remember: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (remember) {
      window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    } else {
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
      window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    /* Storage may be unavailable. */
  }
}

export function clearAdminToken(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    window.localStorage.removeItem('admin_token');
    window.sessionStorage.removeItem('admin_token');
  } catch {
    /* ignore */
  }
}

interface AdminAuthResponse {
  status: string;
  message?: string;
  token?: string;
  user?: AdminUser;
  authenticated?: boolean;
  [key: string]: unknown;
}

async function postJson(url: string, body: Record<string, unknown>, token?: string): Promise<Record<string, unknown>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body), cache: 'no-store' });
  const text = (await response.text()).trim();
  let json: Record<string, unknown> = {};
  if (text) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new ApiError('The server returned an invalid response.', response.status);
    }
  }
  if (!response.ok || json.status !== 'ok') {
    throw new ApiError(String(json.message || `Request failed (${response.status}).`), response.status);
  }
  return json;
}

export async function adminAuthRequest(
  action: string,
  payload: Record<string, unknown> = {},
  token?: string,
): Promise<AdminAuthResponse> {
  const json = await postJson('/api/admin-auth.php', { action, ...payload }, token);
  return json as AdminAuthResponse;
}

export async function adminLogin(email: string, password: string): Promise<{ token: string; user: AdminUser }> {
  const json = await adminAuthRequest('login', { email, password });
  if (!json.token || !json.user) throw new ApiError('Sign-in response was incomplete.');
  return { token: json.token, user: json.user };
}

export async function adminVerify(token: string): Promise<AdminUser | null> {
  try {
    const json = await adminAuthRequest('verify', { token }, token);
    return json.user ?? null;
  } catch (cause) {
    if (cause instanceof ApiError && (cause.status === 401 || cause.status === 403)) return null;
    throw cause;
  }
}

export async function adminLogout(token: string): Promise<void> {
  try {
    await adminAuthRequest('logout', {}, token);
  } catch {
    /* Logout is best-effort; local token is always cleared. */
  }
}

export async function adminForgotPassword(email: string): Promise<string> {
  const json = await adminAuthRequest('forgot_password', { email });
  return String(json.message || 'If an account exists with this email address, a password reset link has been sent.');
}

export async function adminChangePassword(
  token: string,
  currentPassword: string,
  newPassword: string,
  confirmPassword: string,
): Promise<string> {
  const json = await adminAuthRequest(
    'change_password',
    { currentPassword, newPassword, confirmPassword },
    token,
  );
  return String(json.message || 'Password changed successfully.');
}

// ---------------------------------------------------------------------------
// Data shapes (PHP returns snake_case rows; the Node adapter returns camelCase)
// ---------------------------------------------------------------------------

type Raw = Record<string, unknown>;

function asRaw(value: unknown): Raw {
  return value && typeof value === 'object' ? (value as Raw) : {};
}

function str(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value);
}

function firstStr(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === 'string' && value.trim() !== '') return value;
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  }
  return '';
}

function bool(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;
  const text = str(value).toLowerCase();
  return ['1', 'true', 'yes', 'active', 'published'].includes(text);
}

function num(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export interface AdminSubmission {
  id: string;
  formType: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  frequency: string;
  pan: string;
  transactionId: string;
  organization: string;
  category: string;
  interest: string;
  message: string;
  paymentStatus: string;
  isAnonymous: boolean;
  userEmailSent: boolean | null;
  adminEmailSent: boolean | null;
  deliveryStatus: string;
  createdAt: string;
  raw: Raw;
}

function normalizeSubmission(item: unknown): AdminSubmission {
  const raw = asRaw(item);
  const flag = (value: unknown): boolean | null => {
    if (value === null || value === undefined || value === '') return null;
    return bool(value);
  };
  return {
    id: firstStr(raw.submission_id, raw.submissionId, raw.id),
    formType: firstStr(raw.form_type, raw.formType, 'contact').toLowerCase(),
    name: firstStr(raw.name, raw.full_name, raw.fullName),
    email: firstStr(raw.email),
    phone: firstStr(raw.phone, raw.mobile),
    amount: num(raw.amount ?? raw.donation_amount ?? raw.donationAmount),
    frequency: firstStr(raw.frequency),
    pan: firstStr(raw.pan),
    transactionId: firstStr(raw.transaction_id, raw.transactionId),
    organization: firstStr(raw.organization),
    category: firstStr(raw.category),
    interest: firstStr(raw.interest, raw.purpose, raw.subject),
    message: firstStr(raw.message, raw.notes),
    paymentStatus: firstStr(raw.payment_status, raw.paymentStatus).toUpperCase(),
    isAnonymous: bool(raw.is_anonymous ?? raw.isAnonymous),
    userEmailSent: flag(raw.user_email_sent ?? raw.userEmailSent),
    adminEmailSent: flag(raw.admin_email_sent ?? raw.adminEmailSent),
    deliveryStatus: firstStr(raw.delivery_status, raw.deliveryStatus),
    createdAt: firstStr(raw.created_at, raw.createdAt, raw.timestamp),
    raw,
  };
}

export interface AdminDiagnosticBooking {
  id: string;
  testId: string;
  testName: string;
  price: number;
  collectionMethod: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientAge: number;
  patientGender: string;
  homeAddress: string;
  pincode: string;
  city: string;
  date: string;
  timeSlot: string;
  status: string;
  emailSent: boolean | null;
  createdAt: string;
  raw: Raw;
}

function normalizeDiagnosticBooking(item: unknown): AdminDiagnosticBooking {
  const raw = asRaw(item);
  return {
    id: firstStr(raw.booking_id, raw.bookingId, raw.id),
    testId: firstStr(raw.test_id, raw.testId),
    testName: firstStr(raw.test_name, raw.testName),
    price: num(raw.price),
    collectionMethod: firstStr(raw.collection_method, raw.collectionMethod),
    patientName: firstStr(raw.patient_name, raw.patientName),
    patientEmail: firstStr(raw.patient_email, raw.patientEmail),
    patientPhone: firstStr(raw.patient_phone, raw.patientPhone),
    patientAge: num(raw.patient_age ?? raw.patientAge),
    patientGender: firstStr(raw.patient_gender, raw.patientGender),
    homeAddress: firstStr(raw.home_address, raw.homeAddress),
    pincode: firstStr(raw.pincode),
    city: firstStr(raw.city),
    date: firstStr(raw.booking_date, raw.date),
    timeSlot: firstStr(raw.time_slot, raw.timeSlot),
    status: firstStr(raw.status, 'pending').toLowerCase(),
    emailSent: raw.email_sent === undefined && raw.emailSent === undefined ? null : bool(raw.email_sent ?? raw.emailSent),
    createdAt: firstStr(raw.created_at, raw.createdAt),
    raw,
  };
}

export interface AdminTest {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  b2bPrice: number;
  avinyaSubsidy: string;
  testsIncluded: string[];
  preparation: string;
  reportTurnaround: string;
  sampleType: string;
  icon: string;
  homeCollection: boolean;
  centreVisit: boolean;
  isPriority: boolean;
  badge: string;
  raw: Raw;
}

function parseIncluded(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item)).filter(Boolean);
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map((item) => String(item)).filter(Boolean);
    } catch {
      return value
        .split(/\r?\n|;/)
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function normalizeTest(item: unknown): AdminTest {
  const raw = asRaw(item);
  return {
    id: firstStr(raw.test_id, raw.testId, raw.id),
    name: firstStr(raw.name),
    category: firstStr(raw.category, 'Diagnostic tests'),
    tagline: firstStr(raw.tagline),
    description: firstStr(raw.description),
    price: num(raw.price),
    originalPrice: num(raw.original_price ?? raw.originalPrice),
    b2bPrice: num(raw.b2b_price ?? raw.b2bPrice),
    avinyaSubsidy: firstStr(raw.avinya_subsidy, raw.avinyaSubsidy),
    testsIncluded: parseIncluded(raw.tests_included ?? raw.testsIncluded),
    preparation: firstStr(raw.preparation),
    reportTurnaround: firstStr(raw.report_turnaround, raw.reportTurnaround),
    sampleType: firstStr(raw.sample_type, raw.sampleType),
    icon: firstStr(raw.icon, '🧪'),
    homeCollection: bool(raw.home_collection ?? raw.homeCollection),
    centreVisit: bool(raw.centre_visit ?? raw.centreVisit),
    isPriority: bool(raw.is_priority ?? raw.isPriority),
    badge: firstStr(raw.badge),
    raw,
  };
}

export interface AdminGallery {
  id: string;
  title: string;
  category: string;
  image: string;
  video: string;
  mediaType: string;
  altText: string;
  description: string;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
  eventDate: string;
  location: string;
  raw: Raw;
}

function normalizeGallery(item: unknown): AdminGallery {
  const raw = asRaw(item);
  return {
    id: firstStr(raw.gallery_id, raw.id, raw.galleryId),
    title: firstStr(raw.title),
    category: firstStr(raw.category, 'Community'),
    image: firstStr(raw.image),
    video: firstStr(raw.video),
    mediaType: firstStr(raw.media_type, raw.mediaType, raw.video ? 'video' : 'image'),
    altText: firstStr(raw.alt_text, raw.altText),
    description: firstStr(raw.short_description, raw.description),
    isPublished: raw.is_published === undefined && raw.isPublished === undefined ? true : bool(raw.is_published ?? raw.isPublished),
    isFeatured: bool(raw.is_featured ?? raw.isFeatured),
    sortOrder: num(raw.sort_order ?? raw.sortOrder),
    eventDate: firstStr(raw.event_date, raw.eventDate),
    location: firstStr(raw.location),
    raw,
  };
}

function normalizeUser(item: unknown): AdminUser {
  const raw = asRaw(item);
  return {
    ...raw,
    userId: firstStr(raw.user_id, raw.userId, raw.id),
    name: firstStr(raw.name),
    email: firstStr(raw.email),
    phone: firstStr(raw.phone),
    role: firstStr(raw.role, 'user').toLowerCase(),
    status: firstStr(raw.status, 'active').toLowerCase(),
    must_change_password: bool(raw.must_change_password ?? raw.mustChangePassword),
    last_login: firstStr(raw.last_login, raw.lastLogin),
  };
}

export interface AdminEmailLog {
  id: string;
  referenceId: string;
  type: string;
  recipientRole: string;
  recipientEmail: string;
  subject: string;
  status: string;
  deliveryMethod: string;
  createdAt: string;
}

function normalizeEmailLog(item: unknown): AdminEmailLog {
  const raw = asRaw(item);
  return {
    id: firstStr(raw.id, raw.log_id),
    referenceId: firstStr(raw.reference_id, raw.referenceId),
    type: firstStr(raw.form_or_booking_type, raw.formType, raw.type),
    recipientRole: firstStr(raw.recipient_role, raw.recipientRole),
    recipientEmail: firstStr(raw.recipient_email, raw.recipientEmail),
    subject: firstStr(raw.subject),
    status: firstStr(raw.smtp_status, raw.delivery_status, raw.status),
    deliveryMethod: firstStr(raw.delivery_method, raw.deliveryMethod),
    createdAt: firstStr(raw.created_at, raw.createdAt),
  };
}

export interface AdminActivityLog {
  id: string;
  action: string;
  actorRole: string;
  actor: string;
  description: string;
  createdAt: string;
}

function normalizeActivityLog(item: unknown): AdminActivityLog {
  const raw = asRaw(item);
  return {
    id: firstStr(raw.log_id, raw.id),
    action: firstStr(raw.action_type, raw.activity_type, raw.action),
    actorRole: firstStr(raw.actor_role, raw.actorRole),
    actor: firstStr(raw.actor_email, raw.actor, raw.user_email),
    description: firstStr(raw.description, raw.details, raw.message),
    createdAt: firstStr(raw.created_at, raw.createdAt, raw.timestamp),
  };
}

export interface AdminDataset {
  formSubmissions: AdminSubmission[];
  diagnosticBookings: AdminDiagnosticBooking[];
  doctorBookings: Raw[];
  emailLogs: AdminEmailLog[];
  activityLogs: AdminActivityLog[];
  testsCatalog: AdminTest[];
  usersCatalog: AdminUser[];
  galleriesCatalog: AdminGallery[];
  campaignsCatalog: Raw[];
  doctorsCatalog: Raw[];
}

export interface AdminAnalytics {
  totalFormSubmissions?: number;
  totalDoctorBookings?: number;
  totalDiagnosticBookings?: number;
  totalEmailLogs?: number;
  totalActivityLogs?: number;
  totalDiagnosticTests?: number;
  totalUsers?: number;
  totalGalleries?: number;
  totalCrowdfundingCampaigns?: number;
  totalDonationsAmount?: number;
  totalDonationsCount?: number;
  formCountsByType?: Record<string, number>;
  [key: string]: unknown;
}

export interface AdminOverview {
  currentUser: AdminUser | null;
  analytics: AdminAnalytics;
  data: AdminDataset;
}

function arr(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export async function fetchAdminData(token: string): Promise<AdminOverview> {
  const response = await fetch('/api/admin-data.php?action=get_admin_data', {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    cache: 'no-store',
  });
  const text = (await response.text()).trim();
  let json: Raw = {};
  if (text) {
    try {
      json = JSON.parse(text) as Raw;
    } catch {
      throw new ApiError('The server returned an invalid response.', response.status);
    }
  }
  if (!response.ok || json.status !== 'ok') {
    throw new ApiError(firstStr(json.message, `Request failed (${response.status}).`), response.status);
  }
  const data = asRaw(json.data);
  return {
    currentUser: (json.currentUser as AdminUser | null) ?? null,
    analytics: asRaw(json.analytics) as AdminAnalytics,
    data: {
      formSubmissions: arr(data.formSubmissions).map(normalizeSubmission),
      diagnosticBookings: arr(data.diagnosticBookings).map(normalizeDiagnosticBooking),
      doctorBookings: arr(data.doctorBookings).map(asRaw),
      emailLogs: arr(data.emailLogs).map(normalizeEmailLog),
      activityLogs: arr(data.activityLogs).map(normalizeActivityLog),
      testsCatalog: arr(data.diagnosticTestsCatalog).map(normalizeTest),
      usersCatalog: arr(data.usersCatalog).map(normalizeUser),
      galleriesCatalog: arr(data.galleriesCatalog).map(normalizeGallery),
      campaignsCatalog: arr(data.crowdfundingCatalog).map(asRaw),
      doctorsCatalog: arr(data.doctorsCatalog).map(asRaw),
    },
  };
}

export async function adminDataAction(
  token: string,
  action: string,
  payload: Record<string, unknown> = {},
): Promise<Record<string, unknown>> {
  return postJson('/api/admin-data.php', { action, ...payload }, token);
}

export const DIAGNOSTIC_BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'] as const;

export const DONATION_PAYMENT_STATUSES = ['PENDING', 'CONFIRMED', 'PAID', 'FAILED'] as const;

export const SUBMISSION_TYPES = [
  { id: 'all', label: 'All submissions' },
  { id: 'contact', label: 'Contact' },
  { id: 'donation', label: 'Donations' },
  { id: 'support', label: 'Support' },
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'partnership', label: 'Partnership' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'guide', label: 'Guide' },
  { id: 'coming_soon_feedback', label: 'Coming soon' },
  { id: 'preregistration', label: 'Camp pre-registration' },
  { id: 'camp_registration', label: 'Camp registration' },
] as const;

export function submissionTypeLabel(type: string): string {
  const key = type.toLowerCase();
  if (key === 'csr_partnership') return 'Partnership';
  if (key === 'patient_support') return 'Support';
  return SUBMISSION_TYPES.find((item) => item.id === key)?.label ?? (type || 'Other');
}

export function formatAdminDate(value: string): string {
  if (!value) return '—';
  const date = new Date(value.includes('T') || value.includes('-') ? value : `${value.replace(' ', 'T')}Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

