export interface OfficeLocation {
  id: string;
  label: string;
  ownerLocationLabel?: string;
  cityTag: string;
  lines: string[];
  fullAddress: string;
  mapsUrl: string;
  isSearchLink: boolean;
}

const DEFAULT_HEAD_OFFICE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=M.K.%20DWIVEDI%20%26%20ASSOCIATES%2C%20B-4%2C%201st%20Floor%2C%20Sector-10%2C%20Noida%20201301';

const DEFAULT_HEAD_OFFICE_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=M.K.%20DWIVEDI%20%26%20ASSOCIATES%2C%20B-4%2C%201st%20Floor%2C%20Sector-10%2C%20Noida%20201301&t=&z=15&ie=UTF8&iwloc=&output=embed';

const CONFIGURED_HEAD_OFFICE_MAP_URL =
  (import.meta.env.VITE_HEAD_OFFICE_MAP_URL as string | undefined)?.trim() || '';

const CONFIGURED_HEAD_OFFICE_EMBED_URL =
  (import.meta.env.VITE_HEAD_OFFICE_MAP_EMBED_URL as string | undefined)?.trim() || '';

export const FIRM_INFO = {
  firmName: 'M.K. DWIVEDI & ASSOCIATES',
  firmTitleCase: 'M.K. Dwivedi & Associates',
  advocateName: 'Advocate Manish Dwivedi',
  association: 'Executive Member of Noida Bar Association (REGD.)',
  mobileDisplay: '+91-9911569831',
  mobileHref: 'tel:+919911569831',
  officePhoneDisplay: '0120-4277357',
  officePhoneHref: 'tel:+911204277357',
  email: 'mdwivedi.m2020@gmail.com',
  emailHref: 'mailto:mdwivedi.m2020@gmail.com',
  whatsappNumber: '919911569831',
  whatsappBaseUrl: 'https://wa.me/919911569831',
  whatsappDefaultMessage:
    'Hello M.K. Dwivedi & Associates, I would like to enquire about your services.',
  heroHeading: 'Your Trusted Legal & Corporate Consultancy Partner',
  heroSubheading:
    'Comprehensive Legal, GST, Taxation, Business Registration and Corporate Compliance Solutions.',
  disclaimerShort:
    'Information on this website is provided for general informational purposes only and does not constitute legal advice or establish an advocate-client relationship. Legal, tax, and regulatory outcomes depend on individual facts, documentation, and applicable law. No outcome or approval is guaranteed.',
} as const;

export const HEAD_OFFICE_MAP_CONFIG = {
  businessName: 'M.K. DWIVEDI & ASSOCIATES',
  ownerLocationLabel: 'Work (M K DWIVEDI & ASSOCIATES)',
  address: 'B-4, 1st Floor, Sector-10, Noida - 201301, Uttar Pradesh, India.',
  mapUrl: CONFIGURED_HEAD_OFFICE_MAP_URL || DEFAULT_HEAD_OFFICE_MAP_URL,
  embedUrl: CONFIGURED_HEAD_OFFICE_EMBED_URL || DEFAULT_HEAD_OFFICE_MAP_EMBED_URL,
  isCustomVerifiedPin: Boolean(CONFIGURED_HEAD_OFFICE_MAP_URL),
} as const;

