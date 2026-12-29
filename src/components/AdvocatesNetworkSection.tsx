import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  Scale,
  Users,
} from 'lucide-react';
import { AdvocateEmblem } from './AdvocateEmblem';
import { FIRM_INFO } from '../data/firmData';
import {
  ADVOCATES_NETWORK,
  buildNetworkMailtoUrl,
  buildNetworkWhatsAppUrl,
  NETWORK_REASONS,
  type NetworkIconName,
} from '../data/advocatesNetworkData';

const NETWORK_ICON_MAP: Record<NetworkIconName, typeof Users> = {
  Users,
  Scale,
  MessageSquareText,
  BookOpen,
};

interface AdvocatesNetworkSectionProps {
  compact?: boolean;
}

export function AdvocatesNetworkSection({ compact = false }: AdvocatesNetworkSectionProps) {
  return (
    <div className="space-y-10">
      {/* Intro & Header Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-[#27864D] tracking-wide">
            {ADVOCATES_NETWORK.motto}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451] leading-tight">
            {ADVOCATES_NETWORK.title}
          </h2>
          <p className="text-lg font-medium text-[#163451]">
            {ADVOCATES_NETWORK.subtitle}
          </p>
          <p className="text-base text-[#355370] leading-relaxed max-w-2xl">
            {ADVOCATES_NETWORK.intro}
          </p>
          <p className="text-base text-[#355370] leading-relaxed max-w-2xl">
            {ADVOCATES_NETWORK.objective}
          </p>
        </div>

        {/* Organization & Membership Snapshot Card */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D7E8FA] p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-3.5 pb-4 border-b border-[#E5F0FC]">
            <AdvocateEmblem className="w-10 h-10 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#27864D]">
                {ADVOCATES_NETWORK.organizationHeading}
              </p>
              <p className="font-serif text-lg font-bold text-[#163451] leading-snug">
                {ADVOCATES_NETWORK.organizationName}
              </p>
              <p className="text-xs text-[#4A6785] mt-0.5">
                {ADVOCATES_NETWORK.organizationMotto}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#E5F4E9]/70 border border-[#D5EBDD] p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#27864D]">
              {ADVOCATES_NETWORK.membershipHeading}
            </p>
            <p className="font-serif text-2xl font-bold text-[#163451] tabular-nums">
              {ADVOCATES_NETWORK.membershipFeeAmount}
              <span className="font-sans text-xs font-medium text-[#355370] ml-2">
                Proposed One-Time Membership Fee
              </span>
            </p>
            <p className="text-xs text-[#355370] leading-relaxed pt-1">
              {ADVOCATES_NETWORK.membershipNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {compact ? (
              <Link
                to="/advocates-network"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors whitespace-nowrap"
              >
                Explore Advocates Network
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href="#membership-enquiry"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors whitespace-nowrap"
              >
                Request Membership Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={buildNetworkWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Why Join Our Network — 4 Bilingual Pillars */}
      <div className="space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#27864D] mb-1">
            Community Purpose
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#163451]">
            Why Join Our Network?
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {NETWORK_REASONS.map((reason) => {
            const Icon = NETWORK_ICON_MAP[reason.icon];
            const isGreen = reason.tint === 'green';
            return (
              <article
                key={reason.index}
                className="flex flex-col justify-between bg-white rounded-2xl border border-[#D7E8FA] p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isGreen
                          ? 'bg-[#E5F4E9] text-[#27864D] border border-[#D5EBDD]'
                          : 'bg-[#E5F0FC] text-[#163451] border border-[#D7E8FA]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#4A6785] tabular-nums">
                      {reason.index}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-[#163451] mb-2">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-[#355370] leading-relaxed" lang="hi">
                    {reason.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Connect With the Legal Community Bar */}
      <div className="rounded-2xl bg-white border border-[#D5EBDD] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-1.5">
          <h3 className="font-serif text-2xl font-bold text-[#163451]">
            {ADVOCATES_NETWORK.connectHeading}
          </h3>
          <p className="text-sm sm:text-base text-[#355370] leading-relaxed">
            {ADVOCATES_NETWORK.connectDescription}
          </p>
          <p className="text-xs text-[#4A6785] pt-1 italic">
            {ADVOCATES_NETWORK.disclaimer}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={FIRM_INFO.mobileHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
            {FIRM_INFO.mobileDisplay}
          </a>
          <a
            href={buildNetworkMailtoUrl()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F4E9] rounded-xl transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
            Email Desk
          </a>
        </div>
      </div>
    </div>
  );
}
