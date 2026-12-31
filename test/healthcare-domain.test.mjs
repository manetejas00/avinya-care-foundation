import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DIAGNOSTIC_SLOTS, validateDiagnosticBooking } from '../lib/validation.ts';

const valid = {
  testId: 'test-prime-health-assessment',
  collectionMethod: 'centre_visit',
  homeAddress: '',
  pincode: '',
  date: '2026-10-25',
  timeSlot: '08:30 AM - 09:30 AM',
  patientName: 'Test Patient',
  patientPhone: '9876543210',
  patientEmail: 'patient@example.org',
  patientAge: '38',
  patientGender: 'Female',
};

test('diagnostic booking rejects past/impossible dates, invalid slots and patient boundaries', () => {
  assert.deepEqual(validateDiagnosticBooking(valid, '2026-10-24'), {});
  for (const change of [
    { date: '2026-10-23' },
    { date: '2026-02-30' },
    { timeSlot: 'anytime' },
    { patientGender: '' },
    { patientAge: '1.5' },
    { patientAge: '130' },
    { patientPhone: '123' },
    { patientEmail: 'not-an-email' },
    { patientName: '' },
    { testId: '' },
  ]) {
    const errors = validateDiagnosticBooking({ ...valid, ...change }, '2026-10-24');
    assert.ok(Object.keys(errors).length > 0, JSON.stringify(change));
  }
  assert.equal(DIAGNOSTIC_SLOTS.length, 4);
});

test('home collection requires address and PIN while centre visits do not', () => {
  const missing = validateDiagnosticBooking({ ...valid, collectionMethod: 'home_collection' }, '2026-10-24');
  assert.ok(missing.homeAddress);
  assert.ok(missing.pincode);
  const complete = validateDiagnosticBooking(
    { ...valid, collectionMethod: 'home_collection', homeAddress: 'Example Road', pincode: '401305' },
    '2026-10-24',
  );
  assert.deepEqual(complete, {});
  const invalidPin = validateDiagnosticBooking(
    { ...valid, collectionMethod: 'home_collection', homeAddress: 'Example Road', pincode: '012345' },
    '2026-10-24',
  );
  assert.ok(invalidPin.pincode);
});

test('booking modal performs server-parity checks before calling the booking endpoint', async () => {
  const modal = await readFile(new URL('../components/site/diagnostics/TestBookingModal.tsx', import.meta.url), 'utf8');
  assert.match(modal, /validateDiagnosticBooking/);
  assert.match(modal, /submitDiagnosticBooking/);
  assert.match(modal, /response\.booking\.id/);
  const api = await readFile(new URL('../lib/api.ts', import.meta.url), 'utf8');
  assert.match(api, /\/api\/diagnostic-booking\.php/);
});
