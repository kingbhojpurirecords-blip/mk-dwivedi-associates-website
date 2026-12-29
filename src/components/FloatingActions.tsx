import { useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { buildServiceWhatsAppUrl, buildWhatsAppUrl, FIRM_INFO } from '../data/firmData';
import { buildNetworkWhatsAppUrl } from '../data/advocatesNetworkData';
import { getServiceBySlug } from '../data/servicesData';

export function FloatingActions() {
  const { pathname } = useLocation();

  let whatsappHref = buildWhatsAppUrl();
  if (pathname === '/advocates-network') {
    whatsappHref = buildNetworkWhatsAppUrl();
  } else if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '').split('/')[0];
    const matchedService = getServiceBySlug(slug);
    if (matchedService) {
      whatsappHref = buildServiceWhatsAppUrl(matchedService.title);
    }
  }

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
    >
      <a
        href={FIRM_INFO.mobileHref}
        aria-label={`Call M.K. Dwivedi & Associates at ${FIRM_INFO.mobileDisplay}`}
        className="inline-flex items-center justify-center gap-2 h-11 px-3.5 sm:px-4 rounded-full bg-[#163451] hover:bg-[#0F253B] text-white shadow-lg shadow-[#163451]/20 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27864D] whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-semibold">Call Now</span>
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire via WhatsApp with M.K. Dwivedi & Associates"
        className="inline-flex items-center justify-center gap-2 h-11 px-3.5 sm:px-4 rounded-full bg-[#27864D] hover:bg-[#1F6F3F] text-white shadow-lg shadow-[#163451]/20 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163451] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-semibold">WhatsApp</span>
      </a>
    </div>
  );
}
