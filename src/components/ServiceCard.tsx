import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { ServiceIcon } from './ServiceIcon';
import { getCategoryById, type ServiceItem } from '../data/servicesData';

interface ServiceCardProps {
  service: ServiceItem;
  showCategoryMeta?: boolean;
}

export function ServiceCard({ service, showCategoryMeta = false }: ServiceCardProps) {
  const category = getCategoryById(service.categoryId);
  const isGreen = category.tint === 'green';

  return (
    <article className="group flex flex-col justify-between bg-white rounded-2xl border border-[#D7E8FA] hover:border-[#27864D]/60 overflow-hidden transition-all duration-150 hover:shadow-md hover:shadow-[#163451]/8">
      <div>
        {/* Unique Service Image Thumbnail */}
        <Link
          to={`/services/${service.slug}`}
          className="block relative aspect-[16/9] bg-[#E5F0FC] overflow-hidden border-b border-[#D7E8FA]/80 focus-visible:outline-2 focus-visible:outline-[#27864D]"
        >
          <SafeImage
            src={service.imageSrc}
            alt={service.imageAlt}
            fallbackTitle={service.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="p-6 pb-4">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                isGreen
                  ? 'bg-[#E5F4E9] text-[#27864D] group-hover:bg-[#D5EBDD]'
                  : 'bg-[#E5F0FC] text-[#163451] group-hover:bg-[#D7E8FA]'
              }`}
            >
              <ServiceIcon name={service.icon} className="w-4 h-4" />
            </div>
            {showCategoryMeta && (
              <span className="text-xs font-medium text-[#4A6785] text-right">
                {category.shortName}
              </span>
            )}
          </div>

          <h3 className="font-serif text-lg font-bold text-[#163451] leading-snug mb-2">
            <Link
              to={`/services/${service.slug}`}
              className="hover:text-[#27864D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27864D] rounded-xs"
            >
              {service.title}
            </Link>
          </h3>

          <p className="text-sm text-[#355370] leading-relaxed">{service.shortDescription}</p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-[#E5F0FC] flex items-center justify-between gap-3 bg-[#FAFCFF]">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163451] hover:text-[#27864D] transition-colors whitespace-nowrap"
        >
          View Details
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-[#27864D] bg-[#E5F4E9] hover:bg-[#27864D] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap"
        >
          Enquire
        </Link>
      </div>
    </article>
  );
}
