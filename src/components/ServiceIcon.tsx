import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  BookUser,
  Briefcase,
  Building2,
  Calculator,
  Car,
  ClipboardCheck,
  CreditCard,
  Factory,
  FileCheck2,
  FileSignature,
  FileSpreadsheet,
  Fingerprint,
  FolderKanban,
  Globe2,
  HandCoins,
  Handshake,
  Home,
  IdCard,
  Landmark,
  MailCheck,
  ReceiptText,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import type { ServiceIconName } from '../data/servicesData';

const ICON_MAP = {
  FileCheck2,
  BadgeCheck,
  FileSpreadsheet,
  ReceiptText,
  Calculator,
  BookOpenCheck,
  Globe2,
  Scale,
  Landmark,
  ShieldAlert,
  Building2,
  FileSignature,
  MailCheck,
  Briefcase,
  Factory,
  Award,
  Utensils,
  FolderKanban,
  ClipboardCheck,
  HandCoins,
  Handshake,
  CreditCard,
  ShieldCheck,
  IdCard,
  Fingerprint,
  BookUser,
  Car,
  Home,
} as const;

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
