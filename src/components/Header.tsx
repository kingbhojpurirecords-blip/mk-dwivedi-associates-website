import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { AdvocateEmblem } from './AdvocateEmblem';
import { FIRM_INFO } from '../data/firmData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Network', to: '/advocates-network' },
  { label: 'YouTube', to: '/youtube' },
  { label: 'Our Offices', to: '/offices' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D7E8FA] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Emblem & Single-Line Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27864D] rounded-md"
        >
          <AdvocateEmblem className="w-9 h-9 shrink-0" />
          <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#163451] whitespace-nowrap shrink-0">
            {FIRM_INFO.firmName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27864D] ${
                  isActive
                    ? 'text-[#163451] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:bg-[#27864D]'
                    : 'text-[#355370] hover:text-[#163451]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors duration-150 shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163451]"
          >
            Book a Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D7E8FA] text-[#163451] hover:bg-[#E5F0FC] transition-colors focus-visible:outline-2 focus-visible:outline-[#27864D]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-b border-[#D7E8FA] shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E5F4E9] text-[#163451] font-semibold'
                      : 'text-[#2C4B69] hover:bg-[#E5F0FC]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-[#E5F0FC] space-y-2.5">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-lg transition-colors"
              >
                Book a Consultation
              </Link>
              <a
                href={FIRM_INFO.mobileHref}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#27864D]" aria-hidden="true" />
                <span className="tabular-nums">{FIRM_INFO.mobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
