import { SITE_IMAGES } from '../firmData';
import type { ServiceItem } from './types';

export const BUSINESS_CORPORATE_SERVICES: ServiceItem[] = [
  {
    slug: 'company-registration',
    title: 'Company Registration',
    categoryId: 'business-corporate',
    icon: 'Building2',
    imageSrc: SITE_IMAGES.svcCompanyRegistration,
    imageAlt: 'Sunlit modern corporate boardroom table with incorporation portfolios and business documents',
    shortDescription:
      'End-to-end incorporation support for Private Limited Companies, One Person Companies (OPC), LLPs, and Partnership Firms with MCA filings.',
    overview:
      'Formal business incorporation establishes a separate legal identity, clarifies ownership structure, and strengthens credibility with clients, lenders, and investors. M.K. Dwivedi & Associates assists entrepreneurs and growing enterprises in selecting an appropriate structure and completing statutory incorporation filings with the Ministry of Corporate Affairs (MCA) and related registries.',
    deepExplanation: {
      heading: 'Choosing the Right Business Entity Structure in India',
      paragraphs: [
        'Each Indian business structure carries distinct legal liability, ownership flexibility, taxation, and annual compliance obligations. Evaluating these factors before incorporation prevents costly restructuring later.',
        'Incorporation of Private Limited Companies and One Person Companies is processed digitally through MCA’s integrated SPICe+ framework, which consolidates name reservation, incorporation, DIN allotment, PAN, TAN, and allied registrations in coordinated filings.',
      ],
      tableTitle: 'Comparison of Common Business Structures',
      tableHeaders: ['Entity Type', 'Typical Ownership', 'Key Characteristics'],
      tableRows: [
        {
          label: 'Private Limited Company',
          detail: 'Minimum 2 directors & 2 shareholders.',
          note: 'Limited liability, perpetual succession, widely preferred for scaling & funding.',
        },
        {
          label: 'One Person Company (OPC)',
          detail: 'Single promoter + 1 designated nominee.',
          note: 'Limited liability corporate status suited for solo founders.',
        },
        {
          label: 'Limited Liability Partnership (LLP)',
          detail: 'Minimum 2 designated partners.',
          note: 'Blends limited liability with flexible partnership governance.',
        },
        {
          label: 'Partnership / Proprietorship',
          detail: '1 proprietor or 2+ partners via deed.',
          note: 'Simpler setup; unlimited personal liability unlike companies/LLPs.',
        },
      ],
    },
    benefits: [
      'Separate legal personality and limited liability protection (for Companies and LLPs)',
      'Enhanced institutional credibility for B2B contracts, tenders, and banking facilities',
      'Clear equity ownership documentation via MOA, AOA, or LLP Agreement',
      'Coordinated initiation of PAN, TAN, and post-incorporation tax registrations',
    ],
    eligibility: [
      'Indian or eligible foreign nationals aged 18+ with valid KYC and DIN/DSC eligibility (at least one resident director required for Indian companies)',
      'Founders with a unique proposed business name complying with MCA naming guidelines',
      'Valid physical registered office address in India with owner consent',
    ],
    documents: [
      'PAN and Aadhaar (or Passport for foreign nationals) of all proposed directors/partners',
      'Recent bank statement or utility bill as personal address proof of promoters',
      'Passport-size photographs and active email/mobile details for DSC and OTP verification',
      'Registered office utility bill (not older than 2 months), rent agreement, and signed NOC from property owner',
    ],
    procedure: [
      'Consultation on entity structure, shareholding split, authorized capital, and main business objects',
      'Preliminary name availability and trademark conflict check',
      'Digital Signature Certificate (DSC) procurement and SPICe+ Part A name reservation on MCA',
      'Drafting Memorandum of Association (MOA), Articles of Association (AOA), or LLP Agreement',
      'Filing SPICe+ Part B / FiLLiP forms with verified KYC and registered office proofs',
      'Receipt of Certificate of Incorporation (COI), CIN/LLPIN, PAN, and TAN (subject to ROC approval)',
    ],
    faqs: [
      {
        question: 'Can I register a Private Limited Company from a residential address?',
        answer:
          'Yes. A residential property can be used as a registered office address for communication purposes provided valid ownership/rent proof and owner NOC are submitted, subject to local zoning norms for actual commercial activity.',
      },
      {
        question: 'What compliance applies immediately after company incorporation?',
        answer:
          'Newly incorporated companies must open a corporate bank account, deposit subscribed share capital, file Commencement of Business (INC-20A) within statutory timelines, and appoint a first auditor.',
      },
      {
        question: 'How many directors are needed for a Private Limited Company?',
        answer:
          'A minimum of 2 directors and 2 shareholders is required, with at least one director resident in India.',
      },
    ],
    importantConsiderations: [
      'Name approval and incorporation issuance are solely subject to scrutiny and approval by the Central Registration Centre (CRC) / Registrar of Companies (MCA).',
      'Statutory government stamp duties and MCA filing fees vary by state and authorized capital.',
      'This page provides general corporate information and is not formal legal advice.',
    ],
    seoTitle: 'Company Registration in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Private Limited, OPC, LLP, and Partnership Company Registration in Noida and Greater Noida. Entity comparison, documents, MCA SPICe+ procedure, and FAQs.',
    keywords: ['Company Registration in Noida', 'Private Limited registration Greater Noida', 'LLP registration Noida'],
  },
  {
    slug: 'msme-udyam-registration',
    legacySlugs: ['msme-registration'],
    title: 'MSME / Udyam Registration',
    categoryId: 'business-corporate',
    icon: 'Factory',
    imageSrc: '/images/services/msme-udyam-registration.svg',
    imageAlt: 'Udyam MSME enterprise classification graphic showing Micro, Small, and Medium tiers',
    shortDescription:
      'Complete Udyam / MSME registration, NIC activity code mapping, classification verification, and certificate update assistance.',
    overview:
      'Udyam Registration is the official online registration system introduced by the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India, replacing earlier Udyog Aadhaar and EM-II filings. It grants eligible manufacturing and service enterprises a permanent Udyam Registration Number (URN) and dynamic QR-coded e-certificate integrated with PAN and GST databases.',
    deepExplanation: {
      heading: 'Udyam Classification Criteria & Statutory Significance',
      paragraphs: [
        'Under the MSMED Act framework and notified composite criteria, enterprises are classified as Micro, Small, or Medium based on BOTH investment in plant and machinery/equipment AND annual turnover (figures are verified automatically from Income Tax and GST portals).',
        'MSME registration also enables eligible micro and small enterprises to seek statutory protections against delayed buyer payments under the MSMED Act (including access to MSME Samadhaan) and participate in government procurement preferences where eligible.',
      ],
      tableTitle: 'Composite MSME Classification Framework (Subject to Official Notifications)',
      tableHeaders: ['Category', 'Composite Investment & Turnover Basis', 'Portal Linkage'],
      tableRows: [
        {
          label: 'Micro Enterprise',
          detail: 'Smallest investment & annual turnover tier notified by Ministry of MSME.',
          note: 'Auto-validated via PAN & GST data.',
        },
        {
          label: 'Small Enterprise',
          detail: 'Mid-tier investment & annual turnover bracket for growing units.',
          note: 'Eligible for notified MSME schemes.',
        },
        {
          label: 'Medium Enterprise',
          detail: 'Upper MSME investment & turnover bracket notified by Government of India.',
          note: 'Dynamic classification updated annually.',
        },
      ],
    },
    benefits: [
      'Official Government of India Udyam Registration Certificate with permanent Udyam Number',
      'Eligibility to apply for notified MSME credit schemes, collateral-free lending programs, and subsidies (subject to lender/scheme norms)',
      'Access to statutory protection against delayed commercial payments for eligible Micro & Small units',
      'Preference and EMD concessions in eligible public procurement and GeM tenders',
      'Concessional government fees in select registrations such as eligible Trademark applications',
    ],
    eligibility: [
      'Proprietorships, Partnership Firms, LLPs, Private/Public Limited Companies, HUFs, Co-operative Societies, and Trusts engaged in manufacturing, services, or eligible retail/wholesale trade',
      'Enterprise meeting notified composite investment and turnover limits for Micro, Small, or Medium status',
      'Valid Aadhaar of proprietor, managing partner, Karta, or authorized signatory along with entity PAN',
    ],
    documents: [
      'Aadhaar number of proprietor / managing partner / authorized director (linked with mobile for OTP)',
      'PAN card of the enterprise/entity and GSTIN (if registered under GST)',
      'Business name, constitution type, plant/office address, and date of commencement',
      'Active bank account number and IFSC code',
      'Major business activity description for accurate 5-digit NIC code selection',
    ],
    procedure: [
      'Verification of enterprise eligibility, PAN-GST alignment, and appropriate NIC activity codes',
      'Aadhaar OTP authentication on the official Government of India Udyam Registration portal',
      'Entry of entity details, bank particulars, employment count, and investment/turnover information',
      'Final OTP verification and submission on the portal',
      'Retrieval and verification of the official Udyam Registration Certificate (URN)',
    ],
    faqs: [
      {
        question: 'Does Udyam Registration require renewal every year?',
        answer:
          'No. Udyam Registration is a one-time permanent registration, though enterprise classification updates dynamically using Income Tax and GST data, and changes in address, activity, or bank details should be updated promptly.',
      },
      {
        question: 'Are retail and wholesale traders eligible for Udyam Registration?',
        answer:
          'Yes, retail and wholesale traders are permitted to register on the Udyam portal primarily for Priority Sector Lending benefits as notified by the Ministry of MSME.',
      },
      {
        question: 'Can a single enterprise hold multiple Udyam Registrations?',
        answer:
          'No. Only one Udyam Registration is permitted per enterprise/PAN; multiple branches or activities can be added under the same Udyam Number.',
      },
    ],
    importantConsiderations: [
      'Official Ministry of MSME classification thresholds and scheme benefits are governed by Government of India notifications and may be revised periodically.',
      'Udyam registration grants eligibility to apply for schemes; loan sanction or subsidy approval remains solely at the discretion of respective banks or government agencies.',
      'This guide is general informational content and does not constitute formal legal or financial advice.',
    ],
    seoTitle: 'MSME / Udyam Registration in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Complete MSME / Udyam Registration assistance in Noida & Greater Noida. Eligibility, benefits, documents, NIC code mapping, and online application process.',
    keywords: ['MSME Registration in Noida', 'Udyam Registration Greater Noida', 'MSME consultant Noida'],
  },
  {
    slug: 'trademark-registration',
    title: 'Trademark Registration',
    categoryId: 'business-corporate',
    icon: 'Award',
    imageSrc: '/images/services/trademark-registration.svg',
    imageAlt: 'TM brand protection emblem and Trade Marks Registry filing steps visual',
    shortDescription:
      'Preliminary trademark search guidance, Nice class selection, TM-A application filing, examination replies, and brand renewal support.',
    overview:
      'A trademark legally distinguishes your brand name, logo, tagline, or packaging from competitors in the marketplace under the Trade Marks Act, 1999. Obtaining trademark registration strengthens exclusive brand ownership across India and equips businesses with statutory remedies against unauthorized imitation or infringement.',
    benefits: [
      'Establishes formal statutory recognition and nationwide protection in registered goods/services classes',
      'Authorizes use of the ™ symbol upon application filing and the ® symbol once formally registered',
      'Deters brand copying on e-commerce marketplaces, domain names, and local markets',
      'Creates a transferable intangible business asset capable of licensing or franchising',
    ],
    eligibility: [
      'Individuals, sole proprietors, startups, MSMEs, partnership firms, LLPs, companies, trusts, and societies',
      'Distinctive brand names, logos, device marks, or slogans not deceptively similar to earlier registered marks in the same class',
    ],
    documents: [
      'Brand name text and high-resolution logo artwork (for device/logo marks)',
      'Applicant KYC and business constitution details (including Udyam/MSME or DPIIT Startup certificate if claiming concessional government fee)',
      'Description of goods or services to identify exact Nice Classification class(es)',
      'User affidavit and supporting prior-use evidence (invoices, domain, packaging) if claiming prior use',
      'Signed Power of Attorney (Form TM-48) where filed through an authorized representative',
    ],
    procedure: [
      'Preliminary public trademark search on the IP India database to review identical or similar marks',
      'Selection of appropriate Nice Classification class(es) and filing basis (Proposed to be Used vs. Prior Use)',
      'Preparation and online filing of Form TM-A on the Controller General of Patents, Designs & Trade Marks portal',
      'Tracking Examination Report and drafting legal replies to objections under Sections 9 or 11 if raised',
      'Publication in the Trade Marks Journal (4-month opposition window) and issuance of Registration Certificate if unopposed/decided favorably',
    ],
    faqs: [
      {
        question: 'When can I start using the ™ symbol vs. the ® symbol?',
        answer:
          'Applicants generally use ™ after filing a trademark application to indicate a pending claim. The ® symbol may legally be used only after the Trade Marks Registry grants formal registration.',
      },
      {
        question: 'How long is a registered Indian trademark valid?',
        answer:
          'A trademark registration is valid for 10 years from the date of application and can be renewed indefinitely in 10-year blocks upon timely renewal filing.',
      },
      {
        question: 'Does filing a TM-A application guarantee final registration?',
        answer:
          'No. Every application undergoes statutory examination by the Trade Marks Registry and journal publication where third-party oppositions may be filed.',
      },
    ],
    importantConsiderations: [
      'Trademark examination, hearings, opposition proceedings, and registration grants are decided solely by the Registrar of Trade Marks.',
      'Government filing fees differ between individuals/MSMEs/startups and larger corporate entities as notified by IP India.',
      'This content is general information and not formal intellectual property legal advice.',
    ],
    seoTitle: 'Trademark Registration in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Protect your brand name and logo with Trademark Registration, public search review, TM-A filing, and examination replies in Noida & Greater Noida.',
    keywords: ['Trademark Registration Noida', 'Brand registration Greater Noida', 'TM filing consultant Noida'],
  },
  {
    slug: 'fssai-registration',
    title: 'FSSAI Registration',
    categoryId: 'business-corporate',
    icon: 'Utensils',
    imageSrc: '/images/services/fssai-registration.svg',
    imageAlt: 'Food safety leaf emblem and FSSAI Basic, State, and Central license breakdown visual',
    shortDescription:
      'FSSAI Basic Registration, State/Central License guidance, FoSCoS portal filing, modifications, and renewal assistance for food businesses.',
    overview:
      'Under the Food Safety and Standards Act, 2006, every Food Business Operator (FBO) involved in manufacturing, processing, packaging, storage, transportation, distribution, catering, cloud kitchens, or food retail must hold valid FSSAI Registration or Licensing. The 14-digit FSSAI number must be displayed prominently at premises and on packaged food labels.',
    benefits: [
      'Statutory compliance under the Food Safety and Standards Act, 2006',
      'Mandatory prerequisite for listing on food delivery platforms and institutional catering contracts',
      'Builds consumer trust through verifiable 14-digit FSSAI license display',
      'Helps avoid regulatory penalties or closure notices during food safety inspections',
    ],
    eligibility: [
      'Basic Registration: Petty food businesses within notified annual turnover thresholds (generally up to Rs. 12 lakh)',
      'State License: Medium-sized manufacturers, restaurants, hotels, distributors, and storage units within state-level turnover/capacity thresholds',
      'Central License: Large food businesses, importers/exporters, e-commerce food operators, and multi-state head offices meeting central criteria',
    ],
    documents: [
      'Photo identity and address proof of proprietor, partners, or directors',
      'Proof of food business premises (rent agreement, electricity bill, or ownership deed)',
      'Entity constitution documents (Partnership Deed, Incorporation Certificate, or MOA/AOA)',
      'List of food product categories handled and kitchen/plant layout or equipment list (for State/Central Licenses)',
      'Water test report or NOC documents where mandated for specific manufacturing categories',
    ],
    procedure: [
      'Assessment of business activity, turnover, and production capacity to determine Basic, State, or Central category',
      'Collection and verification of premises proof, product codes, and prescribed declarations',
      'Online application submission through the official FoSCoS (Food Safety Compliance System) portal',
      'Addressing any clarification queries or inspection requirements from the Food Safety Officer',
      'Download of the 14-digit FSSAI Registration Certificate / License and tracking validity for timely renewal',
    ],
    faqs: [
      {
        question: 'Do home kitchens and cloud kitchens need FSSAI Registration?',
        answer:
          'Yes. Even home-based food sellers, bakers, and cloud kitchens supplying food commercially must obtain at least Basic FSSAI Registration (or State License depending on turnover).',
      },
      {
        question: 'When should an FSSAI License be renewed?',
        answer:
          'Renewal applications should be submitted well before expiry (generally at least 30 days prior to expiry as per FSSAI norms) to prevent daily late fees or license lapse.',
      },
      {
        question: 'Is a separate FSSAI license needed for each physical outlet?',
        answer:
          'Yes. FSSAI licenses are premises-specific; each operational unit or branch location generally requires its own registration or license.',
      },
    ],
    importantConsiderations: [
      'FSSAI licensing, inspection norms, and product category rules are administered solely by FSSAI and State Food Safety Authorities via FoSCoS.',
      'Displaying valid FSSAI details and maintaining hygiene standards remain ongoing legal duties of the Food Business Operator.',
      'This page provides general procedural awareness and does not constitute formal legal advice.',
    ],
    seoTitle: 'FSSAI Registration & Food License in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'FSSAI Basic Registration, State & Central License filing, FoSCoS query resolution, and renewal assistance in Noida & Greater Noida.',
    keywords: ['FSSAI Registration Noida', 'Food license Greater Noida', 'FoSCoS consultant Noida'],
  },
  {
    slug: 'business-documentation',
    title: 'Business Documentation',
    categoryId: 'business-corporate',
    icon: 'FolderKanban',
    imageSrc: '/images/services/business-documentation.svg',
    imageAlt: 'Commercial contracts portfolio showing partnership deeds, vendor MOUs, NDAs, and vetted check',
    shortDescription:
      'Drafting and review of partnership deeds, vendor agreements, service contracts, NDAs, employment letters, and board resolutions.',
    overview:
      'Clear commercial contracts protect revenue, define deliverables, allocate liability, and establish enforceable dispute-resolution terms. M.K. Dwivedi & Associates prepares and vets commercial and corporate documents customized to the operating realities of startups, MSMEs, traders, and corporate entities.',
    benefits: [
      'Clarifies payment milestones, scope of work, confidentiality, and exit rights upfront',
      'Reduces misunderstandings among co-founders, partners, vendors, and key clients',
      'Supports smoother legal enforcement if a commercial breach occurs later',
      'Maintains organized internal corporate records such as resolutions and authorizations',
    ],
    eligibility: [
      'Startups and co-founders drafting founder agreements, NDAs, or partnership deeds',
      'Businesses executing supplier, distributor, franchise, or B2B client service contracts',
      'Companies needing board resolutions, authorization letters, or HR offer/appointment letters',
    ],
    documents: [
      'Entity legal name, CIN/GSTIN/PAN, and authorized signatory details',
      'Summary of commercial deliverables, pricing, credit periods, tenure, and termination conditions',
      'Counterparty draft agreement (when seeking contract review/redlining)',
    ],
    procedure: [
      'Commercial requirement briefing to identify operational risks and negotiation priorities',
      'Drafting customized clauses aligned with the Indian Contract Act, 1872',
      'Iterative review with business stakeholders to verify commercial accuracy',
      'Guidance on stamp duty, execution signatures, and witness/company seal requirements',
      'Delivery of ready-to-execute final commercial documentation',
    ],
    faqs: [
      {
        question: 'Why shouldn’t businesses rely on downloaded internet contract templates?',
        answer:
          'Generic templates often reference foreign laws, omit Indian statutory compliance clauses, or leave payment and jurisdiction terms vague—making enforcement difficult in Indian courts.',
      },
      {
        question: 'Can you review a contract sent by a large corporate client before we sign it?',
        answer:
          'Yes. We review third-party contracts to flag high-risk indemnity, liquidated damages, non-compete, or unilateral termination clauses and suggest balanced modifications.',
      },
      {
        question: 'Are electronic agreements valid in India?',
        answer:
          'Subject to the Information Technology Act, 2000 and applicable stamp duty rules (excluding specifically exempted instruments like certain immovable property deeds), properly executed electronic contracts are generally recognized.',
      },
    ],
    importantConsiderations: [
      'Commercial enforceability depends on lawful consideration, clear execution, proper stamping, and governing statutory provisions.',
      'This summary provides general informational guidance and is not transaction-specific legal advice.',
    ],
    seoTitle: 'Business Documentation & Commercial Contracts in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Drafting and vetting of partnership deeds, vendor contracts, NDAs, board resolutions, and commercial documentation in Noida & Greater Noida.',
    keywords: ['Business Documentation Noida', 'Commercial contract drafting Greater Noida', 'Partnership deed Noida'],
  },
  {
    slug: 'corporate-compliance',
    legacySlugs: ['corporate-compliance-assistance'],
    title: 'Corporate Compliance',
    categoryId: 'business-corporate',
    icon: 'ClipboardCheck',
    imageSrc: '/images/services/corporate-compliance.svg',
    imageAlt: 'ROC and MCA annual corporate compliance calendar highlighting annual filings, Director KYC, and registers',
    shortDescription:
      'Ongoing ROC annual filings, Director KYC (DIR-3 KYC), event-based MCA forms, statutory registers, and compliance calendars.',
    overview:
      'Companies registered under the Companies Act, 2013 and LLPs under the LLP Act, 2008 are required to fulfill recurring annual and event-based filings with the Registrar of Companies (ROC) regardless of whether they generated revenue during the year. Consistent corporate compliance keeps company status active, prevents director disqualification, and avoids steep daily additional filing fees.',
    benefits: [
      'Helps avoid heavy per-day additional ROC late fees and director DIN deactivation',
      'Maintains "Active" company standing required for banking, loans, and vendor onboarding',
      'Keeps statutory registers, board minutes, and share transfer records audit-ready',
      'Coordinates MCA corporate compliance alongside GST and Income Tax timelines',
    ],
    eligibility: [
      'Private Limited Companies and One Person Companies (OPCs) completing annual AOC-4 / MGT-7 / MGT-7A filings',
      'Limited Liability Partnerships (LLPs) filing annual Form 11 and Form 8',
      'Company directors completing annual DIR-3 KYC verification',
      'Entities executing event-based changes (director appointment/resignation, office address shift, capital increase)',
    ],
    documents: [
      'Company CIN / LLPIN and active Digital Signature Certificates (DSC) of directors/partners',
      'Signed financial statements, auditor’s report, and board/AGM meeting minutes',
      'Director DIN, PAN, Aadhaar, and personal email/mobile for DIR-3 KYC',
      'Resolutions and supporting proofs for event-based MCA changes',
    ],
    procedure: [
      'Audit of current MCA Master Data and identification of pending annual or event-based compliances',
      'Preparation of board resolutions, notices, minutes, and required statutory attachments',
      'Verification of forms with practicing professionals where statutory certification is mandated',
      'Online filing of forms on the MCA V3 portal and payment of prescribed statutory challans',
      'Archiving SRN receipts and updating the annual compliance calendar',
    ],
    faqs: [
      {
        question: 'Does a company with zero business activity still need to file annual ROC returns?',
        answer:
          'Yes. Every active registered company and LLP must complete annual ROC filings even with nil turnover, unless formally converted to Dormant status or lawfully struck off.',
      },
      {
        question: 'What happens if a director misses annual DIR-3 KYC?',
        answer:
          'The director’s DIN is marked "Deactivated due to non-filing of DIR-3 KYC" and can only be reactivated after filing the pending KYC with the prescribed MCA late fee.',
      },
      {
        question: 'When are event-based MCA forms required?',
        answer:
          'Changes in directors, registered office address, authorized share capital, charge creation/satisfaction, or auditor appointments trigger specific time-bound MCA filings.',
      },
    ],
    importantConsiderations: [
      'Certain MCA e-forms legally require digital certification by a practicing Company Secretary, Chartered Accountant, or Cost Accountant; our consultancy coordinates compliance documentation and filing workflows appropriately.',
      'Statutory filing fees and deadlines are prescribed strictly by the Ministry of Corporate Affairs.',
      'This content is general corporate compliance information and not formal legal advice.',
    ],
    seoTitle: 'Corporate Compliance & ROC Filing Assistance in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Ongoing ROC annual filings, MCA compliance, Director KYC (DIR-3 KYC), and corporate statutory support in Noida & Greater Noida.',
    keywords: ['Corporate Compliance Noida', 'ROC filing Greater Noida', 'MCA compliance consultant Noida'],
  },
];
