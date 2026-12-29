import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { FIRM_INFO, OFFICE_LOCATIONS } from '../data/firmData';

export function OfficeCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {OFFICE_LOCATIONS.map((office, idx) => {
        const isGreenTint = idx % 2 === 0;
        return (
          <article
            key={office.id}
            className="flex flex-col justify-between bg-white rounded-2xl border border-[#D7E8FA] p-7 shadow-xs hover:shadow-md hover:shadow-[#163451]/8 transition-shadow duration-150"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    isGreenTint
                      ? 'bg-[#E5F4E9] text-[#27864D] border border-[#D5EBDD]'
                      : 'bg-[#E5F0FC] text-[#163451] border border-[#D7E8FA]'
                  }`}
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-[#4A6785]">{office.cityTag}</span>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#163451] mb-1.5">{office.label}</h3>
              {office.ownerLocationLabel && (
                <p className="text-xs font-semibold text-[#27864D] mb-2.5">
                  {office.ownerLocationLabel}
                </p>
              )}

              <address className="not-italic text-sm text-[#355370] leading-relaxed space-y-0.5">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="mt-7 pt-5 border-t border-[#E5F0FC] flex flex-wrap items-center justify-between gap-3">
              <a
                href={office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={FIRM_INFO.mobileHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163451] hover:text-[#27864D] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#27864D]" aria-hidden="true" />
                {FIRM_INFO.mobileDisplay}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
