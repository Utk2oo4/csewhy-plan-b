import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenApply: () => void;
}

const NAV_LINKS = [
  { label: 'Founder', href: '#founder' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Partners', href: '#partners' },
  { label: 'Why Plan B', href: '#why-planb' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenApply }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-display font-extrabold text-[20px] tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          <span>CSEWhy</span>
          <span className="bg-[#FFD52F] text-[#111111] px-2 py-0.5 rounded-md text-[17px] font-extrabold leading-tight">
            Plan B
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-[14px] font-medium text-[#3A3A3A] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#FFD52F] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenApply}
            className="hidden sm:inline-flex items-center gap-2 bg-[#FFD52F] hover:bg-[#F5C614] text-[#111111] font-display font-bold text-[14px] px-5 py-2.5 rounded-[12px] border border-[#111111]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span>Apply for Cohort</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#E6E3DA] text-[#111111] hover:bg-[#F7F5EF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E6E3DA] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-[10px] text-[15px] font-medium text-[#111111] hover:bg-[#F7F5EF] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenApply();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#FFD52F] text-[#111111] font-display font-bold text-[15px] px-5 py-3 rounded-[12px] cursor-pointer"
            >
              <span>Apply for Cohort</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
