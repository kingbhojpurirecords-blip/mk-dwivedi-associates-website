/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AdvocatesNetworkPage } from './pages/AdvocatesNetworkPage';
import { YouTubePage } from './pages/YouTubePage';
import { OfficesPage } from './pages/OfficesPage';
import { ContactPage } from './pages/ContactPage';
import {
  LegalDisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { SERVICES_LIST } from './data/servicesData';

function NotFoundPage() {
  return (
    <section className="py-24 bg-brand-hero min-h-[60vh] flex items-center">
      <div className="max-w-xl mx-auto px-4 text-center">
        <p className="text-xs font-semibold text-[#27864D] mb-2">404 · Page Not Found</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163451]">
          The requested page could not be found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#355370]">
          The URL you entered may have moved or does not exist. Use the links below to explore our
          services, YouTube channel, offices, or contact desk.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors"
          >
            Return Home
          </Link>
          <Link
            to="/services"
            className="px-5 py-2.5 text-sm font-semibold text-[#163451] bg-white border border-[#D7E8FA] hover:bg-[#E5F0FC] rounded-lg transition-colors"
          >
            View All Services
          </Link>
          <Link
            to="/contact"
            className="px-5 py-2.5 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-lg transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />

          {/* Explicit dedicated route for every individual service */}
          {SERVICES_LIST.map((service) => (
            <Route
              key={service.slug}
              path={`/services/${service.slug}`}
              element={<ServiceDetailPage explicitSlug={service.slug} />}
            />
          ))}

          {/* Preserve legacy service slugs cleanly via canonical redirect */}
          {SERVICES_LIST.flatMap((service) =>
            (service.legacySlugs ?? []).map((legacySlug) => (
              <Route
                key={`legacy-${legacySlug}`}
                path={`/services/${legacySlug}`}
                element={<Navigate to={`/services/${service.slug}`} replace />}
              />
            )),
          )}

          {/* Fallback dynamic service matcher */}
          <Route path="/services/:slug" element={<ServiceDetailPage />} />

          <Route path="/advocates-network" element={<AdvocatesNetworkPage />} />
          <Route path="/youtube" element={<YouTubePage />} />
          <Route path="/offices" element={<OfficesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/legal-disclaimer" element={<LegalDisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
