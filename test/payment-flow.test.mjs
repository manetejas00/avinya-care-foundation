import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  buildUpiPaymentUri,
  isValidUpiReference,
  sanitizeUpiReference,
  UPI_PAYEE_NAME,
} from '../lib/donations.ts';
import { validateDonation } from '../lib/validation.ts';
import { calculateDonationStats } from '../services/donations/donationStats.mjs';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

test('UPI deep link carries payee, amount, currency and a bounded note', () => {
  const uri = buildUpiPaymentUri('avinyacarefoundation1225@aubank', 1500, 'AvinyaCare donation - General Fund');
  assert.ok(uri.startsWith('upi://pay?'));
  assert.ok(uri.includes('pa=avinyacarefoundation1225%40aubank'));
  assert.ok(uri.includes(`pn=${encodeURIComponent(UPI_PAYEE_NAME)}`));
  assert.ok(uri.includes('am=1500.00'));
  assert.ok(uri.includes('cu=INR'));
  assert.ok(uri.includes(`tn=${encodeURIComponent('AvinyaCare donation - General Fund')}`));

  const withoutAmount = buildUpiPaymentUri('avinyacarefoundation1225@aubank', 0, '');
  assert.ok(!withoutAmount.includes('am='));
  assert.ok(!withoutAmount.includes('tn='));

  const longNote = buildUpiPaymentUri('x@ok', 250.5, 'a'.repeat(80));
  assert.ok(longNote.includes('am=250.50'));
  const tn = new URL(longNote.replace('upi://', 'http://')).searchParams.get('tn');
  assert.equal(tn.length, 50);
});

test('UPI reference sanitising and validation match server rules', () => {
  assert.equal(sanitizeUpiReference('12 34-ab5678-9012345'), '123456789012');
  assert.equal(sanitizeUpiReference('abc'), '');
  assert.equal(isValidUpiReference('123456789012'), true);
  assert.equal(isValidUpiReference('12345678901'), false);
  assert.equal(isValidUpiReference('1234567890123'), false);
  assert.equal(isValidUpiReference('000000000000'), false);
  assert.equal(isValidUpiReference('abcdefghijkl'), false);
});

test('donation validation requires a valid UTR only when payment is claimed', () => {
  const base = {
    name: 'Donor',
    email: 'donor@example.org',
    phone: '9876543210',
    amount: 1000,
    category: 'General Fund',
    payment_claim: 'interest',
    transaction_id: '',
  };
  assert.deepEqual(validateDonation(base), {});
  assert.deepEqual(validateDonation({ ...base, payment_claim: 'paid', transaction_id: '123456789012' }), {});
  assert.ok(validateDonation({ ...base, payment_claim: 'paid', transaction_id: '' }).transaction_id);
  assert.ok(validateDonation({ ...base, payment_claim: 'paid', transaction_id: '111111111111' }).transaction_id);
  assert.ok(validateDonation({ ...base, amount: 99 }).amount);
  assert.ok(validateDonation({ ...base, amount: '1500.555' }).amount);
  assert.deepEqual(validateDonation({ ...base, amount: '1500.50' }), {});
});

test('donation stats count only verified payments in totals while pledges stay separate', () => {
  const stats = calculateDonationStats([
    { form_type: 'donation', amount: 1000, payment_status: 'PENDING', category: 'General Fund', email: 'a@example.org', transaction_id: '111111111111' },
    { form_type: 'donation', amount: 2000, payment_status: 'CONFIRMED', category: 'General Fund', email: 'b@example.org', transaction_id: '222222222222' },
    { form_type: 'donation', amount: 500, payment_status: 'FAILED', category: 'General Fund', email: 'c@example.org', transaction_id: '333333333333' },
  ]);
  assert.equal(stats.total, 2000);
  assert.equal(stats.total_donations, 1);
  assert.equal(stats.unique_donors, 1);
  assert.equal(stats.pledged_total, 3000);
  assert.equal(stats.pending_total, 1000);
  assert.equal(stats.failed_total, 500);
});

test('donate modal wires amount-aware UPI payment and clean project labels', async () => {
  const modal = await read('components/site/modals/DonateModal.tsx');
  const panel = await read('components/site/modals/UpiPanel.tsx');
  assert.match(modal, /amount=\{amountValid \? effectiveAmount : undefined\}/);
  assert.match(modal, /Submit UPI payment reference/);
  assert.match(modal, /not a donation receipt/);
  assert.doesNotMatch(modal, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
  assert.doesNotMatch(modal, /ðŸ|â€|Â·/);
  assert.match(panel, /buildUpiPaymentUri\(BRAND\.upiId/);
  assert.match(panel, /sanitizeUpiReference/);
  assert.match(panel, /Pay \$\{formatCurrency\(amountNumber\)\} in UPI app/);
});

test('server keeps payment confirmation manual and admin-only', async () => {
  const php = await read('api/submit-form.php');
  assert.match(php, /\$data\['payment_status'\] = 'PENDING';/);
  assert.match(php, /\[0-9\]\{12\}/);
  const server = await read('server.mjs');
  assert.match(server, /paymentStatus = 'PENDING'/);
  assert.match(server, /if \(sessionUser\.role !== 'admin'\)/);
  const adminPage = await read('app/admin/submissions/page.tsx');
  assert.match(adminPage, /const canVerifyDonations = role === 'admin'/);
  assert.match(adminPage, /Match the UTR/);
});
