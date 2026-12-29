import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Phone, Scale } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { FIRM_INFO, SITE_IMAGES, WHY_CHOOSE_US } from '../data/firmData';
import { SERVICE_CATEGORIES } from '../data/servicesData';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About M.K. Dwivedi & Associates | Advocate Manish Dwivedi, Noida"
        description="Learn about M.K. Dwivedi & Associates, led by Advocate Manish Dwivedi (Executive Member of Noida Bar Association REGD.), serving Noida and Greater Noida."
        canonicalPath="/about"
        keywords={[
          'M.K. Dwivedi & Associates',
          'Advocate Manish Dwivedi',
          'Advocate in Noida',
          'Legal Consultant in Noida',
          'Noida Bar Association',
        ]}
      />

      {/* Page Banner */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">
            Legal &amp; Corporate Consultancy · Noida &amp; Greater Noida
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-3xl leading-tight">
            About M.K. Dwivedi &amp; Associates
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#355370] max-w-2xl leading-relaxed">
            Dedicated legal, taxation, accounting, business registration, corporate compliance, and
            documentation services for individuals, entrepreneurs, businesses, and organizations.
          </p>
        </div>
      </section>

      {/* Firm Overview & Advocate Leadership */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl font-bold text-[#163451]">
                Our Practice &amp; Consultancy Approach
              </h2>
              <p className="text-base text-[#355370] leading-relaxed">
                {FIRM_INFO.firmTitleCase} serves as a unified consultancy and legal practice for
                individuals, families, startup founders, small and medium enterprises, and corporate
                organizations across Noida and Greater Noida.
              </p>
              <p className="text-base text-[#355370] leading-relaxed">
                Legal disputes, statutory tax obligations, corporate registrations, loan-related
                matters, and personal or commercial documentation frequently intersect. Our firm
                brings these disciplines together so clients can coordinate their legal filings,
                GST and income tax compliance, business registrations, and formal documentation with
                clarity and consistency.
              </p>
              <p className="text-base text-[#355370] leading-relaxed">
                We examine each client’s specific facts, supporting records, and applicable legal
                provisions before recommending procedural next steps. All services are rendered with
                professional diligence and without promising guaranteed legal outcomes or
                governmental approvals.
              </p>

              {/* Advocate Profile Block */}
              <div className="mt-6 p-6 rounded-2xl bg-[#E5F4E9]/65 border border-[#D5EBDD]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#D5EBDD] text-[#27864D] flex items-center justify-center shrink-0">
                    <Scale className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#27864D]">Principal Advocate</p>
                    <h3 className="font-serif text-2xl font-bold text-[#163451]">
                      {FIRM_INFO.advocateName}
                    </h3>
                    <p className="text-sm font-semibold text-[#163451]">{FIRM_INFO.firmName}</p>
                    <p className="text-sm text-[#355370]">{FIRM_INFO.association}</p>
                    <div className="flex flex-wrap gap-4 pt-3 text-sm">
                      <a
                        href={FIRM_INFO.mobileHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#163451] hover:text-[#27864D] tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                        {FIRM_INFO.mobileDisplay}
                      </a>
                      <a
                        href={FIRM_INFO.emailHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#163451] hover:text-[#27864D]"
                      >
                        <Mail className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                        {FIRM_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-[#D7E8FA]">
                <SafeImage
                  src={SITE_IMAGES.about}
                  alt="Consultation conference room and law reference shelves at a modern legal practice"
                  fallbackTitle={FIRM_INFO.firmName}
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>

              <div className="rounded-2xl bg-[#E5F0FC]/60 border border-[#D7E8FA] p-6">
                <h3 className="font-serif text-lg font-bold text-[#163451] mb-3">
                  Five Core Practice Divisions
                </h3>
                <ul className="space-y-2.5 text-sm text-[#355370]">
                  {SERVICE_CATEGORIES.map((category) => (
                    <li key={category.id} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#27864D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <Link
                        to={`/services?category=${category.id}`}
                        className="hover:text-[#27864D] transition-colors font-medium text-[#163451]"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-brand-green-section border-t border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#163451]">
              Why Clients Consult Our Practice
            </h2>
            <p className="mt-2 text-base text-[#355370]">
              Structured service delivery across legal, tax, business, and documentation matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.index}
                className="bg-white rounded-2xl border border-[#D7E8FA] p-6 shadow-xs"
              >
                <p className="text-xs font-semibold text-[#27864D] tabular-nums mb-2">
                  {item.index}.
                </p>
                <h3 className="font-serif text-lg font-bold text-[#163451] mb-2">{item.title}</h3>
                <p className="text-sm text-[#355370] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-white border border-[#D7E8FA] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#163451]">
                Need Legal, GST, or Corporate Consultancy Assistance?
              </h3>
              <p className="text-sm text-[#4A6785] mt-1.5">
                Connect with our Noida or Greater Noida offices to discuss your requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
              >
                Explore Services
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors whitespace-nowrap"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
