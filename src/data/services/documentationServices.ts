import { SITE_IMAGES } from '../firmData';
import type { ServiceItem } from './types';

export const DOCUMENTATION_SERVICES: ServiceItem[] = [
  {
    slug: 'pan-card',
    title: 'PAN Card',
    categoryId: 'documentation',
    icon: 'IdCard',
    imageSrc: '/images/services/pan-card.svg',
    imageAlt: 'Stylized Permanent Account Number (PAN) specimen card for application and correction assistance',
    shortDescription:
      'Guided assistance for new individual or entity PAN applications, data corrections, reprints, and PAN-Aadhaar linkage resolution.',
    overview:
      'A Permanent Account Number (PAN) is a 10-character alphanumeric identifier issued by the Income Tax Department of India and required across banking, income tax filing, GST registration, property transactions, and investments. We assist individuals, HUFs, partnerships, trusts, and companies in preparing accurate new PAN applications, demographic corrections, and reprint requests through authorized Protean (NSDL) / UTIITSL channels.',
    benefits: [
      'Minimizes application rejections caused by name spelling, father’s name, or AO code errors',
      'Ensures consistent matching between PAN, Aadhaar, and bank records',
      'Supports timely entity PAN allotment for newly formed partnerships, trusts, or HUFs',
      'Assists in resolving PAN-Aadhaar linking mismatches before tax filing',
    ],
    eligibility: [
      'Indian citizens, minors (through guardian), and eligible foreign nationals/NRIs requiring a new PAN',
      'Existing PAN holders needing name, date-of-birth, photograph, or signature corrections or physical card reprints',
      'Partnership firms, HUFs, societies, trusts, and corporate entities applying for entity PAN',
    ],
    documents: [
      'Valid Proof of Identity, Proof of Address, and Proof of Date of Birth (such as Aadhaar, Passport, or Voter ID)',
      'Recent passport-size photographs and signature specimen',
      'Existing PAN copy and supporting Gazette/marriage certificate/proof for corrections',
      'Partnership Deed, Trust Deed, or Incorporation Certificate (for non-individual entities)',
    ],
    procedure: [
      'Verification of applicant details against Aadhaar and supporting identity proofs',
      'Selection of correct form (Form 49A for Indian citizens/entities, Form 49AA for foreign citizens, or Change/Correction Request)',
      'Accurate AO code mapping and online submission via authorized PAN portals',
      'Document upload / e-KYC verification and acknowledgement receipt tracking',
      'Follow-up until e-PAN and physical PAN card dispatch by the issuing authority',
    ],
    faqs: [
      {
        question: 'Can a person legally hold more than one PAN card?',
        answer:
          'No. Under Section 139A of the Income Tax Act, holding more than one PAN is prohibited and attracts statutory penalty. Duplicate PANs must be formally surrendered.',
      },
      {
        question: 'Why does PAN-Aadhaar linking fail sometimes?',
        answer:
          'Linking commonly fails due to slight differences in name spelling, initials, or date of birth between PAN and Aadhaar records. Correcting the mismatched record resolves the issue.',
      },
    ],
    importantConsiderations: [
      'PAN allotment, correction, and card dispatch are carried out solely by the Income Tax Department through authorized portals (Protean/UTIITSL).',
      'This summary is general informational guidance and does not represent official government agency affiliation.',
    ],
    seoTitle: 'PAN Card Application & Correction Assistance in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'New individual & business PAN Card applications, name/DOB corrections, reprints, and PAN-Aadhaar linking guidance in Noida & Greater Noida.',
    keywords: ['PAN Card assistance Noida', 'PAN correction Greater Noida', 'Business PAN Noida'],
  },
  {
    slug: 'aadhaar-card',
    title: 'Aadhaar Card',
    categoryId: 'documentation',
    icon: 'Fingerprint',
    imageSrc: '/images/services/aadhaar-card.svg',
    imageAlt: 'Aadhaar identity verification graphic showing PoI/PoA checklist and demographic update assistance',
    shortDescription:
      'Guidance on UIDAI-accepted PoI/PoA checklists, supporting affidavits, address update preparation, and appointment readiness.',
    overview:
      'Aadhaar is India’s foundational 12-digit biometric and demographic identity issued by UIDAI. Keeping your Aadhaar name, address, date of birth, and linked mobile number accurate prevents friction across banking, GST registration, ITR e-verification, and passport applications. Our documentation desk helps applicants organize compliant supporting documents and supporting affidavits where required.',
    benefits: [
      'Clarity on UIDAI’s latest valid Proof of Identity (PoI), Proof of Address (PoA), and Date of Birth lists',
      'Proper drafting of supporting legal affidavits or Gazette name-change dossiers where required',
      'Reduces rejected update requests caused by unacceptable or mismatched documents',
      'Helps align Aadhaar particulars smoothly with PAN, passport, and bank records',
    ],
    eligibility: [
      'Residents preparing documents for new Aadhaar enrolment at authorized Aadhaar Seva Kendras',
      'Existing Aadhaar holders updating residential address, name spelling, or demographic details',
      'Applicants needing supporting affidavits or Gazette documentation for legal name changes',
    ],
    documents: [
      'Existing Aadhaar number / card copy (for updates)',
      'Valid UIDAI-approved Proof of Identity and Proof of Address documents (such as Passport, Voter ID, Bank Passbook, Utility Bill, or Registered Rent Agreement)',
      'Gazette notification or marriage certificate where updating legal name',
      'Access to registered mobile number for online OTP verification where applicable',
    ],
    procedure: [
      'Audit of existing Aadhaar details against PAN/passport/bank records to identify discrepancies',
      'Verification against UIDAI’s official list of acceptable supporting documents',
      'Preparation of online address update upload or Seva Kendra appointment document folder',
      'Drafting supporting legal affidavits or Gazette application records where name change requires them',
      'Guidance on tracking Update Request Number (URN) on the official myAadhaar portal',
    ],
    faqs: [
      {
        question: 'Can biometric or mobile number updates be completed without visiting a center?',
        answer:
          'No. Biometric updates and linking/updating a mobile number legally require an in-person visit to an authorized Aadhaar Seva Kendra or enrolment center.',
      },
      {
        question: 'Is there a limit on how many times date of birth or name can be updated in Aadhaar?',
        answer:
          'Yes. UIDAI enforces strict update limits on name, gender, and date of birth changes; therefore accurate supporting documentation on the first submission is essential.',
      },
    ],
    importantConsiderations: [
      'Aadhaar enrolment and updates are processed exclusively by UIDAI and authorized Aadhaar Seva Kendras; private consultancies only provide document preparation and procedural guidance.',
      'Never share Aadhaar OTPs with unauthorized individuals.',
      'This content is general procedural awareness only.',
    ],
    seoTitle: 'Aadhaar Card Documentation Assistance in Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Guidance on UIDAI-accepted PoI/PoA documents, address update preparation, and name-mismatch affidavits in Noida & Greater Noida.',
    keywords: ['Aadhaar Card documentation Noida', 'Name change affidavit Greater Noida', 'Documentation services Noida'],
  },
  {
    slug: 'passport-assistance',
    title: 'Passport Assistance',
    categoryId: 'documentation',
    icon: 'BookUser',
    imageSrc: SITE_IMAGES.svcPassportAssistance,
    imageAlt: 'Organized travel passport folder, government documents, and checklist on an advisory desk',
    shortDescription:
      'Fresh passport, renewal/re-issue form preparation, annexure & affidavit drafting, and Passport Seva Kendra (PSK) document verification.',
    overview:
      'Applying for a fresh Indian passport, renewing an expiring passport, or seeking re-issue after address change, marriage, or damage requires strict consistency across birth, identity, education (for ECNR), and address records. M.K. Dwivedi & Associates assists applicants in preparing accurate Passport Seva applications, required standard annexures, and complete PSK appointment folders.',
    benefits: [
      'Accurate online Passport Seva form preparation minimizing counter objections at PSK/POPSK',
      'Proper drafting of prescribed Annexures (such as Annexure D, E, or F where applicable)',
      'Guidance on Normal vs. Tatkaal documentation eligibility and ECNR verification',
      'Smooth coordination for minor passports, spouse name addition, and damaged/lost re-issue cases',
    ],
    eligibility: [
      'Indian citizens applying for a fresh adult or minor passport',
      'Passport holders seeking renewal (typically within 1 year of expiry) or re-issue due to exhausted pages, address change, or personal detail updates',
      'Applicants seeking Tatkaal eligibility assessment based on available verification documents',
    ],
    documents: [
      'Current address proof (Aadhaar, utility bills, bank passbook, or registered rent agreement)',
      'Date of Birth proof (Birth Certificate, Class 10 Matriculation Certificate, or PAN/Aadhaar as per Passport Rules)',
      'Class 10 / higher educational certificate (for Non-ECR / ECNR category eligibility)',
      'Existing original passport and self-attested copies (for renewal or re-issue)',
      'Marriage certificate, police FIR (for lost passport), or parent passports (for minor applications) as applicable',
    ],
    procedure: [
      'Review of applicant category (Fresh, Re-issue, Minor, Normal, or Tatkaal) and ECNR eligibility',
      'Cross-verification of name, parent names, and address across all identity proofs',
      'Online Passport Seva portal application preparation and prescribed annexure/affidavit drafting',
      'Guidance on official fee payment and PSK / Post Office PSK appointment scheduling',
      'Checklist preparation for in-person PSK biometric verification and subsequent police verification',
    ],
    faqs: [
      {
        question: 'Can I apply for passport renewal before it expires?',
        answer:
          'Yes. Indian passport holders can generally apply for renewal up to one year before the passport expiry date (or earlier if pages are exhausted or particulars have changed).',
      },
      {
        question: 'What is the difference between ECR and Non-ECR (ECNR) passports?',
        answer:
          'Applicants who have passed Class 10 or meet specified statutory criteria (such as income tax payers or citizens aged 50+) are eligible for Non-ECR status, which exempts them from Emigration Check clearance for specified countries.',
      },
      {
        question: 'Does the applicant need to visit the Passport Seva Kendra in person?',
        answer:
          'Yes. Every applicant must attend their scheduled PSK/POPSK appointment in person for biometrics, photograph, and original document verification.',
      },
    ],
    importantConsiderations: [
      'Passport issuance, police verification, and Tatkaal clearance are governed exclusively by the Ministry of External Affairs (Passport Seva).',
      'Government passport fees are paid directly on the official Passport Seva portal.',
      'This guide provides general application awareness and is not official government representation.',
    ],
    seoTitle: 'Passport Assistance in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Fresh passport, renewal, re-issue, minor passport, annexure drafting, and PSK document checklist assistance in Noida & Greater Noida.',
    keywords: ['Passport Assistance Noida', 'Passport renewal Greater Noida', 'PSK document checklist Noida'],
  },
  {
    slug: 'driving-licence-assistance',
    title: 'Driving Licence Assistance',
    categoryId: 'documentation',
    icon: 'Car',
    imageSrc: '/images/services/driving-licence-assistance.svg',
    imageAlt: 'Driving licence steering wheel emblem and Parivahan RTO documentation steps visual',
    shortDescription:
      'Form preparation and documentation guidance for Learner’s Licence, permanent DL applications, renewals, duplicate DL, and address updates.',
    overview:
      'Obtaining, renewing, or updating an Indian Driving Licence via the Ministry of Road Transport & Highways (Parivahan Sarathi) portal requires valid age proof, residence proof, vehicle class selection, and prescribed medical declarations. Our documentation desk helps applicants organize error-free applications and RTO appointment dossiers.',
    benefits: [
      'Accurate Parivahan Sarathi form preparation for Learner’s Licence and permanent DL categories',
      'Timely assistance with Driving Licence renewal, duplicate issuance, and address modification',
      'Clarity on required statutory declarations including Form 1 and Form 1A (medical certificate where applicable)',
      'Reduces avoidable RTO slot delays caused by incomplete or mismatched proofs',
    ],
    eligibility: [
      'Eligible applicants meeting minimum age criteria under the Motor Vehicles Act (e.g., 18+ for standard gear/LMV vehicles)',
      'Existing DL holders renewing an expiring licence, updating local Noida/Greater Noida address, or requesting a duplicate card',
    ],
    documents: [
      'Valid Age Proof and Address Proof (Aadhaar, Passport, Voter ID, or Birth/School Certificate)',
      'Passport-size photographs and signature scan',
      'Existing Driving Licence copy (for renewal, address change, or duplicate licence)',
      'Medical Certificate (Form 1A) signed by a registered medical practitioner where mandated (such as applicants aged 40+ or transport categories)',
      'Police NCR / lost report (for duplicate DL due to loss)',
    ],
    procedure: [
      'Identification of required service (LL, DL, Renewal, Address Update, or Duplicate) and jurisdictional RTO',
      'Document verification for name, date of birth, and address consistency',
      'Online Parivahan Sarathi application entry, document upload, and slot booking guidance',
      'Preparation of physical verification folder for learner test or RTO driving skill test (where mandatory)',
      'Tracking application status and digital DigiLocker / smart card dispatch updates',
    ],
    faqs: [
      {
        question: 'Is a driving test mandatory for obtaining a permanent Driving Licence?',
        answer:
          'Yes. Under the Motor Vehicles Act and Parivahan rules, applicants must appear in person for prescribed learner assessments and physical driving skill tests at the jurisdictional RTO or accredited center.',
      },
      {
        question: 'When is a Form 1A Medical Certificate required?',
        answer:
          'Form 1A certified by a registered medical practitioner is generally required for applicants aged 40 years and above or those applying for/renewing transport/commercial vehicle licences.',
      },
    ],
    importantConsiderations: [
      'Driving Licence testing, approval, and issuance are carried out strictly by the Regional Transport Office (RTO) under state transport rules.',
      'We provide documentation and online application assistance only; no licence is issued without fulfilling statutory RTO tests and verifications.',
    ],
    seoTitle: 'Driving Licence Assistance in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Parivahan form preparation and RTO documentation guidance for Learner’s Licence, Driving Licence renewal, duplicate DL, and address updates in Noida & Greater Noida.',
    keywords: ['Driving Licence Assistance Noida', 'DL renewal Greater Noida', 'Parivahan RTO documentation Noida'],
  },
  {
    slug: 'ration-card-assistance',
    title: 'Ration Card Assistance',
    categoryId: 'documentation',
    icon: 'Home',
    imageSrc: '/images/services/ration-card-assistance.svg',
    imageAlt: 'Household icon and Food and Civil Supplies Ration Card application checklist graphic',
    shortDescription:
      'Guided application preparation and document verification for new Ration Card requests, family member additions, deletions, and updates.',
    overview:
      'A Ration Card issued by the State Food and Civil Supplies Department serves as an important household identification and Public Distribution System (PDS) entitlement document for eligible families. We assist eligible residents with verifying state eligibility norms, organizing household identity and income documents, and preparing new applications or family member modification requests.',
    benefits: [
      'Clear verification of household identity, residence, and income documentation prior to filing',
      'Reduces application rejections caused by Aadhaar mismatches across family members',
      'Structured support for adding new family members, removing shifted members, or updating addresses',
      'Guidance on tracking status through official state Food & Civil Supplies portals',
    ],
    eligibility: [
      'Eligible resident households meeting state Food & Civil Supplies income and eligibility norms (such as UP FCS guidelines)',
      'Existing Ration Card holders requiring member addition (birth/marriage), deletion, or residential address updates',
    ],
    documents: [
      'Aadhaar cards and passport-size photographs of Head of Family and all listed household members',
      'Valid residential address proof (electricity bill, rent agreement, or property record)',
      'Income certificate issued by competent revenue authority (where mandated under state norms)',
      'Bank passbook copy of Head of Family and existing Ration Card copy (for updates/modifications)',
      'Birth or marriage certificate (for adding new family members)',
    ],
    procedure: [
      'Preliminary check of eligibility criteria and household Aadhaar alignment',
      'Compilation and verification of residence, bank, and income certificates',
      'Preparation of prescribed application dossier for submission via authorized state portal / Jan Seva Kendra',
      'Review of submission receipt and guidance on departmental verification stages',
      'Tracking status until approval or card update by the Food & Civil Supplies authority',
    ],
    faqs: [
      {
        question: 'Can a person’s name appear on two different Ration Cards?',
        answer:
          'No. Under One Nation One Ration Card and Aadhaar seeding norms, an individual can be listed on only one active Ration Card; removal/surrender from an old card is required before addition to a new household card.',
      },
      {
        question: 'Who approves or rejects Ration Card applications?',
        answer:
          'All Ration Card applications and modifications are scrutinized and decided solely by the State Food and Civil Supplies Department following prescribed verification.',
      },
    ],
    importantConsiderations: [
      'Eligibility thresholds, card categories (Priority Household / Antyodaya), and verification rules are prescribed exclusively by the State Government.',
      'This content is general documentation guidance and does not imply guaranteed issuance or government affiliation.',
    ],
    seoTitle: 'Ration Card Assistance in Noida & Greater Noida | M.K. Dwivedi & Associates',
    seoDescription:
      'Guided Ration Card application, family member addition, deletion, and address modification documentation support in Noida & Greater Noida.',
    keywords: ['Ration Card Assistance Noida', 'Ration card update Greater Noida', 'UP FCS documentation Noida'],
  },
];
