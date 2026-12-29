import { SITE_IMAGES } from '../firmData';
import type { ServiceItem } from './types';

export const FINANCIAL_LOAN_SERVICES: ServiceItem[] = [
  {
    slug: 'loan-settlement-assistance',
    title: 'Loan Settlement Assistance',
    categoryId: 'financial-loan',
    icon: 'Handshake',
    imageSrc: SITE_IMAGES.svcLoanSettlement,
    imageAlt: 'Structured financial and legal consultation folders on a bright glass conference table',
    shortDescription:
      'Lawful legal and procedural guidance for hardship representations, One-Time Settlement (OTS) proposals, letter review, and closure NOCs.',
    overview:
      'Borrowers facing genuine financial distress—such as job loss, medical emergency, or business downturn—may wish to explore lawful restructuring or One-Time Settlement (OTS) discussions directly with their bank or NBFC. M.K. Dwivedi & Associates provides transparent, realistic legal and documentation assistance to structure formal hardship representations, review written bank settlement offers, and verify formal loan closure documentation.',
    benefits: [
      'Structured presentation of genuine financial hardship and supporting evidence to lending institutions',
      'Careful legal vetting of written bank OTS / settlement sanction letters before paying settlement amounts',
      'Guidance on responding lawfully to recovery calls, notices, and RBI Fair Practices Code norms',
      'Follow-up checklist for obtaining an authentic No Dues Certificate (NDC) and collateral release',
    ],
    eligibility: [
      'Unsecured personal loan, business loan, or credit facility borrowers facing genuine repayment inability',
      'MSME and individual borrowers seeking lawful OTS or repayment restructuring review with banks/NBFCs',
      'Borrowers wanting legal verification of a settlement letter issued by a bank or recovery agency',
    ],
    documents: [
      'Loan sanction letter, loan account number, and latest statement of account',
      'Copies of overdue reminders, demand notices, or legal communications from the lender',
      'Documentary proof supporting genuine financial hardship (medical bills, termination letter, business closure/loss records)',
      'Draft or issued settlement letter from the bank/NBFC (if already under discussion)',
    ],
    procedure: [
      'Comprehensive review of total outstanding balance, principal vs. penal charges, and legal notice status',
      'Honest explanation of how OTS affects credit bureau reporting ("Settled" vs. "Closed") so you make an informed decision',
      'Drafting a formal written restructuring or OTS proposal addressed to the authorized bank/NBFC nodal department',
      'Legal review of any written settlement offer received on official bank letterhead prior to payment',
      'Verification of payment receipts, No Dues Certificate (NDC), and withdrawal of linked legal proceedings where applicable',
    ],
    faqs: [
      {
        question: 'Does loan settlement affect my CIBIL / credit score?',
        answer:
          'Yes. Paying less than the full contracted amount typically results in the account being reported as "Settled" rather than "Closed," which can negatively impact future credit eligibility for several years. Full closure or restructuring should always be evaluated first where feasible.',
      },
      {
        question: 'Should I pay money based on a verbal settlement promise from a recovery agent?',
        answer:
          'Never rely solely on verbal assurances. Always verify a written settlement sanction letter issued directly by the bank/NBFC on official letterhead/email containing exact payment dates and closure terms.',
      },
      {
        question: 'Can you guarantee a specific percentage waiver or guaranteed bank approval?',
        answer:
          'No. Whether to accept an OTS proposal and on what terms rests exclusively within the commercial policy and discretion of the lending bank or NBFC.',
      },
    ],
    importantConsiderations: [
      'M.K. Dwivedi & Associates does not guarantee settlement approval, waiver percentages, or credit score restoration.',
      'Settlement decisions should be weighed carefully against long-term credit bureau impact and applicable loan agreements.',
      'This content is general awareness information and not individualized financial or legal advice.',
    ],
    seoTitle: 'Loan Settlement Legal Assistance in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Lawful Loan Settlement Legal Assistance, OTS representation drafting, settlement letter vetting, and NDC guidance in Noida & Greater Noida.',
    keywords: ['Loan Settlement Legal Assistance', 'Loan settlement Noida', 'OTS legal consultant Greater Noida'],
  },
  {
    slug: 'credit-card-matters',
    legacySlugs: ['credit-card-related-matters'],
    title: 'Credit Card Matters',
    categoryId: 'financial-loan',
    icon: 'CreditCard',
    imageSrc: '/images/services/credit-card-matters.svg',
    imageAlt: 'Credit card statement dispute review, notice replies, and ombudsman escalation graphic',
    shortDescription:
      'Legal and advisory support for credit card billing disputes, unauthorized charges, recovery notices, and structured issuer representations.',
    overview:
      'Credit card disputes frequently involve high compounding finance charges, disputed or unauthorized transactions, billing errors, or persistent recovery notices following financial hardship. We assist cardholders in reviewing card statements, submitting documented grievance representations to card issuers, addressing legal notices, and navigating applicable banking grievance channels.',
    benefits: [
      'Clear examination of card statements, finance charges, late fees, and disputed transactions',
      'Formal written dispute letters and legal replies addressed to card issuer nodal officers',
      'Guidance on escalating unresolved billing or harassment grievances to the RBI Integrated Ombudsman Scheme where eligible',
      'Vetting of written repayment or settlement letters before making lump-sum payments',
    ],
    eligibility: [
      'Cardholders disputing unauthorized transactions, double billing, or erroneous card charges',
      'Borrowers experiencing genuine hardship seeking lawful restructuring or documented settlement discussions',
      'Individuals receiving legal notices, arbitration intimations, or improper recovery communications regarding credit card dues',
    ],
    documents: [
      'Recent monthly credit card statements showing principal, interest, and disputed entries',
      'Copies of bank emails, complaint ticket numbers, cyber/police reports (for fraud disputes), or legal notices',
      'Written correspondence exchanged with the card issuer or nodal officer',
    ],
    procedure: [
      'Detailed review of credit card statements, dispute history, and notices received',
      'Identifying whether the issue is a billing/fraud dispute, fee contestation, or hardship repayment matter',
      'Drafting a formal written representation or legal reply to the card-issuing bank',
      'Tracking issuer response within regulatory timelines and evaluating RBI Ombudsman escalation if unresolved',
      'Reviewing any written closure/settlement terms and confirming No Dues documentation',
    ],
    faqs: [
      {
        question: 'What should I do first if I spot an unauthorized credit card transaction?',
        answer:
          'Block the card immediately through the bank’s official helpline/app, register a formal written dispute promptly (within RBI zero/limited liability reporting windows), and file a cybercrime/police report where applicable.',
      },
      {
        question: 'When can a cardholder approach the RBI Integrated Ombudsman?',
        answer:
          'Generally, if the card issuer fails to respond within 30 days of a formal written complaint or provides an unsatisfactory reply, eligible complainants may escalate to the RBI Ombudsman.',
      },
      {
        question: 'Is credit card settlement guaranteed by banks?',
        answer:
          'No. Any restructuring or settlement offer is strictly subject to the card-issuing bank’s internal policies, account status, and independent approval.',
      },
    ],
    importantConsiderations: [
      'Always keep written complaint reference numbers and email records of every communication with card issuers.',
      'Settlement of credit card balances for less than full dues impacts credit bureau history.',
      'This information is general in nature and does not constitute personalized legal or financial advice.',
    ],
    seoTitle: 'Credit Card Matters & Legal Dispute Assistance in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Consult M.K. Dwivedi & Associates for credit card billing disputes, recovery notice replies, and lawful resolution guidance in Noida & Greater Noida.',
    keywords: ['Credit Card Matters Noida', 'Credit card dispute legal assistance', 'Bank notice reply Noida'],
  },
  {
    slug: 'insurance-matters',
    legacySlugs: ['insurance-related-services'],
    title: 'Insurance Matters',
    categoryId: 'financial-loan',
    icon: 'ShieldCheck',
    imageSrc: '/images/services/insurance-matters.svg',
    imageAlt: 'Protected policy shield and claim documentation review visual for insurance matters',
    shortDescription:
      'Policy documentation review, claim dossier organization, repudiation representations, and Insurance Ombudsman grievance guidance.',
    overview:
      'Insurance policies—whether health, life, motor, or commercial—contain detailed terms, waiting periods, exclusions, and claim documentation requirements. When a genuine claim is delayed, partially settled, or repudiated, clear documentary presentation and formal grievance escalation are essential. We assist policyholders and families in reviewing policy wordings and preparing formal representations.',
    benefits: [
      'Clear review of policy schedules, terms, exclusions, and insurer rejection letters',
      'Organized compilation of medical, surveyor, or loss documentation for claim review',
      'Structured written representations to the insurer’s Grievance Redressal Officer (GRO)',
      'Procedural guidance on Insurance Ombudsman complaints or consumer forum remedies where appropriate',
    ],
    eligibility: [
      'Health, life, motor, or property policyholders facing delayed, short-paid, or rejected claims',
      'Families needing guidance with nominee documentation or claim submission records',
      'Policyholders seeking review of policy clauses or escalation after an unsatisfactory insurer reply',
    ],
    documents: [
      'Complete insurance policy document, schedule, and premium payment receipts',
      'Copy of proposal form, submitted claim form, and supporting bills/hospital/surveyor reports',
      'Insurer’s query letters, partial settlement summary, or claim repudiation letter',
      'Prior email/written complaints submitted to the insurer or TPA',
    ],
    procedure: [
      'Thorough review of the policy wording alongside the insurer’s stated grounds for query or rejection',
      'Verification of supporting medical, accident, or financial evidence',
      'Drafting a reasoned written representation to the insurer’s Grievance Redressal Officer / IGMS portal',
      'Evaluating escalation to the Insurance Ombudsman or competent consumer dispute forum if unresolved',
      'Tracking replies and advising on next procedural steps based on insurer response',
    ],
    faqs: [
      {
        question: 'Must I first complain to the insurance company before approaching the Insurance Ombudsman?',
        answer:
          'Yes. Under Insurance Ombudsman Rules, a policyholder must first submit a written grievance to the insurer and allow the prescribed response window (typically 30 days) or receive a rejection before filing with the Ombudsman.',
      },
      {
        question: 'Are there pecuniary limits for filing before the Insurance Ombudsman?',
        answer:
          'Yes. The Insurance Ombudsman handles individual/personal line disputes up to notified claim value thresholds; higher or commercial claims may require alternative legal forums.',
      },
      {
        question: 'Does legal representation guarantee claim approval?',
        answer:
          'No. Claim outcomes depend strictly on policy terms, truthful disclosures at policy inception, documentary evidence, and adjudication by the insurer, Ombudsman, or competent forum.',
      },
    ],
    importantConsiderations: [
      'Statutory limitation periods apply to Insurance Ombudsman and consumer forum complaints.',
      'M.K. Dwivedi & Associates provides legal and documentation consultancy; insurance claim settlement decisions rest solely with insurers and adjudicating authorities.',
      'This content is general information and not case-specific legal advice.',
    ],
    seoTitle: 'Insurance Matters & Claim Assistance in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Policy review, claim documentation organization, repudiation representations, and Insurance Ombudsman guidance in Noida & Greater Noida.',
    keywords: ['Insurance Matters Noida', 'Insurance claim rejection assistance Greater Noida', 'Policy dispute lawyer Noida'],
  },
  {
    slug: 'all-types-of-loan-matters',
    title: 'All Types of Loan Matters',
    categoryId: 'financial-loan',
    icon: 'HandCoins',
    imageSrc: '/images/services/all-types-of-loan-matters.svg',
    imageAlt: 'Structured overview of home, property, business, MSME, and personal loan documentation',
    shortDescription:
      'Documentation review, sanction agreement vetting, NOC closure assistance, and banking correspondence across personal, home, and business loans.',
    overview:
      'Whether reviewing a new home or business loan sanction agreement, verifying mortgage terms, or securing timely release of original property title deeds and No Objection Certificates (NOCs) after full repayment, attentive documentation protects borrowers from hidden costs and future title hurdles.',
    benefits: [
      'Pre-signing review of loan sanction letters, interest reset clauses, and prepayment terms',
      'Organized checklist compilation of KYC, income, and property documents',
      'Assistance with loan closure verification, NOC retrieval, and mortgage/charge release formalities',
      'Clear written correspondence with banks and NBFCs regarding account discrepancies',
    ],
    eligibility: [
      'Home, property, business, MSME, vehicle, and personal loan applicants reviewing facility documents',
      'Borrowers who have repaid loans and require NOC, CERSAI/ROC charge satisfaction, or original deed release',
      'Individuals seeking clarity on interest rate resets, foreclosure charges, or lender statements',
    ],
    documents: [
      'Loan sanction letter, facility agreement, and repayment schedule',
      'KYC, ITRs, bank statements, or property title copies (as relevant to the query)',
      'Loan closure statement and final payment receipts (for NOC / deed release matters)',
    ],
    procedure: [
      'Review of loan category, lender terms, and specific documentation requirement',
      'Identification of missing records, fee discrepancies, or pending closure formalities',
      'Drafting formal bank requests, checklists, or legal representations where needed',
      'Verification of issued NOC, mortgage release deed, or ROC charge satisfaction records',
    ],
    faqs: [
      {
        question: 'What documents should I collect after fully repaying a home or property loan?',
        answer:
          'Borrowers should obtain the formal Loan Closure Letter / No Dues Certificate (NDC), all original property title deeds deposited with the lender, and confirmation of mortgage/lien removal where applicable.',
      },
      {
        question: 'Does your firm act as a bank or direct lender?',
        answer:
          'No. M.K. Dwivedi & Associates is a legal and corporate consultancy firm providing documentation review, advisory, and legal assistance—not direct lending.',
      },
    ],
    importantConsiderations: [
      'Loan sanction, interest rates, and restructuring approvals are determined exclusively by lending banks and financial institutions.',
      'This overview provides general information and is not financial or legal advice.',
    ],
    seoTitle: 'Loan Matters & Banking Documentation Consultancy in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Consultation for home, business, personal, and property loan documentation, sanction letter vetting, and NOC closure formalities in Noida & Greater Noida.',
    keywords: ['Loan matters consultant Noida', 'Loan NOC assistance Greater Noida', 'Banking documentation Noida'],
  },
];
