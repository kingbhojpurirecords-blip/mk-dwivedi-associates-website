import { SITE_IMAGES } from '../firmData';
import type { ServiceItem } from './types';

export const LEGAL_SERVICES: ServiceItem[] = [
  {
    slug: 'civil-cases',
    title: 'Civil Cases',
    categoryId: 'legal-services',
    icon: 'Landmark',
    imageSrc: SITE_IMAGES.svcCivilCases,
    imageAlt: 'Indian legal statute volumes, wooden gavel, and case briefs in a bright legal chamber',
    shortDescription:
      'Legal advisory, pleadings, and courtroom representation for property, contract, recovery, partition, and injunction disputes.',
    overview:
      'Civil litigation encompasses private legal disputes involving property rights, contractual obligations, financial recovery, tenancy, specific performance, and injunctive relief governed by the Code of Civil Procedure (CPC) and substantive Indian laws. Advocate Manish Dwivedi and the team at M.K. Dwivedi & Associates assist individuals and enterprises across consultation, drafting, and representation before civil courts.',
    benefits: [
      'Methodical evaluation of documentary evidence, limitation periods, and territorial jurisdiction',
      'Carefully structured plaints, written statements, replications, and interim injunction applications',
      'Transparent procedural updates across pleadings, framing of issues, evidence, and arguments',
      'Balanced assessment of both litigation and lawful settlement/mediation avenues',
    ],
    eligibility: [
      'Individuals and families involved in immovable property, title, partition, or possession disputes',
      'Businesses pursuing recovery of unpaid commercial dues or enforcing contractual terms',
      'Defendants served with civil court summons requiring timely written statements and defense',
      'Landlords or tenants facing lease, eviction, or arrears disputes',
    ],
    documents: [
      'Chronological summary of facts and key transaction dates',
      'Title deeds, sale/lease agreements, invoices, or contracts relevant to the dispute',
      'Copies of prior legal notices, replies, emails, or formal correspondence',
      'Court summons, plaint copies, or prior orders (if proceedings are already pending)',
    ],
    procedure: [
      'Initial legal consultation and comprehensive inspection of documentary records',
      'Assessment of cause of action, court jurisdiction, and statutory limitation under the Limitation Act',
      'Pre-litigation notice or formal drafting of plaint, written statement, or interim application',
      'Filing before the competent civil court and coordination of court fee and procedural compliance',
      'Representation across hearings, evidence stage, cross-examination, and final arguments',
    ],
    faqs: [
      {
        question: 'Why is checking the limitation period critical before filing a civil suit?',
        answer:
          'Under the Limitation Act, 1963, different civil claims carry strict statutory filing time limits (for example, generally 3 years for many money recovery and contract claims). Claims filed after limitation can be barred.',
      },
      {
        question: 'What should I do immediately after receiving a civil court summons?',
        answer:
          'Consult an advocate promptly with the complete summons and annexed plaint. Written statements must be filed within prescribed statutory timelines under CPC.',
      },
      {
        question: 'Can civil disputes be resolved through mediation during pending litigation?',
        answer:
          'Yes. Indian civil courts actively encourage Alternate Dispute Resolution (ADR) such as mediation or Lok Adalat settlement where both parties are willing to explore lawful compromise.',
      },
    ],
    importantConsiderations: [
      'Civil litigation timelines and outcomes depend on court dockets, admissibility of evidence, statutory law, and judicial adjudication.',
      'No advocate can promise or guarantee a particular judgment or interim relief.',
      'The material above is general legal information and does not establish an advocate-client relationship.',
    ],
    seoTitle: 'Civil Cases Advocate in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Consult Advocate Manish Dwivedi for Civil Cases, property disputes, recovery suits, injunctions, and contract litigation in Noida and Greater Noida.',
    keywords: ['Advocate in Noida', 'Civil Cases lawyer Noida', 'Legal Services in Greater Noida'],
  },
  {
    slug: 'criminal-cases',
    title: 'Criminal Cases',
    categoryId: 'legal-services',
    icon: 'ShieldAlert',
    imageSrc: '/images/services/criminal-cases.svg',
    imageAlt: 'Legal defense shield and balance scales representing criminal law consultation and bail representation',
    shortDescription:
      'Legal consultation, bail applications, defense representation, and complainant assistance in criminal proceedings.',
    overview:
      'Criminal proceedings directly affect personal liberty, reputation, and legal rights, making prompt and disciplined legal representation essential. M.K. Dwivedi & Associates assists accused persons, families, and complainants across bail proceedings, defense trials, police notice consultations, and statutory criminal complaints in accordance with applicable Indian criminal laws.',
    benefits: [
      'Prompt legal evaluation of FIRs, summons, warrants, and police investigation notices',
      'Diligent drafting and representation for anticipatory and regular bail applications',
      'Structured defense strategy grounded in documentary records and criminal procedure safeguards',
      'Assistance for complainants in filing lawful complaints and pursuing statutory remedies including cheque dishonour matters',
    ],
    eligibility: [
      'Individuals seeking anticipatory or regular bail or contesting criminal charges',
      'Persons receiving police inquiry notices or criminal court summons',
      'Complainants initiating criminal complaints or Negotiable Instruments Act (Section 138) cheque bounce proceedings',
    ],
    documents: [
      'Copy of FIR, charge sheet, private complaint, or court summons (where available)',
      'Any police notice, earlier bail order, or medical/documentary records relevant to the matter',
      'Identity proof of the applicant or authorized family representative',
      'Cheque copies, bank return memos, and statutory notices (for cheque dishonour cases)',
    ],
    procedure: [
      'Confidential consultation and immediate assessment of sections invoked and procedural urgency',
      'Collection of certified FIR, remand papers, or complaint records from the concerned court/station',
      'Drafting bail applications, replies, discharge pleas, or complaint petitions',
      'Representation before Magistrate, Sessions, or competent criminal courts as applicable',
      'Continuous follow-up across charge framing, prosecution evidence, cross-examination, and arguments',
    ],
    faqs: [
      {
        question: 'What is the difference between anticipatory bail and regular bail?',
        answer:
          'Anticipatory bail is sought prior to arrest when a person reasonably apprehends arrest in a non-bailable offence, whereas regular bail is sought after arrest or custody during investigation or trial.',
      },
      {
        question: 'Are cheque bounce cases handled under criminal procedure?',
        answer:
          'Yes. Dishonour of a cheque for insufficiency of funds under Section 138 of the Negotiable Instruments Act is tried by a Magistrate following strict statutory timelines for legal notice and complaint filing.',
      },
      {
        question: 'Should I attend a police notice without reviewing the facts legally?',
        answer:
          'Cooperating lawfully with authorities is important, and consulting an advocate beforehand helps you understand your legal rights, notice requirements, and relevant documentation.',
      },
    ],
    importantConsiderations: [
      'Grant of bail, discharge, acquittal, or conviction lies solely within the judicial discretion of competent courts based on facts, evidence, and applicable law.',
      'India’s updated criminal statutes (BNS, BNSS, BSA) apply alongside earlier IPC/CrPC/Evidence Act provisions depending on the date of offence and transitional rules.',
      'This content is for general legal awareness only and does not constitute formal legal advice.',
    ],
    seoTitle: 'Criminal Cases Advocate in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Criminal defense, anticipatory and regular bail applications, FIR consultation, and criminal complaints in Noida & Greater Noida by Advocate Manish Dwivedi.',
    keywords: ['Criminal Cases advocate Noida', 'Bail lawyer Greater Noida', 'Advocate in Noida'],
  },
  {
    slug: 'nclt-services',
    legacySlugs: ['nclt-registration-services'],
    title: 'NCLT Services',
    categoryId: 'legal-services',
    icon: 'Building2',
    imageSrc: '/images/services/nclt-services.svg',
    imageAlt: 'National Company Law Tribunal architectural emblem and corporate filing visual',
    shortDescription:
      'NCLT e-filing registration, corporate petitions, company restoration, insolvency filings, and tribunal representation support.',
    overview:
      'The National Company Law Tribunal (NCLT) is the specialized quasi-judicial forum adjudicating corporate law disputes under the Companies Act, 2013 and insolvency proceedings under the Insolvency and Bankruptcy Code (IBC), 2016. M.K. Dwivedi & Associates assists companies, directors, shareholders, and operational or financial creditors with NCLT filing formalities, petition drafting, and tribunal coordination.',
    benefits: [
      'Structured preparation of NCLT e-filing portals, petitions, and mandatory statutory annexures',
      'Guidance across company revival/restoration petitions for struck-off companies under Section 252',
      'Legal drafting support for creditor/debtor insolvency filings, replies, and interim applications',
      'Coordinated alignment between ROC/MCA corporate records and tribunal pleadings',
    ],
    eligibility: [
      'Struck-off companies, directors, or shareholders seeking restoration of company name before NCLT',
      'Operational or financial creditors and corporate debtors involved in IBC proceedings',
      'Shareholders or directors addressing corporate governance, oppression, or mismanagement disputes',
      'Companies requiring tribunal approval for specified corporate restructuring or compounding matters',
    ],
    documents: [
      'Company Master Data, Certificate of Incorporation, MOA, and AOA',
      'Board Resolutions, shareholder authorizations, and audited financial statements',
      'ROC strike-off notice (STK-7), bank statements, and tax filings (for restoration petitions)',
      'Statutory demand notices, contracts, invoices, and default records (for IBC matters)',
    ],
    procedure: [
      'Review of corporate standing, ROC records, and statutory jurisdiction of the appropriate NCLT Bench',
      'NCLT e-filing portal registration and compilation of verified annexures and affidavits',
      'Drafting petitions, counter-replies, or interlocutory applications in prescribed NCLT formats',
      'Online filing, scrutiny defect curing, and physical/bench copy submission as directed',
      'Representation and procedural tracking across tribunal hearings until final disposal',
    ],
    faqs: [
      {
        question: 'Can a company struck off by the Registrar of Companies (ROC) be restored?',
        answer:
          'Yes, eligible aggrieved parties may petition the jurisdictional NCLT Bench under Section 252 of the Companies Act, 2013 within statutory limitation timelines, demonstrating valid grounds and readiness to complete pending filings.',
      },
      {
        question: 'What is required before an operational creditor approaches NCLT under IBC?',
        answer:
          'An operational creditor must satisfy the statutory minimum default threshold, ensure there is no pre-existing dispute, and serve a mandatory demand notice under Section 8 of the IBC before filing.',
      },
      {
        question: 'Does NCLT handle regular consumer or personal loan disputes?',
        answer:
          'No. NCLT jurisdiction generally covers registered companies, LLPs, and specified insolvency/corporate law matters under the Companies Act and IBC.',
      },
    ],
    importantConsiderations: [
      'Tribunal admission, restoration orders, and insolvency outcomes depend entirely on statutory compliance, evidentiary records, and NCLT bench adjudication.',
      'Jurisdictional benches and procedural rules are governed by NCLT Rules, 2016 and periodic tribunal circulars.',
      'This summary is general information and should not be relied upon as formal legal advice.',
    ],
    seoTitle: 'NCLT Services & Corporate Tribunal Filing in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'NCLT registration, company restoration under Section 252, corporate petitions, and IBC filing assistance in Noida and Greater Noida.',
    keywords: ['NCLT Services Noida', 'Company restoration NCLT Greater Noida', 'Corporate lawyer Noida'],
  },
  {
    slug: 'legal-notices-replies',
    title: 'Legal Notices and Replies',
    categoryId: 'legal-services',
    icon: 'MailCheck',
    imageSrc: '/images/services/legal-notices-replies.svg',
    imageAlt: 'Formal stamped legal notice envelope and verified dispatch seal illustration',
    shortDescription:
      'Drafting and dispatch of formal legal notices and fact-based replies for recovery, contract, tenancy, cheque bounce, and civil disputes.',
    overview:
      'A formal Legal Notice communicates a party’s legal grievance, statutory demand, and proposed timeframe for resolution prior to initiating court proceedings. Equally important, sending a clear, timely legal reply to a notice received protects your factual record and prevents uncontested assertions from going unanswered.',
    benefits: [
      'Establishes a clear, admissible written record of legal claims or defenses',
      'Often facilitates structured pre-litigation resolution without immediate court escalation',
      'Ensures compliance with mandatory statutory notice prerequisites (such as NI Act Section 138 or CPC Section 80)',
      'Guards against adverse inferences caused by ignoring formal legal notices',
    ],
    eligibility: [
      'Businesses or individuals seeking recovery of unpaid invoices, loans, or security deposits',
      'Parties addressing breach of contract, builder/property disputes, or tenancy defaults',
      'Payees issuing statutory 30-day notices upon cheque dishonour',
      'Recipients of any legal notice from a bank, vendor, landlord, or opposing party needing a formal reply',
    ],
    documents: [
      'Complete copy of any received legal notice along with its postal envelope/date of receipt',
      'Agreements, invoices, ledger statements, cheque return memos, or payment proofs',
      'Copies of prior WhatsApp/email communications relevant to the dispute',
      'Full legal name and verified postal/email address of the opposite party',
    ],
    procedure: [
      'Review of factual timeline, documentary evidence, and applicable statutory notice deadlines',
      'Drafting a clear, legally measured notice or point-by-point reply',
      'Client verification of every factual detail prior to finalization',
      'Dispatch via Registered Post AD / Speed Post / approved electronic mode with tracking preservation',
      'Post-notice assessment of response received and next legal options',
    ],
    faqs: [
      {
        question: 'What happens if I ignore a legal notice I have received?',
        answer:
          'Ignoring a legal notice leaves the sender’s claims unrefuted on record and may prompt immediate litigation. Sending a timely, well-reasoned reply puts your version of facts formally on record.',
      },
      {
        question: 'Is a legal notice mandatory before filing a cheque bounce case?',
        answer:
          'Yes. Under Section 138 of the Negotiable Instruments Act, a written demand notice must be dispatched within 30 days of receiving the cheque return memo from the bank.',
      },
      {
        question: 'Does sending a legal notice guarantee payment recovery?',
        answer:
          'No. A legal notice formally communicates your demand and statutory rights; if the opposite party does not comply, formal legal remedies may need to be evaluated.',
      },
    ],
    importantConsiderations: [
      'Every factual assertion in a legal notice or reply becomes part of the permanent evidentiary record if litigation follows; accuracy is critical.',
      'Statutory notice periods (such as 15-day or 30-day windows) must be calculated carefully.',
      'Information here is general in nature and does not constitute case-specific legal advice.',
    ],
    seoTitle: 'Legal Notices & Replies Advocate in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Drafting and dispatch of formal Legal Notices and legal replies for recovery, contract, property, and cheque dishonour matters in Noida & Greater Noida.',
    keywords: ['Legal Notices and Replies Noida', 'Cheque bounce notice Greater Noida', 'Advocate in Noida'],
  },
  {
    slug: 'legal-documentation',
    legacySlugs: ['legal-documentation-assistance'],
    title: 'Legal Documentation',
    categoryId: 'legal-services',
    icon: 'FileSignature',
    imageSrc: '/images/services/legal-documentation.svg',
    imageAlt: 'Executed legal deed with signature line and legal drafting emblem',
    shortDescription:
      'Custom drafting and legal vetting of deeds, rent and lease agreements, affidavits, powers of attorney, wills, and indemnity bonds.',
    overview:
      'Well-drafted legal instruments prevent ambiguity, clarify rights and obligations, and minimize the risk of costly future disputes. M.K. Dwivedi & Associates drafts, reviews, and structures personal, property, and legal documents tailored to the exact facts of each transaction and aligned with Indian contract, stamp, and registration principles.',
    benefits: [
      'Tailored drafting instead of risky generic templates that overlook state-specific terms',
      'Clear clause framing covering tenure, consideration, termination, indemnity, and dispute resolution',
      'Guidance on stamp duty applicability, witnessing, notarization, and registration requirements',
      'Thorough vetting of counterparty drafts before you sign binding obligations',
    ],
    eligibility: [
      'Property owners, buyers, landlords, and tenants executing lease, rent, or sale agreements',
      'Individuals needing affidavits, name-change declarations, powers of attorney, or family settlements',
      'Organizations requiring indemnity bonds, undertakings, or customized legal instruments',
    ],
    documents: [
      'Identity and address proofs of all executing parties',
      'Property particulars, title reference, or transaction schedule',
      'Summary of agreed commercial or personal terms',
      'Existing draft document (if requesting legal review/vetting)',
    ],
    procedure: [
      'Consultation to understand transaction intent, parties involved, and risk areas',
      'Preparation of initial structured draft aligned with applicable Indian legal norms',
      'Client review and refinement of specific clauses and schedules',
      'Guidance on stamp paper denomination, execution formalities, witnesses, and registration where mandatory',
      'Delivery of execution-ready final legal documentation',
    ],
    faqs: [
      {
        question: 'When does a rent or lease agreement require registration under Indian law?',
        answer:
          'Under the Registration Act, 1908, leases of immovable property from year to year or for any term exceeding one year (and in certain states as per local amendments) generally require compulsory registration.',
      },
      {
        question: 'Why should I have an agreement vetted before signing?',
        answer:
          'Hidden lock-in penalties, unilateral termination clauses, indemnity burdens, or unclear jurisdiction clauses can create major liabilities later. Pre-signing legal review highlights risks clearly.',
      },
      {
        question: 'What is the difference between notarization and registration?',
        answer:
          'Notarization authenticates signatures and execution before a Notary Public, whereas registration involves recording eligible instruments with the Sub-Registrar office with prescribed stamp duty and registration charges.',
      },
    ],
    importantConsiderations: [
      'Stamp duty and registration fees are governed by respective state stamp laws (such as Uttar Pradesh Stamp Rules) and must be paid to the government treasury.',
      'This page offers general documentation information and does not replace transaction-specific legal advice.',
    ],
    seoTitle: 'Legal Documentation & Drafting Services in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Custom drafting and review of lease deeds, rent agreements, affidavits, powers of attorney, and legal documents in Noida and Greater Noida.',
    keywords: ['Legal Documentation Noida', 'Agreement drafting Greater Noida', 'Legal Consultant in Noida'],
  },
  {
    slug: 'loan-related-legal-matters',
    title: 'Loan-related Legal Matters',
    categoryId: 'legal-services',
    icon: 'Briefcase',
    imageSrc: '/images/services/loan-related-legal-matters.svg',
    imageAlt: 'Banking building columns and legal defense checklist for loan-related legal matters',
    shortDescription:
      'Legal review, formal replies, and representation for bank recall notices, SARFAESI notices, DRT/civil recovery disputes, and guarantor matters.',
    overview:
      'Default disputes, recall notices, security enforcement notices under the SARFAESI Act, or civil/arbitration recovery proceedings by banks and NBFCs involve strict statutory timelines. M.K. Dwivedi & Associates assists borrowers, co-borrowers, guarantors, and MSMEs with legal review of notices, structured written objections, and lawful representation.',
    benefits: [
      'Timely legal assessment of demand notices, Section 13(2) / 13(4) SARFAESI notices, and arbitration intimations',
      'Preparation of formal written representations and statutory objections within prescribed windows',
      'Clarity on lawful borrower and guarantor rights under RBI fair practices and applicable statutes',
      'Coordinated legal strategy integrating defense replies with lawful settlement discussions where feasible',
    ],
    eligibility: [
      'Individual and MSME borrowers receiving bank/NBFC recall, demand, or possession notices',
      'Guarantors or mortgagors seeking legal review of liability and security enforcement notices',
      'Borrowers confronting arbitration claims, Section 138 notices, or recovery suits',
    ],
    documents: [
      'Loan sanction letter, facility agreement, and repayment/amortization schedule',
      'Updated loan account statement and payment receipts',
      'All demand notices, SARFAESI notices, arbitration notices, or court summons received',
      'Records of prior written hardship requests or correspondence with the lender',
    ],
    procedure: [
      'Urgent review of notices received to verify statutory dates and procedural compliance by the lender',
      'Audit of loan terms, interest calculations, security details, and guarantor clauses',
      'Drafting formal legal replies or statutory representations (e.g., objections under Section 13(3A) where applicable)',
      'Advising on appropriate legal remedies before civil courts, tribunals, or mediation forums',
      'Ongoing representation and review of settlement or closure terms if negotiated lawfully',
    ],
    faqs: [
      {
        question: 'How quickly should I act after receiving a SARFAESI Section 13(2) notice?',
        answer:
          'Prompt legal consultation is vital because borrowers have a statutory 60-day notice window during which formal written objections/representations can be submitted to the secured creditor.',
      },
      {
        question: 'Can a guarantor’s liability be enforced by a bank?',
        answer:
          'Under Indian contract law, a guarantor’s liability is generally co-extensive with that of the principal borrower unless the guarantee deed provides otherwise; legal review of the signed deed is essential.',
      },
      {
        question: 'Do you guarantee stopping bank recovery proceedings?',
        answer:
          'No. Legal outcomes and interim reliefs depend strictly on case facts, statutory compliance, lender discretion, and court or tribunal orders.',
      },
    ],
    importantConsiderations: [
      'Ignoring statutory banking notices or arbitration summons can result in ex-parte orders or expedited enforcement.',
      'All legal advice is fact-specific; general information on this page is not legal counsel.',
    ],
    seoTitle: 'Loan-related Legal Matters Advocate in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Legal review and representation for bank recall notices, SARFAESI notices, loan recovery disputes, and guarantor matters in Noida & Greater Noida.',
    keywords: ['Loan-related Legal Matters Noida', 'SARFAESI notice advocate Noida', 'Loan Settlement Legal Assistance'],
  },
];
