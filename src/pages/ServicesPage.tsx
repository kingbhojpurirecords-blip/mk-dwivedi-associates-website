import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import {
  SERVICE_CATEGORIES,
  SERVICES_LIST,
  type ServiceCategoryId,
} from '../data/servicesData';

const VALID_CATEGORY_IDS = new Set<string>(SERVICE_CATEGORIES.map((cat) => cat.id));

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategoryId>(
    initialCategoryParam && VALID_CATEGORY_IDS.has(initialCategoryParam)
      ? (initialCategoryParam as ServiceCategoryId)
      : 'all',
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && VALID_CATEGORY_IDS.has(param)) {
      setSelectedCategory(param as ServiceCategoryId);
    } else if (!param) {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  const handleCategoryChange = (value: 'all' | ServiceCategoryId) => {
    setSelectedCategory(value);
    if (value === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: value }, { replace: true });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredServices = SERVICES_LIST.filter((service) => {
    const matchesCategory =
      selectedCategory === 'all' || service.categoryId === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      service.title.toLowerCase().includes(normalizedQuery) ||
      service.shortDescription.toLowerCase().includes(normalizedQuery) ||
      service.keywords.some((kw) => kw.toLowerCase().includes(normalizedQuery))
    );
  });

  const categoriesToRender = SERVICE_CATEGORIES.filter((cat) =>
    filteredServices.some((service) => service.categoryId === cat.id),
  );

  return (
    <>
      <SeoHead
        title="Legal, GST, Tax & Corporate Services in Noida | M.K. Dwivedi & Associates"
        description="Complete searchable directory of GST Registration, GSTIN Information, GST Return Filing, ITR, Civil & Criminal Legal Services, NCLT, Company Registration, MSME / Udyam, Loan Settlement, and Documentation services in Noida & Greater Noida."
        canonicalPath="/services"
        keywords={[
          'GST Registration in Noida',
          'GSTIN Information',
          'GST Return Filing in Greater Noida',
          'Legal Services in Greater Noida',
          'Company Registration in Noida',
          'MSME Registration in Noida',
          'Loan Settlement Legal Assistance',
        ]}
      />

      {/* Page Header */}
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] mb-3">
            5 Practice Categories · {SERVICES_LIST.length} Dedicated Service Pages
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#163451] max-w-3xl leading-tight">
            Our Complete Legal, Tax &amp; Corporate Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#355370] max-w-2xl leading-relaxed">
            Browse services by practice area or search by keyword. Every card opens its own
            dedicated page with unique imagery, detailed legal &amp; procedural guides, documents,
            and FAQs.
          </p>

          {/* Search & Category Controls */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-xl">
              <Search
                className="w-4 h-4 text-[#4A6785] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g., GSTIN, ITR, Civil, NCLT, Udyam, Loan, Passport)..."
                aria-label="Search services"
                className="w-full pl-11 pr-10 py-3 text-sm bg-white border border-[#D7E8FA] rounded-xl text-[#163451] placeholder:text-[#7A94AE] focus:outline-none focus:ring-2 focus:ring-[#27864D]/30 focus:border-[#27864D]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#4A6785] hover:text-[#163451] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter services by practice category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => handleCategoryChange('all')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#163451] text-white border-[#163451]'
                    : 'bg-white text-[#355370] border-[#D7E8FA] hover:bg-[#E5F0FC]'
                }`}
              >
                All Services ({SERVICES_LIST.length})
              </button>

              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#27864D] text-white border-[#27864D]'
                        : 'bg-white text-[#355370] border-[#D7E8FA] hover:bg-[#E5F4E9]'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categoriesToRender.length === 0 ? (
            <div className="rounded-2xl bg-[#E5F0FC]/50 border border-[#D7E8FA] p-10 text-center max-w-xl mx-auto">
              <h2 className="font-serif text-2xl font-bold text-[#163451]">
                No Matching Services Found
              </h2>
              <p className="text-sm text-[#4A6785] mt-2">
                Try clearing your search keyword or view all service categories. You can also send a
                direct enquiry for custom requirements.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleCategoryChange('all');
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors cursor-pointer"
                >
                  Show All Services
                </button>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-14">
              {categoriesToRender.map((category) => {
                const items = filteredServices.filter((s) => s.categoryId === category.id);
                return (
                  <div key={category.id} id={category.id}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#D7E8FA]">
                      <div>
                        <p className="text-xs font-semibold text-[#27864D]">
                          {category.code} · {category.tagline}
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451] mt-1">
                          {category.name}
                        </h2>
                      </div>
                      <p className="text-sm text-[#4A6785] max-w-lg">{category.description}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {items.map((service) => (
                        <ServiceCard key={service.slug} service={service} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
