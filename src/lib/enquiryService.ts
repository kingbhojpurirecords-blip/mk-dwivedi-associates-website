import { buildWhatsAppUrl, FIRM_INFO } from '../data/firmData';

export interface EnquiryPayload {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  message: string;
}

export interface EnquirySubmissionResult {
  mode: 'backend-delivered' | 'direct-channel-ready';
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

/**
 * Clean integration point for future backend email or CRM submission.
 * Set VITE_ENQUIRY_API_ENDPOINT in environment variables when connecting
 * a production email/CRM endpoint (e.g., Formspree, custom Node API, or CRM webhook).
 *
 * When no backend endpoint is configured, this function intentionally does NOT
 * pretend the enquiry was delivered — it returns 'direct-channel-ready' with
 * pre-filled WhatsApp and Email links so the visitor can transmit their enquiry directly.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
  const formattedWhatsAppBody = [
    `Hello ${FIRM_INFO.firmTitleCase},`,
    `I would like to submit an enquiry:`,
    `Name: ${payload.fullName}`,
    `Mobile: ${payload.mobile}`,
    `Email: ${payload.email}`,
    `Service: ${payload.service}`,
    `Details: ${payload.message}`,
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(formattedWhatsAppBody);

  const mailSubject = `Consultation Enquiry: ${payload.service} — ${payload.fullName}`;
  const mailtoUrl = `mailto:${FIRM_INFO.email}?subject=${encodeURIComponent(
    mailSubject,
  )}&body=${encodeURIComponent(formattedWhatsAppBody)}`;

  const endpoint = import.meta.env.VITE_ENQUIRY_API_ENDPOINT as string | undefined;

  if (endpoint && endpoint.trim().length > 0) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: window.location.href,
      }),
    });

    if (!response.ok) {
      throw new Error(
        'The enquiry server did not accept the request. Please send your enquiry directly via WhatsApp, Email, or Phone.',
      );
    }

    return {
      mode: 'backend-delivered',
      message:
        'Your enquiry has been transmitted to our office desk. You may also reach us directly by phone or WhatsApp for urgent consultation.',
      whatsappUrl,
      mailtoUrl,
    };
  }

  return {
    mode: 'direct-channel-ready',
    message:
      'Your enquiry details have been validated and formatted. Because online form delivery is not yet linked to a mail server, please send your prepared enquiry directly via WhatsApp or Email below so our team receives it immediately.',
    whatsappUrl,
    mailtoUrl,
  };
}