export const YOUTUBE_CONFIG = {
  channelId: 'UCu6oirfwKQwGNp3NNgmSbnQ',
  channelUrl: 'https://www.youtube.com/channel/UCu6oirfwKQwGNp3NNgmSbnQ',
  uploadsPlaylistId: 'UUu6oirfwKQwGNp3NNgmSbnQ',
  uploadsEmbedUrl:
    'https://www.youtube.com/embed/videoseries?list=UUu6oirfwKQwGNp3NNgmSbnQ&rel=0',
  channelTitle: 'M.K. Dwivedi & Associates — Official YouTube Channel',
  channelDescription:
    'Legal awareness, GST compliance explanations, income tax filing guidance, and business registration insights from Advocate Manish Dwivedi.',
  categories: [
    {
      id: 'legal-awareness',
      title: 'Legal Awareness & Rights',
      description:
        'General educational explainers on civil disputes, criminal procedure basics, legal notices, and borrower legal protections in India.',
      relatedServicePath: '/services?category=legal-services',
    },
    {
      id: 'gst-updates',
      title: 'GST & Indirect Tax Guidance',
      description:
        'Practical walk-throughs covering GST registration, GSTIN verification, GSTR return schedules, and statutory compliance requirements.',
      relatedServicePath: '/services?category=gst-taxation',
    },
    {
      id: 'income-tax',
      title: 'Income Tax & ITR Insights',
      description:
        'Clear overviews of ITR forms, document checklists, e-verification steps, and compliance timelines for individuals and businesses.',
      relatedServicePath: '/services/income-tax-return-filing',
    },
    {
      id: 'business-compliance',
      title: 'Business & Corporate Information',
      description:
        'Informative updates on company incorporation, MSME / Udyam registration, trademarks, FSSAI, and ongoing corporate filings.',
      relatedServicePath: '/services?category=business-corporate',
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? FIRM_INFO.whatsappDefaultMessage;
  return `${FIRM_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello ${FIRM_INFO.firmTitleCase}, I would like to enquire about ${serviceTitle}.`,
  );
}

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'head-office',
    label: 'Head Office',
    ownerLocationLabel: HEAD_OFFICE_MAP_CONFIG.ownerLocationLabel,
    cityTag: 'Sector-10, Noida',
    lines: ['B-4, 1st Floor, Sector-10,', 'Noida - 201301, Uttar Pradesh, India.'],
    fullAddress: 'B-4, 1st Floor, Sector-10, Noida - 201301, Uttar Pradesh, India.',
    mapsUrl: HEAD_OFFICE_MAP_CONFIG.mapUrl,
    isSearchLink: !HEAD_OFFICE_MAP_CONFIG.isCustomVerifiedPin,
  },
  {
    id: 'chamber-office',
    label: 'Chamber Office',
    cityTag: 'Surajpur, Greater Noida',
    lines: ['Chamber No. 62, Street No. 3,', 'Surajpur, Greater Noida,', 'Uttar Pradesh, India.'],
    fullAddress: 'Chamber No. 62, Street No. 3, Surajpur, Greater Noida, Uttar Pradesh, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Chamber No. 62, Street No. 3, Surajpur, Greater Noida, Uttar Pradesh, India',
      ),
    isSearchLink: true,
  },
  {
    id: 'branch-office',
    label: 'Branch Office',
    cityTag: 'Alpha-2, Greater Noida',
    lines: [
      'Chamber No. 98, 4th Floor,',
      'KS Complex, Alpha-2,',
      'Greater Noida, Uttar Pradesh, India.',
    ],
    fullAddress:
      'Chamber No. 98, 4th Floor, KS Complex, Alpha-2, Greater Noida, Uttar Pradesh, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Chamber No. 98, 4th Floor, KS Complex, Alpha-2, Greater Noida, Uttar Pradesh, India',
      ),
    isSearchLink: true,
  },
];

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    index: '01',
    title: 'Comprehensive Service Solutions',
    description:
      'Integrated assistance across legal representation, GST and direct taxation, business registrations, corporate compliance, loan-related matters, and statutory documentation under one roof.',
  },
  {
    index: '02',
    title: 'Professional Legal and Compliance Assistance',
    description:
      'Structured legal drafting, representation, and procedural guidance informed by statutory requirements before courts, tribunals, and appellate authorities.',
  },
  {
    index: '03',
    title: 'Business and Taxation Support',
    description:
      'Practical support for entrepreneurs, traders, and organizations covering entity incorporation, GST compliance, income tax returns, accounting records, and corporate filings.',
  },
  {
    index: '04',
    title: 'Documentation Assistance',
    description:
      'Careful preparation, verification, and coordination of personal, commercial, and regulatory documentation to reduce avoidable procedural delays.',
  },
  {
    index: '05',
    title: 'Client-focused Approach',
    description:
      'Clear communication, attentive review of individual facts, and transparent discussion of applicable procedures without making unrealistic assurances.',
  },
  {
    index: '06',
    title: 'Convenient Office Locations',
    description:
      'Accessible consultation offices across Sector-10 Noida, Surajpur Greater Noida, and Alpha-2 Greater Noida to serve individuals and businesses across the region.',
  },
];

export interface TestimonialPlaceholder {
  id: string;
  slotLabel: string;
  serviceArea: string;
  placeholderText: string;
  attributionLabel: string;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'sample-1',
    slotLabel: 'Editable Sample Placeholder 01',
    serviceArea: 'GST & Taxation Services',
    placeholderText:
      'Replace this sample slot with an authentic, verified client remark regarding GST registration, return filing, or taxation support once client consent is obtained.',
    attributionLabel: 'Client Name & Business Designation (To Be Added)',
  },
  {
    id: 'sample-2',
    slotLabel: 'Editable Sample Placeholder 02',
    serviceArea: 'Legal Advisory & Documentation',
    placeholderText:
      'Replace this sample slot with verified feedback from a client assisted with legal consultation, notice drafting, or representation once approved for publication.',
    attributionLabel: 'Client Name & City (To Be Added)',
  },
  {
    id: 'sample-3',
    slotLabel: 'Editable Sample Placeholder 03',
    serviceArea: 'Business Registration & Compliance',
    placeholderText:
      'Replace this sample slot with an actual client testimonial covering company registration, MSME compliance, or corporate documentation when supplied by the firm.',
    attributionLabel: 'Organization Representative (To Be Added)',
  },
];

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_legal_consultancy_1796728482982.jpg',
  about: '/src/assets/images/about_law_office_1796728484491.jpg',
  offices: '/src/assets/images/corporate_advisory_desk_1796728484966.jpg',
  svcGstRegistration: '/src/assets/images/svc_gst_registration_1796729852301.jpg',
  svcItrFiling: '/src/assets/images/svc_itr_filing_1796729851215.jpg',
  svcCivilCases: '/src/assets/images/svc_civil_cases_1796729854425.jpg',
  svcCompanyRegistration: '/src/assets/images/svc_company_registration_1796729854788.jpg',
  svcLoanSettlement: '/src/assets/images/svc_loan_settlement_1796729853539.jpg',
  svcPassportAssistance: '/src/assets/images/svc_passport_assistance_1796729855518.jpg',
} as const;
