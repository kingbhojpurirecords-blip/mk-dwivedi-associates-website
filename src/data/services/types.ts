export type ServiceCategoryId =
  | 'gst-taxation'
  | 'legal-services'
  | 'business-corporate'
  | 'financial-loan'
  | 'documentation';

export type ServiceIconName =
  | 'FileCheck2'
  | 'BadgeCheck'
  | 'FileSpreadsheet'
  | 'ReceiptText'
  | 'Calculator'
  | 'BookOpenCheck'
  | 'Globe2'
  | 'Scale'
  | 'Landmark'
  | 'ShieldAlert'
  | 'Building2'
  | 'FileSignature'
  | 'MailCheck'
  | 'Briefcase'
  | 'Factory'
  | 'Award'
  | 'Utensils'
  | 'FolderKanban'
  | 'ClipboardCheck'
  | 'HandCoins'
  | 'Handshake'
  | 'CreditCard'
  | 'ShieldCheck'
  | 'IdCard'
  | 'Fingerprint'
  | 'BookUser'
  | 'Car'
  | 'Home';

export interface ServiceCategory {
  id: ServiceCategoryId;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  tint: 'green' | 'blue';
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceComparisonRow {
  label: string;
  detail: string;
  note?: string;
}

export interface ServiceItem {
  slug: string;
  legacySlugs?: string[];
  title: string;
  categoryId: ServiceCategoryId;
  icon: ServiceIconName;
  imageSrc: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  deepExplanation?: {
    heading: string;
    paragraphs: string[];
    tableTitle?: string;
    tableHeaders?: [string, string, string?];
    tableRows?: ServiceComparisonRow[];
  };
  benefits: string[];
  eligibility: string[];
  documents: string[];
  procedure: string[];
  faqs: ServiceFaq[];
  importantConsiderations: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}
