import { useSearchParams } from 'react-router-dom';
import { Building2, Mail, MessageCircle, Phone, Scale } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EnquiryForm } from '../components/EnquiryForm';
import { HeadOfficeMapSection } from '../components/HeadOfficeMapSection';
import { OfficeCards } from '../components/OfficeCards';
import { buildWhatsAppUrl, FIRM_INFO } from '../data/firmData';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';

  return (
    <>
      <SeoHead
        title="Contact M.K. Dwivedi & Associates | Book a Legal or GST Consultation"
        description="Contact Advocate Manish Dwivedi at M.K. Dwivedi & Associates in Noida & Greater Noida. Mobile: +91-9911569831, Office: 0120-4277357, Email: mdwivedi.m2020@gmail.com."
        canonicalPath="/contact"
        keywords={[
          'Contact M.K. Dwivedi & Associates',
          'Book Consultation Advocate in Noida',
          'GST Consultant in Noida',
          'Legal Consultant in Noida',
        ]}
      />

      {/* Page Header */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">
            Consultation &amp; Enquiries
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-3xl leading-tight">
            Contact M.K. Dwivedi &amp; Associates
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#355370] max-w-2xl leading-relaxed">
            Connect directly by phone, email, or WhatsApp, or prepare your structured service
            enquiry below.
          </p>
        </div>
      </section>

      {/* Contact Cards + Enquiry Form */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#E5F4E9]/65 border border-[#D5EBDD] p-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#D5EBDD] text-[#27864D] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#163451]">
                      {FIRM_INFO.advocateName}
                    </h2>
                    <p className="text-sm font-semibold text-[#27864D] mt-0.5">
                      {FIRM_INFO.firmName}
                    </p>
                    <p className="text-xs text-[#355370] mt-1">{FIRM_INFO.association}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <a
                  href={FIRM_INFO.mobileHref}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5F4E9] text-[#27864D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#4A6785]">Mobile Number (Click to Call)</p>
                    <p className="text-base font-bold text-[#163451] tabular-nums mt-0.5">
                      {FIRM_INFO.mobileDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={FIRM_INFO.officePhoneHref}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5F0FC] text-[#163451] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#4A6785]">Office Phone (Click to Call)</p>
                    <p className="text-base font-bold text-[#163451] tabular-nums mt-0.5">
                      {FIRM_INFO.officePhoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={FIRM_INFO.emailHref}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5F4E9] text-[#27864D] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#4A6785]">Email Address (Click to Email)</p>
                    <p className="text-base font-bold text-[#163451] break-all mt-0.5">
                      {FIRM_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#27864D] hover:bg-[#1F6F3F] text-white transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#E5F4E9]">Instant Enquiry</p>
                      <p className="text-base font-bold mt-0.5">Message on WhatsApp</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm defaultService={preselectedService} />
            </div>
          </div>
        </div>
      </section>

      {/* Head Office Map & All Office Locations */}
      <section className="py-16 bg-brand-blue-section border-t border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#163451]">
              Head Office Map &amp; Office Addresses
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#355370]">
              Choose the Noida or Greater Noida office most convenient for your consultation.
            </p>
          </div>
          <HeadOfficeMapSection />
          <OfficeCards />
        </div>
      </section>
    </>
  );
}
