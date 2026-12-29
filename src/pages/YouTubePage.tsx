import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info, MessageCircle, Phone, Youtube } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { YouTubeChannelSection } from '../components/YouTubeChannelSection';
import { buildWhatsAppUrl, FIRM_INFO, YOUTUBE_CONFIG } from '../data/firmData';

export function YouTubePage() {
  return (
    <>
      <SeoHead
        title="YouTube Channel — Legal, GST & Tax Awareness | M.K. Dwivedi & Associates"
        description="Watch legal awareness, GST compliance, income tax return, and business registration videos from the official YouTube channel of M.K. Dwivedi & Associates (Advocate Manish Dwivedi)."
        canonicalPath="/youtube"
        keywords={[
          'M.K. Dwivedi & Associates YouTube',
          'Advocate Manish Dwivedi videos',
          'Legal awareness Noida YouTube',
          'GST and ITR information videos India',
        ]}
      />

      {/* Page Banner */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">
            Official Video Resource · Channel ID: {YOUTUBE_CONFIG.channelId}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-3xl leading-tight">
            M.K. Dwivedi &amp; Associates on YouTube
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#355370] max-w-2xl leading-relaxed">
            Educational discussions and practical compliance overviews covering Indian legal
            procedures, GST &amp; GSTIN rules, Income Tax Returns, and business registrations.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors shadow-xs whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              Subscribe to Channel
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#163451] bg-white hover:bg-[#E5F0FC] border border-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
            >
              Request a Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Channel Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <YouTubeChannelSection />

          {/* Transparency & Educational Disclaimer Note */}
          <div className="rounded-2xl bg-[#E5F4E9]/60 border border-[#D5EBDD] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <Info className="w-5 h-5 text-[#27864D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#355370] leading-relaxed">
                <strong className="text-[#163451]">Educational Content Notice: </strong>
                Videos shared on our YouTube channel are intended purely for general legal,
                taxation, and corporate awareness. They do not constitute legal advice for an
                individual dispute. For specific guidance on your matter, please contact our offices
                directly.
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={FIRM_INFO.mobileHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#27864D]" aria-hidden="true" />
                {FIRM_INFO.mobileDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello M.K. Dwivedi & Associates, I saw your YouTube channel and would like to enquire about a consultation.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
