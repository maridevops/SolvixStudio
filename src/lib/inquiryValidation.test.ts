import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCommercialLeadRecord,
  MAX_IMAGE_BYTES,
  normalizeWebsiteOrHandle,
  validateInquiryPayload,
  type InquiryFormPayload,
} from './inquiryValidation';

const validPayload: InquiryFormPayload = {
  fullName: 'Claire Bennett',
  businessName: 'Harbor Roast Café',
  email: 'claire@harborroast.com',
  country: 'United States',
  industry: 'Restaurant / Café / Hospitality',
  websiteOrInstagram: '@harborroast',
  serviceOfInterest: 'Business Transformation ($170)',
  projectDescription: 'We need a clean landing page with our menu and 10 enhanced photos of our seasonal dishes.',
  estimatedBudget: '$150 – $200',
  preferredDeadline: 'Within 7 business days',
  requestFreeSample: true,
  utm: {
    utm_source: 'instagram',
    utm_medium: 'social',
    utm_campaign: 'spring_offer',
  },
};

test('validateInquiryPayload accepts a complete valid inquiry', () => {
  const errors = validateInquiryPayload(validPayload);
  assert.deepEqual(errors, {});
});

test('validateInquiryPayload rejects missing required fields and bad email', () => {
  const errors = validateInquiryPayload({
    ...validPayload,
    fullName: '',
    email: 'not-an-email',
    projectDescription: 'Too short',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.projectDescription);
});

test('normalizeWebsiteOrHandle blocks javascript: and data: URIs and accepts safe domains or handles', () => {
  assert.equal(normalizeWebsiteOrHandle('javascript:alert(1)').valid, false);
  assert.equal(normalizeWebsiteOrHandle('data:text/html,hi').valid, false);
  assert.equal(normalizeWebsiteOrHandle('@solvix.studio').valid, true);
  assert.equal(normalizeWebsiteOrHandle('harborroast.com').value, 'https://harborroast.com/');
  assert.equal(normalizeWebsiteOrHandle('https://example.org/shop').value, 'https://example.org/shop');
});

test('validateInquiryPayload enforces image format, size limit, and usage consent', () => {
  const wrongMime = validateInquiryPayload({
    ...validPayload,
    sampleAttachment: {
      fileName: 'doc.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 1024,
      base64Data: 'AAAA',
    },
    attachmentConsent: true,
  });
  assert.ok(wrongMime.sampleAttachment);

  const tooLarge = validateInquiryPayload({
    ...validPayload,
    sampleAttachment: {
      fileName: 'huge.jpg',
      mimeType: 'image/jpeg',
      sizeBytes: MAX_IMAGE_BYTES + 1,
      base64Data: 'AAAA',
    },
    attachmentConsent: true,
  });
  assert.ok(tooLarge.sampleAttachment);

  const missingConsent = validateInquiryPayload({
    ...validPayload,
    sampleAttachment: {
      fileName: 'dish.jpg',
      mimeType: 'image/jpeg',
      sizeBytes: 50000,
      base64Data: 'AAAA',
    },
    attachmentConsent: false,
  });
  assert.ok(missingConsent.attachmentConsent);
});

test('buildCommercialLeadRecord structures all commercial automation fields', () => {
  const record = buildCommercialLeadRecord(validPayload, 'SLV-1001', '2026-12-12T12:00:00.000Z');
  assert.equal(record.id, 'SLV-1001');
  assert.equal(record.date, '2026-12-12T12:00:00.000Z');
  assert.equal(record.email, 'claire@harborroast.com');
  assert.equal(record.leadSource, 'instagram / social');
  assert.equal(record.commercialStatus, 'New Lead');
  assert.match(record.nextAction, /free enhanced photo/i);
});
