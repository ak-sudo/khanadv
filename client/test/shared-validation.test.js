import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateEnquiryInput } from '@lawfirm/shared';

const valid = {
  name: 'Test Person',
  phone: '+91 98765 43210',
  email: '',
  category: 'customs',
  location: '',
  message: 'I received a notice and would like advice.',
  preferredContact: 'phone',
  consent: true,
};

test('accepts a complete enquiry', () => assert.deepEqual(validateEnquiryInput(valid), {}));
test('requires consent, category and a real phone number', () => {
  const errors = validateEnquiryInput({ ...valid, consent: false, category: '', phone: '12' });
  assert.ok(errors.consent && errors.category && errors.phone);
});
test('requires email when email is the preferred contact', () => {
  assert.ok(validateEnquiryInput({ ...valid, preferredContact: 'email' }).email);
});
test('rejects malformed email but allows it to be blank', () => {
  assert.ok(validateEnquiryInput({ ...valid, email: 'not-an-email' }).email);
  assert.equal(validateEnquiryInput({ ...valid, email: '' }).email, undefined);
});
