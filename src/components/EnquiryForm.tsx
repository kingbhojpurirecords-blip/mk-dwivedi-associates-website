import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { FIRM_INFO } from '../data/firmData';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/servicesData';
import {
  submitEnquiry,
  type EnquiryPayload,
  type EnquirySubmissionResult,
} from '../lib/enquiryService';

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  heading?: string;
}

interface FieldErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  service?: string;
  message?: string;
}

function validateEnquiry(values: EnquiryPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = values.mobile.replace(/\D/g, '');
  if (!values.mobile.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you wish to enquire about.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief summary of your enquiry (at least 10 characters).';
  }

  return errors;
}

export function EnquiryForm({
  defaultService = '',
  compact = false,
  heading = 'Send an Enquiry',
}: EnquiryFormProps) {
  const [formValues, setFormValues] = useState<EnquiryPayload>({
    fullName: '',
    mobile: '',
    email: '',
    service: defaultService,
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      service: defaultService || prev.service,
    }));
  }, [defaultService]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateEnquiry(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionResult = await submitEnquiry(formValues);
      setResult(submissionResult);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit enquiry automatically. Please contact us via WhatsApp, Email, or Phone.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormValues({
      fullName: '',
      mobile: '',
      email: '',
      service: defaultService,
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setResult(null);
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-[#D7E8FA] shadow-sm ${
        compact ? 'p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-bold text-[#163451]">{heading}</h3>
        <p className="text-sm text-[#4A6785] mt-1.5 leading-relaxed">
          Share your requirement below. Our office responds to enquiries via phone, WhatsApp, or
          email.
        </p>
      </div>

      {result ? (
        <div
          role="status"
          className="rounded-xl bg-[#E5F4E9] border border-[#D5EBDD] p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-semibold text-[#163451] text-base">
                {result.mode === 'backend-delivered'
                  ? 'Enquiry Submitted Successfully'
                  : 'Enquiry Validated — Send Directly Below'}
              </h4>
              <p className="text-sm text-[#244361] mt-1 leading-relaxed">{result.message}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Send via WhatsApp
            </a>
            <a
              href={result.mailtoUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-lg transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
              Open in Email App
            </a>
            <a
              href={FIRM_INFO.mobileHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#163451] hover:text-[#27864D] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
              Call {FIRM_INFO.mobileDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={resetForm}
            className="text-xs font-semibold text-[#163451] underline underline-offset-4 hover:text-[#27864D] cursor-pointer"
          >
            Edit or prepare another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-full-name"
                className="block text-sm font-medium text-[#163451] mb-1.5"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={formValues.fullName}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Enter your full name"
                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                  errors.fullName ? 'border-red-400' : 'border-[#D7E8FA]'
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-red-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-mobile"
                className="block text-sm font-medium text-[#163451] mb-1.5"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-mobile"
                name="mobile"
                type="tel"
                autoComplete="tel"
                required
                value={formValues.mobile}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, mobile: e.target.value }));
                  if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                }}
                placeholder="+91 98XXXXXXXX"
                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                  errors.mobile ? 'border-red-400' : 'border-[#D7E8FA]'
                }`}
              />
              {errors.mobile && (
                <p role="alert" className="mt-1 text-xs text-red-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.mobile}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-email"
                className="block text-sm font-medium text-[#163451] mb-1.5"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formValues.email}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                  errors.email ? 'border-red-400' : 'border-[#D7E8FA]'
                }`}
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-red-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-sm font-medium text-[#163451] mb-1.5"
              >
                Select Service <span className="text-red-600">*</span>
              </label>
              <select
                id="enquiry-service"
                name="service"
                required
                value={formValues.service}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, service: e.target.value }));
                  if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                }}
                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                  errors.service ? 'border-red-400' : 'border-[#D7E8FA]'
                }`}
              >
                <option value="">Choose a service...</option>
                <option value="General Legal & Corporate Consultation">
                  General Legal &amp; Corporate Consultation
                </option>
                {SERVICE_CATEGORIES.map((category) => (
                  <optgroup key={category.id} label={category.name}>
                    {SERVICES_LIST.filter((s) => s.categoryId === category.id).map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.service && (
                <p role="alert" className="mt-1 text-xs text-red-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.service}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block text-sm font-medium text-[#163451] mb-1.5"
            >
              Message <span className="text-red-600">*</span>
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={compact ? 3 : 4}
              required
              value={formValues.message}
              onChange={(e) => {
                setFormValues((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Briefly describe your legal, taxation, registration, or documentation requirement..."
              className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                errors.message ? 'border-red-400' : 'border-[#D7E8FA]'
              }`}
            />
            {errors.message && (
              <p role="alert" className="mt-1 text-xs text-red-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] disabled:opacity-60 rounded-lg transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {isSubmitting ? 'Preparing Enquiry...' : 'Submit Enquiry'}
            </button>

            <p className="text-xs text-[#4A6785]">
              Submitting an enquiry does not create an advocate-client relationship.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
