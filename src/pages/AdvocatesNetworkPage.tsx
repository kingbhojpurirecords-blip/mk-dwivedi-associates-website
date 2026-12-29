import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { IndianFlag } from '../components/IndianFlag';
import { AdvocatesNetworkSection } from '../components/AdvocatesNetworkSection';
import { FIRM_INFO } from '../data/firmData';
import {
  ADVOCATES_NETWORK,
  buildNetworkMailtoUrl,
  buildNetworkWhatsAppUrl,
} from '../data/advocatesNetworkData';

interface MembershipFormValues {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  message: string;
}

interface MembershipFormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  city?: string;
}

function validateMembershipForm(values: MembershipFormValues): MembershipFormErrors {
  const errors: MembershipFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsOnly = values.mobile.replace(/\D/g, '');
  if (!values.mobile.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city or district.';
  }

  return errors;
}

export function AdvocatesNetworkPage() {
  const [values, setValues] = useState<MembershipFormValues>({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    message: '',
  });
  const [errors, setErrors] = useState<MembershipFormErrors>({});
  const [isReady, setIsReady] = useState(false);

  const formattedBody = [
    `Hello ${FIRM_INFO.firmTitleCase},`,
    `I would like to request membership details for ${ADVOCATES_NETWORK.titleCase}:`,
    `Name: ${values.fullName}`,
    `Mobile: ${values.mobile}`,
    `Email: ${values.email}`,
    `City / District: ${values.city}`,
    values.message.trim() ? `Note: ${values.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateMembershipForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setIsReady(true);
  };

  const resetForm = () => {
    setValues({
      fullName: '',
      mobile: '',
      email: '',
      city: '',
      message: '',
    });
    setErrors({});
    setIsReady(false);
  };

  return (
    <>
      <SeoHead
        title="M.K. Dwivedi Advocates Network | Justice • Network • Growth"
        description="M.K. Dwivedi Advocates Network is a professional knowledge-sharing and networking community initiative by M.K. Dwivedi & Associates for advocates in Uttar Pradesh."
        canonicalPath="/advocates-network"
        keywords={[
          'M.K. Dwivedi Advocates Network',
          'Advocates Network Uttar Pradesh',
          'Legal community Noida',
          'Advocate Manish Dwivedi',
          'M.K. Dwivedi & Associates',
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: ADVOCATES_NETWORK.title,
          slogan: ADVOCATES_NETWORK.motto,
          description: ADVOCATES_NETWORK.intro,
          parentOrganization: {
            '@type': 'LegalService',
            name: FIRM_INFO.firmName,
            telephone: FIRM_INFO.mobileDisplay,
            email: FIRM_INFO.email,
          },
        }}
      />

      {/* Page Hero Banner */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <div className="flex flex-wrap items-center gap-3.5 mb-5">
            <div className="shrink-0 rounded-md overflow-hidden border border-[#D7E8FA] shadow-xs bg-white">
              <IndianFlag className="w-11 h-auto block" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#27864D] tracking-wide">
              {ADVOCATES_NETWORK.motto}
            </p>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-4xl leading-tight">
            {ADVOCATES_NETWORK.title}
          </h1>

          <p className="mt-3 text-lg sm:text-xl font-medium text-[#163451]">
            {ADVOCATES_NETWORK.subtitle}
          </p>

          <p className="mt-4 text-base text-[#355370] max-w-2xl leading-relaxed">
            {ADVOCATES_NETWORK.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#membership-enquiry"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors shadow-xs whitespace-nowrap"
            >
              Enquire About Membership
            </a>
            <a
              href={buildNetworkWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </section>

      {/* Main Community Details & 4 Pillars */}
      <section className="py-16 lg:py-20 bg-brand-green-section border-b border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdvocatesNetworkSection />
        </div>
      </section>

      {/* Membership Interest & Enquiry Form */}
      <section id="membership-enquiry" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-[#27864D]">
                {ADVOCATES_NETWORK.membershipHeading}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#163451]">
                Request Membership Details
              </h2>
              <p className="text-sm sm:text-base text-[#355370] leading-relaxed">
                {ADVOCATES_NETWORK.membershipNote}
              </p>

              <div className="rounded-2xl bg-[#E5F0FC]/60 border border-[#D7E8FA] p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#27864D]">Proposed Fee</p>
                  <p className="font-serif text-2xl font-bold text-[#163451] mt-0.5">
                    {ADVOCATES_NETWORK.membershipFeeLabel}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-3 border-t border-[#D7E8FA] text-xs sm:text-sm text-[#355370] leading-relaxed">
                  <ShieldCheck
                    className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{ADVOCATES_NETWORK.disclaimer}</span>
                </div>

                <div className="pt-2 space-y-2 text-sm">
                  <a
                    href={FIRM_INFO.mobileHref}
                    className="flex items-center gap-2.5 text-[#163451] hover:text-[#27864D] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                    <span className="font-semibold">{FIRM_INFO.mobileDisplay}</span>
                  </a>
                  <a
                    href={FIRM_INFO.emailHref}
                    className="flex items-center gap-2.5 text-[#163451] hover:text-[#27864D] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                    <span>{FIRM_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-[#D7E8FA] p-6 sm:p-8 shadow-sm">
                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-bold text-[#163451]">
                    Membership Interest Form
                  </h3>
                  <p className="text-sm text-[#4A6785] mt-1 leading-relaxed">
                    No online payment is collected here. Share your contact details to receive
                    eligibility criteria, terms and conditions before enrolment.
                  </p>
                </div>

                {isReady ? (
                  <div
                    role="status"
                    className="rounded-xl bg-[#E5F4E9] border border-[#D5EBDD] p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-semibold text-[#163451] text-base">
                          Enquiry Validated — Send Directly Below
                        </h4>
                        <p className="text-sm text-[#244361] mt-1 leading-relaxed">
                          Because online form submission is not yet connected to a mail server,
                          please send your prepared membership enquiry directly via WhatsApp or
                          Email below so our team receives it immediately.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildNetworkWhatsAppUrl(formattedBody)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={buildNetworkMailtoUrl(formattedBody)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                        Open in Email App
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="net-full-name"
                          className="block text-sm font-medium text-[#163451] mb-1.5"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="net-full-name"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.fullName}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName)
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }}
                          placeholder="Advocate / Applicant Name"
                          className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                            errors.fullName ? 'border-red-400' : 'border-[#D7E8FA]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            role="alert"
                            className="mt-1 text-xs text-red-700 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="net-mobile"
                          className="block text-sm font-medium text-[#163451] mb-1.5"
                        >
                          Mobile Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="net-mobile"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={values.mobile}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, mobile: e.target.value }));
                            if (errors.mobile)
                              setErrors((prev) => ({ ...prev, mobile: undefined }));
                          }}
                          placeholder="+91 98XXXXXXXX"
                          className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                            errors.mobile ? 'border-red-400' : 'border-[#D7E8FA]'
                          }`}
                        />
                        {errors.mobile && (
                          <p
                            role="alert"
                            className="mt-1 text-xs text-red-700 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="net-email"
                          className="block text-sm font-medium text-[#163451] mb-1.5"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="net-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email)
                              setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@example.com"
                          className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                            errors.email ? 'border-red-400' : 'border-[#D7E8FA]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1 text-xs text-red-700 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="net-city"
                          className="block text-sm font-medium text-[#163451] mb-1.5"
                        >
                          City / District <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="net-city"
                          type="text"
                          required
                          value={values.city}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, city: e.target.value }));
                            if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                          }}
                          placeholder="e.g., Noida / Greater Noida / Lucknow"
                          className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D] ${
                            errors.city ? 'border-red-400' : 'border-[#D7E8FA]'
                          }`}
                        />
                        {errors.city && (
                          <p
                            role="alert"
                            className="mt-1 text-xs text-red-700 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {errors.city}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="net-message"
                        className="block text-sm font-medium text-[#163451] mb-1.5"
                      >
                        Message or Practice Area (Optional)
                      </label>
                      <textarea
                        id="net-message"
                        rows={3}
                        value={values.message}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Share any questions regarding eligibility, discussions, or membership terms..."
                        className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#D7E8FA] bg-[#F4F9FE]/60 text-[#163451] placeholder:text-[#7A94AE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors shadow-xs whitespace-nowrap cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Prepare Membership Enquiry
                      </button>
                      <p className="text-xs text-[#4A6785]">
                        Subject to applicable rules &amp; eligibility.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
