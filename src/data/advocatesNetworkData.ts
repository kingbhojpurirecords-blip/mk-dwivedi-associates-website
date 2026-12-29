import { buildWhatsAppUrl, FIRM_INFO } from './firmData';

export type NetworkIconName = 'Users' | 'Scale' | 'MessageSquareText' | 'BookOpen';

export interface NetworkReason {
  index: string;
  title: string;
  description: string;
  icon: NetworkIconName;
  tint: 'green' | 'blue';
}

export const ADVOCATES_NETWORK = {
  title: 'M.K. DWIVEDI ADVOCATES NETWORK',
  titleCase: 'M.K. Dwivedi Advocates Network',
  motto: 'Justice • Network • Growth',
  subtitle: 'A Professional Legal Community for Advocates',
  intro:
    'M.K. Dwivedi Advocates Network is a professional knowledge-sharing and networking community initiative by M.K. Dwivedi & Associates.',
  objective:
    'Our objective is to provide a common platform for advocates to connect, exchange legal knowledge, discuss important judicial developments and participate in meaningful professional discussions.',
  connectHeading: 'Connect With the Legal Community',
  connectDescription:
    'Our initiative aims to encourage professional interaction, knowledge sharing and constructive discussions among advocates.',
  membershipHeading: 'Membership Information',
  membershipFeeLabel: 'Proposed One-Time Membership Fee: ₹250',
  membershipFeeAmount: '₹250',
  membershipNote:
    'Membership details, eligibility, applicable terms and conditions will be communicated before enrolment.',
  organizationHeading: 'Our Organization',
  organizationName: FIRM_INFO.firmName,
  organizationMotto: 'Justice • Network • Growth',
  disclaimer:
    'Membership is subject to applicable rules, eligibility requirements and professional conduct regulations.',
  whatsappDefaultMessage:
    'Hello M.K. Dwivedi & Associates, I would like to enquire about M.K. Dwivedi Advocates Network membership details and eligibility.',
} as const;

export const NETWORK_REASONS: NetworkReason[] = [
  {
    index: '01',
    title: 'Professional Networking',
    description: 'उत्तर प्रदेश के अधिवक्ताओं से जुड़ने और विचारों का आदान-प्रदान करने का मंच।',
    icon: 'Users',
    tint: 'green',
  },
  {
    index: '02',
    title: 'Legal Updates',
    description: 'महत्वपूर्ण कानूनी अपडेट, नए कानूनों और न्यायिक निर्णयों की जानकारी।',
    icon: 'Scale',
    tint: 'blue',
  },
  {
    index: '03',
    title: 'Legal Discussions',
    description: 'कानून से जुड़े विभिन्न विषयों पर विचार-विमर्श और ज्ञान साझा करना।',
    icon: 'MessageSquareText',
    tint: 'green',
  },
  {
    index: '04',
    title: 'Knowledge Sharing',
    description: 'अनुभवी और नए अधिवक्ताओं के बीच ज्ञान और अनुभव साझा करने का अवसर।',
    icon: 'BookOpen',
    tint: 'blue',
  },
];

export function buildNetworkWhatsAppUrl(customMessage?: string): string {
  return buildWhatsAppUrl(customMessage ?? ADVOCATES_NETWORK.whatsappDefaultMessage);
}

export function buildNetworkMailtoUrl(customBody?: string): string {
  const subject = `Membership Enquiry: ${ADVOCATES_NETWORK.titleCase}`;
  const body = customBody ?? ADVOCATES_NETWORK.whatsappDefaultMessage;
  return `mailto:${FIRM_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
