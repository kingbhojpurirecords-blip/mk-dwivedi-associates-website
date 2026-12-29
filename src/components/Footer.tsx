import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { AdvocateEmblem } from './AdvocateEmblem';
import {
  buildWhatsAppUrl,
  FIRM_INFO,
  OFFICE_LOCATIONS,
  YOUTUBE_CONFIG,
} from '../data/firmData';
import { SERVICE_CATEGORIES } from '../data/servicesData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#E5F0FC]/55 border-t border-[#D7E8FA] text-[#163451]">
      {/* General Legal Disclaimer Bar */}
      <div className="bg-[#E5F4E9] border-b border-[#D5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs sm:text-sm leading-relaxed text-[#1E3F5E]">
            <strong className="font-semibold text-[#163451]">Legal Disclaimer: </strong>
            {FIRM_INFO.disclaimerShort}{' '}
            <Link
              to="/legal-disclaimer"
              className="font-semibold text-[#27864D] underline underline-offset-2 hover:text-[#1F6F3F]"
            >
              Read full disclaimer
            </Link>
          </p>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <AdvocateEmblem className="w-10 h-10 shrink-0" />
              <div>
                <p className="font-serif text-lg font-bold text-[#163451] leading-tight">
                  {FIRM_INFO.firmName}
                </p>
                <p className="text-xs font-medium text-[#27864D] mt-0.5">
                  {FIRM_INFO.advocateName}
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#355370] leading-relaxed">
              A legal and corporate consultancy firm providing legal, GST, taxation, accounting,
              business registration, financial, loan, and documentation assistance to individuals,
              entrepreneurs, businesses, and organizations across Noida and Greater Noida.
            </p>

            <p className="text-xs font-semibold text-[#163451]">{FIRM_INFO.association}</p>

            <div className="space-y-2.5 pt-1 text-sm">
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
                <Phone className="w-4 h-4 text-[#27864D] shrink-0" aria-hidden="true" />
                <span>
                  Office:{' '}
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

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={YOUTUBE_CONFIG.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#163451] bg-white hover:bg-[#D7E8FA] border border-[#D7E8FA] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                  YouTube Channel
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-serif text-base font-bold text-[#163451]">Quick Links</h2>
            <ul className="space-y-2.5 text-sm text-[#355370]">
              <li>
                <Link to="/" className="hover:text-[#27864D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#27864D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#27864D] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/advocates-network" className="hover:text-[#27864D] transition-colors">
                  Advocates Network
                </Link>
              </li>
              <li>
                <Link to="/youtube" className="hover:text-[#27864D] transition-colors">
                  YouTube Channel
                </Link>
              </li>
              <li>
                <Link to="/offices" className="hover:text-[#27864D] transition-colors">
                  Our Offices
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#27864D] transition-colors">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-serif text-base font-bold text-[#163451]">Service Categories</h2>
            <ul className="space-y-2.5 text-sm text-[#355370]">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/services?category=${category.id}`}
                    className="hover:text-[#27864D] transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: All Three Office Addresses */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-serif text-base font-bold text-[#163451]">Office Locations</h2>
            <div className="space-y-4">
              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.id} className="text-sm">
                  <p className="font-semibold text-[#163451] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#27864D] shrink-0" aria-hidden="true" />
                    {office.label}
                  </p>
                  <p className="text-[#355370] text-xs leading-relaxed mt-1 pl-5">
                    {office.fullAddress}
                  </p>
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#27864D] hover:text-[#1F6F3F] mt-1 pl-5"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="bg-[#163451] text-[#E5F0FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs pb-20 sm:pb-5">
          <p className="text-center sm:text-left">
            &copy; {currentYear} {FIRM_INFO.firmName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/legal-disclaimer" className="hover:text-white transition-colors">
              Legal Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
