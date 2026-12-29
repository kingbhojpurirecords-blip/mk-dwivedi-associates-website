import { Link } from 'react-router-dom';
import { Building2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { HeadOfficeMapSection } from '../components/HeadOfficeMapSection';
import { OfficeCards } from '../components/OfficeCards';
import { buildWhatsAppUrl, FIRM_INFO, SITE_IMAGES } from '../data/firmData';

export function OfficesPage() {
  return (
    <>
      <SeoHead
        title="Our Offices in Noida & Greater Noida | M.K. Dwivedi & Associates"
        description="Visit M.K. Dwivedi & Associates at Sector-10 Noida (Head Office — Work M K DWIVEDI & ASSOCIATES), Surajpur Greater Noida (Chamber Office), or KS Complex Alpha-2 Greater Noida (Branch Office)."
        canonicalPath="/offices"
        keywords={[
          'Advocate in Noida',
          'Legal Services in Greater Noida',
          'M.K. Dwivedi & Associates Sector 10 Noida',
          'Surajpur Chamber Office Greater Noida',
          'Alpha-2 Greater Noida Legal Office',
        ]}
      />

      {/* Page Banner */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">
            Three Convenient Locations
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-3xl leading-tight">
            Our Offices in Noida &amp; Greater Noida
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#355370] max-w-2xl leading-relaxed">
            Consult {FIRM_INFO.advocateName} and the team at {FIRM_INFO.firmTitleCase} across our
            Head Office in Sector-10 Noida, our Chamber Office in Surajpur, and our Branch Office in
            Alpha-2 Greater Noida.
          </p>
        </div>
      </section>

      {/* Head Office Google Map + All Three Office Cards */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451] mb-5">
              Head Office Google Maps &amp; Directions
            </h2>
            <HeadOfficeMapSection />
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451] mb-5">
              All Three Office Locations
            </h2>
            <OfficeCards />
          </div>

          {/* Architectural Office Visual & Prior Appointment Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#D7E8FA] min-h-[260px]">
              <SafeImage
                src={SITE_IMAGES.offices}
                alt="Bright modern legal and corporate consultancy office reception and advisory workspace"
                fallbackTitle="M.K. Dwivedi & Associates Offices"
                className="w-full h-full object-cover lg:h-full"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#E5F4E9]/65 border border-[#D5EBDD] p-7 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#163451]">
                  Schedule Before Visiting
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#355370] leading-relaxed">
                  To ensure dedicated consultation time with {FIRM_INFO.advocateName} or the
                  relevant taxation and documentation desk, we recommend confirming your preferred
                  office location by phone or WhatsApp prior to your visit.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <a
                    href={FIRM_INFO.mobileHref}
                    className="flex items-center gap-2.5 text-[#163451] hover:text-[#27864D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                    <span>
                      Mobile:{' '}
                      <strong className="font-semibold tabular-nums">
                        {FIRM_INFO.mobileDisplay}
                      </strong>
                    </span>
                  </a>
                  <a
                    href={FIRM_INFO.officePhoneHref}
                    className="flex items-center gap-2.5 text-[#163451] hover:text-[#27864D] transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                    <span>
                      Office Phone:{' '}
                      <strong className="font-semibold tabular-nums">
                        {FIRM_INFO.officePhoneDisplay}
                      </strong>
                    </span>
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

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors whitespace-nowrap"
                >
                  Book a Consultation
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
