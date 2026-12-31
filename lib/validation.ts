export type FormType =
  | 'donation'
  | 'contact'
  | 'support'
  | 'volunteer'
  | 'partnership'
  | 'newsletter'
  | 'feedback'
  | 'guide'
  | 'coming_soon_feedback';

export type ValidationErrors = Record<string, string>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,63}$/;
export const PHONE_RE = /^(?:\+91)?[6-9]\d{9}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidIndianMobile(value: string): boolean {
  return PHONE_RE.test(value.replace(/[\s()-]/g, '').trim());
}

export interface DonationPayload {
  name: string;
  email: string;
  phone: string;
  pan?: string;
  amount: number | string;
  category: string;
  interest?: string;
  frequency?: 'one-time';
  payment_status?: 'PENDING';
  payment_claim?: 'interest' | 'paid';
  transaction_id?: string;
  is_anonymous?: boolean;
}

export function validateDonation(payload: DonationPayload): ValidationErrors {
  const errors: ValidationErrors = {};
  const amountString = String(payload.amount ?? '');
  const amountNumber = Number(payload.amount);

  if (!payload.name.trim()) errors.name = 'Please enter your name.';
  if (!isValidEmail(payload.email)) errors.email = 'Please enter a valid email address.';
  if (!isValidIndianMobile(payload.phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!payload.category.trim()) errors.category = 'Select the project you would like to fund.';

  if (!Number.isFinite(amountNumber) || amountNumber < 100 || amountNumber > 10000000) {
    errors.amount = 'Donation amount must be between ₹100 and ₹1,00,00,000.';
  } else if (!/^\d+(?:\.\d{1,2})?$/.test(amountString)) {
    errors.amount = 'Enter a valid rupee amount with at most two decimal places.';
  }

  const claim = payload.payment_claim || 'interest';
  if (!['interest', 'paid'].includes(claim)) {
    errors.payment_claim = 'Choose a valid payment option.';
  }
  const reference = (payload.transaction_id || '').trim();
  if (claim === 'paid' || reference) {
    if (!/^\d{12}$/.test(reference) || /^(\d)\1{11}$/.test(reference)) {
      errors.transaction_id = 'Enter the valid 12-digit UPI reference from your bank transaction.';
    }
  }
  return errors;
}

export interface GenericPayload {
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  interest?: string;
  message?: string;
}

export function validateGenericForm(formType: FormType, payload: GenericPayload): ValidationErrors {
  const errors: ValidationErrors = {};
  const email = (payload.email || '').trim();
  const phone = (payload.phone || '').trim();
  const name = (payload.name || '').trim();

  if (!isValidEmail(email) && !(formType === 'support' && !email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (
    ['donation', 'volunteer', 'support', 'contact', 'partnership', 'coming_soon_feedback'].includes(formType) &&
    !name
  ) {
    errors.name = 'Please enter your name.';
  }
  if (['volunteer', 'support', 'coming_soon_feedback'].includes(formType) && !isValidIndianMobile(phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (formType === 'partnership' && !(payload.organization || '').trim()) {
    errors.organization = 'Please enter your organization name.';
  }
  if (
    ['contact', 'support', 'feedback', 'coming_soon_feedback'].includes(formType) &&
    !(payload.message || '').trim()
  ) {
    errors.message = 'Please enter a message.';
  }
  return errors;
}
