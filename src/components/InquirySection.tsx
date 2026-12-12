import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Paperclip,
  Trash2,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  DEADLINE_OPTIONS,
  INDUSTRY_OPTIONS,
  SERVICE_OPTIONS,
  SITE_CONFIG,
} from '../config/siteConfig';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_BYTES,
  validateInquiryPayload,
  type InquiryFormPayload,
  type SampleAttachmentInput,
  type ValidationErrors,
} from '../lib/inquiryValidation';
import type { UtmAttribution } from '../lib/utm';

interface InquirySectionProps {
  preselectedService: string;
  preselectedFreeSample: boolean;
  prefillNote: string;
  selectionTimestamp: number;
  utm: UtmAttribution;
}

interface SubmissionSuccess {
  id: string;
  message: string;
  service: string;
  requestFreeSample: boolean;
}

export function InquirySection({
  preselectedService,
  preselectedFreeSample,
  prefillNote,
  selectionTimestamp,
  utm,
}: InquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [industry, setIndustry] = useState('');
  const [websiteOrInstagram, setWebsiteOrInstagram] = useState('');
  const [serviceOfInterest, setServiceOfInterest] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [projectDescription, setProjectDescription] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [preferredDeadline, setPreferredDeadline] = useState('');
  const [requestFreeSample, setRequestFreeSample] = useState(preselectedFreeSample);
  const [sampleAttachment, setSampleAttachment] = useState<SampleAttachmentInput | null>(null);
  const [attachmentConsent, setAttachmentConsent] = useState(false);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (selectionTimestamp === 0) return;
    if (preselectedService) {
      setServiceOfInterest(preselectedService);
      if (preselectedService === 'Free Sample ($0)') {
        setEstimatedBudget('Free Sample ($0)');
      }
    }
    setRequestFreeSample(preselectedFreeSample);
    if (prefillNote) {
      setProjectDescription((prev) => (prev.trim() ? prev : prefillNote));
    }
    setSuccess(null);
  }, [preselectedService, preselectedFreeSample, prefillNote, selectionTimestamp]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setErrors((prev) => ({ ...prev, sampleAttachment: undefined, attachmentConsent: undefined }));

    if (!file) {
      setSampleAttachment(null);
      setAttachmentConsent(false);
      return;
    }

    if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])) {
      setErrors((prev) => ({
        ...prev,
        sampleAttachment: 'Please upload a JPG, PNG, or WebP image only.',
      }));
      setSampleAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        sampleAttachment: 'Image must be smaller than 5 MB.',
      }));
      setSampleAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64Data = result.includes(',') ? result.split(',')[1] : result;
      setSampleAttachment({
        fileName: file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        base64Data,
      });
    };
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        sampleAttachment: 'Could not read that image file. Please try another file.',
      }));
    };
    reader.readAsDataURL(file);
  };

  const removeAttachment = () => {
    setSampleAttachment(null);
    setAttachmentConsent(false);
    setErrors((prev) => ({ ...prev, sampleAttachment: undefined, attachmentConsent: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError('');

    const payload: InquiryFormPayload = {
      fullName,
      businessName,
      email,
      country,
      industry,
      websiteOrInstagram,
      serviceOfInterest,
      projectDescription,
      estimatedBudget,
      preferredDeadline,
      requestFreeSample,
      sampleAttachment,
      attachmentConsent,
      utm,
    };

    const validationErrors = validateInquiryPayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors as ValidationErrors);
        }
        setServerError(
          data?.message ||
            'We could not submit your request right now. Please review your details and try again.'
        );
        return;
      }

      setSuccess({
        id: data.leadId || 'SLV-RECEIVED',
        message:
          data.message ||
          "Thank you for reaching out! We've received your request and will get back to you shortly.",
        service: serviceOfInterest,
        requestFreeSample,
      });

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Reset inputs for clean follow-up submission if needed
      setFullName('');
      setBusinessName('');
      setEmail('');
      setCountry('');
      setIndustry('');
      setWebsiteOrInstagram('');
      setProjectDescription('');
      setEstimatedBudget('');
      setPreferredDeadline('');
      removeAttachment();
    } catch {
      setServerError(
        'Connection error while sending your request. Please check your internet connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasDirectChannels = Boolean(
    SITE_CONFIG.contact.email ||
      SITE_CONFIG.contact.instagramUrl ||
      SITE_CONFIG.contact.whatsappUrl
  );

  return (
    <section id="contact" className="scroll-mt-20 bg-[#080C10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Context, What Happens Next & Configurable Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#00D9E7]">Start Your Project</p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Request a free sample or project quote
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Share a few details about your business and what you want to improve. No sensitive
              documents or upfront payment required to get started.
            </p>

            {/* What Happens Next */}
            <div className="mt-8 border-t border-white/10 pt-7">
              <h3 className="font-[var(--font-display)] text-base font-semibold text-white">
                What happens after you submit
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
                <li className="flex gap-3">
                  <span className="font-mono text-[#00D9E7] tabular-nums">01.</span>
                  <span>We review your request and confirm scope, timeline, and deliverables.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[#00D9E7] tabular-nums">02.</span>
                  <span>
                    If you requested a free sample, we send back 1 enhanced photo before-and-after
                    with zero commitment.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[#00D9E7] tabular-nums">03.</span>
                  <span>
                    Once you approve the quote, we send a secure Stripe USD payment link and begin
                    production.
                  </span>
                </li>
              </ol>
            </div>

            {/* Configurable Direct Channels (renders only configured channels — zero fake handles or numbers) */}
            <div className="mt-8 border-t border-white/10 pt-7">
              <h3 className="font-[var(--font-display)] text-base font-semibold text-white">
                Direct Channels
              </h3>
              {hasDirectChannels ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {SITE_CONFIG.contact.email && (
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-[#0D151D] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#00D9E7]/60 hover:text-[#00D9E7]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.email}</span>
                    </a>
                  )}
                  {SITE_CONFIG.contact.instagramUrl && (
                    <a
                      href={SITE_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-[#0D151D] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#00D9E7]/60 hover:text-[#00D9E7]"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {SITE_CONFIG.contact.whatsappUrl && (
                    <a
                      href={SITE_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-[#0D151D] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#00D9E7]/60 hover:text-[#00D9E7]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Business</span>
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Submit your inquiry using the project request form and our team will reply
                  directly by email with scope confirmation, timeline details, or your free photo
                  enhancement sample.
                </p>
              )}
              <p className="mt-4 text-xs text-[#A1A1AA]">
                100% remote digital agency · Serving small and medium businesses worldwide in USD.
              </p>
            </div>
          </div>

          {/* Right Column: Functional Inquiry & Free Sample Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0D151D] p-6 sm:p-8">
              {success ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="inquiry-success"
                  className="py-6"
                >
                  <div className="flex items-center gap-3 text-[#00D9E7]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums">
                      Reference: {success.id}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-white">
                    Request Received
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-white/90">
                    {success.message}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5 text-sm text-[#A1A1AA]">
                    <p>
                      <strong className="font-medium text-white">Selected Service:</strong>{' '}
                      {success.service}
                    </p>
                    {success.requestFreeSample && (
                      <p className="mt-1">
                        <strong className="font-medium text-white">Free Sample Included:</strong>{' '}
                        Yes — subject to availability
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSuccess(null)}
                    className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg border border-white/16 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#00D9E7]/60 hover:text-[#00D9E7] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="inquiry-full-name"
                        className="block text-xs font-medium text-white/90"
                      >
                        Full Name <span className="text-[#00D9E7]">*</span>
                      </label>
                      <input
                        id="inquiry-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jordan Ellis"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label
                        htmlFor="inquiry-business-name"
                        className="block text-xs font-medium text-white/90"
                      >
                        Business Name <span className="text-[#00D9E7]">*</span>
                      </label>
                      <input
                        id="inquiry-business-name"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Harbor Kitchen"
                        aria-invalid={Boolean(errors.businessName)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-white/90"
                      >
                        Email Address <span className="text-[#00D9E7]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbusiness.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <label
                        htmlFor="inquiry-country"
                        className="block text-xs font-medium text-white/90"
                      >
                        Country <span className="text-[#00D9E7]">*</span>
                      </label>
                      <input
                        id="inquiry-country"
                        name="country"
                        type="text"
                        autoComplete="country-name"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="United States, UK, Canada..."
                        aria-invalid={Boolean(errors.country)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                      />
                      {errors.country && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Business Industry */}
                    <div>
                      <label
                        htmlFor="inquiry-industry"
                        className="block text-xs font-medium text-white/90"
                      >
                        Business Industry <span className="text-[#00D9E7]">*</span>
                      </label>
                      <select
                        id="inquiry-industry"
                        name="industry"
                        required
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        aria-invalid={Boolean(errors.industry)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white focus:border-[#00D9E7] focus:outline-none"
                      >
                        <option value="">Select industry...</option>
                        {INDUSTRY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.industry}
                        </p>
                      )}
                    </div>

                    {/* Website or Instagram URL */}
                    <div>
                      <label
                        htmlFor="inquiry-website"
                        className="block text-xs font-medium text-white/90"
                      >
                        Website or Instagram URL{' '}
                        <span className="font-normal text-[#A1A1AA]">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-website"
                        name="websiteOrInstagram"
                        type="text"
                        value={websiteOrInstagram}
                        onChange={(e) => setWebsiteOrInstagram(e.target.value)}
                        placeholder="https://yourbusiness.com or @handle"
                        aria-invalid={Boolean(errors.websiteOrInstagram)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                      />
                      {errors.websiteOrInstagram && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.websiteOrInstagram}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service of Interest */}
                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-xs font-medium text-white/90"
                    >
                      Service of Interest <span className="text-[#00D9E7]">*</span>
                    </label>
                    <select
                      id="inquiry-service"
                      name="serviceOfInterest"
                      required
                      value={serviceOfInterest}
                      onChange={(e) => {
                        setServiceOfInterest(e.target.value);
                        if (e.target.value === 'Free Sample ($0)') {
                          setRequestFreeSample(true);
                          setEstimatedBudget('Free Sample ($0)');
                        }
                      }}
                      aria-invalid={Boolean(errors.serviceOfInterest)}
                      className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white focus:border-[#00D9E7] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.serviceOfInterest && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.serviceOfInterest}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Estimated Budget */}
                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-xs font-medium text-white/90"
                      >
                        Estimated Budget (USD) <span className="text-[#00D9E7]">*</span>
                      </label>
                      <select
                        id="inquiry-budget"
                        name="estimatedBudget"
                        required
                        value={estimatedBudget}
                        onChange={(e) => setEstimatedBudget(e.target.value)}
                        aria-invalid={Boolean(errors.estimatedBudget)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white focus:border-[#00D9E7] focus:outline-none"
                      >
                        <option value="">Select budget...</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.estimatedBudget && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.estimatedBudget}
                        </p>
                      )}
                    </div>

                    {/* Preferred Deadline */}
                    <div>
                      <label
                        htmlFor="inquiry-deadline"
                        className="block text-xs font-medium text-white/90"
                      >
                        Preferred Deadline <span className="text-[#00D9E7]">*</span>
                      </label>
                      <select
                        id="inquiry-deadline"
                        name="preferredDeadline"
                        required
                        value={preferredDeadline}
                        onChange={(e) => setPreferredDeadline(e.target.value)}
                        aria-invalid={Boolean(errors.preferredDeadline)}
                        className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white focus:border-[#00D9E7] focus:outline-none"
                      >
                        <option value="">Select timeline...</option>
                        {DEADLINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.preferredDeadline && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.preferredDeadline}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label
                      htmlFor="inquiry-description"
                      className="block text-xs font-medium text-white/90"
                    >
                      Project Description <span className="text-[#00D9E7]">*</span>
                    </label>
                    <textarea
                      id="inquiry-description"
                      name="projectDescription"
                      rows={4}
                      required
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Tell us about your business, what photos or pages you need, and any goals or references."
                      aria-invalid={Boolean(errors.projectDescription)}
                      className="mt-1.5 w-full rounded-lg border border-white/14 bg-[#080C10] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00D9E7] focus:outline-none"
                    />
                    {errors.projectDescription && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.projectDescription}
                      </p>
                    )}
                  </div>

                  {/* Free Sample Toggle */}
                  <div className="rounded-xl border border-white/10 bg-[#080C10] p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requestFreeSample}
                        onChange={(e) => setRequestFreeSample(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#0D151D] accent-[#00D9E7]"
                      />
                      <span className="text-sm text-white/90">
                        <strong className="font-semibold text-white">
                          Include a Free Sample ($0)
                        </strong>{' '}
                        <span className="block text-xs text-[#A1A1AA]">
                          Request 1 complimentary photo enhancement with a before-and-after
                          comparison. No commitment, subject to availability.
                        </span>
                      </span>
                    </label>

                    {/* Optional Sample Image Attachment with Format, Size, and Consent Guardrails */}
                    <div className="mt-4 border-t border-white/8 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="inquiry-sample-file"
                          className="inline-flex items-center gap-2 text-xs font-medium text-white/85"
                        >
                          <Paperclip className="h-3.5 w-3.5 text-[#00D9E7]" aria-hidden="true" />
                          <span>Optional: Attach 1 sample photo (JPG, PNG, WebP · max 5 MB)</span>
                        </label>
                        {sampleAttachment && (
                          <button
                            type="button"
                            onClick={removeAttachment}
                            className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <input
                        ref={fileInputRef}
                        id="inquiry-sample-file"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileChange}
                        className="mt-2 block w-full text-xs text-[#A1A1AA] file:mr-3 file:rounded-md file:border file:border-white/15 file:bg-[#0D151D] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:border-[#00D9E7]/50"
                      />

                      <p className="mt-1.5 text-[11px] text-[#A1A1AA]">
                        No sensitive documents or personal IDs needed. Only attach a business
                        product, dish, or interior photo if you want us to preview an enhancement.
                      </p>

                      {errors.sampleAttachment && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.sampleAttachment}
                        </p>
                      )}

                      {sampleAttachment && (
                        <div className="mt-3 rounded-lg border border-white/10 bg-[#0D151D] p-3">
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={attachmentConsent}
                              onChange={(e) => setAttachmentConsent(e.target.checked)}
                              className="mt-0.5 h-4 w-4 rounded border-white/25 accent-[#00D9E7]"
                            />
                            <span className="text-xs leading-relaxed text-[#A1A1AA]">
                              I confirm I have the rights to share{' '}
                              <span className="text-white">{sampleAttachment.fileName}</span> and
                              authorize Solvix Studio to enhance it solely to prepare my sample or
                              quote.
                            </span>
                          </label>
                          {errors.attachmentConsent && (
                            <p className="mt-1.5 text-xs text-rose-400" role="alert">
                              {errors.attachmentConsent}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#00D9E7] px-6 py-3 text-sm font-semibold text-[#080C10] whitespace-nowrap transition-colors duration-150 hover:bg-[#2EE4F0] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Sending Request...' : 'Start Your Project'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#A1A1AA]">
                      No payment taken here · Scope confirmed first
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
