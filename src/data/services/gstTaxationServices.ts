import { SITE_IMAGES } from '../firmData';
import type { ServiceItem } from './types';

export const GST_TAXATION_SERVICES: ServiceItem[] = [
  {
    slug: 'gst-registration',
    title: 'GST Registration',
    categoryId: 'gst-taxation',
    icon: 'FileCheck2',
    imageSrc: SITE_IMAGES.svcGstRegistration,
    imageAlt: 'GST compliance binders, calculator, and tax registration forms on a consultancy desk',
    shortDescription:
      'Complete guidance for new GST registration, GST/GSTN/GSTIN compliance setup, Regular vs Composition scheme selection, and portal amendments.',
    overview:
      'Goods and Services Tax (GST) is India’s unified indirect tax framework governing the supply of goods and services across state and central jurisdictions. Businesses meeting statutory turnover criteria or engaged in specified inter-state or e-commerce supplies must obtain GST registration through the Goods and Services Tax Network (GSTN) portal to receive their unique 15-character GSTIN.',
    deepExplanation: {
      heading: 'Understanding GST, GSTN & GSTIN and How They Differ',
      paragraphs: [
        'Many business owners use GST, GSTN, and GSTIN interchangeably, though each plays a distinct statutory and technical role under Indian indirect tax law. GST (Goods and Services Tax) is the substantive tax law enacted through CGST, SGST, IGST, and UTGST Acts that replaced multiple legacy indirect levies such as central excise, service tax, and state VAT on covered supplies.',
        'GSTN (Goods and Services Tax Network) is the official government-owned information technology backbone and common portal (gst.gov.in) that manages registration applications, return filing, electronic tax ledgers, e-way bill integration, and invoice matching between taxpayers and tax authorities.',
        'GSTIN (Goods and Services Tax Identification Number) is the unique 15-character alphanumeric identity allotted to a registered taxpayer for a specific state or union territory once registration is approved by the proper officer.',
      ],
      tableTitle: 'Key Distinction: GST vs. GSTN vs. GSTIN',
      tableHeaders: ['Term', 'Meaning & Role', 'Practical Significance'],
      tableRows: [
        {
          label: 'GST',
          detail: 'Unified indirect tax law on supply of goods & services across India.',
          note: 'Defines tax rates, Input Tax Credit (ITC), and statutory compliance rules.',
        },
        {
          label: 'GSTN',
          detail: 'Official IT infrastructure & online portal (gst.gov.in) operated for GST.',
          note: 'Used for registration, return submission, payment challans, and notices.',
        },
        {
          label: 'GSTIN',
          detail: 'Unique 15-digit PAN-based registration number issued state-wise.',
          note: 'Mandatory on tax invoices to legally collect GST and pass on ITC.',
        },
      ],
    },
    benefits: [
      'Legal authorization to collect GST on taxable supplies and issue valid tax invoices',
      'Eligibility to claim Input Tax Credit (ITC) on qualifying business purchases (under Regular Scheme)',
      'Smoother onboarding with corporate buyers, government tenders, and online e-commerce marketplaces',
      'Facilitates inter-state movement of goods with proper e-way bill compliance',
      'Establishes formal indirect tax identity for banking, vendor empanelment, and business expansion',
    ],
    eligibility: [
      'Suppliers exceeding applicable aggregate turnover thresholds notified under GST law (which vary by state and whether supplying goods exclusively or services)',
      'Businesses making inter-state taxable supplies of goods (unless specifically exempted)',
      'E-commerce operators and sellers required to register under Section 24 of the CGST Act',
      'Persons required to pay tax under Reverse Charge Mechanism (RCM), casual taxable persons, and non-resident taxable persons',
      'Voluntary registration by eligible businesses wishing to transact with GST-registered corporate clients',
    ],
    documents: [
      'PAN card and Aadhaar card of proprietor, partners, or directors',
      'Proof of business constitution (Partnership Deed, Certificate of Incorporation, MOA/AOA, or LLP Agreement)',
      'Passport-size photographs of authorized signatories and promoters',
      'Principal place of business proof (electricity bill, property tax receipt, rent/lease agreement with owner NOC)',
      'Bank account statement, passbook front page, or cancelled cheque',
      'Board Resolution or Letter of Authorization for authorized signatory',
    ],
    procedure: [
      'Eligibility assessment and selection between Regular Scheme and Composition Scheme based on business model',
      'Document verification to align PAN, Aadhaar, address proof, and HSN/SAC activity codes',
      'Online filing of Form GST REG-01 (Part A and Part B) on the GSTN portal with TRN generation',
      'Aadhaar authentication or physical verification as triggered by the GST portal risk parameters',
      'Tracking Application Reference Number (ARN) and filing timely replies if the officer raises Form GST REG-03 clarification queries',
      'Issuance of Form GST REG-06 registration certificate bearing the 15-digit GSTIN (subject to departmental verification)',
    ],
    faqs: [
      {
        question: 'Can a small business below the turnover threshold apply for voluntary GST registration?',
        answer:
          'Yes. Eligible businesses below the mandatory turnover limit may apply voluntarily. Once registered, however, all statutory GST compliance obligations—including periodic return filing—apply from the effective date of registration.',
      },
      {
        question: 'What is the difference between the Regular Scheme and the Composition Scheme?',
        answer:
          'Under the Regular Scheme, taxpayers collect GST at applicable rates and can claim Input Tax Credit. Under the Composition Scheme (subject to turnover and activity eligibility), eligible small taxpayers pay tax at a lower fixed percentage without claiming ITC and cannot generally make inter-state outward supplies of goods.',
      },
      {
        question: 'Is a separate GST registration required for operating in multiple states?',
        answer:
          'Yes. GST registration is state-specific. A business making taxable supplies from places of business in more than one state or union territory must obtain separate GSTINs for each state.',
      },
    ],
    importantConsiderations: [
      'All GST registrations are reviewed and approved solely by the competent central or state GST proper officer; timelines depend on verification and Aadhaar authentication.',
      'Once registered, filing periodic returns (even Nil returns where there is no business activity) is mandatory until proper cancellation is approved.',
      'The content above is general informational material and not formal legal or tax advice; consult Advocate Manish Dwivedi or our taxation desk for guidance specific to your entity.',
    ],
    seoTitle: 'GST Registration in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Complete GST Registration assistance in Noida & Greater Noida. Understand GST, GSTN & GSTIN differences, eligibility, documents, procedure, and compliance with M.K. Dwivedi & Associates.',
    keywords: ['GST Registration in Noida', 'GST Consultant in Noida', 'GSTN GSTIN Noida'],
  },
  {
    slug: 'gstin-information',
    title: 'GSTIN Information',
    categoryId: 'gst-taxation',
    icon: 'BadgeCheck',
    imageSrc: '/images/services/gstin-information.svg',
    imageAlt: 'Diagram illustrating the 15-character structure of an Indian GSTIN number',
    shortDescription:
      'Detailed assistance on 15-digit GSTIN structure, taxpayer verification, core and non-core GSTIN amendments, cancellation, and revocation matters.',
    overview:
      'The Goods and Services Tax Identification Number (GSTIN) is a 15-character PAN-based identifier issued to every registered taxpayer in India under GST law. Accurate maintenance of GSTIN particulars—such as trade name, principal and additional places of business, authorized signatories, and HSN/SAC codes—is critical for uninterrupted invoicing and Input Tax Credit eligibility.',
    deepExplanation: {
      heading: 'How the 15-Character GSTIN Is Structured',
      paragraphs: [
        'Every GSTIN follows a standardized 15-character format maintained by the Goods and Services Tax Network (GSTN). Understanding this structure helps businesses verify vendor tax invoices and avoid mismatches during GSTR-2B reconciliation.',
        'If business particulars change after allotment—such as shifting an office within the same state, adding a branch warehouse, updating partners/directors, or modifying bank details—taxpayers must file timely amendment applications on the GST portal. Similarly, suspended or suo-motu cancelled GSTINs require structured legal replies or revocation petitions within statutory limitation windows.',
      ],
      tableTitle: 'Anatomy of a 15-Digit Indian GSTIN',
      tableHeaders: ['Position', 'Component', 'Example Meaning'],
      tableRows: [
        {
          label: 'Digits 1–2',
          detail: 'State / Union Territory Code as per Indian Census.',
          note: 'For example, 09 represents Uttar Pradesh and 07 represents Delhi.',
        },
        {
          label: 'Characters 3–12',
          detail: '10-character Permanent Account Number (PAN) of the business entity.',
          note: 'Links GST compliance directly to the taxpayer’s Income Tax identity.',
        },
        {
          label: 'Character 13',
          detail: 'Entity Number within the same state under the same PAN.',
          note: '1 for first registration, 2 for a second vertical in the same state.',
        },
        {
          label: 'Character 14',
          detail: 'Default alphabet "Z" reserved by default.',
          note: 'Standard placeholder across Indian GSTINs.',
        },
        {
          label: 'Character 15',
          detail: 'Alphanumeric Check Digit for error detection.',
          note: 'Computed algorithmically to validate authenticity.',
        },
      ],
    },
    benefits: [
      'Ensures accurate vendor verification before releasing GST payments on B2B purchases',
      'Keeps business address, bank account, and signatory records synchronized with GSTN records',
      'Helps prevent GSTIN suspension triggered by unaddressed portal discrepancies or address mismatches',
      'Supports proper filing of revocation applications or voluntary surrender when closing operations',
    ],
    eligibility: [
      'Existing GST-registered taxpayers needing core or non-core profile amendments',
      'Businesses seeking to add additional places of business or godowns within the same state',
      'Taxpayers whose GSTIN has been suspended or cancelled and who require revocation or show-cause replies',
      'Businesses verifying supplier GSTIN status and compliance standing prior to commercial contracts',
    ],
    documents: [
      'Existing GST Registration Certificate (Form GST REG-06) and portal access credentials',
      'Supporting proof for the specific amendment (new rent agreement/utility bill, updated partnership deed, board resolution)',
      'Updated bank statement or cancelled cheque for bank account modification',
      'Copies of any Show Cause Notice (Form GST REG-17 / REG-31) or cancellation order (for revocation matters)',
    ],
    procedure: [
      'Review of current GSTIN profile status, filing history, and pending departmental notices',
      'Classification of requested changes into Core Field Amendments (officer approval required) or Non-Core Field Amendments (auto-updated)',
      'Preparation and upload of supporting documentary evidence on the GSTN portal',
      'Drafting factual replies to Form GST REG-03 / REG-17 notices or filing Form GST REG-21 for revocation within statutory timelines',
      'Verification of updated Form GST REG-06 certificate and electronic credit/cash ledger status',
    ],
    faqs: [
      {
        question: 'Can I change my PAN inside an existing GSTIN?',
        answer:
          'No. Because characters 3 to 12 of a GSTIN are derived from the entity PAN, a change in business constitution that changes the PAN (such as proprietorship converting into a Private Limited Company) requires applying for a fresh GST registration and surrendering the old GSTIN.',
      },
      {
        question: 'What is the difference between core and non-core GSTIN amendments?',
        answer:
          'Core amendments include legal/trade name changes, principal place of business address changes within the same state, and addition or retirement of partners/directors, and require officer approval. Non-core amendments such as email, mobile number, bank details, or HSN updates generally process without officer intervention.',
      },
      {
        question: 'Why must businesses display their GSTIN at their premises and on invoices?',
        answer:
          'GST rules mandate displaying the GSTIN on the nameplate at the principal and additional places of business and quoting it accurately on tax invoices, bills of supply, and credit/debit notes.',
      },
    ],
    importantConsiderations: [
      'Core field amendments, cancellations, and revocations remain subject to statutory scrutiny and approval by the jurisdictional GST officer.',
      'Delayed responses to GST suspension notices can lead to suo-motu cancellation and disruption of Input Tax Credit for customers.',
      'Information on this page is general statutory guidance and does not substitute individualized professional advice.',
    ],
    seoTitle: 'GSTIN Information, Verification & Amendments in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Learn the 15-digit GSTIN format, GST vs GSTN vs GSTIN differences, GSTIN amendments, suspension replies, and revocation assistance in Noida & Greater Noida.',
    keywords: ['GSTIN Information', 'GSTIN amendment Noida', 'GST suspension revocation Greater Noida'],
  },
  {
    slug: 'gst-return-filing',
    title: 'GST Return Filing',
    categoryId: 'gst-taxation',
    icon: 'FileSpreadsheet',
    imageSrc: '/images/services/gst-return-filing.svg',
    imageAlt: 'Illustration of GSTR-1, GSTR-3B, GSTR-9 return schedules and ITC reconciliation bars',
    shortDescription:
      'Accurate monthly, quarterly (QRMP), and annual GST return preparation, GSTR-2B reconciliation, and ongoing statutory compliance.',
    overview:
      'Every GST-registered person is legally required to file periodic GST returns detailing outward supplies, inward supplies, Input Tax Credit (ITC) claimed, and net tax paid—even for periods with zero transactions (Nil returns). Systematic reconciliation between sales books, purchase registers, and GSTR-2B protects businesses from interest, late fees, and departmental mismatch notices.',
    deepExplanation: {
      heading: 'Key GST Returns & Ongoing Compliance Obligations',
      paragraphs: [
        'GST return obligations depend on whether a taxpayer is registered under the Regular Scheme, the Quarterly Return Monthly Payment (QRMP) Scheme, or the Composition Scheme. Under current GSTN workflows, ITC claimed in GSTR-3B must reconcile carefully with auto-drafted GSTR-2B statements populated from suppliers’ timely GSTR-1 filings.',
        'M.K. Dwivedi & Associates helps traders, service providers, manufacturers, and corporate entities organize invoice data, reconcile books against portal statements, compute Reverse Charge Mechanism (RCM) liabilities, and file returns systematically ahead of statutory due dates.',
      ],
      tableTitle: 'Overview of Commonly Applicable GST Returns',
      tableHeaders: ['Return Form', 'Purpose', 'Applicability'],
      tableRows: [
        {
          label: 'GSTR-1 / IFF',
          detail: 'Statement of outward supplies (B2B, B2C, exports, credit/debit notes).',
          note: 'Monthly or Quarterly under QRMP.',
        },
        {
          label: 'GSTR-3B',
          detail: 'Summary return declaring tax liability, eligible ITC, and tax payment.',
          note: 'Monthly or Quarterly under QRMP.',
        },
        {
          label: 'CMP-08 & GSTR-4',
          detail: 'Statement of self-assessed tax and annual return for Composition taxpayers.',
          note: 'Quarterly statement + Annual return.',
        },
        {
          label: 'GSTR-9 / 9C',
          detail: 'Annual return and self-certified reconciliation statement.',
          note: 'Applicable as per notified turnover thresholds.',
        },
      ],
    },
    benefits: [
      'Maintains uninterrupted Input Tax Credit flow for your B2B customers',
      'Reduces exposure to statutory late fees, interest, and automated mismatch notices (DRC-01B / DRC-01C)',
      'Keeps electronic cash and credit ledgers reconciled with accounting books',
      'Strengthens compliance track record for bank credit reviews and government tenders',
    ],
    eligibility: [
      'All active Regular GST taxpayers (monthly and QRMP filers)',
      'Composition Scheme taxpayers filing quarterly CMP-08 and annual GSTR-4',
      'Registered businesses with zero turnover during a period (Nil return filing mandatory)',
      'Taxpayers requiring annual return (GSTR-9) or final return (GSTR-10) after cancellation',
    ],
    documents: [
      'Sales register with B2B customer GSTINs, invoice dates, HSN/SAC summaries, and credit/debit notes',
      'Purchase register and supplier tax invoices for GSTR-2B matching',
      'E-way bill summaries, export shipping bills (if any), and bank payment records',
      'Previous period return copies and electronic ledger balances',
    ],
    procedure: [
      'Collection and review of monthly/quarterly sales and purchase registers',
      'Reconciliation of purchase bills with auto-generated GSTR-2B to determine eligible ITC',
      'Preparation and validation of GSTR-1 outward supply summaries and HSN tables',
      'Computation of net CGST, SGST, IGST, and RCM liability and challan generation where payable',
      'Filing of GSTR-1 and GSTR-3B on the GSTN portal via EVC or Digital Signature Certificate (DSC)',
      'Sharing filed acknowledgements and maintaining an organized compliance archive',
    ],
    faqs: [
      {
        question: 'Do I still need to file GST returns if there were no sales or purchases in a month?',
        answer:
          'Yes. Once a GSTIN is active, filing Nil returns for periods with no business activity is mandatory to avoid late fees and potential registration suspension.',
      },
      {
        question: 'Why is GSTR-2B reconciliation important before filing GSTR-3B?',
        answer:
          'GSTR-2B reflects the Input Tax Credit available based on returns filed by your suppliers. Claiming ITC beyond GSTR-2B can trigger automated portal intimations and demand notices.',
      },
      {
        question: 'Can a filed GSTR-3B return be revised?',
        answer:
          'GST law does not provide a direct revision button for GSTR-3B once filed. Errors are generally adjusted through permissible corrections in subsequent return periods within statutory time limits.',
      },
    ],
    importantConsiderations: [
      'Statutory due dates and late fee notifications are issued periodically by CBIC and state GST authorities.',
      'Timely submission of accurate books and invoice data by the taxpayer is essential for error-free return filing.',
      'This overview is general information and does not replace professional tax advice tailored to your business.',
    ],
    seoTitle: 'GST Return Filing in Greater Noida & Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Monthly, quarterly QRMP, and annual GST Return Filing (GSTR-1, GSTR-3B, GSTR-9) with GSTR-2B ITC reconciliation in Greater Noida and Noida.',
    keywords: ['GST Return Filing in Greater Noida', 'GSTR-1 GSTR-3B filing Noida', 'GST Consultant in Noida'],
  },
  {
    slug: 'vat-sales-tax-cst',
    title: 'VAT, Sales Tax & CST',
    categoryId: 'gst-taxation',
    icon: 'ReceiptText',
    imageSrc: '/images/services/vat-sales-tax-cst.svg',
    imageAlt: 'Commercial tax illustration showing VAT, CST, and statutory assessment forms',
    shortDescription:
      'Advisory, compliance, statutory form reconciliations, and departmental representation for legacy VAT, Sales Tax, and CST matters.',
    overview:
      'Although GST subsumed most indirect levies, state Value Added Tax (VAT), Sales Tax, and Central Sales Tax (CST) remain directly relevant for non-GST goods (such as specified petroleum products and alcoholic liquor for human consumption) as well as legacy assessment proceedings, pending C-Form/F-Form verifications, and recovery or remand matters under state commercial tax departments.',
    benefits: [
      'Organized reconciliation of legacy sales, purchase, and statutory declaration forms',
      'Structured representation before commercial tax assessing officers',
      'Timely written replies to ex-parte orders, reassessment notices, or demand intimations',
      'Ongoing return compliance support for dealers handling non-GST commodities',
    ],
    eligibility: [
      'Dealers and businesses facing pending pre-GST VAT or CST assessments, audits, or remand proceedings',
      'Traders dealing in non-GST commodities subject to state VAT/CST laws',
      'Entities needing statutory C-Form, F-Form, or H-Form reconciliation and rectification applications',
    ],
    documents: [
      'Legacy TIN / VAT / CST registration certificates and historical return copies',
      'Assessment notices, demand orders, or recovery intimations from commercial tax authorities',
      'Books of accounts, audited financials, and original C-Form / F-Form / E-I / E-II declarations',
      'Proof of tax payments, challans, and prior replies submitted',
    ],
    procedure: [
      'Detailed inspection of pending commercial tax notices, assessment orders, and limitation timelines',
      'Compilation and verification of sales registers, statutory forms, and tax payment challans',
      'Drafting legal and factual written submissions addressing disputed points',
      'Representation before jurisdictional assessing officers or commercial tax authorities',
      'Evaluation of rectification or statutory appeal options where warranted',
    ],
    faqs: [
      {
        question: 'Why do businesses still receive VAT or CST notices after GST implementation?',
        answer:
          'Assessments, audits, pending statutory form verifications, remand proceedings, or recovery matters relating to pre-GST financial years—or ongoing trade in non-GST commodities—continue to be governed by respective VAT and CST laws.',
      },
      {
        question: 'What if an assessment order was passed ex-parte due to missed notice delivery?',
        answer:
          'Depending on the governing state VAT statute and limitation period, remedies such as restoration, rectification, or statutory appeal may be examined based on case records.',
      },
      {
        question: 'Can pending statutory forms like C-Forms be submitted during proceedings?',
        answer:
          'Admissibility of pending statutory forms depends on the stage of proceedings, relevant state commercial tax rules, and applicable judicial precedents.',
      },
    ],
    importantConsiderations: [
      'Commercial tax orders and remand reliefs are adjudicated strictly by statutory authorities based on documentary records and applicable state VAT/CST provisions.',
      'Retain historical invoices, ledgers, and statutory forms safely until all legacy assessment years attain finality.',
      'Information provided here is general in nature and does not constitute specific legal or tax advice.',
    ],
    seoTitle: 'VAT, Sales Tax & CST Consultancy in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Consult M.K. Dwivedi & Associates for VAT, Sales Tax, and CST assessments, statutory form reconciliations, and commercial tax representation in Noida & Greater Noida.',
    keywords: ['VAT consultant Noida', 'Sales Tax CST Greater Noida', 'Commercial tax advocate Noida'],
  },
  {
    slug: 'income-tax-return-filing',
    title: 'Income Tax Return (ITR) Filing',
    categoryId: 'gst-taxation',
    icon: 'Calculator',
    imageSrc: SITE_IMAGES.svcItrFiling,
    imageAlt: 'Income tax advisory desk with financial analytics laptop, ledger notebooks, and pen',
    shortDescription:
      'Accurate Income Tax computation, ITR-1 to ITR-7 form selection, AIS/Form 26AS reconciliation, e-filing, and tax notice assistance.',
    overview:
      'An Income Tax Return (ITR) is the formal statutory statement filed with the Income Tax Department of India declaring a taxpayer’s gross income, eligible exemptions and deductions, taxes paid via TDS/TCS/advance tax, and any tax payable or refundable for a financial year. Timely and accurate filing supports statutory compliance, refund processing, and credible financial documentation.',
    deepExplanation: {
      heading: 'ITR Forms, Eligibility & Statutory Due-Date Framework',
      paragraphs: [
        'Selecting the correct ITR form under the Income Tax Act, 1961 is essential because filing an incorrect form can render a return defective under Section 139(9). Income sources—such as salary, house property, capital gains, business or profession, foreign assets, or corporate status—determine the applicable ITR form.',
        'Statutory due dates under Section 139(1) depend on taxpayer category (generally 31st July for non-audit individuals/HUFs, 31st October for audit cases and companies, and 30th November for specified transfer-pricing cases, unless extended by CBDT notifications). Belated, revised, and updated returns (ITR-U) are also governed by strict statutory windows.',
      ],
      tableTitle: 'Overview of Indian Income Tax Return (ITR) Forms',
      tableHeaders: ['ITR Form', 'Who Generally Uses It', 'Key Scope'],
      tableRows: [
        {
          label: 'ITR-1 (Sahaj)',
          detail: 'Resident individuals with income up to notified limits from salary, one house property, and other sources.',
          note: 'Not for capital gains, business income, or company directors.',
        },
        {
          label: 'ITR-2',
          detail: 'Individuals & HUFs without business/profession income (including capital gains, multiple properties, foreign assets).',
          note: 'Common for investors, directors, and NRIs.',
        },
        {
          label: 'ITR-3',
          detail: 'Individuals & HUFs having income from proprietary business or profession.',
          note: 'Requires P&L and balance sheet details where applicable.',
        },
        {
          label: 'ITR-4 (Sugam)',
          detail: 'Eligible resident individuals, HUFs, and firms (non-LLP) opting for presumptive taxation (44AD/44ADA/44AE).',
          note: 'Subject to statutory turnover and income caps.',
        },
        {
          label: 'ITR-5 / 6 / 7',
          detail: 'Partnership firms & LLPs (ITR-5), Companies (ITR-6), and Trusts/Societies/Charitable Institutions (ITR-7).',
          note: 'Filed digitally with applicable audit reports.',
        },
      ],
    },
    benefits: [
      'Fulfils statutory obligation under the Income Tax Act and helps avoid late filing penalties under Section 234F',
      'Enables lawful claim of TDS/TCS tax refunds directly into validated bank accounts',
      'Serves as essential verified income proof for home loans, business credit, visas, and tenders',
      'Allows carry-forward of eligible capital or business losses when filed within the original due date',
    ],
    eligibility: [
      'Individuals and HUFs whose gross total income exceeds the applicable basic exemption limit before deductions',
      'All companies and partnership firms (including LLPs), regardless of profit or loss',
      'Individuals claiming income tax refunds or meeting mandatory filing triggers (such as specified high-value bank deposits, foreign travel, or electricity expenditure criteria)',
      'Resident individuals holding foreign assets or signing authority in foreign accounts',
    ],
    documents: [
      'PAN, Aadhaar, and pre-validated active bank account details',
      'Form 16 (salaried), Form 16A/16B/16C, Annual Information Statement (AIS), TIS, and Form 26AS',
      'Bank interest certificates, capital gains statements from brokers/mutual funds, and rent details',
      'Books of accounts, P&L statement, and balance sheet (for business/profession filings)',
      'Proof of eligible deductions (such as Section 80C, 80D, home loan interest, or NPS if opting for Old Regime)',
    ],
    procedure: [
      'Review of income streams and comparison of Old vs. New Tax Regime suitability',
      'Reconciliation of taxpayer records with Form 26AS, AIS, and TIS on the Income Tax portal',
      'Selection of the correct ITR form and computation of tax liability or refund',
      'Payment of any self-assessment tax via e-Pay Tax challan prior to upload',
      'Online filing of the ITR and mandatory e-Verification (via Aadhaar OTP, net banking, or DSC) within the prescribed window',
      'Tracking CPC intimation under Section 143(1) and assisting with routine queries if raised',
    ],
    faqs: [
      {
        question: 'Is e-Verification mandatory after uploading an ITR?',
        answer:
          'Yes. An ITR is not treated as validly filed until it is e-Verified (or signed ITR-V is sent to CPC within the notified time limit, currently 30 days from filing).',
      },
      {
        question: 'What happens if AIS shows transactions not matching my bank records?',
        answer:
          'AIS entries should be carefully reconciled against actual bank statements and broker reports. Genuine duplicates or errors can be addressed through AIS feedback while ensuring true taxable income is accurately declared.',
      },
      {
        question: 'Can I file an Income Tax Return after the 31st July due date?',
        answer:
          'Eligible taxpayers who miss the original due date may file a belated return up to 31st December of the relevant assessment year (subject to applicable late fee/interest), or examine Updated Return (ITR-U) provisions where permitted.',
      },
    ],
    importantConsiderations: [
      'Tax slabs, rebate limits, due dates, and regime rules are updated annually through the Finance Act and CBDT circulars.',
      'Accurate disclosure of all bank accounts, interest income, and capital gains helps prevent Section 143(1) adjustments or compliance notices.',
      'This content provides general statutory information and is not personalized tax or legal advice.',
    ],
    seoTitle: 'Income Tax Return (ITR) Filing in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Consult M.K. Dwivedi & Associates for Income Tax Return (ITR-1 to ITR-7) filing, AIS/26AS reconciliation, tax regime guidance, and tax notice replies in Noida & Greater Noida.',
    keywords: ['ITR filing Noida', 'Income Tax Return Greater Noida', 'Income Tax consultant Noida'],
  },
  {
    slug: 'accounting-services',
    title: 'Accounting Services',
    categoryId: 'gst-taxation',
    icon: 'BookOpenCheck',
    imageSrc: '/images/services/accounting-services.svg',
    imageAlt: 'Structured general ledger, trial balance, and financial balance sheet visual',
    shortDescription:
      'Systematic bookkeeping, ledger maintenance, bank reconciliations, financial statement preparation, and tax-ready accounting records.',
    overview:
      'Structured accounting is the backbone of healthy business governance, statutory tax filings, and banking credibility. M.K. Dwivedi & Associates assists proprietorships, partnership firms, professionals, startups, and companies in maintaining organized books of accounts aligned with GST, TDS, and Income Tax reporting requirements.',
    benefits: [
      'Clear visibility into cash flows, receivables, payables, and operating profitability',
      'Reduces last-minute friction during GST return filing, ITR preparation, and statutory audits',
      'Improves readiness for bank working-capital reviews and business loan documentation',
      'Helps identify accounting discrepancies and unreconciled entries early',
    ],
    eligibility: [
      'Small and medium businesses, traders, and service enterprises needing regular bookkeeping',
      'Professionals and freelancers required to maintain books under Section 44AA of the Income Tax Act',
      'Companies and LLPs organizing financial records prior to annual ROC and income tax compliance',
    ],
    documents: [
      'Monthly bank statements for all business current and overdraft accounts',
      'Sales invoices, purchase bills, debit/credit notes, and expense vouchers',
      'Payroll summaries, statutory challans (GST, TDS, PF/ESIC where applicable)',
      'Previous financial year audited or finalized closing balances and asset schedules',
    ],
    procedure: [
      'Initial review of existing accounting software or manual records and chart of accounts',
      'Periodic recording of sales, purchases, receipts, payments, and journal entries',
      'Monthly bank reconciliation and vendor/customer ledger verification',
      'Alignment of books with GST returns and TDS/26AS statements',
      'Preparation of trial balances, Profit & Loss accounts, and Balance Sheets for management review',
    ],
    faqs: [
      {
        question: 'How frequently should business accounts be updated?',
        answer:
          'Monthly or quarterly bookkeeping is strongly recommended—especially for GST-registered entities—so invoices, bank entries, and tax ledgers stay reconciled continuously.',
      },
      {
        question: 'Does proper bookkeeping help with GST and Income Tax notices?',
        answer:
          'Yes. Well-reconciled ledgers and invoice archives make it much easier to substantiate ITC claims, turnover figures, and expense deductions if authorities seek clarification.',
      },
      {
        question: 'Can you help organize backlog accounting for a previous financial year?',
        answer:
          'Yes. Our desk assists businesses in reconstructing and reconciling pending accounting periods using bank statements, invoices, and tax portal records.',
      },
    ],
    importantConsiderations: [
      'Statutory audits (where mandated under the Companies Act or Income Tax Act) must be certified by an independent practicing Chartered Accountant; our consultancy coordinates bookkeeping and tax-ready financial compilation.',
      'Accuracy of financial statements depends on complete and authentic vouchers provided by the business.',
      'This summary is general informational guidance and not formal accounting or legal advice.',
    ],
    seoTitle: 'Accounting & Bookkeeping Services in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Reliable bookkeeping, ledger maintenance, bank reconciliation, and compliance-ready financial statement preparation in Noida and Greater Noida.',
    keywords: ['Accounting services Noida', 'Bookkeeping Greater Noida', 'Business accounting Noida'],
  },
  {
    slug: 'import-export-code',
    legacySlugs: ['import-export-code-iec'],
    title: 'Import Export Code',
    categoryId: 'gst-taxation',
    icon: 'Globe2',
    imageSrc: '/images/services/import-export-code.svg',
    imageAlt: 'Global trade globe and DGFT Import Export Code profile illustration',
    shortDescription:
      'DGFT Import Export Code (IEC) registration, mandatory annual IEC profile confirmation, and modification assistance.',
    overview:
      'An Import Export Code (IEC) is a 10-character PAN-matched business identification number issued by the Directorate General of Foreign Trade (DGFT), Ministry of Commerce and Industry. It is required by customs authorities and authorized dealer banks for importing goods into India, exporting goods abroad, or availing foreign trade policy benefits on exported services.',
    benefits: [
      'Mandatory credential for customs clearance of commercial import and export shipments',
      'Required by banks for remitting import payments or receiving foreign currency export proceeds',
      'Lifetime validity once issued (subject to mandatory annual online profile confirmation)',
      'Enables registration with Export Promotion Councils and applicable export incentive schemes',
    ],
    eligibility: [
      'Proprietorships, Partnership Firms, LLPs, Private/Public Limited Companies, HUFs, and Societies engaged in cross-border trade',
      'Service exporters seeking benefits under India’s Foreign Trade Policy',
      'Existing IEC holders required to complete mandatory annual April–June DGFT updation or modify business details',
    ],
    documents: [
      'PAN card of the individual/business entity (IEC matches the entity PAN)',
      'Business constitution certificate (Incorporation Certificate, Partnership Deed, or LLP Agreement)',
      'Proof of business premises (electricity bill, rent agreement, or sale deed)',
      'Active current bank account cancelled cheque bearing printed entity name or bank certificate',
      'Aadhaar / DSC of authorized signatory for online DGFT signing',
    ],
    procedure: [
      'Verification of PAN, GSTIN (if registered), and bank account name consistency',
      'Creation of exporter/importer profile on the official DGFT portal',
      'Filling ANF 2A online application with branch, director/partner, and bank particulars',
      'Document upload, Aadhaar e-Sign / DSC authentication, and statutory government fee payment on DGFT',
      'Generation and download of the electronic IEC certificate and annual compliance reminder setup',
    ],
    faqs: [
      {
        question: 'Does an Import Export Code expire?',
        answer:
          'IEC has lifetime validity, but DGFT mandates annual online confirmation/updation between April and June every year even if no details have changed; non-updation can lead to deactivation.',
      },
      {
        question: 'Is GST registration compulsory before applying for IEC?',
        answer:
          'Not always. Entities not otherwise required to register under GST may still apply for IEC, though GST registration is commonly required for inter-state and export-related ITC/LUT compliance.',
      },
      {
        question: 'Can an existing deactivated IEC be reactivated?',
        answer:
          'Yes. An IEC deactivated due to missed annual confirmation can generally be updated and reactivated through the DGFT portal following prescribed verification steps.',
      },
    ],
    importantConsiderations: [
      'IEC issuance and profile updates are governed exclusively by DGFT portal rules and Foreign Trade Policy notifications.',
      'Government portal fees and verification requirements are subject to official DGFT circulars.',
      'This content is for general awareness and does not constitute formal legal or trade advice.',
    ],
    seoTitle: 'Import Export Code (IEC) Registration in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'DGFT Import Export Code (IEC) registration, modification, and annual confirmation assistance in Noida and Greater Noida by M.K. Dwivedi & Associates.',
    keywords: ['Import Export Code Noida', 'IEC registration Greater Noida', 'DGFT consultant Noida'],
  },
  {
    slug: 'appellate-authorities',
    title: 'Appellate Authorities',
    categoryId: 'gst-taxation',
    icon: 'Scale',
    imageSrc: '/images/services/appellate-authorities.svg',
    imageAlt: 'Appellate tribunal pillars and appeal memorandum visual for tax and statutory appeals',
    shortDescription:
      'Preparation of appeal memorandums, grounds of appeal, paper books, and representation before tax and statutory appellate forums.',
    overview:
      'When an assessment, penalty, or adjudication order under GST, Income Tax, VAT/CST, or regulatory statutes is contested on facts or law, statutory remedies lie before designated Appellate Authorities (such as First Appellate Authority under Section 107 of the CGST Act or CIT(A) under the Income Tax Act). Timely filing within strict limitation periods and well-structured documentary submissions are crucial.',
    benefits: [
      'Careful legal analysis of impugned orders, procedural lapses, and applicable judicial precedents',
      'Structured drafting of statements of facts, grounds of appeal, and supporting paper books',
      'Calculation guidance for mandatory statutory pre-deposits required to stay balance recovery',
      'Diligent tracking of hearing notices, adjournment requests, and written submissions',
    ],
    eligibility: [
      'GST taxpayers aggrieved by adjudication, demand, penalty, or cancellation orders',
      'Income tax assessees contesting assessment additions, disallowances, or penalty orders',
      'Commercial tax dealers pursuing pending VAT/CST appeals before departmental appellate forums',
    ],
    documents: [
      'Certified or portal copy of the impugned adjudication/assessment order with date of communication',
      'Original Show Cause Notice (SCN), prior replies, and hearing records',
      'Supporting invoices, ledgers, bank records, and legal documentary evidence',
      'Proof of statutory pre-deposit payment challan where mandated by law',
    ],
    procedure: [
      'Immediate limitation check to confirm statutory filing window and condonation scope if delayed',
      'Detailed legal audit of the impugned order and documentary trail',
      'Drafting Statement of Facts, Grounds of Appeal, and indexed evidentiary Paper Book',
      'Online filing of prescribed appeal form (e.g., Form GST APL-01 or Form 35) with pre-deposit confirmation',
      'Submitting written arguments and representing the appellant during scheduled personal or virtual hearings',
    ],
    faqs: [
      {
        question: 'What is the time limit to file a GST appeal before the First Appellate Authority?',
        answer:
          'Under Section 107 of the CGST Act, an appeal is generally required to be filed within 3 months from the date of communication of the order, with a further condonable window of 1 month on showing sufficient cause.',
      },
      {
        question: 'Is a pre-deposit required for filing a GST appeal?',
        answer:
          'Yes. Statutory law requires payment of admitted tax/interest/penalty in full plus a prescribed percentage of the disputed tax amount as pre-deposit prior to filing.',
      },
      {
        question: 'Does filing an appeal guarantee that the demand will be quashed?',
        answer:
          'No. Appellate outcomes depend strictly on the merits of the case, evidentiary documentation, statutory provisions, and the independent decision of the Appellate Authority.',
      },
    ],
    importantConsiderations: [
      'Strict statutory limitation periods apply to appeals; consult an advocate promptly upon receiving any adverse order.',
      'No specific appellate outcome, stay, or tax relief is guaranteed.',
      'This page provides general procedural information and is not a substitute for tailored legal representation.',
    ],
    seoTitle: 'Tax & GST Appellate Authorities Representation in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Appeal drafting, paper book compilation, and representation before GST, Income Tax, and statutory Appellate Authorities in Noida and Greater Noida.',
    keywords: ['Appellate Authorities Noida', 'GST appeal advocate Noida', 'Income tax appeal Greater Noida'],
  },
];
