import { GST_TAXATION_SERVICES } from './services/gstTaxationServices';
import { LEGAL_SERVICES } from './services/legalServices';
import { BUSINESS_CORPORATE_SERVICES } from './services/businessCorporateServices';
import { FINANCIAL_LOAN_SERVICES } from './services/financialLoanServices';
import { DOCUMENTATION_SERVICES } from './services/documentationServices';
import type { ServiceCategory, ServiceCategoryId, ServiceItem } from './services/types';

export type {
  ServiceCategory,
  ServiceCategoryId,
  ServiceComparisonRow,
  ServiceFaq,
  ServiceIconName,
  ServiceItem,
} from './services/types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'gst-taxation',
    code: 'Category A',
    name: 'GST & Taxation',
    shortName: 'GST & Taxation',
    tagline: 'GST, GSTIN, Returns, ITR, Accounting, IEC & Appeals',
    description:
      'Registration, GSTIN guidance, return preparation, direct taxation, accounting maintenance, trade licensing, and appellate representation.',
    tint: 'green',
  },
  {
    id: 'legal-services',
    code: 'Category B',
    name: 'Legal Services',
    shortName: 'Legal Services',
    tagline: 'Civil, Criminal, NCLT, Notices & Legal Documentation',
    description:
      'Dedicated legal representation, drafting, and advisory across civil, criminal, corporate tribunal, and financial disputes.',
    tint: 'blue',
  },
  {
    id: 'business-corporate',
    code: 'Category C',
    name: 'Business & Corporate Services',
    shortName: 'Business & Corporate',
    tagline: 'Company, MSME / Udyam, Trademark, FSSAI & Compliance',
    description:
      'End-to-end corporate formation, statutory registrations, brand protection, licensing, and ongoing ROC/MCA compliance support.',
    tint: 'green',
  },
  {
    id: 'financial-loan',
    code: 'Category D',
    name: 'Financial & Loan Services',
    shortName: 'Financial & Loan',
    tagline: 'Loan Settlement, Credit Cards, Insurance & Loan Matters',
    description:
      'Structured legal and procedural guidance for loan documentation, lawful OTS representations, credit card disputes, and insurance claims.',
    tint: 'blue',
  },
  {
    id: 'documentation',
    code: 'Category E',
    name: 'Documentation Services',
    shortName: 'Documentation',
    tagline: 'PAN, Aadhaar, Passport, Driving Licence & Ration Card',
    description:
      'Guided application preparation, correction support, supporting affidavits, and verification checklists for essential documentation.',
    tint: 'green',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  ...GST_TAXATION_SERVICES,
  ...LEGAL_SERVICES,
  ...BUSINESS_CORPORATE_SERVICES,
  ...FINANCIAL_LOAN_SERVICES,
  ...DOCUMENTATION_SERVICES,
];

export function getCategoryById(id: ServiceCategoryId): ServiceCategory {
  return SERVICE_CATEGORIES.find((cat) => cat.id === id) ?? SERVICE_CATEGORIES[0];
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_LIST.find(
    (service) => service.slug === slug || service.legacySlugs?.includes(slug),
  );
}

export function getServicesByCategory(categoryId: ServiceCategoryId): ServiceItem[] {
  return SERVICES_LIST.filter((service) => service.categoryId === categoryId);
}
