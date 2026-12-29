import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { IndianFlag } from '../components/IndianFlag';
import { ServiceCard } from '../components/ServiceCard';
import { AdvocatesNetworkSection } from '../components/AdvocatesNetworkSection';
import { YouTubeChannelSection } from '../components/YouTubeChannelSection';
import { HeadOfficeMapSection } from '../components/HeadOfficeMapSection';
import { OfficeCards } from '../components/OfficeCards';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  buildWhatsAppUrl,
  FIRM_INFO,
  SITE_IMAGES,
  TESTIMONIAL_PLACEHOLDERS,
  WHY_CHOOSE_US,
} from '../data/firmData';
import {
  SERVICE_CATEGORIES,
  SERVICES_LIST,
  type ServiceCategoryId,
} from '../data/servicesData';

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategoryId>(
    'gst-taxation',
  );

  const activeCategories =
    selectedCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <>
      <SeoHead
        title="M.K. Dwivedi & Associates | Advocate & Legal Consultant in Noida"
        description="M.K. Dwivedi & Associates (Advocate Manish Dwivedi) provides legal, GST registration, GSTIN guidance, GST return filing, ITR, company registration, MSME/Udyam, loan settlement and documentation services in Noida and Greater Noida."
        canonicalPath="/"
        keywords={[
          'Advocate in Noida',
          'Legal Consultant in Noida',
          'GST Consultant in Noida',
          'GST Registration in Noida',
          'GST Return Filing in Greater Noida',
          'Legal Services in Greater Noida',
          'Company Registration in Noida',
          'MSME Registration in Noida',
          'Loan Settlement Legal Assistance',
          'M.K. Dwivedi & Associates',
        ]}
      />

      {/* 1. HERO SECTION WITH AUTHENTIC INDIAN NATIONAL FLAG PATRIOTIC BANNER */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-8 lg:pb-20">
          {/* Dignified Patriotic Firm Banner featuring authentic 3:2 Indian National Flag */}
          <div className="mb-8 lg:mb-10 rounded-2xl bg-white/95 border border-[#D5EBDD] shadow-xs px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-md overflow-hidden border border-[#D7E8FA] shadow-xs bg-white">
                <IndianFlag className="w-14 sm:w-16 h-auto block" />
              </div>
              <div>
                <p className="font-serif text-base sm:text-lg font-bold text-[#163451] leading-snug">
                  {FIRM_INFO.firmName}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#27864D]">
                  {FIRM_INFO.advocateName} <span aria-hidden="true">·</span>{' '}
                  <span className="text-[#355370] font-normal">{FIRM_INFO.association}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <a
                href={FIRM_INFO.mobileHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5F4E9] text-[#163451] hover:bg-[#D5EBDD] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#27864D]" aria-hidden="true" />
                {FIRM_INFO.mobileDisplay}
              </a>
              <a
                href={FIRM_INFO.officePhoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5F0FC] text-[#163451] hover:bg-[#D7E8FA] transition-colors whitespace-nowrap tabular-nums"
              >
                <Building2 className="w-3.5 h-3.5 text-[#27864D]" aria-hidden="true" />
                {FIRM_INFO.officePhoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#27864D] tracking-wide mb-3.5">
                Noida &amp; Greater Noida · Legal, Taxation &amp; Corporate Consultancy
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#163451] leading-[1.12] tracking-tight">
                {FIRM_INFO.heroHeading}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#355370] leading-relaxed max-w-2xl">
                {FIRM_INFO.heroSubheading}
              </p>

              {/* Advocate & Firm Identity Card */}
              <div className="mt-7 p-5 rounded-2xl bg-white/95 border border-[#D5EBDD] shadow-xs max-w-xl">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E5F4E9] text-[#27864D] flex items-center justify-center shrink-0 mt-0.5">
                    <Scale className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-[#163451] leading-snug">
                      {FIRM_INFO.advocateName}
                    </p>
                    <p className="text-sm font-semibold text-[#27864D] mt-0.5">
                      {FIRM_INFO.firmName}
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A6785] mt-1">
                      {FIRM_INFO.association}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors duration-150 shadow-sm whitespace-nowrap"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#163451]/25 rounded-xl transition-colors duration-150 whitespace-nowrap"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            {/* Hero Visual Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#D7E8FA] shadow-lg shadow-[#163451]/8 bg-white">
                <SafeImage
                  src={SITE_IMAGES.hero}
                  alt="Scales of justice and bound law books on an executive desk inside a modern legal and corporate consultancy office"
                  fallbackTitle={FIRM_INFO.firmName}
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-width Quick Direct Contact Strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={FIRM_INFO.mobileHref}
              className="flex items-center gap-3.5 p-4 rounded-xl bg-white/95 border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E5F4E9] text-[#27864D] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#4A6785]">Mobile Helpline</p>
                <p className="text-sm font-semibold text-[#163451] tabular-nums truncate">
                  {FIRM_INFO.mobileDisplay}
                </p>
              </div>
            </a>

            <a
              href={FIRM_INFO.officePhoneHref}
              className="flex items-center gap-3.5 p-4 rounded-xl bg-white/95 border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E5F0FC] text-[#163451] flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#4A6785]">Office Telephone</p>
                <p className="text-sm font-semibold text-[#163451] tabular-nums truncate">
                  {FIRM_INFO.officePhoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={FIRM_INFO.emailHref}
              className="flex items-center gap-3.5 p-4 rounded-xl bg-white/95 border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E5F4E9] text-[#27864D] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#4A6785]">Email Desk</p>
                <p className="text-sm font-semibold text-[#163451] truncate">{FIRM_INFO.email}</p>
              </div>
            </a>

            <Link
              to="/offices"
              className="flex items-center gap-3.5 p-4 rounded-xl bg-white/95 border border-[#D7E8FA] hover:border-[#27864D]/60 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E5F0FC] text-[#163451] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#4A6785]">Office Locations</p>
                <p className="text-sm font-semibold text-[#163451] truncate">
                  Noida &amp; Greater Noida
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US PREVIEW */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#D7E8FA] bg-[#E5F0FC]/40">
                <SafeImage
                  src={SITE_IMAGES.about}
                  alt="Modern consultation room with organized law library shelves and natural daylight"
                  fallbackTitle="About M.K. Dwivedi & Associates"
                  className="w-full h-full object-cover lg:h-full"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">About the Firm</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451] leading-tight">
                About M.K. Dwivedi &amp; Associates
              </h2>

              <p className="mt-5 text-base text-[#355370] leading-relaxed">
                {FIRM_INFO.firmTitleCase} is a legal and corporate consultancy practice dedicated to
                providing structured legal, taxation, accounting, business registration, corporate
                compliance, financial, loan-related, and documentation services to individuals,
                entrepreneurs, businesses, and organizations.
              </p>

              <p className="mt-4 text-base text-[#355370] leading-relaxed">
                Led by{' '}
                <strong className="font-semibold text-[#163451]">{FIRM_INFO.advocateName}</strong> (
                {FIRM_INFO.association}), the firm assists clients across Noida and Greater Noida
                with clear procedural guidance, careful legal and regulatory drafting, and
                dependable compliance coordination across statutory forums and government portals.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#E5F0FC]">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#163451]">
                    Integrated Practice Scope
                  </h3>
                  <p className="text-sm text-[#4A6785] mt-1 leading-relaxed">
                    Coordinated support spanning litigation, GST &amp; direct tax filings, corporate
                    formation, loan advisory, and essential documentation.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#163451]">
                    Transparent Guidance
                  </h3>
                  <p className="text-sm text-[#4A6785] mt-1 leading-relaxed">
                    Every matter is assessed on its individual facts and applicable statutory
                    framework without unrealistic assurances.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#27864D] hover:text-[#1F6F3F] transition-colors"
                >
                  Read More About Our Practice
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE SERVICES SECTION (WITH UNIQUE SERVICE IMAGES) */}
      <section className="py-16 lg:py-22 bg-brand-green-section border-y border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-2">
                Practice Areas &amp; Dedicated Service Pages
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
                Our Complete Services
              </h2>
              <p className="mt-3 text-base text-[#355370] leading-relaxed">
                Every service opens its own dedicated page with detailed Indian legal &amp; tax
                information, eligibility, documents, step-by-step procedures, FAQs, and pre-filled
                enquiry options.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-xl transition-colors self-start lg:self-auto whitespace-nowrap"
            >
              Search Full Directory ({SERVICES_LIST.length})
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-white rounded-xl border border-[#D7E8FA] mb-10"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#163451] text-white shadow-xs'
                      : 'text-[#355370] hover:bg-[#E5F0FC] hover:text-[#163451]'
                  }`}
                >
                  {category.shortName}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#27864D] text-white shadow-xs'
                  : 'text-[#27864D] hover:bg-[#E5F4E9]'
              }`}
            >
              All Categories ({SERVICES_LIST.length})
            </button>
          </div>

          {/* Active Service Categories & Cards */}
          <div className="space-y-12">
            {activeCategories.map((category) => {
              const categoryServices = SERVICES_LIST.filter(
                (service) => service.categoryId === category.id,
              );
              return (
                <div key={category.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#D5EBDD]">
                    <div>
                      <p className="text-xs font-semibold text-[#27864D]">
                        {category.code} · {category.tagline}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-[#163451] mt-1">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4A6785] max-w-md">{category.description}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryServices.map((service) => (
                      <ServiceCard key={service.slug} service={service} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-2">
              Our Working Principles
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
              Why Choose M.K. Dwivedi &amp; Associates
            </h2>
            <p className="mt-3 text-base text-[#355370] leading-relaxed">
              Practical, disciplined consultancy built around clear statutory procedures, careful
              preparation, and accessible client support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const isGreenSurface = idx % 2 === 0;
              return (
                <article
                  key={item.index}
                  className={`rounded-2xl p-7 border transition-shadow duration-150 hover:shadow-sm ${
                    isGreenSurface
                      ? 'bg-[#E5F4E9]/60 border-[#D5EBDD]'
                      : 'bg-[#E5F0FC]/60 border-[#D7E8FA]'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#27864D] tabular-nums mb-3">
                    {item.index}.
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#163451] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#355370] leading-relaxed">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4B. M.K. DWIVEDI ADVOCATES NETWORK */}
      <section className="py-16 lg:py-22 bg-brand-green-section border-t border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdvocatesNetworkSection compact />
        </div>
      </section>

      {/* 5. DEDICATED YOUTUBE CHANNEL SECTION */}
      <section className="py-16 lg:py-22 bg-brand-blue-section border-y border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-2">
              Legal Awareness &amp; Compliance Videos
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
              Official YouTube Channel
            </h2>
            <p className="mt-3 text-base text-[#355370] leading-relaxed">
              Stay informed with legal awareness, GST compliance, income tax, and corporate
              guidance directly from our official YouTube channel.
            </p>
          </div>

          <YouTubeChannelSection compact />
        </div>
      </section>

      {/* 6. HEAD OFFICE GOOGLE MAPS & ALL THREE OFFICE LOCATIONS */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-2">
                Noida &amp; Greater Noida
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
                Head Office Map &amp; Office Locations
              </h2>
              <p className="mt-3 text-base text-[#355370] leading-relaxed">
                Visit our Head Office in Sector-10 Noida, our Chamber Office in Surajpur, or our
                Branch Office in Alpha-2 Greater Noida.
              </p>
            </div>

            <Link
              to="/offices"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#27864D] hover:text-[#1F6F3F] whitespace-nowrap"
            >
              View All Office Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <HeadOfficeMapSection />
          <OfficeCards />
        </div>
      </section>

      {/* 7. TESTIMONIALS (CLEARLY LABELLED EDITABLE PLACEHOLDERS) */}
      <section className="py-16 lg:py-20 bg-[#E5F4E9]/45 border-t border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#4A6785] mb-2">
              Client Feedback Section · Editable Sample Layout
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
              Client Testimonials
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#355370] leading-relaxed">
              The cards below are clearly marked sample layout placeholders reserved for verified
              client remarks once supplied and approved by the firm. No names, quotes, or ratings
              have been invented.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_PLACEHOLDERS.map((placeholder) => (
              <article
                key={placeholder.id}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#A9C9E8] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A6785] mb-4">
                    <span className="font-semibold text-[#163451]">{placeholder.slotLabel}</span>
                    <span>{placeholder.serviceArea}</span>
                  </div>
                  <p className="text-sm text-[#355370] leading-relaxed italic">
                    &ldquo;{placeholder.placeholderText}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5F0FC]">
                  <p className="text-xs font-semibold text-[#355370]">
                    {placeholder.attributionLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT & ENQUIRY SECTION */}
      <section className="py-16 lg:py-22 bg-brand-hero border-t border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-2">
                  Schedule a Consultation
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
                  Speak With Our Consultancy Desk
                </h2>
                <p className="mt-3 text-base text-[#355370] leading-relaxed">
                  Reach {FIRM_INFO.advocateName} and the team at {FIRM_INFO.firmTitleCase} by phone,
                  WhatsApp, email, or the structured enquiry form.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#D7E8FA] p-6 space-y-4 shadow-xs">
                <div>
                  <p className="font-serif text-lg font-bold text-[#163451]">
                    {FIRM_INFO.advocateName}
                  </p>
                  <p className="text-xs font-semibold text-[#27864D] mt-0.5">
                    {FIRM_INFO.firmName}
                  </p>
                  <p className="text-xs text-[#4A6785] mt-1">{FIRM_INFO.association}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#E5F0FC] text-sm">
                  <a
                    href={FIRM_INFO.mobileHref}
                    className="flex items-center gap-3 text-[#163451] hover:text-[#27864D] transition-colors"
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
                    className="flex items-center gap-3 text-[#163451] hover:text-[#27864D] transition-colors"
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
                    className="flex items-center gap-3 text-[#163451] hover:text-[#27864D] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                    <span>{FIRM_INFO.email}</span>
                  </a>
                </div>

                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
