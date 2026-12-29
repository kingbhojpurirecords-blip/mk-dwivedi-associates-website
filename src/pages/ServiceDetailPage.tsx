import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Info,
  ListChecks,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { ServiceCard } from '../components/ServiceCard';
import { EnquiryForm } from '../components/EnquiryForm';
import { buildServiceWhatsAppUrl, FIRM_INFO } from '../data/firmData';
import {
  getCategoryById,
  getServiceBySlug,
  getServicesByCategory,
  type ServiceItem,
} from '../data/servicesData';

interface ServiceDetailPageProps {
  explicitSlug?: string;
}

function ServiceFaqAccordion({ faqs }: { faqs: ServiceItem['faqs'] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.question}
            className="rounded-xl border border-[#D7E8FA] bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#E5F0FC]/40 transition-colors cursor-pointer"
            >
              <span className="font-semibold text-sm sm:text-base text-[#163451] leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#27864D] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-[#355370] leading-relaxed border-t border-[#E5F0FC]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ServiceDetailPage({ explicitSlug }: ServiceDetailPageProps) {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const resolvedSlug = explicitSlug ?? routeSlug;
  const service = resolvedSlug ? getServiceBySlug(resolvedSlug) : undefined;

  if (!service) {
    return (
      <section className="py-20 bg-brand-hero min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#163451]">Service Not Found</h1>
          <p className="mt-3 text-sm sm:text-base text-[#355370]">
            The service page you requested could not be located. Please browse our complete services
            directory.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/services"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors"
            >
              Browse All Services
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const category = getCategoryById(service.categoryId);
  const relatedServices = getServicesByCategory(service.categoryId)
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const serviceWhatsAppUrl = buildServiceWhatsAppUrl(service.title);

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        keywords={service.keywords}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: category.name,
          description: service.overview,
          provider: {
            '@type': 'LegalService',
            name: FIRM_INFO.firmName,
            telephone: FIRM_INFO.mobileDisplay,
            email: FIRM_INFO.email,
          },
          areaServed: ['Noida', 'Greater Noida'],
        }}
      />

      {/* Breadcrumb & Hero Split with Unique Service Image */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A6785] mb-6"
          >
            <Link to="/" className="hover:text-[#163451] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to="/services" className="hover:text-[#163451] transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              to={`/services?category=${category.id}`}
              className="hover:text-[#163451] transition-colors"
            >
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#163451]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    category.tint === 'green'
                      ? 'bg-[#E5F4E9] text-[#27864D] border-[#D5EBDD]'
                      : 'bg-[#E5F0FC] text-[#163451] border-[#D7E8FA]'
                  }`}
                >
                  <ServiceIcon name={service.icon} className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#27864D]">
                  {category.code} · {category.name}
                </p>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163451] leading-tight">
                {service.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#355370] leading-relaxed">
                {service.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#service-enquiry-form"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors shadow-xs whitespace-nowrap"
                >
                  Enquire About {service.title}
                </a>
                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                  WhatsApp Desk
                </a>
                <a
                  href={FIRM_INFO.mobileHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                  {FIRM_INFO.mobileDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] aspect-[16/9] lg:aspect-auto rounded-2xl overflow-hidden border border-[#D7E8FA] shadow-md bg-white">
                <SafeImage
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Structured Service Content + Sticky Auto-Selected Enquiry Sidebar */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* 1. Overview */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451] mb-3">
                  Overview of {service.title}
                </h2>
                <p className="text-base text-[#355370] leading-relaxed">{service.overview}</p>
              </div>

              {/* 2. Optional Deep Explanation & Breakdown Table (GST/GSTN/GSTIN, ITR Forms, MSME Tiers, Entity Structures) */}
              {service.deepExplanation && (
                <div className="rounded-2xl bg-[#E5F0FC]/50 border border-[#D7E8FA] p-6 sm:p-7 space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-[#163451]">
                    {service.deepExplanation.heading}
                  </h2>
                  {service.deepExplanation.paragraphs.map((para) => (
                    <p key={para} className="text-sm sm:text-base text-[#355370] leading-relaxed">
                      {para}
                    </p>
                  ))}

                  {service.deepExplanation.tableRows &&
                    service.deepExplanation.tableHeaders && (
                      <div className="pt-2">
                        {service.deepExplanation.tableTitle && (
                          <h3 className="font-serif text-lg font-bold text-[#163451] mb-3">
                            {service.deepExplanation.tableTitle}
                          </h3>
                        )}
                        <div className="overflow-x-auto rounded-xl border border-[#D7E8FA] bg-white">
                          <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="bg-[#163451] text-white">
                                <th className="py-3 px-4 font-semibold">
                                  {service.deepExplanation.tableHeaders[0]}
                                </th>
                                <th className="py-3 px-4 font-semibold">
                                  {service.deepExplanation.tableHeaders[1]}
                                </th>
                                {service.deepExplanation.tableHeaders[2] && (
                                  <th className="py-3 px-4 font-semibold">
                                    {service.deepExplanation.tableHeaders[2]}
                                  </th>
                                )}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5F0FC]">
                              {service.deepExplanation.tableRows.map((row) => (
                                <tr key={row.label} className="hover:bg-[#E5F4E9]/35">
                                  <td className="py-3 px-4 font-semibold text-[#163451] align-top whitespace-nowrap">
                                    {row.label}
                                  </td>
                                  <td className="py-3 px-4 text-[#355370] align-top leading-relaxed">
                                    {row.detail}
                                  </td>
                                  {row.note && (
                                    <td className="py-3 px-4 text-[#4A6785] align-top leading-relaxed">
                                      {row.note}
                                    </td>
                                  )}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                </div>
              )}

              {/* 3. Key Benefits */}
              <div className="rounded-2xl bg-[#E5F4E9]/55 border border-[#D5EBDD] p-6 sm:p-7">
                <h2 className="font-serif text-2xl font-bold text-[#163451] mb-4 flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#27864D] shrink-0" aria-hidden="true" />
                  Key Benefits &amp; Importance
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#1E3F5E]"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Eligibility / Applicability */}
              {service.eligibility.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#163451] mb-4">
                    Who Should Consider / Eligibility
                  </h2>
                  <ul className="space-y-2.5">
                    {service.eligibility.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#355370]"
                      >
                        <ListChecks
                          className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 5. Required Documents */}
              <div className="rounded-2xl bg-[#E5F0FC]/50 border border-[#D7E8FA] p-6 sm:p-7">
                <h2 className="font-serif text-2xl font-bold text-[#163451] mb-2">
                  Documents Typically Required
                </h2>
                <p className="text-xs sm:text-sm text-[#4A6785] mb-4">
                  Exact documentation varies by applicant constitution, state rules, and specific
                  case facts.
                </p>
                <ul className="space-y-2.5">
                  {service.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-3 text-sm text-[#1E3F5E]">
                      <FileText
                        className="w-4 h-4 text-[#163451] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 6. Step-by-Step Procedure */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#163451] mb-4">
                  Step-by-Step Procedure &amp; Workflow
                </h2>
                <ol className="space-y-3.5">
                  {service.procedure.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#D7E8FA]"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#E5F4E9] text-[#27864D] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base text-[#355370] leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 7. Frequently Asked Questions */}
              {service.faqs.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#163451] mb-4">
                    Frequently Asked Questions
                  </h2>
                  <ServiceFaqAccordion faqs={service.faqs} />
                </div>
              )}

              {/* 8. Important Considerations & Legal Advice Distinction */}
              <div className="rounded-2xl bg-white border border-[#D7E8FA] p-6 space-y-3">
                <h2 className="font-serif text-lg font-bold text-[#163451] flex items-center gap-2">
                  <Info className="w-5 h-5 text-[#27864D] shrink-0" aria-hidden="true" />
                  Important Considerations &amp; Professional Advice Distinction
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-[#4A6785] leading-relaxed list-disc pl-5">
                  {service.importantConsiderations.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  to={`/services?category=${category.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#163451] hover:text-[#27864D] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to {category.name}
                </Link>
              </div>
            </div>

            {/* Right Sticky Sidebar: Service-Specific Enquiry Form & Direct Contacts */}
            <aside id="service-enquiry-form" className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <EnquiryForm
                defaultService={service.title}
                heading={`Enquire: ${service.title}`}
                compact
              />

              <div className="rounded-2xl bg-[#E5F0FC]/60 border border-[#D7E8FA] p-6 space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#163451]">
                  Speak Directly With Our Desk
                </h3>
                <p className="text-xs sm:text-sm text-[#355370] leading-relaxed">
                  Reach {FIRM_INFO.advocateName} and the consultancy team at{' '}
                  {FIRM_INFO.firmTitleCase} regarding {service.title}.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp About {service.title}
                  </a>
                  <a
                    href={FIRM_INFO.mobileHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                    {FIRM_INFO.mobileDisplay}
                  </a>
                  <a
                    href={FIRM_INFO.officePhoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                    Office: {FIRM_INFO.officePhoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 bg-brand-green-section border-t border-[#D5EBDD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-7">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451]">
                Related Services in {category.name}
              </h2>
              <Link
                to={`/services?category=${category.id}`}
                className="text-sm font-semibold text-[#27864D] hover:text-[#1F6F3F] whitespace-nowrap"
              >
                View Category
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.slug} service={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
