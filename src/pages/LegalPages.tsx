import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { FIRM_INFO, OFFICE_LOCATIONS } from '../data/firmData';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | M.K. Dwivedi & Associates"
        description="Privacy Policy governing enquiry information and communications with M.K. Dwivedi & Associates."
        canonicalPath="/privacy-policy"
      />
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#4A6785]">
            {FIRM_INFO.firmName} · {FIRM_INFO.advocateName}
          </p>
        </div>
      </section>
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#355370] leading-relaxed">
          <p>
            {FIRM_INFO.firmTitleCase} respects the confidentiality and privacy of visitors who browse
            this website or communicate with our offices for legal, taxation, corporate, or
            documentation enquiries.
          </p>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              1. Information You Voluntarily Share
            </h2>
            <p>
              When you contact us via phone, email, WhatsApp, or the website enquiry form, you may
              provide your name, mobile number, email address, selected service area, and a brief
              description of your matter. Please avoid sharing highly sensitive personal
              identification numbers or confidential case documents through unsecured channels until
              requested during a formal consultation.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              2. Purpose of Use
            </h2>
            <p>
              Contact details and enquiry summaries shared with our office are used solely to
              respond to your consultation request, clarify service procedures, schedule office
              meetings, or communicate regarding services you expressly engage us for. We do not
              sell or rent visitor information to third-party marketers.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              3. Third-Party Links &amp; Communication Channels
            </h2>
            <p>
              This website contains links to external platforms such as Google Maps for office
              directions, YouTube for educational videos, and WhatsApp for direct messaging. Any
              interaction on those platforms is governed by their respective privacy policies.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              4. Contact for Privacy Questions
            </h2>
            <p>
              For questions regarding your communications with {FIRM_INFO.firmTitleCase}, please
              write to{' '}
              <a
                href={FIRM_INFO.emailHref}
                className="font-semibold text-[#27864D] underline underline-offset-2"
              >
                {FIRM_INFO.email}
              </a>{' '}
              or call{' '}
              <a
                href={FIRM_INFO.mobileHref}
                className="font-semibold text-[#163451] underline underline-offset-2 tabular-nums"
              >
                {FIRM_INFO.mobileDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions | M.K. Dwivedi & Associates"
        description="Terms and Conditions for accessing and using the official website of M.K. Dwivedi & Associates."
        canonicalPath="/terms-and-conditions"
      />
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-[#4A6785]">
            {FIRM_INFO.firmName} · {FIRM_INFO.advocateName}
          </p>
        </div>
      </section>
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#355370] leading-relaxed">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              1. Informational Purpose Only
            </h2>
            <p>
              By accessing this website, you acknowledge that all material published herein is
              intended solely to provide general information about {FIRM_INFO.firmTitleCase}, its
              practice categories, and its office locations in Noida and Greater Noida. Nothing on
              this website constitutes solicitation, advertisement, or formal legal advice.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              2. No Automatic Advocate-Client Relationship
            </h2>
            <p>
              Viewing pages, sending an email, calling our office, or submitting an enquiry form
              does not automatically create an advocate-client or consultancy engagement. A formal
              professional relationship arises only after mutual confirmation and acceptance of an
              engagement by the firm.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              3. Accuracy &amp; Statutory Changes
            </h2>
            <p>
              Laws, tax rates, regulatory portals, and governmental documentation rules change
              periodically. While reasonable care is taken to present clear general overviews,
              visitors should not act solely on general website descriptions without seeking
              specific professional consultation tailored to their facts.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              4. Jurisdiction
            </h2>
            <p>
              Any dispute arising from the use of this website shall be subject to applicable laws
              of India and the jurisdiction of competent courts in Gautam Buddha Nagar (Noida /
              Greater Noida), Uttar Pradesh.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalDisclaimerPage() {
  return (
    <>
      <SeoHead
        title="Legal Disclaimer | M.K. Dwivedi & Associates"
        description="Legal Disclaimer for M.K. Dwivedi & Associates stating that website content is general information, not legal advice, and outcomes depend on individual facts and applicable law."
        canonicalPath="/legal-disclaimer"
      />
      <section className="bg-brand-hero border-b border-[#D7E8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
            Legal Disclaimer
          </h1>
          <p className="mt-3 text-sm text-[#4A6785]">
            {FIRM_INFO.firmName} · {FIRM_INFO.advocateName} ({FIRM_INFO.association})
          </p>
        </div>
      </section>
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#355370] leading-relaxed">
          <div className="rounded-2xl bg-[#E5F4E9]/65 border border-[#D5EBDD] p-6 text-[#163451]">
            <p className="font-medium leading-relaxed">{FIRM_INFO.disclaimerShort}</p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              General Information — Not Legal Advice
            </h2>
            <p>
              The content available across all pages of this website—including descriptions of GST
              and taxation procedures, civil and criminal litigation, NCLT matters, business
              registrations, loan or financial services, and personal documentation—is provided for
              general informational purposes only. It should not be construed as legal, tax, or
              financial advice on any specific matter.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              No Guarantee of Outcomes or Approvals
            </h2>
            <p>
              Legal proceedings, tax assessments, appellate filings, loan settlement discussions,
              and government registrations depend strictly on individual facts, authenticity and
              completeness of client documentation, third-party institutional policies, judicial
              discretion, and applicable statutory law. {FIRM_INFO.firmTitleCase} does not promise,
              imply, or guarantee any specific court outcome, tax relief, settlement figure, or
              regulatory approval.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-[#163451] mb-2">
              Office Locations
            </h2>
            <p>Official office locations of {FIRM_INFO.firmName}:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1.5">
              {OFFICE_LOCATIONS.map((office) => (
                <li key={office.id}>
                  <strong className="text-[#163451]">{office.label}:</strong> {office.fullAddress}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors"
            >
              Contact Our Office for Specific Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
