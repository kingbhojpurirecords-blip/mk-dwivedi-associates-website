import { Building2, ExternalLink, Info, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_INFO, HEAD_OFFICE_MAP_CONFIG } from '../data/firmData';

export function HeadOfficeMapSection() {
  return (
    <div className="rounded-2xl bg-white border border-[#D7E8FA] shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Head Office Address Card & Direct Actions */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-gradient-to-br from-[#E5F4E9]/65 via-white to-[#E5F0FC]/65 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D7E8FA]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#E5F4E9] border border-[#D5EBDD] text-[#27864D] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#27864D]">Head Office · Sector-10, Noida</p>
                <h3 className="font-serif text-xl font-bold text-[#163451]">
                  {HEAD_OFFICE_MAP_CONFIG.businessName}
                </h3>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#D7E8FA] p-4 space-y-2 text-sm">
              <p className="text-xs font-semibold text-[#4A6785]">
                Location Reference:{' '}
                <span className="text-[#163451]">{HEAD_OFFICE_MAP_CONFIG.ownerLocationLabel}</span>
              </p>
              <address className="not-italic text-sm text-[#163451] font-medium leading-relaxed">
                {HEAD_OFFICE_MAP_CONFIG.address}
              </address>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={FIRM_INFO.mobileHref}
                className="flex items-center gap-2.5 text-[#163451] hover:text-[#27864D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                <span>
                  Mobile:{' '}
                  <strong className="font-semibold tabular-nums">{FIRM_INFO.mobileDisplay}</strong>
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
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={HEAD_OFFICE_MAP_CONFIG.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors shadow-xs whitespace-nowrap"
              >
                Get Directions
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={FIRM_INFO.mobileHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello M.K. Dwivedi & Associates, I would like directions or an appointment at your Sector-10 Noida Head Office.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#27864D] bg-white border border-[#D5EBDD] hover:bg-[#E5F4E9] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            {!HEAD_OFFICE_MAP_CONFIG.isCustomVerifiedPin && (
              <p className="flex items-start gap-2 text-xs text-[#4A6785] leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#27864D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  This link opens a Google Maps address search query (not a verified place pin).
                  The map URL is configurable so a verified Google Maps Share link can replace it
                  at any time.
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Right: Interactive Google Maps Search Embed */}
        <div className="lg:col-span-7 min-h-[320px] sm:min-h-[380px] bg-[#E5F0FC]">
          <iframe
            src={HEAD_OFFICE_MAP_CONFIG.embedUrl}
            title="Google Maps search view for M.K. Dwivedi & Associates Head Office, Sector-10, Noida"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
          />
        </div>
      </div>
    </div>
  );
}
