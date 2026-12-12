import { deriveLeadSource, type UtmAttribution } from './utm.ts';

export const ALLOWED_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface SampleAttachmentInput {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  base64Data: string;
}

export interface InquiryFormPayload {
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  industry: string;
  websiteOrInstagram?: string;
  serviceOfInterest: string;
  projectDescription: string;
  estimatedBudget: string;
  preferredDeadline: string;
  requestFreeSample: boolean;
  sampleAttachment?: SampleAttachmentInput | null;
  attachmentConsent?: boolean;
  utm?: Partial<UtmAttribution>;
}

export interface ValidationErrors {
  fullName?: string;
  businessName?: string;
  email?: string;
  country?: string;
  industry?: string;
  websiteOrInstagram?: string;
  serviceOfInterest?: string;
  projectDescription?: string;
  estimatedBudget?: string;
  preferredDeadline?: string;
  sampleAttachment?: string;
  attachmentConsent?: string;
}

export interface CommercialLeadRecord {
  id: string;
  date: string;
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  industry: string;
  websiteOrInstagram: string;
  serviceOfInterest: string;
  requestFreeSample: boolean;
  projectDescription: string;
  estimatedBudget: string;
  preferredDeadline: string;
  leadSource: string;
  utm: UtmAttribution;
  commercialStatus: 'New Lead';
  nextAction: string;
  hasSampleAttachment: boolean;
  attachmentConsent: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeWebsiteOrHandle(raw?: string): { valid: boolean; value: string } {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return { valid: true, value: '' };

  // Block dangerous URI schemes outright
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return { valid: false, value: '' };
  }

  // Allow @instagram_handle
  if (/^@[a-zA-Z0-9._]{1,40}$/.test(trimmed)) {
    return { valid: true, value: trimmed };
  }

  // Allow full http(s) URL or bare domain (e.g. mybakery.com)
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, value: '' };
    }
    if (!parsed.hostname.includes('.')) {
      return { valid: false, value: '' };
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return { valid: false, value: '' };
  }
}

export function validateSampleAttachment(
  attachment: SampleAttachmentInput | null | undefined,
  consent: boolean | undefined
): { attachmentError?: string; consentError?: string } {
  if (!attachment) return {};

  if (!ALLOWED_IMAGE_MIME_TYPES.includes(attachment.mimeType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])) {
    return { attachmentError: 'Please upload a JPG, PNG, or WebP image only.' };
  }

  if (attachment.sizeBytes <= 0 || attachment.sizeBytes > MAX_IMAGE_BYTES) {
    return { attachmentError: 'Image must be smaller than 5 MB.' };
  }

  if (!attachment.base64Data || attachment.base64Data.length > Math.ceil(MAX_IMAGE_BYTES * 1.4)) {
    return { attachmentError: 'Image data is invalid or exceeds the 5 MB limit.' };
  }

  if (!consent) {
    return {
      consentError: 'Please confirm permission for Solvix Studio to review and edit this sample image.',
    };
  }

  return {};
}

export function validateInquiryPayload(payload: InquiryFormPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  } else if (payload.fullName.trim().length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!payload.businessName || payload.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business name.';
  } else if (payload.businessName.trim().length > 140) {
    errors.businessName = 'Business name must be 140 characters or fewer.';
  }

  if (!payload.email || !EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.country || payload.country.trim().length < 2) {
    errors.country = 'Please enter your country.';
  }

  if (!payload.industry || payload.industry.trim().length < 2) {
    errors.industry = 'Please select your business industry.';
  }

  const normalizedUrl = normalizeWebsiteOrHandle(payload.websiteOrInstagram);
  if (!normalizedUrl.valid) {
    errors.websiteOrInstagram = 'Enter a valid website URL (https://...) or @instagram handle.';
  }

  if (!payload.serviceOfInterest || payload.serviceOfInterest.trim().length < 2) {
    errors.serviceOfInterest = 'Please choose a service of interest.';
  }

  if (!payload.projectDescription || payload.projectDescription.trim().length < 15) {
    errors.projectDescription = 'Please share a brief description of your project (at least 15 characters).';
  } else if (payload.projectDescription.trim().length > 3000) {
    errors.projectDescription = 'Description must be 3,000 characters or fewer.';
  }

  if (!payload.estimatedBudget || payload.estimatedBudget.trim().length < 2) {
    errors.estimatedBudget = 'Please select an estimated budget range.';
  }

  if (!payload.preferredDeadline || payload.preferredDeadline.trim().length < 2) {
    errors.preferredDeadline = 'Please select your preferred deadline.';
  }

  const attachmentCheck = validateSampleAttachment(payload.sampleAttachment, payload.attachmentConsent);
  if (attachmentCheck.attachmentError) {
    errors.sampleAttachment = attachmentCheck.attachmentError;
  }
  if (attachmentCheck.consentError) {
    errors.attachmentConsent = attachmentCheck.consentError;
  }

  return errors;
}

export function buildCommercialLeadRecord(
  payload: InquiryFormPayload,
  id: string,
  nowIso = new Date().toISOString()
): CommercialLeadRecord {
  const utm: UtmAttribution = {
    utm_source: payload.utm?.utm_source?.trim() ?? '',
    utm_medium: payload.utm?.utm_medium?.trim() ?? '',
    utm_campaign: payload.utm?.utm_campaign?.trim() ?? '',
    utm_content: payload.utm?.utm_content?.trim() ?? '',
    utm_term: payload.utm?.utm_term?.trim() ?? '',
    referrer: payload.utm?.referrer?.trim() ?? '',
    landingPath: payload.utm?.landingPath?.trim() || '/',
  };

  const normalizedUrl = normalizeWebsiteOrHandle(payload.websiteOrInstagram);
  const nextAction = payload.requestFreeSample
    ? 'Review sample request and deliver 1 free enhanced photo comparison'
    : 'Review project brief, confirm scope in writing, and send Stripe USD payment link upon approval';

  return {
    id,
    date: nowIso,
    fullName: payload.fullName.trim(),
    businessName: payload.businessName.trim(),
    email: payload.email.trim().toLowerCase(),
    country: payload.country.trim(),
    industry: payload.industry.trim(),
    websiteOrInstagram: normalizedUrl.value,
    serviceOfInterest: payload.serviceOfInterest.trim(),
    requestFreeSample: Boolean(payload.requestFreeSample),
    projectDescription: payload.projectDescription.trim(),
    estimatedBudget: payload.estimatedBudget.trim(),
    preferredDeadline: payload.preferredDeadline.trim(),
    leadSource: deriveLeadSource(utm),
    utm,
    commercialStatus: 'New Lead',
    nextAction,
    hasSampleAttachment: Boolean(payload.sampleAttachment),
    attachmentConsent: Boolean(payload.attachmentConsent),
  };
}
